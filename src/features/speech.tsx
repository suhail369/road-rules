import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Lang } from "../content/schema";

const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;

/** Apple's joke and robot voices, which sit first in its list. */
const JOKE = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)( \(.*)?)$/i;
/** Low-quality regional voice. The user asked for a different one; its Enhanced version is still welcome. */
const PLAIN = /^rishi$/i;
const BETTER = /premium|enhanced|natural|neural/i;
const CLEAR = ["samantha", "karen", "daniel", "tessa", "moira"];

/**
 * The best voice in this language, never another language. In order: not a joke voice, on the device (online voices send
 * the text away), not a plain one, right accent, better quality, then a voice known to be clear.
 */
export function pickVoice(voices: SpeechSynthesisVoice[], lang: Lang, speechLang: string) {
  const want = (lang === "hi" ? "hi-IN" : speechLang).toLowerCase();
  const norm = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-").toLowerCase();
  const rank = (v: SpeechSynthesisVoice) => {
    const name = v.name ?? "", clear = CLEAR.findIndex((c) => name.toLowerCase().startsWith(c));
    return [JOKE.test(name), v.localService === false, PLAIN.test(name), norm(v) !== want, !BETTER.test(name), clear < 0 ? CLEAR.length : clear].map(Number);
  };
  const better = (a: number[], b: number[]) => { const i = a.findIndex((x, n) => x !== b[n]); return i < 0 ? 0 : a[i]! - b[i]!; };
  return voices.filter((v) => norm(v).split("-")[0] === lang).map((v) => ({ v, r: rank(v) })).sort((a, b) => better(a.r, b.r))[0]?.v ?? null;
}

interface Speech { available: boolean; active: string | null; /** speechLang is the voice to prefer for English, such as en-IN. */ toggle(id: string, text: string, speechLang: string): void; stop(): void }
const Ctx = createContext<Speech>({ available: false, active: null, toggle() {}, stop() {} });
export const useSpeech = () => useContext(Ctx);

export function SpeechProvider({ lang, resetKey, children }: { lang: Lang; resetKey: string; children: ReactNode }) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(() => synth?.getVoices() ?? []);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!synth) return;
    const update = () => setVoices(synth.getVoices());
    update();
    synth.addEventListener("voiceschanged", update);
    return () => synth.removeEventListener("voiceschanged", update);
  }, []);

  const available = useMemo(() => pickVoice(voices, lang, "") !== null, [voices, lang]);
  const stop = useCallback(() => { synth?.cancel(); setActive(null); }, []);
  // Stop when the tab, region or language changes, and when leaving the page.
  useEffect(() => stop, [resetKey, lang, stop]);

  const toggle = useCallback((id: string, text: string, speechLang: string) => {
    const voice = pickVoice(voices, lang, speechLang);
    if (!synth || !voice) return;
    synth.cancel();
    if (active === id) { setActive(null); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice; u.lang = voice.lang; u.rate = 0.9;
    const done = () => setActive((a) => (a === id ? null : a));
    u.onend = done; u.onerror = done;
    setActive(id);
    synth.speak(u);
  }, [active, voices, lang]);

  return <Ctx.Provider value={{ available, active, toggle, stop }}>{children}</Ctx.Provider>;
}
