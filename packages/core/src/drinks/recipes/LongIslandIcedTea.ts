import type { DrinkRecipe } from '../DrinkRecipe.js';

/** Long Island Iced Tea - paired with Rock genre. */
export const LongIslandIcedTea: DrinkRecipe = {
  name: 'Long Island Iced Tea',
  genre: 'rock',
  glass: 'tall',
  liquidColor: 0xc68642,
  garnishType: 'lime-wheel',
  description: 'A potent mix of five spirits that looks like iced tea.',
  steps: [
    { type: 'set-glass', duration: 1, label: 'Place tall glass' },
    { type: 'add-ice', duration: 1, label: 'Fill with ice' },
    {
      type: 'pour-spirit',
      duration: 1.5,
      label: 'Pour vodka',
      params: { bottle: 'vodka', amount: 15 },
    },
    {
      type: 'pour-spirit',
      duration: 1.5,
      label: 'Pour rum',
      params: { bottle: 'rum', amount: 15 },
    },
    {
      type: 'pour-spirit',
      duration: 1.5,
      label: 'Pour tequila',
      params: { bottle: 'tequila', amount: 15 },
    },
    {
      type: 'pour-liqueur',
      duration: 1.5,
      label: 'Add triple sec',
      params: { amount: 15 },
    },
    {
      type: 'pour-mixer',
      duration: 1.5,
      label: 'Add sour mix',
      params: { mixer: 'sour-mix', amount: 30 },
    },
    {
      type: 'pour-mixer',
      duration: 1,
      label: 'Top with cola',
      params: { mixer: 'cola', amount: 30 },
    },
    {
      type: 'stir',
      duration: 1.5,
      label: 'Stir briefly',
      params: { tool: 'bar-spoon' },
    },
    {
      type: 'garnish',
      duration: 1,
      label: 'Add lime wheel',
      params: { garnish: 'lime-wheel' },
    },
  ],
};
