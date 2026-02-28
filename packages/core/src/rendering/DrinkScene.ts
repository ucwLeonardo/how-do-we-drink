import { Container, Sprite } from 'pixi.js';
import type { SpriteData } from '../sprites/SpriteData';
import { createTextureFromSprite } from '../sprites/SpriteAtlas';
import type { LiquidParticle } from '../physics/LiquidSystem';
import { MetaballRenderer } from './MetaballRenderer';
import type { Application } from 'pixi.js';

/**
 * Manages the visual representation of the drink: glass sprite, liquid, and garnish.
 */
export class DrinkScene {
  private layer: Container | null = null;
  private glassSprite: Sprite | null = null;
  private garnishSprite: Sprite | null = null;
  private metaball: MetaballRenderer | null = null;
  private glassContainer: Container;

  constructor() {
    this.glassContainer = new Container();
  }

  /**
   * Initialize the drink scene.
   * @param layer - The Container to draw into (the "drink" layer).
   * @param app - The PixiJS Application (needed for MetaballRenderer).
   */
  init(layer: Container, app: Application): void {
    this.layer = layer;
    this.layer.addChild(this.glassContainer);

    this.metaball = new MetaballRenderer();
    this.metaball.init(app, app.screen.width, app.screen.height);
    // Add the metaball sprite behind the glass
    this.glassContainer.addChildAt(this.metaball.getSprite(), 0);
  }

  /**
   * Set the glass sprite from pixel-art SpriteData.
   * @param spriteData - The pixel art data for the glass.
   * @param x - X position to place the glass.
   * @param y - Y position to place the glass.
   */
  setGlass(spriteData: SpriteData, x: number, y: number): void {
    if (this.glassSprite) {
      this.glassContainer.removeChild(this.glassSprite);
      this.glassSprite.destroy();
    }

    const texture = createTextureFromSprite('glass-current', spriteData);
    this.glassSprite = new Sprite(texture);
    this.glassSprite.anchor.set(0.5, 0.5);
    this.glassSprite.x = x;
    this.glassSprite.y = y;
    // Scale up pixel art
    this.glassSprite.scale.set(3, 3);

    this.glassContainer.addChild(this.glassSprite);
  }

  /**
   * Update liquid rendering from physics particle data.
   */
  updateLiquid(particles: LiquidParticle[]): void {
    if (this.metaball) {
      this.metaball.render(particles);
    }
  }

  /**
   * Set or remove a garnish sprite on the glass.
   * @param spriteData - Garnish sprite data, or null to remove.
   * @param offsetX - Horizontal offset from glass center.
   * @param offsetY - Vertical offset from glass center.
   */
  setGarnish(
    spriteData: SpriteData | null,
    offsetX = 0,
    offsetY = 0,
  ): void {
    if (this.garnishSprite) {
      this.glassContainer.removeChild(this.garnishSprite);
      this.garnishSprite.destroy();
      this.garnishSprite = null;
    }

    if (!spriteData || !this.glassSprite) return;

    const texture = createTextureFromSprite('garnish-current', spriteData);
    this.garnishSprite = new Sprite(texture);
    this.garnishSprite.anchor.set(0.5, 0.5);
    this.garnishSprite.x = this.glassSprite.x + offsetX;
    this.garnishSprite.y = this.glassSprite.y + offsetY;
    this.garnishSprite.scale.set(3, 3);

    this.glassContainer.addChild(this.garnishSprite);
  }

  /**
   * Apply a vertical bounce offset (e.g., on beat).
   */
  setBounce(offsetY: number): void {
    this.glassContainer.y = offsetY;
  }

  /**
   * Apply a horizontal shake effect.
   */
  setShake(intensity: number): void {
    this.glassContainer.x = (Math.random() - 0.5) * intensity * 2;
  }

  /**
   * Get the current glass position in scene coordinates.
   */
  getGlassPosition(): { x: number; y: number } {
    if (!this.glassSprite) return { x: 0, y: 0 };
    return { x: this.glassSprite.x, y: this.glassSprite.y };
  }

  /**
   * Move the glass to a new position.
   */
  setGlassPosition(x: number, y: number): void {
    if (this.glassSprite) {
      this.glassSprite.x = x;
      this.glassSprite.y = y;
    }
    if (this.garnishSprite && this.glassSprite) {
      // Maintain relative offset
      const dx = x - this.glassSprite.x;
      const dy = y - this.glassSprite.y;
      this.garnishSprite.x += dx;
      this.garnishSprite.y += dy;
    }
  }

  /**
   * Clean up resources.
   */
  dispose(): void {
    this.metaball?.dispose();
    this.glassSprite?.destroy();
    this.garnishSprite?.destroy();
    this.glassContainer.destroy({ children: true });
  }
}
