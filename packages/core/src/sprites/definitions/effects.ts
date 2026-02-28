import type { SpriteData } from '../SpriteData.js';

const _ = '';
const W = '#FFFFFF';
const WH = '#E0F7FA';
const WD = '#B2EBF2';
const ST = '#E0E0E0'; // steam color
const STH = '#F5F5F5';
const STD = '#BDBDBD';

/** Splash animation frames - 3 frames of 8x8 */
export const SPLASH_FRAMES: SpriteData[] = [
  // Frame 0: initial burst
  [
    [_, _, _, W, W, _, _, _],
    [_, _, W, WH, WH, W, _, _],
    [_, W, WH, WD, WD, WH, W, _],
    [W, WH, WD, _, _, WD, WH, W],
    [_, W, WD, _, _, WD, W, _],
    [_, _, W, _, _, W, _, _],
    [_, _, _, _, _, _, _, _],
    [_, _, _, _, _, _, _, _],
  ],
  // Frame 1: expanding
  [
    [_, W, _, _, _, _, W, _],
    [W, _, _, WH, WH, _, _, W],
    [_, _, WH, WD, WD, WH, _, _],
    [_, WH, WD, _, _, WD, WH, _],
    [_, WH, WD, _, _, WD, WH, _],
    [_, _, WH, WD, WD, WH, _, _],
    [W, _, _, WH, WH, _, _, W],
    [_, W, _, _, _, _, W, _],
  ],
  // Frame 2: dissipating
  [
    [_, _, _, _, _, _, _, _],
    [_, W, _, _, _, _, W, _],
    [_, _, _, WH, WH, _, _, _],
    [_, _, WH, _, _, WH, _, _],
    [_, _, WH, _, _, WH, _, _],
    [_, _, _, WH, WH, _, _, _],
    [_, W, _, _, _, _, W, _],
    [_, _, _, _, _, _, _, _],
  ],
];

/** Steam animation frames - 3 frames of 6x10 */
export const STEAM_FRAMES: SpriteData[] = [
  // Frame 0
  [
    [_, _, ST, _, _, _],
    [_, ST, STH, ST, _, _],
    [_, _, ST, STH, _, _],
    [_, ST, STH, _, _, _],
    [_, _, ST, STH, _, _],
    [_, _, STH, ST, _, _],
    [_, ST, ST, _, _, _],
    [_, _, STH, _, _, _],
    [_, _, ST, _, _, _],
    [_, _, _, _, _, _],
  ],
  // Frame 1
  [
    [_, _, _, ST, _, _],
    [_, _, ST, STH, _, _],
    [_, ST, STH, _, _, _],
    [_, _, ST, STH, _, _],
    [_, ST, STH, _, _, _],
    [_, ST, ST, _, _, _],
    [_, _, STH, ST, _, _],
    [_, _, ST, _, _, _],
    [_, _, _, _, _, _],
    [_, _, _, _, _, _],
  ],
  // Frame 2
  [
    [_, ST, _, _, _, _],
    [_, _, STH, ST, _, _],
    [_, ST, ST, STH, _, _],
    [_, STH, ST, _, _, _],
    [_, _, STH, ST, _, _],
    [_, ST, ST, STH, _, _],
    [_, _, ST, _, _, _],
    [_, _, STH, _, _, _],
    [_, _, _, _, _, _],
    [_, _, _, _, _, _],
  ],
];

// Bubble
const B = '#E0F7FA';
const BH = '#FFFFFF';
const BD = '#B2EBF2';

/** Single bubble - 4x4 */
export const BUBBLE: SpriteData = [
  [_, BD, B, _],
  [BD, BH, B, BD],
  [BD, B, B, BD],
  [_, BD, BD, _],
];

/**
 * Generate a foam line sprite of given width, 3px tall.
 * Creates a bubbly top edge for liquid surfaces.
 */
export function FOAM_LINE(width: number): SpriteData {
  const F = '#FFF8E1';  // foam color
  const FH = '#FFFFFF'; // foam highlight
  const FD = '#F5F0D0'; // foam shadow

  const s: SpriteData = [];

  // Bubbly top edge (row 0)
  const row0: string[] = [];
  for (let x = 0; x < width; x++) {
    row0.push(x % 3 === 1 ? FH : _);
  }
  s.push(row0);

  // Main foam body (row 1)
  const row1: string[] = [];
  for (let x = 0; x < width; x++) {
    row1.push(x % 5 === 0 ? FH : F);
  }
  s.push(row1);

  // Bottom drips (row 2)
  const row2: string[] = [];
  for (let x = 0; x < width; x++) {
    row2.push(x % 4 === 2 ? FD : F);
  }
  s.push(row2);

  return s;
}
