import type { SpriteData } from '../SpriteData';

const __ = ''; // transparent

// ---------------------------------------------------------------------------
// LARGE_ICE_BLOCK  10x10 - Single large square ice block, clear/blue-tinted
// ---------------------------------------------------------------------------
export const LARGE_ICE_BLOCK: SpriteData = (() => {
  const I1 = '#E8F4FF'; // ice highlight
  const I2 = '#D0E8F8'; // ice body
  const I3 = '#B8DCEF'; // ice shadow
  const I4 = '#A0D0E5'; // ice deep shadow
  return [
    /* 01 */ [__,I1,I1,I1,I1,I1,I1,I1,I1,__],
    /* 02 */ [I1,I2,I1,I2,I2,I2,I2,I1,I2,I3],
    /* 03 */ [I1,I2,I2,I2,I2,I1,I2,I2,I2,I3],
    /* 04 */ [I1,I2,I2,I1,I2,I2,I2,I2,I2,I3],
    /* 05 */ [I1,I2,I2,I2,I2,I2,I1,I2,I2,I3],
    /* 06 */ [I1,I2,I1,I2,I2,I2,I2,I2,I3,I4],
    /* 07 */ [I1,I2,I2,I2,I1,I2,I2,I3,I3,I4],
    /* 08 */ [I1,I2,I2,I2,I2,I2,I3,I3,I3,I4],
    /* 09 */ [I3,I3,I3,I3,I3,I3,I3,I3,I4,I4],
    /* 10 */ [__,I4,I4,I4,I4,I4,I4,I4,I4,__],
  ];
})();

// ---------------------------------------------------------------------------
// CRUSHED_ICE_PILE  12x8 - Mound of small ice pieces
// ---------------------------------------------------------------------------
export const CRUSHED_ICE_PILE: SpriteData = (() => {
  const I1 = '#E8F4FF'; // ice highlight
  const I2 = '#D0E8F8'; // ice body
  const I3 = '#B8DCEF'; // ice shadow
  const I4 = '#A0D0E5'; // ice deep shadow
  return [
    /* 1 */ [__,__,__,__,I1,I2,I1,I2,__,__,__,__],
    /* 2 */ [__,__,I1,I2,I1,I3,I2,I1,I2,I3,__,__],
    /* 3 */ [__,I1,I2,I1,I3,I1,I2,I3,I1,I2,I3,__],
    /* 4 */ [I1,I2,I3,I1,I2,I3,I1,I2,I3,I1,I2,I3],
    /* 5 */ [I1,I3,I1,I2,I3,I1,I2,I1,I3,I2,I3,I4],
    /* 6 */ [I2,I1,I3,I2,I1,I3,I2,I3,I1,I3,I4,I4],
    /* 7 */ [I3,I2,I3,I4,I3,I2,I3,I4,I3,I4,I4,__],
    /* 8 */ [__,I4,I4,I4,I4,I3,I4,I4,I4,I4,__,__],
  ];
})();

// ---------------------------------------------------------------------------
// ICE_SCOOP  6x10 - Metal scoop for ice
// ---------------------------------------------------------------------------
export const ICE_SCOOP: SpriteData = (() => {
  const M1 = '#E8E8E8'; // metal highlight
  const M2 = '#C0C0C0'; // metal body
  const M3 = '#969696'; // metal shadow
  const M4 = '#6E6E6E'; // metal deep shadow
  return [
    /* 01 */ [__,__,M1,M2,__,__],
    /* 02 */ [__,__,M1,M2,__,__],
    /* 03 */ [__,__,M1,M2,__,__],
    /* 04 */ [__,__,M1,M2,__,__],
    /* 05 */ [__,M1,M2,M2,M3,__],
    /* 06 */ [M1,M2,M2,M2,M2,M3],
    /* 07 */ [M1,M2,__,__,M2,M3],
    /* 08 */ [M1,M2,__,__,M2,M3],
    /* 09 */ [M1,M2,M2,M2,M2,M3],
    /* 10 */ [__,M3,M4,M4,M3,__],
  ];
})();

// ---------------------------------------------------------------------------
// LARGE_ICE_MELTING_FRAMES - 4 animation frames showing large block melting
// Frame 0: sharp edges → Frame 1: slightly rounded → Frame 2: rounded → Frame 3: small rounded
// ---------------------------------------------------------------------------
export const LARGE_ICE_MELTING_FRAMES: SpriteData[] = (() => {
  const I1 = '#E8F4FF'; // ice highlight
  const I2 = '#D0E8F8'; // ice body
  const I3 = '#B8DCEF'; // ice shadow
  const I4 = '#A0D0E5'; // ice deep shadow
  const W1 = '#D0E8F8'; // water highlight
  const W2 = '#B8DCEF'; // water body

  // Frame 0: Full sharp-edged block (10x10)
  const frame0: SpriteData = [
    /* 01 */ [__,I1,I1,I1,I1,I1,I1,I1,I1,__],
    /* 02 */ [I1,I2,I1,I2,I2,I2,I2,I1,I2,I3],
    /* 03 */ [I1,I2,I2,I2,I2,I1,I2,I2,I2,I3],
    /* 04 */ [I1,I2,I2,I1,I2,I2,I2,I2,I2,I3],
    /* 05 */ [I1,I2,I2,I2,I2,I2,I1,I2,I2,I3],
    /* 06 */ [I1,I2,I1,I2,I2,I2,I2,I2,I3,I4],
    /* 07 */ [I1,I2,I2,I2,I1,I2,I2,I3,I3,I4],
    /* 08 */ [I1,I2,I2,I2,I2,I2,I3,I3,I3,I4],
    /* 09 */ [I3,I3,I3,I3,I3,I3,I3,I3,I4,I4],
    /* 10 */ [__,I4,I4,I4,I4,I4,I4,I4,I4,__],
  ];

  // Frame 1: Slightly rounded corners (10x10)
  const frame1: SpriteData = [
    /* 01 */ [__,__,I1,I1,I1,I1,I1,I1,__,__],
    /* 02 */ [__,I1,I2,I1,I2,I2,I1,I2,I3,__],
    /* 03 */ [I1,I2,I2,I2,I1,I2,I2,I2,I2,I3],
    /* 04 */ [I1,I2,I1,I2,I2,I2,I2,I2,I2,I3],
    /* 05 */ [I1,I2,I2,I2,I2,I1,I2,I2,I2,I3],
    /* 06 */ [I1,I2,I2,I2,I2,I2,I2,I2,I3,I4],
    /* 07 */ [I1,I2,I2,I1,I2,I2,I2,I3,I3,I4],
    /* 08 */ [I1,I2,I2,I2,I2,I3,I3,I3,I4,__],
    /* 09 */ [__,I3,I3,I3,I3,I3,I3,I4,__,__],
    /* 10 */ [__,__,W1,W2,W1,W2,W1,__,__,__],
  ];

  // Frame 2: Rounded and smaller (10x10)
  const frame2: SpriteData = [
    /* 01 */ [__,__,__,__,__,__,__,__,__,__],
    /* 02 */ [__,__,__,I1,I1,I1,I1,__,__,__],
    /* 03 */ [__,__,I1,I2,I1,I2,I2,I3,__,__],
    /* 04 */ [__,I1,I2,I2,I2,I1,I2,I2,I3,__],
    /* 05 */ [__,I1,I2,I1,I2,I2,I2,I2,I3,__],
    /* 06 */ [__,I1,I2,I2,I2,I2,I2,I3,I4,__],
    /* 07 */ [__,__,I2,I2,I2,I3,I3,I4,__,__],
    /* 08 */ [__,__,__,I3,I3,I3,I4,__,__,__],
    /* 09 */ [__,__,W1,W2,W1,W2,W1,W2,__,__],
    /* 10 */ [__,W2,W1,W2,W1,W2,W1,W2,W1,__],
  ];

  // Frame 3: Small rounded remnant (10x10)
  const frame3: SpriteData = [
    /* 01 */ [__,__,__,__,__,__,__,__,__,__],
    /* 02 */ [__,__,__,__,__,__,__,__,__,__],
    /* 03 */ [__,__,__,__,__,__,__,__,__,__],
    /* 04 */ [__,__,__,__,I1,I1,__,__,__,__],
    /* 05 */ [__,__,__,I1,I2,I2,I3,__,__,__],
    /* 06 */ [__,__,__,I1,I2,I3,I4,__,__,__],
    /* 07 */ [__,__,__,__,I3,I4,__,__,__,__],
    /* 08 */ [__,__,W1,W2,W1,W2,W1,W2,__,__],
    /* 09 */ [__,W2,W1,W2,W1,W2,W1,W2,W1,__],
    /* 10 */ [W2,W1,W2,W1,W2,W1,W2,W1,W2,W1],
  ];

  return [frame0, frame1, frame2, frame3];
})();

// ---------------------------------------------------------------------------
// SMALL_ICE_MELTING_FRAMES - 4 animation frames showing small cubes melting
// Frame 0: full → Frame 1: 75% → Frame 2: 50% → Frame 3: puddle
// ---------------------------------------------------------------------------
export const SMALL_ICE_MELTING_FRAMES: SpriteData[] = (() => {
  const I1 = '#E8F4FF'; // ice highlight
  const I2 = '#D0E8F8'; // ice body
  const I3 = '#B8DCEF'; // ice shadow
  const I4 = '#A0D0E5'; // ice deep shadow
  const W1 = '#D0E8F8'; // water highlight
  const W2 = '#B8DCEF'; // water body

  // Frame 0: Full ice cube (6x6)
  const frame0: SpriteData = [
    /* 1 */ [__,I1,I1,I1,I1,__],
    /* 2 */ [I1,I2,I1,I2,I2,I3],
    /* 3 */ [I1,I2,I2,I2,I2,I3],
    /* 4 */ [I1,I2,I2,I1,I3,I4],
    /* 5 */ [I2,I3,I3,I3,I3,I4],
    /* 6 */ [__,I4,I4,I4,I4,__],
  ];

  // Frame 1: 75% - slightly smaller (6x6)
  const frame1: SpriteData = [
    /* 1 */ [__,__,I1,I1,__,__],
    /* 2 */ [__,I1,I2,I2,I3,__],
    /* 3 */ [I1,I2,I1,I2,I2,I3],
    /* 4 */ [I1,I2,I2,I3,I3,I4],
    /* 5 */ [__,I3,I3,I3,I4,__],
    /* 6 */ [__,W1,W2,W1,W2,__],
  ];

  // Frame 2: 50% - small chunk (6x6)
  const frame2: SpriteData = [
    /* 1 */ [__,__,__,__,__,__],
    /* 2 */ [__,__,I1,I1,__,__],
    /* 3 */ [__,I1,I2,I2,I3,__],
    /* 4 */ [__,__,I3,I4,__,__],
    /* 5 */ [__,W1,W2,W1,W2,__],
    /* 6 */ [W2,W1,W2,W1,W2,W1],
  ];

  // Frame 3: Puddle only (6x6)
  const frame3: SpriteData = [
    /* 1 */ [__,__,__,__,__,__],
    /* 2 */ [__,__,__,__,__,__],
    /* 3 */ [__,__,__,__,__,__],
    /* 4 */ [__,__,W1,W2,__,__],
    /* 5 */ [__,W1,W2,W1,W2,__],
    /* 6 */ [W2,W1,W2,W1,W2,W1],
  ];

  return [frame0, frame1, frame2, frame3];
})();
