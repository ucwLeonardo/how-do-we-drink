import type { DrinkRecipe } from '../DrinkRecipe.js';

/** Latte Art - alternative drink for Pop/Indie genre. */
export const LatteArt: DrinkRecipe = {
  name: 'Latte Art',
  genre: 'pop',
  glass: 'coffee-mug',
  liquidColor: 0x5d4037,
  description: 'A silky latte with steamed milk art.',
  steps: [
    { type: 'set-glass', duration: 1, label: 'Place latte cup' },
    {
      type: 'grind-coffee',
      duration: 2,
      label: 'Grind beans fine',
    },
    {
      type: 'tamp',
      duration: 1.5,
      label: 'Tamp and polish',
      params: { pressure: 30 },
    },
    {
      type: 'brew-espresso',
      duration: 3,
      label: 'Pull double shot',
      params: { time: 28, yield: 45 },
    },
    {
      type: 'steam-milk',
      duration: 3,
      label: 'Steam milk to microfoam',
      params: { temp: 65 },
    },
    {
      type: 'latte-art',
      duration: 4,
      label: 'Pour latte art - rosetta',
      params: { pattern: 'rosetta' },
    },
  ],
};
