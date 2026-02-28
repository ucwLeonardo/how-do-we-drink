// Core sprite types
export type { SpriteData } from './SpriteData';

// Texture atlas (SpriteData -> PixiJS Texture)
export {
  createTextureFromSprite,
  getCachedTexture,
  clearCachedTexture,
  clearAllCachedTextures,
} from './SpriteAtlas';

// Sprite registry
export {
  register,
  get,
  has,
  list,
  remove,
  clear,
} from './SpriteRegistry';

// Colorize utilities
export {
  genreColors,
  colorizeSprite,
  hslToHex,
  rgbToHsl,
  hexToRgb,
} from './colorize';
export type { GenreColorProfile } from './colorize';

// All sprite definitions
export {
  // Glassware
  ROCKS_GLASS,
  MARTINI_GLASS,
  COFFEE_MUG,
  V60_DRIPPER,
  TALL_GLASS,
  COUPE_GLASS,
  // Tools
  SHAKER,
  JIGGER,
  MUDDLER,
  BAR_SPOON,
  TAMPER,
  MILK_JUG,
  STEAM_WAND,
  // Ingredients
  WHISKEY_BOTTLE,
  TEQUILA_BOTTLE,
  RUM_BOTTLE,
  VODKA_BOTTLE,
  COFFEE_LIQUEUR_BOTTLE,
  LIME,
  MINT_LEAF,
  SUGAR_CUBE,
  COFFEE_BEANS,
  ICE_CUBE,
  // Machines
  ESPRESSO_MACHINE,
  COFFEE_GRINDER,
  KETTLE,
  // Garnishes
  ORANGE_PEEL,
  LIME_WHEEL,
  COFFEE_BEAN_GARNISH,
  MINT_SPRIG,
  // Table / surfaces
  BAR_SURFACE,
  COASTER,
  // Effects / animations
  SPLASH_FRAMES,
  STEAM_FRAMES,
  BUBBLE,
  FOAM_LINE,
} from './definitions/index';
