# Spec review — Build Spec v2 claims checked against sources

Phase 0 output, 2026-12-21. Each claim in the spec that states a fact about a region was checked against primary sources (see [SOURCES.md](SOURCES.md)). Status:

- **Confirmed** — a primary source opened in Phase 0 supports it.
- **Confirmed\*** — supported, but only by a superseded edition or a proxy source (re-check before `verified`).
- **Unverified** — no primary source found or opened. Content built on it must be `needs_review`.
- **Contradicted** — a primary source says otherwise. **The source wins**; suggested spec fix given.

Contradictions are also logged in [CONTENT_REPORT.md](CONTENT_REPORT.md).

---

## Section 0.1 — Decisions

| # | Claim | Status | Notes |
|---|---|---|---|
| 3 | Singapore as pilot: one jurisdiction, free official sources, hardest markings | **Confirmed** | Best-sourced region in Phase 0 (61 of 85 concepts `✔`). Signs, markings and signals are all in one instrument, Road Traffic (Traffic Signs) Rules (RTA1961-R33). |
| 4 | Europe: draw Vienna Convention model designs | **Needs a decision** | The Convention text was **replaced in full on 12 Nov 2026** (UN C.N.170.2026). The new text (ECE/TRANS/WP.1/2023/2/Rev.2) was not obtained. The Netherlands and Chile rejected it, so the Netherlands still uses the old text. See Q1 at the end. |

## Section 3 — Region table

| Region | Keeps | Unit | Roundabouts | Look first | Status / evidence |
|---|---|---|---|---|---|
| India | Left ✔ | km/h ✔ | Clockwise ✔ | Right **— sources conflict** | Keep left: Motor Vehicles (Driving) Regulations 2017 reg 4. Clockwise: IRC:65-2017. **Look first: Goa SCERT school material says right–left–right; Kolkata Traffic Police says left–right–left. No statute.** |
| US | Right ✔ | mph ✔ | Counter-clockwise ✔ | Left ✔ | NY Dept of Health child pedestrian guidance "left, right, left again". |
| Australia | Left ✔ | km/h ✔ | Clockwise ✔ (derived) | Right ✔ (with caveat) | Vic Road Safety Road Rules r115 (drive left of central island). Look right: road-safety education source; a search snippet says SA teaches left first (page 403, unverified). |
| Singapore | Left ✔ | km/h ✔ | Clockwise ✔ (derived) | Right ✔ | R20 r.3, r.11(3) give way to the right at roundabouts; Traffic Police kerb drill "Look Right… Look Left… Look Right Again". No source uses the word "clockwise". |
| Europe | Right ✔ | km/h ✔ | Counter-clockwise ✔ | Left **unverified** | DE StVO §2, SE Trafikförordning. No national authority guidance found saying "look left first"; it is only implied by keep-right traffic. |
| Malaysia | Left ✔ (indirect) | km/h ✔ | Clockwise ✔ (Phase 2) | Right ✔ (Phase 2) | See C37 in CONTENT_REPORT.md. Road Traffic Rules 1959 not found online. Keep-left inferred from JPJ offence list (overtaking on the left) and JKR manuals. |

**Suggested spec fix:** keep the table, but mark India / Europe / Malaysia "look first" and Malaysia roundabout direction as `needs_review` until a primary is found. For India, consider teaching "look both ways, and keep looking" with a `Local Rules Vary` note, since official sources disagree.

**Wording rule (traffic side vs steering wheel):** no source conflict; keep as written.

## Section 3.1 — Reference documents

| Region | Spec says | Status | Correction |
|---|---|---|---|
| India | IRC:67-2022 (Fourth Revision) | **Confirmed** (title/edition via IRC catalogue 2026 and IRC list dated 17.09.2026) | Text **not obtained** — paywalled; the public file with that name is a different code. |
| India | IRC:35-2015 (Second Revision) | **Confirmed** | Read in full (Feb 2019 reprint). |
| India | IRC:99-2018 *Guidelines for Traffic Calming Measures…* | **Contradicted (minor)** | It is the **(First Revision)**. |
| India | MoRTH circular 7 Jan 2019, departs from IRC:35 para 3.8.2 | **Confirmed** | Subject "Guidelines for Road/Pavement Marking". IRC:35 §3.8.2 says markings on concrete shall be yellow; the circular says use **white on concrete for all National Highway works**. Reference number OCR is uncertain; check the scan before citing it. |
| India | Motor Vehicles (Driving) Regulations 2017 — "confirm current status" | **Confirmed in force** | Notified G.S.R. 634(E), 23 June 2017; in force on publication; supersedes Rules of the Road Regulations 1989. Amended by G.S.R. 38(E) of 15 Jan 2024 (mirror wording only). |
| India | Check IRC:67 on direction-sign languages | **Confirmed\*** (IRC:67-2012 only) | 2012 edition: bilingual (regional/local + English); expressway entry/exit signs add Hindi. 2022 not read. |
| US | MUTCD 11th Edition including Revision 1 (Dec 2025) | **Confirmed** (Federal Register) | 11th Ed. dated Dec 2023, effective 18 Jan 2024. Rev. 1 dated Dec 2025, final rule effective **5 Mar 2026**. States adopt within 2 years (23 CFR 655.603). FHWA site itself unreachable. Phase 2: the whole December 2023 edition was opened from an archived copy and the cited sections read; Revision 1 was not. |
| US | 11th Ed. terminology | **Note** | 11th Ed. says "**Grade Crossing**" signs (R15-1 crossbuck, W10-1 advance warning), not "railroad crossing". The crossbuck legend still reads RAILROAD CROSSING. |
| Australia | AS 1742 series + state supplements; Australian Road Rules | **Confirmed\*** | AS 1742 paywalled. Newest national model consolidation found: **9 June 2023** (NTC site blocked; later packages unverified). Used: Vic Road Safety Road Rules 2017 v027 (current from 27 Oct 2026), Qld MUTCD Parts 1–3 (2025–26), NSW Road User Handbook (02/2026). |
| Singapore | OneMotoring "Driving rules" and "Parking" | **Confirmed, URL changed** | Parking page moved to `…/home/owning/ongoing-car-costs/parking.html`; the spec's example URL redirects. |
| Singapore | LTA *Standard Details of Road Elements* | **Confirmed** | Current listing **Revision J (Sep 2026), effective 1 Mar 2027**; Revision I (Mar 2026) applies until then. Markings: Chapter 8. Engineering drawings; meanings come from statute. |
| Singapore | RTA subsidiary legislation; RTA1961-R20 for "Demerit Points No Parking Zone" | **Confirmed** | R20 r.1A defines both zigzag zones; r.24A / r.24B are the offences. Signs and markings themselves are in **RTA1961-R33** (Road Traffic (Traffic Signs) Rules); there is no separate road-markings instrument. |
| Europe | Vienna Convention on Road Signs and Signals (1968, as amended); European Agreement (1971); Protocol on Road Markings (1973) | **Confirmed, but out of date** | Dates confirmed (UN Treaty Collection). **Missing: the 12 Nov 2026 total-replacement amendment** of the Convention and matching amendment of the European Agreement. Protocol amendments of 2025 are editorial. |
| Europe | Use red-bordered triangle on white; white markings | **Confirmed\*** (2006 text) | Convention allows triangle (white **or yellow** ground) or yellow diamond; the European Agreement requires the triangle. Protocol: markings white, with yellow allowed for zigzags and kerb restriction lines, blue for conditional parking. |
| Malaysia | ATJ 2A/85, 2B/85, 2C/85, 2D/85, 2E/87 Pindaan 2015 | **Contradicted (out of date)** | 2A, 2B and 2D are now **"Pindaan 2019"** editions (read via Internet Archive). 2C/85 full title "Temporary Signs and Work Zones Control" (a 2017 amendment is reported only by an unofficial copy). 2E/87 Pindaan 2015 confirmed as cited, not opened. |
| Malaysia | Stop sign — verify | **Confirmed** | **"BERHENTI"** only, no English. Give way = plain inverted triangle with an **optional "BERI LALUAN" plate** below. |

## Section 3.2 — Europe scope note

| Claim | Status | Evidence / fix |
|---|---|---|
| Sweden uses amber-ground warning triangles | **Unverified** | SFS 2007:90 has no images; Transportstyrelsen pages don't state the ground colour in text. |
| Finland uses amber-ground warning triangles | **Confirmed** (Traficom drawings specify only red, yellow and black for A-signs; element mapping inferred) | |
| Poland uses amber-ground warning triangles | **Unverified** | Colours are only in annex images of Dz.U. 2019 poz. 2310/2311, not machine-readable. |
| Greece uses amber-ground warning triangles | **Unverified** | Current code Law 5209/2025; annex not opened; secondary sources conflict (yellow vs orange). |
| Motorway sign colours vary by country | **Confirmed** | CH, IT, SE green motorway signs; NO blue; FR blue for routing to motorways and green for the main "pôles verts" network. DE blue unverified. |
| UK, Ireland keep left | **Confirmed** | UK Highway Code r.160; Irish RSA Rules of the Road. |
| Cyprus, Malta keep left | **Unverified** | Primaries blocked (403) or not found. |
| Ireland uses yellow diamond warning signs | **Confirmed** | RSA: "diamond or rectangular", yellow ground, black border and symbol. |

**Suggested fix:** until Sweden/Poland/Greece are confirmed from image-bearing official catalogues, say "Some countries, such as Finland, use warning triangles with a yellow background" and keep the rest of the note. Or keep the four countries and mark the note `needs_review`.

## Section 4 — Visual grammar

| Claim | Status | Evidence / fix |
|---|---|---|
| Red-bordered warning triangles: India | **Confirmed\*** (IRC:67-2012) | |
| Red-bordered warning triangles: Singapore | **Partly contradicted** | Most are triangles, but some warnings are **rectangular plates** (elderly people, raised zebra crossing, school zone, Silver Zone), and **work-zone signs are orange diamonds** (TP handbook §219). Heading must not say "all warnings are triangles". |
| Red-bordered warning triangles: Europe | **Confirmed\*** (2006 text) | |
| Black-on-yellow diamonds: US | **Partly contradicted** | School and school-bus warning signs **must be black on fluorescent yellow-green**; pedestrian, bicycle and playground warnings **may** be (MUTCD 2C.02 via TX MUTCD). Tokens need a second warning colour. |
| Black-on-yellow diamonds: Australia | **Confirmed** | NSW handbook: "usually diamond-shaped… black on a yellow background". |
| Black-on-yellow diamonds: Malaysia | **Confirmed, with additions** | ATJ 2A also has yellow rectangles and **red rectangles** (e.g. "AWAS", "KURANGKAN LAJU"); chevron boards are yellow rectangles. |
| US regulatory mostly white rectangles; pentagon school; pennant no-passing; crossbuck; round railroad advance warning | **Confirmed\*** (TX MUTCD) | S1-1 pentagon, W14-3 pennant (left side of road), R15-1 crossbuck, W10-1 circle. |
| Malaysia guide signs green on toll expressways, blue elsewhere | **Contradicted (wording)** | ATJ 2B §1C.3.2: green on "**roads managed by Lembaga Lebuhraya Malaysia**"; elsewhere generally white on blue (§1C.3.1). Spot-checked. |
| Road-works signs orange: US | **Confirmed\*** | Orange = temporary traffic control (1D.05). |
| Road-works signs orange: Malaysia | **Confirmed** (ATJ 2A shape chart) | Details in ATJ 2C, not opened. |
| Road-works signs orange: Australia | **Partly confirmed (Phase 2)**, see C41 in CONTENT_REPORT.md | Qld MUTCD uses fluorescent orange target boards/borders; no free text says roadwork signs are orange. Don't draw them orange without AS 1742.3. |
| Road-works signs orange: Singapore | **Confirmed** (orange diamonds) | Not in the spec; add. |
| "Never show a general rule such as 'triangles warn you' outside regions where it holds" | **Supported** | The Singapore and US findings above show headings must be scoped even within a region ("Most warning signs are…"). |

## Section 5 — Tab 2 "What line colour means here"

| Region | Spec starting point | Status | Evidence / fix |
|---|---|---|---|
| US | Yellow separates opposite directions; white separates same-direction lanes | **Confirmed\*** | MUTCD 3A.03 (via TX). Yellow also marks left edge of divided/one-way roads and two-way left-turn lanes. **Conflict:** CA Driver Handbook says a single solid yellow marks a two-way centre; the MUTCD Standard forbids single solid yellow as a centre line. Don't teach "single solid yellow = centre line". |
| India | Yellow for continuous centre/barrier lines and parking restrictions; white for most others | **Partly contradicted** | IRC:35 §2.6.2 says yellow for non-crossable longitudinal lines, but Table A.1 and Table 4.3 use **white** continuous centre lines on two-lane roads; yellow centre lines are for 3–4-lane undivided roads. Driving Regs 6(4): "yellow or white solid line" must not be crossed. **Teach: a solid line of either colour must not be crossed.** Also: blue (BRT, auto-rickshaw bays), green (cycle/NMT), red (hazard zones). |
| India | 2019 MoRTH circular changes NH colours by surface | **Confirmed** | See 3.1. |
| Singapore | Single continuous yellow kerb line: no parking 7 am–7 pm except Sun & PH | **Confirmed** | R20 r.22(c); OneMotoring Parking; TP handbook §53(d). |
| Singapore | Double yellow: no parking at any time | **Confirmed, with nuance** | "Parking" excludes **immediate pick-up and drop-off**. OneMotoring: no parking at all times "except for immediate pick-up and drop-off only". Must not be called "no stopping". |
| Singapore | Continuous single or double white lines: no parking either side | **Confirmed** | OneMotoring; TP handbook §53(b),(c); R20 r.22(a). |
| Malaysia | Take from ATJ 2D/85 | **Done** | Centre lines incl. double centre lines are **white**. Yellow: boxes, no-parking edge lines, bays, transverse bars, humps, bus/taxi lanes. No single-vs-double yellow distinction found. **Zebra crossings: yellow/black where signalised, white/black where not.** |
| Europe | White standard; yellow temporary works markings override; a few yellow centre lines | **Confirmed** | Temporary yellow overrides white: DE StVO §39(5), SE VMF 4 kap 3 §, CH SSV Art. 72(2), PL §85. Yellow centre lines: **Norway** confirmed (skiltforskriften §21(3)). Finland withdrew its yellow-centre-line reservation on 11 May 2026; current practice unknown. CH also uses yellow for zebras, bus lanes and no-stopping kerb lines. |
| Australia | White standard; check yellow uses | **Confirmed** | Continuous yellow edge line = no stopping (ARR / Vic r169). NSW: broken yellow kerb line marks a clearway; double yellow lines beside tramways. |

## Section 5 — Singapore zigzags

| Spec wording | Status | Evidence |
|---|---|---|
| White zigzag before zebra: no parking, waiting or stopping | **Confirmed** | OneMotoring Driving rules. TP handbook §55(a) adds: no overtaking; pedestrians must not cross on the zigzags. |
| Single yellow zigzag: no parking at any time, road or adjacent footpath, demerit-point offence | **Confirmed** | R20 r.1A, r.24A; OneMotoring Parking. |
| Double yellow zigzag: no parking or stopping at any time, road or adjacent footpath, demerit-point offence | **Confirmed** | R20 r.1A, r.24B. R33 adds an exception: unless the vehicle is prevented from proceeding by traffic conditions. |
| "Do not say pick-up or drop-off is allowed on a single yellow zigzag unless a primary source says so" | **A primary source says so** | TP *Basic Theory of Driving* §53(f): no parking at all times "except for the immediate picking up and letting down of passengers" (spot-checked in the handbook text). OneMotoring Driving rules has equivalent wording. |

**Suggested fix to the Section 6 example item:** add to `full.exceptions`: "Immediate pick-up and drop-off of passengers is allowed." Update the OneMotoring Parking URL. Simple text can stay as is if it does not imply "no stopping"; consider "You can't park here at any time. Quick pick-ups and drop-offs are OK."

## Section 5 — Other regional items

| Claim | Status | Evidence / fix |
|---|---|---|
| Yellow box junctions "where used" | **Confirmed**: SG (R33 r.7(8)), IN (**national**: IRC:35 §9.1.11, Driving Regs 22(1)(viii)), MY (ATJ 2D, described as "prohibition of parking or waiting"). **US equivalent is white** "DO NOT BLOCK / KEEP CLEAR" markings with R10-7 sign. AU none found. EUR no Convention basis; country use unverified. |
| Singapore Bus Priority Box | **Confirmed** | Legal name **"Bus Give-Way Box"** (R33 r.7(14),(15); R20 r.26A). SDRE calls it "Mandatory Give Way to Bus". |
| India kerbs: black-and-white kerbs, black-and-yellow hazard, yellow kerb lines | **Partly contradicted** | Black-and-white kerbs and yellow parking-restriction kerb lines confirmed (IRC:35 §14.2.4, §14.3.5, §13.2.1). **Black-and-yellow stripes are for obstructions in the road** (piers, low clearances; §14.2.1–14.2.2), not kerbs. |
| US coloured curbs, Local Rules Vary | **Confirmed** | MUTCD: "Local highway agencies may prescribe special colors for curb markings." CA colours via CA Driver Handbook; CVC §21458 not opened (403). |
| Animal crossing: cattle in India | **Confirmed\*** | IRC:67-2012 "Cattle Crossing" and "Wild Animals" signs. |
| Animal crossing: kangaroo in Australia | **Confirmed** | NSW handbook; Qld MUTCD also has stock (sheep/cattle), koala and cassowary signs. Wombat unverified. |
| Animal crossing: Malaysia | **Confirmed** | ATJ 2A shows cattle, horse with rider, deer, elephant. **No tapir.** |
| Horn Prohibited sign (check India, Malaysia) | **Confirmed**: IN (IRC:67-2012 "Blowing Horn Prohibited"; India also has "Compulsory Sound Horn"), MY (ATJ 2A RP 12), **SG too** ("NO HORNING", R33). US: none in MUTCD sign list (absence not confirmed in national text). |
| Transit lanes T2/T3, Australia, Local Rules Vary | **Confirmed** (Vic r156, NSW) | Exemptions differ by state. Qld likely (MUTCD plate list). |
| Red-light / speed camera signs | **Confirmed**: SG (R33 "RED LIGHT CAMERA"; TP camera zone sign), MY (ATJ 2A WD 51 "ZON OPERASI KAMERA"), AU (NSW only). **US confirmed in Phase 2** (MUTCD 2B.69, Figure 2B-32; camera legality varies by state). |
| Malaysia motorcycle lane | **Confirmed** (sign RM 2 and "M'SIKAL SAHAJA" marking) | Where lanes exist: unverified. |
| Singapore RAG arrows: turn right only on green arrow | **Confirmed** | LTA (21 Nov 2024): right turn only when the green arrow lights up; R33 r.11(k). |
| US right turn on red, flashing yellow arrow, Local Rules Vary | **Confirmed** | Right on red after stopping unless prohibited; left on red one-way to one-way. NYC prohibits unless signed. FYA: turn after yielding. Red arrow: no turn unless signed; Texas differs (C46). |
| Turn on red elsewhere (not in spec) | **New finding** | India: left turn on red after giving way **unless prohibited** (Driving Regs 12(1)(f)). Singapore: left-turn-on-red at signed junctions (R33). Malaysia: only where a sign allows (RTA s.76A). Australia: left turn on red after stopping where signed. Germany: green-arrow plate (StVO §37). Compare mode should cover these. |
| Australia hook turns: Victoria, mainly Melbourne CBD | **Rule confirmed; location partly verified** | ARR r34 / Vic r34: at signed intersections. "Melbourne CBD" only from secondary sources. Say "where signed (mostly central Melbourne)", `needs_review`. Bicycles may hook-turn elsewhere (r35). |
| Europe priority to the right at unmarked junctions | **Confirmed** | Convention on Road Traffic Art. 18(4)(a); DE StVO §8(1); SE TRF 3 kap 18 §. |
| Priority to the right elsewhere (not in spec) | **New finding** | **India** gives way to vehicles from the right at uncontrolled junctions (Driving Regs 9(2)). **Singapore** too (R20 r.11, exceptions at one-way roads). Australia: give way to the right going straight (Vic r72(2)). US: right-of-way tie-break only. Compare mode must not treat this as Europe-only; the spec's Section 11 example ("rules found in only one of the two, e.g. priority to the right") needs changing. |
| US all-way stops | **Confirmed** | First to stop goes first; tie → yield to the driver on the right (FL §316.123; CA handbook). |
| Give way entering a roundabout | **Confirmed**: AU (r114), SG (R20 r.11(3)), IN (Driving Regs 10(1)), SE (always). **Europe varies**: under the Convention and DE StVO, ring traffic has priority only where a give-way sign is posted with the roundabout sign. Mark `Local Rules Vary`. MY unverified. |
| Emergency vehicles (verify per region) | **Confirmed**: US (varies; FL says "closest edge of the curb", so say "usually the right"), IN (reg 27: move left), SG (R20 r.12: left or right edge), EUR (Convention on Road Traffic Art. 34), AU (Vic 40 km/h past stationary emergency vehicles; NSW different). **MY unverified.** |
| US school bus rule, Local Rules Vary on divided roads | **Confirmed** | CA: no stop needed across a divided/multilane highway. NY: stop even on a divided highway. FL: exception with ≥5 ft unpaved space or barrier. |
| Bicycle helmets, Local Rules Vary | **Confirmed varies**: AU compulsory (ARR r256; NT exception unverified); SG required on roads; EUR FR under 12, SE under 15, DE none; US state youth laws ("no federal law" unverified); IN no national law found; MY unverified. |
| School zones | **Confirmed in SG** (Enhanced School Zones from 1 Jan 2026; plus **Silver Zones**), MY ("SEKOLAH" with 30 km/h, advisory), AU (**limit varies**; 40 km/h is not national; SA "when children present"). |

## Spec gaps found (not claims, but should be added)

1. **Singapore U-turns:** no U-turns unless a sign allows it (R20 r.13). **Australia:** national model and NSW ban U-turns at traffic lights unless signed; **Victoria allows them unless a No U-turn sign is shown**. Proposed concept `u_turn_permitted_sign`, `Local Rules Vary` in AU.
2. **Australia double centre lines:** model and Vic rules give no exception; NSW handbook allows crossing to enter or leave the road (statute not opened).
3. **Silver Zones and Friendly Streets** (Singapore) — distinct speed zones.
4. **No-overtaking sign** (red circle, two cars) in Europe and India — the spec lists only the US pennant.
5. **Malaysia zebra colours** (yellow/black when signalised).
6. **US fluorescent yellow-green** school/pedestrian/bicycle signs need tokens.
7. **Proposed concept merges:** `no_overtaking_sign` (EUR) = `overtaking_prohibited_sign` (IN); `priority_oncoming_sign` (EUR) = `priority_to_oncoming_sign` (IN); `left_turn_on_red_after_stopping_sign` (AU) / `left_turn_on_red_sign` (MY) → fold into `turn_on_red`; `school_zone_speed_sign` (MY) → `school_zones`; `work_zone_signs` (SG) → `road_works_sign`.

## Non-content findings

- **Local Node is v16.20.2.** Current Vite needs Node 18+ (recent versions need 20.19+). Phase 1 needs a Node upgrade (e.g. via nvm) before scaffolding.
- **Project folder is not a git repo.** Suggest `git init` at the start of Phase 1.
- **Licensing:** Malaysia's JKR manuals are marked internal-use, copyright reserved. All illustrations must be drawn from specifications, never traced from source PDFs. (Spec already requires drawn SVG; this just confirms it matters.)

## Questions for you before Phase 1

1. **Europe base text:** draw from the 2006 Convention models (marked "Being checked") until the 2026 replacement text is obtained, or try to get the 2026 text first? Recommended: proceed with 2006 models as `needs_review`; Europe is Phase 2 anyway.
2. **India look-first:** teach "look both ways and keep looking" with a note that official guidance differs, or show the card as "Being checked"?
3. **Paywalled standards** (IRC:67-2022, AS 1742): buy them, or accept `needs_review` on the affected visuals?
4. **Blocked sites** (FHWA MUTCD, SSO bot check, Légifrance, unece.org, Malaysia RTR 1959): can you download these in a browser and drop them in a folder for me? That would turn many `?` / `✔*` cells into `✔`.
5. **Accept the concept merges** in "Spec gaps" item 7?
