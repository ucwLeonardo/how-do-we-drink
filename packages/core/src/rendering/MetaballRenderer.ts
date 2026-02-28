import {
  Application,
  Container,
  Graphics,
  RenderTexture,
  Sprite,
  BlurFilter,
  ColorMatrixFilter,
} from 'pixi.js';

/**
 * Renders liquid particles as soft metaballs using blur + threshold.
 * Draws circles to a RenderTexture, applies BlurFilter, then
 * boosts contrast with ColorMatrixFilter to create blobby liquid look.
 */
export class MetaballRenderer {
  private renderTexture: RenderTexture | null = null;
  private sprite: Sprite | null = null;
  private circleContainer: Container;
  private app: Application | null = null;
  private readonly width: number;
  private readonly height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.circleContainer = new Container();
  }

  /** Initialize the render texture and filters. Requires a live PixiJS app. */
  async init(app: Application): Promise<void> {
    this.app = app;

    this.renderTexture = RenderTexture.create({
      width: this.width,
      height: this.height,
      resolution: 1,
    });

    this.sprite = new Sprite(this.renderTexture);
    this.sprite.label = 'metaball-liquid';

    // Blur for soft circles
    const blur = new BlurFilter({
      strength: 6,
      quality: 2,
    });

    // Contrast boost to threshold the blurred circles into blobs
    const colorMatrix = new ColorMatrixFilter();
    colorMatrix.contrast(1.8, false);

    this.sprite.filters = [blur, colorMatrix];
  }

  /**
   * Render particle positions as metaballs.
   * @param particles - Array of {x, y} positions
   * @param color - Fill color as hex number (e.g., 0xD4A574)
   */
  render(particles: { x: number; y: number }[], color: number): void {
    if (!this.app || !this.renderTexture) return;

    // Clear container and redraw circles
    this.circleContainer.removeChildren();

    const g = new Graphics();
    for (const p of particles) {
      g.circle(p.x, p.y, 5);
    }
    g.fill(color);
    this.circleContainer.addChild(g);

    // Render to texture
    this.app.renderer.render({
      container: this.circleContainer,
      target: this.renderTexture,
      clear: true,
    });
  }

  /** Get the output sprite for adding to a scene. */
  getSprite(): Sprite | null {
    return this.sprite;
  }

  dispose(): void {
    this.circleContainer.destroy({ children: true });
    if (this.renderTexture) {
      this.renderTexture.destroy(true);
      this.renderTexture = null;
    }
    if (this.sprite) {
      this.sprite.destroy();
      this.sprite = null;
    }
  }
}
