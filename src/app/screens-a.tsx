import { useEffect, useRef, useState } from "react";
import { REMATCH, levelFor, type Dog, type Meeting, type Suggestion } from "./data";
import { WearableCard, TelemedicinaSection, ExplainModal } from "./screens-g";
import {
  type AppCtx, Avatar, Chip, DogImg, EnergyPaws, Modal, ProgressBar, ScoreRing, SlotPicker, Sticker,
  IcChat, IcChevR, IcClock, IcPin, IcRadar, IcSend, IcShieldSm, IcSpark, elapsedLabel, useTicker,
} from "./ui";
import { PawSolid } from "../components/icons";

/* ================= HOME · CUCCIA ================= */
export function HomeScreen({ ctx }: { ctx: AppCtx }) {
  const { activeDog } = ctx;
  const today = ctx.meetings.find((m) => m.isToday && m.myDogId === activeDog.id);
  const top = ctx.suggestionsFor(activeDog).filter((s) => !s.requested).slice(0, 2);
  const lvl = levelFor(ctx.zampe);
  useTicker(!!today?.checkedIn && !today.rated);

  return (
    <div className="space-y-5">
      {/* banner foto del cane attivo */}
      <div className="relative h-52 overflow-hidden rounded-md border-2 border-ink-900 shadow-hard">
        <DogImg key={activeDog.id} src={ctx.photo(activeDog.id)} alt={activeDog.name} tone={activeDog.tone} className="absolute inset-0 h-full w-full" imgClass="kenburns" />
        <div className="absolute inset-0 bg-gradient-to-t from-pine-950/85 via-pine-950/25 to-transparent" />
        <span className="anim-drift absolute top-3 right-3 text-lime-350/90" style={{ "--rot": "14deg" } as React.CSSProperties}>
          <PawSolid className="h-7 w-7" />
        </span>
        <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-3">
          <div className="pop-in" key={`t-${activeDog.id}`}>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-lime-400">{ctx.user.city}</p>
            <h2 className="font-display text-[1.75rem] leading-[1.05] font-extrabold text-milk">
              Ciao {ctx.user.name.split(" ")[0]},<br />
              <span className="text-lime-400">{activeDog.name}</span> vuole giocare!
            </h2>
          </div>
          <span className="mb-1 flex shrink-0 items-center gap-1.5 rounded-sm border-2 border-pine-950 bg-amber-450 px-2 py-1 shadow-hard-sm">
            <EnergyPaws level={activeDog.energy} className="h-3 w-3" />
          </span>
        </div>
      </div>

      {/* cambio cane */}
      <div className="-mt-2 flex gap-2 px-1">
        {ctx.dogs.map((d: Dog) => {
          const active = d.id === activeDog.id;
          return (
            <button
              key={d.id}
              onClick={() => ctx.setDog(d.id)}
              className={`flex flex-1 items-center gap-2.5 rounded-md border-2 p-2 text-left transition-all duration-300 ${
                active ? "-translate-y-0.5 border-ink-900 bg-pine-800 shadow-hard-sm" : "border-ink-900/20 bg-card-50 hover:-translate-y-1 hover:border-ink-900/60"
              }`}
            >
              <Avatar name={d.name} tone={d.tone} img={ctx.photo(d.id)} size="sm" />
              <span className="min-w-0">
                <span className={`block font-display text-[14.5px] leading-tight font-bold ${active ? "text-milk" : "text-ink-900"}`}>{d.name}</span>
                <span className={`block truncate text-[10px] ${active ? "text-sage-300" : "text-ink-400"}`}>{d.breed} · {d.temperament}</span>
              </span>
              {active && <span className="pulse-dot ml-auto h-2 w-2 shrink-0 rounded-full bg-lime-400" />}
            </button>
          );
        })}
      </div>

      {/* radar di quartiere */}
      <button
        onClick={ctx.openRadar}
        className="group relative flex w-full items-center gap-3 overflow-hidden rounded-md border-2 border-ink-900 bg-pine-800 p-3.5 text-left shadow-hard transition-transform hover:-translate-y-0.5"
      >
        <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-lime-400 text-pine-950">
          <IcRadar className="anim-spin-slow h-5.5 w-5.5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 font-display text-[15.5px] leading-tight font-bold text-milk">
            Radar di quartiere
            <span className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-lime-400" />
          </span>
          <span className="block text-[11.5px] text-sage-300">Cani in zona ora · filtri per taglia, energia e compatibilità</span>
        </span>
        <IcChevR className="h-4.5 w-4.5 shrink-0 text-lime-400 transition-transform group-hover:translate-x-1" />
      </button>

      {/* incontro di oggi */}
      {today ? (
        <section className="overflow-hidden rounded-md border-2 border-ink-900 bg-pine-800 shadow-hard">
          <div className="grad-candy flex items-center justify-between px-4 py-1.5">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-pine-950">Oggi · in programma</p>
            <span className="flex items-center gap-1 font-mono text-[11px] font-bold text-pine-950">
              <IcClock className="h-3.5 w-3.5" /> {today.time}
            </span>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-3">
              <Sticker src={ctx.photo(today.dog.id)} alt={today.dog.name} tone={today.dog.tone} className="h-16 w-16" tilt={-5} />
              <div className="min-w-0">
                <p className="font-display text-lg leading-tight font-extrabold text-milk">
                  {activeDog.name} <span className="text-lime-400">×</span> {today.dog.name}
                </p>
                <p className="text-[12px] text-sage-300">con {today.owner.name} · {today.owner.rating}★ ({today.owner.reviews})</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-milk">
                <IcPin className="h-4 w-4 text-lime-400" /> {today.place.name}
              </span>
              {today.place.tags.map((t) => <Chip key={t} tone="pine">{t}</Chip>)}
            </div>

            <div className="mt-4">
              {!today.checkedIn && (
                <button
                  onClick={() => ctx.openChecklist(today.id)}
                  className="w-full rounded-sm border-2 border-pine-950 bg-lime-400 py-2.5 font-mono text-[12px] font-bold uppercase tracking-wider text-pine-950 transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  Checklist benessere + check-in
                </button>
              )}
              {today.checkedIn && !today.rated && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between rounded-sm border border-lime-400/40 bg-pine-900 px-3 py-2">
                    <span className="flex items-center gap-2 text-[12px] font-semibold text-sage-300">
                      <span className="pulse-dot h-2 w-2 rounded-full bg-lime-400" /> Gioco in corso
                    </span>
                    <span className="font-mono text-sm font-bold text-lime-400">{elapsedLabel(today.checkInAt!)}</span>
                  </div>
                  <button
                    onClick={() => ctx.openRating(today.id)}
                    className="w-full rounded-sm border-2 border-lime-400 bg-pine-900 py-2.5 font-mono text-[12px] font-bold uppercase tracking-wider text-lime-400 transition-colors hover:bg-lime-400 hover:text-pine-950"
                  >
                    Check-out & doppia valutazione
                  </button>
                </div>
              )}
              {today.rated && (
                <p className="rounded-sm border border-lime-400/40 bg-pine-900 px-3 py-2.5 text-center text-[12.5px] font-semibold text-sage-300">
                  Incontro concluso · valutazione {today.ratingOwner}★ — zampe felici
                </p>
              )}
            </div>
          </div>
        </section>
      ) : (
        <section className="grad-lagoon relative overflow-hidden rounded-md border-2 border-ink-900 p-4 text-pine-950 shadow-hard-sm">
          <PawSolid className="anim-drift absolute -top-1 right-3 h-10 w-10 opacity-25" />
          <p className="text-[13.5px] font-semibold">
            Nessun incontro in programma oggi per <strong>{activeDog.name}</strong>. L'IA ha già selezionato i compagni ideali qui sotto.
          </p>
          <button onClick={() => ctx.goto("match")} className="mt-3 inline-flex items-center gap-1.5 rounded-sm border-2 border-pine-950 bg-card-50 px-3.5 py-2 font-mono text-[11.5px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5">
            Vai ai match <IcChevR className="h-4 w-4" />
          </button>
        </section>
      )}

      {/* zampe + livello */}
      <section className="relative overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 p-4 shadow-hard-sm">
        <div className="grad-meadow absolute inset-x-0 top-0 h-1.5" />
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-400">Saldo zampe</p>
            <p key={ctx.zampe} className="pop-in font-display text-3xl font-extrabold text-pine-800">{ctx.zampe}</p>
          </div>
          <div className="text-right">
            <Chip tone="lime">Lv {lvl.idx + 1} · {lvl.name}</Chip>
            {lvl.nextName && <p className="mt-1.5 text-[11px] text-ink-400">−{lvl.nextIn} a «{lvl.nextName}»</p>}
          </div>
        </div>
        <div className="mt-3"><ProgressBar pct={lvl.pct} /></div>
      </section>

      {/* compagni ideali */}
      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-ink-900">
            <IcSpark className="anim-wiggle h-5 w-5 text-flame-500" /> Compagni ideali per {activeDog.name}
          </h3>
          <button onClick={() => ctx.goto("match")} className="font-mono text-[11px] font-bold uppercase tracking-wider text-pine-800 underline decoration-lime-500 decoration-2 underline-offset-4">
            tutti
          </button>
        </div>
        <div className="space-y-3">
          {top.map((s, i) => (
            <button
              key={s.id}
              onClick={() => ctx.goto("match")}
              style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}
              className="sticker-in hover-lift flex w-full items-center gap-3.5 rounded-md border-2 border-ink-900 bg-card-50 p-3 text-left shadow-hard-sm"
            >
              <ScoreRing score={s.score} size={56} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="font-display text-[16px] font-bold text-ink-900">{s.dog.name}</span>
                  {s.owner.verified && <IcShieldSm className="h-4 w-4 text-moss-600" />}
                </span>
                <span className="block text-[12px] text-ink-600">{s.dog.breed} · {s.dog.age} · {s.distance}</span>
                <span className="mt-1 block truncate text-[11.5px] text-ink-400">{s.reasons[0]}</span>
              </span>
              <Avatar name={s.dog.name} tone={s.dog.tone} img={ctx.photo(s.dog.id)} />
            </button>
          ))}
        </div>
      </section>

      {/* FASE 3 · wearable */}
      <WearableCard dog={activeDog} dogId={activeDog.id} />

      {/* FASE 3 · telemedicina */}
      <TelemedicinaSection dog={activeDog} />

      {/* benessere */}
      <section className="grad-forest relative flex items-center gap-3 overflow-hidden rounded-md border-2 border-ink-900 p-3.5 shadow-hard-sm">
        <PawSolid className="anim-drift absolute -bottom-2 right-4 h-12 w-12 text-lime-400/20" />
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm bg-lime-400 text-pine-950"><PawSolid className="h-5 w-5" /></span>
        <p className="text-[12.5px] leading-snug text-sage-200">
          Ogni incontro passa dalla <strong className="text-lime-350">checklist delle 5 libertà</strong>: il Welfare Engine blocca i match a rischio prima che accadano.
        </p>
      </section>
    </div>
  );
}

/* ================= MATCH ================= */
export function MatchScreen({ ctx }: { ctx: AppCtx }) {
  const [slotFor, setSlotFor] = useState<Suggestion | null>(null);
  const [reReq, setReReq] = useState<string[]>([]);
  const [reTarget, setReTarget] = useState<string | null>(null);
  const [explain, setExplain] = useState<Suggestion | null>(null);
  const list = ctx.suggestionsFor(ctx.activeDog);

  return (
    <div className="space-y-4">
      <div className="grad-sunset relative overflow-hidden rounded-md border-2 border-ink-900 p-4 shadow-hard-sm">
        <PawSolid className="anim-drift absolute -top-2 right-2 h-12 w-12 text-milk/25" />
        <p className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-pine-950">
          <IcSpark className="h-4 w-4" /> Matching IA · v3 graph
        </p>
        <p className="mt-1.5 text-[13px] leading-snug font-semibold text-pine-950/85">
          {list.length} compagni selezionati per <strong>{ctx.activeDog.name}</strong> su vettore etologico, storico incontri e logistica. Ogni punteggio è spiegato.
        </p>
      </div>

      {list.map((s, i) => (
        <article
          key={s.id}
          className="sticker-in overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm"
          style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}
        >
          {/* foto */}
          <div className="relative h-40 overflow-hidden border-b-2 border-ink-900">
            <DogImg src={ctx.photo(s.dog.id)} alt={s.dog.name} tone={s.dog.tone} className="h-full w-full" imgClass="photo-zoom" />
            <div className="absolute inset-0 bg-gradient-to-t from-pine-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
              <p className="font-display text-xl leading-none font-extrabold text-milk">
                {s.dog.name}
                <span className="ml-2 align-middle font-mono text-[10px] font-bold uppercase tracking-wider text-sage-200">{s.dog.breed} · {s.dog.age}</span>
              </p>
              <span className="flex items-center gap-1 rounded-sm border border-pine-950 bg-lime-400 px-1.5 py-0.5 font-mono text-[10px] font-bold text-pine-950">
                <IcPin className="h-3 w-3" /> {s.distance}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 pb-3">
            <ScoreRing score={s.score} />
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] text-ink-600">{s.dog.sex} · {s.dog.size} · {s.dog.temperament}</p>
              <p className="text-[11.5px] text-ink-400">{s.dog.style}</p>
              <div className="mt-1"><EnergyPaws level={s.dog.energy} /></div>
            </div>
            <div className="text-right">
              <p className="flex items-center justify-end gap-1 text-[12px] font-bold text-ink-900">
                {s.owner.name} {s.owner.verified && <IcShieldSm className="h-3.5 w-3.5 text-moss-600" />}
              </p>
              <p className="text-[11px] text-amber-450">★ {s.owner.rating} ({s.owner.reviews})</p>
            </div>
          </div>
          <div className="px-4 pb-4">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-flame-600">Perché questo match</p>
              <button
                onClick={() => setExplain(s)}
                className="rounded-sm border border-pine-800/30 bg-pine-800/5 px-1.5 py-0.5 font-mono text-[8.5px] font-bold uppercase tracking-wider text-pine-800 transition-colors hover:bg-pine-800 hover:text-lime-400"
              >
                AI Act · spiegabile
              </button>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {s.reasons.map((r) => <Chip key={r} tone="moss">{r}</Chip>)}
            </div>
            {s.requested ? (
              <div className="shimmer mt-3.5 flex items-center justify-center gap-2 rounded-sm border-2 border-amber-450/60 bg-amber-450/15 py-2.5 font-mono text-[11.5px] font-bold uppercase tracking-wider text-amber-700">
                <span className="pulse-dot h-2 w-2 rounded-full bg-amber-450" /> Richiesta inviata · in attesa
              </div>
            ) : (
              <button
                onClick={() => setSlotFor(s)}
                className="mt-3.5 w-full rounded-sm border-2 border-ink-900 bg-lime-400 py-2.5 font-mono text-[12px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Proponi un incontro
              </button>
            )}
          </div>
        </article>
      ))}

      {/* matching v2 · collaborative (Fase 2) */}
      <section className="pt-2">
        <div className="grad-forest relative overflow-hidden rounded-md border-2 border-ink-900 p-3.5 shadow-hard-sm">
          <PawSolid className="anim-drift absolute -bottom-2 right-3 h-11 w-11 text-lime-400/20" />
          <p className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-lime-400">
            <IcSpark className="h-4 w-4" /> Il branco consiglia · matching v2
          </p>
          <p className="mt-1 text-[12px] leading-snug text-sage-200">
            Collaborative filtering: compagni scelti da proprietari con uno storico simile al tuo.
          </p>
        </div>
        <div className="mt-3 space-y-3">
          {REMATCH.map((s, i) => {
            const requested = reReq.includes(s.id);
            return (
              <article key={s.id} className="sticker-in flex items-center gap-3 rounded-md border-2 border-ink-900 bg-card-50 p-3 shadow-hard-sm" style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}>
                <Avatar name={s.dog.name} tone={s.dog.tone} img={ctx.photo(s.dog.id)} />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 font-display text-[15px] leading-tight font-bold text-ink-900">
                    {s.dog.name}
                    <span className="rounded-sm bg-sky-450/30 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-sky-600">{s.score}% branco</span>
                  </p>
                  <p className="text-[11.5px] text-ink-600">{s.dog.breed} · {s.distance} · con {s.owner.name}</p>
                  <p className="mt-0.5 truncate text-[11px] text-ink-400">{s.reasons[0]}</p>
                </div>
                {requested ? (
                  <span className="shimmer shrink-0 rounded-sm border-2 border-amber-450/60 bg-amber-450/15 px-2.5 py-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-amber-700">in attesa</span>
                ) : (
                  <button
                    onClick={() => { setReTarget(s.id); setSlotFor(s); }}
                    className="shrink-0 rounded-sm border-2 border-ink-900 bg-lime-400 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5"
                  >
                    Proponi
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <SlotModal
        s={slotFor}
        onClose={() => setSlotFor(null)}
        ctx={ctx}
        onDone={() => {
          if (reTarget) { setReReq((p) => [...p, reTarget]); setReTarget(null); }
        }}
      />
      {explain && <ExplainModal open onClose={() => setExplain(null)} score={explain.score} dog={explain.dog} />}
    </div>
  );
}

function SlotModal({ s, onClose, onDone, ctx }: { s: Suggestion | null; onClose: () => void; onDone?: () => void; ctx: AppCtx }) {
  const [day, setDay] = useState("Domani");
  const [time, setTime] = useState("18:00");
  return (
    <Modal open={!!s} onClose={onClose} kicker="Proposta di incontro" title={s ? `${ctx.activeDog.name} × ${s.dog.name}` : ""} wide>
      {s && (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Sticker src={ctx.photo(s.dog.id)} alt={s.dog.name} tone={s.dog.tone} className="h-14 w-14" tilt={4} />
            <p className="text-[13px] leading-snug text-ink-600">
              Scegli uno slot rapido oppure <strong className="text-ink-900">personalizza giorno e ora</strong> (FR-I01).
            </p>
          </div>
          {s.slots.map((slot, i) => (
            <button
              key={slot}
              onClick={() => { ctx.propose(s, slot); onDone?.(); onClose(); }}
              className="group flex w-full items-center justify-between rounded-sm border-2 border-ink-900/25 bg-paper-50 px-4 py-2.5 transition-all hover:border-ink-900 hover:bg-lime-400/30 hover:-translate-y-0.5"
            >
              <span className="flex items-center gap-2.5 font-display text-[14.5px] font-bold text-ink-900">
                <IcClock className={`h-4.5 w-4.5 ${i === 0 ? "text-flame-500" : i === 1 ? "text-amber-450" : "text-moss-600"}`} /> {slot}
              </span>
              <IcChevR className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-1" />
            </button>
          ))}

          {/* personalizzazione giorno e ora */}
          <div className="rounded-sm border-2 border-dashed border-flame-500/40 bg-flame-500/5 p-3">
            <p className="mb-2 font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-flame-600">oppure personalizza</p>
            <SlotPicker day={day} time={time} onDay={setDay} onTime={setTime} />
            <button
              onClick={() => { ctx.propose(s, `${day} · ${time}`); onDone?.(); onClose(); }}
              className="mt-2.5 w-full rounded-sm border-2 border-ink-900 bg-flame-500 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-milk shadow-hard-sm transition-transform hover:-translate-y-0.5"
            >
              Invia proposta · {day} alle {time}
            </button>
          </div>

          <p className="flex items-start gap-2 rounded-sm bg-paper-100 p-3 text-[11.5px] leading-snug text-ink-600">
            <IcPin className="mt-0.5 h-4 w-4 shrink-0 text-moss-600" />
            Luogo suggerito: <strong className="text-ink-900">Parco delle Cave</strong> (certificato: recintato, acqua, illuminato). Potrete cambiarlo in chat.
          </p>
        </div>
      )}
    </Modal>
  );
}

/* ================= CHAT DRAWER ================= */
export function ChatDrawer({ ctx }: { ctx: AppCtx }) {
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const m: Meeting | undefined = ctx.meetings.find((x) => x.id === ctx.chatId);
  const count = m?.chat.length ?? 0;
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [count, ctx.chatId]);
  if (!ctx.chatId || !m) return null;

  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <button className="absolute inset-0 bg-pine-950/60" onClick={() => ctx.openChat(null)} aria-label="Chiudi chat" />
      <div className="drawer-up relative flex h-[72%] flex-col rounded-t-lg border-2 border-b-0 border-ink-900 bg-card-50">
        <div className="flex items-center gap-3 border-b-2 border-ink-900 bg-paper-100 px-4 py-3">
          <Avatar name={m.dog.name} tone={m.dog.tone} img={ctx.photo(m.dog.id)} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-[15px] leading-tight font-extrabold text-ink-900">{m.owner.name}</p>
            <p className="text-[11px] text-ink-400">con {m.dog.name} · {m.dateLabel} {m.time}</p>
          </div>
          <Chip tone="sky">chat moderata</Chip>
        </div>
        <div ref={scrollRef} className="flex-1 space-y-2.5 overflow-y-auto p-4 no-scrollbar">
          {m.chat.length === 0 && (
            <p className="rounded-sm border-2 border-dashed border-ink-900/20 bg-paper-100 p-3 text-center text-[12px] text-ink-400">
              Nessun messaggio: presentatevi! La chat si sblocca alla conferma dell'incontro.
            </p>
          )}
          {m.chat.map((msg) => (
            <div key={msg.id} className={`msg-in flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] rounded-md border-2 border-ink-900 px-3 py-2 ${msg.from === "me" ? "rounded-br-none bg-pine-800 text-milk" : "rounded-bl-none bg-paper-100 text-ink-900"}`}>
                <p className="text-[13px] leading-snug">{msg.text}</p>
                <p className={`mt-1 text-right font-mono text-[9px] ${msg.from === "me" ? "text-sage-300" : "text-ink-400"}`}>{msg.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t-2 border-ink-900 p-3">
          <div className="flex items-center gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && draft.trim()) { ctx.sendChat(draft.trim()); setDraft(""); } }}
              placeholder="Scrivi a proposito dell'incontro…"
              className="min-w-0 flex-1 rounded-sm border-2 border-ink-900/25 bg-paper-50 px-3 py-2.5 text-[13.5px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-ink-900"
            />
            <button
              onClick={() => { if (draft.trim()) { ctx.sendChat(draft.trim()); setDraft(""); } }}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-sm border-2 border-ink-900 bg-lime-400 text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
              aria-label="Invia"
            >
              <IcSend className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
