# Australia: Phase 0 source research

Researched 2026-12-21. Scope: road signs, road markings, symbols and core rules. Fines, demerit points, licences and alcohol limits are out of scope.

**Method note.** Many official sites returned HTTP 403 to the fetch tool, so these pages were **not opened**:
- ntc.gov.au and infrastructure.gov.au
- legislation.nsw.gov.au and AustLII
- transport.vic.gov.au
- transport.nsw.gov.au (the roadsafety pages)
- tmr.qld.gov.au (HTML pages; its PDFs did open)
- dit.sa.gov.au and mylicence.sa.gov.au
- nt.gov.au and roadsafety.nt.gov.au

Where a PDF was available, I read the full text locally (PDFKit text extraction). Rule numbers below are given **only** where I read the rule text.

How this affects the evidence:
- **Victoria** has the deepest statute coverage: the full authorised Road Safety Road Rules 2017 v027.
- **NSW** evidence comes from the TfNSW Road User Handbook and nsw.gov.au pages. I could not open the NSW Road Rules 2014 themselves.
- The **national model** is the PCC consolidation of the Australian Road Rules as at 9 June 2023.

---

## (a) Sources table

| Key | Title | Publisher | Edition/date as stated | URL | Opened? | Primary? | State | Access notes |
|---|---|---|---|---|---|---|---|---|
| AU-ARR | Australian Road Rules (consolidated) | Parliamentary Counsel's Committee (approved by Infrastructure and Transport Ministers' Meeting) | "as at 9 June 2023" | https://pcc.gov.au/uniform/Australian-Road-Rules-9June2023-bookmarked.pdf | Y (full text) | Y (national model law; the cover says it has no legal effect by itself) | National | Free PDF. This is the newest consolidation I could find. The NTC page (ntc.gov.au/laws-and-regulations/australian-road-rules) returned 403, so I cannot confirm there is nothing newer. |
| AU-NTC-ARR | Australian Road Rules page | National Transport Commission | ? | https://www.ntc.gov.au/laws-and-regulations/australian-road-rules | N (403) | Y | National | Blocked |
| AU-VIC-RR | Road Safety Road Rules 2017, S.R. No. 41/2017 | Chief Parliamentary Counsel, Victoria | Authorised Version No. 027, "incorporating amendments as at 27 October 2026" | https://content.legislation.vic.gov.au/sites/default/files/2026-10/17-41sra027-authorised.pdf | Y (full text, 625 pp) | Y | VIC | Free |
| AU-VIC-LEG | Road Safety Road Rules 2017: version list | legislation.vic.gov.au | v027 in force from 27 Oct 2026 | https://www.legislation.vic.gov.au/in-force/statutory-rules/road-safety-road-rules-2017 | Y | Y | VIC | Free |
| AU-VIC-HOOK | Hook turns | Transport Victoria | ? | https://transport.vic.gov.au/road-and-active-transport/road-rules-and-safety/hook-turns | N (403) | Y | VIC | Blocked. Only the search snippet was seen. |
| AU-NSW-RR | Road Rules 2014 (NSW) | NSW Parliamentary Counsel | ? | https://legislation.nsw.gov.au/view/html/inforce/current/sl-2014-0758 | N (403) | Y | NSW | Blocked. The AustLII mirror was also 403. |
| AU-NSW-RUH | Road User Handbook | Transport for NSW | "Pub. 20.208", "02/2026", © TfNSW (2026) | https://www.nsw.gov.au/sites/default/files/2022-11/Road-User-Handbook-English.pdf | Y (full text, 212 pp) | Y (official handbook, but it carries a disclaimer that it is not a substitute for the law) | NSW | Free. Also available in 8 other languages. |
| AU-NSW-UTURN | U-turns and three-point turns | nsw.gov.au (TfNSW) | No date (© 2026 footer) | https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/roads-safety-and-rules/stopping-giving-way-turning/u-turns-three-point-turns | Y | Y | NSW | Free |
| AU-NSW-SGW | Stop and give way signs and lines | nsw.gov.au (TfNSW) | No date | https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/roads-safety-and-rules/stopping-giving-way-turning/stop-give-way-signs-lines | Y | Y | NSW | The page does not describe sign shapes or colours. |
| AU-NSW-CAM | Fixed and mobile speed cameras | nsw.gov.au (TfNSW) | No date | https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/roads-safety-and-rules/safe-driving/speed-limits-and-cameras/fixed-and-mobile-speed-cameras | Y | Y | NSW | Free |
| AU-NSW-RLC | Red-light speed cameras | nsw.gov.au (TfNSW) | No date | https://www.nsw.gov.au/driving-boating-and-transport/driving-nsw/roads-safety-and-rules/safe-driving/speed-limits-and-cameras/red-light-speed-cameras | Y | Y | NSW | Free |
| AU-NSW-SZ | School zones | Transport for NSW | ? | https://www.transport.nsw.gov.au/roadsafety/community/schools/school-zones | N (403) | Y | NSW | Blocked. The search snippet says most zones run 8–9.30am and 2.30–4pm; **unverified**. |
| AU-QLD-MUTCD1 | Queensland MUTCD Part 1: General introduction and index of signs | Qld Dept of Transport and Main Roads | May 2026 | https://www.tmr.qld.gov.au/-/media/busind/techstdpubs/Traffic-management/Manual-of-Uniform-Traffic-Control-Devices/MUTCD-Pt-1-General-introduction-and-sign-illustrations.pdf?la=en | Y (full text) | Y | QLD | Free, CC BY 4.0. Must be read with AS 1742.1-2021. |
| AU-QLD-MUTCD2 | Queensland MUTCD Part 2: Traffic control devices for general use | Qld TMR | May 2026 | https://www.tmr.qld.gov.au/_/media/busind/techstdpubs/traffic-management/manual-of-uniform-traffic-control-devices/mutcd-part-2-traffic-control-devices-for-general-use.pdf | Y (full text) | Y | QLD | Free. Supplements AS 1742.2. |
| AU-QLD-MUTCD3 | Queensland MUTCD Part 3: Traffic control for works on roads | Qld TMR | November 2025 | https://www.tmr.qld.gov.au/_/media/busind/techstdpubs/traffic-management/manual-of-uniform-traffic-control-devices/mutcd-part-3.pdf | Y (full text) | Y | QLD | Free. Must be read with AS 1742.3-2019. |
| AU-QLD-MUTCD-IDX | MUTCD landing page | Qld TMR | ? | https://www.tmr.qld.gov.au/business-industry/technical-standards-publications/manual-of-uniform-traffic-control-devices | N (403) | Y | QLD | Blocked |
| AU-AS1742.1 | AS 1742.1-2021, MUTCD Part 1 | Standards Australia | 2021 (as cited by AU-QLD-MUTCD1) | (store) | N | Y | National | **Paywalled.** Edition confirmed only through its citation in the Qld MUTCD. |
| AU-AS1742.2 | AS 1742.2:2022, MUTCD Part 2: Traffic control devices for general use | Standards Australia | 2022 (search results show "Current"; one retailer mentions Amdt 1:2026) | https://store.standards.org.au/product/as-1742-2-2022 | Opened, but the page rendered empty (JS) | Y | National | **Paywalled.** Edition is **unverified** (search results only). |
| AU-AS1742.3 | AS 1742.3-2019, MUTCD Part 3 | Standards Australia | 2019 (as cited by AU-QLD-MUTCD3) | (store) | N | Y | National | **Paywalled** |
| AU-RSERGA | National Practices for Early Childhood Road Safety Education (flyer) | Road Safety Education Reference Group of Australasia; hosted on publications.qld.gov.au | Undated (commissioned 2012) | https://publications.qld.gov.au/dataset/b547f00c-2fa9-4969-b007-d2c2d937d4c4/resource/c444c310-8919-4f5d-84fb-acaa0a6caecb/download/early-childhood-road-safety-education-flyer.pdf | Y | Y (inter-government reference group, hosted on the Qld Govt portal) | National / QLD | Free |
| AU-SA-REG | Road Traffic (Road Rules—Ancillary and Miscellaneous Provisions) Regulations 2014 | SA legislation | Version 23.11.2026 (the file says it is "not published under the Legislation Revision and Publication Act 2002") | https://www.legislation.sa.gov.au/_legislation-documents/lz/c/r/road-traffic-road-rules-ancillary-and-miscellaneous-provisions-regulations-2014/current/2014.207.un.rtf | Y (first 100k chars only) | Y | SA | Free. Unofficial RTF version. |
| AU-SA-ARR | Australian Road Rules (as in force in SA) | SA legislation | "Version: 30.3.2024" (search result only) | https://www.legislation.sa.gov.au/_legislation-documents/lz/c/r/australian-road-rules/current/2014.205.un.rtf | N | Y | SA | Not opened |
| AU-SA-DIT | Way2Go / school zones / 40 km/h FAQ | SA Dept for Infrastructure and Transport | ? | https://dit.sa.gov.au/infrastructure/projects/40-km-h-school-speed-limits/frequently-asked-questions | N (403) | Y | SA | Blocked |
| AU-NT-1991 | Traffic Regulations amendment (Regulations 1991, No. 75): bicycle helmets | NT Government Printer | Dated 20 Dec 1991 | https://legislation.nt.gov.au/api/sitecore/SubordinateLegislation/PDF?id=5309 | Y | Y, but **historic** | NT | Not current law. Not usable for the current NT exemption. |
| AU-NT-BIKE | Bicycle safety | nt.gov.au | ? | https://nt.gov.au/driving/safety/bicycle-safety | N (403) | Y | NT | Blocked |

---

## (b) Concept table

Status key:
- ✔ = exists and a primary source was opened.
- ? = exists or probably exists, but no primary source was opened for it.
- — = not used in Australia. "(inferred)" means it is absent from the sign lists and handbook I read; it is not positively confirmed.

### Signs
| conceptId | status | source keys | evidence (paraphrase) | Local Rules Vary? |
|---|---|---|---|---|
| stop_sign | ✔ | AU-VIC-RR (Sch 2; rules 67, 68), AU-QLD-MUTCD1 (§8.2), AU-NSW-RUH, AU-NSW-SGW | Stop sign R1-1 is octagonal (Qld MUTCD). Drivers must stop at the line or sign and give way. NSW also has a stop sign with three black dots at signals. | N (the 3-dot signal variant was seen in NSW only) |
| give_way_sign | ✔ | AU-VIC-RR (Sch 2; rules 69–71), AU-QLD-MUTCD1 | GIVE WAY sign R1-2 is triangular (Qld MUTCD). The inverted orientation and colours are not stated in the text I read. | N |
| priority_road_sign | — | AU-VIC-RR Sch 2/3 | No priority-road sign appears in the Vic sign schedules (inferred). | — |
| end_priority_road_sign | — | AU-VIC-RR Sch 2/3 | Not in the schedules (inferred). | — |
| all_way_plaque | — | AU-VIC-RR Sch 2/3 | No all-way plaque in the schedules (inferred). | — |
| speed_limit_sign | ✔ | AU-NSW-RUH, AU-VIC-RR r21 | White sign with the limit in a red circle, in km/h. | N |
| no_entry_sign | ✔ | AU-VIC-RR r100, Sch 2 | No entry sign exists (r100). | N |
| no_u_turn_sign | ✔ | AU-VIC-RR r39, AU-NSW-UTURN | No U-turn sign is regulatory (r39). | N |
| no_parking_sign | ✔ | AU-VIC-RR r168 | No parking sign, for a length of road or an area. | N |
| no_stopping_sign | ✔ | AU-VIC-RR r167 | No stopping sign, for a length of road or an area. | N |
| one_way_sign | ✔ | AU-VIC-RR r98 | One-way sign (r98). | N |
| mandatory_turn_sign | ✔ | AU-VIC-RR r88, r89 | Left/right turn only signs and "left lane must turn left" signs. | N |
| keep_left_right_sign | ✔ | AU-VIC-RR r99, AU-NSW-RUH | Keep left and keep right signs are regulatory; drive on the side shown. | N |
| horn_prohibited_sign | — | AU-VIC-RR r224, Sch 2 | There is no sign. Rule 224 bans horn use except to warn others or as an anti-theft device or interlock. | — |
| pedestrian_crossing_warning_sign | ✔ | AU-NSW-RUH | "Pedestrian crossing ahead" diamond warning sign. The crossing sign itself is yellow with a pair of legs. | N |
| school_children_sign | ✔ | AU-NSW-RUH, AU-VIC-RR r80 | Warning sign "Children may be crossing ahead". Children's crossing sign plus flags (r80). | N |
| sharp_curve_sign | ✔ | AU-NSW-RUH | "Sharp bend to the left ahead" and "Sharp right turn ahead" warning signs. | N |
| slippery_road_sign | ✔ | AU-NSW-RUH | "Road is slippery when wet" warning sign. | N |
| road_works_sign | ✔ | AU-NSW-RUH, AU-QLD-MUTCD3 | Temporary roadworks signs and a 40 km/h roadwork limit. **Colour is unverified.** Qld uses fluorescent orange target boards (TC2365). | Y (Qld-specific TC signs) |
| railway_crossing_sign | ✔ | AU-VIC-RR r120–122, AU-NSW-RUH | Level crossing sign (RAILWAY CROSSING); stop or give way rules apply. | N |
| railway_advance_warning_sign | ✔ | AU-NSW-RUH | "Level crossing ahead", "on side road" and "with flashing lights ahead" warning signs. | N |
| animal_crossing_sign | ✔ | AU-NSW-RUH, AU-QLD-MUTCD2 | Kangaroo and livestock signs (NSW). Stock sign W5-38 shows sheep and cattle. Qld has temporary koala and cassowary signs. | Y (Qld has extra wildlife signs) |
| no_passing_zone_pennant | — | AU-VIC-RR Sch 2 | No pennant. Australia uses a "No overtaking or passing" sign (r93) instead (inferred). | — |
| hospital_sign | ? | AU-QLD-MUTCD1 | Only a Qld "HOSPITAL ZONE" speed plate (G9-040-Q05) was found. The guide sign for a hospital was not seen. | ? |
| fuel_services_sign | ? | AU-QLD-MUTCD1 | The service series (G7/GE6 symbols) is listed. A specific fuel symbol was not seen; AS 1742 is paywalled. | ? |
| guide_sign_colours | ? | AU-QLD-MUTCD1 | Colours are "Accepted" from AS 1742.1, but the colours themselves are not stated in the free text. | ? |
| motorcycle_lane_sign | — | AU-VIC-RR Sch 2 | No motorcycle lane exists. There are only motorcycle lane-filtering signs (r151B) (inferred). | — |
| transit_lane_sign | ✔ | AU-VIC-RR r156, AU-NSW-RUH | T2 sign: at least one other person. T3 sign: at least two others. Days and times are on the sign. | Y (state exemptions differ) |
| red_light_camera_sign | ✔ | AU-NSW-RLC | NSW intersections have signs saying red-light speed cameras operate. Sign design is not described. | Y |
| speed_camera_sign | ✔ | AU-NSW-CAM, AU-QLD-MUTCD1 | NSW puts three advance warning signs before fixed cameras and says they are not legally required. Qld has TC2320 SPEED CAMERAS USED AT ROADWORKS. | Y |

### Lines
| conceptId | status | source keys | evidence | LRV? |
|---|---|---|---|---|
| broken_line | ✔ | AU-ARR r134, AU-VIC-RR r134, AU-NSW-RUH | Can cross a single broken dividing line to overtake, U-turn, enter or leave the road. | N |
| solid_line | ✔ | AU-ARR r134(3), AU-NSW-RUH | Can cross a single continuous line only to enter or leave the road, or to angle-park opposite. | N |
| double_solid_centre_line | ✔ | AU-ARR r134, AU-VIC-RR r134, AU-NSW-RUH | Model and Vic r134(3) give no exception for double continuous lines. The NSW handbook allows crossing to enter or leave by the shortest route. | **Y (NSW differs)** |
| solid_broken_combination | ✔ | AU-ARR r134(2) | A broken line on your side lets you overtake. A continuous line on your side only lets you enter or leave the road. | N |
| edge_line | ✔ | AU-VIC-RR r150 + dictionary | Continuous white edge line; do not drive on it except in listed cases. | N |
| line_colour_meaning | ✔ | AU-VIC-RR dictionary, r150, r169; AU-NSW-RUH | White dividing lines separate opposing traffic. Continuous yellow edge line = no stopping. In NSW, yellow kerb lines mark stopping restrictions and yellow lines mark tramways. | Y |
| kerbside_parking_line_single | ✔ | AU-ARR r169, AU-VIC-RR r169, AU-NSW-RUH | Continuous yellow edge line = no stopping. In NSW a broken yellow kerb line = clearway during signed hours. | Y (NSW clearway broken line) |
| kerbside_parking_line_double | — | AU-ARR r169 | Only a single continuous yellow edge line exists in the rules (inferred). | — |
| crossing_zigzag_white | ✔ | AU-NSW-RUH | NSW: zig-zag lines are sometimes marked before pedestrian crossings. **Colour not stated** in the text. | Y (NSW confirmed only) |
| kerbside_zigzag_no_parking | — | AU-NSW-RUH, AU-VIC-RR | Not found; zig-zags here are a warning only (inferred). | — |
| kerbside_zigzag_no_stopping | — | as above | Not found (inferred). | — |
| yellow_box_junction | — | AU-VIC-RR r96, r128 | Australia uses "KEEP CLEAR" markings and the blocked-intersection rule (r128). No yellow box found (inferred). | — |
| bus_priority_box | ? | — | No source found either way. | ? |
| stop_line | ✔ | AU-VIC-RR dictionary, AU-NSW-SGW | A stop line is a continuous line across the road. | N |
| give_way_line | ✔ | AU-VIC-RR dictionary, AU-NSW-SGW | A give way line is a broken line across the road. | N |
| kerb_hazard_marking | ? | — | Not found. | ? |
| coloured_curbs | ? | AU-NSW-RUH | NSW says "yellow kerb lines" are painted near the road edge. Whether paint on the kerb face is used is unclear. | ? |

### Symbols
| conceptId | status | source keys | evidence | LRV? |
|---|---|---|---|---|
| zebra_crossing | ✔ | AU-VIC-RR r81(3), AU-NSW-RUH | White lengthwise stripes, with or without a sign or twin yellow lights. Give way to pedestrians. | N |
| lane_arrow_straight | ✔ | AU-VIC-RR r92 | Traffic lane arrows: go in the direction shown. | N |
| lane_arrow_turn | ✔ | AU-VIC-RR r92 | Same as above. | N |
| lane_arrow_combined | ✔ | AU-VIC-RR r92(1)(b) | With two or more directions shown, go in one of them. | N |
| merge_arrow | ? | — | Merging rule r149 exists; a painted merge arrow was not seen. | ? |
| bicycle_lane_symbol | ✔ | AU-NSW-RUH, AU-VIC-RR r153 | Bicycle picture plus "Lane"; "Lane end" marks the end. | N |
| bus_lane_marking | ✔ | AU-VIC-RR r154(3) | Bus lane road marking: the letters "BL" or the words "bus lane". Pavement colour unverified. | ? |
| motorcycle_lane_marking | — | — | No motorcycle lanes (inferred). | — |
| hov_diamond | — | — | Not found; Australia uses T2/T3 transit lanes (inferred). | — |
| transit_lane_marking | ? | AU-VIC-RR r156 | Transit lanes are defined by signs. A painted T2/T3 marking was not seen. | ? |
| painted_word_stop | ? | — | Not seen. | ? |
| painted_word_slow | ? | — | Not seen. | ? |
| painted_word_school | ? | AU-NSW-RUH | NSW uses "dragon's teeth" in school zones (see NEW). The painted word "SCHOOL" was not seen. | ? |
| painted_word_give_way | ? | — | Not seen. | ? |
| painted_word_keep_clear | ✔ | AU-VIC-RR r96, AU-NSW-RUH | Words "keep clear" across the road; do not stop on them. | N |
| speed_hump_marking | ? | AU-NSW-RUH | Only a "Hump ahead" sign was seen; no road marking. | ? |
| accessible_parking_bay | ✔ | AU-VIC-RR r203 | Accessible parking area or sign with the accessibility symbol. | N |
| hatched_keep_clear_area | ✔ | AU-VIC-RR r138, AU-NSW-RUH | Painted (striped) island. You may not drive on one bordered by double lines. NSW allows up to 50 m in some cases when bordered by single lines. | Y |

### Rules
| conceptId | status | source keys | evidence | LRV? |
|---|---|---|---|---|
| traffic_side | ✔ | AU-VIC-RR r129, r132 | Drive near the far left and to the left of the centre line or dividing line. | N |
| overtaking_side | ✔ | AU-VIC-RR r141, AU-NSW-RUH | Overtake on the right. Passing on the left is allowed only on multi-lane roads, past right-turning vehicles, or past stationary vehicles. | N |
| traffic_light_basics | ✔ | AU-VIC-RR r56, r57, r59 | Must not enter on red. Yellow and red stopping rules apply. | N |
| rag_arrows | ✔ | AU-VIC-RR r56, r60, r64 | Red, yellow and flashing yellow traffic arrows exist. Do not enter on a red arrow (r60). | N |
| turn_on_red | ✔ | AU-VIC-RR r59(2), AU-QLD-MUTCD1 (R2-20) | Left turn on red only where a "left turn on red after stopping" sign is shown. | N (sign-based) |
| flashing_yellow_arrow | ✔ | AU-VIC-RR r64 | Turn, but give way to traffic, crossing pedestrians and (if turning right) oncoming traffic. | N |
| hook_turn | ✔ | AU-ARR r34, AU-VIC-RR r34, AU-NSW-RUH | Required at signals with a "hook turn only" sign. Bicycles may hook turn elsewhere unless a sign bans it. | Y (in practice Melbourne; location unverified) |
| priority_to_right | ✔ | AU-VIC-RR r72(2) | At an intersection with no lights or signs (not a T or roundabout), give way to vehicles from the right. | N |
| all_way_stop_rule | — | AU-VIC-RR Pt 7 | No all-way stop provision in Part 7 (inferred). | — |
| uncontrolled_intersection_give_way | ✔ | AU-VIC-RR r72, r73, AU-NSW-RUH | Give way to the right. At a T-intersection, the terminating road gives way to the continuing road. | N |
| roundabout_entry_give_way | ✔ | AU-VIC-RR r114(1), AU-NSW-RUH | Give way to any vehicle already in the roundabout (and to trams). | N |
| roundabout_direction | ✔ | AU-VIC-RR r115(1) | Drive to the left of the central island, which with left-hand traffic means clockwise. "Clockwise" is my inference, not the rule's word. | N |
| emergency_vehicle_response | ✔ | AU-VIC-RR r78, r79, r79A; AU-NSW-RUH; AU-ARR | Give way to vehicles with flashing lights or sirens. Vic: 40 km/h past stationary ones. NSW: 40 km/h if limit ≤80, slow and move over if >80. No r79A in the model. | **Y** |
| school_bus_stop_rule | ✔ | AU-NSW-RUH | NSW: do not pass a bus with flashing lights in a school bus stop zone (or a "40 when lights flash" bus) above 40 km/h. Other states not checked. | Y |
| pedestrian_look_first | ✔ | AU-RSERGA | "Look right, look left and look right again" (Stop, Look, Listen, Think). | ? (SA Way2Go reportedly says left first; not opened) |
| pedestrian_crossing_priority | ✔ | AU-VIC-RR r81(2), AU-NSW-RUH | Must give way to any pedestrian on or entering a pedestrian crossing. | N |
| seatbelts | ✔ | AU-VIC-RR r264–266, AU-NSW-RUH | Driver and passengers must wear seatbelts; child restraint rules apply. | N (exemptions vary) |
| motorcycle_helmets | ✔ | AU-VIC-RR r270, AU-NSW-RUH | Rider and passenger must wear an approved helmet, securely fastened. | N |
| bicycle_helmets | ✔ | AU-ARR r256, AU-VIC-RR r256 | An approved helmet is required. The model allows exemptions "under another law of this jurisdiction". | **Y** (NT exemption unverified) |
| school_zones | ✔ | AU-ARR r23, AU-VIC-RR r23 note, AU-NSW-RUH, AU-SA-REG r7 | The limit is whatever the school zone sign shows. NSW: 40 km/h on school days at the signed times. SA: "WHEN CHILDREN PRESENT". | **Y** |

### NEW (Australia-specific candidates)
| conceptId (NEW) | status | sources | evidence |
|---|---|---|---|
| u_turn_permitted_sign | ✔ | AU-ARR r40, AU-NSW-UTURN, AU-VIC-RR r40, r91(3), r43 | Model and NSW: no U-turn at traffic lights unless this sign is shown. **Vic r40 differs**: a U-turn at lights is banned only if a No U-turn sign is shown. |
| keep_left_unless_overtaking_sign | ✔ | AU-VIC-RR r130, AU-NSW-RUH | On roads over 80 km/h or where signed, stay out of the right lane except to overtake, turn right, etc. |
| hook_turn_only_sign | ✔ | AU-ARR r34, AU-VIC-RR Sch 2 | Sign that triggers the hook turn rule. |
| left_turn_on_red_after_stopping_sign | ✔ | AU-VIC-RR r59(2), Sch 2; AU-QLD-MUTCD1 R2-20 | Could be merged with turn_on_red. |
| clearway (sign + broken yellow kerb line) | ✔ | AU-VIC-RR r176, AU-NSW-RUH | No stopping during the signed hours. |
| dragons_teeth (school zone marking) | ✔ | AU-NSW-RUH | Paired painted triangles that warn of the 40 km/h school zone. |
| childrens_crossing_flags | ✔ | AU-VIC-RR r80, AU-NSW-RUH | Red-orange flags (NSW wording). Stop for pedestrians. |
| shared_zone | ✔ | AU-NSW-RUH, AU-VIC-RR r24, r83 | NSW 10 km/h limit; give way to pedestrians. |
| stationary_emergency_vehicle_40 | ✔ | see emergency_vehicle_response | Could be merged with emergency_vehicle_response. |

---

## (c) Spec claim checks

1. **Traffic keeps left; km/h; roundabouts clockwise; pedestrians look right first.** **Confirmed.**
   - Keep left: AU-VIC-RR r129 and r132.
   - km/h: speed-limit rules throughout.
   - Clockwise: r115 requires driving to the left of the central island. "Clockwise" is a derived description, not the rule's wording.
   - Look right first: AU-RSERGA says "Look right, look left and look right again". Caveat: a search snippet says SA DIT Way2Go teaches "left, right, left again". The page returned 403 and was **not verified**. Check it before publishing.

2. **AS 1742 series and current ARR version.** **Partly confirmed.**
   - AS 1742.1-2021 and AS 1742.3-2019 are confirmed as the editions the Qld MUTCD is read with (AU-QLD-MUTCD1, AU-QLD-MUTCD3).
   - AS 1742.2:2022 as "current" (with a possible Amdt 1:2026) comes from **search results only**. The store page would not render.
   - All AS 1742 parts are **paywalled**.
   - Qld MUTCD: Part 1 is May 2026, Part 2 is May 2026, Part 3 is November 2025.
   - I could not open any TfNSW supplement (standards.transport.nsw.gov.au appeared in search only).
   - ARR: the newest consolidation I found is PCC "as at 9 June 2023". The NTC page was blocked, so later amendment packages are **unverified**.
   - Adopting law: Vic RSRR 2017 v027 is current from 27 Oct 2026.

3. **Warning signs black-on-yellow diamonds; roadworks signs orange?**
   - Black-on-yellow diamond: **confirmed**. AU-NSW-RUH says they are "usually diamond-shaped … black on a yellow background".
   - Roadworks orange: **unverified**. Qld MUTCD Part 3 uses fluorescent orange *target boards and borders* (TC2365, TC2367) and yellow blank panels. I found no free text saying roadwork signs themselves are orange. Do not draw them orange without AS 1742.3.

4. **Transit lanes T2/T3, which states; bus lanes and colours.** **Confirmed for VIC and NSW; QLD likely; colours unverified.**
   - VIC r156: T2 needs at least one other person, T3 at least two others. Public buses, minibuses, motorbikes, taxis and trams are exempt.
   - NSW: same occupancy rule, with signed days and times. NSW also exempts taxis, hire cars, motorcycles, bicycles, and emergency and breakdown vehicles.
   - QLD: the MUTCD Part 2 plate list includes "T2/T3 VEHICLES", which suggests T2/T3 is used. The Qld road rules were not opened.
   - Local rules vary on exemptions.
   - Bus lanes: VIC r154 (bus lane) and r154A (bus only). NSW allows taxis, HC hire cars, bicycles and motorcycles in bus lanes, but not in bus-only lanes. Driving in a bus lane is allowed for up to 100 m to turn, enter or leave.
   - **Bus lane pavement colour is not verified.**

5. **Hook turns.** **Rule confirmed; location partly verified.**
   - ARR r34 and Vic r34: mandatory at intersections with traffic lights and a hook turn only sign, in four steps.
   - Bicycles: optional hook turn elsewhere (ARR r35); the NSW handbook also says this.
   - "Melbourne CBD" comes only from the Transport Victoria search snippet and RACV (secondary). The TV page returned 403. Phrase it as "where signed (mostly central Melbourne)" with needs_review.

6. **Line colours.** **Confirmed.**
   - White marks dividing lines, edge lines, stop lines and give way lines.
   - A continuous yellow edge line means no stopping (ARR and Vic r169).
   - NSW: a continuous yellow kerb line means no stopping; a broken one marks a clearway. Two continuous yellow lines run beside tramways.
   - Clearway sign: Vic r176.

7. **Give way at uncontrolled intersections; roundabout entry.** **Confirmed.**
   - Vic r72(2): going straight, give way to vehicles from the right.
   - r73: at a T-intersection, the terminating road gives way to vehicles on the continuing road.
   - r114(1): give way to any vehicle in the roundabout.

8. **Animal signs.**
   - Kangaroo and livestock/stock: **confirmed** (AU-NSW-RUH).
   - Stock sign W5-38 shows sheep and cattle: **confirmed** (AU-QLD-MUTCD2).
   - Koala and cassowary temporary wildlife signs: **confirmed** (AU-QLD-MUTCD2 §4.11.6.2).
   - Wombat: **unverified**.

9. **Red-light and speed camera signs.** **Confirmed for NSW only.**
   - NSW: three warning signs before fixed speed cameras, which NSW says are not legally required.
   - NSW: signs at red-light speed camera intersections; their design is not described.
   - Qld: TC2320 "SPEED CAMERAS USED AT ROADWORKS".
   - Other states: unverified.

10. **School zones and emergency vehicles.** **Contradicted in part.**
    - "40 km/h" is not universal. ARR r23 makes the limit whatever the school zone sign shows.
    - SA regulation 7: a "WHEN CHILDREN PRESENT" sign means the limit applies only while a child is present. The 25 km/h figure comes from search results only.
    - NSW: 40 km/h at signed times, with flashing lights and dragon's teeth. The standard hours (8–9.30, 2.30–4) are **unverified**.
    - Emergency vehicles: **confirmed that rules vary**. Vic r79A: no more than 40 km/h past a stationary or slow vehicle with flashing lights, except across a median. NSW: 40 km/h if the limit is 80 or less; if over 80, slow down and move over. The ARR 2023 model has no r79A.

11. **Keep left unless overtaking; overtaking on the left.** **Confirmed.**
    - r130: applies on multi-lane roads where the limit is over 80 km/h or a sign applies.
    - r141: overtaking on the left is allowed on multi-lane roads, past a vehicle turning right or U-turning from the centre, or past a stationary vehicle.

12. **Helmets and seatbelts.**
    - Bicycle helmets: **confirmed compulsory under the model rule** (ARR r256), with a carve-out for "another law of this jurisdiction". The **NT exception is unverified**: nt.gov.au returned 403, and secondary sources say riders aged 17+ are exempt on footpaths and shared paths.
    - Motorcycle helmets: confirmed (Vic r270).
    - Seatbelts: confirmed (Vic r264–266; NSW).
    - Vic r256 also covers e-scooters.

13. **U-turn at traffic lights.** **Contradicted if stated nationally.**
    - ARR model r40 and NSW: no U-turn at lights unless a U-turn permitted sign is shown.
    - **Victoria r40: a U-turn at lights is banned only if a No U-turn sign is shown.**
    - All states covered (ARR r43, Vic r43): no U-turn at children's, level or pedestrian crossings unless a U-turn permitted sign is shown.
    - Add a NEW concept `u_turn_permitted_sign`, marked Local Rules Vary.

14. **Stop and give way signs.** **Partly confirmed.**
    - Qld MUTCD Part 1 §8.2 says "octagonal for a STOP (R1-1) sign, triangular for GIVE WAY (R1-2)". The legends STOP and GIVE WAY come from the sign names.
    - Red colour and the inverted orientation of the triangle were **not stated in text I read**. Get them from AS 1742.2 or the diagrams in the Vic Schedule 2 (images, not text).

---

## (d) Open questions

1. Does a newer ARR consolidation or amendment package exist after 9 June 2023? The NTC site was blocked. The SA ARR version is dated 30.3.2024, which suggests later changes.
2. Is NSW crossing of double continuous lines to enter or leave the road a statutory NSW variation of r134? I saw it only in the handbook because NSW legislation was blocked. It needs a check against the NSW Road Rules 2014 text.
3. Roadworks sign colours (yellow vs orange) and bus lane pavement colour (red/green?) need AS 1742.3, AS 1742.2, or a free state page.
4. Pedestrian look order: does SA really teach "left first"? Check the dit.sa.gov.au Way2Go page in a browser.
5. School zone times for each state (NSW, VIC, QLD, WA, TAS, ACT, NT), and SA's 25 km/h figure. The official pages were blocked; only search snippets were seen.
6. The current NT bicycle helmet exemption: check the current Traffic Regulations or nt.gov.au.
7. Exact emergency vehicle "slow down and move over" rules in QLD, WA, SA, TAS, ACT and NT were not checked.
8. Concepts marked "— (inferred)" (priority road, all-way stop, yellow box, kerbside zig-zags, double yellow kerb lines, HOV diamond, motorcycle lanes) are absent from the Vic sign schedules and the NSW handbook. That is not a positive statement that they are unused. Treat them as low risk, but recheck against AS 1742.2.
9. Painted words (STOP, SLOW, SCHOOL, GIVE WAY), merge arrows and speed hump markings likely exist under AS 1742.2, but no free primary text was found.
10. The Vic sign schedules exist only as images in the PDF. To render signs accurately, someone needs to look at the PDF diagrams (Sch 2/3) directly. The Qld MUTCD Part 1 index also has sign images.

---

## (e) Phase 2 follow-up (2026-12-22)

The pictures in the sources were looked at this time, not only the text.

- **Sign pictures seen:** ARR Schedule 2 (pp. 303–318) and Schedule 3 (pp. 319–338); NSW handbook chapters on signs, crossings, school zones and road works. This settles item 14 above: STOP is a red octagon; GIVE WAY is a white triangle, point down, with a red border.
- **Road works (question 3):** NSW handbook pp. 171–172 shows workers and traffic controllers on orange boards and ROADWORK AHEAD on a yellow board.
- **Zigzag before crossings:** white, one line in the middle of the approach lane, NSW handbook pp. 116–117.
- **No stopping and no parking signs:** the red bar runs from bottom left to top right. On the no-turn signs it runs from top left to bottom right.
- **Bus, transit and truck lanes:** ARR r. 158(4) lets other drivers use them for up to 100 m, bicycle and tram lanes for up to 50 m.
- **Still open:** questions 1, 2, 4, 5, 6 and 7, bus lane surface colour, and the design of camera signs.
