import Matter from 'matter-js';

/**
 * Matter.js physics world wrapper with fixed-timestep accumulator.
 */
export class PhysicsWorld {
  private engine: Matter.Engine;
  private accumulator = 0;
  private readonly fixedStep = 1000 / 60; // ~16.67ms

  constructor() {
    this.engine = Matter.Engine.create({
      gravity: { x: 0, y: 1, scale: 0.001 },
    });
  }

  /** Step the physics simulation with dt in seconds. */
  update(dt: number): void {
    // Convert to ms and accumulate
    this.accumulator += dt * 1000;

    // Fixed timestep loop
    while (this.accumulator >= this.fixedStep) {
      Matter.Engine.update(this.engine, this.fixedStep);
      this.accumulator -= this.fixedStep;
    }
  }

  /** Add a body or composite to the world. */
  addBody(body: Matter.Body | Matter.Composite): void {
    Matter.Composite.add(this.engine.world, body);
  }

  /** Remove a body or composite from the world. */
  removeBody(body: Matter.Body | Matter.Composite): void {
    Matter.Composite.remove(this.engine.world, body);
  }

  /** Access the underlying Matter.js engine. */
  getEngine(): Matter.Engine {
    return this.engine;
  }

  /** Access the world composite. */
  getWorld(): Matter.Composite {
    return this.engine.world;
  }

  dispose(): void {
    Matter.Engine.clear(this.engine);
  }
}
