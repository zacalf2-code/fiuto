import React from "react";
import type { Priority } from "../data/content2";

export function SectionHeader({
  num,
  kicker,
  title,
  lede,
  dark = false,
}: {
  num: string;
  kicker: string;
  title: string;
  lede?: string;
  dark?: boolean;
}) {
  return (
    <header className="relative mb-10 md:mb-14" data-reveal>
      <span
        aria-hidden
        className={`outline-num pointer-events-none absolute -top-10 -left-2 md:-top-16 md:-left-4 font-display text-[7rem] md:text-[11rem] font-extrabold leading-none select-none ${dark ? "opacity-60" : ""}`}
      >
        {num}
      </span>
      <p className={`relative font-mono text-[11px] tracking-[0.28em] uppercase ${dark ? "text-lime-400" : "text-flame-500"}`}>
        Sezione {num} · {kicker}
      </p>
      <h2 className="mask-line relative mt-3">
        <span className={`font-display text-3xl md:text-5xl font-extrabold leading-[1.04] tracking-tight ${dark ? "text-paper-50" : "text-ink-900"}`}>
          {title}
        </span>
      </h2>
      {lede && (
        <p className={`relative mt-4 max-w-2xl text-[15px] md:text-base leading-relaxed ${dark ? "text-sage-200" : "text-ink-600"}`}>
          {lede}
        </p>
      )}
    </header>
  );
}

export function PriorityBadge({ p }: { p: Priority }) {
  const map: Record<Priority, string> = {
    P0: "bg-flame-500 text-paper-50",
    P1: "bg-amber-450 text-ink-900",
    P2: "bg-moss-600 text-paper-50",
  };
  return (
    <span className={`inline-flex items-center justify-center w-9 shrink-0 rounded-sm font-mono text-[11px] font-bold py-0.5 ${map[p]}`} title={p === "P0" ? "Must have — lancio" : p === "P1" ? "Should have" : "Nice to have"}>
      {p}
    </span>
  );
}

export function Chip({ children, tone = "ink" }: { children: React.ReactNode; tone?: "ink" | "lime" | "pine" }) {
  const tones = {
    ink: "border-ink-900/25 text-ink-600",
    lime: "border-lime-500/60 bg-lime-400/15 text-pine-800",
    pine: "border-pine-800/30 text-pine-800",
  };
  return (
    <span className={`inline-block rounded-sm border px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function EnergyPaws({ level }: { level: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`Energia ${level} su 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 32 32" className={`h-3.5 w-3.5 ${i <= level ? "text-flame-500" : "text-ink-900/15"}`} fill="currentColor">
          <path d="M16 26c-4.1 0-7.2-2.3-7.2-5.1 0-3.3 3.1-6.9 7.2-6.9s7.2 3.6 7.2 6.9C23.2 23.7 20.1 26 16 26zm-8.7-10.6c-1.8 0-3.2-1.9-3.2-4.1s1.4-3.9 3.2-3.9 3.2 1.7 3.2 3.9-1.4 4.1-3.2 4.1zm17.4 0c-1.8 0-3.2-1.9-3.2-4.1s1.4-3.9 3.2-3.9 3.2 1.7 3.2 3.9-1.4 4.1-3.2 4.1zM11.6 8.6c-1.7-.5-2.5-2.5-1.9-4.4.6-1.9 2.4-3 4.1-2.5 1.7.5 2.5 2.5 1.9 4.4-.6 1.9-2.4 3-4.1 2.5zm8.8 0c-1.7.5-3.5-.6-4.1-2.5-.6-1.9.2-3.9 1.9-4.4 1.7-.5 3.5.6 4.1 2.5.6 1.9-.2 3.9-1.9 4.4z" />
        </svg>
      ))}
    </span>
  );
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-flame-500">{children}</p>;
}
