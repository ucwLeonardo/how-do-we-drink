import type { Genre } from '../audio/types.js';

export interface ColorPalette {
  primary: number;
  secondary: number;
  accent: number;
  background: number;
  liquid: number;
}

/** Genre-specific color palettes (hex number format). */
const GENRE_PALETTES: Record<Genre, ColorPalette> = {
  jazz: {
    primary: 0xd4a574,
    secondary: 0x8b6914,
    accent: 0xffd700,
    background: 0x1a1a2e,
    liquid: 0xd4a574,
  },
  pop: {
    primary: 0xff69b4,
    secondary: 0xff1493,
    accent: 0xffb6c1,
    background: 0x2d1b3d,
    liquid: 0xcddc39,
  },
  rock: {
    primary: 0xb22222,
    secondary: 0x8b0000,
    accent: 0xff4500,
    background: 0x1a0a0a,
    liquid: 0xc68642,
  },
  reggae: {
    primary: 0x228b22,
    secondary: 0xffd700,
    accent: 0xff4500,
    background: 0x0a1a0a,
    liquid: 0xc8e6c9,
  },
  electronic: {
    primary: 0x00bfff,
    secondary: 0x7b68ee,
    accent: 0x00ff7f,
    background: 0x0a0a2e,
    liquid: 0x3e2723,
  },
  classical: {
    primary: 0xdeb887,
    secondary: 0xd2b48c,
    accent: 0xfaebd7,
    background: 0x1a1a1a,
    liquid: 0x795548,
  },
};

/**
 * Manages smooth genre-based palette transitions.
 * Lerps between palettes over 2 seconds with cubic ease-out.
 */
export class GenreStyler {
  private currentPalette: ColorPalette;
  private targetPalette: ColorPalette;
  private transitionProgress = 1;
  private readonly transitionDuration = 2; // seconds
  private currentGenre: Genre = 'jazz';

  constructor(initialGenre: Genre = 'jazz') {
    this.currentPalette = { ...GENRE_PALETTES[initialGenre] };
    this.targetPalette = { ...GENRE_PALETTES[initialGenre] };
    this.currentGenre = initialGenre;
  }

  /** Begin transitioning to a new genre palette. */
  setGenre(genre: Genre): void {
    if (genre === this.currentGenre && this.transitionProgress >= 1) return;

    // Snapshot current interpolated state as the "from" palette
    this.currentPalette = this.getInterpolatedPalette();
    this.targetPalette = { ...GENRE_PALETTES[genre] };
    this.transitionProgress = 0;
    this.currentGenre = genre;
  }

  /** Update the transition. dt in seconds. */
  update(dt: number): void {
    if (this.transitionProgress >= 1) return;

    this.transitionProgress = Math.min(
      1,
      this.transitionProgress + dt / this.transitionDuration,
    );
  }

  /** Get the current interpolated palette. */
  getCurrentPalette(): ColorPalette {
    if (this.transitionProgress >= 1) {
      return { ...this.targetPalette };
    }
    return this.getInterpolatedPalette();
  }

  /** Cubic ease-out for smooth deceleration. */
  private easeOutCubic(t: number): number {
    return 1 - Math.pow(1 - t, 3);
  }

  private getInterpolatedPalette(): ColorPalette {
    const t = this.easeOutCubic(this.transitionProgress);
    return {
      primary: this.lerpColor(this.currentPalette.primary, this.targetPalette.primary, t),
      secondary: this.lerpColor(this.currentPalette.secondary, this.targetPalette.secondary, t),
      accent: this.lerpColor(this.currentPalette.accent, this.targetPalette.accent, t),
      background: this.lerpColor(this.currentPalette.background, this.targetPalette.background, t),
      liquid: this.lerpColor(this.currentPalette.liquid, this.targetPalette.liquid, t),
    };
  }

  /** Linearly interpolate between two hex colors. */
  private lerpColor(a: number, b: number, t: number): number {
    const ar = (a >> 16) & 0xff;
    const ag = (a >> 8) & 0xff;
    const ab = a & 0xff;
    const br = (b >> 16) & 0xff;
    const bg = (b >> 8) & 0xff;
    const bb = b & 0xff;

    const r = Math.round(ar + (br - ar) * t);
    const g = Math.round(ag + (bg - ag) * t);
    const blue = Math.round(ab + (bb - ab) * t);

    return (r << 16) | (g << 8) | blue;
  }

  getGenre(): Genre {
    return this.currentGenre;
  }

  /** Get a specific genre palette without transitioning. */
  static getPalette(genre: Genre): ColorPalette {
    return { ...GENRE_PALETTES[genre] };
  }
}
