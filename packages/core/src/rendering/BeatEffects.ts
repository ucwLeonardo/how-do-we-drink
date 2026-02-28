import { Container, Graphics } from 'pixi.js';

/**
 * Visual beat-synchronized overlay effects: full-screen flash and color pulse.
 */
export class BeatEffects {
  private layer: Container | null = null;
  private flashOverlay: Graphics | null = null;
  private pulseOverlay: Graphics | null = null;
  private width = 0;
  private height = 0;

  private flashAlpha = 0;
  private pulseAlpha = 0;

  /**
   * Initialize the beat effects layer.
   * @param layer - The Container to draw into (the "effects" layer).
   * @param width - Scene width.
   * @param height - Scene height.
   */
  init(layer: Container, width: number, height: number): void {
    this.layer = layer;
    this.width = width;
    this.height = height;

    // White flash overlay
    this.flashOverlay = new Graphics();
    this.flashOverlay.rect(0, 0, width, height);
    this.flashOverlay.fill({ color: 0xffffff, alpha: 1 });
    this.flashOverlay.alpha = 0;
    this.layer.addChild(this.flashOverlay);

    // Color pulse overlay
    this.pulseOverlay = new Graphics();
    this.pulseOverlay.rect(0, 0, width, height);
    this.pulseOverlay.fill({ color: 0xff00ff, alpha: 1 });
    this.pulseOverlay.alpha = 0;
    this.layer.addChild(this.pulseOverlay);
  }

  /**
   * Trigger a white flash that fades out.
   * @param strength - Flash intensity (0-1).
   */
  flash(strength: number): void {
    this.flashAlpha = Math.min(1, Math.max(0, strength)) * 0.4;
  }

  /**
   * Trigger a color pulse overlay that fades out.
   * @param color - Hex color string for the pulse.
   */
  pulse(color: string): void {
    if (!this.pulseOverlay) return;

    const colorNum = parseInt(color.replace('#', ''), 16);

    // Redraw with the new color
    this.pulseOverlay.clear();
    this.pulseOverlay.rect(0, 0, this.width, this.height);
    this.pulseOverlay.fill({ color: colorNum, alpha: 1 });

    this.pulseAlpha = 0.25;
  }

  /**
   * Per-frame update: decay flash and pulse alphas.
   */
  update(_dt: number): void {
    // Decay flash
    if (this.flashAlpha > 0) {
      this.flashAlpha *= 0.85;
      if (this.flashAlpha < 0.005) this.flashAlpha = 0;
    }
    if (this.flashOverlay) {
      this.flashOverlay.alpha = this.flashAlpha;
    }

    // Decay pulse
    if (this.pulseAlpha > 0) {
      this.pulseAlpha *= 0.9;
      if (this.pulseAlpha < 0.005) this.pulseAlpha = 0;
    }
    if (this.pulseOverlay) {
      this.pulseOverlay.alpha = this.pulseAlpha;
    }
  }

  /**
   * Handle scene resize.
   */
  resize(w: number, h: number): void {
    this.width = w;
    this.height = h;

    if (this.flashOverlay) {
      this.flashOverlay.clear();
      this.flashOverlay.rect(0, 0, w, h);
      this.flashOverlay.fill({ color: 0xffffff, alpha: 1 });
    }

    if (this.pulseOverlay) {
      this.pulseOverlay.clear();
      this.pulseOverlay.rect(0, 0, w, h);
      this.pulseOverlay.fill({ color: 0xff00ff, alpha: 1 });
    }
  }
}
