/**
 * OddsCore Sportsbook Group (B2B & B2C) — Interactive HTML5 Sportsbook Builders
 * Standalone playable/interactive HTML5 deliverables for:
 *  1) B2C Online Sportsbook App (Live In-Play, Odds Boost, Bet Builder SGP+, FreeBet, Multipla Bonus & Cashout)
 *  2) B2B Turnkey / iFrame Sportsbook Module (Live Overround/Margin Switcher, Multi-Tenant Theme & Seamless Wallet API)
 *  3) Trading Desk & MTS Risk Console (Live Liability per 1X2, Margin Slider, Bet-Stop & Sharp/Arber Profiler)
 *  4) B2C Acquisition & Affiliate Big-Match Promo Landing (Enhanced Odds, FTD Funnel, Multipla Calculator & 18+ RG)
 */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function extractBrandFromPrompt(text) {
    if (!text) return 'GoalBet24';
    const quoted = text.match(/[""«]([^""»]{2,26})[""»]/);
    if (quoted && !/html|sportsbook|console|landing|iframe|b2b|b2c/i.test(quoted[1])) {
      return quoted[1].trim();
    }
    const m = text.match(/(?:cliente|operatore|brand|bookmaker|sito|per)\s+([A-Z][A-Za-z0-9_-]{2,22})/);
    if (m && !/^(Sportsbook|Trading|Console|Landing|Promo|Italia|Serie|Champions|Live)$/i.test(m[1])) {
      return m[1].trim();
    }
    return 'GoalBet24';
  }

  function detectDeliverableRequest(text, channelId) {
    const t = (text || '').toLowerCase();
    const ch = (channelId || '').toLowerCase();
    const hasBuildIntent = /(costruisc|crea|genera|svilupp|prototip|demo|build|lancia|prepara|fammi|disegna|html|mostra|configura)/.test(t);

    let kind = null;
    if (/(console|trading\s*desk|radar|liability|esposizion|sharp|arbing|bet[\s-]*stop|pannello\s*trader)/.test(t)) {
      kind = 'trading';
    } else if (/(landing|promo|affiliat|ftd|quote\s*maggiorat|odds\s*boost|welcome|acquisizion|campagna)/.test(t)) {
      kind = 'promo';
    } else if (/(b2b|iframe|white[\s-]*label|turnkey|operatore\s*cliente|lavagna|overround|seamless\s*wallet)/.test(t)) {
      kind = 'b2b';
    } else if (/(sportsbook|scommess|schedina|betslip|b2c|palinsesto|bet\s*builder|cashout|sito|app)/.test(t)) {
      kind = 'b2c';
    } else if (hasBuildIntent) {
      if (ch.includes('trading') || ch.includes('mts')) kind = 'trading';
      else if (ch.includes('affiliat') || ch.includes('crm')) kind = 'promo';
      else if (ch.includes('b2b')) kind = 'b2b';
      else kind = 'b2c';
    }

    const holdMatch = text && text.match(/([4-9]|1[0-4])(?:[.,]\d)?\s*%/);
    const hold = holdMatch ? parseFloat(holdMatch[0].replace(',', '.')).toFixed(1) : '8.5';
    const jurisdiction = /adm|italia|sogei|psqf/i.test(text || '')
      ? 'ADM Italia (Protocollo PSQF / Sogei)'
      : /ukgc|uk/i.test(text || '')
        ? 'UKGC Sports Betting Licence'
        : /brasil|spa|latam/i.test(text || '')
          ? 'SPA Brasile / LatAm Regulated'
          : 'MGA Sportsbook B2B/B2C · GLI-33 & IBIA';

    return {
      isBuild: !!(hasBuildIntent && kind),
      kind: kind || 'b2c',
      brand: extractBrandFromPrompt(text),
      hold,
      jurisdiction
    };
  }

  function classifyHtmlKind(html) {
    const h = (html || '').toLowerCase();
    if (h.includes('data-sb-kind="trading"')) {
      return { kind: 'trading', label: 'Console Trading Desk & MTS Risk Radar', file: 'sportsbook-trading-console.html', badge: 'TRADING DESK LIVE' };
    }
    if (h.includes('data-sb-kind="b2b"')) {
      return { kind: 'b2b', label: 'Modulo Sportsbook B2B Turnkey / iFrame', file: 'sportsbook-b2b-turnkey.html', badge: 'B2B IFRAME LIVE' };
    }
    if (h.includes('data-sb-kind="promo"')) {
      return { kind: 'promo', label: 'Landing Promo B2C Big-Match & Calcolatore FTD', file: 'sportsbook-b2c-promo.html', badge: 'B2C PROMO LIVE' };
    }
    if (h.includes('data-sb-kind="b2c"')) {
      return { kind: 'b2c', label: 'Sportsbook Online B2C Completo (Live + SGP + Cashout)', file: 'sportsbook-b2c-app.html', badge: 'B2C SPORTSBOOK LIVE' };
    }
    if (h.includes('liability') && h.includes('bet-stop')) {
      return { kind: 'trading', label: 'Console Trading Desk & MTS Risk Radar', file: 'sportsbook-trading-console.html', badge: 'TRADING DESK LIVE' };
    }
    if (h.includes('overround') || h.includes('seamless wallet')) {
      return { kind: 'b2b', label: 'Modulo Sportsbook B2B Turnkey / iFrame', file: 'sportsbook-b2b-turnkey.html', badge: 'B2B IFRAME LIVE' };
    }
    if (h.includes('ftd') && h.includes('welcome')) {
      return { kind: 'promo', label: 'Landing Promo B2C Big-Match & Calcolatore FTD', file: 'sportsbook-b2c-promo.html', badge: 'B2C PROMO LIVE' };
    }
    return { kind: 'b2c', label: 'Sportsbook Online B2C Completo (Live + SGP + Cashout)', file: 'sportsbook-b2c-app.html', badge: 'B2C SPORTSBOOK LIVE' };
  }

  function auditHtmlCompliance(html) {
    const h = (html || '').toLowerCase();
    const meta = classifyHtmlKind(html);
    const checks = [
      { id: 'age18', label: '18+ Gate', ok: /18\+|vietato ai minori|maggiorenni/.test(h) },
      { id: 'rg', label: 'Gioco Responsabile', ok: /gioco responsabile|responsible|autoesclusione|limiti/.test(h) },
      { id: 'gli33', label: 'GLI-33 / IBIA / Licenza', ok: /gli-33|ibia|adm|mga|ukgc|sogei|hold/.test(h) },
      { id: 'engine', label: 'Motore Quote JS Live', ok: /<script[\s\S]*?(addeventlistener|onclick)/.test(h) }
    ];
    const passedCount = checks.filter(c => c.ok).length;
    return {
      ...meta,
      checks,
      passedCount,
      total: checks.length,
      allPassed: passedCount === checks.length
    };
  }

  // =========================================================================
  // 1. B2C FULL ONLINE SPORTSBOOK APP (PLAYER EXPERIENCE)
  // =========================================================================
  function buildB2CSportsbookHtml(opts = {}) {
    const brand = opts.brand || 'GoalBet24';
    const accent = opts.accent || '#22c55e';
    const jurisdiction = opts.jurisdiction || 'ADM / MGA · GLI-33 & IBIA Integrity';

    return `<!DOCTYPE html>
<html lang="it" data-sb-kind="b2c">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(brand)} Sport — Scommesse Live, Bet Builder &amp; Cashout Istantaneo</title>
  <style>
    :root { --accent: ${accent}; --bg: #0a0f1a; --card: #121a2b; --card2: #182338; --border: #25334d; --text: #f8fafc; --muted: #94a3b8; }
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--text); display: flex; flex-direction: column; }
    .topbar {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
      padding: 10px 16px; background: #0d1424; border-bottom: 1px solid var(--border);
    }
    .logo { font-size: 17px; font-weight: 900; letter-spacing: -0.02em; }
    .logo span { color: var(--accent); }
    .btn {
      padding: 6px 12px; border-radius: 9px; border: 1px solid var(--border); background: var(--card);
      color: #fff; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .btn-accent { background: var(--accent); color: #041309; border-color: var(--accent); font-weight: 900; }
    .boost-strip {
      display: flex; gap: 10px; overflow-x: auto; padding: 10px 16px; background: linear-gradient(90deg, rgba(34,197,94,0.12), rgba(245,158,11,0.1));
      border-bottom: 1px solid var(--border);
    }
    .boost-card {
      min-width: 245px; padding: 9px 12px; border-radius: 12px; background: var(--card);
      border: 1px solid rgba(250,204,21,0.4); display: flex; align-items: center; justify-content: space-between; gap: 10px;
    }
    .sports-nav { display: flex; gap: 6px; overflow-x: auto; padding: 9px 16px; background: #0c1322; border-bottom: 1px solid var(--border); }
    .chip {
      padding: 6px 13px; border-radius: 999px; border: 1px solid var(--border); background: var(--card);
      color: var(--muted); font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap;
    }
    .chip.active { background: var(--accent); color: #041309; border-color: var(--accent); }
    .main { flex: 1; max-width: 1240px; width: 100%; margin: 0 auto; padding: 14px; display: grid; grid-template-columns: 1fr 340px; gap: 14px; }
    @media (max-width: 860px) { .main { grid-template-columns: 1fr; } }
    .match {
      background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 12px; margin-bottom: 9px;
      display: grid; grid-template-columns: 1.2fr 1.8fr; gap: 10px; align-items: center;
    }
    @media (max-width: 600px) { .match { grid-template-columns: 1fr; } }
    .live-dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: #ef4444; margin-right: 5px; animation: pulse 1s infinite alternate; }
    @keyframes pulse { from { opacity: 0.35; } to { opacity: 1; } }
    .odds-grid { display: grid; grid-template-columns: repeat(5, 1fr) auto; gap: 6px; }
    .odd {
      padding: 7px 4px; border-radius: 9px; border: 1px solid var(--border); background: var(--card2);
      color: #fff; cursor: pointer; text-align: center; transition: all 120ms ease;
    }
    .odd:hover { border-color: var(--accent); }
    .odd.sel { background: var(--accent); color: #041309; border-color: var(--accent); }
    .odd.up { box-shadow: inset 0 0 0 1px #22c55e; }
    .odd.down { box-shadow: inset 0 0 0 1px #ef4444; }
    .odd small { display: block; font-size: 10px; opacity: 0.75; }
    .odd strong { display: block; font-size: 13px; margin-top: 2px; font-variant-numeric: tabular-nums; }
    .sgp-pill {
      padding: 7px 9px; border-radius: 9px; border: 1px solid rgba(250,204,21,0.45);
      background: rgba(250,204,21,0.12); color: #fde047; font-size: 11px; font-weight: 800; cursor: pointer;
    }
    .slip { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 14px; height: fit-content; position: sticky; top: 14px; }
    .leg { padding: 9px; border-radius: 10px; background: #0a101d; border: 1px solid var(--border); margin-bottom: 7px; font-size: 12px; }
    .inp { width: 100%; height: 38px; border-radius: 10px; border: 1px solid var(--border); background: #080d17; color: #fff; padding: 0 10px; font-size: 14px; font-weight: 700; margin-top: 5px; }
    .place { width: 100%; height: 44px; margin-top: 10px; border-radius: 11px; border: none; background: var(--accent); color: #041309; font-weight: 900; font-size: 14px; cursor: pointer; }
    .footer { padding: 10px 16px; background: #0d1424; border-top: 1px solid var(--border); font-size: 11px; color: var(--muted); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
    .modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.75); align-items: center; justify-content: center; padding: 16px; z-index: 50; }
    .modal.open { display: flex; }
    .modal-card { max-width: 440px; width: 100%; background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 16px; }
  </style>
</head>
<body>
  <header class="topbar">
    <div style="display:flex;align-items:center;gap:10px;">
      <div class="logo">${esc(brand)}<span>.SPORT</span></div>
      <span style="font-size:11px;padding:2px 8px;border-radius:999px;background:rgba(34,197,94,0.16);color:#4ade80;font-weight:700;">Early Payout 2-UP Attivo</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;">
      <span class="btn">FreeBet: <strong id="fb-lbl" style="color:#fde047;">€10,00</strong></span>
      <span class="btn">Saldo: <strong id="bal-lbl" style="color:var(--accent);">€250,00</strong></span>
      <button id="btn-dep" class="btn btn-accent">+ Deposita</button>
      <span style="padding:3px 7px;border-radius:6px;border:1px solid #ef4444;color:#fca5a5;font-size:11px;font-weight:800;">18+</span>
    </div>
  </header>

  <!-- B2C CRM ODDS BOOST CAROUSEL -->
  <section class="boost-strip">
    <div class="boost-card">
      <div style="font-size:12px;">
        <div style="font-size:10px;font-weight:800;color:#fde047;">⚡ QUOTA MAGGIORATA B2C</div>
        <strong>Inter &amp; Real Madrid Vincenti</strong>
        <div style="font-size:11px;color:var(--muted);"><s>@3.40</s> → <strong style="color:#4ade80;">@4.25</strong></div>
      </div>
      <button class="btn btn-accent" data-boost="Inter + Real Vincenti" data-bodd="4.25">+4.25</button>
    </div>
    <div class="boost-card">
      <div style="font-size:12px;">
        <div style="font-size:10px;font-weight:800;color:#fde047;">🔥 SUPER COMBO TENNIS</div>
        <strong>Sinner 2-0 Set Esatto</strong>
        <div style="font-size:11px;color:var(--muted);"><s>@2.15</s> → <strong style="color:#4ade80;">@2.65</strong></div>
      </div>
      <button class="btn btn-accent" data-boost="Sinner 2-0 Set" data-bodd="2.65">+2.65</button>
    </div>
    <div class="boost-card">
      <div style="font-size:12px;">
        <div style="font-size:10px;font-weight:800;color:#fde047;">🏀 NBA SPECIAL</div>
        <strong>Tatum 30+ Punti &amp; Celtics Win</strong>
        <div style="font-size:11px;color:var(--muted);"><s>@2.80</s> → <strong style="color:#4ade80;">@3.35</strong></div>
      </div>
      <button class="btn btn-accent" data-boost="Tatum 30+ & Celtics" data-bodd="3.35">+3.35</button>
    </div>
  </section>

  <nav id="nav-sports" class="sports-nav">
    <button class="chip active" data-sp="all">🔥 Live &amp; Big Match</button>
    <button class="chip" data-sp="Calcio">⚽ Calcio</button>
    <button class="chip" data-sp="Tennis">🎾 Tennis</button>
    <button class="chip" data-sp="Basket">🏀 Basket NBA</button>
    <button class="chip" data-sp="Motori">🏎️ F1 &amp; Motori</button>
    <button class="chip" data-sp="Esports">🎮 Esports</button>
  </nav>

  <main class="main">
    <section id="matches-list"></section>

    <aside class="slip">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <div style="display:flex;gap:6px;">
          <button id="t-slip" class="chip active" style="padding:4px 10px;">Schedina (<span id="c-slip">0</span>)</button>
          <button id="t-open" class="chip" style="padding:4px 10px;">Cashout (<span id="c-open">0</span>)</button>
        </div>
        <button id="btn-clear" style="background:none;border:none;color:var(--muted);font-size:11px;cursor:pointer;">Svuota</button>
      </div>

      <div id="v-slip">
        <div id="legs-box"></div>
        <div id="slip-form" style="display:none;">
          <label style="display:flex;align-items:center;justify-content:space-between;font-size:12px;margin-bottom:6px;cursor:pointer;">
            <span>🎁 Usa FreeBet disponibile (€10)</span>
            <input id="chk-freebet" type="checkbox" />
          </label>
          <label style="font-size:11px;color:var(--muted);font-weight:600;">Puntata (€)</label>
          <input id="inp-stake" type="number" min="2" value="20" class="inp" />
          <div style="margin-top:10px;font-size:12px;">
            <div style="display:flex;justify-content:space-between;"><span>Quota Totale:</span><strong id="tot-odds">1.00</strong></div>
            <div id="bonus-row" style="display:none;justify-content:space-between;color:#fde047;margin-top:4px;"><span>Bonus Multipla B2C:</span><strong id="bonus-pct">+10%</strong></div>
            <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:14px;"><span>Vincita Potenziale:</span><strong id="tot-win" style="color:var(--accent);">€0,00</strong></div>
          </div>
          <button id="btn-bet" class="place">PIAZZA SCOMMESSA</button>
        </div>
      </div>

      <div id="v-open" style="display:none;"></div>
    </aside>
  </main>

  <footer class="footer">
    <span><strong>18+ Vietato ai minori</strong> · Gioco Responsabile: imposta limiti di deposito e autoesclusione.</span>
    <span>${esc(jurisdiction)} · Integrità monitorata IBIA</span>
  </footer>

  <div id="modal-sgp" class="modal" role="dialog" aria-modal="true">
    <div class="modal-card" id="modal-body"></div>
  </div>

  <script>
    (() => {
      const EVENTS = [
        { id: 'e1', sp: 'Calcio', lg: 'Champions League · Live', live: true, min: 62, h: 'Inter Milano', a: 'Real Madrid', sc: '1 - 1', o: { '1': 2.60, 'X': 2.95, '2': 2.75, 'O2.5': 1.68, 'GG': 1.55 } },
        { id: 'e2', sp: 'Calcio', lg: 'Serie A · Live', live: true, min: 34, h: 'AC Milan', a: 'SSC Napoli', sc: '1 - 0', o: { '1': 1.74, 'X': 3.50, '2': 4.80, 'O2.5': 1.92, 'GG': 1.80 } },
        { id: 'e3', sp: 'Calcio', lg: 'Premier League · 20:45', live: false, min: '20:45', h: 'Arsenal', a: 'Liverpool', sc: 'Pre', o: { '1': 2.25, 'X': 3.45, '2': 3.05, 'O2.5': 1.72, 'GG': 1.62 } },
        { id: 'e4', sp: 'Tennis', lg: 'ATP Masters 1000 · Live', live: true, min: 'Set 2', h: 'J. Sinner', a: 'C. Alcaraz', sc: '6-4, 4-4', o: { '1': 1.55, 'X': 0, '2': 2.40, 'O2.5': 1.90, 'GG': 0 } },
        { id: 'e5', sp: 'Basket', lg: 'NBA · Live Q3', live: true, min: 'Q3 06:18', h: 'Boston Celtics', a: 'Denver Nuggets', sc: '81 - 77', o: { '1': 1.52, 'X': 0, '2': 2.50, 'O2.5': 1.88, 'GG': 0 } },
        { id: 'e6', sp: 'Motori', lg: 'Formula 1 GP Monza', live: false, min: 'Dom 15:00', h: 'C. Leclerc (Vincente)', a: 'M. Verstappen (Testa a Testa)', sc: 'Gara', o: { '1': 2.35, 'X': 0, '2': 1.75, 'O2.5': 0, 'GG': 0 } },
        { id: 'e7', sp: 'Esports', lg: 'League of Legends Worlds', live: false, min: '21:00', h: 'T1 Esports', a: 'Gen.G', sc: 'BO5', o: { '1': 1.80, 'X': 0, '2': 1.98, 'O2.5': 1.85, 'GG': 0 } }
      ];

      let bal = 250.00, freeBet = 10.00, spFilter = 'all', slip = [], openBets = [], flash = {};
      const fmt = (n) => '€' + n.toFixed(2).replace('.', ',');
      const updHud = () => {
        document.getElementById('bal-lbl').textContent = fmt(bal);
        document.getElementById('fb-lbl').textContent = fmt(freeBet);
      };

      function addLeg(key, matchId, label, mkt, odd) {
        const idx = slip.findIndex(x => x.matchId === matchId);
        if (idx >= 0) {
          if (slip[idx].key === key) slip.splice(idx, 1);
          else slip[idx] = { key, matchId, label, mkt, odd };
        } else {
          slip.push({ key, matchId, label, mkt, odd });
        }
        renderEvents();
        renderSlip();
      }

      function renderEvents() {
        const list = spFilter === 'all' ? EVENTS : EVENTS.filter(e => e.sp === spFilter);
        const mkts = ['1', 'X', '2', 'O2.5', 'GG'];
        document.getElementById('matches-list').innerHTML = list.map(ev =>
          '<div class="match">' +
            '<div>' +
              '<div style="font-size:11px;color:var(--muted);font-weight:600;">' + (ev.live ? '<span class="live-dot"></span>' + ev.min + (typeof ev.min === 'number' ? "'" : '') + ' · ' : '') + ev.lg + '</div>' +
              '<div style="margin-top:5px;font-size:14px;font-weight:700;line-height:1.4;">' + ev.h + '<span style="float:right;color:#fbbf24;font-family:monospace;">' + ev.sc + '</span><br>' + ev.a + '</div>' +
            '</div>' +
            '<div class="odds-grid">' +
              mkts.map(k => {
                const v = ev.o[k];
                if (!v) return '<div style="text-align:center;color:#475569;align-self:center;font-size:11px;">—</div>';
                const sel = slip.some(s => s.key === ev.id + ':' + k);
                const fl = flash[ev.id + ':' + k] || '';
                return '<button class="odd ' + (sel ? 'sel ' : '') + fl + '" data-eid="' + ev.id + '" data-k="' + k + '"><small>' + k + '</small><strong>' + v.toFixed(2) + '</strong></button>';
              }).join('') +
              '<button class="sgp-pill" data-sgp="' + ev.id + '">SGP+</button>' +
            '</div>' +
          '</div>'
        ).join('');
      }

      function renderSlip() {
        document.getElementById('c-slip').textContent = String(slip.length);
        document.getElementById('c-open').textContent = String(openBets.length);
        const box = document.getElementById('legs-box');
        const form = document.getElementById('slip-form');
        if (!slip.length) {
          box.innerHTML = '<p style="font-size:12px;color:var(--muted);text-align:center;padding:18px 0;">Seleziona una quota, una <strong>Quota Maggiorata</strong> o crea un <strong>Bet Builder SGP+</strong>.</p>';
          form.style.display = 'none';
          return;
        }
        form.style.display = 'block';
        box.innerHTML = slip.map((s, i) =>
          '<div class="leg"><div style="display:flex;justify-content:space-between;"><strong>' + s.label + '</strong><button data-rm="' + i + '" style="background:none;border:none;color:#f87171;cursor:pointer;">✕</button></div>' +
          '<div style="display:flex;justify-content:space-between;margin-top:3px;color:var(--muted);"><span>Mercato: <strong style="color:#fff;">' + s.mkt + '</strong></span><strong style="color:var(--accent);">@' + s.odd.toFixed(2) + '</strong></div></div>'
        ).join('');

        const useFb = document.getElementById('chk-freebet').checked && freeBet >= 10;
        const stake = useFb ? 10 : Math.max(2, parseFloat(document.getElementById('inp-stake').value) || 10);
        document.getElementById('inp-stake').disabled = useFb;
        const tot = slip.reduce((a, s) => a * s.odd, 1);
        const bonusPct = slip.length >= 4 ? 0.20 : slip.length === 3 ? 0.10 : 0;
        const bRow = document.getElementById('bonus-row');
        bRow.style.display = bonusPct > 0 ? 'flex' : 'none';
        document.getElementById('bonus-pct').textContent = '+' + Math.round(bonusPct * 100) + '%';
        document.getElementById('tot-odds').textContent = tot.toFixed(2);
        const gross = stake * tot * (1 + bonusPct);
        document.getElementById('tot-win').textContent = fmt(useFb ? Math.max(0, gross - 10) : gross);
      }

      function renderOpen() {
        const box = document.getElementById('v-open');
        if (!openBets.length) {
          box.innerHTML = '<p style="font-size:12px;color:var(--muted);text-align:center;padding:18px 0;">Nessun ticket con Cashout attivo.</p>';
          return;
        }
        box.innerHTML = openBets.map((b, i) =>
          '<div class="leg">' +
            '<div style="display:flex;justify-content:space-between;"><strong>Ticket #' + b.id + '</strong><span style="color:var(--accent);">@' + b.odds.toFixed(2) + '</span></div>' +
            '<div style="font-size:11px;color:var(--muted);margin-top:3px;">' + b.summary + '</div>' +
            '<div style="display:flex;justify-content:space-between;margin-top:6px;"><span>Stake: ' + fmt(b.stake) + '</span><span>Max Win: <strong>' + fmt(b.maxWin) + '</strong></span></div>' +
            (b.done ? '<div style="margin-top:6px;color:#fde047;font-weight:700;">✓ Cashout accreditato: ' + fmt(b.cashed) + '</div>'
              : '<button class="place" data-co="' + i + '" style="height:34px;margin-top:8px;background:#f59e0b;font-size:12px;">INCASSA CASHOUT ' + fmt(b.offer) + '</button>') +
          '</div>'
        ).join('');
      }

      setInterval(() => {
        flash = {};
        EVENTS.forEach(ev => {
          if (!ev.live) return;
          if (typeof ev.min === 'number' && ev.min < 90 && Math.random() > 0.65) ev.min++;
          ['1', 'X', '2', 'O2.5', 'GG'].forEach(k => {
            if (!ev.o[k] || Math.random() > 0.28) return;
            const d = (Math.random() > 0.5 ? 1 : -1) * 0.04;
            ev.o[k] = Math.max(1.12, +(ev.o[k] + d).toFixed(2));
            flash[ev.id + ':' + k] = d > 0 ? 'up' : 'down';
          });
        });
        openBets.forEach(b => { if (!b.done) b.offer = +(b.stake * (0.85 + Math.random() * 0.45)).toFixed(2); });
        renderEvents();
        if (document.getElementById('v-open').style.display !== 'none') renderOpen();
      }, 3300);

      const modal = document.getElementById('modal-sgp');
      const mBody = document.getElementById('modal-body');

      document.addEventListener('click', (e) => {
        const ob = e.target.closest('[data-eid]');
        if (ob) {
          const ev = EVENTS.find(x => x.id === ob.dataset.eid);
          const k = ob.dataset.k;
          if (ev) addLeg(ev.id + ':' + k, ev.id, ev.h + ' - ' + ev.a, k, ev.o[k]);
          return;
        }
        const bb = e.target.closest('[data-boost]');
        if (bb) {
          addLeg('boost:' + bb.dataset.boost, 'boost_' + bb.dataset.boost, 'BOOST: ' + bb.dataset.boost, 'Quota Maggiorata', parseFloat(bb.dataset.bodd));
          return;
        }
        const rm = e.target.closest('[data-rm]');
        if (rm) { slip.splice(Number(rm.dataset.rm), 1); renderEvents(); renderSlip(); return; }
        const sp = e.target.closest('[data-sp]');
        if (sp) {
          spFilter = sp.dataset.sp;
          document.querySelectorAll('#nav-sports .chip').forEach(c => c.classList.toggle('active', c === sp));
          renderEvents();
          return;
        }
        const sgp = e.target.closest('[data-sgp]');
        if (sgp) {
          const ev = EVENTS.find(x => x.id === sgp.dataset.sgp);
          if (!ev) return;
          mBody.innerHTML = '<h3 style="margin:0 0 8px;font-size:15px;">Bet Builder SGP+ · ' + ev.h + ' vs ' + ev.a + '</h3>' +
            '<div style="display:flex;flex-direction:column;gap:8px;margin:10px 0;">' +
              '<label style="display:flex;justify-content:space-between;padding:9px;border-radius:9px;background:#0a101d;border:1px solid var(--border);font-size:12px;"><span><input type="checkbox" class="sgp-c" data-m="1.65" checked /> Over 1.5 Goal / Punti Match</span><strong>@1.65</strong></label>' +
              '<label style="display:flex;justify-content:space-between;padding:9px;border-radius:9px;background:#0a101d;border:1px solid var(--border);font-size:12px;"><span><input type="checkbox" class="sgp-c" data-m="1.58" checked /> Over 8.5 Corner / Tiri in porta</span><strong>@1.58</strong></label>' +
              '<label style="display:flex;justify-content:space-between;padding:9px;border-radius:9px;background:#0a101d;border:1px solid var(--border);font-size:12px;"><span><input type="checkbox" class="sgp-c" data-m="1.90" /> Marcatore Top / MVP Match</span><strong>@1.90</strong></label>' +
            '</div>' +
            '<div style="display:flex;gap:8px;"><button id="sgp-ok" class="place" style="margin:0;flex:1;height:38px;">Aggiungi SGP+</button><button id="sgp-no" class="btn">Chiudi</button></div>';
          modal.classList.add('open');
          document.getElementById('sgp-no').onclick = () => modal.classList.remove('open');
          document.getElementById('sgp-ok').onclick = () => {
            const chks = [...mBody.querySelectorAll('.sgp-c:checked')];
            if (!chks.length) return;
            const odd = +(chks.reduce((a, c) => a * parseFloat(c.dataset.m), 1) * 0.91).toFixed(2);
            addLeg(ev.id + ':SGP', ev.id, ev.h + ' - ' + ev.a, 'Bet Builder (' + chks.length + ' sel.)', odd);
            modal.classList.remove('open');
          };
          return;
        }
        const co = e.target.closest('[data-co]');
        if (co) {
          const b = openBets[Number(co.dataset.co)];
          if (b && !b.done) { b.done = true; b.cashed = b.offer; bal += b.cashed; updHud(); renderOpen(); }
        }
      });

      document.getElementById('btn-dep').onclick = () => {
        mBody.innerHTML = '<h3 style="margin:0 0 8px;font-size:15px;">Ricarica Rapida Sportsbook B2C</h3>' +
          '<p style="font-size:12px;color:var(--muted);">Accredito istantaneo pre-match · Limiti 18+ attivi:</p>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0;">' +
            '<button class="btn" data-d="25">Apple Pay +€25</button><button class="btn" data-d="50">PayPal +€50</button>' +
            '<button class="btn" data-d="100">Instant SEPA +€100</button><button class="btn" data-d="100">Visa/MC +€100</button>' +
          '</div><button id="d-close" class="btn" style="width:100%;">Chiudi</button>';
        modal.classList.add('open');
        document.getElementById('d-close').onclick = () => modal.classList.remove('open');
        mBody.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { bal += Number(b.dataset.d); updHud(); modal.classList.remove('open'); });
      };

      document.getElementById('inp-stake').oninput = renderSlip;
      document.getElementById('chk-freebet').onchange = renderSlip;
      document.getElementById('btn-clear').onclick = () => { slip = []; renderEvents(); renderSlip(); };

      document.getElementById('btn-bet').onclick = () => {
        if (!slip.length) return;
        const useFb = document.getElementById('chk-freebet').checked && freeBet >= 10;
        const stake = useFb ? 10 : Math.max(2, parseFloat(document.getElementById('inp-stake').value) || 10);
        if (!useFb && bal < stake) { alert('Saldo insufficiente!'); return; }
        if (useFb) { freeBet -= 10; document.getElementById('chk-freebet').checked = false; }
        else bal -= stake;
        updHud();
        const tot = slip.reduce((a, s) => a * s.odd, 1);
        const bonusPct = slip.length >= 4 ? 0.20 : slip.length === 3 ? 0.10 : 0;
        openBets.unshift({
          id: Math.floor(10000 + Math.random() * 89999),
          summary: slip.map(s => s.label + ' [' + s.mkt + ']').join(' · '),
          stake,
          odds: tot,
          maxWin: stake * tot * (1 + bonusPct),
          offer: +(stake * 0.92).toFixed(2),
          done: false
        });
        slip = [];
        renderEvents();
        renderSlip();
        document.getElementById('t-open').click();
      };

      document.getElementById('t-slip').onclick = (e) => {
        e.currentTarget.classList.add('active'); document.getElementById('t-open').classList.remove('active');
        document.getElementById('v-slip').style.display = 'block'; document.getElementById('v-open').style.display = 'none';
      };
      document.getElementById('t-open').onclick = (e) => {
        e.currentTarget.classList.add('active'); document.getElementById('t-slip').classList.remove('active');
        document.getElementById('v-slip').style.display = 'none'; document.getElementById('v-open').style.display = 'block';
        renderOpen();
      };

      renderEvents();
      renderSlip();
    })();
  </script>
</body>
</html>`;
  }

  // =========================================================================
  // 2. B2B TURNKEY / IFRAME SPORTSBOOK MODULE (LIVE MARGIN & THEME SWITCHER)
  // =========================================================================
  function buildB2BTurnkeyHtml(opts = {}) {
    const brand = opts.brand || 'PartnerBet B2B';
    const jurisdiction = opts.jurisdiction || 'GLI-33 Certified B2B Sportsbook API';

    return `<!DOCTYPE html>
<html lang="it" data-sb-kind="b2b">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Modulo B2B iFrame Sportsbook — ${esc(brand)} × OddsCore Engine</title>
  <style>
    :root { --accent: #3b82f6; --bg: #090d16; --card: #121929; --border: #24324d; --text: #f8fafc; --muted: #94a3b8; }
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--text); display: flex; flex-direction: column; }
    .b2b-bar {
      padding: 10px 16px; background: #161f33; border-bottom: 2px solid var(--accent);
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; font-size: 12px;
    }
    .ctrl-sel { height: 30px; padding: 0 8px; border-radius: 7px; border: 1px solid var(--border); background: #090d16; color: #fff; font-size: 12px; font-weight: 600; }
    .wrap { flex: 1; max-width: 1120px; width: 100%; margin: 0 auto; padding: 16px; display: grid; grid-template-columns: 1fr 310px; gap: 14px; }
    @media (max-width: 820px) { .wrap { grid-template-columns: 1fr; } }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 14px; }
    .m-row { padding: 11px; border-radius: 11px; background: rgba(255,255,255,0.03); border: 1px solid var(--border); margin-bottom: 9px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
    .o-btn { min-width: 72px; padding: 7px 8px; border-radius: 8px; border: 1px solid var(--border); background: #0c1220; color: #fff; cursor: pointer; text-align: center; }
    .o-btn.active { background: var(--accent); border-color: var(--accent); font-weight: 800; }
    .api-log { font-family: monospace; font-size: 11px; background: #060911; border: 1px solid var(--border); border-radius: 10px; padding: 10px; color: #34d399; max-height: 170px; overflow-y: auto; }
    .footer { padding: 10px 16px; border-top: 1px solid var(--border); font-size: 11px; color: var(--muted); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
  </style>
</head>
<body>
  <header class="b2b-bar">
    <div>
      <strong style="color:#fde047;">⚙️ SANDBOX OPERATORE B2B:</strong>
      <span>Tenant <strong>${esc(brand)}</strong> · Seamless Wallet API <code>16ms</code></span>
    </div>
    <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
      <label>Lavagna (Overround / Hold):
        <select id="sel-margin" class="ctrl-sel">
          <option value="1.04">104.0% (Hold ~3.8% · Sharp/VIP)</option>
          <option value="1.065" selected>106.5% (Hold ~6.1% · EU Standard)</option>
          <option value="1.095">109.5% (Hold ~8.7% · High Tax Market)</option>
        </select>
      </label>
      <label>Skin Brand:
        <select id="sel-skin" class="ctrl-sel">
          <option value="#3b82f6">Royal Blue</option>
          <option value="#10b981">Emerald Turf</option>
          <option value="#f59e0b">Imperial Gold</option>
          <option value="#e11d48">Crimson Derby</option>
        </select>
      </label>
      <span style="padding:2px 7px;border-radius:6px;border:1px solid #ef4444;color:#fca5a5;font-weight:700;">18+</span>
    </div>
  </header>

  <main class="wrap">
    <section class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h2 style="margin:0;font-size:16px;">${esc(brand)} — iFrame Widget Scommesse B2B</h2>
        <span id="overround-pill" style="font-size:12px;font-weight:800;color:var(--accent);">Lavagna reale: 106.5%</span>
      </div>
      <div id="b2b-matches"></div>
    </section>

    <aside style="display:flex;flex-direction:column;gap:12px;">
      <div class="card">
        <div style="font-size:12px;color:var(--muted);">Wallet Seamless Operatore</div>
        <div id="b2b-bal" style="font-size:20px;font-weight:900;margin:4px 0 10px;">€1.000,00</div>
        <div id="b2b-sel" style="font-size:12px;color:var(--muted);margin-bottom:10px;">Seleziona una quota per testare la chiamata <code>POST /wallet/debit</code></div>
        <button id="b2b-bet" style="width:100%;height:40px;border-radius:10px;border:none;background:var(--accent);color:#fff;font-weight:800;cursor:pointer;">Test Bet €25 via Seamless API</button>
      </div>
      <div class="card">
        <div style="font-size:11px;font-weight:700;color:var(--muted);margin-bottom:6px;">WEBHOOK S2S SEAMLESS WALLET LOG</div>
        <div id="api-log" class="api-log">&gt; Ready: tenant=${esc(brand)} · SLA 99.99%</div>
      </div>
    </aside>
  </main>

  <footer class="footer">
    <span><strong>18+ Gioco Responsabile</strong> · Modulo B2B con limiti giocatore sincronizzati via PAM API.</span>
    <span>${esc(jurisdiction)} · GLI-33 Event Wagering &amp; MTS Risk Shield</span>
  </footer>

  <script>
    (() => {
      // Fair probabilities (sum = 1.00)
      const BASE = [
        { id: 'b1', name: 'Inter Milano vs Juventus (Serie A)', p: [0.44, 0.29, 0.27] },
        { id: 'b2', name: 'Real Madrid vs Bayern Monaco (UCL)', p: [0.46, 0.26, 0.28] },
        { id: 'b3', name: 'Arsenal vs Manchester City (EPL)', p: [0.38, 0.28, 0.34] },
        { id: 'b4', name: 'SSC Napoli vs AS Roma (Serie A)', p: [0.49, 0.27, 0.24] }
      ];
      let overround = 1.065, bal = 1000, picked = null;

      function calcOdd(prob) {
        return Math.max(1.05, +(1 / (prob * overround)).toFixed(2));
      }

      function render() {
        document.getElementById('overround-pill').textContent = 'Lavagna reale: ' + (overround * 100).toFixed(1) + '%';
        document.getElementById('b2b-matches').innerHTML = BASE.map(m => {
          const labels = ['1', 'X', '2'];
          return '<div class="m-row"><div><strong style="font-size:13px;">' + m.name + '</strong><div style="font-size:11px;color:var(--muted);">Feed MTS Sub-Second · Cashout API Ready</div></div>' +
            '<div style="display:flex;gap:6px;">' +
              m.p.map((pr, idx) => {
                const odd = calcOdd(pr);
                const k = m.id + ':' + labels[idx];
                const act = picked && picked.key === k;
                return '<button class="o-btn ' + (act ? 'active' : '') + '" data-k="' + k + '" data-n="' + m.name + ' [' + labels[idx] + ']" data-o="' + odd + '"><div style="font-size:10px;opacity:0.75;">' + labels[idx] + '</div><div style="font-size:13px;font-weight:800;">' + odd.toFixed(2) + '</div></button>';
              }).join('') +
            '</div></div>';
        }).join('');
      }

      document.addEventListener('click', (e) => {
        const b = e.target.closest('[data-k]');
        if (b) {
          picked = { key: b.dataset.k, name: b.dataset.n, odd: parseFloat(b.dataset.o) };
          document.getElementById('b2b-sel').innerHTML = 'Selezione: <strong style="color:#fff;">' + picked.name + ' @' + picked.odd.toFixed(2) + '</strong>';
          render();
        }
      });

      document.getElementById('sel-margin').onchange = (e) => {
        overround = parseFloat(e.target.value);
        picked = null;
        render();
      };
      document.getElementById('sel-skin').onchange = (e) => {
        document.documentElement.style.setProperty('--accent', e.target.value);
      };

      document.getElementById('b2b-bet').onclick = () => {
        if (!picked) { alert('Clicca prima una quota nella lavagna B2B!'); return; }
        if (bal < 25) return;
        bal -= 25;
        document.getElementById('b2b-bal').textContent = '€' + bal.toFixed(2).replace('.', ',');
        const tx = 'tx_' + Math.random().toString(36).slice(2, 9);
        const log = document.getElementById('api-log');
        log.innerHTML = '&gt; POST /v2/wallet/debit {tx:"' + tx + '", stake:25.00, odd:' + picked.odd.toFixed(2) + '} → 200 OK (14ms)<br>' + log.innerHTML;
      };

      render();
    })();
  </script>
</body>
</html>`;
  }

  // =========================================================================
  // 3. TRADING DESK & MTS RISK RADAR CONSOLE (LIVE LIABILITY & SHARP PROFILER)
  // =========================================================================
  function buildTradingConsoleHtml(opts = {}) {
    const brand = opts.brand || 'OddsCore MTS';
    const jurisdiction = opts.jurisdiction || 'IBIA Betting Integrity & GLI-33 Trading Control';

    return `<!DOCTYPE html>
<html lang="it" data-sb-kind="trading">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Trading Desk &amp; Risk Console MTS — ${esc(brand)}</title>
  <style>
    :root { --bg: #070b12; --card: #101725; --border: #223049; --text: #f1f5f9; --muted: #94a3b8; }
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--text); display: flex; flex-direction: column; }
    .top { padding: 10px 16px; background: #0d1422; border-bottom: 1px solid var(--border); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; }
    .grid { flex: 1; max-width: 1200px; width: 100%; margin: 0 auto; padding: 14px; display: grid; grid-template-columns: 1.35fr 1fr; gap: 14px; }
    @media (max-width: 860px) { .grid { grid-template-columns: 1fr; } }
    .panel { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 14px; }
    .btn { padding: 6px 12px; border-radius: 8px; border: 1px solid var(--border); background: #172236; color: #fff; font-size: 12px; font-weight: 700; cursor: pointer; }
    .btn-stop { background: #dc2626; border-color: #ef4444; }
    .btn-stop.suspended { background: #f59e0b; color: #1a1000; border-color: #f59e0b; }
    .liab-row { padding: 10px; border-radius: 10px; background: #0a0f1a; border: 1px solid var(--border); margin-bottom: 8px; font-size: 12px; }
    .ticket { padding: 9px; border-radius: 9px; background: #0a0f1a; border: 1px solid var(--border); margin-bottom: 7px; font-size: 12px; }
    .tag { padding: 2px 6px; border-radius: 5px; font-size: 10px; font-weight: 800; }
    .tag-sharp { background: rgba(239,68,68,0.2); color: #fca5a5; border: 1px solid #ef4444; }
    .tag-vip { background: rgba(245,158,11,0.2); color: #fde047; border: 1px solid #f59e0b; }
    .tag-rec { background: rgba(34,197,94,0.18); color: #86efac; border: 1px solid #22c55e; }
    .footer { padding: 9px 16px; border-top: 1px solid var(--border); font-size: 11px; color: var(--muted); display: flex; flex-wrap: wrap; justify-content: space-between; }
  </style>
</head>
<body>
  <header class="top">
    <div style="display:flex;align-items:center;gap:10px;">
      <strong style="font-size:15px;">📡 ${esc(brand)} — LIVE TRADING &amp; MTS RISK DESK</strong>
      <span id="desk-status" style="font-size:11px;padding:2px 8px;border-radius:999px;background:rgba(34,197,94,0.18);color:#4ade80;font-weight:800;">MERCATI APERTI</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;">
      <button id="btn-betstop" class="btn btn-stop">🛑 GLOBAL BET-STOP</button>
      <span style="font-size:11px;padding:2px 7px;border-radius:6px;border:1px solid #ef4444;color:#fca5a5;font-weight:700;">18+ RG Monitor</span>
    </div>
  </header>

  <main class="grid">
    <section class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin:0;font-size:14px;">Esposizione Live (Liability) · Finale Champions: Inter vs Real Madrid</h3>
        <span style="font-size:12px;color:#4ade80;font-weight:700;">Handle Match: €428.500</span>
      </div>
      <label style="font-size:12px;color:var(--muted);display:block;margin-bottom:10px;">
        Bilanciamento Quota Casa (Bias Trader): <strong id="bias-lbl" style="color:#fff;">0.00</strong>
        <input id="bias-slider" type="range" min="-0.30" max="0.30" step="0.05" value="0" style="width:100%;margin-top:4px;" />
      </label>
      <div id="liab-box"></div>
      <button id="btn-rebalance" class="btn" style="width:100%;margin-top:6px;">⚡ Auto-Bilancia Esposizione con AI Pricing</button>
    </section>

    <section class="panel">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin:0;font-size:14px;">Flusso Ticket Live B2C + B2B (MTS Profiler)</h3>
        <span style="font-size:11px;color:var(--muted);">Stake Factoring</span>
      </div>
      <div id="ticker-box"></div>
    </section>
  </main>

  <footer class="footer">
    <span><strong>18+ Gioco Responsabile &amp; Affordability</strong> · Alert automatici su pattern compulsivi e match-fixing IBIA.</span>
    <span>${esc(jurisdiction)} · GLI-33 Trading Audit Trail</span>
  </footer>

  <script>
    (() => {
      let suspended = false, bias = 0;
      const OUTCOMES = [
        { k: '1 (Inter)', baseOdd: 2.55, stakes: 192000 },
        { k: 'X (Pareggio)', baseOdd: 3.10, stakes: 94500 },
        { k: '2 (Real Madrid)', baseOdd: 2.75, stakes: 142000 }
      ];
      const TICKETS = [
        { id: 981, user: 'Player_IT_442 (B2C)', seg: 'SHARP / ARB', cls: 'tag-sharp', stake: '€2.400', pick: 'Over 2.5 @1.76 (Late 0.4s)', factor: 0.15, limited: false },
        { id: 982, user: 'VIP_Milano_09 (B2C)', seg: 'VIP PLATINUM', cls: 'tag-vip', stake: '€5.000', pick: 'Inter Vincente @2.55', factor: 1.0, limited: false },
        { id: 983, user: 'Op_EuroBet_88 (B2B)', seg: 'RECREATIONAL', cls: 'tag-rec', stake: '€35', pick: 'Multipla 5 Eventi @14.20', factor: 1.0, limited: false },
        { id: 984, user: 'Syndicate_Bot_12 (B2B)', seg: 'COURTSIDING', cls: 'tag-sharp', stake: '€1.800', pick: 'ITF Tennis Next Point @2.10', factor: 0.05, limited: false }
      ];

      function renderLiab() {
        const totHandle = OUTCOMES.reduce((a, o) => a + o.stakes, 0);
        document.getElementById('liab-box').innerHTML = OUTCOMES.map((o, idx) => {
          const adj = idx === 0 ? bias : idx === 2 ? -bias : 0;
          const odd = Math.max(1.25, +(o.baseOdd + adj).toFixed(2));
          const payout = o.stakes * odd;
          const netPl = totHandle - payout;
          return '<div class="liab-row">' +
            '<div style="display:flex;justify-content:space-between;"><strong>' + o.k + ' · Quota <span style="color:#60a5fa;">@' + odd.toFixed(2) + '</span></strong>' +
            '<strong style="color:' + (netPl >= 0 ? '#4ade80' : '#f87171') + '">P&amp;L Book: ' + (netPl >= 0 ? '+' : '') + '€' + Math.round(netPl).toLocaleString('it-IT') + '</strong></div>' +
            '<div style="font-size:11px;color:var(--muted);margin-top:4px;">Giocato: €' + o.stakes.toLocaleString('it-IT') + ' · Esposizione Payout: €' + Math.round(payout).toLocaleString('it-IT') + '</div>' +
          '</div>';
        }).join('');
      }

      function renderTickets() {
        document.getElementById('ticker-box').innerHTML = TICKETS.map((t, i) =>
          '<div class="ticket">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>' + t.user + '</strong><span class="tag ' + t.cls + '">' + t.seg + '</span></div>' +
            '<div style="margin:5px 0;color:var(--muted);">' + t.pick + ' · Richiesto: <strong style="color:#fff;">' + t.stake + '</strong></div>' +
            (t.limited
              ? '<div style="color:#fde047;font-weight:700;">✓ Stake Factor ' + t.factor + '× applicato e profilo isolato MTS</div>'
              : '<div style="display:flex;gap:6px;"><button class="btn" data-lim="' + i + '" style="padding:4px 9px;font-size:11px;">Limita Stake (' + t.factor + '×)</button><button class="btn" data-ok="' + i + '" style="padding:4px 9px;font-size:11px;background:#15803d;">Accetta</button></div>') +
          '</div>'
        ).join('');
      }

      document.getElementById('bias-slider').oninput = (e) => {
        bias = parseFloat(e.target.value);
        document.getElementById('bias-lbl').textContent = (bias >= 0 ? '+' : '') + bias.toFixed(2);
        renderLiab();
      };
      document.getElementById('btn-rebalance').onclick = () => {
        bias = -0.25;
        document.getElementById('bias-slider').value = '-0.25';
        document.getElementById('bias-lbl').textContent = '-0.25 (Bilanciato AI)';
        renderLiab();
      };
      document.getElementById('btn-betstop').onclick = (e) => {
        suspended = !suspended;
        e.currentTarget.classList.toggle('suspended', suspended);
        e.currentTarget.textContent = suspended ? '▶ RIAPRI MERCATI' : '🛑 GLOBAL BET-STOP';
        const st = document.getElementById('desk-status');
        st.textContent = suspended ? 'BET-STOP ATTIVO (QUOTE SOSPESE)' : 'MERCATI APERTI';
        st.style.color = suspended ? '#fde047' : '#4ade80';
      };

      document.addEventListener('click', (e) => {
        const l = e.target.closest('[data-lim]');
        if (l) { TICKETS[Number(l.dataset.lim)].limited = true; renderTickets(); return; }
        const ok = e.target.closest('[data-ok]');
        if (ok) { TICKETS.splice(Number(ok.dataset.ok), 1); renderTickets(); }
      });

      renderLiab();
      renderTickets();
    })();
  </script>
</body>
</html>`;
  }

  // =========================================================================
  // 4. B2C ACQUISITION & AFFILIATE BIG-MATCH PROMO LANDING
  // =========================================================================
  function buildPromoLandingHtml(opts = {}) {
    const brand = opts.brand || 'GoalBet24';
    const accent = opts.accent || '#f59e0b';
    const jurisdiction = opts.jurisdiction || 'ADM / MGA Licensed Sportsbook · 18+';

    return `<!DOCTYPE html>
<html lang="it" data-sb-kind="promo">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(brand)} Promo Big-Match — Bonus Benvenuto Sport &amp; Quota Maggiorata</title>
  <style>
    :root { --accent: ${accent}; --bg: #080c16; --card: #121a2d; --border: #243352; --text: #f8fafc; --muted: #94a3b8; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--text); }
    .wrap { max-width: 980px; margin: 0 auto; padding: 20px; }
    .hero {
      padding: 28px; border-radius: 22px;
      background: radial-gradient(circle at 80% 20%, rgba(245,158,11,0.25), transparent 60%), linear-gradient(135deg, #13203d, #0a1020);
      border: 1px solid var(--accent); display: grid; grid-template-columns: 1.3fr 1fr; gap: 20px; align-items: center;
    }
    @media (max-width: 740px) { .hero { grid-template-columns: 1fr; } }
    .calc-box { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 18px; }
    .cta { width: 100%; height: 46px; border-radius: 12px; border: none; background: var(--accent); color: #120d00; font-size: 15px; font-weight: 900; cursor: pointer; margin-top: 12px; }
    .grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 18px; }
    @media (max-width: 680px) { .grid3 { grid-template-columns: 1fr; } }
    .feat { padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--border); font-size: 12px; }
  </style>
</head>
<body>
  <div class="wrap">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
      <strong style="font-size:18px;">⚽ ${esc(brand)}<span style="color:var(--accent);">.SPORT</span></strong>
      <span style="font-size:11px;padding:3px 9px;border-radius:6px;border:1px solid #ef4444;color:#fca5a5;font-weight:800;">18+ GIOCO RESPONSABILE</span>
    </div>

    <section class="hero">
      <div>
        <span style="font-size:11px;font-weight:800;color:var(--accent);letter-spacing:0.06em;">PROMO ESCLUSIVA AFFILIAZIONE FTD</span>
        <h1 style="margin:8px 0;font-size:clamp(24px,4vw,36px);line-height:1.12;">100% Bonus Primo Deposito fino a €500 + €25 FreeBet Live</h1>
        <p style="font-size:13px;color:var(--muted);line-height:1.5;">Prelievi istantanei, Cashout anche sulle Multiple fino a 20 eventi e Early Payout automatico sul doppio vantaggio!</p>
        <div style="font-size:11px;color:#cbd5e1;margin-top:8px;">T&amp;C trasparenti: Rollover 6× su quota minima 1.75 entro 30 giorni · S2S Tracking attivo.</div>
      </div>

      <div class="calc-box">
        <div style="font-size:13px;font-weight:800;margin-bottom:8px;">Simula il tuo Primo Deposito (FTD)</div>
        <label style="font-size:12px;color:var(--muted);">Deposito iniziale: <strong id="dep-val" style="color:#fff;">€100</strong></label>
        <input id="dep-range" type="range" min="20" max="500" step="10" value="100" style="width:100%;margin:8px 0;" />
        <div style="padding:10px;border-radius:10px;background:#080c16;border:1px solid var(--border);font-size:12px;space-y:4px;">
          <div style="display:flex;justify-content:space-between;"><span>Bonus Sport 100%:</span><strong id="b-amt" style="color:var(--accent);">€100</strong></div>
          <div style="display:flex;justify-content:space-between;margin-top:4px;"><span>FreeBet Big-Match:</span><strong style="color:#4ade80;">+€25</strong></div>
          <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:14px;"><span>Budget Totale Giocabile:</span><strong id="tot-amt">€225</strong></div>
        </div>
        <button id="btn-ftd" class="cta">APRI CONTO IN 30 SECONDI</button>
        <div id="ftd-msg" style="margin-top:8px;font-size:12px;color:#4ade80;text-align:center;display:none;">✓ Postback FTD S2S inviato &amp; Bonus attivato in demo!</div>
      </div>
    </section>

    <section class="grid3">
      <div class="feat"><strong>⚡ Cashout &amp; Bet Builder</strong><p style="color:var(--muted);margin:5px 0 0;">Combina fino a 12 mercati sullo stesso match di Serie A, Champions o NBA.</p></div>
      <div class="feat"><strong>🏆 Bonus Multipla +150%</strong><p style="color:var(--muted);margin:5px 0 0;">Maggiorazione progressiva sulle schedine a partire da 3 selezioni (@1.25+).</p></div>
      <div class="feat"><strong>🛡️ Licenza &amp; Tutela 18+</strong><p style="color:var(--muted);margin:5px 0 0;">${esc(jurisdiction)}. Limiti deposito obbligatori e autoesclusione immediata.</p></div>
    </section>
  </div>

  <script>
    (() => {
      const r = document.getElementById('dep-range');
      r.addEventListener('input', () => {
        const v = Number(r.value);
        document.getElementById('dep-val').textContent = '€' + v;
        document.getElementById('b-amt').textContent = '€' + v;
        document.getElementById('tot-amt').textContent = '€' + (v * 2 + 25);
      });
      document.getElementById('btn-ftd').addEventListener('click', (e) => {
        e.currentTarget.textContent = '✓ CONTO DEMO REGISTRATO!';
        document.getElementById('ftd-msg').style.display = 'block';
      });
    })();
  </script>
</body>
</html>`;
  }

  function buildDeliverableHtml(opts = {}) {
    switch (opts.kind) {
      case 'b2b': return buildB2BTurnkeyHtml(opts);
      case 'trading': return buildTradingConsoleHtml(opts);
      case 'promo': return buildPromoLandingHtml(opts);
      case 'b2c':
      default:
        return buildB2CSportsbookHtml(opts);
    }
  }

  window.ApexB2BBuilders = {
    detectDeliverableRequest,
    classifyHtmlKind,
    auditHtmlCompliance,
    buildB2CSportsbookHtml,
    buildB2BTurnkeyHtml,
    buildTradingConsoleHtml,
    buildPromoLandingHtml,
    buildDeliverableHtml
  };
})();
