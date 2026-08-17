export const DOC_META = {
  codice: "PC-PRD-2026-002",
  versione: "2.0 — Moonshot",
  stato: "Approvato",
  data: "12 Febbraio 2026",
  autore: "Direzione Prodotto · PM Senior & Systems Design",
  classificazione: "Riservato — Uso interno",
  programma: "Moonshot «Branco Alfa»",
  lettura: "~14 min · 2.900+ parole",
  sezioni: 10,
  requisiti: 42,
};

export const MARQUEE = [
  "MATCHING IA COMPORTAMENTALE",
  "GDPR BY DESIGN",
  "BENESSERE ANIMALE · 5 LIBERTÀ",
  "GAMIFICATION MOONSHOT",
  "INCONTRI SICURI E CERTIFICATI",
  "COMMUNITY DI BRANCO",
  "ETSI EN 303 645",
  "ZERO-VIOLATION COMPLIANCE",
];

export const NAV_SECTIONS = [
  { id: "sommario", num: "01", label: "Sommario Esecutivo" },
  { id: "visione", num: "02", label: "Visione & Obiettivi" },
  { id: "audience", num: "03", label: "Target Audience" },
  { id: "funzionali", num: "04", label: "Requisiti Funzionali" },
  { id: "nonfunzionali", num: "05", label: "Requisiti Non Funzionali" },
  { id: "casiuso", num: "06", label: "Casi d'Uso Chiave" },
  { id: "architettura", num: "07", label: "Architettura di Alto Livello" },
  { id: "iterazione", num: "08", label: "Flessibilità & Iterazione" },
  { id: "kpi", num: "09", label: "Successo & KPI" },
  { id: "roadmap", num: "10", label: "Roadmap Potenziale" },
] as const;

/* ================= 01 · SOMMARIO ESECUTIVO ================= */
export const EXEC_SUMMARY = {
  paragraphs: [
    "PawConnect è una piattaforma mobile-first che mette in relazione cani e proprietari per alleviare la solitudine dei cani urbani e facilitare incontri di gioco sicuri, controllati e misurabili. Il contesto è chiaro: in Europa vivono oltre 90 milioni di cani domestici e una quota crescente — complice lo smart working ibrido e le città sempre più verticali — trascorre più di sei ore al giorno da sola, con effetti documentati su ansia, comportamenti distruttivi e benessere complessivo.",
    "La soluzione proposta supera deliberatamente la logica del semplice MVP. PawConnect combina un motore di matching comportamentale guidato da intelligenza artificiale — che incrocia il profilo etologico del cane con le preferenze logistiche del proprietario — un sistema di pianificazione degli incontri ancorato a luoghi sicuri certificati, una community tematica e un impianto di gamification pensato per sostenere l'abitudine nel tempo.",
    "Due pilastri distinguono il programma a livello europeo: la conformità by design al GDPR (consenso granulare per campo, diritti di accesso e oblio self-service, data residency UE) e un Welfare Engine che traduce i principi delle 5 libertà del benessere animale in regole operative: checklist pre-incontro, blocco dei match in presenza di flag medici, monitoraggio IA dei pattern di rischio e moderazione umana con SLA di 24 ore.",
  ],
  highlights: [
    { k: "90 mln", v: "cani domestici in UE: il bacino di domanda servito dalla piattaforma." },
    { k: "6+ ore", v: "di solitudine giornaliera media nei cani urbani: il problema che misuriamo e riduciamo." },
    { k: "5 mercati", v: "al lancio (IT, DE, FR, ES, NL) con data residency europea by construction." },
    { k: "42 requisiti", v: "tracciati fra funzionali e non funzionali, con priorità P0–P2 e criteri verificabili." },
  ],
};

/* ================= 02 · VISIONE & OBIETTIVI ================= */
export const VISION = {
  quote:
    "Un'Europa in cui nessun cane debba passare la giornata da solo: PawConnect trasforma ogni quartiere in un branco accessibile, sicuro e misurabile.",
  paragraphs: [
    "La visione di lungo periodo posiziona PawConnect non come un social network per animali, ma come infrastruttura sociale per il benessere canino: lo strato digitale attraverso cui le città europee organizzano la socializzazione dei propri cani, con la stessa naturalezza con cui oggi organizzano la mobilità o la raccolta differenziata.",
    "Tre conseguenze strategiche discendono da questa visione. Primo: il matching non ottimizza l'engagement ma la qualità dell'incontro, perché un incontro riuscito è l'unità atomica del valore. Secondo: il dato comportamentale aggregato e anonimizzato diventa un bene di ricerca etologica — condiviso solo con consenso esplicito — a beneficio di veterinari, educatori e amministrazioni pubbliche. Terzo: lo standard di sicurezza PawConnect (luoghi certificati, doppio rating, Welfare Engine) aspira a diventare il riferimento de facto per le normative nazionali sul benessere animale negli spazi urbani.",
  ],
  objectives: [
    {
      group: "Obiettivi di Business",
      color: "flame",
      items: [
        "B1 · 500.000 proprietari registrati entro 24 mesi nei 5 mercati di lancio (IT, DE, FR, ES, NL).",
        "B2 · Rapporto MAU/registrati ≥ 35% a partire dal mese 12, come indicatore di valore ricorrente.",
        "B3 · Conversione al tier Premium ≥ 4% entro il mese 18 e 25 partner attivi nel programma rewards.",
        "B4 · Payback del CAC inferiore a 9 mesi per coorte di acquisizione.",
      ],
    },
    {
      group: "Obiettivi Utente",
      color: "amber",
      items: [
        "U1 · ≥ 80% dei match suggeriti valutati «compatibili» dagli utenti entro 90 giorni dall'abbinamento.",
        "U2 · Valutazione media degli incontri ≥ 4,5 su 5 nel doppio rating proprietario + cane.",
        "U3 · Riduzione del 40% della solitudine percepita del cane (survey validata) dopo 8 settimane di uso attivo.",
        "U4 · 90% degli incontri svolti in luoghi certificati PawConnect, con check-in geolocalizzato.",
      ],
    },
    {
      group: "Obiettivi Tecnologici",
      color: "moss",
      items: [
        "T1 · Accuratezza del matching IA ≥ 85%, misurata sul feedback post-incontro aggregato.",
        "T2 · Latenza API p95 < 300 ms e disponibilità di servizio ≥ 99,9% su base trimestrale.",
        "T3 · Riaddestramento settimanale dei modelli con monitoraggio continuo del drift e fairness audit trimestrali.",
        "T4 · Zero violazioni dati notificate; DPIA completa prima del lancio e audit indipendenti annuali.",
      ],
    },
  ],
};

/* ================= 03 · TARGET AUDIENCE ================= */
export const AUDIENCE = {
  ownerIntro:
    "Il lato umano della piattaforma è segmentato in quattro archetipi, ciascuno con bisogni, pain point e comportamenti d'uso distinti. La progettazione dei flussi (onboarding, matching, gamification) è derivata direttamente da queste quattro lenti.",
  ownerSegments: [
    {
      name: "Genitore di cane urbano",
      age: "28–45 anni",
      desc: "Vive in metropolitana, lavora in modalità ibrida e prova un senso di colpa concreto per le ore di solitudine del cane. Cerca compagnia affidabile più che semplice svago.",
      pains: "Non sa con chi far giocare il cane in sicurezza; diffida dei gruppi social improvvisati.",
    },
    {
      name: "Neofita del cucciolo",
      age: "22–35 anni",
      desc: "Al primo cane, spesso adottato o preso durante un cambio di vita. Ha bisogno di guida sulla socializzazione corretta nelle finestre sensibili dello sviluppo.",
      pains: "Teme di «sbagliare» le prime esperienze sociali del cucciolo; cerca partner equilibrati e pazienti.",
    },
    {
      name: "Socializzatore esperto",
      age: "35–60 anni",
      desc: "Proprietari di cani timidi, selettivi o reattivi, oppure sportivi di agility e canicross. Sanno esattamente quale compatibilità serve e pretendono filtri fini.",
      pains: "Trovare partner con temperamenti specifici; evitare incontri casuali controproducenti.",
    },
    {
      name: "Comunità & allevatori etici",
      age: "trasversale",
      desc: "Gruppi di razza, rescue, allevatori orientati al benessere. Usano PawConnect come strumento organizzativo per raduni, eventi e percorsi di socializzazione strutturati.",
      pains: "Gestire RSVP, capienze e luoghi idonei per eventi di 15–30 cani senza strumenti dedicati.",
    },
  ],
  dogIntro:
    "Il cane non è un accessorio del profilo proprietario: è un attore del prodotto con un proprio vettore di caratteristiche. Queste dimensioni alimentano direttamente il feature vector del matching IA e le regole del Welfare Engine.",
  dogDimensions: [
    { dim: "Età", detail: "Cucciolo (2–12 mesi) · Giovane · Adulto · Senior — con regole dedicate per le finestre di socializzazione sensibili." },
    { dim: "Taglia", detail: "Toy → Giant, usata come vincolo duro di sicurezza negli abbinamenti di gioco fisico." },
    { dim: "Energia", detail: "Scala 1–5 auto-dichiarata e validata dal comportamento negli incontri; è il primo predittore di compatibilità." },
    { dim: "Temperamento", detail: "Socievole · Timido · Selettivo · Reattivo: determina formato dell'incontro (libero, parallelo, guinzaglio)." },
    { dim: "Stile di gioco", detail: "Rincorsa · Lotta · Fiuto · Riporto: l'allineamento di stile riduce i conflitti di comunicazione fra cani." },
    { dim: "Stato sanitario", detail: "Vaccini, allergie, sterilizzazione, flag medici attivi: visibili solo alle parti coinvolte, mai pubblici." },
  ],
  personas: [
    {
      owner: "Martina, 34",
      dog: "Fido · Golden Retriever, 3 anni",
      tag: "Genitore urbano",
      energy: 5,
      quote: "Fido ha bisogno di sfogarsi ogni sera. Io ho bisogno di sapere con chi.",
      need: "Match serali ricorrenti entro 2 km, cani di taglia ed energia equivalenti.",
      use: "Suggerimenti proattivi «Compagni ideali» + branco fisso settimanale.",
    },
    {
      owner: "Davide, 41",
      dog: "Max · Labrador, 4 anni",
      tag: "Socializzatore esperto",
      energy: 5,
      quote: "Max gioca duro ma corretto. Cerco compagni che parlino la sua lingua.",
      need: "Filtri su stile di gioco «lotta/rincorsa» e doppio rating alto.",
      use: "Compatibility Score con motivazioni interpretabili per scegliere i match.",
    },
    {
      owner: "Luca, 29",
      dog: "Milo · Beagle, 2 anni",
      tag: "Comunità",
      energy: 4,
      quote: "Un beagle da solo è triste. Venti beagle insieme sono un evento.",
      need: "Strumenti per organizzare raduni di gruppo con RSVP e luogo certificato.",
      use: "Gruppo «Beagle Lovers Milano», eventi pubblici e check-in di gruppo.",
    },
    {
      owner: "Sara, 45",
      dog: "Nina · Meticcia, 6 anni",
      tag: "Neofita del rescue",
      energy: 2,
      quote: "Nina è timida: ha bisogno di incontri graduali, non di caos.",
      need: "Incontri 1-a-1 in luoghi tranquilli, con proprietari valutati e pazienti.",
      use: "Welfare Engine con formato «passeggiata parallela» e checklist pre-incontro.",
    },
  ],
};
