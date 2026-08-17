import { AUDIENCE, EXEC_SUMMARY, VISION } from "../data/content1";
import { Chip, EnergyPaws, SectionHeader } from "./ui";
import { IconCheck } from "./icons";

/* =============== 01 · SOMMARIO ESECUTIVO =============== */
export function Sommario() {
  return (
    <section id="sommario" className="scroll-mt-24 pt-16 md:pt-24">
      <SectionHeader num="01" kicker="Il documento in sintesi" title="Sommario Esecutivo" />
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-5 text-[15px] leading-[1.75] text-ink-600" data-reveal>
          <p className="text-ink-900 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[3.6rem] first-letter:leading-[0.85] first-letter:font-extrabold first-letter:text-pine-800">
            {EXEC_SUMMARY.paragraphs[0]}
          </p>
          <p>{EXEC_SUMMARY.paragraphs[1]}</p>
          <p>{EXEC_SUMMARY.paragraphs[2]}</p>
        </div>
        <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {EXEC_SUMMARY.highlights.map((h, i) => (
            <div
              key={h.k}
              data-reveal
              style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}
              className="hover-lift rounded-md border-2 border-ink-900 bg-card-50 p-5 shadow-hard-sm"
            >
              <p className="font-display text-[2rem] leading-none font-extrabold text-pine-800">{h.k}</p>
              <p className="mt-2 text-[13px] leading-snug text-ink-600">{h.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============== 02 · VISIONE & OBIETTIVI =============== */
const groupTone: Record<string, { bar: string; text: string }> = {
  flame: { bar: "bg-flame-500", text: "text-flame-600" },
  amber: { bar: "bg-amber-450", text: "text-amber-450" },
  moss: { bar: "bg-moss-600", text: "text-moss-600" },
};

export function Visione() {
  return (
    <section id="visione" className="scroll-mt-24 pt-16 md:pt-24">
      <SectionHeader num="02" kicker="Dove stiamo andando" title="Visione del Prodotto & Obiettivi SMART" />

      <blockquote className="relative rounded-md border-2 border-ink-900 bg-pine-800 p-7 text-paper-50 shadow-hard md:p-10" data-reveal>
        <span aria-hidden className="absolute -top-5 left-6 font-display text-7xl font-extrabold text-lime-400">“</span>
        <p className="font-display text-xl leading-snug font-semibold md:text-[1.7rem]">{VISION.quote}</p>
        <footer className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-sage-300">Visione di lungo periodo · PawConnect</footer>
      </blockquote>

      <div className="mt-8 grid gap-5 text-[15px] leading-[1.75] text-ink-600 md:grid-cols-2" data-reveal>
        {VISION.paragraphs.map((p, i) => (
          <p key={i} className={i === 0 ? "text-ink-900" : ""}>{p}</p>
        ))}
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {VISION.objectives.map((g, gi) => {
          const tone = groupTone[g.color];
          return (
            <div
              key={g.group}
              data-reveal
              style={{ "--rd": `${gi * 110}ms` } as React.CSSProperties}
              className="hover-lift flex flex-col rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm"
            >
              <div className={`h-2 rounded-t-[4px] ${tone.bar}`} />
              <div className="flex flex-1 flex-col p-6">
                <h3 className={`font-mono text-[11px] uppercase tracking-[0.22em] ${tone.text}`}>{g.group}</h3>
                <ul className="mt-4 space-y-3.5">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-[13.5px] leading-snug text-ink-600">
                      <IconCheck className={`mt-0.5 h-4 w-4 shrink-0 ${tone.text}`} />
                      <span><strong className="font-semibold text-ink-900">{it.slice(0, 4)}</strong>{it.slice(4)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =============== 03 · TARGET AUDIENCE =============== */
export function Audience() {
  return (
    <section id="audience" className="scroll-mt-24 pt-16 md:pt-24">
      <SectionHeader
        num="03"
        kicker="Per chi progettiamo"
        title="Target Audience: proprietari e cani"
        lede={AUDIENCE.ownerIntro}
      />

      {/* segmenti proprietari */}
      <div className="grid gap-5 md:grid-cols-2">
        {AUDIENCE.ownerSegments.map((s, i) => (
          <article
            key={s.name}
            data-reveal
            style={{ "--rd": `${i * 80}ms` } as React.CSSProperties}
            className="hover-lift group rounded-md border-2 border-ink-900 bg-card-50 p-6 shadow-hard-sm"
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-display text-xl font-bold text-ink-900 transition-colors group-hover:text-pine-800">{s.name}</h3>
              <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-ink-400">{s.age}</span>
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-ink-600">{s.desc}</p>
            <p className="mt-4 border-l-[3px] border-flame-500 pl-3 text-[13px] leading-snug text-ink-600">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-flame-600">Pain point · </span>
              {s.pains}
            </p>
          </article>
        ))}
      </div>

      {/* dimensioni del cane */}
      <div className="mt-14 rounded-md border-2 border-ink-900 bg-pine-900 p-7 paw-grid-light md:p-9" data-reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-lime-400">Il cane come attore del prodotto</p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-sage-200">{AUDIENCE.dogIntro}</p>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE.dogDimensions.map((d, i) => (
            <div
              key={d.dim}
              data-reveal
              style={{ "--rd": `${i * 70}ms` } as React.CSSProperties}
              className="rounded-sm border border-lime-400/25 bg-pine-800/80 p-4 transition-colors hover:border-lime-400/70"
            >
              <p className="font-display text-base font-bold text-paper-50">{d.dim}</p>
              <p className="mt-1.5 text-[12.5px] leading-snug text-sage-300">{d.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* personas */}
      <h3 className="mt-14 mb-6 font-display text-2xl font-extrabold text-ink-900 md:text-3xl" data-reveal>
        Quattro personas, un unico branco
      </h3>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {AUDIENCE.personas.map((p, i) => (
          <article
            key={p.owner}
            data-reveal
            style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}
            className="hover-lift flex flex-col rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm"
          >
            <div className="flex items-center gap-3 border-b-2 border-ink-900/10 p-5 pb-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-lime-400 font-display text-lg font-extrabold text-pine-950">
                {p.owner[0]}
              </span>
              <div>
                <p className="font-display text-[15px] leading-tight font-bold text-ink-900">{p.owner}</p>
                <p className="text-[11.5px] leading-tight text-ink-400">{p.dog}</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <Chip tone="lime">{p.tag}</Chip>
                <EnergyPaws level={p.energy} />
              </div>
              <p className="font-display text-[15px] leading-snug font-semibold text-pine-800 italic">«{p.quote}»</p>
              <p className="text-[12.5px] leading-snug text-ink-600">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-flame-600">Bisogno · </span>
                {p.need}
              </p>
              <p className="mt-auto text-[12.5px] leading-snug text-ink-600">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-moss-600">Uso chiave · </span>
                {p.use}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
