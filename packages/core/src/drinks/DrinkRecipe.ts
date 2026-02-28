import type { Genre } from '../audio/types.js';

/** All possible step types for drink preparation. */
export type StepType =
  | 'set-glass'
  | 'add-ice'
  | 'pour-spirit'
  | 'pour-mixer'
  | 'pour-liqueur'
  | 'muddle'
  | 'stir'
  | 'shake'
  | 'strain'
  | 'garnish'
  | 'add-sugar'
  | 'grind-coffee'
  | 'tamp'
  | 'brew-espresso'
  | 'steam-milk'
  | 'pour-water'
  | 'bloom'
  | 'latte-art';

/** Glass types available. */
export type GlassType =
  | 'rocks'
  | 'martini'
  | 'coffee-mug'
  | 'v60'
  | 'tall'
  | 'coupe';

/** A single step in a drink recipe. */
export interface RecipeStep {
  type: StepType;
  duration: number; // seconds
  label: string;
  /** Optional parameters specific to step type. */
  params?: Record<string, string | number | boolean>;
}

/** Full drink recipe definition. */
export interface DrinkRecipe {
  name: string;
  genre: Genre;
  glass: GlassType;
  liquidColor: number; // hex color for liquid particles
  steps: RecipeStep[];
  garnishType?: string;
  description?: string;
}
