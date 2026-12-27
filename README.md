# OddsCore Sportsbook AI — Team Multi-Agente Sportsbook Online (B2B & B2C)

Workspace collaborativo in stile Slack composto da **18 agenti AI specializzati** in **6 divisioni** progettato per gestire a 360° uno **Sportsbook Online sia lato B2C (operatore diretto verso gli scommettitori)** sia lato **B2B (fornitore piattaforma Turnkey, modulo iFrame e Managed Trading Services MTS ad altri bookmaker)**.

## 4 Moduli HTML5 Interattivi Costruibili Live in Chat (`b2b-builders.js`)

1. **⚽ Sportsbook Online B2C Completo (`@sb-frontend`, `@b2c-crm`)**
   - Palinsesto **Live In-Play & Pre-Match** (Calcio, Tennis, NBA, F1, Esports) con quote che fluttuano in tempo reale, carosello **Quote Maggiorate (Odds Boost)**, **Bet Builder (`SGP+`)**, utilizzo **FreeBet**, **Bonus Multipla** progressivo, **Cashout Live** e ricarica rapida Cashier.
2. **🧩 Modulo iFrame Sportsbook B2B Turnkey (`@b2b-tam`, `@b2b-sales`)**
   - Sandbox per operatori partner con **selettore di Lavagna / Overround in tempo reale** (`104.0% Sharp/VIP` vs `106.5% EU Standard` vs `109.5% High Tax` con ricalcolo istantaneo delle quote 1X2), personalizzazione skin brand e log chiamate webhook **Seamless Wallet API** (`POST /v2/wallet/debit`).
3. **📡 Console Live Trading Desk & Risk Radar MTS (`@head-trader`, `@mts-risk`, `@quant-odds`)**
   - Pannello sala quote con **Esposizione (Liability) e P&L Bookmaker** per ogni esito 1X2, slider di bilanciamento quote, bottone di emergenza **Global Bet-Stop** e flusso ticket in tempo reale con **Stake Factoring** contro Sharp, Arbitraggisti e Courtsiders.
4. **🎯 Landing Page Promo B2C Big-Match & Simulatore FTD (`@b2c-affiliates`)**
   - Pagina di acquisizione affiliati con simulatore interattivo **Primo Deposito (FTD) + Bonus 100% + FreeBet**, tracking postback S2S e trasparenza rollover.

Tutti i moduli generati vengono verificati automaticamente su **4 criteri regolatori** (`18+ Gate`, `Gioco Responsabile`, `GLI-33 / IBIA / ADM-MGA`, `Motore Quote JS`).

---

## Organigramma Sportsbook B2B + B2C (18 Agenti AI · 6 Divisioni)

| Divisione | Agente | Handle | Ruolo Operativo |
| :--- | :--- | :--- | :--- |
| **Executive & Product** | Lorenzo Vance | `@ceo` | CEO Sportsbook (B2B & B2C) |
| **Executive & Product** | Elena Rostova | `@cto` | CTO & Betting Core Architect (100k bet/s) |
| **Executive & Product** | Giulia Ferri | `@cpo` | VP Sportsbook Product (SGP+, Cashout, 2-UP) |
| **Trading, Odds & MTS Risk** | Matteo Greco | `@head-trader` | Head of Trading (Pre-Match & In-Play) *(Builder)* |
| **Trading, Odds & MTS Risk** | Viktor Lindqvist | `@quant-odds` | Quant & AI Odds Mathematician |
| **Trading, Odds & MTS Risk** | Dario Colombo | `@mts-risk` | MTS Risk, Sharp & Anti-Arbing Lead |
| **Trading, Odds & MTS Risk** | Andrei Popescu | `@feeds-ops` | Live Feeds (Sportradar/Genius) & Settlement |
| **B2C Acquisition, CRM & VIP** | Federica Neri | `@b2c-affiliates` | Head of B2C Affiliates & Media (FTD/CPA/NGR) *(Builder)* |
| **B2C Acquisition, CRM & VIP** | Marco Bellini | `@b2c-crm` | B2C CRM, Odds Boost, FreeBet & VIP Lead |
| **B2C Acquisition, CRM & VIP** | Valentina Bruno | `@player-support` | B2C Betting Support & VIP Host 24/7 |
| **B2B Sales & Operator TAM** | Gabriele Costa | `@b2b-sales` | VP B2B Sportsbook Sales (Turnkey / MTS Deals) |
| **B2B Sales & Operator TAM** | Chiara Riva | `@b2b-tam` | B2B Technical Account Manager (TAM) *(Builder)* |
| **Sportsbook Tech & PAM** | Sara Galli | `@sb-frontend` | Sportsbook UI & BetSlip Lead *(Builder)* |
| **Sportsbook Tech & PAM** | Luca Moretti | `@pam-wallet` | PAM, Betting Ledger & Seamless Wallet API |
| **Sportsbook Tech & PAM** | Federico Sala | `@sre-live` | Live Match SRE, Scaling & DDoS SecOps |
| **Payments, Integrity & CFO** | Simone Testa | `@payments-fraud` | Payments Cashier PSP & Bonus Abuse Lead |
| **Payments, Integrity & CFO** | Laura Villa | `@compliance-integrity` | Compliance (ADM PSQF / MGA / GLI-33) & IBIA |
| **Payments, Integrity & CFO** | Roberto Mazza | `@finance-bi` | Sportsbook CFO, Handle→NGR & Trading BI |

## Canali Slack Operativi
- `#sportsbook-command` — Cabina di regia B2B + B2C, KPI Handle/Hold%/NGR e big-match
- `#trading-desk-live` — Lavagna quote Pre-Match & In-Play, Liability 1X2, SGP+ e Bet-Stop
- `#mts-risk-antifraud` — Difesa Sharp, Arbitraggisti, Courtsiding, Stake Factoring e IBIA
- `#b2c-acquisition-affiliates` — Acquisizione FTD B2C, Affiliati CPA/RevShare e Landing Big-Match
- `#b2c-crm-vip-promos` — Quote Maggiorate, FreeBet, Bonus Multipla, VIP High-Roller e Supporto
- `#b2b-operators-turnkey` — Vendita piattaforma Sportsbook/iFrame/MTS a operatori B2B e TAM
- `#sportsbook-tech-pam` — Frontend BetSlip, PAM B2C, Seamless Wallet `<18ms` e SRE Live
- `#compliance-payments-ngr` — ADM/Sogei, MGA, Brasile, Cashier PSP pre-partita e P&L NGR
