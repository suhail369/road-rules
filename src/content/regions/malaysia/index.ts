import type { RegionConfig, RegionContent } from "../../schema";
import { malaysiaTokens } from "../../../render/tokens/malaysia";
import { refs, tx } from "./helpers";
import { lines } from "./lines";
import { rules } from "./rules";
import { signs } from "./signs";
import { symbols } from "./symbols";

export const config: RegionConfig = {
  id: "malaysia", name: { en: "Malaysia", hi: "मलेशिया" }, code: "MY", trafficKeeps: "left", speedUnit: "km/h", roundabout: "clockwise",
  pedestrianLookFirst: "right", speechLang: "en-MY", signTextLangs: ["ms"], tokens: malaysiaTokens,
  grammar: [
    { groupId: "stop", shape: "octagon", colourRole: "red", heading: tx(["A red eight-sided sign means stop.", "आठ कोनों वाला लाल निशान यानी रुकें।"]) },
    { groupId: "give-way", shape: "inverted_triangle", colourRole: "red_border", heading: tx(["A triangle pointing down means let others go first.", "नीचे की ओर नोक वाला तिकोन यानी दूसरों को पहले जाने दें।"]) },
    { groupId: "red-ring", shape: "circle", colourRole: "red_ring", heading: tx(["Red circles", "लाल गोले"]), accent: tx(["set a limit or say do not", "सीमा बताते हैं या मना करते हैं"]) },
    { groupId: "stopping", shape: "circle", colourRole: "blue_red_ring", heading: tx(["Blue with a red ring", "लाल घेरे वाला नीला"]), accent: tx(["is about parking and stopping", "पार्किंग और रुकने के बारे में"]) },
    { groupId: "blue", shape: "circle", colourRole: "blue", heading: tx(["Blue circles", "नीले गोले"]), accent: tx(["tell you where to go", "बताते हैं कि किधर जाना है"]) },
    { groupId: "blue-board", shape: "rectangle", colourRole: "blue_board", heading: tx(["Blue boards with words", "शब्दों वाले नीले बोर्ड"]), accent: tx(["give an order or a permission", "आदेश या इजाज़त देते हैं"]) },
    { groupId: "warning", shape: "diamond", colourRole: "yellow", heading: tx(["Yellow diamonds", "पीले हीरे जैसे निशान"]), accent: tx(["warn you about the road ahead", "आगे की सड़क की चेतावनी देते हैं"]) },
    { groupId: "yellow-board", shape: "rectangle", colourRole: "yellow_board", heading: tx(["Yellow boards", "पीले बोर्ड"]), accent: tx(["warn you and tell you to slow down", "चेतावनी देते हैं और धीरे चलने को कहते हैं"]) },
    { groupId: "red-board", shape: "rectangle", colourRole: "red_board", heading: tx(["Red boards", "लाल बोर्ड"]), accent: tx(["mean danger is close", "यानी खतरा पास है"]) },
    { groupId: "railway", shape: "crossbuck", colourRole: "red_border", heading: tx(["A white and red X", "सफ़ेद और लाल X"]), accent: tx(["marks a railway line", "रेलवे लाइन दिखाता है"]) },
    { groupId: "works", shape: "none", colourRole: "orange", heading: tx(["Orange signs", "नारंगी निशान"]), accent: tx(["mean road works", "यानी सड़क पर काम"]) },
    { groupId: "information", shape: "rectangle", colourRole: "information", heading: tx(["Rectangles", "चौकोर बोर्ड"]), accent: tx(["give information and directions", "जानकारी और दिशा बताते हैं"]) },
  ],
  references: [refs.signs, refs.use, refs.marks, refs.act, refs.jpj, refs.crossing, refs.police, refs.school],
};

const content: RegionContent = { config, items: [...signs, ...lines, ...symbols, ...rules] };
export default content;
