import type { DrinkRecipe } from '../DrinkRecipe';

export const Espresso: DrinkRecipe = {
  name: 'Espresso',
  glass: 'mug',
  genre: 'Rock',
  idle: { hasIce: false, iceType: null, hasFoam: true, isCarbonated: false },
  steps: [
    {
      type: 'grind',
      duration: 3.0,
      tool: 'grinder',
      ingredient: 'coffee beans',
      description: 'Grind espresso-fine coffee beans',
    },
    {
      type: 'tamp',
      duration: 2.5,
      tool: 'tamper',
      description: 'Dose and tamp the grounds with firm pressure',
    },
    {
      type: 'extract',
      duration: 7.0,
      tool: 'espresso machine',
      liquidColor: '#3C1503',
      description: 'Pull the shot — rich espresso with golden crema',
    },
    {
      type: 'extract',
      duration: 4.0,
      tool: 'espresso machine',
      liquidColor: '#5C2A0A',
      description: 'Second stream — building full double shot',
    },
    {
      type: 'garnish',
      duration: 2.5,
      ingredient: 'coffee beans',
      description: 'Serve with coffee beans on the saucer',
    },
  ],
};
