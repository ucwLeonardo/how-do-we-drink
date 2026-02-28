import type { DrinkRecipe } from '../DrinkRecipe';

export const PourOverV60: DrinkRecipe = {
  name: 'Pour Over V60',
  glass: 'v60',
  genre: 'Classical',
  idle: { hasIce: false, iceType: null, hasFoam: false, isCarbonated: false },
  steps: [
    {
      type: 'grind',
      duration: 3.0,
      tool: 'grinder',
      ingredient: 'coffee beans',
      description: 'Grind coffee to a medium-fine consistency',
    },
    {
      type: 'bloom',
      duration: 2.0,
      tool: 'gooseneck kettle',
      liquidColor: '#D4C4A8',
      description: 'Rinse the paper filter with hot water',
    },
    {
      type: 'pour',
      duration: 1.5,
      ingredient: 'coffee grounds',
      liquidColor: '#3C1503',
      description: 'Add ground coffee to the filter',
    },
    {
      type: 'bloom',
      duration: 4.0,
      tool: 'gooseneck kettle',
      liquidColor: '#8B6914',
      description: 'Bloom: pour a small amount of water and watch CO2 release',
    },
    {
      type: 'pour-over',
      duration: 5.0,
      tool: 'gooseneck kettle',
      liquidColor: '#6F4E37',
      description: 'First pour: spiral from center outward',
    },
    {
      type: 'pour-over',
      duration: 4.0,
      tool: 'gooseneck kettle',
      liquidColor: '#6F4E37',
      description: 'Second pour: maintain the water level',
    },
    {
      type: 'pour-over',
      duration: 4.0,
      tool: 'gooseneck kettle',
      liquidColor: '#5C3D2E',
      description: 'Final pour: let it drip through completely',
    },
    {
      type: 'stir',
      duration: 2.0,
      tool: 'bar spoon',
      description: 'Swirl the carafe gently to mix',
    },
  ],
};
