/**
 * AudioAnalyzer wraps the Web Audio API AnalyserNode, providing convenient
 * access to frequency and time-domain data as well as band-specific energy
 * readings used downstream by the beat detector and feature extractor.
 */
export class AudioAnalyzer {
  private analyser: AnalyserNode;
  private freqData: Float32Array;
  private timeData: Float32Array;
  private ctx: AudioContext;
  private disposed = false;

  constructor(audioContext: AudioContext) {
    this.ctx = audioContext;
    this.analyser = audioContext.createAnalyser();
    this.analyser.fftSize = 2048;
    this.analyser.smoothingTimeConstant = 0.8;

    const binCount = this.analyser.frequencyBinCount; // fftSize / 2 = 1024
    this.freqData = new Float32Array(binCount);
    this.timeData = new Float32Array(binCount);
  }

  /** Connect an upstream AudioNode into this analyzer. */
  connect(source: AudioNode): void {
    source.connect(this.analyser);
  }

  /** Disconnect the analyzer from the audio graph. */
  disconnect(): void {
    try {
      this.analyser.disconnect();
    } catch {
      // Already disconnected -- safe to ignore.
    }
  }

  /** The underlying AnalyserNode (useful for chaining). */
  get node(): AnalyserNode {
    return this.analyser;
  }

  /** Number of frequency bins (fftSize / 2). */
  get binCount(): number {
    return this.analyser.frequencyBinCount;
  }

  /** Sample rate of the owning AudioContext. */
  get sampleRate(): number {
    return this.ctx.sampleRate;
  }

  /**
   * Return the latest frequency-domain data (in dB).
   * The returned array is reused between calls -- copy if you need to keep it.
   */
  getFrequencyData(): Float32Array {
    this.analyser.getFloatFrequencyData(this.freqData as Float32Array<ArrayBuffer>);
    return this.freqData;
  }

  /**
   * Return the latest time-domain waveform data.
   * The returned array is reused between calls -- copy if you need to keep it.
   */
  getTimeDomainData(): Float32Array {
    this.analyser.getFloatTimeDomainData(this.timeData as Float32Array<ArrayBuffer>);
    return this.timeData;
  }

  // ── Band energy helpers ───────────────────────────────────────────────

  /**
   * Compute the linear energy in a frequency band by converting dB values
   * back to linear, squaring, and summing. Returns 0 when the band is empty
   * or the analyser has been disposed.
   */
  private bandEnergy(lowHz: number, highHz: number): number {
    if (this.disposed) return 0;

    const nyquist = this.sampleRate / 2;
    const binWidth = nyquist / this.binCount;
    const loIdx = Math.max(0, Math.floor(lowHz / binWidth));
    const hiIdx = Math.min(this.binCount - 1, Math.floor(highHz / binWidth));

    if (loIdx > hiIdx) return 0;

    // Make sure we have fresh data.
    this.analyser.getFloatFrequencyData(this.freqData as Float32Array<ArrayBuffer>);

    let sum = 0;
    for (let i = loIdx; i <= hiIdx; i++) {
      // freqData is in dB; convert to linear power.
      const linear = Math.pow(10, this.freqData[i] / 20);
      sum += linear * linear;
    }

    return sum;
  }

  /** Energy in the bass band (60 -- 200 Hz). */
  getBassEnergy(): number {
    return this.bandEnergy(60, 200);
  }

  /** Energy in the mid band (200 -- 2000 Hz). */
  getMidEnergy(): number {
    return this.bandEnergy(200, 2000);
  }

  /** Energy in the high band (2000 -- 8000 Hz). */
  getHighEnergy(): number {
    return this.bandEnergy(2000, 8000);
  }

  /** Total energy across audible spectrum (20 -- 20000 Hz). */
  getTotalEnergy(): number {
    return this.bandEnergy(20, 20000);
  }

  /** Tear down the analyser and release resources. */
  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.disconnect();
  }
}
