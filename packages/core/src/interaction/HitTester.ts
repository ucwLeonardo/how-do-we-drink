/**
 * AABB-based hit testing for interactive elements.
 */
export interface AABB {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface HitTarget {
  id: string;
  bounds: AABB;
}

/**
 * Test if a point is inside an AABB.
 */
export function pointInAABB(px: number, py: number, box: AABB): boolean {
  return (
    px >= box.x &&
    px <= box.x + box.width &&
    py >= box.y &&
    py <= box.y + box.height
  );
}

/**
 * Test if two AABBs overlap.
 */
export function aabbOverlap(a: AABB, b: AABB): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

/**
 * HitTester manages a set of hit targets and performs point queries.
 */
export class HitTester {
  private targets: HitTarget[] = [];

  /**
   * Register a hit target.
   */
  addTarget(target: HitTarget): void {
    this.targets.push(target);
  }

  /**
   * Remove a hit target by id.
   */
  removeTarget(id: string): void {
    this.targets = this.targets.filter((t) => t.id !== id);
  }

  /**
   * Update a target's bounds.
   */
  updateTarget(id: string, bounds: AABB): void {
    const target = this.targets.find((t) => t.id === id);
    if (target) {
      target.bounds = bounds;
    }
  }

  /**
   * Test a point against all registered targets.
   * Returns the first hit target, or null if no hit.
   * Targets added later are tested first (painter's order).
   */
  hitTest(px: number, py: number): HitTarget | null {
    for (let i = this.targets.length - 1; i >= 0; i--) {
      if (pointInAABB(px, py, this.targets[i].bounds)) {
        return this.targets[i];
      }
    }
    return null;
  }

  /**
   * Test a point against all targets, returning all hits.
   */
  hitTestAll(px: number, py: number): HitTarget[] {
    const hits: HitTarget[] = [];
    for (let i = this.targets.length - 1; i >= 0; i--) {
      if (pointInAABB(px, py, this.targets[i].bounds)) {
        hits.push(this.targets[i]);
      }
    }
    return hits;
  }

  /**
   * Clear all targets.
   */
  clear(): void {
    this.targets = [];
  }

  /**
   * Get number of registered targets.
   */
  get count(): number {
    return this.targets.length;
  }
}
