import { Texture } from 'pixi.js';
import type { SpriteData } from './SpriteData.js';

const textureCache = new Map<string, Texture>();

/**
 * Render a SpriteData pixel array to a PixiJS Texture via OffscreenCanvas.
 * Uses nearest-neighbor scaling for crisp pixel art.
 */
export function createTextureFromSprite(
  name: string,
  sprite: SpriteData,
): Texture {
  const cached = textureCache.get(name);
  if (cached) return cached;

  const height = sprite.length;
  const width = height > 0 ? sprite[0].length : 0;

  if (width === 0 || height === 0) {
    return Texture.EMPTY;
  }

  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext('2d')!;

  for (let y = 0; y < height; y++) {
    const row = sprite[y];
    for (let x = 0; x < width; x++) {
      const color = row[x];
      if (color && color !== '') {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  const texture = Texture.from({
    resource: canvas,
    resolution: 1,
  });
  texture.source.scaleMode = 'nearest';

  textureCache.set(name, texture);
  return texture;
}

/** Clear the texture cache. */
export function clearTextureCache(): void {
  textureCache.clear();
}
