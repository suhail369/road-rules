import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Lang } from "../content/schema";

const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;

/** Exact regional voice first, then any voice in the same language. Never another language. */
export function pickVoice(voices: SpeechSynthesisVoice[], lang: Lang, speechLang: string) {
  const want = (lang === "hi" ? "hi-IN" : speechLang).toLowerCase();
  const norm = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-").toLowerCase();
  return voices.find((v) => norm(v) === want) ?? voices.find((v) => norm(v).split("-")[0] === lang) ?? null;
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
