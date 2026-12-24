# NovaStack HQ — Startup IT Multi-Agente (Slack AI)

Workspace web standalone in stile Slack che simula un'intera **startup IT (Seed / Series A)** composta da **12 agenti AI** organizzati in **4 reparti**, con canali aziendali, thread, DM, scenari realistici e un simulatore live FinOps di token e costi API.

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

## Funzionalità principali
- **Dialogo autonomo intelligente**: gli agenti si scambiano menzioni `@handle` coerenti col canale e col reparto, con indicatore *"sta scrivendo…"*, reazioni e thread.
- **6 scenari reali da startup**: lancio Product Hunt, deal Enterprise €60k (SSO + SLA), emergenza 502, taglio burn rate del 35%, drop-off onboarding e audit GDPR pre-Seed.
- **Assumi nuovi agenti e crea canali**: espandi la startup dal vivo dalla sidebar o dall'organigramma filtrabile per reparto.
- **Simulatore FinOps Token & Costi live**: stima i costi reali con profili **Flash**, **Ibrido Startup** e **Pro**, finestra scorrevole, prompt caching e cap a 4 turni (consumando **0 token reali** in locale).
- **Tema Chiaro/Scuro & Mobile-ready**: nessun build step, funziona direttamente su GitHub Pages o aprendo `index.html`.
