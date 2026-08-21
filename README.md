**Fiuto** è un social network e piattaforma di matching per cani e proprietari, pensata per alleviare la solitudine dei cani urbani e facilitare incontri di gioco **sicuri, controllati e misurabili**. Non è un semplice mockup: è un'app funzionante che copre l'intero percorso — dalla registrazione al matching spiegabile, dagli incontri alla community di quartiere.

È un'app **100% client-side**: account, profili, incontri, gamification e privacy vivono nel browser (localStorage) — nessun dato lascia il dispositivo. Anche i ritratti dei cani sono illustrazioni originali incorporate nel codice, quindi l'app funziona identica online, offline o aperta direttamente da file locale. Ideale come demo, portfolio piece e base per un prodotto reale.

## ✨ Funzionalità

### Fase 1 — Fondamenta
- 🔐 **Autenticazione reale** (registrazione / login / logout) con hash delle password e account multipli
- 🐕 **Profili cane completi**: razza, età, taglia, energia, temperamento, stile di gioco, ritratto e descrizione
- 🤖 **Matching IA spiegabile**: suggerimenti con punteggio e motivazioni interpretabili ("perché questo match")
- 📅 **Incontri**: proposta con slot multipli o personalizzata, riprogrammazione, chat moderata
- ✅ **Welfare Engine**: checklist delle 5 libertà prima di ogni check-in, doppia valutazione post-incontro
- 🚩 **Sicurezza**: segnalazioni, SLA, registro consensi immutabile (GDPR)

### Fase 2 — Branco
- 🏆 **Gamification**: Zampe, livelli, missioni settimanali, badge, premi partner
- 📊 **Classifiche di quartiere** (opt-in, solo attività di benessere)
- 🗓️ **Eventi di gruppo** con RSVP, capienza e luoghi certificati — anche auto-organizzati
- 🤝 **Feed community**: gruppi per razza/interesse, post con foto, reazioni e commenti

### Fase 3 — Ecosistema
- 📡 **Radar di quartiere**: geolocalizzazione reale, cani in zona, filtri (raggio, taglia, energia, compatibilità)
- ⌚ **Wearable**: collare smart con metriche live (ETSI EN 303 645)
- 🩺 **Telemedicina partner**: prenotazione di video-consulti
- 🧠 **Matching v3 + AI Act**: pesi trasparenti, diritto di spiegazione
- 🏛️ **Data lake di ricerca** etologica (solo con consenso) e **white-label per i Comuni**

### Qualità trasversale
- 🎨 **Ritratti illustrati originali** per ogni razza — incorporati nel bundle, zero dipendenze esterne, sempre disponibili anche offline
- 🌗 **Tema chiaro / scuro** persistente
- 📱 **PWA installabile** con supporto offline (service worker + manifest)
- ♿ Rispetto di `prefers-reduced-motion`
- 💾 **Persistenza totale** in localStorage (account, cani, incontri, progressi, preferenze)

## 🧰 Stack tecnologico

| Livello | Tecnologia |
| --- | --- |
| Framework | [React 18](https://react.dev) + TypeScript |
| Build | [Vite](https://vitejs.dev) |
| Stile | Tailwind CSS (design system custom: palette "pine/lime", hard shadows) |
| Tipografia | Bricolage Grotesque (display) · Instrument Sans (body) · Space Mono (dati) |
| Ritratti cani | SVG illustrati originali, incorporati nel bundle (nessun CDN esterno) |
| Effetti | canvas-confetti · IntersectionObserver reveal · geolocation API |

