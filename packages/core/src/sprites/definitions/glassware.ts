import type { SpriteData } from '../SpriteData.js';

// Color constants for glassware
const G = '#C8D8E8'; // glass highlight
const L = '#A0B8D0'; // glass body
const D = '#7890A8'; // glass shadow
const _ = '';         // transparent

/** Rocks glass - 16x20 pixels, short and wide */
export const ROCKS_GLASS: SpriteData = (() => {
  const s: SpriteData = [];
  // Rim (row 0-1)
  s.push([_, _, G, L, L, L, L, L, L, L, L, L, L, G, _, _]);
  s.push([_, _, D, G, G, G, G, G, G, G, G, G, G, D, _, _]);
  // Body (rows 2-17) - slightly tapered
  for (let i = 0; i < 16; i++) {
    const row: string[] = new Array(16).fill(_);
    const inset = Math.floor(i * 0.15);
    row[2 + inset] = D;
    for (let x = 3 + inset; x < 13 - inset; x++) {
      row[x] = L;
    }
    row[13 - inset] = D;
    // Highlight on left edge
    row[3 + inset] = G;
    s.push(row);
  }
  // Bottom (rows 18-19)
  s.push([_, _, _, D, L, L, L, L, L, L, L, L, D, _, _, _]);
  s.push([_, _, _, D, D, D, D, D, D, D, D, D, D, _, _, _]);
  return s;
})();

/** Martini glass - 16x20, V-shaped bowl on stem */
export const MARTINI_GLASS: SpriteData = (() => {
  const s: SpriteData = [];
  // Wide rim (row 0)
  s.push([G, L, L, L, L, L, L, L, L, L, L, L, L, L, L, G]);
  s.push([_, D, G, L, L, L, L, L, L, L, L, L, L, G, D, _]);
  // Tapering bowl (rows 2-9)
  for (let i = 0; i < 8; i++) {
    const row: string[] = new Array(16).fill(_);
    const inset = 2 + i;
    row[inset] = D;
    for (let x = inset + 1; x < 16 - inset - 1; x++) row[x] = L;
    row[inset + 1] = G;
    row[15 - inset] = D;
    s.push(row);
  }
  // Stem (rows 10-15)
  for (let i = 0; i < 6; i++) {
    const row: string[] = new Array(16).fill(_);
    row[7] = L;
    row[8] = D;
    s.push(row);
  }
  // Base (rows 16-19)
  s.push([_, _, _, _, D, L, L, L, L, L, L, D, _, _, _, _]);
  s.push([_, _, _, D, L, L, L, L, L, L, L, L, D, _, _, _]);
  s.push([_, _, D, L, L, L, L, L, L, L, L, L, L, D, _, _]);
  s.push([_, _, D, D, D, D, D, D, D, D, D, D, D, D, _, _]);
  return s;
})();

// Coffee mug colors
const M = '#F5F5F0'; // mug body (cream ceramic)
const MH = '#FFFFFF'; // mug highlight
const MS = '#D4D0C8'; // mug shadow

/** Coffee mug - 14x16, cylindrical with handle */
export const COFFEE_MUG: SpriteData = (() => {
  const s: SpriteData = [];
  // Rim (rows 0-1)
  s.push([_, _, MH, M, M, M, M, M, M, M, MH, _, _, _]);
  s.push([_, _, MS, MH, MH, MH, MH, MH, MH, MH, MS, _, _, _]);
  // Body with handle (rows 2-13)
  for (let i = 0; i < 12; i++) {
    const row: string[] = new Array(14).fill(_);
    row[2] = MS;
    row[3] = MH;
    for (let x = 4; x < 10; x++) row[x] = M;
    row[10] = MS;
    // Handle (right side, rows 3-9)
    if (i >= 1 && i <= 7) {
      row[11] = MS;
      row[12] = M;
      row[13] = MS;
    }
    if (i === 1 || i === 7) {
      row[11] = MS;
      row[12] = MS;
      row[13] = _;
    }
    s.push(row);
  }
  // Bottom (rows 14-15)
  s.push([_, _, MS, M, M, M, M, M, M, M, MS, _, _, _]);
  s.push([_, _, MS, MS, MS, MS, MS, MS, MS, MS, MS, _, _, _]);
  return s;
})();

// V60 colors
const V = '#E8D0B0'; // ceramic body
const VH = '#F0E0C8'; // highlight
const VS = '#C8B098'; // shadow

/** V60 pour-over dripper - 16x20, cone shape with ridges */
export const V60_DRIPPER: SpriteData = (() => {
  const s: SpriteData = [];
  // Wide rim (rows 0-1)
  s.push([_, _, VH, V, V, V, V, V, V, V, V, V, V, VH, _, _]);
  s.push([_, _, VS, VH, VH, VH, VH, VH, VH, VH, VH, VH, VH, VS, _, _]);
  // Cone body with ridges (rows 2-15)
  for (let i = 0; i < 14; i++) {
    const row: string[] = new Array(16).fill(_);
    const inset = 2 + Math.floor(i * 0.6);
    if (inset < 7) {
      row[inset] = VS;
      row[inset + 1] = VH;
      for (let x = inset + 2; x < 15 - inset; x++) {
        // Ridge pattern every 3 pixels
        row[x] = (x + i) % 3 === 0 ? VS : V;
      }
      row[15 - inset] = VS;
    }
    s.push(row);
  }
  // Hole at bottom (rows 16-17)
  s.push([_, _, _, _, _, _, _, VS, VS, _, _, _, _, _, _, _]);
  s.push([_, _, _, _, _, _, _, VS, VS, _, _, _, _, _, _, _]);
  // Drip (rows 18-19)
  s.push([_, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _]);
  s.push([_, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _]);
  return s;
})();

/** Tall glass (highball) - 12x24, narrow and tall */
export const TALL_GLASS: SpriteData = (() => {
  const s: SpriteData = [];
  // Rim (rows 0-1)
  s.push([_, G, L, L, L, L, L, L, L, L, G, _]);
  s.push([_, D, G, G, G, G, G, G, G, G, D, _]);
  // Body (rows 2-21)
  for (let i = 0; i < 20; i++) {
    const row: string[] = new Array(12).fill(_);
    row[1] = D;
    row[2] = G;
    for (let x = 3; x < 9; x++) row[x] = L;
    row[9] = L;
    row[10] = D;
    s.push(row);
  }
  // Bottom (rows 22-23)
  s.push([_, D, L, L, L, L, L, L, L, L, D, _]);
  s.push([_, D, D, D, D, D, D, D, D, D, D, _]);
  return s;
})();

/** Coupe glass - 16x20, wide shallow bowl on stem */
export const COUPE_GLASS: SpriteData = (() => {
  const s: SpriteData = [];
  // Bowl (rows 0-7)
  s.push([_, _, _, _, G, L, L, L, L, L, L, G, _, _, _, _]);
  s.push([_, _, _, G, L, L, L, L, L, L, L, L, G, _, _, _]);
  s.push([_, _, G, L, L, L, L, L, L, L, L, L, L, G, _, _]);
  s.push([_, G, L, L, L, L, L, L, L, L, L, L, L, L, G, _]);
  s.push([_, D, G, L, L, L, L, L, L, L, L, L, L, G, D, _]);
  s.push([_, _, D, G, L, L, L, L, L, L, L, L, G, D, _, _]);
  s.push([_, _, _, D, G, L, L, L, L, L, L, G, D, _, _, _]);
  s.push([_, _, _, _, D, D, L, L, L, L, D, D, _, _, _, _]);
  // Stem (rows 8-15)
  for (let i = 0; i < 8; i++) {
    const row: string[] = new Array(16).fill(_);
    row[7] = L;
    row[8] = D;
    s.push(row);
  }
  // Base (rows 16-19)
  s.push([_, _, _, _, D, L, L, L, L, L, L, D, _, _, _, _]);
  s.push([_, _, _, D, L, L, L, L, L, L, L, L, D, _, _, _]);
  s.push([_, _, D, L, L, L, L, L, L, L, L, L, L, D, _, _]);
  s.push([_, _, D, D, D, D, D, D, D, D, D, D, D, D, _, _]);
  return s;
})();
