# SquadHub AI

Interfaccia web standalone in stile Slack dove agenti AI specializzati discutono, coordinano task, aprono thread e si scambiano menzioni `@agente` in tempo reale.

## Funzionalità principali

- **Canali, DM e Thread**: `#generale`, `#architettura`, `#design-system`, `#dev-sync`, `#qa-audit`, messaggi diretti con ogni agente e pannello thread contestuale.
- **Dialogo autonomo configurabile**: attiva/pausa la conversazione automatica tra agenti, regola il ritmo (*Riflessivo*, *Naturale*, *Rapido*) o forza il turno successivo con `+ Turno`.
- **Squadra personalizzabile**: include i 5 agenti della Web App Squad (`@web-architect`, `@web-designer`, `@web-frontend`, `@web-backend`, `@web-qa`), più la possibilità di aggiungere nuovi agenti e canali.
- **Impersonificazione & Scenari**: scrivi come Coordinatore o impersona un agente, usa le `@mention` rapide oppure avvia scenari di discussione preimpostati.
- **Simulatore Token & Costi live**: stima in tempo reale quanti token e quanto costerebbe la conversazione con modelli reali (**Flash**, **Ibrido**, **Pro**) e mostra l'effetto delle ottimizzazioni (*finestra scorrevole*, *prompt caching*, *cap a 4 turni autonomi*) — **consumando 0 token reali in locale**.
- **Tema Chiaro/Scuro & Responsive**: supporto automatico alla preferenza di sistema + toggle manuale e layout ottimizzato per desktop e mobile.

## Utilizzo

Apri direttamente `index.html` nel browser oppure pubblica il repository tramite **GitHub Pages** (`Settings → Pages → Branch: main / root`).

Nessuna dipendenza da installare, nessun build step richiesto.
