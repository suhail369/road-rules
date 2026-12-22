# World Road Rules

A picture-led guide to road signs, street lines, painted symbols and core traffic rules, in English and Hindi. All six regions are built: India, the United States, Australia, Singapore, Continental Europe and Malaysia. The Core rules page of each region starts with Point and learn: a street to explore, with a question for each numbered object.

A learning guide, not legal advice.

## Run it

Needs Node 20.19 or newer (`.nvmrc` says 22).

| Command | What it does |
|---|---|
| `npm install` | Install |
| `npm run dev` | Start locally |
| `npm run build` | Type-check, validate content, build to `dist/` |
| `npm run validate` | Check all content and rewrite the results section of `docs/CONTENT_REPORT.md` |
| `npm test` | Unit tests |
| `npm run test:e2e` | Build, then browser and accessibility tests |
| `npx playwright test -c playwright.shots.ts` | Review screenshots of the last build, in `screenshots/`. Put `REGION=singapore,malaysia` in front for other regions (default is India), and `PAIRS=india/us,europe/malaysia` for comparisons |

`dist/` is a static site. The host must serve `index.html` for unknown paths such as `/india/lines`.

## Where things are

- `src/content/schema.ts`: content and drawing specs. Start here.
- `src/content/author.ts`: short forms used to write cards.
- `src/content/regions/<region>/`: rules and wording, English and Hindi side by side.
- `src/content/scenes/<region>.ts`: the street and questions of Point and learn. Every question names the card it rests on. Positions are written for left traffic; `kit("right")` moves them, and nothing is flipped.
- `src/render/`: SVG drawing. Colours and line sizes come from `src/render/tokens/<region>.ts`.
- `src/features/`: pages, cards, audio, language and detail switches.
- `docs/`: sources, decisions, conflicts, style guide.

## Add a region

1. Add its drawing colours and sizes in `src/render/tokens/<region>.ts`.
2. Write `src/content/regions/<region>/` using Singapore as the model.
3. Write `src/content/scenes/<region>.ts` with 6 to 10 questions.
4. Add its `load` line in `src/content/registry.ts`, and its name to the loops in `tests/`.

Vite allows one preview server per project. To run browser tests and screenshots at the same time, start `npx vite preview --port 4173 --strictPort` yourself and put `SERVER=running` in front of each command.

## Font

[Google Sans](https://fonts.google.com/specimen/Google+Sans), SIL Open Font Licence 1.1, self-hosted from `@fontsource-variable/google-sans`. The app makes no outside network requests.
