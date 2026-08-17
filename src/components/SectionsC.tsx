import { APPENDIX, ARCH_BENEFITS, ARCH_LAYERS, ITERATION, KPI, ROADMAP, SIGNATURES } from "../data/content2";
import { DOC_META } from "../data/content1";
import { SectionHeader, Kicker } from "./ui";
import { useKpiBarWidth } from "../lib/hooks";
import { IconArrow, IconCheck, IconFlag, IconHeartPaw, PawSolid } from "./icons";

/* =============== 07 · ARCHITETTURA =============== */
const CROSS_CUTTING = ["Osservabilità (metriche · log · tracce)", "Infrastructure as Code", "GDPR tooling & DSAR automation", "Security & threat modeling", "Comitato etico veterinario"];

export function Architettura() {
  return (
    <section id="architettura" className="scroll-mt-24 pt-16 md:pt-24">
      <SectionHeader
        num="07"
        kicker="Come sta insieme il sistema"
        title="Architettura di Alto Livello"
        lede="Sei strati orchestrati come domini indipendenti: la forma dell'infrastruttura riflette i vincoli Moonshot — scaling selettivo dell'IA, isolamento dei servizi regolati e residenza dei dati esclusivamente europea."
      />

      <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* colonna strati con connettore animato */}
        <div className="relative">
          <svg aria-hidden className="absolute top-4 bottom-4 left-[1.35rem] hidden w-2 sm:block">
            <line x1="1" y1="0" x2="1" y2="100%" stroke="#17251c" strokeWidth="2" strokeOpacity="0.35" className="dash-line" />
          </svg>
          <div className="space-y-4">
            {ARCH_LAYERS.map((l, i) => (
              <div
                key={l.name}
                data-reveal
                style={{ "--rd": `${i * 80}ms` } as React.CSSProperties}
                className="group relative flex gap-4 sm:gap-6"
              >
                <span className="relative z-10 mt-4 grid h-10 w-10 shrink-0 place-items-center rounded-sm border-2 border-ink-900 bg-lime-400 font-mono text-[12px] font-bold text-ink-900 transition-transform group-hover:-rotate-6">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="hover-lift min-w-0 flex-1 rounded-md border-2 border-ink-900 bg-card-50 p-5 shadow-hard-sm">
                  <h3 className="font-display text-lg font-extrabold text-ink-900">{l.name}</h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {l.items.map((it) => (
                      <li key={it} className="flex gap-2 text-[13px] leading-snug text-ink-600">
                        <span className="mt-[7px] h-1 w-3 shrink-0 bg-flame-500" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* colonna benefici */}
        <div className="flex flex-col gap-5">
          <div className="rounded-md border-2 border-ink-900 bg-pine-800 p-6 paw-grid-light" data-reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-lime-400">Perché questa forma</p>
            <div className="mt-4 space-y-5">
              {ARCH_BENEFITS.map((b) => (
                <div key={b.t} className="border-l-[3px] border-lime-400 pl-4">
                  <p className="font-display text-[15.5px] font-bold text-paper-50">{b.t}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-sage-300">{b.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-md border-2 border-dashed border-ink-900/30 bg-paper-100 p-5" data-reveal>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-400">Cross-cutting · attraversa tutti gli strati</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {CROSS_CUTTING.map((c) => (
                <span key={c} className="rounded-sm border border-ink-900/20 bg-card-50 px-2.5 py-1 font-mono text-[10.5px] text-ink-600">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =============== 08 · FLESSIBILITÀ & ITERAZIONE =============== */
export function Iterazione() {
  return (
    <section id="iterazione" className="scroll-mt-24 pt-16 md:pt-24">
      <SectionHeader num="08" kicker="Un PRD vivo" title="Punti di Flessibilità & Iterazione" lede={ITERATION.intro} />
      <div className="grid gap-5 md:grid-cols-2">
        {ITERATION.mechanisms.map((m, i) => (
          <div
            key={m.t}
            data-reveal
            style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}
            className="hover-lift group relative overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 p-6 shadow-hard-sm"
          >
            <span className="outline-num absolute -top-4 -right-1 font-display text-[6rem] font-extrabold leading-none transition-transform group-hover:-translate-y-1">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="relative font-display text-xl font-extrabold text-ink-900">{m.t}</h3>
            <p className="relative mt-2.5 text-[14px] leading-relaxed text-ink-600">{m.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =============== 09 · KPI =============== */
function KpiCard({ label, value, sub, pct, delay }: { label: string; value: string; sub: string; pct: number; delay: number }) {
  const [ref, w] = useKpiBarWidth(pct);
  return (
    <div
      ref={ref}
      data-reveal
      style={{ "--rd": `${delay}ms` } as React.CSSProperties}
      className="hover-lift flex flex-col rounded-md border-2 border-ink-900 bg-card-50 p-5 shadow-hard-sm"
    >
      <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-400">{label}</p>
      <p className="mt-2 font-display text-[2.4rem] leading-none font-extrabold tracking-tight text-pine-800">{value}</p>
      <p className="mt-2 text-[12px] leading-snug text-ink-600">{sub}</p>
      <div className="mt-auto pt-4">
        <div className="h-[6px] overflow-hidden rounded-sm border border-ink-900/15 bg-paper-100">
          <div className="kpi-bar h-full rounded-sm bg-lime-500" style={{ width: `${w}%` }} />
        </div>
      </div>
    </div>
  );
}

export function Successo() {
  return (
    <section id="kpi" className="scroll-mt-24 pt-16 md:pt-24">
      <SectionHeader
        num="09"
        kicker="Come misuriamo il successo"
        title="Criteri di Successo & KPI"
        lede="Otto indicatori di risultato e una North Star che allinea business, benessere animale e qualità dell'IA. Ogni KPI ha proprietario, sorgente dati e cadenza di revisione nel registro metriche."
      />

      <div className="mb-8 flex flex-col gap-5 rounded-md border-2 border-ink-900 bg-pine-900 p-7 text-paper-50 shadow-hard md:flex-row md:items-center md:p-9" data-reveal>
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-sm bg-lime-400 text-pine-950">
          <IconHeartPaw className="h-9 w-9" />
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-lime-400">North Star Metric</p>
          <p className="mt-1 font-display text-2xl font-extrabold md:text-3xl">{KPI.northStar.metric}</p>
          <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-sage-200">{KPI.northStar.def}</p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {KPI.cards.map((k, i) => (
          <KpiCard key={k.label} {...k} delay={(i % 4) * 80} />
        ))}
      </div>
    </section>
  );
}

/* =============== 10 · ROADMAP =============== */
const phaseTone: Record<string, { bar: string; chip: string; dot: string }> = {
  lime: { bar: "border-lime-500", chip: "bg-lime-400 text-pine-950", dot: "bg-lime-500" },
  amber: { bar: "border-amber-450", chip: "bg-amber-450 text-ink-900", dot: "bg-amber-450" },
  flame: { bar: "border-flame-500", chip: "bg-flame-500 text-paper-50", dot: "bg-flame-500" },
};

export function Roadmap() {
  return (
    <section id="roadmap" className="scroll-mt-24 pt-16 md:pt-24">
      <SectionHeader
        num="10"
        kicker="Quando accade"
        title="Roadmap Potenziale"
        lede="Tre fasi in 24 mesi, ciascuna con criteri di uscita misurabili: si avanza solo quando la fase precedente ha dimostrato i suoi numeri. Le stime di dettaglio arriveranno con la roadmap esecutiva (Appendice C)."
      />
      <div className="relative grid gap-8 lg:grid-cols-3">
        <div aria-hidden className="absolute top-[1.4rem] right-[8%] left-[8%] hidden h-[3px] bg-ink-900/15 lg:block">
          <div className="dash-line h-full w-full border-t-[3px] border-ink-900/40 border-dashed" style={{ background: "transparent" }} />
        </div>
        {ROADMAP.map((r, i) => {
          const tone = phaseTone[r.color];
          return (
            <article
              key={r.phase}
              data-reveal
              style={{ "--rd": `${i * 120}ms` } as React.CSSProperties}
              className={`relative rounded-md border-2 border-ink-900 border-t-[6px] bg-card-50 shadow-hard-sm ${tone.bar}`}
            >
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className={`rounded-sm px-2.5 py-1 font-mono text-[11.5px] font-bold ${tone.chip}`}>{r.phase}</span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-400">{r.period}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-ink-900">{r.name}</h3>
                <ul className="mt-4 space-y-2.5">
                  {r.milestones.map((m) => (
                    <li key={m} className="flex gap-2.5 text-[13.5px] leading-snug text-ink-600">
                      <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${tone.dot}`} />
                      {m}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-sm border-2 border-dashed border-ink-900/25 bg-paper-100 p-3 text-[12.5px] font-semibold leading-snug text-ink-900">
                  <IconFlag className="mr-1.5 inline h-4 w-4 text-flame-500" />
                  {r.exit}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* =============== APPENDICI + FIRME =============== */
export function Appendici() {
  const cols = [
    { title: "A · Rischi principali", tone: "text-amber-450", items: APPENDIX.risks },
    { title: "B · Limiti del documento", tone: "text-flame-600", items: APPENDIX.limits },
    { title: "C · Iterazioni future", tone: "text-moss-600", items: APPENDIX.next },
  ];
  return (
    <section id="appendici" className="scroll-mt-24 pt-16 md:pt-24">
      <SectionHeader num="A" kicker="Oltre il perimetro" title="Appendici" lede="Rischi, limiti dichiarati e prossimi deliverable: la trasparenza su ciò che questo documento non copre è parte della sua affidabilità." />
      <div className="grid gap-5 lg:grid-cols-3">
        {cols.map((c, ci) => (
          <div
            key={c.title}
            data-reveal
            style={{ "--rd": `${ci * 100}ms` } as React.CSSProperties}
            className="hover-lift rounded-md border-2 border-ink-900 bg-card-50 p-6 shadow-hard-sm"
          >
            <h3 className={`font-mono text-[12px] font-bold uppercase tracking-[0.18em] ${c.tone}`}>{c.title}</h3>
            <ul className="mt-4 space-y-3.5">
              {c.items.map((it) => (
                <li key={it} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-600">
                  <IconArrow className="mt-0.5 h-4 w-4 shrink-0 text-ink-900/40" />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* firme */}
      <div className="mt-12 overflow-hidden rounded-md border-2 border-ink-900 bg-paper-100 shadow-hard" data-reveal>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink-900 bg-card-50 px-6 py-4">
          <Kicker>Approvazione formale del documento</Kicker>
          <p className="font-mono text-[11px] text-ink-400">{DOC_META.codice} · rev. {DOC_META.versione}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURES.map((s, i) => (
            <div key={s.role} className={`p-6 ${i > 0 ? "border-t-2 border-ink-900/10 sm:border-t-0 sm:border-l-2" : ""}`}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-400">{s.role}</p>
              <p className="mt-4 font-display text-[1.45rem] font-bold text-pine-800 italic" style={{ transform: "rotate(-2deg)" }}>
                {s.sig}
              </p>
              <div className="mt-1 border-b-2 border-ink-900/30" />
              <p className="mt-2 text-[12.5px] font-semibold text-ink-900">{s.name}</p>
              <p className="font-mono text-[10.5px] text-ink-400">Firmato · {DOC_META.data}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DocFooter() {
  return (
    <footer className="mt-20 rounded-md border-2 border-ink-900 bg-pine-950 p-7 text-center paw-grid-light md:p-10" data-reveal>
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-sm bg-lime-400 text-pine-950">
        <PawSolid className="h-7 w-7" />
      </span>
      <p className="mt-4 font-display text-2xl font-extrabold text-paper-50">PawConnect · PRD Moonshot v2.0</p>
      <p className="mx-auto mt-2 max-w-xl text-[13.5px] leading-relaxed text-sage-300">
        Documento interno del Programma «Branco Alfa». Ogni riproduzione esterna richiede autorizzazione scritta della Direzione Prodotto.
        Le metriche di mercato citate sono stime documentate nel dossier di discovery.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => window.scrollTo({ top: 0 })}
          className="group inline-flex items-center gap-2 rounded-sm border-2 border-lime-400 px-4 py-2 font-mono text-[11.5px] font-bold uppercase tracking-wider text-lime-400 transition-colors hover:bg-lime-400 hover:text-pine-950"
        >
          <IconCheck className="h-4 w-4" />
          Fine del documento · torna alla copertina
          <IconArrow className="h-4 w-4 -rotate-90 transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
