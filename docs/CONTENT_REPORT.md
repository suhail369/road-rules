# Content report

Phase 0 seed (2026-12-21). From Phase 1 on, `npm run validate` regenerates the validator sections of this file (errors, warnings, verified vs needs_review counts per region × tab). The **Source conflicts** log below is kept by hand and appended to in every phase.

## Validator results

_Written by `npm run validate`. Do not edit this section by hand._

### Errors (0)

None.

### Warnings (0)

None.

### Topics only one region lacks (9)

Reasons are in the "what was left out" tables below.

- europe: uncontrolled_intersection_give_way
- india: bicycle_helmets
- malaysia: one_way_sign
- singapore: no_u_turn_sign
- singapore: railway_crossing_sign
- singapore: roundabout_ahead_sign
- singapore: solid_broken_combination
- singapore: speed_hump_sign
- us: priority_to_right

### Review status

| Region | Tab | Verified | Being checked | Hindi not yet reviewed |
|---|---|---|---|---|
| india | signs | 0 | 36 | 36 |
| india | lines | 19 | 0 | 19 |
| india | symbols | 17 | 0 | 17 |
| india | rules | 39 | 3 | 42 |
| us | signs | 38 | 0 | 38 |
| us | lines | 13 | 0 | 13 |
| us | symbols | 16 | 0 | 16 |
| us | rules | 22 | 0 | 22 |
| australia | signs | 33 | 2 | 35 |
| australia | lines | 11 | 0 | 11 |
| australia | symbols | 12 | 0 | 12 |
| australia | rules | 21 | 0 | 21 |
| singapore | signs | 26 | 2 | 28 |
| singapore | lines | 14 | 0 | 14 |
| singapore | symbols | 13 | 3 | 16 |
| singapore | rules | 16 | 2 | 18 |
| europe | signs | 54 | 0 | 54 |
| europe | lines | 13 | 0 | 13 |
| europe | symbols | 12 | 0 | 12 |
| europe | rules | 21 | 0 | 21 |
| malaysia | signs | 31 | 1 | 32 |
| malaysia | lines | 13 | 0 | 13 |
| malaysia | symbols | 18 | 0 | 18 |
| malaysia | rules | 13 | 3 | 16 |

## Source conflicts (spec vs primary source, or primary vs primary)

Rule: when a primary source contradicts the spec, the source wins. Details and evidence in [SPEC_REVIEW.md](SPEC_REVIEW.md); source keys in [SOURCES.md](SOURCES.md).

| # | Region | Spec / other claim | What the source says | Source keys | Resolution |
|---|---|---|---|---|---|
| C1 | EUR | Convention on Road Signs and Signals "1968, as amended" | Replaced in full on 12 Nov 2026 (all parties except Chile, Netherlands) | EU-CN170-2026, EU-CN682-2025 | Done. The 2026 text was read (EU-FI-HE20) and the cards use its new codes. |
| C2 | EUR | Sweden, Poland, Greece use amber-ground warning triangles | Poland and Finland confirmed from official pictures. Sweden and Greece not confirmed | EU-PL-2310, EU-FI-HE20, EU-SE-VMF | The card names Poland and Finland only and says others are not confirmed. |
| C3 | EUR | No zigzags (implied by "UK zigzags out of scope") | Convention/Protocol has a **yellow** no-parking zigzag (often at bus stops); no white crossing zigzag | EU-VCRSS-2006 | Added as one card: white in Germany, yellow in Switzerland. |
| C4 | SG | Warning signs are red-bordered triangles | Some are rectangular plates; work-zone warnings are orange diamonds | SG-TP-BTT | Grammar heading: "Most warning signs are red triangles". |
| C5 | SG | (Example item) single yellow zigzag — no mention of pick-up/drop-off | Immediate pick-up/drop-off allowed | SG-TP-BTT §53(f), SG-OM-DRIVE | Add exception to the item. |
| C6 | SG | Double yellow kerb lines "no parking at any time" | True, but immediate pick-up/drop-off is still allowed; not a no-stopping line | SG-OM-DRIVE, SG-SSO-R20 | Wording must not say "no stopping". |
| C7 | SG | OneMotoring Parking URL in example item | Page moved to `/home/owning/ongoing-car-costs/parking.html` (old URL redirects) | SG-OM-PARK | Use new URL. |
| C8 | US | Warning signs are black-on-yellow diamonds | School/school-bus warnings must be fluorescent yellow-green; pedestrian/bicycle may be | US-TMUTCD25 2C.02 | Add a second warning colour token. |
| C9 | US | "Railroad" crossing signs | 11th Ed. terminology is "Grade Crossing" | US-TMUTCD25 | Use "Grade crossing" in Full mode; "railway crossing" fine in Simple. |
| C10 | US | (primary vs primary) CA Driver Handbook: single solid yellow marks a two-way centre | MUTCD Standard: single solid yellow shall not be used as a centre line on two-way roads | US-CA-DH vs US-TMUTCD25 3B.01 | Follow MUTCD; don't teach "single yellow = centre line". |
| C11 | US | Emergency vehicles: pull to the right | FL law: "closest edge of the curb" | US-FL-316126 | Simple text: "pull to the side, usually the right, and stop". |
| C12 | IN | IRC:99-2018 (no revision tag) | It is the First Revision | IN-IRC99 | Fix citation. |
| C13 | IN | Yellow = continuous centre/barrier lines | White continuous lines are also non-crossable; yellow centre lines on 3–4-lane undivided roads | IN-IRC35 Table A.1, Table 4.3; IN-MVDR2017 6(4) | Teach "solid line of either colour: don't cross". |
| C14 | IN | (primary internal) IRC:35 §2.6.2 vs Table A.1 colours; §11.4.2 zigzag numbering vs Table A.3 | Inconsistent within the code | IN-IRC35 | Prefer Annexure tables; flag in item notes. |
| C15 | IN | Black-and-yellow hazard markings on kerbs | Black-and-yellow is for obstructions in the road; kerbs are black-and-white | IN-IRC35 §14.2.1–14.2.4 | Fix content. |
| C16 | IN | Yellow box junctions "where used" | National standard and regulation | IN-IRC35 §9.1.11, IN-MVDR2017 22(1)(viii) | Include for India. |
| C17 | IN | Pedestrians look right first | Official sources conflict (Goa SCERT right-first; Kolkata Traffic Police left-first) | see india research | `needs_review`; decision needed. |
| C18 | MY | ATJ 2A/85, 2B/85, 2D/85 | Superseded by Pindaan 2019 editions | MY-ATJ2A, MY-ATJ2B, MY-ATJ2D | Cite 2019 editions. |
| C19 | MY | Guide signs green on toll expressways | Green on roads managed by Lembaga Lebuhraya Malaysia | MY-ATJ2B §1C.3.2 | Fix wording. |
| C20 | MY | (Brief assumption) yellow centre lines | Centre lines, incl. double, are white | MY-ATJ2D Table 3.1 | Line-colour card per ATJ 2D. |
| C21 | MY | Stop / give way wording | Stop = "BERHENTI" only; give way = triangle with optional "BERI LALUAN" plate | MY-ATJ2A, MY-ATJ2B | Draw accordingly. |
| C22 | MY | Animal signs (tapir suggested in brief) | Cattle, horse with rider, deer, elephant; no tapir | MY-ATJ2A | Use drawn animals only. |
| C23 | AU | School zones 40 km/h (common assumption) | Limit is whatever the sign shows; SA "when children present" | AU-ARR r23 | `Local Rules Vary`. |
| C24 | AU | U-turns at lights banned unless signed (national) | Victoria: allowed unless a No U-turn sign | AU-VIC-RR r40 | `Local Rules Vary`. |
| C25 | AU | Double solid centre lines: never cross | NSW handbook allows crossing to enter/leave the road; model and Vic rules don't | AU-NSW-RUH vs AU-VIC-RR | `Local Rules Vary`; check NSW statute. |
| C26 | AU | Road-works signs orange | Not confirmed from free sources | AU-QLD-MUTCD3 | Settled in Phase 2: see C41. |
| C27 | IN | Helmets required for rider and passenger (treated as `✔` in the Phase 0 inventory) | Reg 5(9) applies only "wherever provided by or under the law"; the 2019 Act's s.44 is not in the S.O. 3110(E) commencement list | IN-MVDR2017 5(9), IN-SO3110 | Card is `needs_review` until the start date is confirmed. |
| C28 | IN | One yellow kerb line = no parking at certain hours | IRC:35 §13.2.2 says certain hours; reg 22(2)(j) bans parking at a continuous yellow line and mentions no hours | IN-IRC35, IN-MVDR2017 | Card states both, and says not to park if no times are shown. |
| C29 | SG | Double zigzag: no stopping at any time | True, but a driver held up by traffic is excepted | SG-SSO-R33 Schedule Part III | Shown as an exception in Full Rule Mode. |
| C30 | SG | One solid white line: never cross (true in India) | May be crossed when the road ahead is clear and safe; the ban is on parking, both sides, at all times | SG-TP-BTT §53(b) | Card teaches the Singapore rule. A strong Compare item for Phase 4. |
| C31 | SG | Flashing amber: slow down and take care | The handbook says the lights are out of order, and to give way to the right; the law only says slow down, take care, pedestrians first | SG-TP-BTT §58, SG-SSO-R33 r.11(k)(viii) | Card follows the handbook, cites both. |
| C32 | SG | Full-day bus lanes end at 8 pm (LTA 2014 brochure) | 7.30 am to 11 pm | SG-SSO-R33 r.8(1A), SG-TP-BTT §54(b) | Law wins; the brochure is not cited. |
| C33 | SG | Yellow box has a hatch of many lines | The handbook shows one X from corner to corner | SG-TP-BTT §53(k) | Drawn as a single X. |
| C34 | SG | No overtaking sign as arrows (India) | Two cars side by side | SG-TP-BTT p. 13 | Own drawing. |
| C35 | SG | Bus lanes are part-day or full-day | A third type, the bus-only lane (red line, all times), was added on 20 April 2026. The handbook, dated 2 January 2026, does not have it | SG-SSO-R33 r.7(11AA), r.8(1B) | Added as its own card. |
| C36 | MY | At junctions with no signs, give way to the right | ATJ 2B's text is garbled at this point ("which is on his left"), and the Road Traffic Rules 1959 could not be opened | MY-ATJ2B §2.2 | Card tells drivers to slow down and look both ways, names no side, and shows "Being checked". |
| C37 | MY | Look-first and roundabout direction unverified (Phase 0) | Right, left, right again; clockwise arrows | MY-MOE-SPI3 p. 38; MY-ATJ2A WD 31; MY-ATJ2D Fig. 3.13 | Both now confirmed and shown. |
| C38 | MY | One kind of zebra crossing | White: drivers must stop. Yellow (with lights): whoever arrives first goes first | MY-MKN-JPJ; MY-ATJ2D §3.3.2.3 | Two cards, plus a rule card comparing them. |
| C39 | MY | Give way line is a double row (Singapore) | One row, 200 mm wide | MY-ATJ2D §3.3.2.2 | Drawn as one row, also in the junction picture. |
| C40 | MY | Do not enter the yellow box unless the exit is clear | The manual only bans "parking or waiting" | MY-ATJ2D §3.3.3.8 | Card bans waiting and parking, and advises checking for room first. |
| C41 | AU | Road works signs orange, or yellow (C26) | Both. The NSW handbook shows workers and controllers on orange boards, and ROADWORK AHEAD on yellow | AU-NSW-RUH pp. 171–172 | Both drawn, with a note that other states may differ. |
| C42 | AU | Hook turns: Victoria, mainly central Melbourne (spec) | The rules only say "where signed". The place was found in secondary sources only | AU-ARR r. 34; AU-VIC-RR r. 34 | Card says "where the sign is shown" and names no city. |
| C43 | AU | Crossing warnings are plain yellow | The NSW handbook shows crossing and children signs in yellow-green | AU-NSW-RUH pp. 116, 168 | Drawn yellow-green, as their own group. |
| C44 | AU | Pedestrians look right first | A national education guide says right, left, right. A search snippet says South Australia teaches left first; the page could not be opened | AU-RSERGA | Card teaches right first. South Australia is still open. |
| C45 | AU | Emergency vehicles: one rule | Moving ones: national rule. Stopped ones: 40 km/h in Victoria; in NSW it depends on the speed limit | AU-ARR rr. 78–79; AU-VIC-RR r. 79A; AU-NSW-RUH p. 179 | Two cards; the second is marked `Local Rules Vary`. |
| C46 | US | Turning on a red arrow is allowed after stopping (Phase 0 note) | That is Texas text only. The national manual, California and New York say do not turn on a red arrow unless a sign allows it | US-MUTCD11 s. 4A.03; US-CA-DH; US-NY-DM4; US-TMUTCD25 s. 4A.03 | Card says do not turn; Texas is named in `Local Rules Vary`. |
| C47 | US | A single solid yellow line marks the centre of a two-way road (California handbook) | The national manual does not allow a single solid yellow centre line | US-MUTCD11 s. 3B.01 par. 05; US-CA-DH | No such card. Solid yellow is shown only as a double line, beside a broken line, or as a left edge line. |
| C48 | US | A solid lane line means do not cross | One solid white line only discourages crossing. Two solid white lines prohibit it | US-MUTCD11 s. 3B.06 | Two separate cards. |
| C49 | US | Camera signs unverified (Phase 0) | The national manual has them. Texas kept the section title and deleted the text | US-MUTCD11 s. 2B.69, Figure 2B-32 | Both cards verified and marked `Local Rules Vary`. |
| C50 | US | Yellow box junction | The marking is white, and may be an outline, crossed lines or words | US-MUTCD11 s. 3B.26, Figure 3B-24 | Own topic, "Do not block box", drawn white. |
| C51 | US | Curb colours have fixed meanings | The national manual leaves the colours to local agencies | US-MUTCD11 s. 3B.18; US-CA-DH | One card, labelled as California's. |
| C52 | EUR | White lines; "no yellow" implied for normal use | The treaty allows white or yellow. Switzerland paints crossings, bicycle lanes and bus lanes yellow; Norway uses yellow between opposite directions | EU-FI-HE20 Art. 29(2); EU-CH-SSV Art. 74a, 74b, 77; EU-NO-SKILT § 21(3) | White is drawn as the usual colour, with a Swiss yellow crossing card and notes. |
| C53 | EUR | Turning on red not mentioned | Not allowed on a red light alone. Germany lets drivers turn right after stopping where a green-arrow plate is fixed | EU-FI-HE20 Art. 23; EU-DE-STVO § 37(2) no. 1 | One card, with the German exception. |
| C54 | EUR | Cars in the roundabout go first | Only where a give way or stop sign stands with the roundabout sign; always in Sweden | EU-FI-HE20 D-03.1; EU-DE-STVO § 8(1a); EU-SE-TRF 3 kap 22 § | The card says so and has a Local Rules Vary note. |
| C55 | IN | Horn card named silence zones only | Also no horn in residential areas, or continuously; air horns are for emergency vehicles | IN-MVDR2017 23(4) | Card corrected. |
| C56 | IN | Helmet card rested on the 2019 Act | The 1988 Act, s.129, already requires helmets; s.44 of the 2019 Act is not in the list of sections started on 1 September 2019 | IN-MVA1988 s.129, IN-SO3110 | Card cites the 1988 Act. The age of four stays "Being checked". 40 km/h child limit added. |
| C57 | IN | S.O. 1522(E) speed limits | Cancelled by the Madras High Court in August 2021; news reports say the Supreme Court set that aside in 2024. The orders were not read | IN-SO1522 | `needs_review`. |
| C58 | IN | School and road-works signs on white | A trade article says the 2022 code changed the background of both | IRC:67-2022 not read | `needs_review`, with its own note. |
| C59 | IN | Centre line of a vulnerable stretch drawn as a white zigzag | The centre zigzag is yellow; only the edges are white | IRC:35-2015 Fig 11.5, Table A.3 | Drawing and text corrected. |
| C60 | IN | No-parking lines drawn beside a plain kerb | The kerb is painted yellow along the same length; the zigzag has a short bar at each end | IRC:35-2015 §13.2.1, Figs 13.3 to 13.6 | Four cards corrected. |
| C61 | IN | Speed hump drawn as a check pattern with loose triangles | In each lane, two triangles come first, then a block of checks, turned round for the other direction | IRC:35-2015 Fig 11.1 | Redrawn. |
| C62 | IN, MY | Painted island filled with slanted stripes, cars on both sides going the same way | V stripes are used where traffic on both sides goes the same way; slanted stripes where it goes opposite ways | IRC:35-2015 §7.2.5, Table A.3; ATJ 2D/85 | Redrawn. Singapore keeps slanted stripes, with cars in opposite directions. |
| C63 | IN, EU | Deflection arrow drawn as two short arrows in the lane | One long arrow in the centre line | IRC:35-2015 Figs 8.2 and 8.3 (AM17) | Redrawn. |
| C64 | IN | Give-way marking on the left half only | One thin broken line carries on across the other half; the triangle has a thick top | IRC:35-2015 §6.2.3, Fig 6.2 | Corrected on two cards. |
| C65 | MY | Yellow bars drawn across the whole road | Only across the half that approaches the danger | ATJ 2D/85 Fig 3.18 | Corrected. |
| C66 | US | Hump chevrons drawn over the whole hump | The mark covers the half of the hump that drivers climb | MUTCD 11th ed. Fig 3B-26 | Corrected. |
| C67 | EU | Kerbside yellow line runs off the picture; yellow crossing had stop lines | Short bar at each end; no stop line, but a yellow line along the edge before the crossing | EU-CH-SSV Annex 2, 6.17, 6.18, 6.25 | Corrected. |
| C68 | AU | The number 40 in a small square | A block as wide as the lane, between the dragon's teeth | AU-NSW-RUH | Corrected. |

## Coverage at end of Phase 0

From [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md) (85 master concepts per region):

| Region | ✔ | ✔* | ? | — |
|---|---|---|---|---|
| IN | 41 | 13 | 14 | 17 |
| US | 70 | 0 | 3 | 12 |
| AU | 59 | 0 | 13 | 13 |
| SG | 61 | 0 | 11 | 13 |
| EUR | 47 | 12 | 11 | 15 |
| MY | 49 | 0 | 24 | 12 |

US `✔` cells for signs and markings rest on the Texas MUTCD as a proxy for the national MUTCD (FHWA unreachable).

## Singapore: what was left out, and why

| Item | Reason |
|---|---|
| Painted STOP, GIVE WAY, SCHOOL and KEEP CLEAR | Not found in a primary source |
| Hospital and fuel signs, crossbuck, "no U-turn" sign, coloured kerbs, solid line beside broken line | Not found. U-turns are banned unless a sign allows them, so there is a "U-turn allowed" card instead |
| Red bars across the lane (no parking between start and end) | Confirmed in R 20 r. 22(k) and the R 33 Schedule, but the picture could not be opened. Can be added if wanted |
| Pictures for the speed camera sign and the disabled drivers' parking lot | The words are confirmed, the design was not seen, so the cards show the neutral outline |

Page numbers for the Basic Theory handbook are the printed ones; the PDF's own count is one higher.

## Malaysia: what was left out, and why

| Item | Reason |
|---|---|
| One-way, bus lane, hospital, fuel and red light camera signs | Not found in the manuals that could be opened. Hospital and fuel are probably in ATJ 2E, which could not |
| Double yellow lines, yellow zigzag lines, merge arrow, painted STOP and SCHOOL | Not found in ATJ 2D |
| Flashing amber | The Traffic Signals Rules 1959 could not be opened |
| Picture for the road works sign | The colour (orange) is confirmed; the pictures are in ATJ 2C, which could not be opened |

Page numbers for the three manuals are the printed ones. The Act was read as at 1 February 2013.

## Australia: what was left out, and why

| Item | Reason |
|---|---|
| Hospital, fuel and brown tourist signs, and a full guide sign colour list | No official picture was seen. The guide card shows only the freeway and visitor information signs that were |
| Horn prohibited sign, yellow box junction | None found. Horn use is limited by a rule, not a sign; KEEP CLEAR does the job of the box |
| Painted STOP, SLOW and SCHOOL, speed hump marking, merge arrow | Probably in AS 1742.2, which has to be bought. Not found in free sources |
| Pictures for the red-light camera and speed camera signs | NSW confirms the signs, the design was not seen, so the cards show the neutral outline |
| Tram lanes and tram stops, truck lanes, "give way to buses" sign | In the rules, but not among the topics asked for. Can be added if wanted |

Page numbers for the model rules and the NSW handbook are the printed ones; the handbook PDF's own count is two higher. The model rules were read as at 9 June 2023.

## United States: what was left out, and why

| Item | Reason |
|---|---|
| Changes made by Revision 1 of the national manual (December 2025) | Not read. The federal site did not answer and the archived copies could not be downloaded. The cards rest on the 11th Edition of December 2023 |
| Horn prohibited sign, priority road sign, painted STOP and SLOW as own cards | No such sign or no clear national use was found, or the topic is covered by the sign card |
| Single and double kerbside parking lines, zigzags | Not used. Painted curbs and signs do this job |
| Priority to the right as a general rule | Only a tie-break when two cars arrive together; covered by the "no signs" and all-way stop cards |
| Single solid yellow centre line | The national manual does not allow it (C47) |
| Rules of states other than Florida, California, New York and one Texas point | Not read. Cards name the state they come from |

Page and figure numbers are those printed in the manual. Three tables of the Insurance Institute for Highway Safety are quoted by name for state counts; they are secondary and never the only source of a card.

## Continental Europe: what was left out, and why

| Item | Reason |
|---|---|
| Rules of countries other than Germany, Sweden, Switzerland, Norway, Poland, Finland and France | Not read. Cards name the country they come from |
| Yellow box junction, all-way stop, painted SLOW and SCHOOL | No basis in the treaty or in the national texts read |
| School zones as a rule, school zone sign | No shared European rule. The children warning sign covers it |
| Camera signs | Poland has one (D-51). No shared design, so left out |
| Bus priority box, carpool, transit and motorcycle lanes, hook turn | Not used, or no source found |
| Painted speed hump marking | No shared design. The warning sign is included |
| Colours of guide signs in every country | Only Switzerland, Sweden, Germany, Norway and Poland are named on the card |
| Lights for one lane, road tunnels, bus lane sign | In the treaty, but not among the topics asked for. Can be added if wanted |

The Netherlands and Chile did not accept the 2026 treaty text. The copy of the Convention on Road Traffic that was read has the amendments up to 1993 only.

## Other topics only one region lacks

Compared with the Phase 0 inventory after Continental Europe was added. The sources were not searched again.

| Region | Topics | Reason |
|---|---|---|
| Australia | horn prohibited, painted SLOW, speed hump marking, yellow box | Not found; see the Australia table |
| Continental Europe | "no signs" junction as a tie-break | The rule there is priority to the right; see that card |
| United States | single kerbside parking line, priority to the right | Not used there; see the United States table |
| India | bicycle helmets, school zone sign, speed camera sign | No rule or design found in Phase 0. School speed is covered by the school rule card |
| Singapore | school zones rule | Covered by the school zone sign card |
| Singapore | yellow bars, coloured and hazard kerbs, give way triangle, painted speed number and KEEP CLEAR, solid beside broken line, no U-turn, railway crossing sign | Not found, or not used there; see the Singapore table |

## Phase 5: QA result (2026-12-22)

| Check | Result |
|---|---|
| Validator | 0 errors, 0 warnings |
| axe on every region and tab | No serious or critical violations |
| Every card on every region and tab | Has a drawing, a description of it, and source links. Cards not confirmed show "Being checked" |
| Keyboard | Point and learn works with keys alone. Tab order on three pages: focus always visible and never covered |
| Reduced motion | No animation runs |
| Network | No outside requests |
| Text at 200% | No cut or overlapping text, English and Hindi |
| Screenshots | All 24 region and tab pages looked at by eye at 1280 px (English, Simple) and 375 px (Hindi, Full rule). No mirrored text or arrows |
| Source links | 83 checked. 79 answered. 4 refused an automated check (gao.gov, one tmr.qld.gov.au file, two sso.agc.gov.sg pages) and need opening by hand |

Found and fixed:
- Words painted along a line (NO PARKING, KEEP CLEAR) were not marked as English, so a Hindi screen reader voice would misread them.
- A long German law title ran past its box at 200% text size.
- "Read the road in United States" lacked "the".
- 23 cited pages were missing from `SOURCES.md`. The list is now generated.
- Florida and New York source links pointed at addresses that redirect.

Not tested:
- A real screen reader. The list view, names and languages were checked by automated tests only.
- Browsers other than Chromium.
- The Hindi wording, which still needs a fluent reader.
