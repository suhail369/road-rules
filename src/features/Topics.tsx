import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { TAB_IDS } from "../content/constants";
import { tabNames, ui } from "../i18n/ui";
import { usePrefs } from "./prefs";

const icons: Record<string, string> = {
  signs: "M12 2.5 19.5 10 12 17.5 4.5 10ZM12 17.5V22",
  lines: "M5 3v18M19 3v18M12 3v4M12 10v4M12 17v4",
  symbols: "M4 21V11M9.3 21V11M14.7 21V11M20 21V11M12 8V2.5M9 5l3-3 3 3",
  rules: "M8 2.5h8v19H8zM12 6.5h.01M12 12h.01M12 17.5h.01",
};

/** The four topics as four lanes of one road. If they do not fit, the bar scrolls sideways and keeps the current topic in view. */
export function Topics({ base, tab }: { base: string; tab: string }) {
  const { t, lang, search } = usePrefs();
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const centre = () => {
      const ul = list.current, a = ul?.querySelector<HTMLElement>("[aria-current]");
      if (ul && a) ul.scrollLeft += a.getBoundingClientRect().left - ul.getBoundingClientRect().left - (ul.clientWidth - a.offsetWidth) / 2;
    };
    centre();
    // Words change width when the web font arrives, which can push the topic out of view again.
    document.fonts.addEventListener("loadingdone", centre);
    return () => document.fonts.removeEventListener("loadingdone", centre);
  }, [tab, lang]);
  return (
    <nav className="tabs" aria-label={t(ui.topics)} id="topic"><ul ref={list}>
      {TAB_IDS.map((x) => <li key={x}><Link to={`${base}/${x}${search}`} aria-current={x === tab ? "page" : undefined} preventScrollReset><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[x]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg><span>{t(tabNames[x])}</span></Link></li>)}
    </ul></nav>
  );
}
