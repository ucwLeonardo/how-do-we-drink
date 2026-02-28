import { Container, Graphics } from 'pixi.js';

const TABLE_HEIGHT = 60;
const TABLE_COLOR_TOP = 0x3e2723;
const TABLE_COLOR_BODY = 0x5d4037;
const COASTER_SIZE = 50;
const COASTER_COLOR = 0x2c2c2c;

/**
 * Renders a static bar/table surface with optional coasters.
 */
export class TableScene {
  private layer: Container | null = null;
  private tableGraphics: Graphics | null = null;
  private coasters: Graphics[] = [];
  private tableWidth = 0;
  private tableY = 0;

  /**
   * Initialize the table scene within the given layer.
   * @param layer - The Container to draw into (the "table" layer).
   * @param width - Width of the scene.
   * @param height - Height of the scene (table is drawn at the bottom).
   */
  init(layer: Container, width: number, height: number): void {
    this.layer = layer;
    this.tableWidth = width;
    this.tableY = height - TABLE_HEIGHT;
    this.draw(width, height);
  }

  private draw(width: number, height: number): void {
    if (!this.layer) return;

    if (this.tableGraphics) {
      this.layer.removeChild(this.tableGraphics);
      this.tableGraphics.destroy();
    }

    const g = new Graphics();

    // Table body (darker color)
    g.rect(0, this.tableY + 4, width, TABLE_HEIGHT - 4);
    g.fill(TABLE_COLOR_BODY);

    // Table top surface (brighter edge line)
    g.rect(0, this.tableY, width, 4);
    g.fill(TABLE_COLOR_TOP);

    this.tableGraphics = g;
    this.layer.addChild(g);
  }

  /**
   * Add a circular coaster at the given x position on the table surface.
   */
  addCoaster(x: number): void {
    if (!this.layer) return;

    const g = new Graphics();
    g.circle(x, this.tableY + 2, COASTER_SIZE / 2);
    g.fill(COASTER_COLOR);

    this.coasters.push(g);
    this.layer.addChild(g);
  }

  /**
   * Apply a vibration offset to the table (e.g., on beat).
   * @param offset - Vertical pixel offset (will be clamped).
   */
  setVibration(offset: number): void {
    if (this.layer) {
      this.layer.y = offset;
    }
  }
}
