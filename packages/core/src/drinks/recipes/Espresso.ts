import type { DrinkRecipe } from '../DrinkRecipe.js';

/** Espresso - alternative drink for Rock genre. */
export const Espresso: DrinkRecipe = {
  name: 'Espresso',
  genre: 'rock',
  glass: 'coffee-mug',
  liquidColor: 0x3e2723,
  description: 'A bold, intense single shot of espresso.',
  steps: [
    { type: 'set-glass', duration: 1, label: 'Place demitasse cup' },
    {
      type: 'grind-coffee',
      duration: 2,
      label: 'Grind beans fine',
    },
    {
      type: 'tamp',
      duration: 1.5,
      label: 'Tamp grounds evenly',
      params: { pressure: 30 },
    },
    {
      type: 'brew-espresso',
      duration: 3.5,
      label: 'Pull espresso shot',
      params: { time: 28, yield: 36 },
    },
  ],
};
