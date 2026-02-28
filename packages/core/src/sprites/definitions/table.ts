import type { SpriteData } from '../SpriteData';

const __ = ''; // transparent

// ---------------------------------------------------------------------------
// BAR_SURFACE - Dark wood bar surface, fixed 8px tall, variable width
// ---------------------------------------------------------------------------

/**
 * Generate a bar surface sprite of the given width (8px tall).
 * Creates a dark wood texture with subtle grain variation.
 */
export function BAR_SURFACE(width: number): SpriteData {
  const W1 = '#5C3A1E'; // wood highlight
  const W2 = '#4A2E18'; // wood body
  const W3 = '#3A2210'; // wood shadow
  const W4 = '#2A1808'; // wood deep shadow
  const ED = '#1E1206'; // edge

  const rows: SpriteData = [];

  // Row 0: top edge highlight
  const topEdge: string[] = [];
  for (let x = 0; x < width; x++) {
    topEdge.push(W1);
  }
  rows.push(topEdge);

  // Rows 1-5: wood body with grain
  for (let y = 1; y <= 5; y++) {
    const row: string[] = [];
    for (let x = 0; x < width; x++) {
      // Create subtle grain pattern
      const grain = ((x + y * 3) % 7);
      if (grain === 0) {
        row.push(W1);
      } else if (grain < 3) {
        row.push(W2);
      } else {
        row.push(W3);
      }
    }
    rows.push(row);
  }

  // Row 6: shadow line
  const shadowLine: string[] = [];
  for (let x = 0; x < width; x++) {
    shadowLine.push(W4);
  }
  rows.push(shadowLine);

  // Row 7: bottom edge
  const bottomEdge: string[] = [];
  for (let x = 0; x < width; x++) {
    bottomEdge.push(ED);
  }
  rows.push(bottomEdge);

  return rows;
}

// ---------------------------------------------------------------------------
// COASTER  16x4 - Round-ish coaster (top-down, flat)
// ---------------------------------------------------------------------------
export const COASTER: SpriteData = (() => {
  const C1 = '#8B7355'; // cork highlight
  const C2 = '#6B5340'; // cork body
  const C3 = '#5C4530'; // cork shadow
  const C4 = '#4A3828'; // cork deep
  return [
    /* 1 */ [__,__,__,C1,C1,C1,C1,C1,C1,C1,C1,C1,C1,__,__,__],
    /* 2 */ [__,C1,C1,C2,C2,C1,C2,C2,C2,C1,C2,C2,C2,C3,C3,__],
    /* 3 */ [__,C2,C2,C3,C2,C3,C2,C3,C2,C3,C2,C3,C3,C3,C4,__],
    /* 4 */ [__,__,__,C4,C4,C4,C4,C4,C4,C4,C4,C4,C4,__,__,__],
  ];
})();
