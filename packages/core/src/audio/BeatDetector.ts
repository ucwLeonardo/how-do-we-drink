import type { AudioAnalyzer } from './AudioAnalyzer';
import type { BeatEvent } from './types';

/**
 * BeatDetector performs onset detection on the bass-band energy envelope.
 *
 * Algorithm:
 *   1. Read bass energy from the AudioAnalyzer each frame.
 *   2. Maintain a circular buffer (length 43 -- roughly 1 second at ~43 fps).
 *   3. A beat is detected when the current energy exceeds 1.5x the running
 *      average AND the energy slope is positive (rising edge).
 *   4. Inter-beat intervals are tracked; BPM is derived from the median of
 *      the last 12 intervals.
 *   5. A minimum refractory period prevents double-triggers.
 */

const HISTORY_SIZE = 43;
const BEAT_THRESHOLD = 1.5;
const IBI_HISTORY = 12;
const MIN_BEAT_INTERVAL_S = 0.2; // 300 BPM ceiling

export class BeatDetector {
  // Circular buffer for bass energy history.
  private history: Float32Array = new Float32Array(HISTORY_SIZE);
  private historyIdx = 0;
  private historyFilled = 0;

  // Slope detection state.
  private prevEnergy = 0;

  // Inter-beat interval tracking.
  private ibiBuffer: number[] = [];
  private lastBeatTime = 0;

  // Callbacks.
  onBeat: ((event: BeatEvent) => void) | null = null;
  onBpm: ((bpm: number) => void) | null = null;

  private currentBpm = 0;

  /**
   * Call once per animation / audio frame, passing the current AudioAnalyzer.
   * The detector reads bass energy and decides whether to fire a beat event.
   */
  process(analyzer: AudioAnalyzer, currentTime: number): void {
    const bass = analyzer.getBassEnergy();
    const total = analyzer.getTotalEnergy();

    // Push into circular buffer.
    this.history[this.historyIdx] = bass;
    this.historyIdx = (this.historyIdx + 1) % HISTORY_SIZE;
    if (this.historyFilled < HISTORY_SIZE) this.historyFilled++;

    // Running average.
    const avg = this.average();

    // Slope: positive means energy is rising.
    const slope = bass - this.prevEnergy;
    this.prevEnergy = bass;

    // Guard: need at least a partial history to have a meaningful average.
    if (this.historyFilled < 4) return;

    // Beat condition: current exceeds threshold AND slope is positive.
    const isOnset = bass > BEAT_THRESHOLD * avg && slope > 0;

    // Enforce refractory period.
    const elapsed = currentTime - this.lastBeatTime;
    if (!isOnset || elapsed < MIN_BEAT_INTERVAL_S) return;

    // --- Beat detected ---
    this.lastBeatTime = currentTime;

    // Compute beat strength (0-1), clamped.
    const strength =
      avg > 0 ? Math.min(1, Math.max(0, (bass - avg) / (avg + 1e-10))) : 0;

    // Is this beat bass-heavy?
    const isBass = total > 0 ? bass / total > 0.4 : false;

    const event: BeatEvent = { time: currentTime, strength, isBass };
    this.onBeat?.(event);

    // Track inter-beat intervals.
    if (this.ibiBuffer.length > 0 || elapsed < 2) {
      // Only push reasonable intervals (corresponding to 30-300 BPM).
      if (elapsed >= MIN_BEAT_INTERVAL_S && elapsed <= 2) {
        this.ibiBuffer.push(elapsed);
        if (this.ibiBuffer.length > IBI_HISTORY) {
          this.ibiBuffer.shift();
        }
      }
    }

    this.updateBpm();
  }

  /** Compute BPM from the median inter-beat interval. */
  private updateBpm(): void {
    if (this.ibiBuffer.length < 3) return;

    const sorted = [...this.ibiBuffer].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median =
      sorted.length % 2 === 0
        ? (sorted[mid - 1] + sorted[mid]) / 2
        : sorted[mid];

    if (median <= 0) return;

    const bpm = Math.round(60 / median);

    // Only emit when BPM actually changes.
    if (bpm !== this.currentBpm && bpm >= 30 && bpm <= 300) {
      this.currentBpm = bpm;
      this.onBpm?.(bpm);
    }
  }

  /** Average of the filled portion of the circular buffer. */
  private average(): number {
    if (this.historyFilled === 0) return 0;
    let sum = 0;
    for (let i = 0; i < this.historyFilled; i++) {
      sum += this.history[i];
    }
    return sum / this.historyFilled;
  }

  /** Current estimated BPM (0 if not yet determined). */
  getBpm(): number {
    return this.currentBpm;
  }

  /** Reset all internal state. */
  reset(): void {
    this.history.fill(0);
    this.historyIdx = 0;
    this.historyFilled = 0;
    this.prevEnergy = 0;
    this.ibiBuffer = [];
    this.lastBeatTime = 0;
    this.currentBpm = 0;
  }

  /** Tear down. */
  dispose(): void {
    this.onBeat = null;
    this.onBpm = null;
    this.reset();
  }
}
