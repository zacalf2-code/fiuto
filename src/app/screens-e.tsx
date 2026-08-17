import { useEffect, useRef, useState } from "react";
import {
  CRITIC_COMPETITORS, CRITIC_LOG, CRITIC_MARKET, CRITIC_RISKS, CRITIC_SOURCES,
  CRITIC_STRENGTHS, CRITIC_VERDICT, type Threat,
} from "./data";
import { Chip, IcSearch, IcX, ScoreRing } from "./ui";
import { IconCheck, IconFlag, IconStamp, PawSolid } from "../components/icons";
import { usePrefersReducedMotion } from "../lib/hooks";

const THREAT_TONE: Record<Threat, string> = {
  critica: "bg-flame-500 text-milk",
  alta: "bg-amber-450 text-ink-900",
  media: "bg-sky-450 text-pine-950",
  bassa: "bg-moss-500 text-milk",
};

const FINAL_PHASE = CRITIC_LOG.length; // 6 → verdetto visibile

export function CriticAgentScreen({ onClose, onDone }: { onClose: () => void; onDone: () => void }) {
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState(reduced ? FINAL_PHASE : 0);
  const doneRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduced) { setPhase(FINAL_PHASE); return; }
    const iv = window.setInterval(() => {
      setPhase((p) => (p >= FINAL_PHASE ? p : p + 1));
    }, 620);
    return () => window.clearInterval(iv);
  }, [reduced]);

  useEffect(() => {
    if (phase >= FINAL_PHASE && !doneRef.current) {
      doneRef.current = true;
      onDone();
    }
  }, [phase, onDone]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [phase, reduced]);

  const replay = () => {
    doneRef.current = true; // non ri-firing del toast
    setPhase(0);
    doneRef.current = false;
    scrollRef.current?.scrollTo({ top: 0 });
  };

  const show = (min: number) => phase >= min;

  return (
    <div className="absolute inset-0 z-[70] flex flex-col bg-pine-950 paw-grid-light">
      {/* barra agente */}
      <div className="flex items-center justify-between border-b-2 border-lime-400/30 bg-pine-900/80 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className={`grid h-9 w-9 place-items-center rounded-sm bg-lime-400 text-pine-950 ${phase < FINAL_PHASE ? "anim-wiggle" : ""}`}>
            <IcSearch className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="font-display text-[15px] leading-tight font-extrabold text-milk">Agente Critico</p>
            <p className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-sage-300">
              <span className={`h-1.5 w-1.5 rounded-full ${phase < FINAL_PHASE ? "pulse-dot bg-amber-450" : "bg-lime-400"}`} />
              {phase < FINAL_PHASE ? "ricerca in corso…" : "analisi completata"}
            </p>
          </div>
        </div>
        <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-sm border-2 border-ink-900/40 bg-card-50/10 text-milk transition-colors hover:bg-flame-500" aria-label="Chiudi agente critico">
          <IcX className="h-4.5 w-4.5" />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 no-scrollbar">
        {/* log terminale */}
        <div className="rounded-md border-2 border-lime-400/25 bg-[#050f0a] p-3.5">
          {CRITIC_LOG.slice(0, Math.max(phase, 1)).map((l, i) => (
            <p key={l} className={`msg-in font-mono text-[11.5px] leading-relaxed ${i === 0 ? "text-sage-300" : "text-lime-400"}`} style={{ animationDelay: `${i * 40}ms` }}>
              {l}
            </p>
          ))}
          {phase < FINAL_PHASE && <span className="anim-blink inline-block h-3.5 w-2 bg-lime-400 align-middle" />}
        </div>

        {/* competitor */}
        {show(2) && (
          <section className="pop-in mt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage-300">Mappa competitiva · {CRITIC_COMPETITORS.length} player</p>
            <div className="mt-2 space-y-2">
              {CRITIC_COMPETITORS.map((c, i) => (
                <div
                  key={c.name}
                  className="sticker-in rounded-sm border border-lime-400/20 bg-pine-900/70 p-3"
                  style={{ "--rd": `${i * 60}ms` } as React.CSSProperties}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-[13.5px] leading-tight font-bold text-milk">{c.name}</p>
                    <span className={`shrink-0 rounded-sm px-1.5 py-0.5 font-mono text-[8.5px] font-bold uppercase tracking-wider ${THREAT_TONE[c.threat]}`}>
                      minaccia {c.threat}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-wider text-sage-300">{c.geo} · {c.focus}</p>
                  <p className="mt-1 text-[11.5px] leading-snug text-sage-200/90">{c.note}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* mercato */}
        {show(3) && (
          <section className="pop-in mt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sage-300">Segnali di mercato</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {CRITIC_MARKET.map((m, i) => (
                <div key={m.k} className="sticker-in rounded-sm border border-lime-400/20 bg-pine-900/70 p-2.5 text-center" style={{ "--rd": `${i * 80}ms` } as React.CSSProperties}>
                  <p className="font-display text-xl leading-none font-extrabold text-lime-400">{m.k}</p>
                  <p className="mt-1.5 text-[9.5px] leading-tight text-sage-300">{m.v}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* rischi / forze */}
        {show(4) && (
          <section className="pop-in mt-4 grid gap-2">
            <div className="rounded-sm border border-flame-500/30 bg-pine-900/70 p-3">
              <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-flame-500">
                <IconFlag className="h-3.5 w-3.5" /> Perché potrebbe fallire
              </p>
              <ul className="mt-2 space-y-1.5">
                {CRITIC_RISKS.map((r) => (
                  <li key={r} className="flex gap-2 text-[11.5px] leading-snug text-sage-200/90">
                    <span className="mt-1.5 h-1 w-3 shrink-0 bg-flame-500" /> {r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-sm border border-lime-400/30 bg-pine-900/70 p-3">
              <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-lime-400">
                <IconCheck className="h-3.5 w-3.5" /> Perché può vincere
              </p>
              <ul className="mt-2 space-y-1.5">
                {CRITIC_STRENGTHS.map((s) => (
                  <li key={s} className="flex gap-2 text-[11.5px] leading-snug text-sage-200/90">
                    <span className="mt-1.5 h-1 w-3 shrink-0 bg-lime-400" /> {s}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* verdetto */}
        {show(FINAL_PHASE) && (
          <section className="pop-in mt-5">
            <div className="relative overflow-hidden rounded-md border-2 border-lime-400 bg-pine-900 p-5">
              <PawSolid className="anim-drift absolute -top-3 right-2 h-14 w-14 text-lime-400/15" />
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-sage-300">Verdetto dell'agente</p>
              <div className="mt-3 flex items-center gap-4">
                <ScoreRing score={CRITIC_VERDICT.score} size={92} />
                <div>
                  <span className="anim-stamp inline-block rounded-sm border-[3px] border-amber-450 px-3 py-1.5 font-mono text-sm font-bold tracking-[0.14em] text-amber-450 uppercase" style={{ "--rot": "-4deg" } as React.CSSProperties}>
                    {CRITIC_VERDICT.label}
                  </span>
                  <p className="mt-2 text-[11px] leading-snug text-sage-300">soglia GO ≥ 65 · soglia STOP &lt; 40</p>
                </div>
              </div>
              <p className="mt-4 text-[12.5px] leading-relaxed text-sage-200">{CRITIC_VERDICT.summary}</p>
              <div className="mt-4 space-y-2">
                {CRITIC_VERDICT.conditions.map((c, i) => (
                  <div key={c} className="flex gap-2.5 rounded-sm bg-pine-950/60 p-2.5">
                    <span className="grid h-5.5 w-5.5 shrink-0 place-items-center rounded-sm bg-amber-450 font-mono text-[11px] font-bold text-ink-900">{i + 1}</span>
                    <p className="text-[11.5px] leading-snug text-sage-200">{c}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* fonti */}
            <div className="mt-3 rounded-sm border border-lime-400/20 bg-pine-900/70 p-3">
              <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-sage-300">
                <IconStamp className="h-3.5 w-3.5" /> Fonti della ricerca
              </p>
              <ul className="mt-2 space-y-1">
                {CRITIC_SOURCES.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="block truncate text-[11px] text-lime-400 underline decoration-lime-400/40 underline-offset-2 transition-colors hover:text-lime-350">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[9.5px] leading-snug text-sage-300/70">
                Ricerca condotta su store e fonti pubbliche · il verdetto è consultivo e va integrato con una verifica trademark formale.
              </p>
            </div>

            <div className="mt-3 flex gap-2 pb-2">
              <button onClick={replay} className="flex-1 rounded-sm border-2 border-lime-400/50 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-lime-400 transition-colors hover:bg-lime-400 hover:text-pine-950">
                Rilancia analisi
              </button>
              <button onClick={onClose} className="flex-1 rounded-sm border-2 border-lime-400 bg-lime-400 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-pine-950 transition-transform hover:-translate-y-0.5">
                Chiudi
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
