export type Priority = "P0" | "P1" | "P2";
export type Req = { id: string; p: Priority; title: string; detail: string };
export type ReqArea = {
  id: string;
  code: string;
  title: string;
  tagline: string;
  icon: "profile" | "brain" | "calendar" | "chat" | "shield" | "trophy";
  reqs: Req[];
};

/* ================= 04 · REQUISITI FUNZIONALI ================= */
export const FUNCTIONAL_AREAS: ReqArea[] = [
  {
    id: "profili",
    code: "FR-P",
    title: "Gestione Profili",
    tagline: "Proprietario verificato, cane come attore primario del prodotto.",
    icon: "profile",
    reqs: [
      { id: "FR-P01", p: "P0", title: "Registrazione & verifica identità", detail: "Account via email, Apple o Google; verifica identità opzionale (documento o SPID/eIDAS) che rilascia il badge «Profilo verificato», requisito per organizzare eventi pubblici." },
      { id: "FR-P02", p: "P0", title: "Profilo cane multi-dimensionale", detail: "Razza/meticcio, data di nascita, sesso, taglia, energia 1–5, temperamento, stile di gioco, microchip, fino a 12 foto/video. Ogni campo contribuisce al vettore di matching." },
      { id: "FR-P03", p: "P0", title: "Cartella sanitaria privata", detail: "Vaccini con promemoria scadenze, allergie, condizioni croniche, sterilizzazione. Validazione opzionale da veterinario partner → badge «Salute verificata». Mai visibile al pubblico." },
      { id: "FR-P04", p: "P1", title: "Account multi-cane", detail: "Fino a 6 profili cane per proprietario, con switch rapido del contesto: feed, match e notifiche si adattano al cane attivo." },
      { id: "FR-P05", p: "P0", title: "Centro privacy granulare", detail: "Visibilità configurabile per singolo campo. Posizione sempre approssimata (raggio, mai indirizzo); stato sanitario condivisibile solo con controparti di incontri accettati." },
      { id: "FR-P06", p: "P1", title: "Portabilità dei dati", detail: "Export completo in JSON e PDF (art. 20 GDPR) e cancellazione self-service con conferma a doppio fattore." },
    ],
  },
  {
    id: "matching",
    code: "FR-M",
    title: "Matching Intelligente (IA)",
    tagline: "Il cuore Moonshot: un motore che apprende da ogni incontro.",
    icon: "brain",
    reqs: [
      { id: "FR-M01", p: "P0", title: "Motore di matching ibrido", detail: "Combina content-based sul vettore etologico del cane, collaborative filtering sui comportamenti dei proprietari e vincoli logistici (orari, distanza, attività preferita, meteo, luogo)." },
      { id: "FR-M02", p: "P0", title: "Apprendimento continuo", detail: "Il modello si riaddestra su feedback espliciti (rating 1–5★) e segnali impliciti: durata effettiva via check-in, tasso di re-match, sentiment anonimizzato della chat di organizzazione." },
      { id: "FR-M03", p: "P1", title: "Filtri avanzati", detail: "Raggio 1–50 km, classe energetica, compatibilità di taglia, livello di socializzazione, fascia oraria, stile di gioco, badge di verifica. I vincoli di sicurezza non sono mai disattivabili." },
      { id: "FR-M04", p: "P1", title: "Suggerimenti proattivi", detail: "Ogni lunedì: 3 «Compagni ideali» per cane attivo + 1 attività consigliata (es. «passeggiata al fiume, livello facile»), calcolati su storico e stagionalità." },
      { id: "FR-M05", p: "P2", title: "Match spiegabile", detail: "Ogni abbinamento mostra 3 motivazioni interpretabili («stessa fascia di energia», «taglia compatibile», «entrambi giocano a rincorsa») — requisito di trasparenza in ottica AI Act." },
      { id: "FR-M06", p: "P2", title: "Compatibility Score", detail: "Punteggio 0–100 con intervallo di confidenza; sotto soglia 55 il match non è proposto ma resta raggiungibile via filtri manuali." },
    ],
  },
  {
    id: "incontri",
    code: "FR-I",
    title: "Pianificazione Incontri",
    tagline: "Dal match alla zampa: logistica, chat e check-in misurabili.",
    icon: "calendar",
    reqs: [
      { id: "FR-I01", p: "P0", title: "Proposta strutturata", detail: "Richiesta di incontro con 3 slot orari alternativi; la controparte accetta, rifiuta o riprogramma. Decadenza automatica dopo 48 h senza risposta, senza penalità sociali." },
      { id: "FR-I02", p: "P0", title: "Chat privata moderata", detail: "Chat 1-a-1 e di gruppo con moderazione automatica (insulti, richieste di dati sensibili, link sospetti), condivisione media e recap di sicurezza pre-incontro." },
      { id: "FR-I03", p: "P0", title: "Notifiche & promemoria", detail: "Promemoria a 24 h e 2 h, notifiche di modifica luogo/orario, politica di correttezza per annullamenti tardivi ripetuti (limite 3/mese prima di cooldown)." },
      { id: "FR-I04", p: "P1", title: "Mappa dei luoghi sicuri", detail: "Aree cani recintate, parchi con fontanelle e illuminazione, spiagge pet-friendly. Ogni luogo ha scheda di certificazione (recinzione, ombra, acqua, affluenza) e candidatura community verificata." },
      { id: "FR-I05", p: "P1", title: "Check-in / check-out", detail: "Geolocalizzato con tolleranza 100 m e offuscamento del punto esatto. La durata reale alimenta l'IA e sblocca i punti gamification; senza doppio check-in l'incontro non è «riuscito»." },
      { id: "FR-I06", p: "P2", title: "Branco fisso", detail: "Slot ricorrenti settimanali con lo stesso gruppo di 3–8 cani compatibili: la routine riduce l'ansia nei cani timidi e aumenta la retention dei proprietari." },
    ],
  },
  {
    id: "social",
    code: "FR-S",
    title: "Social & Community",
    tagline: "Il branco digitale: feed, gruppi e forum moderati.",
    icon: "chat",
    reqs: [
      { id: "FR-S01", p: "P1", title: "Feed attività", detail: "Post di foto e video legati agli incontri, con toggle esplicito tra ordine algoritmico e cronologico — scelta di design contro le dark pattern di engagement." },
      { id: "FR-S02", p: "P1", title: "Relazioni", detail: "Follow fra proprietari e «amicizie di zampa» fra cani: le amicizie confermate migliorano il peso dei re-match suggeriti." },
      { id: "FR-S03", p: "P1", title: "Gruppi tematici", detail: "Per razza, quartiere o attività (trekking, agility, cuccioli). Ruoli di admin e moderatore, regole di gruppo visibili, iscrizione con approvazione opzionale." },
      { id: "FR-S04", p: "P2", title: "Forum dei consigli", detail: "Sezioni tematiche con risposte validate da educatori cinofili e veterinari partner; le risposte «verificate» sono etichettate e mai equiparate a parere medico." },
      { id: "FR-S05", p: "P2", title: "Eventi pubblici", detail: "Raduni con RSVP, capienza massima per tutela del benessere, lista d'attesa e luogo certificato obbligatorio; riservati a profili verificati." },
    ],
  },
  {
    id: "sicurezza",
    code: "FR-X",
    title: "Sicurezza & Benessere",
    tagline: "Il Welfare Engine: le 5 libertà come regole di prodotto.",
    icon: "shield",
    reqs: [
      { id: "FR-X01", p: "P0", title: "Doppio rating post-incontro", detail: "Valutazione separata di proprietario e cane, con tag predefiniti («gioco rispettoso», «gestione guinzaglio», «pause adeguate»). Testo libero solo con moderazione automatica + umana." },
      { id: "FR-X02", p: "P0", title: "Segnalazione in 3 tocchi", detail: "Categorie strutturate (aggressività non gestita, dati falsi, luogo non sicuro, condotte inappropriate), evidenze allegate, SLA di triage 24 h ed escalation umana obbligatoria per i casi gravi." },
      { id: "FR-X03", p: "P0", title: "Welfare Engine", detail: "Checklist pre-incontro ispirata alle 5 libertà (acqua, pause, segnali di stress, temperatura); blocco automatico dei match per cani con flag medico attivo o sotto i 4 mesi non vaccinati." },
      { id: "FR-X04", p: "P1", title: "Directory professionisti", detail: "Veterinari ed educatori cinofili certificati, geolocalizzati e prenotabili; consulto rapido post-incontro per i casi segnalati come «difficili»." },
      { id: "FR-X05", p: "P1", title: "Monitoraggio IA del rischio", detail: "Rilevamento pattern ricorrenti (segnalazioni ripetute, check-in anomali, chat tossica) con azioni graduate: warning educativo → limitazione visibilità → sospensione → rimozione, sempre con revisione umana." },
      { id: "FR-X06", p: "P0", title: "Patente di branco", detail: "Onboarding obbligatorio sulle linee guida di incontro sicuro con quiz finale (soglia 80%): prerequisito per il primo incontro, refresh annuale." },
    ],
  },
  {
    id: "gamification",
    code: "FR-G",
    title: "Gamification Moonshot",
    tagline: "Zampe, missioni e classifiche: l'abitudine che fa bene al cane.",
    icon: "trophy",
    reqs: [
      { id: "FR-G01", p: "P1", title: "Economia delle «Zampe»", detail: "Incontro completato +50, feedback lasciato +10, contributo utile in community +15, missione completata +100. Le Zampe non sono mai acquistabili: si guadagnano col comportamento reale." },
      { id: "FR-G02", p: "P1", title: "Badge & livelli", detail: "Progressione in 10 livelli da «Cucciolo Esploratore» ad «Alfa del Branco», con badge collezionabili per razza, quartiere e missioni speciali; il livello sbloca privilegi reali (eventi, beta features)." },
      { id: "FR-G03", p: "P1", title: "Missioni & sfide", detail: "Missioni settimanali e mensili calibrate sul profilo («esplora 5 nuovi parchi», «incontra 3 razze diverse», «primo incontro senior»), con difficoltà adattiva per non frustrare i neofiti." },
      { id: "FR-G04", p: "P2", title: "Classifiche di quartiere", detail: "Opt-in, mensili, basate solo su attività di benessere (incontri, missioni, check-in): mai su dati sensibili, mai globali per evitare derive competitive tossiche." },
      { id: "FR-G05", p: "P2", title: "Reward partner", detail: "Marketplace premi con sconti reali: pet store, toelettatura, assicurazioni, veterinari partner. Obiettivo B3: 25 partner attivi entro il mese 18." },
      { id: "FR-G06", p: "P2", title: "Stagioni a tema", detail: "Eventi stagionali a punti doppi («Estate al Parco», «Zampe nella Neve») che sincronizzano community, missioni e reward in narrative trimestrali." },
    ],
  },
];

/* ================= 05 · REQUISITI NON FUNZIONALI ================= */
export type Nfr = { id: string; title: string; metrics: string[] };
export const NFR_GROUPS: { code: string; title: string; icon: "gauge" | "layers" | "shield" | "eye" | "doc" | "loop"; items: Nfr[] }[] = [
  {
    code: "5.1",
    title: "Performance",
    icon: "gauge",
    items: [
      { id: "NFR-01", title: "Latenza API", metrics: ["p95 < 300 ms", "p99 < 800 ms", "feed primo render < 1,5 s"] },
      { id: "NFR-02", title: "Calcolo matching", metrics: ["suggerimenti real-time < 2 s", "ri-scoring batch notturno", "100k utenti concorrenti per regione"] },
    ],
  },
  {
    code: "5.2",
    title: "Scalabilità",
    icon: "layers",
    items: [
      { id: "NFR-03", title: "Architettura cloud-native", metrics: ["multi-regione UE", "autoscaling per servizio", "5 mln di profili senza riprogettazione"] },
      { id: "NFR-04", title: "Dati", metrics: ["vector DB separato per gli embedding", "data lake anonimizzato", "replica cross-regione con RPO < 5 min"] },
    ],
  },
  {
    code: "5.3",
    title: "Sicurezza",
    icon: "shield",
    items: [
      { id: "NFR-05", title: "Protezione dei dati", metrics: ["AES-256 at rest · TLS 1.3 in transit", "OAuth 2.0 / OIDC · MFA opzionale", "pseudonimizzazione e minimizzazione by default"] },
      { id: "NFR-06", title: "Assurance", metrics: ["penetration test semestrali", "bug bounty program", "ETSI EN 303 645 per i wearable connessi (Fase 3)"] },
    ],
  },
  {
    code: "5.4",
    title: "Usabilità & Accessibilità",
    icon: "eye",
    items: [
      { id: "NFR-07", title: "Esperienza", metrics: ["onboarding < 5 minuti", "WCAG 2.2 AA", "test con utenti 18–75 anni", "SUS ≥ 80 · NPS ≥ 55"] },
    ],
  },
  {
    code: "5.5",
    title: "Conformità GDPR & Benessere Animale",
    icon: "doc",
    items: [
      { id: "NFR-08", title: "Privacy by design", metrics: ["base giuridica mappata per ogni dato", "consenso granulare per campo, revocabile in 1 tocco", "data residency esclusivamente UE"] },
      { id: "NFR-09", title: "Diritti degli interessati", metrics: ["accesso, rettifica, oblio, portabilità (artt. 15–21)", "DSAR self-service evase ≤ 30 gg nel 100% dei casi", "registro dei consensi immutabile e verificabile"] },
      { id: "NFR-10", title: "Benessere animale", metrics: ["5 libertà integrate nelle regole di prodotto", "comitato etico veterinario indipendente", "audit annuali e cooperazione con le autorità competenti"] },
    ],
  },
  {
    code: "5.6",
    title: "Manutenibilità & Supporto",
    icon: "loop",
    items: [
      { id: "NFR-11", title: "Operatività", metrics: ["IaC + CI/CD con feature flags", "osservabilità completa (metriche, log, tracce)", "SLO con error budget e on-call 24/7"] },
      { id: "NFR-12", title: "Assistenza", metrics: ["supporto multilingue (5 lingue al lancio)", "SLA prima risposta < 24 h", "help center con guide di benessere"] },
    ],
  },
];

/* ================= 06 · CASI D'USO ================= */
export const USE_CASES = [
  {
    code: "UC-01",
    title: "Trovare un compagno di gioco compatibile",
    actor: "Martina & Fido (Golden Retriever, 3 anni, energia 5/5)",
    scenario: "Martina vuole trovare per Fido un compagno di taglia ed energia equivalenti per il parco vicino, nelle sere feriali.",
    steps: [
      "Martina aggiorna il profilo di Fido: energia 5, stile «rincorsa», slot serali 18–20, raggio 2 km.",
      "L'IA propone «Max» (Labrador, 4 anni) con Compatibility Score 92 e tre motivazioni interpretabili.",
      "Martina consulta il profilo di Max e del proprietario Davide: badge verificato, doppio rating 4,8.",
      "Invia una proposta con 3 slot; Davide accetta il giovedì alle 18:30 e la chat si sblocca.",
      "L'app suggerisce il Parco delle Cave (certificato: recintato, acqua, illuminato) e invia i promemoria.",
      "Check-in di entrambi, incontro di 75 minuti, check-out e doppia valutazione 5★ con tag «gioco rispettoso».",
      "Il motore registra il pattern vincente (taglia+energia+stile) e lo riutilizza per i prossimi suggerimenti.",
    ],
  },
  {
    code: "UC-02",
    title: "Organizzare un evento di gruppo",
    actor: "Luca & Milo (Beagle, 2 anni) · gruppo «Beagle Lovers Milano»",
    scenario: "Luca vuole organizzare una passeggiata di gruppo per i proprietari di Beagle della sua zona, con ritrovo comodo per tutti.",
    steps: [
      "Luca (profilo verificato) crea l'evento nel gruppo: data, capienza 20 cani, regole di benessere allegate.",
      "L'app notifica i 148 membri del gruppo con un push segmentato; 14 confermano con RSVP entro 48 h.",
      "Il sistema calcola il baricentro delle posizioni aggregate (solo raggi, mai indirizzi) e propone il punto di ritrovo ottimale.",
      "Check-in di gruppo all'ingresso del Parco Nord: la durata collettiva alimenta le metriche community.",
      "Le foto dell'evento confluiscono nel feed del gruppo e sbloccano la missione mensile «Branco in marcia».",
    ],
  },
  {
    code: "UC-03",
    title: "Segnalazione e moderazione",
    actor: "Sara & Nina (meticcia, 6 anni, temperamento timido)",
    scenario: "Durante un incontro, il cane di un altro utente mostra aggressività non gestita dal proprietario. Sara deve poter reagire subito.",
    steps: [
      "Dalla schermata incontro, Sara usa «Segnala» in 3 tocchi: categoria «sicurezza», descrizione, foto opzionale.",
      "Il triage IA assegna priorità alta: è la seconda segnalazione per lo stesso utente in 30 giorni.",
      "Revisione umana entro 24 h: shadow-limit del profilo e obbligo di modulo educativo sul benessere.",
      "Il Welfare Engine sospende i match del cane segnalato con cani timidi/reactive in via precauzionale.",
      "Sara riceve follow-up personalizzato e l'offerta di un consulto gratuito con un educatore partner.",
      "L'esito entra nel dataset di addestramento del modello di rischio, in forma anonimizzata e aggregata.",
    ],
  },
];

/* ================= 07 · ARCHITETTURA ================= */
export const ARCH_LAYERS = [
  {
    name: "Client",
    items: ["App iOS / Android (offline-first)", "Web companion per gruppi ed eventi", "Design system «Cuccia» condiviso"],
  },
  {
    name: "Edge & Gateway",
    items: ["CDN e WAF in regione UE", "API Gateway: auth OIDC, rate limiting, quota per tier", "Consent gateway: nessun dato trattato senza consenso valido"],
  },
  {
    name: "Servizi Core",
    items: ["Identità & Profili · Matching IA · Incontri & Scheduling", "Community & Feed · Notifiche · Gamification", "Welfare & Moderazione · Compliance & Consensi (log immutabile)"],
  },
  {
    name: "Piattaforma IA",
    items: ["Feature store etologico + vector DB", "Addestramento settimanale, serving real-time < 2 s", "Drift detection, fairness audit, explainability service"],
  },
  {
    name: "Dati",
    items: ["PostgreSQL (profili, consensi) · Redis (cache, sessioni)", "Object storage cifrato per i media", "Data lake anonimizzato per ricerca etologica consensuale"],
  },
  {
    name: "Integrazioni",
    items: ["Mappe & luoghi certificati · Meteo · Pagamenti Premium", "Directory veterinari/educatori · SPID/eIDAS", "Wearable canini (Fase 3, conforme ETSI EN 303 645)"],
  },
];

export const ARCH_BENEFITS = [
  { t: "Resilienza per isolamento", d: "Ogni dominio è un servizio a sé: un incidente nella gamification non tocca mai matching, chat o consensi. Blast radius contenuto by design." },
  { t: "Scaling dove serve", d: "Il carico IA (embedding, ri-scoring) scala orizzontalmente e in regioni separate dal transazionale, senza vincolare i tempi di risposta del feed." },
  { t: "Evoluzione modulare", d: "Le integrazioni Moonshot — wearable, telemedicina, white-label per i Comuni — si innestano come moduli senza toccare il core regolato." },
  { t: "Residenza by construction", d: "La topologia multi-regione nasce solo UE: la data residency non è una policy aggiunta, è la forma stessa dell'infrastruttura." },
];

/* ================= 08 · FLESSIBILITÀ & ITERAZIONE ================= */
export const ITERATION = {
  intro: "Un programma Moonshot non sopravvive alla rigidità: PawConnect è progettato per cambiare forma senza perdere identità. Quattro meccanismi istituzionalizzano l'adattamento.",
  mechanisms: [
    { t: "Rilascio progressivo", d: "Ogni funzionalità viaggia dietro feature flag con rollout 5% → 25% → 100% e criteri di guardia automatici (crash rate, latenza, segnalazioni). Se un indicatore sfora, il rollback è immediato e senza rilascio." },
    { t: "Discovery continua", d: "Panel permanente di 500 proprietari segmentati, diari d'uso mensili e 20 interviste qualitative al mese. Il feedback post-incontro è la fonte primaria: 4 domande, mai di più, sempre collegate a una decisione di prodotto." },
    { t: "Adattamento normativo", d: "Osservatorio regolatorio permanente su GDPR, AI Act ed evoluzioni nazionali sul benessere animale. Ogni novità entra nel registro degli impatti entro 30 giorni e genera requisiti tracciati nel PRD vivo." },
    { t: "Regole di kill/pivot", d: "Se un KPI di funzionalità resta sotto soglia per due cicli trimestrali consecutivi, la feature va in revisione: riprogettazione o ritiro formale. Nessuna zombie feature sopravvive al bilancio trimestrale." },
  ],
};

/* ================= 09 · KPI ================= */
export const KPI = {
  northStar: {
    metric: "Incontri felici settimanali",
    def: "Check-in completati da entrambe le parti con doppia valutazione ≥ 4★. È l'unica metrica che allinea business, benessere del cane e accuratezza dell'IA — ed è l'unico numero che il board guarda ogni settimana.",
  },
  cards: [
    { label: "Utenti attivi mensili", value: "400k", sub: "obiettivo mese 24 · 250k al mese 12", pct: 80 },
    { label: "Incontri riusciti", value: "≥ 78%", sub: "rating ≥ 4★ su incontri con doppio check-in", pct: 78 },
    { label: "Accuratezza matching", value: "85%", sub: "feedback «compatibile» · baseline pilota 71%", pct: 85 },
    { label: "Retention D30 / D90", value: "45 / 30%", sub: "coorti mensili · D365 obiettivo 18%", pct: 45 },
    { label: "Durata media sessione", value: "6–8 min", sub: "con ≥ 2 incontri/mese per utente attivo", pct: 65 },
    { label: "Triage segnalazioni", value: "< 24 h", sub: "recidive post-misura < 5% · NPS ≥ 55", pct: 90 },
    { label: "Conformità", value: "0", sub: "violazioni notificate · DSAR ≤ 30 gg nel 100%", pct: 100 },
    { label: "Rating app store", value: "4,6★", sub: "media ponderata iOS + Android nei 5 mercati", pct: 92 },
  ],
};

/* ================= 10 · ROADMAP ================= */
export const ROADMAP = [
  {
    phase: "Fase 1",
    name: "Fondamenta",
    period: "Mesi 1–6",
    color: "lime",
    milestones: [
      "Design system «Cuccia» e architettura multi-regione UE",
      "Profili proprietario + cane con centro privacy granulare",
      "Matching IA v1 (content-based + vincoli di sicurezza)",
      "Chat moderata, proposta incontro con 3 slot, patente di branco",
      "Luoghi certificati v1 in 2 città pilota: Milano e Berlino",
    ],
    exit: "Exit: 10k utenti pilota · accuratezza matching ≥ 75% · zero incidenti privacy.",
  },
  {
    phase: "Fase 2",
    name: "Branco",
    period: "Mesi 7–14",
    color: "amber",
    milestones: [
      "Beta pubblica «Branco Beta» e lancio in IT · DE · FR · ES · NL",
      "Gamification v1: Zampe, badge, missioni, classifiche di quartiere",
      "Gruppi tematici, eventi con RSVP e matching v2 (collaborative)",
      "DSAR self-service e registro consensi immutabile",
      "Programma reward partner: primi 10 accordi firmati",
    ],
    exit: "Exit: 150k registrati · D30 ≥ 40% · 15 partner attivi.",
  },
  {
    phase: "Fase 3",
    name: "Ecosistema",
    period: "Mesi 15–24",
    color: "flame",
    milestones: [
      "Matching v3: graph + segnali multimodali (con spiegabilità AI Act)",
      "Integrazione wearable canini conforme ETSI EN 303 645",
      "Telemedicina partner e consulto comportamentale in-app",
      "Data lake di ricerca etologica consensuale con università UE",
      "White-label per Comuni (gestione aree cani pubbliche) · espansione PL/PT/Nordics",
    ],
    exit: "Exit: 500k registrati · accuratezza ≥ 85% · zero violazioni compliance.",
  },
];

/* ================= APPENDICI ================= */
export const APPENDIX = {
  risks: [
    "Costi R&D del matching comportamentale superiori alle stime — mitigati da una v1 content-based che eroga valore prima del modello completo.",
    "Complessità regolatoria eterogenea fra i 5 mercati — mitigata dall'osservatorio normativo permanente e dal DPO nel team fondatore.",
    "Cold start dei dati nelle nuove città — mitigato da seeding con associazioni cinofile locali e missioni di esplorazione gamificate.",
    "Bias di razza nei modelli predittivi — mitigato da fairness audit trimestrali e divieto di usare la razza come proxy di pericolosità.",
  ],
  limits: [
    "Il documento definisce requisiti funzionali e non funzionali, non scelte tecnologiche puntuali (framework, linguaggi, vendor).",
    "Non include wireframe UI/UX: il design system «Cuccia» sarà oggetto di un deliverable dedicato.",
    "Non contiene business plan, analisi finanziaria o piani di go-to-market di dettaglio.",
    "I test plan e il System Design Document (SDD) seguono in fase di progettazione tecnica.",
  ],
  next: [
    "System Design Document con schema dati, API contract e topology diagram dettagliato.",
    "Wireframe e prototipi navigabili dei flussi P0: matching, incontro, segnalazione.",
    "Analisi competitiva estesa (pet-social EU, app dog-walking, community di razza).",
    "Roadmap esecutiva con stime, dipendenze e milestone trimestrali per team.",
  ],
};

/* ================= FIRME ================= */
export const SIGNATURES = [
  { role: "Head of Product", name: "Elena Moretti", sig: "E. Moretti" },
  { role: "Systems Design Lead", name: "Marco Bianchi", sig: "M. Bianchi" },
  { role: "DPO & Legal Counsel", name: "Avv. Chiara Ferrari", sig: "C. Ferrari" },
  { role: "Animal Welfare Officer", name: "Dott. Paolo Rinaldi, etologo", sig: "P. Rinaldi" },
];
