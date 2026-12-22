# Singapore — Phase 0 source research

Researched 2026-12-21. Every source marked "opened = Y" was fetched and read in this session. Rule and section numbers are given only where I read that rule's text.

Retrieval notes:
- **SSO (sso.agc.gov.sg).** WebFetch returned 403. I fetched R20, R33 and the R33 Schedule (`?ProvIds=Sc-`) as HTML with curl and converted them to text. After that, SSO began serving an AWS WAF bot challenge. I stopped and did not try to get around it, so later SSO pages (the seat belt rules 2011 and the Road Traffic Act) were **not opened**.
- **R33 Schedule.** I could read the diagram captions and descriptions as text. The diagram images themselves (served from sso.agc.gov.sg/Image/…) were refused, so I could not check sign shapes or colours in the statute. Shapes come from images in the Traffic Police handbook (BTT), which I rendered and viewed.
- **Downloaded PDFs (text-extracted).** The BTT handbook, SDRE Ch. 8 and SDRE contents page were text-extracted with pypdf. I rendered and viewed BTT pages 10, 14, 18, 34, 38, 39 and 53 (book page numbers).

---

## (a) Sources table

| Key | Title | Publisher | Edition/date stated on doc | URL | Opened? | Primary? | Access notes |
|---|---|---|---|---|---|---|---|
| SG-SSO-R33 | Road Traffic (Traffic Signs) Rules (R 33) | AGC / Singapore Statutes Online | G.N. No. S 501/1991; Revised Edition 1999 (30 Sep 1999); "Current version as at 21 Dec 2026" | https://sso.agc.gov.sg/SL/RTA1961-R33 (Schedule: `?ProvIds=Sc-`) | Y (curl) | Y | WebFetch is blocked (403). Schedule diagram images could not be fetched, so only captions were read. **This is the instrument for signs, road markings and light signals.** |
| SG-SSO-R20 | Road Traffic Rules (R 20) | AGC / SSO | G.N. No. S 171/1981; Revised Edition 1999; "as at 21 Dec 2026" | https://sso.agc.gov.sg/SL/RTA1961-R20 | Y (curl) | Y | Covers keep left, overtaking, uncontrolled junctions, roundabouts, emergency vehicles, parking lines, Demerit Points zones, yellow box and Bus Give-Way Box. |
| SG-SSO-SB2011 | Road Traffic (Motor Vehicles, Wearing of Seat Belts) Rules 2011 | AGC / SSO | ? (search snippet says in force 1 Jan 2012, unverified) | https://sso.agc.gov.sg/SL/RTA1961-S688-2011 | **N** | Y | Hit the bot challenge. Found by search only. |
| SG-TP-BTT | Basic Theory of Driving – The Official Handbook | Singapore Traffic Police | "Last updated on 2.1.2026" | https://www.police.gov.sg/-/media/SPF/Knowledge-Hub/Traffic/BT-ENG-24126.pdf | Y | Y | 90-page PDF. Paragraph numbers below (e.g. §53) are the handbook's own. This version has the "Three-Second Rule". |
| SG-TP-BTT-ALT | Basic Theory of Driving (variant file) | Singapore Traffic Police | Also says "Last updated on 2.1.2026" | https://www.police.gov.sg/docs/spf/SPF/Advisories/TP/BT-ENG-2126.pdf | Y | Y | **Differs from SG-TP-BTT** (it has the "Two-Second Rule"), so it is probably an older file. Do not cite it. |
| SG-OM-DRIVE | Driving Rules and Information ("LTA \| Driving Rules and Information") | LTA OneMotoring | No date shown | https://onemotoring.lta.gov.sg/content/onemotoring/home/driving/road_safety_and_vehicle_rules/driving-rules.html | Y | Y | Long page (about 200k characters), read in 3 passes. Sections: Traffic Signs (Mandatory/Priority/Prohibitory/Warning/Informative/Directional/EMAS), Road markings, RAG, Bus Lanes. |
| SG-OM-PARK | Parking ("LTA \| Parking") | LTA OneMotoring | "Last updated 03 December 2026" | https://onemotoring.lta.gov.sg/content/onemotoring/home/owning/ongoing-car-costs/parking.html | Y | Y | The old URL …/home/driving/parking.html now redirects (302) here. |
| SG-LTA-DRR | Driving Rules and Regulations | LTA | "Last updated 01 December 2026" | https://www.lta.gov.sg/content/ltagov/en/getting_around/driving_in_singapore/driving_rules_and_regulations.html | Y | Y | Speed limits, School Zones (Enhanced School Zones apply all day from 1 Jan 2026), Silver Zones. |
| SG-LTA-AM | Active Mobility – Rules & Code of Conduct | LTA | "Last updated 17 November 2026" | https://www.lta.gov.sg/content/ltagov/en/getting_around/active_mobility/rules_and_public_education/rules_and_code_of_conduct.html | Y | Y | Says to wear a helmet when cycling on roads. Does not say clearly whether PMDs may use roads. |
| SG-LTA-RAG | Red-Amber-Green arrows enhance road safety (media reply) | LTA Newsroom | 21 Nov 2024 | https://www.lta.gov.sg/content/ltagov/en/newsroom/2024/11/media-replies/red-amber-green-arrows-enhance-road-safety.html | Y | Y | |
| SG-LTA-SDRE-IDX | Transport Infrastructure Design Criteria & Specifications (SDRE listing) | LTA | "Last updated 17 September 2026" | https://www.lta.gov.sg/content/ltagov/en/industry_innovations/industry_matters/development_construction_specifications_resources/Transport_Infrastructure_Design_Criteria_and_Specifications.html | Y | Y | Lists **SDRE Revision J – Sep 2026, effective 1 Mar 2027**. Revision I (Mar 2026) applies until then. The URL in the search result (…development_construction_resources/…) returns 404. |
| SG-LTA-SDRE | Standard Details of Road Elements – contents page | LTA | "April 2014 Edition", "Revision J : September 2026" | https://www.lta.gov.sg/content/dam/ltagov/industry_innovations/industry_matters/development_construction_resources/Street_Work_Proposals/Standards_and_Specifications/SDRE/Content_Page_September_2026.pdf | Y | Y | Chapter 8 is "Road Markings & Signs". The contents also list "WAITING AREA FOR MOTORCYCLISTS" (that drawing was not opened). |
| SG-LTA-SDRE8 | SDRE Chapter 8 – Road Markings & Signs (drawings LTA/SDRE14/8/RMS1–RMS14) | LTA | Per-sheet revisions; e.g. RMS2 rev B Apr 2024; RMS9 sheet shows revs up to "H MAR 2026"/"I" | https://www.lta.gov.sg/content/dam/ltagov/industry_innovations/industry_matters/development_construction_resources/Street_Work_Proposals/Standards_and_Specifications/SDRE/SDRE14-8_RMS_1-14_September_2026.pdf | Y | Y | Engineering drawings, 15 sheets. Text extraction is partial and the order of the extracted text is unreliable. I cite drawing numbers only where the number appeared next to the text. |
| SG-OM-BROCHURE | Motorist Brochure ("Be A Responsible Motorist") | LTA | "Printed Date: 15/09/2014" | https://onemotoring.lta.gov.sg/content/dam/onemotoring/Motorist_Brochure.pdf | Y | Y (but **outdated**) | Its full-day bus lane hours (7.30am–8pm) are out of date. Used only as support for LTOR. |
| SG-TP-PED | Road Safety Tips for Pedestrians | SPF Traffic Police | "Last updated on 02 November 2026" | https://www.police.gov.sg/Knowledge-Hub/Traffic/Road-Safety-Tips/Road-Safety-Tips-for-Pedestrians | Y | Y | Kerb drill: Stop, Look Right, Look Left, Look Right Again. |
| SG-TP-CYC | Road Safety Tips for Cyclists | SPF Traffic Police | "Last updated on 02 November 2026" | https://www.police.gov.sg/Knowledge-Hub/Traffic/Road-Safety-Tips/Road-Safety-Tips-for-Cyclists | Y | Y | Helmets are mandatory when cycling on roads. PAB rider and pillion must also wear one. |
| SG-TP-MC | Road Safety Tips for Motorcyclists | SPF Traffic Police | "Last updated on 19 September 2026" | https://www.police.gov.sg/Knowledge-Hub/Traffic/Road-Safety-Tips/Road-Safety-Tips-for-Motorcyclists | Y | Y | Says nothing about helmets. Not useful for that item. |
| SG-TP-CAM | Speed enforcement function in red light cameras (news) | SPF | 30 Mar 2024 | https://www.police.gov.sg/media-hub/news/2024/03/20240330_speed_enforcement_function_in_red_light_cameras | Y | Y | Warning sign reads "Traffic Police Camera Zone" with a speed limit sign above it. |
| SG-TP-HELMET | Updated standards for motorcycle helmets (news) | SPF | 9 Sep 2025 | https://www.police.gov.sg/media-hub/news/2025/09/20250909_updated_standards_for_motorcycle_helmets | Y | Y | Calls helmet use "a legal requirement" but does not name the statute. |
| SG-WIKI | Road signs in Singapore | Wikipedia | – | https://en.wikipedia.org/wiki/Road_signs_in_Singapore | N | N | Seen only in search results. Not used. |

---

## (b) Concept table

Status key: ✔ = primary source opened and it supports the concept; ? = not verified; — = not used in Singapore.

### Signs
| conceptId | status | source keys | evidence (paraphrase, ≤25 words) | Local Rules Vary? |
|---|---|---|---|---|
| stop_sign | ✔ | SG-SSO-R33 (Sch Pt I "Priority signs: STOP"), SG-TP-BTT p.10 (image), SG-OM-DRIVE | Red octagon with "STOP". Stop at the transverse stop line before the junction, then give way to traffic from right and left. | N |
| give_way_sign | ✔ | SG-SSO-R33 (Sch Pt I "GIVE WAY"), SG-TP-BTT p.10 (image) | Inverted triangle with red border and "GIVE WAY". Slow down, stop if necessary, give way to traffic on the major road. | N |
| priority_road_sign | — | SG-SSO-R33 Sch Pt I | The R33 priority signs are only STOP, GIVE WAY and bus give-way. No priority-road sign is listed. | N |
| end_priority_road_sign | — | SG-SSO-R33 Sch Pt I | As above: none in the Schedule. | N |
| all_way_plaque | — | SG-SSO-R33 Sch, SG-SSO-R20, SG-TP-BTT | No all-way plaque in the Schedule captions and no all-way stop rule in the Road Traffic Rules or the handbook. | N |
| speed_limit_sign | ✔ | SG-SSO-R33 Sch ("MAXIMUM SPEED LIMIT"), SG-TP-BTT §79, SG-LTA-DRR | Circular limit sign in km/h. The default limit is 50 km/h unless a sign says otherwise. | Y – School Zones 40, Silver Zones 30/40, Friendly Streets 40 |
| no_entry_sign | ✔ | SG-SSO-R33 Sch ("NO ENTRY"), SG-OM-DRIVE | Bans entry of all vehicles unless a supplementary plate says otherwise. | N |
| no_u_turn_sign | ? | SG-SSO-R20 r.13, SG-OM-DRIVE, SG-TP-BTT §95 | No "No U-turn" sign found. The SG default is the reverse: no U-turns at junctions unless a U-turn sign allows it. Some Schedule diagrams have no caption. | N |
| no_parking_sign | ✔ (mapped) | SG-SSO-R33 Sch ("NO WAITING" diags 16a–c), SG-TP-BTT p.11, SG-OM-PARK | SG's general sign is "No Waiting": brief pick-up/drop-off only. Separate signs ban parking for buses/lorries and for small motor vehicles. | N |
| no_stopping_sign | ✔ | SG-SSO-R33 Sch ("NO STOPPING"), SG-OM-DRIVE | Bans stopping unless traffic conditions force the vehicle to stop. | N |
| one_way_sign | ✔ | SG-SSO-R33 Sch Pt III ("ONE WAY STREET", "ONE WAY TRAFFIC"), SG-TP-BTT p.20 | One-way street and one-way traffic signs show the direction of flow. | N |
| mandatory_turn_sign | ✔ | SG-SSO-R33 Sch Pt I (AHEAD ONLY, TURN LEFT/RIGHT, TURN L/R AHEAD), SG-TP-BTT p.9 | Mandatory signs: vehicles must go only in the direction of the arrow. | N |
| keep_left_right_sign | ✔ | SG-SSO-R33 Sch Pt I (KEEP LEFT/RIGHT, PASS EITHER SIDE), SG-TP-BTT p.9 | Keep left (or right) of the sign. "Pass either side" also exists. | N |
| horn_prohibited_sign | ✔ | SG-SSO-R33 Sch ("NO HORNING"), SG-OM-DRIVE, SG-TP-BTT p.13 | No sounding of horn. R33 says "except in an emergency"; the handbook and OneMotoring say "except to prevent accident(s)". | N |
| pedestrian_crossing_warning_sign | ✔ | SG-SSO-R33 Sch Pt II ("PEDESTRIAN CROSSING AHEAD"), SG-TP-BTT p.16 | Red-bordered triangle: slow down and stop for pedestrians at the designated crossing. | N |
| school_children_sign | ✔ | SG-SSO-R33 Sch Pt II ("CHILDREN", "SCHOOL ZONE DRIVE CAREFULLY"), SG-TP-BTT p.18 | "Children" triangle, plus School Zone start/end signs (yellow and blue rectangular plate) and a "STOP CHILDREN" octagon for school patrols. | N |
| sharp_curve_sign | ✔ | SG-SSO-R33 Sch Pt II (bend, double bend, series of bends, SHARP DEVIATION, CURVE ALIGNMENT MARKER 84A), SG-TP-BTT p.14 | Bend-ahead triangles: slow down, keep left, no overtaking, U-turns or parking. Sharp-deviation chevrons and curve markers are also used. | N |
| slippery_road_sign | ✔ | SG-SSO-R33 Sch Pt II ("SLIPPERY ROAD AHEAD"), SG-TP-BTT p.17 | Triangle: the road surface ahead is dangerous; slow down. | N |
| road_works_sign | ✔ | SG-OM-DRIVE (Warning: "Road works"), SG-TP-BTT §219 | Road-works warning sign. Work-zone signs are **orange diamonds** (warning) or orange rectangles (information) with black symbols. | Y – work zones use orange diamond signs |
| railway_crossing_sign | ? | SG-SSO-R33 Sch Pt II | Only advance "level crossing ahead" signs were found. No sign at the crossing itself (crossbuck type). Could not verify whether any level crossings are still in use. | – |
| railway_advance_warning_sign | ✔ | SG-SSO-R33 Sch Pt II (LEVEL CROSSING WITH/WITHOUT GATE OR BARRIER AHEAD), SG-TP-BTT p.17, SG-OM-DRIVE | Gated and ungated level-crossing-ahead triangles exist in law and in the handbook. Whether they are still used on real roads is unknown. | – |
| animal_crossing_sign | ✔ | SG-TP-BTT p.18 ("Animals"), SG-SSO-R33 Sch ("HORSES OR PONIES"), SG-OM-DRIVE ("Animals roaming") | Triangle: slow down and watch for animals. The handbook also gives wildlife-crossing advice (§160). | N |
| no_passing_zone_pennant | — | SG-SSO-R33 Sch | No pennant sign. SG uses the circular "NO OVERTAKING" sign. | N |
| hospital_sign | ? | SG-TP-BTT §47 | A "Facility signs" class exists (black on white with black border), but no hospital sign was found in any opened source. | – |
| fuel_services_sign | ? | SG-TP-BTT §47 | Same as hospital: the facility-sign class exists, but no fuel/petrol sign was found. | – |
| guide_sign_colours | ✔ | SG-TP-BTT §42–48, SG-SSO-R33 Sch Pt III note to diags 86(a)–(d), SG-OM-DRIVE | Directional signs: white on green. Expressway destinations: white on blue. Facilities: black on white. Tourist: white on brown. Older yellow-on-green signs are being phased out. | N |
| motorcycle_lane_sign | — | SG-SSO-R33 r.7, Sch | No motorcycle lanes. The closest item is a "CARS AND MOTOR CYCLES ONLY LANE" sign (diag 10B). | N |
| transit_lane_sign | — | SG-SSO-R33 r.7–8 | Only bus lanes (part-day, full-day, bus-only). No HOV/transit lanes in R33. | N |
| red_light_camera_sign | ✔ | SG-SSO-R33 Sch Pt III ("RED LIGHT CAMERA"), SG-TP-BTT p.21, SG-OM-DRIVE | Red light camera ahead: get ready to stop when the signal turns amber. | N |
| speed_camera_sign | ✔ | SG-TP-CAM | A "Traffic Police Camera Zone" sign with the speed limit above it is placed before red-light/speed cameras. R33 also has bus-lane and parking-camera signs (diags 176–177). | N |

### Lines
| conceptId | status | source keys | evidence | Local Rules Vary? |
|---|---|---|---|---|
| broken_line | ✔ | SG-TP-BTT §53(a), SG-SSO-R33 Sch (diag 150d/151), SG-SDRE8 RMS2 | Broken white centre line on two-way roads: keep left of it. You may cross it when the way ahead is clear and safe. | N |
| solid_line | ✔ | SG-TP-BTT §53(b), SG-OM-DRIVE, SG-SSO-R20 r.22(a) | Single continuous white centre line: keep left of it, no parking on either side. You may cross it only when clear and safe. | N |
| double_solid_centre_line | ✔ | SG-SSO-R33 r.7(12), SG-TP-BTT §53(c), SG-OM-DRIVE | Continuous double white lines must not be crossed (no U-turn or right turn across them). No parking on either side. | N |
| solid_broken_combination | ? | – | Not found in the R33 captions, the handbook or SDRE text. Diag 147 "Double lines and hatched markings on sharp bends" could not be viewed. | – |
| edge_line | ✔ | SG-SSO-R33 r.7(10), Sch diags 151–152(a) | The road edge is marked by a continuous or broken white line at least 300 mm wide. A 200 mm edgeline is also used. | N |
| line_colour_meaning | ✔ | SG-SSO-R33 r.7(2), r.7(6),(8),(11)–(11B), r.7(16) | Markings may be white, blue, yellow or red. Yellow: parking limits, yellow box, bus lane. Red: full-day bus lane and bus-only lane. Blue: bicycle lanes, ERP zone. | N |
| kerbside_parking_line_single | ✔ | SG-SSO-R20 r.22(c), SG-OM-DRIVE, SG-OM-PARK, SG-TP-BTT §53(d) | Single yellow line: no parking on that side 7 am–7 pm, except Sundays and public holidays. | N |
| kerbside_parking_line_double | ✔ | SG-SSO-R20 r.22(b), SG-OM-DRIVE, SG-OM-PARK, SG-TP-BTT §53(e) | Double yellow lines: no parking at any time. Immediate pick-up and drop-off is still allowed. | N |
| crossing_zigzag_white | ✔ | SG-OM-DRIVE, SG-OM-PARK, SG-TP-BTT §55(a), SG-SDRE8 | White zigzags before a zebra crossing: no parking, waiting or stopping. Do not overtake. Pedestrians must not cross on the zigzags. | N |
| kerbside_zigzag_no_parking | ✔ | SG-SSO-R20 r.1A & r.24A, SG-SSO-R33 Sch diag 152(d), SG-OM-PARK, SG-OM-DRIVE | Single yellow zigzag: no parking at any time on the road or the footpath beside it. Immediate pick-up/drop-off is allowed. Demerit-point offence. | N |
| kerbside_zigzag_no_stopping | ✔ | SG-SSO-R20 r.1A & r.24B, SG-SSO-R33 Sch, SG-OM-PARK | Double yellow zigzag: no stopping on the road or the adjacent footpath. Demerit-point offence. Exception: stopping forced by traffic conditions (R33 Schedule). | N |
| yellow_box_junction | ✔ | SG-SSO-R33 r.7(8), SG-SSO-R20 r.26, SG-TP-BTT §94 | Yellow lines joining 4 corners (often an X). Do not enter and block traffic, even on green. Three exceptions for turning vehicles. | N |
| bus_priority_box | ✔ | SG-SSO-R33 r.7(14),(15), SG-SSO-R20 r.26A, SG-OM-DRIVE, SG-TP-BTT §54(c), SG-SDRE8 (MGWTB) | Legal name "Bus Give-Way Box". White triangles and "BUS" mark the approach. Stop at the give-way line for buses leaving the stop. Never stay in the yellow box. | N |
| stop_line | ✔ | SG-SSO-R33 Sch ("TRANSVERSE MARKINGS"), SG-TP-BTT §52(b), SG-OM-DRIVE | Single white transverse line: stop close to and before it for a STOP sign, signal or police officer. | N |
| give_way_line | ✔ | SG-SSO-R33 Sch (broken double white lines), SG-TP-BTT §52(a), SG-OM-DRIVE | Parallel broken white lines: give way to traffic on the major road. | N |
| kerb_hazard_marking | ? | SG-TP-BTT (images only) | Handbook illustrations show black-and-white painted kerbs, but no opened source says what they mean. | – |
| coloured_curbs | — | SG-SSO-R20 r.22, SG-SSO-R33 r.7 | Parking and stopping limits are set by lines on the road (yellow, red transverse), not by kerb colour. No kerb-colour rules were found. | N |

### Symbols
| conceptId | status | source keys | evidence | Local Rules Vary? |
|---|---|---|---|---|
| zebra_crossing | ✔ | SG-SSO-R33 r.7(4), SG-TP-BTT §52(d),(e), §143 | Zebra markings, optionally with amber beacons or signs. Slow down and stop for pedestrians or cyclists crossing. Raised zebras also exist. | N |
| lane_arrow_straight | ✔ | SG-SSO-R33 Sch ("vehicles…may only proceed ahead"), SG-TP-BTT §56, SG-SSO-R20 r.7 | Lane arrows are binding: go only in the direction shown. | N |
| lane_arrow_turn | ✔ | SG-SSO-R33 Sch, SG-TP-BTT §56, §65 | Turn-only arrows. Get into the correct lane before the junction. | N |
| lane_arrow_combined | ✔ | SG-SSO-R33 Sch ("SHARED ARROW"; ahead-or-right; left-or-right), SG-SDRE8 ("Multi-head arrow") | Shared and multi-head arrows allow each direction shown. | N |
| merge_arrow | ✔ | SG-SSO-R33 Sch ("MERGE ARROWS"), SG-TP-BTT §57 | Two lanes merge into one. Vehicles from each lane take turns. | N |
| bicycle_lane_symbol | ✔ | SG-SSO-R33 r.7(11AC),(11B), r.8A | Bicycle symbol at intervals. Part-day lanes use a blue line; full-day lanes use a continuous chevron. Parking restrictions apply. | N |
| bus_lane_marking | ✔ | SG-SSO-R33 r.7(11)–(11AB), r.8, SG-TP-BTT §54, SG-OM-DRIVE | Part-day: yellow line. Full-day: yellow and red lines. Bus-only: red line (from 20 Apr 2026). Each has set hours and exemptions. | N |
| motorcycle_lane_marking | — | SG-SSO-R33 r.7 | No motorcycle lanes listed. (SDRE contents list a "Waiting area for motorcyclists" drawing, not opened.) | N |
| hov_diamond | — | SG-SSO-R33 r.7 | No HOV lanes or markings. | N |
| transit_lane_marking | — | SG-SSO-R33 r.7 | No transit lanes. | N |
| painted_word_stop | ? | – | Not found in R33 captions, handbook or SDRE text. | – |
| painted_word_slow | ✔ | SG-SDRE8 (deceleration-lane drawing shows "SLOW" painted per lane) | "SLOW" is painted on lanes at expressway exit deceleration lanes. R33 Part III also has a "SLOW" caption, but it is unclear whether that is a sign or a marking. | Y – mainly expressway exits |
| painted_word_school | ? | SG-TP-BTT §53(j), §229(f) | School zones use brick-red textured road surface. No painted word "SCHOOL" was verified. | – |
| painted_word_give_way | ? | SG-SSO-R33 Sch diag 156 ("Marking indicating…give way") | A give-way marking exists, but its form (word or triangle) could not be seen. SDRE MGWTB uses white triangles and "BUS". | – |
| painted_word_keep_clear | ? | SG-SSO-R33 Sch ("YELLOW BOX NEAR DRIVEWAY", "NEAR U-TURN OPENING") | No "KEEP CLEAR" word found. SG uses yellow boxes at driveways and openings instead. | – |
| speed_hump_marking | ✔ | SG-SSO-R33 Sch ("MARKINGS FOR A ROAD HUMP"), SG-TP-BTT §52(f),(g) | Road hump and bus-friendly hump markings: slow down. | N |
| accessible_parking_bay | ✔ | SG-SSO-R33 r.7(1)(d), Sch (lot "reserved for a vehicle driven by a disabled person") | Markings and signs reserve lots for vehicles of disabled persons. | N |
| hatched_keep_clear_area | ✔ | SG-TP-BTT §53(l), §54(d), SG-SSO-R33 Sch ("CHEVRON MARKINGS") | White chevron areas: no driving or parking. Red "enhanced chevron" at bus-stop separators. | N |

### Rules
| conceptId | status | source keys | evidence | Local Rules Vary? |
|---|---|---|---|---|
| traffic_side | ✔ | SG-SSO-R20 r.3, SG-TP-BTT §62 | Drive between the centre and the left-hand edge of the road (keep left). | N |
| overtaking_side | ✔ | SG-SSO-R20 r.3–4, SG-TP-BTT §71 | Overtake on the right. Passing on the left is allowed when the vehicle ahead signals right, in slow queues, or on one-way streets. | N |
| traffic_light_basics | ✔ | SG-SSO-R33 r.11, SG-TP-BTT §58 | Red: stop. Amber: stop unless too close to stop safely. Green: go, giving pedestrians precedence. A green "B" signal is for buses only. | N |
| rag_arrows | ✔ | SG-LTA-RAG, SG-OM-DRIVE, SG-SSO-R33 r.11(k)(x)–(xii), SG-TP-BTT p.45 | Right turns only when the green arrow lights. A red arrow means stop even if no oncoming traffic. Now at almost all signalised junctions. | Y – junction by junction (discretionary right turns remain at some) |
| turn_on_red | ✔ | SG-SSO-R33 r.11(k)(ix) & diag 161, SG-OM-BROCHURE (2014) | Only where a sign allows: stop at the red, then turn with caution, giving way to pedestrians and traffic. LTA's scheme is "Left Turn On Red". | Y – signed junctions only; current number unknown |
| flashing_yellow_arrow | ? | SG-SSO-R33 r.11(k)(viii), SG-TP-BTT §58 | R33 defines flashing amber and flashing amber-arrow meanings. The handbook says flashing amber means signals are faulty. A US-style permissive flashing arrow is not documented. | – |
| hook_turn | — | SG-SSO-R20 r.7–8 | Right turns are made from the right lane, moving forward to the centre of the junction. No hook turn exists. | N |
| priority_to_right | ✔ (mapping note) | SG-SSO-R20 r.11(1), SG-TP-BTT §82 | At uncontrolled junctions, give way to vehicles from your right. Exceptions apply at one-way roads (r.11(2)). | N |
| all_way_stop_rule | — | SG-SSO-R20, SG-TP-BTT | No all-way stop rule or plaque. | N |
| uncontrolled_intersection_give_way | ✔ | SG-SSO-R20 r.11(1)–(2), SG-TP-BTT §82 | Give way to the right. Right-turners also give way to straight-on traffic from all directions (handbook). | N |
| roundabout_entry_give_way | ✔ | SG-SSO-R20 r.11(3), SG-TP-BTT §89 | Give way to any vehicle or stream of vehicles approaching from your right. | N |
| roundabout_direction | ✔ (inferred) | SG-TP-BTT p.53 diagram, SG-SSO-R20 r.3 & r.11(3) | Clockwise circulation is shown in the handbook diagram and follows from keep-left plus give-way-to-right. No opened source says "clockwise". | N |
| emergency_vehicle_response | ✔ | SG-SSO-R20 r.12, SG-TP-BTT §156 | For an ambulance, fire engine, police etc. sounding a siren: pull in to the left or right edge and stop. Don't block junctions or follow closely. | N |
| school_bus_stop_rule | — | SG-SSO-R20, SG-TP-BTT | No rule requiring traffic to stop for a stopped school bus. (School buses may use bus lanes, R33 r.8(2)(d).) | N |
| pedestrian_look_first | ✔ | SG-TP-PED | Kerb drill: Stop, Look Right, Look Left, Look Right Again. R33 diag 59A also has a "LOOK" road marking for pedestrians. | N |
| pedestrian_crossing_priority | ✔ | SG-TP-BTT §143–146, SG-OM-DRIVE | Pedestrians have right of way at crossings. Turning drivers give way to pedestrians on a green man. | N |
| seatbelts | ✔ | SG-TP-BTT §102 | Everyone in the vehicle must be belted, at any age. Adults under 1.35 m need booster seats or approved adjustable belts. (The 2011 Rules were not opened.) | N |
| motorcycle_helmets | ✔ (handbook only) | SG-TP-BTT §29 DIPS table item 6, SG-TP-HELMET | Not wearing a helmet, or wearing it insecurely, is a scheduled offence. TP calls helmets a legal requirement. The statute was not opened. | N |
| bicycle_helmets | ✔ | SG-TP-CYC, SG-LTA-AM, SG-TP-BTT p.26 | Mandatory when cycling on **roads** (not paths). The PAB rider and any pillion must wear a bicycle helmet. | Y – roads only |
| school_zones | ✔ | SG-LTA-DRR, SG-SSO-R33 Sch diag 12A, 58, 164, SG-TP-BTT §228–230 | Start and end signs, red road surface, 40 km/h limit sign. Enhanced School Zone limits apply all day from 1 Jan 2026. | Y – limit is per zone; posted sign governs |

### NEW (Singapore-only or not in the concept list)
| proposed conceptId | status | source keys | evidence |
|---|---|---|---|
| silver_zone (NEW) | ✔ | SG-LTA-DRR, SG-SSO-R33 Sch diags 12B/12C, 76A-type "SILVER ZONE, SLOW DOWN", end sign; SG-TP-BTT §231–235 | Zones for elderly pedestrians. 30 or 40 km/h limit signs. Gateway signs and markings, set-back and 2-stage crossings. |
| friendly_streets (NEW) | ✔ | SG-SSO-R33 Sch diags 12D, 165A; SG-TP-BTT §224–227 | Zones for walking and cycling: 40 km/h. From 1 Jan 2026 penalties match School and Silver Zones. |
| u_turn_permitted_sign / default no-U-turn (NEW) | ✔ | SG-SSO-R20 r.13, SG-SSO-R33 Sch Pt III ("U-TURN"), SG-TP-BTT §95 | U-turns at junctions or divider openings are banned unless a U-turn sign allows them. Make the U-turn after the sign and give way to oncoming traffic. |
| no_waiting_sign (NEW / see no_parking_sign) | ✔ | SG-SSO-R33 Sch 16a–c, SG-TP-BTT p.11 | Only boarding and alighting allowed. |
| red_transverse_no_parking_lines (NEW) | ✔ | SG-SSO-R20 r.22(k), SG-SSO-R33 Sch diag 152(e) | Red transverse lines at least 1,000 mm wide: no parking from where the lines start to where they end. |
| bus_lane_types_hours (NEW detail) | ✔ | SG-SSO-R33 r.8, SG-TP-BTT §54 | Part-day lanes: Mon–Fri 7.30–9.30 am and 5–8 pm. Full-day lanes: Mon–Sat 7.30 am–11 pm. Bus-only lanes: at all times. Exemptions listed. |
| erp_charge_zone_marking (NEW) | ✔ | SG-SSO-R33 r.7(16) | 25 m blue road area or blue lines with "ERP" lettering (S 91/2026, S 291/2026). |
| work_zone_signs (NEW) | ✔ | SG-TP-BTT §219 | Orange diamond warning signs and orange rectangle information signs in work zones. |
| give_way_to_pedestrians_sign (NEW) | ✔ | SG-SSO-R33 Sch diag 57(e) | Usually on top of the traffic light. Right-turners give way to pedestrians crossing. |
| intelligent_road_studs (NEW) | ✔ | SG-SSO-R33 Sch Pt II, SG-TP-BTT §59 | Road studs blink when the green man is lit. Turning drivers give way. |
| look_marking_pedestrians (NEW) | ✔ | SG-SSO-R33 Sch diag 59A | A "LOOK" marking on the pavement reminds pedestrians to check traffic. |
| green_B_bus_signal (NEW) | ✔ | SG-SSO-R33 r.11(k)(vi), SG-TP-BTT p.45 | Green "B" light lets buses in the left lane go ahead of other traffic. |
| cars_and_motorcycles_only_lane (NEW) | ✔ | SG-SSO-R33 Sch diag 10B/10C | A lane sign restricting the lane to cars and motorcycles. |
| traffic_calming_markings (NEW) | ✔ | SG-SSO-R33 Sch, SG-TP-BTT §55(c) | Two rows of white triangles make the road look narrower so drivers slow down. |
| motorcycle_waiting_area (NEW?) | ? | SG-LTA-SDRE (contents title only) | "Waiting area for motorcyclists" drawing is listed in the contents but was not opened. Meaning not verified. |

**Counts: ✔ 61 · ? 11 · — 13** (85 listed concepts). By group: signs 20/4/6, lines 14/2/1, symbols 11/4/3, rules 16/1/3. There are also 15 NEW candidates: 14 ✔ and 1 ?.

---

## (c) Spec claim checks

1. **Keep left; km/h; roundabouts clockwise; pedestrians look right first.** Status: CONFIRMED, with one caveat on "clockwise".
   - Keep left: SG-SSO-R20 r.3.
   - km/h: R33 Schedule speed limit sign "50 km per hour"; SG-TP-BTT §79.
   - Roundabouts: give way to the right (R20 r.11(3)). The handbook diagram shows clockwise circulation, but no opened source uses the word "clockwise".
   - Look right first: SG-TP-PED kerb drill "Look Right… Look Left… Look Right Again".

2. **Reference documents.**
   - **OneMotoring "Driving rules":** CONFIRMED, page titled "LTA | Driving Rules and Information" (SG-OM-DRIVE). No date shown.
   - **OneMotoring "Parking":** CONFIRMED, but it has moved to …/home/owning/ongoing-car-costs/parking.html (last updated 3 Dec 2026). The old /driving/parking.html URL redirects.
   - **SDRE:** FOUND. Title "Standard Details of Road Elements", "April 2014 Edition", current listing **Revision J: September 2026, effective 1 March 2027**. Revision I (Mar 2026) applies until then. Markings are in **Chapter 8 "Road Markings & Signs"**, drawings LTA/SDRE14/8/RMS1–RMS14. The URLs are in SG-LTA-SDRE / SG-LTA-SDRE8. Two caveats:
     - The spec's term "road marking drawings" is right, but the SDRE is an engineering standard. Meanings come from statute.
     - The LTA page URL from search results (…development_construction_resources/…) returns 404. The working page is …development_construction_specifications_resources/….
   - **Is RTA1961-R20 correct for "Demerit Points No Parking Zone"?** CONFIRMED. The **Road Traffic Rules** (RTA1961-R20) define it in r.1A as any part of a road marked with a single yellow zigzag, including the adjacent public footpath. Rule 24A bans parking there. "Demerit Points No Stopping Zone" (double yellow zigzag) is defined the same way, and r.24B bans stopping.
   - **Which instrument governs signs and markings?** The **Road Traffic (Traffic Signs) Rules** (RTA1961-R33): G.N. No. S 501/1991, Revised Edition 1999, current version as at 21 Dec 2026. It covers:
     - sign classes (r.3)
     - lines and markings (r.7)
     - bus and bicycle lanes (r.8, 8A)
     - light signals (r.10–15)
     - a Schedule of diagrams (Parts I–III).
     There is **no separate "Road Markings Rules"**: markings sit inside R33. The parking and zigzag offences are in R20.
   - Seat belts: Road Traffic (Motor Vehicles, Wearing of Seat Belts) Rules 2011 (RTA1961-S688-2011). Found by search, **not opened**.

3. **Warning signs are red-bordered triangles.** PARTLY CONTRADICTED. Most R33 Part II warning signs are red-bordered white triangles (BTT pp.14–18, images viewed). However, several are not:
   - rectangular plates: "Elderly People", "Raised Zebra Crossing", School Zone (yellow/blue), Silver Zone, Friendly Streets
   - work-zone warning signs: **orange diamonds** (SG-TP-BTT §219).
   The app should not say "all warning signs are triangles".

4. **Yellow lines and white centre lines.**
   - Single continuous yellow line: CONFIRMED. No parking 7 am–7 pm except Sundays and public holidays (R20 r.22(c); SG-OM-PARK; BTT §53(d)).
   - Double yellow lines: CONFIRMED as "no parking at any time" (R20 r.22(b); R33 Sch). **Nuance:** "parking" excludes immediate pick-up and drop-off. OneMotoring Driving rules says: "No parking on this side of the road at all times, except for immediate pick-up and drop-off only." Content must not call double yellow lines "no stopping".
   - Single or double continuous white centre lines: CONFIRMED, no parking on either side (SG-OM-DRIVE; BTT §53(b),(c)). R20 r.22(a) words it as no parking between the road edge and any part of the unbroken white line(s).

5. **Zigzags.**
   - White zigzag: CONFIRMED. SG-OM-DRIVE: "No parking, waiting or stopping at all on the road." It carries demerit points. BTT §55(a) adds no overtaking or waiting nearby, and pedestrians must not cross on the zigzags.
   - Single yellow zigzag: CONFIRMED, no parking at any time on the road **and** the adjacent public footpath (R20 r.1A, r.24A; SG-OM-PARK: "No parking at all times on the road or on the public footpath adjacent to the road"). Demerit-point offence (SG-OM-PARK; BTT §53(f)).
   - **Pick-up/drop-off on single yellow zigzag: YES, a primary source allows it.** SG-OM-DRIVE: "No parking on this side of the road at all times, except for immediate pick-up and drop-off." SG-TP-BTT §53(f) agrees: "except for the immediate picking up and letting down of passengers".
   - Double yellow zigzag: CONFIRMED, no parking or stopping at any time on the road and adjacent footpath (R20 r.1A, r.24B; SG-OM-PARK). Demerit-point offence. The R33 Schedule adds an exception: "unless the vehicle is prevented from proceeding due to traffic conditions."

6. **Yellow box junction and Bus Priority Box.**
   - Yellow box: CONFIRMED (R33 r.7(8); R20 r.26 offence; BTT §94 with three situations where entering is allowed). The handbook drawing shows a box with a diagonal X, not full hatching.
   - Bus Priority Box: CONFIRMED. Legal name **"Bus Give-Way Box"**: R33 r.7(14) defines the Controlled Area (white triangles and "Bus"), r.7(15) the yellow Box; R20 r.26A is the duty to stop at the Bus Give-Way Line and not obstruct the Box. OneMotoring and the handbook call it "Bus Priority Box"; the handbook adds "also known as Mandatory Give-Way to Buses". SDRE calls it "Mandatory Give Way to Bus (MGWTB)".

7. **RAG arrows: turn right only on the green arrow.** CONFIRMED.
   - SG-LTA-RAG (21 Nov 2024): "vehicles can only make a right turn when the green arrow lights up."
   - SG-OM-DRIVE: drivers must stop behind the STOP line and wait for the green arrow.
   - R33 r.11(k)(x)–(xii) gives the meaning of red, amber and green arrows.
   - BTT p.45 adds: do not turn on a red arrow even if there is no oncoming traffic.

8. **Red-light camera and speed camera signs exist.** CONFIRMED.
   - Red-light camera: R33 Sch Pt III "RED LIGHT CAMERA"; BTT p.21; SG-OM-DRIVE.
   - Speed camera: SG-TP-CAM says a "Traffic Police Camera Zone" sign with the speed limit above it is placed before cameras.
   - R33 also has bus-lane camera and parking-enforcement camera signs (diags 176–177). The OneMotoring "Speed detector" sign is a speed feedback sign, not an enforcement sign.

9. **Horn prohibited sign.** CONFIRMED. R33 Sch "NO HORNING – prohibits horning except in an emergency". OneMotoring and BTT call it "No sounding of horn (Except to prevent accident)".

10. **STOP and GIVE WAY designs.** CONFIRMED from the BTT p.10 images: STOP is a red octagon with white "STOP"; GIVE WAY is an inverted white triangle with red border and "GIVE WAY". In R33 both are "Priority signs". The handbook prints them under a "Mandatory Signs" page header, which is a labelling inconsistency in the handbook.

11. **Emergency vehicles, seatbelts, helmets, school and silver zones.**
    - Emergency vehicles: CONFIRMED (R20 r.12: right of way when sounding siren, bell or multi-toned horn; draw in to the left or right edge and stop. BTT §156).
    - Seatbelts: CONFIRMED via BTT §102. Statute not opened.
    - Motorcycle helmets: CONFIRMED via the BTT DIPS offence "Rider failing to wear a helmet or wearing a helmet insecurely" and SG-TP-HELMET ("a legal requirement"). The statutory provision was **not opened** and is unverified.
    - Bicycle helmets: CONFIRMED on **roads** (SG-TP-CYC, SG-LTA-AM). The handbook also requires helmets for PAB riders. The legal instrument for the cyclist helmet rule was **not identified**, and I did not confirm that it is the Active Mobility Act. PMDs: R33 refers to PMD riders on a road "as permitted by section 5A(2) of the Act", but which roads PMDs may use was not verified.
    - School Zones: CONFIRMED (SG-LTA-DRR: Enhanced School Zones, lower limits all day from 1 Jan 2026; R33 diag 12A "SCHOOL ZONE, 40 KM/H", S 690/2025 wef 01/01/2026).
    - **Silver Zone: CONFIRMED and should be a NEW concept** (30 or 40 km/h; SG-LTA-DRR, R33 12B/12C). **Friendly Streets** is another NEW zone (40 km/h).

12. **Overtaking side.** CONFIRMED: overtake on the right (R20 r.3), with exceptions in r.4 and BTT §71.

**Other findings:**
- (i) A bus-only lane (red lines, all times) was added by S 227/2026 from 20 Apr 2026.
- (ii) Full-day bus lane hours are 7.30 am–11 pm, Mon–Sat (R33 r.8(1A)). The 2014 Motorist Brochure's 7.30 am–8 pm is out of date.
- (iii) The two TP handbook PDFs share the same "last updated" date but have different content.

---

## (d) Open questions / not verified
1. **R33 Schedule images.** I could not view any of the statute's diagrams. Shapes and colours rest on the TP handbook images. The diagrams without captions (e.g. 161 turn-on-red signs, 156 give-way marking, 36a no-horning) were not seen.
2. **Statutes not opened** because of the SSO bot check:
   - Road Traffic Act 1961 (definition of "park"; motorcycle helmet provision)
   - Seat Belt Rules 2011
   - Road Traffic (Pedestrian Crossings) Rules
   - the instrument behind the cyclist helmet rule (Active Mobility Act? or a Road Traffic bicycle conduct rule?)
   These could be retrieved manually in a browser.
3. **no_u_turn_sign:** does a "No U-turn" sign exist in SG? Not in the R33 captions, the handbook or OneMotoring. In SG the default is no U-turns unless signed.
4. **hospital_sign / fuel_services_sign:** facility-sign class confirmed (black on white), but no specific hospital or fuel sign found.
5. **Level crossings:** the signs exist in law and the handbook. Whether any level crossing is still in use in SG is unknown, which matters for whether to teach this at all. There is no crossbuck-type sign at the crossing itself.
6. **LTOR (turn on red):** legal basis confirmed (R33 r.11(k)(ix)). The current number of LTOR junctions and whether the scheme is being reduced are unknown. The only LTA explainer found is the 2014 brochure.
7. **flashing_yellow_arrow:** R33 defines the flashing amber arrow, but whether it is used in practice is undocumented. The handbook treats flashing amber as "signals out of order; give way to traffic on the right".
8. **Painted words:** STOP, SCHOOL, GIVE WAY and KEEP CLEAR were not verified. "SLOW" is verified only on expressway deceleration lanes (SDRE). Whether the R33 Part III "SLOW" item is a sign or a marking is unclear.
9. **solid_broken_combination:** not found. R33 diag 147 (double lines and hatching on sharp bends) could not be viewed.
10. **Kerb painting:** black-and-white kerbs appear in handbook illustrations, but no source gives them a meaning.
11. **"Clockwise" roundabouts:** inferred from rules and the diagram. No source states the word.
12. **SDRE drawing numbers:** only RMS2 (lane markings sheet 2), RMS3 (sheet 3, which has the zigzag yellow lines) and RMS9 (intersections, with the zigzag 350 mm note) were tied reliably to their content. Mapping other titles to RMS numbers needs a visual check of the PDF.
13. **Which TP handbook URL is canonical:** BT-ENG-24126.pdf (three-second rule) is used here. The TP landing page that links to it was not opened.
