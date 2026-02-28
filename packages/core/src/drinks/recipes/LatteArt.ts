import type { DrinkRecipe } from '../DrinkRecipe';

export const LatteArt: DrinkRecipe = {
  name: 'Latte Art',
  glass: 'mug',
  genre: 'Pop',
  idle: { hasIce: false, iceType: null, hasFoam: true, isCarbonated: false },
  steps: [
    {
      type: 'grind',
      duration: 3.0,
      tool: 'grinder',
      ingredient: 'coffee beans',
      description: 'Grind coffee beans for a double espresso',
    },
    {
      type: 'tamp',
      duration: 2.0,
      tool: 'tamper',
      description: 'Tamp the grounds with even pressure',
    },
    {
      type: 'extract',
      duration: 5.0,
      tool: 'espresso machine',
      liquidColor: '#3C1503',
      liquidDensity: 0.7,
      description: 'Pull a rich double shot of espresso',
    },
    {
      type: 'steam-milk',
      duration: 5.0,
      tool: 'steam wand',
      ingredient: 'milk',
      description: 'Steam milk to silky microfoam',
    },
    {
      type: 'pour-milk',
      duration: 5.0,
      liquidColor: '#FFF8E7',
      liquidDensity: 0.25,
      description: 'Pour steamed milk with steady latte art technique',
    },
    {
      type: 'pour-milk',
      duration: 2.0,
      liquidColor: '#FFF8E7',
      liquidDensity: 0.25,
      description: 'Draw the heart pattern through the crema',
    },
    {
      type: 'garnish',
      duration: 2.0,
      ingredient: 'coffee beans',
      description: 'A perfect heart emerges in the foam',
    },
  ],
};
