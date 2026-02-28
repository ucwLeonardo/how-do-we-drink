import { Container, Graphics } from 'pixi.js';

const WOOD_DARK = 0x3e2723;
const WOOD_LIGHT = 0x5d4037;

/**
 * Renders the bar surface at the bottom of the scene.
 * Supports vibration offset for beat reactivity.
 */
export class TableScene {
  private container: Container;
  private barGraphics: Graphics;
  private coasterGraphics: Graphics | null = null;
  private vibrationOffset = 0;
  private readonly barHeight: number;

  constructor(parent: Container, sceneWidth: number, sceneHeight: number, barHeight = 60) {
    this.barHeight = barHeight;
    this.container = new Container();
    this.container.label = 'table-scene';
    parent.addChild(this.container);

    // Draw the wood bar surface
    this.barGraphics = new Graphics();
    this.drawBar(sceneWidth, sceneHeight);
    this.container.addChild(this.barGraphics);
  }

  private drawBar(width: number, sceneHeight: number): void {
    const y = sceneHeight - this.barHeight;

    this.barGraphics.clear();

    // Top highlight strip
    this.barGraphics.rect(0, y, width, 2);
    this.barGraphics.fill(WOOD_LIGHT);

    // Main bar body
    this.barGraphics.rect(0, y + 2, width, this.barHeight - 4);
    this.barGraphics.fill(WOOD_DARK);

    // Grain lines
    for (let gx = 0; gx < width; gx += 40) {
      this.barGraphics.rect(gx, y + 2, 1, this.barHeight - 4);
      this.barGraphics.fill(0x1b0f0a);
    }

    // Bottom shadow
    this.barGraphics.rect(0, sceneHeight - 2, width, 2);
    this.barGraphics.fill(0x1b0f0a);
  }

  /** Add a coaster at position (x, y). */
  addCoaster(x: number, y: number): void {
    if (this.coasterGraphics) {
      this.container.removeChild(this.coasterGraphics);
    }
    this.coasterGraphics = new Graphics();
    this.coasterGraphics.roundRect(x - 20, y - 4, 40, 8, 2);
    this.coasterGraphics.fill(0x4e342e);
    this.container.addChild(this.coasterGraphics);
  }

  /** Set vibration intensity (0-1) for beat effects. */
  setVibration(intensity: number): void {
    this.vibrationOffset = intensity;
    this.container.y = Math.sin(performance.now() * 0.05) * intensity * 2;
  }

  getContainer(): Container {
    return this.container;
  }

  dispose(): void {
    this.container.destroy({ children: true });
  }
}
