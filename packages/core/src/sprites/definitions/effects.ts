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

// ---------------------------------------------------------------------------
// POUR_STREAM_FRAMES - 3 animation frames for liquid pour stream (4x12 each)
// ---------------------------------------------------------------------------
export const POUR_STREAM_FRAMES: SpriteData[] = (() => {
  const L1 = '#E8D8C0'; // light liquid
  const L2 = '#D0C0A0'; // mid
  const L3 = '#B8A880'; // shadow

  // Frame 0: Straight stream
  const frame0: SpriteData = [
    /* 01 */ [__,L1,L2,__],
    /* 02 */ [__,L1,L2,__],
    /* 03 */ [__,L2,L3,__],
    /* 04 */ [__,L1,L2,__],
    /* 05 */ [__,L2,L3,__],
    /* 06 */ [__,L1,L2,__],
    /* 07 */ [__,L2,L3,__],
    /* 08 */ [__,L1,L2,__],
    /* 09 */ [__,L2,L3,__],
    /* 10 */ [__,L2,L3,__],
    /* 11 */ [__,L1,L2,__],
    /* 12 */ [__,L2,L3,__],
  ];

  // Frame 1: Slight wobble
  const frame1: SpriteData = [
    /* 01 */ [__,L1,L2,__],
    /* 02 */ [__,__,L1,L2],
    /* 03 */ [__,L2,L3,__],
    /* 04 */ [L1,L2,__,__],
    /* 05 */ [__,L2,L3,__],
    /* 06 */ [__,__,L1,L2],
    /* 07 */ [__,L2,L3,__],
    /* 08 */ [L1,L2,__,__],
    /* 09 */ [__,L1,L3,__],
    /* 10 */ [__,__,L2,L3],
    /* 11 */ [__,L2,L3,__],
    /* 12 */ [__,L1,L2,__],
  ];

  // Frame 2: Breaking up into droplets
  const frame2: SpriteData = [
    /* 01 */ [__,L1,L2,__],
    /* 02 */ [__,L2,__,__],
    /* 03 */ [__,__,L3,__],
    /* 04 */ [__,L1,__,__],
    /* 05 */ [__,__,__,L2],
    /* 06 */ [__,L2,__,__],
    /* 07 */ [__,__,L3,__],
    /* 08 */ [L1,__,__,__],
    /* 09 */ [__,__,L2,__],
    /* 10 */ [__,L3,__,__],
    /* 11 */ [__,__,__,L1],
    /* 12 */ [__,L2,__,__],
  ];

  return [frame0, frame1, frame2];
})();

// ---------------------------------------------------------------------------
// SALT_RIM - 20x2 crystalline dots along a glass rim
// ---------------------------------------------------------------------------
export const SALT_RIM: SpriteData = (() => {
  const S1 = '#FFFFFF'; // bright crystal
  const S2 = '#F0F0F0'; // mid crystal
  const S3 = '#E0E0E0'; // dim crystal

  return [
    /* 1 */ [S1,__,S2,S1,__,S3,S1,__,S2,__,S1,S3,__,S1,__,S2,S1,__,S3,S1],
    /* 2 */ [__,S2,S1,__,S3,S1,__,S2,__,S1,__,S1,S2,__,S3,__,S2,S1,__,S2],
  ];
})();

// ---------------------------------------------------------------------------
// CREMA_LAYER - 16x3 tan crema for espresso top
// ---------------------------------------------------------------------------
export const CREMA_LAYER: SpriteData = (() => {
  const C1 = '#D4A574'; // crema highlight
  const C2 = '#C8956A'; // crema body
  const C3 = '#B8854A'; // crema shadow

  return [
    /* 1 */ [C1,C2,C1,C1,C2,C1,C2,C1,C1,C2,C1,C1,C2,C1,C2,C1],
    /* 2 */ [C2,C2,C2,C1,C2,C2,C2,C2,C2,C2,C1,C2,C2,C2,C2,C2],
    /* 3 */ [C3,C2,C3,C3,C2,C3,C2,C3,C3,C2,C3,C3,C2,C3,C2,C3],
  ];
})();

// ---------------------------------------------------------------------------
// LATTE_ART_PATTERN - 10x10 simple heart pattern for latte art
// ---------------------------------------------------------------------------
export const LATTE_ART_PATTERN: SpriteData = (() => {
  const W = '#FFFEF8'; // white foam
  const B = '#3C1503'; // dark coffee background

  return [
    /* 01 */ [B ,B ,B ,B ,B ,B ,B ,B ,B ,B ],
    /* 02 */ [B ,B ,W ,W ,B ,B ,W ,W ,B ,B ],
    /* 03 */ [B ,W ,W ,W ,W ,W ,W ,W ,W ,B ],
    /* 04 */ [B ,W ,W ,W ,W ,W ,W ,W ,W ,B ],
    /* 05 */ [B ,W ,W ,W ,W ,W ,W ,W ,W ,B ],
    /* 06 */ [B ,B ,W ,W ,W ,W ,W ,W ,B ,B ],
    /* 07 */ [B ,B ,B ,W ,W ,W ,W ,B ,B ,B ],
    /* 08 */ [B ,B ,B ,B ,W ,W ,B ,B ,B ,B ],
    /* 09 */ [B ,B ,B ,B ,B ,B ,B ,B ,B ,B ],
    /* 10 */ [B ,B ,B ,B ,B ,B ,B ,B ,B ,B ],
  ];
})();

// ---------------------------------------------------------------------------
// PORTAFILTER - 12x8 espresso machine portafilter
// ---------------------------------------------------------------------------
export const PORTAFILTER: SpriteData = (() => {
  const M1 = '#E8E8E8'; // metal highlight
  const M2 = '#C0C0C0'; // metal body
  const M3 = '#969696'; // metal shadow
  const M4 = '#6E6E6E'; // deep shadow
  const BK = '#2A2A2A'; // black handle

  return [
    /* 1 */ [__,__,__,M1,M1,M1,M1,M1,__,__,__,__],
    /* 2 */ [__,__,M1,M2,M2,M2,M2,M2,M1,__,__,__],
    /* 3 */ [__,M1,M2,M2,M3,M3,M2,M2,M2,M1,__,__],
    /* 4 */ [M1,M2,M2,M3,M4,M4,M3,M2,M2,M2,BK,BK],
    /* 5 */ [M1,M2,M2,M3,M4,M4,M3,M2,M2,M2,BK,BK],
    /* 6 */ [__,M2,M3,M3,M4,M4,M3,M3,M2,BK,BK,__],
    /* 7 */ [__,__,M3,M4,M4,M4,M4,M3,__,__,__,__],
    /* 8 */ [__,__,__,M4,M4,M4,M4,__,__,__,__,__],
  ];
})();

// ---------------------------------------------------------------------------
// V60_FILTER_PAPER  12x8 - White cone-shaped filter paper for pour-over
// ---------------------------------------------------------------------------
export const V60_FILTER_PAPER: SpriteData = (() => {
  const P1 = '#FFFFFF'; // paper bright
  const P2 = '#F5F0E8'; // paper body
  const P3 = '#E8E0D0'; // paper shadow
  const P4 = '#D8D0C0'; // paper deep shadow

  return [
    /* 1 */ [P1,P1,P1,P1,P1,P1,P1,P1,P1,P1,P1,P1],
    /* 2 */ [__,P1,P2,P2,P2,P2,P2,P2,P2,P2,P3,__],
    /* 3 */ [__,__,P1,P2,P2,P2,P2,P2,P2,P3,__,__],
    /* 4 */ [__,__,P1,P2,P2,P2,P2,P2,P3,P4,__,__],
    /* 5 */ [__,__,__,P2,P2,P2,P2,P3,P4,__,__,__],
    /* 6 */ [__,__,__,__,P2,P2,P3,P4,__,__,__,__],
    /* 7 */ [__,__,__,__,__,P3,P4,__,__,__,__,__],
    /* 8 */ [__,__,__,__,__,P4,__,__,__,__,__,__],
  ];
})();

// ---------------------------------------------------------------------------
// SERVING_CARAFE  10x14 - Glass server/carafe for pour-over coffee
// ---------------------------------------------------------------------------
export const SERVING_CARAFE: SpriteData = (() => {
  const G1 = '#E8F4F8'; // glass highlight
  const G2 = '#C0DCE8'; // glass body
  const G3 = '#9BBFCC'; // glass shadow
  const G4 = '#7AA3B0'; // glass deep shadow
  const W1 = '#C09060'; // wood collar highlight
  const W2 = '#A07040'; // wood collar body

  return [
    /* 01 */ [__,__,G1,__,__,__,__,__,__,__],
    /* 02 */ [__,G1,G2,G1,G1,G1,G1,G1,__,__],
    /* 03 */ [__,__,W1,W2,W2,W2,W2,W1,__,__],
    /* 04 */ [__,__,W2,W1,W1,W1,W1,W2,__,__],
    /* 05 */ [__,__,G1,G2,G2,G2,G2,G3,__,__],
    /* 06 */ [__,G1,G2,__,__,__,__,G2,G3,__],
    /* 07 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 08 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 09 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 10 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 11 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 12 */ [G1,G2,G2,G2,G2,G2,G2,G2,G2,G3],
    /* 13 */ [__,G3,G3,G3,G3,G3,G3,G3,G3,__],
    /* 14 */ [__,G4,G4,G4,G4,G4,G4,G4,G4,__],
  ];
})();
