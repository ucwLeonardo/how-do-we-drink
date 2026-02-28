import type { DrinkRecipe } from '../DrinkRecipe';

export const Mojito: DrinkRecipe = {
  name: 'Mojito',
  glass: 'tall',
  genre: 'Reggae',
  garnish: 'mint sprig',
  steps: [
    {
      type: 'muddle',
      duration: 2.5,
      tool: 'muddler',
      ingredient: 'mint and lime',
      description: 'Muddle fresh mint leaves with lime wedges',
    },
    {
      type: 'add-ice',
      duration: 1.0,
      description: 'Add crushed ice',
    },
    {
      type: 'pour',
      duration: 2.0,
      ingredient: 'rum',
      liquidColor: '#F5DEB3',
      description: 'Pour white rum over the ice',
    },
    {
      type: 'fill',
      duration: 2.0,
      ingredient: 'soda water',
      liquidColor: '#E8F4FD',
      description: 'Top up with soda water',
    },
    {
      type: 'stir',
      duration: 2.0,
      tool: 'bar spoon',
      description: 'Stir gently to combine',
    },
    {
      type: 'garnish',
      duration: 1.0,
      ingredient: 'mint sprig',
      description: 'Garnish with a fresh mint sprig',
    },
  ],
};
