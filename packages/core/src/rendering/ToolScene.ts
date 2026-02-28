import { Container, Sprite } from 'pixi.js';
import { createTextureFromSprite } from '../sprites/SpriteAtlas.js';
import type { SpriteData } from '../sprites/SpriteData.js';

/**
 * Manages tool sprites (shaker, jigger, muddler, etc.)
 * and their animations (pour, muddle, stir, shake).
 */
export class ToolScene {
  private container: Container;
  private currentTool: Sprite | null = null;
  private animationTimer = 0;
  private animationType: 'none' | 'pour' | 'muddle' | 'stir' | 'shake' = 'none';
  private animationDuration = 0;
  private animationOriginX = 0;
  private animationOriginY = 0;

  constructor(parent: Container) {
    this.container = new Container();
    this.container.label = 'tool-scene';
    parent.addChild(this.container);
  }

  /** Show a tool sprite at the given position. */
  showTool(name: string, data: SpriteData, x: number, y: number, scale = 2): void {
    this.hideTool();
    const texture = createTextureFromSprite(name, data);
    this.currentTool = new Sprite(texture);
    this.currentTool.scale.set(scale);
    this.currentTool.anchor.set(0.5, 1);
    this.currentTool.position.set(x, y);
    this.container.addChild(this.currentTool);
  }

  /** Remove the current tool from the scene. */
  hideTool(): void {
    if (this.currentTool) {
      this.container.removeChild(this.currentTool);
      this.currentTool.destroy();
      this.currentTool = null;
    }
    this.animationType = 'none';
  }

  /** Animate pouring: tool tilts and moves above target. */
  animatePour(targetX: number, targetY: number, duration = 2): void {
    if (!this.currentTool) return;
    this.animationType = 'pour';
    this.animationDuration = duration;
    this.animationTimer = 0;
    this.animationOriginX = this.currentTool.x;
    this.animationOriginY = this.currentTool.y;
  }

  /** Animate muddling: tool bobs up and down. */
  animateMuddle(duration = 2): void {
    if (!this.currentTool) return;
    this.animationType = 'muddle';
    this.animationDuration = duration;
    this.animationTimer = 0;
    this.animationOriginX = this.currentTool.x;
    this.animationOriginY = this.currentTool.y;
  }

  /** Animate stirring: tool moves in a small circle. */
  animateStir(duration = 3): void {
    if (!this.currentTool) return;
    this.animationType = 'stir';
    this.animationDuration = duration;
    this.animationTimer = 0;
    this.animationOriginX = this.currentTool.x;
    this.animationOriginY = this.currentTool.y;
  }

  /** Animate shaking: tool vibrates rapidly. */
  animateShake(duration = 2): void {
    if (!this.currentTool) return;
    this.animationType = 'shake';
    this.animationDuration = duration;
    this.animationTimer = 0;
    this.animationOriginX = this.currentTool.x;
    this.animationOriginY = this.currentTool.y;
  }

  /** Update animation each frame. dt in seconds. */
  update(dt: number): void {
    if (!this.currentTool || this.animationType === 'none') return;

    this.animationTimer += dt;
    const t = Math.min(1, this.animationTimer / this.animationDuration);

    switch (this.animationType) {
      case 'pour': {
        // Tilt rotation: 0 -> -0.8 rad and back
        const tiltPhase = t < 0.3 ? t / 0.3 : t > 0.7 ? (1 - t) / 0.3 : 1;
        this.currentTool.rotation = -0.8 * tiltPhase;
        // Move up then down
        this.currentTool.y =
          this.animationOriginY - Math.sin(t * Math.PI) * 30;
        break;
      }
      case 'muddle': {
        // Bob up and down rapidly
        const bobFreq = t * Math.PI * 8;
        this.currentTool.y =
          this.animationOriginY + Math.sin(bobFreq) * 8;
        break;
      }
      case 'stir': {
        // Circular motion
        const angle = t * Math.PI * 4;
        const radius = 6;
        this.currentTool.x =
          this.animationOriginX + Math.cos(angle) * radius;
        this.currentTool.y =
          this.animationOriginY + Math.sin(angle) * radius * 0.5;
        this.currentTool.rotation = Math.sin(angle) * 0.1;
        break;
      }
      case 'shake': {
        // Rapid vibration
        const shakeAmp = (1 - t) * 6;
        this.currentTool.x =
          this.animationOriginX +
          Math.sin(this.animationTimer * 40) * shakeAmp;
        this.currentTool.y =
          this.animationOriginY +
          Math.cos(this.animationTimer * 35) * shakeAmp * 0.5;
        this.currentTool.rotation =
          Math.sin(this.animationTimer * 30) * 0.1 * (1 - t);
        break;
      }
    }

    // End animation
    if (t >= 1) {
      this.animationType = 'none';
      if (this.currentTool) {
        this.currentTool.x = this.animationOriginX;
        this.currentTool.y = this.animationOriginY;
        this.currentTool.rotation = 0;
      }
    }
  }

  getContainer(): Container {
    return this.container;
  }

  dispose(): void {
    this.container.destroy({ children: true });
  }
}
