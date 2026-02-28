# Espresso

**Genre:** Rock | **Glass:** Demitasse cup (glass type: `mug`)

## Glass

A small ceramic demitasse cup (60-90ml capacity), typically white, sitting on a
matching saucer. Preheat the cup by running hot water through it or placing it on
the espresso machine's cup warmer. A warm cup preserves crema longer.

## Ingredients

| Ingredient | Amount | Color (hex) | Density | Notes |
|---|---|---|---|---|
| Whole coffee beans | 18-20g | -- | -- | Dark roast for bold flavor; medium for more complexity. |
| Espresso (first phase) | ~15ml | `#3C1503` | 0.7 | Initial dark extraction with reddish-brown crema. |
| Espresso (second phase) | ~15ml | `#5C2A0A` | 0.65 | Lighter "blonding" phase as extraction finishes. |
| Coffee beans (garnish) | 2-3 whole | -- | -- | Placed on saucer beside the cup. |

## Tools Required

- **Burr grinder** -- Set to the finest setting. Espresso grind should feel like powdered sugar between your fingers.
- **Portafilter** -- The handled basket that holds the coffee puck. Use a double basket (18-20g dose).
- **Tamper** -- Flat-bottomed, sized to the portafilter basket (58mm standard). Used to compress grounds.
- **Espresso machine** -- Generates ~9 bars of pressure. Water temp 195-205F (90-96C).
- **Scale** -- For dosing the grounds precisely (18-20g target).

## Steps

### 1. Grind (3.0s)

Whole beans drop into the burr grinder hopper. The grinder runs, producing a very
fine powder. Grounds collect in the portafilter basket -- a heaping mound of dark,
fine coffee.

- **Visible:** grinder sprite, beans feeding in, portafilter basket below
- **Audio cue:** high-pitched grinding buzz

### 2. Dose and tamp (2.5s)

Invisible hands level off the excess grounds with a finger swipe across the basket
rim (the "Stockfleth" technique). The tamper then descends straight down with ~30 lbs
of pressure, compressing the loose grounds into a smooth, compact puck. A slight
twist at the bottom polishes the surface.

- **Visible:** portafilter with grounds, tamper pressing down
- **Visual state:** grounds compress from mound to flat, shiny puck
- **Key detail:** The puck surface must be perfectly level for even extraction

### 3. Extract -- first phase (7.0s)

The portafilter locks into the group head with a quarter-turn. After 2-3 seconds
of pre-infusion (water saturates the puck at low pressure), espresso begins to
appear. Two thin streams emerge from the spouts, dark as motor oil (`#3C1503`),
then merge into one steady flow. The stream has a reddish-brown "tiger stripe"
pattern -- alternating dark and light bands. Crema begins forming on the surface
of the liquid in the cup, a golden-tan foam.

- **Visible:** espresso machine, portafilter locked in, demitasse below, two streams
- **Liquid:** `#3C1503`, density 0.7 -- filling the cup from below
- **Key detail:** Good espresso flows like warm honey; too fast = sour, too slow = bitter
- **Real-world timing:** This represents roughly the first 15 seconds of a 25-30s pull

### 4. Extract -- second phase (4.0s)

The stream gradually lightens from dark brown to a pale, watery blond (`#5C2A0A`).
This "blonding" signals the end of desirable extraction. The flow is stopped
(invisible hands pull the cup away or the pump stops). Total shot volume: ~30ml
(a double shot). The crema on top is thick, uniform golden-brown.

- **Visible:** lighter stream, cup nearly full, crema layer visible
- **Liquid:** `#5C2A0A`, density 0.65 -- blends with first phase
- **Key detail:** Stop the shot when blonding begins to avoid bitterness
- **Real-world timing:** This represents the final 10-15 seconds

### 5. Garnish / serve (2.5s)

Two or three whole coffee beans are placed on the saucer next to the cup. A small
spoon may rest on the saucer. The cup is presented.

- **Visible:** demitasse on saucer, coffee beans on saucer, small spoon
- **Visual state:** final presentation, crema intact

## Post-Completion Idle State

A small white demitasse cup on a saucer. The espresso body is deep dark brown
(`#3C1503`). A thick layer of golden-tan crema (`#C4956A`, ~20% of cup height)
sits on top, smooth and unbroken. Whole coffee beans rest on the saucer beside
the cup. Thin steam wisps curl upward from the crema surface. Beat-reactive: cup
bounces on saucer, crema ripples gently, steam pulses.

## Idle Properties

```ts
hasIce: false
iceType: undefined
hasFoam: true        // Crema counts as foam
isCarbonated: false
```
