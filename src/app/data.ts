/* Modello dati e seed della demo PawConnect — derivato dal PRD v2.0 */

export type Tab = "home" | "match" | "incontri" | "community" | "profilo";
export type Tone = "lime" | "amber" | "flame" | "moss" | "pine" | "sage" | "sky";

export const TONES: Record<Tone, string> = {
  lime: "bg-lime-400 text-pine-950",
  amber: "bg-amber-450 text-ink-900",
  flame: "bg-flame-500 text-paper-50",
  moss: "bg-moss-500 text-paper-50",
  pine: "bg-pine-800 text-lime-400",
  sage: "bg-sage-200 text-pine-900",
  sky: "bg-sky-450 text-pine-950",
};

/* foto generate — ritratti coerenti "golden hour" */
export const IMG = {
  fido: "https://image.qwenlm.ai/generated-images/8a4d3c6e-c8e2-48b1-9fef-31ec5d6c4664/_result.png",
  nina: "https://image.qwenlm.ai/generated-images/2a501545-ed5e-407e-9a05-dd413fc3015d/_result.png",
  max: "https://image.qwenlm.ai/generated-images/004e346c-a30f-4136-920d-b30d53e9ab10/_result.png",
  zoe: "https://image.qwenlm.ai/generated-images/68030335-7d37-4d0c-8e1a-6941c25d0273/_result.png",
  teo: "https://image.qwenlm.ai/generated-images/f396bd76-3bc5-490b-bc92-c08990c4598c/_result.png",
  rocco: "https://image.qwenlm.ai/generated-images/316ec49c-99bf-470c-bf05-aeb6ebc966ad/_result.png",
  kira: "https://image.qwenlm.ai/generated-images/fa65acdf-6e3f-412e-889b-92803bf036bd/_result.png",
  luna: "https://image.qwenlm.ai/generated-images/573f61f2-f71a-4109-8824-de153c7b6a6f/_result.png",
  milo: "https://image.qwenlm.ai/generated-images/ef2ce583-0758-49bb-a893-d377ebbe4fb1/_result.png",
  birba: "https://image.qwenlm.ai/generated-images/678ad8d7-bb09-47af-b672-531b40cb1235/_result.png",
};

export interface Vaccine { name: string; date: string }
export interface Dog {
  id: string; name: string; breed: string; age: string; sex: string; size: string;
  energy: number; style: string; temperament: string; tone: Tone; photo: string;
  healthVerified: boolean; microchip: string; vaccines: Vaccine[]; notes: string;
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
  photo?: string; likes: number; liked?: boolean; comments: number; time: string; group?: string;
  event?: { id: string; title: string; when: string; going: number };
}
export interface Group { id: string; name: string; members: number; joined?: boolean; tone: Tone }
export interface Mission { id: string; title: string; desc: string; goal: number; zampe: number; prog: number; claimed?: boolean; tone: Tone }
export interface Badge { id: string; name: string; desc: string; earned: boolean; tone: Tone }
export interface Notif { id: string; text: string; time: string; tab: Tab; read?: boolean }

/* ---------- utente demo ---------- */
export const ME = {
  name: "Martina R.", age: 34, city: "Milano · zona Isola", verified: true,
  patente: "Patente di branco valida fino a 03/2027", zampeIniziali: 340,
};

export const MY_DOGS: Dog[] = [
  {
    id: "fido", name: "Fido", breed: "Golden Retriever", age: "3 anni", sex: "Maschio", size: "Grande",
    energy: 5, style: "Rincorsa & riporto", temperament: "Socievole", tone: "lime", photo: IMG.fido,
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
    energy: 2, style: "Fiuto & passeggiate lente", temperament: "Timida", tone: "sage", photo: IMG.nina,
    healthVerified: true, microchip: "3802600091·4452",
    vaccines: [
      { name: "Rabbia", date: "28/11/2025" },
      { name: "Cimurro (DHPPi)", date: "28/11/2025" },
    ],
    notes: "Preferisce incontri 1-a-1 e cani pazienti.",
  },
];

const dog = (
  id: string, name: string, breed: string, age: string, sex: string, size: string,
  energy: number, style: string, temperament: string, tone: Tone, photo: string,
): Dog => ({
  id, name, breed, age, sex, size, energy, style, temperament, tone, photo,
  healthVerified: false, microchip: "—", vaccines: [], notes: "",
});

export const SUGGESTIONS: Suggestion[] = [
  {
    id: "s-zoe", forDog: "fido",
    dog: dog("zoe", "Zoe", "Boxer", "3 anni", "Femmina", "Grande", 5, "Lotta & rincorsa", "Socievole", "flame", IMG.zoe),
    owner: { name: "Chiara B.", rating: 4.9, reviews: 41, verified: true, tag: "Genitore urbano" },
    score: 92, distance: "1,2 km",
    reasons: ["Stessa classe di energia (5/5)", "Taglia grande compatibile", "Stili di gioco complementari"],
    slots: ["Oggi · 19:00", "Domani · 08:30", "Sabato · 16:30"],
  },
  {
    id: "s-teo", forDog: "fido",
    dog: dog("teo", "Teo", "Golden Retriever", "2 anni", "Maschio", "Grande", 4, "Riporto", "Socievole", "amber", IMG.teo),
    owner: { name: "Anna G.", rating: 4.7, reviews: 23, verified: true, tag: "Neofita del cucciolo" },
    score: 88, distance: "0,8 km",
    reasons: ["Re-match: ultimo incontro 4★", "Stessa fascia oraria serale", "Razza e taglia affini"],
    slots: ["Domani · 18:30", "Giovedì · 18:00", "Domenica · 10:00"],
  },
  {
    id: "s-rocco", forDog: "fido",
    dog: dog("rocco", "Rocco", "Setter Inglese", "4 anni", "Maschio", "Grande", 4, "Fiuto & rincorsa", "Selettivo", "moss", IMG.rocco),
    owner: { name: "Marco T.", rating: 4.8, reviews: 35, verified: true, tag: "Sportivo canicross" },
    score: 84, distance: "2,1 km",
    reasons: ["Energia alta compatibile", "Luogo preferito: Parco delle Cave", "Doppio rating ≥ 4,7"],
    slots: ["Sabato · 09:00", "Domenica · 09:30", "Lunedì · 18:30"],
  },
  {
    id: "s-kira", forDog: "fido",
    dog: dog("kira", "Kira", "Border Collie", "2 anni", "Femmina", "Media", 5, "Rincorsa", "Socievole", "sky", IMG.kira),
    owner: { name: "Elena P.", rating: 4.6, reviews: 18, verified: false, tag: "Genitore urbano" },
    score: 79, distance: "3,4 km",
    reasons: ["Energia 5/5", "Gioco di rincorsa affine", "Disponibile nei feriali sera"],
    slots: ["Giovedì · 19:30", "Venerdì · 18:00", "Sabato · 18:30"],
  },
  {
    id: "s-luna", forDog: "nina",
    dog: dog("luna", "Luna", "Levriero", "5 anni", "Femmina", "Grande", 2, "Passeggiate tranquille", "Timida", "sage", IMG.luna),
    owner: { name: "Paolo F.", rating: 5.0, reviews: 29, verified: true, tag: "Rescue esperto" },
    score: 90, distance: "1,6 km",
    reasons: ["Entrambe timide: formato «parallelo»", "Energia bassa compatibile (2/5)", "Proprietario con doppio rating 5,0"],
    slots: ["Domani · 17:00", "Sabato · 11:00", "Domenica · 17:30"],
  },
  {
    id: "s-birba", forDog: "nina",
    dog: dog("birba", "Birba", "Beagle", "8 anni", "Maschio", "Media", 2, "Fiuto", "Tranquillo", "amber", IMG.birba),
    owner: { name: "Luca M.", rating: 4.8, reviews: 52, verified: true, tag: "Comunità Beagle" },
    score: 83, distance: "2,8 km",
    reasons: ["Re-match: incontro della scorsa settimana 5★", "Senior paziente con cani timidi", "Stile di gioco a fiuto condiviso"],
    slots: ["Venerdì · 16:30", "Sabato · 10:30", "Domenica · 16:00"],
  },
  {
    id: "s-sandy", forDog: "nina",
    dog: dog("sandy", "Sandy", "Labrador", "7 anni", "Femmina", "Grande", 2, "Passeggiate", "Socievole ma calma", "moss", IMG.max),
    owner: { name: "Giulia R.", rating: 4.7, reviews: 31, verified: true, tag: "Genitore urbano" },
    score: 78, distance: "4,0 km",
    reasons: ["Cane adulto equilibrato", "Energia compatibile (2/5)", "Luogo tranquillo: Parco Nord"],
    slots: ["Sabato · 15:00", "Domenica · 15:30", "Lunedì · 17:00"],
  },
];

export const CERTIFIED_PLACE: Place = { name: "Parco delle Cave", tags: ["Recintato", "Acqua", "Illuminato"], certified: true };

export const INITIAL_MEETINGS: Meeting[] = [
  {
    id: "m-today", myDogId: "fido",
    dog: dog("max", "Max", "Labrador", "4 anni", "Maschio", "Grande", 5, "Lotta & rincorsa", "Socievole", "amber", IMG.max),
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
    dog: dog("milo", "Milo", "Beagle", "2 anni", "Maschio", "Media", 4, "Fiuto & rincorsa", "Socievole", "flame", IMG.milo),
    owner: { name: "Luca M.", rating: 4.8, reviews: 52, verified: true, tag: "Comunità Beagle" },
    place: { name: "Giardini Montanelli", tags: ["Area cani ampia", "Fontanella"], certified: true },
    dateLabel: "Sabato", time: "10:00", status: "confirmed",
    chat: [{ id: "c4", from: "them", text: "Milo ha già il guinzaglio pronto. A sabato!", time: "09:40" }],
  },
  {
    id: "m-past1", myDogId: "nina",
    dog: dog("birba2", "Birba", "Beagle", "8 anni", "Maschio", "Media", 2, "Fiuto", "Tranquillo", "amber", IMG.birba),
    owner: { name: "Luca M.", rating: 4.8, reviews: 52, verified: true, tag: "Comunità Beagle" },
    place: { name: "Giardino delle Culture", tags: ["Recintato", "Tranquillo"], certified: true },
    dateLabel: "Settimana scorsa", time: "16:00", status: "done", past: true, rated: true, ratingOwner: 5, ratingDog: 4, chat: [],
  },
  {
    id: "m-past2", myDogId: "nina",
    dog: dog("luna2", "Luna", "Levriero", "5 anni", "Femmina", "Grande", 2, "Passeggiate tranquille", "Timida", "sage", IMG.luna),
    owner: { name: "Paolo F.", rating: 5.0, reviews: 29, verified: true, tag: "Rescue esperto" },
    place: { name: "Parco Nord", tags: ["Ombra", "Sentieri"], certified: true },
    dateLabel: "3 giorni fa", time: "17:30", status: "done", past: true, rated: true, ratingOwner: 5, ratingDog: 5, chat: [],
  },
];

export const POSTS: Post[] = [
  {
    id: "p1", author: "Davide L.", dog: "Max · Labrador", tone: "amber", photo: IMG.max,
    text: "Sessione di riporto al tramonto. Il Parco delle Cave si conferma il nostro posto del cuore: recintato, illuminato e con l'acqua sempre disponibile.",
    place: "Parco delle Cave", likes: 48, comments: 7, time: "2 h",
  },
  {
    id: "p2", author: "Luca M.", dog: "Milo · Beagle", tone: "flame", photo: IMG.milo, group: "Beagle Lovers Milano",
    text: "Il raduno di domenica è confermato! Portate ciotola e guinzaglio lungo. La camminata al fiume è livello facile, adatta anche ai cuccioli.",
    likes: 92, comments: 21, time: "5 h",
    event: { id: "e1", title: "Camminata al fiume · Beagle & friends", when: "Domenica · 09:30", going: 14 },
  },
  {
    id: "p3", author: "Paolo F.", dog: "Luna · Levriero", tone: "sage", photo: IMG.luna,
    text: "Consiglio per i cani timidi: la passeggiata parallela funziona. Luna oggi ha camminato a 2 metri da un altro cane senza stress. Piccole vittorie.",
    place: "Parco Nord", likes: 117, comments: 15, time: "8 h",
  },
  {
    id: "p4", author: "Anna G.", dog: "Teo · Golden", tone: "moss", photo: IMG.teo, group: "Golden Club Italia",
    text: "Primo incontro dopo l'onboarding: checklist del benessere completata, 40 minuti di gioco e due cani stanchi e felici. Grazie a chi ha suggerito il formato 1-a-1.",
    place: "Giardini Montanelli", likes: 63, comments: 9, time: "1 g",
  },
];

export const GROUPS: Group[] = [
  { id: "g1", name: "Beagle Lovers Milano", members: 148, joined: true, tone: "flame" },
  { id: "g2", name: "Golden Club Italia", members: 86, tone: "amber" },
  { id: "g3", name: "Cuccioli Milano", members: 210, tone: "lime" },
  { id: "g4", name: "Trekking a 4 zampe", members: 64, joined: true, tone: "sky" },
];

export const MISSIONS: Mission[] = [
  { id: "m1", title: "Incontra 2 nuovi compagni", desc: "Completa 2 incontri con check-in questa settimana.", goal: 2, zampe: 100, prog: 1, tone: "lime" },
  { id: "m2", title: "Voci di branco", desc: "Lascia 3 feedback post-incontro entro domenica.", goal: 3, zampe: 60, prog: 2, tone: "amber" },
  { id: "m3", title: "Esplora un nuovo parco", desc: "Fai check-in in un luogo dove non sei mai stata.", goal: 1, zampe: 40, prog: 0, tone: "sky" },
];

export const BADGES: Badge[] = [
  { id: "b1", name: "Primo Incontro", desc: "Il primo check-in completato", earned: true, tone: "lime" },
  { id: "b2", name: "Esploratore", desc: "5 parchi certificati visitati", earned: true, tone: "amber" },
  { id: "b3", name: "Branco Fedele", desc: "4 incontri con lo stesso compagno", earned: true, tone: "moss" },
  { id: "b4", name: "Custode del Benessere", desc: "10 checklist delle 5 libertà completate", earned: false, tone: "flame" },
  { id: "b5", name: "Alfa del Quartiere", desc: "Top 10 della classifica di zona", earned: false, tone: "sky" },
  { id: "b6", name: "Zampa d'Oro", desc: "50 incontri riusciti complessivi", earned: false, tone: "sage" },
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
