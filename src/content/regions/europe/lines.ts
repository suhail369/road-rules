import type { ContentItem, MarkingSpec, RoadSegmentSpec, VisualSpec } from "../../schema";
import { make, src } from "./helpers";

const road = (spec: RoadSegmentSpec): VisualSpec => ({ kind: "road", spec });
const mark = (spec: MarkingSpec): VisualSpec => ({ kind: "marking", spec });
type V = NonNullable<RoadSegmentSpec["vehicles"]>;
const you = (y = 0.72, at = 0.75): V[number] => ({ kind: "car", at, y, heading: "up" });
const oncoming = (y = 0.25, at = 0.25): V[number] => ({ kind: "car", at, y, heading: "down" });
const centre = { at: 0.5, colour: "markWhite", pattern: "broken", dash: "centre" } as const;
const passing = (allowed: boolean) => ({ from: { at: 0.75, y: 0.56 }, to: { at: 0.28, y: 0.2 }, allowed });

export const lines: ContentItem[] = [
  ...make("lines", "line_patterns", [
    { slug: "broken-line", title: ["Broken white line", "टूटी सफ़ेद लाइन"], tag: ["White · long gaps", "सफ़ेद · लंबी खाली जगह"],
      simple: ["You may cross it when it is safe, for example to pass a slower car.", "सुरक्षित हो तो इसे पार कर सकते हैं, जैसे धीमी कार से आगे निकलने के लिए।"],
      rule: ["A broken line guides traffic and shows the lanes. It does not ban crossing, but you may cross only when nobody is put in danger.", "टूटी लाइन रास्ता और लेन दिखाती है। यह पार करना मना नहीं करती, पर तभी पार करें जब किसी को खतरा न हो।"],
      visual: road({ lines: [centre], vehicles: [you()], moves: [passing(true)] }), alt: ["Road from above with a broken white centre line. An arrow with a tick crosses it from the right side.", "ऊपर से दिखती सड़क, बीच में टूटी सफ़ेद लाइन। दाईं तरफ़ से सही के निशान वाला तीर उसे पार करता है।"], src: [src("conv", "Article 26(2)(a)"), src("de", "Annex 3, sign 340")] },
    { slug: "warning-line", title: ["Long dashes, short gaps", "लंबे टुकड़े, छोटी खाली जगह"], tag: ["White · short gaps", "सफ़ेद · छोटी खाली जगह"],
      simple: ["A solid line or a danger is coming. Get back to your side now.", "आगे पूरी लाइन या कोई खतरा है। अभी अपनी तरफ़ लौट आएँ।"],
      rule: ["A broken line with much shorter gaps gives warning that a solid line, and its ban on crossing, or another danger is near.", "बहुत छोटी खाली जगह वाली टूटी लाइन बताती है कि पूरी लाइन और उसकी रोक, या कोई और खतरा, पास है।"],
      visual: road({ lines: [{ at: 0.5, colour: "markWhite", pattern: "broken", dash: "warning" }], vehicles: [you(), oncoming()] }), alt: ["White centre line made of long dashes with short gaps between them.", "बीच की सफ़ेद लाइन: लंबे टुकड़े और उनके बीच छोटी खाली जगह।"], src: [src("conv", "Article 26(2)(a)(ii) and (b); Annex 2, paragraph 5"), src("ch", "Article 73(5)")] },
    { slug: "solid-line", title: ["Solid white line", "पूरी सफ़ेद लाइन"], tag: ["White · 1 solid line", "सफ़ेद · 1 पूरी लाइन"],
      simple: ["Do not cross it or drive on it. Stay on your side.", "इसे पार न करें और इस पर न चलें। अपनी तरफ़ रहें।"],
      rule: ["Vehicles may not cross or straddle the line (drive with wheels on both sides). Where it splits the two directions, keep to its right.", "गाड़ियाँ इस लाइन को पार नहीं कर सकतीं, न इसे पहियों के बीच रखकर चल सकती हैं। जहाँ यह दो दिशाओं को अलग करे, वहाँ इसके दाईं ओर रहें।"],
      visual: road({ lines: [{ at: 0.5, colour: "markWhite", pattern: "solid" }], vehicles: [you()], moves: [passing(false)] }), alt: ["Road from above with one solid white centre line. An arrow with a cross shows that you may not go over it.", "ऊपर से दिखती सड़क, बीच में एक पूरी सफ़ेद लाइन। क्रॉस वाला तीर दिखाता है कि इसे पार नहीं कर सकते।"], src: [src("conv", "Article 26(1)"), src("de", "Annex 2, sign 295")] },
    { slug: "double-solid-centre-line", title: ["Two solid white lines", "दो पूरी सफ़ेद लाइनें"], tag: ["White · 2 solid lines", "सफ़ेद · 2 पूरी लाइनें"],
      simple: ["This means the same as one solid line. Nobody may cross, from either side.", "इसका मतलब एक पूरी लाइन जैसा ही है। किसी भी तरफ़ से कोई पार नहीं कर सकता।"],
      rule: ["Two continuous lines have the same meaning as one: no crossing and no straddling.", "दो पूरी लाइनों का मतलब एक जैसा ही है: न पार करना, न उन पर चलना।"],
      visual: road({ lines: [{ at: 0.5, colour: "markWhite", pattern: "solid", count: 2 }], vehicles: [you(), oncoming()], moves: [{ from: { at: 0.75, y: 0.56 }, to: { at: 0.4, y: 0.36 }, allowed: false }] }), alt: ["Road from above with two solid white centre lines. An arrow with a cross shows that you may not go over them.", "ऊपर से दिखती सड़क, बीच में दो पूरी सफ़ेद लाइनें। क्रॉस वाला तीर दिखाता है कि पार नहीं कर सकते।"], src: [src("conv", "Article 26(1)")] },
    { slug: "solid-broken-combination", title: ["Solid and broken together", "पूरी और टूटी लाइन साथ"], tag: ["White · solid + broken", "सफ़ेद · पूरी + टूटी"],
      simple: ["Follow the line on your side. If yours is broken, you may cross when it is safe.", "अपनी तरफ़ वाली लाइन मानें। आपकी तरफ़ टूटी हो, तो सुरक्षित होने पर पार कर सकते हैं।"],
      rule: ["Drivers obey only the line on their own side. After passing a vehicle from the broken side, you may cross back.", "चालक सिर्फ़ अपनी तरफ़ की लाइन मानते हैं। टूटी तरफ़ से आगे निकलने के बाद आप वापस लौट सकते हैं।"],
      visual: road({ lines: [{ at: 0.482, colour: "markWhite", pattern: "solid" }, { at: 0.518, colour: "markWhite", pattern: "broken", dash: "centre" }], vehicles: [you(0.76)], moves: [{ from: { at: 0.75, y: 0.6 }, to: { at: 0.28, y: 0.24 }, allowed: true }] }), alt: ["Solid white line on the left with a broken white line beside it. The broken line is on your side, and an arrow with a tick crosses.", "बाईं ओर पूरी सफ़ेद लाइन और साथ में टूटी लाइन। टूटी लाइन आपकी तरफ़ है और सही के निशान वाला तीर पार करता है।"], src: [src("conv", "Article 26(3)"), src("de", "Annex 2, sign 296")] },
    { slug: "edge-line", title: ["Edge line", "किनारे की लाइन"], tag: ["White · side of the road", "सफ़ेद · सड़क का किनारा"],
      simple: ["This line shows where the road ends. It helps you at night and in fog.", "यह लाइन बताती है कि सड़क कहाँ तक है। रात और कोहरे में मदद करती है।"],
      rule: ["Edge lines make the edge of the road easier to see. Under the treaty they do not carry the no-crossing meaning of a centre line.", "किनारे की लाइनें सड़क का किनारा साफ़ दिखाती हैं। संधि के हिसाब से इनका मतलब बीच की लाइन वाली रोक नहीं है।"],
      vary: ["National law can add more. In Germany you may not stop to the left of it when there is a hard shoulder on its right.", "देश का कानून और जोड़ सकता है। जर्मनी में इसके दाईं ओर पक्की पट्टी हो, तो इसके बाईं ओर नहीं रुक सकते।"],
      visual: road({ lines: [{ at: 0.05, colour: "markWhite", pattern: "solid", width: "edge" }, { at: 0.95, colour: "markWhite", pattern: "solid", width: "edge" }, centre], vehicles: [you()] }), alt: ["Road with a solid white line along each edge and a broken white line in the middle.", "सड़क के दोनों किनारों पर पूरी सफ़ेद लाइन और बीच में टूटी सफ़ेद लाइन।"], src: [src("conv", "Article 26(4)"), src("de", "Annex 2, sign 295, point 2(a)")] },
  ]),
  ...make("lines", "line_colour", [
    { slug: "line-colour-meaning", title: ["What the colours mean", "रंगों का मतलब"], tag: ["White · yellow · blue", "सफ़ेद · पीला · नीला"],
      simple: ["White is the usual colour, even in the middle of the road. So a white line can have cars coming towards you.", "सफ़ेद आम रंग है, सड़क के बीच में भी। इसलिए सफ़ेद लाइन के पार सामने से गाड़ियाँ आ सकती हैं।"],
      rule: ["Markings are white or yellow. Blue can show parking with conditions, such as a time limit or payment.", "लाइनें सफ़ेद या पीली होती हैं। नीली लाइन शर्त वाली पार्किंग दिखा सकती है, जैसे समय सीमा या शुल्क।"],
      vary: ["Norway uses yellow between opposite directions. Switzerland uses yellow for crossings, bicycle lanes and bus lanes.", "नॉर्वे में आमने-सामने की दिशाओं के बीच पीली लाइन है। स्विट्ज़रलैंड में क्रॉसिंग, साइकिल लेन और बस लेन पीली हैं।"],
      visual: road({ lines: [centre, { at: 0.05, colour: "markWhite", pattern: "solid", width: "edge" }, { at: 0.95, colour: "markWhite", pattern: "solid", width: "edge" }], vehicles: [you(0.55), oncoming()], flow: [{ at: 0.25, heading: "down" }, { at: 0.75, heading: "up" }] }), alt: ["Two-way road where every line is white. Cars go up on the right and come down on the left.", "दो दिशा वाली सड़क, सभी लाइनें सफ़ेद। गाड़ियाँ दाईं ओर ऊपर जाती हैं और बाईं ओर नीचे आती हैं।"], src: [src("conv", "Article 29(2)"), src("de", "§ 39(5)"), src("no", "§ 21(3)"), src("ch", "Articles 74a, 74b and 77")] },
    { slug: "temporary-yellow-lines", title: ["Yellow lines at road works", "काम की जगह पीली लाइनें"], tag: ["Yellow over white", "सफ़ेद के ऊपर पीली"],
      simple: ["Follow the yellow lines and forget the white ones. The yellow lines are only there for the works.", "पीली लाइनें मानें और सफ़ेद को छोड़ दें। पीली लाइनें सिर्फ़ काम चलने तक हैं।"],
      rule: ["Temporary markings are in a different colour from the usual ones. Where both can be seen, the temporary ones count.", "अस्थायी लाइनें आम लाइनों से अलग रंग की होती हैं। दोनों दिखें तो अस्थायी लाइनें मानी जाती हैं।"],
      vary: ["Yellow in Germany and Sweden, yellow-orange in Switzerland.", "जर्मनी और स्वीडन में पीली, स्विट्ज़रलैंड में पीली-नारंगी।"],
      visual: road({ lines: [{ at: 0.5, colour: "markWhite", pattern: "broken", dash: "centre" }, { at: 0.4, colour: "markYellow", pattern: "solid", width: "edge" }, { at: 0.86, colour: "markYellow", pattern: "solid", width: "edge" }], vehicles: [you(0.6, 0.63)] }), alt: ["Two solid yellow lines make a new lane that lies over the old broken white line. Your car drives between the yellow lines.", "दो पूरी पीली लाइनें पुरानी टूटी सफ़ेद लाइन के ऊपर नई लेन बनाती हैं। आपकी कार पीली लाइनों के बीच चलती है।"], src: [src("conv", "Article 29 bis"), src("de", "§ 39(5)"), src("seSigns", "Chapter 4"), src("ch", "Article 72(2)")] },
  ]),
  ...make("lines", "stop_give_way_lines", [
    { slug: "stop-line", title: ["Stop line", "स्टॉप लाइन"], tag: ["White · 1 thick line across", "सफ़ेद · आड़ी मोटी लाइन"],
      simple: ["Stop before this line at a STOP sign or a red light. Do not let your front go over it.", "STOP निशान या लाल बत्ती पर इस लाइन से पहले रुकें। गाड़ी का अगला हिस्सा भी आगे न जाए।"],
      rule: ["Shows where to stop at a STOP sign, and also at a light signal, a level crossing or when an officer directs traffic.", "बताती है कि STOP निशान पर, और बत्ती, रेलवे क्रॉसिंग या अधिकारी के इशारे पर कहाँ रुकना है।"],
      visual: mark({ type: "stop_line" }), alt: ["Thick white line across the right lane before a crossing, with your car behind it.", "क्रॉसिंग से पहले दाईं लेन में मोटी सफ़ेद आड़ी लाइन, पीछे आपकी कार।"], src: [src("conv", "Article 27(1)"), src("de", "Annex 2, sign 294"), src("ch", "Article 75(1)")] },
    { slug: "give-way-line", title: ["Give way line", "रास्ता देने की लाइन"], tag: ["White · short blocks · triangle", "सफ़ेद · छोटे टुकड़े · तिकोन"],
      simple: ["Let cars on the other road go first. If you must wait, wait behind this line.", "दूसरी सड़क की गाड़ियों को पहले जाने दें। रुकना पड़े तो इस लाइन के पीछे रुकें।"],
      rule: ["A broken line across the lane shows the place not to pass while giving way. A triangle painted before it points at you.", "लेन के आर-पार टूटी लाइन बताती है कि रास्ता देते समय कहाँ से आगे न जाएँ। उससे पहले बना तिकोन आपकी ओर नोक करता है।"],
      vary: ["Many countries paint a row of white triangles instead, for example Switzerland.", "कई देशों में इसकी जगह सफ़ेद तिकोनों की कतार होती है, जैसे स्विट्ज़रलैंड में।"],
      visual: mark({ type: "give_way_line", rows: 1, solidTop: true }), alt: ["Row of short white blocks across the right lane, with a long white triangle pointing at the driver before it.", "दाईं लेन में छोटे सफ़ेद टुकड़ों की कतार, उससे पहले चालक की ओर नोक वाला लंबा सफ़ेद तिकोन।"], src: [src("conv", "Article 27(3); Annex 2, paragraph 33"), src("ch", "Article 75(3)")] },
  ]),
  ...make("lines", "parking_lines", [
    { slug: "kerbside-line-no-stopping", title: ["Yellow line by the kerb", "किनारे पर पीली लाइन"], tag: ["Yellow · solid · by the kerb", "पीली · पूरी · किनारे पर"],
      simple: ["In Switzerland, do not stop beside this line.", "स्विट्ज़रलैंड में इस लाइन के पास न रुकें।"],
      rule: ["In Switzerland a solid yellow line at the edge bans stopping by choice. A yellow line broken up by crosses bans parking only.", "स्विट्ज़रलैंड में किनारे की पूरी पीली लाइन अपनी मर्ज़ी से रुकना मना करती है। क्रॉस से टूटी पीली लाइन सिर्फ़ पार्किंग मना करती है।"],
      vary: ["This card is Swiss law. Kerb lines are not the same in every country.", "यह कार्ड स्विट्ज़रलैंड का कानून है। किनारे की लाइनें हर देश में एक जैसी नहीं हैं।"],
      visual: road({ rightEdge: "footpath", lines: [centre, { at: 0.92, colour: "markYellow", pattern: "solid", width: "edge", ends: true }], vehicles: [you(0.6, 0.7)] }), alt: ["Road with a solid yellow line along the right edge, beside the footpath, with a short bar at each end.", "सड़क के दाएँ किनारे पर फुटपाथ के साथ पूरी पीली लाइन, दोनों सिरों पर छोटी पट्टी।"], src: [src("ch", "Article 79a(1) and (2); Annex 2, 6.25")] },
    { slug: "blue-parking-lines", title: ["Coloured parking spaces", "रंगीन पार्किंग जगहें"], tag: ["White or blue · painted box", "सफ़ेद या नीला · बना हुआ डिब्बा"],
      simple: ["Park inside the lines. Blue lines mean there are conditions, so read the sign first.", "लाइनों के अंदर पार्क करें। नीली लाइन यानी शर्तें हैं, इसलिए पहले निशान पढ़ें।"],
      rule: ["Blue may mark places where parking is allowed under conditions, such as a time limit, payment or a type of user.", "नीला रंग वह जगह दिखा सकता है जहाँ शर्तों पर पार्किंग मान्य है, जैसे समय सीमा, शुल्क या ख़ास लोगों के लिए।"],
      vary: ["What blue means is set by each country. In Switzerland it marks the Blue Zone.", "नीले का मतलब हर देश तय करता है। स्विट्ज़रलैंड में यह Blue Zone दिखाता है।"],
      visual: mark({ type: "bays", colour: "markBlue" }), alt: ["Two parking spaces with blue lines along the right side of the road, one with a parked car.", "सड़क की दाईं तरफ़ नीली लाइनों वाली दो पार्किंग जगहें, एक में खड़ी कार।"], src: [src("conv", "Article 29(2)"), src("ch", "Article 79(2)")] },
  ]),
  ...make("lines", "zigzags", [
    { slug: "kerbside-zigzag-no-parking", title: ["Zigzag line", "ज़िगज़ैग लाइन"], tag: ["White or yellow · zigzag", "सफ़ेद या पीली · ज़िगज़ैग"],
      simple: ["Do not park along this line. It often marks a bus stop.", "इस लाइन के साथ पार्क न करें। यह अक्सर बस स्टॉप दिखाती है।"],
      rule: ["A zigzag at the side of the road bans parking on that side for as long as it runs. The word BUS or the letter A may be added.", "सड़क किनारे की ज़िगज़ैग लाइन अपनी पूरी लंबाई तक उस तरफ़ पार्किंग मना करती है। साथ में BUS या A लिखा हो सकता है।"],
      vary: ["In Germany it is white, and stopping is banned too. In Switzerland it is yellow and marks public transport stops.", "जर्मनी में यह सफ़ेद है और रुकना भी मना है। स्विट्ज़रलैंड में यह पीली है और बस-ट्राम के स्टॉप दिखाती है।"],
      visual: road({ rightEdge: "footpath", lines: [centre, { at: 0.93, colour: "markWhite", pattern: "zigzag" }], vehicles: [you(0.6, 0.7)] }), alt: ["Road with a wide white zigzag line along the right edge, beside the footpath.", "सड़क के दाएँ किनारे पर फुटपाथ के साथ चौड़ी सफ़ेद ज़िगज़ैग लाइन।"], src: [src("conv", "Article 28(3)"), src("de", "Annex 2, sign 299"), src("ch", "Article 79a(3)")] },
  ]),
];
