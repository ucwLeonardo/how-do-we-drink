import type { SpriteData } from '../SpriteData';

const __ = ''; // transparent

// ---------------------------------------------------------------------------
// ORANGE_PEEL  8x6 - Curled orange peel twist
// ---------------------------------------------------------------------------
export const ORANGE_PEEL: SpriteData = (() => {
  const O1 = '#FFB347'; // orange highlight
  const O2 = '#FF8C00'; // orange body
  const O3 = '#CC7000'; // orange shadow
  const WH = '#FFF8E0'; // pith (inside)
  return [
    /* 1 */ [__,__,O1,O1,O2,O2,__,__],
    /* 2 */ [__,O1,O2,WH,WH,O2,O3,__],
    /* 3 */ [O1,O2,WH,WH,WH,WH,O2,O3],
    /* 4 */ [O1,O2,WH,WH,WH,O2,O3,__],
    /* 5 */ [__,O2,O2,WH,O2,O3,__,__],
    /* 6 */ [__,__,O3,O3,O3,__,__,__],
  ];
})();

// ---------------------------------------------------------------------------
// LIME_WHEEL  8x8 - Cross-section lime wheel
// ---------------------------------------------------------------------------
export const LIME_WHEEL: SpriteData = (() => {
  const R1 = '#006400'; // rind dark
  const R2 = '#228B22'; // rind
  const F1 = '#90EE90'; // flesh highlight
  const F2 = '#7CCD7C'; // flesh
  const CT = '#FFFFCC'; // center/pith
  return [
    /* 1 */ [__,__,R1,R2,R2,R1,__,__],
    /* 2 */ [__,R1,F2,F1,F1,F2,R1,__],
    /* 3 */ [R1,F2,F1,CT,CT,F1,F2,R2],
    /* 4 */ [R2,F1,CT,CT,CT,CT,F1,R2],
    /* 5 */ [R2,F1,CT,CT,CT,CT,F1,R2],
    /* 6 */ [R1,F2,F1,CT,CT,F1,F2,R2],
    /* 7 */ [__,R1,F2,F1,F1,F2,R1,__],
    /* 8 */ [__,__,R1,R2,R2,R1,__,__],
  ];
})();

// ---------------------------------------------------------------------------
// COFFEE_BEAN_GARNISH  6x4 - Single coffee bean (top-down)
// ---------------------------------------------------------------------------
export const COFFEE_BEAN_GARNISH: SpriteData = (() => {
  const B1 = '#8B6914'; // bean highlight
  const B2 = '#6B4226'; // bean body
  const B3 = '#4A2E18'; // bean shadow
  const B4 = '#331E10'; // bean deep/crease
  return [
    /* 1 */ [__,B1,B1,B2,B2,__],
    /* 2 */ [B1,B2,B4,B4,B2,B3],
    /* 3 */ [B1,B2,B4,B4,B3,B3],
    /* 4 */ [__,B3,B3,B3,B3,__],
  ];
})();

// ---------------------------------------------------------------------------
// MINT_SPRIG  8x10 - Sprig of mint with stem and leaves
// ---------------------------------------------------------------------------
export const MINT_SPRIG: SpriteData = (() => {
  const L1 = '#90EE90'; // leaf highlight
  const L2 = '#3CB371'; // leaf body
  const L3 = '#228B22'; // leaf shadow
  const L4 = '#006400'; // leaf deep
  const ST = '#5C8A2F'; // stem
  return [
    /* 01 */ [__,L1,L2,__,__,L1,L2,__],
    /* 02 */ [L1,L2,L2,L3,L1,L2,L2,L3],
    /* 03 */ [L2,L2,L3,L4,L2,L3,L3,L4],
    /* 04 */ [__,L3,ST,L4,L3,ST,__,__],
    /* 05 */ [__,__,L1,ST,L2,__,__,__],
    /* 06 */ [__,L1,L2,ST,L2,L3,__,__],
    /* 07 */ [__,L2,L3,ST,L3,L4,__,__],
    /* 08 */ [__,__,__,ST,__,__,__,__],
    /* 09 */ [__,__,__,ST,__,__,__,__],
    /* 10 */ [__,__,__,ST,__,__,__,__],
  ];
})();

// ---------------------------------------------------------------------------
// LEMON_WHEEL_GARNISH  7x7 - Lemon wheel perched on glass rim
// ---------------------------------------------------------------------------
export const LEMON_WHEEL_GARNISH: SpriteData = (() => {
  const R1 = '#DAA520'; // rind dark
  const R2 = '#FFD700'; // rind
  const F1 = '#FFF8C0'; // flesh highlight
  const F2 = '#FFF44F'; // flesh body
  const CT = '#FFFFF0'; // center pith
  return [
    /* 1 */ [__,R1,R2,R2,R2,R1,__],
    /* 2 */ [R1,F2,F1,F1,F1,F2,R1],
    /* 3 */ [R2,F1,F2,CT,F2,F1,R2],
    /* 4 */ [R2,F1,CT,CT,CT,F1,R2],
    /* 5 */ [R2,F1,F2,CT,F2,F1,R2],
    /* 6 */ [R1,F2,F1,F1,F1,F2,R1],
    /* 7 */ [__,R1,R2,R2,R2,R1,__],
  ];
})();

// ---------------------------------------------------------------------------
// CINNAMON_STICK_GARNISH  12x3 - Cinnamon stick laid across glass rim
// ---------------------------------------------------------------------------
export const CINNAMON_STICK_GARNISH: SpriteData = (() => {
  const W1 = '#C09060'; // wood highlight
  const W2 = '#A07040'; // wood body
  const W3 = '#805030'; // wood shadow
  return [
    /* 1 */ [W1,W2,W1,W2,W1,W2,W1,W2,W1,W2,W1,W2],
    /* 2 */ [W2,W1,W2,W1,W2,W1,W2,W1,W2,W1,W2,W3],
    /* 3 */ [W3,W3,W3,W3,W3,W3,W3,W3,W3,W3,W3,W3],
  ];
})();

// ---------------------------------------------------------------------------
// CHERRY_GARNISH  5x6 - Maraschino cherry on glass rim
// ---------------------------------------------------------------------------
export const CHERRY_GARNISH: SpriteData = (() => {
  const S1 = '#3CB371'; // stem green
  const R1 = '#FF2020'; // cherry highlight
  const R2 = '#CC0000'; // cherry body
  const R3 = '#990000'; // cherry shadow
  const R4 = '#660000'; // cherry deep shadow
  return [
    /* 1 */ [__,__,S1,__,__],
    /* 2 */ [__,__,S1,__,__],
    /* 3 */ [__,R1,R1,R2,__],
    /* 4 */ [R1,R2,R1,R2,R3],
    /* 5 */ [R1,R2,R2,R3,R4],
    /* 6 */ [__,R3,R3,R4,__],
  ];
})();
