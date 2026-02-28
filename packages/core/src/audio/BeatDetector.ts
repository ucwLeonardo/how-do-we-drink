import type { BeatEvent } from './types.js';

/**
 * Onset-detection based beat detector.
 * Uses a circular buffer of bass energies and an adaptive threshold.
 */
export class BeatDetector {
  private readonly bufferSize = 43;
  private buffer: number[] = [];
  private bufferIndex = 0;
  private lastBeatTime = 0;
  private readonly refractoryPeriod = 0.2; // seconds
  private readonly thresholdMultiplier = 1.5;

  private prevEnergy = 0;
  private beatIntervals: number[] = [];
  private lastBeatTimestamp = 0;
  private currentBpm = 0;

  public onBeat: ((event: BeatEvent) => void) | null = null;
  public onBpm: ((bpm: number) => void) | null = null;

  constructor() {
    for (let i = 0; i < this.bufferSize; i++) {
      this.buffer.push(0);
    }
  }

  /** Call once per frame with bass energy and current time in seconds. */
  process(bassEnergy: number, currentTime: number): void {
    // Write into circular buffer
    this.buffer[this.bufferIndex % this.bufferSize] = bassEnergy;
    this.bufferIndex++;

    // Compute average energy
    let sum = 0;
    for (let i = 0; i < this.bufferSize; i++) {
      sum += this.buffer[i];
    }
    const avg = sum / this.bufferSize;

    // Positive slope check
    const slope = bassEnergy - this.prevEnergy;
    this.prevEnergy = bassEnergy;

    // Beat detection: current energy above threshold AND rising
    const threshold = avg * this.thresholdMultiplier;
    const elapsed = currentTime - this.lastBeatTime;

    if (
      bassEnergy > threshold &&
      slope > 0 &&
      elapsed > this.refractoryPeriod &&
      avg > 0.001 // silence gate
    ) {
      this.lastBeatTime = currentTime;
      const strength = Math.min(1, (bassEnergy - threshold) / (avg + 0.001));

      const event: BeatEvent = {
        time: currentTime,
        strength: Math.max(0.1, strength),
        isBass: true,
      };

      // BPM tracking
      if (this.lastBeatTimestamp > 0) {
        const interval = currentTime - this.lastBeatTimestamp;
        if (interval > 0.25 && interval < 2.0) {
          this.beatIntervals.push(interval);
          if (this.beatIntervals.length > 12) {
            this.beatIntervals.shift();
          }
          this.updateBpm();
        }
      }
      this.lastBeatTimestamp = currentTime;

      this.onBeat?.(event);
    }
  }

  private updateBpm(): void {
    if (this.beatIntervals.length < 4) return;

    // Median of intervals for robustness
    const sorted = [...this.beatIntervals].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median =
      sorted.length % 2 === 0
        ? (sorted[mid - 1] + sorted[mid]) / 2
        : sorted[mid];

    const bpm = Math.round(60 / median);
    if (bpm >= 40 && bpm <= 220 && bpm !== this.currentBpm) {
      this.currentBpm = bpm;
      this.onBpm?.(bpm);
    }
  }

  getBpm(): number {
    return this.currentBpm;
  }

  reset(): void {
    this.buffer = [];
    for (let i = 0; i < this.bufferSize; i++) {
      this.buffer.push(0);
    }
    this.bufferIndex = 0;
    this.prevEnergy = 0;
    this.beatIntervals = [];
    this.lastBeatTime = 0;
    this.lastBeatTimestamp = 0;
    this.currentBpm = 0;
  }
}
