import type { Genre } from '../audio/types.js';
import type { DrinkRecipe } from './DrinkRecipe.js';
import { OldFashioned } from './recipes/OldFashioned.js';
import { Margarita } from './recipes/Margarita.js';
import { LongIslandIcedTea } from './recipes/LongIslandIcedTea.js';
import { Mojito } from './recipes/Mojito.js';
import { EspressoMartini } from './recipes/EspressoMartini.js';
import { PourOverV60 } from './recipes/PourOverV60.js';
import { Espresso } from './recipes/Espresso.js';
import { LatteArt } from './recipes/LatteArt.js';

/** All available recipes. */
export const ALL_RECIPES: DrinkRecipe[] = [
  OldFashioned,
  Margarita,
  LongIslandIcedTea,
  Mojito,
  EspressoMartini,
  PourOverV60,
  Espresso,
  LatteArt,
];

/** Primary genre-to-recipe map (one per genre). */
const genreMap: Record<Genre, DrinkRecipe[]> = {
  jazz: [OldFashioned],
  pop: [Margarita, LatteArt],
  rock: [LongIslandIcedTea, Espresso],
  reggae: [Mojito],
  electronic: [EspressoMartini],
  classical: [PourOverV60],
};

/**
 * Select a drink recipe based on detected genre.
 * If multiple recipes exist for a genre, rotates between them.
 */
export function selectDrink(genre: Genre, previousName?: string): DrinkRecipe {
  const candidates = genreMap[genre] ?? [OldFashioned];

  if (candidates.length === 1) {
    return candidates[0];
  }

  // If we have a previous drink, pick a different one
  if (previousName) {
    const next = candidates.find((r) => r.name !== previousName);
    if (next) return next;
  }

  // Random selection
  return candidates[Math.floor(Math.random() * candidates.length)];
}
