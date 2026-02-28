import { allRecipes, type DrinkRecipe } from '@how-do-we-drink/core';
import { slugify } from '../utils/slugify';

export const allDrinks: DrinkRecipe[] = allRecipes;

export const drinksBySlug = new Map<string, DrinkRecipe>(
  allDrinks.map((r) => [slugify(r.name), r]),
);
