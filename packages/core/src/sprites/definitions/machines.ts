import type { SpriteData } from '../SpriteData.js';

const _ = '';
// Machine metal
const M = '#607D8B';  // body
const MH = '#90A4AE'; // highlight
const MD = '#455A64'; // shadow
const MK = '#263238'; // dark accents
// Chrome
const C = '#CFD8DC';
const CH = '#ECEFF1';
const CD = '#B0BEC5';

/** Espresso machine - 24x28, professional style */
export const ESPRESSO_MACHINE: SpriteData = (() => {
  const s: SpriteData = [];
  // Top (rows 0-3)
  s.push([_, _, _, _, MD, M, M, M, M, M, M, M, M, M, M, M, M, M, M, MD, _, _, _, _]);
  s.push([_, _, _, MD, MH, M, M, M, M, M, M, M, M, M, M, M, M, M, M, MH, MD, _, _, _]);
  s.push([_, _, _, MD, MH, MH, MH, MH, MH, MH, MH, MH, MH, MH, MH, MH, MH, MH, MH, MH, MD, _, _, _]);
  s.push([_, _, _, MD, M, M, M, M, M, M, M, M, M, M, M, M, M, M, M, M, MD, _, _, _]);
  // Cup warmer top (rows 4-5)
  s.push([_, _, _, MD, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MD, _, _, _]);
  s.push([_, _, _, MD, M, M, M, M, M, M, M, M, M, M, M, M, M, M, M, M, MD, _, _, _]);
  // Face with gauge (rows 6-11)
  s.push([_, _, _, MD, M, M, M, M, CH, C, C, C, C, CH, M, M, M, M, M, M, MD, _, _, _]);
  s.push([_, _, _, MD, M, M, M, CH, C, CD, CD, CD, CD, C, CH, M, M, M, M, M, MD, _, _, _]);
  s.push([_, _, _, MD, M, M, M, C, CD, MK, CD, CD, MK, CD, C, M, M, M, M, M, MD, _, _, _]);
  s.push([_, _, _, MD, M, M, M, CH, C, CD, CD, CD, CD, C, CH, M, M, M, M, M, MD, _, _, _]);
  s.push([_, _, _, MD, M, M, M, M, CH, C, C, C, C, CH, M, M, M, M, M, M, MD, _, _, _]);
  s.push([_, _, _, MD, M, M, M, M, M, M, M, M, M, M, M, M, M, M, M, M, MD, _, _, _]);
  // Group head area (rows 12-15)
  s.push([_, _, _, MD, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MD, _, _, _]);
  s.push([_, _, _, MD, M, M, M, M, M, CH, C, C, C, CH, M, M, M, M, M, M, MD, _, _, _]);
  s.push([_, _, _, _, _, _, _, _, _, CD, C, C, CD, _, _, _, _, _, _, _, _, _, _, _]);
  s.push([_, _, _, _, _, _, _, _, _, CD, C, C, CD, _, _, _, _, _, _, _, _, _, _, _]);
  // Portafilter (rows 16-19)
  s.push([_, _, _, _, _, _, _, MD, CH, C, C, C, C, CH, MD, _, _, _, _, _, _, _, _, _]);
  s.push([_, _, _, _, _, _, MD, MH, C, C, C, C, C, C, MH, MD, _, _, _, _, _, _, _, _]);
  s.push([_, _, _, _, _, MD, MH, M, CD, CD, CD, CD, CD, CD, M, MH, MD, _, _, _, _, _, _, _]);
  s.push([_, _, _, _, _, _, _, MD, MD, MD, MD, MD, MD, MD, _, _, _, _, _, _, _, _, _, _]);
  // Drip tray area (rows 20-23)
  s.push([_, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _]);
  s.push([_, _, _, MD, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MK, MD, _, _, _]);
  s.push([_, _, _, MD, MH, C, C, C, C, C, C, C, C, C, C, C, C, C, C, MH, MD, _, _, _]);
  s.push([_, _, _, MD, MD, MD, MD, MD, MD, MD, MD, MD, MD, MD, MD, MD, MD, MD, MD, MD, MD, _, _, _]);
  // Legs (rows 24-27)
  s.push([_, _, _, MD, M, M, M, M, M, M, M, M, M, M, M, M, M, M, M, M, MD, _, _, _]);
  s.push([_, _, _, MD, M, M, M, M, M, M, M, M, M, M, M, M, M, M, M, M, MD, _, _, _]);
  s.push([_, _, MD, MD, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, MD, MD, _, _]);
  s.push([_, _, MD, MD, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, MD, MD, _, _]);
  return s;
})();

// Grinder colors
const GW = '#795548'; // wood body
const GWH = '#8D6E63';
const GWD = '#5D4037';

/** Coffee grinder - 16x20, hand grinder */
export const COFFEE_GRINDER: SpriteData = (() => {
  const s: SpriteData = [];
  // Handle (rows 0-2)
  s.push([_, _, _, _, _, _, _, _, _, _, MH, M, MD, _, _, _]);
  s.push([_, _, _, _, _, _, _, _, CH, C, C, CD, _, _, _, _]);
  s.push([_, _, _, _, _, _, _, CH, C, CD, _, _, _, _, _, _]);
  // Hopper (rows 3-6)
  s.push([_, _, _, _, _, _, CH, C, C, CH, _, _, _, _, _, _]);
  s.push([_, _, _, _, _, CH, C, C, C, C, CH, _, _, _, _, _]);
  s.push([_, _, _, _, CH, C, C, C, C, C, C, CH, _, _, _, _]);
  s.push([_, _, _, _, MD, MH, M, M, M, M, MH, MD, _, _, _, _]);
  // Body (rows 7-15)
  s.push([_, _, _, GWD, GWH, GW, GW, GW, GW, GW, GW, GWH, GWD, _, _, _]);
  s.push([_, _, _, GWD, GWH, GW, GW, GW, GW, GW, GW, GW, GWD, _, _, _]);
  s.push([_, _, _, GWD, GW, GW, GW, GW, GW, GW, GW, GW, GWD, _, _, _]);
  s.push([_, _, _, GWD, GW, GW, GW, GW, GW, GW, GW, GW, GWD, _, _, _]);
  s.push([_, _, _, GWD, GW, GW, GW, GW, GW, GW, GW, GW, GWD, _, _, _]);
  s.push([_, _, _, GWD, GW, GW, GW, GW, GW, GW, GW, GW, GWD, _, _, _]);
  s.push([_, _, _, GWD, GWH, GW, GW, GW, GW, GW, GW, GWH, GWD, _, _, _]);
  s.push([_, _, _, GWD, GWH, GWH, GWH, GWH, GWH, GWH, GWH, GWH, GWD, _, _, _]);
  s.push([_, _, _, GWD, GWD, GWD, GWD, GWD, GWD, GWD, GWD, GWD, GWD, _, _, _]);
  // Drawer (rows 16-19)
  s.push([_, _, GWD, GWH, GW, GW, GW, GW, GW, GW, GW, GW, GWH, GWD, _, _]);
  s.push([_, _, GWD, GW, GW, GW, MD, MH, MD, GW, GW, GW, GW, GWD, _, _]);
  s.push([_, _, GWD, GWH, GW, GW, GW, GW, GW, GW, GW, GW, GWH, GWD, _, _]);
  s.push([_, _, GWD, GWD, GWD, GWD, GWD, GWD, GWD, GWD, GWD, GWD, GWD, GWD, _, _]);
  return s;
})();

// Kettle colors
const K = '#B0BEC5';
const KH = '#ECEFF1';
const KD = '#78909C';

/** Kettle (gooseneck) - 14x16 */
export const KETTLE: SpriteData = (() => {
  const s: SpriteData = [];
  // Handle top (rows 0-2)
  s.push([_, _, _, _, _, _, _, _, _, _, KD, KH, KD, _]);
  s.push([_, _, _, _, _, _, _, _, _, KD, KH, _, KD, _]);
  s.push([_, _, _, _, _, _, _, _, _, KD, _, _, KD, _]);
  // Spout and body (rows 3-8)
  s.push([_, KD, KH, _, _, _, _, _, _, KD, _, _, KD, _]);
  s.push([_, _, KD, KH, _, _, _, _, _, KD, _, KD, _, _]);
  s.push([_, _, _, KD, KH, K, K, K, K, K, KD, _, _, _]);
  s.push([_, _, _, _, KD, KH, K, K, K, K, K, KD, _, _]);
  s.push([_, _, _, _, KD, KH, K, K, K, K, K, KD, _, _]);
  s.push([_, _, _, _, KD, K, K, K, K, K, K, KD, _, _]);
  // Body wider (rows 9-12)
  s.push([_, _, _, KD, KH, K, K, K, K, K, K, K, KD, _]);
  s.push([_, _, _, KD, K, K, K, K, K, K, K, K, KD, _]);
  s.push([_, _, _, KD, K, K, K, K, K, K, K, K, KD, _]);
  s.push([_, _, _, KD, KH, K, K, K, K, K, K, KH, KD, _]);
  // Bottom (rows 13-15)
  s.push([_, _, _, KD, KD, K, K, K, K, K, K, KD, KD, _]);
  s.push([_, _, _, _, KD, KD, KD, KD, KD, KD, KD, KD, _, _]);
  s.push([_, _, _, _, _, KD, KD, KD, KD, KD, KD, _, _, _]);
  return s;
})();
