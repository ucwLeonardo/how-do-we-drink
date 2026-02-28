import type { SpriteData } from './SpriteData.js';

const registry = new Map<string, SpriteData>();

/** Register a named sprite definition. */
export function register(name: string, data: SpriteData): void {
  registry.set(name, data);
}

/** Retrieve a sprite by name. */
export function get(name: string): SpriteData | undefined {
  return registry.get(name);
}

/** Check if a sprite is registered. */
export function has(name: string): boolean {
  return registry.has(name);
}

/** List all registered sprite names. */
export function list(): string[] {
  return Array.from(registry.keys());
}

/** Remove a sprite from the registry. */
export function remove(name: string): boolean {
  return registry.delete(name);
}

/** Clear all registered sprites. */
export function clear(): void {
  registry.clear();
}
