import { useEffect, useRef, type ReactNode } from "react";

/** Raises content into place the first time it scrolls into view. Content already on screen is never hidden. */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add("rise");
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
    const show = () => el.classList.add("in");
    el.addEventListener("focusin", show);
    addEventListener("beforeprint", show);
    return () => { io.disconnect(); el.removeEventListener("focusin", show); removeEventListener("beforeprint", show); };
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
