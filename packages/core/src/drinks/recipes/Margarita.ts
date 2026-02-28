import type { DrinkRecipe } from '../DrinkRecipe.js';

/** Margarita - paired with Pop genre. */
export const Margarita: DrinkRecipe = {
  name: 'Margarita',
  genre: 'pop',
  glass: 'coupe',
  liquidColor: 0xcddc39,
  garnishType: 'lime-wheel',
  description: 'A bright and tangy tequila classic.',
  steps: [
    { type: 'set-glass', duration: 1, label: 'Place coupe glass' },
    {
      type: 'pour-spirit',
      duration: 2,
      label: 'Pour tequila into shaker',
      params: { bottle: 'tequila', amount: 60 },
    },
    {
      type: 'pour-liqueur',
      duration: 1.5,
      label: 'Add triple sec',
      params: { amount: 30 },
    },
    {
      type: 'pour-mixer',
      duration: 1.5,
      label: 'Squeeze fresh lime juice',
      params: { mixer: 'lime-juice', amount: 30 },
    },
    { type: 'add-ice', duration: 1, label: 'Add ice to shaker' },
    {
      type: 'shake',
      duration: 2.5,
      label: 'Shake vigorously',
      params: { tool: 'shaker' },
    },
    {
      type: 'strain',
      duration: 2,
      label: 'Strain into glass',
    },
    {
      type: 'garnish',
      duration: 1.5,
      label: 'Add lime wheel',
      params: { garnish: 'lime-wheel' },
    },
  ],
};
