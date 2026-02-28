import type { DrinkRecipe } from '../DrinkRecipe';

export const Margarita: DrinkRecipe = {
  name: 'Margarita',
  glass: 'coupe',
  genre: 'Pop',
  garnish: 'lime wheel',
  idle: { hasIce: false, iceType: null, hasFoam: false, isCarbonated: false },
  steps: [
    {
      type: 'add-sugar',
      duration: 2.0,
      ingredient: 'salt rim',
      description: 'Rim the glass with salt',
    },
    {
      type: 'squeeze',
      duration: 2.5,
      ingredient: 'lime',
      description: 'Cut and squeeze fresh limes',
    },
    {
      type: 'pour',
      duration: 2.5,
      ingredient: 'tequila',
      liquidColor: '#F5F5DC',
      tool: 'jigger',
      description: 'Measure and pour tequila into the shaker',
    },
    {
      type: 'pour',
      duration: 2.0,
      ingredient: 'triple sec',
      liquidColor: '#FFF8E0',
      tool: 'jigger',
      description: 'Add triple sec to the shaker',
    },
    {
      type: 'pour',
      duration: 1.5,
      ingredient: 'lime juice',
      liquidColor: '#C8E550',
      description: 'Add fresh lime juice',
    },
    {
      type: 'add-ice',
      duration: 2.0,
      description: 'Fill shaker with ice',
    },
    {
      type: 'shake',
      duration: 4.0,
      tool: 'shaker',
      description: 'Shake vigorously until well chilled',
    },
    {
      type: 'strain',
      duration: 3.0,
      tool: 'shaker',
      description: 'Double-strain into the salt-rimmed glass',
    },
    {
      type: 'garnish',
      duration: 2.5,
      ingredient: 'lime wheel',
      description: 'Garnish with a fresh lime wheel',
    },
  ],
};
