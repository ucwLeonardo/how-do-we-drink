import { EventEmitter } from 'eventemitter3';
import type { DragManager } from './DragManager.js';

export interface DrinkInteractionEvents {
  'tilt-start': () => void;
  'tilt-drink': (angle: number, dx: number) => void;
  'tilt-end': () => void;
  'auto-empty': () => void;
  'snap-back': () => void;
}

const TILT_THRESHOLD = 50; // px of horizontal drag to trigger tilt

/**
 * Manages drink glass interaction: dragging to tilt, auto-empty on extreme tilt,
 * and snap-back animation when released.
 */
export class DrinkInteraction extends EventEmitter<DrinkInteractionEvents> {
  private dragManager: DragManager | null = null;
  private tilting = false;
  private tiltDx = 0;
  private tiltOriginX = 0;
  private snappingBack = false;
  private snapProgress = 0;
  private currentTiltAngle = 0;

  /** Attach to a DragManager to receive input events. */
  attach(dragManager: DragManager): void {
    this.detach();
    this.dragManager = dragManager;

    dragManager.on('drag-start', this.onDragStart);
    dragManager.on('drag-move', this.onDragMove);
    dragManager.on('drag-end', this.onDragEnd);
  }

  detach(): void {
    if (this.dragManager) {
      this.dragManager.off('drag-start', this.onDragStart);
      this.dragManager.off('drag-move', this.onDragMove);
      this.dragManager.off('drag-end', this.onDragEnd);
      this.dragManager = null;
    }
  }

  private onDragStart = (x: number, _y: number): void => {
    this.tiltOriginX = x;
    this.tiltDx = 0;
    this.snappingBack = false;
  };

  private onDragMove = (x: number, _y: number, dx: number, _dy: number): void => {
    this.tiltDx = x - this.tiltOriginX;

    if (!this.tilting && Math.abs(this.tiltDx) > TILT_THRESHOLD) {
      this.tilting = true;
      this.emit('tilt-start');
    }

    if (this.tilting) {
      // Convert horizontal displacement to angle (-1 to 1 range, clamped)
      const maxDx = 150;
      const normalizedDx = Math.max(-1, Math.min(1, this.tiltDx / maxDx));
      this.currentTiltAngle = normalizedDx * (Math.PI / 3); // max 60 degrees

      this.emit('tilt-drink', this.currentTiltAngle, this.tiltDx);

      // Auto-empty when tilted past ~50 degrees
      if (Math.abs(normalizedDx) > 0.85) {
        this.emit('auto-empty');
      }
    }
  };

  private onDragEnd = (_x: number, _y: number): void => {
    if (this.tilting) {
      this.tilting = false;
      this.snappingBack = true;
      this.snapProgress = 0;
      this.emit('tilt-end');
    }
  };

  /**
   * Update snap-back animation. dt in seconds.
   * Returns current tilt angle (0 when fully snapped back).
   */
  update(dt: number): number {
    if (this.snappingBack) {
      this.snapProgress += dt * 4; // snap back over ~0.25s
      if (this.snapProgress >= 1) {
        this.snappingBack = false;
        this.currentTiltAngle = 0;
        this.emit('snap-back');
      } else {
        // Ease-out cubic
        const t = 1 - Math.pow(1 - this.snapProgress, 3);
        this.currentTiltAngle = this.currentTiltAngle * (1 - t);
      }
    }

    return this.currentTiltAngle;
  }

  isTilting(): boolean {
    return this.tilting;
  }

  isSnappingBack(): boolean {
    return this.snappingBack;
  }

  getTiltAngle(): number {
    return this.currentTiltAngle;
  }

  dispose(): void {
    this.detach();
    this.removeAllListeners();
  }
}
