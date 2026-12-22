import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { SUBCATEGORIES, TAB_IDS } from "../content/constants";
import { regions } from "../content/registry";
import type { ContentItem, RegionBundle, RegionConfig, TabId } from "../content/schema";
import { comparing, newIn, subNames, tabNames, ui } from "../i18n/ui";
import { TokensContext } from "../render/shared";
import { Sign } from "../render/Sign";
import { Card } from "./Card";
import { facts, onlyIn, pairs, type Side } from "./differences";
import { Footer, Header } from "./Header";
import { RoadScene } from "./hero/RoadScene";
import { store, usePrefs } from "./prefs";
import { Reveal } from "./Reveal";
import { SpeechProvider } from "./speech";
import { Topics } from "./Topics";
import { useRegion } from "./useRegion";

const known = (id: string | null | undefined) => regions.find((r) => r.id === id)?.id;

/** /compare/india/us/signs: "I know the rules in India, I'm going to the United States." */
export function Compare() {
  const params = useParams();
  const { t, lang, search } = usePrefs();
  const navigate = useNavigate();
  const [said, setSaid] = useState("");
  const from = known(params.from) ?? known(store.get("region")) ?? "india";
  const wanted = known(params.to) ?? known(store.get("to"));
  const to = wanted && wanted !== from ? wanted : from === "us" ? "india" : "us";
  const tab = (TAB_IDS as readonly string[]).includes(params.tab ?? "") ? (params.tab as TabId) : "signs";
  const a = useRegion(from), b = useRegion(to);
  const name = (id: string) => t(regions.find((r) => r.id === id)!.name);

  useEffect(() => { store.set("to", to); }, [to]);
  useEffect(() => { document.title = `${comparing(name(from), name(to), lang)} | ${t(ui.app)}`; }, [from, to, lang]);

  if (params.from !== from || params.to !== to || params.tab !== tab) return <Navigate to={`/compare/${from}/${to}/${tab}${search}`} replace />;

  /** Picking the place that is already on the other side swaps the two. */
  const go = (f: string, g: string) => {
    const [x, y] = f !== g ? [f, g] : [to, from];
    setSaid(comparing(name(x), name(y), lang));
    navigate(`/compare/${x}/${y}/${tab}${search}`, { preventScrollReset: true });
  };
  const picker = (label: string, value: string, data: RegionBundle | undefined | null, onPick: (id: string) => void) => (
    <div className="place-side" data-region={value}><label className="place-pick"><span>{label}</span>
      <span className="pick"><select value={value} onChange={(e) => onPick(e.target.value)}>{regions.map((r) => <option key={r.id} value={r.id}>{t(r.name)}</option>)}</select></span>
    </label><div className="place-view">{data?.config.id === value && <TokensContext.Provider value={data.config.tokens}><RoadScene key={value} config={data.config} items={data.items} /></TokensContext.Provider>}</div></div>
  );
  return (
    <>
      <Header region={null} tab={tab} />
      <p className="sr" role="status">{said}</p>
      <main id="main" tabIndex={-1}>
        <div className="wrap compare-top">
          <h1>{t(ui.compare)}</h1>
          <p className="lead">{t(ui.compareLead)}</p>
          <div className="places">
            {picker(t(ui.iKnow), from, a, (id) => go(id, to))}
            {picker(t(ui.imGoing), to, b, (id) => go(from, id))}
          </div>
          {[a, b].map((r) => r?.config.scopeNote && <p key={r.config.id} className="lead small">{t(r.config.scopeNote)}</p>)}
        </div>
        {!a || !b ? <p className="loading" role="status">{t(ui.loading)}</p> : (
          <SpeechProvider lang={lang} resetKey={`${from}/${to}/${tab}`}>
            <Changes from={a} to={b} />
            <Topics base={`/compare/${from}/${to}`} tab={tab} />
            <Cards key={`${from}/${to}/${tab}`} from={a} to={b} tab={tab} />
          </SpeechProvider>
        )}
      </main>
      <Footer />
    </>
  );
}

function Changes({ from, to }: { from: RegionBundle; to: RegionBundle }) {
  const { t, search } = usePrefs();
  const { changes, same } = facts(from, to);
  const cell = (r: RegionBundle, s: Side) => (
    <div className="change-side">
      <p className="place">{t(r.config.name)}</p>
      {s.sign && <TokensContext.Provider value={r.config.tokens}><svg viewBox="0 0 108 108" aria-hidden="true"><Sign spec={{ faces: [s.sign] }} /></svg></TokensContext.Provider>}
      <div><p className="value">{t(s.text)}</p>{s.detail && <p className="detail">{t(s.detail)}</p>}{s.checking && <p className="tag">{t(ui.checking)}</p>}</div>
    </div>
  );
  const rules = (r: RegionBundle, other: RegionBundle) => (
    <div className="change-side">
      <p className="place">{t(r.config.name)}</p>
      <ul>{onlyIn(r, other, "rules").map((i) => <li key={i.id}><Link to={`/${r.config.id}/rules${search}#${i.id}`}>{t(i.title)}</Link></li>)}</ul>
    </div>
  );
  return (
    <section className="wrap" aria-labelledby="changes">
      <div className="sec-head"><h2 id="changes">{t(ui.whatChanges)}</h2></div>
      <ul className="changes">
        {changes.map((c) => <li key={c.id} className={c.from.detail || c.from.sign ? undefined : "brief"}><h3>{t(c.label)}</h3>{cell(from, c.from)}{cell(to, c.to)}</li>)}
        <li><h3>{t(ui.factOnly)}</h3>{rules(from, to)}{rules(to, from)}<p className="tag">{t(ui.factOnlyNote)}</p></li>
      </ul>
      {same.length > 0 && <p className="stays"><b>{t(ui.staysSame)}</b> {same.map((s) => t(s).replace(/[.।]$/, "")).join(" · ")}</p>}
    </section>
  );
}

function Cards({ from, to, tab }: { from: RegionBundle; to: RegionBundle; tab: TabId }) {
  const { t, lang } = usePrefs();
  const both = pairs(from, to, tab), fresh = onlyIn(to, from, tab);
  const card = (item: ContentItem, config: RegionConfig) => (
    <div className="side"><p className="place" aria-hidden="true">{t(config.name)}</p><TokensContext.Provider value={config.tokens}><Card item={item} config={config} level={3} place={t(config.name)} /></TokensContext.Provider></div>
  );
  return (
    <div className="wrap">
      <h2 className="sr">{t(tabNames[tab])}</h2>
      {SUBCATEGORIES[tab].map((sub) => {
        const list = both.filter(([, b]) => b.subcategory === sub);
        return list.length > 0 && (
          <section key={sub} className="sec" aria-labelledby={`c-${sub}`}>
            <div className="sec-head"><h2 id={`c-${sub}`}>{t(subNames[sub])}</h2></div>
            <ul className="pairs">{list.map(([a, b]) => <li key={b.id}><Reveal className="pair">{card(a, from.config)}{card(b, to.config)}</Reveal></li>)}</ul>
          </section>
        );
      })}
      {fresh.length > 0 && (
        <section className="sec" aria-labelledby="new">
          <div className="sec-head"><h2 id="new">{newIn(t(to.config.name), lang)}</h2><p>{t(ui.newNote)}</p></div>
          <TokensContext.Provider value={to.config.tokens}>
            <ul className="grid">{fresh.map((i) => <li key={i.id}><Reveal className="fill"><Card item={i} config={to.config} level={3} /></Reveal></li>)}</ul>
          </TokensContext.Provider>
        </section>
      )}
    </div>
  );
}
