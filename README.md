# World Road Rules

A picture-led guide to road signs, street lines, painted symbols and core traffic rules, in English and Hindi. All six regions are built: India, the United States, Australia, Singapore, Continental Europe and Malaysia. The Core rules page of each region starts with Point and learn: a street to explore, with a question for each numbered object.

A learning guide, not legal advice.

## Run it

Needs Node 20.19 or newer (`.nvmrc` says 22).

| Command | What it does |
|---|---|
| `npm install` | Install |
| `npm run dev` | Start locally |
| `npm run build` | Type-check, validate content, build to `dist/`, write the ready-made pages |
| `npm run validate` | Check all content, then rewrite the generated sections of three files in `docs/` (see [Where the sources are](#where-the-sources-are)) |
| `npm test` | Unit tests |
| `npm run test:e2e` | Build, then browser and accessibility tests |
| `npx playwright test -c playwright.shots.ts` | Review screenshots of the last build, in `screenshots/`. Put `REGION=singapore,malaysia` in front for other regions (default is India), and `PAIRS=india/us,europe/malaysia` for comparisons |

`dist/` is a static site. The host must:

- serve `/india/lines` from `india/lines.html` (most static hosts do), so that readers get the ready-made page;
- serve `index.html` for paths that have no file, such as `/compare/india/us/signs`;
- compress text files, and let browsers keep `/assets/` for a year, since those names change with their content.

## Where things are

- `src/content/schema.ts`: content and drawing specs. Start here.
- `src/content/author.ts`: short forms used to write cards.
- `src/content/regions/<region>/`: rules and wording, English and Hindi side by side.
- `src/content/scenes/<region>.ts`: the street and questions of Point and learn. Every question names the card it rests on. Positions are written for left traffic; `kit("right")` moves them, and nothing is flipped.
- `src/render/`: SVG drawing. Colours and line sizes come from `src/render/tokens/<region>.ts`.
- `scripts/prerender.tsx`: writes the ready-made pages after a build. A page must draw the same there as in the browser, so read screen size, saved settings and the like in effects, not while drawing.
- `src/features/`: pages, cards, audio, language and detail switches.
- `docs/`: sources, decisions, conflicts, style guide.

## Add or edit a card

1. Open `src/content/regions/<region>/` and pick the file for the tab: `signs.ts`, `lines.ts`, `symbols.ts` or `rules.ts`.
2. Copy a card like the one you need. Every text is a pair: `["English", "हिन्दी"]`.

   | Field | Meaning |
   |---|---|
   | `slug` | Unique name in this tab. It becomes part of the card's id |
   | `concept` | Topic name. Cards of two regions with the same topic are matched on the Compare page. Left out, it is the slug with underscores |
   | `title`, `tag` | Heading, and the colour and pattern in a few words |
   | `simple` | Simple text: at most 2 sentences and 30 words |
   | `rule`, `except`, `timing`, `scope` | Full rule text. Only `rule` is required |
   | `vary` | Fill in when local rules differ. It turns on the "local rules vary" note |
   | `visual`, `alt` | The drawing (types in `schema.ts`) and what it shows, in words |
   | `grammar` | Signs only: shape and colour group, one of those in the region's `index.ts` |
   | `src` | `[src("key", "section you read")]`. Keys are in the region's `helpers.ts` |
   | `review` | Say what is not confirmed. The card then shows "Being checked" |

3. For a new source, add it to `helpers.ts` with its title, publisher, edition, link and the date you read it. Leave out what you could not confirm; never guess an edition or section.
4. Run `npm run validate`, then `npm test`. Errors, such as a missing source or a colour the region does not have, stop the build. Warnings, such as missing Hindi or long Simple text, do not, but keep them at zero.
5. Look at the card at phone and desktop width. Never mirror a drawing: write it for the side of the road the region uses.

If the spec and a primary source disagree, the source wins. Log it in `docs/CONTENT_REPORT.md` under "Source conflicts".

## Where the sources are

- On each card, under Full rule, and at the foot of each region page.
- `docs/SOURCES.md`: every cited source with its link, then the research register.
- `docs/CONTENT_INVENTORY.md`: which region has which card.
- `docs/CONTENT_REPORT.md`: validator results, conflicts between sources, what was left out and why, and the QA result.

`npm run validate` writes "Cited in the app", "Cards in the app" and "Validator results" in these files. Do not edit those sections by hand; the rest is written by people.

## Add a region

1. Add its drawing colours and sizes in `src/render/tokens/<region>.ts`.
2. Write `src/content/regions/<region>/` using Singapore as the model.
3. Write `src/content/scenes/<region>.ts` with 6 to 10 questions.
4. Add its `load` line in `src/content/registry.ts`, and its name to the loops in `tests/`.

Vite allows one preview server per project. To run browser tests and screenshots at the same time, start `npx vite preview --port 4173 --strictPort` yourself and put `SERVER=running` in front of each command.

## Font

[Google Sans](https://fonts.google.com/specimen/Google+Sans), SIL Open Font Licence 1.1, self-hosted from `@fontsource-variable/google-sans`. The app makes no outside network requests.
