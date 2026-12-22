import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { SUBCATEGORIES, TAB_IDS } from "../content/constants";
import { regions } from "../content/registry";
import type { ContentItem, RegionBundle, RegionConfig, SignFace, Subcategory, TabId } from "../content/schema";
import { heroTitle, showing, subNames, tabNames, ui } from "../i18n/ui";
import { TokensContext } from "../render/shared";
import { Sign } from "../render/Sign";
import { Card, Source } from "./Card";
import { Explore } from "./Explore";
import { FactStrip, Footer, Header } from "./Header";
import { store, usePrefs } from "./prefs";
import { Reveal } from "./Reveal";
import { SpeechProvider } from "./speech";

const cache = new Map<string, RegionBundle>();

export function RegionPage() {
  const { region = "", tab = "" } = useParams();
  const { t, lang, search } = usePrefs();
  const location = useLocation();
  const entry = regions.find((r) => r.id === region);
  const [data, setData] = useState<RegionBundle | null>(() => cache.get(region) ?? null);
  const [said, setSaid] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const validTab = (TAB_IDS as readonly string[]).includes(tab);

  useEffect(() => {
    let live = true;
    setData(cache.get(region) ?? null);
    entry?.load().then((d) => { cache.set(region, d); if (live) setData(d); });
    if (entry) store.set("region", region);
    return () => { live = false; };
  }, [region, entry]);

  const focusHeading = (location.state as { focusHeading?: boolean } | null)?.focusHeading;
  useEffect(() => {
    if (!focusHeading || !entry) return;
    heading.current?.focus();
    setSaid(showing(t(entry.name), lang));
  }, [region, focusHeading, Boolean(data)]);

  useEffect(() => { document.title = entry && validTab ? `${t(entry.name)}: ${t(tabNames[tab as TabId])} | ${t(ui.app)}` : t(ui.app); }, [entry, tab, lang]);

  // Links to a card or to the street scene: go there once the content is on the page, and take keyboard focus along.
  useEffect(() => {
    const el = location.hash && data ? document.getElementById(location.hash.slice(1)) : null;
    if (!el?.matches(".card, #street")) return;
    el.scrollIntoView();
    el.focus({ preventScroll: true });
  }, [location.key, Boolean(data)]);

  // On narrow screens the pill bar scrolls sideways; keep the current topic in view.
  const topics = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const centre = () => {
      const ul = topics.current, a = ul?.querySelector<HTMLElement>("[aria-current]");
      if (ul && a) ul.scrollLeft += a.getBoundingClientRect().left - ul.getBoundingClientRect().left - (ul.clientWidth - a.offsetWidth) / 2;
    };
    centre();
    // Words change width when the web font arrives, which can push the topic out of view again.
    document.fonts.addEventListener("loadingdone", centre);
    return () => document.fonts.removeEventListener("loadingdone", centre);
  }, [tab, lang, Boolean(data)]);

  if (!entry) return <Navigate to={`/india/signs${search}`} replace />;
  if (!validTab) return <Navigate to={`/${region}/signs${search}`} replace />;
  const current = tab as TabId;
  const { config, items } = data ?? {};
  return (
    <>
      <Header region={region} tab={tab} />
      <p className="sr" role="status">{said}</p>
      {config && <FactStrip config={config} />}
      <main id="main" tabIndex={-1}>
        {!config || !items ? <p className="hero" role="status">{t(ui.loading)}</p> : (
          <TokensContext.Provider value={config.tokens}>
            <SpeechProvider lang={lang} speechLang={config.speechLang} resetKey={`${region}/${tab}`}>
              <div className="wrap hero">
                <div className="lockup" aria-hidden="true">{lockup(items).map((f, i) => <svg key={i} viewBox="0 0 108 108"><Sign spec={{ faces: [f] }} /></svg>)}</div>
                <h1 ref={heading} tabIndex={-1}>{heroTitle(t(config.name), lang)}</h1>
                <p className="lead">{t(ui.heroLead)}</p>
                {config.scopeNote && <p className="lead">{t(config.scopeNote)}</p>}
                <div className="acts"><a className="btn solid" href="#topic">{t(ui.start)}</a><Link className="btn" to={`/${region}/rules${search}#street`}>{t(ui.tryStreet)}</Link><a className="btn" href="#sources">{t(ui.seeSources)}</a></div>
              </div>
              <nav className="tabs" aria-label={t(ui.topics)} id="topic"><ul ref={topics}>
                {TAB_IDS.map((x) => <li key={x}><Link to={`/${region}/${x}${search}`} aria-current={x === tab ? "page" : undefined} preventScrollReset>{t(tabNames[x])}</Link></li>)}
              </ul></nav>
              <div className="wrap" key={tab}>
                {data && current === "rules" && <Explore key={region} data={data} />}
                {SUBCATEGORIES[current].map((sub) => <Section key={sub} sub={sub} items={items.filter((i) => i.tab === current && i.subcategory === sub)} config={config} />)}
                <section className="refs" id="sources">
                  <h2>{t(ui.seeSources)}</h2>
                  <ul>{config.references.map((s) => <li key={s.title}><Source s={s} /></li>)}</ul>
                </section>
              </div>
            </SpeechProvider>
          </TokensContext.Provider>
        )}
      </main>
      <Footer />
    </>
  );
}

/** Three real signs from this region, shown small above the title. */
function lockup(items: ContentItem[]): SignFace[] {
  return ["stop_sign", "sharp_curve_sign", "mandatory_turn_sign"].flatMap((c) => {
    const v = items.find((i) => i.conceptId === c)?.visual;
    return v?.kind === "sign" ? [v.spec.faces[0]!] : [];
  });
}

function Section({ sub, items, config }: { sub: Subcategory; items: ContentItem[]; config: RegionConfig }) {
  const { t } = usePrefs();
  if (!items.length) return null;
  const groups = config.grammar
    .map((g) => ({ g, items: items.filter((i) => i.grammar?.shape === g.shape && i.grammar.colourRole === g.colourRole) }))
    .filter((x) => x.items.length);
  const split = groups.some((x) => x.items.length > 1);
  const grid = (list: ContentItem[], level: 3 | 4) => (
    <ul className={`grid${level === 4 ? " left" : ""}`}>{list.map((i) => <li key={i.id}><Reveal className="fill"><Card item={i} config={config} level={level} /></Reveal></li>)}</ul>
  );
  return (
    <section className="sec" aria-labelledby={`h-${sub}`}>
      <div className="sec-head">
        <h2 id={`h-${sub}`}>{t(subNames[sub])}</h2>
        {!split && groups.length > 0 && <p>{groups.map(({ g }) => `${t(g.heading)}${g.accent ? ` ${t(g.accent)}` : ""}`).join(" ")}</p>}
      </div>
      {split ? groups.map(({ g, items: list }) => (
        <div key={g.groupId}><h3 className="two">{t(g.heading)}{g.accent && <> <span>{t(g.accent)}</span></>}</h3>{grid(list, 4)}</div>
      )) : grid(items, 3)}
    </section>
  );
}
