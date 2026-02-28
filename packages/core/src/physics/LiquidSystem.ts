import Matter from 'matter-js';

const MAX_PARTICLES = 350;
const PARTICLE_RADIUS = 2.5;
const OUT_OF_BOUNDS_MARGIN = 200;

export interface LiquidParticle {
  x: number;
  y: number;
  color: string;
}

interface InternalParticle {
  body: Matter.Body;
  color: string;
  active: boolean;
  /** Liquid density weight (0-1). Higher = heavier, sinks to bottom. */
  density: number;
}

/**
 * Manages a pool of circle physics bodies that simulate liquid particles.
 * Particles do not collide with each other (same negative collision group)
 * but do collide with glass wall bodies.
 */
export class LiquidSystem {
  private pool: InternalParticle[] = [];
  private world: Matter.World;

  /**
   * @param world - The Matter.js world (engine.world) to add particle bodies to.
   */
  constructor(world: Matter.World) {
    this.world = world;
  }

  /**
   * Emit particles at the given position.
   * @param x - Spawn X position.
   * @param y - Spawn Y position.
   * @param color - Hex color string for the particle.
   * @param rate - Number of particles to emit this call.
   * @param liquidDensity - Density weight 0-1 (higher = heavier, sinks). Default 0.5.
   */
  pour(x: number, y: number, color: string, rate: number, liquidDensity = 0.5): void {
    for (let i = 0; i < rate; i++) {
      if (this.getParticleCount() >= MAX_PARTICLES) return;

      // Try to recycle an inactive particle
      const recycled = this.pool.find((p) => !p.active);
      if (recycled) {
        Matter.Body.setPosition(recycled.body, {
          x: x + (Math.random() - 0.5) * 4,
          y: y + (Math.random() - 0.5) * 4,
        });
        Matter.Body.setVelocity(recycled.body, { x: 0, y: 0 });
        recycled.color = color;
        recycled.density = liquidDensity;
        recycled.active = true;
        continue;
      }

      // Create new particle with tuned physics
      const body = Matter.Bodies.circle(
        x + (Math.random() - 0.5) * 4,
        y + (Math.random() - 0.5) * 4,
        PARTICLE_RADIUS,
        {
          restitution: 0.15,
          friction: 0.08,
          frictionAir: 0.02,
          density: 0.001,
          collisionFilter: {
            group: -1, // Negative group means no inter-particle collision
          },
          label: 'liquid-particle',
        },
      );

      Matter.Composite.add(this.world, body);
      this.pool.push({ body, color, active: true, density: liquidDensity });
    }
  }

  /**
   * Apply a force to all active particles.
   */
  applyForce(fx: number, fy: number): void {
    for (const p of this.pool) {
      if (p.active) {
        Matter.Body.applyForce(p.body, p.body.position, { x: fx, y: fy });
      }
    }
  }

  /**
   * Return position and color data for all active particles.
   */
  getActiveParticles(): LiquidParticle[] {
    const result: LiquidParticle[] = [];
    for (const p of this.pool) {
      if (p.active) {
        result.push({
          x: p.body.position.x,
          y: p.body.position.y,
          color: p.color,
        });
      }
    }
    return result;
  }

  /**
   * Recycle particles that have fallen far out of bounds.
   * Apply density-based downward force for liquid layering.
   */
  update(): void {
    for (const p of this.pool) {
      if (!p.active) continue;
      const pos = p.body.position;
      if (
        pos.y > OUT_OF_BOUNDS_MARGIN * 5 ||
        pos.y < -OUT_OF_BOUNDS_MARGIN ||
        pos.x < -OUT_OF_BOUNDS_MARGIN ||
        pos.x > OUT_OF_BOUNDS_MARGIN * 10
      ) {
        p.active = false;
        // Park far off-screen
        Matter.Body.setPosition(p.body, { x: -9999, y: -9999 });
        Matter.Body.setVelocity(p.body, { x: 0, y: 0 });
        continue;
      }

      // Apply density-based downward force for liquid layering
      // Heavy liquids (density > 0.5) get extra downward force
      // Light liquids (density < 0.5) get slight upward force
      const densityForce = (p.density - 0.5) * 0.000005;
      if (Math.abs(densityForce) > 0.0000001) {
        Matter.Body.applyForce(p.body, p.body.position, { x: 0, y: densityForce });
      }
    }
  }

  /**
   * Number of currently active (visible) particles.
   */
  getParticleCount(): number {
    let count = 0;
    for (const p of this.pool) {
      if (p.active) count++;
    }
    return count;
  }

  /**
   * Deactivate all particles.
   */
  clear(): void {
    for (const p of this.pool) {
      p.active = false;
      Matter.Body.setPosition(p.body, { x: -9999, y: -9999 });
      Matter.Body.setVelocity(p.body, { x: 0, y: 0 });
    }
  }

  /**
   * Remove all bodies from the world and release the pool.
   */
  dispose(): void {
    for (const p of this.pool) {
      Matter.Composite.remove(this.world, p.body);
    }
    this.pool.length = 0;
  }
}
