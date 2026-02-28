# Sprite Inventory

Master list of all sprites across the 8 drink recipes. Status: **E** = exists, **N** = new.

## Glassware

| Sprite | Approx Size | Used By | Status |
|---|---|---|---|
| `ROCKS_GLASS` | 48x60 | Old Fashioned | E |
| `MARTINI_GLASS` | 56x64 | Espresso Martini | E |
| `TALL_GLASS` | 40x80 | Mojito, Long Island Iced Tea | E |
| `COUPE_GLASS` | 52x56 | Margarita | E |
| `COFFEE_MUG` | 48x52 | Espresso, Latte Art | E |
| `V60_DRIPPER` | 52x60 | Pour Over V60 | E |
| `ESPRESSO_DEMITASSE` | 32x36 | Espresso (alt, doppio) | N |
| `SHOT_GLASS` | 24x32 | Espresso Martini (espresso pull staging) | N |

## Bottles

| Sprite | Approx Size | Used By | Status |
|---|---|---|---|
| `WHISKEY_BOTTLE` | 20x48 | Old Fashioned | E |
| `TEQUILA_BOTTLE` | 20x48 | Margarita, Long Island | E |
| `RUM_BOTTLE` | 20x48 | Mojito, Long Island | E |
| `VODKA_BOTTLE` | 20x48 | Espresso Martini, Long Island | E |
| `COFFEE_LIQUEUR_BOTTLE` | 20x48 | Espresso Martini | E |
| `GIN_BOTTLE` | 20x48 | Long Island (currently reuses VODKA_BOTTLE) | N |
| `TRIPLE_SEC_BOTTLE` | 20x48 | Margarita, Long Island (currently reuses VODKA_BOTTLE) | N |
| `BITTERS_BOTTLE` | 12x32 | Old Fashioned (small Angostura dasher) | N |
| `SIMPLE_SYRUP_BOTTLE` | 16x40 | Espresso Martini (optional sweetener) | N |
| `COLA_BOTTLE` | 20x48 | Long Island | N |
| `SODA_WATER_BOTTLE` | 20x48 | Mojito | N |

## Tools

| Sprite | Approx Size | Used By | Status |
|---|---|---|---|
| `SHAKER` | 24x48 | Margarita, Espresso Martini | E |
| `JIGGER` | 16x20 | All spirit pours | E |
| `MUDDLER` | 10x40 | Old Fashioned, Mojito | E |
| `BAR_SPOON` | 8x48 | Old Fashioned, Mojito, Long Island, V60 | E |
| `TAMPER` | 16x24 | Espresso, Latte Art, Espresso Martini | E |
| `MILK_JUG` | 24x32 | Latte Art | E |
| `STEAM_WAND` | 8x36 | Latte Art | E |
| `PARING_KNIFE` | 8x32 | Citrus cutting (Mojito, Margarita, Long Island) | N |
| `HAWTHORNE_STRAINER` | 20x24 | Margarita, Espresso Martini (strain step) | N |
| `CITRUS_JUICER` | 20x20 | Margarita, Mojito, Long Island | N |
| `ICE_TONGS` | 12x28 | Old Fashioned (large cube placement) | N |
| `CUTTING_BOARD` | 40x12 | Citrus cutting backdrop | N |
| `LEWIS_BAG` | 24x32 | Mojito (crushed ice prep) | N |
| `ICE_SCOOP` | 16x20 | Mojito, Long Island (ice service) | N |

## Ice

| Sprite | Approx Size | Used By | Status |
|---|---|---|---|
| `ICE_CUBE` | 20x20 | All iced drinks | E |
| `LARGE_ICE_BLOCK` | 32x32 | Old Fashioned | N |
| `CRUSHED_ICE_PILE` | 40x16 | Mojito | N |
| `ICE_MELT_LARGE_0..3` | 32x32 each | Old Fashioned idle | N |
| `ICE_MELT_SMALL_0..3` | 20x20 each | General idle | N |

## Citrus

| Sprite | Approx Size | Used By | Status |
|---|---|---|---|
| `LIME` | 16x16 | Mojito, Margarita | E |
| `LIME_HALF` | 16x10 | Mojito squeeze | N |
| `LIME_WEDGE` | 12x8 | Mojito, Margarita | N |
| `LEMON_WHOLE` | 16x16 | Long Island | N |
| `LEMON_HALF` | 16x10 | Long Island squeeze | N |
| `LEMON_WEDGE` | 12x8 | Long Island garnish | N |
| `LEMON_WHEEL` | 16x16 | Long Island garnish (alt) | N |

## Garnishes

| Sprite | Approx Size | Used By | Status |
|---|---|---|---|
| `ORANGE_PEEL` | 14x8 | Old Fashioned | E |
| `LIME_WHEEL` | 16x16 | Margarita | E |
| `COFFEE_BEAN_GARNISH` | 12x6 | Espresso, Latte Art, Espresso Martini | E |
| `MINT_SPRIG` | 12x16 | Mojito | E |
| `CINNAMON_STICK` | 4x28 | Espresso (optional), Old Fashioned (alt) | N |
| `MARASCHINO_CHERRY` | 8x10 | Old Fashioned (alt garnish) | N |

## Coffee Equipment

| Sprite | Approx Size | Used By | Status |
|---|---|---|---|
| `ESPRESSO_MACHINE` | 48x48 | Espresso, Latte Art, Espresso Martini | E |
| `COFFEE_GRINDER` | 32x40 | Espresso, Latte Art, Espresso Martini | E |
| `KETTLE` | 28x32 | Pour Over V60 | E |
| `PORTAFILTER` | 12x8 | Espresso, Latte Art, Espresso Martini | E |
| `V60_FILTER_PAPER` | 44x24 | Pour Over V60 | N |
| `SERVING_CARAFE` | 32x40 | Pour Over V60 (final serve) | N |

## Effects & Animations

| Sprite | Approx Size | Used By | Status |
|---|---|---|---|
| `SPLASH_FRAMES` (3) | 8x8 each | Beat splash, pour impact | E |
| `STEAM_FRAMES` (3) | 6x10 each | Hot drinks | E |
| `BUBBLE` | 4x4 | Carbonation, stir/shake | E |
| `FOAM_LINE(w)` | wx3 | Shaken drinks, beer-style | E |
| `POUR_STREAM_FRAMES` (3) | 4x12 each | All pours | E |
| `SALT_RIM` | 20x2 | Margarita | E |
| `CREMA_LAYER` | 16x3 | Espresso, Latte Art, Espresso Martini | E |
| `LATTE_ART_PATTERN` | 10x10 | Latte Art | E |

## Idle Frames (all new)

| Sprite | Frames | Approx Size | Used By |
|---|---|---|---|
| `ICE_MELT_LARGE` | 4 | 32x32 | Old Fashioned |
| `ICE_MELT_SMALL` | 4 | 20x20 | Margarita, Mojito, Long Island, Espresso Martini |
| `FOAM_REDUCE` | 4 | 16x3 | Espresso Martini, Margarita |
| `BUBBLE_SM` | 1 | 2x2 | Mojito, Long Island |
| `BUBBLE_MD` | 1 | 4x4 | Mojito, Long Island (same as existing BUBBLE) |
| `BUBBLE_LG` | 1 | 6x6 | Mojito |
| `CONDENSATION_DROP` | 1 | 2x4 | All cold drinks |
