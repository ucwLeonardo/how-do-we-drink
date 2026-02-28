/**
 * Dual-rate exponential moving average tracker for audio intensity.
 * Fast attack (0.05) for quick response to loud sounds,
 * slow release (0.95) for gradual fade.
 * Adaptive peak tracking normalizes output to 0-1.
 */
export class IntensityTracker {
  private ema = 0;
  private peak = 0.001; // avoid division by zero
  private readonly attackRate = 0.05;
  private readonly releaseRate = 0.95;
  private readonly peakDecay = 0.999;

  /**
   * Feed a new energy sample.
   * @param energy - Raw energy value (e.g., from AudioAnalyzer.getTotalEnergy())
   */
  push(energy: number): void {
    // Dual-rate EMA: fast attack, slow release
    const rate = energy > this.ema ? this.attackRate : this.releaseRate;
    this.ema = this.ema * rate + energy * (1 - rate);

    // Adaptive peak tracking
    if (energy > this.peak) {
      this.peak = energy;
    } else {
      this.peak *= this.peakDecay;
      if (this.peak < 0.001) this.peak = 0.001;
    }
  }

  /**
   * Get the current normalized intensity (0-1).
   */
  getIntensity(): number {
    return Math.min(1, Math.max(0, this.ema / this.peak));
  }

  /**
   * Get the raw EMA value (not normalized).
   */
  getRawEma(): number {
    return this.ema;
  }

  /**
   * Get the current adaptive peak value.
   */
  getPeak(): number {
    return this.peak;
  }

  reset(): void {
    this.ema = 0;
    this.peak = 0.001;
  }
}
