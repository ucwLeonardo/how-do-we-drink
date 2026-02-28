import { useMemo } from 'react';
import { drinksBySlug } from '../data/drinks';
import type { DrinkRecipe } from '@how-do-we-drink/core';

export function useDrinkBySlug(slug: string): DrinkRecipe | null {
  return useMemo(() => drinksBySlug.get(slug) ?? null, [slug]);
}
