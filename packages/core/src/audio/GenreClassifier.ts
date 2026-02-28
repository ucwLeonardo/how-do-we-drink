import type { AudioFeatures, Genre, GenreResult } from './types';

// ---------------------------------------------------------------------------
// Heuristic genre classifier based on Gaussian scoring of audio features.
//
// For each genre we define an "ideal" feature vector (BPM, spectralCentroid,
// energy, bassRatio) and a sigma (spread) for each dimension.  The score for
// one dimension is:
//
//   score = exp( -0.5 * ((value - ideal) / sigma)^2 )
//
// The total genre score is the product of per-dimension scores (i.e. the joint
// probability under the assumption that dimensions are independent Gaussians).
//
// To avoid flickering, the classifier requires 3 consecutive consistent
// top-genre results before emitting a genre change.
// ---------------------------------------------------------------------------

interface GenreProfile {
  bpm: { ideal: number; sigma: number };
  spectralCentroid: { ideal: number; sigma: number };
  energy: { ideal: number; sigma: number };
  bassRatio: { ideal: number; sigma: number };
}

const GENRE_PROFILES: Record<Genre, GenreProfile> = {
  jazz: {
    bpm: { ideal: 100, sigma: 30 },
    spectralCentroid: { ideal: 3000, sigma: 1500 },
    energy: { ideal: 0.02, sigma: 0.02 },
    bassRatio: { ideal: 0.3, sigma: 0.2 },
  },
  pop: {
    bpm: { ideal: 120, sigma: 20 },
    spectralCentroid: { ideal: 4000, sigma: 1500 },
    energy: { ideal: 0.05, sigma: 0.03 },
    bassRatio: { ideal: 0.35, sigma: 0.2 },
  },
  rock: {
    bpm: { ideal: 130, sigma: 25 },
    spectralCentroid: { ideal: 3500, sigma: 1500 },
    energy: { ideal: 0.08, sigma: 0.04 },
    bassRatio: { ideal: 0.5, sigma: 0.15 },
  },
  reggae: {
    bpm: { ideal: 75, sigma: 15 },
    spectralCentroid: { ideal: 2000, sigma: 1000 },
    energy: { ideal: 0.04, sigma: 0.03 },
    bassRatio: { ideal: 0.45, sigma: 0.2 },
  },
  electronic: {
    bpm: { ideal: 128, sigma: 15 },
    spectralCentroid: { ideal: 5000, sigma: 2000 },
    energy: { ideal: 0.1, sigma: 0.05 },
    bassRatio: { ideal: 0.4, sigma: 0.2 },
  },
  classical: {
    bpm: { ideal: 80, sigma: 30 },
    spectralCentroid: { ideal: 2500, sigma: 1500 },
    energy: { ideal: 0.01, sigma: 0.015 },
    bassRatio: { ideal: 0.2, sigma: 0.15 },
  },
  unknown: {
    // Flat profile -- acts as a uniform prior.
    bpm: { ideal: 100, sigma: 1000 },
    spectralCentroid: { ideal: 3000, sigma: 10000 },
    energy: { ideal: 0.05, sigma: 1000 },
    bassRatio: { ideal: 0.3, sigma: 1000 },
  },
};

const CONSISTENCY_REQUIRED = 3;

export class GenreClassifier {
  private currentGenre: Genre = 'unknown';
  private candidateGenre: Genre = 'unknown';
  private candidateStreak = 0;

  /** Callback fired when the classified genre changes. */
  onGenre: ((result: GenreResult) => void) | null = null;

  /**
   * Call once per feature frame.
   *
   * @param features - The latest AudioFeatures from the FeatureExtractor.
   * @param bpm      - The current estimated BPM (0 if unknown).
   */
  process(features: AudioFeatures, bpm: number): void {
    const scores = this.score(features, bpm);
    const topGenre = this.topGenre(scores);

    // Consistency gate: require CONSISTENCY_REQUIRED consecutive identical
    // top-genre results before switching.
    if (topGenre === this.candidateGenre) {
      this.candidateStreak++;
    } else {
      this.candidateGenre = topGenre;
      this.candidateStreak = 1;
    }

    if (
      this.candidateStreak >= CONSISTENCY_REQUIRED &&
      this.candidateGenre !== this.currentGenre
    ) {
      this.currentGenre = this.candidateGenre;

      const total = Object.values(scores).reduce((a, b) => a + b, 0);
      const confidence = total > 0 ? (scores[this.currentGenre] ?? 0) / total : 0;

      const result: GenreResult = {
        genre: this.currentGenre,
        confidence,
        scores,
      };

      this.onGenre?.(result);
    }
  }

  /** Return the current genre (may be 'unknown' before enough data). */
  getGenre(): Genre {
    return this.currentGenre;
  }

  /** Reset classification state. */
  reset(): void {
    this.currentGenre = 'unknown';
    this.candidateGenre = 'unknown';
    this.candidateStreak = 0;
  }

  /** Tear down. */
  dispose(): void {
    this.onGenre = null;
    this.reset();
  }

  // ── Scoring ───────────────────────────────────────────────────────────

  /**
   * Compute a score for every genre. The 'unknown' genre is excluded from the
   * output because it only serves as the initial state.
   */
  private score(features: AudioFeatures, bpm: number): Record<string, number> {
    const results: Record<string, number> = {};

    for (const [genre, profile] of Object.entries(GENRE_PROFILES)) {
      if (genre === 'unknown') continue;

      const s =
        this.gaussian(bpm, profile.bpm.ideal, profile.bpm.sigma) *
        this.gaussian(
          features.spectralCentroid,
          profile.spectralCentroid.ideal,
          profile.spectralCentroid.sigma,
        ) *
        this.gaussian(features.energy, profile.energy.ideal, profile.energy.sigma) *
        this.gaussian(
          features.bassRatio,
          profile.bassRatio.ideal,
          profile.bassRatio.sigma,
        );

      results[genre] = s;
    }

    return results;
  }

  /** Gaussian kernel: exp(-0.5 * ((value - ideal) / sigma)^2). */
  private gaussian(value: number, ideal: number, sigma: number): number {
    if (sigma <= 0) return 1;
    const z = (value - ideal) / sigma;
    return Math.exp(-0.5 * z * z);
  }

  /** Find the genre with the highest score. */
  private topGenre(scores: Record<string, number>): Genre {
    let best: Genre = 'unknown';
    let bestScore = -1;

    for (const [genre, score] of Object.entries(scores)) {
      if (score > bestScore) {
        bestScore = score;
        best = genre as Genre;
      }
    }

    return best;
  }
}
