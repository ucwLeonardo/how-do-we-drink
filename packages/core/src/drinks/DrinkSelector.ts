import type { DrinkRecipe } from './DrinkRecipe';
import { OldFashioned } from './recipes/OldFashioned';
import { Margarita } from './recipes/Margarita';
import { LongIslandIcedTea } from './recipes/LongIslandIcedTea';
import { Mojito } from './recipes/Mojito';
import { EspressoMartini } from './recipes/EspressoMartini';
import { PourOverV60 } from './recipes/PourOverV60';
import { Espresso } from './recipes/Espresso';
import { LatteArt } from './recipes/LatteArt';

/**
 * Maps music genres to their corresponding drink recipes.
 * Some genres map to multiple recipes; selectDrink picks one at random.
 */
const genreRecipeMap: Record<string, DrinkRecipe[]> = {
  Jazz: [OldFashioned],
  Pop: [Margarita, LatteArt],
  Rock: [LongIslandIcedTea, Espresso],
  Reggae: [Mojito],
  Electronic: [EspressoMartini],
  Classical: [PourOverV60],
  'Pop/Indie': [LatteArt],
  'Rock alt': [Espresso],
};

/** All available recipes for iteration or UI display. */
export const allRecipes: DrinkRecipe[] = [
  OldFashioned,
  Margarita,
  LongIslandIcedTea,
  Mojito,
  EspressoMartini,
  PourOverV60,
  Espresso,
  LatteArt,
];

/**
 * Select a drink recipe for a given genre.
 * Falls back to a random recipe when the genre is unrecognized.
 */
export function selectDrink(genre: string): DrinkRecipe {
  const candidates = genreRecipeMap[genre];

  if (candidates && candidates.length > 0) {
    const index = Math.floor(Math.random() * candidates.length);
    return candidates[index];
  }

  // Fallback: pick a random recipe
  const index = Math.floor(Math.random() * allRecipes.length);
  return allRecipes[index];
}

/**
 * Returns all genres that have mapped recipes.
 */
export function getAvailableGenres(): string[] {
  return Object.keys(genreRecipeMap);
}
