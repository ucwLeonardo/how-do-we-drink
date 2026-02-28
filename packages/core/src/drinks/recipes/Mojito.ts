import type { DrinkRecipe } from '../DrinkRecipe';

export const Mojito: DrinkRecipe = {
  name: 'Mojito',
  glass: 'tall',
  genre: 'Reggae',
  garnish: 'mint sprig',
  idle: { hasIce: true, iceType: 'crushed', hasFoam: false, isCarbonated: true },
  steps: [
    {
      type: 'squeeze',
      duration: 2.0,
      ingredient: 'lime',
      description: 'Cut lime wedges and squeeze into the glass',
    },
    {
      type: 'add-sugar',
      duration: 1.5,
      ingredient: 'sugar cube',
      description: 'Drop in a sugar cube',
    },
    {
      type: 'muddle',
      duration: 3.0,
      tool: 'muddler',
      ingredient: 'mint and lime',
      description: 'Muddle mint with lime and sugar',
    },
    {
      type: 'add-ice',
      duration: 2.0,
      description: 'Fill with crushed ice',
    },
    {
      type: 'pour',
      duration: 3.0,
      ingredient: 'rum',
      liquidColor: '#F5DEB3',
      description: 'Pour white rum over the ice',
    },
    {
      type: 'fill',
      duration: 2.5,
      ingredient: 'soda water',
      liquidColor: '#E8F4FD',
      description: 'Top with soda water',
    },
    {
      type: 'stir',
      duration: 3.0,
      tool: 'bar spoon',
      description: 'Stir gently to combine',
    },
    {
      type: 'add-ice',
      duration: 1.5,
      description: 'Top up with more crushed ice',
    },
    {
      type: 'fill',
      duration: 2.0,
      ingredient: 'soda water',
      liquidColor: '#E8F4FD',
      description: 'Final splash of soda water',
    },
    {
      type: 'garnish',
      duration: 2.5,
      ingredient: 'mint sprig',
      description: 'Garnish with a fresh mint sprig',
    },
  ],
};
