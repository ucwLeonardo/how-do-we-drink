import { EventEmitter } from 'eventemitter3';
import type { AudioBusEvents, AudioFeatures, BeatEvent } from './types.js';
import { AudioAnalyzer } from './AudioAnalyzer.js';
import { BeatDetector } from './BeatDetector.js';
import { FeatureExtractor } from './FeatureExtractor.js';
import { GenreClassifier } from './GenreClassifier.js';

/**
 * Central audio event bus. Wires AudioAnalyzer, BeatDetector,
 * FeatureExtractor, and GenreClassifier together and emits
 * unified events: beat, bpm, genre, features.
 */
export class AudioBus extends EventEmitter<AudioBusEvents> {
  private analyzer: AudioAnalyzer | null = null;
  private beatDetector: BeatDetector;
  private featureExtractor: FeatureExtractor;
  private genreClassifier: GenreClassifier;
  private rafId: number | null = null;
  private running = false;
  private startTime = 0;

  constructor() {
    super();
    this.beatDetector = new BeatDetector();
    this.featureExtractor = new FeatureExtractor();
    this.genreClassifier = new GenreClassifier();

    // Wire beat detector callbacks
    this.beatDetector.onBeat = (event: BeatEvent) => {
      this.emit('beat', event);
    };

    this.beatDetector.onBpm = (bpm: number) => {
      this.genreClassifier.setBpm(bpm);
      this.emit('bpm', bpm);
    };

    // Wire feature extractor callback
    this.featureExtractor.onFeatures = (features: AudioFeatures) => {
      this.emit('features', features);

      // Run genre classification on each feature frame
      const result = this.genreClassifier.classify(features);
      if (result) {
        this.emit('genre', result);
      }
    };
  }

  /** Start processing audio from the given context and source node. */
  async start(audioCtx: AudioContext, source: AudioNode): Promise<void> {
    if (this.running) return;

    this.analyzer = new AudioAnalyzer(audioCtx, source);
    await this.featureExtractor.start(audioCtx, source);

    this.startTime = audioCtx.currentTime;
    this.running = true;
    this.tick();
  }

  private tick = (): void => {
    if (!this.running || !this.analyzer) return;

    this.analyzer.update();
    const bassEnergy = this.analyzer.getBassEnergy();
    const now = performance.now() / 1000;
    this.beatDetector.process(bassEnergy, now);

    this.rafId = requestAnimationFrame(this.tick);
  };

  stop(): void {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.featureExtractor.stop();
    if (this.analyzer) {
      this.analyzer.dispose();
      this.analyzer = null;
    }
  }

  getAnalyzer(): AudioAnalyzer | null {
    return this.analyzer;
  }

  getBeatDetector(): BeatDetector {
    return this.beatDetector;
  }

  getGenreClassifier(): GenreClassifier {
    return this.genreClassifier;
  }

  dispose(): void {
    this.stop();
    this.featureExtractor.dispose();
    this.beatDetector.reset();
    this.genreClassifier.reset();
    this.removeAllListeners();
  }
}
