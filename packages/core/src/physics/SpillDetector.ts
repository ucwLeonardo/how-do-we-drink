import type { LiquidParticle } from './LiquidSystem';
import type { InnerBounds } from './GlassBody';

export type SpillCallback = (count: number, particles: LiquidParticle[]) => void;

/**
 * Detects when liquid particles escape the glass bounds and tracks spill count.
 */
export class SpillDetector {
  private _spillCount = 0;
  private _onSpill: SpillCallback | null = null;

  /**
   * Register a callback invoked whenever a spill is detected in a checkSpills call.
   */
  set onSpill(cb: SpillCallback | null) {
    this._onSpill = cb;
  }

  get onSpill(): SpillCallback | null {
    return this._onSpill;
  }

  /**
   * Total number of particles that have spilled over the lifetime of this detector.
   */
  get spillCount(): number {
    return this._spillCount;
  }

  /**
   * Check which particles are outside the glass bounds.
   * Particles above the glass top are only considered spills if they are also
   * to the left or right of the glass opening (i.e., they have truly escaped).
   *
   * @param particles - Active liquid particles to check.
   * @param glassBounds - The inner bounds of the glass container.
   * @returns Array of spilled particles detected this call.
   */
  checkSpills(
    particles: LiquidParticle[],
    glassBounds: InnerBounds,
  ): LiquidParticle[] {
    const spilled: LiquidParticle[] = [];

    const left = glassBounds.x;
    const right = glassBounds.x + glassBounds.width;
    const top = glassBounds.y;
    const bottom = glassBounds.y + glassBounds.height;

    for (const p of particles) {
      // Particle is below the glass bottom
      if (p.y > bottom + 5) {
        spilled.push(p);
        continue;
      }
      // Particle is to the left or right of the glass
      if (p.x < left - 5 || p.x > right + 5) {
        spilled.push(p);
        continue;
      }
      // Particle is above the glass but that's the opening -- not a spill
      // unless it's also outside the horizontal span (already caught above)
    }

    if (spilled.length > 0) {
      this._spillCount += spilled.length;
      if (this._onSpill) {
        this._onSpill(spilled.length, spilled);
      }
    }

    return spilled;
  }

  /**
   * Reset the accumulated spill count.
   */
  reset(): void {
    this._spillCount = 0;
  }
}
