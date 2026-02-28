import type { SpriteData } from './SpriteData';

const registry = new Map<string, SpriteData>();

/**
 * Register a named sprite in the global registry.
 */
export function register(name: string, spriteData: SpriteData): void {
  if (registry.has(name)) {
    console.warn(`SpriteRegistry: overwriting existing sprite "${name}"`);
  }
  registry.set(name, spriteData);
}

/**
 * Retrieve a sprite by name. Throws if not found.
 */
export function get(name: string): SpriteData {
  const data = registry.get(name);
  if (!data) {
    throw new Error(`SpriteRegistry: sprite "${name}" not found`);
  }
  return data;
}

/**
 * Check whether a sprite with the given name exists.
 */
export function has(name: string): boolean {
  return registry.has(name);
}

/**
 * List all registered sprite names.
 */
export function list(): string[] {
  return Array.from(registry.keys());
}

/**
 * Remove a sprite from the registry.
 */
export function remove(name: string): boolean {
  return registry.delete(name);
}

/**
 * Clear all sprites from the registry.
 */
export function clear(): void {
  registry.clear();
}
