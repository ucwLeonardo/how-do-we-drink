/**
 * IntensityTracker uses exponential moving average (EMA) smoothing
 * to provide a stable 0-1 intensity value from noisy audio input.
 *
 * The EMA formula: smoothed = alpha * smoothed_prev + (1 - alpha) * raw
 * With alpha=0.95, changes are gradual. With alpha=0.05, changes are snappy.
 * We use a dual-rate approach: fast attack (alpha=0.05), slow release (alpha=0.95).
 */
export class IntensityTracker {
  /** The smoothed intensity value, 0-1. */
  private _intensity = 0;

  /** EMA alpha for attack (rising signal): low = responsive. */
  private readonly attackAlpha: number;

  /** EMA alpha for release (falling signal): high = smooth. */
  private readonly releaseAlpha: number;

  /** Peak value for normalization. Adapts over time. */
  private _peak = 1.0;

  /** Peak decay rate per second -- lets peak slowly drift down. */
  private static readonly PEAK_DECAY = 0.98;

  constructor(attackAlpha = 0.05, releaseAlpha = 0.95) {
    this.attackAlpha = attackAlpha;
    this.releaseAlpha = releaseAlpha;
  }

  /**
   * Feed a raw intensity value (e.g. RMS, spectral energy).
   * The value does not need to be pre-normalized.
   */
  push(rawValue: number): void {
    // Adaptive peak tracking
    if (rawValue > this._peak) {
      this._peak = rawValue;
    }

    // Normalize against the adaptive peak
    const normalized = this._peak > 0 ? Math.min(1, rawValue / this._peak) : 0;

    // Dual-rate EMA: fast attack, slow release
    const alpha = normalized > this._intensity ? this.attackAlpha : this.releaseAlpha;
    this._intensity = alpha * this._intensity + (1 - alpha) * normalized;
  }

  /**
   * Update per frame. Decays the adaptive peak slowly.
   * @param dt - Delta time in seconds
   */
  update(dt: number): void {
    // Slowly let the peak decay so we adapt to quieter passages
    this._peak *= Math.pow(IntensityTracker.PEAK_DECAY, dt * 60);
    // Ensure peak doesn't drop too low
    if (this._peak < 0.01) this._peak = 0.01;
  }

  /**
   * Get the current smoothed intensity, 0-1.
   */
  getIntensity(): number {
    return this._intensity;
  }

  /**
   * Get the current adaptive peak value.
   */
  get peak(): number {
    return this._peak;
  }

  /**
   * Reset the tracker to initial state.
   */
  reset(): void {
    this._intensity = 0;
    this._peak = 1.0;
  }
}
