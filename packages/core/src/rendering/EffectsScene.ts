import { Container, Graphics, Sprite } from 'pixi.js';
import gsap from 'gsap';
import type { SpriteData } from '../sprites/SpriteData';
import { createTextureFromSprite, type SpriteInput, isSpriteData } from '../sprites/SpriteAtlas';

interface Particle {
  g: Graphics;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  type: 'steam' | 'splash' | 'bubble' | 'pour-stream';
}

interface FoamStrip {
  g: Graphics;
}

interface PourStream {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  color: number;
  elapsed: number;
  duration: number; // in frames (duration * 60)
  active: boolean;
  streamGraphic: Graphics;
}

/**
 * Manages visual particle effects: steam, splashes, bubbles, foam,
 * pour streams, and ingredient drops.
 */
export class EffectsScene {
  private layer: Container | null = null;
  private particles: Particle[] = [];
  private foamStrips: FoamStrip[] = [];
  private pourStreams: PourStream[] = [];
  private droppingSprites: Sprite[] = [];

  /**
   * Initialize the effects scene.
   * @param layer - The Container to draw into (the "effects" layer).
   */
  init(layer: Container): void {
    this.layer = layer;
  }

  /**
   * Spawn rising steam particles.
   */
  spawnSteam(x: number, y: number, count: number): void {
    if (!this.layer) return;

    for (let i = 0; i < count; i++) {
      const g = new Graphics();
      const radius = 2 + Math.random() * 3;
      g.circle(0, 0, radius);
      g.fill({ color: 0xffffff, alpha: 0.3 });
      g.x = x + (Math.random() - 0.5) * 20;
      g.y = y;

      this.layer.addChild(g);
      this.particles.push({
        g,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -(0.5 + Math.random() * 1.0),
        life: 0,
        maxLife: 60 + Math.random() * 40,
        type: 'steam',
      });
    }
  }

  /**
   * Spawn splash particles radiating outward.
   */
  spawnSplash(x: number, y: number, color: string, count: number): void {
    if (!this.layer) return;

    const colorNum = parseInt(color.replace('#', ''), 16);

    for (let i = 0; i < count; i++) {
      const g = new Graphics();
      g.circle(0, 0, 1.5 + Math.random() * 1.5);
      g.fill(colorNum);
      g.x = x;
      g.y = y;

      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 3;

      this.layer.addChild(g);
      this.particles.push({
        g,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1, // Slight upward bias
        life: 0,
        maxLife: 20 + Math.random() * 20,
        type: 'splash',
      });
    }
  }

  /**
   * Spawn small rising bubbles.
   */
  spawnBubbles(x: number, y: number, count: number): void {
    if (!this.layer) return;

    for (let i = 0; i < count; i++) {
      const g = new Graphics();
      const radius = 1 + Math.random() * 2;
      g.circle(0, 0, radius);
      g.stroke({ width: 0.5, color: 0xffffff, alpha: 0.5 });
      g.x = x + (Math.random() - 0.5) * 15;
      g.y = y;

      this.layer.addChild(g);
      this.particles.push({
        g,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(0.3 + Math.random() * 0.7),
        life: 0,
        maxLife: 40 + Math.random() * 60,
        type: 'bubble',
      });
    }
  }

  /**
   * Add a foam strip/layer at the top of the liquid surface.
   */
  addFoam(x: number, y: number, width: number, color: string): void {
    if (!this.layer) return;

    const colorNum = parseInt(color.replace('#', ''), 16);
    const g = new Graphics();
    const foamHeight = 4 + Math.random() * 3;

    // Draw bubbly foam as overlapping circles
    g.rect(x, y, width, foamHeight);
    g.fill({ color: colorNum, alpha: 0.6 });

    for (let fx = x; fx < x + width; fx += 3 + Math.random() * 3) {
      const r = 2 + Math.random() * 2;
      g.circle(fx, y - r * 0.5, r);
      g.fill({ color: 0xffffff, alpha: 0.3 });
    }

    this.layer.addChild(g);
    this.foamStrips.push({ g });
  }

  /**
   * Remove all foam from the scene.
   */
  clearFoam(): void {
    for (const foam of this.foamStrips) {
      foam.g.destroy();
    }
    this.foamStrips.length = 0;
  }

  /**
   * Spawn an animated liquid pour stream from source to target point.
   * Renders as a continuous bezier-curve shape with gravity sag,
   * wobble, highlight, and breakoff droplets.
   */
  spawnPourStream(
    fromX: number,
    fromY: number,
    toX: number,
    toY: number,
    color: number,
    duration: number,
  ): void {
    if (!this.layer) return;

    const streamGraphic = new Graphics();
    this.layer.addChild(streamGraphic);

    this.pourStreams.push({
      fromX,
      fromY,
      toX,
      toY,
      color,
      elapsed: 0,
      duration: duration * 60,
      active: true,
      streamGraphic,
    });
  }

  /**
   * Draw the continuous pour stream as a tapered bezier shape.
   */
  private drawPourStream(stream: PourStream): void {
    if (!this.layer) return;

    const g = stream.streamGraphic;
    g.clear();

    const { fromX, fromY, toX, toY, color, elapsed } = stream;
    const time = elapsed / 60; // seconds

    // Wobble source position subtly
    const wobbleX = Math.sin(time * 9.5) * 1.5;
    const srcX = fromX + wobbleX;
    const srcY = fromY;

    // Gravity sag: control point below midpoint
    const midX = (srcX + toX) / 2;
    const midY = (srcY + toY) / 2;
    const sagAmount = Math.abs(toY - srcY) * 0.25;
    const cpX = midX + Math.sin(time * 3.0) * 2; // subtle horizontal drift
    const cpY = midY + sagAmount;

    // Draw tapered stream as two offset bezier curves forming a filled shape
    const srcThickness = 1.5; // thick at source
    const endThickness = 0.5; // thin at target
    const steps = 16;

    // Build left and right edges of the stream
    const leftPoints: { x: number; y: number }[] = [];
    const rightPoints: { x: number; y: number }[] = [];

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      // Quadratic bezier: B(t) = (1-t)²P0 + 2(1-t)tP1 + t²P2
      const inv = 1 - t;
      const bx = inv * inv * srcX + 2 * inv * t * cpX + t * t * toX;
      const by = inv * inv * srcY + 2 * inv * t * cpY + t * t * toY;

      // Thickness tapers from source to target
      const thickness = srcThickness + (endThickness - srcThickness) * t;

      // Normal direction (perpendicular to tangent)
      const tx = 2 * inv * (cpX - srcX) + 2 * t * (toX - cpX);
      const ty = 2 * inv * (cpY - srcY) + 2 * t * (toY - cpY);
      const len = Math.sqrt(tx * tx + ty * ty) || 1;
      const nx = -ty / len;
      const ny = tx / len;

      leftPoints.push({ x: bx + nx * thickness, y: by + ny * thickness });
      rightPoints.push({ x: bx - nx * thickness, y: by - ny * thickness });
    }

    // Draw filled stream shape
    g.moveTo(leftPoints[0].x, leftPoints[0].y);
    for (let i = 1; i < leftPoints.length; i++) {
      g.lineTo(leftPoints[i].x, leftPoints[i].y);
    }
    for (let i = rightPoints.length - 1; i >= 0; i--) {
      g.lineTo(rightPoints[i].x, rightPoints[i].y);
    }
    g.closePath();
    g.fill({ color, alpha: 0.85 });

    // Highlight stroke on left edge
    g.moveTo(leftPoints[0].x, leftPoints[0].y);
    for (let i = 1; i < leftPoints.length; i++) {
      g.lineTo(leftPoints[i].x, leftPoints[i].y);
    }
    g.stroke({ width: 0.5, color: 0xffffff, alpha: 0.3 });

    // Breakoff droplets (15% chance per frame from mid-stream)
    if (Math.random() < 0.15) {
      const dropT = 0.3 + Math.random() * 0.4;
      const inv = 1 - dropT;
      const dropX = inv * inv * srcX + 2 * inv * dropT * cpX + dropT * dropT * toX;
      const dropY = inv * inv * srcY + 2 * inv * dropT * cpY + dropT * dropT * toY;

      const dropG = new Graphics();
      dropG.circle(0, 0, 0.8 + Math.random() * 0.7);
      dropG.fill(color);
      dropG.x = dropX + (Math.random() - 0.5) * 4;
      dropG.y = dropY;

      this.layer.addChild(dropG);
      this.particles.push({
        g: dropG,
        vx: (Math.random() - 0.5) * 1.5,
        vy: 0.5 + Math.random() * 1.5,
        life: 0,
        maxLife: 12 + Math.random() * 12,
        type: 'pour-stream',
      });
    }

    // Splash particles at impact point (every ~4 frames)
    if (elapsed % 4 === 0) {
      const splashG = new Graphics();
      splashG.circle(0, 0, 0.8 + Math.random() * 0.5);
      splashG.fill(color);
      splashG.x = toX + (Math.random() - 0.5) * 4;
      splashG.y = toY;

      this.layer.addChild(splashG);
      this.particles.push({
        g: splashG,
        vx: (Math.random() - 0.5) * 2,
        vy: -(0.5 + Math.random() * 1.5),
        life: 0,
        maxLife: 10 + Math.random() * 10,
        type: 'splash',
      });
    }
  }

  /**
   * Show a sprite falling from startY to targetY at x position.
   * Accepts either inline SpriteData or a pre-loaded Texture.
   * Includes a small bounce on landing and a splash effect on impact.
   * The sprite fades out 0.5s after landing.
   */
  spawnIngredientDrop(
    input: SpriteInput,
    startY: number,
    targetY: number,
    x: number,
  ): void {
    if (!this.layer) return;

    let texture;
    let splashColor = '#FFFFFF';

    if (isSpriteData(input)) {
      const textureName = `ingredient-drop-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      texture = createTextureFromSprite(textureName, input);
      // Determine a splash color from the sprite data (use first non-empty pixel)
      for (const row of input) {
        for (const pixel of row) {
          if (pixel !== '') {
            splashColor = pixel;
            break;
          }
        }
        if (splashColor !== '#FFFFFF') break;
      }
    } else {
      texture = input;
    }

    const sprite = new Sprite(texture);

    sprite.anchor.set(0.5, 1); // anchor at bottom center
    sprite.x = x;
    sprite.y = startY;

    this.layer.addChild(sprite);
    this.droppingSprites.push(sprite);

    // Animate the drop using gsap
    const tl = gsap.timeline();

    // Drop down to target
    tl.to(sprite, {
      y: targetY,
      duration: 0.4,
      ease: 'power2.in',
    });

    // Bounce up slightly on landing
    tl.to(sprite, {
      y: targetY - 5,
      duration: 0.1,
      ease: 'power2.out',
    });

    // Settle back down
    tl.to(sprite, {
      y: targetY,
      duration: 0.1,
      ease: 'bounce.out',
    });

    // On landing, spawn splash
    tl.call(
      () => {
        this.spawnSplash(x, targetY, splashColor, 6);
      },
      [],
      0.4, // trigger at the moment of first impact
    );

    // Wait 0.5s then fade out
    tl.to(sprite, {
      alpha: 0,
      duration: 0.3,
      delay: 0.5,
      ease: 'power1.out',
      onComplete: () => {
        // Remove from tracking and destroy
        const idx = this.droppingSprites.indexOf(sprite);
        if (idx !== -1) {
          this.droppingSprites.splice(idx, 1);
        }
        sprite.destroy();
      },
    });
  }

  /**
   * Per-frame update: move particles, fade, remove dead ones, and process pour streams.
   */
  update(_dt: number): void {
    // Process active pour streams
    for (let i = this.pourStreams.length - 1; i >= 0; i--) {
      const stream = this.pourStreams[i];
      if (!stream.active) {
        stream.streamGraphic.destroy();
        this.pourStreams.splice(i, 1);
        continue;
      }

      stream.elapsed++;
      this.drawPourStream(stream);

      // Expire the stream after its duration
      if (stream.elapsed >= stream.duration) {
        stream.active = false;
        stream.streamGraphic.destroy();
        this.pourStreams.splice(i, 1);
      }
    }

    // Update all particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life++;

      p.g.x += p.vx;
      p.g.y += p.vy;

      // Apply gravity to splash particles
      if (p.type === 'splash') {
        p.vy += 0.05;
      }

      // Add wobble to bubbles
      if (p.type === 'bubble') {
        p.vx += (Math.random() - 0.5) * 0.1;
      }

      // Pour stream particles: apply gravity and horizontal wobble
      if (p.type === 'pour-stream') {
        p.vy += 0.08; // gravity
        p.vx += (Math.random() - 0.5) * 0.15; // slight horizontal wobble
      }

      // Fade out as life progresses
      const lifeRatio = p.life / p.maxLife;
      p.g.alpha = 1 - lifeRatio;

      // Scale down steam over time
      if (p.type === 'steam') {
        const scale = 1 + lifeRatio * 0.5;
        p.g.scale.set(scale, scale);
      }

      // Remove dead particles
      if (p.life >= p.maxLife) {
        p.g.destroy();
        this.particles.splice(i, 1);
      }
    }
  }

  /**
   * Clean up all effects.
   */
  dispose(): void {
    for (const p of this.particles) {
      p.g.destroy();
    }
    this.particles.length = 0;
    this.clearFoam();

    // Clean up pour streams
    for (const stream of this.pourStreams) {
      stream.streamGraphic.destroy();
    }
    this.pourStreams.length = 0;

    // Clean up dropping sprites
    for (const sprite of this.droppingSprites) {
      gsap.killTweensOf(sprite);
      sprite.destroy();
    }
    this.droppingSprites.length = 0;
  }
}
