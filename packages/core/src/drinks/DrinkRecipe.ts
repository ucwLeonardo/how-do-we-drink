export type StepType =
  | 'pour'
  | 'muddle'
  | 'stir'
  | 'shake'
  | 'strain'
  | 'add-ice'
  | 'garnish'
  | 'grind'
  | 'tamp'
  | 'extract'
  | 'bloom'
  | 'pour-over'
  | 'steam-milk'
  | 'pour-milk'
  | 'add-sugar'
  | 'squeeze'
  | 'fill'
  | 'layer';

export type GlassType = 'rocks' | 'martini' | 'tall' | 'mug' | 'v60' | 'coupe';

export interface RecipeStep {
  type: StepType;
  duration: number;
  ingredient?: string;
  tool?: string;
  liquidColor?: string;
  /** Liquid density weight 0-1. Heavy liquids (0.7-0.8) sink, light (0.2-0.3) float. Default 0.5. */
  liquidDensity?: number;
  description: string;
}

/** Post-completion idle animation configuration for a drink. */
export interface DrinkIdleConfig {
  hasIce: boolean;
  iceType: 'large_block' | 'small_cubes' | 'crushed' | null;
  hasFoam: boolean;
  isCarbonated: boolean;
}

export interface DrinkRecipe {
  name: string;
  glass: GlassType;
  steps: RecipeStep[];
  garnish?: string;
  genre: string;
  /** Post-completion idle animation configuration. */
  idle?: DrinkIdleConfig;
}
