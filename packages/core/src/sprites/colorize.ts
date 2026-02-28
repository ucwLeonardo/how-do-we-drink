import type { Genre } from '../audio/types.js';
import type { SpriteData } from './SpriteData.js';

export interface GenrePalette {
  primary: string;
  secondary: string;
  accent: string;
}

export const genreColors: Record<Genre, GenrePalette> = {
  jazz: { primary: '#D4A574', secondary: '#8B6914', accent: '#FFD700' },
  pop: { primary: '#FF69B4', secondary: '#FF1493', accent: '#FFB6C1' },
  rock: { primary: '#B22222', secondary: '#8B0000', accent: '#FF4500' },
  reggae: { primary: '#228B22', secondary: '#FFD700', accent: '#FF4500' },
  electronic: { primary: '#00BFFF', secondary: '#7B68EE', accent: '#00FF7F' },
  classical: { primary: '#DEB887', secondary: '#D2B48C', accent: '#FAEBD7' },
};

/** Convert hex (#RRGGBB) to {r, g, b} 0-255. */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.substring(0, 2), 16),
    g: parseInt(clean.substring(2, 4), 16),
    b: parseInt(clean.substring(4, 6), 16),
  };
}

/** Convert RGB (0-255) to HSL (h: 0-360, s: 0-1, l: 0-1). */
export function rgbToHsl(
  r: number,
  g: number,
  b: number,
): { h: number; s: number; l: number } {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return { h: h * 360, s, l };
}

/** Convert HSL (h: 0-360, s: 0-1, l: 0-1) to hex string. */
export function hslToHex(h: number, s: number, l: number): string {
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0,
    g = 0,
    b = 0;

  if (h < 60) {
    r = c; g = x; b = 0;
  } else if (h < 120) {
    r = x; g = c; b = 0;
  } else if (h < 180) {
    r = 0; g = c; b = x;
  } else if (h < 240) {
    r = 0; g = x; b = c;
  } else if (h < 300) {
    r = x; g = 0; b = c;
  } else {
    r = c; g = 0; b = x;
  }

  const toHex = (v: number) => {
    const val = Math.round((v + m) * 255);
    return Math.max(0, Math.min(255, val)).toString(16).padStart(2, '0');
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Colorize a sprite by shifting hue and adjusting saturation,
 * while preserving the original luminance.
 * @param sprite - Original SpriteData
 * @param hue - Target hue (0-360)
 * @param saturation - Saturation multiplier (0-1)
 */
export function colorizeSprite(
  sprite: SpriteData,
  hue: number,
  saturation: number,
): SpriteData {
  return sprite.map((row) =>
    row.map((pixel) => {
      if (!pixel || pixel === '') return pixel;
      const rgb = hexToRgb(pixel);
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      return hslToHex(hue, hsl.s * saturation, hsl.l);
    }),
  );
}
