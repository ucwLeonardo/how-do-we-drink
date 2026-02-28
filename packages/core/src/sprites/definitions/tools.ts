import type { SpriteData } from '../SpriteData.js';

// Metal colors
const S = '#C0C0C0'; // steel
const SH = '#E0E0E0'; // steel highlight
const SD = '#909090'; // steel shadow
const _ = '';

/** Cocktail shaker - 12x20 */
export const SHAKER: SpriteData = (() => {
  const s: SpriteData = [];
  // Cap (rows 0-3)
  s.push([_, _, _, _, _, SH, S, _, _, _, _, _]);
  s.push([_, _, _, _, SH, S, S, SD, _, _, _, _]);
  s.push([_, _, _, SH, S, S, S, S, SD, _, _, _]);
  s.push([_, _, _, SD, SH, SH, SH, SH, SD, _, _, _]);
  // Neck (rows 4-6)
  s.push([_, _, _, _, SD, S, S, SD, _, _, _, _]);
  s.push([_, _, _, _, SD, S, S, SD, _, _, _, _]);
  s.push([_, _, _, SD, SH, SH, SH, SH, SD, _, _, _]);
  // Body (rows 7-17)
  for (let i = 0; i < 11; i++) {
    const row: string[] = new Array(12).fill(_);
    row[2] = SD;
    row[3] = SH;
    for (let x = 4; x < 8; x++) row[x] = S;
    row[8] = S;
    row[9] = SD;
    s.push(row);
  }
  // Bottom (rows 18-19)
  s.push([_, _, SD, S, S, S, S, S, S, SD, _, _]);
  s.push([_, _, _, SD, SD, SD, SD, SD, SD, _, _, _]);
  return s;
})();

/** Jigger - 8x12 */
export const JIGGER: SpriteData = (() => {
  const s: SpriteData = [];
  // Top cup (rows 0-4)
  s.push([_, SH, S, S, S, S, SH, _]);
  s.push([_, SD, SH, S, S, SH, SD, _]);
  s.push([_, _, SD, S, S, SD, _, _]);
  s.push([_, _, SD, SH, SH, SD, _, _]);
  s.push([_, _, _, SD, SD, _, _, _]);
  // Waist (rows 5-6)
  s.push([_, _, _, SD, SD, _, _, _]);
  s.push([_, _, _, SD, SD, _, _, _]);
  // Bottom cup (rows 7-11)
  s.push([_, _, SD, SH, SH, SD, _, _]);
  s.push([_, _, SD, S, S, SD, _, _]);
  s.push([_, SD, SH, S, S, SH, SD, _]);
  s.push([_, SD, S, S, S, S, SD, _]);
  s.push([_, SH, S, S, S, S, SH, _]);
  return s;
})();

// Wood colors for muddler
const W = '#8B4513'; // wood
const WH = '#A0522D'; // wood highlight
const WD = '#5C3310'; // wood dark

/** Muddler - 4x18 */
export const MUDDLER: SpriteData = (() => {
  const s: SpriteData = [];
  // Handle top (rows 0-1)
  s.push([WH, W, W, WD]);
  s.push([WH, W, W, WD]);
  // Shaft (rows 2-13)
  for (let i = 0; i < 12; i++) {
    s.push([WD, WH, W, WD]);
  }
  // Flat bottom (rows 14-17)
  s.push([WD, W, W, WD]);
  s.push([WD, W, W, WD]);
  s.push([WD, WH, WH, WD]);
  s.push([WD, WD, WD, WD]);
  return s;
})();

/** Bar spoon - 4x20 */
export const BAR_SPOON: SpriteData = (() => {
  const s: SpriteData = [];
  // Handle knob (row 0)
  s.push([_, SH, S, _]);
  // Twisted shaft (rows 1-14)
  for (let i = 0; i < 14; i++) {
    if (i % 2 === 0) {
      s.push([_, SH, SD, _]);
    } else {
      s.push([_, SD, SH, _]);
    }
  }
  // Transition (rows 15-16)
  s.push([_, SD, S, _]);
  s.push([_, S, SH, _]);
  // Spoon bowl (rows 17-19)
  s.push([SH, S, S, SD]);
  s.push([SD, S, S, SH]);
  s.push([_, SD, SD, _]);
  return s;
})();

/** Tamper - 8x10, espresso tamper */
export const TAMPER: SpriteData = (() => {
  const s: SpriteData = [];
  // Handle (rows 0-5)
  s.push([_, _, _, WH, W, _, _, _]);
  s.push([_, _, WH, W, W, WD, _, _]);
  s.push([_, _, WH, W, W, WD, _, _]);
  s.push([_, _, WH, W, W, WD, _, _]);
  s.push([_, _, WH, W, W, WD, _, _]);
  s.push([_, _, WD, WH, WH, WD, _, _]);
  // Metal base (rows 6-9)
  s.push([_, SD, SH, S, S, SH, SD, _]);
  s.push([_, SD, S, S, S, S, SD, _]);
  s.push([SD, SH, S, S, S, S, SH, SD]);
  s.push([SD, SD, SD, SD, SD, SD, SD, SD]);
  return s;
})();

/** Milk jug / steaming pitcher - 12x14 */
export const MILK_JUG: SpriteData = (() => {
  const s: SpriteData = [];
  // Spout and rim (rows 0-2)
  s.push([_, _, SH, S, S, S, S, S, S, SH, _, _]);
  s.push([_, SH, S, S, S, S, S, S, S, S, SD, _]);
  s.push([SH, SD, SH, SH, SH, SH, SH, SH, SH, SH, SD, _]);
  // Body (rows 3-10)
  for (let i = 0; i < 8; i++) {
    const row: string[] = new Array(12).fill(_);
    row[1] = SD;
    row[2] = SH;
    for (let x = 3; x < 9; x++) row[x] = S;
    row[9] = SD;
    // Handle (rows 1-6)
    if (i >= 0 && i <= 5) {
      row[10] = SD;
      row[11] = S;
    }
    if (i === 0 || i === 5) {
      row[10] = SD;
      row[11] = _;
    }
    s.push(row);
  }
  // Bottom (rows 11-13)
  s.push([_, SD, S, S, S, S, S, S, S, SD, _, _]);
  s.push([_, _, SD, S, S, S, S, S, SD, _, _, _]);
  s.push([_, _, SD, SD, SD, SD, SD, SD, SD, _, _, _]);
  return s;
})();

/** Steam wand - 4x16 */
export const STEAM_WAND: SpriteData = (() => {
  const s: SpriteData = [];
  // Connection (rows 0-1)
  s.push([SD, SH, S, SD]);
  s.push([SD, SH, S, SD]);
  // Shaft (rows 2-12)
  for (let i = 0; i < 11; i++) {
    s.push([_, SD, S, _]);
  }
  // Tip (rows 13-15)
  s.push([_, SD, SD, _]);
  s.push([_, _, SD, _]);
  s.push([_, _, SD, _]);
  return s;
})();
