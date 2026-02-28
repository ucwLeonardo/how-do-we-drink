import Matter from 'matter-js';

export interface InnerBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * A composite of three static rectangular walls forming a glass container:
 * left wall, right wall, and bottom wall.
 */
export class GlassBody {
  private leftWall: Matter.Body;
  private rightWall: Matter.Body;
  private bottomWall: Matter.Body;
  private composite: Matter.Composite;

  private innerW: number;
  private innerH: number;
  private wallT: number;
  private cx: number;
  private cy: number;

  /**
   * @param x - Center X position of the glass.
   * @param y - Center Y position of the glass.
   * @param innerWidth - Interior width between the left and right walls.
   * @param innerHeight - Interior height from the bottom wall to the top opening.
   * @param wallThickness - Thickness of each wall segment (default 3).
   */
  constructor(
    x: number,
    y: number,
    innerWidth: number,
    innerHeight: number,
    wallThickness = 3,
  ) {
    this.cx = x;
    this.cy = y;
    this.innerW = innerWidth;
    this.innerH = innerHeight;
    this.wallT = wallThickness;

    const halfW = innerWidth / 2;
    const halfH = innerHeight / 2;
    const halfT = wallThickness / 2;

    // Left wall: centered vertically, offset left by half inner width + half thickness
    this.leftWall = Matter.Bodies.rectangle(
      x - halfW - halfT,
      y,
      wallThickness,
      innerHeight + wallThickness,
      { isStatic: true, label: 'glass-left' },
    );

    // Right wall: centered vertically, offset right
    this.rightWall = Matter.Bodies.rectangle(
      x + halfW + halfT,
      y,
      wallThickness,
      innerHeight + wallThickness,
      { isStatic: true, label: 'glass-right' },
    );

    // Bottom wall: at the bottom, spanning the full width including walls
    this.bottomWall = Matter.Bodies.rectangle(
      x,
      y + halfH + halfT,
      innerWidth + wallThickness * 2,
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

  /**
   * Reposition the entire glass to a new center point.
   */
  setPosition(x: number, y: number): void {
    const dx = x - this.cx;
    const dy = y - this.cy;
    this.cx = x;
    this.cy = y;

    Matter.Body.translate(this.leftWall, { x: dx, y: dy });
    Matter.Body.translate(this.rightWall, { x: dx, y: dy });
    Matter.Body.translate(this.bottomWall, { x: dx, y: dy });
  }

  /**
   * Get the inner bounding rectangle of the glass (the area where liquid sits).
   */
  getInnerBounds(): InnerBounds {
    return {
      x: this.cx - this.innerW / 2,
      y: this.cy - this.innerH / 2,
      width: this.innerW,
      height: this.innerH,
    };
  }

  /**
   * Return all Matter.js bodies that make up this glass.
   */
  getBodies(): Matter.Body[] {
    return [this.leftWall, this.rightWall, this.bottomWall];
  }

  /**
   * Return the composite containing all wall bodies. Add this to the world.
   */
  getComposite(): Matter.Composite {
    return this.composite;
  }

  /**
   * Remove and clean up all bodies.
   */
  dispose(): void {
    Matter.Composite.clear(this.composite, false);
  }
}
