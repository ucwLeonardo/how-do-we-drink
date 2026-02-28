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
  description: string;
}

export interface DrinkRecipe {
  name: string;
  glass: GlassType;
  steps: RecipeStep[];
  garnish?: string;
  genre: string;
}
