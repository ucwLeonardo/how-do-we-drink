import type { SpriteData } from '../SpriteData';

const __ = ''; // transparent

// ---------------------------------------------------------------------------
// FOAM_REDUCING_FRAMES - 4 animation frames showing foam height decreasing
// Each frame is 10x4, foam shrinks from 4 rows to 1 row
// ---------------------------------------------------------------------------
export const FOAM_REDUCING_FRAMES: SpriteData[] = (() => {
  const F1 = '#FFFEF8'; // foam bright
  const F2 = '#F0EAD6'; // foam mid
  const F3 = '#E0D8C4'; // foam shadow
  const F4 = '#D0C8B4'; // foam deep shadow

  // Frame 0: Full foam (4 rows tall)
  const frame0: SpriteData = [
    /* 1 */ [F1,F2,__,F1,F2,__,F1,F2,__,F1],
    /* 2 */ [F1,F2,F1,F2,F1,F2,F1,F2,F1,F2],
    /* 3 */ [F2,F2,F2,F1,F2,F2,F2,F1,F2,F2],
    /* 4 */ [F3,F2,F3,F3,F2,F3,F2,F3,F3,F2],
  ];

  // Frame 1: 75% foam (3 rows visible)
  const frame1: SpriteData = [
    /* 1 */ [__,__,__,__,__,__,__,__,__,__],
    /* 2 */ [F1,F2,F1,__,F1,F2,__,F1,F2,__],
    /* 3 */ [F2,F1,F2,F2,F1,F2,F2,F1,F2,F2],
    /* 4 */ [F3,F2,F3,F3,F2,F3,F2,F3,F3,F2],
  ];

  // Frame 2: 50% foam (2 rows visible)
  const frame2: SpriteData = [
    /* 1 */ [__,__,__,__,__,__,__,__,__,__],
    /* 2 */ [__,__,__,__,__,__,__,__,__,__],
    /* 3 */ [F2,__,F2,F1,__,F2,__,F1,__,F2],
    /* 4 */ [F3,F2,F3,F3,F2,F3,F2,F3,F3,F2],
  ];

  // Frame 3: Minimal foam (1 row)
  const frame3: SpriteData = [
    /* 1 */ [__,__,__,__,__,__,__,__,__,__],
    /* 2 */ [__,__,__,__,__,__,__,__,__,__],
    /* 3 */ [__,__,__,__,__,__,__,__,__,__],
    /* 4 */ [F3,__,F4,F3,__,F4,__,F3,F4,__],
  ];

  return [frame0, frame1, frame2, frame3];
})();

// ---------------------------------------------------------------------------
// BUBBLE_SMALL  2x2 - Tiny circular bubble with highlight
// ---------------------------------------------------------------------------
export const BUBBLE_SMALL: SpriteData = (() => {
  const B1 = '#F0F8FF'; // bubble highlight
  const B2 = '#D8E8F0'; // bubble body
  return [
    /* 1 */ [B1,B2],
    /* 2 */ [B2,B2],
  ];
})();

// ---------------------------------------------------------------------------
// BUBBLE_MEDIUM  3x3 - Medium circular bubble with highlight
// ---------------------------------------------------------------------------
export const BUBBLE_MEDIUM: SpriteData = (() => {
  const B1 = '#F0F8FF'; // bubble highlight
  const B2 = '#D8E8F0'; // bubble body
  const B3 = '#C0D8E8'; // bubble shadow
  return [
    /* 1 */ [__,B1,__],
    /* 2 */ [B1,B2,B3],
    /* 3 */ [__,B3,__],
  ];
})();

// ---------------------------------------------------------------------------
// BUBBLE_LARGE  4x4 - Large circular bubble with highlight
// ---------------------------------------------------------------------------
export const BUBBLE_LARGE: SpriteData = (() => {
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
// CONDENSATION_DROP  2x3 - Small water droplet on glass surface
// ---------------------------------------------------------------------------
export const CONDENSATION_DROP: SpriteData = (() => {
  const W1 = '#E8F4FF'; // water highlight
  const W2 = '#D0E8F8'; // water body
  const W3 = '#B8DCEF'; // water shadow
  return [
    /* 1 */ [W1,W2],
    /* 2 */ [W1,W2],
    /* 3 */ [__,W3],
  ];
})();
