import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import type { Lang, LocalText } from "../content/schema";

export type Mode = "simple" | "full";

/** localStorage can throw (private windows, blocked storage), so every access is guarded. */
export const store = {
  get(key: string) { try { return localStorage.getItem(`wrr.${key}`); } catch { return null; } },
  set(key: string, value: string) { try { localStorage.setItem(`wrr.${key}`, value); } catch { /* not remembered */ } },
};

interface Prefs { lang: Lang; mode: Mode; search: string; setLang(l: Lang): void; setMode(m: Mode): void; t(x: LocalText): string }
const Ctx = createContext<Prefs | null>(null);
export const usePrefs = () => { const p = useContext(Ctx); if (!p) throw new Error("PrefsProvider is missing"); return p; };

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [params, setParams] = useSearchParams();
  const lang: Lang = (params.get("lang") ?? store.get("lang")) === "hi" ? "hi" : "en";
  const mode: Mode = (params.get("mode") ?? store.get("mode")) === "full" ? "full" : "simple";

  const set = useCallback((key: string, value: string, isDefault: boolean) => {
    store.set(key, value);
    setParams((p) => { const n = new URLSearchParams(p); if (isDefault) n.delete(key); else n.set(key, value); return n; }, { replace: true, preventScrollReset: true });
  }, [setParams]);

  useEffect(() => { document.documentElement.lang = lang; store.set("lang", lang); }, [lang]);
  useEffect(() => { store.set("mode", mode); }, [mode]);

  const value = useMemo<Prefs>(() => {
    const q = new URLSearchParams();
    if (mode === "full") q.set("mode", "full");
    if (lang === "hi") q.set("lang", "hi");
    return {
      lang, mode, search: q.size ? `?${q}` : "", t: (x) => (lang === "hi" && x.hi) || x.en,
      setLang: (l) => set("lang", l, l === "en"), setMode: (m) => set("mode", m, m === "simple"),
    };
  }, [lang, mode, set]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
