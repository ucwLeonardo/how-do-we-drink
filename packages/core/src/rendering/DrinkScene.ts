import { Container, Sprite } from 'pixi.js';
import { createTextureFromSprite } from '../sprites/SpriteAtlas.js';
import type { SpriteData } from '../sprites/SpriteData.js';
import { MetaballRenderer } from './MetaballRenderer.js';

/**
 * Renders the drink: glass sprite, metaball-based liquid, and garnish.
 * Supports bounce, shake, and liquid update for beat reactivity.
 */
export class DrinkScene {
  private container: Container;
  private glassSprite: Sprite | null = null;
  private garnishSprite: Sprite | null = null;
  private metaball: MetaballRenderer;
  private bounceOffset = 0;
  private shakeOffset = 0;

  constructor(parent: Container, sceneWidth: number, sceneHeight: number) {
    this.container = new Container();
    this.container.label = 'drink-scene';
    parent.addChild(this.container);

    this.metaball = new MetaballRenderer(sceneWidth, sceneHeight);
  }

  /** Initialize the metaball renderer (requires PixiJS app to be ready). */
  async init(app: import('pixi.js').Application): Promise<void> {
    await this.metaball.init(app);
    const metaSprite = this.metaball.getSprite();
    if (metaSprite) {
      this.container.addChildAt(metaSprite, 0);
    }
  }

  /** Set the glass sprite from SpriteData. */
  setGlass(name: string, data: SpriteData, scale = 3): void {
    if (this.glassSprite) {
      this.container.removeChild(this.glassSprite);
      this.glassSprite.destroy();
    }
    const texture = createTextureFromSprite(name, data);
    this.glassSprite = new Sprite(texture);
    this.glassSprite.scale.set(scale);
    this.glassSprite.anchor.set(0.5, 1);
    this.container.addChild(this.glassSprite);
  }

  /** Set the garnish sprite from SpriteData. */
  setGarnish(name: string, data: SpriteData, offsetX = 0, offsetY = 0, scale = 2): void {
    if (this.garnishSprite) {
      this.container.removeChild(this.garnishSprite);
      this.garnishSprite.destroy();
    }
    const texture = createTextureFromSprite(name, data);
    this.garnishSprite = new Sprite(texture);
    this.garnishSprite.scale.set(scale);
    this.garnishSprite.anchor.set(0.5);
    this.garnishSprite.position.set(offsetX, offsetY);
    this.container.addChild(this.garnishSprite);
  }

  /** Set vertical bounce offset (beat reactive). */
  setBounce(offset: number): void {
    this.bounceOffset = offset;
    this.container.y = offset;
  }

  /** Set horizontal shake offset (beat reactive). */
  setShake(intensity: number): void {
    this.shakeOffset = intensity;
    this.container.x = Math.sin(performance.now() * 0.1) * intensity;
  }

  /** Update liquid particle positions for metaball rendering. */
  updateLiquid(particles: { x: number; y: number }[], color: number): void {
    this.metaball.render(particles, color);
  }

  /** Get the glass position in scene coordinates. */
  getGlassPosition(): { x: number; y: number } {
    if (this.glassSprite) {
      return { x: this.glassSprite.x, y: this.glassSprite.y };
    }
    return { x: 0, y: 0 };
  }

  /** Set the glass position. */
  setGlassPosition(x: number, y: number): void {
    if (this.glassSprite) {
      this.glassSprite.position.set(x, y);
    }
  }

  getContainer(): Container {
    return this.container;
  }

  dispose(): void {
    this.metaball.dispose();
    this.container.destroy({ children: true });
  }
}
