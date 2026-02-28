import EventEmitter from 'eventemitter3';
import type { DragManager } from './DragManager';
import type { HitTester } from './HitTester';
import type { SoundManager, SoundName } from '../audio/SoundManager';

interface InteractionEvents {
  /** User tapped on the glass sprite. */
  'glass-tap': () => void;
  /** User tapped on a bottle/tool sprite. */
  'bottle-tap': () => void;
  /** User is dragging the glass. */
  'glass-drag': (dx: number, dy: number) => void;
  /** User started a tilt-to-drink gesture. */
  'tilt-start': () => void;
  /** User is dragging empty canvas area (move window). */
  'window-drag': (dx: number, dy: number) => void;
  /** Cursor entered the glass area. */
  'glass-hover-enter': () => void;
  /** Cursor left the glass area. */
  'glass-hover-leave': () => void;
}

/**
 * Centralizes all interaction logic and sound triggers.
 * Interprets raw DragManager/HitTester events into semantic game events.
 */
export class InteractionController extends EventEmitter<InteractionEvents> {
  private dragManager: DragManager | null = null;
  private hitTester: HitTester | null = null;
  private soundManager: SoundManager | null = null;
  private longPressTimer: ReturnType<typeof setTimeout> | null = null;
  private longPressThreshold = 600; // ms
  private isLongPress = false;
  private _lastHoverTarget: string | null = null;

  /**
   * Wire up the interaction controller to drag manager, hit tester, and sound manager.
   */
  attach(
    dragManager: DragManager,
    hitTester: HitTester,
    soundManager?: SoundManager,
  ): void {
    this.dragManager = dragManager;
    this.hitTester = hitTester;
    this.soundManager = soundManager ?? null;

    dragManager.on('tap', this.handleTap, this);
    dragManager.on('drag-start', this.handleDragStart, this);
    dragManager.on('drag-move', this.handleDragMove, this);
    dragManager.on('drag-end', this.handleDragEnd, this);
    dragManager.on('hover', this.handleHover, this);
  }

  private handleTap({ x, y }: { x: number; y: number }): void {
    if (!this.hitTester) return;
    const hit = this.hitTester.hitTest(x, y);

    if (hit?.id === 'glass') {
      this.emit('glass-tap');
      this.playSound('clink');
    } else if (hit?.id.startsWith('bottle') || hit?.id.startsWith('tool')) {
      this.emit('bottle-tap');
      this.playSound('clink');
    }
    // Taps on empty area: no action (click-through in overlay mode)
  }

  private handleDragStart({ x, y }: { x: number; y: number; dx: number; dy: number; startX: number; startY: number }): void {
    this.isLongPress = false;

    // Start long-press detection
    this.clearLongPress();
    this.longPressTimer = setTimeout(() => {
      this.isLongPress = true;
      // Check if we're on the glass
      if (this.hitTester) {
        const hit = this.hitTester.hitTest(x, y);
        if (hit?.id === 'glass') {
          this.emit('tilt-start');
          this.playSound('slosh');
        }
      }
    }, this.longPressThreshold);
  }

  private handleDragMove({ dx, dy, startX, startY }: { x: number; y: number; dx: number; dy: number; startX: number; startY: number }): void {
    this.clearLongPress();

    if (!this.hitTester) return;
    const hit = this.hitTester.hitTest(startX, startY);

    if (hit?.id === 'glass') {
      this.emit('glass-drag', dx, dy);
    } else {
      // Dragging on empty area = window move
      this.emit('window-drag', dx, dy);
    }
  }

  private handleDragEnd(): void {
    this.clearLongPress();
  }

  private handleHover({ x, y }: { x: number; y: number }): void {
    if (!this.hitTester) return;
    const hit = this.hitTester.hitTest(x, y);
    const targetId = hit?.id ?? null;

    if (targetId === 'glass' && this._lastHoverTarget !== 'glass') {
      this.emit('glass-hover-enter');
      this.playSound('clink');
    } else if (targetId !== 'glass' && this._lastHoverTarget === 'glass') {
      this.emit('glass-hover-leave');
    }

    this._lastHoverTarget = targetId;
  }

  private clearLongPress(): void {
    if (this.longPressTimer !== null) {
      clearTimeout(this.longPressTimer);
      this.longPressTimer = null;
    }
  }

  private playSound(name: SoundName): void {
    this.soundManager?.play(name);
  }

  dispose(): void {
    this.clearLongPress();
    if (this.dragManager) {
      this.dragManager.off('tap', this.handleTap, this);
      this.dragManager.off('drag-start', this.handleDragStart, this);
      this.dragManager.off('drag-move', this.handleDragMove, this);
      this.dragManager.off('drag-end', this.handleDragEnd, this);
      this.dragManager.off('hover', this.handleHover, this);
    }
    this.dragManager = null;
    this.hitTester = null;
    this.soundManager = null;
    this.removeAllListeners();
  }
}
