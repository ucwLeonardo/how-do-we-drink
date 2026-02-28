import {
  Application,
  Container,
  Graphics,
  RenderTexture,
  Sprite,
  BlurFilter,
  ColorMatrixFilter,
} from 'pixi.js';
import type { LiquidParticle } from '../physics/LiquidSystem';

const PARTICLE_DRAW_RADIUS = 8;
const BLUR_STRENGTH = 6;
const CONTRAST_BOOST = 1.8;

/**
 * Renders liquid particles as a metaball effect using blur + threshold.
 *
 * Technique:
 * 1. Draw each particle as a large soft circle onto a RenderTexture.
 * 2. Apply a BlurFilter to smear the circles together.
 * 3. Apply a ColorMatrixFilter with boosted contrast to threshold
 *    the blurred result into blobby metaball shapes.
 */
export class MetaballRenderer {
  private app: Application | null = null;
  private renderTexture: RenderTexture | null = null;
  private particleContainer: Container | null = null;
  private outputSprite: Sprite | null = null;
  private blurFilter: BlurFilter | null = null;
  private contrastFilter: ColorMatrixFilter | null = null;
  private particleGraphics: Graphics | null = null;

  /**
   * Set up render textures and filters.
   * @param app - The PixiJS Application.
   * @param width - Render width.
   * @param height - Render height.
   */
  init(app: Application, width: number, height: number): void {
    this.app = app;

    this.renderTexture = RenderTexture.create({
      width,
      height,
    });

    this.particleContainer = new Container();
    this.particleGraphics = new Graphics();
    this.particleContainer.addChild(this.particleGraphics);

    this.blurFilter = new BlurFilter({ strength: BLUR_STRENGTH });
    this.contrastFilter = new ColorMatrixFilter();
    this.contrastFilter.contrast(CONTRAST_BOOST, false);

    this.outputSprite = new Sprite(this.renderTexture);
    this.outputSprite.filters = [this.blurFilter, this.contrastFilter];
  }

  /**
   * Render the particle data into the metaball texture.
   * Call this each frame with the latest particle positions.
   */
  render(particles: LiquidParticle[]): void {
    if (!this.app || !this.renderTexture || !this.particleGraphics || !this.particleContainer) {
      return;
    }

    const g = this.particleGraphics;
    g.clear();

    for (const p of particles) {
      // Parse hex color to numeric
      const colorNum = parseInt(p.color.replace('#', ''), 16);
      g.circle(p.x, p.y, PARTICLE_DRAW_RADIUS);
      g.fill({ color: colorNum, alpha: 0.7 });
    }

    // Render the particle container into the render texture
    this.app.renderer.render({
      container: this.particleContainer,
      target: this.renderTexture,
      clear: true,
    });
  }

  /**
   * The output sprite that should be added to the scene.
   * It displays the metaball-processed liquid.
   */
  getSprite(): Sprite {
    if (!this.outputSprite) {
      throw new Error('MetaballRenderer: not initialized. Call init() first.');
    }
    return this.outputSprite;
  }

  /**
   * Clean up GPU resources.
   */
  dispose(): void {
    this.renderTexture?.destroy(true);
    this.outputSprite?.destroy();
    this.particleGraphics?.destroy();
    this.particleContainer?.destroy({ children: true });
    this.renderTexture = null;
    this.outputSprite = null;
    this.particleGraphics = null;
    this.particleContainer = null;
    this.app = null;
  }
}
