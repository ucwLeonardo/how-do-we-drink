import type { DrinkRecipe } from '../DrinkRecipe';

export const Margarita: DrinkRecipe = {
  name: 'Margarita',
  glass: 'coupe',
  genre: 'Pop',
  garnish: 'lime wheel',
  steps: [
    {
      type: 'pour',
      duration: 2.0,
      ingredient: 'tequila',
      liquidColor: '#F5F5DC',
      description: 'Pour tequila into the shaker',
    },
    {
      type: 'squeeze',
      duration: 1.5,
      ingredient: 'lime',
      description: 'Squeeze fresh lime juice',
    },
    {
      type: 'pour',
      duration: 1.5,
      ingredient: 'triple sec',
      liquidColor: '#F5F5DC',
      description: 'Add triple sec',
    },
    {
      type: 'add-ice',
      duration: 1.0,
      description: 'Fill shaker with ice',
    },
    {
      type: 'shake',
      duration: 3.0,
      tool: 'shaker',
      description: 'Shake vigorously until well chilled',
    },
    {
      type: 'strain',
      duration: 2.0,
      tool: 'strainer',
      description: 'Strain into a salt-rimmed glass',
    },
    {
      type: 'garnish',
      duration: 1.0,
      ingredient: 'lime wheel',
      description: 'Garnish with a lime wheel',
    },
  ],
};
