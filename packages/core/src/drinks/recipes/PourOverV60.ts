import type { DrinkRecipe } from '../DrinkRecipe';

export const PourOverV60: DrinkRecipe = {
  name: 'Pour Over V60',
  glass: 'v60',
  genre: 'Classical',
  steps: [
    {
      type: 'grind',
      duration: 2.0,
      tool: 'grinder',
      ingredient: 'coffee beans',
      description: 'Grind coffee to a medium-fine consistency',
    },
    {
      type: 'bloom',
      duration: 3.0,
      liquidColor: '#8B6914',
      description: 'Pour a small amount of hot water to bloom the grounds',
    },
    {
      type: 'pour-over',
      duration: 4.0,
      liquidColor: '#6F4E37',
      description: 'Slowly pour hot water in a circular motion',
    },
  ],
};
