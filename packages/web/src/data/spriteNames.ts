import type { GlassType } from '@how-do-we-drink/core';

export const glassSpriteNames: Record<GlassType, string> = {
  rocks: 'glassware/rocks-glass',
  martini: 'glassware/martini-glass',
  tall: 'glassware/tall-glass',
  mug: 'glassware/coffee-mug',
  v60: 'glassware/v60-dripper',
  coupe: 'glassware/coupe-glass',
};

export const toolSpriteNames: Record<string, string> = {
  muddler: 'tools/muddler',
  'bar spoon': 'tools/bar-spoon',
  shaker: 'tools/shaker',
  tamper: 'tools/tamper',
  'milk jug': 'tools/milk-jug',
  'steam wand': 'tools/steam-wand',
  jigger: 'tools/jigger',
  'paring knife': 'tools/paring-knife',
  'hawthorne strainer': 'tools/hawthorne-strainer',
  'citrus juicer': 'tools/citrus-juicer',
  'ice tongs': 'tools/ice-tongs',
  'cutting board': 'tools/cutting-board',
  'lewis bag': 'tools/lewis-bag',
};

export const machineSpriteNames: Record<string, string> = {
  'espresso machine': 'machines/espresso-machine',
  'coffee grinder': 'machines/coffee-grinder',
  grinder: 'machines/coffee-grinder',
  kettle: 'machines/kettle',
  'gooseneck kettle': 'machines/gooseneck-kettle',
  'dripper stand': 'machines/dripper-stand',
};

export const ingredientSpriteNames: Record<string, string> = {
  'ice cube': 'ingredients/ice-cube',
  'large ice': 'ingredients/large-ice-block',
  'crushed ice': 'ingredients/crushed-ice',
  'sugar cube': 'ingredients/sugar-cube',
  lime: 'ingredients/lime',
  'lime half': 'ingredients/lime-half',
  'lime wedge': 'ingredients/lime-wedge',
  lemon: 'ingredients/lemon',
  'lemon half': 'ingredients/lemon-half',
  'lemon wedge': 'ingredients/lemon-wedge',
  'mint leaf': 'ingredients/mint-leaf',
  'coffee beans': 'ingredients/coffee-beans',
  'cinnamon stick': 'ingredients/cinnamon-stick',
  'maraschino cherry': 'ingredients/maraschino-cherry',
};

export const bottleSpriteNames: Record<string, string> = {
  whiskey: 'bottles/whiskey',
  tequila: 'bottles/tequila',
  rum: 'bottles/rum',
  vodka: 'bottles/vodka',
  kahlua: 'bottles/kahlua',
  'triple sec': 'bottles/triple-sec',
  gin: 'bottles/gin',
  bitters: 'bottles/bitters',
  'simple syrup': 'bottles/simple-syrup',
  cola: 'bottles/cola',
  'soda water': 'bottles/soda-water',
};

export const garnishSpriteNames: Record<string, string> = {
  'orange peel': 'garnishes/orange-peel',
  'lime wheel': 'garnishes/lime-wheel',
  'lemon wheel': 'garnishes/lemon-wheel',
  'lemon wedge': 'garnishes/lemon-wedge',
  'coffee beans': 'garnishes/coffee-beans',
  'mint sprig': 'garnishes/mint-sprig',
  'cinnamon stick': 'garnishes/cinnamon-stick',
  cherry: 'garnishes/cherry',
};

export function findSpriteName(name: string): string | undefined {
  const key = name.toLowerCase();
  return (
    toolSpriteNames[key] ??
    machineSpriteNames[key] ??
    ingredientSpriteNames[key] ??
    bottleSpriteNames[key] ??
    garnishSpriteNames[key]
  );
}
