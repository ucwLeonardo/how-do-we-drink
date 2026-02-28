import type { DrinkRecipe } from '../DrinkRecipe';

export const OldFashioned: DrinkRecipe = {
  name: 'Old Fashioned',
  glass: 'rocks',
  genre: 'Jazz',
  garnish: 'orange peel',
  idle: { hasIce: true, iceType: 'large_block', hasFoam: false, isCarbonated: false },
  steps: [
    {
      type: 'add-sugar',
      duration: 1.5,
      ingredient: 'sugar cube',
      description: 'Drop a sugar cube into the glass',
    },
    {
      type: 'pour',
      duration: 1.0,
      ingredient: 'bitters',
      liquidColor: '#8B4513',
      description: 'Dash aromatic bitters over the sugar',
    },
    {
      type: 'muddle',
      duration: 3.0,
      tool: 'muddler',
      description: 'Muddle sugar with bitters into a rich paste',
    },
    {
      type: 'add-ice',
      duration: 2.0,
      description: 'Add a large ice cube',
    },
    {
      type: 'pour',
      duration: 3.0,
      ingredient: 'whiskey',
      liquidColor: '#D4A574',
      description: 'Pour bourbon whiskey over the ice',
    },
    {
      type: 'stir',
      duration: 4.0,
      tool: 'bar spoon',
      description: 'Stir slowly to chill and dilute',
    },
    {
      type: 'pour',
      duration: 2.0,
      ingredient: 'whiskey',
      liquidColor: '#D4A574',
      description: 'Top off with a second measure of bourbon',
    },
    {
      type: 'stir',
      duration: 2.0,
      tool: 'bar spoon',
      description: 'Gentle final stir to marry the flavors',
    },
    {
      type: 'garnish',
      duration: 2.0,
      ingredient: 'orange peel',
      description: 'Express orange peel over the glass and drop it in',
    },
  ],
};
