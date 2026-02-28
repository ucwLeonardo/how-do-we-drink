import type { SpriteData } from '../SpriteData';

const __ = ''; // transparent

// ---------------------------------------------------------------------------
// WHISKEY_BOTTLE  10x24 - Bourbon/whiskey bottle with label
// ---------------------------------------------------------------------------
export const WHISKEY_BOTTLE: SpriteData = (() => {
  const G1 = '#C8A050'; // amber highlight
  const G2 = '#A07830'; // amber body
  const G3 = '#785820'; // amber shadow
  const G4 = '#583C10'; // amber deep
  const LB = '#F5E8D0'; // label
  const LD = '#D4C4A8'; // label shadow
  const CP = '#8B7355'; // cap
  return [
    /* 01 */ [__,__,__,CP,CP,CP,CP,__,__,__],
    /* 02 */ [__,__,__,CP,CP,CP,CP,__,__,__],
    /* 03 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 04 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 05 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 06 */ [__,__,G1,G2,G2,G2,G2,G3,__,__],
    /* 07 */ [__,G1,G2,G2,G2,G2,G2,G2,G3,__],
    /* 08 */ [G1,G2,G2,__,__,__,__,G2,G2,G3],
    /* 09 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 10 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 11 */ [G1,LB,LB,LB,LB,LB,LB,LB,LB,G3],
    /* 12 */ [G1,LB,LD,LD,LD,LD,LD,LD,LB,G3],
    /* 13 */ [G1,LB,LD,LB,LB,LB,LB,LD,LB,G3],
    /* 14 */ [G1,LB,LD,LD,LD,LD,LD,LD,LB,G3],
    /* 15 */ [G1,LB,LB,LB,LB,LB,LB,LB,LB,G3],
    /* 16 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 17 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 18 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 19 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 20 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 21 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 22 */ [G1,G2,G2,G2,G2,G2,G2,G2,G2,G3],
    /* 23 */ [__,G3,G3,G3,G3,G3,G3,G3,G3,__],
    /* 24 */ [__,G4,G4,G4,G4,G4,G4,G4,G4,__],
  ];
})();

// ---------------------------------------------------------------------------
// TEQUILA_BOTTLE  10x24 - Clear tequila bottle
// ---------------------------------------------------------------------------
export const TEQUILA_BOTTLE: SpriteData = (() => {
  const G1 = '#E8F0E8'; // pale green highlight
  const G2 = '#C0D8C0'; // pale green body
  const G3 = '#98B898'; // pale green shadow
  const G4 = '#709870'; // pale green deep
  const LB = '#FFF8E8'; // label
  const LD = '#E8D8B8'; // label shadow
  const CP = '#C0A060'; // gold cap
  return [
    /* 01 */ [__,__,__,CP,CP,CP,CP,__,__,__],
    /* 02 */ [__,__,__,CP,CP,CP,CP,__,__,__],
    /* 03 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 04 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 05 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 06 */ [__,__,G1,G2,G2,G2,G2,G3,__,__],
    /* 07 */ [__,G1,G2,G2,G2,G2,G2,G2,G3,__],
    /* 08 */ [G1,G2,G2,__,__,__,__,G2,G2,G3],
    /* 09 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 10 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 11 */ [G1,LB,LB,LB,LB,LB,LB,LB,LB,G3],
    /* 12 */ [G1,LB,LD,LD,LD,LD,LD,LD,LB,G3],
    /* 13 */ [G1,LB,LD,LB,LB,LB,LB,LD,LB,G3],
    /* 14 */ [G1,LB,LD,LD,LD,LD,LD,LD,LB,G3],
    /* 15 */ [G1,LB,LB,LB,LB,LB,LB,LB,LB,G3],
    /* 16 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 17 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 18 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 19 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 20 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 21 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 22 */ [G1,G2,G2,G2,G2,G2,G2,G2,G2,G3],
    /* 23 */ [__,G3,G3,G3,G3,G3,G3,G3,G3,__],
    /* 24 */ [__,G4,G4,G4,G4,G4,G4,G4,G4,__],
  ];
})();

// ---------------------------------------------------------------------------
// RUM_BOTTLE  10x24 - Dark rum bottle
// ---------------------------------------------------------------------------
export const RUM_BOTTLE: SpriteData = (() => {
  const G1 = '#6B4226'; // dark brown highlight
  const G2 = '#4A2E18'; // dark brown body
  const G3 = '#331E10'; // dark brown shadow
  const G4 = '#221408'; // dark brown deep
  const LB = '#F0E0C0'; // label
  const LD = '#D0C0A0'; // label shadow
  const CP = '#2A2A2A'; // dark cap
  return [
    /* 01 */ [__,__,__,CP,CP,CP,CP,__,__,__],
    /* 02 */ [__,__,__,CP,CP,CP,CP,__,__,__],
    /* 03 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 04 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 05 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 06 */ [__,__,G1,G2,G2,G2,G2,G3,__,__],
    /* 07 */ [__,G1,G2,G2,G2,G2,G2,G2,G3,__],
    /* 08 */ [G1,G2,G2,__,__,__,__,G2,G2,G3],
    /* 09 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 10 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 11 */ [G1,LB,LB,LB,LB,LB,LB,LB,LB,G3],
    /* 12 */ [G1,LB,LD,LD,LD,LD,LD,LD,LB,G3],
    /* 13 */ [G1,LB,LD,LB,LB,LB,LB,LD,LB,G3],
    /* 14 */ [G1,LB,LD,LD,LD,LD,LD,LD,LB,G3],
    /* 15 */ [G1,LB,LB,LB,LB,LB,LB,LB,LB,G3],
    /* 16 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 17 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 18 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 19 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 20 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 21 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 22 */ [G1,G2,G2,G2,G2,G2,G2,G2,G2,G3],
    /* 23 */ [__,G3,G3,G3,G3,G3,G3,G3,G3,__],
    /* 24 */ [__,G4,G4,G4,G4,G4,G4,G4,G4,__],
  ];
})();

// ---------------------------------------------------------------------------
// VODKA_BOTTLE  10x24 - Clear vodka bottle
// ---------------------------------------------------------------------------
export const VODKA_BOTTLE: SpriteData = (() => {
  const G1 = '#F0F4F8'; // clear highlight
  const G2 = '#D0D8E0'; // clear body
  const G3 = '#B0B8C0'; // clear shadow
  const G4 = '#8898A0'; // clear deep
  const LB = '#E0E8F0'; // blue-tint label
  const LD = '#C0C8D8'; // label shadow
  const CP = '#C0C0C0'; // silver cap
  return [
    /* 01 */ [__,__,__,CP,CP,CP,CP,__,__,__],
    /* 02 */ [__,__,__,CP,CP,CP,CP,__,__,__],
    /* 03 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 04 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 05 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 06 */ [__,__,G1,G2,G2,G2,G2,G3,__,__],
    /* 07 */ [__,G1,G2,G2,G2,G2,G2,G2,G3,__],
    /* 08 */ [G1,G2,G2,__,__,__,__,G2,G2,G3],
    /* 09 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 10 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 11 */ [G1,LB,LB,LB,LB,LB,LB,LB,LB,G3],
    /* 12 */ [G1,LB,LD,LD,LD,LD,LD,LD,LB,G3],
    /* 13 */ [G1,LB,LD,LB,LB,LB,LB,LD,LB,G3],
    /* 14 */ [G1,LB,LD,LD,LD,LD,LD,LD,LB,G3],
    /* 15 */ [G1,LB,LB,LB,LB,LB,LB,LB,LB,G3],
    /* 16 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 17 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 18 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 19 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 20 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 21 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 22 */ [G1,G2,G2,G2,G2,G2,G2,G2,G2,G3],
    /* 23 */ [__,G3,G3,G3,G3,G3,G3,G3,G3,__],
    /* 24 */ [__,G4,G4,G4,G4,G4,G4,G4,G4,__],
  ];
})();

// ---------------------------------------------------------------------------
// COFFEE_LIQUEUR_BOTTLE  10x24 - Kahlua-style dark bottle
// ---------------------------------------------------------------------------
export const COFFEE_LIQUEUR_BOTTLE: SpriteData = (() => {
  const G1 = '#5C3A1E'; // coffee brown highlight
  const G2 = '#3E2814'; // coffee brown body
  const G3 = '#2A1C0E'; // coffee brown shadow
  const G4 = '#1A1008'; // coffee brown deep
  const LB = '#FFE8C0'; // warm label
  const LD = '#E0C890'; // label shadow
  const CP = '#FFD700'; // gold cap
  return [
    /* 01 */ [__,__,__,CP,CP,CP,CP,__,__,__],
    /* 02 */ [__,__,__,CP,CP,CP,CP,__,__,__],
    /* 03 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 04 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 05 */ [__,__,__,G1,G2,G2,G3,__,__,__],
    /* 06 */ [__,__,G1,G2,G2,G2,G2,G3,__,__],
    /* 07 */ [__,G1,G2,G2,G2,G2,G2,G2,G3,__],
    /* 08 */ [G1,G2,G2,__,__,__,__,G2,G2,G3],
    /* 09 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 10 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 11 */ [G1,LB,LB,LB,LB,LB,LB,LB,LB,G3],
    /* 12 */ [G1,LB,LD,LD,LD,LD,LD,LD,LB,G3],
    /* 13 */ [G1,LB,LD,LB,LB,LB,LB,LD,LB,G3],
    /* 14 */ [G1,LB,LD,LD,LD,LD,LD,LD,LB,G3],
    /* 15 */ [G1,LB,LB,LB,LB,LB,LB,LB,LB,G3],
    /* 16 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 17 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 18 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 19 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 20 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 21 */ [G1,G2,__,__,__,__,__,__,G2,G3],
    /* 22 */ [G1,G2,G2,G2,G2,G2,G2,G2,G2,G3],
    /* 23 */ [__,G3,G3,G3,G3,G3,G3,G3,G3,__],
    /* 24 */ [__,G4,G4,G4,G4,G4,G4,G4,G4,__],
  ];
})();

// ---------------------------------------------------------------------------
// LIME  8x8 - Fresh whole lime
// ---------------------------------------------------------------------------
export const LIME: SpriteData = (() => {
  const L1 = '#90EE90'; // lime highlight
  const L2 = '#32CD32'; // lime body
  const L3 = '#228B22'; // lime shadow
  const L4 = '#006400'; // lime deep shadow
  return [
    /* 1 */ [__,__,L1,L1,L1,L2,__,__],
    /* 2 */ [__,L1,L2,L2,L2,L2,L3,__],
    /* 3 */ [L1,L2,L2,L1,L2,L2,L2,L3],
    /* 4 */ [L1,L2,L1,L2,L2,L2,L2,L3],
    /* 5 */ [L2,L2,L2,L2,L2,L2,L3,L4],
    /* 6 */ [L2,L2,L2,L2,L2,L3,L3,L4],
    /* 7 */ [__,L3,L3,L2,L3,L3,L4,__],
    /* 8 */ [__,__,L4,L3,L3,L4,__,__],
  ];
})();

// ---------------------------------------------------------------------------
// MINT_LEAF  6x6 - Single mint leaf
// ---------------------------------------------------------------------------
export const MINT_LEAF: SpriteData = (() => {
  const M1 = '#90EE90'; // mint highlight
  const M2 = '#3CB371'; // mint body
  const M3 = '#228B22'; // mint shadow
  const M4 = '#006400'; // mint deep
  return [
    /* 1 */ [__,__,M1,M2,__,__],
    /* 2 */ [__,M1,M2,M2,M3,__],
    /* 3 */ [M1,M2,M1,M2,M2,M3],
    /* 4 */ [M2,M2,M2,M3,M3,M4],
    /* 5 */ [__,M3,M2,M3,M4,__],
    /* 6 */ [__,__,M4,M4,__,__],
  ];
})();

// ---------------------------------------------------------------------------
// SUGAR_CUBE  6x6 - White sugar cube
// ---------------------------------------------------------------------------
export const SUGAR_CUBE: SpriteData = (() => {
  const S1 = '#FFFFFF'; // highlight
  const S2 = '#F0F0F0'; // body
  const S3 = '#D8D8D8'; // shadow
  const S4 = '#C0C0C0'; // deep shadow
  return [
    /* 1 */ [__,S1,S1,S1,S1,__],
    /* 2 */ [S1,S2,S2,S2,S2,S3],
    /* 3 */ [S1,S2,S1,S2,S2,S3],
    /* 4 */ [S1,S2,S2,S2,S2,S3],
    /* 5 */ [S1,S2,S2,S2,S3,S4],
    /* 6 */ [__,S3,S4,S4,S4,__],
  ];
})();

// ---------------------------------------------------------------------------
// COFFEE_BEANS  8x6 - Small pile of coffee beans
// ---------------------------------------------------------------------------
export const COFFEE_BEANS: SpriteData = (() => {
  const B1 = '#8B6914'; // bean highlight
  const B2 = '#6B4226'; // bean body
  const B3 = '#4A2E18'; // bean shadow
  const B4 = '#331E10'; // bean deep
  return [
    /* 1 */ [__,__,B1,B2,__,B1,B2,__],
    /* 2 */ [__,B1,B2,B3,B1,B2,B3,__],
    /* 3 */ [B1,B2,B3,B2,B2,B3,B2,B3],
    /* 4 */ [B2,B3,B4,__,B3,B4,B3,B4],
    /* 5 */ [__,B2,B3,B1,B2,B3,B4,__],
    /* 6 */ [__,__,B4,B3,B4,B4,__,__],
  ];
})();

// ---------------------------------------------------------------------------
// ICE_CUBE  6x6 - Translucent ice cube
// ---------------------------------------------------------------------------
export const ICE_CUBE: SpriteData = (() => {
  const I1 = '#E8F8FF'; // ice highlight
  const I2 = '#C0E8F8'; // ice body
  const I3 = '#98D0E8'; // ice shadow
  const I4 = '#78B8D8'; // ice deep shadow
  return [
    /* 1 */ [__,I1,I1,I1,I1,__],
    /* 2 */ [I1,I2,I1,I2,I2,I3],
    /* 3 */ [I1,I2,I2,I2,I2,I3],
    /* 4 */ [I1,I2,I2,I1,I3,I4],
    /* 5 */ [I2,I3,I3,I3,I3,I4],
    /* 6 */ [__,I4,I4,I4,I4,__],
  ];
})();
