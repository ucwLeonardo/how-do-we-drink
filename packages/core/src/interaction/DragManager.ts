import { EventEmitter } from 'eventemitter3';

export interface DragEvents {
  'drag-start': (x: number, y: number) => void;
  'drag-move': (x: number, y: number, dx: number, dy: number) => void;
  'drag-end': (x: number, y: number) => void;
  'tap': (x: number, y: number) => void;
}

/**
 * Handles pointer input on the PixiJS canvas.
 * Emits drag-start, drag-move, drag-end, and tap events.
 * Clamps drag positions to the canvas bounds.
 */
export class DragManager extends EventEmitter<DragEvents> {
  private canvas: HTMLCanvasElement | null = null;
  private dragging = false;
  private startX = 0;
  private startY = 0;
  private lastX = 0;
  private lastY = 0;
  private tapThreshold = 5; // pixels
  private bounds = { width: 0, height: 0 };

  /** Attach to a canvas element. */
  attach(canvas: HTMLCanvasElement): void {
    this.detach();
    this.canvas = canvas;
    this.bounds.width = canvas.width;
    this.bounds.height = canvas.height;

    canvas.addEventListener('pointerdown', this.onPointerDown);
    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('pointerup', this.onPointerUp);
    canvas.addEventListener('pointerleave', this.onPointerLeave);
  }

  /** Detach from the current canvas. */
  detach(): void {
    if (this.canvas) {
      this.canvas.removeEventListener('pointerdown', this.onPointerDown);
      this.canvas.removeEventListener('pointermove', this.onPointerMove);
      this.canvas.removeEventListener('pointerup', this.onPointerUp);
      this.canvas.removeEventListener('pointerleave', this.onPointerLeave);
      this.canvas = null;
    }
    this.dragging = false;
  }

  private getCanvasCoords(e: PointerEvent): { x: number; y: number } {
    if (!this.canvas) return { x: 0, y: 0 };
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.canvas.width / rect.width;
    const scaleY = this.canvas.height / rect.height;
    return {
      x: Math.max(0, Math.min(this.bounds.width, (e.clientX - rect.left) * scaleX)),
      y: Math.max(0, Math.min(this.bounds.height, (e.clientY - rect.top) * scaleY)),
    };
  }

  private onPointerDown = (e: PointerEvent): void => {
    const { x, y } = this.getCanvasCoords(e);
    this.dragging = true;
    this.startX = x;
    this.startY = y;
    this.lastX = x;
    this.lastY = y;
    this.emit('drag-start', x, y);
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.dragging) return;
    const { x, y } = this.getCanvasCoords(e);
    const dx = x - this.lastX;
    const dy = y - this.lastY;
    this.lastX = x;
    this.lastY = y;
    this.emit('drag-move', x, y, dx, dy);
  };

  private onPointerUp = (e: PointerEvent): void => {
    if (!this.dragging) return;
    const { x, y } = this.getCanvasCoords(e);
    this.dragging = false;

    const dist = Math.sqrt(
      (x - this.startX) ** 2 + (y - this.startY) ** 2,
    );
    if (dist < this.tapThreshold) {
      this.emit('tap', x, y);
    }

    this.emit('drag-end', x, y);
  };

  private onPointerLeave = (_e: PointerEvent): void => {
    if (this.dragging) {
      this.dragging = false;
      this.emit('drag-end', this.lastX, this.lastY);
    }
  };

  isDragging(): boolean {
    return this.dragging;
  }

  dispose(): void {
    this.detach();
    this.removeAllListeners();
  }
}
