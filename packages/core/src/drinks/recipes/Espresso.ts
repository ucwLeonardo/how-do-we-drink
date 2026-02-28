import type { DrinkRecipe } from '../DrinkRecipe';

export const Espresso: DrinkRecipe = {
  name: 'Espresso',
  glass: 'mug',
  genre: 'Rock',
  steps: [
    {
      type: 'grind',
      duration: 2.0,
      tool: 'grinder',
      ingredient: 'coffee beans',
      description: 'Grind espresso-fine coffee beans',
    },
    {
      type: 'tamp',
      duration: 1.0,
      tool: 'tamper',
      description: 'Tamp the grounds with firm, even pressure',
    },
    {
      type: 'extract',
      duration: 3.0,
      tool: 'espresso machine',
      liquidColor: '#3C1503',
      description: 'Extract a rich shot of espresso',
    },
  ],
};
