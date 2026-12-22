# Decisions that change Build Spec v2

This file overrides the spec where they differ.

## Decided by the user (2026-12-22)

### D1. India is the default region
- A first visit to `/` opens `/india/signs`.
- After that, the last region used (saved in `localStorage`) wins, as the spec already says. A region in the URL always wins over both.
- India comes first in the region selector.

### D2. Hindi language option
This replaces "UI translation" in the spec's out-of-scope list (Section 1).

How it will work (implementation defaults, open to change):
- An English / हिन्दी switch in the header, available in every region. English is the starting language.
- State lives in the URL as `?lang=hi` and is remembered in `localStorage`, like `?mode=full`.
- Hindi covers the interface, card text (Simple and Full), picture descriptions, group headings, quiz text and the disclaimer. Source titles stay in their original language.
- **Sign faces do not change with the language switch.** They show what the real sign shows. A Hindi card explains the sign's words in Hindi.
- `<html lang>` follows the switch. Text in another language keeps its own `lang` attribute.

What it changes in the build:
- **Schema:** every text field shown to users holds `{ en, hi }`. Each item gets a separate Hindi review status, because a verified rule can still have an unchecked translation.
- **Validator:** a missing Hindi text is a warning and the card falls back to English with a visible note. The English 30-word and banned-word checks do not carry over; Hindi needs its own word list.
- **Audio:** Listen uses the best voice on the device. English uses "Karen" where the device has it (the user chose it on 2026-12-22), otherwise a clear voice with the region's accent. Joke voices come last, and online voices just before them, because they send the text away. Hindi uses an `hi-IN` voice, then any `hi-*` voice. The button always shows if the browser can speak. If there is no Hindi voice, the card says how to add one; Hindi is never read with an English voice.
- **Font:** Devanagari from system fonts, or a self-hosted open-licence font.
- **Layout:** Hindi must be included in the 320 px, 200% zoom, axe and screenshot checks.

Accuracy: Hindi text will be drafted by Claude. A fluent Hindi reader should check it before it counts as reviewed, because a small wording slip can change a road rule.

### D3. India replaces Singapore as the Phase 1 pilot
Singapore moves to Phase 2. This settles Q1 below.

### D4. Look and motion follow the Google Classroom page
See [STYLE_GUIDE.md](STYLE_GUIDE.md). This replaces the rule in section 7 of the spec that the accent must not be a road-sign colour: the accent is now blue. No Google logos, artwork or wording are used.

### D5. Singapore is the first Phase 2 region
Go-ahead given 2026-12-22. Work stops for review after it.

Choices made while building it (open to change):
- **Region-only cards** the sources clearly support: Silver Zone, Friendly Streets, U-turn allowed, no turning, let buses out, three kinds of bus lane, green B bus signal, right-turn arrows, U-turn rule, ERP road marking, red road near schools, triangles along the edges.
- **Signs count as verified** where the handbook page shows the design. India's stay "being checked" because their pictures come from an older code.
- **Missing-concept warnings** in the validator start at three built regions. With two, every normal difference would be reported.
- **Shared heading:** "speed breakers" became "road bumps" in English, since Singapore does not use the Indian term. The Hindi is unchanged.
- Each region now lists only the colours it uses; the validator rejects a drawing that names any other.

### D6. Malaysia is the second Phase 2 region
Go-ahead given 2026-12-22. Work stops for review after it.

Choices made while building it (open to change):
- **Region-only cards** the sources clearly support: left turn on red sign, keep-left board, motorcycle lane and red waiting box, roundabout and hump signs, arrowhead boards, slow down board, AWAS board, disabled parking sign, yellow crossing, KERETAPI marking, AWAS and PERLAHAN on the road, emergency lane.
- **White and yellow crossings are separate cards**, because who goes first differs.
- **Topics only one region lacks** are now a list in the content report, not warnings: nearly all are real differences. The list is meant to be read by a person after each region.
- Archived copies of the road works department manuals are linked, because the original host no longer answers.

### D7. Australia is the third Phase 2 region
Go-ahead given 2026-12-22. Work stops for review after it.

Choices made while building it (open to change):
- **The national model rules are the base.** Each state passes its own version, so cards add a "Local rules vary" note where Victoria, NSW, Queensland or South Australia was seen to differ. The other states and territories were not read.
- **NSW-only cards say so**: clearway line, white zigzag, dragon's teeth, school bus lights and camera signs.
- **Region-only cards** the sources clearly support: clearway sign and line, hook turn sign, shared zone sign, school crossing with flags, bicycle box, dragon's teeth, passing a stopped emergency vehicle.
- **Where hook turns are used is not stated**: "mostly central Melbourne" was found only in secondary sources.
- Designs are drawn after the pictures in the model rules and the NSW handbook, because the national standard, AS 1742, has to be bought.

### D8. The United States is the fourth Phase 2 region
Go-ahead given 2026-12-22. Work stops for review after it.

Choices made while building it (open to change):
- **Signs and lines follow the national manual** (MUTCD 11th Edition, December 2023). The whole manual was opened from an archived copy and the cited sections were read. Revision 1 (December 2025) could not be opened.
- **Behaviour rules are state law, so cards name their state.** Florida statutes are the base because they could be read in full; California and New York are added where they agree or differ. Other states were not read.
- **American words** are used on US cards: yield, crosswalk, pass, curb, gas, railroad. Shared page headings keep their spelling.
- **Region-only cards** the sources clearly support: all-way plate, wrong way, no turn on red, no standing, move over, lane ends, broken white lane line, two solid white lines, centre left-turn lane, do not block box, shared lane, bicycle box, left turn yield, flashing red light, stopped emergency vehicles.
- **Drawings for right-hand traffic** are laid out by position, never by flipping, so no text or sign is mirrored.

### D9. Continental Europe is the last Phase 2 region
Go-ahead given 2026-12-22. All six regions are now built. Work stops for review after it.

Choices made while building it (open to change):
- **Signs, lines and lights follow the treaty text in force since 12 November 2026** (Convention on Road Signs and Signals), read in a Finnish government bill that reprints it with its pictures. Some pictures in that copy were empty; Polish and Swiss official pictures were used for those.
- **Driving rules are national law, so cards name their country.** Germany is the base because its code could be read in full. Sweden, Switzerland, Norway, Poland and France are added where they agree or differ. Other countries were not read.
- **The treaty is a model.** Real signs differ a little from country to country, and many countries still use older pictures.
- **Region-only cards** the sources clearly support: oncoming cars first, you before oncoming cars, closed road, who may not enter, end of a limit, minimum speed, snow chains, 30 zone, yellow warning triangles, give way to the right ahead, you go first at the next junction, trams, countdown boards, motorway, town name, living street, long dashes, temporary yellow lines, blue parking lines, bicycle crossing, red and yellow together, emergency lane in a jam.
- **The "coming later" page was removed**, because every region is now built.
- **The region menu is a little wider**, so "Continental Europe (EUR)" is not cut off.

### D10. Phase 3: Point and learn
Go-ahead given 2026-12-22. Work stops for review after it.

Choices made while building it (open to change):
- **It sits at the top of Core rules**, because the spec lists it under that tab. A button on every page, "Explore a street", leads to it.
- **One crossroads per region, 8 questions each.** The junction is different where the rules are: traffic lights in India, Singapore, Malaysia and Australia, an all-way stop in the United States, no lights or signs in Europe.
- **No new facts.** Every question names a card of the same region, links to it, and shows "Being checked" or "Local rules vary" when the card does. Signs are drawn from the cards themselves.
- **"Explored" means the right answer was found.** A wrong answer gives a hint and can be tried again. Nothing is counted against anyone. Progress is kept until the page is closed or reloaded; it is not saved.
- **"Show as list" is remembered** on the device, so people who use it do not have to press it on each visit.
- **The streets are drawn close together to fit a phone.** Distances between lines, signs and crossings are not to scale, and the signs are shown flat and larger than life.

### D11. Phase 4: Compare
Go-ahead given 2026-12-22. Work stops for review after it.

Choices made while building it (open to change):
- **Its own page**, `/compare/<known>/<going to>/<topic>`, so a comparison can be shared as a link. "Compare with another place" on every region page and a link at the bottom of every page lead to it. The last destination is remembered on the device.
- **Picking the same place twice swaps the two.**
- **The short list shows only differences.** What does not change is named in one line below it.
- **Rules with a card for only one of the two are worked out from the cards.** Priority to the right is therefore not shown as European: India, Singapore, Australia and Malaysia have it too. A note says that a missing card does not always mean there is no such rule.
- **"Being checked" is carried over** to the short list for crossing on foot, warning signs and line colours.
- **Matching cards are shown one topic at a time** (signs, lines, symbols, rules), because one comparison has 52 to 65 pairs. On phones the two cards stand one above the other, each with its region's name.
- **Turning on red is a matching pair under Core rules**, not in the short list, because all six regions have a card for it.
- **Speed unit was added to the short list**, because it changes when going to or from the United States.

### D12. Phase 5: QA
Go-ahead given 2026-12-22. This is the last phase of the spec.

- **Source and card lists in `docs/` are generated by the validator**, so they cannot fall behind the cards.
- **Pages that refuse automated checks were left alone**, not worked around. They are named in `CONTENT_REPORT.md`.

### D13. Ready-made pages for speed
Asked for by the user on 2026-12-22: "Make this website performance as fast as it can be." The build writes each region page as finished HTML, so words and pictures show before the app has loaded. Hindi and Full rule versions are in `dist/ready/`. English readers no longer download the Hindi font. The Compare page has its own script file.

### Defaults applied in Phase 1
The recommended defaults were offered and not objected to, so they are in use:
- "Look first" for India teaches "look both ways", marked as being checked.
- All sign cards are marked as being checked, because their designs come from the 2012 code.
- Camera signs and red or amber arrow lights are left out: no source we could open shows that they exist or what they look like.
- The helmet card is marked as being checked: the 2017 rules point to "the law", and we could not confirm the start date of the 2019 helmet section.

## Asked earlier

### Q1. Should India replace Singapore as the Phase 1 pilot?
The spec builds Singapore first. With India as the default, the home page would have no content until India is built.
**Recommended:** build India in Phase 1 and move Singapore to Phase 2.
**Trade-off:** 13 of India's 85 concepts, all of them road signs, rest on IRC:67-2012. The current IRC:67-2022 is paywalled and was not read. Those cards will show "Being checked" until it is obtained.

### Earlier open questions, with recommended defaults
See the end of [SPEC_REVIEW.md](SPEC_REVIEW.md).

| Question | Recommended default |
|---|---|
| Europe base text | Settled: the 2026 text was found in a Finnish government bill and is used (see D9) |
| India "look first" | Teach "look both ways and keep looking"; mark as `needs_review` because official sources disagree |
| Paywalled standards | Get IRC:67-2022 first, since India is now the default; AS 1742 can wait |
| Blocked sites | User downloads them by hand when convenient; not needed to start India |
| Concept merges | Accept |

### D14. Place menu with flags, and more India rules (2026-12-22)
The user asked for a check of every India rule, for missing ones, and for a flag beside each place name.
- The place menu is our own list, not a `<select>`, because a `<select>` cannot show pictures and flag emoji do not appear on Windows. It follows the select-only combobox pattern: arrows, Home, End, letters, Enter and Escape work.
- Flags are inline drawings. Continental Europe is not a country, so it shows the flag of Europe.
- The rules tab has a new group, "Safe driving". It shows only where a region has cards in it, so only in India for now.

### D15. Road markings drawn to each place's own plates (2026-12-22)
The user asked for a check of all road markings, to make them more real, and to leave correct ones as they are.
- **Lane arrows have a style per region** (`arrow` in the region tokens), because the official shapes differ. The points are in millimetres in `src/render/LaneArrow.tsx`.
- **Zigzag lines have a style per region** (`zigzag`): separate strokes in India, one joined line in Singapore, a wide one in Continental Europe.
- **Long arrows and words are drawn shorter than on a real road**, so that they fit in the picture. Deflection arrows are drawn twice as wide as they are, so the lean can be seen.
- Zigzag lines with words show the whole wording and only a few strokes of the line.
