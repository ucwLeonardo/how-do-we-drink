import { Container, Graphics } from 'pixi.js';

/**
 * Visual beat effects: white flash overlay and color pulse border.
 */
export class BeatEffects {
  private container: Container;
  private flashOverlay: Graphics;
  private pulseOverlay: Graphics;
  private flashAlpha = 0;
  private pulseAlpha = 0;
  private pulseColor = 0xffffff;
  private width: number;
  private height: number;

  constructor(parent: Container, width: number, height: number) {
    this.width = width;
    this.height = height;

    this.container = new Container();
    this.container.label = 'beat-effects';
    parent.addChild(this.container);

    // White flash overlay (covers entire scene)
    this.flashOverlay = new Graphics();
    this.flashOverlay.rect(0, 0, width, height);
    this.flashOverlay.fill(0xffffff);
    this.flashOverlay.alpha = 0;
    this.container.addChild(this.flashOverlay);

    // Color pulse border
    this.pulseOverlay = new Graphics();
    this.pulseOverlay.alpha = 0;
    this.container.addChild(this.pulseOverlay);
  }

  /** Trigger a white flash with given strength (0-1). */
  flash(strength: number): void {
    this.flashAlpha = Math.min(0.4, strength * 0.4);
  }

  /** Trigger a colored border pulse. */
  pulse(color: number): void {
    this.pulseColor = color;
    this.pulseAlpha = 0.6;

    this.pulseOverlay.clear();
    const thickness = 3;
    // Top
    this.pulseOverlay.rect(0, 0, this.width, thickness);
    // Bottom
    this.pulseOverlay.rect(0, this.height - thickness, this.width, thickness);
    // Left
    this.pulseOverlay.rect(0, 0, thickness, this.height);
    // Right
    this.pulseOverlay.rect(this.width - thickness, 0, thickness, this.height);
    this.pulseOverlay.fill(color);
  }

  /** Update fade-out each frame. dt in seconds. */
  update(dt: number): void {
    // Flash decay
    if (this.flashAlpha > 0) {
      this.flashAlpha = Math.max(0, this.flashAlpha - dt * 3);
      this.flashOverlay.alpha = this.flashAlpha;
    }

    // Pulse decay
    if (this.pulseAlpha > 0) {
      this.pulseAlpha = Math.max(0, this.pulseAlpha - dt * 2);
      this.pulseOverlay.alpha = this.pulseAlpha;
    }
  }

  /** Update dimensions on resize. */
  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;

    this.flashOverlay.clear();
    this.flashOverlay.rect(0, 0, width, height);
    this.flashOverlay.fill(0xffffff);
  }

  dispose(): void {
    this.container.destroy({ children: true });
  }
}
