import Matter from 'matter-js';

const FIXED_TIMESTEP = 16.67; // ~60fps in ms

/**
 * Wrapper around Matter.js Engine providing fixed-timestep physics updates.
 */
export class PhysicsWorld {
  private engine: Matter.Engine;
  private accumulator = 0;

  constructor() {
    this.engine = Matter.Engine.create({
      gravity: { x: 0, y: 1, scale: 0.001 },
    });
  }

  /**
   * Step the physics simulation using a fixed timestep accumulator.
   * @param dt - Elapsed time in milliseconds since last frame.
   */
  update(dt: number): void {
    this.accumulator += dt;
    while (this.accumulator >= FIXED_TIMESTEP) {
      Matter.Engine.update(this.engine, FIXED_TIMESTEP);
      this.accumulator -= FIXED_TIMESTEP;
    }
  }

  /**
   * Add a body (or composite) to the physics world.
   */
  addBody(body: Matter.Body | Matter.Composite): void {
    Matter.Composite.add(this.engine.world, body);
  }

  /**
   * Remove a body (or composite) from the physics world.
   */
  removeBody(body: Matter.Body | Matter.Composite): void {
    Matter.Composite.remove(this.engine.world, body);
  }

  /**
   * Return the underlying Matter.Engine for direct access when needed.
   */
  getEngine(): Matter.Engine {
    return this.engine;
  }

  /**
   * Tear down the engine and release resources.
   */
  dispose(): void {
    Matter.Engine.clear(this.engine);
    Matter.World.clear(this.engine.world, false);
  }
}
