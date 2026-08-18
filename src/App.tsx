import { useCallback, useEffect, useRef, useState } from "react";
import {
  CERTIFIED_PLACE, CHAT_REPLIES, CONSENTS, CONSENT_LOG_SEED, DOG_PHOTOS, EVENTS, GROUPS, MISSIONS,
  NOTIF_SEED, POSTS, REMATCH, SUGGESTIONS, breedPhoto,
  type AppEvent, type ConsentItem, type Dog, type Group, type LogEntry, type Meeting, type Mission,
  type Notif, type Partner, type Post, type Suggestion, type Tab, type User,
} from "./app/data";
import type { AppCtx, ToastItem } from "./app/ui";
import { IcMoon, IcSun, OverlayHostCtx, TabBar, Toasts, fireConfetti } from "./app/ui";
import { HomeScreen, MatchScreen, ChatDrawer } from "./app/screens-a";
import { MeetScreen, ProfileScreen, ChecklistModal, RatingModal, ReportModal } from "./app/screens-b";
import { CommunityHub, WhatsNewSheet } from "./app/screens-c";
import { RadarScreen } from "./app/screens-d";
import { AuthScreen, DogOnboarding } from "./app/screens-f";
import Splash from "./app/Splash";
import { PawSolid, IconBone, IconHeartPaw } from "./components/icons";
import { IcBell, TAB_META } from "./app/ui";

const TITLES: Record<Tab, { t: string; s: string }> = {
  home: { t: "Cuccia", s: "La base operativa del branco" },
  match: { t: "Match IA", s: "Compagni compatibili, spiegati" },
  incontri: { t: "Incontri", s: "Pianifica, gioca, valuta" },
  community: { t: "Il Branco", s: "Community, gruppi ed eventi" },
  profilo: { t: "Profilo", s: "Martina · 2 cani · GDPR-ready" },
};

/* ---------- ritratti reali (mappa statica, CDN stabili — nessuna dipendenza API) ---------- */
function useDogPhotos() {
  return { photos: DOG_PHOTOS, loading: false };
}

/* ---------- matching dinamico: suggerimenti calcolati sul cane attivo ---------- */
function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h);
}
const sharesWord = (a: string, b: string) =>
  a.toLowerCase().split(/[^a-zàèéìòù]+/).some((w) => w.length > 3 && b.toLowerCase().includes(w));

function suggestionsFor(dog: Dog, requestedIds: string[] = []): Suggestion[] {
  const pool = [...SUGGESTIONS, ...REMATCH];
  return pool
    .map((s) => {
      const h = hashStr(dog.id + "·" + s.dog.id);
      const energyMatch = 3 - Math.min(3, Math.abs(dog.energy - s.dog.energy));
      const sizeMatch = dog.size === s.dog.size ? 2 : 1;
      const styleMatch = sharesWord(dog.style, s.dog.style) ? 2 : 0;
      const score = Math.min(97, 58 + energyMatch * 7 + sizeMatch * 4 + styleMatch * 3 + (h % 7));
      const reasons: string[] = [];
      if (energyMatch >= 2) reasons.push(`Energia compatibile (${dog.energy}/5)`);
      if (sizeMatch === 2) reasons.push("Taglia affine");
      if (styleMatch) reasons.push("Stile di gioco simile");
      if (reasons.length < 3) reasons.push("Attivo nel tuo quartiere");
      return { ...s, score, reasons: reasons.slice(0, 3), requested: requestedIds.includes(s.id) };
    })
    .sort((a, b) => b.score - a.score);
}

/* ---------- persistenza reale (localStorage) ---------- */
function usePersisted<T>(key: string, initial: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [v, setV] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw != null) return JSON.parse(raw) as T;
    } catch { /* primo avvio o storage non disponibile */ }
    return initial;
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* quota piena */ }
  }, [key, v]);
  return [v, setV];
}

const FLOATS: { t: string; l: string; s: string; r: string; d: string; c: string; k: "paw" | "bone" | "heart" }[] = [
  { t: "12%", l: "6%", s: "w-12", r: "-20deg", d: "0s", c: "text-lime-400/25", k: "paw" },
  { t: "38%", l: "3%", s: "w-9", r: "16deg", d: "1.4s", c: "text-amber-450/25", k: "bone" },
  { t: "70%", l: "8%", s: "w-10", r: "8deg", d: "0.7s", c: "text-flame-500/20", k: "heart" },
  { t: "20%", l: "88%", s: "w-14", r: "14deg", d: "0.3s", c: "text-sky-450/25", k: "paw" },
  { t: "55%", l: "91%", s: "w-9", r: "-12deg", d: "1.9s", c: "text-lime-400/20", k: "bone" },
  { t: "82%", l: "85%", s: "w-8", r: "24deg", d: "1.1s", c: "text-rose-400/25", k: "heart" },
  { t: "8%", l: "72%", s: "w-7", r: "-8deg", d: "2.3s", c: "text-amber-450/20", k: "paw" },
  { t: "88%", l: "12%", s: "w-8", r: "18deg", d: "0.9s", c: "text-sky-450/20", k: "paw" },
];

function Gate() {
  const [users, setUsers] = usePersisted<User[]>("paw-users", []);
  const [sessionId, setSessionId] = usePersisted<string | null>("paw-session", null);
  const user = users.find((u) => u.id === sessionId) ?? null;

  if (!user) {
    return (
      <AuthScreen
        users={users}
        onAuth={(u) => {
          if (!users.some((x) => x.id === u.id)) setUsers((prev) => [...prev, u]);
          setSessionId(u.id);
        }}
      />
    );
  }

  return (
    <Shell
      key={user.id}
      user={user}
      onLogout={() => setSessionId(null)}
      onUpdateUser={(id, patch) => setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...patch } : u)))}
      onDeleteAccount={() => {
        try {
          Object.keys(localStorage).filter((k) => k.startsWith(`paw-${user.id}-`)).forEach((k) => localStorage.removeItem(k));
        } catch { /* nessun storage */ }
        setUsers((prev) => prev.filter((x) => x.id !== user.id));
        setSessionId(null);
      }}
    />
  );
}

function Shell({ user, onLogout, onDeleteAccount, onUpdateUser }: {
  user: User;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onUpdateUser: (id: string, patch: Partial<User>) => void;
}) {
  const K = (s: string) => `paw-${user.id}-${s}`;
  const [tab, setTab] = useState<Tab>("home");
  const [dogs, setDogs] = usePersisted<Dog[]>(K("dogs"), []);
  const [activeDogId, setActiveDogId] = usePersisted(K("active-dog"), "");
  const [zampe, setZampe] = usePersisted(K("zampe"), 340);
  const [missions, setMissions] = usePersisted<Mission[]>(K("missions"), MISSIONS);
  const [suggestions, setSuggestions] = useState<Suggestion[]>(SUGGESTIONS);
  const [requestedIds, setRequestedIds] = usePersisted<string[]>(K("requested"), []);
  const [meetings, setMeetings] = usePersisted<Meeting[]>(K("meetings"), []);
  const [feed, setFeed] = usePersisted<Post[]>(K("feed"), POSTS);
  const [groups, setGroups] = usePersisted<Group[]>(K("groups"), GROUPS);
  const [rsvps, setRsvps] = usePersisted<Record<string, boolean>>(K("rsvps"), {});
  const [notifs, setNotifs] = useState<Notif[]>(NOTIF_SEED);
  const [notifsOpen, setNotifsOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [chatId, setChatId] = useState<string | null>(null);
  const [modal, setModal] = useState<{ checklist: string | null; rating: string | null; report: string | null }>({ checklist: null, rating: null, report: null });
  const [radarOpen, setRadarOpen] = useState(false);
  const replyIdx = useRef(0);
  const toastId = useRef(0);

  /* tema chiaro/scuro (fondo bianco / fondo nero) */
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("paw-theme") === "dark"; } catch { return false; }
  });

  /* host per i portali delle modali (vive nella cornice, fuori dallo scroll) */
  const [overlayHost, setOverlayHost] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    try { localStorage.setItem("paw-theme", dark ? "dark" : "light"); } catch { /* no storage */ }
  }, [dark]);

  /* foto reali dei cani */
  const { photos, loading: photosLoading } = useDogPhotos();

  /* ---------- Fase 2 ---------- */
  const [events, setEvents] = usePersisted<AppEvent[]>(K("events"), EVENTS);
  const [redeemed, setRedeemed] = usePersisted<Record<string, boolean>>(K("redeemed"), {});
  const [consents, setConsents] = usePersisted<ConsentItem[]>(K("consents"), CONSENTS);
  const [consentLog, setConsentLog] = usePersisted<LogEntry[]>(K("consent-log"), CONSENT_LOG_SEED);
  const [unlocked, setUnlocked] = usePersisted<string[]>(K("unlocked"), []);
  const [whatsNew, setWhatsNew] = useState(() => {
    try { return localStorage.getItem("paw-w3-seen") !== "1"; } catch { return true; }
  });

  const nowLabel = () => new Date().toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });

  const toggleEventRsvp = (id: string) => {
    const ev = events.find((e) => e.id === id);
    if (!ev) return;
    const joining = !ev.joined;
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, joined: joining, going: e.going + (joining ? 1 : -1) } : e)));
    if (joining) {
      addZampe(20);
      bumpMission("m4");
      toast("RSVP registrato · +20 Zampe · missione stagione +1", "zampe");
    } else {
      toast("RSVP annullato", "warn");
    }
  };

  const createEvent = (e: { title: string; group: string; when: string; place: string; cap: number }) => {
    const ev: AppEvent = { id: `ev-${Date.now()}`, ...e, going: 1, tone: "amber", mine: true, joined: true };
    setEvents((prev) => [ev, ...prev]);
    addZampe(40);
    bumpMission("m4");
    if (!unlocked.includes("b7")) {
      setUnlocked((u) => [...u, "b7"]);
      toast("Badge «Organizzatore» sbloccato!", "ok");
    }
    fireConfetti();
    toast("Evento pubblicato · +40 Zampe", "zampe");
    pushNotif(`Il tuo evento «${e.title}» è live nel gruppo ${e.group}.`, "community");
  };

  const redeem = (p: Partner) => {
    if (redeemed[p.id] || zampe < p.cost) {
      toast(`Servono ${p.cost - zampe} Zampe in più per questo premio`, "warn");
      return;
    }
    setZampe((z) => z - p.cost);
    setRedeemed((r) => ({ ...r, [p.id]: true }));
    fireConfetti();
    toast(`Voucher «${p.deal}» salvato da ${p.name}`, "ok");
  };

  const toggleConsent = (id: string) => {
    const item = consents.find((c) => c.id === id);
    if (!item) return;
    const nextOn = !item.on;
    setConsents((prev) => prev.map((c) => (c.id === id ? { ...c, on: nextOn } : c)));
    setConsentLog((log) => [
      { id: `l-${Date.now()}`, text: `${nextOn ? "Conferma" : "Revoca"} · ${item.label}`, time: `oggi · ${nowLabel()}` },
      ...log,
    ]);
    toast(nextOn ? "Consenso confermato · voce aggiunta al registro" : "Consenso revocato · voce aggiunta al registro", nextOn ? "ok" : "warn");
  };

  /* ---------- feed reale ---------- */
  const [postComments, setPostComments] = usePersisted<Record<string, string[]>>(K("comments"), {});

  const addPost = (text: string) => {
    const dog = activeDog;
    const post: Post = {
      id: `p-${Date.now()}`,
      author: user.name,
      dog: `${dog.name} · ${dog.breed}`,
      tone: dog.tone,
      photoDog: dog.id,
      text,
      likes: 0,
      comments: 0,
      time: "adesso",
    };
    setFeed((f) => [post, ...f]);
    addZampe(10);
    toast("Post pubblicato nel branco · +10 Zampe", "zampe");
  };

  const addComment = (postId: string, text: string) => {
    setPostComments((c) => ({ ...c, [postId]: [...(c[postId] ?? []), text] }));
  };

  /* reset reale dei dati dell'account su questo dispositivo (l'account resta) */
  const resetData = () => {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith(`paw-${user.id}-`))
        .forEach((k) => localStorage.removeItem(k));
    } catch { /* nessun storage */ }
    window.location.reload();
  };

  /* ---------- gestione cani ---------- */
  const addDog = (d: Dog) => {
    setDogs((p) => [...p, d]);
    setActiveDogId((cur) => cur || d.id);
  };
  const updateDog = (d: Dog) => setDogs((p) => p.map((x) => (x.id === d.id ? d : x)));
  const removeDog = (id: string) => {
    setDogs((p) => {
      const next = p.filter((x) => x.id !== id);
      setActiveDogId((cur) => (cur === id ? next[0]?.id ?? "" : cur));
      return next;
    });
  };

  const activeDog = dogs.find((d) => d.id === activeDogId) ?? dogs[0];

  /* foto: upload dell'utente → foto di razza → mappa CDN */
  const photo = (id: string): string | undefined => {
    const mine = dogs.find((d) => d.id === id);
    if (mine?.photo) return mine.photo;
    if (mine?.breedKey) return breedPhoto(mine.breedKey);
    return DOG_PHOTOS[id];
  };

  /* ---------- toast & notifiche ---------- */
  const toast = useCallback((text: string, kind: ToastItem["kind"] = "ok") => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-2), { id, text, kind }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600);
  }, []);

  const pushNotif = useCallback((text: string, ntab: Tab) => {
    setNotifs((n) => [{ id: `n-${Date.now()}`, text, time: "adesso", tab: ntab }, ...n]);
  }, []);

  /* ---------- gamification ---------- */
  const addZampe = useCallback((n: number) => setZampe((z) => z + n), []);
  const bumpMission = useCallback((id: string) => {
    setMissions((ms) => ms.map((m) => (m.id === id && !m.claimed ? { ...m, prog: Math.min(m.goal, m.prog + 1) } : m)));
  }, []);
  const claimMission = (id: string) => {
    const m = missions.find((x) => x.id === id);
    if (!m || m.claimed || m.prog < m.goal) return;
    setMissions((ms) => ms.map((x) => (x.id === id ? { ...x, claimed: true } : x)));
    addZampe(m.zampe);
    fireConfetti();
    toast(`Missione completata! +${m.zampe} Zampe`, "zampe");
  };

  /* ---------- matching → proposta → conferma simulata ---------- */
  const propose = (s: Suggestion, slot: string) => {
    setRequestedIds((prev) => (prev.includes(s.id) ? prev : [...prev, s.id]));
    const [d, t] = slot.split(" · ");
    const id = `m-${Date.now()}`;
    const nm: Meeting = {
      id, myDogId: activeDogId, dog: s.dog, owner: s.owner, place: CERTIFIED_PLACE,
      dateLabel: d, time: t, status: "pending",
      chat: [],
    };
    setMeetings((prev) => [nm, ...prev]);
    toast(`Richiesta inviata a ${s.owner.name} · ${slot}`);
    window.setTimeout(() => {
      setMeetings((prev) =>
        prev.map((x) =>
          x.id === id
            ? {
                ...x, status: "confirmed",
                chat: [{ id: `c-${id}`, from: "them" as const, text: `Perfetto, confermato per ${d} alle ${t}! Non vediamo l'ora.`, time: "adesso" }],
              }
            : x
        )
      );
      pushNotif(`${s.owner.name} ha accettato: ${s.dog.name} × ${activeDog.name}, ${slot} al ${CERTIFIED_PLACE.name}.`, "incontri");
      toast(`${s.owner.name} ha accettato l'incontro!`, "ok");
    }, 2400);
  };

  /* riprogrammazione di un incontro confermato */
  const reschedule = (id: string, slot: string) => {
    const m = meetings.find((x) => x.id === id);
    if (!m) return;
    const [d, t] = slot.split(" · ");
    setMeetings((prev) => prev.map((x) => (x.id === id ? { ...x, dateLabel: d, time: t, isToday: false, checkedIn: false, checkInAt: undefined } : x)));
    pushNotif(`Incontro con ${m.dog.name} riprogrammato: ${slot}. ${m.owner.name} è stato avvisato.`, "incontri");
    toast(`Spostato a ${slot} · controparte avvisata`, "ok");
  };

  /* ---------- check-in / valutazione / segnalazione ---------- */
  const doCheckin = (meetingId: string) => {
    setMeetings((prev) => prev.map((m) => (m.id === meetingId ? { ...m, checkedIn: true, checklistDone: true, checkInAt: Date.now() } : m)));
    addZampe(50);
    toast("Check-in registrato · +50 Zampe", "zampe");
  };

  const submitRating = (meetingId: string, ownerStars: number, dogStars: number) => {
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === meetingId
          ? { ...m, rated: true, status: "done" as const, past: true, ratingOwner: ownerStars, ratingDog: dogStars }
          : m
      )
    );
    addZampe(60);
    bumpMission("m1");
    bumpMission("m2");
    fireConfetti();
    toast("Doppia valutazione inviata · +60 Zampe", "zampe");
  };

  const submitReport = (cat: string) => {
    toast(`Segnalazione «${cat}» inviata · triage entro 24 h`, "warn");
    pushNotif("La tua segnalazione è in coda di moderazione: esito entro 24 h.", "incontri");
  };

  /* ---------- chat ---------- */
  const sendChat = (text: string) => {
    if (!chatId) return;
    const mid = chatId;
    setMeetings((prev) =>
      prev.map((m) => (m.id === mid ? { ...m, chat: [...m.chat, { id: `msg-${Date.now()}`, from: "me" as const, text, time: "adesso" }] } : m))
    );
    const reply = CHAT_REPLIES[replyIdx.current % CHAT_REPLIES.length];
    replyIdx.current++;
    window.setTimeout(() => {
      setMeetings((prev) =>
        prev.map((m) => (m.id === mid ? { ...m, chat: [...m.chat, { id: `msg-r-${Date.now()}`, from: "them" as const, text: reply, time: "adesso" }] } : m))
      );
    }, 1100);
  };

  /* ---------- community ---------- */
  const toggleLike = (id: string) => setFeed((f) => f.map((p) => (p.id === id ? { ...p, liked: !p.liked } : p)));
  const toggleGroup = (id: string) => setGroups((g) => g.map((x) => (x.id === id ? { ...x, joined: !x.joined } : x)));
  const toggleRsvp = (id: string) => {
    setRsvps((r) => {
      const next = { ...r, [id]: !r[id] };
      toast(next[id] ? "RSVP registrato: sei della camminata!" : "RSVP annullato", next[id] ? "ok" : "warn");
      return next;
    });
  };

  /* ---------- ctx ---------- */
  const ctx: AppCtx = {
    tab, goto: (t) => { setTab(t); setNotifsOpen(false); },
    user,
    updateUser: (patch) => onUpdateUser(user.id, patch),
    logout: onLogout,
    dogs, addDog, updateDog, removeDog,
    suggestionsFor: (d: Dog) => suggestionsFor(d, requestedIds),
    activeDog, setDog: setActiveDogId,
    photo,
    photosLoading,
    zampe, missions, bumpMission, claimMission,
    suggestions, propose, meetings,
    openChecklist: (id) => setModal({ checklist: id, rating: null, report: null }),
    openRating: (id) => setModal({ checklist: null, rating: id, report: null }),
    openReport: (id) => setModal({ checklist: null, rating: null, report: id }),
    doCheckin, submitRating, submitReport,
    chatId, openChat: setChatId, sendChat,
    notifs, unread: notifs.filter((n) => !n.read).length,
    notifsOpen,
    toggleNotifs: () => setNotifsOpen((v) => !v),
    readNotifs: () => setNotifs((n) => n.map((x) => ({ ...x, read: true }))),
    toast,
    feed, toggleLike, groups, toggleGroup, rsvps, toggleRsvp,
    events, toggleEventRsvp, createEvent,
    redeemed, redeem,
    consents, toggleConsent, consentLog,
    unlocked,
    resetData,
    deleteAccount: onDeleteAccount,
    addPost, postComments, addComment,
    reschedule,
    openRadar: () => setRadarOpen(true),
  };

  const badge = meetings.filter((m) => !m.past).length;
  const [clock, setClock] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setClock(new Date()), 30000);
    return () => window.clearInterval(t);
  }, []);
  const hhmm = `${String(clock.getHours()).padStart(2, "0")}:${String(clock.getMinutes()).padStart(2, "0")}`;

  /* nessun cane registrato → onboarding obbligatorio */
  if (!activeDog) {
    return <DogOnboarding user={user} onAdd={(d) => { addDog(d); toast(`Benvenuto nel branco, ${d.name}!`, "zampe"); }} />;
  }

  return (
    <div className={`relative min-h-dvh overflow-hidden bg-pine-950 transition-colors duration-500 ${dark ? "theme-dark" : ""}`}>
      <div className="noise-overlay" aria-hidden />

      {/* ambiente desktop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="absolute -top-48 -left-48 h-[40rem] w-[40rem] rounded-full bg-lime-400/10 blur-3xl" />
        <div className="absolute -right-40 top-1/4 h-[30rem] w-[30rem] rounded-full bg-sky-450/12 blur-3xl" />
        <div className="absolute -bottom-52 left-1/4 h-[34rem] w-[34rem] rounded-full bg-flame-500/10 blur-3xl" />
        <div className="absolute top-1/2 -left-32 h-[26rem] w-[26rem] rounded-full bg-amber-450/10 blur-3xl" />
        {FLOATS.map((p, i) => (
          <span key={i} className={`anim-drift absolute ${p.s} ${p.c}`} style={{ top: p.t, left: p.l, animationDelay: p.d, "--rot": p.r } as React.CSSProperties}>
            {p.k === "paw" && <PawSolid className="w-full" />}
            {p.k === "bone" && <IconBone className="w-full" />}
            {p.k === "heart" && <IconHeartPaw className="w-full" />}
          </span>
        ))}
        <p className="absolute bottom-6 left-8 font-mono text-[11px] uppercase tracking-[0.24em] text-sage-300/70">
          Fiuto · segui il naso, trova il branco
        </p>
        <p className="absolute right-8 bottom-6 font-mono text-[11px] uppercase tracking-[0.24em] text-sage-300/70">
          build Moonshot · Fase 3 «Ecosistema» · wearable · telemedicina · AI Act
        </p>
      </div>

      {/* cornice telefono */}
      <div className="relative z-10 flex min-h-dvh items-center justify-center lg:py-6">
        <OverlayHostCtx.Provider value={overlayHost}>
        <div className={`relative flex h-dvh w-full flex-col overflow-hidden bg-paper-50 shadow-[0_0_0_1px_rgba(200,233,76,0.15)] lg:h-[min(880px,94dvh)] lg:w-[420px] lg:rounded-[2.4rem] lg:border-[6px] lg:border-pine-900 lg:shadow-[16px_16px_0_0_rgba(0,0,0,0.45)] ${dark ? "theme-dark" : ""}`}>

          {/* host dei portali (modali/toast/overlay): fuori dal flusso scorrevole */}
          <div ref={setOverlayHost} />

          {/* status bar */}
          <div className="flex items-center justify-between border-b border-ink-900/10 bg-card-50 px-5 pt-2.5 pb-1.5">
            <span className="font-mono text-[11px] font-bold text-ink-900">{hhmm}</span>
            <span className="flex items-center gap-1.5">
              <svg viewBox="0 0 16 12" className="h-3 w-4 text-ink-900" fill="currentColor" aria-hidden>
                <rect x="0" y="7" width="3" height="5" rx="0.5" /><rect x="4.5" y="4.5" width="3" height="7.5" rx="0.5" /><rect x="9" y="2" width="3" height="10" rx="0.5" /><rect x="13" y="0" width="3" height="12" rx="0.5" opacity="0.35" />
              </svg>
              <svg viewBox="0 0 24 12" className="h-3 w-6 text-ink-900" aria-hidden>
                <rect x="0.5" y="0.5" width="20" height="11" rx="2.5" fill="none" stroke="currentColor" />
                <rect x="2.5" y="2.5" width="13" height="7" rx="1" fill="currentColor" />
                <rect x="21.5" y="3.5" width="2" height="5" rx="1" fill="currentColor" />
              </svg>
              <span className="rounded-sm bg-pine-800 px-1.5 py-0.5 font-mono text-[8.5px] font-bold uppercase tracking-wider text-lime-400">fase 3 · ecosistema</span>
            </span>
          </div>

          {/* header app */}
          <header className="relative z-40 border-b-2 border-ink-900 bg-paper-50/95 backdrop-blur">
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span key={tab} className={`pop-in grid h-9 w-9 shrink-0 place-items-center rounded-sm border-2 border-ink-900 shadow-hard-sm ${TAB_META[tab].pill}`}>
                  <PawSolid className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h1 className="truncate font-display text-lg leading-tight font-extrabold text-ink-900">{TITLES[tab].t}</h1>
                  <p className="truncate text-[10.5px] text-ink-400">{TITLES[tab].s}</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  onClick={() => setDark((v) => !v)}
                  className={`flex h-9 items-center gap-1.5 rounded-sm border-2 px-2 font-mono text-[10px] font-bold uppercase tracking-wider shadow-hard-sm transition-all ${
                    dark
                      ? "border-lime-400/70 bg-pine-800 text-lime-400 hover:bg-pine-700"
                      : "border-ink-900 bg-card-50 text-ink-900 hover:bg-lime-400/40"
                  }`}
                  aria-label={dark ? "Passa al fondo bianco" : "Passa al fondo nero"}
                  title={dark ? "Fondo bianco" : "Fondo nero"}
                >
                  <span key={String(dark)} className="pop-in grid place-items-center">
                    {dark ? <IcSun className="h-4 w-4" /> : <IcMoon className="h-4 w-4" />}
                  </span>
                  <span className="hidden sm:inline">{dark ? "Scuro" : "Chiaro"}</span>
                </button>
                <span key={zampe} className="pop-in flex items-center gap-1.5 rounded-sm border-2 border-ink-900 bg-lime-400 px-2.5 py-1.5 shadow-hard-sm">
                  <PawSolid className="h-3.5 w-3.5 text-pine-950" />
                  <span className="font-mono text-[12px] font-bold text-pine-950">{zampe}</span>
                </span>
                <button
                  onClick={() => { ctx.toggleNotifs(); if (!notifsOpen) ctx.readNotifs(); }}
                  className="relative grid h-9 w-9 place-items-center rounded-sm border-2 border-ink-900/25 bg-card-50 text-ink-900 transition-colors hover:border-ink-900"
                  aria-label="Notifiche"
                >
                  <IcBell className="h-4.5 w-4.5" />
                  {ctx.unread > 0 && <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-flame-500 pulse-dot" />}
                </button>
              </div>
            </div>
            <div key={`band-${tab}`} className={`screen-in h-[3px] ${TAB_META[tab].under}`} />

            {/* pannello notifiche */}
            {notifsOpen && (
              <div className="pop-in absolute inset-x-3 top-full z-50 mt-2 overflow-hidden rounded-md border-2 border-ink-900 bg-card-50 shadow-hard">
                <p className="border-b-2 border-ink-900/10 bg-paper-100 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-400">Notifiche</p>
                <div className="max-h-64 divide-y divide-ink-900/10 overflow-y-auto">
                  {notifs.map((n) => (
                    <button key={n.id} onClick={() => ctx.goto(n.tab)} className="flex w-full items-start gap-2.5 px-3.5 py-3 text-left transition-colors hover:bg-lime-400/15">
                      <PawSolid className="mt-0.5 h-4 w-4 shrink-0 text-flame-500" />
                      <span className="min-w-0">
                        <span className="block text-[12.5px] leading-snug font-semibold text-ink-900">{n.text}</span>
                        <span className="font-mono text-[10px] text-ink-400">{n.time}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </header>

          {/* contenuto */}
          <div key={tab} className="screen-in dot-grid flex-1 overflow-y-auto px-4 py-4 pb-6 no-scrollbar">
            {tab === "home" && <HomeScreen ctx={ctx} />}
            {tab === "match" && <MatchScreen ctx={ctx} />}
            {tab === "incontri" && <MeetScreen ctx={ctx} />}
            {tab === "community" && <CommunityHub ctx={ctx} />}
            {tab === "profilo" && <ProfileScreen ctx={ctx} />}
          </div>

          <TabBar tab={tab} setTab={(t) => { setTab(t); setNotifsOpen(false); }} badge={badge} onRadar={() => setRadarOpen(true)} />

          {/* overlay */}
          <Toasts items={toasts} dismiss={(id) => setToasts((t) => t.filter((x) => x.id !== id))} />
          <ChatDrawer ctx={ctx} />
          <ChecklistModal meetingId={modal.checklist} ctx={ctx} onClose={() => setModal((m) => ({ ...m, checklist: null }))} />
          <RatingModal meetingId={modal.rating} ctx={ctx} onClose={() => setModal((m) => ({ ...m, rating: null }))} />
          <ReportModal meetingId={modal.report} ctx={ctx} onClose={() => setModal((m) => ({ ...m, report: null }))} />
          {whatsNew && (
            <WhatsNewSheet
              onClose={() => {
                setWhatsNew(false);
                try { localStorage.setItem("paw-w3-seen", "1"); } catch { /* no storage */ }
              }}
            />
          )}
          {radarOpen && <RadarScreen ctx={ctx} onClose={() => setRadarOpen(false)} />}
        </div>
        </OverlayHostCtx.Provider>
      </div>
    </div>
  );
}

/* ---------- apertura: splash «il tartufo» → poi login/app ---------- */
export default function App() {
  const [entered, setEntered] = useState(false);
  if (!entered) return <Splash onEnter={() => setEntered(true)} />;
  return <Gate />;
}
