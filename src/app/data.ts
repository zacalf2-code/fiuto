/* Modello dati e seed della demo PetMeet — derivato dal PRD v2.0 */

export type Tab = "home" | "match" | "incontri" | "community" | "profilo";
export type Tone = "lime" | "amber" | "flame" | "moss" | "pine" | "sage" | "sky";

export const TONES: Record<Tone, string> = {
  lime: "bg-lime-400 text-pine-950",
  amber: "bg-amber-450 text-ink-900",
  flame: "bg-flame-500 text-milk",
  moss: "bg-moss-500 text-milk",
  pine: "bg-pine-800 text-lime-400",
  sage: "bg-sage-200 text-pine-900",
  sky: "bg-sky-450 text-pine-950",
};

export interface Vaccine { name: string; date: string }
export interface Dog {
  id: string; name: string; breed: string; age: string; sex: string; size: string;
  energy: number; style: string; temperament: string; tone: Tone;
  breedKey: string;
  healthVerified: boolean; microchip: string; vaccines: Vaccine[]; notes: string;
  photo?: string; desc?: string;
}
export interface User {
  id: string; name: string; email: string; pass: string; city: string;
  bio: string; photo?: string; createdAt: string; verified: boolean;
}
export interface OwnerLite { name: string; rating: number; reviews: number; verified: boolean; tag: string }
export interface Suggestion {
  id: string; forDog: string; dog: Dog; owner: OwnerLite; score: number; distance: string;
  reasons: string[]; slots: string[]; requested?: boolean;
}
export interface Place { name: string; tags: string[]; certified: boolean }
export interface Msg { id: string; from: "me" | "them"; text: string; time: string }
export interface Meeting {
  id: string; myDogId: string; dog: Dog; owner: OwnerLite; place: Place;
  dateLabel: string; time: string;
  status: "pending" | "confirmed" | "done";
  isToday?: boolean; past?: boolean;
  checkedIn?: boolean; checkInAt?: number; checklistDone?: boolean;
  rated?: boolean; ratingOwner?: number; ratingDog?: number;
  chat: Msg[];
}
export interface Post {
  id: string; author: string; dog: string; tone: Tone; text: string; place?: string;
  photoDog?: string;
  likes: number; liked?: boolean; comments: number; time: string; group?: string;
  event?: { id: string; title: string; when: string; going: number };
}
export interface Group { id: string; name: string; members: number; joined?: boolean; tone: Tone; desc?: string }
export interface Mission { id: string; title: string; desc: string; goal: number; zampe: number; prog: number; claimed?: boolean; tone: Tone; seasonal?: boolean }
export interface Badge { id: string; name: string; desc: string; earned: boolean; tone: Tone }
export interface Notif { id: string; text: string; time: string; tab: Tab; read?: boolean }
export interface AppEvent { id: string; title: string; group: string; when: string; place: string; going: number; cap: number; tone: Tone; joined?: boolean; mine?: boolean }
export interface Partner { id: string; name: string; type: string; deal: string; cost: number; tone: Tone }
export interface ConsentItem { id: string; label: string; art: string; on: boolean }
export interface LogEntry { id: string; text: string; time: string }

/* ---------- utente demo ---------- */
export const ME = {
  name: "Martina R.", age: 34, city: "Milano · zona Isola", verified: true,
  patente: "Patente di branco valida fino a 03/2027", zampeIniziali: 340,
};

const dog = (
  id: string, name: string, breed: string, age: string, sex: string, size: string,
  energy: number, style: string, temperament: string, tone: Tone, breedKey: string,
): Dog => ({
  id, name, breed, age, sex, size, energy, style, temperament, tone, breedKey,
  healthVerified: false, microchip: "—", vaccines: [], notes: "",
});

export const MY_DOGS: Dog[] = [
  {
    id: "fido", name: "Fido", breed: "Golden Retriever", age: "3 anni", sex: "Maschio", size: "Grande",
    energy: 5, style: "Rincorsa & riporto", temperament: "Socievole", tone: "lime", breedKey: "retriever/golden",
    healthVerified: true, microchip: "3802600042·1177",
    vaccines: [
      { name: "Rabbia", date: "12/01/2026" },
      { name: "Cimurro (DHPPi)", date: "12/01/2026" },
      { name: "Leptospirosi", date: "03/09/2025" },
    ],
    notes: "Nessuna allergia nota. Sterilizzato.",
  },
  {
    id: "nina", name: "Nina", breed: "Meticcia", age: "6 anni", sex: "Femmina", size: "Media",
    energy: 2, style: "Fiuto & passeggiate lente", temperament: "Timida", tone: "sage", breedKey: "terrier/bedlington",
    healthVerified: true, microchip: "3802600091·4452",
    vaccines: [
      { name: "Rabbia", date: "28/11/2025" },
      { name: "Cimurro (DHPPi)", date: "28/11/2025" },
    ],
    notes: "Preferisce incontri 1-a-1 e cani pazienti.",
  },
];

export const SUGGESTIONS: Suggestion[] = [
  {
    id: "s-zoe", forDog: "fido",
    dog: dog("zoe", "Zoe", "Boxer", "3 anni", "Femmina", "Grande", 5, "Lotta & rincorsa", "Socievole", "flame", "boxer"),
    owner: { name: "Chiara B.", rating: 4.9, reviews: 41, verified: true, tag: "Genitore urbano" },
    score: 92, distance: "1,2 km",
    reasons: ["Stessa classe di energia (5/5)", "Taglia grande compatibile", "Stili di gioco complementari"],
    slots: ["Oggi · 19:00", "Domani · 08:30", "Sabato · 16:30"],
  },
  {
    id: "s-teo", forDog: "fido",
    dog: dog("teo", "Teo", "Golden Retriever", "2 anni", "Maschio", "Grande", 4, "Riporto", "Socievole", "amber", "retriever/golden"),
    owner: { name: "Anna G.", rating: 4.7, reviews: 23, verified: true, tag: "Neofita del cucciolo" },
    score: 88, distance: "0,8 km",
    reasons: ["Re-match: ultimo incontro 4★", "Stessa fascia oraria serale", "Razza e taglia affini"],
    slots: ["Domani · 18:30", "Giovedì · 18:00", "Domenica · 10:00"],
  },
  {
    id: "s-rocco", forDog: "fido",
    dog: dog("rocco", "Rocco", "Setter Inglese", "4 anni", "Maschio", "Grande", 4, "Fiuto & rincorsa", "Selettivo", "moss", "setter/english"),
    owner: { name: "Marco T.", rating: 4.8, reviews: 35, verified: true, tag: "Sportivo canicross" },
    score: 84, distance: "2,1 km",
    reasons: ["Energia alta compatibile", "Luogo preferito condiviso: Parco delle Cave", "Doppio rating ≥ 4,7"],
    slots: ["Sabato · 09:00", "Domenica · 09:30", "Lunedì · 18:30"],
  },
  {
    id: "s-kira", forDog: "fido",
    dog: dog("kira", "Kira", "Border Collie", "2 anni", "Femmina", "Media", 5, "Rincorsa", "Socievole", "pine", "collie/border"),
    owner: { name: "Elena P.", rating: 4.6, reviews: 18, verified: false, tag: "Genitore urbano" },
    score: 79, distance: "3,4 km",
    reasons: ["Energia 5/5", "Gioco di rincorsa affine", "Disponibile nei feriali sera"],
    slots: ["Giovedì · 19:30", "Venerdì · 18:00", "Sabato · 18:30"],
  },
  {
    id: "s-luna", forDog: "nina",
    dog: dog("luna", "Luna", "Levriero", "5 anni", "Femmina", "Grande", 2, "Passeggiate tranquille", "Timida", "sage", "greyhound/italian"),
    owner: { name: "Paolo F.", rating: 5.0, reviews: 29, verified: true, tag: "Rescue esperto" },
    score: 90, distance: "1,6 km",
    reasons: ["Entrambe timide: formato «parallelo»", "Energia bassa compatibile (2/5)", "Proprietario con doppio rating 5,0"],
    slots: ["Domani · 17:00", "Sabato · 11:00", "Domenica · 17:30"],
  },
  {
    id: "s-birba", forDog: "nina",
    dog: dog("birba", "Birba", "Beagle", "8 anni", "Maschio", "Media", 2, "Fiuto", "Tranquillo", "amber", "beagle"),
    owner: { name: "Luca M.", rating: 4.8, reviews: 52, verified: true, tag: "Comunità Beagle" },
    score: 83, distance: "2,8 km",
    reasons: ["Compagno abituale di Nina (2 incontri 5★)", "Stile di gioco a fiuto condiviso", "Senior paziente con cani timidi"],
    slots: ["Venerdì · 16:30", "Sabato · 10:30", "Domenica · 16:00"],
  },
  {
    id: "s-sandy", forDog: "nina",
    dog: dog("sandy", "Sandy", "Labrador", "7 anni", "Femmina", "Grande", 2, "Passeggiate", "Socievole ma calma", "moss", "labrador"),
    owner: { name: "Giulia R.", rating: 4.7, reviews: 31, verified: true, tag: "Genitore urbano" },
    score: 78, distance: "4,0 km",
    reasons: ["Cane adulto equilibrato", "Energia compatibile (2/5)", "Luogo tranquillo suggerito: Parco Nord"],
    slots: ["Sabato · 15:00", "Domenica · 15:30", "Lunedì · 17:00"],
  },
];

export const CERTIFIED_PLACE: Place = { name: "Parco delle Cave", tags: ["Recintato", "Acqua", "Illuminato"], certified: true };

export const INITIAL_MEETINGS: Meeting[] = [
  {
    id: "m-today", myDogId: "fido",
    dog: dog("max", "Max", "Labrador", "4 anni", "Maschio", "Grande", 5, "Lotta & rincorsa", "Socievole", "amber", "labrador"),
    owner: { name: "Davide L.", rating: 4.8, reviews: 46, verified: true, tag: "Socializzatore esperto" },
    place: { name: "Parco delle Cave", tags: ["Recintato", "Acqua", "Illuminato"], certified: true },
    dateLabel: "Oggi", time: "18:30", status: "confirmed", isToday: true,
    chat: [
      { id: "c1", from: "them", text: "Ciao Martina! Max è carichissimo per stasera.", time: "17:02" },
      { id: "c2", from: "me", text: "Anche Fido non sta più nella pelle. Ci vediamo all'ingresso nord?", time: "17:10" },
      { id: "c3", from: "them", text: "Perfetto, ingresso nord alle 18:30. Porto l'acqua per entrambi.", time: "17:12" },
    ],
  },
  {
    id: "m-sat", myDogId: "fido",
    dog: dog("milo", "Milo", "Beagle", "2 anni", "Maschio", "Media", 4, "Fiuto & rincorsa", "Socievole", "flame", "beagle"),
    owner: { name: "Luca M.", rating: 4.8, reviews: 52, verified: true, tag: "Comunità Beagle" },
    place: { name: "Giardini Montanelli", tags: ["Area cani ampia", "Fontanella"], certified: true },
    dateLabel: "Sabato", time: "10:00", status: "confirmed",
    chat: [{ id: "c4", from: "them", text: "Milo ha già il guinzaglio pronto. A sabato!", time: "09:40" }],
  },
  {
    id: "m-past1", myDogId: "fido",
    dog: dog("luna2", "Luna", "Levriero", "5 anni", "Femmina", "Grande", 2, "Passeggiate tranquille", "Timida", "sage", "greyhound/italian"),
    owner: { name: "Paolo F.", rating: 5.0, reviews: 29, verified: true, tag: "Rescue esperto" },
    place: { name: "Parco Nord", tags: ["Ombra", "Sentieri"], certified: true },
    dateLabel: "3 giorni fa", time: "17:30", status: "done", past: true, rated: true, ratingOwner: 5, ratingDog: 5, chat: [],
  },
  {
    id: "m-past2", myDogId: "nina",
    dog: dog("tea", "Tea", "Carlino", "5 anni", "Femmina", "Piccola", 2, "Giochi lenti", "Tranquilla", "amber", "pug"),
    owner: { name: "Sara V.", rating: 4.9, reviews: 37, verified: true, tag: "Neofita del rescue" },
    place: { name: "Giardino delle Culture", tags: ["Recintato", "Tranquillo"], certified: true },
    dateLabel: "Settimana scorsa", time: "16:00", status: "done", past: true, rated: true, ratingOwner: 5, ratingDog: 4, chat: [],
  },
];

export const POSTS: Post[] = [
  {
    id: "p1", author: "Davide L.", dog: "Max · Labrador", tone: "amber", photoDog: "max",
    text: "Sessione di riporto al tramonto. Il Parco delle Cave si conferma il nostro posto del cuore: recintato, illuminato e con l'acqua sempre disponibile.",
    place: "Parco delle Cave", likes: 48, comments: 7, time: "2 h",
  },
  {
    id: "p2", author: "Luca M.", dog: "Milo · Beagle", tone: "flame", group: "Beagle Lovers Milano",
    text: "Il raduno di domenica è confermato! Portate ciotola e guinzaglio lungo. La camminata al fiume è livello facile, adatta anche ai cuccioli.",
    likes: 92, comments: 21, time: "5 h",
    event: { id: "e1", title: "Camminata al fiume · Beagle & friends", when: "Domenica · 09:30", going: 14 },
  },
  {
    id: "p3", author: "Paolo F.", dog: "Luna · Levriero", tone: "sage", photoDog: "luna",
    text: "Consiglio per i cani timidi: la passeggiata parallela funziona. Luna oggi ha camminato a 2 metri da un altro cane senza stress. Piccole vittorie.",
    place: "Parco Nord", likes: 117, comments: 15, time: "8 h",
  },
  {
    id: "p4", author: "Anna G.", dog: "Teo · Golden", tone: "moss", group: "Golden Club Italia", photoDog: "teo",
    text: "Primo incontro dopo l'onboarding: checklist del benessere completata, 40 minuti di gioco e due cani stanchi e felici. Grazie a chi ha suggerito il formato 1-a-1.",
    place: "Giardini Montanelli", likes: 63, comments: 9, time: "1 g",
  },
];

export const GROUPS: Group[] = [
  { id: "g1", name: "Beagle Lovers Milano", members: 148, joined: true, tone: "amber", desc: "Raduni, fiuto e merende" },
  { id: "g2", name: "Golden Club Italia", members: 86, tone: "lime", desc: "Il club dei morbidi per eccellenza" },
  { id: "g3", name: "Cuccioli Milano", members: 210, tone: "flame", desc: "Socializzazione nelle finestre sensibili" },
  { id: "g4", name: "Trekking a 4 zampe", members: 64, joined: true, tone: "moss", desc: "Sentieri, zaini e code felici" },
  { id: "g5", name: "Rescue & Timidi", members: 122, tone: "sky", desc: "Percorsi graduali per cani selettivi" },
];

export const MISSIONS: Mission[] = [
  { id: "m1", title: "Incontra 2 nuovi compagni", desc: "Completa 2 incontri con check-in questa settimana.", goal: 2, zampe: 100, prog: 1, tone: "lime" },
  { id: "m2", title: "Voci di branco", desc: "Lascia 3 feedback post-incontro entro domenica.", goal: 3, zampe: 60, prog: 2, tone: "amber" },
  { id: "m3", title: "Esplora un nuovo parco", desc: "Fai check-in in un luogo dove non sei mai stata.", goal: 1, zampe: 40, prog: 0, tone: "sky" },
  { id: "m4", title: "Sfida di stagione · Primavera", desc: "Partecipa a 2 eventi di gruppo durante la stagione.", goal: 2, zampe: 120, prog: 0, tone: "flame", seasonal: true },
];

export const BADGES: Badge[] = [
  { id: "b1", name: "Primo Incontro", desc: "Il primo check-in completato", earned: true, tone: "lime" },
  { id: "b2", name: "Esploratore", desc: "5 parchi certificati visitati", earned: true, tone: "amber" },
  { id: "b3", name: "Branco Fedele", desc: "4 incontri con lo stesso compagno", earned: true, tone: "moss" },
  { id: "b4", name: "Custode del Benessere", desc: "10 checklist delle 5 libertà completate", earned: false, tone: "flame" },
  { id: "b5", name: "Alfa del Quartiere", desc: "Top 10 della classifica di zona", earned: false, tone: "pine" },
  { id: "b6", name: "Zampa d'Oro", desc: "50 incontri riusciti complessivi", earned: false, tone: "sky" },
  { id: "b7", name: "Organizzatore", desc: "Hai creato un evento di gruppo", earned: false, tone: "flame" },
];

export const WELFARE_CHECKS = [
  "Acqua disponibile per entrambi i cani",
  "Pause di riposo ogni 15–20 minuti di gioco",
  "Conosco i segnali di stress (sbadigli, leccate, irrigidimento)",
  "Temperatura idonea: asfalto non sopra i 27 °C",
  "Guinzaglio, medaglietta e microchip verificati",
];

export const RATING_TAGS_OWNER = ["Gioco rispettoso", "Gestione guinzaglio", "Comunicazione chiara", "Puntualità", "Rispetto degli spazi"];
export const RATING_TAGS_DOG = ["Energia compatibile", "Segnali corretti", "Stile di gioco affine", "Tranquillo e sicuro"];
export const REPORT_CATS = ["Aggressività non gestita", "Dati del profilo falsi", "Luogo non sicuro", "Condotte inappropriate", "Altro"];
export const CHAT_REPLIES = [
  "Perfetto, ci vediamo lì! Porto anche qualche giochino.",
  "Ottimo, non vediamo l'ora. A più tardi!",
  "Va bene! Se cambia il meteo ci spostiamo sotto la tettoia del parco.",
  "Ricevuto! Ti scrivo quando parto, così ci sincronizziamo.",
];

/* slot personalizzabili per proposta e riprogrammazione incontri */
export const DAY_OPTS = ["Oggi", "Domani", "Giovedì", "Venerdì", "Sabato", "Domenica"];
export const TIME_OPTS: string[] = (() => {
  const out: string[] = [];
  for (let h = 8; h <= 20; h++) {
    out.push(`${String(h).padStart(2, "0")}:00`);
    out.push(`${String(h).padStart(2, "0")}:30`);
  }
  return out;
})();

export const LEVELS = [
  { min: 0, name: "Cucciolo Esploratore" },
  { min: 150, name: "Zampa Curiosa" },
  { min: 400, name: "Compagno di Branco" },
  { min: 800, name: "Sentinella del Parco" },
  { min: 1500, name: "Alfa del Quartiere" },
  { min: 3000, name: "Alfa del Branco" },
];

export function levelFor(zampe: number) {
  let idx = 0;
  for (let i = 0; i < LEVELS.length; i++) if (zampe >= LEVELS[i].min) idx = i;
  const cur = LEVELS[idx];
  const next = LEVELS[idx + 1];
  const pct = next ? Math.round(((zampe - cur.min) / (next.min - cur.min)) * 100) : 100;
  const nextIn = next ? next.min - zampe : 0;
  return { idx, name: cur.name, pct, nextIn, nextName: next?.name ?? null };
}

export const NOTIF_SEED: Notif[] = [
  { id: "n1", text: "Davide ha confermato l'incontro di oggi alle 18:30 al Parco delle Cave.", time: "17:12", tab: "incontri" },
  { id: "n2", text: "Missione «Voci di branco»: manca 1 feedback per completarla (+60 Zampe).", time: "12:40", tab: "profilo" },
];

/* ================= FASE 2 · BRANCO ================= */

export const EVENTS: AppEvent[] = [
  { id: "ev1", title: "Camminata al fiume · Beagle & friends", group: "Beagle Lovers Milano", when: "Domenica · 09:30", place: "Alzaia Naviglio Grande", going: 14, cap: 20, tone: "flame" },
  { id: "ev2", title: "Apericucciolo al parco", group: "Cuccioli Milano", when: "Venerdì · 18:00", place: "Giardini Montanelli", going: 9, cap: 15, tone: "sky" },
  { id: "ev3", title: "Passeggiata parallela · cani timidi", group: "Rescue & Timidi", when: "Sabato · 17:00", place: "Parco Nord", going: 6, cap: 8, tone: "moss" },
];

export const LEADERBOARD: { name: string; dog: string; tone: Tone; zampe: number }[] = [
  { name: "Luca M.", dog: "Milo · Beagle", tone: "flame", zampe: 2480 },
  { name: "Paolo F.", dog: "Luna · Levriero", tone: "sage", zampe: 2210 },
  { name: "Chiara B.", dog: "Zoe · Boxer", tone: "amber", zampe: 1990 },
  { name: "Anna G.", dog: "Teo · Golden", tone: "moss", zampe: 1150 },
  { name: "Marco T.", dog: "Rocco · Setter", tone: "sky", zampe: 980 },
  { name: "Elena P.", dog: "Kira · Border Collie", tone: "pine", zampe: 760 },
];
export const LEADER_BASELINE = 900; /* storico stagionale di Martina, si somma alle Zampe live */

export const PARTNERS: Partner[] = [
  { id: "p1", name: "Bau Bau Shop", type: "Pet store · Isola", deal: "−15% sulla spesa", cost: 120, tone: "lime" },
  { id: "p2", name: "Clinica Vet Isola", type: "Veterinario partner", deal: "Visita −20%", cost: 200, tone: "moss" },
  { id: "p3", name: "Toelettatura Fuffy", type: "Toelettatura", deal: "Bagno −25%", cost: 150, tone: "sky" },
  { id: "p4", name: "AssicuraPet", type: "Assicurazione", deal: "1 mese gratis", cost: 300, tone: "amber" },
  { id: "p5", name: "Doggy Day Camp", type: "Asilo diurno", deal: "Giorno di prova", cost: 250, tone: "flame" },
  { id: "p6", name: "Pizzeria Quattro Zampe", type: "Locale pet-friendly", deal: "Snack offerto", cost: 80, tone: "pine" },
];

export const CONSENTS: ConsentItem[] = [
  { id: "c1", label: "Dati profilo e matching IA", art: "art. 6.1.a GDPR", on: true },
  { id: "c2", label: "Posizione approssimata (raggio)", art: "art. 7 GDPR", on: true },
  { id: "c3", label: "Foto degli incontri nel feed", art: "art. 6.1.a GDPR", on: true },
  { id: "c4", label: "Dati anonimizzati per ricerca etologica", art: "art. 9.2.a GDPR", on: false },
  { id: "c5", label: "Notifiche push e promemoria", art: "ePrivacy", on: true },
];

export const CONSENT_LOG_SEED: LogEntry[] = [
  { id: "l1", text: "Conferma · Dati profilo e matching IA", time: "12/02 · 09:14" },
  { id: "l2", text: "Revoca · Dati anonimizzati per ricerca etologica", time: "12/02 · 09:16" },
  { id: "l3", text: "Export dati richiesto (art. 20 · portabilità)", time: "28/01 · 18:02" },
];

export const REMATCH: Suggestion[] = [
  {
    id: "rm1", forDog: "any",
    dog: { id: "rocky", name: "Rocky", breed: "Pastore Australiano", age: "3 anni", sex: "Maschio", size: "Media", energy: 4, style: "Rincorsa & agility", temperament: "Socievole", tone: "sky", breedKey: "cattledog/australian", healthVerified: false, microchip: "—", vaccines: [], notes: "" },
    owner: { name: "Giorgia L.", rating: 4.9, reviews: 33, verified: true, tag: "Sportiva agility" },
    score: 87, distance: "1,9 km",
    reasons: ["Scelto da 6 proprietari affini al tuo branco", "Re-match ricorrente nel quartiere", "Energia e stile compatibili"],
    slots: ["Giovedì · 18:30", "Sabato · 17:00", "Domenica · 11:00"],
  },
  {
    id: "rm2", forDog: "any",
    dog: { id: "peggy", name: "Peggy", breed: "Carlino", age: "4 anni", sex: "Femmina", size: "Piccola", energy: 2, style: "Giochi lenti", temperament: "Tranquilla", tone: "amber", breedKey: "pug", healthVerified: false, microchip: "—", vaccines: [], notes: "" },
    owner: { name: "Sara V.", rating: 4.8, reviews: 29, verified: true, tag: "Neofita del rescue" },
    score: 81, distance: "2,4 km",
    reasons: ["Il branco di Nina la consiglia", "3 incontri riusciti questa settimana", "Formato breve ideale"],
    slots: ["Venerdì · 17:00", "Sabato · 10:00", "Domenica · 16:30"],
  },
];

export const WHATS_NEW: { title: string; desc: string; tone: Tone }[] = [
  { title: "Classifiche di quartiere", desc: "Opt-in, mensili, basate solo su attività di benessere (FR-G04).", tone: "amber" },
  { title: "Premi Partner", desc: "Trasforma le Zampe in sconti reali: 6 partner già attivi in Isola.", tone: "lime" },
  { title: "Eventi di gruppo", desc: "Raduni con RSVP, capienza e luoghi certificati. Puoi anche organizzarne uno.", tone: "sky" },
  { title: "Matching v2 · collaborative", desc: "Il branco consiglia: suggerimenti dai proprietari affini a te.", tone: "flame" },
  { title: "Registro consensi", desc: "Log immutabile delle tue scelte privacy, DSAR self-service.", tone: "moss" },
];

export const SEASON = {
  name: "Primavera al Parco",
  desc: "Zampe doppie sulle missioni di esplorazione fino al 21 giugno.",
};

/* ================= AGENTE CRITICO · ricerca di mercato (fonti 2026) ================= */
export type Threat = "bassa" | "media" | "alta" | "critica";
export interface Competitor { name: string; geo: string; focus: string; threat: Threat; note: string }

export const CRITIC_COMPETITORS: Competitor[] = [
  { name: "PetMeet (Google Play)", geo: "IT · EU", focus: "Social network + dating per amanti degli animali", threat: "critica", note: "Collisione diretta sul brand: due app omonime già pubblicate negli store." },
  { name: "PlayDate", geo: "USA", focus: "Dog playdate matching nelle città", threat: "alta", note: "Pure competitor più maturo, ma senza presidio EU né welfare engine." },
  { name: "Pawmates", geo: "Canada", focus: "«Tinder per cani»: meetup di quartiere + feed", threat: "media", note: "Crescita community-led; modello nordamericano, assente in Europa." },
  { name: "DogDate", geo: "Globale", focus: "Playdate + breeding match", threat: "media", note: "Nuovo entrante, posizionamento ibrido ancora debole." },
  { name: "BarkHappy", geo: "USA", focus: "Social dei dog park ed eventi", threat: "media", note: "Pioniere storico a crescita stagnante: segnale sul ciclo di vita della categoria." },
  { name: "Fiemigo", geo: "Italia", focus: "Marketplace dog walking & sitting", threat: "bassa", note: "Servizi, non social: brand forte in Italia ma non sovrapposto." },
  { name: "Rover · Pawshake · Gudog", geo: "EU · US", focus: "Marketplace servizi pet", threat: "bassa", note: "Validano la spesa dei pet owner sui servizi: partner potenziali, non rivali." },
];

export const CRITIC_MARKET = [
  { k: "90 mln", v: "cani domestici in UE (FEDIAF): domanda enorme e frammentata" },
  { k: "$320 mld", v: "mercato globale pet care, CAGR ~6%: crescita strutturale confermata dagli analisti" },
  { k: "0", v: "pure competitor di socializzazione canina con presidio EU: whitespace reale" },
];

export const CRITIC_RISKS = [
  "Liquidità iperlocale: senza densità di quartiere il matching restituisce il vuoto e l'app muore in 8 settimane.",
  "Un solo incidente grave in un incontro può uccidere la reputazione: la sicurezza è il punto di rottura della categoria.",
  "Monetizzazione debole del puro social: i pet owner pagano servizi e salute, non il feed.",
  "Engagement a novelty: passato l'effetto novità, meteo e stagionalità svuotano i parchi.",
];

export const CRITIC_STRENGTHS = [
  "Dolore reale e misurabile: 6+ ore di solitudine giornaliera nei cani urbani, con effetti documentati.",
  "Moat difendibile: luoghi certificati + Welfare Engine + doppio rating — nessuno in Europa lo presidia.",
  "GDPR by design come arma competitiva contro le app USA: la fiducia come feature.",
  "Eventi e gamification trasformano l'incontro occasionale in abitudine ricorrente.",
];

export const CRITIC_VERDICT = {
  score: 71,
  label: "GO CON RISERVE",
  summary:
    "Mercato ampio, whitespace europeo reale e un moat di sicurezza credibile. Ma il brand è già occupato su Google Play e la liquidità iperlocale resta il rischio numero uno. Si procede solo alle tre condizioni qui sotto.",
  conditions: [
    "Brand: verificare il trademark su «PetMeet» e valutare varianti (BauMeet, QuaLaZampa, Fiuto) prima di pubblicare negli store.",
    "Densità prima della scala: saturare un quartiere (Milano Isola) al 100% prima di aprire la seconda città.",
    "Sicurezza come narrativa: Welfare Engine e luoghi certificati al centro di ogni lancio pubblico.",
  ],
};

export const CRITIC_SOURCES = [
  { label: "PetMeet Dating — Google Play", url: "https://play.google.com/store/apps/details?id=com.petmeet.app&hl=it" },
  { label: "PetMeet · Pet Social Network — Google Play", url: "https://play.google.com/store/apps/details?id=com.app.petmeet&hl=it" },
  { label: "Pawmates — lancio del founder", url: "https://www.facebook.com/groups/dogownersinlosangeles/posts/26856168983984057/" },
  { label: "DogDate — annuncio prodotto", url: "https://www.instagram.com/reel/DR9lmLaiKTQ/" },
  { label: "Interesse per le social pet app — analisi di mercato", url: "https://skywork.ai/skypage/en/North-American-Pet-Owners'-Interest-in-Social-Pet-Applications/1951114460346290176" },
  { label: "Spec competitiva Pawmates / BarkHappy", url: "https://github.com/CodeStorm-Hub/petfolio/blob/main/PetFolio_Product_Specification_Report%E2%80%94A_Flutter%2BSupabase_Social-Commerce_Platform_for_Pet_Owners.md" },
];

export const CRITIC_LOG = [
  "avvio agente critico v1.0…",
  "▸ scansione app store e motori di ricerca…",
  "▸ 7 competitor mappati · 1 collisione di brand rilevata",
  "▸ segnali di mercato acquisiti (FEDIAF, analisi 2026)",
  "▸ fattori di rischio e di forza ponderati",
  "▸ calcolo del verdetto…",
];

/* ---------- anagrafiche per registrazione e gestione cani ---------- */
export const CITIES = ["Milano", "Roma", "Torino", "Bologna", "Napoli", "Firenze", "Berlino", "Parigi", "Madrid", "Amsterdam"];
export const AGES = ["Cucciolo (< 1 anno)", "1 anno", "2 anni", "3 anni", "4 anni", "5 anni", "6 anni", "7 anni", "8 anni", "Senior (9+)"];
export const SIZES = ["Piccola", "Media", "Grande"];
export const TEMPERAMENTS = ["Socievole", "Timido", "Selettivo", "Tranquillo", "Reattivo"];
export const STYLES = ["Rincorsa", "Riporto", "Lotta", "Fiuto", "Passeggiate lente"];

export const BREEDS: { label: string; key: string; photo: string }[] = [
  { label: "Meticcio", key: "meticcio", photo: "photo-1544568100-847a948585b9" },
  { label: "Golden Retriever", key: "golden", photo: "photo-1552053831-71594a27632d" },
  { label: "Labrador", key: "labrador", photo: "photo-1537151625747-768eb6cf92b2" },
  { label: "Boxer", key: "boxer", photo: "photo-1568315056770-f4a63027dcd3" },
  { label: "Beagle", key: "beagle", photo: "photo-1505628346881-b72b27e84530" },
  { label: "Border Collie", key: "bordercollie", photo: "photo-1503256207526-0d5d80fa2f47" },
  { label: "Levriero", key: "greyhound", photo: "photo-1477884213360-7e9d7dcc1e48" },
  { label: "Carlino", key: "pug", photo: "photo-1512723185835-0700e5069a9a" },
  { label: "Setter Inglese", key: "setter", photo: "photo-1548199973-03cce0bbc87b" },
  { label: "Pastore Australiano", key: "aussie", photo: "photo-1558788353-f76d92427f16" },
];
export const breedPhoto = (key: string) =>
  `https://images.unsplash.com/${BREEDS.find((b) => b.key === key)?.photo ?? BREEDS[0].photo}?auto=format&fit=crop&w=640&q=80`;

/* hash demo per le password (locale, nessun dato lascia il dispositivo) */
export function hashPass(s: string): string {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

/* ---------- ritratti reali per ogni cane (CDN stabili, produzione) ---------- */
const U = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&q=80`;
export const DOG_PHOTOS: Record<string, string> = {
  fido: U("photo-1552053831-71594a27632d"),   // Golden Retriever
  nina: U("photo-1544568100-847a948585b9"),   // Meticcia
  max: U("photo-1537151625747-768eb6cf92b2"), // Labrador
  zoe: U("photo-1568315056770-f4a63027dcd3"), // Boxer
  teo: U("photo-1591160690555-5debfba289f0"), // Golden giovane
  rocco: U("photo-1548199973-03cce0bbc87b"),  // Setter
  kira: U("photo-1503256207526-0d5d80fa2f47"),// Border Collie
  luna: U("photo-1477884213360-7e9d7dcc1e48"),// Levriero
  luna2: U("photo-1543466835-00a7907e9de1"),  // Levriero (storico)
  birba: U("photo-1505628346881-b72b27e84530"),// Beagle
  milo: U("photo-1534361960057-19889db9621e"),// Beagle giovane
  tea: U("photo-1512723185835-0700e5069a9a"), // Carlino
  sandy: U("photo-1518717758536-85ae29035b6d"),// Labrador
  rocky: U("photo-1558788353-f76d92427f16"),  // Pastore Australiano
  peggy: U("photo-1517849845537-4d257902454a"),// Carlino
};
