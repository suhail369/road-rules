# Style guide

First version (2026-12-22) followed the [Google Classroom page](https://edu.google.com/intl/ALL_in/workspace-for-education/products/classroom/) closely. The user then asked for an identity of its own. What stays from the reference: large friendly headings, picture-topped cards, plain layout, calm motion. Everything below is ours.

## Idea: the page is a road

- **The hero is the road ahead**, seen from behind your car. It is built from the region's own facts: side of the road, colour of the centre line, three real signs, driver on the usual side. The landscape is invented and shows no real place.
- **Facts and topics are asphalt.** The four topics are four lanes with broken lines between them.
- **Section headings run on into a broken line.** The page ends on a road too.
- **Buttons are built like sign plates:** solid face, thin line just inside the edge.

## Colour

| Name | Value | Use |
|---|---|---|
| `--you` | `#7627bb` | You: your car, what you picked, what you can press |
| `--ink` | `#17191e` | Text, plate lines |
| `--asphalt`, `--asphalt-2` | `#22252b`, `#353a43` | Header, facts, topics, footer |
| `--page`, `--tile` | `#edf0ef`, `#ffffff` | Page, cards |
| `--paint` | `#f7f6ef` | Road paint in the interface |
| `--sky` | one per region | Hero sky, and paler behind signs on cards |

Purple is on no road sign or line in the six regions, so the interface is never mistaken for a sign. This also returns to the rule in Build Spec v2, section 7. Skies carry no rule meaning. Yellow is used for the small fact icons on asphalt only.

## Type

- **Anek** (Ek Type, SIL Open Font Licence 1.1), self-hosted, for everything the site says. It covers Latin and Devanagari. English headings use its wide cut, like road lettering. Hindi headings have looser lines because vowel signs sit above and below.
- **Google Sans** is used only for lettering on signs and roads, which was fitted with it.
- The Hindi font is only downloaded when Hindi is on.

## Shape

Cards 16 px, buttons 12 px, small buttons 9 px. Text is left-aligned. Cards have a hairline and no shadow.

## Motion

| Where | What |
|---|---|
| Hero | Drives up for 3.4 seconds, stops, then moves only when the page is scrolled |
| Cards | Rise 32 px once, the first time they come into view |
| Buttons | Lift 2 px on hover |
| Roundabout | Loops, with Pause and Next step |

With `prefers-reduced-motion`, nothing moves.

## Layout

From 1200 px the words stand beside the road. Below that they come first and the road follows. `tests/e2e/hero.spec.ts` checks that no road sign sits under words.
