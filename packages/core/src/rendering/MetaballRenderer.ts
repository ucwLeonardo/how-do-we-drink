import {
  Application,
  Container,
  Graphics,
  RenderTexture,
  Sprite,
} from 'pixi.js';
import type { LiquidParticle } from '../physics/LiquidSystem';
import { MetaballFilter } from './MetaballFilter';

const PARTICLE_DRAW_RADIUS = 10;

/**
 * Renders liquid particles as a metaball effect using a custom GLSL shader.
 *
 * Technique:
 * 1. Draw each particle as a soft radial-gradient circle onto a RenderTexture.
 * 2. Apply MetaballFilter: smooth threshold, surface waves, highlights, meniscus.
 */
export class MetaballRenderer {
  private app: Application | null = null;
  private renderTexture: RenderTexture | null = null;
  private particleContainer: Container | null = null;
  private outputSprite: Sprite | null = null;
  private metaballFilter: MetaballFilter | null = null;
  private particleGraphics: Graphics | null = null;
  private elapsedTime = 0;
  private renderWidth = 0;
  private renderHeight = 0;

  /**
   * Set up render textures and filters.
   */
  init(app: Application, width: number, height: number): void {
    this.app = app;
    this.renderWidth = width;
    this.renderHeight = height;

    this.renderTexture = RenderTexture.create({ width, height });

    this.particleContainer = new Container();
    this.particleGraphics = new Graphics();
    this.particleContainer.addChild(this.particleGraphics);

    this.metaballFilter = new MetaballFilter();

    this.outputSprite = new Sprite(this.renderTexture);
    this.outputSprite.filters = [this.metaballFilter];
  }

  /**
   * Update time-based uniforms each frame.
   * @param dt - Delta time in seconds.
   * @param beatPulse - Beat pulse intensity for wave amplification.
   */
  update(dt: number, beatPulse: number): void {
    this.elapsedTime += dt;
    if (this.metaballFilter) {
      this.metaballFilter.time = this.elapsedTime;
      this.metaballFilter.beatPulse = beatPulse;
    }
  }

  /**
   * Render the particle data into the metaball texture.
   */
  render(particles: LiquidParticle[]): void {
    if (!this.app || !this.renderTexture || !this.particleGraphics || !this.particleContainer) {
      return;
    }

    const g = this.particleGraphics;
    g.clear();

    for (const p of particles) {
      const colorNum = parseInt(p.color.replace('#', ''), 16);
      g.circle(p.x, p.y, PARTICLE_DRAW_RADIUS);
      g.fill({ color: colorNum, alpha: 0.7 });
    }

    this.app.renderer.render({
      container: this.particleContainer,
      target: this.renderTexture,
      clear: true,
    });
  }

  /**
   * Set glass bounds for the meniscus shader effect.
   * Converts pixel coordinates to UV space.
   */
  setGlassBounds(x: number, y: number, w: number, h: number): void {
    if (!this.metaballFilter || this.renderWidth === 0 || this.renderHeight === 0) return;

    this.metaballFilter.setGlassBounds(
      x / this.renderWidth,
      y / this.renderHeight,
      (x + w) / this.renderWidth,
      (y + h) / this.renderHeight,
    );
  }

  /**
   * The output sprite that should be added to the scene.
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
    this.metaballFilter?.destroy();
    this.renderTexture = null;
    this.outputSprite = null;
    this.particleGraphics = null;
    this.particleContainer = null;
    this.metaballFilter = null;
    this.app = null;
  }
}
