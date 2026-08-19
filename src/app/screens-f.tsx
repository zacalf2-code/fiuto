import { useRef, useState } from "react";
import { AGES, BREEDS, CITIES, SIZES, STYLES, TEMPERAMENTS, breedPhoto, hashPass, type Dog, type Tone, type User } from "./data";
import { Chip, EnergyPaws, IcGoogleG, Modal, TabBar } from "./ui";
import { IcCamera, IcEdit, IcLogOut, IcTrash, IcX } from "./ui";
import { IconCheck, IconShield, PawSolid } from "../components/icons";
import { GOOGLE_CLIENT_ID, GOOGLE_DEMO_MODE } from "../config";
import { startGoogleSignIn, type GoogleAccount } from "./google";

/* ---------- account demo per il chooser (solo se OAuth non configurato) ---------- */
const DEMO_GOOGLE_ACCOUNTS: GoogleAccount[] = [
  { name: "Marta Rossi", email: "marta.rossi@gmail.com" },
  { name: "Luca Bianchi", email: "luca.bianchi82@gmail.com" },
];

/* ---------- helper upload foto → dataURL ---------- */
export function fileToDataUrl(file: File, cb: (url: string) => void) {
  const r = new FileReader();
  r.onload = () => cb(String(r.result));
  r.readAsDataURL(file);
}

/* ---------- conferma generica (sostituisce window.confirm, bloccato nei sandbox) ---------- */
export function ConfirmModal({ open, onClose, onConfirm, title, desc, confirmLabel, tone = "flame" }: {
  open: boolean; onClose: () => void; onConfirm: () => void;
  title: string; desc: string; confirmLabel: string; tone?: "flame" | "amber";
}) {
  return (
    <Modal open={open} onClose={onClose} kicker="Conferma richiesta" title={title}>
      <p className="text-[13.5px] leading-relaxed text-ink-600">{desc}</p>
      <div className="mt-4 flex gap-2">
        <button onClick={onClose} className="flex-1 rounded-sm border-2 border-ink-900/25 bg-paper-50 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-600 transition-colors hover:border-ink-900">
          Annulla
        </button>
        <button
          onClick={() => { onConfirm(); onClose(); }}
          className={`flex-1 rounded-sm border-2 border-ink-900 py-2.5 font-mono text-[11px] font-bold uppercase tracking-wider shadow-hard-sm transition-transform hover:-translate-y-0.5 ${
            tone === "flame" ? "bg-flame-500 text-milk" : "bg-amber-450 text-ink-900"
          }`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}

/* ================= AUTENTICAZIONE ================= */
export function AuthScreen({ users, onAuth }: { users: User[]; onAuth: (u: User) => void }) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [city, setCity] = useState("Milano");
  const [gdpr, setGdpr] = useState(false);
  const [err, setErr] = useState("");
  const [shake, setShake] = useState(0);
  const [hint, setHint] = useState(0);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [chooserOpen, setChooserOpen] = useState(false);

  const fail = (msg: string) => { setErr(msg); setShake((s) => s + 1); };
  const locked = () => setHint((h) => h + 1);

  /* ---------- Google: OAuth reale (GIS) o chooser demo ---------- */
  const finishGoogle = (acc: GoogleAccount) => {
    const em = acc.email.trim().toLowerCase();
    const existing = users.find((u) => u.email === em);
    if (existing) return onAuth({ ...existing, provider: existing.provider ?? "google" });
    onAuth({
      id: `u-${Date.now()}`, name: acc.name.trim() || em.split("@")[0], email: em,
      pass: "", city: "Milano", bio: "", photo: acc.picture,
      createdAt: new Date().toISOString(), verified: true, provider: "google",
    });
  };

  const handleGoogle = async () => {
    setErr("");
    if (GOOGLE_DEMO_MODE) { setChooserOpen(true); return; }
    setGoogleBusy(true);
    try {
      finishGoogle(await startGoogleSignIn(GOOGLE_CLIENT_ID));
    } catch {
      /* OAuth non disponibile o annullato: apro il chooser demo */
      setChooserOpen(true);
    } finally {
      setGoogleBusy(false);
    }
  };

  const submit = () => {
    setErr("");
    const em = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return fail("Inserisci un'email valida.");
    if (pass.length < 6) return fail("La password deve avere almeno 6 caratteri.");
    if (mode === "register") {
      if (name.trim().length < 2) return fail("Inserisci il tuo nome.");
      if (!gdpr) return fail("Devi accettare l'informativa privacy (GDPR art. 6.1.a).");
      if (users.some((u) => u.email === em)) return fail("Esiste già un account con questa email: accedi.");
      onAuth({
        id: `u-${Date.now()}`, name: name.trim(), email: em, pass: hashPass(pass),
        city, bio: "", createdAt: new Date().toISOString(), verified: true, provider: "password",
      });
    } else {
      const byEmail = users.find((x) => x.email === em);
      if (byEmail?.provider === "google" && !byEmail.pass)
        return fail("Questo account accede con Google: premi «Continua con Google».");
      const u = users.find((x) => x.email === em && x.pass === hashPass(pass));
      if (!u) return fail("Credenziali non valide: controlla email e password.");
      onAuth(u);
    }
  };

  const input = "w-full rounded-sm border-2 border-ink-900/25 bg-paper-50 px-3 py-2.5 text-[14px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-ink-900";
  const label = "font-mono text-[9.5px] uppercase tracking-[0.2em] text-ink-400";

  return (
    <div className="paw-grid-light relative flex min-h-dvh flex-col overflow-hidden bg-pine-950">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-lime-400/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-32 h-[26rem] w-[26rem] rounded-full bg-sky-450/10 blur-3xl" />
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-10">
      <span aria-hidden className="anim-drift absolute top-[12%] left-[8%] text-lime-400/15"><PawSolid className="h-10 w-10" /></span>
      <span aria-hidden className="anim-drift absolute right-[10%] bottom-[16%] text-amber-450/15"><PawSolid className="h-12 w-12" /></span>

      <div key={shake} className={`w-full max-w-sm ${shake ? "pop-in" : ""}`}>
        {/* brand */}
        <div className="mb-5 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-md border-2 border-pine-950 bg-lime-400 shadow-hard-lime">
            <PawSolid className="h-8 w-8 text-pine-950" />
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-milk">Fiuto</h1>
          <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.26em] text-sage-300">segui il naso, trova il branco</p>
        </div>

        {/* card */}
        <div className="rounded-md border-2 border-ink-900 bg-card-50 p-5 shadow-hard">
          {/* tabs */}
          <div className="grid grid-cols-2 gap-1.5 rounded-sm border-2 border-ink-900 bg-paper-100 p-1">
            {(["login", "register"] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setErr(""); }}
                className={`rounded-sm py-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-all ${
                  mode === m ? "bg-pine-800 text-lime-400 shadow-hard-sm" : "text-ink-400 hover:text-ink-900"
                }`}
              >
                {m === "login" ? "Accedi" : "Registrati"}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-3">
            {mode === "register" && (
              <div>
                <p className={label}>Nome</p>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Martina R." className={`mt-1 ${input}`} />
              </div>
            )}
            <div>
              <p className={label}>Email</p>
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="tu@esempio.it" className={`mt-1 ${input}`} />
            </div>
            <div>
              <p className={label}>Password</p>
              <input
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                type="password" placeholder="minimo 6 caratteri" className={`mt-1 ${input}`}
              />
            </div>
            {mode === "register" && (
              <div>
                <p className={label}>Città</p>
                <select value={city} onChange={(e) => setCity(e.target.value)} className={`mt-1 ${input}`}>
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            )}
            {mode === "register" && (
              <button onClick={() => setGdpr((v) => !v)} className="flex w-full items-start gap-2.5 rounded-sm border-2 border-ink-900/15 bg-paper-100 p-3 text-left transition-colors hover:border-ink-900/40">
                <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-sm border-2 border-ink-900 ${gdpr ? "bg-pine-800 text-lime-400" : "bg-card-50"}`}>
                  {gdpr && <IconCheck className="h-3.5 w-3.5" />}
                </span>
                <span className="text-[11.5px] leading-snug text-ink-600">
                  Ho letto l'informativa e acconsento al trattamento dei dati per il matching e gli incontri
                  <strong className="text-ink-900"> (GDPR art. 6.1.a)</strong>. Consenso revocabile in ogni momento dal profilo.
                </span>
              </button>
            )}

            {err && <p className="pop-in rounded-sm border-2 border-flame-500/50 bg-flame-500/10 px-3 py-2 text-[12px] font-semibold text-flame-600">{err}</p>}

            <button onClick={submit} className="w-full rounded-sm border-2 border-ink-900 bg-lime-400 py-3 font-mono text-[12px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5 active:translate-y-0">
              {mode === "login" ? "Entra nel branco" : "Crea account"}
            </button>

            {/* separatore */}
            <div className="flex items-center gap-3 pt-1">
              <span className="h-px flex-1 bg-ink-900/15" />
              <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ink-400">oppure</span>
              <span className="h-px flex-1 bg-ink-900/15" />
            </div>

            {/* Google */}
            <button
              onClick={handleGoogle}
              disabled={googleBusy}
              className="flex w-full items-center justify-center gap-3 rounded-sm border-2 border-ink-900 bg-card-50 py-3 font-display text-[15px] font-bold text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-wait disabled:opacity-60"
            >
              <IcGoogleG className="h-5 w-5" />
              {googleBusy ? "Contatto Google…" : "Continua con Google"}
            </button>
            {GOOGLE_DEMO_MODE && (
              <p className="text-center font-mono text-[8.5px] uppercase tracking-[0.16em] text-ink-400">
                OAuth non configurato · modalità demo locale
              </p>
            )}
          </div>
        </div>

        {chooserOpen && <GoogleChooser onClose={() => setChooserOpen(false)} onPick={finishGoogle} />}

        <p className="mt-4 flex items-center justify-center gap-1.5 text-center font-mono text-[9.5px] uppercase tracking-[0.18em] text-sage-300/70">
          <IconShield className="h-3.5 w-3.5" /> demo 100% locale · nessun dato lascia questo dispositivo
        </p>
      </div>
      </div>

      {/* barra di navigazione (bloccata finché non accedi) */}
      <div className="relative z-10">
        {hint > 0 && (
          <div key={hint} className="pop-in mx-4 mb-2 flex items-center gap-2.5 rounded-md border-2 border-lime-400 bg-pine-800 px-3.5 py-2.5 shadow-hard-sm">
            <PawSolid className="h-4.5 w-4.5 shrink-0 text-lime-400" />
            <p className="text-[12px] font-semibold text-sage-200">
              Accedi o registrati per aprire <strong className="text-lime-400">Cuccia, Match e tutto il branco</strong>.
            </p>
          </div>
        )}
        <div className="theme-dark">
          <TabBar tab="home" setTab={locked} badge={0} onRadar={locked} />
        </div>
      </div>
    </div>
  );
}

/* ---------- account chooser stile Google (modalità demo / fallback OAuth) ---------- */
const G_COLORS = ["#4285F4", "#EA4335", "#34A853", "#FBBC05"];

function GoogleChooser({ onClose, onPick }: { onClose: () => void; onPick: (a: GoogleAccount) => void }) {
  const [custom, setCustom] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const input = "w-full rounded-sm border-2 border-ink-900/20 bg-paper-50 px-3 py-2 text-[13.5px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-ink-900";

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center px-4" role="dialog" aria-modal>
      <button className="absolute inset-0 bg-pine-950/80 backdrop-blur-[2px]" onClick={onClose} aria-label="Chiudi" />
      <div className="pop-in relative w-full max-w-sm overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard">
        {/* intestazione Google */}
        <div className="border-b-2 border-ink-900/10 px-5 pt-5 pb-4 text-center">
          <IcGoogleG className="mx-auto h-7 w-7" />
          <h3 className="mt-2.5 font-display text-xl font-extrabold text-ink-900">Scegli un account</h3>
          <p className="mt-0.5 text-[12.5px] text-ink-600">per continuare su <strong className="text-pine-800">Fiuto</strong></p>
        </div>

        {!custom ? (
          <div className="px-3 py-2.5">
            {DEMO_GOOGLE_ACCOUNTS.map((a, i) => (
              <button
                key={a.email}
                onClick={() => onPick(a)}
                className="flex w-full items-center gap-3.5 rounded-sm px-3 py-2.5 text-left transition-colors hover:bg-paper-100"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-milk" style={{ background: G_COLORS[i % G_COLORS.length] }}>
                  {a.name[0]}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[13.5px] font-bold text-ink-900">{a.name}</span>
                  <span className="block truncate text-[11.5px] text-ink-400">{a.email}</span>
                </span>
              </button>
            ))}
            <div className="mx-3 my-1 border-t border-ink-900/10" />
            <button
              onClick={() => setCustom(true)}
              className="flex w-full items-center gap-3.5 rounded-sm px-3 py-2.5 text-left transition-colors hover:bg-paper-100"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-dashed border-ink-900/30 text-ink-400">
                <IcPlusSm />
              </span>
              <span className="text-[13px] font-semibold text-ink-600">Usa un altro account</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3 px-5 py-4">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome e cognome" className={input} />
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="nome@gmail.com" className={input} />
            <div className="flex gap-2 pt-1">
              <button onClick={() => setCustom(false)} className="flex-1 rounded-sm border-2 border-ink-900/25 py-2 font-mono text-[10.5px] font-bold uppercase tracking-wider text-ink-600 transition-colors hover:border-ink-900">
                Indietro
              </button>
              <button
                disabled={!name.trim() || !emailOk}
                onClick={() => onPick({ name: name.trim(), email: email.trim().toLowerCase() })}
                className={`flex-1 rounded-sm border-2 py-2 font-mono text-[10.5px] font-bold uppercase tracking-wider shadow-hard-sm transition-transform ${
                  name.trim() && emailOk ? "border-ink-900 bg-[#4285F4] text-milk hover:-translate-y-0.5" : "cursor-not-allowed border-ink-900/20 bg-paper-100 text-ink-400"
                }`}
              >
                Continua
              </button>
            </div>
          </div>
        )}

        <p className="border-t-2 border-ink-900/10 bg-paper-100 px-5 py-2.5 text-center font-mono text-[8.5px] uppercase tracking-[0.14em] text-ink-400">
          demo locale · nessun dato inviato a google · configura VITE_GOOGLE_CLIENT_ID per l'OAuth reale
        </p>
      </div>
    </div>
  );
}

function IcPlusSm() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

/* ================= FORM CANE (condiviso) ================= */
export function DogFields({ value, onChange }: { value: Partial<Dog>; onChange: (patch: Partial<Dog>) => void }) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const breed = BREEDS.find((b) => b.key === value.breedKey) ?? BREEDS[0];
  const preview = value.photo ?? breedPhoto(breed.key);

  const input = "w-full rounded-sm border-2 border-ink-900/25 bg-paper-50 px-3 py-2 text-[13.5px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-ink-900";
  const label = "font-mono text-[9.5px] uppercase tracking-[0.18em] text-flame-600";

  return (
    <div className="space-y-3.5">
      {/* foto */}
      <div className="flex items-center gap-3.5">
        <div className="sticker relative h-24 w-24 shrink-0 overflow-hidden rounded-md border-2 border-ink-900" style={{ "--tilt": "-3deg" } as React.CSSProperties}>
          <img src={preview} alt="Anteprima" className="h-full w-full object-cover" />
        </div>
        <div className="flex-1 space-y-2">
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) fileToDataUrl(f, (url) => onChange({ photo: url }));
          }} />
          <button onClick={() => fileRef.current?.click()} className="flex w-full items-center justify-center gap-2 rounded-sm border-2 border-ink-900 bg-lime-400 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5">
            <IcCamera className="h-4 w-4" /> Carica una foto
          </button>
          <button onClick={() => onChange({ photo: undefined })} className="w-full rounded-sm border-2 border-ink-900/25 bg-paper-50 py-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink-400 transition-colors hover:border-ink-900/60">
            usa foto di razza
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className={label}>Nome *</p>
          <input value={value.name ?? ""} onChange={(e) => onChange({ name: e.target.value })} placeholder="Fido" className={`mt-1 ${input}`} />
        </div>
        <div>
          <p className={label}>Razza *</p>
          <select value={value.breedKey ?? "meticcio"} onChange={(e) => onChange({ breedKey: e.target.value, breed: BREEDS.find((b) => b.key === e.target.value)?.label ?? e.target.value })} className={`mt-1 ${input}`}>
            {BREEDS.map((b) => <option key={b.key} value={b.key}>{b.label}</option>)}
          </select>
        </div>
        <div>
          <p className={label}>Età</p>
          <select value={value.age ?? AGES[2]} onChange={(e) => onChange({ age: e.target.value })} className={`mt-1 ${input}`}>
            {AGES.map((a) => <option key={a}>{a}</option>)}
          </select>
        </div>
        <div>
          <p className={label}>Sesso</p>
          <div className="mt-1 grid grid-cols-2 gap-1">
            {["Maschio", "Femmina"].map((s) => (
              <button key={s} onClick={() => onChange({ sex: s })} className={`rounded-sm border-2 py-2 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors ${value.sex === s ? "border-ink-900 bg-pine-800 text-lime-400" : "border-ink-900/20 bg-paper-50 text-ink-400"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <p className={label}>Taglia</p>
        <div className="mt-1 grid grid-cols-3 gap-1">
          {SIZES.map((s) => (
            <button key={s} onClick={() => onChange({ size: s })} className={`rounded-sm border-2 py-2 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors ${value.size === s ? "border-ink-900 bg-pine-800 text-lime-400" : "border-ink-900/20 bg-paper-50 text-ink-400"}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <p className={label}>Livello di energia</p>
          <EnergyPaws level={value.energy ?? 3} />
        </div>
        <input type="range" min={1} max={5} value={value.energy ?? 3} onChange={(e) => onChange({ energy: Number(e.target.value) })} className="mt-1.5 w-full accent-[#c8e94c]" />
      </div>

      <div>
        <p className={label}>Temperamento</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {TEMPERAMENTS.map((t) => (
            <button key={t} onClick={() => onChange({ temperament: t })} className={`rounded-sm border-2 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide transition-colors ${value.temperament === t ? "border-ink-900 bg-amber-450 text-ink-900" : "border-ink-900/20 bg-paper-50 text-ink-400 hover:border-ink-900/50"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className={label}>Stile di gioco</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {STYLES.map((s) => (
            <button key={s} onClick={() => onChange({ style: s })} className={`rounded-sm border-2 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wide transition-colors ${value.style === s ? "border-ink-900 bg-amber-450 text-ink-900" : "border-ink-900/20 bg-paper-50 text-ink-400 hover:border-ink-900/50"}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className={label}>Descrizione</p>
        <textarea value={value.desc ?? ""} onChange={(e) => onChange({ desc: e.target.value, notes: e.target.value })} rows={3} placeholder="Racconta il carattere, le abitudini, cosa cerca…" className={`mt-1 resize-none ${input}`} />
      </div>
    </div>
  );
}

/* ================= ONBOARDING PRIMO CANE ================= */
export function DogOnboarding({ user, onAdd }: { user: User; onAdd: (d: Dog) => void }) {
  const [v, setV] = useState<Partial<Dog>>({ breedKey: "meticcio", breed: "Meticcio", sex: "Maschio", size: "Media", energy: 3, temperament: "Socievole", style: "Rincorsa", age: AGES[2], tone: "lime" });
  const [err, setErr] = useState("");
  const patch = (p: Partial<Dog>) => setV((x) => ({ ...x, ...p }));

  const submit = () => {
    if (!v.name?.trim()) { setErr("Dai un nome al tuo cane per continuare."); return; }
    onAdd({
      id: `d-${Date.now()}`, name: v.name.trim(), breed: v.breed ?? "Meticcio", age: v.age ?? AGES[2],
      sex: v.sex ?? "Maschio", size: v.size ?? "Media", energy: v.energy ?? 3, style: v.style ?? "Rincorsa",
      temperament: v.temperament ?? "Socievole", tone: "lime", breedKey: v.breedKey ?? "meticcio",
      healthVerified: false, microchip: "—", vaccines: [], notes: v.desc ?? "", photo: v.photo, desc: v.desc,
    });
  };

  return (
    <div className="paw-grid-light relative min-h-dvh overflow-y-auto bg-pine-950 px-4 py-8 no-scrollbar">
      <div className="mx-auto max-w-md">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-lime-400">Benvenut* nel branco, {user.name.split(" ")[0]}</p>
        <h1 className="mt-2 font-display text-3xl leading-tight font-extrabold text-milk">Aggiungi il tuo primo cane</h1>
        <p className="mt-2 text-[13.5px] leading-relaxed text-sage-300">
          Il profilo del cane è il cuore di Fiuto: l'IA lo usa per trovare compagni compatibili per energia, taglia e stile di gioco.
        </p>

        <div className="mt-5 rounded-md border-2 border-ink-900 bg-card-50 p-4 shadow-hard">
          <DogFields value={v} onChange={patch} />
          {err && <p className="pop-in mt-3 rounded-sm border-2 border-flame-500/50 bg-flame-500/10 px-3 py-2 text-[12px] font-semibold text-flame-600">{err}</p>}
          <button onClick={submit} className="mt-4 flex w-full items-center justify-center gap-2 rounded-sm border-2 border-ink-900 bg-lime-400 py-3 font-mono text-[12px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5">
            <PawSolid className="h-4.5 w-4.5" /> Entra nel branco
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================= MODIFICA PROFILO ================= */
export function ProfileEditModal({ user, onSave, onClose }: { user: User; onSave: (patch: Partial<User>) => void; onClose: () => void }) {
  const [name, setName] = useState(user.name);
  const [city, setCity] = useState(user.city);
  const [bio, setBio] = useState(user.bio);
  const [photo, setPhoto] = useState<string | undefined>(user.photo);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const input = "w-full rounded-sm border-2 border-ink-900/25 bg-paper-50 px-3 py-2 text-[13.5px] text-ink-900 outline-none placeholder:text-ink-400 focus:border-ink-900";
  const label = "font-mono text-[9.5px] uppercase tracking-[0.18em] text-flame-600";

  return (
    <Modal open onClose={onClose} kicker="Modifica profilo" title="Il tuo profilo">
      <div className="space-y-3.5">
        <div className="flex items-center gap-3.5">
          <span className="relative grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-md border-2 border-ink-900 bg-pine-800 font-display text-2xl font-extrabold text-lime-400">
            {photo ? <img src={photo} alt={name} className="absolute inset-0 h-full w-full object-cover" /> : name.slice(0, 2).toUpperCase()}
          </span>
          <div className="flex-1 space-y-2">
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) fileToDataUrl(f, (url) => setPhoto(url));
            }} />
            <button onClick={() => fileRef.current?.click()} className="flex w-full items-center justify-center gap-2 rounded-sm border-2 border-ink-900 bg-lime-400 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5">
              <IcCamera className="h-4 w-4" /> Carica foto
            </button>
            {photo && (
              <button onClick={() => setPhoto(undefined)} className="w-full rounded-sm border-2 border-ink-900/25 bg-paper-50 py-1.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink-400">
                rimuovi foto
              </button>
            )}
          </div>
        </div>
        <div>
          <p className={label}>Nome</p>
          <input value={name} onChange={(e) => setName(e.target.value)} className={`mt-1 ${input}`} />
        </div>
        <div>
          <p className={label}>Città</p>
          <select value={city} onChange={(e) => setCity(e.target.value)} className={`mt-1 ${input}`}>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <p className={label}>Bio</p>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} placeholder="Due righe su di te e sui tuoi cani…" className={`mt-1 resize-none ${input}`} />
        </div>
        <button
          disabled={name.trim().length < 2}
          onClick={() => { onSave({ name: name.trim(), city, bio, photo }); onClose(); }}
          className="w-full rounded-sm border-2 border-ink-900 bg-lime-400 py-3 font-mono text-[12px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Salva modifiche
        </button>
      </div>
    </Modal>
  );
}

/* ================= MODIFICA / NUOVO CANE ================= */
export function DogModal({ dog, onSave, onClose }: { dog: Dog | null; onSave: (d: Dog) => void; onClose: () => void }) {
  const [v, setV] = useState<Partial<Dog>>(
    dog ?? { breedKey: "meticcio", breed: "Meticcio", sex: "Maschio", size: "Media", energy: 3, temperament: "Socievole", style: "Rincorsa", age: AGES[2], tone: "lime" }
  );
  const [err, setErr] = useState("");
  const patch = (p: Partial<Dog>) => setV((x) => ({ ...x, ...p }));

  const submit = () => {
    if (!v.name?.trim()) { setErr("Il nome è obbligatorio."); return; }
    onSave({
      id: dog?.id ?? `d-${Date.now()}`,
      name: v.name.trim(), breed: v.breed ?? "Meticcio", age: v.age ?? AGES[2], sex: v.sex ?? "Maschio",
      size: v.size ?? "Media", energy: v.energy ?? 3, style: v.style ?? "Rincorsa", temperament: v.temperament ?? "Socievole",
      tone: (v.tone as Tone) ?? "lime", breedKey: v.breedKey ?? "meticcio",
      healthVerified: dog?.healthVerified ?? false, microchip: dog?.microchip ?? "—",
      vaccines: dog?.vaccines ?? [], notes: v.desc ?? "", photo: v.photo, desc: v.desc,
    });
    onClose();
  };

  return (
    <Modal open onClose={onClose} kicker={dog ? "Modifica cane" : "Nuovo cane"} title={dog ? dog.name : "Aggiungi un cane"} wide>
      <DogFields value={v} onChange={patch} />
      {err && <p className="pop-in mt-3 rounded-sm border-2 border-flame-500/50 bg-flame-500/10 px-3 py-2 text-[12px] font-semibold text-flame-600">{err}</p>}
      <button onClick={submit} className="mt-4 w-full rounded-sm border-2 border-ink-900 bg-lime-400 py-3 font-mono text-[12px] font-bold uppercase tracking-wider text-ink-900 shadow-hard-sm transition-transform hover:-translate-y-0.5">
        {dog ? "Salva modifiche" : "Aggiungi al branco"}
      </button>
    </Modal>
  );
}

export { Chip, IcEdit, IcLogOut, IcTrash, IcX };
