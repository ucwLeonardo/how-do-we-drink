import type { DrinkRecipe } from '../DrinkRecipe';

export const EspressoMartini: DrinkRecipe = {
  name: 'Espresso Martini',
  glass: 'martini',
  genre: 'Electronic',
  garnish: 'coffee beans',
  idle: { hasIce: false, iceType: null, hasFoam: true, isCarbonated: false },
  steps: [
    {
      type: 'grind',
      duration: 2.5,
      tool: 'grinder',
      ingredient: 'coffee beans',
      description: 'Grind fresh coffee beans for espresso',
    },
    {
      type: 'tamp',
      duration: 1.5,
      tool: 'tamper',
      description: 'Tamp the grounds with firm, even pressure',
    },
    {
      type: 'extract',
      duration: 4.0,
      tool: 'espresso machine',
      liquidColor: '#3C1503',
      liquidDensity: 0.7,
      description: 'Pull a rich shot of espresso with golden crema',
    },
    {
      type: 'pour',
      duration: 2.5,
      ingredient: 'vodka',
      liquidColor: '#F5F5DC',
      liquidDensity: 0.3,
      tool: 'jigger',
      description: 'Measure and pour vodka into the shaker',
    },
    {
      type: 'pour',
      duration: 2.0,
      ingredient: 'kahlua',
      liquidColor: '#2C1503',
      liquidDensity: 0.75,
      tool: 'jigger',
      description: 'Add Kahlua coffee liqueur',
    },
    {
      type: 'add-ice',
      duration: 2.0,
      description: 'Add ice to the shaker',
    },
    {
      type: 'shake',
      duration: 4.0,
      tool: 'shaker',
      description: 'Shake vigorously until frothy',
    },
    {
      type: 'strain',
      duration: 3.0,
      tool: 'shaker',
      description: 'Double-strain into a chilled martini glass',
    },
    {
      type: 'garnish',
      duration: 2.5,
      ingredient: 'coffee beans',
      description: 'Float three coffee beans on the foam',
    },
  ],
};
