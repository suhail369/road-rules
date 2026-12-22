import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { Hotspot, RegionBundle } from "../content/schema";
import { explored, ui } from "../i18n/ui";
import { Street, STREET } from "../render/Street";
import { store, usePrefs } from "./prefs";

/** Last option chosen for each question, and whether the right one was ever found. */
type Answers = Record<string, { chosen: number; found: boolean }>;
/** Kept while the app is open, so going to a card and back does not lose your place. */
const kept = new Map<string, { answers: Answers; open: string | null }>();

const pc = (n: number) => `${(n / STREET) * 100}%`;
const TICK = "M5 12.5 10 17.5 19.5 7", CROSS = "M7 7 17 17M17 7 7 17";
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;

/** "Point and learn": a street to explore, with one question for each numbered object. */
export function Explore({ data: { config, items, scene } }: { data: RegionBundle }) {
  const { t, lang } = usePrefs();
  const [answers, setAnswers] = useState<Answers>(() => kept.get(config.id)?.answers ?? {});
  const [open, setOpen] = useState<string | null>(() => kept.get(config.id)?.open ?? null);
  const [list, setList] = useState(() => store.get("view") === "list");
  const spots = useRef<Record<string, HTMLButtonElement | null>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => { kept.set(config.id, { answers, open }); }, [config.id, answers, open]);
  useEffect(() => { if (moveFocus.current) { moveFocus.current = false; heading.current?.focus(); } }, [open]);

  const show = (id: string) => {
    if (id === open) heading.current?.focus();
    else { moveFocus.current = true; setOpen(id); }
  };
  const back = () => { if (open) spots.current[open]?.focus(); };
  const found = (s: Hotspot) => answers[s.id]?.found ?? false;
  const done = scene.spots.filter(found).length;
  const at = scene.spots.findIndex((s) => s.id === open);
  const current = scene.spots[at];
  const after = current && [...scene.spots.slice(at + 1), ...scene.spots.slice(0, at)].find((s) => !found(s));
  const question = (s: Hotspot, n: number) => <Question key={s.id} spot={s} n={n} chosen={answers[s.id]?.chosen} onChoose={(i) => setAnswers((a) => ({ ...a, [s.id]: { chosen: i, found: found(s) || i === s.answer } }))} item={items.find((i) => i.id === s.item)} headingRef={list ? undefined : heading} />;

  return (
    <section className="sec" aria-labelledby="street">
      <div className="sec-head">
        <h2 id="street" tabIndex={-1}>{t(ui.explore)}</h2>
        <p>{t(list ? ui.exploreList : ui.exploreLead)}</p>
      </div>
      <div className="explore-bar">
        <p>{explored(done, scene.spots.length, lang)}</p>
        <button type="button" className="btn small" aria-pressed={list} onClick={() => { store.set("view", list ? "picture" : "list"); setList(!list); }}>{t(ui.asList)}</button>
      </div>
      {list ? <ol className="q-list">{scene.spots.map((s, i) => <li key={s.id} className="panel">{question(s, i + 1)}</li>)}</ol> : (
        <div className="explore">
          <div className="street">
            <Street scene={scene} items={items} alt={t(scene.alt)} />
            {scene.spots.map((s, i) => (
              <button key={s.id} type="button" className="spot" ref={(el) => { spots.current[s.id] = el; }} aria-pressed={s.id === open} onClick={() => show(s.id)}
                style={{ left: pc(s.x), top: pc(s.y), width: pc(s.w), height: pc(s.h) }}>
                <span className={`pin${found(s) ? " done" : ""}`}><span className={found(s) ? "sr" : undefined}>{i + 1}</span>{found(s) && <Icon d={TICK} />}</span>
                <span className="sr"> {t(s.label)}{found(s) && `, ${t(ui.answered)}`}</span>
              </button>
            ))}
          </div>
          <div className="panel" onKeyDown={(e) => { if (e.key === "Escape") back(); }}>
            {current ? <>
              {question(current, at + 1)}
              <div className="row">
                {after && <button type="button" className={`btn small${answers[current.id]?.chosen === current.answer ? " solid" : ""}`} onClick={() => show(after.id)}>{t(ui.nextSpot)}</button>}
                <button type="button" className="btn small" onClick={back}>{t(ui.backToPicture)}</button>
              </div>
            </> : <p className="panel-hint">{t(ui.pickSpot)}</p>}
          </div>
        </div>
      )}
    </section>
  );
}

function Question({ spot, n, chosen, onChoose, item, headingRef }: { spot: Hotspot; n: number; chosen: number | undefined; onChoose: (i: number) => void; item: RegionBundle["items"][number] | undefined; headingRef?: React.RefObject<HTMLHeadingElement | null> }) {
  const { t, search } = usePrefs();
  const right = chosen === spot.answer;
  const name = `q-${spot.id}`;
  return (
    <div className="q">
      <p className="tag">{n}. {t(spot.label)}</p>
      <h3 id={name} ref={headingRef} tabIndex={-1}>{t(spot.question)}</h3>
      <div className="opts" role="group" aria-labelledby={name}>
        {spot.options.map((o, i) => (
          <button key={o.en} type="button" className="opt" aria-pressed={chosen === i} onClick={() => onChoose(i)}>
            <span>{t(o)}</span>{chosen === i && <Icon d={right ? TICK : CROSS} />}
          </button>
        ))}
      </div>
      <div className="answer" aria-live="polite">
        {chosen !== undefined && <p key={chosen}><b><Icon d={right ? TICK : CROSS} />{t(right ? ui.thatsRight : ui.tryAgain)}</b> {t(right ? spot.right : spot.hint)}</p>}
      </div>
      {item && <p className="q-card">
        <Link to={`/${item.region}/${item.tab}${search}#${item.id}`}>{t(ui.seeCard)}: {t(item.title)}</Link>
        {item.reviewStatus === "needs_review" && <span className="tag">{t(ui.checking)}</span>}
        {item.localRulesVary && <span className="tag">{t(ui.vary)}</span>}
      </p>}
    </div>
  );
}
