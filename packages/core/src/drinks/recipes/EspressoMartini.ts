import type { DrinkRecipe } from '../DrinkRecipe';

export const EspressoMartini: DrinkRecipe = {
  name: 'Espresso Martini',
  glass: 'martini',
  genre: 'Electronic',
  garnish: 'coffee beans',
  steps: [
    {
      type: 'grind',
      duration: 2.0,
      tool: 'grinder',
      ingredient: 'coffee beans',
      description: 'Grind fresh coffee beans',
    },
    {
      type: 'tamp',
      duration: 1.0,
      tool: 'tamper',
      description: 'Tamp the grounds firmly',
    },
    {
      type: 'extract',
      duration: 3.0,
      tool: 'espresso machine',
      liquidColor: '#3C1503',
      description: 'Pull a shot of espresso',
    },
    {
      type: 'pour',
      duration: 1.5,
      ingredient: 'vodka',
      liquidColor: '#F5F5DC',
      description: 'Pour vodka into the shaker',
    },
    {
      type: 'pour',
      duration: 1.5,
      ingredient: 'kahlua',
      liquidColor: '#2C1503',
      description: 'Pour Kahlua coffee liqueur',
    },
    {
      type: 'shake',
      duration: 3.0,
      tool: 'shaker',
      description: 'Shake vigorously with ice until frothy',
    },
    {
      type: 'strain',
      duration: 2.0,
      tool: 'strainer',
      description: 'Double-strain into a chilled martini glass',
    },
    {
      type: 'garnish',
      duration: 1.0,
      ingredient: 'coffee beans',
      description: 'Float three coffee beans on top',
    },
  ],
};
