import { createContext, useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import confetti from "canvas-confetti";
import { PawSolid, IconCheck, IconMap, IconTrophy } from "../components/icons";
import { TONES, type Tab, type Tone } from "./data";

/* ---------- icone extra ---------- */
type P = { className?: string };
const base = (cls?: string) => ({
  className: cls ?? "w-5 h-5", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
});
export const IcHome = ({ className }: P) => (
  <svg {...base(className)}><path d="M4.5 11 12 4.5 19.5 11M6.5 9.8V19a1 1 0 0 0 1 1H10v-5h4v5h2.5a1 1 0 0 0 1-1V9.8" /></svg>
);
export const IcSpark = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 3.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5zM18.5 15.5c.3 1.8 1.2 2.7 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.3 2.7-1.2 3-3z" /></svg>
);
export const IcCal = ({ className }: P) => (
  <svg {...base(className)}><rect x="4" y="5.5" width="16" height="15" rx="2" /><path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5M8 14h2.5M13.5 14H16M8 17h2.5" /></svg>
);
export const IcUsers = ({ className }: P) => (
  <svg {...base(className)}><circle cx="9" cy="8.5" r="3.2" /><path d="M3.5 19.5c.6-3.2 2.7-5 5.5-5s4.9 1.8 5.5 5M15.5 5.8a3.2 3.2 0 0 1 0 5.4M17.5 14.7c1.6.7 2.7 2.3 3 4.8" /></svg>
);
export const IcUser = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="8.2" r="3.6" /><path d="M5 20c.8-3.8 3.4-5.8 7-5.8s6.2 2 7 5.8" /></svg>
);
export const IcBell = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 4a5.5 5.5 0 0 0-5.5 5.5c0 4-1.5 5.5-1.5 5.5h14s-1.5-1.5-1.5-5.5A5.5 5.5 0 0 0 12 4zM10 18.5a2 2 0 0 0 4 0M12 4V2.8" /></svg>
);
export const IcX = ({ className }: P) => (
  <svg {...base(className)}><path d="m6 6 12 12M18 6 6 18" /></svg>
);
export const IcSend = ({ className }: P) => (
  <svg {...base(className)}><path d="M20 4 4 10.5l6 2.5 2.5 6L20 4zM10 13l10-9" /></svg>
);
export const IcClock = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="12" r="8.2" /><path d="M12 7.5V12l3 2" /></svg>
);
export const IcChat = ({ className }: P) => (
  <svg {...base(className)}><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V6.5z" /></svg>
);
export const IcLock = ({ className }: P) => (
  <svg {...base(className)}><rect x="5.5" y="10.5" width="13" height="9.5" rx="2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></svg>
);
export const IcFlagSm = ({ className }: P) => (
  <svg {...base(className)}><path d="M6 21V4M6 4.8c3.8-2 7 2 11 0v8c-4 2-7.2-2-11 0" /></svg>
);
export const IcChevR = ({ className }: P) => (
  <svg {...base(className)}><path d="m9 5.5 6.5 6.5L9 18.5" /></svg>
);
export const IcPlus = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 5v14M5 12h14" /></svg>
);
export const IcShieldSm = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 3.2 5 5.8v5.4c0 4.4 2.9 7.6 7 9.6 4.1-2 7-5.2 7-9.6V5.8L12 3.2z" /><path d="m9.2 11.8 2 2 3.8-4" /></svg>
);
export const IcPin = IconMap;
export const IcTrophySm = IconTrophy;
export const IcSun = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" /></svg>
);
export const IcMoon = ({ className }: P) => (
  <svg {...base(className)}><path d="M20 13.6A8.2 8.2 0 0 1 10.4 4a8.2 8.2 0 1 0 9.6 9.6z" /></svg>
);
export const IcSearch = ({ className }: P) => (
  <svg {...base(className)}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
);
export const IcEdit = ({ className }: P) => (
  <svg {...base(className)}><path d="m14.5 5 4.5 4.5L8.5 20H4v-4.5L14.5 5z" /><path d="m12.5 7 4.5 4.5" /></svg>
);
export const IcLogOut = ({ className }: P) => (
  <svg {...base(className)}><path d="M9 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H9M15 8l4 4-4 4M19 12H9" /></svg>
);
export const IcCamera = ({ className }: P) => (
  <svg {...base(className)}><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2L9 4.5h6L16.5 7h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-9z" /><circle cx="12" cy="13" r="3.4" /></svg>
);
export const IcTrash = ({ className }: P) => (
  <svg {...base(className)}><path d="M5 7h14M9.5 7V5h5v2M7 7l1 13h8l1-13M10.5 11v6M13.5 11v6" /></svg>
);
/* "G" multicolore ufficiale di Google */
export const IcGoogleG = ({ className }: P) => (
  <svg className={className ?? "h-5 w-5"} viewBox="0 0 48 48" aria-hidden>
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

export const IcRadar = ({ className }: P) => (
  <svg {...base(className)}>
    <path d="M12 12 19 5.5" />
    <path d="M12 3a9 9 0 1 1-9 9" />
    <path d="M12 7a5 5 0 1 1-5 5" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="19" cy="5.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

/* ---------- primitivi ---------- */

/* immagine robusta: foto reale + fallback a tinta se assente/offline */
export function DogImg({ src, alt, tone = "pine", className = "", imgClass = "" }: {
  src?: string; alt: string; tone?: Tone; className?: string; imgClass?: string;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setFailed(false); setLoaded(false); }, [src]);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className={`absolute inset-0 grid place-items-center ${TONES[tone]}`}>
        <PawSolid className="h-1/2 w-1/2 opacity-30" />
      </div>
      {src && !failed && (
        <img
          src={src} alt={alt} loading="lazy"
          onLoad={() => setLoaded(true)} onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"} ${imgClass}`}
        />
      )}
    </div>
  );
}

export function Avatar({ name, tone, img, size = "md", ring }: { name: string; tone: Tone; img?: string; size?: "sm" | "md" | "lg"; ring?: boolean }) {
  const s = size === "sm" ? "h-9 w-9 text-sm" : size === "lg" ? "h-14 w-14 text-xl" : "h-11 w-11 text-base";
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [img]);
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-sm border-2 border-ink-900 ${s} ${TONES[tone]} ${ring ? "ring-2 ring-lime-400 ring-offset-2 ring-offset-pine-800" : ""} font-display font-extrabold`}>
      <span className="grid h-full w-full place-items-center">{name[0]}</span>
      <PawSolid className="absolute right-0.5 bottom-0.5 h-3 w-3 opacity-40" />
      {img && !failed && (
        <img src={img} alt={name} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
      )}
    </span>
  );
}

/* foto in stile adesivo */
export function Sticker({ src, alt, tone = "lime", className = "", tilt = -3, delay = 0 }: {
  src?: string; alt: string; tone?: Tone; className?: string; tilt?: number; delay?: number;
}) {
  return (
    <div
      className={`sticker sticker-in relative shrink-0 overflow-hidden rounded-md border-[3px] border-card-50 bg-card-50 shadow-hard-sm ${className}`}
      style={{ "--tilt": `${tilt}deg`, "--rd": `${delay}ms` } as React.CSSProperties}
    >
      <DogImg src={src} alt={alt} tone={tone} className="h-full w-full" imgClass="photo-zoom" />
    </div>
  );
}

export function Chip({ children, tone = "paper" }: { children: React.ReactNode; tone?: "paper" | "lime" | "amber" | "flame" | "moss" | "pine" | "sky" }) {
  const map = {
    paper: "bg-paper-100 text-ink-600 border-ink-900/15",
    lime: "bg-lime-400/25 text-pine-800 border-lime-500/50",
    amber: "bg-amber-450/20 text-amber-700 border-amber-450/50",
    flame: "bg-flame-500/15 text-flame-600 border-flame-500/40",
    moss: "bg-moss-500/15 text-moss-600 border-moss-500/40",
    pine: "bg-pine-800 text-lime-400 border-pine-800",
    sky: "bg-sky-450/20 text-sky-600 border-sky-450/50",
  };
  return <span className={`inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide ${map[tone]}`}>{children}</span>;
}

export function EnergyPaws({ level, className = "h-3.5 w-3.5" }: { level: number; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" title={`Energia ${level}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <PawSolid key={i} className={`${className} ${i <= level ? "text-flame-500" : "text-ink-900/15"}`} />
      ))}
    </span>
  );
}

export function ScoreRing({ score, size = 64 }: { score: number; size?: number }) {
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - score / 100);
  const color = score >= 85 ? "var(--color-lime-500)" : score >= 70 ? "var(--color-amber-450)" : "var(--color-flame-500)";
  return (
    <span className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(23,37,28,0.12)" strokeWidth="5" />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={off} className="ring-anim"
          style={{ "--ring-c": `${c}`, "--ring-off": `${off}` } as React.CSSProperties}
        />
      </svg>
      <span className="absolute font-display text-lg font-extrabold text-ink-900">{score}</span>
    </span>
  );
}

export function Stars({ value, onChange, size = "h-7 w-7" }: { value: number; onChange?: (v: number) => void; size?: string }) {
  return (
    <span className="inline-flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i} type="button" disabled={!onChange} onClick={() => onChange?.(i)}
          className={`${onChange ? "cursor-pointer transition-transform hover:-translate-y-0.5 active:scale-90" : "cursor-default"}`}
          aria-label={`${i} stelle`}
        >
          <svg viewBox="0 0 24 24" className={`${size} ${i <= value ? "text-amber-450" : "text-ink-900/20"}`} fill={i <= value ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6">
            <path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8L12 3.6z" strokeLinejoin="round" />
          </svg>
        </button>
      ))}
    </span>
  );
}

export function ProgressBar({ pct, tone = "lime" }: { pct: number; tone?: "lime" | "amber" | "flame" | "moss" | "sky" }) {
  const map = { lime: "bg-lime-500", amber: "bg-amber-450", flame: "bg-flame-500", moss: "bg-moss-500", sky: "bg-sky-450" };
  return (
    <div className="h-[7px] overflow-hidden rounded-sm border border-ink-900/15 bg-paper-100">
      <div className={`h-full rounded-sm ${map[tone]} transition-[width] duration-700 ease-out`} style={{ width: `${Math.min(100, pct)}%` }} />
    </div>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button
      type="button" onClick={() => onChange(!on)} aria-label={label}
      className={`relative h-6 w-11 shrink-0 rounded-full border-2 border-ink-900 transition-colors ${on ? "bg-pine-800" : "bg-paper-100"}`}
    >
      <span className={`absolute top-[2px] h-4 w-4 rounded-full border-2 border-ink-900 bg-card-50 transition-all duration-200 ${on ? "left-[22px] bg-lime-400" : "left-[2px]"}`} />
    </button>
  );
}

/* ---------- portale overlay ----------
   Le modali devono vivere FUORI dal contenitore scorrevole (che ha un transform
   e diventerebbe il loro containing block, piazzandole in cima alla pagina
   quando si è scrollato). Le ancoriamo a un host in cima alla gerarchia. */
export const OverlayHostCtx = createContext<HTMLElement | null>(null);
export const useOverlayHost = () => useContext(OverlayHostCtx);

/* ---------- modale ---------- */
export function Modal({ open, onClose, title, kicker, children, wide }: {
  open: boolean; onClose: () => void; title: string; kicker?: string; children: React.ReactNode; wide?: boolean;
}) {
  const host = useOverlayHost();
  if (!open) return null;
  const body = (
    <div className="absolute inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal>
      <button className="absolute inset-0 bg-pine-950/70 backdrop-blur-[2px]" onClick={onClose} aria-label="Chiudi" />
      <div className={`pop-in relative m-0 max-h-[86%] w-full overflow-y-auto rounded-t-lg border-2 border-ink-900 bg-card-50 shadow-hard sm:m-4 sm:rounded-md ${wide ? "sm:max-w-lg" : "sm:max-w-md"}`}>
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b-2 border-ink-900/10 bg-card-50 px-5 py-4">
          <div>
            {kicker && <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-flame-600">{kicker}</p>}
            <h3 className="font-display text-lg font-extrabold leading-tight text-ink-900">{title}</h3>
          </div>
          <button onClick={onClose} className="grid h-8 w-8 shrink-0 place-items-center rounded-sm border-2 border-ink-900/20 text-ink-600 transition-colors hover:border-ink-900 hover:bg-paper-100">
            <IcX className="h-4 w-4" />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  );
  return host ? createPortal(body, host) : body;
}

/* ---------- toast ---------- */
export interface ToastItem { id: number; text: string; kind: "ok" | "warn" | "zampe" }
export function Toasts({ items, dismiss }: { items: ToastItem[]; dismiss: (id: number) => void }) {
  return (
    <div className="pointer-events-none absolute inset-x-3 bottom-[5.2rem] z-[60] flex flex-col gap-2">
      {items.map((t) => (
        <button
          key={t.id} onClick={() => dismiss(t.id)}
          className={`toast-in pointer-events-auto flex items-center gap-2.5 rounded-sm border-2 border-ink-900 px-3.5 py-2.5 text-left shadow-hard-sm ${
            t.kind === "zampe" ? "bg-lime-400 text-pine-950" : t.kind === "warn" ? "bg-flame-500 text-milk" : "bg-pine-800 text-milk"
          }`}
        >
          {t.kind === "zampe" ? <PawSolid className="h-4.5 w-4.5 shrink-0" /> : t.kind === "warn" ? <IcFlagSm className="h-4 w-4 shrink-0" /> : <IconCheck className="h-4 w-4 shrink-0 text-lime-400" />}
          <span className="text-[12.5px] font-semibold leading-snug">{t.text}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------- selettore giorno/ora (proposta & riprogrammazione) ---------- */
export function SlotPicker({ day, time, onDay, onTime }: { day: string; time: string; onDay: (d: string) => void; onTime: (t: string) => void }) {
  const sel = "w-full rounded-sm border-2 border-ink-900/25 bg-paper-50 px-2.5 py-2 text-[13px] font-semibold text-ink-900 outline-none focus:border-ink-900";
  const lbl = "font-mono text-[9px] uppercase tracking-[0.18em] text-flame-600";
  return (
    <div className="grid grid-cols-2 gap-2.5">
      <label className="block">
        <span className={lbl}>Giorno</span>
        <select value={day} onChange={(e) => onDay(e.target.value)} className={`mt-1 ${sel}`}>
          {DAY_OPTS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </label>
      <label className="block">
        <span className={lbl}>Ora</span>
        <select value={time} onChange={(e) => onTime(e.target.value)} className={`mt-1 ${sel}`}>
          {TIME_OPTS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
    </div>
  );
}

/* ---------- tab bar ---------- */
export const TAB_META: Record<Tab, { label: string; pill: string; text: string; under: string }> = {
  home: { label: "Cuccia", pill: "bg-lime-400 text-pine-950", text: "text-pine-800", under: "bg-lime-500" },
  match: { label: "Match", pill: "bg-flame-500 text-milk", text: "text-flame-600", under: "bg-flame-500" },
  incontri: { label: "Incontri", pill: "bg-amber-450 text-ink-900", text: "text-amber-700", under: "bg-amber-450" },
  community: { label: "Branco", pill: "bg-sky-450 text-pine-950", text: "text-sky-600", under: "bg-sky-450" },
  profilo: { label: "Profilo", pill: "bg-moss-500 text-milk", text: "text-moss-600", under: "bg-moss-500" },
};

const TABS: { id: Tab; icon: React.ComponentType<P> }[] = [
  { id: "home", icon: IcHome },
  { id: "match", icon: IcSpark },
  { id: "incontri", icon: IcCal },
  { id: "community", icon: IcUsers },
  { id: "profilo", icon: IcUser },
];

export function TabBar({ tab, setTab, badge, onRadar }: { tab: Tab; setTab: (t: Tab) => void; badge: number; onRadar: () => void }) {
  const renderTab = (t: { id: Tab; icon: React.ComponentType<P> }) => {
    const Ico = t.icon;
    const meta = TAB_META[t.id];
    const active = tab === t.id;
    return (
      <button key={t.id} onClick={() => setTab(t.id)} className="group relative flex flex-col items-center gap-1 py-2.5" aria-label={meta.label}>
        <span
          className={`relative grid h-8 w-full max-w-14 place-items-center rounded-sm transition-all duration-300 ${
            active ? `${meta.pill} shadow-hard-sm -translate-y-0.5` : "text-ink-400 group-hover:text-ink-900 group-hover:-translate-y-1"
          }`}
        >
          <Ico className={`h-[19px] w-[19px] ${active ? "anim-wiggle" : ""}`} />
          {t.id === "incontri" && badge > 0 && (
            <span className={`badge-bounce absolute -top-1.5 -right-1.5 grid h-4 min-w-4 place-items-center rounded-full border border-ink-900 px-1 font-mono text-[9px] font-bold ${active ? "bg-pine-950 text-lime-400" : "bg-flame-500 text-milk"}`}>
              {badge}
            </span>
          )}
        </span>
        <span className={`font-mono text-[9px] font-bold uppercase tracking-wider ${active ? "text-ink-900" : "text-ink-400"}`}>{meta.label}</span>
        {active && <span className={`absolute bottom-0 h-[3px] w-8 rounded-full ${meta.under}`} />}
      </button>
    );
  };
  return (
    <nav className="relative z-40 border-t-2 border-ink-900 bg-card-50">
      {/* FAB Radar: circolare, sollevato, al centro */}
      <button
        onClick={onRadar}
        aria-label="Radar di quartiere"
        className="group absolute -top-7 left-1/2 z-10 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border-2 border-ink-900 bg-pine-800 text-lime-400 shadow-hard transition-transform hover:-translate-y-1 hover:scale-105 active:translate-y-0"
      >
        <span className="absolute inset-0 rounded-full border-2 border-lime-400/50 ping-ring" aria-hidden />
        <IcRadar className="h-6 w-6 anim-spin-slow" />
        <span className="absolute -bottom-0.5 font-mono text-[7.5px] font-bold uppercase tracking-widest text-lime-400">radar</span>
      </button>
      <div className="grid grid-cols-6">
        {renderTab(TABS[0])}
        {renderTab(TABS[1])}
        <span className="py-2.5" aria-hidden />
        {renderTab(TABS[2])}
        {renderTab(TABS[3])}
        {renderTab(TABS[4])}
      </div>
    </nav>
  );
}

/* ---------- confetti ---------- */
export function fireConfetti() {
  const colors = ["#c8e94c", "#16382c", "#e9a13b", "#3f7158", "#6fc0ea", "#d95b33", "#f6f7ec"];
  confetti({ particleCount: 70, spread: 75, origin: { y: 0.65 }, colors, scalar: 0.9 });
  setTimeout(() => confetti({ particleCount: 40, spread: 100, origin: { y: 0.5, x: 0.3 }, colors, scalar: 0.8 }), 180);
  setTimeout(() => confetti({ particleCount: 40, spread: 100, origin: { y: 0.5, x: 0.7 }, colors, scalar: 0.8 }), 320);
}

/* ---------- ticker ---------- */
export function useTicker(on: boolean) {
  const [, force] = useState(0);
  useEffect(() => {
    if (!on) return;
    const t = window.setInterval(() => force((v) => v + 1), 1000);
    return () => window.clearInterval(t);
  }, [on]);
}

export function elapsedLabel(from: number) {
  const s = Math.max(0, Math.floor((Date.now() - from) / 1000));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

/* ---------- contesto app ---------- */
import { DAY_OPTS, TIME_OPTS } from "./data";
import type { AppEvent, ConsentItem, Dog, Group, LogEntry, Meeting, Mission, Notif, Partner, Post, Suggestion, User } from "./data";

export interface AppCtx {
  tab: Tab;
  goto: (t: Tab) => void;
  user: User;
  updateUser: (patch: Partial<User>) => void;
  logout: () => void;
  dogs: Dog[];
  addDog: (d: Dog) => void;
  updateDog: (d: Dog) => void;
  removeDog: (id: string) => void;
  suggestionsFor: (d: Dog) => Suggestion[];
  activeDog: Dog;
  setDog: (id: string) => void;
  photo: (dogId: string) => string | undefined;
  photosLoading: boolean;
  zampe: number;
  missions: Mission[];
  bumpMission: (id: string) => void;
  claimMission: (id: string) => void;
  suggestions: Suggestion[];
  propose: (s: Suggestion, slot: string) => void;
  reschedule: (id: string, slot: string) => void;
  openRadar: () => void;
  meetings: Meeting[];
  openChecklist: (meetingId: string) => void;
  openRating: (meetingId: string) => void;
  openReport: (meetingId: string) => void;
  doCheckin: (meetingId: string) => void;
  submitRating: (meetingId: string, ownerStars: number, dogStars: number) => void;
  submitReport: (cat: string) => void;
  chatId: string | null;
  openChat: (id: string | null) => void;
  sendChat: (text: string) => void;
  notifs: Notif[];
  unread: number;
  notifsOpen: boolean;
  toggleNotifs: () => void;
  readNotifs: () => void;
  toast: (text: string, kind?: ToastItem["kind"]) => void;
  feed: Post[];
  toggleLike: (id: string) => void;
  addPost: (text: string) => void;
  postComments: Record<string, string[]>;
  addComment: (postId: string, text: string) => void;
  groups: Group[];
  toggleGroup: (id: string) => void;
  rsvps: Record<string, boolean>;
  toggleRsvp: (id: string) => void;
  /* Fase 2 */
  events: AppEvent[];
  toggleEventRsvp: (id: string) => void;
  createEvent: (e: { title: string; group: string; when: string; place: string; cap: number }) => void;
  redeemed: Record<string, boolean>;
  redeem: (p: Partner) => void;
  consents: ConsentItem[];
  toggleConsent: (id: string) => void;
  consentLog: LogEntry[];
  unlocked: string[];
  resetData: () => void;
  deleteAccount: () => void;
}
