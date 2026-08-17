import { useMemo, useState } from "react";
import { EVENTS, LEADERBOARD, LEADER_BASELINE, WHATS_NEW, type Tone } from "./data";
import { type AppCtx, Avatar, Chip, IcCal, IcSpark, IcTrophySm, IcUsers, Modal, ProgressBar } from "./ui";
import { FeedSection } from "./screens-b";
import { PawSolid } from "../components/icons";

type SubTab = "feed" | "gruppi" | "eventi" | "classifiche";

const SUBTABS: { id: SubTab; label: string; active: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "feed", label: "Feed", active: "bg-lime-400 text-pine-950", Icon: IcSpark },
  { id: "gruppi", label: "Gruppi", active: "bg-sky-450 text-pine-950", Icon: IcUsers },
  { id: "eventi", label: "Eventi", active: "bg-flame-500 text-milk", Icon: IcCal },
  { id: "classifiche", label: "Classifiche", active: "bg-amber-450 text-ink-900", Icon: IcTrophySm },
];

/* ================= BRANCO HUB (Fase 2) ================= */
export function CommunityHub({ ctx }: { ctx: AppCtx }) {
  const [sub, setSub] = useState<SubTab>("feed");
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-[1.6rem] leading-tight font-extrabold text-ink-900">Il Branco</h2>
          <p className="text-[12.5px] text-ink-400">Feed, gruppi, eventi e classifiche · Isola, Milano</p>
        </div>
        <span className="shrink-0 rounded-sm border-2 border-ink-900 bg-pine-800 px-2 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-lime-400">
          Fase 2 · Beta
        </span>
      </div>

      {/* controllo segmentato */}
      <div className="grid grid-cols-4 gap-1.5 rounded-md border-2 border-ink-900 bg-card-50 p-1.5 shadow-hard-sm">
        {SUBTABS.map((t) => {
          const on = sub === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setSub(t.id)}
              className={`flex flex-col items-center gap-1 rounded-sm py-2 transition-all duration-300 ${on ? `${t.active} shadow-hard-sm -translate-y-0.5` : "text-ink-400 hover:text-ink-900 hover:-translate-y-0.5"}`}
            >
              <t.Icon className={`h-4 w-4 ${on ? "anim-wiggle" : ""}`} />
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider">{t.label}</span>
            </button>
          );
        })}
      </div>

      <div key={sub} className="screen-in">
        {sub === "feed" && <FeedSection ctx={ctx} />}
        {sub === "gruppi" && <GruppiSection ctx={ctx} />}
        {sub === "eventi" && <EventiSection ctx={ctx} />}
        {sub === "classifiche" && <Classifiche ctx={ctx} />}
      </div>
    </div>
  );
}

/* ================= GRUPPI ================= */
function GruppiSection({ ctx }: { ctx: AppCtx }) {
  return (
    <div className="space-y-3">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-400">Gruppi tematici · FR-S03</p>
      {ctx.groups.map((g, i) => (
        <article
          key={g.id}
          className="sticker-in flex items-center gap-3.5 rounded-md border-2 border-ink-900 bg-card-50 p-3.5 shadow-hard-sm"
          style={{ "--rd": `${i * 70}ms` } as React.CSSProperties}
        >
          <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-sm border-2 border-ink-900/60 ${TONES_L[g.tone]}`}>
            <PawSolid className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[15px] leading-tight font-bold text-ink-900">{g.name}</p>
            <p className="text-[11.5px] leading-snug text-ink-400">{g.desc ?? "Gruppo tematico di quartiere"} · {g.members} membri</p>
          </div>
          <button
            onClick={() => { ctx.toggleGroup(g.id); ctx.toast(g.joined ? `Hai lasciato «${g.name}»` : `Benvenuta in «${g.name}»!`, g.joined ? "warn" : "ok"); }}
            className={`shrink-0 rounded-sm border-2 border-ink-900 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider shadow-hard-sm transition-transform hover:-translate-y-0.5 ${
              g.joined ? "bg-pine-800 text-lime-400" : "bg-lime-400 text-ink-900"
            }`}
          >
            {g.joined ? "Iscritta" : "Unisciti"}
          </button>
        </article>
      ))}
    </div>
  );
}

const TONES_L: Record<string, string> = {
  lime: "bg-lime-400 text-pine-950", amber: "bg-amber-450 text-ink-900", flame: "bg-flame-500 text-milk",
  moss: "bg-moss-500 text-milk", pine: "bg-pine-800 text-lime-400", sage: "bg-sage-200 text-pine-900", sky: "bg-sky-450 text-pine-950",
};

/* ================= EVENTI ================= */
export function EventiSection({ ctx }: { ctx: AppCtx }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-400">Raduni con RSVP · FR-S05</p>
        <button
          onClick={() => setOpen(true)}
          className="rounded-sm border-2 border-ink-900 bg-flame-500 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-milk shadow-hard-sm transition-transform hover:-translate-y-0.5"
        >
          + Organizza
        </button>
      </div>

      {ctx.events.map((e, i) => {
        const pct = Math.min(100, (e.going / e.cap) * 100);
        const full = e.going >= e.cap && !e.joined;
        return (
          <article
            key={e.id}
            className="sticker-in overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm"
            style={{ "--rd": `${i * 80}ms` } as React.CSSProperties}
          >
            <div className={`grad-${e.tone === "flame" ? "sunset" : e.tone === "sky" ? "lagoon" : "meadow"} flex items-center justify-between px-3.5 py-1.5`}>
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-pine-950">{e.group}</span>
              {e.mine && <span className="rounded-sm bg-pine-950 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-lime-400">tuo</span>}
            </div>
            <div className="p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-[15.5px] leading-tight font-bold text-ink-900">{e.title}</p>
                  <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-wider text-ink-400">{e.when} · {e.place}</p>
                </div>
                <button
                  disabled={full}
                  onClick={() => ctx.toggleEventRsvp(e.id)}
                  className={`shrink-0 rounded-sm border-2 border-ink-900 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider shadow-hard-sm transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 ${
                    e.joined ? "bg-pine-800 text-lime-400" : "bg-lime-400 text-ink-900"
                  }`}
                >
                  {e.joined ? "Parteciperai" : full ? "Pieno" : "RSVP"}
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2.5">
                <div className="flex-1"><ProgressBar pct={pct} tone={pct > 85 ? "flame" : e.tone === "sky" ? "sky" : "lime"} /></div>
                <span className="font-mono text-[10.5px] font-bold text-ink-600">{e.going}/{e.cap} cani</span>
              </div>
              <p className="mt-1.5 text-[10.5px] text-ink-400">Luogo certificato · riservato a profili verificati · benessere al primo posto</p>
            </div>
          </article>
        );
      })}

      <EventModal open={open} onClose={() => setOpen(false)} ctx={ctx} />
    </div>
  );
}

function EventModal({ open, onClose, ctx }: { open: boolean; onClose: () => void; ctx: AppCtx }) {
  const [title, setTitle] = useState("");
  const [group, setGroup] = useState("Beagle Lovers Milano");
  const [day, setDay] = useState("Sabato");
  const [hour, setHour] = useState("10:00");
  const [place, setPlace] = useState("Parco delle Cave");
  const [cap, setCap] = useState(12);

  const input = "w-full rounded-sm border-2 border-ink-900/25 bg-paper-50 px-3 py-2 text-[13.5px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-ink-900";
  const label = "font-mono text-[9.5px] uppercase tracking-[0.18em] text-flame-600";

  return (
    <Modal open={open} onClose={onClose} kicker="Evento di gruppo · FR-S05" title="Organizza un raduno">
      <div className="space-y-3.5">
        <div>
          <p className={label}>Titolo</p>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Es. Zampata al tramonto" className={`mt-1 ${input}`} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className={label}>Gruppo</p>
            <select value={group} onChange={(e) => setGroup(e.target.value)} className={`mt-1 ${input}`}>
              {ctx.groups.map((g) => <option key={g.id}>{g.name}</option>)}
            </select>
          </div>
          <div>
            <p className={label}>Luogo certificato</p>
            <select value={place} onChange={(e) => setPlace(e.target.value)} className={`mt-1 ${input}`}>
              {["Parco delle Cave", "Giardini Montanelli", "Parco Nord", "Giardino delle Culture"].map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <p className={label}>Giorno</p>
            <select value={day} onChange={(e) => setDay(e.target.value)} className={`mt-1 ${input}`}>
              {["Giovedì", "Venerdì", "Sabato", "Domenica"].map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <p className={label}>Ora</p>
            <select value={hour} onChange={(e) => setHour(e.target.value)} className={`mt-1 ${input}`}>
              {["09:30", "11:00", "16:00", "18:00"].map((h) => <option key={h}>{h}</option>)}
            </select>
          </div>
        </div>
        <div>
          <p className={label}>Capienza massima · {cap} cani</p>
          <input type="range" min={4} max={30} value={cap} onChange={(e) => setCap(Number(e.target.value))} className="mt-2 w-full accent-[#c8e94c]" />
          <p className="mt-1 text-[10.5px] text-ink-400">La capienza tutela il benessere: niente assembramenti di cani (Welfare Engine).</p>
        </div>
        <button
          disabled={!title.trim()}
          onClick={() => {
            ctx.createEvent({ title: title.trim(), group, when: `${day} · ${hour}`, place, cap });
            setTitle(""); onClose();
          }}
          className={`w-full rounded-sm border-2 py-3 font-mono text-[12px] font-bold uppercase tracking-wider transition-all ${
            title.trim() ? "border-ink-900 bg-lime-400 text-ink-900 shadow-hard-sm hover:-translate-y-0.5" : "cursor-not-allowed border-ink-900/20 bg-paper-100 text-ink-400"
          }`}
        >
          Pubblica l'evento (+40 zampe)
        </button>
      </div>
    </Modal>
  );
}

/* ================= CLASSIFICHE DI QUARTIERE ================= */
const MEDAL = ["bg-amber-450 text-ink-900", "bg-sage-200 text-pine-900", "bg-flame-500 text-milk"];

export function Classifiche({ ctx }: { ctx: AppCtx }) {
  const you = useMemo(
    () => ({ name: ctx.user.name, dog: ctx.dogs.map((d) => d.name).join(" & ") || "Il tuo cane", tone: "lime" as Tone, zampe: LEADER_BASELINE + ctx.zampe, you: true }),
    [ctx.zampe]
  );
  const rows = useMemo(
    () => [...LEADERBOARD.map((r) => ({ ...r, you: false })), you].sort((a, b) => b.zampe - a.zampe),
    [you]
  );
  const max = rows[0]?.zampe ?? 1;
  const myRank = rows.findIndex((r) => r.you) + 1;

  return (
    <div className="space-y-4">
      {/* podio */}
      <div className="grid grid-cols-3 items-end gap-2.5">
        {[rows[1], rows[0], rows[2]].map((r, i) => {
          const rank = i === 1 ? 1 : i === 0 ? 2 : 3;
          const h = rank === 1 ? "h-24" : rank === 2 ? "h-16" : "h-12";
          return (
            <div key={r.name} className="flex flex-col items-center gap-1.5" style={{ order: rank === 1 ? 2 : rank === 2 ? 1 : 3 }}>
              <Avatar name={r.name} tone={r.tone} size="md" ring={rank === 1} />
              <p className="max-w-full truncate text-center text-[11px] font-bold text-ink-900">{r.name}</p>
              <div className={`relative w-full overflow-hidden rounded-t-sm border-2 border-b-0 border-ink-900 ${h} ${rank === 1 ? "grad-candy" : rank === 2 ? "bg-sage-200" : "bg-flame-500/70"}`}>
                <span className={`absolute top-1.5 left-1/2 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full border-2 border-ink-900 font-mono text-[11px] font-bold ${MEDAL[rank - 1]}`}>
                  {rank}
                </span>
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[10px] font-bold text-pine-950">{r.zampe}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* classifica completa */}
      <div className="overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm">
        <div className="flex items-center justify-between border-b-2 border-ink-900/10 bg-paper-100 px-3.5 py-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-400">Febbraio · quartiere Isola</span>
          <Chip tone="amber">opt-in</Chip>
        </div>
        <ul className="divide-y divide-ink-900/10">
          {rows.map((r, i) => (
            <li key={r.name} className={`flex items-center gap-3 px-3.5 py-2.5 ${r.you ? "border-l-4 border-lime-500 bg-lime-400/15" : ""}`}>
              <span className={`w-5 text-center font-mono text-[12px] font-bold ${i < 3 ? "text-amber-450" : "text-ink-400"}`}>{i + 1}</span>
              <Avatar name={r.name} tone={r.tone} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-[13px] font-bold text-ink-900">
                  {r.name}
                  {r.you && <span className="rounded-sm bg-lime-400 px-1.5 py-0.5 font-mono text-[8.5px] font-bold uppercase text-pine-950">tu</span>}
                </p>
                <div className="mt-1 h-[5px] overflow-hidden rounded-sm bg-paper-100">
                  <div className={`h-full rounded-sm transition-[width] duration-1000 ease-out ${r.you ? "bg-lime-500" : "bg-moss-500/70"}`} style={{ width: `${(r.zampe / max) * 100}%` }} />
                </div>
              </div>
              <span className="font-mono text-[12px] font-bold text-ink-900">{r.zampe}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="rounded-sm border-2 border-dashed border-ink-900/20 bg-paper-100 p-3 text-[11px] leading-snug text-ink-600">
        <strong className="text-ink-900">Sei #{myRank}.</strong> Le classifiche sono opt-in, mensili e basate solo su attività di benessere (incontri, missioni, check-in): mai su dati sensibili (FR-G04).
      </p>
    </div>
  );
}

/* ================= WHAT'S NEW · FASE 2 ================= */
export function WhatsNewSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute inset-0 z-[80] flex flex-col justify-end" role="dialog" aria-modal>
      <button className="absolute inset-0 bg-pine-950/70" onClick={onClose} aria-label="Chiudi" />
      <div className="drawer-up relative max-h-[88%] overflow-y-auto rounded-t-lg border-2 border-b-0 border-ink-900 bg-card-50 no-scrollbar">
        <div className="grad-sunset relative overflow-hidden px-5 pt-5 pb-4">
          <PawSolid className="anim-drift absolute -top-2 right-4 h-14 w-14 text-milk/25" />
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-pine-950">Branco Beta · v2.0</p>
          <h2 className="mt-1 font-display text-[1.7rem] leading-tight font-extrabold text-pine-950">
            Benvenuta nella Fase 2!
          </h2>
          <p className="mt-1 text-[12.5px] font-semibold text-pine-950/75">Live nei 5 mercati di lancio: IT · DE · FR · ES · NL</p>
        </div>
        <div className="space-y-2.5 p-5">
          {WHATS_NEW.map((w, i) => (
            <div key={w.title} className="sticker-in flex items-center gap-3 rounded-sm border-2 border-ink-900/15 bg-paper-50 p-3" style={{ "--rd": `${150 + i * 90}ms` } as React.CSSProperties}>
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-sm border-2 border-ink-900/50 ${TONES_L[w.tone]}`}>
                <PawSolid className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="font-display text-[14px] leading-tight font-bold text-ink-900">{w.title}</p>
                <p className="text-[11.5px] leading-snug text-ink-400">{w.desc}</p>
              </div>
            </div>
          ))}
          <button
            onClick={onClose}
            className="mt-2 w-full rounded-sm border-2 border-ink-900 bg-lime-400 py-3 font-mono text-[12px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5"
          >
            Inizia a esplorare
          </button>
        </div>
      </div>
    </div>
  );
}
