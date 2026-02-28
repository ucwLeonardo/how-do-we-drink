import { MAX_DELTA_TIME } from './constants.js';

export type UpdateCallback = (dt: number) => void;

/**
 * RequestAnimationFrame-based game loop with dt capping.
 */
export class GameLoop {
  private rafId: number | null = null;
  private lastTime = 0;
  private running = false;
  private updateFn: UpdateCallback | null = null;
  private fpsAccumulator = 0;
  private fpsFrameCount = 0;
  private currentFps = 0;

  /** Set the per-frame update callback. */
  onUpdate(fn: UpdateCallback): void {
    this.updateFn = fn;
  }

  /** Start the game loop. */
  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.tick();
  }

  /** Stop the game loop. */
  stop(): void {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private tick = (): void => {
    if (!this.running) return;

    const now = performance.now();
    let dt = (now - this.lastTime) / 1000; // to seconds
    this.lastTime = now;

    // Cap delta time to prevent spiral of death
    if (dt > MAX_DELTA_TIME) {
      dt = MAX_DELTA_TIME;
    }

    // FPS tracking
    this.fpsAccumulator += dt;
    this.fpsFrameCount++;
    if (this.fpsAccumulator >= 1) {
      this.currentFps = this.fpsFrameCount;
      this.fpsFrameCount = 0;
      this.fpsAccumulator -= 1;
    }

    this.updateFn?.(dt);

    this.rafId = requestAnimationFrame(this.tick);
  };

  getFps(): number {
    return this.currentFps;
  }

  isRunning(): boolean {
    return this.running;
  }

  dispose(): void {
    this.stop();
    this.updateFn = null;
  }
}
