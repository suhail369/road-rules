import { useEffect } from "react";
import type { LocalText } from "../content/schema";
import { ui } from "../i18n/ui";
import { Footer, Header } from "./Header";
import { store, usePrefs } from "./prefs";

const parts: { h: LocalText; p: LocalText[] }[] = [
  { h: { en: "What this is", hi: "यह क्या है" }, p: [ui.disclaimer] },
  { h: { en: "How rules are checked", hi: "नियमों की जाँच कैसे होती है" }, p: [
    { en: "Each card lists the official documents it was checked against. Switch to Full rule to see them.", hi: "हर कार्ड में वे आधिकारिक दस्तावेज़ लिखे हैं जिनसे उसे जाँचा गया। उन्हें देखने के लिए \"पूरा नियम\" चुनें।" },
    { en: "\"Being checked\" means we could not confirm something in a current official document. The card says what is missing.", hi: "\"जाँच जारी है\" का मतलब है कि कोई बात मौजूदा आधिकारिक दस्तावेज़ में पक्की नहीं हो पाई। कार्ड बताता है कि क्या बाकी है।" }] },
  { h: { en: "About the pictures", hi: "तस्वीरों के बारे में" }, p: [
    { en: "Sign shapes, colours, borders and line patterns follow the region's standard. The small symbols inside signs are simplified, and distances in road drawings are shortened to fit.", hi: "निशानों का आकार, रंग, किनारा और लाइनों का पैटर्न उस क्षेत्र के मानक के हिसाब से हैं। निशानों के अंदर के छोटे चित्र आसान बनाए गए हैं, और सड़क की तस्वीरों में दूरी कम करके दिखाई गई है।" },
    { en: "In road drawings, the purple car is you.", hi: "सड़क की तस्वीरों में बैंगनी गाड़ी आपकी है।" }] },
  { h: { en: "Languages", hi: "भाषाएँ" }, p: [
    { en: "Hindi text is a draft and has not been checked by a fluent reader. If the two languages differ, use the English text. Signs always show the words found on the real sign.", hi: "हिंदी का लिखा हुआ मसौदा है और हिंदी के जानकार ने इसे अभी जाँचा नहीं है। दोनों भाषाओं में फ़र्क दिखे तो अंग्रेज़ी वाला मानें। निशानों पर वही शब्द दिखते हैं जो असली निशान पर होते हैं।" }] },
];

export function About() {
  const { t } = usePrefs();
  useEffect(() => { document.title = `${t(ui.about)} | ${t(ui.app)}`; });
  return (
    <><Header region={store.get("region") ?? "india"} tab="signs" />
      <main id="main" tabIndex={-1} className="wrap prose"><h1 style={{ fontSize: "clamp(2.25rem, 5vw, 3rem)" }}>{t(ui.about)}</h1>
        {parts.map((x) => <section key={x.h.en}><h2>{t(x.h)}</h2>{x.p.map((p) => <p key={p.en}>{t(p)}</p>)}</section>)}
      </main><Footer /></>
  );
}
