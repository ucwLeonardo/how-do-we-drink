import type { Application } from 'pixi.js';
import EventEmitter from 'eventemitter3';

export interface DragEvent {
  x: number;
  y: number;
  dx: number;
  dy: number;
  startX: number;
  startY: number;
}

export interface DragBounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

interface DragManagerEvents {
  'drag-start': [DragEvent];
  'drag-move': [DragEvent];
  'drag-end': [DragEvent];
  tap: [{ x: number; y: number }];
  hover: [{ x: number; y: number }];
}

/**
 * DragManager attaches pointer events to the pixi.js stage and tracks
 * drag state. Emits events for drag-start, drag-move, drag-end, and tap.
 *
 * Coordinates are in the local stage coordinate space.
 */
export class DragManager extends EventEmitter<DragManagerEvents> {
  private _isDragging = false;
  private _startX = 0;
  private _startY = 0;
  private _lastX = 0;
  private _lastY = 0;
  private _currentX = 0;
  private _currentY = 0;
  private _bounds: DragBounds | null = null;
  private _enabled = true;
  private _tapThreshold = 5; // pixels

  private app: Application | null = null;

  // Bound handlers for cleanup
  private _onPointerDown: ((e: PointerEvent) => void) | null = null;
  private _onPointerMove: ((e: PointerEvent) => void) | null = null;
  private _onPointerUp: ((e: PointerEvent) => void) | null = null;

  /**
   * Attach to a pixi.js Application's canvas.
   */
  attach(app: Application): void {
    this.app = app;
    const canvas = app.canvas as HTMLCanvasElement;

    this._onPointerDown = this.handlePointerDown.bind(this);
    this._onPointerMove = this.handlePointerMove.bind(this);
    this._onPointerUp = this.handlePointerUp.bind(this);

    canvas.addEventListener('pointerdown', this._onPointerDown);
    canvas.addEventListener('pointermove', this._onPointerMove);
    canvas.addEventListener('pointerup', this._onPointerUp);
    canvas.addEventListener('pointerleave', this._onPointerUp);
  }

  /**
   * Set drag bounds. The dragged position will be clamped within these bounds.
   */
  setBounds(bounds: DragBounds): void {
    this._bounds = bounds;
  }

  /**
   * Enable or disable drag handling.
   */
  set enabled(value: boolean) {
    this._enabled = value;
    if (!value && this._isDragging) {
      this._isDragging = false;
    }
  }

  get enabled(): boolean {
    return this._enabled;
  }

  get isDragging(): boolean {
    return this._isDragging;
  }

  get currentX(): number {
    return this._currentX;
  }

  get currentY(): number {
    return this._currentY;
  }

  private getLocalPosition(e: PointerEvent): { x: number; y: number } {
    if (!this.app) return { x: 0, y: 0 };

    const canvas = this.app.canvas as HTMLCanvasElement;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  private clamp(x: number, y: number): { x: number; y: number } {
    if (!this._bounds) return { x, y };
    return {
      x: Math.max(this._bounds.minX, Math.min(this._bounds.maxX, x)),
      y: Math.max(this._bounds.minY, Math.min(this._bounds.maxY, y)),
    };
  }

  private handlePointerDown(e: PointerEvent): void {
    if (!this._enabled) return;

    const pos = this.getLocalPosition(e);
    this._isDragging = true;
    this._startX = pos.x;
    this._startY = pos.y;
    this._lastX = pos.x;
    this._lastY = pos.y;
    this._currentX = pos.x;
    this._currentY = pos.y;

    this.emit('drag-start', {
      x: pos.x,
      y: pos.y,
      dx: 0,
      dy: 0,
      startX: pos.x,
      startY: pos.y,
    });
  }

  private handlePointerMove(e: PointerEvent): void {
    if (!this._enabled) return;

    const pos = this.getLocalPosition(e);

    // Emit hover when not dragging
    if (!this._isDragging) {
      this.emit('hover', { x: pos.x, y: pos.y });
      return;
    }

    const clamped = this.clamp(pos.x, pos.y);

    const dx = clamped.x - this._lastX;
    const dy = clamped.y - this._lastY;

    this._lastX = this._currentX;
    this._lastY = this._currentY;
    this._currentX = clamped.x;
    this._currentY = clamped.y;

    this.emit('drag-move', {
      x: clamped.x,
      y: clamped.y,
      dx,
      dy,
      startX: this._startX,
      startY: this._startY,
    });
  }

  private handlePointerUp(e: PointerEvent): void {
    if (!this._isDragging) return;

    const pos = this.getLocalPosition(e);
    const clamped = this.clamp(pos.x, pos.y);

    this._isDragging = false;

    const totalDx = clamped.x - this._startX;
    const totalDy = clamped.y - this._startY;
    const distance = Math.sqrt(totalDx * totalDx + totalDy * totalDy);

    this.emit('drag-end', {
      x: clamped.x,
      y: clamped.y,
      dx: clamped.x - this._lastX,
      dy: clamped.y - this._lastY,
      startX: this._startX,
      startY: this._startY,
    });

    // Emit tap if the drag distance was tiny
    if (distance < this._tapThreshold) {
      this.emit('tap', { x: clamped.x, y: clamped.y });
    }

    this._currentX = clamped.x;
    this._currentY = clamped.y;
  }

  /**
   * Detach all event listeners and clean up.
   */
  dispose(): void {
    if (this.app) {
      const canvas = this.app.canvas as HTMLCanvasElement;
      if (this._onPointerDown) canvas.removeEventListener('pointerdown', this._onPointerDown);
      if (this._onPointerMove) canvas.removeEventListener('pointermove', this._onPointerMove);
      if (this._onPointerUp) {
        canvas.removeEventListener('pointerup', this._onPointerUp);
        canvas.removeEventListener('pointerleave', this._onPointerUp);
      }
    }
    this._onPointerDown = null;
    this._onPointerMove = null;
    this._onPointerUp = null;
    this.app = null;
    this._isDragging = false;
    this.removeAllListeners();
  }
}
