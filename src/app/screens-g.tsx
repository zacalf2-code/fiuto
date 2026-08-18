import { useEffect, useMemo, useState } from "react";
import { AIACT_FACTORS, CONSULT_TYPES, VETS, WEARABLE_METRICS, type Dog, type Tone } from "./data";
import { Avatar, Chip, Modal, ProgressBar, type AppCtx } from "./ui";
import { IconCheck, IconEye, IconGauge, IconHeartPaw, IconServer, PawSolid } from "../components/icons";

/* ---------- persistenza locale (Fase 3) ---------- */
function useLocal<T>(key: string, initial: T): [T, (v: T | ((p: T) => T)) => void] {
  const [v, setV] = useState<T>(() => {
    try { const r = localStorage.getItem(key); if (r != null) return JSON.parse(r) as T; } catch { /* primo avvio */ }
    return initial;
  });
  const set = (nv: T | ((p: T) => T)) =>
    setV((p) => {
      const next = typeof nv === "function" ? (nv as (p: T) => T)(p) : nv;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* quota */ }
      return next;
    });
  return [v, set];
}

/* ================= WEARABLE · COLLARE SMART (ETSI EN 303 645) ================= */
const TONE_BAR: Record<Tone, string> = {
  lime: "bg-lime-500", amber: "bg-amber-450", flame: "bg-flame-500",
  moss: "bg-moss-500", pine: "bg-pine-800", sage: "bg-sage-300", sky: "bg-sky-450",
};

export function WearableCard({ dog, dogId }: { dog: Dog; dogId: string }) {
  const [paired, setPaired] = useLocal<boolean>(`paw-wearable-${dogId}`, false);
  const [pairing, setPairing] = useState(false);
  const [pairStep, setPairStep] = useState(0);
  const [tick, setTick] = useState(0);

  /* dati live simulati ma deterministici per cane, aggiornati ogni 4 s */
  useEffect(() => {
    if (!paired) return;
    const t = window.setInterval(() => setTick((x) => x + 1), 4000);
    return () => window.clearInterval(t);
  }, [paired]);

  const live = useMemo(() => {
    const seed = dogId.length * 7 + dog.energy;
    const drift = (tick % 6) * 37;
    return {
      steps: Math.min(WEARABLE_METRICS[0].goal, 4200 + seed * 31 + drift * 3),
      sleep: Math.min(14, +(9.2 + (seed % 5) * 0.4).toFixed(1)),
      kcal: Math.min(900, 520 + seed * 9 + drift),
      play: Math.min(75, 24 + (seed % 20) + Math.floor(drift / 4)),
      bpm: 84 + (seed % 20) + (tick % 3) * 2,
      battery: 92 - (tick % 5) * 3,
    };
  }, [dogId, dog.energy, tick]);

  const startPair = () => { setPairing(true); setPairStep(0); };
  const advance = () => {
    if (pairStep < 3) setPairStep((s) => s + 1);
    else { setPaired(true); setPairing(false); }
  };

  if (!paired) {
    return (
      <section className="grad-forest relative overflow-hidden rounded-md border-2 border-ink-900 p-4 shadow-hard-sm">
        <PawSolid className="anim-drift absolute -bottom-3 right-3 h-14 w-14 text-lime-400/20" />
        <p className="flex items-center gap-2 font-mono text-[9.5px] font-bold uppercase tracking-[0.22em] text-lime-400">
          <IconGauge className="h-4 w-4" /> Fase 3 · Collare smart
        </p>
        <p className="mt-1 font-display text-lg leading-tight font-extrabold text-milk">Benessere in tempo reale per {dog.name}</p>
        <p className="mt-1 text-[12px] leading-snug text-sage-200">
          Passi, sonno e battito dal collare. Conforme <strong className="text-lime-350">ETSI EN 303 645</strong> (cybersecurity IoT) e GDPR: i dati restano tuoi.
        </p>
        <button
          onClick={startPair}
          className="mt-3 inline-flex items-center gap-2 rounded-sm border-2 border-pine-950 bg-lime-400 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-pine-950 shadow-hard-sm transition-transform hover:-translate-y-0.5"
        >
          <IconServer className="h-4 w-4" /> Associa dispositivo
        </button>
        {pairing && (
          <Modal open onClose={() => setPairing(false)} kicker="ETSI EN 303 645" title="Associazione collarino">
            <div className="space-y-3">
              {["Ricerca del dispositivo nelle vicinanze…", "Verifica firmware firmato e aggiornato", "Coppia di chiavi crittografiche generata", "Consenso al trattamento dati wearable (GDPR)"].map((s, i) => (
                <div key={s} className={`flex items-center gap-2.5 rounded-sm border-2 px-3 py-2.5 text-[13px] font-semibold ${i < pairStep ? "border-moss-600/40 bg-moss-500/10 text-ink-900" : i === pairStep ? "border-lime-500 bg-lime-400/15 text-ink-900" : "border-ink-900/15 text-ink-400"}`}>
                  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${i < pairStep ? "border-moss-600 bg-moss-500 text-milk" : i === pairStep ? "border-lime-500 text-lime-600" : "border-ink-900/20"}`}>
                    {i < pairStep ? <IconCheck className="h-3 w-3" /> : <span className={`h-1.5 w-1.5 rounded-full ${i === pairStep ? "anim-blink bg-lime-500" : "bg-ink-900/20"}`} />}
                  </span>
                  {s}
                </div>
              ))}
              <button onClick={advance} className="w-full rounded-sm border-2 border-ink-900 bg-lime-400 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5">
                {pairStep < 3 ? "Continua" : "Completa associazione"}
              </button>
            </div>
          </Modal>
        )}
      </section>
    );
  }

  const vals = [live.steps, live.sleep, live.kcal, live.play];
  return (
    <section className="overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm">
      <div className="flex items-center justify-between bg-pine-800 px-4 py-2">
        <p className="flex items-center gap-2 font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-lime-400">
          <IconGauge className="h-4 w-4" /> Collare smart · {dog.name}
        </p>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 font-mono text-[9px] font-bold text-sage-300">
            <span className="relative h-2.5 w-4 rounded-[3px] border border-sage-300"><span className={`absolute inset-y-[1px] left-[1px] rounded-[1px] ${live.battery > 40 ? "bg-lime-400" : "bg-flame-500"}`} style={{ width: `${(live.battery / 100) * 75}%` }} /></span>
            {live.battery}%
          </span>
          <Chip tone="pine">ETSI</Chip>
        </div>
      </div>
      <div className="flex items-center gap-3 px-4 pt-3">
        <div className="flex items-center gap-1.5 rounded-sm bg-flame-500/10 px-2 py-1">
          <IconHeartPaw className="h-4 w-4 text-flame-500" />
          <span key={live.bpm} className="pop-in font-display text-lg font-extrabold leading-none text-flame-600">{live.bpm}</span>
          <span className="font-mono text-[9px] uppercase text-ink-400">bpm</span>
        </div>
        <p className="flex items-center gap-1 text-[11px] font-semibold text-moss-600"><span className="pulse-dot h-1.5 w-1.5 rounded-full bg-moss-500" /> sincronizzato ora</p>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 px-4 py-4">
        {WEARABLE_METRICS.map((m, i) => {
          const v = vals[i];
          const pct = Math.min(100, (v / m.goal) * 100);
          return (
            <div key={m.id}>
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[9.5px] uppercase tracking-wider text-ink-400">{m.label}</span>
                <span key={String(v)} className="pop-in font-display text-[15px] font-extrabold leading-none text-ink-900">
                  {v}{m.unit && <span className="text-[10px] text-ink-400"> {m.unit}</span>}
                </span>
              </div>
              <div className="mt-1.5"><ProgressBar pct={pct} tone={m.tone === "sage" || m.tone === "pine" ? "moss" : m.tone} /></div>
            </div>
          );
        })}
      </div>
      <div className="border-t-2 border-dashed border-ink-900/10 px-4 py-2.5">
        <p className="text-[10.5px] leading-snug text-ink-400">
          I dati wearable migliorano il <strong className="text-ink-900">matching v3</strong> (segnali multimodali) solo col tuo consenso · cifrati E2E.
        </p>
      </div>
    </section>
  );
}

/* ================= TELEMEDICINA ================= */
export interface Booking { id: string; vetId: string; type: string; when: string; dogName: string }

export function TelemedicinaSection({ dog }: { dog: Dog }) {
  const [bookings, setBookings] = useLocal<Booking[]>("paw-bookings", []);
  const [bookVet, setBookVet] = useState<(typeof VETS)[number] | null>(null);
  const [type, setType] = useState(CONSULT_TYPES[0]);

  const confirm = () => {
    if (!bookVet) return;
    setBookings((b) => [{ id: `b-${Date.now()}`, vetId: bookVet.id, type, when: bookVet.next, dogName: dog.name }, ...b]);
    setBookVet(null);
  };

  return (
    <section className="overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm">
      <div className="flex items-center justify-between bg-moss-500 px-4 py-2">
        <p className="flex items-center gap-2 font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-milk">
          <IconHeartPaw className="h-4 w-4" /> Fase 3 · Telemedicina
        </p>
        <Chip tone="paper">{bookings.length} prenotate</Chip>
      </div>
      <div className="space-y-2.5 p-4">
        {bookings.length > 0 && (
          <div className="space-y-1.5">
            {bookings.slice(0, 2).map((b) => {
              const v = VETS.find((x) => x.id === b.vetId);
              return (
                <div key={b.id} className="pop-in flex items-center justify-between rounded-sm border-2 border-moss-600/30 bg-moss-500/10 px-3 py-2">
                  <span className="min-w-0 text-[12px] font-semibold text-ink-900">
                    {v?.name} · {b.type}
                    <span className="block text-[10px] font-normal text-ink-400">{b.dogName} · {b.when}</span>
                  </span>
                  <button
                    onClick={() => setBookings((x) => x.filter((y) => y.id !== b.id))}
                    className="shrink-0 rounded-sm border border-ink-900/20 px-2 py-1 font-mono text-[9px] font-bold uppercase text-flame-600 transition-colors hover:bg-flame-500/10"
                  >
                    Annulla
                  </button>
                </div>
              );
            })}
          </div>
        )}
        {VETS.map((v) => (
          <div key={v.id} className="flex items-center gap-3 rounded-sm border-2 border-ink-900/12 bg-paper-50 p-2.5">
            <Avatar name={v.name.split(" ")[1] ?? v.name} tone={v.tone} size="md" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-bold text-ink-900">{v.name}</p>
              <p className="truncate text-[10.5px] text-ink-400">{v.role} · {v.spec}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[10.5px] font-semibold text-amber-450">
                ★ {v.rating} <span className="text-ink-400">·</span> <span className="text-moss-600">{v.next}</span> <span className="text-ink-400">·</span> {v.fee}
              </p>
            </div>
            <button
              onClick={() => { setBookVet(v); setType(CONSULT_TYPES[0]); }}
              className="shrink-0 rounded-sm border-2 border-ink-900 bg-lime-400 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5"
            >
              Prenota
            </button>
          </div>
        ))}
      </div>
      <Modal open={!!bookVet} onClose={() => setBookVet(null)} kicker="Telemedicina partner" title={bookVet ? `Prenota · ${bookVet.name}` : ""}>
        {bookVet && (
          <div className="space-y-3.5">
            <p className="text-[13px] leading-snug text-ink-600">
              Consulto per <strong className="text-ink-900">{dog.name}</strong> con {bookVet.role.toLowerCase()} ({bookVet.spec}).
            </p>
            <div className="space-y-2">
              {CONSULT_TYPES.map((t) => (
                <button
                  key={t} onClick={() => setType(t)}
                  className={`flex w-full items-center justify-between rounded-sm border-2 px-3.5 py-2.5 text-[13px] font-semibold transition-colors ${type === t ? "border-ink-900 bg-lime-400/30 text-ink-900" : "border-ink-900/15 text-ink-600 hover:border-ink-900/40"}`}
                >
                  {t}
                  {type === t && <IconCheck className="h-4 w-4 text-pine-800" />}
                </button>
              ))}
            </div>
            <p className="rounded-sm bg-paper-100 p-3 text-[11.5px] leading-snug text-ink-600">
              Primo slot: <strong className="text-ink-900">{bookVet.next}</strong> · tariffa {bookVet.fee}. Riceverai promemoria e link sicuro per il video-consulto.
            </p>
            <button onClick={confirm} className="w-full rounded-sm border-2 border-ink-900 bg-moss-500 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-milk shadow-hard-sm transition-transform hover:-translate-y-0.5">
              Conferma prenotazione
            </button>
          </div>
        )}
      </Modal>
    </section>
  );
}

/* ================= SPIEGABILITÀ AI ACT (MATCHING V3) ================= */
export function ExplainModal({ open, onClose, score, dog }: { open: boolean; onClose: () => void; score: number; dog: Dog }) {
  return (
    <Modal open={open} onClose={onClose} kicker="Matching v3 · AI Act" title={`Perché ${dog.name} è al ${score}%`}>
      <div className="space-y-3">
        <p className="text-[13px] leading-snug text-ink-600">
          Il punteggio è <strong className="text-ink-900">spiegabile per normativa (EU AI Act)</strong>: nessun fattore nascosto, pesi trasparenti e diritto di contestare ogni abbinamento.
        </p>
        <div className="space-y-2.5">
          {AIACT_FACTORS.map((f, i) => (
            <div key={f.label}>
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] font-semibold text-ink-900">{f.label}</span>
                <span className="font-mono text-[11px] font-bold text-pine-800">{f.weight}%</span>
              </div>
              <div className="mt-1"><ProgressBar pct={f.weight * 2.4} tone={i % 2 ? "moss" : "lime"} /></div>
            </div>
          ))}
        </div>
        <p className="flex items-start gap-2 rounded-sm bg-pine-800 p-3 text-[11.5px] leading-snug text-sage-200">
          <IconServer className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />
          I vincoli di sicurezza (6%) sono <strong className="text-lime-400">hard rules</strong>: mai scavalcate dal modello, sempre validate dal Welfare Engine.
        </p>
        <button onClick={onClose} className="w-full rounded-sm border-2 border-ink-900 bg-lime-400 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5">
          Ho capito
        </button>
      </div>
    </Modal>
  );
}

/* ================= ECOSISTEMA · RICERCA + COMUNI (FASE 3) ================= */
export function EcosystemSection({ ctx }: { ctx: AppCtx }) {
  const research = ctx.consents.find((c) => c.id === "c4");
  const [comune, setComune] = useState(false);

  return (
    <section className="overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard-sm">
      <div className="flex items-center justify-between bg-sky-450 px-4 py-2">
        <p className="flex items-center gap-2 font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-pine-950">
          <IconEye className="h-4 w-4" /> Fase 3 · Ecosistema
        </p>
        <Chip tone="paper">UE</Chip>
      </div>
      <div className="space-y-3 p-4">
        {/* ricerca etologica */}
        <div className="rounded-sm border-2 border-ink-900/12 bg-paper-50 p-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-ink-900">Data lake di ricerca etologica</p>
              <p className="mt-0.5 text-[11px] leading-snug text-ink-400">
                Dati aggregati e anonimizzati condivisi con università UE per studiare il benessere canino. Solo col tuo consenso esplicito.
              </p>
            </div>
            <button
              onClick={() => ctx.toggleConsent("c4")}
              className={`shrink-0 rounded-sm border-2 px-2.5 py-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider transition-all ${research?.on ? "border-moss-600 bg-moss-500 text-milk" : "border-ink-900/25 text-ink-400 hover:border-ink-900/50"}`}
            >
              {research?.on ? "Attivo" : "Aderisci"}
            </button>
          </div>
          {research?.on && (
            <p className="pop-in mt-2 flex items-center gap-1.5 rounded-sm bg-moss-500/10 px-2 py-1.5 text-[10.5px] font-semibold text-moss-600">
              <IconCheck className="h-3.5 w-3.5" /> Il contributo di {ctx.activeDog.name} aiuta la ricerca · revocabile in ogni momento
            </p>
          )}
        </div>

        {/* white-label comuni */}
        <div className="rounded-sm border-2 border-ink-900/12 bg-paper-50 p-3">
          <p className="text-[13px] font-bold text-ink-900">PetMeet per i Comuni</p>
          <p className="mt-0.5 text-[11px] leading-snug text-ink-400">
            Gestione delle aree cani pubbliche, mappa dei luoghi certificati e report di benessere del territorio in white-label.
          </p>
          <button
            onClick={() => setComune(true)}
            className="mt-2 w-full rounded-sm border-2 border-ink-900 bg-sky-450 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-pine-950 shadow-hard-sm transition-transform hover:-translate-y-0.5"
          >
            Segnala il tuo Comune
          </button>
        </div>
      </div>
      <Modal open={comune} onClose={() => setComune(false)} kicker="White-label" title="PetMeet per il tuo Comune">
        <div className="space-y-3">
          <p className="text-[13px] leading-snug text-ink-600">
            Vuoi portare la gestione smart delle aree cani a <strong className="text-ink-900">{ctx.user.city}</strong>? Lasciaci un riferimento: il team enti locali ti ricontatterà.
          </p>
          <ComuneForm onDone={() => { setComune(false); ctx.toast("Segnalazione inviata al team enti locali", "ok"); }} />
        </div>
      </Modal>
    </section>
  );
}

function ComuneForm({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState("");
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return (
    <div className="space-y-3">
      <div>
        <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ink-400">Email istituzionale</p>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@comune.it" className="mt-1 w-full rounded-sm border-2 border-ink-900/25 bg-paper-50 px-3 py-2 text-[13.5px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-ink-900" />
      </div>
      <button
        disabled={!ok}
        onClick={onDone}
        className={`w-full rounded-sm border-2 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-all ${ok ? "border-ink-900 bg-sky-450 text-pine-950 shadow-hard-sm hover:-translate-y-0.5" : "cursor-not-allowed border-ink-900/20 bg-paper-100 text-ink-400"}`}
      >
        Invia segnalazione
      </button>
    </div>
  );
}
