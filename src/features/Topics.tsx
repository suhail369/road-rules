import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { TAB_IDS } from "../content/constants";
import { tabNames, ui } from "../i18n/ui";
import { usePrefs } from "./prefs";

/** Floating bar with the four topics. On phones the four share the width; with very large text it scrolls sideways and keeps the current topic in view. */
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
      {TAB_IDS.map((x) => <li key={x}><Link to={`${base}/${x}${search}`} aria-current={x === tab ? "page" : undefined} preventScrollReset>{t(tabNames[x])}</Link></li>)}
    </ul></nav>
  );
}
