import type { AudioFeatures } from './types.js';

/**
 * Meyda integration for per-frame audio feature extraction.
 * Extracts RMS, energy, spectral centroid, ZCR, MFCC, and computes bass ratio.
 */
export class FeatureExtractor {
  private meydaAnalyzer: any = null;
  private running = false;

  public onFeatures: ((features: AudioFeatures) => void) | null = null;

  /**
   * Start extracting features from the given audio source.
   * Handles both ESM and CJS import styles for Meyda.
   */
  async start(audioCtx: AudioContext, source: AudioNode): Promise<void> {
    if (this.running) return;

    let Meyda: any;
    try {
      // ESM import
      const mod = await import('meyda');
      Meyda = mod.default ?? mod;
    } catch {
      // Fallback: global
      Meyda = (globalThis as any).Meyda;
    }

    if (!Meyda) {
      console.warn('[FeatureExtractor] Meyda not available, skipping.');
      return;
    }

    const bufferSize = 512;

    this.meydaAnalyzer = Meyda.createMeydaAnalyzer({
      audioContext: audioCtx,
      source,
      bufferSize,
      featureExtractors: [
        'rms',
        'energy',
        'spectralCentroid',
        'zcr',
        'mfcc',
      ],
      callback: (features: any) => {
        if (!features || !this.running) return;

        const rms: number = features.rms ?? 0;
        const energy: number = features.energy ?? 0;
        const spectralCentroid: number = features.spectralCentroid ?? 0;
        const zcr: number = features.zcr ?? 0;
        const mfcc: number[] = features.mfcc ?? [];

        // Bass ratio: approximate from spectral centroid
        // Lower centroid = more bass energy relative to total
        const maxCentroid = audioCtx.sampleRate / 2;
        const bassRatio =
          maxCentroid > 0
            ? Math.max(0, 1 - spectralCentroid / (maxCentroid * 0.3))
            : 0;

        const result: AudioFeatures = {
          rms,
          energy,
          spectralCentroid,
          zcr,
          bassRatio: Math.min(1, Math.max(0, bassRatio)),
          mfcc,
        };

        this.onFeatures?.(result);
      },
    });

    this.meydaAnalyzer.start();
    this.running = true;
  }

  stop(): void {
    if (this.meydaAnalyzer && this.running) {
      this.meydaAnalyzer.stop();
      this.running = false;
    }
  }

  dispose(): void {
    this.stop();
    if (this.meydaAnalyzer) {
      this.meydaAnalyzer.stop();
      this.meydaAnalyzer = null;
    }
  }
}
