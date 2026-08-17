import { useEffect, useRef, useState } from "react";
import {
  ME, MY_DOGS, levelFor, type Meeting, type Suggestion,
} from "./data";
import {
  type AppCtx, Avatar, Chip, EnergyPaws, Modal, ProgressBar, ScoreRing,
  IcChevR, IcClock, IcPin, IcSend, IcShieldSm, IcSpark, elapsedLabel, useTicker,
} from "./ui";
import { PawSolid } from "../components/icons";

/* ================= HOME · CUCCIA ================= */
export function HomeScreen({ ctx }: { ctx: AppCtx }) {
  const { activeDog } = ctx;
  const today = ctx.meetings.find((m) => m.isToday && m.myDogId === activeDog.id);
  const top = ctx.suggestions.filter((s) => s.forDog === activeDog.id && !s.requested).slice(0, 2);
  const lvl = levelFor(ctx.zampe);
  useTicker(!!today?.checkedIn && !today.rated);

  return (
    <div className="space-y-5">
      {/* saluto + cambio cane */}
      <div>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-400">{ME.city}</p>
        <h2 className="mt-1 font-display text-[1.7rem] leading-tight font-extrabold text-ink-900">
          Ciao Martina, <span className="text-pine-800">chi gioca oggi?</span>
        </h2>
        <div className="mt-3 flex gap-2">
          {MY_DOGS.map((d) => {
            const active = d.id === activeDog.id;
            return (
              <button
                key={d.id}
                onClick={() => ctx.setDog(d.id)}
                className={`flex flex-1 items-center gap-2.5 rounded-md border-2 p-2.5 text-left transition-all ${
                  active ? "border-ink-900 bg-pine-800 shadow-hard-sm" : "border-ink-900/20 bg-card-50 hover:-translate-y-0.5 hover:border-ink-900/50"
                }`}
              >
                <Avatar name={d.name} tone={d.tone} size="sm" />
                <span className="min-w-0">
                  <span className={`block font-display text-[15px] leading-tight font-bold ${active ? "text-paper-50" : "text-ink-900"}`}>{d.name}</span>
                  <span className={`block truncate text-[10.5px] ${active ? "text-sage-300" : "text-ink-400"}`}>{d.breed} · {d.temperament}</span>
                </span>
                {active && <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-lime-400 pulse-dot" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* incontro di oggi */}
      {today ? (
        <section className="overflow-hidden rounded-md border-2 border-ink-900 bg-pine-800 shadow-hard">
          <div className="flex items-center justify-between bg-lime-400 px-4 py-1.5">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-pine-950">Oggi · in programma</p>
            <span className="flex items-center gap-1 font-mono text-[11px] font-bold text-pine-950">
              <IcClock className="h-3.5 w-3.5" /> {today.time}
            </span>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-3">
              <Avatar name={today.dog.name} tone={today.dog.tone} ring />
              <div className="min-w-0">
                <p className="font-display text-lg leading-tight font-extrabold text-paper-50">
                  {activeDog.name} <span className="text-lime-400">×</span> {today.dog.name}
                </p>
                <p className="text-[12px] text-sage-300">con {today.owner.name} · {today.owner.rating}★ ({today.owner.reviews})</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-paper-50">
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
                      <span className="h-2 w-2 rounded-full bg-lime-400 pulse-dot" /> Gioco in corso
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
        <section className="rounded-md border-2 border-dashed border-ink-900/25 bg-paper-100 p-4">
          <p className="text-[13.5px] text-ink-600">
            Nessun incontro in programma oggi per <strong className="text-ink-900">{activeDog.name}</strong>. L'IA ha già selezionato i compagni ideali qui sotto.
          </p>
          <button onClick={() => ctx.goto("match")} className="mt-3 inline-flex items-center gap-1.5 rounded-sm border-2 border-ink-900 bg-lime-400 px-3.5 py-2 font-mono text-[11.5px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5">
            Vai ai match <IcChevR className="h-4 w-4" />
          </button>
        </section>
      )}

      {/* zampe + livello */}
      <section className="rounded-md border-2 border-ink-900 bg-card-50 p-4 shadow-hard-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-400">Saldo zampe</p>
            <p className="font-display text-3xl font-extrabold text-pine-800">{ctx.zampe}</p>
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
            <IcSpark className="h-5 w-5 text-flame-500" /> Compagni ideali per {activeDog.name}
          </h3>
          <button onClick={() => ctx.goto("match")} className="font-mono text-[11px] font-bold uppercase tracking-wider text-pine-800 underline decoration-lime-500 decoration-2 underline-offset-4">
            tutti
          </button>
        </div>
        <div className="space-y-3">
          {top.map((s) => (
            <button
              key={s.id}
              onClick={() => ctx.goto("match")}
              className="hover-lift flex w-full items-center gap-3.5 rounded-md border-2 border-ink-900 bg-card-50 p-3.5 text-left shadow-hard-sm"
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
              <Avatar name={s.dog.name} tone={s.dog.tone} />
            </button>
          ))}
        </div>
      </section>

      {/* benessere */}
      <section className="flex items-center gap-3 rounded-md border-2 border-ink-900 bg-sage-200/60 p-3.5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm bg-pine-800 text-lime-400"><PawSolid className="h-5 w-5" /></span>
        <p className="text-[12.5px] leading-snug text-ink-600">
          Ogni incontro passa dalla <strong className="text-ink-900">checklist delle 5 libertà</strong>: il Welfare Engine blocca i match a rischio prima che accadano.
        </p>
      </section>
    </div>
  );
}

/* ================= MATCH ================= */
export function MatchScreen({ ctx }: { ctx: AppCtx }) {
  const [slotFor, setSlotFor] = useState<Suggestion | null>(null);
  const list = ctx.suggestions.filter((s) => s.forDog === ctx.activeDog.id);

  return (
    <div className="space-y-4">
      <div className="rounded-md border-2 border-ink-900 bg-pine-800 p-4">
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-lime-400">
          <IcSpark className="h-4 w-4" /> Matching IA · v3 graph
        </p>
        <p className="mt-1.5 text-[13px] leading-snug text-sage-200">
          {list.length} compagni selezionati per <strong className="text-paper-50">{ctx.activeDog.name}</strong> su vettore etologico, storico incontri e logistica. Ogni punteggio è spiegato.
        </p>
      </div>

      {list.map((s, i) => (
        <article
          key={s.id}
          className="pop-in overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm"
          style={{ animationDelay: `${i * 70}ms` }}
        >
          <div className="flex items-center gap-3.5 p-4 pb-3">
            <ScoreRing score={s.score} />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2">
                <span className="font-display text-lg leading-tight font-extrabold text-ink-900">{s.dog.name}</span>
                {s.owner.verified && <IcShieldSm className="h-4 w-4 text-moss-600" />}
              </p>
              <p className="text-[12.5px] text-ink-600">{s.dog.breed} · {s.dog.age} · {s.dog.sex} · {s.dog.size}</p>
              <p className="mt-0.5 text-[11.5px] text-ink-400">{s.dog.temperament} · {s.dog.style} · a {s.distance}</p>
            </div>
            <Avatar name={s.dog.name} tone={s.dog.tone} size="lg" />
          </div>
          <div className="flex items-center justify-between px-4 pb-3">
            <EnergyPaws level={s.dog.energy} />
            <p className="text-[11.5px] text-ink-400">
              <strong className="text-ink-900">{s.owner.name}</strong> · {s.owner.rating}★ ({s.owner.reviews})
            </p>
          </div>
          <div className="px-4 pb-4">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-flame-600">Perché questo match</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {s.reasons.map((r) => <Chip key={r} tone="moss">{r}</Chip>)}
            </div>
            {s.requested ? (
              <div className="mt-3.5 flex items-center justify-center gap-2 rounded-sm border-2 border-amber-450/60 bg-amber-450/15 py-2.5 font-mono text-[11.5px] font-bold uppercase tracking-wider text-[#8a5a10]">
                <span className="h-2 w-2 rounded-full bg-amber-450 pulse-dot" /> Richiesta inviata · in attesa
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

      <SlotModal s={slotFor} onClose={() => setSlotFor(null)} ctx={ctx} />
    </div>
  );
}

function SlotModal({ s, onClose, ctx }: { s: Suggestion | null; onClose: () => void; ctx: AppCtx }) {
  return (
    <Modal open={!!s} onClose={onClose} kicker="Proposta di incontro" title={s ? `${ctx.activeDog.name} × ${s.dog.name}` : ""}>
      {s && (
        <div className="space-y-3">
          <p className="text-[13px] leading-snug text-ink-600">
            Scegli uno slot: <strong className="text-ink-900">{s.owner.name}</strong> riceverà la proposta con tre alternative, come previsto dal PRD (FR-I01).
          </p>
          {s.slots.map((slot) => (
            <button
              key={slot}
              onClick={() => { ctx.propose(s, slot); onClose(); }}
              className="group flex w-full items-center justify-between rounded-sm border-2 border-ink-900/25 bg-paper-50 px-4 py-3 transition-all hover:border-ink-900 hover:bg-lime-400/30 hover:-translate-y-0.5"
            >
              <span className="flex items-center gap-2.5 font-display text-[15px] font-bold text-ink-900">
                <IcClock className="h-4.5 w-4.5 text-pine-800" /> {slot}
              </span>
              <IcChevR className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-1" />
            </button>
          ))}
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
          <Avatar name={m.dog.name} tone={m.dog.tone} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-[15px] leading-tight font-extrabold text-ink-900">{m.owner.name}</p>
            <p className="text-[11px] text-ink-400">con {m.dog.name} · {m.dateLabel} {m.time}</p>
          </div>
          <Chip tone="lime">chat moderata</Chip>
        </div>
        <div ref={scrollRef} className="flex-1 space-y-2.5 overflow-y-auto p-4">
          {m.chat.length === 0 && (
            <p className="rounded-sm border-2 border-dashed border-ink-900/20 bg-paper-100 p-3 text-center text-[12px] text-ink-400">
              Nessun messaggio: presentatevi! La chat si sblocca alla conferma dell'incontro.
            </p>
          )}
          {m.chat.map((msg) => (
            <div key={msg.id} className={`msg-in flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] rounded-md border-2 border-ink-900 px-3 py-2 ${msg.from === "me" ? "rounded-br-none bg-pine-800 text-paper-50" : "rounded-bl-none bg-paper-100 text-ink-900"}`}>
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
