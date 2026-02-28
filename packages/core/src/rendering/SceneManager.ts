import { Application, Container } from 'pixi.js';

/** Named scene layers, rendered bottom to top. */
export type LayerName = 'table' | 'drink' | 'tool' | 'effects' | 'ui';

const LAYER_ORDER: LayerName[] = ['table', 'drink', 'tool', 'effects', 'ui'];

/**
 * PixiJS v8 Application wrapper with 5 ordered layer containers.
 */
export class SceneManager {
  private app: Application | null = null;
  private layers = new Map<LayerName, Container>();

  /** Initialize the PixiJS application and create layer containers. */
  async init(
    container: HTMLElement,
    width: number,
    height: number,
  ): Promise<void> {
    this.app = new Application();
    await this.app.init({
      width,
      height,
      backgroundColor: 0x1a1a2e,
      antialias: false,
      resolution: 1,
      autoDensity: true,
    });

    container.appendChild(this.app.canvas as HTMLCanvasElement);

    // Create layers in order
    for (const name of LAYER_ORDER) {
      const layer = new Container();
      layer.label = name;
      this.layers.set(name, layer);
      this.app.stage.addChild(layer);
    }
  }

  /** Get a layer container by name. */
  getLayer(name: LayerName): Container {
    const layer = this.layers.get(name);
    if (!layer) throw new Error(`Layer "${name}" not found. Was init() called?`);
    return layer;
  }

  /** Get the PixiJS Application instance. */
  getApp(): Application {
    if (!this.app) throw new Error('SceneManager not initialized');
    return this.app;
  }

  getWidth(): number {
    return this.app?.screen.width ?? 0;
  }

  getHeight(): number {
    return this.app?.screen.height ?? 0;
  }

  /** Get the canvas element. */
  getCanvas(): HTMLCanvasElement | null {
    return (this.app?.canvas as HTMLCanvasElement) ?? null;
  }

  /** Destroy the application and all layers. */
  destroy(): void {
    this.layers.clear();
    if (this.app) {
      this.app.destroy(true, { children: true, texture: true });
      this.app = null;
    }
  }
}
