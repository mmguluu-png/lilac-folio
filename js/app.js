// Mandy's Master Screener — Interactive Application Engine (Plain-English Edition · v21)
(function () {
  const RAW_LIVE_URL = 'https://raw.githubusercontent.com/mmguluu-png/lilac-folio/main/data/live_market.json';
  const RESEARCH = window.CURATED_RESEARCH;
  let LIVE = window.LIVE_MARKET_DATA || { refreshedAtPT: 'Not refreshed yet', quotes: {}, liveHeadlines: [] };
  let QUOTES = {};
  let ITEMS = [];
  let ITEM_MAP = {};

  function rebuildData(liveObj) {
    LIVE = liveObj || { refreshedAtPT: 'Not refreshed yet', quotes: {}, liveHeadlines: [] };
    QUOTES = LIVE.quotes || {};
    // Merge real live Yahoo Finance bars/indicators with curated plain-English analysis
    ITEMS = RESEARCH.universe.map((item) => {
      const q = QUOTES[item.symbol] || null;
      const price = q ? q.price : null;
      const sma50 = q ? q.sma50 : null;
      const sma200 = q ? q.sma200 : null;
      let maTrend = 'Data Pending';
      let maTone = 'lilac';
      if (price && sma50 && sma200) {
        if (price > sma50 && sma50 > sma200) { maTrend = 'Healthy Uptrend (Price>50>200)'; maTone = 'mint'; }
        else if (price < sma50 && price > sma200) { maTrend = 'Long-Term OK · Short Dip'; maTone = 'amber'; }
        else if (price > sma50 && price < sma200) { maTrend = 'Bouncing / Rebuilding'; maTone = 'lilac'; }
        else { maTrend = 'Weak Zone (Below 200 MA)'; maTone = 'coral'; }
      } else if (price && sma50) {
        maTrend = price >= sma50 ? 'Above 50-Day MA' : 'Below 50-Day MA';
        maTone = price >= sma50 ? 'mint' : 'amber';
      }
      return {
        ...item,
        live: q,
        price,
        dayPct: q ? q.dayPct : null,
        month1Pct: q ? q.month1Pct : null,
        month3Pct: q ? q.month3Pct : null,
        year1Pct: q ? q.year1Pct : null,
        high52: q ? q.high52 : null,
        low52: q ? q.low52 : null,
        drawdownPct: q ? q.drawdownPct : null,
        sma50,
        sma200,
        rsi14: q ? q.rsi14 : null,
        macd: q ? q.macd : null,
        bollinger: q ? q.bollinger : null,
        volume: q ? q.volume : null,
        avgVolume20: q ? q.avgVolume20 : null,
        lastBarDate: q ? q.lastBarDate : null,
        sparkline: q ? q.sparkline : [],
        maTrend,
        maTone
      };
    });
    ITEM_MAP = Object.fromEntries(ITEMS.map((x) => [x.symbol, x]));
  }

  rebuildData(LIVE);

  function loadWatchlistSafe() {
    const fallback = ['VOO', 'QQQM', 'SCHD', 'SMH', 'RSP', 'AVGO', 'NVDA', 'IONQ', 'GOOGL'];
    try {
      const parsed = JSON.parse(localStorage.getItem('mandy_watchlist_v1') || 'null');
      return Array.isArray(parsed) && parsed.length ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  const state = {
    tab: 'today',
    assetType: 'ALL',
    theme: 'all',
    search: '',
    creatorId: 'profg',
    homeChartSym: 'VOO',
    storyIdx: 0,
    watchlist: new Set(loadWatchlistSafe()),
    compareSymbols: ['VOO', 'RSP'],
    comparePresetId: 'voo-rsp',
    denomView: 'four',
    whatIfId: 'baseline',
    tableType: 'ALL',
    sortKey: 'year1Pct',
    sortDir: -1
  };

  const fmtMoney = (v) => (v == null ? '—' : '$' + Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const fmtIntMoney = (v) => '$' + Math.round(v).toLocaleString('en-US');
  const fmtPct = (v, showPlus = true) => {
    if (v == null || Number.isNaN(v)) return '—';
    const sign = showPlus && v > 0 ? '+' : '';
    return `${sign}${Number(v).toFixed(2)}%`;
  };
  const pctClass = (v) => (v == null ? '' : v >= 0 ? 'pos' : 'neg');

  function showToast(msg) {
    const t = document.getElementById('toast');
    document.getElementById('toastText').textContent = msg;
    t.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function saveWatchlist() {
    localStorage.setItem('mandy_watchlist_v1', JSON.stringify([...state.watchlist]));
    const wc = document.getElementById('watchCount');
    if (wc) wc.textContent = state.watchlist.size;
  }

  function toggleWatch(symbol, ev) {
    if (ev) ev.stopPropagation();
    if (state.watchlist.has(symbol)) {
      state.watchlist.delete(symbol);
      showToast(`Removed ${symbol} from Watchlist`);
    } else {
      state.watchlist.add(symbol);
      showToast(`✨ Saved ${symbol} to your Watchlist!`);
    }
    saveWatchlist();
    renderScreener();
    renderDiscover();
  }

  function buildSparklineSVG(arr, isPos) {
    if (!arr || arr.length < 2) {
      return `<svg class="spark-svg" viewBox="0 0 112 30"><line x1="4" y1="15" x2="108" y2="15" stroke="#d9d0e8" stroke-width="2" stroke-dasharray="3 3"/></svg>`;
    }
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    const span = max - min || 1;
    const pts = arr.map((v, i) => {
      const x = 3 + (i / (arr.length - 1)) * 106;
      const y = 27 - ((v - min) / span) * 24;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    const stroke = isPos ? '#248f68' : '#cf5262';
    return `<svg class="spark-svg" viewBox="0 0 112 30" aria-hidden="true">
      <polyline fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
    </svg>`;
  }

  // Soft lilac sparkline with a gold end dot (the last ~2 months), used on the Today "Your 20" cards.
  function roomSparkSVG(arr) {
    if (!Array.isArray(arr) || arr.length < 2) return '';
    const min = Math.min(...arr), max = Math.max(...arr), span = max - min || 1;
    const pts = arr.map((v, i) => [2 + (i / (arr.length - 1)) * 60, 19 - ((v - min) / span) * 16]);
    const line = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    const last = pts[pts.length - 1];
    return `<svg class="room-spark" viewBox="0 0 66 22" aria-hidden="true">
      <polyline points="2,21 ${line} 62,21" fill="rgba(154,115,196,.14)" stroke="none"/>
      <polyline points="${line}" fill="none" stroke="#9A73C4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="2.6" fill="#C9A45C" stroke="#fff" stroke-width="1.2"/>
    </svg>`;
  }

  function roleStampHTML(symbol, fallbackRole) {
    const map = RESEARCH.roleStamps || {};
    const st = map[symbol] || { label: fallbackRole || 'General', cls: 'role-defensive' };
    return `<div class="role-stamp ${st.cls}">${st.label}</div>`;
  }

  // Traffic-light Mood Pill (Claude's Rule #4: 😊 Steady / 😐 Watch / 😟 Careful)
  function moodPillHTML(dipVerdict) {
    if (dipVerdict === 'Falling Knife Risk') return `<span class="mood-pill mood-careful">😟 Careful</span>`;
    if (dipVerdict === 'Quality Dip' || dipVerdict === 'Wait / Expensive') return `<span class="mood-pill mood-watch">😐 Watch</span>`;
    return `<span class="mood-pill mood-steady">😊 Steady</span>`;
  }

  // Mini Mountain SVG ⛰️ showing how far down from 52W High (Claude's Rule #3!)
  function miniMountainSVG(drawdownPct) {
    const drop = Math.min(75, Math.max(0, Math.abs(drawdownPct || 0)));
    // Peak at (48, 8); right slope goes down to (88, 36)
    const t = drop / 75;
    const cx = 48 + t * 38;
    const cy = 9 + t * 26;
    const dotCol = drop > 40 ? '#c44a5c' : drop > 15 ? '#c79332' : '#1f825e';
    return `
      <svg width="96" height="40" viewBox="0 0 96 40" aria-hidden="true">
        <path d="M6,37 L48,7 L90,37 Z" fill="rgba(139,111,214,0.18)" stroke="#8b6fd6" stroke-width="1.6" stroke-linejoin="round" />
        <path d="M36,15 L48,7 L60,15 L53,13 L48,16 L43,13 Z" fill="#ffffff" opacity="0.88" />
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="8" fill="${dotCol}" opacity="0.22" class="motion-halo" />
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.8" fill="${dotCol}" stroke="#ffffff" stroke-width="1.8" />
      </svg>
    `;
  }

  // Mini RSI Thermometer / Gauge SVG 🌡️ (Claude's Rule #3!)
  function miniGaugeSVG(rsi) {
    const val = rsi == null ? 50 : Math.max(0, Math.min(100, rsi));
    const angle = Math.PI - (val / 100) * Math.PI; // 180deg (left/cold) to 0deg (right/hot)
    const cx = 44, cy = 34, r = 24;
    const nx = cx + Math.cos(angle) * (r - 4);
    const ny = cy - Math.sin(angle) * (r - 4);
    return `
      <svg width="88" height="40" viewBox="0 0 88 40" aria-hidden="true">
        <path d="M20,34 A24,24 0 0,1 30,14" fill="none" stroke="#85bce8" stroke-width="6.5" stroke-linecap="round" />
        <path d="M30,14 A24,24 0 0,1 58,14" fill="none" stroke="#74d4ae" stroke-width="6.5" />
        <path d="M58,14 A24,24 0 0,1 68,34" fill="none" stroke="#f095a6" stroke-width="6.5" stroke-linecap="round" />
        <line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#4a372c" stroke-width="2.4" stroke-linecap="round" class="motion-needle" />
        <circle cx="${cx}" cy="${cy}" r="3.6" fill="#cfa349" stroke="#4a372c" stroke-width="1.2" />
      </svg>
    `;
  }

  function dipBadgeHTML(dipVerdict) {
    return moodPillHTML(dipVerdict);
  }

  // ---------------- Freshness Badge, Exact Date/Time & Auto-Sync from GitHub ----------------
  function getShortStampPT() {
    if (LIVE.refreshedShortPT) return LIVE.refreshedShortPT;
    if (LIVE.refreshedIso) {
      try {
        const d = new Date(LIVE.refreshedIso);
        const s = d.toLocaleString('en-US', {
          timeZone: 'America/Los_Angeles',
          month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true
        });
        return s.replace(',', ' ·') + ' PT';
      } catch (_) {}
    }
    return LIVE.refreshedAtPT || 'Pending';
  }

  function updateFreshnessBadge() {
    const label = document.getElementById('freshnessLabel');
    const dot = document.querySelector('#freshnessBtn .live-dot');
    const stamp = getShortStampPT();
    if (label) label.textContent = stamp;

    // Visual honesty: green dot when updated within 20h, amber dot if older!
    if (dot && LIVE.refreshedIso) {
      const ageHrs = (Date.now() - Date.parse(LIVE.refreshedIso)) / 3600000;
      dot.style.background = ageHrs > 20 ? '#d98a2b' : '#24946c';
    }

    const bannerStamp = document.getElementById('todayLiveStamp');
    if (bannerStamp) bannerStamp.textContent = `🕒 Updated ${LIVE.refreshedAtPT || stamp}`;
  }

  function renderAllViews() {
    updateFreshnessBadge();
    renderToday();
    renderScreener();
    renderCompare();
    renderDataLab();
  }

  async function syncLiveFromGitHub(manual = false) {
    if (!location.protocol.startsWith('http')) return;
    const isGitHubPages = location.hostname.includes('github.io');
    const urls = isGitHubPages
      ? [`${RAW_LIVE_URL}?t=${Date.now()}`, `./data/live_market.json?t=${Date.now()}`]
      : [`./data/live_market.json?t=${Date.now()}`];

    for (const u of urls) {
      try {
        const res = await fetch(u, { cache: 'no-store' });
        if (!res.ok) continue;
        const remote = await res.json();
        if (!remote || !remote.quotes) continue;
        const remoteTs = remote.refreshedIso ? Date.parse(remote.refreshedIso) : 0;
        const localTs = LIVE.refreshedIso ? Date.parse(LIVE.refreshedIso) : 0;
        if (remoteTs > localTs) {
          rebuildData(remote);
          renderAllViews();
          showToast(`✨ Fresh data loaded (${getShortStampPT()})!`);
          return true;
        }
        if (manual) {
          showToast(`✅ Already on latest (${getShortStampPT()})`);
        }
        return false;
      } catch (_) {}
    }
    if (manual) showToast('⚠️ Could not reach live feed right now');
    return false;
  }

  function initFreshness() {
    updateFreshnessBadge();

    document.getElementById('freshnessBtn').addEventListener('click', () => {
      const count = LIVE.tickersFetched || Object.keys(QUOTES).length;
      const body = document.getElementById('freshnessModalBody');
      body.innerHTML = `
        <button class="modal-close" id="closeFreshModal" aria-label="Close">×</button>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
          <img src="./assets/stickers/mascots/cat_detective.png" style="width:56px;height:56px;object-fit:contain;" />
          <div>
            <h2 style="font-family:var(--font-display);font-size:1.25rem;">Live Data Proof & Auto-Sync Status</h2>
            <p class="section-subtitle">v25 · Real numbers only · Automatic Phone Sync</p>
          </div>
        </div>
        <div class="analyst-story-card">
          <strong>📡 Latest Live Fetch Status</strong>
          <p style="margin-top:6px;">• <strong>Last Updated:</strong> <span class="mono">${LIVE.refreshedAtPT || getShortStampPT()}</span></p>
          <p>• <strong>Data Source:</strong> ${LIVE.source || 'Yahoo Finance Live API'} (<strong>${count}</strong> tickers with 1Y OHLCV bars)</p>
          <p>• <strong>Auto-Sync:</strong> Every time you open Lilac Folio on your phone or tablet, it automatically checks GitHub's latest live snapshot — no laptop or manual push needed!</p>
          <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
            <button class="kfs-expand-btn" id="forceSyncLiveBtn" style="padding:8px 16px;font-size:0.86rem;">🔄 Check Fresh Data Now</button>
          </div>
        </div>
        <div class="analyst-story-card">
          <strong>⏰ Automatic Weekday Schedule (Pacific Time)</strong>
          <p style="margin-top:6px;">☀️ <strong>7:00 AM PT</strong> — morning open prices, movers & fresh news.</p>
          <p>🌆 <strong>2:00 PM PT</strong> — after-close prices, updated RSI/MA/MACD & closing stories.</p>
          <p style="font-size:0.84rem;color:var(--ink-soft);">Mon–Fri · on-time alarm by cron-job.org, with GitHub backups.</p>
        </div>
      `;
      document.getElementById('freshnessModal').classList.add('open');
      document.getElementById('closeFreshModal').onclick = () => document.getElementById('freshnessModal').classList.remove('open');
      document.getElementById('forceSyncLiveBtn').onclick = async () => {
        const btn = document.getElementById('forceSyncLiveBtn');
        btn.textContent = '⏳ Checking GitHub...';
        await syncLiveFromGitHub(true);
        document.getElementById('freshnessModal').classList.remove('open');
      };
    });
  }

  // ---------------- LIVE MOTION GRAPHICS STAGE & TICKER TAPE (Auto-Updates with Market Data!) ----------------
  function renderMotionStage() {
    const stageEl = document.getElementById('motionWeatherStage');
    const tapeEl = document.getElementById('liveTickerTape');
    const spx = QUOTES['^GSPC'];
    const vix = QUOTES['^VIX'];
    const spxPct = spx && spx.dayPct != null ? Number(spx.dayPct) : 0;
    const vixVal = vix && vix.price != null ? Number(vix.price) : 18;

    const rhSyms = ['VOO','VTI','VXUS','QQQM','SCHD','SPMO','SMH','VNQ','GLDM','SGOV','PLTR','TSLA','GOOGL','ISRG','NFLX','SOFI','APLD','MDLN','IREN','BNGO'];
    let greenCnt = 0, totalCnt = 0;
    rhSyms.forEach((s) => {
      const q = QUOTES[s];
      if (q && q.dayPct != null) {
        totalCnt++;
        if (q.dayPct >= 0) greenCnt++;
      }
    });
    const greenRatio = totalCnt ? greenCnt / totalCnt : 0.5;

    // "Since yesterday" for your 20: average move, best and worst (percent only — the app keeps no dollar amounts).
    const moves = rhSyms.map((s) => ({ s, p: QUOTES[s] && QUOTES[s].dayPct != null ? Number(QUOTES[s].dayPct) : null }))
      .filter((m) => m.p != null);
    const avgMove = moves.length ? moves.reduce((a, m) => a + m.p, 0) / moves.length : null;
    const best = moves.length ? moves.reduce((a, m) => (m.p > a.p ? m : a)) : null;
    const worst = moves.length ? moves.reduce((a, m) => (m.p < a.p ? m : a)) : null;
    // "What to do today": fixed rules checked in order (signals to look at, not advice).
    const vixPrev = vix && vix.prevClose != null ? Number(vix.prevClose) : null;
    const vixJump = vixPrev ? ((vixVal - vixPrev) / vixPrev) * 100 : 0;
    const rsiOf = (s) => (QUOTES[s] && QUOTES[s].rsi14 != null ? Number(QUOTES[s].rsi14) : null);
    const todo = [];
    if (vixVal >= 30 || vixJump >= 20) {
      todo.push({ tone: 'coral', ic: '☂', html: `<b>Jumpy market</b> — VIX ${vixVal.toFixed(0)}${vixJump >= 20 ? ` (+${vixJump.toFixed(0)}% today)` : ''}. Big swings are normal; no need to react.` });
    }
    rhSyms.filter((s) => rsiOf(s) != null && rsiOf(s) < 30).sort((a, b) => rsiOf(a) - rsiOf(b)).forEach((s) => {
      todo.push({ tone: 'lilac', ic: '❄', sym: s, html: `<b>${s} is cold</b> (RSI ${rsiOf(s).toFixed(0)}) — near a buy zone. Check why it fell first.` });
    });
    moves.filter((m) => m.p <= -5 && !(rsiOf(m.s) < 30)).sort((a, b) => a.p - b.p).forEach((m) => {
      todo.push({ tone: 'gold', ic: '▼', sym: m.s, html: `<b>${m.s} fell ${Math.abs(m.p).toFixed(1)}%</b> today — read the news before reacting.` });
    });
    rhSyms.filter((s) => rsiOf(s) != null && rsiOf(s) > 70).sort((a, b) => rsiOf(b) - rsiOf(a)).forEach((s) => {
      todo.push({ tone: 'gold', ic: '↑', sym: s, html: `<b>${s} is running hot</b> (RSI ${rsiOf(s).toFixed(0)}) — no need to chase.` });
    });
    const todoShown = todo.slice(0, 3);
    const todoHTML = `
      <div class="room-todo ${todoShown.length ? '' : 'is-calm'}">
        <div class="room-todo-top">
          <span class="room-todo-k">What to do today</span>
          <span class="room-todo-jp">きょうのこと</span>
        </div>
        ${todoShown.length ? todoShown.map((t) => `
          <${t.sym ? `button onclick="window.openTickerModal('${t.sym}')"` : 'div'} class="room-todo-row tone-${t.tone}">
            <i>${t.ic}</i><span>${t.html}</span>${t.sym ? '<em>›</em>' : ''}
          </${t.sym ? 'button' : 'div'}>`).join('') + (todo.length > 3 ? `<small class="room-todo-more">Also: ${todo.slice(3).map((t) => t.sym || 'VIX').join(', ')}</small>` : '') : `
          <div class="room-todo-row tone-mint"><i>✓</i><span><b>Nothing to do — stay the course.</b> All 20 are in their normal range.</span></div>`}
        <details class="room-todo-how">
          <summary>How it decides</summary>
          <ol>
            <li>VIX 30+ or jumps 20% in a day → jumpy market, don't react.</li>
            <li>RSI under 30 → cold, near a buy zone. Check why first.</li>
            <li>Down 5%+ in a day → read the news first.</li>
            <li>RSI over 70 → running hot, don't chase.</li>
            <li>None of these → nothing to do.</li>
          </ol>
          <p>Signals to look at, not advice. You make the call.</p>
        </details>
      </div>`;

    const sinceHTML = avgMove == null ? '' : `
      <div class="room-since">
        <span class="room-since-k">Since yesterday</span>
        <span class="room-since-avg">Your 20 avg <b class="${avgMove >= 0 ? 'pos' : 'neg'}">${fmtPct(avgMove)}</b></span>
        <button class="room-since-tk" onclick="window.openTickerModal('${best.s}')"><i class="up">▲</i>${best.s} <b class="pos">${fmtPct(best.p)}</b></button>
        <button class="room-since-tk" onclick="window.openTickerModal('${worst.s}')"><i class="down">▼</i>${worst.s} <b class="${worst.p >= 0 ? 'pos' : 'neg'}">${fmtPct(worst.p)}</b></button>
      </div>`;

    // Choose living sky mood purely from real live S&P 500 + VIX data!
    const skyMode = spxPct >= 0.3 ? 'sunny' : spxPct <= -0.3 ? 'rainy' : 'calm';
    const skyTitle = skyMode === 'sunny' ? 'Sunny Uptrend' : skyMode === 'rainy' ? 'Cozy Pullback' : 'Calm Breeze';
    const skyMascot = skyMode === 'sunny'
      ? './assets/stickers/mascots/shiba_uptrend.png'
      : skyMode === 'rainy'
        ? './assets/stickers/mascots/cat_detective.png'
        : './assets/stickers/mascots/girl_magnifier.png';

    const vixClamped = Math.max(10, Math.min(40, vixVal));
    const vixMood = vixVal < 18 ? 'Calm' : vixVal < 25 ? 'Breezy' : 'Windy';

    // v25 "room" hero: the market at a glance — one mood word, one big number, two rings.
    const spxPrice = spx && spx.price != null ? Number(spx.price).toLocaleString('en-US', { maximumFractionDigits: 0 }) : '—';
    const vixTone = vixVal < 18 ? 'mint' : vixVal < 25 ? 'gold' : 'coral';
    const vixFill = Math.round(((vixClamped - 10) / 30) * 100);
    // Illustrated diorama: glowing sun / moon / rain cloud, layered lilac & sakura hills, falling petals.
    const kanji = skyMode === 'sunny' ? { k: '晴', r: 'はれ' } : skyMode === 'rainy' ? { k: '雨', r: 'あめ' } : { k: '凪', r: 'なぎ' };
    const petals = Array.from({ length: 9 }, (_, i) =>
      `<i class="rh-petal" style="--x:${6 + i * 11}%;--s:${8 + (i % 3) * 3}px;--d:${9 + (i % 4) * 2.5}s;--dl:${-i * 1.7}s"></i>`).join('');
    const rain = skyMode === 'rainy'
      ? `<g class="rh-rain" stroke="#A98BD6" stroke-width="2" stroke-linecap="round" opacity=".5">${
          Array.from({ length: 14 }, (_, i) => `<line x1="${20 + i * 26}" y1="${40 + (i % 3) * 12}" x2="${14 + i * 26}" y2="${56 + (i % 3) * 12}"/>`).join('')}</g>`
      : '';
    const sceneSvg = `
      <svg class="rh-scene" viewBox="0 0 400 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <g class="rh-cloud rh-cloud-a"><path d="M40,92 a16,16 0 0,1 30,-7 a19,19 0 0,1 35,5 a13,13 0 0,1 -2,25 h-60 a12,12 0 0,1 -3,-23 z" fill="#fff" opacity=".85"/></g>
        <g class="rh-cloud rh-cloud-b"><path d="M250,58 a12,12 0 0,1 22,-5 a14,14 0 0,1 26,4 a10,10 0 0,1 -2,19 h-45 a9,9 0 0,1 -1,-18 z" fill="#fff" opacity=".7"/></g>
        ${rain}
      </svg>
      <svg class="rh-scene rh-hills" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="rhH1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9DCF7"/><stop offset="1" stop-color="#D9C6F0"/></linearGradient>
          <linearGradient id="rhH2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8D9E5"/><stop offset="1" stop-color="#F0C2D4"/></linearGradient>
          <linearGradient id="rhH3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8F1"/><stop offset="1" stop-color="#F6EBDD"/></linearGradient>
        </defs>
        <path d="M-10,206 C60,170 120,188 190,176 C260,164 320,150 410,168 L410,300 L-10,300 Z" fill="url(#rhH1)"/>
        <path d="M-10,236 C70,212 150,226 220,214 C290,202 350,206 410,220 L410,300 L-10,300 Z" fill="url(#rhH2)" class="rh-shadow"/>
        <path class="rh-trend" d="M20,240 C80,232 120,214 170,218 C220,222 250,196 300,186 C330,180 360,170 384,160" fill="none" stroke="${spxPct >= 0 ? '#4CB98D' : '#DE7792'}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 7" opacity=".75" vector-effect="non-scaling-stroke"/>
        <path d="M-10,262 C80,248 170,258 250,250 C320,243 370,246 410,252 L410,300 L-10,300 Z" fill="url(#rhH3)" class="rh-shadow"/>
      </svg>`;

    const heroFind = todaysFind();
    if (stageEl) {
      stageEl.innerHTML = `
        <div class="room-hero sky-${skyMode}">
          <div class="rh-orb" aria-hidden="true"></div>
          ${sceneSvg}
          ${petals}
          <div class="rh-kan" aria-hidden="true"><span>${kanji.k}</span><small>${kanji.r}</small></div>
          <div class="room-hero-txt">
            <span class="room-chip">きょう · Today</span>
            <h1>${skyTitle}</h1>
            <button class="room-spx" data-goto-chart="^GSPC">
              <span class="lbl">S&amp;P 500</span>
              <b>${spxPrice}</b>
              <span class="${spxPct >= 0 ? 'pos' : 'neg'}">${fmtPct(spxPct)}</span>
            </button>
          </div>
          ${heroFind ? `<button class="room-frame room-find" data-goto-find aria-label="Today's find: ${heroFind.sym}">
            <span class="room-find-k">Today's find</span>
            <b class="room-find-sym ${heroFind.sym.length > 4 ? 'is-long' : ''}">${heroFind.sym}</b>
            <span class="room-find-jp">${((window.LILAC_THEMES || []).find((t) => t.id === heroFind.theme) || {}).jp || 'はっけん'}</span>
            <span class="room-find-go">see why ›</span>
          </button>` : `<div class="room-frame"><img class="room-sticker" src="${skyMascot}" alt="" /></div>`}
        </div>
        <div class="room-slip">
          <button class="room-stat" data-open-macro="vix">
            <span class="room-ring tone-${vixTone}" style="--fill:${vixFill}"><b>${vixVal.toFixed(0)}</b></span>
            <span class="room-stat-txt"><b>${vixMood}</b><small>VIX gauge</small></span>
          </button>
          <span class="room-slip-div"></span>
          <button class="room-stat" data-goto-rail>
            <span class="room-ring tone-mint" style="--fill:${Math.round(greenRatio * 100)}"><b>${greenCnt}</b></span>
            <span class="room-stat-txt"><b>${greenCnt}/${totalCnt} up</b><small>your 20</small></span>
          </button>
        </div>
        ${todoHTML}
        ${sinceHTML}
      `;
      const findBtn = stageEl.querySelector('[data-goto-find]');
      if (findBtn) findBtn.onclick = () => {
        state.findIdx = null;
        renderDiscover();
        switchTab('discover');
      };
      const spxBtn = stageEl.querySelector('[data-goto-chart]');
      if (spxBtn) spxBtn.onclick = () => {
        state.homeChartSym = '^GSPC';
        renderHomeChartStudio();
        document.getElementById('homeChartTabs')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      const vixBtn = stageEl.querySelector('[data-open-macro]');
      if (vixBtn) vixBtn.onclick = () => document.querySelector('[data-macro="vix"]')?.click();
      const railBtn = stageEl.querySelector('[data-goto-rail]');
      if (railBtn) railBtn.onclick = () => tapeEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    if (tapeEl) {
      const chips = rhSyms
        .filter((s) => QUOTES[s] && QUOTES[s].dayPct != null)
        .map((s) => {
          const q = QUOTES[s];
          const up = q.dayPct >= 0;
          return `<button class="room-tk ${up ? 'up' : 'down'}" onclick="window.openTickerModal('${s}')"><b>${s}</b><span class="${up ? 'pos' : 'neg'}">${fmtPct(q.dayPct)}</span>${roomSparkSVG(q.sparkline)}</button>`;
        }).join('');
      tapeEl.innerHTML = chips;
    }
  }

  // ---------------- TAB 1: TODAY (ONLY 3 CALM BLOCKS!) & TAB 2: DISCOVER ----------------
  function renderToday() {
    renderMotionStage();
    // BLOCK 1: Ultra-Minimal Visual Weather (tap any card for 1-line meaning!)
    const macroEl = document.getElementById('macroGrid');
    // The S&P 500 already sits big in the hero, so the weather tiles skip it.
    macroEl.innerHTML = RESEARCH.macroWeather.filter((m) => m.id !== 'sp500').map((m) => {
      const q = m.quoteKey ? QUOTES[m.quoteKey] : null;
      const val = q ? (m.id === 'tnx' ? `${q.price.toFixed(2)}%` : q.price.toLocaleString('en-US', { maximumFractionDigits: 2 })) : m.fallbackVal;
      return `
        <button class="room-w tone-${m.statusTone || 'lilac'}" data-macro="${m.id}">
          <span class="room-w-ic"><img src="${m.sticker}" alt="" /></span>
          <span class="room-w-txt">
            <small>${m.label}</small>
            <b>${val}</b>
          </span>
          ${m.status ? `<span class="room-w-mood"><i></i>${m.status}</span>` : ''}
        </button>
      `;
    }).join('');

    macroEl.querySelectorAll('[data-macro]').forEach((card) => {
      card.onclick = () => {
        const m = RESEARCH.macroWeather.find((x) => x.id === card.dataset.macro);
        if (!m) return;
        const body = document.getElementById('freshnessModalBody');
        body.innerHTML = `
          <button class="modal-close" id="closeMacroM" aria-label="Close">×</button>
          <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px;">
            <img src="${m.sticker}" class="story-sticker" alt="" />
            <div>
              <span class="pill pill-lilac">${m.status}</span>
              <h2 style="font-family:var(--font-display);font-size:1.4rem;margin-top:2px;">${m.label}</h2>
            </div>
          </div>
          <div class="remember-box" style="font-size:1.05rem;">${m.plain}</div>
        `;
        document.getElementById('freshnessModal').classList.add('open');
        document.getElementById('closeMacroM').onclick = () => document.getElementById('freshnessModal').classList.remove('open');
      };
    });

    // BLOCK 2: Instagram-Story Swipeable Carousel (Top 3 Stories, 1 at a time!)
    renderStoryCarousel();

    // BLOCK 3: My Robinhood Live Charts
    renderHomeChartStudio();

    // ---- DISCOVER TAB (3 Clean Visual Blocks!) ----
    renderDiscover();

    // Live RSS in Data Lab
    const rssEl = document.getElementById('liveRssBox');
    const headlines = LIVE.liveHeadlines || [];
    if (rssEl) {
      rssEl.innerHTML = headlines.length === 0
        ? `<p class="section-subtitle">Run <code>scripts/refresh_data.ps1</code> anytime to pull live Yahoo Finance RSS headlines.</p>`
        : `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;">
            ${headlines.slice(0, 6).map((h) => `
              <a href="${h.link}" target="_blank" rel="noopener" style="display:block;padding:11px 14px;border-radius:14px;background:var(--bar-box-bg);border:1px solid var(--border-warm);text-decoration:none;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;flex-wrap:wrap;">
                  <span class="badge badge-lilac">${h.category}</span>
                  <span class="news-time-pill">🕒 ${h.pubDatePT || h.pubShortPT || (h.pubDate || '').slice(0, 16)}</span>
                </div>
                <div style="font-size:0.9rem;font-weight:800;color:var(--ink);line-height:1.38;">${h.title} ↗</div>
              </a>
            `).join('')}
          </div>`;
    }
  }

  function renderStoryCarousel() {
    const wrap = document.getElementById('storyCarousel');
    if (!wrap) return;
    const stories = (LIVE.aiStories && LIVE.aiStories.length >= 3 ? LIVE.aiStories : RESEARCH.interpretedNews).slice(0, 3);
    const idx = ((state.storyIdx % stories.length) + stories.length) % stories.length;
    const n = stories[idx];

    // v25 calm story card: headline + picture + one "so what" line; everything else tucked under "More".
    const stripTime = (s) => String(s || '').replace(/\s*\([^)]*\bPT\)\s*/g, '').trim();
    const soWhat = Array.isArray(n.soWhat) ? n.soWhat : [];
    const firstSo = soWhat[0];
    const restSo = soWhat.slice(1);
    const hasMore = restSo.length || n.remember || (n.visualBar && n.visualBar.math) || n.sourceUrl;

    wrap.innerHTML = `
      <article class="room-story" id="storySwipeArea">
        <div class="room-story-top">
          <img class="room-story-st room-sticker" src="${n.sticker}" alt="" />
          <div class="room-dots" role="tablist" aria-label="Stories">
            ${stories.map((_, i) => `<button class="room-dot ${i === idx ? 'on' : ''}" data-sidx="${i}" aria-label="Story ${i + 1}"></button>`).join('')}
          </div>
          <div class="room-arrows">
            <button class="room-arrow" id="storyPrev" aria-label="Previous story">‹</button>
            <button class="room-arrow" id="storyNext" aria-label="Next story">›</button>
          </div>
        </div>

        <h3 class="room-story-h">${n.headline}</h3>

        ${n.visualBar && n.visualBar.rows ? `
          <div class="room-bars">
            ${n.visualBar.caption ? `<div class="room-bars-cap">${stripTime(n.visualBar.caption)}</div>` : ''}
            ${n.visualBar.rows.map((r) => `
              <div class="room-bar">
                <span class="nm">${r.name}</span>
                <span class="tr"><span class="fl ${r.tone}" style="width:${Math.max(4, r.pct)}%"></span></span>
                <span class="vl">${r.val}</span>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${firstSo ? `<p class="room-so"><span class="room-so-k">So what?</span> ${firstSo.text}</p>` : ''}

        ${hasMore ? `
          <details class="room-more">
            <summary>More</summary>
            ${restSo.map((s) => `<p class="room-so">${s.text}</p>`).join('')}
            ${n.remember ? `<div class="room-note">${n.remember}</div>` : ''}
            ${n.visualBar && n.visualBar.math ? `<p class="room-fine">${n.visualBar.math}</p>` : ''}
            <div class="room-more-foot">
              <span class="room-tks">${(n.relatedTickers || []).slice(0, 4).map((sym) => `<button class="room-tk-mini" onclick="window.openTickerModal('${sym}')">${sym}</button>`).join('')}</span>
              ${n.sourceUrl ? `<a href="${n.sourceUrl}" target="_blank" rel="noopener">Source ↗</a>` : ''}
            </div>
          </details>
        ` : ''}
      </article>
    `;

    wrap.querySelectorAll('[data-sidx]').forEach((seg) => {
      seg.onclick = () => { state.storyIdx = Number(seg.dataset.sidx); renderStoryCarousel(); };
    });
    document.getElementById('storyPrev').onclick = () => { state.storyIdx = (idx - 1 + stories.length) % stories.length; renderStoryCarousel(); };
    document.getElementById('storyNext').onclick = () => { state.storyIdx = (idx + 1) % stories.length; renderStoryCarousel(); };

    // Touch swipe support (like Instagram Stories!)
    let startX = 0;
    const area = document.getElementById('storySwipeArea');
    area.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    area.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (dx < -45) { state.storyIdx = (idx + 1) % stories.length; renderStoryCarousel(); }
      else if (dx > 45) { state.storyIdx = (idx - 1 + stories.length) % stories.length; renderStoryCarousel(); }
    }, { passive: true });
  }

  // v25 room card: sticker in a gold ring, ticker + one quiet role line, price, mountain + RSI, mood dot.
  function roleShortText(symbol, fallbackRole) {
    const st = (RESEARCH.roleStamps || {})[symbol];
    const raw = st ? st.label : (fallbackRole || '');
    return raw.replace(/^[^A-Za-z]+/, '').replace(/^Mixed:\s*/, '').trim();
  }
  function moodOf(dipVerdict) {
    if (dipVerdict === 'Falling Knife Risk') return { cls: 'careful', label: 'Careful' };
    if (dipVerdict === 'Quality Dip' || dipVerdict === 'Wait / Expensive') return { cls: 'watch', label: 'Watch' };
    return { cls: 'steady', label: 'Steady' };
  }
  function buildMinimalVisualCard(it, stickerOverride) {
    const isSaved = state.watchlist.has(it.symbol);
    const mood = moodOf(it.dipVerdict);
    return `
      <article class="room-tcard" onclick="window.openTickerModal('${it.symbol}')">
        <div class="rtc-top">
          <span class="rtc-st"><img src="${stickerOverride || it.sticker}" alt="" /></span>
          <span class="rtc-id"><b>${it.symbol}</b><small>${roleShortText(it.symbol, it.role)}</small></span>
          <button class="rtc-fav ${isSaved ? 'saved' : ''}" title="Save" aria-label="Save ${it.symbol}" onclick="window.toggleWatch('${it.symbol}', event)">${isSaved ? '★' : '☆'}</button>
        </div>
        <div class="rtc-price"><b>${fmtMoney(it.price)}</b><span class="${pctClass(it.dayPct)}">${fmtPct(it.dayPct)}</span></div>
        <div class="rtc-viz">
          <span class="rtc-v">${miniMountainSVG(it.drawdownPct)}<small>${fmtPct(it.drawdownPct)} off high</small></span>
          <span class="rtc-v">${miniGaugeSVG(it.rsi14)}<small>RSI ${it.rsi14 ?? '—'}</small></span>
        </div>
        <div class="rtc-mood mood-${mood.cls}"><i></i>${mood.label}</div>
      </article>
    `;
  }

  // ---------- Discover: today's find + theme trails ----------
  // Find score (0–100) from live data. The highest scorer you don't already own becomes Today's find.
  function scoreFind(sym) {
    const q = QUOTES[sym] || {};
    const checks = [];
    let score = 0;
    const add = (pts, max, ok, text) => { score += pts; checks.push({ ok, pts: Math.round(pts), max, text }); };
    const above200 = q.price != null && q.sma200 != null && q.price > q.sma200;
    add(above200 ? 25 : 0, 25, above200, above200 ? 'Above its 200-day trend line' : 'Below its 200-day trend line');
    const above50 = q.price != null && q.sma50 != null && q.price > q.sma50;
    add(above50 ? 10 : 0, 10, above50, above50 ? 'Above its 50-day line too' : 'Below its 50-day line');
    const r = q.rsi14;
    const rPts = r == null ? 0 : r >= 40 && r <= 65 ? 20 : (r >= 30 && r < 40) || (r > 65 && r <= 70) ? 10 : 0;
    add(rPts, 20, rPts === 20, r == null ? 'No RSI yet' : r > 70 ? `RSI ${r.toFixed(0)}, overheated` : r < 30 ? `RSI ${r.toFixed(0)}, very cold` : `RSI ${r.toFixed(0)}, ${rPts === 20 ? 'not overheated' : 'getting stretched'}`);
    const y = q.year1Pct;
    const yPts = y == null ? 0 : (Math.max(0, Math.min(40, y)) / 40) * 20;
    add(yPts, 20, y != null && y > 0, y == null ? 'No 1-year data' : `${pctTxt(y)} over 1 year`);
    const d = q.drawdownPct;
    const dPts = d == null ? 0 : d <= -5 && d >= -20 ? 15 : (d < -3 && d > -5) || (d < -20 && d >= -30) ? 8 : 0;
    add(dPts, 15, dPts === 15, d == null ? 'No high/low data' : d > -3 ? 'Right at its high (no pullback)' : d < -30 ? `${Math.abs(d).toFixed(0)}% below its high, a deep fall` : `${Math.abs(d).toFixed(0)}% below its high, a pullback`);
    const c = q.bars && q.bars.c;
    const w = c && c.length > 6 && c[c.length - 6] ? (c[c.length - 1] / c[c.length - 6] - 1) * 100 : null;
    const calm = w != null && Math.abs(w) < 8;
    add(calm ? 10 : 0, 10, calm, w == null ? 'No weekly data' : calm ? 'Calm week, no frenzy' : `Wild week (${pctTxt(w, 0)} in 5 days)`);
    return { score: Math.round(score), checks };
  }
  function rankedFinds() {
    return (window.LILAC_FINDS || [])
      .map((f) => ({ ...f, owned: !!(ITEM_MAP[f.sym] && ITEM_MAP[f.sym].owned), ...scoreFind(f.sym) }))
      .sort((a, b) => (a.owned - b.owned) || (b.score - a.score));
  }
  function findIndexToday() { return 0; }
  function todaysFind() {
    const list = rankedFinds();
    return list.length ? list[0] : null;
  }
  const pctTxt = (v, d = 0) => (v == null || isNaN(v) ? '—' : `${v >= 0 ? '+' : ''}${Number(v).toFixed(d)}%`);
  const pctCls = (v) => (v == null ? '' : v >= 0 ? 'pos' : 'neg');

  function renderFindCard() {
    const el = document.getElementById('findCard');
    const list = rankedFinds();
    if (!el || !list.length) return;
    const today = findIndexToday();
    if (state.findIdx == null) state.findIdx = today;
    const i = ((state.findIdx % list.length) + list.length) % list.length;
    const f = list[i];
    const it = ITEM_MAP[f.sym] || {};
    const q = QUOTES[f.sym] || {};
    const theme = (window.LILAC_THEMES || []).find((t) => t.id === f.theme);
    el.innerHTML = `
      <article class="room-find-card">
        <div class="rf-top">
          <span class="rf-st"><img src="${f.sticker}" alt="" /></span>
          <div class="rf-id">
            ${theme ? `<button class="rf-theme" data-theme-go="${theme.id}">${theme.name} · ${theme.jp}</button>` : ''}
            <b>${f.sym}${it.owned ? ' <i class="rf-own">you own</i>' : ''}</b>
            <small>${it.name || ''}</small>
          </div>
          <div class="room-arrows">
            <button class="room-arrow" id="findPrev" aria-label="Previous find">‹</button>
            <button class="room-arrow" id="findNext" aria-label="Next find">›</button>
          </div>
        </div>
        <h3 class="rf-hook">${f.hook}</h3>
        <p class="rf-story">${f.story}</p>
        <div class="rf-stats">
          <span><small>Price</small><b>${q.price != null ? '$' + Number(q.price).toFixed(2) : '—'}</b></span>
          <span><small>1 year</small><b class="${pctCls(q.year1Pct)}">${pctTxt(q.year1Pct)}</b></span>
          <span><small>From high</small><b class="${pctCls(q.drawdownPct)}">${pctTxt(q.drawdownPct)}</b></span>
          <span class="rf-spark">${roomSparkSVG(q.sparkline)}</span>
        </div>
        <details class="rf-why" ${i === today ? 'open' : ''}>
          <summary>
            <span class="rf-score" style="--fill:${f.score}"><b>${f.score}</b></span>
            <span>${i === today ? "Why it's today's find" : 'Its score today'}<small>Rank ${i + 1} of ${list.length}${f.owned ? ' · you own it, so it never leads' : ''}</small></span>
          </summary>
          <ul>${f.checks.map((ck) => `<li class="${ck.ok ? 'ok' : 'no'}"><i>${ck.ok ? '✓' : '·'}</i>${ck.text}<em>${ck.pts}/${ck.max}</em></li>`).join('')}</ul>
        </details>
        <div class="room-note"><b>The catch:</b> ${f.catch}</div>
        <div class="rf-foot">
          <span class="rf-count">${i === today ? 'Top score today' : `#${i + 1} today`}</span>
          ${i !== today ? '<button class="room-link" id="findToday">Back to today</button>' : ''}
          <button class="room-link room-link-solid" onclick="window.openTickerModal('${f.sym}')">Open chart ›</button>
        </div>
      </article>`;
    document.getElementById('findPrev').onclick = () => { state.findIdx = i - 1; renderFindCard(); };
    document.getElementById('findNext').onclick = () => { state.findIdx = i + 1; renderFindCard(); };
    const back = document.getElementById('findToday');
    if (back) back.onclick = () => { state.findIdx = today; renderFindCard(); };
    const tg = el.querySelector('[data-theme-go]');
    if (tg) tg.onclick = () => {
      state.themeId = tg.dataset.themeGo;
      renderThemes();
      document.getElementById('themeChips').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  function themeRowHTML(sym, kind) {
    const it = ITEM_MAP[sym] || {};
    const q = QUOTES[sym] || {};
    return `
      <button class="rt-row" onclick="window.openTickerModal('${sym}')">
        <span class="rt-sym"><b>${sym}${it.owned ? ' <i class="rf-own">★</i>' : ''}</b><small>${it.name || ''}</small></span>
        <span class="rt-spark">${roomSparkSVG(q.sparkline)}</span>
        <span class="rt-num"><small>1 yr</small><b class="${pctCls(q.year1Pct)}">${pctTxt(q.year1Pct)}</b></span>
        <span class="rt-num rt-hi"><small>from high</small><b class="${pctCls(q.drawdownPct)}">${pctTxt(q.drawdownPct)}</b></span>
      </button>`;
  }

  function renderThemes() {
    const chipsEl = document.getElementById('themeChips');
    const panelEl = document.getElementById('themePanel');
    const themes = window.LILAC_THEMES || [];
    if (!chipsEl || !panelEl || !themes.length) return;
    if (!state.themeId) {
      const f = todaysFind();
      state.themeId = (f && f.theme) || themes[0].id;
    }
    const t = themes.find((x) => x.id === state.themeId) || themes[0];
    const scroll = chipsEl.scrollLeft;
    chipsEl.innerHTML = themes.map((x) => `
      <button class="room-theme-chip ${x.id === t.id ? 'on' : ''}" data-theme="${x.id}">
        <img src="${x.sticker}" alt="" /><span>${x.name}</span>
      </button>`).join('');
    chipsEl.scrollLeft = scroll;
    chipsEl.querySelectorAll('[data-theme]').forEach((b) => {
      b.onclick = () => { state.themeId = b.dataset.theme; renderThemes(); };
    });
    const bq = QUOTES[t.basket] || {};
    panelEl.innerHTML = `
      <article class="room-theme">
        <div class="rth-top">
          <span class="rf-st"><img src="${t.sticker}" alt="" /></span>
          <div>
            <span class="rth-jp">${t.jp}</span>
            <h3 class="rf-hook">${t.hook}</h3>
          </div>
        </div>
        <p class="rf-story">${t.why}</p>
        <div class="rth-label">${t.basketLabel || 'Easy way in · one basket'}</div>
        ${themeRowHTML(t.basket, 'basket')}
        <div class="rth-label">Single companies · bigger swings</div>
        ${t.picks.map((s) => themeRowHTML(s, 'pick')).join('')}
        <div class="room-note"><b>The catch:</b> ${t.catch}</div>
        <p class="rth-fine">Ideas to explore, not advice. ${bq.year1Pct != null && !t.basketLabel ? `The ${t.basket} basket is ${pctTxt(bq.year1Pct)} over a year.` : ''}</p>
      </article>`;
  }

  function renderDiscover() {
    renderFindCard();
    renderThemes();
    const discEl = document.getElementById('discoveryGrid');
    const nonAiStamp = document.getElementById('nonAiStamp');
    // Movers this week: the 6 biggest 5-trading-day moves (up or down) among the app's tickers.
    const themeOf = {};
    (window.LILAC_THEMES || []).forEach((t) => [t.basket, ...t.picks].forEach((s) => { themeOf[s] = t.name; }));
    const movers = Object.keys(ITEM_MAP).map((s) => {
      const c = QUOTES[s] && QUOTES[s].bars && QUOTES[s].bars.c;
      if (!c || c.length < 7 || !c[c.length - 6]) return null;
      return { s, w: (c[c.length - 1] / c[c.length - 6] - 1) * 100 };
    }).filter(Boolean).sort((a, b) => Math.abs(b.w) - Math.abs(a.w)).slice(0, 6);
    if (nonAiStamp) {
      nonAiStamp.textContent = `Biggest 5-day moves among the app's ${Object.keys(ITEM_MAP).length} · updated ${LIVE.refreshedShortPT || getShortStampPT()}`;
    }
    // One row style for both live lists. `notes` = the small grey line, `big`/`bigLbl` = the number on the right.
    const liveRowHTML = (s, up, notes, big, bigLbl) => {
      const it = ITEM_MAP[s] || {};
      const q = QUOTES[s] || {};
      const tag = themeOf[s] || it.role || '';
      return `
        <button class="rm-row ${up ? 'up' : 'down'}" onclick="window.openTickerModal('${s}')">
          <span class="rm-arrow">${up ? '▲' : '▼'}</span>
          <span class="rm-id">
            <b>${s}${it.owned ? ' <i class="rf-own">★</i>' : ''}</b>
            <small>${it.name || ''}</small>
            <em>${tag ? `<span class="rm-tag">${tag}</span>` : ''}${notes}</em>
          </span>
          <span class="rm-spark">${roomSparkSVG(q.sparkline)}</span>
          <span class="rm-pct"><b>${big}</b><small>${bigLbl}</small></span>
        </button>`;
    };
    if (discEl) {
      discEl.className = 'room-movers';
      discEl.innerHTML = movers.map((m) => {
        const q = QUOTES[m.s] || {};
        const notes = [
          q.rsi14 != null ? `RSI ${Number(q.rsi14).toFixed(0)}` : '',
          q.drawdownPct != null ? (q.drawdownPct > -3 ? 'near its high' : `${Math.abs(q.drawdownPct).toFixed(0)}% below its high`) : ''
        ].filter(Boolean).join(' · ');
        return liveRowHTML(m.s, m.w >= 0, notes, pctTxt(m.w, 1), '5 days');
      }).join('');
    }

    // Big drops (live): the 6 furthest below their 52-week high, filtered by Funds / Companies.
    const dipEl = document.getElementById('dipGrid');
    const dipSeg = document.getElementById('dipSeg');
    if (dipEl) {
      const mode = state.dipMode || 'funds';
      const dips = Object.keys(ITEM_MAP)
        .filter((s) => QUOTES[s] && QUOTES[s].drawdownPct != null)
        .filter((s) => (mode === 'funds' ? ITEM_MAP[s].type === 'ETF' : ITEM_MAP[s].type !== 'ETF'))
        .sort((a, b) => QUOTES[a].drawdownPct - QUOTES[b].drawdownPct)
        .slice(0, 6);
      dipEl.className = 'room-movers';
      dipEl.innerHTML = dips.map((s) => {
        const q = QUOTES[s];
        const notes = [
          q.rsi14 != null ? `RSI ${Number(q.rsi14).toFixed(0)}` : '',
          q.year1Pct != null ? `${pctTxt(q.year1Pct)} in 1 yr` : ''
        ].filter(Boolean).join(' · ');
        return liveRowHTML(s, false, notes, pctTxt(q.drawdownPct), 'from high');
      }).join('');
      if (dipSeg) {
        dipSeg.querySelectorAll('[data-dip]').forEach((b) => {
          b.classList.toggle('active', b.dataset.dip === mode);
          b.onclick = () => { state.dipMode = b.dataset.dip; renderDiscover(); };
        });
      }
    }

    renderCreators();
  }

  const HOME_CHART_GROUPS = [
    {
      label: '🌎 Whole Market:',
      items: [
        { sym: '^GSPC', label: 'S&P 500' }
      ]
    },
    {
      label: '🧺 My Robinhood ETFs (Baskets of many companies):',
      items: [
        { sym: 'VOO',   label: 'VOO' },
        { sym: 'VTI',   label: 'VTI' },
        { sym: 'VXUS',  label: 'VXUS' },
        { sym: 'QQQM',  label: 'QQQM' },
        { sym: 'SCHD',  label: 'SCHD' },
        { sym: 'SPMO',  label: 'SPMO' },
        { sym: 'SMH',   label: 'SMH' },
        { sym: 'VNQ',   label: 'VNQ' },
        { sym: 'GLDM',  label: 'GLDM' },
        { sym: 'SGOV',  label: 'SGOV' }
      ]
    },
    {
      label: '💎 My Robinhood Stocks (Single companies):',
      items: [
        { sym: 'PLTR',  label: 'PLTR' },
        { sym: 'TSLA',  label: 'TSLA' },
        { sym: 'GOOGL', label: 'GOOGL' },
        { sym: 'ISRG',  label: 'ISRG' },
        { sym: 'NFLX',  label: 'NFLX' },
        { sym: 'SOFI',  label: 'SOFI' },
        { sym: 'APLD',  label: 'APLD' },
        { sym: 'MDLN',  label: 'MDLN' },
        { sym: 'IREN',  label: 'IREN' },
        { sym: 'BNGO',  label: 'BNGO' }
      ]
    }
  ];

  function buildTodayPulseHTML(sym, q) {
    const curated = (LIVE.aiDailyPulse && LIVE.aiDailyPulse[sym]) || (RESEARCH.todayPulse && RESEARCH.todayPulse[sym]) || null;
    const liveNewsItem = (LIVE.tickerNews && LIVE.tickerNews[sym]) || null;
    const dayPct = q ? q.dayPct : null;
    const barDate = (curated && curated.date) || LIVE.refreshedShortPT || (q && q.lastBarDate) || 'Latest';
    const moveTone = dayPct == null ? 'lilac' : dayPct >= 0 ? 'mint' : 'coral';
    const moveLabel = dayPct == null ? 'Latest' : `${dayPct >= 0 ? '📈 ' : '📉 '}${fmtPct(dayPct)} Today`;

    let whyText = '';
    if (curated) {
      whyText = curated.why;
    } else if (dayPct != null && Math.abs(dayPct) < 1.0) {
      whyText = `<strong>Calm, quiet session</strong> — no big company shock; mostly drifting gently with the overall market.`;
    } else if (dayPct != null && dayPct <= -3.0) {
      whyText = `<strong>Sold off noticeably today</strong> alongside broader sector pullback & nervous sentiment.`;
    } else if (dayPct != null && dayPct >= 2.0) {
      whyText = `<strong>Buyers stepped in today</strong> — outperforming the market as money rotated into this group.`;
    } else {
      whyText = `Moving mostly in line with the broader U.S. market today — <strong>no breaking company trouble</strong>.`;
    }

    const freshLinkHtml = liveNewsItem
      ? `<div class="pulse-src"><span class="news-time-pill">🗞️ ${liveNewsItem.pubDate || liveNewsItem.pubDatePT}</span> <a href="${liveNewsItem.link}" target="_blank" rel="noopener">${liveNewsItem.title} ↗</a></div>`
      : `<div class="pulse-src"><span>✅ Checked live feeds (${getShortStampPT()}) — no breaking single-stock shock.</span></div>`;

    const moodSticker = dayPct == null
      ? './assets/stickers/mascots/cat_detective.png'
      : dayPct >= 0.25
        ? './assets/stickers/mascots/shiba_uptrend.png'
        : dayPct <= -3.0
          ? './assets/stickers/mascots/girl_magnifier.png'
          : './assets/stickers/mascots/cat_detective.png';

    return `
      <div class="pulse-strip pulse-with-mascot">
        <img class="pulse-mascot" src="${moodSticker}" alt="Mood mascot" />
        <div class="pulse-content">
          <div class="pulse-top">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="pill pill-pink" style="margin:0;">⚡ Today's 1-Line Pulse</span>
              <span class="pill pill-${moveTone}" style="margin:0;">${moveLabel}</span>
            </div>
            <span class="news-time-pill">🕒 ${barDate}</span>
          </div>
          <div class="pulse-line">${whyText}</div>
          ${freshLinkHtml}
        </div>
      </div>
    `;
  }

  function renderHomeChartStudio() {
    const tabsEl = document.getElementById('homeChartTabs');
    const hdrEl = document.getElementById('homeChartHeader');
    const mountEl = document.getElementById('homeChartMount');
    if (!tabsEl || !mountEl || !window.KawaiiChart) return;

    const keepScroll = tabsEl.scrollLeft;
    const shortGroup = ['Market', 'ETFs', 'Stocks'];
    // One row per group (Market / ETFs / Stocks), buttons wrap, so every button is visible without sideways scrolling.
    tabsEl.innerHTML = HOME_CHART_GROUPS.map((grp, gi) => `
      <div class="room-chip-row">
        <span class="room-chip-grp">${shortGroup[gi] || ''}</span>
        ${grp.items.map((p) => `
          <button class="room-chip-btn ${state.homeChartSym === p.sym ? 'on' : ''}" data-hcs="${p.sym}">${p.label}</button>
        `).join('')}
      </div>
    `).join('');
    tabsEl.scrollLeft = keepScroll;

    tabsEl.querySelectorAll('[data-hcs]').forEach((b) => {
      b.onclick = () => {
        state.homeChartSym = b.dataset.hcs;
        renderHomeChartStudio();
      };
    });

    const sym = state.homeChartSym;
    const it = ITEM_MAP[sym];
    const q = QUOTES[sym];

    const curatedPulse = (LIVE.aiDailyPulse && LIVE.aiDailyPulse[sym]) || (RESEARCH.todayPulse && RESEARCH.todayPulse[sym]) || null;
    const pulseLine = curatedPulse && curatedPulse.why ? `<p class="room-pulse">${curatedPulse.why}</p>` : '';
    const headSticker = it ? it.sticker : './assets/stickers/indicators/candlesticks.png';
    const headSym = it ? it.symbol : 'S&amp;P 500';
    const headName = it ? it.name : 'Whole U.S. market';
    hdrEl.innerHTML = `
      <div class="room-ch-head">
        <img class="room-sticker" src="${headSticker}" alt="" />
        <div class="room-ch-name"><b>${headSym}</b><small>${headName}</small></div>
        ${it ? `<button class="room-link" onclick="window.openTickerModal('${it.symbol}')">Details ›</button>` : ''}
      </div>
      ${pulseLine}
    `;

    window.KawaiiChart.mount(mountEl, q, { defaultMode: 'candles', defaultRange: '6M' });
  }

  function renderCreators() {
    const ytStamp = document.getElementById('ytStamp');
    const ytFeed = LIVE.youtuberFeed || null;
    if (ytStamp) {
      ytStamp.textContent = ytFeed && ytFeed.checkedAtPT
        ? `Checked ${ytFeed.checkedAtPT}`
        : `Checked ${LIVE.refreshedAtPT || getShortStampPT()}`;
    }

    const tabsEl = document.getElementById('creatorTabs');
    tabsEl.innerHTML = RESEARCH.youtubers.map((c) => {
      const cf = ytFeed && ytFeed.creators ? ytFeed.creators[c.id] : null;
      const dtShort = cf && cf.latestVideoDate ? cf.latestVideoDate.replace(/, \d{4}/, '') : '';
      return `
        <button class="creator-chip ${state.creatorId === c.id ? 'active' : ''}" data-cid="${c.id}">
          ${c.name} ${c.id === 'profg' ? '⭐' : ''}${dtShort ? ` <span style="opacity:0.75;font-size:0.74rem;">(${dtShort})</span>` : ''}
        </button>
      `;
    }).join('');
    tabsEl.querySelectorAll('.creator-chip').forEach((btn) => {
      btn.onclick = () => { state.creatorId = btn.dataset.cid; renderCreators(); };
    });

    const cur = RESEARCH.youtubers.find((c) => c.id === state.creatorId) || RESEARCH.youtubers[0];
    const creatorLive = ytFeed && ytFeed.creators ? ytFeed.creators[cur.id] : null;
    const liveVideos = creatorLive && Array.isArray(creatorLive.videos) ? creatorLive.videos : [];

    const videosBlock = liveVideos.length
      ? `
        <div class="yt-video-box">
          <div class="yt-video-head">
            <span>🎬 Latest Videos on YouTube (Auto-Updated)</span>
            <span class="news-time-pill">📺 Latest: ${creatorLive.latestVideoDate}</span>
          </div>
          <div class="yt-video-list">
            ${liveVideos.map((v) => `
              <a class="yt-video-row" href="${v.link}" target="_blank" rel="noopener">
                <span class="news-time-pill">🕒 ${v.publishedShort || v.publishedDate}</span>
                <span class="yt-video-title">${v.title} ↗</span>
              </a>
            `).join('')}
          </div>
        </div>
      `
      : '';

    document.getElementById('creatorSpotlight').innerHTML = `
      <div class="story-card">
        <div class="story-header">
          <img class="story-sticker" src="${cur.sticker}" alt="${cur.name}" />
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
              <span class="pill pill-pink" style="margin:0;">${cur.tag}</span>
              ${creatorLive && creatorLive.latestVideoDate ? `<span class="news-time-pill">📺 Latest upload: ${creatorLive.latestVideoDate}</span>` : ''}
            </div>
            <h3 class="story-title">${cur.name} <span style="color:var(--ink-soft);font-weight:700;font-size:0.96rem;">· ${cur.channel}</span></h3>
          </div>
        </div>
        ${videosBlock}
        <div class="journal-row">
          <div class="journal-label">Their style</div>
          <div class="journal-text">${cur.style}</div>
        </div>
        <div class="sowhat-box">
          <div class="sowhat-label">Data check</div>
          <div class="sowhat-list">
            <div class="sowhat-item"><span class="pill pill-mint">For your portfolio</span>${cur.dataCheck}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
          <span style="font-size:0.84rem;font-weight:800;color:var(--ink-soft);">Inspect tickers:</span>
          ${cur.tickers.map((sym) => `<button class="badge badge-lilac" onclick="window.openTickerModal('${sym}')">${sym} →</button>`).join('')}
        </div>
      </div>
    `;
  }

  // ---------------- TAB 2: SCREENER ----------------
  const THEME_FILTERS = [
    { id: 'all', label: 'All (60)', sticker: './assets/stickers/mascots/bear_baskets.png' },
    { id: 'fresh', label: '✨ Fresh Ideas (22)', sticker: './assets/stickers/discovery/gift_discovery.png' },
    { id: 'foundation', label: '🏛️ Foundation', sticker: './assets/stickers/sectors/broad_basket.png' },
    { id: 'growth', label: '🚀 Growth', sticker: './assets/stickers/mascots/shiba_uptrend.png' },
    { id: 'dividend', label: '💰 Dividends', sticker: './assets/stickers/sectors/dividend_piggy.png' },
    { id: 'bonds', label: '🏦 Treasury & Bonds', sticker: './assets/stickers/sectors/gold_bars.png' },
    { id: 'energy-power', label: '⚡ Energy & Power', sticker: './assets/stickers/discovery/nuclear_power.png' },
    { id: 'cyber-water', label: '🛡️ Cyber & Water', sticker: './assets/stickers/discovery/cyber_shield.png' },
    { id: 'defensive', label: '🛡️ Defensive / Health', sticker: './assets/stickers/sectors/healthcare_robot.png' },
    { id: 'ai-semi', label: 'AI & Chips', sticker: './assets/stickers/sectors/semiconductor_bear.png' },
    { id: 'quantum', label: 'Quantum', sticker: './assets/stickers/sectors/quantum_cat.png' },
    { id: 'owned', label: 'My Holdings', sticker: './assets/stickers/mascots/girl_magnifier.png' }
  ];

  function renderThemeStrip() {
    const strip = document.getElementById('themeFilterStrip');
    strip.innerHTML = THEME_FILTERS.map((f) => `
      <button class="filter-pill ${state.theme === f.id ? 'active' : ''}" data-theme="${f.id}">
        <img src="${f.sticker}" alt="" />
        <span>${f.label}</span>
      </button>
    `).join('');
    strip.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.onclick = () => {
        state.theme = btn.dataset.theme;
        renderThemeStrip();
        renderScreener();
      };
    });
  }

  function renderScreener() {
    const q = state.search.trim().toLowerCase();
    const list = ITEMS.filter((it) => {
      if (state.assetType === 'ETF' && it.type !== 'ETF') return false;
      if (state.assetType === 'Stock' && it.type !== 'Stock') return false;
      if (state.assetType === 'WATCH' && !state.watchlist.has(it.symbol)) return false;
      if (state.theme !== 'all') {
        if (state.theme === 'fresh' && !it.freshPick) return false;
        else if (state.theme === 'owned' && !it.owned) return false;
        else if (state.theme === 'bonds' && !['SGOV', 'BND', 'GLDM'].includes(it.symbol)) return false;
        else if (state.theme !== 'fresh' && state.theme !== 'owned' && state.theme !== 'bonds' && !it.tags.includes(state.theme)) return false;
      }
      if (q) {
        const hay = `${it.symbol} ${it.name} ${it.role} ${it.oneLiner} ${it.plainStory} ${it.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById('screenerResultCount').textContent = `${list.length} tickers`;

    const grid = document.getElementById('tickerGrid');
    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <img src="./assets/stickers/mascots/cat_sleeping.png" alt="Sleeping kitten" />
          <h3 style="font-family:var(--font-display);margin-bottom:4px;">Sleepy kitten found zero matches~</h3>
          <p class="section-subtitle">Try clearing your search or tapping "All (60)"!</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map((it) => buildMinimalVisualCard(it)).join('');
  }

  // ---------------- ANALYST DETAIL MODAL ----------------
  window.openTickerModal = function (symbol) {
    const it = ITEM_MAP[symbol];
    if (!it) return;

    const modal = document.getElementById('detailModal');
    const body = document.getElementById('detailModalBody');

    let rangePos = 50;
    if (it.price && it.low52 && it.high52 && it.high52 > it.low52) {
      rangePos = Math.max(4, Math.min(96, ((it.price - it.low52) / (it.high52 - it.low52)) * 100));
    }

    const rsiLabel = it.rsi14 == null ? '—' : it.rsi14 >= 70 ? `${it.rsi14} (Hot)` : it.rsi14 <= 35 ? `${it.rsi14} (Cold / Oversold)` : `${it.rsi14} (Calm Zone)`;
    const macdLabel = it.macd ? (it.macd.histogram >= 0 ? `Green +${it.macd.histogram}` : `Red ${it.macd.histogram}`) : '—';
    const bbLabel = it.bollinger ? `Band Pos ${it.bollinger.percentB}%` : '—';

    const indCards = [
      { key: 'ma', label: '50 / 200-Day MA', val: it.maTrend, sub: `50MA ${fmtMoney(it.sma50)} / 200MA ${fmtMoney(it.sma200)}`, icon: './assets/stickers/indicators/moving_averages.png' },
      { key: 'rsi', label: 'RSI(14) Meter', val: rsiLabel, sub: 'Tap for plain meaning & trap', icon: './assets/stickers/indicators/rsi_gauge.png' },
      { key: 'macd', label: 'MACD Momentum', val: macdLabel, sub: 'Gas pedal speeding or slowing', icon: './assets/stickers/indicators/macd_waves.png' },
      { key: 'bollinger', label: 'Bollinger Bands', val: bbLabel, sub: it.bollinger ? `Low ${fmtMoney(it.bollinger.lower)} · High ${fmtMoney(it.bollinger.upper)}` : '—', icon: './assets/stickers/indicators/bollinger_bands.png' },
      it.type === 'ETF'
        ? { key: 'expense', label: 'Fee & Concentration', val: `${it.expenseRatio != null ? it.expenseRatio.toFixed(2) + '%' : '—'}`, sub: `Top 10: ${it.top10Pct ?? '—'}% · ${it.holdingsCount ?? '—'} stocks`, icon: './assets/stickers/sectors/broad_basket.png' }
        : { key: 'pe', label: 'P/E Price Tag', val: it.pe != null ? `${it.pe.toFixed(1)}x` : 'N/A (Loss)', sub: `Market Cap ${it.aum || '—'}`, icon: './assets/stickers/indicators/quality_dip.png' },
      it.type === 'ETF'
        ? { key: 'yield', label: 'Dividend & Trap Check', val: `${it.yieldPct != null ? it.yieldPct.toFixed(2) + '%' : '0%'}`, sub: 'Tap for $1,000 example', icon: './assets/stickers/sectors/dividend_piggy.png' }
        : { key: 'fcf', label: 'Cash Flow & Safety', val: it.currentRatio ? `Curr Ratio ${it.currentRatio.toFixed(2)}` : 'See Cash Note', sub: it.fcfNote || '—', icon: './assets/stickers/mascots/cat_dividends.png' }
    ];

    body.innerHTML = `
      <button class="modal-close" id="closeDetailModal" aria-label="Close">×</button>
      <div class="stack-gap" style="gap:16px;">
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <img src="${it.sticker}" class="story-sticker" alt="" />
          <div style="flex:1;min-width:190px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <h2 style="font-family:var(--font-display);font-size:1.6rem;">${it.symbol}</h2>
              <span class="badge badge-${it.verdictTone}">${it.verdictBadge}</span>
              ${dipBadgeHTML(it.dipVerdict)}
            </div>
            <div style="font-size:0.92rem;color:var(--ink-soft);font-weight:700;margin-bottom:6px;">${it.name} (${it.type})</div>
            ${roleStampHTML(it.symbol, it.role)}
          </div>
          <div style="text-align:right;">
            <div class="mono" style="font-size:1.55rem;">${fmtMoney(it.price)}</div>
            <div class="mono ${pctClass(it.dayPct)}" style="font-size:0.9rem;">Today ${fmtPct(it.dayPct)} · 1Y ${fmtPct(it.year1Pct)}</div>
          </div>
        </div>

        <!-- Fresh 1-Line "Why It Moved Today" Strip right above the chart! -->
        ${buildTodayPulseHTML(it.symbol, it.live)}

        <!-- REAL Interactive Kawaii Technical Chart (Candles / Line + 50/200 MA + Bollinger + Support/Resist + Volume + RSI) -->
        <div id="modalChartMount"></div>

        <div class="visual-bar-box">
          <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:800;margin-bottom:8px;">
            <span>52-Week Range (Live · ${it.lastBarDate || 'Dec 2026'})</span>
            <span class="mono ${pctClass(it.drawdownPct)}">From High ${fmtPct(it.drawdownPct)}</span>
          </div>
          <div class="range-track"><div class="range-marker" style="left:${rangePos}%"></div></div>
          <div class="range-labels">
            <span>Low ${fmtMoney(it.low52)}</span>
            <span>Now ${fmtMoney(it.price)}</span>
            <span>High ${fmtMoney(it.high52)}</span>
          </div>
        </div>

        <div class="journal-row">
          <div class="journal-label">Big picture</div>
          <div class="journal-text">${it.plainStory}</div>
        </div>

        <div class="sowhat-box">
          <div class="sowhat-label">So what?</div>
          <div class="sowhat-list">
            <div class="sowhat-item"><span class="pill pill-mint">Case A · Good fit</span>${it.caseA}</div>
            <div class="sowhat-item"><span class="pill pill-coral">Case B · Caution</span>${it.caseB}</div>
            <div class="sowhat-item"><span class="pill pill-pink">✨ For you</span>${it.forYou} ${it.owned ? `<strong>(Held in: ${it.accounts.join(' + ')})</strong>` : ''}</div>
          </div>
        </div>

        <div class="remember-box">
          💡 <strong>Easy way to remember:</strong> ${it.oneLiner}
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div style="font-family:var(--font-display);font-weight:800;font-size:1.05rem;">🎓 Tap Any Indicator to Study It</div>
            <button class="badge badge-gold" id="spreadStudyBtn">Review: Bid-Ask Spread & NAV</button>
          </div>
          <div class="indicator-grid" id="modalIndGrid">
            ${indCards.map((c, idx) => `
              <button class="ind-chip ${idx === 0 ? 'active' : ''}" data-ikey="${c.key}">
                <div class="ind-chip-head">
                  <span style="font-size:0.78rem;font-weight:800;color:var(--ink-soft);">${c.label}</span>
                  <img src="${c.icon}" alt="" />
                </div>
                <div class="ind-val">${c.val}</div>
                <div style="font-size:0.76rem;color:var(--ink-muted);">${c.sub}</div>
              </button>
            `).join('')}
          </div>
          <div id="modalStudyPanel" style="margin-top:12px;"></div>
        </div>

        <div class="story-footer">
          <button class="filter-pill" onclick="window.addToCompare('${it.symbol}')">⚖️ Compare Side by Side</button>
          <a href="https://finance.yahoo.com/quote/${encodeURIComponent(it.symbol)}/" target="_blank" rel="noopener" class="badge badge-sky">📎 Verify on Yahoo Finance ↗</a>
        </div>
      </div>
    `;

    function showStudy(key) {
      const g = RESEARCH.studyGuides[key];
      if (!g) return;
      document.getElementById('modalStudyPanel').innerHTML = `
        <div class="story-card" style="padding:16px 18px;gap:12px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <img src="${g.sticker}" style="width:46px;height:46px;object-fit:contain;" alt="" />
            <div>
              <div style="font-family:var(--font-display);font-weight:800;font-size:1.05rem;color:var(--lilac-deep);">${g.title}</div>
              <div style="font-size:0.94rem;color:var(--ink);">${g.define}</div>
            </div>
          </div>
          <div class="sowhat-box" style="padding:13px 15px;">
            <div class="sowhat-label">How to read</div>
            <div class="sowhat-list">
              <div class="sowhat-item"><span class="pill pill-gold">🧮 $ Example</span>${g.dollarExample}</div>
              <div class="sowhat-item"><span class="pill pill-coral">⚠️ Can't do</span>${g.cantDo}</div>
            </div>
          </div>
          <div class="remember-box" style="padding:10px 14px;">
            💡 <strong>Easy way to remember:</strong> ${g.remember}
          </div>
        </div>
      `;
    }

    showStudy(indCards[0].key);
    if (window.KawaiiChart && it.live) {
      const mChartEl = body.querySelector('#modalChartMount');
      if (mChartEl) window.KawaiiChart.mount(mChartEl, it.live, { defaultMode: 'candles', defaultRange: '6M' });
    }
    body.querySelectorAll('.ind-chip').forEach((btn) => {
      btn.onclick = () => {
        body.querySelectorAll('.ind-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        showStudy(btn.dataset.ikey);
      };
    });
    document.getElementById('spreadStudyBtn').onclick = () => {
      body.querySelectorAll('.ind-chip').forEach((b) => b.classList.remove('active'));
      showStudy('spread');
    };
    document.getElementById('closeDetailModal').onclick = () => modal.classList.remove('open');
    modal.classList.add('open');
    body.scrollTop = 0;
  };

  window.toggleWatch = toggleWatch;

  window.addToCompare = function (sym) {
    document.getElementById('detailModal').classList.remove('open');
    if (!state.compareSymbols.includes(sym)) {
      if (state.compareSymbols.length >= 4) state.compareSymbols.shift();
      state.compareSymbols.push(sym);
    }
    state.comparePresetId = null;
    switchTab('compare');
    renderCompare();
    showToast(`⚖️ Added ${sym} to Compare!`);
  };

  // ---------------- TAB 3: COMPARE ----------------
  function renderCompare() {
    const pEl = document.getElementById('comparePresets');
    pEl.innerHTML = RESEARCH.comparePresets.map((p) => `
      <button class="filter-pill ${state.comparePresetId === p.id ? 'active' : ''}" data-pid="${p.id}">
        <span>${p.label}</span>
      </button>
    `).join('');
    pEl.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.onclick = () => {
        const p = RESEARCH.comparePresets.find((x) => x.id === btn.dataset.pid);
        if (!p) return;
        state.comparePresetId = p.id;
        state.compareSymbols = [...p.tickers];
        renderCompare();
      };
    });

    const picker = document.getElementById('comparePicker');
    const optionsHtml = ITEMS.map((it) => `<option value="${it.symbol}">${it.symbol} · ${it.type} (${it.role})</option>`).join('');
    picker.innerHTML = `
      <span style="font-weight:800;font-size:0.86rem;">Pick 2 to 4 Tickers:</span>
      ${state.compareSymbols.map((sym, idx) => `
        <div style="display:inline-flex;align-items:center;gap:4px;">
          <select class="compare-select" data-slot="${idx}">
            ${optionsHtml.replace(`value="${sym}"`, `value="${sym}" selected`)}
          </select>
          ${state.compareSymbols.length > 2 ? `<button class="fav-btn" style="width:26px;height:26px;font-size:0.8rem;" data-rm="${idx}" title="Remove">×</button>` : ''}
        </div>
      `).join('')}
      ${state.compareSymbols.length < 4 ? `<button class="badge badge-lilac" id="addCompareSlot" style="padding:7px 12px;">+ Add Ticker #${state.compareSymbols.length + 1}</button>` : ''}
    `;

    picker.querySelectorAll('.compare-select').forEach((sel) => {
      sel.onchange = () => {
        state.compareSymbols[Number(sel.dataset.slot)] = sel.value;
        state.comparePresetId = null;
        renderCompare();
      };
    });
    picker.querySelectorAll('[data-rm]').forEach((btn) => {
      btn.onclick = () => {
        state.compareSymbols.splice(Number(btn.dataset.rm), 1);
        state.comparePresetId = null;
        renderCompare();
      };
    });
    const addBtn = document.getElementById('addCompareSlot');
    if (addBtn) {
      addBtn.onclick = () => {
        const next = ITEMS.find((x) => !state.compareSymbols.includes(x.symbol));
        if (next) state.compareSymbols.push(next.symbol);
        state.comparePresetId = null;
        renderCompare();
      };
    }

    const chosen = state.compareSymbols.map((s) => ITEM_MAP[s]).filter(Boolean);
    const preset = RESEARCH.comparePresets.find((p) => p.id === state.comparePresetId);
    const vCard = document.getElementById('compareVerdictCard');

    if (preset) {
      vCard.innerHTML = `
        <div class="story-card" style="margin-bottom:18px;">
          <div class="story-header">
            <img class="story-sticker" src="./assets/stickers/mascots/golden_scale.png" alt="" />
            <div>
              <span class="pill pill-lilac">Side-by-Side Verdict</span>
              <h3 class="story-title">${preset.label}</h3>
            </div>
          </div>
          <div class="journal-row">
            <div class="journal-label">The difference</div>
            <div class="journal-text">${preset.verdict}</div>
          </div>
          <div class="sowhat-box">
            <div class="sowhat-label">Which one?</div>
            <div class="sowhat-list">
              <div class="sowhat-item"><span class="pill pill-mint">Choice A</span>${preset.winnerA}</div>
              <div class="sowhat-item"><span class="pill pill-pink">Choice B</span>${preset.winnerB}</div>
            </div>
          </div>
        </div>
      `;
    } else if (chosen.length >= 2) {
      const sorted1Y = [...chosen].filter((x) => x.year1Pct != null).sort((a, b) => b.year1Pct - a.year1Pct);
      const best1Y = sorted1Y[0];
      const deepestDip = [...chosen].filter((x) => x.drawdownPct != null).sort((a, b) => a.drawdownPct - b.drawdownPct)[0];
      vCard.innerHTML = `
        <div class="story-card" style="margin-bottom:18px;">
          <div class="story-header">
            <img class="story-sticker" src="./assets/stickers/mascots/golden_scale.png" alt="" />
            <div>
              <span class="pill pill-lilac">Quick Matchup</span>
              <h3 class="story-title">${chosen.map((c) => c.symbol).join(' vs ')}</h3>
            </div>
          </div>
          <div class="sowhat-box">
            <div class="sowhat-label">Quick take</div>
            <div class="sowhat-list">
              <div class="sowhat-item"><span class="pill pill-mint">1Y Winner</span>${best1Y ? `<strong>${best1Y.symbol}</strong> (${fmtPct(best1Y.year1Pct)})` : '—'}</div>
              <div class="sowhat-item"><span class="pill pill-pink">Biggest Dip</span>${deepestDip ? `<strong>${deepestDip.symbol}</strong> (${fmtPct(deepestDip.drawdownPct)} · ${deepestDip.dipVerdict})` : '—'}</div>
            </div>
          </div>
        </div>
      `;
    }

    // Apple-style Side-by-Side Row-by-Row Duel Table (NEVER stacks vertically on phones!)
    const colsEl = document.getElementById('compareCols');
    colsEl.className = ''; // full-width sleek duel container
    const nCols = chosen.length;
    const minTableW = nCols <= 2 ? '100%' : `${nCols * 165}px`;

    // Determine row winners cleanly for instant glance!
    const best1YVal = Math.max(...chosen.map((c) => (c.year1Pct != null ? c.year1Pct : -999)));
    const allEtfs = chosen.every((c) => c.type === 'ETF');
    const lowestFee = allEtfs ? Math.min(...chosen.map((c) => (c.expenseRatio != null ? c.expenseRatio : 999))) : null;
    const highestYield = Math.max(...chosen.map((c) => (c.yieldPct != null ? c.yieldPct : -1)));
    const lowestTop10 = allEtfs ? Math.min(...chosen.map((c) => (c.top10Pct != null ? c.top10Pct : 999))) : null;

    const makeRow = (label, cellsHtml) => `
      <tr><td class="duel-row-label" colspan="${nCols}">${label}</td></tr>
      <tr>${cellsHtml.join('')}</tr>
    `;

    colsEl.innerHTML = `
      <div class="duel-scroll">
        <table class="duel-table" style="min-width:${minTableW};">
          <thead>
            <tr>
              ${chosen.map((it) => `
                <th>
                  <div class="duel-head-box">
                    <img src="${it.sticker}" alt="" />
                    <div class="duel-sym">${it.symbol}</div>
                    <div class="duel-price">${fmtMoney(it.price)}</div>
                    <div class="mono ${pctClass(it.dayPct)}" style="font-size:0.78rem;">${fmtPct(it.dayPct)} today</div>
                  </div>
                </th>
              `).join('')}
            </tr>
          </thead>
          <tbody>
            ${makeRow('1. Mood Light', chosen.map((it) => `<td>${moodPillHTML(it.dipVerdict)}</td>`))}
            ${makeRow('2. Asset Type', chosen.map((it) => `<td><div style="display:flex;justify-content:center;">${roleStampHTML(it.symbol, it.role)}</div></td>`))}
            ${makeRow('3. 1-Year Return', chosen.map((it) => {
              const win = it.year1Pct != null && it.year1Pct === best1YVal && chosen.length > 1;
              return `<td class="${win ? 'duel-cell-win' : ''}">
                <div class="duel-val-big ${pctClass(it.year1Pct)}">${fmtPct(it.year1Pct)}</div>
                ${win ? `<div class="duel-win-tag">🏆 Higher 1Y</div>` : ''}
              </td>`;
            }))}
            ${makeRow('4. Off 52W High (Mountain ⛰️)', chosen.map((it) => `
              <td>
                <div style="display:flex;flex-direction:column;align-items:center;">
                  ${miniMountainSVG(it.drawdownPct)}
                  <span class="mono ${pctClass(it.drawdownPct)}" style="font-size:0.82rem;">${fmtPct(it.drawdownPct)}</span>
                </div>
              </td>
            `))}
            ${makeRow('5. RSI Thermometer 🌡️', chosen.map((it) => `
              <td>
                <div style="display:flex;flex-direction:column;align-items:center;">
                  ${miniGaugeSVG(it.rsi14)}
                  <span class="mono" style="font-size:0.82rem;">RSI ${it.rsi14 ?? '—'}</span>
                </div>
              </td>
            `))}
            ${makeRow(allEtfs ? '6. Annual Fee (Lower = Better)' : '6. Annual Fee / P/E Price Tag', chosen.map((it) => {
              const win = allEtfs && it.expenseRatio != null && it.expenseRatio === lowestFee && chosen.length > 1;
              const txt = it.type === 'ETF'
                ? (it.expenseRatio != null ? `${it.expenseRatio.toFixed(2)}%` : '—')
                : (it.pe != null ? `${it.pe.toFixed(1)}x P/E` : 'Unprofitable');
              const sub = it.type === 'ETF' && it.expenseRatio != null ? `$${(it.expenseRatio * 10).toFixed(2)} / $1k` : '';
              return `<td class="${win ? 'duel-cell-win' : ''}">
                <div class="duel-val-big">${txt}</div>
                ${sub ? `<div style="font-size:0.74rem;color:var(--ink-soft);font-weight:700;">${sub}</div>` : ''}
                ${win ? `<div class="duel-win-tag">🏆 Cheaper</div>` : ''}
              </td>`;
            }))}
            ${makeRow('7. Dividend Yield', chosen.map((it) => {
              const win = it.yieldPct != null && it.yieldPct > 0 && it.yieldPct === highestYield && chosen.length > 1;
              return `<td class="${win ? 'duel-cell-win' : ''}">
                <div class="duel-val-big">${it.yieldPct != null ? it.yieldPct.toFixed(2) + '%' : '0%'}</div>
                ${win ? `<div class="duel-win-tag">🏆 Higher Yield</div>` : ''}
              </td>`;
            }))}
            ${allEtfs ? makeRow('8. Top 10 Concentration (Lower = More Spread)', chosen.map((it) => {
              const win = it.top10Pct != null && it.top10Pct === lowestTop10 && chosen.length > 1;
              return `<td class="${win ? 'duel-cell-win' : ''}">
                <div class="duel-val-big">${it.top10Pct != null ? it.top10Pct.toFixed(1) + '%' : '—'}</div>
                ${win ? `<div class="duel-win-tag">🏆 More Spread</div>` : ''}
              </td>`;
            })) : makeRow('8. Quality Snapshot', chosen.map((it) => `<td style="font-size:0.82rem;font-weight:700;color:var(--ink-body);">${it.fcfNote}</td>`))}
            ${makeRow('9. Full Chart & Story', chosen.map((it) => `
              <td>
                <button class="badge badge-lilac" style="padding:7px 11px;" onclick="window.openTickerModal('${it.symbol}')">📊 Open ${it.symbol} →</button>
              </td>
            `))}
          </tbody>
        </table>
      </div>
    `;
  }

  // ---------------- TAB 4: DATA LAB ----------------
  function renderDataLab() {
    const snap = RESEARCH.portfolioSnapshot;
    const acc = snap.accounts;

    const denomDefs = [
      { id: 'three', label: '3-Account Robinhood View (63% of Total)', keys: ['individual', 'tradIra', 'rothIra'] },
      { id: 'four',  label: '4-Account + Work 401(k) (94% of Total)', keys: ['individual', 'tradIra', 'rothIra', 'kaiser401k'] },
      { id: 'five',  label: '5-Account Household + SGOV (100%)', keys: ['individual', 'tradIra', 'rothIra', 'kaiser401k', 'jointSgov'] }
    ];

    const dBar = document.getElementById('denomBar');
    dBar.innerHTML = denomDefs.map((d) => `
      <button class="creator-chip ${state.denomView === d.id ? 'active' : ''}" data-dv="${d.id}">${d.label}</button>
    `).join('');
    dBar.querySelectorAll('[data-dv]').forEach((b) => {
      b.onclick = () => { state.denomView = b.dataset.dv; renderDataLab(); };
    });

    const wBar = document.getElementById('whatIfBar');
    wBar.innerHTML = `<span style="font-size:0.82rem;font-weight:800;color:var(--ink-soft);align-self:center;">✨ What-If Rebalance Scenarios:</span>` +
      snap.whatIfPresets.map((w) => `
        <button class="filter-pill ${state.whatIfId === w.id ? 'active' : ''}" data-wid="${w.id}">${w.label}</button>
      `).join('');
    wBar.querySelectorAll('[data-wid]').forEach((b) => {
      b.onclick = () => { state.whatIfId = b.dataset.wid; renderDataLab(); };
    });

    const activeDenom = denomDefs.find((d) => d.id === state.denomView);
    const activeWhatIf = snap.whatIfPresets.find((w) => w.id === state.whatIfId) || snap.whatIfPresets[0];
    const sum = { total: 0, broad: 0, growth: 0, dividend: 0, stocks: 0, other: 0, pltrTsla: 0 };
    activeDenom.keys.forEach((k) => {
      sum.total += acc[k].total;
      sum.broad += acc[k].broad;
      sum.growth += acc[k].growth;
      sum.dividend += acc[k].dividend;
      sum.stocks += acc[k].stocks;
      sum.other += acc[k].other;
      sum.pltrTsla += acc[k].pltrTsla;
    });

    const d = activeWhatIf.delta;
    const adj = {
      broad: Math.max(0, sum.broad + d.broad),
      growth: Math.max(0, sum.growth + d.growth),
      dividend: Math.max(0, sum.dividend + d.dividend),
      stocks: Math.max(0, sum.stocks + d.stocks),
      other: Math.max(0, sum.other + d.other),
      pltrTsla: Math.max(0, sum.pltrTsla + d.pltrTsla)
    };

    const stockPool = adj.broad + adj.growth + adj.dividend + adj.stocks;
    const pctStock = (x) => (stockPool > 0 ? (x / stockPool) * 100 : 0);
    const pltrTslaPctTotal = (adj.pltrTsla / sum.total) * 100;

    const buckets = [
      { label: 'Broad Foundation (VOO / VTI / VXUS / 401k)', val: adj.broad, pct: pctStock(adj.broad), target: 45, color: '#8b6fd6' },
      { label: 'Growth ETFs (QQQM / SMH / SPMO)', val: adj.growth, pct: pctStock(adj.growth), target: 20, color: '#5fa4e6' },
      { label: 'Dividend ETFs (SCHD)', val: adj.dividend, pct: pctStock(adj.dividend), target: 20, color: '#248f68' },
      { label: 'Direct Stocks (PLTR / TSLA / GOOGL etc.)', val: adj.stocks, pct: pctStock(adj.stocks), target: 15, color: '#ec8fb3' }
    ];

    document.getElementById('portfolioVisualBox').innerHTML = `
      <div style="background:var(--bg-cream);border-radius:16px;padding:14px 16px;border:1px solid var(--border-brown);">
        <div style="font-weight:800;font-size:0.9rem;margin-bottom:4px;">Stock Allocation: Actual vs. Trial Target (45 / 20 / 20 / 15)</div>
        <div style="font-size:0.76rem;color:var(--ink-soft);margin-bottom:12px;">
          Denominator = Selected Stock Pool (<strong class="mono">${((stockPool / sum.total) * 100).toFixed(1)}%</strong> of view · Privacy-Safe % Mode 🔒)
        </div>
        ${buckets.map((b) => `
          <div class="alloc-row">
            <div class="alloc-head">
              <span>${b.label}</span>
              <span class="mono">${b.pct.toFixed(1)}% <span style="color:var(--ink-muted);font-weight:600;">(Target ${b.target}%)</span></span>
            </div>
            <div class="alloc-dual">
              <div class="alloc-actual" style="width:${Math.min(100, b.pct)}%;background:${b.color};"></div>
              <div class="alloc-target-line" style="left:${b.target}%;" title="Target ${b.target}%"></div>
            </div>
          </div>
        `).join('')}
        <div style="margin-top:10px;font-size:0.8rem;color:var(--lilac-deep);font-weight:700;">💡 Scenario Note: ${activeWhatIf.note}</div>
      </div>

      <div style="background:var(--bg-cream);border-radius:16px;padding:14px 16px;border:1px solid var(--border-brown);display:flex;flex-direction:column;gap:10px;">
        <div style="font-weight:800;font-size:0.9rem;">Health Check (🔒 Privacy-Safe % Mode — No Dollar Balances Stored)</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div style="background:var(--bg-card-white);padding:11px;border-radius:12px;border:1px solid var(--border-brown);">
            <div style="font-size:0.74rem;color:var(--ink-soft);font-weight:800;">PLTR + TSLA Combined</div>
            <div class="mono" style="font-size:1.3rem;color:${pltrTslaPctTotal > 20 ? 'var(--coral)' : 'var(--amber)'};">${pltrTslaPctTotal.toFixed(1)}%</div>
            <div style="font-size:0.73rem;color:var(--ink-muted);">of selected total assets</div>
          </div>
          <div style="background:var(--bg-card-white);padding:11px;border-radius:12px;border:1px solid var(--border-brown);">
            <div style="font-size:0.74rem;color:var(--ink-soft);font-weight:800;">Non-Stock (Cash/Bonds/VNQ/Gold)</div>
            <div class="mono" style="font-size:1.3rem;color:var(--lilac-deep);">${((adj.other / sum.total) * 100).toFixed(1)}%</div>
            <div style="font-size:0.73rem;color:var(--ink-muted);">Roth cash, bonds, SGOV, etc.</div>
          </div>
        </div>
        <div style="font-size:0.78rem;color:var(--ink-soft);line-height:1.5;">
          ${activeDenom.keys.map((k) => `<div>• <strong>${acc[k].name}</strong> (${((acc[k].total / sum.total) * 100).toFixed(1)}%): ${acc[k].note}</div>`).join('')}
        </div>
      </div>
    `;

    renderProTable();
  }

  function renderProTable() {
    const list = ITEMS.filter((it) => state.tableType === 'ALL' || it.type === state.tableType);
    list.sort((a, b) => {
      const k = state.sortKey;
      let va = a[k], vb = b[k];
      if (k === 'keyMetric') {
        va = a.type === 'ETF' ? (a.expenseRatio ?? 999) : (a.pe ?? 999);
        vb = b.type === 'ETF' ? (b.expenseRatio ?? 999) : (b.pe ?? 999);
      }
      if (va == null && vb == null) return 0;
      if (va == null) return 1;
      if (vb == null) return -1;
      if (typeof va === 'string') return va.localeCompare(vb) * state.sortDir;
      return (va - vb) * state.sortDir;
    });

    document.getElementById('proTableBody').innerHTML = list.map((it) => `
      <tr onclick="window.openTickerModal('${it.symbol}')">
        <td>
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${it.sticker}" style="width:26px;height:26px;object-fit:contain;" alt="" />
            <div>
              <strong style="font-family:var(--font-display);">${it.symbol}</strong>
              <span class="badge badge-${it.type === 'ETF' ? 'lilac' : 'sky'}" style="font-size:0.65rem;padding:1px 6px;margin-left:4px;">${it.type}</span>
              ${it.owned ? `<span style="font-size:0.7rem;">✨</span>` : ''}
            </div>
          </div>
        </td>
        <td>${roleStampHTML(it.symbol, it.role)}</td>
        <td class="mono">${fmtMoney(it.price)}</td>
        <td class="mono ${pctClass(it.dayPct)}">${fmtPct(it.dayPct)}</td>
        <td class="mono ${pctClass(it.year1Pct)}">${fmtPct(it.year1Pct)}</td>
        <td class="mono ${pctClass(it.drawdownPct)}">${fmtPct(it.drawdownPct)}</td>
        <td class="mono">${it.rsi14 ?? '—'}</td>
        <td class="mono" style="font-size:0.8rem;">${it.type === 'ETF' ? (it.expenseRatio != null ? it.expenseRatio.toFixed(2) + '% fee' : '—') : (it.pe != null ? it.pe.toFixed(1) + 'x P/E' : 'Loss')}</td>
        <td>${dipBadgeHTML(it.dipVerdict)}</td>
      </tr>
    `).join('');
  }

  function switchTab(tabId) {
    state.tab = tabId;
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tabId}`));
    document.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabId));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('#assetTypeSeg .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#assetTypeSeg .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.assetType = btn.dataset.type;
      renderScreener();
    });
  });

  document.getElementById('screenerSearch').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderScreener();
  });

  document.querySelectorAll('#tableFilterSeg .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#tableFilterSeg .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.tableType = btn.dataset.ttype;
      renderProTable();
    });
  });

  document.querySelectorAll('#proTable th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const k = th.dataset.sort;
      if (state.sortKey === k) state.sortDir *= -1;
      else { state.sortKey = k; state.sortDir = -1; }
      renderProTable();
    });
  });

  ['detailModal', 'freshnessModal'].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener('click', (e) => { if (e.target === el) el.classList.remove('open'); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.getElementById('detailModal').classList.remove('open');
      document.getElementById('freshnessModal').classList.remove('open');
    }
  });

  // Evening Twilight (default since v25) vs Cozy Soft toggle. New key so every device starts in Twilight once.
  function initThemeToggle() {
    const saved = localStorage.getItem('lilac_folio_theme_v25') || 'twilight';
    const apply = (mode) => {
      document.body.classList.toggle('theme-twilight', mode === 'twilight');
      const icon = document.getElementById('themeToggleIcon');
      const txt = document.getElementById('themeToggleText');
      if (icon && txt) {
        icon.textContent = mode === 'twilight' ? '🌙' : '🌤️';
        txt.textContent = mode === 'twilight' ? 'Twilight' : 'Cozy';
      }
      localStorage.setItem('lilac_folio_theme_v25', mode);
    };
    apply(saved);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        const next = document.body.classList.contains('theme-twilight') ? 'cozy' : 'twilight';
        apply(next);
        showToast(next === 'twilight' ? '🌙 Switched to Evening Twilight' : '🌤️ Switched to Cozy Soft Lilac');
      });
    }
  }

  // Clear any stale v1 cache automatically on load
  if ('caches' in window) {
    caches.keys().then((keys) => keys.forEach((k) => { if (k.includes('mandy-screener')) caches.delete(k); }));
  }

  // Pop-open Kawaii Chart Cheat Sheet Modal (keeps the chart itself super clean!)
  window.openChartGuideModal = function () {
    const body = document.getElementById('freshnessModalBody');
    const items = [
      { swatch: '<span style="display:inline-block;width:28px;border-top:3px dashed #c89632;vertical-align:middle;"></span>', name: 'Gold Dashed Line · 200 MA', pill: 'Big Highway', tone: 'gold', desc: 'Average price of the last <strong>200 days</strong> (NOT the bottom!). Above it = healthy long-term weather; below it = cautious zone.' },
      { swatch: '<span style="display:inline-block;width:28px;border-top:3px solid #8562d6;vertical-align:middle;"></span>', name: 'Purple Solid Line · 50 MA', pill: 'Medium Road', tone: 'lilac', desc: 'Average price of the last <strong>50 days</strong>. Reacts faster than the gold 200 MA.' },
      { swatch: '<span style="display:inline-block;width:28px;height:14px;border-radius:6px;background:rgba(155,126,226,0.28);border:1.5px dashed #9b7ee2;vertical-align:middle;"></span>', name: 'Soft Purple Cloud · Bollinger Bands', pill: 'Elastic Tunnel', tone: 'lilac', desc: '90% of the time price walks inside this cloud. Touching the <strong>top</strong> = fast spike; touching the <strong>bottom</strong> = sharp drop.' },
      { swatch: '<span style="display:inline-block;width:28px;border-top:3px dashed #248f68;vertical-align:middle;"></span>', name: 'Green Dashed Line · Support', pill: 'Floor', tone: 'mint', desc: 'Tap <strong>Support / Resist</strong> to show it! Acts like a <strong>trampoline floor</strong> where buyers often step in.' },
      { swatch: '<span style="display:inline-block;width:28px;border-top:3px dashed #d4586a;vertical-align:middle;"></span>', name: 'Pink Dashed Line · Resistance', pill: 'Ceiling', tone: 'coral', desc: 'Acts like a <strong>ceiling</strong> where sellers often take profits and price pauses.' },
      { swatch: '<span style="font-size:1.1rem;">🕯️</span>', name: 'Mint vs. Coral Candles', pill: 'Daily Move', tone: 'mint', desc: '<strong>Mint green</strong> = finished higher than it opened that day. <strong>Coral pink</strong> = finished lower.' },
      { swatch: '<span style="font-size:1.1rem;">⭐ / 🎯</span>', name: 'Gold Star & Pink Dot', pill: 'High & Low', tone: 'pink', desc: '<strong>Gold Star</strong> marks the highest peak in this chart range; <strong>Pink Dot</strong> marks the lowest dip.' },
      { swatch: '<span style="font-size:1.1rem;">🌡️</span>', name: 'Bottom Panel · RSI(14)', pill: 'Thermometer', tone: 'pink', desc: 'Pink top zone (<strong>&gt;70 Hot</strong>) = buyers rushed in fast. Blue bottom zone (<strong>&lt;30 Cold</strong>) = heavy selling (check company health first!).' }
    ];

    body.innerHTML = `
      <button class="modal-close" id="closeGuideModal" aria-label="Close">×</button>
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
        <img src="./assets/stickers/mascots/bear_desk.png" class="story-sticker" alt="" />
        <div>
          <span class="pill pill-gold">No Memorizing Needed!</span>
          <h2 style="font-family:var(--font-display);font-size:1.35rem;margin-top:2px;">📖 Kawaii Chart Cheat Sheet</h2>
        </div>
      </div>
      <div class="stack-gap" style="gap:10px;">
        ${items.map((it) => `
          <div style="background:var(--card-bg);border:1.5px solid var(--border-warm);border-radius:14px;padding:11px 14px;display:grid;grid-template-columns:40px 1fr;gap:10px;align-items:center;">
            <div style="text-align:center;">${it.swatch}</div>
            <div>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:2px;">
                <strong style="font-size:0.95rem;">${it.name}</strong>
                <span class="pill pill-${it.tone}" style="margin:0;">${it.pill}</span>
              </div>
              <div style="font-size:0.9rem;color:var(--ink-body);line-height:1.45;">${it.desc}</div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="remember-box" style="margin-top:12px;">
        💡 <strong>Easy way to remember:</strong> Gold dashed = <strong>200-day highway</strong> · Green dashed = <strong>Support floor</strong> · Pink dashed = <strong>Resistance ceiling</strong>!
      </div>
    `;
    document.getElementById('freshnessModal').classList.add('open');
    document.getElementById('closeGuideModal').onclick = () => document.getElementById('freshnessModal').classList.remove('open');
  };

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.getRegistrations()
      .then((regs) => Promise.all(regs.map((r) => {
        const u = (r.active || r.waiting || r.installing || {}).scriptURL || '';
        return u.includes('sw.js?') ? r.unregister() : Promise.resolve();
      })))
      .catch(() => {})
      .finally(() => {
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => reg.update()).catch(() => {});
      });
  }

  initThemeToggle();
  saveWatchlist();
  initFreshness();
  renderToday();
  renderThemeStrip();
  renderScreener();
  renderCompare();
  renderDataLab();
  // Silently check GitHub for an even newer live_market.json right on open (no manual push needed!)
  setTimeout(() => { syncLiveFromGitHub(false); }, 400);
})();
