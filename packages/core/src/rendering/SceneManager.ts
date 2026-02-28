import { Application, Container } from 'pixi.js';

export type LayerName = 'table' | 'drink' | 'tool' | 'effects' | 'ui';

const LAYER_ORDER: LayerName[] = ['table', 'drink', 'tool', 'effects', 'ui'];

/**
 * Creates and manages the PixiJS v8 Application and ordered layer containers.
 */
export class SceneManager {
  private app: Application | null = null;
  private layers = new Map<LayerName, Container>();

  /**
   * Initialize the PixiJS application and attach it to the given DOM element.
   * Creates ordered layer containers: table, drink, tool, effects, ui.
   */
  async init(
    container: HTMLElement,
    width?: number,
    height?: number,
  ): Promise<void> {
    this.app = new Application();

    const initOpts: Record<string, unknown> = {
      background: 0x1a1a2e,
      resizeTo: container,
    };
    if (width !== undefined) initOpts.width = width;
    if (height !== undefined) initOpts.height = height;

    await this.app.init(initOpts);
    container.appendChild(this.app.canvas as HTMLCanvasElement);

    // Create layers in order (first added = bottom)
    for (const name of LAYER_ORDER) {
      const layer = new Container();
      layer.label = name;
      this.app.stage.addChild(layer);
      this.layers.set(name, layer);
    }
  }

  /**
   * Retrieve a named layer container.
   */
  getLayer(name: LayerName): Container {
    const layer = this.layers.get(name);
    if (!layer) {
      throw new Error(`SceneManager: layer "${name}" not found. Was init() called?`);
    }
    return layer;
  }

  /**
   * Return the underlying PixiJS Application.
   */
  getApp(): Application {
    if (!this.app) {
      throw new Error('SceneManager: not initialized. Call init() first.');
    }
    return this.app;
  }

  /**
   * Current canvas/renderer width.
   */
  getWidth(): number {
    return this.app?.screen.width ?? 0;
  }

  /**
   * Current canvas/renderer height.
   */
  getHeight(): number {
    return this.app?.screen.height ?? 0;
  }

  /**
   * Destroy the application and all layers.
   */
  destroy(): void {
    this.layers.clear();
    if (this.app) {
      this.app.destroy(true, { children: true });
      this.app = null;
    }
  }
}
