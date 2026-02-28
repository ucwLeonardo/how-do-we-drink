import { Texture } from 'pixi.js';
import type { SpriteData } from './SpriteData';

const textureCache = new Map<string, Texture>();

/**
 * Convert SpriteData into a PixiJS Texture using OffscreenCanvas.
 * Textures are cached by name so repeated calls return the same instance.
 */
export function createTextureFromSprite(name: string, sprite: SpriteData): Texture {
  const cached = textureCache.get(name);
  if (cached) return cached;

  const height = sprite.length;
  const width = height > 0 ? sprite[0].length : 0;

  if (width === 0 || height === 0) {
    throw new Error(`Invalid sprite dimensions for "${name}": ${width}x${height}`);
  }

  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to get 2d context from OffscreenCanvas');
  }

  for (let y = 0; y < height; y++) {
    const row = sprite[y];
    for (let x = 0; x < row.length; x++) {
      const color = row[x];
      if (color !== '') {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  const texture = Texture.from({
    resource: canvas,
    scaleMode: 'nearest',
  });

  textureCache.set(name, texture);
  return texture;
}

/**
 * Retrieve a cached texture by name, or undefined if not yet created.
 */
export function getCachedTexture(name: string): Texture | undefined {
  return textureCache.get(name);
}

/**
 * Remove a texture from the cache and destroy it.
 */
export function clearCachedTexture(name: string): void {
  const tex = textureCache.get(name);
  if (tex) {
    tex.destroy(true);
    textureCache.delete(name);
  }
}

/**
 * Clear all cached textures.
 */
export function clearAllCachedTextures(): void {
  for (const [, tex] of textureCache) {
    tex.destroy(true);
  }
  textureCache.clear();
}
