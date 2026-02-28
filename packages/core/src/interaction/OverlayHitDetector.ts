import type { HitTester } from './HitTester';
import type { PlatformBridge } from '../platform/PlatformBridge';

/**
 * Toggles Electron's setIgnoreMouseEvents based on whether the pointer
 * is over a visible sprite (hit target) or transparent area.
 *
 * When over transparent area: click-through enabled (events pass to desktop).
 * When over a sprite: click-through disabled (events handled by our app).
 */
export class OverlayHitDetector {
  private hitTester: HitTester | null = null;
  private bridge: PlatformBridge | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private _onMouseMove: ((e: MouseEvent) => void) | null = null;
  private isIgnoring = true;

  attach(
    canvas: HTMLCanvasElement,
    hitTester: HitTester,
    bridge: PlatformBridge,
  ): void {
    this.canvas = canvas;
    this.hitTester = hitTester;
    this.bridge = bridge;

    this._onMouseMove = this.handleMouseMove.bind(this);
    // Listen on document since mouse events on the canvas may be
    // suppressed when click-through is active
    document.addEventListener('mousemove', this._onMouseMove);
  }

  private handleMouseMove(e: MouseEvent): void {
    if (!this.canvas || !this.hitTester || !this.bridge) return;

    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if pointer is within canvas bounds
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      this.setIgnore(true);
      return;
    }

    // Scale to canvas coordinates
    const scaleX = this.canvas.width / rect.width;
    const scaleY = this.canvas.height / rect.height;
    const hit = this.hitTester.hitTest(x * scaleX, y * scaleY);

    this.setIgnore(!hit);
  }

  private setIgnore(ignore: boolean): void {
    if (ignore === this.isIgnoring) return;
    this.isIgnoring = ignore;
    this.bridge?.postMessage({
      type: 'set-ignore-mouse',
      ignore,
      forward: true,
    });
  }

  dispose(): void {
    if (this._onMouseMove) {
      document.removeEventListener('mousemove', this._onMouseMove);
      this._onMouseMove = null;
    }
    this.canvas = null;
    this.hitTester = null;
    this.bridge = null;
  }
}
