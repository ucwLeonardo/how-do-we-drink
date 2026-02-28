/**
 * GenreStyler maps music genres to color palettes and smoothly
 * transitions between them when the genre changes.
 */
export interface GenrePalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  liquid: string;
}

/** Parsed RGBA color for interpolation. */
interface RGBA {
  r: number;
  g: number;
  b: number;
  a: number;
}

const GENRE_PALETTES: Record<string, GenrePalette> = {
  Jazz: {
    primary: '#D4A574',
    secondary: '#8B6914',
    accent: '#FFD700',
    background: '#1A0F0A',
    liquid: '#D4A574',
  },
  Pop: {
    primary: '#FF69B4',
    secondary: '#00CED1',
    accent: '#FFD700',
    background: '#1A0A1A',
    liquid: '#F5F5DC',
  },
  Rock: {
    primary: '#DC143C',
    secondary: '#333333',
    accent: '#FF4500',
    background: '#0A0A0A',
    liquid: '#3D1C02',
  },
  Reggae: {
    primary: '#00A86B',
    secondary: '#FFD700',
    accent: '#FF4500',
    background: '#0A1A0A',
    liquid: '#E8F4FD',
  },
  Electronic: {
    primary: '#00FFFF',
    secondary: '#FF00FF',
    accent: '#7B68EE',
    background: '#0A0A1A',
    liquid: '#3C1503',
  },
  Classical: {
    primary: '#DAA520',
    secondary: '#8B7355',
    accent: '#FFFFF0',
    background: '#1A1A0A',
    liquid: '#6F4E37',
  },
  'Pop/Indie': {
    primary: '#FF69B4',
    secondary: '#87CEEB',
    accent: '#FFB6C1',
    background: '#1A0A15',
    liquid: '#FFF8E7',
  },
  'Rock alt': {
    primary: '#B22222',
    secondary: '#2F4F4F',
    accent: '#FF6347',
    background: '#0A0A0A',
    liquid: '#3C1503',
  },
};

const DEFAULT_PALETTE: GenrePalette = {
  primary: '#CCCCCC',
  secondary: '#666666',
  accent: '#FFFFFF',
  background: '#111111',
  liquid: '#AAAAAA',
};

/** Transition duration in seconds. */
const TRANSITION_DURATION = 2.0;

function parseHex(hex: string): RGBA {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return { r, g, b, a: 1 };
}

function lerpColor(a: RGBA, b: RGBA, t: number): RGBA {
  return {
    r: Math.round(a.r + (b.r - a.r) * t),
    g: Math.round(a.g + (b.g - a.g) * t),
    b: Math.round(a.b + (b.b - a.b) * t),
    a: a.a + (b.a - a.a) * t,
  };
}

function rgbaToHex(c: RGBA): string {
  const r = c.r.toString(16).padStart(2, '0');
  const g = c.g.toString(16).padStart(2, '0');
  const b = c.b.toString(16).padStart(2, '0');
  return `#${r}${g}${b}`;
}

function lerpPalette(from: GenrePalette, to: GenrePalette, t: number): GenrePalette {
  const clamped = Math.max(0, Math.min(1, t));
  return {
    primary: rgbaToHex(lerpColor(parseHex(from.primary), parseHex(to.primary), clamped)),
    secondary: rgbaToHex(lerpColor(parseHex(from.secondary), parseHex(to.secondary), clamped)),
    accent: rgbaToHex(lerpColor(parseHex(from.accent), parseHex(to.accent), clamped)),
    background: rgbaToHex(lerpColor(parseHex(from.background), parseHex(to.background), clamped)),
    liquid: rgbaToHex(lerpColor(parseHex(from.liquid), parseHex(to.liquid), clamped)),
  };
}

export class GenreStyler {
  private currentGenre: string = '';
  private fromPalette: GenrePalette = DEFAULT_PALETTE;
  private targetPalette: GenrePalette = DEFAULT_PALETTE;
  private transitionProgress: number = 1.0; // 1.0 = fully transitioned
  private _currentPalette: GenrePalette = DEFAULT_PALETTE;

  /**
   * Set the active genre. Triggers a smooth transition from the current palette.
   */
  setGenre(genre: string): void {
    if (genre === this.currentGenre) return;

    this.currentGenre = genre;
    this.fromPalette = { ...this._currentPalette };
    this.targetPalette = GENRE_PALETTES[genre] ?? DEFAULT_PALETTE;
    this.transitionProgress = 0;
  }

  /**
   * Update the palette interpolation. Call once per frame.
   * @param dt - Delta time in seconds
   */
  update(dt: number): void {
    if (this.transitionProgress >= 1.0) return;

    this.transitionProgress = Math.min(1.0, this.transitionProgress + dt / TRANSITION_DURATION);

    // Use a smooth ease-out curve for more pleasant transitions
    const eased = 1 - Math.pow(1 - this.transitionProgress, 3);
    this._currentPalette = lerpPalette(this.fromPalette, this.targetPalette, eased);
  }

  /**
   * Get the current (possibly interpolated) palette.
   */
  getCurrentPalette(): GenrePalette {
    return this._currentPalette;
  }

  /**
   * Get the static palette for a genre without affecting state.
   */
  static getPaletteForGenre(genre: string): GenrePalette {
    return GENRE_PALETTES[genre] ?? DEFAULT_PALETTE;
  }

  /**
   * Whether the styler is currently transitioning between palettes.
   */
  get isTransitioning(): boolean {
    return this.transitionProgress < 1.0;
  }

  /**
   * Get the currently active genre string.
   */
  get genre(): string {
    return this.currentGenre;
  }
}
