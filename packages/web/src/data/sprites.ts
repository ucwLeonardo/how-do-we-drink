import type { GlassType } from '@how-do-we-drink/core';
import {
  // Glassware
  ROCKS_GLASS,
  MARTINI_GLASS,
  TALL_GLASS,
  COFFEE_MUG,
  V60_DRIPPER,
  COUPE_GLASS,
  // Tools
  MUDDLER,
  BAR_SPOON,
  SHAKER,
  TAMPER,
  MILK_JUG,
  STEAM_WAND,
  JIGGER,
  PARING_KNIFE,
  HAWTHORNE_STRAINER,
  CITRUS_JUICER,
  ICE_TONGS,
  CUTTING_BOARD,
  LEWIS_BAG,
  // Machines
  ESPRESSO_MACHINE,
  COFFEE_GRINDER,
  KETTLE,
  GOOSENECK_KETTLE,
  DRIPPER_STAND,
  // Ingredients
  ICE_CUBE,
  LARGE_ICE_BLOCK,
  CRUSHED_ICE_PILE,
  SUGAR_CUBE,
  LIME,
  LIME_HALF,
  LIME_WEDGE,
  LEMON,
  LEMON_HALF,
  LEMON_WEDGE,
  MINT_LEAF,
  COFFEE_BEANS,
  CINNAMON_STICK,
  MARASCHINO_CHERRY,
  // Bottles
  WHISKEY_BOTTLE,
  TEQUILA_BOTTLE,
  RUM_BOTTLE,
  VODKA_BOTTLE,
  COFFEE_LIQUEUR_BOTTLE,
  TRIPLE_SEC_BOTTLE,
  GIN_BOTTLE,
  BITTERS_BOTTLE,
  SIMPLE_SYRUP_BOTTLE,
  COLA_BOTTLE,
  SODA_WATER_BOTTLE,
  // Garnishes
  ORANGE_PEEL,
  LIME_WHEEL,
  LEMON_WHEEL_GARNISH,
  COFFEE_BEAN_GARNISH,
  MINT_SPRIG,
  CINNAMON_STICK_GARNISH,
  CHERRY_GARNISH,
} from '@how-do-we-drink/core';

type SpriteData = string[][];

export const glassSpriteMap: Record<GlassType, SpriteData> = {
  rocks: ROCKS_GLASS,
  martini: MARTINI_GLASS,
  tall: TALL_GLASS,
  mug: COFFEE_MUG,
  v60: V60_DRIPPER,
  coupe: COUPE_GLASS,
};

export const toolSpriteMap: Record<string, SpriteData> = {
  muddler: MUDDLER,
  'bar spoon': BAR_SPOON,
  shaker: SHAKER,
  tamper: TAMPER,
  'milk jug': MILK_JUG,
  'steam wand': STEAM_WAND,
  jigger: JIGGER,
  'paring knife': PARING_KNIFE,
  'hawthorne strainer': HAWTHORNE_STRAINER,
  'citrus juicer': CITRUS_JUICER,
  'ice tongs': ICE_TONGS,
  'cutting board': CUTTING_BOARD,
  'lewis bag': LEWIS_BAG,
};

export const machineSpriteMap: Record<string, SpriteData> = {
  'espresso machine': ESPRESSO_MACHINE,
  'coffee grinder': COFFEE_GRINDER,
  grinder: COFFEE_GRINDER,
  kettle: KETTLE,
  'gooseneck kettle': GOOSENECK_KETTLE,
  'dripper stand': DRIPPER_STAND,
};

export const ingredientSpriteMap: Record<string, SpriteData> = {
  'ice cube': ICE_CUBE,
  'large ice': LARGE_ICE_BLOCK,
  'crushed ice': CRUSHED_ICE_PILE,
  'sugar cube': SUGAR_CUBE,
  lime: LIME,
  'lime half': LIME_HALF,
  'lime wedge': LIME_WEDGE,
  lemon: LEMON,
  'lemon half': LEMON_HALF,
  'lemon wedge': LEMON_WEDGE,
  'mint leaf': MINT_LEAF,
  'coffee beans': COFFEE_BEANS,
  'cinnamon stick': CINNAMON_STICK,
  'maraschino cherry': MARASCHINO_CHERRY,
};

export const ingredientBottleMap: Record<string, SpriteData> = {
  whiskey: WHISKEY_BOTTLE,
  tequila: TEQUILA_BOTTLE,
  rum: RUM_BOTTLE,
  vodka: VODKA_BOTTLE,
  kahlua: COFFEE_LIQUEUR_BOTTLE,
  'triple sec': TRIPLE_SEC_BOTTLE,
  gin: GIN_BOTTLE,
  bitters: BITTERS_BOTTLE,
  'simple syrup': SIMPLE_SYRUP_BOTTLE,
  cola: COLA_BOTTLE,
  'soda water': SODA_WATER_BOTTLE,
};

export const garnishSpriteMap: Record<string, SpriteData> = {
  'orange peel': ORANGE_PEEL,
  'lime wheel': LIME_WHEEL,
  'lemon wheel': LEMON_WHEEL_GARNISH,
  'lemon wedge': LEMON_WEDGE,
  'coffee beans': COFFEE_BEAN_GARNISH,
  'mint sprig': MINT_SPRIG,
  'cinnamon stick': CINNAMON_STICK_GARNISH,
  cherry: CHERRY_GARNISH,
};

export function findSprite(name: string): SpriteData | undefined {
  const key = name.toLowerCase();
  return (
    toolSpriteMap[key] ??
    machineSpriteMap[key] ??
    ingredientSpriteMap[key] ??
    ingredientBottleMap[key] ??
    garnishSpriteMap[key]
  );
}
