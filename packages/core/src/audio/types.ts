/**
 * Audio feature data extracted from the current audio frame.
 */
export interface AudioFeatures {
  /** Root mean square amplitude (volume level). */
  rms: number;
  /** Total signal energy. */
  energy: number;
  /** Spectral centroid (brightness indicator). */
  spectralCentroid: number;
  /** Zero-crossing rate (noisiness indicator). */
  zcr: number;
  /** Ratio of bass energy (60-200Hz) to total energy. */
  bassRatio: number;
  /** Mel-frequency cepstral coefficients. */
  mfcc: number[];
}

/**
 * Emitted when a beat is detected.
 */
export interface BeatEvent {
  /** Timestamp of the beat in seconds (from AudioContext.currentTime). */
  time: number;
  /** Normalized beat strength (0-1). */
  strength: number;
  /** Whether this beat is bass-heavy. */
  isBass: boolean;
}

/**
 * Result of heuristic genre classification.
 */
export interface GenreResult {
  /** The classified genre. */
  genre: string;
  /** Confidence score (0-1). */
  confidence: number;
  /** Raw scores for each genre candidate. */
  scores: Record<string, number>;
}

/**
 * Known genre labels.
 */
export type Genre =
  | 'jazz'
  | 'pop'
  | 'rock'
  | 'reggae'
  | 'electronic'
  | 'classical'
  | 'unknown';

/**
 * Event map for the AudioBus EventEmitter.
 */
export interface AudioBusEvents {
  beat: (event: BeatEvent) => void;
  bpm: (bpm: number) => void;
  genre: (result: GenreResult) => void;
  features: (features: AudioFeatures) => void;
}
