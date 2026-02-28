import type { DrinkRecipe } from '../DrinkRecipe.js';

/** Old Fashioned - paired with Jazz genre. */
export const OldFashioned: DrinkRecipe = {
  name: 'Old Fashioned',
  genre: 'jazz',
  glass: 'rocks',
  liquidColor: 0xd4a574,
  garnishType: 'orange-peel',
  description: 'A timeless whiskey cocktail with bitters and sugar.',
  steps: [
    { type: 'set-glass', duration: 1, label: 'Place rocks glass' },
    { type: 'add-sugar', duration: 1.5, label: 'Add sugar cube' },
    {
      type: 'muddle',
      duration: 2,
      label: 'Muddle sugar with bitters',
      params: { tool: 'muddler' },
    },
    { type: 'add-ice', duration: 1, label: 'Add large ice cube' },
    {
      type: 'pour-spirit',
      duration: 2.5,
      label: 'Pour bourbon',
      params: { bottle: 'whiskey', amount: 60 },
    },
    {
      type: 'stir',
      duration: 3,
      label: 'Stir gently',
      params: { tool: 'bar-spoon' },
    },
    {
      type: 'garnish',
      duration: 1.5,
      label: 'Express orange peel',
      params: { garnish: 'orange-peel' },
    },
  ],
};
