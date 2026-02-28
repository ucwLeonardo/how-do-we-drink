import type { SpriteData } from '../SpriteData.js';

// Dark wood colors
const W1 = '#3E2723'; // darkest
const W2 = '#5D4037'; // dark
const W3 = '#6D4C41'; // medium
const W4 = '#795548'; // light

/**
 * Generate a bar surface sprite of given width, 8px tall.
 * Creates a dark wood plank pattern with grain lines.
 */
export function BAR_SURFACE(width: number): SpriteData {
  const s: SpriteData = [];

  // Top edge / highlight (row 0)
  const topRow: string[] = [];
  for (let x = 0; x < width; x++) topRow.push(W4);
  s.push(topRow);

  // Edge bevel (row 1)
  const bevelRow: string[] = [];
  for (let x = 0; x < width; x++) bevelRow.push(W3);
  s.push(bevelRow);

  // Wood planks with grain (rows 2-6)
  for (let y = 0; y < 5; y++) {
    const row: string[] = [];
    for (let x = 0; x < width; x++) {
      // Plank seams every ~40px
      if (x % 40 === 0) {
        row.push(W1);
      } else if ((x + y * 7) % 11 === 0) {
        // Grain pattern
        row.push(W3);
      } else {
        row.push(W2);
      }
    }
    s.push(row);
  }

  // Bottom shadow (row 7)
  const bottomRow: string[] = [];
  for (let x = 0; x < width; x++) bottomRow.push(W1);
  s.push(bottomRow);

  return s;
}

// Coaster colors
const C1 = '#4E342E';
const C2 = '#6D4C41';
const C3 = '#795548';

/** Cork coaster - 16x4 */
export const COASTER: SpriteData = [
  [C3, C2, C2, C2, C2, C2, C2, C2, C2, C2, C2, C2, C2, C2, C2, C3],
  [C2, C3, C2, C3, C2, C3, C2, C3, C2, C3, C2, C3, C2, C3, C2, C1],
  [C2, C2, C3, C2, C3, C2, C3, C2, C3, C2, C3, C2, C3, C2, C3, C1],
  [C1, C1, C1, C1, C1, C1, C1, C1, C1, C1, C1, C1, C1, C1, C1, C1],
];
