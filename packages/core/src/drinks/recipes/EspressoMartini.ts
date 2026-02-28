import type { DrinkRecipe } from '../DrinkRecipe.js';

/** Espresso Martini - paired with Electronic genre. */
export const EspressoMartini: DrinkRecipe = {
  name: 'Espresso Martini',
  genre: 'electronic',
  glass: 'martini',
  liquidColor: 0x3e2723,
  garnishType: 'coffee-bean',
  description: 'A caffeinated cocktail with vodka and coffee liqueur.',
  steps: [
    { type: 'set-glass', duration: 1, label: 'Place martini glass' },
    {
      type: 'grind-coffee',
      duration: 2,
      label: 'Grind espresso beans',
    },
    {
      type: 'brew-espresso',
      duration: 3,
      label: 'Pull a fresh espresso shot',
    },
    {
      type: 'pour-spirit',
      duration: 1.5,
      label: 'Pour vodka into shaker',
      params: { bottle: 'vodka', amount: 45 },
    },
    {
      type: 'pour-liqueur',
      duration: 1.5,
      label: 'Add coffee liqueur',
      params: { bottle: 'coffee-liqueur', amount: 30 },
    },
    {
      type: 'pour-mixer',
      duration: 1.5,
      label: 'Add fresh espresso',
      params: { mixer: 'espresso', amount: 30 },
    },
    { type: 'add-ice', duration: 1, label: 'Add ice to shaker' },
    {
      type: 'shake',
      duration: 3,
      label: 'Shake hard to build crema',
      params: { tool: 'shaker' },
    },
    {
      type: 'strain',
      duration: 2,
      label: 'Double-strain into glass',
    },
    {
      type: 'garnish',
      duration: 1,
      label: 'Place three coffee beans',
      params: { garnish: 'coffee-bean' },
    },
  ],
};
