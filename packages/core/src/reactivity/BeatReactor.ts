/**
 * Converts beat events and audio features into visual parameters:
 * bounce offset, shake intensity, color pulse, liquid force, table vibration.
 */
export class BeatReactor {
  /** Vertical bounce offset for the glass (pixels). */
  bounceOffset = 0;
  /** Horizontal shake intensity (pixels). */
  shakeIntensity = 0;
  /** Color pulse strength (0-1). */
  colorPulse = 0;
  /** Upward force to apply to liquid particles. */
  liquidSplashForce = 0;
  /** Table vibration intensity (0-1). */
  tableVibration = 0;

  private bounceDecay = 8;
  private shakeDecay = 6;
  private pulseDecay = 4;
  private forceDecay = 10;
  private vibrationDecay = 5;

  /** Trigger a beat reaction. strength is 0-1. */
  onBeat(strength: number): void {
    this.bounceOffset = -strength * 6;
    this.colorPulse = strength;
    this.liquidSplashForce = strength * 0.002;
    this.tableVibration = strength * 0.5;
  }

  /** Update shake from RMS energy each frame. */
  setRms(rms: number): void {
    this.shakeIntensity = rms * 3;
  }

  /** Decay all values toward zero each frame. dt in seconds. */
  update(dt: number): void {
    // Exponential decay: value * e^(-rate * dt)
    this.bounceOffset *= Math.exp(-this.bounceDecay * dt);
    if (Math.abs(this.bounceOffset) < 0.01) this.bounceOffset = 0;

    this.shakeIntensity *= Math.exp(-this.shakeDecay * dt);
    if (this.shakeIntensity < 0.01) this.shakeIntensity = 0;

    this.colorPulse *= Math.exp(-this.pulseDecay * dt);
    if (this.colorPulse < 0.01) this.colorPulse = 0;

    this.liquidSplashForce *= Math.exp(-this.forceDecay * dt);
    if (this.liquidSplashForce < 0.00001) this.liquidSplashForce = 0;

    this.tableVibration *= Math.exp(-this.vibrationDecay * dt);
    if (this.tableVibration < 0.01) this.tableVibration = 0;
  }
}
