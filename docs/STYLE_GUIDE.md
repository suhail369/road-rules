# Style guide

Reference chosen by the user on 2026-12-22: [Google Classroom product page](https://edu.google.com/intl/ALL_in/workspace-for-education/products/classroom/).
Values below were measured on the live page at 1280 px and 375 px. We follow its look and motion. We do not use Google's logos, artwork, wording or product names, and the app must not look like a Google product.

## What the reference does

| Area | Measured on the reference |
|---|---|
| Typeface | Google Sans Flex. Headline weight 600, body 400, buttons and nav 500 |
| H1 | 80/92 px, weight 600, -0.5 px tracking (mobile 36/40) |
| Section heading | 48/56 px, weight 600, -0.5 px (mobile 28/40), centred |
| Feature heading | 28/36 px, weight 400, two-tone: dark, then green (mobile 18/28) |
| Lead text | 20/28 px; body 16/24 px |
| Text colours | `#202124` headings, `#3c4043` and `#5f6368` body |
| Accent | `#1a73e8`, hover `#185abc`, tint `#e8f0fe` |
| Second accent | Green `#1e8e3e`, tint `#ceead6` |
| Surfaces | White page, `#f8f9fa` tiles, `#dadce0` hairlines |
| Shape | Tiles 24 px, panels 28 px, buttons fully round, 48 px high, 24 px side padding |
| Shadow | None at rest. Hover: `0 1px 2px rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)` |
| Layout | White header with underlined current item, blue notice bar, centred hero, floating pill navigation, image-topped tiles, coloured rule beside open panels |

## Motion

| Where | Reference | Here |
|---|---|---|
| Buttons, links | `background-color, box-shadow, color .2s` | Same |
| Sections entering | transform `.7s cubic-bezier(.4,0,.2,1)`, opacity `.7s linear .2s`, rising 50 px | Same curve and time, 32 px rise |
| Panels opening | `grid-template-rows .2s` | Same |
| Illustration | Looping media with a pause button | Roundabout loop with Pause and Next step |

With `prefers-reduced-motion`, every transition and animation is off and the roundabout starts paused.

## How we adapt it

- **Font:** Google Sans (SIL Open Font Licence 1.1), self-hosted. One family covers Latin and Devanagari. Hindi headings get looser line height because vowel signs sit above and below the line.
- **Accent is now blue.** Build Spec v2 section 7 asked for an accent that is not a road-sign colour. The user's newer instruction to follow this colour scheme replaces that. To keep the app and the signs apart:
  - blue is only used on things you can press or that are selected, and never on a picture;
  - signs always sit on a pale tile, never on solid blue;
  - "you" in a diagram is purple `#7627bb`, a colour no Indian sign or line uses.
- **Small blue text** uses `#1967d2`, because `#1a73e8` falls below 4.5:1 on grey tiles.
- **Tile tints** (blue, green, yellow, red at their palest) only separate sections. They carry no rule meaning.
