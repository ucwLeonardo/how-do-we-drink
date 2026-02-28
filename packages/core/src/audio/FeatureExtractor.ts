import type { AudioAnalyzer } from './AudioAnalyzer';
import type { AudioFeatures } from './types';

// ---------------------------------------------------------------------------
// Meyda import -- handle both ESM default and CJS module.exports shapes.
// The library ships several bundle flavours; at build-time the bundler may
// resolve it differently than at test-time with a CJS require.  We import
// the default export and, if it looks like a CJS wrapper, unwrap it.
// ---------------------------------------------------------------------------
import MeydaDefault from 'meyda';

// At runtime `MeydaDefault` may be `{ default: { createMeydaAnalyzer, ... } }`
// when going through certain bundler configurations.
const Meyda: typeof MeydaDefault =
  (MeydaDefault as any).default ?? MeydaDefault;

// Type alias for the MeydaAnalyzer instance returned by the factory.
type MeydaAnalyzerInstance = ReturnType<typeof Meyda.createMeydaAnalyzer>;

/**
 * FeatureExtractor wraps Meyda to continuously extract perceptual audio
 * features and combines them with band-energy data from AudioAnalyzer to
 * compute the bassRatio metric used by the genre classifier.
 */
export class FeatureExtractor {
  private meydaAnalyzer: MeydaAnalyzerInstance | null = null;
  private analyzer: AudioAnalyzer | null = null;
  private running = false;

  /** Called each time a new feature frame is ready. */
  onFeatures: ((features: AudioFeatures) => void) | null = null;

  /**
   * Initialise the Meyda analyzer.
   *
   * @param audioContext - The page's AudioContext.
   * @param source      - The AudioNode to analyse (e.g. a MediaElementSource).
   * @param analyzer    - The AudioAnalyzer instance (for band energy reads).
   */
  init(
    audioContext: AudioContext,
    source: AudioNode,
    analyzer: AudioAnalyzer,
  ): void {
    this.analyzer = analyzer;

    this.meydaAnalyzer = Meyda.createMeydaAnalyzer({
      audioContext,
      source,
      bufferSize: 512,
      featureExtractors: [
        'rms',
        'energy',
        'spectralCentroid',
        'zcr',
        'mfcc',
      ] as const,
      numberOfMFCCCoefficients: 13,
      callback: (features: Record<string, any> | null) => {
        if (!features) return;
        this.handleFeatures(features);
      },
    } as any);
  }

  /** Begin extraction. Meyda will call back on each internal buffer fill. */
  start(): void {
    if (this.running || !this.meydaAnalyzer) return;
    this.running = true;
    this.meydaAnalyzer.start();
  }

  /** Pause extraction (can be resumed with start()). */
  stop(): void {
    if (!this.running || !this.meydaAnalyzer) return;
    this.running = false;
    try {
      this.meydaAnalyzer.stop();
    } catch {
      // Meyda may throw if the SPN is already disconnected.
    }
  }

  /** Stop and release all resources. */
  dispose(): void {
    this.stop();
    this.meydaAnalyzer = null;
    this.analyzer = null;
    this.onFeatures = null;
  }

  // ── Internal ──────────────────────────────────────────────────────────

  private handleFeatures(raw: Record<string, any>): void {
    const rms = this.safeNumber(raw.rms);
    const energy = this.safeNumber(raw.energy);
    const spectralCentroid = this.safeNumber(raw.spectralCentroid);
    const zcr = this.safeNumber(raw.zcr);
    const mfcc: number[] = Array.isArray(raw.mfcc)
      ? (raw.mfcc as number[]).map((v) => (Number.isFinite(v) ? v : 0))
      : [];

    const bassRatio = this.computeBassRatio();

    const features: AudioFeatures = {
      rms,
      energy,
      spectralCentroid,
      zcr,
      bassRatio,
      mfcc,
    };

    this.onFeatures?.(features);
  }

  /**
   * Compute the ratio of bass energy (60-200 Hz) to total audible energy.
   * Returns 0 when the analyzer is unavailable or total energy is zero.
   */
  private computeBassRatio(): number {
    if (!this.analyzer) return 0;
    const bass = this.analyzer.getBassEnergy();
    const total = this.analyzer.getTotalEnergy();
    if (total <= 0) return 0;
    return Math.min(1, Math.max(0, bass / total));
  }

  /** Safely coerce a value to a finite number, defaulting to 0. */
  private safeNumber(value: unknown): number {
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }
}
