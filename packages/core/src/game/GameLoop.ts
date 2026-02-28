import { MAX_DELTA_TIME } from './constants';

export type UpdateCallback = (dt: number) => void;

/**
 * GameLoop manages a requestAnimationFrame loop with delta time capping.
 * It calls the provided update function each frame with dt in seconds.
 */
export class GameLoop {
  private _running = false;
  private _rafId: number | null = null;
  private _lastTime = 0;
  private _updateFn: UpdateCallback;
  private _frameCount = 0;
  private _totalTime = 0;

  constructor(updateFn: UpdateCallback) {
    this._updateFn = updateFn;
  }

  /**
   * Start the game loop.
   */
  start(): void {
    if (this._running) return;
    this._running = true;
    this._lastTime = performance.now();
    this._frameCount = 0;
    this._totalTime = 0;
    this.tick();
  }

  /**
   * Stop the game loop.
   */
  stop(): void {
    this._running = false;
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  /**
   * Whether the loop is currently running.
   */
  get running(): boolean {
    return this._running;
  }

  /**
   * Total number of frames rendered since start.
   */
  get frameCount(): number {
    return this._frameCount;
  }

  /**
   * Average FPS since start.
   */
  get averageFPS(): number {
    return this._totalTime > 0 ? this._frameCount / this._totalTime : 0;
  }

  private tick = (): void => {
    if (!this._running) return;

    const now = performance.now();
    let dt = (now - this._lastTime) / 1000; // Convert to seconds
    this._lastTime = now;

    // Cap delta time to prevent physics explosions after tab switch etc.
    if (dt > MAX_DELTA_TIME) {
      dt = MAX_DELTA_TIME;
    }

    // Avoid negative or zero dt (can happen with performance.now quirks)
    if (dt <= 0) {
      dt = 1 / 60;
    }

    this._frameCount++;
    this._totalTime += dt;

    this._updateFn(dt);

    this._rafId = requestAnimationFrame(this.tick);
  };

  /**
   * Replace the update function (e.g. for hot reload).
   */
  setUpdateFn(fn: UpdateCallback): void {
    this._updateFn = fn;
  }

  /**
   * Dispose the loop.
   */
  dispose(): void {
    this.stop();
  }
}
