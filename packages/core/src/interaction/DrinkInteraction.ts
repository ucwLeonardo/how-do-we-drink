import EventEmitter from 'eventemitter3';
import type { DragManager, DragEvent } from './DragManager';

export interface DrinkInteractionConfig {
  /** Vertical distance (px) the glass must be dragged upward to trigger "drink". */
  tiltThreshold: number;
  /** Time in ms before auto-emptying after tilt. */
  autoEmptyDelay: number;
  /** Duration in ms for the snap-back animation. */
  snapBackDuration: number;
  /** Base Y position for the glass. */
  glassBaseY: number;
}

const DEFAULT_CONFIG: DrinkInteractionConfig = {
  tiltThreshold: 50,
  autoEmptyDelay: 2000,
  snapBackDuration: 300,
  glassBaseY: 380,
};

interface DrinkInteractionEvents {
  'tilt-start': [];
  'tilt-drink': [{ progress: number }];
  'tilt-end': [];
  'auto-empty': [];
  'snap-back': [];
  'glass-move': [{ x: number; y: number }];
}

/**
 * DrinkInteraction manages the "tilt to drink" gesture:
 * - Drag the glass upward past a threshold to start drinking
 * - Hold to empty the glass over time
 * - Release to snap back to the base position
 */
export class DrinkInteraction extends EventEmitter<DrinkInteractionEvents> {
  private config: DrinkInteractionConfig;
  private _isTilting = false;
  private _drinkProgress = 0; // 0-1, how much has been drunk
  private _autoEmptyTimer: ReturnType<typeof setTimeout> | null = null;
  private _glassX = 0;
  private _glassY: number;
  private _isSnappingBack = false;
  private _snapBackStart = 0;
  private _snapBackFromY = 0;
  private dragManager: DragManager | null = null;

  constructor(config: Partial<DrinkInteractionConfig> = {}) {
    super();
    this.config = { ...DEFAULT_CONFIG, ...config };
    this._glassY = this.config.glassBaseY;
  }

  /**
   * Attach to a DragManager to listen for gestures.
   */
  attach(dragManager: DragManager): void {
    this.dragManager = dragManager;
    dragManager.on('drag-move', this.onDragMove, this);
    dragManager.on('drag-end', this.onDragEnd, this);
  }

  /**
   * Detach from the DragManager.
   */
  detach(): void {
    if (this.dragManager) {
      this.dragManager.off('drag-move', this.onDragMove, this);
      this.dragManager.off('drag-end', this.onDragEnd, this);
      this.dragManager = null;
    }
    this.clearAutoEmptyTimer();
  }

  private onDragMove(event: DragEvent): void {
    const upwardDistance = event.startY - event.y;

    this._glassX = event.x;
    this._glassY = event.y;
    this.emit('glass-move', { x: event.x, y: event.y });

    if (upwardDistance > this.config.tiltThreshold) {
      if (!this._isTilting) {
        this._isTilting = true;
        this.emit('tilt-start');
        this.startAutoEmpty();
      }

      // Progress increases the farther past the threshold we drag
      const extraDistance = upwardDistance - this.config.tiltThreshold;
      const progress = Math.min(1, extraDistance / 100);
      this._drinkProgress = progress;
      this.emit('tilt-drink', { progress });
    } else if (this._isTilting) {
      this._isTilting = false;
      this.clearAutoEmptyTimer();
      this.emit('tilt-end');
    }
  }

  private onDragEnd(_event: DragEvent): void {
    if (this._isTilting) {
      this._isTilting = false;
      this.clearAutoEmptyTimer();
      this.emit('tilt-end');
    }
    this.startSnapBack();
  }

  private startAutoEmpty(): void {
    this.clearAutoEmptyTimer();
    this._autoEmptyTimer = setTimeout(() => {
      this.emit('auto-empty');
    }, this.config.autoEmptyDelay);
  }

  private clearAutoEmptyTimer(): void {
    if (this._autoEmptyTimer !== null) {
      clearTimeout(this._autoEmptyTimer);
      this._autoEmptyTimer = null;
    }
  }

  private startSnapBack(): void {
    this._isSnappingBack = true;
    this._snapBackStart = performance.now();
    this._snapBackFromY = this._glassY;
    this.emit('snap-back');
  }

  /**
   * Update snap-back animation. Call once per frame.
   * @param _dt - Delta time in seconds (unused; uses wall clock for snap)
   * @returns Current glass Y position after snap-back
   */
  update(_dt: number): number {
    if (!this._isSnappingBack) return this._glassY;

    const elapsed = performance.now() - this._snapBackStart;
    const t = Math.min(1, elapsed / this.config.snapBackDuration);

    // Ease-out cubic
    const eased = 1 - Math.pow(1 - t, 3);
    this._glassY = this._snapBackFromY + (this.config.glassBaseY - this._snapBackFromY) * eased;

    if (t >= 1) {
      this._isSnappingBack = false;
      this._glassY = this.config.glassBaseY;
    }

    return this._glassY;
  }

  get isTilting(): boolean {
    return this._isTilting;
  }

  get drinkProgress(): number {
    return this._drinkProgress;
  }

  get glassX(): number {
    return this._glassX;
  }

  get glassY(): number {
    return this._glassY;
  }

  get isSnappingBack(): boolean {
    return this._isSnappingBack;
  }

  /**
   * Reset to default state.
   */
  reset(): void {
    this._isTilting = false;
    this._drinkProgress = 0;
    this._isSnappingBack = false;
    this._glassY = this.config.glassBaseY;
    this.clearAutoEmptyTimer();
  }

  /**
   * Dispose all resources.
   */
  dispose(): void {
    this.detach();
    this.removeAllListeners();
  }
}
