import type { DrinkRecipe } from '../DrinkRecipe';

export const LatteArt: DrinkRecipe = {
  name: 'Latte Art',
  glass: 'mug',
  genre: 'Pop',
  steps: [
    {
      type: 'grind',
      duration: 2.0,
      tool: 'grinder',
      ingredient: 'coffee beans',
      description: 'Grind coffee beans for espresso',
    },
    {
      type: 'tamp',
      duration: 1.0,
      tool: 'tamper',
      description: 'Tamp the grounds evenly',
    },
    {
      type: 'extract',
      duration: 3.0,
      tool: 'espresso machine',
      liquidColor: '#3C1503',
      description: 'Pull a double shot of espresso',
    },
    {
      type: 'steam-milk',
      duration: 3.0,
      tool: 'steam wand',
      ingredient: 'milk',
      description: 'Steam milk to silky microfoam',
    },
    {
      type: 'pour-milk',
      duration: 3.0,
      liquidColor: '#FFF8E7',
      description: 'Pour steamed milk with latte art technique',
    },
  ],
};
