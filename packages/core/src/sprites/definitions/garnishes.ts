import type { SpriteData } from '../SpriteData.js';

const _ = '';

// Orange
const O = '#FF8C00';
const OH = '#FFA500';
const OD = '#CC7000';

/** Orange peel twist - 8x6 */
export const ORANGE_PEEL: SpriteData = [
  [_, _, OD, OH, OH, OD, _, _],
  [_, OD, OH, O, O, OH, OD, _],
  [OD, OH, O, O, O, O, OD, _],
  [_, OD, O, O, O, OD, _, _],
  [_, _, OD, O, OD, _, _, _],
  [_, _, _, OD, _, _, _, _],
];

// Lime wheel
const LG = '#32CD32';
const LGH = '#7CFC00';
const LGD = '#228B22';
const LW = '#ADFF2F'; // lime flesh

/** Lime wheel cross-section - 8x8 */
export const LIME_WHEEL: SpriteData = [
  [_, _, LGD, LG, LG, LGD, _, _],
  [_, LGD, LW, LW, LW, LW, LGD, _],
  [LGD, LW, LGH, LW, LW, LGH, LW, LGD],
  [LGD, LW, LW, LGH, LGH, LW, LW, LGD],
  [LGD, LW, LW, LGH, LGH, LW, LW, LGD],
  [LGD, LW, LGH, LW, LW, LGH, LW, LGD],
  [_, LGD, LW, LW, LW, LW, LGD, _],
  [_, _, LGD, LGD, LGD, LGD, _, _],
];

// Coffee bean garnish
const CB = '#3E2723';
const CBH = '#5D4037';
const CBD = '#1B0F0A';

/** Coffee bean garnish (single) - 6x4 */
export const COFFEE_BEAN_GARNISH: SpriteData = [
  [_, CB, CBH, CBH, CB, _],
  [CB, CBH, CBD, CBD, CBH, CB],
  [CB, CB, CBD, CBD, CB, CB],
  [_, CB, CB, CB, CB, _],
];

// Mint sprig
const MG = '#2E7D32';
const MGH = '#4CAF50';
const MGD = '#1B5E20';
const ST = '#33691E'; // stem

/** Mint sprig - 8x10 */
export const MINT_SPRIG: SpriteData = [
  [_, _, MGD, MGH, MGH, MGD, _, _],
  [_, MGD, MGH, MG, MG, MGH, MGD, _],
  [_, MGD, MG, MG, MG, MG, MGD, _],
  [_, _, MGD, MG, ST, MGD, _, _],
  [_, _, _, MGD, ST, MGH, MGD, _],
  [_, _, MGD, MGH, ST, MG, MGH, MGD],
  [_, MGD, MGH, MG, ST, MG, MGD, _],
  [_, _, MGD, MGD, ST, MGD, _, _],
  [_, _, _, _, ST, _, _, _],
  [_, _, _, _, ST, _, _, _],
];
