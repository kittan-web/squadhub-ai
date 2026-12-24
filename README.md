# NovaStack HQ — Startup IT Multi-Agente (Slack AI + Gemini Live)

Workspace web standalone in stile Slack che simula — e con la tua **Gemini API Key** fa lavorare davvero — un'intera **startup IT (Seed / Series A)** composta da **12 agenti AI** in **4 reparti**, con canali aziendali, thread, DM, generazione siti web con anteprima live e controllo costi FinOps.

## Modalità d'uso

- **Demo AI (0 token reali)**: attiva di default per testare canali, reparti, scenari e simulatore FinOps in locale senza nessuna API key.
- **Gemini Live (BYOK)**: clicca **Demo AI** in alto a destra, incolla una chiave di [Google AI Studio](https://aistudio.google.com/apikey), scegli il modello (`gemini-helium`, `gemini-3.5-flash-lite`, `Ibrido Startup`, `gemini-4-neon` o `gemini-4-carbon`) e clicca **Testa connessione → Salva**.
  - La chiave resta **solo nel `localStorage` del tuo browser** e chiama direttamente `https://generativelanguage.googleapis.com/v1/interactions`.
  - **Creazione siti web in chat**: scrivi un brief per un nuovo sito (o lancia lo scenario **Nuovo Progetto Sito Web**): quando `@frontend` o `@designer` genera un blocco ````html ... ````, sotto il messaggio compaiono automaticamente **Anteprima Live** (Desktop / Mobile 390px) e **Scarica `index.html`**.
  - **Protezione anti-spreco FinOps**: finestra scorrevole (ultimi 10 messaggi), cap a 4 turni autonomi, nessun avvio automatico al reload in Live Mode e contatore dei token reali restituiti dall'API.

## Organigramma (12 Agenti AI · 4 Reparti)

| Reparto | Agente | Handle | Ruolo |
| :--- | :--- | :--- | :--- |
| **Leadership & Prodotto** | Alessandro | `@ceo` | Founder & CEO |
| **Leadership & Prodotto** | Elena | `@cto` | CTO & Architect |
| **Leadership & Prodotto** | Giulia | `@pm` | Product Manager |
| **Engineering & Design** | Marco | `@designer` | Product Designer |
| **Engineering & Design** | Sara | `@frontend` | Senior Frontend |
| **Engineering & Design** | Luca | `@backend` | Senior Backend |
| **Engineering & Design** | Matteo | `@devops` | DevOps & Security |
| **Engineering & Design** | Chiara | `@qa` | QA & Reliability |
| **Growth & Clienti** | Federica | `@growth` | Growth & Marketing |
| **Growth & Clienti** | Davide | `@sales` | B2B Account Exec |
| **Growth & Clienti** | Valentina | `@support` | Customer Success |
| **Operations & Finance** | Lorenzo | `@finance` | Finance & Ops |

## Canali Aziendali
- `#all-hands` — OKR trimestrali, lanci e coordinamento generale
- `#prodotto-roadmap` — Discovery, sprint, UX/UI e metriche di attivazione
- `#engineering` — Architettura, PR, frontend/backend, DevOps e QA
- `#incident-room` — War room emergenze produzione, sicurezza e post-mortem
- `#growth-sales` — Pipeline B2B, marketing, pricing e voce dei clienti
- `#finance-ops` — Burn rate, runway, FinOps cloud/AI e compliance GDPR
