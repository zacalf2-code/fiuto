import { useEffect, useRef, useState } from "react";

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

const GLYPHS = "PWCNCT▪01#/\\*+·";

/** Scramble-decode text effect. Falls back to instant text under reduced motion. */
export function useScramble(finalText: string, delayMs = 0): string {
  const reduced = usePrefersReducedMotion();
  const [out, setOut] = useState(reduced ? finalText : "");
  useEffect(() => {
    if (reduced) {
      setOut(finalText);
      return;
    }
    let frame = 0;
    let raf = 0;
    let started = false;
    const total = finalText.length * 3 + 14;
    const tick = () => {
      frame++;
      const settled = Math.floor((frame / total) * finalText.length * 1.15);
      let s = "";
      for (let i = 0; i < finalText.length; i++) {
        const ch = finalText[i];
        if (ch === " ") { s += " "; continue; }
        s += i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setOut(s);
      if (settled <= finalText.length) raf = requestAnimationFrame(tick);
      else setOut(finalText);
    };
    const t = window.setTimeout(() => {
      started = true;
      raf = requestAnimationFrame(tick);
    }, delayMs);
    return () => {
      window.clearTimeout(t);
      if (started) cancelAnimationFrame(raf);
    };
  }, [finalText, delayMs, reduced]);
  return out;
}

/** Adds `.is-in` to every [data-reveal] / .mask-line element when it enters the viewport. */
export function useRevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal], .mask-line"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Tracks the currently visible section id among the given list. */
export function useScrollSpy(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? "");
  useEffect(() => {
    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.3;
      let current = ids[0] ?? "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids]);
  return active;
}

/** 0..1 document scroll progress. */
export function useScrollProgress(): number {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return p;
}

/** True once the element has scrolled past its top edge (used to swap sticky headers). */
export function usePastOffset(offset = 480): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return past;
}

export function useKpiBarWidth(target: number): [React.RefObject<HTMLDivElement>, number] {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setW(target);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  return [ref, w];
}
