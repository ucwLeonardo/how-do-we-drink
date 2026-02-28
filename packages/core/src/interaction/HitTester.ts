/**
 * Axis-aligned bounding box for hit testing.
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
  data?: unknown;
}

/** Check if a point is inside an AABB. */
export function pointInAABB(px: number, py: number, box: AABB): boolean {
  return (
    px >= box.x &&
    px <= box.x + box.width &&
    py >= box.y &&
    py <= box.y + box.height
  );
}

/** Check if two AABBs overlap. */
export function aabbOverlap(a: AABB, b: AABB): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

/**
 * Simple AABB-based hit test registry.
 */
export class HitTester {
  private targets: HitTarget[] = [];

  /** Register a hit target. */
  addTarget(target: HitTarget): void {
    this.targets.push(target);
  }

  /** Remove a hit target by id. */
  removeTarget(id: string): void {
    this.targets = this.targets.filter((t) => t.id !== id);
  }

  /** Update a target's bounds. */
  updateTarget(id: string, bounds: AABB): void {
    const target = this.targets.find((t) => t.id === id);
    if (target) {
      target.bounds = bounds;
    }
  }

  /** Test a point and return the first hit target, or null. */
  hitTest(px: number, py: number): HitTarget | null {
    for (const target of this.targets) {
      if (pointInAABB(px, py, target.bounds)) {
        return target;
      }
    }
    return null;
  }

  /** Test a point and return all hit targets. */
  hitTestAll(px: number, py: number): HitTarget[] {
    return this.targets.filter((t) => pointInAABB(px, py, t.bounds));
  }

  clear(): void {
    this.targets = [];
  }
}
