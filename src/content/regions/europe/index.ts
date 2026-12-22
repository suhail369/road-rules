import type { RegionConfig, RegionContent } from "../../schema";
import { europeTokens } from "../../../render/tokens/europe";
import { refs, tx } from "./helpers";
import { lines } from "./lines";
import { rules } from "./rules";
import { signs } from "./signs";
import { symbols } from "./symbols";

export const config: RegionConfig = {
  id: "europe", name: { en: "Continental Europe", hi: "मुख्यभूमि यूरोप" }, code: "EUR", trafficKeeps: "right", speedUnit: "km/h", roundabout: "counterclockwise",
  pedestrianLookFirst: "left", speechLang: "en-GB", signTextLangs: ["en", "fr", "de"], tokens: europeTokens,
  scopeNote: tx(["Most countries here share one treaty for signs and lines, but each has its own driving law, so cards say whose rule it is. The United Kingdom, Ireland, Cyprus and Malta drive on the left and are not covered.", "यहाँ के ज़्यादातर देशों में निशानों और लाइनों की एक साझा संधि है, पर हर देश का अपना ट्रैफ़िक कानून है, इसलिए कार्ड बताते हैं कि नियम किसका है। ब्रिटेन, आयरलैंड, साइप्रस और माल्टा में गाड़ियाँ बाईं ओर चलती हैं, इसलिए वे यहाँ शामिल नहीं हैं।"]),
  grammar: [
    { groupId: "stop", shape: "octagon", colourRole: "red", heading: tx(["A red eight-sided sign means stop.", "आठ कोनों वाला लाल निशान यानी रुकें।"]) },
    { groupId: "give-way", shape: "inverted_triangle", colourRole: "red_border", heading: tx(["A triangle pointing down means let others go first.", "नीचे की ओर नोक वाला तिकोन यानी दूसरों को पहले जाने दें।"]) },
    { groupId: "priority", shape: "diamond", colourRole: "yellow_white", heading: tx(["A yellow diamond", "पीला हीरे जैसा निशान"]), accent: tx(["means you go first", "यानी पहले आप जाएँगे"]) },
    { groupId: "red-ring", shape: "circle", colourRole: "red_ring", heading: tx(["Red circles", "लाल गोले"]), accent: tx(["set a limit or say do not", "सीमा बताते हैं या मना करते हैं"]) },
    { groupId: "end", shape: "circle", colourRole: "white_black", heading: tx(["Grey and black", "धूसर और काला"]), accent: tx(["means a rule ends", "यानी नियम ख़त्म"]) },
    { groupId: "stopping", shape: "circle", colourRole: "blue_red_ring", heading: tx(["Blue with a red ring", "लाल घेरे वाला नीला"]), accent: tx(["is about parking and stopping", "पार्किंग और रुकने के बारे में"]) },
    { groupId: "blue", shape: "circle", colourRole: "blue", heading: tx(["Blue circles", "नीले गोले"]), accent: tx(["tell you what you must do", "बताते हैं कि क्या करना ही है"]) },
    { groupId: "warning", shape: "triangle", colourRole: "red_border", heading: tx(["Red triangles", "लाल तिकोन"]), accent: tx(["warn you about the road ahead", "आगे की सड़क की चेतावनी देते हैं"]) },
    { groupId: "railway", shape: "crossbuck", colourRole: "red_white", heading: tx(["Red and white near the rails", "पटरी के पास लाल और सफ़ेद"]), accent: tx(["means trains may come", "यानी ट्रेन आ सकती है"]) },
    { groupId: "blue-board", shape: "square", colourRole: "blue_board", heading: tx(["Blue boards", "नीले बोर्ड"]), accent: tx(["show places and special rules", "जगहें और ख़ास नियम दिखाते हैं"]) },
    { groupId: "white-board", shape: "rectangle", colourRole: "white_board", heading: tx(["White boards", "सफ़ेद बोर्ड"]), accent: tx(["show a town or a zone", "शहर या ज़ोन दिखाते हैं"]) },
    { groupId: "guide", shape: "rectangle", colourRole: "guide", heading: tx(["Direction signs", "दिशा वाले बोर्ड"]), accent: tx(["help you find your way", "रास्ता ढूँढने में मदद करते हैं"]) },
  ],
  references: [refs.conv, refs.agree, refs.traffic, refs.de, refs.ch, refs.seTraffic, refs.seSigns, refs.pl, refs.no, refs.frBike, refs.koeln],
};

const content: RegionContent = { config, items: [...signs, ...lines, ...symbols, ...rules] };
export default content;
