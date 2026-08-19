import { useState } from "react";
import {
  BADGES, PARTNERS, RATING_TAGS_DOG, RATING_TAGS_OWNER, REPORT_CATS, SEASON, WELFARE_CHECKS,
  levelFor, type Dog, type Meeting, type Partner,
} from "./data";
import { ConfirmModal, DogModal, ProfileEditModal } from "./screens-f";
import { EcosystemSection } from "./screens-g";
import {
  type AppCtx, Avatar, Chip, DogImg, EnergyPaws, IcGoogleG, Modal, ProgressBar, SlotPicker, Stars, Sticker, Toggle,
  IcCal, IcChat, IcChevR, IcEdit, IcFlagSm, IcLock, IcLogOut, IcPin, IcPlus, IcSend, IcShieldSm, IcTrash,
} from "./ui";
import { PawSolid, IconCheck } from "../components/icons";

/* ================= INCONTRI ================= */
export function MeetScreen({ ctx }: { ctx: AppCtx }) {
  const upcoming = ctx.meetings.filter((m) => !m.past);
  const done = ctx.meetings.filter((m) => m.past);
  const [resched, setResched] = useState<Meeting | null>(null);

  return (
    <div className="space-y-5">
      <RescheduleModal m={resched} ctx={ctx} onClose={() => setResched(null)} />
      <div>
        <h2 className="font-display text-[1.6rem] font-extrabold text-ink-900">In programma</h2>
        <p className="text-[12.5px] text-ink-400">{upcoming.length} incontri · tutti in luoghi certificati</p>
      </div>
      <div className="space-y-3.5">
        {upcoming.map((m) => <MeetingCard key={m.id} m={m} ctx={ctx} onReschedule={setResched} />)}
        {upcoming.length === 0 && (
          <EmptyCard text="Nessun incontro in programma: l'IA può proporti i compagni ideali in un tocco." cta="Apri i match" onCta={() => ctx.goto("match")} />
        )}
      </div>

      <div className="pt-2">
        <h3 className="font-display text-lg font-extrabold text-ink-900">Conclusi</h3>
        <p className="text-[12.5px] text-ink-400">Lo storico alimenta l'apprendimento del matching (FR-M02)</p>
      </div>
      <div className="space-y-3.5">
        {done.map((m) => <MeetingCard key={m.id} m={m} ctx={ctx} onReschedule={setResched} />)}
      </div>
    </div>
  );
}

function EmptyCard({ text, cta, onCta }: { text: string; cta: string; onCta: () => void }) {
  return (
    <div className="rounded-md border-2 border-dashed border-ink-900/25 bg-paper-100 p-4">
      <p className="text-[13px] text-ink-600">{text}</p>
      <button onClick={onCta} className="mt-3 inline-flex items-center gap-1.5 rounded-sm border-2 border-ink-900 bg-lime-400 px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5">
        {cta} <IcChevR className="h-4 w-4" />
      </button>
    </div>
  );
}

function MeetingCard({ m, ctx, onReschedule }: { m: Meeting; ctx: AppCtx; onReschedule: (m: Meeting) => void }) {
  return (
    <article className="overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm">
      <div className="flex items-center justify-between border-b-2 border-ink-900/10 bg-paper-100 px-4 py-2">
        <span className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-900">
          {m.isToday && !m.past && <span className="h-2 w-2 rounded-full bg-flame-500 pulse-dot" />}
          {m.dateLabel} · {m.time}
        </span>
        {m.status === "pending" && <Chip tone="amber">in attesa</Chip>}
        {m.status === "confirmed" && !m.past && <Chip tone="lime">confermato</Chip>}
        {m.past && <Chip tone="paper">concluso</Chip>}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-3">
          <Sticker src={ctx.photo(m.dog.id)} alt={m.dog.name} tone={m.dog.tone} className="h-13 w-13" tilt={-4} />
          <div className="min-w-0 flex-1">
            <p className="font-display text-[16px] leading-tight font-extrabold text-ink-900">
              {m.dog.name} <span className="text-ink-400">×</span> {ctx.dogs.find((d: Dog) => d.id === m.myDogId)?.name ?? "il tuo cane"}
            </p>
            <p className="text-[12px] text-ink-600">{m.owner.name} · {m.owner.rating}★ · {m.owner.tag}</p>
          </div>
          {!m.past && (
            <button
              onClick={() => ctx.openChat(m.id)}
              className="relative grid h-10 w-10 shrink-0 place-items-center rounded-sm border-2 border-ink-900 bg-paper-50 text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5"
              aria-label="Apri chat"
            >
              <IcChat className="h-4.5 w-4.5" />
              {m.chat.length > 0 && <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full border-2 border-card-50 bg-flame-500" />}
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink-900">
            <IcPin className="h-4 w-4 text-moss-600" /> {m.place.name}
          </span>
          {m.place.certified && <Chip tone="moss">certificato</Chip>}
          {m.place.tags.map((t) => <Chip key={t}>{t}</Chip>)}
        </div>

        <div className="mt-3.5 space-y-2">
          {m.status === "pending" && (
            <p className="rounded-sm border-2 border-dashed border-amber-450/60 bg-amber-450/10 px-3 py-2 text-[12px] font-semibold text-amber-700">
              In attesa di risposta da {m.owner.name} · decadenza automatica dopo 48 h
            </p>
          )}
          {m.status === "confirmed" && !m.checkedIn && !m.past && (
            <div className="space-y-2">
              {m.isToday ? (
                <button
                  onClick={() => ctx.openChecklist(m.id)}
                  className="w-full rounded-sm border-2 border-ink-900 bg-lime-400 py-2.5 font-mono text-[11.5px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5"
                >
                  Checklist benessere + check-in
                </button>
              ) : (
                <p className="rounded-sm border-2 border-dashed border-ink-900/20 bg-paper-100 px-3 py-2 text-center font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink-400">
                  Check-in geolocalizzato disponibile il giorno dell'incontro
                </p>
              )}
              <button
                onClick={() => onReschedule(m)}
                className="flex w-full items-center justify-center gap-1.5 rounded-sm border-2 border-ink-900/25 bg-paper-50 py-2 font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink-600 transition-colors hover:border-ink-900 hover:bg-amber-450/20"
              >
                <IcCal className="h-3.5 w-3.5 text-amber-450" /> Riprogramma giorno e ora
              </button>
            </div>
          )}
          {m.checkedIn && !m.rated && (
            <button
              onClick={() => ctx.openRating(m.id)}
              className="w-full rounded-sm border-2 border-ink-900 bg-pine-800 py-2.5 font-mono text-[11.5px] font-bold uppercase tracking-wider text-lime-400 shadow-hard-sm transition-transform hover:-translate-y-0.5"
            >
              Check-out & doppia valutazione
            </button>
          )}
          {m.past && m.rated && (
            <div className="flex items-center justify-between rounded-sm bg-paper-100 px-3 py-2">
              <span className="flex items-center gap-2 text-[12px] font-semibold text-ink-600">
                Doppia valutazione: <Stars value={m.ratingOwner!} size="h-4 w-4" />
              </span>
              <button onClick={() => ctx.openReport(m.id)} className="flex items-center gap-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-flame-600 underline decoration-2 underline-offset-2">
                <IcFlagSm className="h-3.5 w-3.5" /> Segnala
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/* ================= COMMUNITY · FEED (usato dal Branco Hub) ================= */
/* ================= RIPROGRAMMAZIONE INCONTRO ================= */
function RescheduleModal({ m, ctx, onClose }: { m: Meeting | null; ctx: AppCtx; onClose: () => void }) {
  const [day, setDay] = useState("Domani");
  const [time, setTime] = useState("18:00");
  return (
    <Modal open={!!m} onClose={onClose} kicker="Riprogramma incontro" title={m ? `${m.dog.name} × ${ctx.dogs.find((d: Dog) => d.id === m.myDogId)?.name ?? ""}` : ""}>
      {m && (
        <div className="space-y-3.5">
          <p className="text-[13px] leading-snug text-ink-600">
            Attualmente: <strong className="text-ink-900">{m.dateLabel} · {m.time}</strong> al {m.place.name}. Scegli un nuovo momento.
          </p>
          <SlotPicker day={day} time={time} onDay={setDay} onTime={setTime} />
          <p className="flex items-start gap-2 rounded-sm bg-paper-100 p-3 text-[11.5px] leading-snug text-ink-600">
            <IcCal className="mt-0.5 h-4 w-4 shrink-0 text-amber-450" />
            <span><strong className="text-ink-900">{m.owner.name}</strong> riceverà una notifica e la chat resterà aperta per accordarvi.</span>
          </p>
          <button
            onClick={() => { ctx.reschedule(m.id, `${day} · ${time}`); onClose(); }}
            className="w-full rounded-sm border-2 border-ink-900 bg-amber-450 py-2.5 font-mono text-[11.5px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5"
          >
            Conferma · {day} alle {time}
          </button>
        </div>
      )}
    </Modal>
  );
}

export function FeedSection({ ctx }: { ctx: AppCtx }) {
  const [composing, setComposing] = useState(false);
  const [draft, setDraft] = useState("");
  const [openComments, setOpenComments] = useState<string | null>(null);
  const [commentDraft, setCommentDraft] = useState("");

  const publish = () => {
    if (!draft.trim()) return;
    ctx.addPost(draft.trim());
    setDraft("");
    setComposing(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-400">Feed attività · algoritmo o cronologico, a scelta</p>
        <button
          onClick={() => setComposing((c) => !c)}
          className={`flex items-center gap-1.5 rounded-sm border-2 border-ink-900 px-3 py-2 font-mono text-[10.5px] font-bold uppercase tracking-wider shadow-hard-sm transition-transform hover:-translate-y-0.5 ${composing ? "bg-pine-800 text-lime-400" : "bg-lime-400 text-ink-900"}`}
        >
          <IcPlus className={`h-4 w-4 transition-transform ${composing ? "rotate-45" : ""}`} /> {composing ? "Chiudi" : "Post"}
        </button>
      </div>

      {/* composer reale */}
      {composing && (
        <div className="pop-in rounded-md border-2 border-ink-900 bg-card-50 p-4 shadow-hard-sm">
          <div className="flex items-center gap-2.5">
            <Sticker src={ctx.photo(ctx.activeDog.id)} alt={ctx.activeDog.name} tone={ctx.activeDog.tone} className="h-10 w-10" tilt={-3} />
            <div>
              <p className="font-display text-[13.5px] leading-tight font-bold text-ink-900">{ctx.user.name}</p>
              <p className="text-[10.5px] text-ink-400">con {ctx.activeDog.name} · pubblico nel branco</p>
            </div>
          </div>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={3}
            placeholder={`Racconta qualcosa di ${ctx.activeDog.name}…`}
            className="mt-3 w-full rounded-sm border-2 border-ink-900/25 bg-paper-50 px-3 py-2.5 text-[13.5px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-ink-900"
          />
          <button
            onClick={publish}
            disabled={!draft.trim()}
            className={`mt-2.5 w-full rounded-sm border-2 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-all ${
              draft.trim() ? "border-ink-900 bg-lime-400 text-ink-900 shadow-hard-sm hover:-translate-y-0.5" : "cursor-not-allowed border-ink-900/20 bg-paper-100 text-ink-400"
            }`}
          >
            Pubblica (+10 zampe)
          </button>
        </div>
      )}

      {/* gruppi */}
      <div className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1">
        {ctx.groups.map((g, i) => (
          <button
            key={g.id}
            onClick={() => ctx.toggleGroup(g.id)}
            style={{ "--rd": `${i * 70}ms` } as React.CSSProperties}
            className={`sticker-in flex shrink-0 items-center gap-2.5 rounded-md border-2 px-3 py-2.5 text-left transition-all hover:-translate-y-1 ${
              g.joined ? "border-ink-900 bg-pine-800 shadow-hard-sm" : "border-ink-900/20 bg-card-50 hover:border-ink-900/60"
            }`}
          >
            <span className={`grid h-8 w-8 place-items-center rounded-sm border-2 border-ink-900/60 ${TONES_LOCAL[g.tone]}`}>
              <PawSolid className="h-4 w-4" />
            </span>
            <span>
              <span className={`block font-display text-[13.5px] leading-tight font-bold ${g.joined ? "text-milk" : "text-ink-900"}`}>{g.name}</span>
              <span className={`block font-mono text-[10px] uppercase tracking-wider ${g.joined ? "text-lime-400" : "text-ink-400"}`}>
                {g.members} membri · {g.joined ? "iscritta" : "unisciti"}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* feed */}
      <div className="space-y-4">
        {ctx.feed.map((p, i) => (
          <article key={p.id} className="sticker-in overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm" style={{ "--rd": `${i * 80}ms` } as React.CSSProperties}>
            <div className="flex items-center gap-3 p-4 pb-3">
              <Avatar name={p.author} tone={p.tone} />
              <div className="min-w-0 flex-1">
                <p className="font-display text-[14.5px] leading-tight font-bold text-ink-900">{p.author}</p>
                <p className="text-[11.5px] text-ink-400">{p.dog}{p.group ? ` · ${p.group}` : ""} · {p.time}</p>
              </div>
              {p.group && <Chip tone="sky">{p.group}</Chip>}
            </div>
            {p.photoDog && (
              <div className="relative mx-4 mb-1 h-44 overflow-hidden rounded-sm border-2 border-ink-900">
                <DogImg src={ctx.photo(p.photoDog)} alt={p.dog} tone={p.tone} className="h-full w-full" imgClass="photo-zoom" />
                {p.place && (
                  <span className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-sm border-2 border-pine-950 bg-lime-400 px-2 py-0.5 font-mono text-[10px] font-bold text-pine-950 shadow-hard-sm">
                    <IcPin className="h-3 w-3" /> {p.place}
                  </span>
                )}
              </div>
            )}
            <p className="px-4 pt-3 text-[13.5px] leading-relaxed text-ink-600">{p.text}</p>
            {p.event && (
              <div className="mx-4 mt-3 overflow-hidden rounded-sm border-2 border-ink-900">
                <div className="grad-lagoon flex items-center gap-2 px-3 py-1.5">
                  <IcCal className="h-3.5 w-3.5 text-pine-950" />
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-pine-950">Evento di gruppo</p>
                </div>
                <div className="bg-paper-100 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-[14px] leading-tight font-bold text-ink-900">{p.event.title}</p>
                      <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-wider text-ink-400">{p.event.when}</p>
                    </div>
                  <button
                    onClick={() => ctx.toggleRsvp(p.event!.id)}
                    className={`shrink-0 rounded-sm border-2 border-ink-900 px-3 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider shadow-hard-sm transition-transform hover:-translate-y-0.5 ${
                      ctx.rsvps[p.event.id] ? "bg-pine-800 text-lime-400" : "bg-lime-400 text-ink-900"
                    }`}
                  >
                    {ctx.rsvps[p.event.id] ? "Parteciperai" : "RSVP sì"}
                  </button>
                </div>
                  <p className="mt-2 text-[11.5px] text-ink-400">
                    <strong className="text-ink-900">{p.event.going + (ctx.rsvps[p.event.id] ? 1 : 0)}</strong> cani confermati · capienza 20 · evento per profili verificati
                  </p>
                </div>
              </div>
            )}
            <div className="mt-3 flex items-center gap-5 border-t-2 border-dashed border-ink-900/15 pt-3">
              <button onClick={() => ctx.toggleLike(p.id)} className="group flex items-center gap-1.5" aria-label="Mi piace">
                <PawSolid className={`h-5 w-5 transition-colors ${p.liked ? "heart-pop text-flame-500" : "text-ink-400 group-hover:text-ink-900"}`} />
                <span className={`font-mono text-[12px] font-bold ${p.liked ? "text-flame-600" : "text-ink-400"}`}>{p.likes + (p.liked ? 1 : 0)}</span>
              </button>
              <button
                onClick={() => { setOpenComments(openComments === p.id ? null : p.id); setCommentDraft(""); }}
                className={`flex items-center gap-1.5 transition-colors ${openComments === p.id ? "text-sky-600" : "text-ink-400 hover:text-ink-900"}`}
              >
                <IcChat className="h-5 w-5" />
                <span className="font-mono text-[12px] font-bold">{p.comments + (ctx.postComments[p.id]?.length ?? 0)}</span>
              </button>
              <button
                onClick={() => {
                  const link = `https://petmeet.app/p/${p.id}`;
                  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(link).catch(() => undefined);
                  ctx.toast("Link del post copiato negli appunti", "ok");
                }}
                className="ml-auto font-mono text-[10.5px] font-bold uppercase tracking-wider text-pine-800 underline decoration-lime-500 decoration-2 underline-offset-4"
              >
                condividi
              </button>
            </div>

            {/* commenti reali */}
            {openComments === p.id && (
              <div className="pop-in border-t-2 border-ink-900/10 bg-paper-100 px-4 py-3">
                {(ctx.postComments[p.id] ?? []).length === 0 && (
                  <p className="text-[12px] text-ink-400">Nessun commento ancora. Scrivi il primo!</p>
                )}
                {(ctx.postComments[p.id] ?? []).map((c, i) => (
                  <p key={i} className="msg-in mb-1.5 text-[12.5px] text-ink-600">
                    <strong className="text-ink-900">{ctx.user.name}:</strong> {c}
                  </p>
                ))}
                <div className="mt-2 flex items-center gap-2">
                  <input
                    value={commentDraft}
                    onChange={(e) => setCommentDraft(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && commentDraft.trim()) { ctx.addComment(p.id, commentDraft.trim()); setCommentDraft(""); } }}
                    placeholder="Aggiungi un commento…"
                    className="min-w-0 flex-1 rounded-sm border-2 border-ink-900/25 bg-card-50 px-3 py-2 text-[12.5px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-ink-900"
                  />
                  <button
                    onClick={() => { if (commentDraft.trim()) { ctx.addComment(p.id, commentDraft.trim()); setCommentDraft(""); } }}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-sm border-2 border-ink-900 bg-sky-450 text-pine-950 shadow-hard-sm transition-transform hover:-translate-y-0.5"
                    aria-label="Invia commento"
                  >
                    <IcSend className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

/* ================= PROFILO ================= */
const PRIVACY_FIELDS = [
  { id: "pos", label: "Posizione approssimata visibile ai match", on: true },
  { id: "sugg", label: "Profilo incluso nei suggerimenti IA", on: true },
  { id: "salute", label: "Stato sanitario condiviso con i soli incontri accettati", on: true },
  { id: "ricerca", label: "Dati anonimizzati per ricerca etologica (consenso esplicito)", on: false },
];

export function ProfileScreen({ ctx }: { ctx: AppCtx }) {
  const [privacy, setPrivacy] = useState(PRIVACY_FIELDS);
  const [healthOpen, setHealthOpen] = useState<string | null>(ctx.dogs[0]?.id ?? null);
  const lvl = levelFor(ctx.zampe);

  /* modali: profilo, cani, conferme */
  const [editProfile, setEditProfile] = useState(false);
  const [dogModal, setDogModal] = useState<{ open: boolean; dog: Dog | null }>({ open: false, dog: null });
  const [confirm, setConfirm] = useState<null | { title: string; desc: string; label: string; tone: "flame" | "amber"; onYes: () => void }>(null);

  return (
    <div className="space-y-5">
      {editProfile && <ProfileEditModal user={ctx.user} onSave={(p) => { ctx.updateUser(p); ctx.toast("Profilo aggiornato"); }} onClose={() => setEditProfile(false)} />}
      {dogModal.open && <DogModal dog={dogModal.dog} onSave={(d) => { dogModal.dog ? ctx.updateDog(d) : ctx.addDog(d); ctx.toast(dogModal.dog ? "Cane aggiornato" : `${d.name} aggiunto al branco!`, "zampe"); }} onClose={() => setDogModal({ open: false, dog: null })} />}
      {confirm && (
        <ConfirmModal open onClose={() => setConfirm(null)} onConfirm={confirm.onYes} title={confirm.title} desc={confirm.desc} confirmLabel={confirm.label} tone={confirm.tone} />
      )}
      {/* stagione a tema (FR-G06) */}
      <section className="grad-sunset relative overflow-hidden rounded-md border-2 border-ink-900 p-4 shadow-hard-sm">
        <PawSolid className="anim-drift absolute -top-2 right-3 h-12 w-12 text-milk/25" />
        <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.22em] text-pine-950">Stagione a tema · FR-G06</p>
        <p className="mt-1 font-display text-lg leading-tight font-extrabold text-pine-950">{SEASON.name}</p>
        <p className="mt-0.5 text-[12px] font-semibold text-pine-950/75">{SEASON.desc}</p>
      </section>

      {/* intestazione */}
      <section className="overflow-hidden rounded-md border-2 border-ink-900 bg-pine-800 shadow-hard">
        <div className="flex items-center gap-3.5 p-4">
          <span className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-sm bg-lime-400 font-display text-xl font-extrabold text-pine-950">
            {ctx.user.photo ? <img src={ctx.user.photo} alt={ctx.user.name} className="absolute inset-0 h-full w-full object-cover" /> : ctx.user.name.slice(0, 2).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 font-display text-lg leading-tight font-extrabold text-milk">
              {ctx.user.name} <IcShieldSm className="h-4.5 w-4.5 text-lime-400" />
            </p>
            <p className="truncate text-[12px] text-sage-300">{ctx.user.city} · {ctx.dogs.length} {ctx.dogs.length === 1 ? "cane" : "cani"} · {ctx.user.email}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              <Chip tone="lime">profilo verificato</Chip>
              <Chip tone="pine">Patente di branco</Chip>
              {ctx.user.provider === "google" && (
                <span className="flex items-center gap-1.5 rounded-sm border-2 border-ink-900 bg-card-50 px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink-900">
                  <IcGoogleG className="h-3 w-3" /> Google
                </span>
              )}
            </div>
          </div>
          <button onClick={() => setEditProfile(true)} className="grid h-9 w-9 shrink-0 place-items-center rounded-sm border-2 border-lime-400/50 text-lime-400 transition-colors hover:bg-lime-400 hover:text-pine-950" aria-label="Modifica profilo">
            <IcEdit className="h-4 w-4" />
          </button>
        </div>
        {ctx.user.bio && <p className="border-t border-pine-700 px-4 py-2.5 text-[12.5px] leading-snug text-sage-200">{ctx.user.bio}</p>}
        <div className="border-t border-pine-700 bg-pine-900 px-4 py-3">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage-300">Livello {lvl.idx + 1} · {lvl.name}</p>
            <p className="font-mono text-[11px] font-bold text-lime-400">{ctx.zampe} zampe</p>
          </div>
          <div className="mt-2"><ProgressBar pct={lvl.pct} /></div>
        </div>
      </section>

      {/* missioni */}
      <section>
        <h3 className="mb-2.5 font-display text-lg font-extrabold text-ink-900">Missioni della settimana</h3>
        <div className="space-y-3">
          {ctx.missions.map((m) => {
            const complete = m.prog >= m.goal;
            return (
              <div key={m.id} className={`rounded-md border-2 p-3.5 shadow-hard-sm ${m.claimed ? "border-ink-900/20 bg-paper-100" : "border-ink-900 bg-card-50"}`}>
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-[14.5px] leading-tight font-bold text-ink-900">{m.title}</p>
                    <p className="text-[11.5px] text-ink-400">{m.desc}</p>
                  </div>
                  <span className="shrink-0 rounded-sm bg-lime-400/30 px-2 py-1 font-mono text-[10.5px] font-bold text-pine-800">+{m.zampe}</span>
                </div>
                <div className="mt-2.5 flex items-center gap-3">
                  <div className="flex-1"><ProgressBar pct={(m.prog / m.goal) * 100} tone={complete ? "moss" : (m.tone as "lime" | "amber" | "sky")} /></div>
                  <span className="font-mono text-[11px] font-bold text-ink-600">{m.prog}/{m.goal}</span>
                  {complete && !m.claimed && (
                    <button
                      onClick={() => ctx.claimMission(m.id)}
                      className="pop-in rounded-sm border-2 border-ink-900 bg-flame-500 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-milk shadow-hard-sm transition-transform hover:-translate-y-0.5"
                    >
                      Riscuoti
                    </button>
                  )}
                  {m.claimed && (
                    <span className="flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-moss-600">
                      <IconCheck className="h-3.5 w-3.5" /> fatta
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* badge */}
      <section>
        <h3 className="mb-2.5 font-display text-lg font-extrabold text-ink-900">Badge</h3>
        <div className="grid grid-cols-3 gap-2.5">
          {BADGES.map((b) => {
            const earned = b.earned || ctx.unlocked.includes(b.id);
            return (
            <div key={b.id} className={`rounded-md border-2 p-3 text-center transition-transform ${earned ? "border-ink-900 bg-card-50 shadow-hard-sm hover:-translate-y-0.5" : "border-dashed border-ink-900/25 bg-paper-100 opacity-70"}`}>
              <span className={`mx-auto grid h-10 w-10 place-items-center rounded-sm ${earned ? TONES_LOCAL[b.tone] : "bg-ink-900/10 text-ink-400"} ${ctx.unlocked.includes(b.id) ? "anim-wiggle" : ""}`}>
                {earned ? <PawSolid className="h-5 w-5" /> : <IcLock className="h-4.5 w-4.5" />}
              </span>
              <p className="mt-2 font-display text-[11.5px] leading-tight font-bold text-ink-900">{b.name}</p>
              <p className="mt-0.5 text-[9.5px] leading-tight text-ink-400">{b.desc}</p>
            </div>
            );
          })}
        </div>
      </section>

      {/* premi partner (FR-G05) */}
      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="font-display text-lg font-extrabold text-ink-900">Premi Partner</h3>
          <Chip tone="lime">obiettivo B3 · 25 partner</Chip>
        </div>
        <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
          {PARTNERS.map((p, i) => {
            const done = ctx.redeemed[p.id];
            const afford = ctx.zampe >= p.cost;
            return (
              <div
                key={p.id}
                className="sticker-in flex w-44 shrink-0 flex-col rounded-md border-2 border-ink-900 bg-card-50 p-3.5 shadow-hard-sm"
                style={{ "--rd": `${i * 70}ms` } as React.CSSProperties}
              >
                <span className={`grid h-10 w-10 place-items-center rounded-sm border-2 border-ink-900/50 ${TONES_LOCAL[p.tone]}`}>
                  <span className="font-display text-sm font-extrabold">{p.name[0]}</span>
                </span>
                <p className="mt-2 font-display text-[13.5px] leading-tight font-bold text-ink-900">{p.name}</p>
                <p className="text-[10px] uppercase tracking-wider text-ink-400">{p.type}</p>
                <p className="mt-1.5 rounded-sm bg-lime-400/25 px-2 py-1 text-center font-mono text-[10.5px] font-bold text-pine-800">{p.deal}</p>
                <button
                  disabled={done || !afford}
                  onClick={() => ctx.redeem(p)}
                  className={`mt-auto pt-2.5 ${done || afford ? "" : "opacity-60"}`}
                >
                  <span className={`block w-full rounded-sm border-2 py-1.5 text-center font-mono text-[9.5px] font-bold uppercase tracking-wider transition-transform ${
                    done
                      ? "border-moss-600/50 bg-moss-500/15 text-moss-600"
                      : afford
                        ? "border-ink-900 bg-lime-400 text-ink-900 shadow-hard-sm hover:-translate-y-0.5"
                        : "cursor-not-allowed border-ink-900/20 bg-paper-100 text-ink-400"
                  }`}>
                    {done ? "Voucher attivo" : `${p.cost} zampe`}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
        <p className="mt-2 text-[10.5px] text-ink-400">Le Zampe non sono mai acquistabili: si guadagnano col comportamento reale (FR-G01).</p>
      </section>

      {/* cani */}
      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="font-display text-lg font-extrabold text-ink-900">I miei cani</h3>
          <button onClick={() => setDogModal({ open: true, dog: null })} className="flex items-center gap-1.5 rounded-sm border-2 border-ink-900 bg-lime-400 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5">
            <IcPlus className="h-3.5 w-3.5" /> Aggiungi
          </button>
        </div>
        <div className="space-y-3">
          {ctx.dogs.map((d: Dog) => {
            const open = healthOpen === d.id;
            return (
              <div key={d.id} className="overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm">
                <button onClick={() => setHealthOpen(open ? null : d.id)} className="flex w-full items-center gap-3 p-3.5 text-left">
                  <Sticker src={ctx.photo(d.id)} alt={d.name} tone={d.tone} className="h-14 w-14" tilt={-4} />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-[15.5px] leading-tight font-bold text-ink-900">{d.name}</p>
                    <p className="text-[11.5px] text-ink-400">{d.breed} · {d.age} · {d.sex} · {d.size}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <EnergyPaws level={d.energy} className="h-3 w-3" />
                      <Chip tone="moss">{d.temperament}</Chip>
                    </div>
                  </div>
                  <IcChevR className={`h-4.5 w-4.5 text-ink-400 transition-transform ${open ? "rotate-90" : ""}`} />
                </button>
                {open && (
                  <div className="pop-in border-t-2 border-dashed border-ink-900/15 bg-paper-100 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-flame-600">Cartella sanitaria · privata</p>
                    <ul className="mt-2 space-y-1.5">
                      {d.vaccines.map((v) => (
                        <li key={v.name} className="flex items-center justify-between text-[12.5px]">
                          <span className="flex items-center gap-1.5 font-semibold text-ink-900"><IconCheck className="h-3.5 w-3.5 text-moss-600" /> {v.name}</span>
                          <span className="font-mono text-[11px] text-ink-400">{v.date}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-[11.5px] text-ink-600">{d.notes}</p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      {d.healthVerified && <Chip tone="lime">salute verificata dal veterinario</Chip>}
                      <Chip>microchip {d.microchip}</Chip>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* privacy */}
      <section className="rounded-md border-2 border-ink-900 bg-card-50 p-4 shadow-hard-sm">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-flame-600">Centro privacy · GDPR artt. 7, 15–21</p>
        <p className="mt-1 text-[12px] text-ink-400">Consenso granulare per campo, revocabile in un tocco. Dati sempre in regione UE.</p>
        <div className="mt-3 space-y-3">
          {privacy.map((f) => (
            <div key={f.id} className="flex items-center justify-between gap-3">
              <p className="text-[12.5px] font-semibold text-ink-900">{f.label}</p>
              <Toggle on={f.on} onChange={(v) => setPrivacy((p) => p.map((x) => (x.id === f.id ? { ...x, on: v } : x)))} label={f.label} />
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          <button onClick={() => ctx.toast("Export richiesto: riceverai il file JSON via email (art. 20)", "ok")} className="flex-1 rounded-sm border-2 border-ink-900 bg-paper-50 py-2 font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink-900 transition-colors hover:bg-lime-400">
            Esporta dati
          </button>
          <button
            onClick={() => setConfirm({
              title: "Diritto all'oblio",
              desc: "Art. 17 GDPR: tutti i tuoi dati su questo dispositivo — account, cani, incontri, progressi — verranno cancellati definitivamente e tornerai alla schermata di accesso.",
              label: "Cancella tutto",
              tone: "flame",
              onYes: () => ctx.deleteAccount(),
            })}
            className="flex-1 rounded-sm border-2 border-ink-900 bg-paper-50 py-2 font-mono text-[10.5px] font-bold uppercase tracking-wider text-flame-600 transition-colors hover:bg-flame-500/10"
          >
            Diritto all'oblio
          </button>
        </div>
      </section>

      {/* registro consensi (NFR-09) */}
      <section className="rounded-md border-2 border-ink-900 bg-card-50 p-4 shadow-hard-sm">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-flame-600">Registro consensi · immutabile</p>
          <IcLock className="h-4 w-4 text-ink-400" />
        </div>
        <p className="mt-1 text-[12px] text-ink-400">Ogni scelta lascia una voce verificabile, come richiesto dall'audit GDPR (NFR-09).</p>
        <ul className="mt-3 space-y-2">
          {ctx.consentLog.map((l, i) => (
            <li key={l.id} className="sticker-in flex items-center justify-between gap-3 rounded-sm bg-paper-100 px-3 py-2" style={{ "--rd": `${i * 60}ms` } as React.CSSProperties}>
              <span className="flex items-center gap-2 text-[12px] font-semibold text-ink-900">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${l.text.startsWith("Revoca") ? "bg-flame-500" : "bg-moss-500"}`} />
                {l.text}
              </span>
              <span className="shrink-0 font-mono text-[10px] text-ink-400">{l.time}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FASE 3 · ecosistema (ricerca + comuni) */}
      <EcosystemSection ctx={ctx} />

      {/* dati & reset */}
      <section className="rounded-md border-2 border-dashed border-ink-900/30 bg-paper-100 p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">I tuoi dati</p>
        <p className="mt-1 text-[12px] leading-snug text-ink-600">
          Progressi, consensi e preferenze sono salvati su questo dispositivo e restano anche dopo il ricaricamento — come in un'app reale.
        </p>
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => setConfirm({
              title: "Azzera i dati",
              desc: "Cancella incontri, zampe, missioni, feed e preferenze di questo account su questo dispositivo. L'account e l'accesso restano attivi.",
              label: "Azzera dati",
              tone: "amber",
              onYes: () => ctx.resetData(),
            })}
            className="flex-1 rounded-sm border-2 border-ink-900 bg-paper-50 py-2 font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink-900 transition-colors hover:bg-amber-450/30"
          >
            Azzera dati
          </button>
          <button
            onClick={() => setConfirm({
              title: "Esci dall'account",
              desc: "Uscirai da Fiuto su questo dispositivo. Potrai accedere di nuovo quando vuoi: i tuoi dati restano salvati.",
              label: "Esci",
              tone: "amber",
              onYes: () => ctx.logout(),
            })}
            className="flex items-center justify-center gap-1.5 rounded-sm border-2 border-ink-900 bg-paper-50 px-3 py-2 font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink-900 transition-colors hover:bg-lime-400/40"
          >
            <IcLogOut className="h-3.5 w-3.5" /> Esci
          </button>
        </div>
      </section>
    </div>
  );
}

const TONES_LOCAL: Record<string, string> = {
  lime: "bg-lime-400 text-pine-950", amber: "bg-amber-450 text-ink-900", flame: "bg-flame-500 text-milk",
  moss: "bg-moss-500 text-milk", pine: "bg-pine-800 text-lime-400", sage: "bg-sage-200 text-pine-900",
  sky: "bg-sky-450 text-pine-950",
};

/* ================= CHECKLIST BENESSERE → CHECK-IN ================= */
export function ChecklistModal({ meetingId, ctx, onClose }: { meetingId: string | null; ctx: AppCtx; onClose: () => void }) {
  const [checks, setChecks] = useState<boolean[]>(WELFARE_CHECKS.map(() => false));
  const m = ctx.meetings.find((x) => x.id === meetingId);
  const all = checks.every(Boolean);
  const close = () => { setChecks(WELFARE_CHECKS.map(() => false)); onClose(); };

  return (
    <Modal open={!!meetingId} onClose={close} kicker="Welfare Engine · 5 libertà" title={m ? `Checklist per ${m.dog.name} × ${ctx.dogs.find((d: Dog) => d.id === m.myDogId)?.name ?? ""}` : ""}>
      <p className="text-[13px] leading-snug text-ink-600">
        La checklist è <strong className="text-ink-900">obbligatoria prima di ogni check-in</strong> (FR-X03): garantisce che l'incontro parta nelle condizioni giuste per entrambi i cani.
      </p>
      <div className="mt-4 space-y-2">
        {WELFARE_CHECKS.map((c, i) => (
          <button
            key={c}
            onClick={() => setChecks((prev) => prev.map((v, j) => (j === i ? !v : v)))}
            className={`flex w-full items-center gap-3 rounded-sm border-2 px-3.5 py-2.5 text-left transition-all ${
              checks[i] ? "border-ink-900 bg-lime-400/25" : "border-ink-900/20 bg-paper-50 hover:border-ink-900/50"
            }`}
          >
            <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-sm border-2 border-ink-900 ${checks[i] ? "bg-pine-800 text-lime-400" : "bg-card-50"}`}>
              {checks[i] && <IconCheck className="h-4 w-4" />}
            </span>
            <span className={`text-[13px] leading-snug font-semibold ${checks[i] ? "text-ink-900" : "text-ink-600"}`}>{c}</span>
          </button>
        ))}
      </div>
      <button
        disabled={!all}
        onClick={() => { ctx.doCheckin(meetingId!); close(); }}
        className={`mt-4 w-full rounded-sm border-2 py-3 font-mono text-[12px] font-bold uppercase tracking-wider transition-all ${
          all ? "border-ink-900 bg-lime-400 text-ink-900 shadow-hard-sm hover:-translate-y-0.5" : "cursor-not-allowed border-ink-900/20 bg-paper-100 text-ink-400"
        }`}
      >
        {all ? "Conferma e fai check-in (+50 zampe)" : `Mancano ${checks.filter((v) => !v).length} punti`}
      </button>
    </Modal>
  );
}

/* ================= DOPPIA VALUTAZIONE → CHECK-OUT ================= */
export function RatingModal({ meetingId, ctx, onClose }: { meetingId: string | null; ctx: AppCtx; onClose: () => void }) {
  const [oStars, setOStars] = useState(0);
  const [dStars, setDStars] = useState(0);
  const [oTags, setOTags] = useState<string[]>([]);
  const [dTags, setDTags] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const m = ctx.meetings.find((x) => x.id === meetingId);

  const reset = () => { setOStars(0); setDStars(0); setOTags([]); setDTags([]); setNote(""); };
  const valid = oStars > 0 && dStars > 0;

  const toggle = (list: string[], set: (v: string[]) => void, t: string) =>
    set(list.includes(t) ? list.filter((x) => x !== t) : [...list, t]);

  return (
    <Modal open={!!meetingId} onClose={() => { reset(); onClose(); }} kicker="Check-out · FR-X01" title={m ? `Com'è andata con ${m.dog.name}?` : ""} wide>
      <div className="space-y-5">
        <div className="rounded-sm border-2 border-ink-900/15 bg-paper-100 p-3.5">
          <p className="flex items-center gap-2 font-display text-[14px] font-bold text-ink-900">
            <Avatar name={m?.owner.name ?? "?"} tone="pine" size="sm" /> {m?.owner.name} · proprietario
          </p>
          <div className="mt-2"><Stars value={oStars} onChange={setOStars} /></div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {RATING_TAGS_OWNER.map((t) => (
              <button key={t} onClick={() => toggle(oTags, setOTags, t)} className={`rounded-sm border-2 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wide transition-colors ${oTags.includes(t) ? "border-ink-900 bg-pine-800 text-lime-400" : "border-ink-900/20 bg-card-50 text-ink-600 hover:border-ink-900/60"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-sm border-2 border-ink-900/15 bg-paper-100 p-3.5">
          <p className="flex items-center gap-2 font-display text-[14px] font-bold text-ink-900">
            <Avatar name={m?.dog.name ?? "?"} tone={m?.dog.tone ?? "lime"} size="sm" /> {m?.dog.name} · cane
          </p>
          <div className="mt-2"><Stars value={dStars} onChange={setDStars} /></div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {RATING_TAGS_DOG.map((t) => (
              <button key={t} onClick={() => toggle(dTags, setDTags, t)} className={`rounded-sm border-2 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wide transition-colors ${dTags.includes(t) ? "border-ink-900 bg-pine-800 text-lime-400" : "border-ink-900/20 bg-card-50 text-ink-600 hover:border-ink-900/60"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          placeholder="Nota facoltativa (moderata da IA + umana)…"
          className="w-full rounded-sm border-2 border-ink-900/25 bg-card-50 px-3 py-2.5 text-[13.5px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-ink-900"
        />

        <button
          disabled={!valid}
          onClick={() => { ctx.submitRating(meetingId!, oStars, dStars); reset(); onClose(); }}
          className={`w-full rounded-sm border-2 py-3 font-mono text-[12px] font-bold uppercase tracking-wider transition-all ${
            valid ? "border-ink-900 bg-pine-800 text-lime-400 shadow-hard-sm hover:-translate-y-0.5" : "cursor-not-allowed border-ink-900/20 bg-paper-100 text-ink-400"
          }`}
        >
          {valid ? "Invia doppia valutazione (+60 zampe)" : "Valuta entrambi per continuare"}
        </button>
      </div>
    </Modal>
  );
}

/* ================= SEGNALAZIONE ================= */
export function ReportModal({ meetingId, ctx, onClose }: { meetingId: string | null; ctx: AppCtx; onClose: () => void }) {
  const [cat, setCat] = useState<string | null>(null);
  const [detail, setDetail] = useState("");
  const m = ctx.meetings.find((x) => x.id === meetingId);

  return (
    <Modal open={!!meetingId} onClose={onClose} kicker="Sicurezza · FR-X02" title={m ? `Segnala l'incontro con ${m.owner.name}` : "Segnalazione"}>
      <p className="text-[13px] leading-snug text-ink-600">
        Tre tocchi e via: la segnalazione va al triage con <strong className="text-ink-900">SLA di 24 h</strong> e revisione sempre umana per i casi gravi.
      </p>
      <div className="mt-3.5 space-y-2">
        {REPORT_CATS.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`flex w-full items-center justify-between rounded-sm border-2 px-3.5 py-2.5 text-left transition-colors ${
              cat === c ? "border-ink-900 bg-flame-500/15" : "border-ink-900/20 bg-paper-50 hover:border-ink-900/50"
            }`}
          >
            <span className={`text-[13px] font-semibold ${cat === c ? "text-flame-600" : "text-ink-900"}`}>{c}</span>
            <span className={`h-3.5 w-3.5 rounded-full border-2 ${cat === c ? "border-flame-500 bg-flame-500" : "border-ink-900/30"}`} />
          </button>
        ))}
      </div>
      <textarea
        value={detail}
        onChange={(e) => setDetail(e.target.value)}
        rows={2}
        placeholder="Cosa è successo? (facoltativo, ma aiuta il triage IA)"
        className="mt-3 w-full rounded-sm border-2 border-ink-900/25 bg-card-50 px-3 py-2.5 text-[13.5px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-ink-900"
      />
      <button
        disabled={!cat}
        onClick={() => { ctx.submitReport(cat!); onClose(); }}
        className={`mt-3.5 w-full rounded-sm border-2 py-3 font-mono text-[12px] font-bold uppercase tracking-wider transition-all ${
          cat ? "border-ink-900 bg-flame-500 text-milk shadow-hard-sm hover:-translate-y-0.5" : "cursor-not-allowed border-ink-900/20 bg-paper-100 text-ink-400"
        }`}
      >
        Invia segnalazione
      </button>
    </Modal>
  );
}
