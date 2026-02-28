// Core sprite types
export type { SpriteData } from './SpriteData';

// Texture atlas (SpriteData -> PixiJS Texture)
export {
  createTextureFromSprite,
  getCachedTexture,
  clearCachedTexture,
  clearAllCachedTextures,
  loadTextureFromURL,
  resolveTexture,
  isSpriteData,
} from './SpriteAtlas';
export type { SpriteInput } from './SpriteAtlas';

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
  ESPRESSO_DEMITASSE,
  SHOT_GLASS,
  // Tools
  SHAKER,
  JIGGER,
  MUDDLER,
  BAR_SPOON,
  TAMPER,
  MILK_JUG,
  STEAM_WAND,
  PARING_KNIFE,
  HAWTHORNE_STRAINER,
  CITRUS_JUICER,
  ICE_TONGS,
  CUTTING_BOARD,
  LEWIS_BAG,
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
  GIN_BOTTLE,
  TRIPLE_SEC_BOTTLE,
  BITTERS_BOTTLE,
  SIMPLE_SYRUP_BOTTLE,
  COLA_BOTTLE,
  SODA_WATER_BOTTLE,
  LEMON,
  LEMON_HALF,
  LEMON_WEDGE,
  LEMON_WHEEL,
  LIME_HALF,
  LIME_WEDGE,
  CINNAMON_STICK,
  MARASCHINO_CHERRY,
  // Machines
  ESPRESSO_MACHINE,
  COFFEE_GRINDER,
  KETTLE,
  GOOSENECK_KETTLE,
  DRIPPER_STAND,
  // Garnishes
  ORANGE_PEEL,
  LIME_WHEEL,
  COFFEE_BEAN_GARNISH,
  MINT_SPRIG,
  LEMON_WHEEL_GARNISH,
  CINNAMON_STICK_GARNISH,
  CHERRY_GARNISH,
  // Table / surfaces
  BAR_SURFACE,
  COASTER,
  // Effects / animations
  SPLASH_FRAMES,
  STEAM_FRAMES,
  BUBBLE,
  FOAM_LINE,
  POUR_STREAM_FRAMES,
  SALT_RIM,
  CREMA_LAYER,
  LATTE_ART_PATTERN,
  PORTAFILTER,
  V60_FILTER_PAPER,
  SERVING_CARAFE,
  // Ice
  LARGE_ICE_BLOCK,
  CRUSHED_ICE_PILE,
  ICE_SCOOP,
  LARGE_ICE_MELTING_FRAMES,
  SMALL_ICE_MELTING_FRAMES,
  // Idle animations
  FOAM_REDUCING_FRAMES,
  BUBBLE_SMALL,
  BUBBLE_MEDIUM,
  BUBBLE_LARGE,
  CONDENSATION_DROP,
} from './definitions/index';
