import { Container, Graphics } from 'pixi.js';

interface Particle {
  g: Graphics;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  type: 'steam' | 'splash' | 'bubble';
}

interface FoamStrip {
  g: Graphics;
}

/**
 * Manages visual particle effects: steam, splashes, bubbles, and foam.
 */
export class EffectsScene {
  private layer: Container | null = null;
  private particles: Particle[] = [];
  private foamStrips: FoamStrip[] = [];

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
   * Per-frame update: move particles, fade, and remove dead ones.
   */
  update(_dt: number): void {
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
  }
}
