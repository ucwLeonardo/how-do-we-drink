import type { SpriteData } from './SpriteData';

// ---------------------------------------------------------------------------
// Genre color profiles
// ---------------------------------------------------------------------------

export interface GenreColorProfile {
  primary: string;
  secondary: string;
  accent: string;
}

export const genreColors: Record<string, GenreColorProfile> = {
  jazz: { primary: '#D4A574', secondary: '#8B6914', accent: '#FFD700' },
  pop: { primary: '#FF69B4', secondary: '#FF1493', accent: '#FFB6C1' },
  rock: { primary: '#DC143C', secondary: '#8B0000', accent: '#FF4500' },
  reggae: { primary: '#228B22', secondary: '#006400', accent: '#FFD700' },
  electronic: { primary: '#9B59B6', secondary: '#8E44AD', accent: '#00FFFF' },
  classical: { primary: '#4169E1', secondary: '#191970', accent: '#87CEEB' },
};

// ---------------------------------------------------------------------------
// Color conversion helpers
// ---------------------------------------------------------------------------

/**
 * Parse a '#RRGGBB' hex string into [r, g, b] (0-255).
 */
export function hexToRgb(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

/**
 * Convert RGB (0-255) to HSL.
 * Returns [h (0-360), s (0-1), l (0-1)].
 */
export function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    if (max === rn) {
      h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
    } else if (max === gn) {
      h = ((bn - rn) / d + 2) * 60;
    } else {
      h = ((rn - gn) / d + 4) * 60;
    }
  }

  return [h, s, l];
}

function hueToRgbChannel(p: number, q: number, t: number): number {
  let tc = t;
  if (tc < 0) tc += 1;
  if (tc > 1) tc -= 1;
  if (tc < 1 / 6) return p + (q - p) * 6 * tc;
  if (tc < 1 / 2) return q;
  if (tc < 2 / 3) return p + (q - p) * (2 / 3 - tc) * 6;
  return p;
}

/**
 * Convert HSL to a '#RRGGBB' hex string.
 * h: 0-360, s: 0-1, l: 0-1.
 */
export function hslToHex(h: number, s: number, l: number): string {
  let r: number;
  let g: number;
  let b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const hn = h / 360;
    r = hueToRgbChannel(p, q, hn + 1 / 3);
    g = hueToRgbChannel(p, q, hn);
    b = hueToRgbChannel(p, q, hn - 1 / 3);
  }

  const toHex = (v: number) => {
    const clamped = Math.round(Math.min(1, Math.max(0, v)) * 255);
    return clamped.toString(16).padStart(2, '0');
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

// ---------------------------------------------------------------------------
// Colorize
// ---------------------------------------------------------------------------

/**
 * Re-colorize a sprite by shifting its hue and adjusting saturation.
 * Preserves the original lightness so shading stays intact.
 *
 * @param sprite  - Source SpriteData
 * @param hue     - Target hue in degrees (0-360)
 * @param saturation - Saturation multiplier (0-1). 1 = fully saturated.
 * @returns A new SpriteData with adjusted colors.
 */
export function colorizeSprite(
  sprite: SpriteData,
  hue: number,
  saturation: number,
): SpriteData {
  return sprite.map((row) =>
    row.map((pixel) => {
      if (pixel === '') return '';
      const [r, g, b] = hexToRgb(pixel);
      const [, , l] = rgbToHsl(r, g, b);
      return hslToHex(hue, saturation, l);
    }),
  );
}
