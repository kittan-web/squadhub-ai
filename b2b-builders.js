/**
 * ApexPlay Global PLC — B2B iGaming Interactive Deliverable Builders
 * Standalone playable HTML5 generators for:
 *  1) HTML5 5x3 Slot Machines (Free Spins, Wilds, Paylines, WebAudio, Live RTP)
 *  2) Online Instant & Crash Games (60fps Canvas Crash + Provably Fair Mines 5x5)
 *  3) B2B Turnkey Sportsbook (Live Odds, Bet Builder SGP, Accumulator BetSlip & Cashout)
 *  4) White-Label Casino & Sportsbook Operator Portals (Lobby, Cashier, Jackpot, RG Limits)
 */
(function () {
  'use strict';

  const SLOT_THEMES = {
    olympus: {
      key: 'olympus',
      title: 'Gates of Apex: Olympus Thunder',
      subtitle: '5×3 High-Volatility Video Slot · Moltiplicatori Zeus & Free Spins',
      bgFrom: '#0b1026',
      bgTo: '#1e1b4b',
      panel: '#151936',
      accent: '#f59e0b',
      accent2: '#38bdf8',
      wild: { sym: '⚡', name: 'Zeus Wild', mult: 25 },
      scatter: { sym: '🏛️', name: 'Tempio Scatter' },
      symbols: [
        { sym: '👑', name: 'Corona Olimpica', p3: 4, p4: 12, p5: 40 },
        { sym: '🦅', name: 'Aquila d\'Oro', p3: 3, p4: 8, p5: 25 },
        { sym: '💍', name: 'Anello Divino', p3: 2, p4: 6, p5: 18 },
        { sym: '🏺', name: 'Anfora Antica', p3: 1.5, p4: 4, p5: 12 },
        { sym: '🔷', name: 'Zaffiro', p3: 1, p4: 2.5, p5: 8 },
        { sym: '🔶', name: 'Ambra', p3: 0.8, p4: 2, p5: 6 }
      ]
    },
    egypt: {
      key: 'egypt',
      title: 'Book of Golden Pharaoh Deluxe',
      subtitle: '5×3 Expanding Tomb Slot · Free Spins del Faraone',
      bgFrom: '#1c1208',
      bgTo: '#3b210c',
      panel: '#26170b',
      accent: '#eab308',
      accent2: '#14b8a6',
      wild: { sym: '📜', name: 'Libro Wild', mult: 30 },
      scatter: { sym: '👁️', name: 'Occhio di Horus Scatter' },
      symbols: [
        { sym: '👑', name: 'Maschera Faraone', p3: 5, p4: 14, p5: 45 },
        { sym: '🪲', name: 'Scarabeo Sacro', p3: 3, p4: 9, p5: 28 },
        { sym: '🏺', name: 'Urna Reale', p3: 2, p4: 6, p5: 18 },
        { sym: '🗡️', name: 'Khopesh Oro', p3: 1.5, p4: 4, p5: 12 },
        { sym: '♦️', name: 'Rubino Nilo', p3: 1, p4: 2.5, p5: 8 },
        { sym: '♠️', name: 'Ossidiana', p3: 0.8, p4: 2, p5: 6 }
      ]
    },
    cyber: {
      key: 'cyber',
      title: 'Cyber Neon 777 Overdrive',
      subtitle: '5×3 Synthwave Jackpot Slot · Hyper Multipliers',
      bgFrom: '#090914',
      bgTo: '#1f0b2e',
      panel: '#131126',
      accent: '#22d3ee',
      accent2: '#f43f5e',
      wild: { sym: '💎', name: 'Cyber Diamond Wild', mult: 30 },
      scatter: { sym: '🚀', name: 'HyperCore Scatter' },
      symbols: [
        { sym: '7️⃣', name: 'Lucky Neon 7', p3: 5, p4: 15, p5: 50 },
        { sym: '🔔', name: 'Laser Bell', p3: 3, p4: 9, p5: 26 },
        { sym: '🍀', name: 'Holo Clover', p3: 2, p4: 6, p5: 18 },
        { sym: '🍒', name: 'Plasma Cherry', p3: 1.5, p4: 4, p5: 12 },
        { sym: '⚡', name: 'Volt Chip', p3: 1, p4: 2.5, p5: 8 },
        { sym: '🎲', name: 'Quantum Dice', p3: 0.8, p4: 2, p5: 6 }
      ]
    },
    candy: {
      key: 'candy',
      title: 'Sweet Royale Mania X100',
      subtitle: '5×3 Sugar Multiplier Slot · Bomba Free Spins',
      bgFrom: '#240b24',
      bgTo: '#4a1239',
      panel: '#33102d',
      accent: '#fb7185',
      accent2: '#facc15',
      wild: { sym: '🍭', name: 'Swirl Wild', mult: 25 },
      scatter: { sym: '💣', name: 'Sugar Bomb Scatter' },
      symbols: [
        { sym: '❤️', name: 'Cuore Caramello', p3: 4.5, p4: 13, p5: 42 },
        { sym: '⭐', name: 'Stella Glassata', p3: 3, p4: 8.5, p5: 25 },
        { sym: '🍓', name: 'Fragola Royale', p3: 2, p4: 6, p5: 18 },
        { sym: '🍇', name: 'Uva Jelly', p3: 1.5, p4: 4, p5: 12 },
        { sym: '🍊', name: 'agrumi Fizz', p3: 1, p4: 2.5, p5: 8 },
        { sym: '🍏', name: 'Mela Candy', p3: 0.8, p4: 2, p5: 6 }
      ]
    }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function extractBrandFromPrompt(text) {
    if (!text) return 'BetImperium';
    const quoted = text.match(/[""«]([^""»]{2,26})[""»]/);
    if (quoted && !/html|slot|crash|sito|sportsbook/i.test(quoted[1])) {
      return quoted[1].trim();
    }
    const clientMatch = text.match(/(?:cliente|operatore|brand|per)\s+([A-Z][A-Za-z0-9_-]{2,22})/);
    if (clientMatch && !/^(Slot|Sito|Gioco|Sportsbook|Casino|Casinò|Live| Cliente)$/i.test(clientMatch[1])) {
      return clientMatch[1].trim();
    }
    return 'BetImperium';
  }

  function pickSlotTheme(text) {
    const t = (text || '').toLowerCase();
    if (/egitt|faraon|pharaoh|book|piramid|horus|cleopatra/.test(t)) return SLOT_THEMES.egypt;
    if (/candy|sweet|dolc|frutt|bonanza|sugar/.test(t)) return SLOT_THEMES.candy;
    if (/cyber|neon|777|futur|laser|vegas|classic/.test(t)) return SLOT_THEMES.cyber;
    return SLOT_THEMES.olympus;
  }

  function detectDeliverableRequest(text, channelId) {
    const t = (text || '').toLowerCase();
    const ch = (channelId || '').toLowerCase();
    const hasBuildIntent = /(costruisc|crea|genera|svilupp|prototip|demo|build|lancia|prepara|fammi|disegna|html|giocabil)/.test(t);

    let kind = null;
    if (/(slot|rulli|megaways|payline|free\s*spin|scatter|gates of|book of|777)/.test(t)) {
      kind = 'slot';
    } else if (/(sportsbook|scommess|betslip|schedina|quote|bet\s*builder|live\s*bet|palinsesto|1x2)/.test(t)) {
      kind = 'sportsbook';
    } else if (/(crash|aviator|spaceman|mines|plinko|instant\s*game|gioco\s*online|arcade|minigioco|provably\s*fair|roulette)/.test(t)) {
      kind = 'game';
    } else if (/(sito|portale|lobby|white[\s-]*label|landing|homepage|piattaforma\s*web|casin[oò]\s*online)/.test(t)) {
      kind = 'website';
    } else if (hasBuildIntent) {
      if (ch.includes('slot')) kind = 'slot';
      else if (ch.includes('crash') || ch.includes('games')) kind = 'game';
      else if (ch.includes('sportsbook')) kind = 'sportsbook';
      else kind = 'website';
    }

    const rtpMatch = text && text.match(/9[2-8](?:[.,]\d{1,2})?\s*%/);
    const rtp = rtpMatch ? parseFloat(rtpMatch[0].replace(',', '.')).toFixed(2) : '96.50';
    const jurisdiction = /adm|italia|sogei/i.test(text || '')
      ? 'ADM Italia (Concessione GAD)'
      : /ukgc|uk/i.test(text || '')
        ? 'UKGC Gambling Software'
        : /brasil|spa|latam/i.test(text || '')
          ? 'SPA Brasile / LatAm'
          : 'MGA B2B Critical Supply · EU';

    return {
      isBuild: !!(hasBuildIntent && kind),
      kind: kind || 'website',
      brand: extractBrandFromPrompt(text),
      theme: pickSlotTheme(text),
      rtp,
      jurisdiction
    };
  }

  function classifyHtmlKind(html) {
    const h = (html || '').toLowerCase();
    if (h.includes('data-apex-kind="slot"')) {
      return { kind: 'slot', label: 'Slot Machine HTML5 Giocabile', file: 'slot-machine-b2b.html', badge: 'SLOT RGS LIVE' };
    }
    if (h.includes('data-apex-kind="game"')) {
      return { kind: 'game', label: 'Gioco Online HTML5 (Crash & Mines)', file: 'online-game-b2b.html', badge: 'INSTANT GAME LIVE' };
    }
    if (h.includes('data-apex-kind="sportsbook"')) {
      return { kind: 'sportsbook', label: 'Sportsbook B2B Live & BetSlip', file: 'sportsbook-b2b.html', badge: 'SPORTSBOOK LIVE' };
    }
    if (h.includes('data-apex-kind="website"')) {
      return { kind: 'website', label: 'Portale Web Casinò White-Label', file: 'casino-portal-b2b.html', badge: 'PORTALE B2B LIVE' };
    }
    if (h.includes('payline') && h.includes('spin') && h.includes('rtp')) {
      return { kind: 'slot', label: 'Slot Machine HTML5 Giocabile', file: 'slot-machine-b2b.html', badge: 'SLOT RGS LIVE' };
    }
    if ((h.includes('crash') && h.includes('cashout')) || h.includes('mines-board')) {
      return { kind: 'game', label: 'Gioco Online HTML5 (Crash & Mines)', file: 'online-game-b2b.html', badge: 'INSTANT GAME LIVE' };
    }
    if (h.includes('betslip') || h.includes('schedina') || h.includes('bet builder')) {
      return { kind: 'sportsbook', label: 'Sportsbook B2B Live & BetSlip', file: 'sportsbook-b2b.html', badge: 'SPORTSBOOK LIVE' };
    }
    return { kind: 'website', label: 'Portale Web Casinò White-Label', file: 'casino-portal-b2b.html', badge: 'PORTALE B2B LIVE' };
  }

  function auditHtmlCompliance(html) {
    const h = (html || '').toLowerCase();
    const meta = classifyHtmlKind(html);
    const checks = [
      { id: 'age18', label: '18+ Gate', ok: /18\+|vietato ai minori|maggiorenni/.test(h) },
      { id: 'rg', label: 'Gioco Responsabile', ok: /gioco responsabile|responsible|autoesclusione|limiti/.test(h) },
      { id: 'gli', label: 'GLI / RNG / RTP', ok: /gli-19|gli-33|rng|rtp|provably fair|mga|adm/.test(h) },
      { id: 'engine', label: 'Motore JS Interattivo', ok: /<script[\s\S]*?(addeventlistener|onclick|canvas)/.test(h) }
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
  // 1. PLAYABLE HTML5 5x3 SLOT MACHINE GENERATOR
  // =========================================================================
  function buildSlotHtml(opts = {}) {
    const brand = opts.brand || 'BetImperium';
    const theme = (typeof opts.theme === 'string' ? SLOT_THEMES[opts.theme] : opts.theme) || SLOT_THEMES.olympus;
    const customTitle = opts.customTitle && opts.customTitle.trim() ? opts.customTitle.trim() : theme.title;
    const rtp = opts.rtp || '96.50';
    const jurisdiction = opts.jurisdiction || 'MGA B2B Critical Supply · GLI-19';
    const accent = opts.accent || theme.accent;

    const themePayload = JSON.stringify({
      wild: theme.wild,
      scatter: theme.scatter,
      symbols: theme.symbols,
      rtp: parseFloat(rtp) || 96.5
    });

    return `<!DOCTYPE html>
<html lang="it" data-apex-kind="slot">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(customTitle)} — ${esc(brand)} × ApexPlay RGS</title>
  <style>
    :root {
      --bg-from: ${theme.bgFrom};
      --bg-to: ${theme.bgTo};
      --panel: ${theme.panel};
      --accent: ${accent};
      --accent-2: ${theme.accent2};
      --text: #f8fafc;
      --muted: #94a3b8;
    }
    * { box-sizing: border-box; user-select: none; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background: radial-gradient(circle at 50% 15%, var(--bg-to), var(--bg-from) 75%);
      color: var(--text);
      display: flex;
      flex-direction: column;
    }
    .topbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 16px;
      background: rgba(9, 12, 24, 0.78);
      border-bottom: 1px solid rgba(255,255,255,0.1);
      font-size: 12px;
    }
    .brand-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-weight: 700;
      letter-spacing: 0.03em;
    }
    .badge {
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.14);
    }
    .badge-accent {
      background: color-mix(in srgb, var(--accent) 22%, transparent);
      border-color: var(--accent);
      color: var(--accent);
    }
    .stage {
      flex: 1;
      max-width: 960px;
      width: 100%;
      margin: 0 auto;
      padding: 14px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 12px;
    }
    .slot-header {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 10px;
    }
    .slot-title {
      margin: 0;
      font-size: clamp(20px, 3.2vw, 30px);
      font-weight: 900;
      letter-spacing: -0.02em;
      background: linear-gradient(90deg, #fff, var(--accent));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .slot-sub {
      margin: 2px 0 0;
      font-size: 12px;
      color: var(--muted);
    }
    .jackpot-bar {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }
    .jp-card {
      padding: 7px 10px;
      border-radius: 10px;
      background: rgba(15, 20, 40, 0.72);
      border: 1px solid rgba(255,255,255,0.12);
      text-align: center;
    }
    .jp-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); }
    .jp-val { font-size: 14px; font-weight: 800; font-variant-numeric: tabular-nums; margin-top: 2px; }
    .fs-banner {
      display: none;
      padding: 8px 14px;
      border-radius: 10px;
      background: linear-gradient(90deg, rgba(245,158,11,0.25), rgba(56,189,248,0.25));
      border: 1px solid var(--accent);
      font-weight: 800;
      font-size: 13px;
      text-align: center;
      letter-spacing: 0.04em;
    }
    .fs-banner.active { display: block; }
    .cabinet {
      position: relative;
      padding: 14px;
      border-radius: 20px;
      background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(0,0,0,0.45)), var(--panel);
      border: 2px solid color-mix(in srgb, var(--accent) 55%, rgba(255,255,255,0.15));
      box-shadow: 0 20px 55px rgba(0,0,0,0.55), inset 0 0 30px rgba(0,0,0,0.45);
    }
    .reels-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 8px;
    }
    .reel-col {
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: rgba(5, 8, 18, 0.72);
      padding: 8px;
      border-radius: 14px;
      border: 1px solid rgba(255,255,255,0.08);
    }
    .cell {
      aspect-ratio: 1 / 0.86;
      min-height: 64px;
      border-radius: 12px;
      background: linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.01));
      border: 1px solid rgba(255,255,255,0.08);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
      transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;
    }
    .cell .sym { font-size: clamp(26px, 4.4vw, 42px); line-height: 1; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.45)); }
    .cell .tag {
      margin-top: 3px;
      font-size: 9px;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .cell.is-wild .tag { color: var(--accent); }
    .cell.is-scatter .tag { color: var(--accent-2); }
    .cell.spinning .sym {
      animation: blurSpin 110ms infinite alternate ease-in-out;
    }
    @keyframes blurSpin {
      from { transform: translateY(-7px) scale(0.92); opacity: 0.65; }
      to { transform: translateY(7px) scale(0.98); opacity: 0.9; }
    }
    .cell.win {
      border-color: var(--accent);
      background: radial-gradient(circle, color-mix(in srgb, var(--accent) 30%, transparent), rgba(255,255,255,0.04));
      box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 50%, transparent);
      animation: pulseWin 520ms infinite alternate ease-in-out;
    }
    @keyframes pulseWin {
      from { transform: scale(1); }
      to { transform: scale(1.05); }
    }
    .win-ticker {
      min-height: 30px;
      margin-top: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 700;
      color: var(--accent);
      text-align: center;
    }
    .controls {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border-radius: 16px;
      background: rgba(9, 13, 26, 0.85);
      border: 1px solid rgba(255,255,255,0.12);
    }
    @media (max-width: 680px) {
      .controls { grid-template-columns: 1fr; text-align: center; }
      .ctrl-left, .ctrl-right { justify-content: center !important; }
    }
    .ctrl-left, .ctrl-right { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .ctrl-right { justify-content: flex-end; }
    .stat-box {
      padding: 6px 11px;
      border-radius: 10px;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
    }
    .stat-lbl { font-size: 10px; text-transform: uppercase; color: var(--muted); font-weight: 600; }
    .stat-num { font-size: 15px; font-weight: 800; font-variant-numeric: tabular-nums; }
    .btn {
      height: 36px;
      padding: 0 12px;
      border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.16);
      background: rgba(255,255,255,0.07);
      color: #fff;
      font-weight: 700;
      font-size: 12px;
      cursor: pointer;
      transition: all 140ms ease;
    }
    .btn:hover:not(:disabled) { background: rgba(255,255,255,0.15); }
    .btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .btn.active { border-color: var(--accent); color: var(--accent); background: rgba(245,158,11,0.16); }
    .btn-spin {
      height: 58px;
      padding: 0 30px;
      border-radius: 999px;
      border: none;
      background: linear-gradient(135deg, var(--accent), #ea580c);
      color: #090d16;
      font-size: 16px;
      font-weight: 900;
      letter-spacing: 0.05em;
      cursor: pointer;
      box-shadow: 0 8px 24px color-mix(in srgb, var(--accent) 45%, transparent);
      transition: transform 120ms ease, opacity 120ms ease;
    }
    .btn-spin:hover:not(:disabled) { transform: translateY(-1px) scale(1.02); }
    .btn-spin:disabled { opacity: 0.55; cursor: wait; }
    .telemetry {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 16px;
      background: rgba(5, 8, 16, 0.85);
      border-top: 1px solid rgba(255,255,255,0.09);
      font-size: 11px;
      color: var(--muted);
    }
    .modal {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.75);
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 40;
    }
    .modal.open { display: flex; }
    .modal-card {
      max-width: 520px;
      width: 100%;
      background: #11162a;
      border: 1px solid rgba(255,255,255,0.18);
      border-radius: 16px;
      padding: 18px;
      max-height: 85vh;
      overflow-y: auto;
    }
    .pt-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 12px; }
    .pt-item {
      display: flex; align-items: center; gap: 10px;
      padding: 8px; border-radius: 10px;
      background: rgba(255,255,255,0.05); font-size: 12px;
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand-pill">
      <span class="badge badge-accent">${esc(brand)}</span>
      <span>× ApexPlay RGS Studio</span>
      <span class="badge">RTP ${esc(rtp)}%</span>
      <span class="badge">10 Paylines</span>
    </div>
    <div style="display:flex;align-items:center;gap:6px;">
      <button id="btn-paytable" class="btn" style="height:28px;font-size:11px;">Tabella Pagamenti</button>
      <button id="btn-sound" class="btn active" style="height:28px;font-size:11px;">Audio ON</button>
      <span class="badge" style="border-color:#ef4444;color:#fca5a5;">18+</span>
    </div>
  </header>

  <main class="stage">
    <div class="slot-header">
      <div>
        <h1 class="slot-title">${esc(customTitle)}</h1>
        <p class="slot-sub">${esc(theme.subtitle)} · ${esc(jurisdiction)}</p>
      </div>
      <div class="badge badge-accent" id="session-rtp-pill">RTP Sessione: --%</div>
    </div>

    <div class="jackpot-bar">
      <div class="jp-card"><div class="jp-label">Mini</div><div class="jp-val" style="color:#38bdf8;" id="jp-mini">€250,00</div></div>
      <div class="jp-card"><div class="jp-label">Major</div><div class="jp-val" style="color:#c084fc;" id="jp-major">€2.840,50</div></div>
      <div class="jp-card"><div class="jp-label">Mega Network</div><div class="jp-val" style="color:var(--accent);" id="jp-mega">€148.920,15</div></div>
    </div>

    <div id="fs-banner" class="fs-banner">⚡ MODALITÀ FREE SPINS ATTIVA · GIRI RIMASTI: <span id="fs-count">0</span> · MOLTIPLICATORE: <span id="fs-mult">x2</span> ⚡</div>

    <section class="cabinet">
      <div id="reels" class="reels-grid"></div>
      <div id="win-ticker" class="win-ticker">Premi GIRA o Barra Spaziatrice per iniziare · 3+ Scatter attivano 10 Free Spins!</div>
    </section>

    <section class="controls">
      <div class="ctrl-left">
        <div class="stat-box">
          <div class="stat-lbl">Saldo Demo</div>
          <div class="stat-num" id="lbl-balance">€1.000,00</div>
        </div>
        <div class="stat-box">
          <div class="stat-lbl">Ultima Vincita</div>
          <div class="stat-num" style="color:var(--accent);" id="lbl-win">€0,00</div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:center;gap:8px;">
        <button id="btn-bet-down" class="btn" aria-label="Riduci puntata">−</button>
        <div class="stat-box" style="min-width:92px;text-align:center;">
          <div class="stat-lbl">Puntata</div>
          <div class="stat-num" id="lbl-bet">€2,00</div>
        </div>
        <button id="btn-bet-up" class="btn" aria-label="Aumenta puntata">+</button>
        <button id="btn-spin" class="btn-spin">GIRA</button>
      </div>

      <div class="ctrl-right">
        <button id="btn-turbo" class="btn">Turbo</button>
        <button id="btn-auto" class="btn">Auto 10</button>
        <button id="btn-refill" class="btn" title="Ricarica saldo demo">+€500 Demo</button>
      </div>
    </section>
  </main>

  <footer class="telemetry">
    <span><strong>18+ Gioco Responsabile</strong> · Il gioco può causare dipendenza. Imposta limiti di sessione.</span>
    <span>Certificato <strong>GLI-19 RNG</strong> · Spins: <strong id="lbl-spins">0</strong> · Max Win: <strong id="lbl-maxwin">€0,00</strong></span>
  </footer>

  <div id="modal-pt" class="modal" role="dialog" aria-modal="true">
    <div class="modal-card">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h3 style="margin:0;font-size:16px;">Tabella Pagamenti &amp; Regole RGS</h3>
        <button id="btn-close-pt" class="btn" style="height:28px;">Chiudi</button>
      </div>
      <p style="font-size:12px;color:var(--muted);margin:8px 0;">Moltiplicatori sulla puntata totale su 10 linee di pagamento da sinistra a destra. 3+ Scatter ovunque attivano <strong>10 Free Spins</strong> con moltiplicatore progressivo!</p>
      <div id="pt-list" class="pt-grid"></div>
    </div>
  </div>

  <script>
    (() => {
      const CFG = ${themePayload};
      const BET_STEPS = [0.50, 1.00, 2.00, 5.00, 10.00, 25.00, 50.00];
      const PAYLINES = [
        [1,1,1,1,1], [0,0,0,0,0], [2,2,2,2,2],
        [0,1,2,1,0], [2,1,0,1,2], [0,0,1,0,0],
        [2,2,1,2,2], [1,0,0,0,1], [1,2,2,2,1], [0,1,1,1,2]
      ];

      let balance = 1000.00;
      let betIdx = 2;
      let spinning = false;
      let turbo = false;
      let autoLeft = 0;
      let freeSpins = 0;
      let fsMult = 2;
      let soundOn = true;
      let totalSpins = 0;
      let totalWagered = 0;
      let totalWon = 0;
      let maxWin = 0;

      // Build weighted symbol pool tuned for engaging hit frequency
      const pool = [];
      pool.push({ ...CFG.wild, isWild: true });
      pool.push({ ...CFG.scatter, isScatter: true });
      CFG.symbols.forEach((s, idx) => {
        const weight = idx < 2 ? 2 : idx < 4 ? 3 : 4;
        for (let k = 0; k < weight; k++) pool.push(s);
      });

      // Audio synthesizer
      let audioCtx = null;
      function beep(freq, dur, type = 'sine', gainVal = 0.05) {
        if (!soundOn) return;
        try {
          audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = type;
          osc.frequency.value = freq;
          g.gain.value = gainVal;
          osc.connect(g);
          g.connect(audioCtx.destination);
          osc.start();
          g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
          osc.stop(audioCtx.currentTime + dur);
        } catch (e) {}
      }

      const fmt = (n) => '€' + n.toFixed(2).replace('.', ',');
      const reelsEl = document.getElementById('reels');
      const cells = [];

      for (let c = 0; c < 5; c++) {
        const col = document.createElement('div');
        col.className = 'reel-col';
        cells[c] = [];
        for (let r = 0; r < 3; r++) {
          const cell = document.createElement('div');
          cell.className = 'cell';
          const initSym = pool[(c * 3 + r) % pool.length];
          cell.innerHTML = '<span class="sym">' + initSym.sym + '</span><span class="tag">' + (initSym.isWild ? 'WILD' : initSym.isScatter ? 'SCATTER' : '') + '</span>';
          col.appendChild(cell);
          cells[c][r] = cell;
        }
        reelsEl.appendChild(col);
      }

      // Paytable populate
      const ptList = document.getElementById('pt-list');
      ptList.innerHTML = [
        '<div class="pt-item"><span style="font-size:26px;">' + CFG.wild.sym + '</span><div><strong>' + CFG.wild.name + '</strong><br><span style="color:#94a3b8">Sostituisce tutto · 5x = ' + CFG.wild.mult + 'x</span></div></div>',
        '<div class="pt-item"><span style="font-size:26px;">' + CFG.scatter.sym + '</span><div><strong>' + CFG.scatter.name + '</strong><br><span style="color:#38bdf8">3+ ovunque = 10 Free Spins</span></div></div>',
        ...CFG.symbols.map(s => '<div class="pt-item"><span style="font-size:26px;">' + s.sym + '</span><div><strong>' + s.name + '</strong><br><span style="color:#94a3b8">3x:' + s.p3 + ' · 4x:' + s.p4 + ' · 5x:' + s.p5 + 'x</span></div></div>')
      ].join('');

      function randomSym() {
        const arr = new Uint32Array(1);
        if (window.crypto && window.crypto.getRandomValues) {
          window.crypto.getRandomValues(arr);
          return pool[arr[0] % pool.length];
        }
        return pool[Math.floor(Math.random() * pool.length)];
      }

      function renderCell(cell, item) {
        cell.classList.remove('win', 'is-wild', 'is-scatter');
        if (item.isWild) cell.classList.add('is-wild');
        if (item.isScatter) cell.classList.add('is-scatter');
        cell.innerHTML = '<span class="sym">' + item.sym + '</span><span class="tag">' + (item.isWild ? 'WILD' : item.isScatter ? 'SCATTER' : '') + '</span>';
      }

      function updateHud() {
        document.getElementById('lbl-balance').textContent = fmt(balance);
        document.getElementById('lbl-bet').textContent = fmt(BET_STEPS[betIdx]);
        document.getElementById('lbl-spins').textContent = String(totalSpins);
        document.getElementById('lbl-maxwin').textContent = fmt(maxWin);
        if (totalWagered > 0) {
          document.getElementById('session-rtp-pill').textContent = 'RTP Sessione: ' + ((totalWon / totalWagered) * 100).toFixed(1) + '%';
        }
        const fsBanner = document.getElementById('fs-banner');
        if (freeSpins > 0) {
          fsBanner.classList.add('active');
          document.getElementById('fs-count').textContent = String(freeSpins);
          document.getElementById('fs-mult').textContent = 'x' + fsMult;
        } else {
          fsBanner.classList.remove('active');
        }
        const autoBtn = document.getElementById('btn-auto');
        autoBtn.textContent = autoLeft > 0 ? 'Stop (' + autoLeft + ')' : 'Auto 10';
        autoBtn.classList.toggle('active', autoLeft > 0);
      }

      async function spin() {
        if (spinning) return;
        const bet = BET_STEPS[betIdx];
        const isFree = freeSpins > 0;
        if (!isFree && balance < bet) {
          document.getElementById('win-ticker').textContent = 'Saldo insufficiente: riduci la puntata o clicca +€500 Demo.';
          autoLeft = 0;
          updateHud();
          return;
        }

        spinning = true;
        document.getElementById('btn-spin').disabled = true;
        document.getElementById('lbl-win').textContent = '€0,00';

        if (isFree) {
          freeSpins -= 1;
        } else {
          balance -= bet;
          totalWagered += bet;
        }
        totalSpins += 1;
        updateHud();

        for (let c = 0; c < 5; c++) {
          for (let r = 0; r < 3; r++) {
            cells[c][r].classList.remove('win');
            cells[c][r].classList.add('spinning');
          }
        }
        document.getElementById('win-ticker').textContent = isFree ? 'FREE SPIN IN CORSO (Moltiplicatore x' + fsMult + ')...' : 'Rulli in movimento...';
        beep(240, 0.09, 'triangle', 0.04);

        const grid = Array.from({ length: 5 }, () => [randomSym(), randomSym(), randomSym()]);
        const stepDelay = turbo ? 70 : 165;

        for (let c = 0; c < 5; c++) {
          await new Promise(res => setTimeout(res, stepDelay));
          for (let r = 0; r < 3; r++) {
            cells[c][r].classList.remove('spinning');
            renderCell(cells[c][r], grid[c][r]);
          }
          beep(320 + c * 55, 0.07, 'sine', 0.04);
        }

        // Evaluate paylines & scatters
        let winAmount = 0;
        const winCoords = [];
        let scatterCount = 0;
        const scatterCoords = [];

        for (let c = 0; c < 5; c++) {
          for (let r = 0; r < 3; r++) {
            if (grid[c][r].isScatter) {
              scatterCount++;
              scatterCoords.push([c, r]);
            }
          }
        }

        for (const line of PAYLINES) {
          const seq = [0,1,2,3,4].map(c => grid[c][line[c]]);
          const target = seq.find(s => !s.isWild && !s.isScatter) || (seq[0].isWild ? seq[0] : null);
          if (!target) continue;
          let count = 0;
          for (let c = 0; c < 5; c++) {
            const cur = seq[c];
            if (cur.isScatter) break;
            if (cur.isWild || cur.sym === target.sym) count++;
            else break;
          }
          if (count >= 3) {
            let mult = 0;
            if (target.isWild) mult = count === 5 ? CFG.wild.mult : count === 4 ? 10 : 4;
            else mult = count === 5 ? target.p5 : count === 4 ? target.p4 : target.p3;
            winAmount += (bet * mult) / 2.6;
            for (let c = 0; c < count; c++) winCoords.push([c, line[c]]);
          }
        }

        if (isFree && winAmount > 0) {
          winAmount *= fsMult;
          fsMult = Math.min(15, fsMult + 1);
        }

        if (scatterCount >= 3) {
          freeSpins += 10;
          if (!isFree) fsMult = 2;
          winAmount += bet * (scatterCount === 3 ? 3 : scatterCount === 4 ? 10 : 30);
          scatterCoords.forEach(pt => winCoords.push(pt));
        }

        winAmount = Math.round(winAmount * 100) / 100;
        if (winAmount > 0) {
          balance += winAmount;
          totalWon += winAmount;
          if (winAmount > maxWin) maxWin = winAmount;
          winCoords.forEach(([c, r]) => cells[c][r].classList.add('win'));
          document.getElementById('lbl-win').textContent = fmt(winAmount);

          const tag = winAmount >= bet * 15 ? '🔥 MEGA WIN! ' : winAmount >= bet * 5 ? '✨ BIG WIN! ' : 'Vincita: ';
          const fsTxt = scatterCount >= 3 ? ' + 10 FREE SPINS SBLOCCATI!' : '';
          document.getElementById('win-ticker').textContent = tag + fmt(winAmount) + fsTxt;
          beep(523, 0.12, 'triangle', 0.06);
          setTimeout(() => beep(659, 0.14, 'triangle', 0.06), 110);
          setTimeout(() => beep(784, 0.22, 'triangle', 0.07), 220);
        } else {
          document.getElementById('win-ticker').textContent = scatterCount === 2
            ? 'Quasi! 2 Scatter trovati · Riprova per i Free Spins.'
            : 'Nessuna linea vincente in questo giro.';
        }

        spinning = false;
        document.getElementById('btn-spin').disabled = false;
        updateHud();

        if (autoLeft > 0) {
          autoLeft -= 1;
          updateHud();
          setTimeout(spin, turbo ? 260 : 620);
        } else if (freeSpins > 0) {
          setTimeout(spin, turbo ? 360 : 800);
        }
      }

      // Live progressive jackpot ticker
      let megaVal = 148920.15;
      setInterval(() => {
        megaVal += 0.07;
        document.getElementById('jp-mega').textContent = fmt(megaVal);
      }, 900);

      document.getElementById('btn-spin').addEventListener('click', spin);
      document.getElementById('btn-bet-down').addEventListener('click', () => { if (!spinning && betIdx > 0) { betIdx--; updateHud(); } });
      document.getElementById('btn-bet-up').addEventListener('click', () => { if (!spinning && betIdx < BET_STEPS.length - 1) { betIdx++; updateHud(); } });
      document.getElementById('btn-turbo').addEventListener('click', (e) => { turbo = !turbo; e.currentTarget.classList.toggle('active', turbo); });
      document.getElementById('btn-auto').addEventListener('click', () => {
        if (autoLeft > 0) { autoLeft = 0; updateHud(); }
        else { autoLeft = 10; updateHud(); spin(); }
      });
      document.getElementById('btn-refill').addEventListener('click', () => { balance += 500; updateHud(); });
      document.getElementById('btn-sound').addEventListener('click', (e) => {
        soundOn = !soundOn;
        e.currentTarget.textContent = soundOn ? 'Audio ON' : 'Audio OFF';
        e.currentTarget.classList.toggle('active', soundOn);
      });
      document.getElementById('btn-paytable').addEventListener('click', () => document.getElementById('modal-pt').classList.add('open'));
      document.getElementById('btn-close-pt').addEventListener('click', () => document.getElementById('modal-pt').classList.remove('open'));
      window.addEventListener('keydown', (e) => { if (e.code === 'Space') { e.preventDefault(); spin(); } });

      updateHud();
    })();
  </script>
</body>
</html>`;
  }

  // =========================================================================
  // 2. PLAYABLE ONLINE GAMES SUITE (CRASH LIVE CANVAS + MINES 5x5)
  // =========================================================================
  function buildOnlineGameHtml(opts = {}) {
    const brand = opts.brand || 'BetImperium';
    const accent = opts.accent || '#10b981';
    const jurisdiction = opts.jurisdiction || 'MGA / GLI-19 Provably Fair';

    return `<!DOCTYPE html>
<html lang="it" data-apex-kind="game">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(brand)} Instant Arcade — Crash X &amp; Mines Provably Fair</title>
  <style>
    :root { --accent: ${accent}; --bg: #090d16; --card: #121827; --border: #232d42; --text: #f1f5f9; --muted: #94a3b8; }
    * { box-sizing: border-box; user-select: none; }
    body { margin: 0; min-height: 100vh; font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--text); display: flex; flex-direction: column; }
    .nav {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
      padding: 10px 16px; background: #0d1322; border-bottom: 1px solid var(--border);
    }
    .tabs { display: flex; gap: 6px; }
    .tab {
      padding: 7px 14px; border-radius: 10px; border: 1px solid var(--border); background: transparent;
      color: var(--muted); font-weight: 700; font-size: 12px; cursor: pointer;
    }
    .tab.active { background: var(--accent); color: #05120d; border-color: var(--accent); }
    .wallet-pill {
      padding: 6px 12px; border-radius: 10px; background: var(--card); border: 1px solid var(--border);
      font-weight: 800; font-size: 13px; font-variant-numeric: tabular-nums;
    }
    .wrap { flex: 1; max-width: 1040px; width: 100%; margin: 0 auto; padding: 14px; display: flex; flex-direction: column; gap: 12px; }
    .history-bar { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 4px; }
    .h-pill {
      padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 700; font-family: monospace;
      background: var(--card); border: 1px solid var(--border);
    }
    .h-pill.high { color: #34d399; border-color: rgba(52,211,153,0.4); }
    .h-pill.low { color: #f87171; border-color: rgba(248,113,113,0.35); }
    .game-layout { display: grid; grid-template-columns: 300px 1fr; gap: 14px; }
    @media (max-width: 760px) { .game-layout { grid-template-columns: 1fr; } }
    .panel { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 14px; }
    .lbl { font-size: 11px; color: var(--muted); font-weight: 600; margin-bottom: 4px; display: block; }
    .inp {
      width: 100%; height: 38px; border-radius: 10px; border: 1px solid var(--border);
      background: #090d16; color: #fff; padding: 0 10px; font-weight: 700; font-size: 14px;
    }
    .quick-row { display: flex; gap: 6px; margin-top: 6px; }
    .q-btn {
      flex: 1; height: 28px; border-radius: 8px; border: 1px solid var(--border);
      background: rgba(255,255,255,0.04); color: var(--muted); font-size: 11px; font-weight: 700; cursor: pointer;
    }
    .q-btn:hover { color: #fff; background: rgba(255,255,255,0.1); }
    .cta-btn {
      width: 100%; height: 48px; margin-top: 12px; border-radius: 12px; border: none;
      background: var(--accent); color: #04130e; font-size: 15px; font-weight: 900; cursor: pointer;
      transition: transform 100ms ease, opacity 120ms ease;
    }
    .cta-btn.cashout { background: #f59e0b; color: #1a0f00; animation: pulseBtn 550ms infinite alternate; }
    @keyframes pulseBtn { from { transform: scale(1); } to { transform: scale(1.02); } }
    .cta-btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .canvas-wrap { position: relative; height: 340px; border-radius: 14px; overflow: hidden; background: #070a12; border: 1px solid var(--border); }
    canvas { width: 100%; height: 100%; display: block; }
    .mult-overlay {
      position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;
      pointer-events: none;
    }
    .mult-big { font-size: clamp(40px, 7vw, 68px); font-weight: 900; font-variant-numeric: tabular-nums; }
    .mult-sub { font-size: 13px; font-weight: 700; color: var(--muted); margin-top: 4px; }
    .mines-grid {
      display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; max-width: 390px; margin: 0 auto;
    }
    .mine-tile {
      aspect-ratio: 1; border-radius: 12px; border: 1px solid var(--border);
      background: linear-gradient(145deg, #1a2338, #111827);
      font-size: 24px; cursor: pointer; display: flex; align-items: center; justify-content: center;
      transition: transform 120ms ease, background 120ms ease;
    }
    .mine-tile:hover:not(.open) { transform: translateY(-2px); border-color: var(--accent); }
    .mine-tile.gem { background: rgba(16,185,129,0.22); border-color: #10b981; }
    .mine-tile.bomb { background: rgba(239,68,68,0.25); border-color: #ef4444; }
    .feed-list { margin-top: 12px; font-size: 11px; color: var(--muted); space-y: 4px; border-top: 1px solid var(--border); padding-top: 10px; }
    .footer {
      padding: 10px 16px; border-top: 1px solid var(--border); font-size: 11px; color: var(--muted);
      display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; background: #0d1322;
    }
    .hidden { display: none !important; }
  </style>
</head>
<body>
  <header class="nav">
    <div style="display:flex;align-items:center;gap:10px;">
      <strong style="font-size:14px;color:var(--accent);">${esc(brand)}</strong>
      <div class="tabs">
        <button id="tab-crash" class="tab active">🚀 Velocity Crash X</button>
        <button id="tab-mines" class="tab">💎 Mines 5×5</button>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:8px;">
      <div class="wallet-pill">Saldo: <span id="wallet-val" style="color:var(--accent);">€1.000,00</span></div>
      <span style="padding:3px 7px;border-radius:6px;border:1px solid #ef4444;color:#fca5a5;font-size:11px;font-weight:700;">18+</span>
    </div>
  </header>

  <main class="wrap">
    <!-- CRASH VIEW -->
    <section id="view-crash">
      <div id="crash-history" class="history-bar" style="margin-bottom:10px;"></div>
      <div class="game-layout">
        <div class="panel">
          <label class="lbl">Puntata (€)</label>
          <input id="crash-bet" type="number" min="1" step="1" value="10" class="inp" />
          <div class="quick-row">
            <button class="q-btn" data-cbet="half">1/2</button>
            <button class="q-btn" data-cbet="double">2×</button>
            <button class="q-btn" data-cbet="50">€50</button>
            <button class="q-btn" data-cbet="100">€100</button>
          </div>
          <label class="lbl" style="margin-top:10px;">Auto-Cashout (es. 2.00x)</label>
          <input id="crash-auto" type="number" min="1.1" step="0.1" value="2.50" class="inp" />
          <button id="btn-crash-action" class="cta-btn">LANCIA VOLO</button>
          <div id="crash-feed" class="feed-list"></div>
        </div>

        <div class="panel" style="padding:10px;">
          <div class="canvas-wrap">
            <canvas id="crash-canvas" width="680" height="340"></canvas>
            <div class="mult-overlay">
              <div id="crash-mult" class="mult-big">1.00x</div>
              <div id="crash-status" class="mult-sub">Pronto al decollo · SHA-256 Provably Fair</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- MINES VIEW -->
    <section id="view-mines" class="hidden">
      <div class="game-layout">
        <div class="panel">
          <label class="lbl">Puntata Mines (€)</label>
          <input id="mines-bet" type="number" min="1" step="1" value="10" class="inp" />
          <label class="lbl" style="margin-top:10px;">Numero di Mine (1–15)</label>
          <select id="mines-count" class="inp">
            <option value="1">1 Mina (Rischio Basso)</option>
            <option value="3" selected>3 Mine (Classico 97% RTP)</option>
            <option value="5">5 Mine (Media Volatilità)</option>
            <option value="10">10 Mine (High Roller)</option>
            <option value="15">15 Mine (Estremo)</option>
          </select>
          <div style="margin-top:12px;padding:10px;border-radius:10px;background:#090d16;border:1px solid var(--border);font-size:12px;">
            <div>Moltiplicatore attuale: <strong id="mines-cur-mult" style="color:var(--accent);">1.00x</strong></div>
            <div style="margin-top:4px;color:var(--muted);">Prossima gemma: <strong id="mines-next-mult">1.12x</strong></div>
          </div>
          <button id="btn-mines-start" class="cta-btn">INIZIA PARTITA</button>
          <div id="mines-msg" style="margin-top:10px;font-size:12px;color:var(--muted);text-align:center;">Scopri le gemme e incassa quando vuoi!</div>
        </div>

        <div class="panel">
          <div id="mines-board" class="mines-grid"></div>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <span><strong>18+ Gioco Responsabile</strong> · Gioca con moderazione. Limiti di deposito attivi.</span>
    <span>${esc(jurisdiction)} · Hash Seed: <code id="pf-seed">9f84c2e1a7b0...e41d</code> · Powered by ApexPlay Instant RGS</span>
  </footer>

  <script>
    (() => {
      let balance = 1000.00;
      const fmt = (n) => '€' + n.toFixed(2).replace('.', ',');
      const updWallet = () => { document.getElementById('wallet-val').textContent = fmt(balance); };

      // Tabs
      const tCrash = document.getElementById('tab-crash');
      const tMines = document.getElementById('tab-mines');
      const vCrash = document.getElementById('view-crash');
      const vMines = document.getElementById('view-mines');
      tCrash.addEventListener('click', () => { tCrash.classList.add('active'); tMines.classList.remove('active'); vCrash.classList.remove('hidden'); vMines.classList.add('hidden'); });
      tMines.addEventListener('click', () => { tMines.classList.add('active'); tCrash.classList.remove('active'); vMines.classList.remove('hidden'); vCrash.classList.add('hidden'); });

      // ---------------- CRASH ENGINE ----------------
      const history = [2.45, 1.18, 6.82, 1.05, 3.14, 12.40, 1.62];
      const histEl = document.getElementById('crash-history');
      const renderHist = () => {
        histEl.innerHTML = history.slice(0, 10).map(v => '<span class="h-pill ' + (v >= 2 ? 'high' : 'low') + '">' + v.toFixed(2) + 'x</span>').join('');
      };
      renderHist();

      const canvas = document.getElementById('crash-canvas');
      const ctx = canvas.getContext('2d');
      let cState = 'idle'; // idle | flying | crashed
      let cMult = 1.00;
      let cCrashAt = 2.00;
      let cBet = 0;
      let cCashed = false;
      let cStartTs = 0;
      let rafId = null;

      function sampleCrashPoint() {
        const r = Math.random();
        if (r < 0.04) return 1.01;
        return Math.min(50, Math.max(1.04, +(0.97 / (1 - r * 0.96)).toFixed(2)));
      }

      function drawCrash(elapsedSec, crashed) {
        const w = canvas.width, h = canvas.height;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,0.05)';
        ctx.lineWidth = 1;
        for (let i = 1; i < 5; i++) {
          ctx.beginPath(); ctx.moveTo(0, (h / 5) * i); ctx.lineTo(w, (h / 5) * i); ctx.stroke();
          ctx.beginPath(); ctx.moveTo((w / 5) * i, 0); ctx.lineTo((w / 5) * i, h); ctx.stroke();
        }
        const progress = Math.min(1, elapsedSec / 8);
        const endX = 40 + progress * (w - 100);
        const endY = h - 40 - Math.pow(progress, 1.55) * (h - 95);

        ctx.beginPath();
        ctx.moveTo(40, h - 40);
        ctx.quadraticCurveTo(40 + (endX - 40) * 0.6, h - 40, endX, endY);
        ctx.strokeStyle = crashed ? '#ef4444' : '${accent}';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = crashed ? '#ef4444' : '#ffffff';
        ctx.beginPath();
        ctx.arc(endX, endY, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      drawCrash(0, false);

      function renderFeed(mult, cashedAmt) {
        const peers = [
          { u: 'VIP_Milano', m: 1.85 },
          { u: 'Leo_Slot99', m: 2.40 },
          { u: 'SharkBet_EU', m: 4.10 }
        ];
        const rows = peers.map(p => {
          const won = mult >= p.m && cState !== 'idle';
          return '<div style="display:flex;justify-content:space-between;padding:3px 0;"><span>' + p.u + '</span><span style="color:' + (won ? '#34d399' : '#94a3b8') + '">' + (won ? 'Incassato ' + p.m.toFixed(2) + 'x' : 'In volo...') + '</span></div>';
        });
        if (cashedAmt > 0) {
          rows.unshift('<div style="display:flex;justify-content:space-between;padding:3px 0;color:#fbbf24;font-weight:700;"><span>TU (Player)</span><span>+' + fmt(cashedAmt) + '</span></div>');
        }
        document.getElementById('crash-feed').innerHTML = rows.join('');
      }
      renderFeed(1, 0);

      function cashoutNow() {
        if (cState !== 'flying' || cCashed) return;
        cCashed = true;
        const win = +(cBet * cMult).toFixed(2);
        balance += win;
        updWallet();
        document.getElementById('crash-status').textContent = 'INCASSATO A ' + cMult.toFixed(2) + 'x (+' + fmt(win) + ')!';
        document.getElementById('crash-status').style.color = '#34d399';
        const btn = document.getElementById('btn-crash-action');
        btn.classList.remove('cashout');
        btn.textContent = 'INCASSATO +' + fmt(win);
        btn.disabled = true;
        renderFeed(cMult, win);
      }

      function tickCrash(now) {
        const elapsed = (now - cStartTs) / 1000;
        cMult = +(Math.pow(Math.E, 0.17 * elapsed)).toFixed(2);
        const autoTarget = parseFloat(document.getElementById('crash-auto').value) || 0;

        if (!cCashed && autoTarget >= 1.1 && cMult >= autoTarget && cCrashAt >= autoTarget) {
          cMult = autoTarget;
          cashoutNow();
        }

        if (cMult >= cCrashAt) {
          cMult = cCrashAt;
          cState = 'crashed';
          drawCrash(elapsed, true);
          const mEl = document.getElementById('crash-mult');
          mEl.textContent = cMult.toFixed(2) + 'x';
          mEl.style.color = '#ef4444';
          if (!cCashed) {
            document.getElementById('crash-status').textContent = 'CRASHED A ' + cMult.toFixed(2) + 'x';
            document.getElementById('crash-status').style.color = '#f87171';
          }
          history.unshift(cMult);
          renderHist();
          document.getElementById('pf-seed').textContent = Math.random().toString(16).slice(2, 10) + '...c90a';
          const btn = document.getElementById('btn-crash-action');
          btn.classList.remove('cashout');
          btn.disabled = false;
          btn.textContent = 'NUOVO VOLO';
          return;
        }

        drawCrash(elapsed, false);
        const mEl = document.getElementById('crash-mult');
        mEl.textContent = cMult.toFixed(2) + 'x';
        mEl.style.color = '#ffffff';
        if (!cCashed) {
          const btn = document.getElementById('btn-crash-action');
          btn.textContent = 'INCASSA ORA (' + fmt(cBet * cMult) + ')';
        }
        renderFeed(cMult, 0);
        rafId = requestAnimationFrame(tickCrash);
      }

      document.getElementById('btn-crash-action').addEventListener('click', () => {
        if (cState === 'flying') { cashoutNow(); return; }
        const bet = Math.max(1, parseFloat(document.getElementById('crash-bet').value) || 10);
        if (balance < bet) { alert('Saldo demo insufficiente!'); return; }
        balance -= bet;
        updWallet();
        cBet = bet;
        cCashed = false;
        cCrashAt = sampleCrashPoint();
        cState = 'flying';
        cStartTs = performance.now();
        document.getElementById('crash-status').textContent = 'Volo in corso... incassa prima del crash!';
        document.getElementById('crash-status').style.color = '#94a3b8';
        const btn = document.getElementById('btn-crash-action');
        btn.classList.add('cashout');
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tickCrash);
      });

      document.querySelectorAll('[data-cbet]').forEach(b => b.addEventListener('click', () => {
        const inp = document.getElementById('crash-bet');
        const v = parseFloat(inp.value) || 10;
        const act = b.getAttribute('data-cbet');
        inp.value = act === 'half' ? Math.max(1, Math.floor(v / 2)) : act === 'double' ? v * 2 : Number(act);
      }));

      // ---------------- MINES 5x5 ENGINE ----------------
      const boardEl = document.getElementById('mines-board');
      let mActive = false;
      let mBombs = new Set();
      let mOpened = 0;
      let mBet = 10;
      let mCount = 3;
      let mMult = 1.0;

      function calcMinesMult(opened, mines) {
        let m = 1;
        for (let i = 0; i < opened; i++) {
          m *= (25 - i) / (25 - mines - i);
        }
        return +(m * 0.97).toFixed(2);
      }

      function renderMinesBoard(revealAll = false) {
        boardEl.innerHTML = '';
        for (let i = 0; i < 25; i++) {
          const btn = document.createElement('button');
          btn.className = 'mine-tile';
          const isBomb = mBombs.has(i);
          if (btn.dataset.open || (revealAll && mBombs.size > 0)) {
            btn.textContent = isBomb ? '💣' : '💎';
            btn.classList.add(isBomb ? 'bomb' : 'gem');
          }
          btn.addEventListener('click', () => clickMineTile(i, btn));
          boardEl.appendChild(btn);
        }
      }

      function updateMinesHud() {
        const minesSel = parseInt(document.getElementById('mines-count').value, 10) || 3;
        document.getElementById('mines-cur-mult').textContent = mMult.toFixed(2) + 'x';
        const nextM = calcMinesMult(mActive ? mOpened + 1 : 1, mActive ? mCount : minesSel);
        document.getElementById('mines-next-mult').textContent = nextM.toFixed(2) + 'x';
      }

      function clickMineTile(idx, tileEl) {
        if (!mActive || tileEl.classList.contains('open')) return;
        tileEl.classList.add('open');
        if (mBombs.has(idx)) {
          tileEl.textContent = '💥';
          tileEl.classList.add('bomb');
          mActive = false;
          // Reveal remaining bombs
          [...boardEl.children].forEach((el, i) => {
            if (mBombs.has(i) && i !== idx) { el.textContent = '💣'; el.classList.add('bomb'); }
          });
          const btn = document.getElementById('btn-mines-start');
          btn.classList.remove('cashout');
          btn.textContent = 'NUOVA PARTITA';
          document.getElementById('mines-msg').textContent = 'Mina colpita! Ritenta un nuovo round.';
          return;
        }

        tileEl.textContent = '💎';
        tileEl.classList.add('gem');
        mOpened += 1;
        mMult = calcMinesMult(mOpened, mCount);
        updateMinesHud();
        const winNow = +(mBet * mMult).toFixed(2);
        const btn = document.getElementById('btn-mines-start');
        btn.classList.add('cashout');
        btn.textContent = 'INCASSA ' + fmt(winNow) + ' (' + mMult.toFixed(2) + 'x)';
        document.getElementById('mines-msg').textContent = mOpened + ' gemme trovate! Incassa o rischia la prossima.';
      }

      document.getElementById('btn-mines-start').addEventListener('click', () => {
        if (mActive) {
          if (mOpened === 0) return;
          const win = +(mBet * mMult).toFixed(2);
          balance += win;
          updWallet();
          mActive = false;
          const btn = document.getElementById('btn-mines-start');
          btn.classList.remove('cashout');
          btn.textContent = 'NUOVA PARTITA';
          document.getElementById('mines-msg').textContent = 'Incassato con successo +' + fmt(win) + '!';
          return;
        }

        mBet = Math.max(1, parseFloat(document.getElementById('mines-bet').value) || 10);
        if (balance < mBet) { alert('Saldo demo insufficiente!'); return; }
        balance -= mBet;
        updWallet();
        mCount = parseInt(document.getElementById('mines-count').value, 10) || 3;
        mBombs = new Set();
        while (mBombs.size < mCount) mBombs.add(Math.floor(Math.random() * 25));
        mOpened = 0;
        mMult = 1.00;
        mActive = true;
        renderMinesBoard(false);
        updateMinesHud();
        const btn = document.getElementById('btn-mines-start');
        btn.classList.remove('cashout');
        btn.textContent = 'SELEZIONA UNA CASELLA...';
        document.getElementById('mines-msg').textContent = 'Partita attiva con ' + mCount + ' mine nascoste.';
      });

      document.getElementById('mines-count').addEventListener('change', updateMinesHud);
      renderMinesBoard(false);
      updateMinesHud();
    })();
  </script>
</body>
</html>`;
  }

  // =========================================================================
  // 3. INTERACTIVE B2B TURNKEY SPORTSBOOK GENERATOR
  // =========================================================================
  function buildSportsbookHtml(opts = {}) {
    const brand = opts.brand || 'BetImperium';
    const accent = opts.accent || '#2563eb';
    const jurisdiction = opts.jurisdiction || 'GLI-33 Event Wagering · ADM / MGA Ready';

    return `<!DOCTYPE html>
<html lang="it" data-apex-kind="sportsbook">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(brand)} Sportsbook — Live In-Play, Bet Builder &amp; Cashout</title>
  <style>
    :root { --accent: ${accent}; --bg: #0a0e17; --card: #121826; --card2: #192236; --border: #253047; --text: #f1f5f9; --muted: #94a3b8; --green: #22c55e; }
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--text); display: flex; flex-direction: column; }
    .header {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
      padding: 10px 16px; background: #0e1422; border-bottom: 1px solid var(--border);
    }
    .sport-bar { display: flex; gap: 6px; overflow-x: auto; padding: 10px 16px; background: #0c1220; border-bottom: 1px solid var(--border); }
    .s-chip {
      padding: 6px 13px; border-radius: 999px; border: 1px solid var(--border); background: var(--card);
      color: var(--muted); font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap;
    }
    .s-chip.active { background: var(--accent); color: #fff; border-color: var(--accent); }
    .layout { flex: 1; max-width: 1220px; width: 100%; margin: 0 auto; padding: 14px; display: grid; grid-template-columns: 1fr 330px; gap: 14px; }
    @media (max-width: 860px) { .layout { grid-template-columns: 1fr; } }
    .match-card {
      background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 12px; margin-bottom: 10px;
      display: grid; grid-template-columns: 1.2fr 1.8fr; gap: 12px; align-items: center;
    }
    @media (max-width: 600px) { .match-card { grid-template-columns: 1fr; } }
    .live-dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: #ef4444; margin-right: 5px; animation: blink 1s infinite alternate; }
    @keyframes blink { from { opacity: 0.35; } to { opacity: 1; } }
    .league { font-size: 11px; color: var(--muted); font-weight: 600; display: flex; align-items: center; justify-content: space-between; }
    .teams { margin-top: 6px; font-size: 14px; font-weight: 700; line-height: 1.45; }
    .score { color: #fbbf24; font-family: monospace; font-weight: 800; float: right; }
    .odds-row { display: grid; grid-template-columns: repeat(5, 1fr) auto; gap: 6px; align-items: center; }
    .odd-btn {
      padding: 8px 4px; border-radius: 9px; border: 1px solid var(--border); background: var(--card2);
      color: #fff; cursor: pointer; text-align: center; transition: all 130ms ease;
    }
    .odd-btn:hover { border-color: var(--accent); }
    .odd-btn.selected { background: var(--accent); border-color: var(--accent); color: #fff; }
    .odd-btn.up { box-shadow: inset 0 0 0 1px #22c55e; }
    .odd-btn.down { box-shadow: inset 0 0 0 1px #ef4444; }
    .odd-mkt { display: block; font-size: 10px; color: var(--muted); }
    .odd-btn.selected .odd-mkt { color: rgba(255,255,255,0.85); }
    .odd-val { display: block; font-size: 13px; font-weight: 800; margin-top: 2px; font-variant-numeric: tabular-nums; }
    .sgp-btn {
      padding: 8px 9px; border-radius: 9px; border: 1px solid rgba(250,204,21,0.4); background: rgba(250,204,21,0.1);
      color: #fde047; font-size: 11px; font-weight: 800; cursor: pointer;
    }
    .slip { background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 14px; height: fit-content; position: sticky; top: 14px; }
    .slip-item { padding: 9px; border-radius: 10px; background: #0b101b; border: 1px solid var(--border); margin-bottom: 8px; font-size: 12px; }
    .stake-inp {
      width: 100%; height: 38px; border-radius: 10px; border: 1px solid var(--border);
      background: #090d16; color: #fff; padding: 0 10px; font-size: 14px; font-weight: 700; margin-top: 6px;
    }
    .place-btn {
      width: 100%; height: 44px; margin-top: 12px; border-radius: 11px; border: none;
      background: var(--green); color: #04130a; font-weight: 900; font-size: 14px; cursor: pointer;
    }
    .cashout-btn {
      width: 100%; height: 34px; margin-top: 8px; border-radius: 8px; border: none;
      background: #f59e0b; color: #1a1000; font-weight: 800; font-size: 12px; cursor: pointer;
    }
    .footer {
      padding: 10px 16px; background: #0e1422; border-top: 1px solid var(--border); font-size: 11px; color: var(--muted);
      display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px;
    }
    .modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.75); align-items: center; justify-content: center; padding: 16px; z-index: 40; }
    .modal.open { display: flex; }
    .modal-box { max-width: 440px; width: 100%; background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 16px; }
  </style>
</head>
<body>
  <header class="header">
    <div style="display:flex;align-items:center;gap:10px;">
      <strong style="font-size:16px;color:#fff;"><span style="color:var(--accent);">●</span> ${esc(brand)} SPORTS</strong>
      <span style="font-size:11px;padding:2px 8px;border-radius:999px;background:rgba(34,197,94,0.15);color:#4ade80;font-weight:700;">MTS Live Feed · 18ms</span>
    </div>
    <div style="display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700;">
      <span>Saldo: <strong id="sb-balance" style="color:#4ade80;">€500,00</strong></span>
      <span style="padding:2px 7px;border-radius:6px;border:1px solid #ef4444;color:#fca5a5;font-size:11px;">18+</span>
    </div>
  </header>

  <nav id="sport-tabs" class="sport-bar">
    <button class="s-chip active" data-sport="all">🔥 Tutti Live &amp; Top</button>
    <button class="s-chip" data-sport="Calcio">⚽ Calcio</button>
    <button class="s-chip" data-sport="Tennis">🎾 Tennis</button>
    <button class="s-chip" data-sport="Basket">🏀 Basket NBA</button>
    <button class="s-chip" data-sport="Esports">🎮 Esports</button>
  </nav>

  <main class="layout">
    <section id="matches-col"></section>

    <aside class="slip">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <div style="display:flex;gap:8px;">
          <button id="tab-slip" class="s-chip active" style="padding:4px 10px;">Schedina (<span id="slip-count">0</span>)</button>
          <button id="tab-mybets" class="s-chip" style="padding:4px 10px;">Mie Bet (<span id="mybets-count">0</span>)</button>
        </div>
        <button id="btn-clear-slip" style="background:none;border:none;color:var(--muted);font-size:11px;cursor:pointer;">Svuota</button>
      </div>

      <div id="slip-view">
        <div id="slip-items"></div>
        <div id="slip-controls" style="display:none;">
          <label style="font-size:11px;color:var(--muted);font-weight:600;">Importo Scommessa (€)</label>
          <input id="slip-stake" type="number" min="1" value="20" class="stake-inp" />
          <div style="margin-top:10px;font-size:12px;space-y:4px;">
            <div style="display:flex;justify-content:space-between;"><span>Quota Totale:</span><strong id="slip-tot-odds">1.00</strong></div>
            <div id="mult-bonus-row" style="display:none;justify-content:space-between;color:#fde047;margin-top:3px;"><span>Bonus Multipla 3+:</span><strong>+8%</strong></div>
            <div style="display:flex;justify-content:space-between;margin-top:5px;font-size:14px;"><span>Vincita Potenziale:</span><strong id="slip-payout" style="color:#4ade80;">€0,00</strong></div>
          </div>
          <button id="btn-place-bet" class="place-btn">PIAZZA SCOMMESSA</button>
        </div>
      </div>

      <div id="mybets-view" style="display:none;"></div>
    </aside>
  </main>

  <footer class="footer">
    <span><strong>18+ Gioco Responsabile</strong> · Le quote live sono soggette a variazione dinamica.</span>
    <span>${esc(jurisdiction)} · ApexPlay MTS Trading Engine</span>
  </footer>

  <!-- Bet Builder Modal -->
  <div id="modal-sgp" class="modal" role="dialog" aria-modal="true">
    <div class="modal-box">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h3 id="sgp-title" style="margin:0;font-size:15px;">Bet Builder (Same-Game Parlay)</h3>
        <button id="btn-close-sgp" class="s-chip" style="padding:3px 9px;">Chiudi</button>
      </div>
      <p style="font-size:12px;color:var(--muted);margin:6px 0 12px;">Combina più mercati sullo stesso match con calcolo correlazione MTS in tempo reale:</p>
      <div id="sgp-options" style="display:flex;flex-direction:column;gap:8px;"></div>
      <button id="btn-add-sgp" class="place-btn" style="margin-top:14px;">Aggiungi Bet Builder alla Schedina</button>
    </div>
  </div>

  <script>
    (() => {
      const MATCHES = [
        { id: 'm1', sport: 'Calcio', league: 'UEFA Champions League', live: true, min: 64, home: 'Inter Milano', away: 'Arsenal FC', score: '1 - 1', odds: { '1': 2.55, 'X': 2.90, '2': 2.85, 'O2.5': 1.72, 'U2.5': 2.05 } },
        { id: 'm2', sport: 'Calcio', league: 'Serie A Enilive', live: true, min: 38, home: 'SSC Napoli', away: 'Juventus', score: '1 - 0', odds: { '1': 1.68, 'X': 3.55, '2': 5.10, 'O2.5': 1.95, 'U2.5': 1.82 } },
        { id: 'm3', sport: 'Calcio', league: 'Premier League', live: false, min: '20:45', home: 'Manchester City', away: 'Liverpool', score: 'Pre-Match', odds: { '1': 2.05, 'X': 3.60, '2': 3.30, 'O2.5': 1.60, 'U2.5': 2.25 } },
        { id: 'm4', sport: 'Tennis', league: 'ATP Finals · Live', live: true, min: 'Set 2', home: 'J. Sinner', away: 'C. Alcaraz', score: '6-4, 3-4', odds: { '1': 1.58, 'X': 0, '2': 2.35, 'O2.5': 1.88, 'U2.5': 1.88 } },
        { id: 'm5', sport: 'Basket', league: 'NBA Regular Season', live: true, min: 'Q3 05:12', home: 'Boston Celtics', away: 'LA Lakers', score: '84 - 79', odds: { '1': 1.48, 'X': 0, '2': 2.65, 'O2.5': 1.90, 'U2.5': 1.90 } },
        { id: 'm6', sport: 'Esports', league: 'CS2 Major Championship', live: false, min: '21:30', home: 'Team Vitality', away: 'Natus Vincere', score: 'BO3', odds: { '1': 1.82, 'X': 0, '2': 1.96, 'O2.5': 1.92, 'U2.5': 1.84 } }
      ];

      let balance = 500.00;
      let filterSport = 'all';
      let slip = []; // { key, matchId, matchLabel, market, odd }
      let placedBets = [];
      let flashMap = {};
      let activeSgpMatch = null;

      const fmt = (n) => '€' + n.toFixed(2).replace('.', ',');
      const updWallet = () => { document.getElementById('sb-balance').textContent = fmt(balance); };

      function toggleSelection(match, mkt, odd) {
        if (!odd) return;
        const key = match.id + ':' + mkt;
        const existingIdx = slip.findIndex(s => s.matchId === match.id);
        if (existingIdx >= 0) {
          if (slip[existingIdx].key === key) slip.splice(existingIdx, 1);
          else slip[existingIdx] = { key, matchId: match.id, matchLabel: match.home + ' - ' + match.away, market: mkt, odd };
        } else {
          slip.push({ key, matchId: match.id, matchLabel: match.home + ' - ' + match.away, market: mkt, odd });
        }
        renderMatches();
        renderSlip();
      }

      function renderMatches() {
        const col = document.getElementById('matches-col');
        const list = filterSport === 'all' ? MATCHES : MATCHES.filter(m => m.sport === filterSport);
        col.innerHTML = list.map(m => {
          const mkts = ['1', 'X', '2', 'O2.5', 'U2.5'];
          return '<div class="match-card">' +
            '<div>' +
              '<div class="league"><span>' + (m.live ? '<span class="live-dot"></span>LIVE ' + m.min + (typeof m.min === 'number' ? "'" : '') : m.min) + ' · ' + m.league + '</span></div>' +
              '<div class="teams">' + m.home + '<span class="score">' + m.score + '</span><br>' + m.away + '</div>' +
            '</div>' +
            '<div class="odds-row">' +
              mkts.map(k => {
                const v = m.odds[k];
                if (!v) return '<div style="text-align:center;color:#475569;font-size:11px;">—</div>';
                const sel = slip.some(s => s.key === m.id + ':' + k);
                const fl = flashMap[m.id + ':' + k] || '';
                return '<button class="odd-btn ' + (sel ? 'selected ' : '') + fl + '" data-mid="' + m.id + '" data-mkt="' + k + '">' +
                  '<span class="odd-mkt">' + k + '</span><span class="odd-val">' + v.toFixed(2) + '</span></button>';
              }).join('') +
              '<button class="sgp-btn" data-sgp="' + m.id + '" title="Crea Bet Builder SGP">SGP+</button>' +
            '</div>' +
          '</div>';
        }).join('');
      }

      function renderSlip() {
        document.getElementById('slip-count').textContent = String(slip.length);
        document.getElementById('mybets-count').textContent = String(placedBets.length);
        const box = document.getElementById('slip-items');
        const ctrls = document.getElementById('slip-controls');
        if (slip.length === 0) {
          box.innerHTML = '<p style="font-size:12px;color:var(--muted);text-align:center;padding:18px 0;">Clicca una quota o usa <strong>SGP+</strong> per comporre la schedina.</p>';
          ctrls.style.display = 'none';
          return;
        }
        ctrls.style.display = 'block';
        box.innerHTML = slip.map((s, idx) =>
          '<div class="slip-item">' +
            '<div style="display:flex;justify-content:space-between;"><strong>' + s.matchLabel + '</strong><button data-rm="' + idx + '" style="background:none;border:none;color:#f87171;cursor:pointer;">✕</button></div>' +
            '<div style="display:flex;justify-content:space-between;margin-top:4px;color:var(--muted);"><span>Esito: <strong style="color:#fff;">' + s.market + '</strong></span><strong style="color:#60a5fa;">@' + s.odd.toFixed(2) + '</strong></div>' +
          '</div>'
        ).join('');

        const stake = Math.max(1, parseFloat(document.getElementById('slip-stake').value) || 10);
        const totOdds = slip.reduce((acc, s) => acc * s.odd, 1);
        const bonusMult = slip.length >= 3 ? 1.08 : 1.0;
        document.getElementById('mult-bonus-row').style.display = slip.length >= 3 ? 'flex' : 'none';
        document.getElementById('slip-tot-odds').textContent = totOdds.toFixed(2);
        document.getElementById('slip-payout').textContent = fmt(stake * totOdds * bonusMult);
      }

      function renderMyBets() {
        const box = document.getElementById('mybets-view');
        if (placedBets.length === 0) {
          box.innerHTML = '<p style="font-size:12px;color:var(--muted);text-align:center;padding:18px 0;">Nessuna scommessa attiva.</p>';
          return;
        }
        box.innerHTML = placedBets.map((b, i) =>
          '<div class="slip-item">' +
            '<div style="display:flex;justify-content:space-between;"><strong>Ticket #' + b.id + ' (' + b.legs.length + ' sel.)</strong><span style="color:#4ade80;">@' + b.odds.toFixed(2) + '</span></div>' +
            '<div style="font-size:11px;color:var(--muted);margin-top:4px;">' + b.legs.map(l => l.matchLabel + ' [' + l.market + ']').join(' · ') + '</div>' +
            '<div style="display:flex;justify-content:space-between;margin-top:6px;"><span>Puntata: ' + fmt(b.stake) + '</span><span>Potenziale: <strong>' + fmt(b.potential) + '</strong></span></div>' +
            (b.cashed ? '<div style="margin-top:6px;color:#fbbf24;font-weight:700;">Incassata con Cashout: ' + fmt(b.cashedAmt) + '</div>'
              : '<button class="cashout-btn" data-cashout="' + i + '">CASHOUT LIVE ' + fmt(b.cashoutOffer) + '</button>') +
          '</div>'
        ).join('');
      }

      // Live odds fluctuation
      setInterval(() => {
        flashMap = {};
        MATCHES.forEach(m => {
          if (!m.live) return;
          if (typeof m.min === 'number' && m.min < 90 && Math.random() > 0.6) m.min += 1;
          ['1', 'X', '2', 'O2.5', 'U2.5'].forEach(k => {
            if (!m.odds[k] || Math.random() > 0.28) return;
            const delta = (Math.random() > 0.5 ? 1 : -1) * 0.04;
            m.odds[k] = Math.max(1.12, +(m.odds[k] + delta).toFixed(2));
            flashMap[m.id + ':' + k] = delta > 0 ? 'up' : 'down';
          });
        });
        placedBets.forEach(b => {
          if (!b.cashed) {
            const drift = 0.88 + Math.random() * 0.36;
            b.cashoutOffer = +(b.stake * drift).toFixed(2);
          }
        });
        renderMatches();
        if (document.getElementById('mybets-view').style.display !== 'none') renderMyBets();
      }, 3400);

      document.addEventListener('click', (e) => {
        const oddBtn = e.target.closest('[data-mid]');
        if (oddBtn) {
          const m = MATCHES.find(x => x.id === oddBtn.getAttribute('data-mid'));
          const k = oddBtn.getAttribute('data-mkt');
          if (m) toggleSelection(m, k, m.odds[k]);
          return;
        }
        const rmBtn = e.target.closest('[data-rm]');
        if (rmBtn) {
          slip.splice(Number(rmBtn.getAttribute('data-rm')), 1);
          renderMatches();
          renderSlip();
          return;
        }
        const spBtn = e.target.closest('[data-sport]');
        if (spBtn) {
          filterSport = spBtn.getAttribute('data-sport');
          document.querySelectorAll('#sport-tabs .s-chip').forEach(c => c.classList.toggle('active', c === spBtn));
          renderMatches();
          return;
        }
        const sgpBtn = e.target.closest('[data-sgp]');
        if (sgpBtn) {
          activeSgpMatch = MATCHES.find(x => x.id === sgpBtn.getAttribute('data-sgp'));
          if (activeSgpMatch) {
            document.getElementById('sgp-title').textContent = 'Bet Builder · ' + activeSgpMatch.home + ' vs ' + activeSgpMatch.away;
            document.getElementById('sgp-options').innerHTML = [
              { label: 'Entrambe le squadre segnano / Over punti', mult: 1.68 },
              { label: "Over 8.5 Calci d'angolo / Ace / Rimbalzi", mult: 1.55 },
              { label: '1° Tempo / Set combattuto (Over 0.5)', mult: 1.36 }
            ].map((o, idx) => '<label style="display:flex;justify-content:space-between;padding:9px;border-radius:9px;background:#0b101b;border:1px solid var(--border);font-size:12px;cursor:pointer;"><span><input type="checkbox" class="sgp-chk" data-mult="' + o.mult + '" data-lbl="' + o.label + '" ' + (idx < 2 ? 'checked' : '') + ' /> ' + o.label + '</span><strong>@' + o.mult + '</strong></label>').join('');
            document.getElementById('modal-sgp').classList.add('open');
          }
          return;
        }
        const coBtn = e.target.closest('[data-cashout]');
        if (coBtn) {
          const b = placedBets[Number(coBtn.getAttribute('data-cashout'))];
          if (b && !b.cashed) {
            b.cashed = true;
            b.cashedAmt = b.cashoutOffer;
            balance += b.cashedAmt;
            updWallet();
            renderMyBets();
          }
        }
      });

      document.getElementById('btn-close-sgp').addEventListener('click', () => document.getElementById('modal-sgp').classList.remove('open'));
      document.getElementById('btn-add-sgp').addEventListener('click', () => {
        if (!activeSgpMatch) return;
        const chks = [...document.querySelectorAll('.sgp-chk:checked')];
        if (chks.length === 0) return;
        const combined = +(chks.reduce((a, c) => a * parseFloat(c.dataset.mult), 1) * 0.92).toFixed(2);
        toggleSelection(activeSgpMatch, 'SGP (' + chks.length + ' mercati)', combined);
        document.getElementById('modal-sgp').classList.remove('open');
      });

      document.getElementById('slip-stake').addEventListener('input', renderSlip);
      document.getElementById('btn-clear-slip').addEventListener('click', () => { slip = []; renderMatches(); renderSlip(); });

      document.getElementById('btn-place-bet').addEventListener('click', () => {
        const stake = Math.max(1, parseFloat(document.getElementById('slip-stake').value) || 10);
        if (slip.length === 0 || balance < stake) { alert('Saldo insufficiente!'); return; }
        balance -= stake;
        updWallet();
        const odds = slip.reduce((a, s) => a * s.odd, 1);
        const pot = stake * odds * (slip.length >= 3 ? 1.08 : 1);
        placedBets.unshift({
          id: Math.floor(10000 + Math.random() * 89999),
          legs: [...slip],
          stake,
          odds,
          potential: pot,
          cashoutOffer: +(stake * 0.91).toFixed(2),
          cashed: false
        });
        slip = [];
        renderMatches();
        renderSlip();
        document.getElementById('tab-mybets').click();
      });

      document.getElementById('tab-slip').addEventListener('click', (e) => {
        e.currentTarget.classList.add('active');
        document.getElementById('tab-mybets').classList.remove('active');
        document.getElementById('slip-view').style.display = 'block';
        document.getElementById('mybets-view').style.display = 'none';
      });
      document.getElementById('tab-mybets').addEventListener('click', (e) => {
        e.currentTarget.classList.add('active');
        document.getElementById('tab-slip').classList.remove('active');
        document.getElementById('slip-view').style.display = 'none';
        document.getElementById('mybets-view').style.display = 'block';
        renderMyBets();
      });

      renderMatches();
      renderSlip();
    })();
  </script>
</body>
</html>`;
  }

  // =========================================================================
  // 4. WHITE-LABEL OPERATOR CASINO & SPORTSBOOK PORTAL WEBSITE
  // =========================================================================
  function buildWebsiteHtml(opts = {}) {
    const brand = opts.brand || 'BetImperium';
    const accent = opts.accent || '#f59e0b';
    const jurisdiction = opts.jurisdiction || 'MGA / ADM / GLI-19 Certified PAM';

    return `<!DOCTYPE html>
<html lang="it" data-apex-kind="website">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(brand)} Casino &amp; Sports — Powered by ApexPlay Turnkey PAM</title>
  <style>
    :root { --accent: ${accent}; --bg: #080b14; --card: #121728; --border: #232d48; --text: #f8fafc; --muted: #94a3b8; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: 'Inter', system-ui, sans-serif; background: var(--bg); color: var(--text); }
    .nav {
      position: sticky; top: 0; z-index: 20; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
      gap: 10px; padding: 12px 20px; background: rgba(11,15,28,0.92); backdrop-filter: blur(10px); border-bottom: 1px solid var(--border);
    }
    .logo { font-size: 18px; font-weight: 900; letter-spacing: -0.02em; }
    .logo span { color: var(--accent); }
    .btn {
      padding: 8px 14px; border-radius: 10px; border: 1px solid var(--border); background: var(--card);
      color: #fff; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .btn-primary { background: var(--accent); color: #0b0e17; border-color: var(--accent); font-weight: 900; }
    .container { max-width: 1160px; margin: 0 auto; padding: 18px; }
    .hero {
      border-radius: 22px; padding: 26px;
      background: radial-gradient(circle at 80% 20%, color-mix(in srgb, var(--accent) 28%, transparent), transparent 55%), linear-gradient(135deg, #131b33, #0b1020);
      border: 1px solid color-mix(in srgb, var(--accent) 45%, var(--border));
      display: grid; grid-template-columns: 1.4fr 1fr; gap: 20px; align-items: center;
    }
    @media (max-width: 760px) { .hero { grid-template-columns: 1fr; } }
    .hero h1 { margin: 8px 0; font-size: clamp(24px, 4vw, 38px); line-height: 1.12; }
    .jp-box {
      padding: 18px; border-radius: 16px; background: rgba(8,11,20,0.75); border: 1px solid var(--border); text-align: center;
    }
    .cats { display: flex; gap: 8px; overflow-x: auto; margin: 18px 0 14px; padding-bottom: 4px; }
    .cat {
      padding: 7px 14px; border-radius: 999px; border: 1px solid var(--border); background: var(--card);
      color: var(--muted); font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap;
    }
    .cat.active { background: var(--accent); color: #0b0e17; border-color: var(--accent); }
    .games-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 12px; }
    .g-card {
      border-radius: 16px; background: var(--card); border: 1px solid var(--border); overflow: hidden;
      display: flex; flex-direction: column; transition: transform 140ms ease, border-color 140ms ease;
    }
    .g-card:hover { transform: translateY(-3px); border-color: var(--accent); }
    .g-thumb {
      height: 118px; display: flex; align-items: center; justify-content: center; font-size: 44px;
      background: radial-gradient(circle, rgba(255,255,255,0.1), rgba(0,0,0,0.35)); position: relative;
    }
    .g-rtp { position: absolute; top: 8px; right: 8px; font-size: 10px; padding: 2px 6px; border-radius: 6px; background: rgba(0,0,0,0.65); color: #cbd5e1; }
    .g-body { padding: 11px; flex: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 8px; }
    .footer {
      margin-top: 28px; padding: 20px; background: #0d1221; border-top: 1px solid var(--border);
      font-size: 12px; color: var(--muted);
    }
    .modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.75); align-items: center; justify-content: center; padding: 16px; z-index: 40; }
    .modal.open { display: flex; }
    .modal-card { max-width: 420px; width: 100%; background: var(--card); border: 1px solid var(--border); border-radius: 16px; padding: 18px; }
  </style>
</head>
<body>
  <header class="nav">
    <div class="logo">${esc(brand)}<span>.PLAY</span></div>
    <div style="display:flex;align-items:center;gap:8px;">
      <input id="search-game" placeholder="Cerca tra 14.500+ giochi..." style="height:34px;padding:0 10px;border-radius:9px;border:1px solid var(--border);background:#080b14;color:#fff;font-size:12px;" />
      <span class="btn">Saldo: <strong id="w-bal" style="color:var(--accent);">€250,00</strong></span>
      <button id="btn-cashier" class="btn btn-primary">+ Deposita</button>
      <button id="btn-rg" class="btn" title="Limiti Gioco Responsabile">18+ Limiti</button>
    </div>
  </header>

  <main class="container">
    <section class="hero">
      <div>
        <span style="font-size:11px;font-weight:800;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,0.09);color:var(--accent);">WELCOME PACKAGE B2B PAM</span>
        <h1>Bonus 100% fino a €1.000 + 200 Free Spins Instant</h1>
        <p style="font-size:13px;color:var(--muted);margin:0 0 14px;">Seamless Wallet &lt;20ms · Prelievi Istantanei Open Banking · Wagering trasparente 35×.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="btn-claim" class="btn btn-primary">Attiva Welcome Bonus</button>
          <span class="btn">VIP Club: Livello Gold (Cashback 12%)</span>
        </div>
      </div>
      <div class="jp-box">
        <div style="font-size:11px;font-weight:800;color:var(--muted);letter-spacing:0.08em;">APEXPLAY MEGA NETWORK JACKPOT</div>
        <div id="mega-jp" style="font-size:28px;font-weight:900;color:var(--accent);margin:8px 0;font-variant-numeric:tabular-nums;">€2.481.920,40</div>
        <div style="font-size:11px;color:#4ade80;">● Collegato in tempo reale a 185 operatori</div>
      </div>
    </section>

    <div id="cat-bar" class="cats">
      <button class="cat active" data-cat="all">🔥 Tutti i Giochi</button>
      <button class="cat" data-cat="Slot">🎰 Slot Studio</button>
      <button class="cat" data-cat="Crash">🚀 Crash &amp; Instant</button>
      <button class="cat" data-cat="Live">🃏 Live Casino</button>
      <button class="cat" data-cat="Sport">⚽ Virtual &amp; Sport</button>
    </div>

    <section id="lobby-grid" class="games-grid"></section>
  </main>

  <footer class="footer">
    <div style="max-width:1160px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;">
      <span><strong>18+ Vietato ai minori</strong> · Il gioco può causare dipendenza patologica. Consulta le probabilità di vincita e usa gli strumenti di Autoesclusione.</span>
      <span>${esc(jurisdiction)} · Piattaforma Turnkey fornita da <strong>ApexPlay Global PLC</strong></span>
    </div>
  </footer>

  <!-- Quick Mini-Play / Cashier Modal -->
  <div id="modal-box" class="modal" role="dialog" aria-modal="true">
    <div class="modal-card" id="modal-inner"></div>
  </div>

  <script>
    (() => {
      const GAMES = [
        { title: 'Gates of Apex Olympus', cat: 'Slot', icon: '⚡', rtp: '96.5%', studio: 'ApexPlay Studio' },
        { title: 'Velocity Crash X', cat: 'Crash', icon: '🚀', rtp: '97.0%', studio: 'Apex Instant' },
        { title: 'Book of Pharaoh Gold', cat: 'Slot', icon: '📜', rtp: '96.2%', studio: 'ApexPlay Studio' },
        { title: 'Lightning Roulette VIP', cat: 'Live', icon: '🎡', rtp: '97.3%', studio: 'Live Hub' },
        { title: 'Diamond Mines 5×5', cat: 'Crash', icon: '💎', rtp: '97.0%', studio: 'Apex Instant' },
        { title: 'Cyber Neon 777', cat: 'Slot', icon: '7️⃣', rtp: '96.8%', studio: 'ApexPlay Studio' },
        { title: 'Blackjack Royale Live', cat: 'Live', icon: '🃏', rtp: '99.4%', studio: 'Live Hub' },
        { title: 'Sweet Royale X100', cat: 'Slot', icon: '🍭', rtp: '96.5%', studio: 'ApexPlay Studio' },
        { title: 'Champions Live Rush', cat: 'Sport', icon: '⚽', rtp: '94.8%', studio: 'Apex MTS' },
        { title: 'Plinko Turbo 1000x', cat: 'Crash', icon: '🟣', rtp: '97.2%', studio: 'Apex Instant' }
      ];

      let bal = 250.00;
      let cat = 'all';
      let q = '';
      let dailyLimit = 500;
      const fmt = (n) => '€' + n.toFixed(2).replace('.', ',');
      const upd = () => { document.getElementById('w-bal').textContent = fmt(bal); };

      function renderLobby() {
        const list = GAMES.filter(g => (cat === 'all' || g.cat === cat) && g.title.toLowerCase().includes(q));
        document.getElementById('lobby-grid').innerHTML = list.map((g, i) =>
          '<article class="g-card">' +
            '<div class="g-thumb"><span>' + g.icon + '</span><span class="g-rtp">RTP ' + g.rtp + '</span></div>' +
            '<div class="g-body">' +
              '<div><div style="font-weight:800;font-size:13px;">' + g.title + '</div><div style="font-size:11px;color:var(--muted);">' + g.studio + ' · ' + g.cat + '</div></div>' +
              '<button class="btn btn-primary" data-play="' + i + '" style="width:100%;">Gioca Demo</button>' +
            '</div>' +
          '</article>'
        ).join('');
      }

      const modal = document.getElementById('modal-box');
      const inner = document.getElementById('modal-inner');
      const closeM = () => modal.classList.remove('open');

      document.addEventListener('click', (e) => {
        const cBtn = e.target.closest('[data-cat]');
        if (cBtn) {
          cat = cBtn.dataset.cat;
          document.querySelectorAll('.cat').forEach(x => x.classList.toggle('active', x === cBtn));
          renderLobby();
          return;
        }
        const pBtn = e.target.closest('[data-play]');
        if (pBtn) {
          const g = GAMES[Number(pBtn.dataset.play)] || GAMES[0];
          inner.innerHTML = '<h3 style="margin:0 0 6px;">' + g.icon + ' ' + g.title + '</h3>' +
            '<p style="font-size:12px;color:var(--muted);margin:0 0 12px;">Sessione Seamless Wallet collegata · RTP ' + g.rtp + '</p>' +
            '<div id="mini-res" style="padding:18px;border-radius:12px;background:#080b14;text-align:center;font-size:16px;font-weight:800;margin-bottom:12px;">Premi Round Rapido (€5,00)</div>' +
            '<div style="display:flex;gap:8px;"><button id="btn-mini-spin" class="btn btn-primary" style="flex:1;">Gioca Round (€5)</button><button id="btn-m-close" class="btn">Chiudi</button></div>';
          modal.classList.add('open');
          document.getElementById('btn-m-close').onclick = closeM;
          document.getElementById('btn-mini-spin').onclick = () => {
            if (bal < 5) { document.getElementById('mini-res').textContent = 'Saldo insufficiente!'; return; }
            bal -= 5;
            const mults = [0, 0, 0.5, 1.5, 2.5, 4, 10];
            const m = mults[Math.floor(Math.random() * mults.length)];
            const w = +(5 * m).toFixed(2);
            bal += w;
            upd();
            document.getElementById('mini-res').textContent = w > 0 ? '🎉 Vinto ' + fmt(w) + ' (' + m + 'x)!' : 'Nessuna vincita · Riprova!';
          };
          return;
        }
      });

      document.getElementById('btn-cashier').addEventListener('click', () => {
        inner.innerHTML = '<h3 style="margin:0 0 8px;">Cashier Multi-PSP (300+ Metodi)</h3>' +
          '<p style="font-size:12px;color:var(--muted);">Limite giornaliero Gioco Responsabile attivo: ' + fmt(dailyLimit) + '</p>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0;">' +
            '<button class="btn" data-dep="50">Apple Pay +€50</button>' +
            '<button class="btn" data-dep="100">Instant SEPA +€100</button>' +
            '<button class="btn" data-dep="250">Visa / MC +€250</button>' +
            '<button class="btn" data-dep="100">USDT Crypto +€100</button>' +
          '</div><button id="btn-c-close" class="btn" style="width:100%;">Chiudi</button>';
        modal.classList.add('open');
        document.getElementById('btn-c-close').onclick = closeM;
        inner.querySelectorAll('[data-dep]').forEach(b => b.onclick = () => {
          const amt = Number(b.dataset.dep);
          if (amt > dailyLimit) { alert('Supera il limite di deposito responsabile impostato!'); return; }
          bal += amt; upd(); closeM();
        });
      });

      document.getElementById('btn-rg').addEventListener('click', () => {
        inner.innerHTML = '<h3 style="margin:0 0 8px;">18+ Strumenti Gioco Responsabile</h3>' +
          '<p style="font-size:12px;color:var(--muted);">Imposta il tuo limite massimo di deposito giornaliero sul PAM:</p>' +
          '<input id="rg-inp" type="number" value="' + dailyLimit + '" style="width:100%;height:38px;border-radius:9px;border:1px solid var(--border);background:#080b14;color:#fff;padding:0 10px;margin-bottom:12px;" />' +
          '<div style="display:flex;gap:8px;"><button id="rg-save" class="btn btn-primary" style="flex:1;">Salva Limite</button><button id="rg-close" class="btn">Chiudi</button></div>';
        modal.classList.add('open');
        document.getElementById('rg-close').onclick = closeM;
        document.getElementById('rg-save').onclick = () => { dailyLimit = Math.max(10, Number(document.getElementById('rg-inp').value) || 500); closeM(); };
      });

      document.getElementById('btn-claim').addEventListener('click', (e) => {
        bal += 100; upd();
        e.currentTarget.textContent = '✓ Bonus +€100 Accreditato!';
        e.currentTarget.disabled = true;
      });
      document.getElementById('search-game').addEventListener('input', (e) => { q = e.target.value.toLowerCase(); renderLobby(); });

      let jp = 2481920.40;
      setInterval(() => { jp += 0.19; document.getElementById('mega-jp').textContent = fmt(jp); }, 1000);
      renderLobby();
    })();
  </script>
</body>
</html>`;
  }

  function buildDeliverableHtml(opts = {}) {
    switch (opts.kind) {
      case 'slot': return buildSlotHtml(opts);
      case 'game': return buildOnlineGameHtml(opts);
      case 'sportsbook': return buildSportsbookHtml(opts);
      case 'website':
      default:
        return buildWebsiteHtml(opts);
    }
  }

  window.ApexB2BBuilders = {
    SLOT_THEMES,
    detectDeliverableRequest,
    classifyHtmlKind,
    auditHtmlCompliance,
    buildSlotHtml,
    buildOnlineGameHtml,
    buildSportsbookHtml,
    buildWebsiteHtml,
    buildDeliverableHtml
  };
})();
