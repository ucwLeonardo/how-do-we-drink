import type { DrinkRecipe } from '../DrinkRecipe';

export const OldFashioned: DrinkRecipe = {
  name: 'Old Fashioned',
  glass: 'rocks',
  genre: 'Jazz',
  garnish: 'orange peel',
  steps: [
    {
      type: 'add-sugar',
      duration: 1.0,
      ingredient: 'sugar cube',
      description: 'Drop a sugar cube into the glass',
    },
    {
      type: 'muddle',
      duration: 2.0,
      tool: 'muddler',
      description: 'Muddle the sugar with a few dashes of bitters',
    },
    {
      type: 'add-ice',
      duration: 1.5,
      description: 'Add a large ice cube',
    },
    {
      type: 'pour',
      duration: 2.5,
      ingredient: 'whiskey',
      liquidColor: '#D4A574',
      description: 'Pour bourbon whiskey over the ice',
    },
    {
      type: 'stir',
      duration: 3.0,
      tool: 'bar spoon',
      description: 'Stir gently to combine',
    },
    {
      type: 'garnish',
      duration: 1.0,
      ingredient: 'orange peel',
      description: 'Express an orange peel and drop it in',
    },
  ],
};
