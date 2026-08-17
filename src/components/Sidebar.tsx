import { useMemo } from "react";
import { NAV_SECTIONS } from "../data/content1";
import { useScrollProgress, useScrollSpy } from "../lib/hooks";
import { PawSolid } from "./icons";

function useDocNav() {
  const ids = useMemo(() => NAV_SECTIONS.map((s) => s.id), []);
  const active = useScrollSpy(ids);
  const progress = useScrollProgress();
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ block: "start" });
  return { active, pct: Math.round(progress * 100), jump };
}

/** Barra sticky compatta per viewport mobili. */
export function SidebarMobile() {
  const { active, pct, jump } = useDocNav();
  return (
    <div className="sticky top-0 z-50 border-b-2 border-ink-900/15 bg-paper-50/95 backdrop-blur">
      <div className="flex items-center gap-2 px-4 pt-2.5">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-sm bg-pine-800 text-lime-400">
          <PawSolid className="h-4 w-4" />
        </span>
        <span className="font-display text-sm font-bold text-ink-900">PRD · PawConnect</span>
        <span className="ml-auto font-mono text-[10px] text-ink-400">{pct}%</span>
      </div>
      <nav className="flex gap-1.5 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Indice del documento">
        {NAV_SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => jump(s.id)}
            className={`shrink-0 rounded-sm border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wide transition-colors ${
              active === s.id
                ? "border-pine-800 bg-pine-800 text-lime-400"
                : "border-ink-900/20 bg-card-50 text-ink-600 hover:border-ink-900/50"
            }`}
          >
            {s.num} {s.label.split(" ")[0]}
          </button>
        ))}
      </nav>
      <div className="h-[3px] w-full bg-ink-900/10">
        <div className="h-full bg-flame-500 transition-[width] duration-150" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/** Colonna sticky con indice e avanzamento per viewport ampi. */
export function SidebarDesktop() {
  const { active, pct, jump } = useDocNav();
  return (
    <aside className="sticky top-0 flex h-screen flex-col border-r-2 border-ink-900/10 px-7 py-8">
      <button onClick={() => window.scrollTo({ top: 0 })} className="flex items-center gap-2.5 text-left" aria-label="Torna alla copertina">
        <span className="grid h-9 w-9 place-items-center rounded-sm bg-pine-800 text-lime-400 transition-transform hover:-rotate-6">
          <PawSolid className="h-5 w-5" />
        </span>
        <span>
          <span className="block font-display text-base leading-tight font-bold text-ink-900">PawConnect</span>
          <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink-400">PRD · v2.0 Moonshot</span>
        </span>
      </button>

      <p className="mt-9 mb-3 font-mono text-[10.5px] uppercase tracking-[0.26em] text-ink-400">Indice del documento</p>
      <nav className="flex flex-col gap-0.5 overflow-y-auto" aria-label="Indice del documento">
        {NAV_SECTIONS.map((s) => {
          const isActive = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => jump(s.id)}
              className={`nav-pill group flex items-center gap-3 rounded-sm px-3 py-[7px] text-left ${
                isActive ? "bg-pine-800 text-paper-50" : "text-ink-600 hover:bg-ink-900/5 hover:text-ink-900"
              }`}
            >
              <span className={`font-mono text-[11px] ${isActive ? "text-lime-400" : "text-ink-400 group-hover:text-flame-500"}`}>{s.num}</span>
              <span className="text-[13px] font-semibold tracking-tight">{s.label}</span>
              {isActive && <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-lime-400" />}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto">
        <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-wider text-ink-400">
          <span>Avanzamento lettura</span>
          <span className="font-bold text-ink-900">{pct}%</span>
        </div>
        <div className="h-[5px] overflow-hidden rounded-sm border border-ink-900/15 bg-card-50">
          <div className="h-full rounded-sm bg-pine-800 transition-[width] duration-150" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-4 flex items-center gap-1.5 font-mono text-[10px] text-ink-400">
          <span className="anim-blink inline-block h-1.5 w-1.5 rounded-full bg-moss-500" />
          Documento vivo · ultima rev. 12/02/2026
        </p>
      </div>
    </aside>
  );
}
