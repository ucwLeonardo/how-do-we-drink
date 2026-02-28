import Matter from 'matter-js';

const MAX_PARTICLES = 200;
const PARTICLE_RADIUS = 2;

/**
 * Pool-based particle system for liquid simulation.
 * Pre-allocates circle bodies and activates/deactivates them as needed.
 */
export class LiquidSystem {
  private particles: Matter.Body[] = [];
  private activeCount = 0;
  private world: Matter.Composite;

  constructor(world: Matter.Composite) {
    this.world = world;

    // Pre-allocate particle pool
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const body = Matter.Bodies.circle(-100, -100, PARTICLE_RADIUS, {
        restitution: 0.3,
        friction: 0.05,
        density: 0.001,
        collisionFilter: { group: -1 },
        label: 'liquid-particle',
        isSleeping: true,
      });
      this.particles.push(body);
      Matter.Composite.add(world, body);
    }
  }

  /**
   * Pour particles from (x, y) with a given velocity and count.
   * Activates sleeping particles from the pool.
   */
  pour(
    x: number,
    y: number,
    velocityX: number,
    velocityY: number,
    count: number,
  ): void {
    for (let i = 0; i < count && this.activeCount < MAX_PARTICLES; i++) {
      const particle = this.particles[this.activeCount];
      Matter.Body.setPosition(particle, {
        x: x + (Math.random() - 0.5) * 4,
        y: y + (Math.random() - 0.5) * 2,
      });
      Matter.Body.setVelocity(particle, {
        x: velocityX + (Math.random() - 0.5) * 0.5,
        y: velocityY,
      });
      Matter.Sleeping.set(particle, false);
      this.activeCount++;
    }
  }

  /** Apply a force to all active particles (e.g., for beat reactivity). */
  applyForce(forceX: number, forceY: number): void {
    for (let i = 0; i < this.activeCount; i++) {
      Matter.Body.applyForce(this.particles[i], this.particles[i].position, {
        x: forceX,
        y: forceY,
      });
    }
  }

  /** Get positions of all active particles for rendering. */
  getActiveParticles(): { x: number; y: number }[] {
    const result: { x: number; y: number }[] = [];
    for (let i = 0; i < this.activeCount; i++) {
      result.push({
        x: this.particles[i].position.x,
        y: this.particles[i].position.y,
      });
    }
    return result;
  }

  /** Update particle states, deactivate particles that fall too far. */
  update(maxY: number): void {
    for (let i = this.activeCount - 1; i >= 0; i--) {
      if (this.particles[i].position.y > maxY + 50) {
        // Swap with last active and deactivate
        this.deactivateParticle(i);
      }
    }
  }

  private deactivateParticle(index: number): void {
    if (index >= this.activeCount) return;

    const particle = this.particles[index];
    const lastActive = this.particles[this.activeCount - 1];

    // Swap
    this.particles[index] = lastActive;
    this.particles[this.activeCount - 1] = particle;

    // Deactivate
    Matter.Body.setPosition(particle, { x: -100, y: -100 });
    Matter.Body.setVelocity(particle, { x: 0, y: 0 });
    Matter.Sleeping.set(particle, true);
    this.activeCount--;
  }

  getActiveCount(): number {
    return this.activeCount;
  }

  /** Clear all active particles back to pool. */
  clear(): void {
    while (this.activeCount > 0) {
      this.deactivateParticle(this.activeCount - 1);
    }
  }

  dispose(): void {
    for (const p of this.particles) {
      Matter.Composite.remove(this.world, p);
    }
    this.particles = [];
    this.activeCount = 0;
  }
}
