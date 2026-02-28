/**
 * Detects when liquid particles leave the glass bounds (spills).
 */
export class SpillDetector {
  private _spillCount = 0;
  public onSpill: ((x: number, y: number) => void) | null = null;

  /**
   * Check active particles against glass bounds.
   * Returns the number of particles that spilled this frame.
   */
  checkSpills(
    particles: { x: number; y: number }[],
    bounds: { x: number; y: number; width: number; height: number },
  ): number {
    let spills = 0;

    for (const p of particles) {
      const outsideX = p.x < bounds.x || p.x > bounds.x + bounds.width;
      const aboveTop = p.y < bounds.y;

      if (outsideX && !aboveTop) {
        spills++;
        this._spillCount++;
        this.onSpill?.(p.x, p.y);
      }
    }

    return spills;
  }

  get spillCount(): number {
    return this._spillCount;
  }

  reset(): void {
    this._spillCount = 0;
  }
}
