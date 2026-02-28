import type { AudioFeatures, Genre, GenreResult } from './types.js';

/**
 * Lightweight genre classifier using Gaussian scoring across audio features.
 * Uses BPM, spectral centroid, ZCR, bass ratio, and energy as dimensions.
 * Applies a 3-frame consistency gate to avoid rapid genre switching.
 */

interface GenreProfile {
  bpm: { ideal: number; sigma: number };
  centroid: { ideal: number; sigma: number };
  zcr: { ideal: number; sigma: number };
  bassRatio: { ideal: number; sigma: number };
  energy: { ideal: number; sigma: number };
}

const GENRE_PROFILES: Record<Genre, GenreProfile> = {
  jazz: {
    bpm: { ideal: 100, sigma: 30 },
    centroid: { ideal: 2500, sigma: 1500 },
    zcr: { ideal: 40, sigma: 20 },
    bassRatio: { ideal: 0.5, sigma: 0.2 },
    energy: { ideal: 0.3, sigma: 0.15 },
  },
  pop: {
    bpm: { ideal: 120, sigma: 15 },
    centroid: { ideal: 3500, sigma: 1500 },
    zcr: { ideal: 60, sigma: 25 },
    bassRatio: { ideal: 0.4, sigma: 0.2 },
    energy: { ideal: 0.5, sigma: 0.2 },
  },
  rock: {
    bpm: { ideal: 130, sigma: 20 },
    centroid: { ideal: 4000, sigma: 2000 },
    zcr: { ideal: 80, sigma: 30 },
    bassRatio: { ideal: 0.45, sigma: 0.2 },
    energy: { ideal: 0.7, sigma: 0.2 },
  },
  reggae: {
    bpm: { ideal: 75, sigma: 15 },
    centroid: { ideal: 2000, sigma: 1000 },
    zcr: { ideal: 30, sigma: 15 },
    bassRatio: { ideal: 0.7, sigma: 0.15 },
    energy: { ideal: 0.4, sigma: 0.15 },
  },
  electronic: {
    bpm: { ideal: 128, sigma: 12 },
    centroid: { ideal: 5000, sigma: 2500 },
    zcr: { ideal: 90, sigma: 40 },
    bassRatio: { ideal: 0.55, sigma: 0.2 },
    energy: { ideal: 0.65, sigma: 0.2 },
  },
  classical: {
    bpm: { ideal: 80, sigma: 35 },
    centroid: { ideal: 2000, sigma: 1200 },
    zcr: { ideal: 25, sigma: 15 },
    bassRatio: { ideal: 0.35, sigma: 0.2 },
    energy: { ideal: 0.25, sigma: 0.15 },
  },
};

const ALL_GENRES: Genre[] = [
  'jazz',
  'pop',
  'rock',
  'reggae',
  'electronic',
  'classical',
];

export class GenreClassifier {
  private currentBpm = 0;
  private consistencyBuffer: Genre[] = [];
  private readonly consistencyRequired = 3;
  private lastGenre: Genre = 'jazz';
  private lastResult: GenreResult | null = null;

  /** Gaussian kernel: exp(-0.5 * ((val - ideal) / sigma)^2) */
  private gaussian(val: number, ideal: number, sigma: number): number {
    const z = (val - ideal) / sigma;
    return Math.exp(-0.5 * z * z);
  }

  private scoreGenre(genre: Genre, features: AudioFeatures): number {
    const p = GENRE_PROFILES[genre];
    const bpmScore = this.gaussian(this.currentBpm, p.bpm.ideal, p.bpm.sigma);
    const centroidScore = this.gaussian(
      features.spectralCentroid,
      p.centroid.ideal,
      p.centroid.sigma,
    );
    const zcrScore = this.gaussian(features.zcr, p.zcr.ideal, p.zcr.sigma);
    const bassScore = this.gaussian(
      features.bassRatio,
      p.bassRatio.ideal,
      p.bassRatio.sigma,
    );
    const energyScore = this.gaussian(
      features.energy,
      p.energy.ideal,
      p.energy.sigma,
    );

    // Weighted geometric mean
    return (
      Math.pow(bpmScore, 1.5) *
      Math.pow(centroidScore, 1.0) *
      Math.pow(zcrScore, 0.8) *
      Math.pow(bassScore, 1.2) *
      Math.pow(energyScore, 0.8)
    );
  }

  setBpm(bpm: number): void {
    this.currentBpm = bpm;
  }

  classify(features: AudioFeatures): GenreResult | null {
    const scores = {} as Record<Genre, number>;
    let maxScore = -1;
    let bestGenre: Genre = 'jazz';

    for (const genre of ALL_GENRES) {
      const s = this.scoreGenre(genre, features);
      scores[genre] = s;
      if (s > maxScore) {
        maxScore = s;
        bestGenre = genre;
      }
    }

    // Normalize scores
    const total = Object.values(scores).reduce((a, b) => a + b, 0);
    if (total > 0) {
      for (const genre of ALL_GENRES) {
        scores[genre] /= total;
      }
    }

    // Consistency gate: require 3 consecutive frames with same top genre
    this.consistencyBuffer.push(bestGenre);
    if (this.consistencyBuffer.length > this.consistencyRequired) {
      this.consistencyBuffer.shift();
    }

    const allSame = this.consistencyBuffer.every(
      (g) => g === bestGenre,
    );

    if (
      allSame &&
      this.consistencyBuffer.length >= this.consistencyRequired
    ) {
      if (bestGenre !== this.lastGenre || !this.lastResult) {
        this.lastGenre = bestGenre;
        this.lastResult = {
          genre: bestGenre,
          confidence: scores[bestGenre],
          scores,
        };
        return this.lastResult;
      }
    }

    return null; // No genre change
  }

  getCurrentGenre(): Genre {
    return this.lastGenre;
  }

  reset(): void {
    this.consistencyBuffer = [];
    this.lastGenre = 'jazz';
    this.lastResult = null;
    this.currentBpm = 0;
  }
}
