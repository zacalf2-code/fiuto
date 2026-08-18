# 🐾 Fiuto — Segui il fiuto, trova il branco

<p align="center">
  <img src="public/icon.svg" alt="Fiuto" width="120" />
</p>

<p align="center">
  <b>La piattaforma Moonshot per la socializzazione canina.</b><br/>
  Matching guidato da IA · Radar di quartiere · GDPR by design · Benessere animale
</p>

<p align="center">
  <a href="#-avvio-rapido"><img src="https://img.shields.io/badge/stato-Fase%203%20·%20Ecosistema-C8E94C?style=for-the-badge&labelColor=0b2018" alt="Stato" /></a>
  <a href="#-licenza"><img src="https://img.shields.io/badge/licenza-MIT-3f7158?style=for-the-badge&labelColor=0b2018" alt="Licenza MIT" /></a>
  <img src="https://img.shields.io/badge/build-Vite%20%2B%20React%20%2B%20TS-16382c?style=for-the-badge&labelColor=0b2018" alt="Stack" />
</p>

---

**Fiuto** nasce come esercizio completo di product management: prima un [PRD "Moonshot"](#-il-prd), poi un'app funzionante che lo implementa davvero. Mette in relazione cani e proprietari per alleviare la solitudine dei cani urbani e facilitare incontri di gioco **sicuri, controllati e misurabili**.

È un'app **100% client-side**: registrazione, profili, incontri, gamification e privacy vivono nel browser (localStorage) — nessun dato lascia il dispositivo. Ideale come demo, portfolio piece e base per un prodotto reale.

## ✨ Funzionalità

### Fase 1 — Fondamenta
- 🔐 **Autenticazione reale** (registrazione / login / logout) con hash delle password e account multipli
- 🐕 **Profili cane completi**: razza, età, taglia, energia, temperamento, stile di gioco, foto e descrizione
- 🤖 **Matching IA spiegabile**: suggerimenti con punteggio e motivazioni interpretabili
- 📅 **Incontri**: proposta con 3 slot o personalizzata, riprogrammazione, chat moderata
- ✅ **Welfare Engine**: checklist delle 5 libertà prima di ogni check-in, doppia valutazione post-incontro
- 🚩 **Sicurezza**: segnalazioni, SLA, registro consensi immutabile (GDPR)

### Fase 2 — Branco
- 🏆 **Gamification**: Zampe, livelli, missioni, badge, premi partner
- 📊 **Classifiche di quartiere** (opt-in, solo attività di benessere)
- 🗓️ **Eventi di gruppo** con RSVP, capienza e luoghi certificati — anche auto-organizzati
- 🤝 **Matching v2 collaborativo**: "il branco consiglia"

### Fase 3 — Ecosistema
- 📡 **Radar di quartiere**: geolocalizzazione reale, cani in zona, filtri (raggio, taglia, energia, compatibilità)
- ⌚ **Wearable**: collare smart con metriche live (ETSI EN 303 645)
- 🩺 **Telemedicina partner**: prenotazione di video-consulti
- 🧠 **Matching v3 + AI Act**: pesi trasparenti, diritto di spiegazione
- 🏛️ **Data lake di ricerca** etologica (solo con consenso) e **white-label per i Comuni**

### Qualità trasversale
- 🌗 **Tema chiaro / scuro** persistente
- 📱 **PWA installabile** con offline (service worker + manifest)
- ♿ Rispetto di `prefers-reduced-motion`
- 💾 **Persistenza totale** in localStorage (account, cani, incontri, progressi, preferenze)

## 🧰 Stack tecnologico

| Livello | Tecnologia |
| --- | --- |
| Framework | [React 18](https://react.dev) + TypeScript |
| Build | [Vite](https://vitejs.dev) |
| Stile | Tailwind CSS (design system custom: palette "pine/lime", hard shadows) |
| Tipografia | Bricolage Grotesque (display) · Instrument Sans (body) · Space Mono (dati) |
| Foto | Unsplash CDN (con fallback grafico offline) |
| Effetti | canvas-confetti · IntersectionObserver reveal · geolocation API |

## 🚀 Avvio rapido

```bash
# 1. Clona e installa
git clone https://github.com/<TUO-UTENTE>/fiuto.git
cd fiuto
npm install

# 2. Sviluppo (http://localhost:5173)
npm run dev

# 3. Build di produzione (in dist/)
npm run build

# 4. Anteprima della build
npm run preview
```

> **Nota PWA:** il service worker si registra solo in produzione (`npm run build && preview`) e richiede HTTPS o `localhost`.

## 📁 Struttura del progetto

```
fiuto/
├── public/                 # asset statici · manifest PWA · service worker · icona
├── src/
│   ├── main.tsx            # bootstrap + registrazione SW
│   ├── App.tsx             # shell, stato globale, persistenza, autenticazione
│   ├── index.css           # design system, temi, animazioni
│   ├── app/                # ★ L'APP
│   │   ├── data.ts         # modello dati + seed (cani, incontri, missioni…)
│   │   ├── ui.tsx          # primitive, icone, modali, tab bar, portale overlay
│   │   └── screens-*.tsx   # schermate per fase (home/match/incontri/branco/profilo…)
│   ├── components/         # ★ IL PRD (documento interattivo)
│   └── data/               # contenuti del PRD (sezioni 01–10)
├── .github/workflows/      # CI/CD (build + deploy GitHub Pages)
└── README.md · LICENSE
```

## 📖 Il PRD

Il progetto include il **PRD interattivo** da cui l'app è stata generata: un documento formale in 10 sezioni (visione, requisiti funzionali e non funzionali, casi d'uso, architettura, KPI, roadmap) navigabile nel browser. È il punto di partenza dell'intero esercizio.

## 🛣️ Roadmap

- [x] **Fase 1** — Fondamenta (profili, matching IA v1, chat, patente di branco)
- [x] **Fase 2** — Branco (gamification, gruppi, eventi, matching v2)
- [x] **Fase 3** — Ecosistema (radar, wearable, telemedicina, AI Act, Comuni)
- [ ] **Backend reale** (auth server, DB, chat realtime, push) — necessario per la produzione multi-dispositivo
- [ ] **Wrapper nativo** (Capacitor) per App Store / Google Play

## 🔒 Privacy & sicurezza

Fiuto è **privacy by design**: i dati restano nel dispositivo dell'utente (localStorage), i consensi sono granulari e registrati in log immutabile, e sono implementati diritto all'oblio, export e portabilità (artt. 15–21 GDPR). Il modulo wearable segue **ETSI EN 303 645** e il matching rispetta i principi di trasparenza dell'**EU AI Act**.

## 🤝 Contribuire

Le pull request sono benvenute! Per cambiamenti significativi, apri prima una issue per discuterne.

1. Fork → branch (`git checkout -b feat/nome-feature`)
2. Commit (`git commit -m "feat: descrizione"`)
3. Push → apri la PR

## 📄 Licenza

Distribuito sotto licenza **MIT** — vedi [LICENSE](LICENSE).

---

<p align="center"><i>Segui il fiuto, trova il branco. 🐾</i></p>
