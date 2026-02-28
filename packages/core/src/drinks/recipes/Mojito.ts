import type { DrinkRecipe } from '../DrinkRecipe.js';

/** Mojito - paired with Reggae genre. */
export const Mojito: DrinkRecipe = {
  name: 'Mojito',
  genre: 'reggae',
  glass: 'tall',
  liquidColor: 0xc8e6c9,
  garnishType: 'mint-sprig',
  description: 'A refreshing rum cocktail with mint and lime.',
  steps: [
    { type: 'set-glass', duration: 1, label: 'Place tall glass' },
    {
      type: 'add-sugar',
      duration: 1,
      label: 'Add sugar',
      params: { amount: 2 },
    },
    {
      type: 'muddle',
      duration: 2.5,
      label: 'Muddle mint with lime and sugar',
      params: { tool: 'muddler' },
    },
    { type: 'add-ice', duration: 1, label: 'Add crushed ice' },
    {
      type: 'pour-spirit',
      duration: 2,
      label: 'Pour white rum',
      params: { bottle: 'rum', amount: 60 },
    },
    {
      type: 'pour-mixer',
      duration: 1.5,
      label: 'Top with soda water',
      params: { mixer: 'soda', amount: 60 },
    },
    {
      type: 'stir',
      duration: 2,
      label: 'Stir gently to combine',
      params: { tool: 'bar-spoon' },
    },
    {
      type: 'garnish',
      duration: 1.5,
      label: 'Garnish with mint sprig',
      params: { garnish: 'mint-sprig' },
    },
  ],
};
