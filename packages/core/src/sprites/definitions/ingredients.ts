import type { SpriteData } from '../SpriteData.js';

const _ = '';

// Bottle colors
const BG = '#2E7D32'; // green glass
const BGH = '#4CAF50'; // green highlight
const BGD = '#1B5E20'; // green dark
const BA = '#D4A574'; // amber glass
const BAH = '#E8C898'; // amber highlight
const BAD = '#A67C52'; // amber dark
const BW = '#E0E0E0'; // white/clear glass
const BWH = '#F5F5F5'; // clear highlight
const BWD = '#BDBDBD'; // clear dark
const LBL = '#FFF8E1'; // label
const CAP = '#424242'; // cap

/** Whiskey bottle - 10x24, amber */
export const WHISKEY_BOTTLE: SpriteData = (() => {
  const s: SpriteData = [];
  // Cap (rows 0-1)
  s.push([_, _, _, _, CAP, CAP, _, _, _, _]);
  s.push([_, _, _, CAP, CAP, CAP, CAP, _, _, _]);
  // Neck (rows 2-7)
  for (let i = 0; i < 6; i++) {
    s.push([_, _, _, BAD, BAH, BA, BAD, _, _, _]);
  }
  // Shoulder (rows 8-9)
  s.push([_, _, BAD, BAH, BA, BA, BA, BAD, _, _]);
  s.push([_, BAD, BAH, BA, BA, BA, BA, BA, BAD, _]);
  // Body with label (rows 10-19)
  for (let i = 0; i < 10; i++) {
    const row: string[] = new Array(10).fill(_);
    row[1] = BAD;
    row[2] = BAH;
    if (i >= 2 && i <= 7) {
      for (let x = 3; x < 7; x++) row[x] = LBL;
    } else {
      for (let x = 3; x < 7; x++) row[x] = BA;
    }
    row[7] = BA;
    row[8] = BAD;
    s.push(row);
  }
  // Bottom (rows 20-23)
  s.push([_, BAD, BA, BA, BA, BA, BA, BA, BAD, _]);
  s.push([_, BAD, BA, BA, BA, BA, BA, BA, BAD, _]);
  s.push([_, BAD, BAD, BA, BA, BA, BA, BAD, BAD, _]);
  s.push([_, _, BAD, BAD, BAD, BAD, BAD, BAD, _, _]);
  return s;
})();

/** Tequila bottle - 10x24, clear */
export const TEQUILA_BOTTLE: SpriteData = (() => {
  const s: SpriteData = [];
  s.push([_, _, _, _, CAP, CAP, _, _, _, _]);
  s.push([_, _, _, CAP, CAP, CAP, CAP, _, _, _]);
  for (let i = 0; i < 6; i++) {
    s.push([_, _, _, BWD, BWH, BW, BWD, _, _, _]);
  }
  s.push([_, _, BWD, BWH, BW, BW, BW, BWD, _, _]);
  s.push([_, BWD, BWH, BW, BW, BW, BW, BW, BWD, _]);
  for (let i = 0; i < 10; i++) {
    const row: string[] = new Array(10).fill(_);
    row[1] = BWD;
    row[2] = BWH;
    if (i >= 2 && i <= 7) {
      for (let x = 3; x < 7; x++) row[x] = LBL;
    } else {
      for (let x = 3; x < 7; x++) row[x] = BW;
    }
    row[7] = BW;
    row[8] = BWD;
    s.push(row);
  }
  s.push([_, BWD, BW, BW, BW, BW, BW, BW, BWD, _]);
  s.push([_, BWD, BW, BW, BW, BW, BW, BW, BWD, _]);
  s.push([_, BWD, BWD, BW, BW, BW, BW, BWD, BWD, _]);
  s.push([_, _, BWD, BWD, BWD, BWD, BWD, BWD, _, _]);
  return s;
})();

/** Rum bottle - 10x24, dark amber */
const RD = '#5D4037'; // dark rum
const RDH = '#795548'; // dark rum highlight
const RDD = '#3E2723'; // dark rum shadow

export const RUM_BOTTLE: SpriteData = (() => {
  const s: SpriteData = [];
  s.push([_, _, _, _, CAP, CAP, _, _, _, _]);
  s.push([_, _, _, CAP, CAP, CAP, CAP, _, _, _]);
  for (let i = 0; i < 6; i++) {
    s.push([_, _, _, RDD, RDH, RD, RDD, _, _, _]);
  }
  s.push([_, _, RDD, RDH, RD, RD, RD, RDD, _, _]);
  s.push([_, RDD, RDH, RD, RD, RD, RD, RD, RDD, _]);
  for (let i = 0; i < 10; i++) {
    const row: string[] = new Array(10).fill(_);
    row[1] = RDD;
    row[2] = RDH;
    if (i >= 2 && i <= 7) {
      for (let x = 3; x < 7; x++) row[x] = LBL;
    } else {
      for (let x = 3; x < 7; x++) row[x] = RD;
    }
    row[7] = RD;
    row[8] = RDD;
    s.push(row);
  }
  s.push([_, RDD, RD, RD, RD, RD, RD, RD, RDD, _]);
  s.push([_, RDD, RD, RD, RD, RD, RD, RD, RDD, _]);
  s.push([_, RDD, RDD, RD, RD, RD, RD, RDD, RDD, _]);
  s.push([_, _, RDD, RDD, RDD, RDD, RDD, RDD, _, _]);
  return s;
})();

/** Vodka bottle - 10x24, clear/blue */
const VB = '#E3F2FD'; // vodka blue tint
const VBH = '#FFFFFF'; // vodka highlight
const VBD = '#BBDEFB'; // vodka shadow

export const VODKA_BOTTLE: SpriteData = (() => {
  const s: SpriteData = [];
  s.push([_, _, _, _, CAP, CAP, _, _, _, _]);
  s.push([_, _, _, CAP, CAP, CAP, CAP, _, _, _]);
  for (let i = 0; i < 6; i++) {
    s.push([_, _, _, VBD, VBH, VB, VBD, _, _, _]);
  }
  s.push([_, _, VBD, VBH, VB, VB, VB, VBD, _, _]);
  s.push([_, VBD, VBH, VB, VB, VB, VB, VB, VBD, _]);
  for (let i = 0; i < 10; i++) {
    const row: string[] = new Array(10).fill(_);
    row[1] = VBD;
    row[2] = VBH;
    if (i >= 2 && i <= 7) {
      for (let x = 3; x < 7; x++) row[x] = LBL;
    } else {
      for (let x = 3; x < 7; x++) row[x] = VB;
    }
    row[7] = VB;
    row[8] = VBD;
    s.push(row);
  }
  s.push([_, VBD, VB, VB, VB, VB, VB, VB, VBD, _]);
  s.push([_, VBD, VB, VB, VB, VB, VB, VB, VBD, _]);
  s.push([_, VBD, VBD, VB, VB, VB, VB, VBD, VBD, _]);
  s.push([_, _, VBD, VBD, VBD, VBD, VBD, VBD, _, _]);
  return s;
})();

/** Coffee liqueur bottle - 10x24, dark brown */
const CL = '#4E342E';
const CLH = '#6D4C41';
const CLD = '#3E2723';

export const COFFEE_LIQUEUR_BOTTLE: SpriteData = (() => {
  const s: SpriteData = [];
  s.push([_, _, _, _, CAP, CAP, _, _, _, _]);
  s.push([_, _, _, CAP, CAP, CAP, CAP, _, _, _]);
  for (let i = 0; i < 6; i++) {
    s.push([_, _, _, CLD, CLH, CL, CLD, _, _, _]);
  }
  s.push([_, _, CLD, CLH, CL, CL, CL, CLD, _, _]);
  s.push([_, CLD, CLH, CL, CL, CL, CL, CL, CLD, _]);
  for (let i = 0; i < 10; i++) {
    const row: string[] = new Array(10).fill(_);
    row[1] = CLD;
    row[2] = CLH;
    if (i >= 2 && i <= 7) {
      for (let x = 3; x < 7; x++) row[x] = LBL;
    } else {
      for (let x = 3; x < 7; x++) row[x] = CL;
    }
    row[7] = CL;
    row[8] = CLD;
    s.push(row);
  }
  s.push([_, CLD, CL, CL, CL, CL, CL, CL, CLD, _]);
  s.push([_, CLD, CL, CL, CL, CL, CL, CL, CLD, _]);
  s.push([_, CLD, CLD, CL, CL, CL, CL, CLD, CLD, _]);
  s.push([_, _, CLD, CLD, CLD, CLD, CLD, CLD, _, _]);
  return s;
})();

// Small ingredient sprites
const LG = '#32CD32'; // lime green
const LGH = '#7CFC00'; // lime highlight
const LGD = '#228B22'; // lime dark

/** Lime - 8x8 */
export const LIME: SpriteData = [
  [_, _, LGD, LG, LG, LGD, _, _],
  [_, LGD, LGH, LG, LG, LG, LGD, _],
  [LGD, LGH, LG, LG, LG, LG, LG, LGD],
  [LGD, LG, LG, LG, LG, LG, LG, LGD],
  [LGD, LG, LG, LG, LG, LG, LG, LGD],
  [LGD, LG, LG, LG, LG, LG, LGD, _],
  [_, LGD, LG, LG, LG, LGD, _, _],
  [_, _, LGD, LGD, LGD, _, _, _],
];

/** Mint leaf - 6x6 */
const MG = '#2E7D32';
const MGH = '#4CAF50';
const MGD = '#1B5E20';

export const MINT_LEAF: SpriteData = [
  [_, _, MGD, MGH, _, _],
  [_, MGD, MGH, MG, MGD, _],
  [MGD, MGH, MG, MG, MG, MGD],
  [MGD, MG, MG, MG, MG, MGD],
  [_, MGD, MG, MG, MGD, _],
  [_, _, MGD, MGD, _, _],
];

/** Sugar cube - 6x6 */
const SC = '#FFFFFF';
const SCH = '#F5F5F5';
const SCD = '#E0E0E0';

export const SUGAR_CUBE: SpriteData = [
  [_, SCD, SCH, SCH, SCD, _],
  [SCD, SCH, SC, SC, SCH, SCD],
  [SCD, SC, SC, SC, SC, SCD],
  [SCD, SC, SC, SC, SC, SCD],
  [SCD, SCH, SC, SC, SCH, SCD],
  [_, SCD, SCD, SCD, SCD, _],
];

/** Coffee beans - 8x6 */
const CB = '#3E2723';
const CBH = '#5D4037';
const CBD = '#1B0F0A';

export const COFFEE_BEANS: SpriteData = [
  [_, CB, CBH, _, _, CBH, CB, _],
  [CB, CBH, CBD, CB, CB, CBD, CBH, CB],
  [CB, CB, CBD, CBH, CBH, CBD, CB, CB],
  [CB, CBH, CBD, CB, CB, CBD, CBH, CB],
  [_, CB, CB, _, _, CB, CB, _],
  [_, _, _, _, _, _, _, _],
];

/** Ice cube - 6x6 */
const IC = '#E3F2FD';
const ICH = '#FFFFFF';
const ICD = '#BBDEFB';

export const ICE_CUBE: SpriteData = [
  [_, ICD, ICH, ICH, ICD, _],
  [ICD, ICH, IC, IC, ICH, ICD],
  [ICD, IC, ICH, IC, IC, ICD],
  [ICD, IC, IC, ICH, IC, ICD],
  [ICD, IC, IC, IC, IC, ICD],
  [_, ICD, ICD, ICD, ICD, _],
];
