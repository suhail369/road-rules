import type { RegionConfig, RegionContent } from "../../schema";
import { indiaTokens } from "../../../render/tokens/india";
import { refs, tx } from "./helpers";
import { driving } from "./driving";
import { lines } from "./lines";
import { rules } from "./rules";
import { signs } from "./signs";
import { symbols } from "./symbols";

export const config: RegionConfig = {
  id: "india", name: { en: "India", hi: "भारत" }, code: "IN", trafficKeeps: "left", speedUnit: "km/h", roundabout: "clockwise",
  pedestrianLookFirst: null, speechLang: "en-IN", signTextLangs: ["en", "hi"], tokens: indiaTokens,
  grammar: [
    { groupId: "stop", shape: "octagon", colourRole: "red", heading: tx(["A red eight-sided sign means stop.", "आठ कोनों वाला लाल निशान यानी रुकें।"]) },
    { groupId: "give-way", shape: "inverted_triangle", colourRole: "red_border", heading: tx(["A triangle pointing down means let others go first.", "नीचे की ओर नोक वाला तिकोन यानी दूसरों को पहले जाने दें।"]) },
    { groupId: "red-ring", shape: "circle", colourRole: "red_ring", heading: tx(["Red circles", "लाल गोले"]), accent: tx(["set a limit or say do not", "सीमा बताते हैं या मना करते हैं"]) },
    { groupId: "stopping", shape: "circle", colourRole: "blue_red_ring", heading: tx(["Blue with a red ring", "लाल घेरे वाला नीला"]), accent: tx(["is about stopping and waiting", "रुकने और इंतज़ार करने के बारे में"]) },
    { groupId: "blue", shape: "circle", colourRole: "blue", heading: tx(["Blue circles", "नीले गोले"]), accent: tx(["tell you what you must do", "बताते हैं कि क्या करना ज़रूरी है"]) },
    { groupId: "warning", shape: "triangle", colourRole: "red_border", heading: tx(["Red-edged triangles", "लाल किनारे वाले तिकोन"]), accent: tx(["warn you about what is ahead", "आगे की बात की चेतावनी देते हैं"]) },
    { groupId: "information", shape: "rectangle", colourRole: "information", heading: tx(["Rectangles", "चौकोर बोर्ड"]), accent: tx(["give information and directions", "जानकारी और दिशा बताते हैं"]) },
  ],
  references: [refs.mvdr, refs.irc35, refs.irc67, refs.irc65, refs.act88, refs.act, refs.child, refs.speed, refs.circular],
};

const content: RegionContent = { config, items: [...signs, ...lines, ...symbols, ...rules, ...driving] };
export default content;
