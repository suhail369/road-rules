import type { RegionConfig, RegionContent } from "../../schema";
import { unitedStatesTokens } from "../../../render/tokens/unitedStates";
import { refs, tx } from "./helpers";
import { lines } from "./lines";
import { rules } from "./rules";
import { signs } from "./signs";
import { symbols } from "./symbols";

export const config: RegionConfig = {
  id: "us", name: { en: "United States", hi: "अमेरिका" }, code: "US", trafficKeeps: "right", speedUnit: "mph", roundabout: "counterclockwise",
  pedestrianLookFirst: "left", speechLang: "en-US", signTextLangs: ["en"], tokens: unitedStatesTokens,
  scopeNote: tx(["Signs and lines follow one national manual. Driving rules are state law, so each rule card says whose law it comes from.", "निशान और लाइनें एक राष्ट्रीय किताब के हिसाब से हैं। गाड़ी चलाने के नियम हर राज्य के अपने हैं, इसलिए हर नियम वाले कार्ड पर लिखा है कि वह किस राज्य का है।"]),
  grammar: [
    { groupId: "stop", shape: "octagon", colourRole: "red", heading: tx(["A red eight-sided sign means stop.", "आठ कोनों वाला लाल निशान यानी रुकें।"]) },
    { groupId: "yield", shape: "inverted_triangle", colourRole: "red_border", heading: tx(["A triangle pointing down means let others go first.", "नीचे की ओर नोक वाला तिकोन यानी दूसरों को पहले जाने दें।"]) },
    { groupId: "red", shape: "rectangle", colourRole: "red_white", heading: tx(["Red on white", "सफ़ेद पर लाल"]), accent: tx(["means do not", "यानी मना है"]) },
    { groupId: "white", shape: "rectangle", colourRole: "white_board", heading: tx(["White boards with black words", "काले शब्दों वाले सफ़ेद बोर्ड"]), accent: tx(["tell you the rule", "नियम बताते हैं"]) },
    { groupId: "warning", shape: "diamond", colourRole: "yellow", heading: tx(["Yellow diamonds", "पीले हीरे जैसे निशान"]), accent: tx(["warn you about the road ahead", "आगे की सड़क की चेतावनी देते हैं"]) },
    { groupId: "school", shape: "pentagon", colourRole: "lime", heading: tx(["Five sides, like a house", "घर जैसे पाँच कोने"]), accent: tx(["means a school", "यानी स्कूल"]) },
    { groupId: "pennant", shape: "pennant", colourRole: "yellow", heading: tx(["A yellow flag shape", "पीले झंडे जैसा निशान"]), accent: tx(["means no passing", "यानी आगे निकलना मना"]) },
    { groupId: "railroad", shape: "crossbuck", colourRole: "white", heading: tx(["A big X", "बड़ा X"]), accent: tx(["means train tracks", "यानी ट्रेन की पटरी"]) },
    { groupId: "works", shape: "diamond", colourRole: "orange", heading: tx(["Orange", "नारंगी रंग"]), accent: tx(["means road work", "यानी सड़क पर काम"]) },
    { groupId: "guide", shape: "rectangle", colourRole: "guide", heading: tx(["Green, blue and brown", "हरा, नीला और भूरा"]), accent: tx(["help you find your way", "रास्ता ढूँढने में मदद करते हैं"]) },
  ],
  references: [refs.mutcd, refs.flRight, refs.caRoads, refs.caRules, refs.ny4, refs.ny5, refs.ny6, refs.ny8, refs.nyDoh, refs.gao],
};

const content: RegionContent = { config, items: [...signs, ...lines, ...symbols, ...rules] };
export default content;
