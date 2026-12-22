import { Link, useNavigate } from "react-router-dom";
import { regions } from "../content/registry";
import type { RegionConfig } from "../content/schema";
import { ui } from "../i18n/ui";
import { usePrefs } from "./prefs";

export const Mark = () => <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2.5 37.5 20 20 37.5 2.5 20Z" fill="#7627bb" stroke="#7627bb" strokeWidth="5" strokeLinejoin="round" /><path d="M20 4 36 20 20 36 4 20Z" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" /><path d="M12.5 28 17.8 11.5h4.4L27.5 28Z" fill="#fff" /><path d="M20 14v3M20 19.5v3.5M20 25.5V28" stroke="#7627bb" strokeWidth="1.9" /></svg>;

/** region null: the page has its own place pickers. */
export function Header({ region, tab }: { region: string | null; tab: string }) {
  const { t, lang, mode, setLang, setMode, search } = usePrefs();
  const navigate = useNavigate();
  return (
    <header className="top">
      <a className="skip" href="#main">{t(ui.skip)}</a>
      <div className="top-in">
        <Link className="brand" to={`/${search}`}><Mark /><b>{t(ui.app)}</b></Link>
        <div className="seg lang" role="group" aria-label={t(ui.language)}>
          <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
          <button type="button" lang="hi" aria-pressed={lang === "hi"} onClick={() => setLang("hi")}>हिन्दी</button>
        </div>
        {region !== null && <label className="pick">
          <span className="sr">{t(ui.region)}</span>
          <select value={region} onChange={(e) => navigate(`/${e.target.value}/${tab}${search}`, { state: { focusHeading: true } })}>
            {!region && <option value="">{t(ui.region)}</option>}
            {regions.map((r) => <option key={r.id} value={r.id}>{t(r.name)} ({r.code})</option>)}
          </select>
        </label>}
        <div className="seg" role="group" aria-label={t(ui.detail)}>
          <button type="button" aria-pressed={mode === "simple"} onClick={() => setMode("simple")}>{t(ui.simple)}</button>
          <button type="button" aria-pressed={mode === "full"} onClick={() => setMode("full")}>{t(ui.full)}</button>
        </div>
      </div>
    </header>
  );
}

export function FactStrip({ config: c }: { config: RegionConfig }) {
  const { t } = usePrefs();
  const left = c.trafficKeeps === "left", look = c.pedestrianLookFirst;
  const facts = [
    { text: left ? ui.keepsLeft : ui.keepsRight, d: "M3 3v18M21 3v18M12 3v3.5M12 10.5v3M12 17.5V21", car: left ? 5.6 : 14.4 },
    { text: c.speedUnit === "mph" ? ui.mph : ui.kmh, d: "M4.5 18a9 9 0 1 1 15 0M12 14l4-5M6.5 12h.01M9 8h.01M17.5 13h.01" },
    { text: c.roundabout === "clockwise" ? ui.clockwise : ui.counterclockwise, d: c.roundabout === "clockwise" ? "M20 12a8 8 0 1 1-2.5-5.8M18 2.5v4h-4" : "M4 12a8 8 0 1 0 2.5-5.8M6 2.5v4h4" },
    { text: look === null ? ui.lookBoth : look === "left" ? ui.lookLeft : ui.lookRight, d: look === null ? "M3 12h18M7 7l-5 5 5 5M17 7l5 5-5 5" : look === "left" ? "M21 12H4M10 5l-7 7 7 7" : "M3 12h17M14 5l7 7-7 7" },
  ];
  return (
    <section className="facts" aria-label={t(ui.facts)}><ul className="wrap">
      {facts.map((f) => <li key={f.text.en}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={f.d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />{f.car && <rect x={f.car} y="8" width="4" height="8" rx="1.2" fill="currentColor" />}</svg>{t(f.text)}</li>)}
    </ul></section>
  );
}

export function Footer() {
  const { t, lang, search } = usePrefs();
  return <footer><div className="wrap"><p>{t(ui.disclaimer)}{lang === "hi" && <> {ui.hindiDraft.hi}</>}</p><span className="foot-links"><Link to={`/compare${search}`}>{t(ui.compare)}</Link><Link to={`/about${search}`}>{t(ui.about)}</Link></span></div></footer>;
}
