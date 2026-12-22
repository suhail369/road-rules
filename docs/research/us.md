# United States: Phase 0 Source Research

Researched 2026-12-21. Scope: road signs, markings, and core traffic rules. Fines, points, licensing and alcohol limits are out of scope.

## READ FIRST: the main limitation

**The FHWA MUTCD website could not be reached from this environment.** Every request to `mutcd.fhwa.dot.gov` and `mutcd-dr.fhwa.dot.gov` (HTML pages and PDFs) timed out after 30 s. I tried several times over the session, with both WebFetch and curl. `highways.dot.gov` and `nhtsa.gov` returned HTTP 403. `in.gov` (the Indiana IMUTCD) also timed out.

**What I used instead for MUTCD text: the Texas MUTCD (TMUTCD) 2025, from txdot.gov.** It is a State MUTCD based on the national 11th Edition. TMUTCD Section 1A.04A says:
- Part, chapter, section, figure and table numbers match the National MUTCD.
- National MUTCD text is set in black Times New Roman. Texas-only text is set in blue Verdana and marked with a vertical bar.

**Caveat:** the font and colour difference is lost when the PDF is converted to text. I cannot always tell national text from Texas text. Sections Texas deleted keep their number and title, marked "DELETED". So every MUTCD section number cited below is a **TMUTCD 2025 section number**. TMUTCD says these match the national numbering, but **I did not confirm them against the FHWA PDF**. Before an item is marked `verified` in the app, someone should re-check the national 11th Edition (with Revision 1) PDF on mutcd.fhwa.dot.gov.

Also note:
- The TMUTCD Part 3 file at the TxDOT URL has "REVISION 1 FINAL DRAFT FOR PUBLIC COMMENTS" on its first page, dated November 2025. Other parts carry "TMUTCD 2025" or "TMUTCD 2025 Revision 1, November 2026" headers.
- The TxDOT landing page says 2025 TMUTCD Revision 1 "became effective on Nov. 18, 2026".

---

## (a) Sources table

| Key | Title | Publisher | Edition / date as stated | URL | Opened? | Primary? | Access notes |
|---|---|---|---|---|---|---|---|
| US-MUTCD11R1 | Manual on Uniform Traffic Control Devices for Streets and Highways, 11th Edition, Revision 1 | FHWA (US DOT) | 11th Ed. Dec 2023; Revision 1 Dec 2025 (dates per US-FR2026) | https://mutcd.fhwa.dot.gov/kno_11th_Editionr1.htm ; per-part PDFs e.g. https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/part3.pdf | **N** (host timed out) | Y | Free PDF. Must be re-checked before `verified`. |
| US-FR2023 | Final Rule: National Standards for Traffic Control Devices; the MUTCD, 11th Edition (88 FR 87672) | Federal Register / govinfo | Published Dec 19, 2023; effective Jan 18, 2024 | https://www.govinfo.gov/content/pkg/FR-2023-12-19/html/2023-27178.htm | Y (whole text, in two passes) | Y | Free. Lists terminated Interim Approvals (IA-12 photo-enforced signs, IA-14 green bike lanes, IA-17 flashing yellow arrow, IA-22 red transit lanes). |
| US-FR2026 | Final Rule adopting MUTCD 11th Edition, Revision 1 (FR doc 2026-04365) | Federal Register / govinfo | Published and effective Mar 5, 2026; Revision 1 dated December 2025 | https://www.govinfo.gov/content/pkg/FR-2026-03-05/html/2026-04365.htm | Y | Y | Free |
| US-CFR655 | 23 CFR 655.603: standards for traffic control devices | US Code of Federal Regulations (read on the Cornell LII mirror) | current | https://www.law.cornell.edu/cfr/text/23/655.603 | Y (LII mirror) | Y (regulation text; LII is an unofficial reproduction) | eCFR.gov redirected to a bot-unblock page |
| US-TMUTCD25 | Texas MUTCD 2025 (Revision 1): Parts 1, 2A, 2B, 2C, 2G, 2H, 2I, 3, 4, 6, 7, 8, 9 | TxDOT | 2025 edition effective Jan 18, 2026; Rev. 1 effective Nov 18, 2026 (landing page). The Part 3 PDF is stamped "Revision 1 Final Draft for Public Comments". | https://www.txdot.gov/business/resources/traffic-design-standards/tmutcd.html ; parts at https://www.txdot.gov/content/dam/docs/division/trf/tmutcd/part-*.pdf | Y (PDFs downloaded and converted to text) | Y (State MUTCD; used as a stand-in for national text, see caveat) | Free |
| US-MNDOT | MN MUTCD history page | MnDOT | MN MUTCD 11th Ed. adopted Oct 13, 2025; Rev 1 adopted Jun 4, 2026 | https://www.dot.state.mn.us/trafficeng/publ/mutcd/history.html | Y (the MN MUTCD PDF itself timed out) | Y | Free |
| US-WSDOT | WSDOT MUTCD page | WSDOT | 11th Ed. effective in WA Oct 27, 2025; WA modifications in WAC 468-95 | https://wsdot.wa.gov/engineering-standards/all-manuals-and-standards/manuals/manual-uniform-traffic-control-devices-mutcd | Y | Y | Free |
| US-CA-DH | California Driver's Handbook, Sections 6 (+cont.), 7 (+cont1, cont2), 8 (+cont1, cont2) and Introduction to Driving | California DMV | No date on page; footer © 2026 | https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/ (sub-pages `navigating-the-roads/`, `navigating-the-roads-cont1/`, `laws-and-rules-of-the-road/`, `laws-and-rules-of-the-road-cont1/`, `safe-driving-cont1/`) | Y | Y (official handbook) | Free |
| US-CA-CVC21458 | California Vehicle Code §21458 (curb markings) | CA Legislature | ? | https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=21458 | **N** (HTTP 403) | Y | Also blocked: CVC §21453 (red light) and §22454 (school bus) |
| US-NY-DM4 | NY Driver's Manual, Chapter 4: Traffic Control | NY DMV | undated web page | https://dmv.ny.gov/new-york-state-drivers-manual-and-practice-tests/chapter-4-traffic-control | Y | Y | Free |
| US-NY-DM5 | NY Driver's Manual, Chapter 5: Intersections and Turns | NY DMV | undated | https://dmv.ny.gov/new-york-state-drivers-manual-and-practice-tests/chapter-5-intersections-and-turns | Y | Y | Free |
| US-NY-DM6 | NY Driver's Manual, Chapter 6: Passing | NY DMV | undated | https://dmv.ny.gov/new-york-state-drivers-manual-and-practice-tests/chapter-6-passing | Y | Y | Free |
| US-NY-DM8 | NY Driver's Manual, Chapter 8: Defensive Driving | NY DMV | undated | https://dmv.ny.gov/new-york-state-drivers-manual-and-practice-tests/chapter-8-defensive-driving | Y | Y | Free |
| US-NY-MC | NY Motorcycle Manual: Licenses, Ownership, Special Rules | NY DMV | undated | https://dmv.ny.gov/motorcycle-manual/motorcycle-manual-motorcycle-licenses-ownership-special-rules | Y | Y | Free |
| US-FL-316081 | Florida Statutes §316.081: driving on the right side of the roadway | FL Legislature | 2026 | https://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0316/Sections/0316.081.html | Y | Y | Free |
| US-FL-316123 | Florida Statutes §316.123: vehicles entering a stop or yield intersection | FL Legislature | 2026 | …/0316/Sections/0316.123.html (same base URL) | Y | Y | Free |
| US-FL-316126 | Florida Statutes §316.126: emergency vehicles and Move Over | FL Legislature | 2026 | …/0316/Sections/0316.126.html | Y | Y | Free |
| US-FL-316172 | Florida Statutes §316.172: school buses | FL Legislature | 2026 | …/0316/Sections/0316.172.html | Y | Y | Free |
| US-NYDOH-PED | Pedestrian Safety for Children | NY State Dept. of Health | undated | https://healthweb-back.health.ny.gov/prevention/injury_prevention/pedestrians/children.htm | Y | Y (state government) | The host name looks like a back-end mirror of health.ny.gov |
| US-GAO-MO | GAO-24-106216 (Move Over laws) | US GAO | product page | https://www.gao.gov/products/gao-24-106216 | Y | Y (federal agency) | Free |
| US-IIHS-MCH | Motorcycle helmet use laws table | IIHS | page dated Dec 2026 | https://www.iihs.org/research-areas/motorcycles/motorcycle-helmet-laws-table | Y | **N** (national summary / pointer) | Page says it "should be independently verified" |
| US-IIHS-SB | Seat belt and child seat laws table | IIHS | Dec 2026 | https://www.iihs.org/research-areas/seat-belts/seat-belt-law-table | Y | N (pointer) | |
| US-IIHS-BH | Bicycle helmet use laws table | IIHS | Dec 2026 | https://www.iihs.org/research-areas/pedestrians-and-bicyclists/bicycle-helmet-use-laws-table | Y | N (pointer) | |
| US-IIHS-CAM | Safety camera (red-light / speed camera) laws | IIHS | Dec 2026 | https://www.iihs.org/research-areas/red-light-running/safety-camera-laws | Y | N (pointer) | |
| US-NHTSA | NHTSA pedestrian safety / Move Over / school bus pages | NHTSA | — | https://www.nhtsa.gov/road-safety/pedestrian-safety etc. | **N** (HTTP 403) | Y | Retry from another network |

---

## (b) Concept table

Status key:
- ✔ = exists in the US, and a primary source was found and opened.
- ? = exists or probably exists, but no primary source was opened.
- — = not used in the US.

"TX" = US-TMUTCD25. Every TX section number still needs a check against US-MUTCD11R1 (see the caveat at the top).

### Signs

| conceptId | Status | Source keys | Evidence (paraphrase) | Local Rules Vary? |
|---|---|---|---|---|
| stop_sign | ✔ | TX 2A.05 Table 2A-1, 2B.04; CA-DH | STOP R1-1. The octagon shape is reserved for STOP. No secondary legends on the sign face. | N |
| give_way_sign | ✔ | TX 2A.05, 2B.05; CA-DH | YIELD R1-2, a downward-pointing equilateral triangle used only for this sign. Slow down, or stop if needed, to give right-of-way. | N |
| priority_road_sign | — | TX 2A.05 Table 2A-1 | Not in the MUTCD sign shape table. The diamond shape is reserved for the warning series, and no priority-road sign exists. | N |
| end_priority_road_sign | — | TX 2A.05 | No priority-road system, so no end sign. | N |
| all_way_plaque | ✔ | TX 2B.04 ¶4–5 | ALL-WAY plaque R1-3P (white on red) is required under each STOP sign at all-way stops. "4-WAY" style plaques are prohibited. | N |
| speed_limit_sign | ✔ | TX 2B.21; NY-DM4 | SPEED LIMIT R2-1 shows the legal limit in mph. Regulatory signs are rectangular unless designated otherwise (2B.02). | Y: limits are set by state law or local engineering study |
| no_entry_sign | ✔ | TX 2B.46 | DO NOT ENTER R5-1 (with WRONG WAY R5-1a, 2B.47). | N |
| no_u_turn_sign | ✔ | TX 2B.26 | No U-Turn R3-4 and combined No U or Left Turn R3-18 (Movement Prohibition signs). | N |
| no_parking_sign | ✔ | TX 2B.52–2B.53, Table 2B-1 | No Parking symbol R8-3 and R7 series parking signs. The rules themselves come from state or local codes. | Y |
| no_stopping_sign | ✔ | TX 2B.52 ¶1, Table 2B-1 | R8-5 / R8-6 NO STOPPING ON PAVEMENT / EXCEPT ON SHOULDER. 2B.52 defines "stopping" vs "standing" on R7/R8 signs. | Y: NO STANDING/NO STOPPING meanings are set by local codes |
| one_way_sign | ✔ | TX 2B.49 | ONE WAY R6-1 (horizontal arrow) and R6-2. | N |
| mandatory_turn_sign | ✔ | TX 2B.27–2B.28 | Mandatory Movement Lane Control R3-5 / R3-7 (e.g. LEFT/RIGHT LANE MUST TURN). | N |
| keep_left_right_sign | ✔ | TX 2B.39 | Keep Right R4-7 series and Keep Left R4-8 series. | N |
| horn_prohibited_sign | — (unverified absence) | TX Ch. 2B section list and Table 2B-1 | No horn-prohibition regulatory sign appears in Ch. 2B. The only horn sign is NO TRAIN HORN W10-9 (8B.20), a warning that trains won't sound horns. | N |
| pedestrian_crossing_warning_sign | ✔ | TX 2C.55, 2C.02 ¶8 | Pedestrian W11-2. May be yellow or fluorescent yellow-green. | N |
| school_children_sign | ✔ | TX 2A.05, 7B.01–7B.02 | School S1-1, an upward pentagon. School signs must be black on fluorescent yellow-green. | N |
| sharp_curve_sign | ✔ | TX 2C.07 | Horizontal Alignment signs: Turn W1-1, Curve W1-2, etc. | N |
| slippery_road_sign | ✔ | TX 2C.30 | Slippery When Wet W8-5 (Surface Condition signs). | N |
| road_works_sign | ✔ | TX 6H.01 ¶4, 6H.03 | ROAD (STREET) WORK CW20-1. Temporary-zone warning signs are black on orange. | N |
| railway_crossing_sign | ✔ | TX 2A.05, 8B.03 | Grade Crossing (Crossbuck) R15-1: white, with RAILROAD CROSSING in black. The crossbuck shape is used only for this sign. | Y: the yield meaning comes from state law (TX text cites Texas law) |
| railway_advance_warning_sign | ✔ | TX 2A.05, 8B.06; CA-DH | Grade Crossing Advance Warning W10-1, a circle used only for this sign. Required before grade crossings, with listed exceptions. | N |
| animal_crossing_sign | ✔ | TX 2C.55, Table 2C-1 | Non-vehicular warning signs: W11-3 (deer) and other large-animal symbols W11-4, W11-16 to W11-22. | N |
| no_passing_zone_pennant | ✔ | TX 2A.05, 2C.53 | NO PASSING ZONE W14-3: pennant pointing right, placed on the LEFT side of the road. | N |
| hospital_sign | ✔ | TX 2I.02, Table 2I-1 | Hospital D9-2 General Service sign, white on blue. | N |
| fuel_services_sign | ✔ | TX 2I.02, Table 2I-1 | Gas D9-7 (and alternative-fuel D9-11 series), white on blue. | N |
| guide_sign_colours | ✔ | TX 1D.05, 2A.06 Table 2A-2; NY-DM4 | Green: direction guidance. Blue: services. Brown: recreation/culture. Orange: temporary traffic control. Purple: toll-account-only lanes. | N |
| motorcycle_lane_sign | — | TX Ch. 2G | No motorcycle lanes. Motorcycles only appear as MOTORCYCLES ALLOWED R3-11hP in HOV lanes. | N |
| transit_lane_sign | ✔ | TX 2G.03, Table 2B-1 (R3-5gP) | Preferential Lane signs (R3-10 to R3-15 series) and a BUS LANE plaque R3-5gP. The diamond symbol is not used on bus lane signs (2G.03). | Y: local operation hours |
| red_light_camera_sign | ? | TX 2B.69 (title only); FR2023; IIHS-CAM | TX keeps the title "Photo Enforced Signs and Plaques (R10-18, R10-18a, R10-19P, R10-19aP)" but deleted the text. The national text was not read. | Y: about 25 states permit red-light cameras; TX and others ban them |
| speed_camera_sign | ? | TX 2B.69, 2C.69 (titles only); IIHS-CAM | Same section as above, plus Photo Enforced warning plaques W16-10P (deleted in TX). The national text was not read. | Y: about 31 states permit speed cameras |

### Lines

| conceptId | Status | Source keys | Evidence (paraphrase) | Local Rules Vary? |
|---|---|---|---|---|
| broken_line | ✔ | TX 3A.04 ¶1C, 3B.06 ¶5; NY-DM4 | A broken line means crossing is allowed: pass or change lanes with care. | N |
| solid_line | ✔ | TX 3A.04 ¶1B, 3B.06 ¶6 | A solid line discourages or prohibits crossing, depending on the application. A solid white lane line discourages lane changes. | N |
| double_solid_centre_line | ✔ | TX 3B.01 ¶4C, ¶6; NY-DM4; CA-DH | Two solid yellow lines: no passing in either direction. Required on undivided roads with 4 or more lanes. | Y: NY allows crossing to turn left into a driveway |
| solid_broken_combination | ✔ | TX 3B.01 ¶4B; NY-DM4 | Passing with care is allowed for traffic next to the broken line and prohibited next to the solid line. | N |
| edge_line | ✔ | TX 3B.09 | Right edge line: solid white. Left edge on divided or one-way roads: solid yellow. | N |
| line_colour_meaning | ✔ | TX 3A.03 ¶3–4, 3B.01 ¶1, 3B.06 ¶1; NY-DM4 | Yellow separates opposite directions and marks the left edge. White separates same-direction lanes and marks the right edge. | N |
| kerbside_parking_line_single | — | TX 3B.18 | No kerbside yellow-line parking code. US parking rules use signs, or locally defined curb colours. | Y |
| kerbside_parking_line_double | — | TX 3B.18 | Same as above. | Y |
| crossing_zigzag_white | — | TX Part 3 section list (no "zigzag" text found) | No zig-zag crossing markings in the MUTCD. | N |
| kerbside_zigzag_no_parking | — | TX Part 3 | Not used. | N |
| kerbside_zigzag_no_stopping | — | TX Part 3 | Not used. | N |
| yellow_box_junction | ✔ (US equivalent; not yellow) | TX 3B.26, 2B.59 (R10-7) | "Do Not Block Intersection" markings: wide WHITE lines, optional white cross-hatching or DO NOT BLOCK / KEEP CLEAR words. An R10-7 or similar sign is required with them. | Y: use at other locations needs authority in law |
| bus_priority_box | — | TX 3E.03 | No box-type bus priority marking. Only BUS ONLY / BUS STOP words and red pavement. | N |
| stop_line | ✔ | TX 3B.19 ¶1–5 | Solid white line across the approach lanes, 12–24 in wide. Not used at YIELD signs. | N |
| give_way_line | ✔ | TX 3B.19 ¶8–10 | Yield line: a row of solid white isosceles triangles pointing toward approaching vehicles. Only with a YIELD sign or similar device. | N |
| kerb_hazard_marking | ✔ | TX 3J.04 | Reflective yellow curb markings on islands where traffic keeps right. White where traffic may pass either side. | N |
| coloured_curbs | ✔ | TX 3B.18 ¶4; CA-DH (Sec. 6 cont.) | The MUTCD lets local agencies set special curb colours. CA: red no stopping; yellow loading; white passenger pick-up; green time-limited parking; blue disabled. | **Y: strongly local/state** (CVC §21458 not opened) |

### Symbols

| conceptId | Status | Source keys | Evidence (paraphrase) | Local Rules Vary? |
|---|---|---|---|---|
| zebra_crossing | ✔ (as a "high-visibility crosswalk"; the term "zebra" is not used) | TX 3C.05–3C.08; FR2023 | High-visibility crosswalks: longitudinal bar, ladder, bar-pair designs. Bars 12–24 in wide (3C.06). Driver duties come from state law. | Y: pedestrian right-of-way is state law |
| lane_arrow_straight | ✔ | TX 3B.23, Fig 3B-21 (A) | Through lane-use arrow. | N |
| lane_arrow_turn | ✔ | TX 3B.23, Fig 3B-21 (B) | Turn lane-use arrow. At least two arrows should be used in turn lanes. | N |
| lane_arrow_combined | ✔ | TX Fig 3B-21 (C, E) | Turn-and-through arrow, and U-turn-and-turn arrow. | N |
| merge_arrow | ✔ | TX 3B.12 ¶7B, Fig 3B-21 (I) | Lane-reduction arrow markings. Recommended where the speed limit is 45 mph or more. | N |
| bicycle_lane_symbol | ✔ | TX 9E.01; CA-DH | A bicycle symbol or BIKE LANE words plus lane lines are required to define a bike lane. Green pavement is optional (3H.06). | N |
| bus_lane_marking | ✔ | TX 3E.03 ¶2D, 3H.07; FR2023 | BUS ONLY / BUS STOP word markings. Red-coloured pavement is now in the Manual (IA-22 terminated by the 11th Ed. rule). | Y: local |
| motorcycle_lane_marking | — | TX 3E.03 ¶4 | No motorcycle lanes. Motorcycle symbols must not mark HOV lanes that motorcycles may use. | N |
| hov_diamond | ✔ | TX 3E.03 ¶2A; NY-DM4; CA-DH | White diamond, at least 2.5 ft wide and 12 ft long, or the word HOV. | Y: occupancy rules are local |
| transit_lane_marking | ✔ | TX 3E.03 (BUS ONLY, LRT ONLY), 3H.07 | Red full-lane-width pavement only where general traffic may not use or wait in the lane. | Y |
| painted_word_stop | ✔ | TX 3B.21 ¶3 | STOP may be painted before a stop line only where every vehicle must always stop. | N |
| painted_word_slow | ? | — | "SLOW" is not found in TMUTCD Part 3 text. Some local agencies use it; no primary source was opened. | ? |
| painted_word_school | ✔ | TX 7C.02 | The SCHOOL word marking may span two lanes. Letters 10 ft or more when it does. | N |
| painted_word_give_way | ✔ | TX 3B.22 ¶10–11, 3D.05 | YIELD AHEAD word or triangle symbol (only with a YIELD sign), and the YIELD word at roundabouts. | N |
| painted_word_keep_clear | ✔ | TX 3B.26 ¶2 | DO NOT BLOCK or KEEP CLEAR in white, within the intersection area. | Y |
| speed_hump_marking | ✔ | TX 3B.29 | White markings on speed humps follow fixed options (Fig 3B-26/27). | N |
| accessible_parking_bay | ✔ | TX 3B.22 ¶8–9, 3B.27, 2B.52 (R7-8) | International Symbol of Accessibility marking. Blue may supplement the white lines. | N |
| hatched_keep_clear_area | ✔ | TX 3B.25 | Chevron or diagonal markings discourage travel on shoulders, gores, buffers and flush islands. | N |

### Rules

| conceptId | Status | Source keys | Evidence (paraphrase) | Local Rules Vary? |
|---|---|---|---|---|
| traffic_side | ✔ | FL-316081; TX 3B.09 | Drive on the right half of the road (FL §316.081(1)). Right edge lines are white. | N |
| overtaking_side | ✔ | NY-DM6; CA-DH Sec 6; FL-316081 | Pass on the left. Passing on the right is allowed only in limited conditions (e.g. a vehicle turning left, or multi-lane roads). | Y: details vary |
| traffic_light_basics | ✔ | TX 4A.03–4A.04; CA-DH | Green: go, yielding to pedestrians. Yellow: the movement is ending. Red: stop at the stop line. Flashing red: treat as a stop. | Y: TX says state code defines the meanings |
| rag_arrows | ✔ (arrow signals exist; the term is "yellow", not "amber") | TX 4A.03 A.2, B.2, C.2 | Green, yellow and red ARROW indications are defined. Turning on a red arrow after stopping is allowed unless prohibited (TX text). | Y: red-arrow turn rules vary by state |
| turn_on_red | ✔ | TX 4A.03 C.1; CA-DH; NY-DM4 | Right on red after a full stop unless NO TURN ON RED is posted. Left on red is allowed only from a one-way into a one-way street. | **Y: banned in NYC unless a sign permits it** |
| flashing_yellow_arrow | ✔ | TX 4A.04 B.2; CA-DH; FR2023 (IA-17 terminated) | You may turn but must yield to oncoming traffic and pedestrians. | N |
| hook_turn | — | TX 9B.18 | No car hook turns. Only two-stage bicycle turn boxes exist. | N |
| priority_to_right | ✔ (tie-break only) | FL-316123; NY-DM5; CA-DH | Not a general rule. It applies only when vehicles arrive at the same time at an uncontrolled or all-way stop intersection: the driver on the left yields. | Y |
| all_way_stop_rule | ✔ | FL-316123(2)(b); CA-DH | The first vehicle to stop goes first. On a tie, yield to the vehicle on the right. | Y: wording varies by state |
| uncontrolled_intersection_give_way | ✔ | CA-DH; NY-DM5 | First to arrive goes first. On a tie, yield to the right. At a T junction, the through road has priority (CA). | Y |
| roundabout_entry_give_way | ✔ | CA-DH; NY-DM8; NY-DM5 | Yield to traffic already in the roundabout and enter on a safe gap. | N |
| roundabout_direction | ✔ | CA-DH; NY-DM8; TX 2B.39, 2B.51 | Counter-clockwise around the central island. Roundabout Circulation plaque R6-5P. | N |
| emergency_vehicle_response | ✔ | CA-DH Sec 7 cont1; NY-DM5; FL-316126; GAO-MO | Pull to the right edge and stop until the vehicle passes. Move Over laws exist in all 50 states and DC; there is no federal law. | **Y** (FL wording: "closest edge of the curb"; Move Over details vary) |
| school_bus_stop_rule | ✔ | CA-DH; NY-DM6; FL-316172 | Stop in both directions for flashing red lights and the stop arm. The rule for the opposite side of divided highways differs by state. | **Y** (see claim 8) |
| pedestrian_look_first | ✔ | NYDOH-PED | Look left, right, then left again, and over your shoulder for turning cars. | N |
| pedestrian_crossing_priority | ✔ | CA-DH; NY-DM5; TX 4A.03 | Yield to pedestrians in marked or unmarked crosswalks. | Y: state law |
| seatbelts | ✔ | CA-DH (Sec 8 cont1); IIHS-SB (pointer) | CA: driver and passengers must wear belts. IIHS: every state except New Hampshire requires belts for adult front-seat occupants; 36 + DC primary enforcement. | **Y** |
| motorcycle_helmets | ✔ | NY-MC; IIHS-MCH (pointer) | NY: all riders and passengers. IIHS (Dec 2026): 17 states + DC universal, 30 partial, 3 none (IL, IA, NH). | **Y** |
| bicycle_helmets | ✔ | CA-DH (Sec 7 cont1); IIHS-BH (pointer) | CA: required under 18. IIHS: 21 states + DC have youth-only laws; none apply to all riders. | **Y** (local ordinances not covered) |
| school_zones | ✔ | CA-DH Sec 7 cont1; TX 7B.02, 7B.05 | CA: 25 mph within 500 ft of a school when children are present (some zones 15 mph). School S1-1 and School Speed Limit S5-1 signs. | **Y** |

---

## (c) Spec claim checks

1. **Traffic keeps right; mph; roundabouts counter-clockwise; pedestrians look left first: CONFIRMED.**
   - Keep right: FL §316.081(1).
   - mph: speed tables in TMUTCD 3B.03 and 7B.01; CA-DH speed limits are in mph.
   - Counter-clockwise: CA-DH, NY-DM8, and TX 2B.39 / 2B.51.
   - Look left first: NYDOH-PED ("left, right, then left again" plus a shoulder check for turning cars).

2. **"MUTCD 11th Edition including Revision 1 (Dec 2025)": CONFIRMED via the Federal Register. The FHWA site itself was not reachable.**
   - The 11th Edition is dated December 2023. Its final rule was published Dec 19, 2023 (88 FR 87672) and took effect Jan 18, 2024 (US-FR2023).
   - Revision 1 is dated December 2025. Its final rule was published and took effect Mar 5, 2026. It is "the first update since the 11th Edition was published" and amends 23 CFR 655.601(d)(2)(i) (US-FR2026).
   - How states adopt (23 CFR 655.603, US-CFR655):
     - The national MUTCD is the national standard.
     - A state may instead have its own MUTCD or a Supplement, which must be in "substantial conformance" (at minimum, conform to the Standard statements).
     - States must adopt changes within 2 years of the final rule's effective date.
   - Derived deadlines (my calculation; neither FR rule states them): 11th Ed. by about Jan 18, 2026; Rev. 1 by about Mar 5, 2028.
   - Examples:
     - Texas: State MUTCD; 2025 edition effective Jan 18, 2026; Rev 1 effective Nov 18, 2026.
     - Minnesota: State MUTCD; 11th Ed. adopted Oct 13, 2025; Rev 1 adopted Jun 4, 2026.
     - Washington: adopts the national MUTCD with modifications in WAC 468-95; 11th Ed. effective Oct 27, 2025.
   - Compliance dates: the TMUTCD copy of Table 1B-1 lists FHWA target dates:
     - Sep 6, 2026: method for maintaining marking retroreflectivity (3A.05).
     - Jan 18, 2029: weight-limit signs (2B.64), low-clearance signs (2C.25), high-profile grade crossings (8B.16).
     - Jan 18, 2034: signals at or near grade crossings (8D.09–8D.12).
     - The national Table 1B-1 itself was not opened. US-FR2026 says Rev 1 revised Table 1B-1 to list actual compliance dates, but this note comes only from search-result text.

3. **Sign shapes and colours: MOSTLY CONFIRMED, WITH ONE IMPORTANT CAVEAT.**
   - Warning signs are diamond-shaped, black on yellow (TX 2C.02 ¶1).
   - **Caveat (partly contradicts the spec):**
     - School and school-bus warning signs **must** be black on **fluorescent yellow-green** (2C.02 ¶9; 7B.01 ¶5).
     - Pedestrian, bicycle and playground warning signs **may** be fluorescent yellow-green (2C.02 ¶8).
     - So "warning signs are black-on-yellow" must not be presented as universal.
   - Regulatory signs are rectangular unless designated otherwise (2B.02 ¶1). Speed Limit is R2-1 (2B.21).
   - Exclusive shapes (Table 2A-1):
     - Pentagon: School S1-1.
     - Pennant: NO PASSING ZONE W14-3, placed on the left side of the road (2C.53).
     - Crossbuck: R15-1.
     - Circle: W10-1.
   - **Terminology:** the 11th Edition says "Grade Crossing" (e.g. "Grade Crossing Advance Warning (W10-1)", "Grade Crossing (Crossbuck) Sign (R15-1)"), not "railroad crossing". The crossbuck legend still reads RAILROAD CROSSING.
   - Sign codes were read in the TMUTCD, not in the FHWA PDF.

4. **Road works / temporary signs are orange: CONFIRMED.**
   - Orange means temporary traffic control (1D.05).
   - TTC warning signs are black on orange diamonds (6H.01 ¶4), with these exceptions:
     - W10-1 stays yellow.
     - Fluorescent yellow-green is allowed where Parts 2 or 7 call for it.
     - Existing yellow signs may remain.
     - Incident-management signs use fluorescent pink (1D.05).
   - TTC sign codes use a "CW" prefix, e.g. CW20-1 (as printed in the TMUTCD).

5. **Line colours: CONFIRMED, and the MUTCD defines them.**
   - TX 3A.03 ¶3: yellow longitudinal lines mark (A) opposite-direction separation, (B) the left edge of divided highways and one-way roads, (C) two-way left-turn and reversible lanes.
   - TX 3A.03 ¶4: white marks same-direction separation and the right edge.
   - TX 3B.01 ¶1: center lines shall be yellow.
   - Curb colours:
     - TX 3B.18 says parking rules should be shown by signs, and curb markings used without signs should carry words.
     - ¶3 allows plain curb markings for statutory no-parking distances.
     - ¶4: "Local highway agencies may prescribe special colors for curb markings." **So curb-colour meaning is set by states and cities, not by the MUTCD.**
     - CA colours come from CA-DH (opened). CVC §21458 itself was **not opened** (HTTP 403).
   - Raised-island curbs use yellow/white for delineation (3J.04).

6. **Solid + broken: a car on the broken side may pass when safe. CONFIRMED.**
   - TX 3B.01 ¶4B: passing "with care is permitted for the traffic traveling adjacent to the broken line."
   - NY-DM4: "On the broken side, passing is allowed if it is safe."

7. **Turn on red / flashing yellow arrow / all-way stop: CONFIRMED.**
   - Right on red after stopping unless prohibited, and left on red only from a one-way into a one-way street: TX 4A.03 C.1; CA-DH; NY-DM4.
   - NYC: turns on red are prohibited unless a sign permits them (NY-DM4).
   - NY: a school bus with pupils may never turn right on red (NY-DM4).
   - Flashing yellow arrow: may turn but must yield to pedestrians and oncoming vehicles (TX 4A.04 B.2; CA-DH). IA-17 was terminated by the 11th Ed. rule (US-FR2023).
   - All-way stop: "the driver of the first vehicle to stop at the intersection shall be the first to proceed." On a tie, the driver on the left yields to the right (FL §316.123(2)(b)). CA-DH gives the same rule.
   - The MUTCD requires the ALL-WAY plaque (2B.04).

8. **School bus stopping: CONFIRMED that the rule varies by state.**
   - Common rule: stop in both directions when red lights flash.
   - CA-DH: no need to stop for a bus on the other side of a "divided or multilane highway".
   - NY-DM6: you must stop even if the bus is on the opposite side of a divided highway; stop at least 20 ft away.
   - FL §316.172(2): no stop needed for opposite-direction traffic if there is ≥5 ft of unpaved space, a raised median, or a physical barrier.
   - National summary (NHTSA) not opened (HTTP 403).

9. **Emergency vehicles and Move Over: CONFIRMED, with a nuance.**
   - CA-DH and NY-DM5: drive to the right edge and stop until the vehicle passes.
   - FL §316.126(1)(a): move parallel to and "as close as reasonable to the closest edge of the curb" and stop.
     - This is not strictly "right", so phrase the general rule carefully (e.g. "pull over to the edge, usually the right, and stop").
   - Move Over:
     - GAO says all 50 states and DC have "Move Over or Slow Down" laws, and there is no federal law.
     - Covered vehicles and required actions vary.
     - FL: vacate the adjacent lane, or slow to 20 mph below the limit.
     - MUTCD has a Move Over or Reduce Speed sign R16-3 (TX 2B.71).

10. **Horn / KEEP CLEAR / zebra:**
    - **Horn-prohibited sign: NOT FOUND.** There is none in the TMUTCD Ch. 2B sign list. The only horn sign is W10-9 NO TRAIN HORN (8B.20), which has a different meaning. Treat as "not used", but this is not a confirmed absence in the national text.
    - **KEEP CLEAR / DO NOT BLOCK: CONFIRMED.**
      - DO NOT BLOCK INTERSECTION sign R10-7 (2B.59).
      - Do Not Block Intersection markings (3B.26): white lines, optional white cross-hatching, optional DO NOT BLOCK / KEEP CLEAR words. They must be accompanied by R10-7 or similar signs.
      - **Unlike the UK/Singapore box junction, the US version is white, not yellow.**
    - **High-visibility crosswalks: CONFIRMED** (3C.05–3C.08): longitudinal bar ("continental"-style), ladder, and bar-pair patterns. FR2023 says high-visibility patterns are "supported by research for visibility and conspicuity".

11. **Markings:**
    - HOV diamond: CONFIRMED (3E.03).
    - Bus lane BUS ONLY words: CONFIRMED (3E.03).
    - **Red-coloured transit lanes: CONFIRMED as part of the 11th Ed. Manual** (3H.07; the IA-22 interim approval was terminated by the 11th Ed. rule). Red must cover the full lane width, and only in lanes general traffic may not use.
    - Green bike pavement: in the Manual (3H.06). Bicycle lane symbol: 9E.01.
    - STOP word: 3B.21 ¶3.
    - SCHOOL: 7C.02.
    - YIELD: the word at roundabouts (3D.05) and YIELD AHEAD (3B.22).
    - Yield line: solid white isosceles triangles (3B.19 ¶10). "Shark's teeth" is an informal name and does not appear in the text.
    - **SLOW: UNVERIFIED.** It is not found in TMUTCD Part 3.

12. **Seat belts, helmets:**
    - Seat belts: CA-DH says belts are required for driver and passengers. IIHS (pointer): every state except New Hampshire requires adult front-seat belts; 36 + DC primary, 14 secondary; 35 jurisdictions cover all seats.
    - Motorcycle helmets: IIHS Dec 2026: 17 states + DC universal, 30 partial, 3 none (IL, IA, NH). NY-MC: all riders and passengers. **CONFIRMED that laws range from universal to partial.**
    - Bicycle helmets: IIHS lists 21 states + DC with youth laws (ages range up to "11 and younger" … "17 and younger"); CA is under 18.
    - "No federal law" for bicycle helmets is **unverified by a primary source**. IIHS lists only state laws, and no federal source was opened. Local ordinances were not researched.

13. **Red-light / speed camera signs: PARTLY UNVERIFIED.**
    - TMUTCD keeps the national section titles "2B.69 Photo Enforced Signs and Plaques (R10-18, R10-18a, R10-19P, R10-19aP)" and "2C.69 Photo Enforced Plaques (W16-10P, W16-10aP)". Texas deleted the content, which fits with Texas banning cameras.
    - US-FR2023 terminated IA-12 "Traffic Signal Photo Enforced Signs", which suggests it was folded into the Manual.
    - **The national text was not read**, so the sign designs and meanings are unknown.
    - IIHS (pointer, Dec 2026): red-light cameras are permitted in 25 states and speed cameras in 31. Banned in e.g. TX, ID, ME, MS, NH, SC, WV (lists differ for each camera type).

---

## (d) Open questions

1. **Re-check against the FHWA national 11th Ed. Rev. 1 PDF.** The host was unreachable here. Every TMUTCD section number and quote should be confirmed before marking items `verified`. Priorities:
   - 2A.05 Table 2A-1
   - 2B.69 photo-enforcement signs
   - 3A.03
   - 3B.01
   - 3B.18
   - 3B.26
   - 3H.07
   - 4A.03 and 4A.04. TMUTCD 4A.02 says Texas law is the "primary source" for signal meanings, so check whether the national MUTCD 11th Ed. contains the same turn-on-red wording in 4A.03.
2. **TMUTCD Part 3 file status:** the PDF carries "REVISION 1 FINAL DRAFT FOR PUBLIC COMMENTS" (Nov 2025). Confirm the adopted Part 3 text matches.
3. **Conflict inside official sources:**
   - CA-DH says "A single solid yellow line marks the center of a road with two-way traffic."
   - TX 3B.01 ¶5 (national-format Standard) says "A single solid yellow line shall not be used as a center line marking on a two-way roadway."
   - Do not teach "single solid yellow = center line".
4. **"Priority to the right"** in the US is only a tie-break rule (simultaneous arrival). The Compare mode should not present it as the continental Europe rule.
5. **Left turn on red** from a two-way street into a one-way street is allowed in some states (per general knowledge). **Not verified.** Keep to "one-way into one-way" unless a state source is added.
6. Several sources were blocked or not opened. Retry them from another network:
   - CA Vehicle Code §§21458, 21453, 22454 (HTTP 403).
   - NHTSA pages (HTTP 403).
   - FHWA safety pages on highways.dot.gov (HTTP 403).
   - Indiana IMUTCD (timeout).
7. **Painted "SLOW"**: does the national MUTCD list it? Not found in TMUTCD Part 3.
8. **Horn-prohibited sign**: absence not confirmed in the national text. Some cities post local "no honking" signs, but these are not MUTCD devices (unverified).
9. **Emergency-vehicle rule wording**: FL uses "closest edge of the curb". Decide the Simple Mode phrasing, e.g. "Pull over to the side, usually the right, and stop."
10. **Bicycle-helmet "no federal law"** and local ordinances: find a federal (NHTSA/CPSC) statement if the app will say this.
11. School signs are fluorescent yellow-green. The spec's design tokens for "US warning = yellow" need a second colour for school, pedestrian and bicycle signs.

## (e) Phase 2 follow-up (2026-12-22)

- **The main limitation above is mostly gone.** The full national manual, 11th Edition, December 2023, was opened from an archived copy, and the cited sections were read: https://web.archive.org/web/20261211141640/https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/mutcd11thedition.pdf. Section and figure numbers on the cards were checked in it.
- **Revision 1 (December 2025) is still unread.** Archived copies of its parts returned only error pages.
- **Correction:** the note that turning on a red arrow is allowed after stopping is Texas text. The national manual says stop and do not turn, unless a sign or another signal allows it (4A.03).
- **Camera signs** are in the national manual (2B.69, Figure 2B-32).
- **More Florida statutes read**: 316.075, .083, .0875, .121, .122, .130, .1515, .1575, .1895, .1945, .2065 and .211.
- Still open: other states' rules; a federal statement on bicycle helmets; the Vehicle Code of California (blocked).
