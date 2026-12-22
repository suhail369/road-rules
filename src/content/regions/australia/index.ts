import type { RegionConfig, RegionContent } from "../../schema";
import { australiaTokens } from "../../../render/tokens/australia";
import { refs, tx } from "./helpers";
import { lines } from "./lines";
import { rules } from "./rules";
import { signs } from "./signs";
import { symbols } from "./symbols";

export const config: RegionConfig = {
  id: "australia", name: { en: "Australia", hi: "ऑस्ट्रेलिया" }, code: "AU", trafficKeeps: "left", speedUnit: "km/h", roundabout: "clockwise",
  pedestrianLookFirst: "right", speechLang: "en-AU", signTextLangs: ["en"], tokens: australiaTokens,
  scopeNote: tx(["Each state and territory has its own version of the national rules. Where we know they differ, the card says so.", "हर राज्य और टेरिटरी में राष्ट्रीय नियमों का अपना रूप है। जहाँ हमें फ़र्क पता है, वहाँ कार्ड पर लिखा है।"]),
  grammar: [
    { groupId: "stop", shape: "octagon", colourRole: "red", heading: tx(["A red eight-sided sign means stop.", "आठ कोनों वाला लाल निशान यानी रुकें।"]) },
    { groupId: "give-way", shape: "inverted_triangle", colourRole: "red_border", heading: tx(["A triangle pointing down means let others go first.", "नीचे की ओर नोक वाला तिकोन यानी दूसरों को पहले जाने दें।"]) },
    { groupId: "red-ring", shape: "circle", colourRole: "red_ring", heading: tx(["Red circles", "लाल गोले"]), accent: tx(["set a limit or say do not", "सीमा बताते हैं या मना करते हैं"]) },
    { groupId: "stopping", shape: "rectangle", colourRole: "red_white", heading: tx(["White boards with red", "लाल रंग वाले सफ़ेद बोर्ड"]), accent: tx(["are about stopping and parking", "रुकने और पार्किंग के बारे में"]) },
    { groupId: "white-board", shape: "rectangle", colourRole: "white_board", heading: tx(["White boards with black words", "काले शब्दों वाले सफ़ेद बोर्ड"]), accent: tx(["give an order or a permission", "आदेश या इजाज़त देते हैं"]) },
    { groupId: "warning", shape: "diamond", colourRole: "yellow", heading: tx(["Yellow diamonds", "पीले हीरे जैसे निशान"]), accent: tx(["warn you about the road ahead", "आगे की सड़क की चेतावनी देते हैं"]) },
    { groupId: "people", shape: "diamond", colourRole: "lime", heading: tx(["Yellow-green signs", "पीले-हरे निशान"]), accent: tx(["say watch for people walking", "कहते हैं कि पैदल लोगों को देखें"]) },
    { groupId: "railway", shape: "crossbuck", colourRole: "red_board", heading: tx(["A white X", "सफ़ेद X"]), accent: tx(["marks a railway line", "रेलवे लाइन दिखाता है"]) },
    { groupId: "works", shape: "rectangle", colourRole: "orange", heading: tx(["Orange boards", "नारंगी बोर्ड"]), accent: tx(["mean road works", "यानी सड़क पर काम"]) },
    { groupId: "information", shape: "rectangle", colourRole: "information", heading: tx(["Other boards", "दूसरे बोर्ड"]), accent: tx(["give information and directions", "जानकारी और दिशा बताते हैं"]) },
  ],
  references: [refs.arr, refs.vic, refs.nsw, refs.qld1, refs.qld2, refs.sa, refs.flyer, refs.redlight, refs.cameras],
};

const content: RegionContent = { config, items: [...signs, ...lines, ...symbols, ...rules] };
export default content;
