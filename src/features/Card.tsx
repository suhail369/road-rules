import { useId, useState } from "react";
import type { ContentItem, RegionConfig, SourceRef } from "../content/schema";
import { ui } from "../i18n/ui";
import { Visual } from "../render/Visual";
import { usePrefs } from "./prefs";
import { Roundabout } from "./Roundabout";
import { useSpeech } from "./speech";

const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export function Source({ s }: { s: SourceRef }) {
  const { t } = usePrefs();
  const name = <cite lang="en" style={{ fontStyle: "normal" }}>{s.title}</cite>;
  return (
    <>
      {s.url ? <a href={s.url} target="_blank" rel="noopener">{name}<span className="sr"> ({t(ui.newTab)})</span></a> : name}
      <span lang="en" className="src">{" "}{[s.publisher, s.edition, s.section].filter(Boolean).join(" · ")}</span>
    </>
  );
}

export function Card({ item, config, level, place }: { item: ContentItem; config: RegionConfig; level: 3 | 4; /** Read out with the title when cards of two regions stand side by side. */ place?: string }) {
  const { t, lang, mode } = usePrefs();
  const speech = useSpeech();
  const [note, setNote] = useState(false);
  const noteId = useId();
  const H = level === 3 ? "h3" : "h4";
  const missing = lang === "hi" && !item.simple.text.hi;
  const playing = speech.active === item.id;
  const animated = item.visual.kind === "scene" && item.visual.spec.animated;
  const { exceptions, timing, scope, rule } = item.full;

  return (
    <article className={`card t-${item.subcategory}`} id={item.id} tabIndex={-1}>
      {animated ? <Roundabout config={config} alt={t(item.altText)} />
        : <div className={`pic ${item.visual.kind}`}><Visual visual={item.visual} alt={t(item.altText)} /></div>}
      <div className="body">
        <H>{t(item.title)}{place && <span className="sr">, {place}</span>}</H>
        <p className="tag">{t(item.colorPatternTag)}</p>
        {item.reviewStatus === "needs_review" && <p className="status"><Icon d="M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18" />{t(ui.checking)}</p>}
        <p className="simple" lang={missing ? "en" : undefined}>{t(item.simple.text)}</p>
        {missing && <p className="tag">{ui.noHindi.hi}</p>}
        {mode === "full" && (
          <dl className="rule">
            <dt>{t(ui.rule)}</dt><dd>{t(rule)}</dd>
            {exceptions && <><dt>{t(ui.exceptions)}</dt><dd><ul>{exceptions.map((e) => <li key={e.en}>{t(e)}</li>)}</ul></dd></>}
            {timing && <><dt>{t(ui.timing)}</dt><dd>{t(timing)}</dd></>}
            {scope && <><dt>{t(ui.scope)}</dt><dd>{t(scope)}</dd></>}
            {item.reviewNote && <><dt>{t(ui.whyChecking)}</dt><dd>{t(item.reviewNote)}</dd></>}
            <dt>{t(ui.sources)}</dt><dd><ul>{item.sources.map((s) => <li key={s.title + s.section}><Source s={s} /></li>)}</ul></dd>
          </dl>
        )}
        {(speech.available || item.localRulesVary) && (
          <div className="row">
            {speech.available && !missing && (
              <button type="button" className="btn small" aria-pressed={playing} aria-label={`${t(ui.listen)}: ${t(item.title)}${place ? `, ${place}` : ""}`} onClick={() => speech.toggle(item.id, t(item.simple.speechText ?? item.simple.text), config.speechLang)}>
                <Icon d={playing ? "M7 7h10v10H7z" : "M4 10v4h4l5 4V6L8 10zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"} />{t(playing ? ui.stop : ui.listen)}
              </button>
            )}
            {item.localRulesVary && <button type="button" className="btn small" aria-expanded={note} aria-controls={noteId} onClick={() => setNote((v) => !v)}><Icon d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 8v4" />{t(ui.vary)}</button>}
          </div>
        )}
        {speech.failed === item.id && <p className="speech-help" role="alert">{t(ui.noVoice)}</p>}
        {item.localNote && <div id={noteId} className={`fold${note ? " open" : ""}`}><div><p className="rule note">{t(item.localNote)}</p></div></div>}
      </div>
    </article>
  );
}
