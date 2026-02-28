// Public API for the audio analysis pipeline.
export { AudioAnalyzer } from './AudioAnalyzer';
export { AudioBus } from './AudioBus';
export { BeatDetector } from './BeatDetector';
export { FeatureExtractor } from './FeatureExtractor';
export { GenreClassifier } from './GenreClassifier';
export { SoundManager } from './SoundManager';
export type { SoundName } from './SoundManager';

export type {
  AudioBusEvents,
  AudioFeatures,
  BeatEvent,
  Genre,
  GenreResult,
} from './types';
