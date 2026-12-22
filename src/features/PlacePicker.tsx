import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { regions } from "../content/registry";
import { Flag } from "./Flag";
import { usePrefs } from "./prefs";

/**
 * Place menu with a flag beside every name. A native <select> cannot show pictures, and flag emoji do not
 * exist on Windows, so this follows the "select-only combobox" pattern: focus stays on the button.
 */
export function PlacePicker({ label, hideLabel, codes, value, placeholder, onPick }: { label: string; hideLabel?: boolean; codes?: boolean; /** Empty: nothing chosen yet. */ value: string; placeholder?: string; onPick: (id: string) => void }) {
  const { t } = usePrefs();
  const id = useId();
  const box = useRef<HTMLDivElement>(null), button = useRef<HTMLButtonElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const [open, setOpen] = useState(false);
  const chosen = regions.findIndex((r) => r.id === value);
  const [at, setAt] = useState(Math.max(0, chosen));
  const name = (i: number) => `${t(regions[i]!.name)}${codes ? ` (${regions[i]!.code})` : ""}`;

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  useEffect(() => { if (open) document.getElementById(`${id}-${at}`)?.scrollIntoView({ block: "nearest" }); }, [open, at, id]);

  const show = (i = Math.max(0, chosen)) => { setAt(i); setOpen(true); };
  const pick = (i: number) => { setOpen(false); button.current?.focus(); if (i !== chosen) onPick(regions[i]!.id); };
  const onKey = (e: KeyboardEvent) => {
    const last = regions.length - 1, { key } = e;
    if (e.ctrlKey || e.metaKey) return;
    if (key === "Tab") { if (open) setOpen(false); return; }
    if (key === "Escape") { if (open) { e.preventDefault(); setOpen(false); } return; }
    if (key === "Enter" || (key === " " && Date.now() - typed.current.at > 600)) { e.preventDefault(); if (open) pick(at); else show(); return; }
    const move = key === "ArrowDown" ? Math.min(last, at + 1) : key === "ArrowUp" ? Math.max(0, at - 1) : key === "Home" ? 0 : key === "End" ? last : null;
    if (move !== null) { e.preventDefault(); if (open) setAt(move); else show(key === "Home" || key === "End" ? move : undefined); return; }
    if (key.length !== 1) return;
    e.preventDefault();
    const now = Date.now(), text = (now - typed.current.at < 600 ? typed.current.text : "") + key.toLowerCase();
    typed.current = { text, at: now };
    const found = regions.findIndex((r) => t(r.name).toLowerCase().startsWith(text));
    if (found >= 0) show(found);
  };

  return (
    <div className="pick" ref={box}>
      <span id={`${id}-l`} className={hideLabel ? "sr" : "pick-label"}>{label}</span>
      <button ref={button} type="button" role="combobox" className="pick-btn" aria-haspopup="listbox" aria-expanded={open} aria-labelledby={`${id}-l`} aria-controls={open ? `${id}-list` : undefined} aria-activedescendant={open ? `${id}-${at}` : undefined} onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKey}>
        {chosen < 0 ? <span>{placeholder}</span> : <><Flag id={regions[chosen]!.id} /><span>{name(chosen)}</span></>}
      </button>
      {open && (
        <ul id={`${id}-list`} className="pick-list" role="listbox" aria-labelledby={`${id}-l`}>
          {regions.map((r, i) => (
            <li key={r.id} id={`${id}-${i}`} role="option" aria-selected={i === chosen} className={i === at ? "at" : undefined} onPointerMove={() => setAt(i)} onPointerDown={(e) => e.preventDefault()} onClick={() => pick(i)}>
              <Flag id={r.id} /><span>{name(i)}</span>{i === chosen && <svg className="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
