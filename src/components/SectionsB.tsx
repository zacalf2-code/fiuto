import { useState } from "react";
import { FUNCTIONAL_AREAS, NFR_GROUPS, USE_CASES, type Priority, type ReqArea } from "../data/content2";
import { PriorityBadge, SectionHeader } from "./ui";
import {
  IconBrain,
  IconCalendar,
  IconChat,
  IconDoc,
  IconEye,
  IconGauge,
  IconLayers,
  IconLoop,
  IconShield,
  IconTrophy,
} from "./icons";
import { PawSolid } from "./icons";

const AREA_ICONS: Record<ReqArea["icon"], React.ComponentType<{ className?: string }>> = {
  profile: PawSolid,
  brain: IconBrain,
  calendar: IconCalendar,
  chat: IconChat,
  shield: IconShield,
  trophy: IconTrophy,
};

/* =============== 04 · REQUISITI FUNZIONALI =============== */
export function Funzionali() {
  const [filter, setFilter] = useState<Priority | "all">("all");
  const total = FUNCTIONAL_AREAS.reduce((a, ar) => a + ar.reqs.length, 0);
  const visible = FUNCTIONAL_AREAS.reduce((a, ar) => a + ar.reqs.filter((r) => filter === "all" || r.p === filter).length, 0);

  const filters: { k: Priority | "all"; label: string }[] = [
    { k: "all", label: "Tutti" },
    { k: "P0", label: "P0 · Must have" },
    { k: "P1", label: "P1 · Should" },
    { k: "P2", label: "P2 · Nice to have" },
  ];

  return (
    <section id="funzionali" className="scroll-mt-24 pt-16 md:pt-24">
      <SectionHeader
        num="04"
        kicker="Cosa deve fare il prodotto"
        title="Requisiti Funzionali"
        lede={`${total} requisiti organizzati in sei macro-aree, ciascuno con identificativo univoco, priorità MoSCoW e descrizione verificabile. La legenda delle priorità traduce la priorità in impegno di rilascio.`}
      />

      {/* filtro priorità */}
      <div className="sticky top-[6.4rem] z-30 -mx-1 mb-8 rounded-md border-2 border-ink-900 bg-paper-50/95 p-3 shadow-hard-sm backdrop-blur lg:top-6" data-reveal>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-400">Filtra per priorità</span>
          {filters.map((f) => (
            <button
              key={f.k}
              onClick={() => setFilter(f.k)}
              className={`rounded-sm border-2 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wide transition-all ${
                filter === f.k
                  ? "border-ink-900 bg-ink-900 text-lime-400 shadow-hard-sm"
                  : "border-ink-900/25 bg-card-50 text-ink-600 hover:border-ink-900/60 hover:-translate-y-0.5"
              }`}
            >
              {f.label}
            </button>
          ))}
          <span className="ml-auto font-mono text-[11px] text-ink-400">
            <strong className="text-ink-900">{visible}</strong>/{total} requisiti in vista
          </span>
        </div>
      </div>

      {/* macro-aree */}
      <div className="space-y-10">
        {FUNCTIONAL_AREAS.map((area, ai) => {
          const Ico = AREA_ICONS[area.icon];
          return (
            <div key={area.id} data-reveal className="overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm">
              <div className="flex flex-wrap items-center gap-4 border-b-2 border-ink-900 bg-paper-100 px-6 py-5">
                <span className="grid h-11 w-11 place-items-center rounded-sm bg-pine-800 text-lime-400">
                  <Ico className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-flame-600">
                    4.{ai + 1} · {area.code}01–{area.code}{String(area.reqs.length).padStart(2, "0")}
                  </p>
                  <h3 className="font-display text-xl font-extrabold text-ink-900 md:text-2xl">{area.title}</h3>
                  <p className="text-[13px] text-ink-600">{area.tagline}</p>
                </div>
                <span className="ml-auto hidden shrink-0 rounded-sm border border-ink-900/20 px-2.5 py-1 font-mono text-[11px] text-ink-600 sm:block">
                  {area.reqs.length} requisiti
                </span>
              </div>
              <ul className="divide-y divide-ink-900/10">
                {area.reqs.map((r) => {
                  const dim = filter !== "all" && r.p !== filter;
                  return (
                    <li key={r.id} className={`req-row px-6 py-4 ${dim ? "dim" : ""}`}>
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 w-16 shrink-0 font-mono text-[11.5px] font-bold text-pine-800">{r.id}</span>
                        <PriorityBadge p={r.p} />
                        <div className="min-w-0">
                          <p className="text-[14.5px] font-bold text-ink-900">{r.title}</p>
                          <p className="mt-1 text-[13.5px] leading-relaxed text-ink-600">{r.detail}</p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =============== 05 · REQUISITI NON FUNZIONALI =============== */
const NFR_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  gauge: IconGauge,
  layers: IconLayers,
  shield: IconShield,
  eye: IconEye,
  doc: IconDoc,
  loop: IconLoop,
};

export function NonFunzionali() {
  return (
    <section id="nonfunzionali" className="scroll-mt-24 pt-16 md:pt-24">
      <SectionHeader
        num="05"
        kicker="Come deve essere il prodotto"
        title="Requisiti Non Funzionali"
        lede="Vincoli misurabili di qualità del servizio: ogni gruppo è associato a un codice NFR e a metriche oggettive che entrano negli SLO di piattaforma e nei criteri di accettazione di rilascio."
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {NFR_GROUPS.map((g, gi) => {
          const Ico = NFR_ICONS[g.icon];
          return (
            <div
              key={g.code}
              data-reveal
              style={{ "--rd": `${(gi % 3) * 90}ms` } as React.CSSProperties}
              className="hover-lift flex flex-col rounded-md border-2 border-ink-900 bg-card-50 p-6 shadow-hard-sm"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-sm bg-lime-400 text-pine-950">
                  {Ico ? <Ico className="h-5.5 w-5.5" /> : null}
                </span>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-400">§ {g.code}</p>
                  <h3 className="font-display text-lg leading-tight font-bold text-ink-900">{g.title}</h3>
                </div>
              </div>
              <div className="mt-5 space-y-4">
                {g.items.map((it) => (
                  <div key={it.id} className="rounded-sm border border-ink-900/12 bg-paper-50 p-3.5">
                    <p className="flex items-baseline gap-2">
                      <span className="font-mono text-[11px] font-bold text-flame-600">{it.id}</span>
                      <span className="text-[13.5px] font-bold text-ink-900">{it.title}</span>
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {it.metrics.map((m) => (
                        <li key={m} className="flex gap-2 text-[12.5px] leading-snug text-ink-600">
                          <span className="mt-[7px] h-1 w-3 shrink-0 bg-moss-500" />
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =============== 06 · CASI D'USO =============== */
export function CasiUso() {
  return (
    <section id="casiuso" className="scroll-mt-24 pt-16 md:pt-24">
      <SectionHeader
        num="06"
        kicker="Il prodotto in azione"
        title="Casi d'Uso Chiave"
        lede="Tre scenari end-to-end che attraversano matching, logistica, community e moderazione: sono i flussi di riferimento per la progettazione UX e per i test di accettazione."
      />
      <div className="space-y-8">
        {USE_CASES.map((uc, ui) => (
          <article
            key={uc.code}
            data-reveal
            className="overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm"
          >
            <header className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b-2 border-ink-900 bg-pine-800 px-6 py-5 text-paper-50">
              <span className="rounded-sm bg-lime-400 px-2.5 py-1 font-mono text-[12px] font-bold text-pine-950">{uc.code}</span>
              <h3 className="font-display text-xl font-extrabold md:text-2xl">{uc.title}</h3>
            </header>
            <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="border-b-2 border-ink-900/10 p-6 lg:border-r-2 lg:border-b-0">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-flame-600">Attori</p>
                <p className="mt-1.5 text-[14px] font-bold text-ink-900">{uc.actor}</p>
                <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-flame-600">Scenario</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-600">{uc.scenario}</p>
                <div className="mt-6 hidden items-center gap-1 lg:flex" aria-hidden>
                  {Array.from({ length: 14 }).map((_, i) => (
                    <PawSolid key={i} className={`h-4 w-4 ${i % 2 ? "text-ink-900/10 -rotate-12 translate-y-1" : "text-ink-900/20 rotate-12"}`} />
                  ))}
                </div>
              </div>
              <div className="p-6">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-moss-600">Flusso</p>
                <ol className="relative mt-4 space-y-4 border-l-2 border-dashed border-ink-900/20 pl-6">
                  {uc.steps.map((s, i) => (
                    <li key={i} className="relative" data-reveal style={{ "--rd": `${i * 70}ms` } as React.CSSProperties}>
                      <span className="absolute -left-[31px] grid h-5.5 w-5.5 place-items-center rounded-full border-2 border-ink-900 bg-lime-400 font-mono text-[10.5px] font-bold text-ink-900">
                        {i + 1}
                      </span>
                      <p className="text-[13.5px] leading-relaxed text-ink-600">{s}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
