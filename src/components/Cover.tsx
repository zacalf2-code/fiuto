import { useScramble } from "../lib/hooks";
import { DOC_META, MARQUEE } from "../data/content1";
import { PawSolid } from "./icons";

function WaggingDog() {
  return (
    <svg viewBox="0 0 120 90" className="h-20 w-auto md:h-24 text-lime-400" aria-hidden>
      <g fill="currentColor">
        {/* corpo */}
        <path d="M38 74c-3-14 2-26 14-31l10-4c6-3 9-8 9-14 4 1 7 4 8 8l10-3c1 8-3 14-9 17l4 2c10 5 14 15 12 25H38z" />
        {/* zampe */}
        <rect x="44" y="66" width="7" height="16" rx="3" />
        <rect x="78" y="66" width="7" height="16" rx="3" />
        {/* orecchio + muso */}
        <path d="M64 22c-2-6 1-11 6-12 1 5-1 10-6 12zM52 30l-9 6 10 2z" />
        {/* coda */}
        <path className="anim-wag" d="M92 44c6-6 14-8 21-5-5 3-9 4-13 9l-6 2z" />
      </g>
      <circle cx="62" cy="26" r="2" fill="#0b2018" />
    </svg>
  );
}

function DocCard() {
  const rows: [string, string][] = [
    ["Codice", DOC_META.codice],
    ["Versione", DOC_META.versione],
    ["Data", DOC_META.data],
    ["Autore", DOC_META.autore],
    ["Programma", DOC_META.programma],
    ["Classificazione", DOC_META.classificazione],
    ["Lettura", DOC_META.lettura],
  ];
  return (
    <div className="relative rounded-md border-2 border-ink-900 bg-card-50 p-6 shadow-hard-lime" data-reveal style={{ "--rd": "200ms" } as React.CSSProperties}>
      <div className="absolute -top-3 -right-3 anim-stamp rounded-sm border-[3px] border-flame-500 px-3 py-1 font-mono text-xs font-bold tracking-[0.22em] text-flame-500 uppercase">
        Approvato
      </div>
      <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-ink-400">Scheda di controllo documento</p>
      <dl className="mt-4 divide-y divide-ink-900/10">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-ink-400">{k}</dt>
            <dd className="text-right text-[13px] font-semibold text-ink-900">{v}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-4 py-2.5">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-400">Stato</dt>
          <dd>
            <span className="inline-flex items-center gap-1.5 rounded-sm bg-pine-800 px-2 py-0.5 font-mono text-[11px] font-bold text-lime-400">
              <span className="anim-blink inline-block h-1.5 w-1.5 rounded-full bg-lime-400" />
              {DOC_META.stato}
            </span>
          </dd>
        </div>
      </dl>
      <div className="mt-4 flex items-center gap-3 border-t-2 border-dashed border-ink-900/20 pt-4">
        <svg viewBox="0 0 60 14" className="h-4 w-16 text-ink-900" aria-hidden>
          {[1, 3, 4, 7, 9, 12, 14, 17, 18, 21, 24, 26, 29, 31, 34, 36, 39, 42, 44, 47, 49, 52, 55, 57].map((x, i) => (
            <rect key={i} x={x} y="0" width={i % 3 === 0 ? 2 : 1} height="14" fill="currentColor" />
          ))}
        </svg>
        <p className="font-mono text-[10px] text-ink-400">{DOC_META.codice} · REV 2.0</p>
      </div>
    </div>
  );
}

export default function Cover() {
  const title = useScramble("PawConnect", 350);
  return (
    <section className="relative overflow-hidden bg-pine-950 paw-grid-light">
      {/* bagliori ambientali */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-lime-400/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-moss-600/25 blur-3xl" />
      {/* impronte fluttuanti */}
      {[
        { t: "18%", l: "6%", s: "w-8", r: "-24deg", d: "0s" },
        { t: "64%", l: "3%", s: "w-6", r: "18deg", d: "1.2s" },
        { t: "30%", l: "88%", s: "w-10", r: "12deg", d: "0.6s" },
        { t: "78%", l: "80%", s: "w-7", r: "-10deg", d: "1.8s" },
        { t: "8%", l: "58%", s: "w-5", r: "30deg", d: "2.4s" },
      ].map((p, i) => (
        <span key={i} aria-hidden className={`anim-floaty absolute text-lime-400/15 ${p.s}`} style={{ top: p.t, left: p.l, animationDelay: p.d, "--rot": p.r } as React.CSSProperties}>
          <PawSolid className="w-full" />
        </span>
      ))}

      {/* barra superiore */}
      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 pt-6 md:px-10">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-sm bg-lime-400 text-pine-950">
            <PawSolid className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-bold text-paper-50">PawConnect</span>
        </div>
        <p className="hidden font-mono text-[11px] uppercase tracking-[0.24em] text-sage-300 sm:block">
          Programma Moonshot · <span className="text-lime-400">Rev 2.0</span>
        </p>
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-5 pt-14 pb-16 md:grid-cols-[1.25fr_0.75fr] md:items-center md:px-10 md:pt-20 md:pb-24">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-lime-400" data-reveal>
            Product Requirements Document
          </p>
          <h1 className="mt-4 font-display text-[13vw] leading-[0.95] font-extrabold tracking-tight text-paper-50 sm:text-7xl lg:text-[5.6rem]" aria-label="PawConnect">
            {title || "\u00A0"}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-sage-200 md:text-lg" data-reveal style={{ "--rd": "150ms" } as React.CSSProperties}>
            La piattaforma che <strong className="font-semibold text-paper-50">allevia la solitudine dei cani</strong> e facilita
            incontri di gioco <strong className="font-semibold text-paper-50">sicuri e controllati</strong> — con matching guidato
            da IA, gamification avanzata e conformità GDPR e benessere animale by design.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" data-reveal style={{ "--rd": "300ms" } as React.CSSProperties}>
            {[
              [String(DOC_META.sezioni), "sezioni"],
              [String(DOC_META.requisiti), "requisiti tracciati"],
              ["5", "mercati UE"],
            ].map(([n, l]) => (
              <div key={l} className="flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold text-lime-400">{n}</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-sage-300">{l}</span>
              </div>
            ))}
            <WaggingDog />
          </div>
        </div>
        <DocCard />
      </div>

      {/* nastro scorrevole */}
      <div className="relative z-10 border-y-2 border-pine-950 bg-lime-400 py-2.5">
        <div className="flex overflow-hidden">
          <div className="marquee-track flex shrink-0 items-center whitespace-nowrap">
            {[0, 1].map((half) => (
              <div key={half} className="flex items-center" aria-hidden={half === 1}>
                {MARQUEE.map((m) => (
                  <span key={m + half} className="flex items-center font-mono text-[12px] font-bold tracking-[0.18em] text-pine-950">
                    <span className="px-5">{m}</span>
                    <PawSolid className="h-3.5 w-3.5 opacity-70" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
