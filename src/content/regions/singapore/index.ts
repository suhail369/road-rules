import type { RegionConfig, RegionContent } from "../../schema";
import { singaporeTokens } from "../../../render/tokens/singapore";
import { refs, tx } from "./helpers";
import { lines } from "./lines";
import { rules } from "./rules";
import { signs } from "./signs";
import { symbols } from "./symbols";

export const config: RegionConfig = {
  id: "singapore", name: { en: "Singapore", hi: "सिंगापुर" }, code: "SG", trafficKeeps: "left", speedUnit: "km/h", roundabout: "clockwise",
  pedestrianLookFirst: "right", speechLang: "en-SG", signTextLangs: ["en"], tokens: singaporeTokens,
  grammar: [
    { groupId: "stop", shape: "octagon", colourRole: "red", heading: tx(["A red eight-sided sign means stop.", "आठ कोनों वाला लाल निशान यानी रुकें।"]) },
    { groupId: "give-way", shape: "inverted_triangle", colourRole: "red_border", heading: tx(["A triangle pointing down means let others go first.", "नीचे की ओर नोक वाला तिकोन यानी दूसरों को पहले जाने दें।"]) },
    { groupId: "bus-give-way", shape: "rectangle", colourRole: "bus_give_way", heading: tx(["A dark blue bus sign means let the bus out.", "गहरे नीले रंग का बस वाला निशान यानी बस को निकलने दें।"]) },
    { groupId: "red-ring", shape: "circle", colourRole: "red_ring", heading: tx(["Red circles", "लाल गोले"]), accent: tx(["set a limit or say do not", "सीमा बताते हैं या मना करते हैं"]) },
    { groupId: "stopping", shape: "circle", colourRole: "blue_red_ring", heading: tx(["Blue with a red ring", "लाल घेरे वाला नीला"]), accent: tx(["is about waiting and stopping", "रुकने और इंतज़ार करने के बारे में"]) },
    { groupId: "blue", shape: "circle", colourRole: "blue", heading: tx(["Blue circles", "नीले गोले"]), accent: tx(["tell you where you must go", "बताते हैं कि किधर जाना ज़रूरी है"]) },
    { groupId: "warning", shape: "triangle", colourRole: "red_border", heading: tx(["Red-edged triangles", "लाल किनारे वाले तिकोन"]), accent: tx(["are the usual warning signs", "आम चेतावनी के निशान हैं"]) },
    { groupId: "works", shape: "diamond", colourRole: "orange", heading: tx(["Orange diamonds", "नारंगी हीरे जैसे निशान"]), accent: tx(["warn you about road works", "सड़क पर काम की चेतावनी देते हैं"]) },
    { groupId: "zone", shape: "square", colourRole: "zone", heading: tx(["Yellow and dark blue boards", "पीले और गहरे नीले बोर्ड"]), accent: tx(["start a zone where you must slow down", "वह इलाका शुरू करते हैं जहाँ धीरे चलना है"]) },
    { groupId: "information", shape: "rectangle", colourRole: "information", heading: tx(["Rectangles", "चौकोर बोर्ड"]), accent: tx(["give information and directions", "जानकारी और दिशा बताते हैं"]) },
  ],
  references: [refs.btt, refs.signs, refs.rules, refs.drive, refs.park, refs.zones, refs.rag, refs.sdre, refs.walk, refs.cycle, refs.helmet, refs.camera],
};

const content: RegionContent = { config, items: [...signs, ...lines, ...symbols, ...rules] };
export default content;
