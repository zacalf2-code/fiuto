import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../lib/hooks";
import { PawSolid } from "../components/icons";

/* ============ IL TARTUFO · impronta nasale disegnata (pathLength=1 → draw) ============ */
function NosePrint({ stage }: { stage: number }) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" fill="none" aria-hidden>
      {/* contorno del tartufo */}
      <path
        className="draw"
        style={{ "--d": "0ms" } as React.CSSProperties}
        d="M60 106 C 35 106, 15 86, 15 57 C 15 31, 34 13, 60 13 C 86 13, 105 31, 105 57 C 105 86, 85 106, 60 106 Z"
        stroke="var(--color-lime-400)" strokeWidth="3.4" strokeLinecap="round" pathLength={1}
      />
      {/* narici */}
      <path className="draw" style={{ "--d": "350ms" } as React.CSSProperties}
        d="M47 39 C 39 41, 34 49, 38 56 C 40 59, 44 59, 45 55"
        stroke="var(--color-lime-400)" strokeWidth="3" strokeLinecap="round" pathLength={1} />
      <path className="draw" style={{ "--d": "500ms" } as React.CSSProperties}
        d="M73 39 C 81 41, 86 49, 82 56 C 80 59, 76 59, 75 55"
        stroke="var(--color-lime-400)" strokeWidth="3" strokeLinecap="round" pathLength={1} />
      {/* solco (filtro) */}
      <path className="draw" style={{ "--d": "650ms" } as React.CSSProperties}
        d="M60 62 C 60 70, 60 79, 60 87"
        stroke="var(--color-lime-400)" strokeWidth="3" strokeLinecap="round" pathLength={1} />
      {/* scie di profumo */}
      <path className="draw" style={{ "--d": "900ms" } as React.CSSProperties}
        d="M3 50 C 12 42, 8 60, 18 52" stroke="var(--color-sage-300)" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" pathLength={1} />
      <path className="draw" style={{ "--d": "1020ms" } as React.CSSProperties}
        d="M117 50 C 108 42, 112 60, 102 52" stroke="var(--color-sage-300)" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" pathLength={1} />
      <path className="draw" style={{ "--d": "1140ms" } as React.CSSProperties}
        d="M88 4 C 92 10, 98 6, 103 12" stroke="var(--color-sage-300)" strokeWidth="1.6" strokeLinecap="round" opacity="0.4" pathLength={1} />
      {/* puntinatura della pelle del tartufo */}
      {stage >= 3 && (
        <g className="fade-late" fill="var(--color-lime-400)" opacity="0.8">
          <circle cx="32" cy="68" r="2" /><circle cx="88" cy="66" r="2" />
          <circle cx="44" cy="92" r="1.6" /><circle cx="77" cy="93" r="1.6" />
          <circle cx="26" cy="46" r="1.4" /><circle cx="94" cy="44" r="1.4" />
          <circle cx="60" cy="27" r="1.6" /><circle cx="50" cy="75" r="1.2" />
          <circle cx="70" cy="77" r="1.2" />
        </g>
      )}
    </svg>
  );
}

/* ============ posizioni deterministiche delle molecole di profumo ============ */
const SCENT_DOTS = [
  { t: "12%", l: "10%", s: 6, d: "0s" }, { t: "20%", l: "82%", s: 4, d: "0.8s" },
  { t: "34%", l: "18%", s: 5, d: "1.6s" }, { t: "30%", l: "70%", s: 7, d: "0.4s" },
  { t: "55%", l: "8%", s: 4, d: "2.2s" }, { t: "60%", l: "88%", s: 6, d: "1.1s" },
  { t: "74%", l: "16%", s: 5, d: "0.2s" }, { t: "70%", l: "76%", s: 4, d: "1.9s" },
  { t: "16%", l: "44%", s: 3, d: "2.6s" }, { t: "82%", l: "40%", s: 5, d: "0.6s" },
  { t: "44%", l: "92%", s: 3, d: "1.4s" }, { t: "48%", l: "4%", s: 3, d: "2.9s" },
];

const PAW_STEPS = [
  { l: "6%", b: "15%", r: "-16deg", s: "w-5" }, { l: "15%", b: "23%", r: "13deg", s: "w-6" },
  { l: "25%", b: "17%", r: "-12deg", s: "w-5" }, { l: "35%", b: "25%", r: "15deg", s: "w-7" },
  { l: "46%", b: "18%", r: "-14deg", s: "w-6" }, { l: "57%", b: "26%", r: "12deg", s: "w-5" },
  { l: "68%", b: "19%", r: "-10deg", s: "w-6" }, { l: "79%", b: "26%", r: "14deg", s: "w-5" },
  { l: "89%", b: "19%", r: "-13deg", s: "w-4" },
];

const STAGES_MS = [180, 380, 1550, 2050, 2650, 2950, 3350]; // kicker, naso, ripples+fill, wordmark, tagline, orme, cta

export default function Splash({ onEnter }: { onEnter: () => void }) {
  const reduced = usePrefersReducedMotion();
  const [stage, setStage] = useState(reduced ? 99 : 0);
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(false);

  /* timeline */
  useEffect(() => {
    if (reduced) return;
    const timers = STAGES_MS.map((ms, i) => window.setTimeout(() => setStage(i + 1), ms));
    return () => timers.forEach(window.clearTimeout);
  }, [reduced]);

  const enter = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    if (reduced) { onEnter(); return; }
    setLeaving(true);
    window.setTimeout(onEnter, 430);
  };

  /* invio da tastiera */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Enter") enter(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const word = "FIUTO";

  return (
    <div className={`paw-grid-light fixed inset-0 z-[100] flex flex-col overflow-hidden bg-pine-950 ${leaving ? "splash-leave" : ""}`}>
      {/* atmosfera */}
      <div aria-hidden className="pointer-events-none absolute -top-44 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-lime-400/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-52 -left-40 h-[30rem] w-[30rem] rounded-full bg-moss-600/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-1/3 -right-36 h-[26rem] w-[26rem] rounded-full bg-sky-450/10 blur-3xl" />
      {SCENT_DOTS.map((d, i) => (
        <span key={i} aria-hidden className="scent-dot absolute rounded-full bg-lime-400" style={{ top: d.t, left: d.l, width: d.s, height: d.s, "--d": d.d } as React.CSSProperties} />
      ))}

      {/* orme che camminano */}
      {stage >= 6 && PAW_STEPS.map((p, i) => (
        <span key={i} aria-hidden className={`paw-step absolute text-lime-400 ${p.s}`} style={{ left: p.l, bottom: p.b, "--d": `${i * 110}ms`, "--r": p.r } as React.CSSProperties}>
          <PawSolid className="w-full" />
        </span>
      ))}

      {/* salta */}
      {stage >= 1 && !reduced && (
        <button
          onClick={enter}
          className="fade-late absolute top-5 right-6 z-20 rounded-sm border-2 border-sage-300/30 px-3 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-sage-300 transition-colors hover:border-lime-400 hover:text-lime-400"
        >
          salta →
        </button>
      )}

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-8 text-center">
        {/* kicker */}
        {stage >= 1 && (
          <p className="fade-late font-mono text-[10px] uppercase tracking-[0.42em] text-sage-300">
            social canino · quartiere per quartiere
          </p>
        )}

        {/* il tartufo */}
        <div className="relative mt-7 mb-2">
          {/* alone */}
          <div aria-hidden className="absolute inset-0 -m-10 rounded-full bg-lime-400/12 blur-2xl" />
          {/* increspature di profumo */}
          {stage >= 3 && (
            <svg aria-hidden viewBox="0 0 120 120" className="absolute inset-0 h-full w-full">
              {[52, 64, 76].map((r, i) => (
                <circle key={r} className="ripple" style={{ "--d": `${i * 1100}ms` } as React.CSSProperties}
                  cx="60" cy="60" r={r} stroke="var(--color-lime-400)" strokeWidth="0.8" strokeDasharray="3 6" fill="none" />
              ))}
            </svg>
          )}
          <button
            onClick={enter}
            aria-label="Tocca il tartufo per entrare"
            className={`relative block h-40 w-40 cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95 sm:h-48 sm:w-48 ${stage >= 7 ? "nose-ready" : ""}`}
          >
            <NosePrint stage={stage} />
          </button>
          {stage >= 7 && (
            <p className="fade-late mt-1 font-mono text-[9.5px] uppercase tracking-[0.3em] text-lime-400/80">tocca il tartufo</p>
          )}
        </div>

        {/* wordmark */}
        <h1 className="mt-5 font-display text-[3.4rem] leading-none font-extrabold tracking-tight text-milk sm:text-7xl" aria-label="Fiuto">
          {stage >= 4
            ? word.split("").map((ch, i) => (
                <span key={i} className="splash-letter" style={{ "--d": `${i * 75}ms` } as React.CSSProperties}>{ch}</span>
              ))
            : <span className="invisible">{word}</span>}
        </h1>

        {/* tagline */}
        {stage >= 5 && (
          <p className="fade-late mt-4 max-w-xs text-[15px] leading-relaxed font-medium text-sage-200 sm:text-base">
            Ogni cane ha un'impronta del naso unica, come un'impronta digitale.<br />
            <strong className="font-bold text-lime-400">Segui il naso, trova il branco.</strong>
          </p>
        )}

        {/* CTA */}
        {stage >= 7 && (
          <button
            onClick={enter}
            className="pop-in mt-9 rounded-sm border-2 border-ink-900 bg-lime-400 px-9 py-3.5 font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-pine-950 shadow-[6px_6px_0_0_rgba(200,233,76,0.35)] transition-all hover:-translate-y-1 hover:shadow-[8px_10px_0_0_rgba(200,233,76,0.45)] active:translate-y-0"
          >
            Entra nel branco
          </button>
        )}
      </div>

      {/* piede */}
      <div className="relative z-10 pb-6 text-center">
        {stage >= 7 && (
          <p className="fade-late font-mono text-[9.5px] uppercase tracking-[0.24em] text-sage-300/60">
            v3.0 «ecosistema» · dati 100% locali · gdpr by design
          </p>
        )}
      </div>
    </div>
  );
}
