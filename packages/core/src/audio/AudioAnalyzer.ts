/**
 * Web Audio AnalyserNode wrapper for frequency-domain analysis.
 * Splits spectrum into bass / mid / high energy bands.
 */
export class AudioAnalyzer {
  private analyser: AnalyserNode;
  private freqData: Float32Array;
  private sampleRate: number;

  constructor(audioCtx: AudioContext, source: AudioNode, fftSize = 2048) {
    this.analyser = audioCtx.createAnalyser();
    this.analyser.fftSize = fftSize;
    this.analyser.smoothingTimeConstant = 0.8;
    source.connect(this.analyser);

    this.freqData = new Float32Array(this.analyser.frequencyBinCount);
    this.sampleRate = audioCtx.sampleRate;
  }

  /** Refresh the internal frequency data snapshot. */
  update(): void {
    this.analyser.getFloatFrequencyData(this.freqData);
  }

  /** Frequency resolution per bin in Hz. */
  private get binHz(): number {
    return this.sampleRate / (this.analyser.frequencyBinCount * 2);
  }

  /** Convert a dB value to linear power (0-1 range, clamped). */
  private dbToLinear(db: number): number {
    // AnalyserNode returns dBFS; -100 is silence, 0 is max
    const clamped = Math.max(-100, Math.min(0, db));
    return Math.pow(10, clamped / 20);
  }

  /** Sum linear power across a frequency range. */
  private bandEnergy(lowHz: number, highHz: number): number {
    const lowBin = Math.max(0, Math.floor(lowHz / this.binHz));
    const highBin = Math.min(
      this.freqData.length - 1,
      Math.ceil(highHz / this.binHz),
    );
    let sum = 0;
    for (let i = lowBin; i <= highBin; i++) {
      sum += this.dbToLinear(this.freqData[i]);
    }
    const count = highBin - lowBin + 1;
    return count > 0 ? sum / count : 0;
  }

  /** Bass energy (60-200 Hz). */
  getBassEnergy(): number {
    return this.bandEnergy(60, 200);
  }

  /** Mid energy (200-2000 Hz). */
  getMidEnergy(): number {
    return this.bandEnergy(200, 2000);
  }

  /** High energy (2000-8000 Hz). */
  getHighEnergy(): number {
    return this.bandEnergy(2000, 8000);
  }

  /** Total energy across audible range. */
  getTotalEnergy(): number {
    return this.bandEnergy(20, 20000);
  }

  /** Access the underlying AnalyserNode. */
  getNode(): AnalyserNode {
    return this.analyser;
  }

  dispose(): void {
    this.analyser.disconnect();
  }
}
