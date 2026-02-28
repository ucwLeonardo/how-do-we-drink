import type { DrinkRecipe } from '../DrinkRecipe.js';

/** Pour Over V60 - paired with Classical genre. */
export const PourOverV60: DrinkRecipe = {
  name: 'Pour Over V60',
  genre: 'classical',
  glass: 'v60',
  liquidColor: 0x795548,
  description: 'A precise, meditative pour-over coffee ritual.',
  steps: [
    { type: 'set-glass', duration: 1, label: 'Set V60 on server' },
    {
      type: 'grind-coffee',
      duration: 2.5,
      label: 'Grind coffee medium-fine',
    },
    {
      type: 'pour-water',
      duration: 2,
      label: 'Rinse paper filter',
      params: { temp: 93 },
    },
    {
      type: 'pour-mixer',
      duration: 1,
      label: 'Add ground coffee',
      params: { mixer: 'grounds', amount: 18 },
    },
    {
      type: 'bloom',
      duration: 3,
      label: 'Bloom with 40g water',
      params: { waterAmount: 40 },
    },
    {
      type: 'pour-water',
      duration: 4,
      label: 'First pour - spiral motion',
      params: { waterAmount: 120, pattern: 'spiral' },
    },
    {
      type: 'pour-water',
      duration: 3,
      label: 'Second pour - center',
      params: { waterAmount: 140, pattern: 'center' },
    },
    {
      type: 'pour-water',
      duration: 2,
      label: 'Final drawdown',
      params: { waterAmount: 0 },
    },
  ],
};
