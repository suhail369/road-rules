import { Link, useNavigate } from "react-router-dom";
import { regions } from "../content/registry";
import type { RegionConfig } from "../content/schema";
import { ui } from "../i18n/ui";
import { usePrefs } from "./prefs";

export const Mark = () => <svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#202124" /><path d="M8 28 13.6 4h4.8L24 28z" fill="#fff" /><path d="M16 7v4M16 14.5v4.5M16 22.5V28" stroke="#202124" strokeWidth="2" /></svg>;

/** region null: the page has its own place pickers. */
export function Header({ region, tab }: { region: string | null; tab: string }) {
  const { t, lang, mode, setLang, setMode, search } = usePrefs();
  const navigate = useNavigate();
  return (
    <header className="top">
      <a className="skip" href="#main">{t(ui.skip)}</a>
      <div className="top-in">
        <Link className="brand" to={`/${search}`}><Mark /><b>{t(ui.app)}</b></Link>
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
        <div className="seg" role="group" aria-label={t(ui.language)}>
          <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
          <button type="button" lang="hi" aria-pressed={lang === "hi"} onClick={() => setLang("hi")}>हिन्दी</button>
        </div>
      </div>
    </header>
  );
}

export function FactStrip({ config: c }: { config: RegionConfig }) {
  const { t } = usePrefs();
  const facts = [
    c.trafficKeeps === "left" ? ui.keepsLeft : ui.keepsRight, c.speedUnit === "mph" ? ui.mph : ui.kmh,
    c.roundabout === "clockwise" ? ui.clockwise : ui.counterclockwise,
    c.pedestrianLookFirst === null ? ui.lookBoth : c.pedestrianLookFirst === "left" ? ui.lookLeft : ui.lookRight,
  ];
  return <section className="facts" aria-label={t(ui.facts)}><ul className="wrap">{facts.map((f) => <li key={f.en}>{t(f)}</li>)}</ul></section>;
}

export function Footer() {
  const { t, lang, search } = usePrefs();
  return <footer><div className="wrap"><p>{t(ui.disclaimer)}{lang === "hi" && <> {ui.hindiDraft.hi}</>}</p><span className="foot-links"><Link to={`/compare${search}`}>{t(ui.compare)}</Link><Link to={`/about${search}`}>{t(ui.about)}</Link></span></div></footer>;
}
