import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Lang } from "../content/schema";

const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;

/** Apple's joke and robot voices, which sit first in its list. */
const JOKE = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)( \(.*)?)$/i;
/** Low-quality regional voice. The user asked for a different one; its Enhanced version is still welcome. */
const PLAIN = /^rishi$/i;
const BETTER = /premium|enhanced|natural|neural/i;
const CLEAR = ["samantha", "daniel", "tessa", "moira"];

/**
 * The best voice in this language, never another language. In order: not a joke voice, on the device (online voices send
 * the text away), Karen for English (the user's choice), not a plain one, right accent, better quality, then a voice known to be clear.
 */
export function pickVoice(voices: SpeechSynthesisVoice[], lang: Lang, speechLang: string) {
  const want = (lang === "hi" ? "hi-IN" : speechLang).toLowerCase();
  const norm = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-").toLowerCase();
  const rank = (v: SpeechSynthesisVoice) => {
    const name = v.name ?? "", clear = CLEAR.findIndex((c) => name.toLowerCase().startsWith(c));
    return [JOKE.test(name), v.localService === false, lang === "en" && !/^karen\b/i.test(name), PLAIN.test(name), norm(v) !== want, !BETTER.test(name), clear < 0 ? CLEAR.length : clear].map(Number);
  };
  const better = (a: number[], b: number[]) => { const i = a.findIndex((x, n) => x !== b[n]); return i < 0 ? 0 : a[i]! - b[i]!; };
  return voices.filter((v) => norm(v).split("-")[0] === lang).map((v) => ({ v, r: rank(v) })).sort((a, b) => better(a.r, b.r))[0]?.v ?? null;
}

interface Speech {
  available: boolean; active: string | null;
  /** The card whose text could not be spoken. */
  failed: string | null;
  /** speechLang is the accent to prefer for English, such as en-IN. */
  toggle(id: string, text: string, speechLang: string): void; stop(): void;
}
const Ctx = createContext<Speech>({ available: false, active: null, failed: null, toggle() {}, stop() {} });
export const useSpeech = () => useContext(Ctx);

export function SpeechProvider({ lang, resetKey, children }: { lang: Lang; resetKey: string; children: ReactNode }) {
  // True until checked: ready-made pages already show the button, and almost every browser can speak.
  const [available, setAvailable] = useState(true);
  const [active, setActive] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  /** Also keeps the browser from dropping the speech half way. */
  const current = useRef<SpeechSynthesisUtterance | null>(null);

  // Asking for the list early makes browsers load it, so it is there when Listen is pressed.
  useEffect(() => { if (synth) synth.getVoices(); else setAvailable(false); }, []);

  const stop = useCallback(() => { current.current = null; synth?.cancel(); setActive(null); setFailed(null); }, []);
  // Stop when the tab, region or language changes, and when leaving the page.
  useEffect(() => stop, [resetKey, lang, stop]);

  const toggle = useCallback((id: string, text: string, speechLang: string) => {
    if (!synth) return;
    stop();
    if (active === id) return;
    const voices = synth.getVoices(), voice = pickVoice(voices, lang, speechLang);
    // There are voices, but none for this language: say so, never read Hindi with an English voice.
    if (voices.length && !voice) { setFailed(id); return; }
    // Phones may not list their voices, but can still find one from the language.
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? (lang === "hi" ? "hi-IN" : speechLang); u.rate = 0.9;
    let started = false;
    const done = () => { if (current.current !== u) return; current.current = null; setActive(null); if (!started) setFailed(id); };
    u.onstart = () => { started = true; };
    u.onend = done; u.onerror = done;
    current.current = u;
    setActive(id);
    synth.speak(u);
  }, [active, lang, stop]);

  return <Ctx.Provider value={{ available, active, failed, toggle, stop }}>{children}</Ctx.Provider>;
}
