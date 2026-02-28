# Espresso Martini

**Genre:** Electronic | **Glass:** Martini (coupe also acceptable)

## Glass

Chilled martini glass. Place the glass in the freezer 15 minutes before serving, or fill
with ice water and discard just before straining. A cold glass preserves the foam layer
and keeps the drink viscous.

## Ingredients

| Ingredient | Amount | Color (hex) | Density | Notes |
|---|---|---|---|---|
| Fresh espresso | 1 oz (30 ml) | `#3C1503` | 0.7 | Must be freshly pulled, still hot. Crema is essential for foam. |
| Vodka | 1.5 oz (45 ml) | `#F5F5DC` | 0.3 | Plain, unflavored. Chill the bottle if possible. |
| Kahlua | 1 oz (30 ml) | `#2C1503` | 0.75 | Coffee liqueur. Adds sweetness and body. |
| Ice cubes | 4-5 large | -- | -- | For shaking only; strained out before serving. |
| Coffee beans | 3 whole | -- | -- | Garnish. Traditionally represents health, wealth, happiness. |

## Tools Required

- **Burr grinder** -- Grinds beans to espresso fineness (powdery, like table salt).
- **Espresso machine** -- Pulls the shot at ~9 bar pressure, producing crema.
- **Tamper** -- Compresses grounds into a level puck in the portafilter.
- **Jigger** -- Double-sided measuring cup (1 oz / 1.5 oz) for precise pours.
- **Cocktail shaker** -- Boston or cobbler style; must seal tightly.
- **Hawthorne strainer** -- Catches ice shards when pouring from the shaker.
- **Fine mesh strainer** -- Second strainer ("double strain") for a perfectly smooth pour.

## Steps

### 1. Grind (2.5s)

Invisible hands feed whole beans into the burr grinder. The grinder sprite vibrates
slightly. Ground coffee collects in the dosing cup -- a mound of fine, dark powder.

- **Visible:** grinder sprite, coffee beans falling in
- **Audio cue:** grinding buzz (beat-synced intensity)

### 2. Tamp (1.5s)

The tamper descends onto the portafilter basket, pressing down once with firm, level
pressure (~30 lbs). A brief rotation "polish" seals the surface.

- **Visible:** portafilter, tamper pressing down
- **Visual state:** grounds compress from loose mound to flat puck

### 3. Extract espresso (4.0s)

The portafilter locks into the group head. After a 0.5s pre-infusion pause, espresso
streams from the spouts in two thin, dark-brown threads that merge into a single flow.
The stream starts dark (`#3C1503`), transitioning to a tiger-stripe of blond crema.
Espresso collects into a small cup.

- **Visible:** espresso machine, portafilter locked in, espresso cup below
- **Liquid:** `#3C1503`, density 0.7 -- collects in shot cup
- **Note:** Real extraction is 25-30s; animation is compressed

### 4. Pour vodka (2.5s)

A jigger measures 1.5 oz of vodka and tips it into the cocktail shaker. The liquid
is nearly colorless with a faint warm tint.

- **Visible:** jigger, shaker (open), vodka bottle
- **Liquid:** `#F5F5DC`, density 0.3 -- enters shaker

### 5. Pour Kahlua (2.0s)

The jigger measures 1 oz of Kahlua. The dark brown liqueur pours in a thick, syrupy
stream into the shaker, sinking below the vodka.

- **Visible:** jigger, shaker (open), Kahlua bottle
- **Liquid:** `#2C1503`, density 0.75 -- sinks in shaker

### 6. Add ice (2.0s)

Four to five large ice cubes drop into the shaker on top of the liquid. Each cube
displaces liquid upward with a small splash.

- **Visible:** ice cubes falling into shaker
- **Visual state:** liquid level rises around ice

### 7. Shake (4.0s)

The shaker lid seals. Invisible hands shake vigorously in a horizontal arc -- the
shaker sprite oscillates rapidly left-right. Internal liquid and ice blur together.
Condensation frost appears on the shaker surface. The hard shaking is what creates
the signature crema foam on top.

- **Visible:** sealed shaker, oscillating rapidly
- **Audio cue:** rhythmic ice-rattle synced to the beat

### 8. Strain (3.0s)

The shaker tilts over the chilled martini glass. Liquid flows through the Hawthorne
strainer in a steady amber-brown stream (`#3C1503`). A fine mesh strainer sits below
to catch any ice chips. The glass fills from the bottom; a thick foam layer (`#C4956A`,
opacity 0.85) forms on top as air from the shake settles.

- **Visible:** shaker tilting, strainer, martini glass filling
- **Liquid in glass:** base `#3C1503`, foam top layer `#C4956A`

### 9. Garnish (2.5s)

Three whole coffee beans are gently placed on the foam surface in a triangle pattern.
They float on the dense crema without sinking.

- **Visible:** three coffee bean sprites resting on foam surface
- **Visual state:** final presentation

## Post-Completion Idle State

The martini glass sits centered on the table. The drink body is deep espresso brown
(`#3C1503`). A thick crema-foam layer (`#C4956A`, ~15% of glass height) floats on top,
subtly swirling. Three coffee beans rest in a triangle on the foam. The glass catches
light with a slight highlight on the rim. Beat-reactive: glass bounces gently, foam
layer wobbles, coffee beans shift slightly.

## Idle Properties

```ts
hasIce: false       // Ice was strained out
iceType: undefined
hasFoam: true       // Signature crema foam layer
isCarbonated: false
```
