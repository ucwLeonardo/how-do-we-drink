import type { SpriteData } from '../SpriteData';

const __ = ''; // transparent

// ---------------------------------------------------------------------------
// SPLASH_FRAMES - 3 animation frames for liquid splash (8x8 each)
// ---------------------------------------------------------------------------
export const SPLASH_FRAMES: SpriteData[] = (() => {
  const S1 = '#E8F4F8'; // splash highlight (light water)
  const S2 = '#C0DCE8'; // splash body
  const S3 = '#98C8D8'; // splash shadow

  // Frame 0: Initial splash - small upward burst
  const frame0: SpriteData = [
    /* 1 */ [__,__,__,S1,S1,__,__,__],
    /* 2 */ [__,__,S1,S2,S2,S1,__,__],
    /* 3 */ [__,S1,S2,S2,S2,S2,S1,__],
    /* 4 */ [__,S1,S2,S3,S3,S2,S1,__],
    /* 5 */ [S1,S2,S3,S3,S3,S3,S2,S1],
    /* 6 */ [__,S2,S3,__,__,S3,S2,__],
    /* 7 */ [__,__,S3,__,__,S3,__,__],
    /* 8 */ [__,__,__,__,__,__,__,__],
  ];

  // Frame 1: Mid-splash - wider spread with droplets
  const frame1: SpriteData = [
    /* 1 */ [__,S1,__,__,__,__,S1,__],
    /* 2 */ [S1,__,__,S1,S1,__,__,S1],
    /* 3 */ [__,__,S1,S2,S2,S1,__,__],
    /* 4 */ [__,S1,S2,S2,S2,S2,S1,__],
    /* 5 */ [S1,S2,S2,S3,S3,S2,S2,S1],
    /* 6 */ [S2,S2,S3,S3,S3,S3,S2,S2],
    /* 7 */ [__,S3,S3,__,__,S3,S3,__],
    /* 8 */ [__,__,__,__,__,__,__,__],
  ];

  // Frame 2: Settling splash - dissipating droplets
  const frame2: SpriteData = [
    /* 1 */ [S1,__,__,__,__,__,__,S1],
    /* 2 */ [__,__,S1,__,__,S1,__,__],
    /* 3 */ [__,S1,__,__,__,__,S1,__],
    /* 4 */ [__,__,__,S2,S2,__,__,__],
    /* 5 */ [__,__,S2,S3,S3,S2,__,__],
    /* 6 */ [__,S2,S3,S3,S3,S3,S2,__],
    /* 7 */ [S3,S3,__,__,__,__,S3,S3],
    /* 8 */ [__,__,__,__,__,__,__,__],
  ];

  return [frame0, frame1, frame2];
})();

// ---------------------------------------------------------------------------
// STEAM_FRAMES - 3 animation frames for rising steam (6x10 each)
// ---------------------------------------------------------------------------
export const STEAM_FRAMES: SpriteData[] = (() => {
  const V1 = '#F0F0F0'; // steam bright (semi-visible)
  const V2 = '#D8D8D8'; // steam mid
  const V3 = '#C0C0C0'; // steam faint

  // Frame 0: Wisp starting
  const frame0: SpriteData = [
    /* 01 */ [__,__,__,__,__,__],
    /* 02 */ [__,__,__,__,__,__],
    /* 03 */ [__,__,__,__,__,__],
    /* 04 */ [__,__,__,V3,__,__],
    /* 05 */ [__,__,V3,V2,__,__],
    /* 06 */ [__,__,V2,V1,__,__],
    /* 07 */ [__,V2,V1,V2,__,__],
    /* 08 */ [__,V1,V2,__,__,__],
    /* 09 */ [__,__,V1,__,__,__],
    /* 10 */ [__,__,V1,V2,__,__],
  ];

  // Frame 1: Wisp rising and curling
  const frame1: SpriteData = [
    /* 01 */ [__,__,__,__,__,__],
    /* 02 */ [__,__,V3,__,__,__],
    /* 03 */ [__,V3,V2,__,__,__],
    /* 04 */ [__,V2,V1,V3,__,__],
    /* 05 */ [__,__,V2,V2,__,__],
    /* 06 */ [__,__,V1,V1,V2,__],
    /* 07 */ [__,V1,V2,__,V1,__],
    /* 08 */ [__,V2,V1,__,__,__],
    /* 09 */ [__,__,V2,V1,__,__],
    /* 10 */ [__,__,V1,V2,__,__],
  ];

  // Frame 2: Wisp dissipating upward
  const frame2: SpriteData = [
    /* 01 */ [__,__,V3,__,__,__],
    /* 02 */ [__,V3,__,V3,__,__],
    /* 03 */ [__,V2,V3,V2,__,__],
    /* 04 */ [__,__,V2,V1,__,__],
    /* 05 */ [__,V2,V1,__,V3,__],
    /* 06 */ [__,V1,V2,V2,V2,__],
    /* 07 */ [__,__,V1,V1,__,__],
    /* 08 */ [__,V1,__,V2,__,__],
    /* 09 */ [__,V2,V1,__,__,__],
    /* 10 */ [__,__,V2,V1,__,__],
  ];

  return [frame0, frame1, frame2];
})();

// ---------------------------------------------------------------------------
// BUBBLE  4x4 - Single small bubble
// ---------------------------------------------------------------------------
export const BUBBLE: SpriteData = (() => {
  const B1 = '#F0F8FF'; // bubble highlight
  const B2 = '#D8E8F0'; // bubble body
  const B3 = '#C0D8E8'; // bubble shadow
  return [
    /* 1 */ [__,B1,B1,__],
    /* 2 */ [B1,B2,B2,B3],
    /* 3 */ [B1,B2,B3,B3],
    /* 4 */ [__,B3,B3,__],
  ];
})();

// ---------------------------------------------------------------------------
// FOAM_LINE - Variable-width foam line, 3px tall
// ---------------------------------------------------------------------------

/**
 * Generate a foam line of the given width (3px tall).
 * Produces a bubbly, frothy top for drinks.
 */
export function FOAM_LINE(width: number): SpriteData {
  const F1 = '#FFFEF8'; // foam bright
  const F2 = '#F0EAD6'; // foam mid
  const F3 = '#E0D8C4'; // foam shadow

  const rows: SpriteData = [];

  // Row 0: bubbly top with intermittent peaks
  const top: string[] = [];
  for (let x = 0; x < width; x++) {
    const pattern = x % 4;
    if (pattern === 0 || pattern === 3) {
      top.push(F1);
    } else if (pattern === 1) {
      top.push(F2);
    } else {
      top.push(__);
    }
  }
  rows.push(top);

  // Row 1: solid foam body
  const mid: string[] = [];
  for (let x = 0; x < width; x++) {
    mid.push(x % 3 === 0 ? F1 : F2);
  }
  rows.push(mid);

  // Row 2: foam bottom blending
  const bot: string[] = [];
  for (let x = 0; x < width; x++) {
    bot.push(x % 2 === 0 ? F2 : F3);
  }
  rows.push(bot);

  return rows;
}
