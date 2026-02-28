import { Application, Container } from 'pixi.js';
import EventEmitter from 'eventemitter3';

export type LayerName = 'table' | 'drink' | 'tool' | 'effects' | 'ui';

const LAYER_ORDER: LayerName[] = ['table', 'drink', 'tool', 'effects', 'ui'];

interface SceneManagerEvents {
  /** Emitted when the canvas resizes. Args: new width, new height. */
  resize: (width: number, height: number) => void;
}

/**
 * Creates and manages the PixiJS v8 Application and ordered layer containers.
 */
export class SceneManager extends EventEmitter<SceneManagerEvents> {
  private app: Application | null = null;
  private layers = new Map<LayerName, Container>();
  private _resizeObserver: ResizeObserver | null = null;
  private _container: HTMLElement | null = null;

  /**
   * Initialize the PixiJS application and attach it to the given DOM element.
   * Creates ordered layer containers: table, drink, tool, effects, ui.
   *
   * @param transparent - If true, use transparent background (overlay mode).
   */
  async init(
    container: HTMLElement,
    width?: number,
    height?: number,
    transparent = false,
  ): Promise<void> {
    this._container = container;
    this.app = new Application();

    const initOpts: Record<string, unknown> = {
      resizeTo: container,
    };

    if (transparent) {
      initOpts.backgroundAlpha = 0;
    } else {
      initOpts.background = 0x1a1a2e;
    }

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

    // Watch for container resize to emit resize events
    this._resizeObserver = new ResizeObserver(() => {
      const w = this.getWidth();
      const h = this.getHeight();
      if (w > 0 && h > 0) {
        this.emit('resize', w, h);
      }
    });
    this._resizeObserver.observe(container);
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
  /**
   * Get the canvas element.
   */
  getCanvas(): HTMLCanvasElement | null {
    return (this.app?.canvas as HTMLCanvasElement) ?? null;
  }

  /**
   * Destroy the application and all layers.
   */
  destroy(): void {
    this._resizeObserver?.disconnect();
    this._resizeObserver = null;
    this._container = null;
    this.layers.clear();
    this.removeAllListeners();
    if (this.app) {
      this.app.destroy(true, { children: true });
      this.app = null;
    }
  }
}
