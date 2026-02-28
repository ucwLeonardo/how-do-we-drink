import { Container, Graphics, Sprite } from 'pixi.js';
import { createTextureFromSprite } from '../sprites/SpriteAtlas.js';
import { SPLASH_FRAMES, STEAM_FRAMES, BUBBLE } from '../sprites/definitions/effects.js';

interface ParticleEffect {
  sprite: Sprite | Graphics;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  type: 'steam' | 'splash' | 'bubble';
}

/**
 * Manages visual effects: steam wisps, splash droplets, bubbles, and foam.
 */
export class EffectsScene {
  private container: Container;
  private effects: ParticleEffect[] = [];
  private foamGraphics: Graphics | null = null;

  constructor(parent: Container) {
    this.container = new Container();
    this.container.label = 'effects-scene';
    parent.addChild(this.container);
  }

  /** Spawn rising steam particles at (x, y). */
  spawnSteam(x: number, y: number, count = 3): void {
    for (let i = 0; i < count; i++) {
      const frameIdx = i % STEAM_FRAMES.length;
      const texture = createTextureFromSprite(
        `steam_${frameIdx}`,
        STEAM_FRAMES[frameIdx],
      );
      const sprite = new Sprite(texture);
      sprite.scale.set(2);
      sprite.anchor.set(0.5);
      sprite.alpha = 0.6;
      sprite.position.set(
        x + (Math.random() - 0.5) * 10,
        y - Math.random() * 5,
      );
      this.container.addChild(sprite);

      this.effects.push({
        sprite,
        vx: (Math.random() - 0.5) * 8,
        vy: -(20 + Math.random() * 15),
        life: 0,
        maxLife: 1.5 + Math.random() * 1.0,
        type: 'steam',
      });
    }
  }

  /** Spawn splash droplets at (x, y). */
  spawnSplash(x: number, y: number, count = 5): void {
    for (let i = 0; i < count; i++) {
      const frameIdx = 0;
      const texture = createTextureFromSprite(
        `splash_${frameIdx}`,
        SPLASH_FRAMES[frameIdx],
      );
      const sprite = new Sprite(texture);
      sprite.scale.set(1.5);
      sprite.anchor.set(0.5);
      sprite.position.set(x, y);
      this.container.addChild(sprite);

      this.effects.push({
        sprite,
        vx: (Math.random() - 0.5) * 40,
        vy: -(30 + Math.random() * 20),
        life: 0,
        maxLife: 0.5 + Math.random() * 0.3,
        type: 'splash',
      });
    }
  }

  /** Spawn bubbles rising from (x, y). */
  spawnBubbles(x: number, y: number, count = 4): void {
    for (let i = 0; i < count; i++) {
      const texture = createTextureFromSprite('bubble', BUBBLE);
      const sprite = new Sprite(texture);
      sprite.scale.set(1 + Math.random());
      sprite.anchor.set(0.5);
      sprite.alpha = 0.7;
      sprite.position.set(
        x + (Math.random() - 0.5) * 20,
        y,
      );
      this.container.addChild(sprite);

      this.effects.push({
        sprite,
        vx: (Math.random() - 0.5) * 5,
        vy: -(10 + Math.random() * 10),
        life: 0,
        maxLife: 1.0 + Math.random() * 0.5,
        type: 'bubble',
      });
    }
  }

  /** Draw a foam line at the given y position across width. */
  addFoam(x: number, y: number, width: number, color = 0xfff8e1): void {
    this.clearFoam();
    this.foamGraphics = new Graphics();
    // Bubbly foam line
    for (let fx = 0; fx < width; fx += 3) {
      const h = 2 + Math.sin(fx * 0.5) * 1.5;
      this.foamGraphics.rect(x + fx, y - h, 3, h + 2);
    }
    this.foamGraphics.fill(color);
    this.container.addChild(this.foamGraphics);
  }

  /** Remove the foam line. */
  clearFoam(): void {
    if (this.foamGraphics) {
      this.container.removeChild(this.foamGraphics);
      this.foamGraphics.destroy();
      this.foamGraphics = null;
    }
  }

  /** Update all active effects. dt in seconds. */
  update(dt: number): void {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const fx = this.effects[i];
      fx.life += dt;

      // Move
      fx.sprite.x += fx.vx * dt;
      fx.sprite.y += fx.vy * dt;

      // Gravity for splash
      if (fx.type === 'splash') {
        fx.vy += 80 * dt;
      }

      // Wiggle for steam/bubbles
      if (fx.type === 'steam' || fx.type === 'bubble') {
        fx.sprite.x += Math.sin(fx.life * 4) * 0.5;
      }

      // Fade out
      const lifeRatio = fx.life / fx.maxLife;
      fx.sprite.alpha = Math.max(0, 1 - lifeRatio);

      // Remove expired
      if (fx.life >= fx.maxLife) {
        this.container.removeChild(fx.sprite);
        fx.sprite.destroy();
        this.effects.splice(i, 1);
      }
    }
  }

  dispose(): void {
    for (const fx of this.effects) {
      fx.sprite.destroy();
    }
    this.effects = [];
    this.clearFoam();
    this.container.destroy({ children: true });
  }
}
