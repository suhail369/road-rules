import type { ContentItem, MarkingSpec, RoadSegmentSpec, VisualSpec } from "../../schema";
import { make, src } from "./helpers";

const road = (spec: RoadSegmentSpec): VisualSpec => ({ kind: "road", spec });
const mark = (spec: MarkingSpec): VisualSpec => ({ kind: "marking", spec });
type V = NonNullable<RoadSegmentSpec["vehicles"]>;
const you = (y = 0.72, at = 0.75): V[number] => ({ kind: "car", at, y, heading: "up" });
const oncoming = (y = 0.25, at = 0.25): V[number] => ({ kind: "car", at, y, heading: "down" });
const centre = { at: 0.5, colour: "markYellow", pattern: "broken", dash: "centre" } as const;
const passing = (allowed: boolean) => ({ from: { at: 0.75, y: 0.56 }, to: { at: 0.28, y: 0.2 }, allowed });

export const lines: ContentItem[] = [
  ...make("lines", "line_patterns", [
    { slug: "broken-line", title: ["Broken yellow line", "टूटी पीली लाइन"], tag: ["Yellow · broken line", "पीली · टूटी लाइन"],
      simple: ["Cars come towards you on the other side. You may cross to pass when it is safe and you can see far ahead.", "दूसरी तरफ़ सामने से गाड़ियाँ आती हैं। सुरक्षित हो और दूर तक दिखे तो आगे निकलने के लिए पार कर सकते हैं।"],
      rule: ["A broken yellow centre line separates two directions of traffic. Drivers in either direction may cross it to pass with care.", "टूटी पीली बीच की लाइन दो दिशाओं की गाड़ियों को अलग करती है। दोनों दिशाओं के चालक सावधानी से आगे निकलने के लिए इसे पार कर सकते हैं।"],
      visual: road({ lines: [centre], vehicles: [you()], moves: [passing(true)] }), alt: ["Road from above with a broken yellow centre line. An arrow with a tick crosses it from the right side.", "ऊपर से दिखती सड़क, बीच में टूटी पीली लाइन। दाईं तरफ़ से सही के निशान वाला तीर उसे पार करता है।"], src: [src("mutcd", "Section 3B.01, par. 04; Figure 3B-1")] },
    { slug: "double-solid-centre-line", title: ["Two solid yellow lines", "दो पूरी पीली लाइनें"], tag: ["Yellow · 2 solid lines", "पीली · 2 पूरी लाइनें"],
      simple: ["Do not cross these lines to pass, from either side.", "आगे निकलने के लिए इन लाइनों को किसी भी तरफ़ से पार न करें।"],
      rule: ["Crossing to pass is prohibited for traffic in both directions.", "आगे निकलने के लिए पार करना दोनों दिशाओं में मना है।"],
      except: [["Florida: to get around an obstruction, to turn left into or out of a driveway, alley or private road, or to pass a bicycle, if you do it safely and briefly.", "फ़्लोरिडा: रुकावट से बचने के लिए, ड्राइववे, गली या निजी सड़क में बाएँ मुड़ने या वहाँ से निकलने के लिए, या साइकिल से आगे निकलने के लिए, सुरक्षित और थोड़ी देर के लिए।"]],
      vary: ["What you may cross for, such as a driveway or a U-turn, is state law.", "किस काम के लिए पार कर सकते हैं, जैसे ड्राइववे या यू-टर्न, यह राज्य का कानून तय करता है।"],
      visual: road({ lines: [{ at: 0.5, colour: "markYellow", pattern: "solid", count: 2 }], vehicles: [you(), oncoming(0.72, 0.2)], moves: [passing(false)] }), alt: ["Road with two solid yellow centre lines. An arrow with a cross shows that you may not pass over them.", "बीच में दो पूरी पीली लाइनों वाली सड़क। काटे के निशान वाला तीर बताता है कि इन्हें पार करके आगे नहीं निकल सकते।"], src: [src("mutcd", "Section 3B.01, par. 04; Figure 3B-1"), src("flZone", "(2), (3)")] },
    { slug: "solid-broken-combination", title: ["Solid and broken together", "पूरी और टूटी लाइन साथ में"], tag: ["Yellow · 1 solid + 1 broken", "पीली · 1 पूरी + 1 टूटी"],
      simple: ["Look at the line closer to you. If it is broken you may pass with care, if it is solid you may not.", "अपने पास वाली लाइन देखें। वह टूटी हो तो सावधानी से आगे निकल सकते हैं, पूरी हो तो नहीं।"],
      rule: ["Traffic next to the broken line may cross to pass with care. Traffic next to the solid line may not cross to pass.", "टूटी लाइन की तरफ़ वाली गाड़ियाँ सावधानी से आगे निकलने के लिए पार कर सकती हैं। पूरी लाइन की तरफ़ वाली गाड़ियाँ नहीं कर सकतीं।"],
      visual: road({ lines: [{ at: 0.482, colour: "markYellow", pattern: "solid" }, { at: 0.518, colour: "markYellow", pattern: "broken", dash: "centre" }], vehicles: [you()], moves: [passing(true), { from: { at: 0.14, y: 0.25 }, to: { at: 0.6, y: 0.9 }, allowed: false }] }),
      alt: ["Road with a solid yellow line on the left and a broken yellow line on the right. Passing has a tick from the broken side and a cross from the solid side.", "बीच में बाईं ओर पूरी और दाईं ओर टूटी पीली लाइन। टूटी तरफ़ से आगे निकलने पर सही और पूरी तरफ़ से काटे का निशान है।"], src: [src("mutcd", "Section 3B.01, par. 04; Figure 3B-1")] },
    { slug: "lane-line", title: ["Broken white line", "टूटी सफ़ेद लाइन"], tag: ["White · broken line", "सफ़ेद · टूटी लाइन"],
      simple: ["All cars here go the same way. You may change lanes when it is safe.", "यहाँ सारी गाड़ियाँ एक ही दिशा में जाती हैं। सुरक्षित हो तो लेन बदल सकते हैं।"],
      rule: ["White lines separate lanes going in the same direction. A broken white lane line may be crossed with care.", "सफ़ेद लाइनें एक ही दिशा की लेनों को अलग करती हैं। टूटी सफ़ेद लाइन सावधानी से पार कर सकते हैं।"],
      visual: road({ lines: [{ at: 0.03, colour: "markYellow", pattern: "solid", width: "edge" }, { at: 0.5, colour: "markWhite", pattern: "broken", dash: "centre" }, { at: 0.97, colour: "markWhite", pattern: "solid", width: "edge" }], leftEdge: "median", vehicles: [you(), { kind: "car", at: 0.27, y: 0.8, heading: "up" }], moves: [passing(true)] }),
      alt: ["Two lanes going the same way with a broken white line between them. An arrow with a tick moves to the left lane.", "एक ही दिशा की दो लेन, बीच में टूटी सफ़ेद लाइन। सही के निशान वाला तीर बाईं लेन में जाता है।"], src: [src("mutcd", "Section 3B.06")] },
    { slug: "solid-line", title: ["Solid white line", "पूरी सफ़ेद लाइन"], tag: ["White · 1 solid line", "सफ़ेद · 1 पूरी लाइन"],
      simple: ["Stay in your lane here. Changing lanes over this line is discouraged.", "यहाँ अपनी लेन में रहें। इस लाइन को पार करके लेन बदलना ठीक नहीं माना जाता।"],
      rule: ["One solid white lane line means crossing is discouraged. It is often used near intersections, turn lanes and crosswalks.", "एक पूरी सफ़ेद लेन लाइन का मतलब है कि पार करना ठीक नहीं। यह अक्सर इंटरसेक्शन, मुड़ने वाली लेन और क्रॉसवॉक के पास होती है।"],
      visual: road({ lines: [{ at: 0.03, colour: "markYellow", pattern: "solid", width: "edge" }, { at: 0.5, colour: "markWhite", pattern: "solid" }, { at: 0.97, colour: "markWhite", pattern: "solid", width: "edge" }], leftEdge: "median", vehicles: [you(0.6), { kind: "car", at: 0.27, y: 0.4, heading: "up" }] }),
      alt: ["Two lanes going the same way with one solid white line between them. Each car stays in its lane.", "एक ही दिशा की दो लेन, बीच में एक पूरी सफ़ेद लाइन। दोनों कारें अपनी लेन में हैं।"], src: [src("mutcd", "Section 3B.06")] },
    { slug: "double-solid-white-line", title: ["Two solid white lines", "दो पूरी सफ़ेद लाइनें"], tag: ["White · 2 solid lines", "सफ़ेद · 2 पूरी लाइनें"],
      simple: ["Do not change lanes here. Wait until you see a broken white line.", "यहाँ लेन न बदलें। टूटी सफ़ेद लाइन आने तक रुकें।"],
      rule: ["Two solid white lane lines mean crossing is prohibited. You often see them beside carpool lanes and near freeway ramps.", "दो पूरी सफ़ेद लाइनों का मतलब है कि पार करना मना है। ये अक्सर कारपूल लेन के पास और फ़्रीवे पर चढ़ने-उतरने की जगह दिखती हैं।"],
      visual: road({ lines: [{ at: 0.03, colour: "markYellow", pattern: "solid", width: "edge" }, { at: 0.5, colour: "markWhite", pattern: "solid", count: 2 }, { at: 0.97, colour: "markWhite", pattern: "solid", width: "edge" }], leftEdge: "median", vehicles: [you()], moves: [passing(false)] }),
      alt: ["Two lanes going the same way with two solid white lines between them. An arrow with a cross shows no lane change.", "एक ही दिशा की दो लेन, बीच में दो पूरी सफ़ेद लाइनें। काटे के निशान वाला तीर बताता है कि लेन नहीं बदल सकते।"], src: [src("mutcd", "Section 3B.06, par. 12"), src("caRoads", "Double Solid White Lines")] },
    { slug: "edge-line", title: ["Edge lines", "किनारे की लाइनें"], tag: ["White on the right · yellow on the left", "दाईं ओर सफ़ेद · बाईं ओर पीली"],
      simple: ["White marks the right edge. On a one-way road, yellow marks the left edge.", "सफ़ेद लाइन दायाँ किनारा दिखाती है। वन-वे सड़क पर पीली लाइन बायाँ किनारा दिखाती है।"],
      rule: ["The right edge line is solid white. On divided highways, one-way streets and ramps, the left edge line is solid yellow. On these roads, if the white line is on your left and the yellow on your right, you are going the wrong way.", "दाएँ किनारे की लाइन पूरी सफ़ेद होती है। बीच में बँटे हाईवे, वन-वे सड़क और रैंप पर बाएँ किनारे की लाइन पूरी पीली होती है। ऐसी सड़क पर अगर सफ़ेद आपके बाएँ और पीली दाएँ हो, तो आप ग़लत दिशा में हैं।"],
      visual: road({ leftEdge: "median", lines: [{ at: 0.05, colour: "markYellow", pattern: "solid", width: "wide" }, { at: 0.5, colour: "markWhite", pattern: "broken", dash: "centre" }, { at: 0.95, colour: "markWhite", pattern: "solid", width: "wide" }], vehicles: [you()] }),
      alt: ["One side of a divided road, with a solid yellow line at the left edge and a solid white line at the right edge.", "बँटी हुई सड़क का एक हिस्सा, बाएँ किनारे पर पूरी पीली और दाएँ किनारे पर पूरी सफ़ेद लाइन।"], src: [src("mutcd", "Section 3B.09")] },
    { slug: "two-way-left-turn-lane", title: ["Center left-turn lane", "बीच की बाएँ मुड़ने वाली लेन"], tag: ["Yellow · solid outside, broken inside", "पीली · बाहर पूरी, अंदर टूटी"],
      simple: ["Use this middle lane only to turn left. Cars from both directions use it, so watch for one facing you.", "यह बीच की लेन सिर्फ़ बाएँ मुड़ने के लिए है। दोनों दिशाओं की गाड़ियाँ इसमें आती हैं, इसलिए सामने देखें।"],
      rule: ["Each side has a solid yellow line on the outside and a broken yellow line on the inside. The lane is for left turns by traffic in either direction. It is not for passing.", "दोनों तरफ़ बाहर पूरी और अंदर टूटी पीली लाइन होती है। यह लेन दोनों दिशाओं की गाड़ियों के बाएँ मुड़ने के लिए है। यह आगे निकलने के लिए नहीं है।"],
      vary: ["How far you may drive in it is state law. In California it is at most 200 feet (about 60 metres).", "इसमें कितनी दूर चल सकते हैं, यह राज्य का कानून है। कैलिफ़ोर्निया में ज़्यादा से ज़्यादा 200 फ़ीट (करीब 60 मीटर)।"],
      visual: mark({ type: "two_way_left" }), alt: ["Road with a middle lane between yellow lines, solid outside and broken inside, with white left-turn arrows from both directions.", "सड़क के बीच में पीली लाइनों वाली लेन, बाहर पूरी और अंदर टूटी लाइन, दोनों दिशाओं से बाएँ मुड़ने के सफ़ेद तीर।"], src: [src("mutcd", "Section 3B.05; Figure 3B-7"), src("caRoads", "Center Left Turn Lanes")] },
  ]),
  ...make("lines", "line_colour", [
    { slug: "line-colour-meaning", title: ["White or yellow?", "सफ़ेद या पीली?"], tag: ["Yellow = two ways · white = one way", "पीली = दो दिशा · सफ़ेद = एक दिशा"],
      simple: ["Yellow lines keep apart cars going opposite ways. White lines keep apart cars going the same way.", "पीली लाइनें आमने-सामने की गाड़ियों को अलग रखती हैं। सफ़ेद लाइनें एक ही दिशा की गाड़ियों को अलग रखती हैं।"],
      rule: ["Yellow separates opposite directions, and marks the left edge of divided and one-way roads. White separates lanes in the same direction, and marks the right edge. The pattern tells you whether you may cross.", "पीला रंग उल्टी दिशाओं को अलग करता है और बँटी या वन-वे सड़क का बायाँ किनारा दिखाता है। सफ़ेद रंग एक ही दिशा की लेनों को अलग करता है और दायाँ किनारा दिखाता है। लाइन पूरी है या टूटी, उससे पता चलता है कि पार कर सकते हैं या नहीं।"],
      visual: road({ lines: [{ at: 0.26, colour: "markWhite", pattern: "broken", dash: "centre" }, { at: 0.5, colour: "markYellow", pattern: "solid", count: 2 }, { at: 0.74, colour: "markWhite", pattern: "broken", dash: "centre" }, { at: 0.02, colour: "markWhite", pattern: "solid", width: "edge" }, { at: 0.98, colour: "markWhite", pattern: "solid", width: "edge" }], vehicles: [oncoming(0.3, 0.14), oncoming(0.6, 0.37), you(0.7, 0.62), you(0.4, 0.87)] }),
      alt: ["Four-lane road. Two yellow lines in the middle split the directions, and broken white lines split lanes going the same way.", "चार लेन की सड़क। बीच में दो पीली लाइनें दिशाओं को और टूटी सफ़ेद लाइनें एक दिशा की लेनों को अलग करती हैं।"], src: [src("mutcd", "Section 3A.03")] },
  ]),
  ...make("lines", "stop_give_way_lines", [
    { slug: "stop-line", title: ["Stop line", "स्टॉप लाइन"], tag: ["White · 1 thick line across", "सफ़ेद · 1 मोटी आड़ी लाइन"],
      simple: ["Stop before this line, not on it.", "इस लाइन से पहले रुकें, इसके ऊपर नहीं।"],
      rule: ["The line shows where you must stop for a STOP sign, a traffic signal or another device that makes you stop. It is 12 to 24 inches wide (about 30 to 60 cm).", "यह लाइन बताती है कि STOP निशान, ट्रैफ़िक लाइट या रुकने के दूसरे इशारे पर कहाँ रुकना है। यह 12 से 24 इंच (करीब 30 से 60 सेमी) चौड़ी होती है।"],
      visual: mark({ type: "stop_line" }), alt: ["Thick white line across the right half of the road, with a car stopped before it and a crosswalk ahead.", "सड़क के दाएँ हिस्से में मोटी सफ़ेद आड़ी लाइन, उससे पहले रुकी कार और आगे क्रॉसवॉक।"], src: [src("mutcd", "Section 3B.19, pars. 01–05"), src("flStop", "(2)(a)")] },
    { slug: "give-way-line", title: ["Yield line", "रास्ता देने की लाइन"], tag: ["White · row of triangles", "सफ़ेद · तिकोनों की कतार"],
      simple: ["The triangles point at you. Let others go first here, and stop behind the line if you need to.", "तिकोन आपकी ओर इशारा करते हैं। यहाँ दूसरों को पहले जाने दें और ज़रूरत हो तो लाइन से पहले रुकें।"],
      rule: ["A row of solid white triangles pointing at approaching traffic shows where to yield. It is used only with a sign or device that makes you yield.", "आती गाड़ियों की ओर नोक वाले भरे सफ़ेद तिकोनों की कतार बताती है कि रास्ता कहाँ देना है। यह सिर्फ़ रास्ता देने वाले निशान के साथ होती है।"],
      visual: mark({ type: "yield_triangles" }), alt: ["Row of white triangles across the right lane, points towards the approaching car.", "दाईं लेन में सफ़ेद तिकोनों की कतार, नोक आती हुई कार की ओर।"], src: [src("mutcd", "Section 3B.19, pars. 08–10; Figure 3B-16"), src("caRoads", "Yield Line")] },
  ]),
  ...make("lines", "boxes", [
    { slug: "do-not-block-box", title: ["Do not block box", "यह जगह न रोकें"], tag: ["White · box or crossed lines", "सफ़ेद · डिब्बा या जाली"],
      simple: ["Do not stop inside this box. Go in only if there is room for you on the other side.", "इस डिब्बे के अंदर न रुकें। दूसरी तरफ़ जगह हो तभी अंदर जाएँ।"],
      rule: ["White lines mark an area that must not be blocked. It may be an outline, an outline with crossed lines, or the words DO NOT BLOCK or KEEP CLEAR. Signs saying the same go with it.", "सफ़ेद लाइनें वह जगह दिखाती हैं जिसे रोकना मना है। यह सिर्फ़ डिब्बा, जाली वाला डिब्बा, या DO NOT BLOCK या KEEP CLEAR शब्द हो सकते हैं। साथ में यही बताने वाले निशान होते हैं।"],
      visual: mark({ type: "box", colour: "markWhite" }), alt: ["Intersection with a white box filled with crossed white lines in the middle.", "इंटरसेक्शन के बीच में सफ़ेद जाली से भरा सफ़ेद डिब्बा।"], src: [src("mutcd", "Section 3B.26; Figure 3B-24"), src("ny5", "Right-of-Way")] },
  ]),
  ...make("lines", "kerbs", [
    { slug: "coloured-curbs", title: ["Painted curbs", "रंगे हुए किनारे"], tag: ["1 white · 2 green · 3 yellow · 4 red · 5 blue", "1 सफ़ेद · 2 हरा · 3 पीला · 4 लाल · 5 नीला"],
      simple: ["In California, the curb color tells you if you may stop. Red means never stop here.", "कैलिफ़ोर्निया में किनारे का रंग बताता है कि रुक सकते हैं या नहीं। लाल यानी यहाँ कभी न रुकें।"],
      rule: ["California: 1 white, stop only to pick up or drop off people. 2 green, park for a limited time. 3 yellow, load and unload people or goods. 4 red, no stopping, standing or parking. 5 blue, only for people with a disabled parking permit.", "कैलिफ़ोर्निया: 1 सफ़ेद, सिर्फ़ लोगों को बिठाने या उतारने के लिए रुकें। 2 हरा, सीमित समय की पार्किंग। 3 पीला, लोग या सामान चढ़ाने-उतारने के लिए। 4 लाल, रुकना, खड़े रहना और पार्किंग मना। 5 नीला, सिर्फ़ दिव्यांग परमिट वालों के लिए।"],
      except: [["Buses may stop at a red curb marked for buses.", "बसों के लिए चिह्नित लाल किनारे पर बसें रुक सकती हैं।"]],
      vary: ["The colors here are California's. The national manual lets local agencies choose, so read the signs in other states.", "यहाँ के रंग कैलिफ़ोर्निया के हैं। राष्ट्रीय किताब में हर जगह को अपने रंग चुनने की छूट है, इसलिए दूसरे राज्यों में निशान पढ़ें।"],
      visual: mark({ type: "curb_colours", colours: ["markWhite", "markGreen", "markYellow", "markRed", "markBlue"] }), alt: ["Curb painted in five numbered parts: 1 white, 2 green, 3 yellow, 4 red, 5 blue.", "पाँच नंबर वाले हिस्सों में रंगा किनारा: 1 सफ़ेद, 2 हरा, 3 पीला, 4 लाल, 5 नीला।"], src: [src("caPark", "Parking at Colored Curbs"), src("mutcd", "Section 3B.18")] },
  ]),
];
