# Long Island Iced Tea

Genre: **Rock** | Glass: **Tall (Collins/highball)**

## Glass

A tall Collins glass (aka highball), approximately 350-400 ml.
No rim preparation. The glass is filled with ice before building the drink.

## Ingredients

| Ingredient | Amount | Color (hex) | Notes |
|---|---|---|---|
| Vodka | 15 ml (0.5 oz) | `#F5F5DC` | Clear/straw; equal part |
| Gin | 15 ml (0.5 oz) | `#F5F5DC` | London dry style; equal part |
| White rum | 15 ml (0.5 oz) | `#F5F5DC` | Light/silver rum; equal part |
| Tequila blanco | 15 ml (0.5 oz) | `#F5F5DC` | Unaged; equal part |
| Triple sec | 15 ml (0.5 oz) | `#FFF8E0` | Pale warm; Cointreau or generic |
| Fresh lemon | 30 ml (1 oz) | `#F0E68C` | Freshly squeezed; pale yellow |
| Cola | 60-90 ml (2-3 oz) | `#3D1C02` | Dark brown; floated then stirred |

## Tools Required

- **Jigger** -- for measuring each spirit precisely. Equal pours are critical; this drink
  contains five spirits and the balance depends on exact measurement.
- **Citrus squeezer** -- for fresh lemon juice.
- **Bar spoon** -- for stirring in the tall glass without disturbing the ice too aggressively.

## Steps

**1. `add-ice` -- 2.0s**
Standard ice cubes are loaded into the tall glass, filling it nearly to the top. A full
glass of ice is essential -- it keeps this potent drink cold and provides necessary dilution.

**2. `pour` (vodka) -- 2.0s** | liquid: `#F5F5DC` | tool: jigger
The jigger measures half an ounce of vodka and pours it over the ice. The liquid is
essentially clear, trickling down between the ice cubes.

**3. `pour` (gin) -- 2.0s** | liquid: `#F5F5DC` | tool: jigger
Same measured pour of gin. Visually identical to vodka -- the five white spirits are
intentionally similar in appearance.

**4. `pour` (rum) -- 2.0s** | liquid: `#F5F5DC` | tool: jigger
White rum, same pour. The liquid level in the glass is now rising noticeably between
the ice cubes.

**5. `pour` (tequila) -- 2.0s** | liquid: `#F5F5DC` | tool: jigger
Tequila blanco added. Four of five spirits now in the glass.

**6. `pour` (triple sec) -- 2.0s** | liquid: `#FFF8E0` | tool: jigger
Triple sec, the fifth and final spirit. Slightly warmer tone than the others. The glass
is now roughly half full of clear-to-straw liquid sitting among the ice.

**7. `squeeze` -- 2.0s** | ingredient: lemon
A lemon is cut and squeezed. Fresh pale-yellow juice (`#F0E68C`) is added to the glass.
The acidity is what balances the five-spirit base and makes it drinkable.

**8. `stir` -- 3.0s** | tool: bar spoon
The bar spoon stirs the combined spirits and lemon juice together. The liquid is still
pale and nearly transparent at this point.

**9. `layer` (cola) -- 3.0s** | liquid: `#3D1C02` | density: 0.3
Cola is poured gently over the back of the bar spoon so it floats on the lighter spirits.
The dark brown liquid (`#3D1C02`) creates a visible gradient layer -- dark on top fading
to pale straw at the bottom. This is the "iced tea" disguise. The low density value (0.3)
keeps it floating initially.

**10. `stir` -- 2.0s** | tool: bar spoon
A brief, gentle stir (three to four turns) partially blends the cola downward. The drink
transitions to a uniform amber-brown (`#8B6914` approximate) resembling iced tea. The
color shift from clear to tea-brown is dramatic and immediate.

**11. `garnish` -- 2.0s** | ingredient: lemon wedge
A lemon wedge is notched and placed on the rim of the glass, completing the deceptively
innocent appearance.

## Post-Completion Idle State

- **Liquid**: Amber-brown (`#8B6914`), the signature iced-tea color from cola mixing with clear spirits
- **Ice**: Multiple standard cubes visible through the liquid, slowly melting
- **Garnish**: Lemon wedge perched on the rim
- **Surface**: Gentle carbonation bubbles rising from the cola; slight effervescence at the surface

## Idle Properties

```
hasIce: true
iceType: 'cubes'
hasFoam: false
isCarbonated: true
```
