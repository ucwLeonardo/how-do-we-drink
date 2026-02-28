import type { DrinkRecipe } from '../DrinkRecipe';

export const LongIslandIcedTea: DrinkRecipe = {
  name: 'Long Island Iced Tea',
  glass: 'tall',
  genre: 'Rock',
  garnish: 'lemon wedge',
  steps: [
    {
      type: 'add-ice',
      duration: 1.0,
      description: 'Fill a tall glass with ice',
    },
    {
      type: 'pour',
      duration: 1.5,
      ingredient: 'vodka',
      liquidColor: '#F5F5DC',
      description: 'Pour vodka',
    },
    {
      type: 'pour',
      duration: 1.5,
      ingredient: 'gin',
      liquidColor: '#F5F5DC',
      description: 'Pour gin',
    },
    {
      type: 'pour',
      duration: 1.5,
      ingredient: 'rum',
      liquidColor: '#F5F5DC',
      description: 'Pour white rum',
    },
    {
      type: 'pour',
      duration: 1.5,
      ingredient: 'tequila',
      liquidColor: '#F5F5DC',
      description: 'Pour tequila',
    },
    {
      type: 'pour',
      duration: 1.5,
      ingredient: 'triple sec',
      liquidColor: '#F5F5DC',
      description: 'Pour triple sec',
    },
    {
      type: 'squeeze',
      duration: 1.5,
      ingredient: 'lemon',
      description: 'Squeeze fresh lemon juice',
    },
    {
      type: 'fill',
      duration: 2.0,
      ingredient: 'cola',
      liquidColor: '#3D1C02',
      description: 'Top up with cola',
    },
  ],
};
