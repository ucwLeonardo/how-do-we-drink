import { Container, Graphics, Sprite } from 'pixi.js';
import gsap from 'gsap';
import type { SpriteData } from '../sprites/SpriteData';
import { createTextureFromSprite, type SpriteInput, isSpriteData } from '../sprites/SpriteAtlas';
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
  private glassMask: Graphics | null = null;
  private cremaGraphic: Graphics | null = null;
  private saltRimGraphic: Graphics | null = null;
  private latteArtSprite: Sprite | null = null;
  private _wiggling = false;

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
   * Set the glass sprite from pixel-art SpriteData or a pre-loaded Texture.
   * @param input - Pixel art data or a PixiJS Texture.
   * @param x - X position to place the glass.
   * @param y - Y position to place the glass.
   * @param innerWidth - Interior width of the glass for masking.
   * @param innerHeight - Interior height of the glass for masking.
   */
  setGlass(input: SpriteInput, x: number, y: number, innerWidth?: number, innerHeight?: number): void {
    if (this.glassSprite) {
      this.glassContainer.removeChild(this.glassSprite);
      this.glassSprite.destroy();
    }

    const texture = isSpriteData(input)
      ? createTextureFromSprite('glass-current', input)
      : input;
    this.glassSprite = new Sprite(texture);
    this.glassSprite.anchor.set(0.5, 0.5);
    this.glassSprite.x = x;
    this.glassSprite.y = y;
    // Scale up pixel art
    this.glassSprite.scale.set(3, 3);

    this.glassContainer.addChild(this.glassSprite);

    // Create glass interior mask for liquid containment
    if (innerWidth && innerHeight && this.metaball) {
      this.setGlassMask(x, y, innerWidth, innerHeight);
    }
  }

  /**
   * Create a mask matching the glass interior so liquid doesn't render outside.
   */
  private setGlassMask(glassX: number, glassY: number, innerWidth: number, innerHeight: number): void {
    if (this.glassMask) {
      this.glassContainer.removeChild(this.glassMask);
      this.glassMask.destroy();
      this.glassMask = null;
    }

    const mask = new Graphics();
    // Glass interior rect: centered on glass X, extending up from glass Y (base)
    mask.rect(
      glassX - innerWidth / 2,
      glassY - innerHeight,
      innerWidth,
      innerHeight + 4, // slight overflow at bottom to avoid gap
    );
    mask.fill(0xffffff);

    this.glassMask = mask;
    this.glassContainer.addChild(this.glassMask);

    // Apply mask to the metaball output sprite
    const metaballSprite = this.metaball!.getSprite();
    metaballSprite.mask = this.glassMask;

    // Pass glass bounds to shader for meniscus effect
    this.metaball!.setGlassBounds(
      glassX - innerWidth / 2,
      glassY - innerHeight,
      innerWidth,
      innerHeight,
    );
  }

  /**
   * Update liquid rendering from physics particle data.
   * @param particles - Active liquid particles from physics.
   * @param dt - Delta time in seconds.
   * @param beatPulse - Beat pulse intensity (0-1) for wave amplification.
   */
  updateLiquid(particles: LiquidParticle[], dt = 0, beatPulse = 0): void {
    if (this.metaball) {
      this.metaball.update(dt, beatPulse);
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
   * Play a gentle one-time wiggle animation on the glass.
   * Ignored if a wiggle is already in progress.
   */
  animateWiggle(): void {
    if (this._wiggling) return;
    this._wiggling = true;

    gsap.to(this.glassContainer, {
      keyframes: [
        { rotation: 0.05, duration: 0.08 },
        { rotation: -0.05, duration: 0.08 },
        { rotation: 0.03, duration: 0.08 },
        { rotation: -0.03, duration: 0.08 },
        { rotation: 0, duration: 0.08 },
      ],
      onComplete: () => {
        this._wiggling = false;
      },
    });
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
   * Add a thin crema layer (e.g., for espresso drinks).
   * Draws a filled rectangle with bubbly texture on top.
   * @param width - Width of the crema layer in pixels.
   * @param y - Y position of the crema layer.
   * @param color - Fill color (default: '#D4A574' tan crema).
   */
  addCremaLayer(width: number, y: number, color: string = '#D4A574'): void {
    // Remove existing crema if present
    if (this.cremaGraphic) {
      this.glassContainer.removeChild(this.cremaGraphic);
      this.cremaGraphic.destroy();
      this.cremaGraphic = null;
    }

    const g = new Graphics();
    const glassX = this.glassSprite ? this.glassSprite.x : 0;
    const left = glassX - width / 2;

    // Draw the main crema band (width x 4px)
    g.rect(left, y, width, 4);
    g.fill(color);

    // Draw bubbly texture: small circles along the top edge
    const bubbleColor = '#E8C9A0'; // slightly lighter for bubbles
    const bubbleRadius = 1;
    for (let bx = left + 2; bx < left + width; bx += 3) {
      g.circle(bx, y, bubbleRadius);
    }
    g.fill(bubbleColor);

    this.cremaGraphic = g;

    // Insert above the metaball (index 0) but below the glass sprite.
    // The metaball sprite is at index 0, so insert at index 1.
    const insertIndex = Math.min(1, this.glassContainer.children.length);
    this.glassContainer.addChildAt(this.cremaGraphic, insertIndex);
  }

  /**
   * Add a salt rim decoration around the top of the glass.
   * Draws a dotted white pattern of small circles along and slightly down the rim.
   * @param glassWidth - Width of the glass at the rim.
   * @param rimY - Y position of the rim (top of the glass).
   */
  addSaltRim(glassWidth: number, rimY: number): void {
    // Remove existing salt rim if present
    if (this.saltRimGraphic) {
      this.glassContainer.removeChild(this.saltRimGraphic);
      this.saltRimGraphic.destroy();
      this.saltRimGraphic = null;
    }

    const g = new Graphics();
    const glassX = this.glassSprite ? this.glassSprite.x : 0;
    const halfWidth = glassWidth / 2;
    const dotRadius = 1;
    const dotSpacing = 3;
    const rimDepth = 6; // how far down the sides the salt goes

    // Top edge: dots along the rim from left to right
    for (let bx = glassX - halfWidth; bx <= glassX + halfWidth; bx += dotSpacing) {
      g.circle(bx, rimY, dotRadius);
    }

    // Left side: dots going slightly down the outside
    for (let by = rimY; by <= rimY + rimDepth; by += dotSpacing) {
      g.circle(glassX - halfWidth - 1, by, dotRadius);
    }

    // Right side: dots going slightly down the outside
    for (let by = rimY; by <= rimY + rimDepth; by += dotSpacing) {
      g.circle(glassX + halfWidth + 1, by, dotRadius);
    }

    g.fill(0xffffff);

    this.saltRimGraphic = g;

    // Add on top of the glass sprite (last child)
    this.glassContainer.addChild(this.saltRimGraphic);
  }

  /**
   * Add a latte art pattern on the drink surface.
   * @param spriteData - Pixel art data for the latte art pattern.
   * @param x - X position on the drink surface.
   * @param y - Y position on the drink surface.
   */
  addLatteArt(spriteData: SpriteData, x: number, y: number): void {
    // Remove existing latte art if present
    if (this.latteArtSprite) {
      this.glassContainer.removeChild(this.latteArtSprite);
      this.latteArtSprite.destroy();
      this.latteArtSprite = null;
    }

    const texture = createTextureFromSprite('latte-art', spriteData);
    this.latteArtSprite = new Sprite(texture);
    this.latteArtSprite.anchor.set(0.5, 0.5);
    this.latteArtSprite.x = x;
    this.latteArtSprite.y = y;
    this.latteArtSprite.scale.set(2, 2);

    // Insert above the metaball but below the glass sprite (index 1)
    const insertIndex = Math.min(1, this.glassContainer.children.length);
    this.glassContainer.addChildAt(this.latteArtSprite, insertIndex);
  }

  /**
   * Remove and destroy all overlay graphics (crema, salt rim, latte art).
   */
  clearOverlays(): void {
    if (this.cremaGraphic) {
      this.glassContainer.removeChild(this.cremaGraphic);
      this.cremaGraphic.destroy();
      this.cremaGraphic = null;
    }
    if (this.saltRimGraphic) {
      this.glassContainer.removeChild(this.saltRimGraphic);
      this.saltRimGraphic.destroy();
      this.saltRimGraphic = null;
    }
    if (this.latteArtSprite) {
      this.glassContainer.removeChild(this.latteArtSprite);
      this.latteArtSprite.destroy();
      this.latteArtSprite = null;
    }
  }

  /**
   * Clean up resources.
   */
  dispose(): void {
    this.clearOverlays();
    if (this.glassMask) {
      const metaballSprite = this.metaball?.getSprite();
      if (metaballSprite) metaballSprite.mask = null;
      this.glassMask.destroy();
      this.glassMask = null;
    }
    this.metaball?.dispose();
    this.glassSprite?.destroy();
    this.garnishSprite?.destroy();
    this.glassContainer.destroy({ children: true });
  }
}
