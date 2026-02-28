import EventEmitter from 'eventemitter3';
import { AudioAnalyzer } from './AudioAnalyzer';
import { BeatDetector } from './BeatDetector';
import { FeatureExtractor } from './FeatureExtractor';
import { GenreClassifier } from './GenreClassifier';
import type { AudioBusEvents, AudioFeatures, BeatEvent, GenreResult } from './types';

/**
 * AudioBus is the top-level orchestrator for the audio analysis pipeline.
 *
 * It wires together:
 *   - AudioAnalyzer   (Web Audio AnalyserNode wrapper)
 *   - BeatDetector    (bass-energy onset detection)
 *   - FeatureExtractor (Meyda integration)
 *   - GenreClassifier  (heuristic genre scoring)
 *
 * External consumers subscribe to typed events:
 *   - 'beat'     : BeatEvent
 *   - 'bpm'      : number
 *   - 'genre'    : GenreResult
 *   - 'features' : AudioFeatures
 */
export class AudioBus extends EventEmitter<AudioBusEvents> {
  private analyzer: AudioAnalyzer | null = null;
  private beatDetector: BeatDetector | null = null;
  private featureExtractor: FeatureExtractor | null = null;
  private genreClassifier: GenreClassifier | null = null;
  private audioContext: AudioContext | null = null;
  private rafId: number | null = null;
  private running = false;

  // Latest state for on-demand queries.
  private latestBpm = 0;
  private latestFeatures: AudioFeatures | null = null;

  /**
   * Start the audio analysis pipeline.
   *
   * @param audioContext - An active AudioContext.
   * @param source      - An AudioNode to analyse (e.g. MediaElementAudioSourceNode).
   */
  start(audioContext: AudioContext, source: AudioNode): void {
    if (this.running) {
      this.stop();
    }

    this.audioContext = audioContext;

    // 1. AudioAnalyzer
    this.analyzer = new AudioAnalyzer(audioContext);
    this.analyzer.connect(source);

    // 2. BeatDetector
    this.beatDetector = new BeatDetector();
    this.beatDetector.onBeat = (event: BeatEvent) => {
      this.emit('beat', event);
    };
    this.beatDetector.onBpm = (bpm: number) => {
      this.latestBpm = bpm;
      this.emit('bpm', bpm);
    };

    // 3. GenreClassifier
    this.genreClassifier = new GenreClassifier();
    this.genreClassifier.onGenre = (result: GenreResult) => {
      this.emit('genre', result);
    };

    // 4. FeatureExtractor (Meyda)
    this.featureExtractor = new FeatureExtractor();
    this.featureExtractor.onFeatures = (features: AudioFeatures) => {
      this.latestFeatures = features;
      this.emit('features', features);

      // Feed the genre classifier with each feature frame.
      this.genreClassifier?.process(features, this.latestBpm);
    };

    this.featureExtractor.init(audioContext, source, this.analyzer);
    this.featureExtractor.start();

    // 5. Start the animation-frame loop for the beat detector.
    this.running = true;
    this.tick();
  }

  /** Stop and tear down the entire pipeline. */
  stop(): void {
    this.running = false;

    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    this.featureExtractor?.dispose();
    this.featureExtractor = null;

    this.beatDetector?.dispose();
    this.beatDetector = null;

    this.genreClassifier?.dispose();
    this.genreClassifier = null;

    this.analyzer?.dispose();
    this.analyzer = null;

    this.audioContext = null;
    this.latestBpm = 0;
    this.latestFeatures = null;
  }

  /** Whether the pipeline is currently active. */
  get isRunning(): boolean {
    return this.running;
  }

  /** Latest estimated BPM (0 if not yet determined). */
  getBpm(): number {
    return this.latestBpm;
  }

  /** Latest feature snapshot (null before first frame). */
  getFeatures(): AudioFeatures | null {
    return this.latestFeatures;
  }

  /** Current classified genre string. */
  getGenre(): string {
    return this.genreClassifier?.getGenre() ?? 'unknown';
  }

  // ── Frame loop ────────────────────────────────────────────────────────

  private tick = (): void => {
    if (!this.running) return;

    if (this.analyzer && this.beatDetector && this.audioContext) {
      this.beatDetector.process(this.analyzer, this.audioContext.currentTime);
    }

    this.rafId = requestAnimationFrame(this.tick);
  };
}
