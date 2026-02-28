import Matter from 'matter-js';

/**
 * Physics representation of a glass as 3 static rectangle walls
 * (left, right, bottom) forming a U-shape container.
 */
export class GlassBody {
  private leftWall: Matter.Body;
  private rightWall: Matter.Body;
  private bottomWall: Matter.Body;
  private composite: Matter.Composite;
  private innerWidth: number;
  private innerHeight: number;

  constructor(
    x: number,
    y: number,
    width: number,
    height: number,
    wallThickness = 3,
  ) {
    this.innerWidth = width - wallThickness * 2;
    this.innerHeight = height - wallThickness;

    const halfW = width / 2;
    const halfH = height / 2;

    // Left wall
    this.leftWall = Matter.Bodies.rectangle(
      x - halfW + wallThickness / 2,
      y,
      wallThickness,
      height,
      { isStatic: true, label: 'glass-left' },
    );

    // Right wall
    this.rightWall = Matter.Bodies.rectangle(
      x + halfW - wallThickness / 2,
      y,
      wallThickness,
      height,
      { isStatic: true, label: 'glass-right' },
    );

    // Bottom wall
    this.bottomWall = Matter.Bodies.rectangle(
      x,
      y + halfH - wallThickness / 2,
      width,
      wallThickness,
      { isStatic: true, label: 'glass-bottom' },
    );

    this.composite = Matter.Composite.create({ label: 'glass' });
    Matter.Composite.add(this.composite, [
      this.leftWall,
      this.rightWall,
      this.bottomWall,
    ]);
  }

  /** Move the entire glass to a new position. */
  setPosition(x: number, y: number): void {
    const currentPos = this.getPosition();
    const dx = x - currentPos.x;
    const dy = y - currentPos.y;

    Matter.Body.translate(this.leftWall, { x: dx, y: dy });
    Matter.Body.translate(this.rightWall, { x: dx, y: dy });
    Matter.Body.translate(this.bottomWall, { x: dx, y: dy });
  }

  /** Get the center position of the glass. */
  getPosition(): { x: number; y: number } {
    return {
      x: this.bottomWall.position.x,
      y:
        (this.leftWall.position.y + this.bottomWall.position.y) / 2,
    };
  }

  /** Get the inner bounds where liquid can exist. */
  getInnerBounds(): { x: number; y: number; width: number; height: number } {
    const leftEdge = this.leftWall.position.x + this.leftWall.bounds.max.x - this.leftWall.bounds.min.x;
    const topEdge = this.leftWall.bounds.min.y;
    return {
      x: leftEdge,
      y: topEdge,
      width: this.innerWidth,
      height: this.innerHeight,
    };
  }

  /** Get the Matter.js composite for adding to the world. */
  getComposite(): Matter.Composite {
    return this.composite;
  }

  dispose(): void {
    Matter.Composite.clear(this.composite, false);
  }
}
