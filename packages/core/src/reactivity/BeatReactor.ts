/**
 * BeatReactor translates beat/audio data into visual reactivity values.
 * Each property decays over time and is "punched" on beat events.
 */
export class BeatReactor {
  /** Vertical bounce offset (pixels). Negative = upward punch. */
  private _bounceOffset = 0;

  /** Shake intensity for screen/glass shake. 0-1 range. */
  private _shakeIntensity = 0;

  /** Color pulse multiplier. 1.0 = peak, decays toward 0. */
  private _colorPulse = 0;

  /** Liquid splash force for particle spawning. */
  private _liquidSplashForce = 0;

  /** Table vibration amount. */
  private _tableVibration = 0;

  /** Current RMS level from audio analysis. */
  private _rms = 0;

  /** Current beat strength from the last detected beat. */
  private _beatStrength = 0;

  /** Surface wave intensity for liquid sloshing. Decays slowly for lingering effect. */
  private _surfaceWaveIntensity = 0;

  // -- Decay rates --
  private static readonly BOUNCE_DECAY = 8;
  private static readonly COLOR_PULSE_DECAY = 6;
  private static readonly SPLASH_DECAY = 5;
  private static readonly TABLE_VIBRATION_DECAY = 10;
  private static readonly SHAKE_DECAY = 4;
  private static readonly SURFACE_WAVE_DECAY = 2;

  // -- Strength multipliers --
  private static readonly BOUNCE_STRENGTH = 6;
  private static readonly SHAKE_RMS_MULTIPLIER = 3;
  private static readonly SPLASH_STRENGTH = 4;
  private static readonly TABLE_STRENGTH = 2;

  /**
   * Call on every detected beat.
   * @param strength - Beat strength, typically 1.0-3.0
   */
  onBeat(strength: number): void {
    this._beatStrength = strength;
    this._bounceOffset = -strength * BeatReactor.BOUNCE_STRENGTH;
    this._colorPulse = 1.0;
    this._liquidSplashForce = strength * BeatReactor.SPLASH_STRENGTH;
    this._tableVibration = strength * BeatReactor.TABLE_STRENGTH;
    this._surfaceWaveIntensity = Math.min(1.0, strength * 0.6);
  }

  /**
   * Call every frame with the current audio RMS value.
   * @param rms - Root mean square energy, 0-1 range
   */
  setRMS(rms: number): void {
    this._rms = rms;
    this._shakeIntensity = rms * BeatReactor.SHAKE_RMS_MULTIPLIER;
  }

  /**
   * Update all reactive values. Call once per frame.
   * @param dt - Delta time in seconds
   */
  update(dt: number): void {
    // Exponential decay: value * e^(-rate * dt)
    // For the bounce, we decay toward 0
    this._bounceOffset *= Math.exp(-BeatReactor.BOUNCE_DECAY * dt);

    // Color pulse decays toward 0
    this._colorPulse *= Math.exp(-BeatReactor.COLOR_PULSE_DECAY * dt);

    // Splash force decays
    this._liquidSplashForce *= Math.exp(-BeatReactor.SPLASH_DECAY * dt);

    // Table vibration decays quickly
    this._tableVibration *= Math.exp(-BeatReactor.TABLE_VIBRATION_DECAY * dt);

    // Shake intensity tracks RMS directly, so we apply a gentle decay
    // only when RMS drops to keep it responsive
    this._shakeIntensity *= Math.exp(-BeatReactor.SHAKE_DECAY * dt);

    // Surface wave decays slowly for lingering sloshing
    this._surfaceWaveIntensity *= Math.exp(-BeatReactor.SURFACE_WAVE_DECAY * dt);

    // Clamp tiny values to zero for performance
    if (Math.abs(this._bounceOffset) < 0.01) this._bounceOffset = 0;
    if (this._colorPulse < 0.001) this._colorPulse = 0;
    if (this._liquidSplashForce < 0.01) this._liquidSplashForce = 0;
    if (this._tableVibration < 0.01) this._tableVibration = 0;
    if (this._shakeIntensity < 0.001) this._shakeIntensity = 0;
    if (this._surfaceWaveIntensity < 0.001) this._surfaceWaveIntensity = 0;
  }

  /**
   * Reset all reactive values to zero.
   */
  reset(): void {
    this._bounceOffset = 0;
    this._shakeIntensity = 0;
    this._colorPulse = 0;
    this._liquidSplashForce = 0;
    this._tableVibration = 0;
    this._rms = 0;
    this._beatStrength = 0;
    this._surfaceWaveIntensity = 0;
  }

  // -- Getters --

  get bounceOffset(): number {
    return this._bounceOffset;
  }

  get shakeIntensity(): number {
    return this._shakeIntensity;
  }

  get colorPulse(): number {
    return this._colorPulse;
  }

  get liquidSplashForce(): number {
    return this._liquidSplashForce;
  }

  get tableVibration(): number {
    return this._tableVibration;
  }

  get rms(): number {
    return this._rms;
  }

  get beatStrength(): number {
    return this._beatStrength;
  }

  get surfaceWaveIntensity(): number {
    return this._surfaceWaveIntensity;
  }
}
