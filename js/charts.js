// Lilac Folio — Interactive Kawaii TradingView / Robinhood Chart Engine (v19)
// Features: Direct tap to zoom + Vertical & Horizontal Fullscreen + Zoom In / Zoom Out / Pan / Pinch-to-Zoom!
// Supports: Smooth Line & Kawaii Candles, 1M / 3M / 6M / 1Y, 50/200 MA, Bollinger Cloud, Support/Resist, Volume, RSI(14), Scrubbing.

window.KawaiiChart = (function () {
  function calcSMASeries(closes, period) {
    const out = new Array(closes.length).fill(null);
    let sum = 0;
    for (let i = 0; i < closes.length; i++) {
      sum += closes[i];
      if (i >= period) sum -= closes[i - period];
      if (i >= period - 1) out[i] = sum / period;
    }
    return out;
  }

  function calcBollingerSeries(closes, period = 20) {
    const upper = new Array(closes.length).fill(null);
    const lower = new Array(closes.length).fill(null);
    for (let i = period - 1; i < closes.length; i++) {
      let sum = 0;
      for (let j = i - period + 1; j <= i; j++) sum += closes[j];
      const mean = sum / period;
      let vSum = 0;
      for (let j = i - period + 1; j <= i; j++) vSum += (closes[j] - mean) ** 2;
      const std = Math.sqrt(vSum / period);
      upper[i] = mean + 2 * std;
      lower[i] = mean - 2 * std;
    }
    return { upper, lower };
  }

  function calcRSISeries(closes, period = 14) {
    const out = new Array(closes.length).fill(null);
    if (closes.length <= period) return out;
    let gains = 0, losses = 0;
    for (let i = 1; i <= period; i++) {
      const diff = closes[i] - closes[i - 1];
      if (diff > 0) gains += diff; else losses += Math.abs(diff);
    }
    let avgGain = gains / period;
    let avgLoss = losses / period;
    out[period] = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss);
    for (let i = period + 1; i < closes.length; i++) {
      const diff = closes[i] - closes[i - 1];
      avgGain = (avgGain * (period - 1) + (diff > 0 ? diff : 0)) / period;
      avgLoss = (avgLoss * (period - 1) + (diff < 0 ? Math.abs(diff) : 0)) / period;
      out[i] = avgLoss === 0 ? 100 : 100 - 100 / (1 + avgGain / avgLoss);
    }
    return out;
  }

  const fmtP = (v) => (v == null ? '—' : '$' + Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const fmtVol = (v) => {
    if (!v) return '—';
    if (v >= 1e9) return (v / 1e9).toFixed(2) + 'B';
    if (v >= 1e6) return (v / 1e6).toFixed(1) + 'M';
    if (v >= 1e3) return (v / 1e3).toFixed(0) + 'K';
    return String(v);
  };

  // Fullscreen Big Chart Viewer (supports both Vertical Portrait & Horizontal Landscape — even if phone rotation is locked!)
  function openFullscreenChart(quoteObj, initialCfg) {
    let fs = document.getElementById('kchartFullscreenModal');
    if (!fs) {
      fs = document.createElement('div');
      fs.id = 'kchartFullscreenModal';
      fs.className = 'kfs-backdrop';
      document.body.appendChild(fs);
    }

    let orientation = window.innerWidth > window.innerHeight ? 'horizontal' : 'vertical';
    let fsCfg = { ...initialCfg };

    function renderFs() {
      const isHoriz = orientation === 'horizontal';
      const needsRotate = isHoriz && window.innerWidth < window.innerHeight;
      fs.innerHTML = `
        <div class="kfs-stage ${needsRotate ? 'kfs-rotated' : ''}">
          <div class="kfs-bar">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-family:var(--font-display);font-size:1.12rem;">${quoteObj.symbol}</strong>
              <span style="font-size:0.82rem;color:var(--ink-soft);font-weight:700;">Big Chart View</span>
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <button class="kbtn ${!isHoriz ? 'active' : ''}" id="kfsVertBtn" style="border:1.5px solid var(--border-warm);">📱 Vertical</button>
              <button class="kbtn ${isHoriz ? 'active' : ''}" id="kfsHorizBtn" style="border:1.5px solid var(--border-warm);">🔄 Horizontal</button>
              <button class="modal-close" id="kfsCloseBtn" style="position:static;float:none;width:34px;height:34px;" aria-label="Close">×</button>
            </div>
          </div>
          <div class="kfs-body" id="kfsChartMount"></div>
        </div>
      `;

      fs.classList.add('open');
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      mount(fs.querySelector('#kfsChartMount'), quoteObj, {
        ...fsCfg,
        isFullscreen: true,
        forceOrientation: orientation,
        isRotated90: needsRotate,
        onCfgChange: (next) => { fsCfg = { ...next }; }
      });

      fs.querySelector('#kfsVertBtn').onclick = () => { orientation = 'vertical'; renderFs(); };
      fs.querySelector('#kfsHorizBtn').onclick = () => { orientation = 'horizontal'; renderFs(); };
      fs.querySelector('#kfsCloseBtn').onclick = closeFs;
    }

    function closeFs() {
      fs.classList.remove('open');
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }

    renderFs();
  }

  function mount(container, quoteObj, opts = {}) {
    if (!container || !quoteObj || !quoteObj.bars || !quoteObj.bars.c || quoteObj.bars.c.length < 5) {
      if (container) {
        container.innerHTML = `<div class="kchart-empty">📊 Chart data loading — refresh to pull 1Y bars.</div>`;
      }
      return;
    }

    const full = quoteObj.bars;
    const nAll = full.c.length;
    const sma50All = calcSMASeries(full.c, 50);
    const sma200All = calcSMASeries(full.c, 200);
    const bbAll = calcBollingerSeries(full.c, 20);
    const rsiAll = calcRSISeries(full.c, 14);

    const cfg = {
      mode: opts.mode || opts.defaultMode || 'candles',
      range: opts.range || opts.defaultRange || (window.innerWidth < 600 && !opts.isFullscreen ? '3M' : '6M'),
      showMA50: opts.showMA50 !== undefined ? opts.showMA50 : true,
      showMA200: opts.showMA200 !== undefined ? opts.showMA200 : true,
      showBB: opts.showBB !== undefined ? opts.showBB : true,
      showSR: opts.showSR !== undefined ? opts.showSR : false,
      showRSI: opts.showRSI !== undefined ? opts.showRSI : true,
      zoomBars: opts.zoomBars || null,
      viewEnd: opts.viewEnd != null ? opts.viewEnd : null
    };

    const MIN_BARS = 10;
    const rangeDays = { '1M': 22, '3M': 65, '6M': 128, '1Y': nAll };
    const uid = 'kc_' + Math.random().toString(36).slice(2, 8);

    function syncCfg() {
      if (typeof opts.onCfgChange === 'function') opts.onCfgChange({ ...cfg });
    }

    function render() {
      syncCfg();
      const baseCount = Math.min(nAll, rangeDays[cfg.range] || 128);
      const count = cfg.zoomBars ? Math.max(MIN_BARS, Math.min(nAll, Math.round(cfg.zoomBars))) : baseCount;
      const end = cfg.viewEnd != null ? Math.max(count, Math.min(nAll, Math.round(cfg.viewEnd))) : nAll;
      const start = Math.max(0, end - count);
      const isZoomed = (cfg.zoomBars != null && count !== baseCount) || end < nAll;
      const zoomFactor = baseCount / count;
      const zoomLabel = zoomFactor >= 1.08 ? `${zoomFactor.toFixed(1)}x` : zoomFactor <= 0.92 ? `${count}d` : '1x';
      const canPanLeft = start > 0;
      const canPanRight = end < nAll;

      const d = full.d.slice(start, end);
      const o = full.o.slice(start, end);
      const h = full.h.slice(start, end);
      const l = full.l.slice(start, end);
      const c = full.c.slice(start, end);
      const v = full.v.slice(start, end);
      const ma50 = sma50All.slice(start, end);
      const ma200 = sma200All.slice(start, end);
      const bbU = bbAll.upper.slice(start, end);
      const bbL = bbAll.lower.slice(start, end);
      const rsi = rsiAll.slice(start, end);

      const firstClose = c[0];
      const lastClose = c[c.length - 1];
      const rangeChg = firstClose > 0 ? ((lastClose - firstClose) / firstClose) * 100 : 0;
      const isUp = rangeChg >= 0;

      const sortedL = [...l].sort((a, b) => a - b);
      const sortedH = [...h].sort((a, b) => a - b);
      const support = sortedL[Math.floor(sortedL.length * 0.08)];
      const resistance = sortedH[Math.floor(sortedH.length * 0.92)];

      let yMin = Math.min(...l);
      let yMax = Math.max(...h);
      if (cfg.showBB) {
        bbU.forEach((x) => { if (x != null && x > yMax) yMax = x; });
        bbL.forEach((x) => { if (x != null && x < yMin) yMin = x; });
      }
      if (cfg.showMA50) ma50.forEach((x) => { if (x != null) { if (x > yMax) yMax = x; if (x < yMin) yMin = x; } });
      if (cfg.showMA200) ma200.forEach((x) => { if (x != null) { if (x > yMax) yMax = x; if (x < yMin) yMin = x; } });
      const yPad = (yMax - yMin || 1) * 0.08;
      yMin -= yPad;
      yMax += yPad;

      // Responsive SVG Geometry: BIG, tall & ultra-readable on Samsung phones, sleek wide landscape in Horizontal mode!
      const isNarrowMobile = !opts.isFullscreen && window.innerWidth < 640;
      const isFsVert = opts.isFullscreen && opts.forceOrientation === 'vertical';
      const isFsHoriz = opts.isFullscreen && opts.forceOrientation === 'horizontal';
      const isRot90 = Boolean(opts.isRotated90);

      const W = isFsHoriz ? 860 : isFsVert ? 440 : isNarrowMobile ? 420 : 760;
      const H_PRICE = isRot90 ? 165 : isFsVert ? 330 : isNarrowMobile ? 255 : isFsHoriz ? 260 : 250;
      const H_VOL = isRot90 ? 32 : isNarrowMobile ? 42 : 46;
      const H_RSI = cfg.showRSI ? (isRot90 ? 60 : isFsVert ? 94 : 84) : 0;
      const PAD_L = 10, PAD_R = isNarrowMobile || isFsVert ? 54 : 62, PAD_T = isRot90 ? 10 : 14, PAD_B = isRot90 ? 18 : 22;
      const TOTAL_H = H_PRICE + H_VOL + H_RSI + PAD_B;
      const plotW = W - PAD_L - PAD_R;
      const priceH = H_PRICE - PAD_T - (isRot90 ? 6 : 10);
      const lblFont = isNarrowMobile || isFsVert ? 12 : 11;

      const xAt = (i) => PAD_L + (c.length === 1 ? plotW / 2 : (i / (c.length - 1)) * plotW);
      const yAt = (val) => PAD_T + ((yMax - val) / (yMax - yMin)) * priceH;

      let gridSvg = '';
      for (let g = 0; g <= 3; g++) {
        const val = yMin + ((yMax - yMin) * g) / 3;
        const y = yAt(val);
        gridSvg += `<line x1="${PAD_L}" y1="${y.toFixed(1)}" x2="${W - PAD_R}" y2="${y.toFixed(1)}" stroke="rgba(120,92,66,0.13)" stroke-dasharray="4 4" />`;
        gridSvg += `<text x="${W - PAD_R + 5}" y="${(y + 4).toFixed(1)}" font-size="${lblFont}" font-family="JetBrains Mono, monospace" font-weight="700" fill="var(--ink-soft)">${val >= 1000 ? val.toFixed(0) : val.toFixed(2)}</text>`;
      }

      let bbSvg = '';
      if (cfg.showBB) {
        const upPts = [], loPts = [];
        for (let i = 0; i < c.length; i++) {
          if (bbU[i] != null && bbL[i] != null) {
            upPts.push(`${xAt(i).toFixed(1)},${yAt(bbU[i]).toFixed(1)}`);
            loPts.unshift(`${xAt(i).toFixed(1)},${yAt(bbL[i]).toFixed(1)}`);
          }
        }
        if (upPts.length > 2) {
          bbSvg = `
            <polygon points="${upPts.concat(loPts).join(' ')}" fill="rgba(155, 126, 226, 0.16)" />
            <polyline fill="none" stroke="rgba(155, 126, 226, 0.52)" stroke-width="1.2" stroke-dasharray="3 3" points="${upPts.join(' ')}" />
            <polyline fill="none" stroke="rgba(155, 126, 226, 0.52)" stroke-width="1.2" stroke-dasharray="3 3" points="${loPts.slice().reverse().join(' ')}" />
          `;
        }
      }

      let srSvg = '';
      if (cfg.showSR) {
        const ys = yAt(support), yr = yAt(resistance);
        srSvg = `
          <line x1="${PAD_L}" y1="${ys.toFixed(1)}" x2="${W - PAD_R}" y2="${ys.toFixed(1)}" stroke="#248f68" stroke-width="1.7" stroke-dasharray="6 4" />
          <rect x="${PAD_L + 6}" y="${(ys - 19).toFixed(1)}" width="122" height="18" rx="8" fill="#d8f0e6" />
          <text x="${PAD_L + 12}" y="${(ys - 6).toFixed(1)}" font-size="10.5" font-weight="800" fill="#156b4c">Floor ${fmtP(support)}</text>
          <line x1="${PAD_L}" y1="${yr.toFixed(1)}" x2="${W - PAD_R}" y2="${yr.toFixed(1)}" stroke="#d4586a" stroke-width="1.7" stroke-dasharray="6 4" />
          <rect x="${PAD_L + 6}" y="${(yr + 3).toFixed(1)}" width="132" height="18" rx="8" fill="#fad8de" />
          <text x="${PAD_L + 12}" y="${(yr + 15).toFixed(1)}" font-size="10.5" font-weight="800" fill="#a32c3d">Ceiling ${fmtP(resistance)}</text>
        `;
      }

      let priceSvg = '';
      if (cfg.mode === 'line') {
        const linePts = c.map((val, i) => `${xAt(i).toFixed(1)},${yAt(val).toFixed(1)}`).join(' ');
        const areaPts = `${xAt(0).toFixed(1)},${(PAD_T + priceH).toFixed(1)} ${linePts} ${xAt(c.length - 1).toFixed(1)},${(PAD_T + priceH).toFixed(1)}`;
        const strokeCol = isUp ? '#24946c' : '#d4586a';
        const gradId = `${uid}_grad`;
        priceSvg = `
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${strokeCol}" stop-opacity="0.28" />
              <stop offset="100%" stop-color="${strokeCol}" stop-opacity="0.02" />
            </linearGradient>
          </defs>
          <polygon points="${areaPts}" fill="url(#${gradId})" />
          <polyline fill="none" stroke="${strokeCol}" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round" points="${linePts}" />
        `;
      } else {
        const cw = Math.max(2.8, Math.min(22, (plotW / c.length) * 0.68));
        for (let i = 0; i < c.length; i++) {
          const x = xAt(i);
          const up = c[i] >= o[i];
          const fill = up ? '#8be0bf' : '#f7a5b3';
          const outline = up ? '#237859' : '#b84253';
          const yH = yAt(h[i]), yL = yAt(l[i]);
          const yTop = yAt(Math.max(o[i], c[i]));
          const yBot = yAt(Math.min(o[i], c[i]));
          const bh = Math.max(2.4, yBot - yTop);
          priceSvg += `<line x1="${x.toFixed(1)}" y1="${yH.toFixed(1)}" x2="${x.toFixed(1)}" y2="${yL.toFixed(1)}" stroke="${outline}" stroke-width="1.4" stroke-linecap="round" />`;
          priceSvg += `<rect x="${(x - cw / 2).toFixed(1)}" y="${yTop.toFixed(1)}" width="${cw.toFixed(1)}" height="${bh.toFixed(1)}" rx="${Math.min(3.5, cw / 2).toFixed(1)}" fill="${fill}" stroke="${outline}" stroke-width="1.2" />`;
        }
      }

      const makeLine = (series, color, dash = '') => {
        const pts = [];
        for (let i = 0; i < series.length; i++) {
          if (series[i] != null) pts.push(`${xAt(i).toFixed(1)},${yAt(series[i]).toFixed(1)}`);
        }
        if (pts.length < 2) return '';
        return `<polyline class="kchart-line-draw" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''} points="${pts.join(' ')}" />`;
      };
      const ma50Svg = cfg.showMA50 ? makeLine(ma50, '#8562d6') : '';
      const ma200Svg = cfg.showMA200 ? makeLine(ma200, '#c89632', '6 4') : '';

      const volTop = H_PRICE + 4;
      const volMax = Math.max(1, ...v);
      const vw = Math.max(2.2, Math.min(18, (plotW / c.length) * 0.62));
      let volSvg = `<line x1="${PAD_L}" y1="${volTop}" x2="${W - PAD_R}" y2="${volTop}" stroke="rgba(120,92,66,0.14)" />`;
      volSvg += `<text x="${W - PAD_R + 5}" y="${volTop + 14}" font-size="10.5" font-weight="800" fill="var(--ink-muted)">VOL</text>`;
      for (let i = 0; i < v.length; i++) {
        const x = xAt(i);
        const bh = Math.max(1.5, (v[i] / volMax) * (H_VOL - 10));
        const col = c[i] >= o[i] ? 'rgba(95, 200, 158, 0.58)' : 'rgba(235, 136, 154, 0.58)';
        volSvg += `<rect x="${(x - vw / 2).toFixed(1)}" y="${(volTop + H_VOL - 6 - bh).toFixed(1)}" width="${vw.toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="${col}" />`;
      }

      let rsiSvg = '';
      if (cfg.showRSI) {
        const rsiTop = H_PRICE + H_VOL + 6;
        const rsiH = H_RSI - 16;
        const yRsi = (val) => rsiTop + ((100 - val) / 100) * rsiH;
        const rPts = [];
        for (let i = 0; i < rsi.length; i++) {
          if (rsi[i] != null) rPts.push(`${xAt(i).toFixed(1)},${yRsi(rsi[i]).toFixed(1)}`);
        }
        rsiSvg = `
          <rect x="${PAD_L}" y="${yRsi(100).toFixed(1)}" width="${plotW}" height="${(yRsi(70) - yRsi(100)).toFixed(1)}" fill="rgba(235, 130, 150, 0.16)" rx="4" />
          <rect x="${PAD_L}" y="${yRsi(70).toFixed(1)}" width="${plotW}" height="${(yRsi(30) - yRsi(70)).toFixed(1)}" fill="rgba(160, 136, 224, 0.08)" />
          <rect x="${PAD_L}" y="${yRsi(30).toFixed(1)}" width="${plotW}" height="${(yRsi(0) - yRsi(30)).toFixed(1)}" fill="rgba(130, 190, 240, 0.18)" rx="4" />
          <line x1="${PAD_L}" y1="${yRsi(70).toFixed(1)}" x2="${W - PAD_R}" y2="${yRsi(70).toFixed(1)}" stroke="rgba(196,74,92,0.45)" stroke-dasharray="3 3" />
          <line x1="${PAD_L}" y1="${yRsi(30).toFixed(1)}" x2="${W - PAD_R}" y2="${yRsi(30).toFixed(1)}" stroke="rgba(47,101,156,0.45)" stroke-dasharray="3 3" />
          <text x="${W - PAD_R + 5}" y="${(yRsi(70) + 4).toFixed(1)}" font-size="10.5" font-weight="800" fill="#b84253">70 Hot</text>
          <text x="${W - PAD_R + 5}" y="${(yRsi(30) + 4).toFixed(1)}" font-size="10.5" font-weight="800" fill="#2f659c">30 Cold</text>
          <text x="${PAD_L + 6}" y="${rsiTop + 12}" font-size="10.5" font-weight="800" fill="var(--lilac-deep)">🌡️ RSI(14)</text>
          ${rPts.length > 1 ? `<polyline fill="none" stroke="#7d62c8" stroke-width="2.2" stroke-linecap="round" points="${rPts.join(' ')}" />` : ''}
        `;
      }

      let xAxisSvg = '';
      const dateY = TOTAL_H - 5;
      const tickCount = isNarrowMobile ? 4 : 5;
      for (let k = 0; k < tickCount; k++) {
        const idx = Math.round((k / (tickCount - 1)) * (d.length - 1));
        const lbl = d[idx] ? d[idx].slice(5) : '';
        const anchor = k === 0 ? 'start' : k === tickCount - 1 ? 'end' : 'middle';
        xAxisSvg += `<text x="${xAt(idx).toFixed(1)}" y="${dateY}" text-anchor="${anchor}" font-size="${lblFont}" font-family="JetBrains Mono, monospace" font-weight="700" fill="var(--ink-muted)">${lbl}</text>`;
      }

      let peakIdx = 0, troughIdx = 0;
      for (let i = 1; i < c.length; i++) {
        if (h[i] > h[peakIdx]) peakIdx = i;
        if (l[i] < l[troughIdx]) troughIdx = i;
      }
      const pkX = xAt(peakIdx), pkY = Math.max(PAD_T + 8, yAt(h[peakIdx]) - 8);
      const trX = xAt(troughIdx), trY = Math.min(PAD_T + priceH - 6, yAt(l[troughIdx]) + 10);
      const peakStarSvg = `
        <path class="kchart-star-twinkle" d="M${pkX.toFixed(1)},${(pkY - 7).toFixed(1)} l2,4.5 4.8,0.5 -3.6,3.2 1,4.8 -4.2,-2.5 -4.2,2.5 1,-4.8 -3.6,-3.2 4.8,-0.5z" fill="#f5cf6e" stroke="#9e7220" stroke-width="1" />
        <circle cx="${trX.toFixed(1)}" cy="${trY.toFixed(1)}" r="4.5" fill="#f7dce6" stroke="#b2436c" stroke-width="1.3" />
        <circle cx="${trX.toFixed(1)}" cy="${trY.toFixed(1)}" r="1.8" fill="#b2436c" />
      `;

      const cornerMascot = isUp
        ? './assets/stickers/mascots/shiba_uptrend.png'
        : './assets/stickers/mascots/cat_detective.png';
      const mascotSz = isRot90 ? 32 : 42;
      const mascotCornerSvg = `<image href="${cornerMascot}" x="${PAD_L + 4}" y="${H_PRICE - mascotSz - 6}" width="${mascotSz}" height="${mascotSz}" opacity="0.88" style="pointer-events:none;" />`;

      const lastRsiVal = rsi[rsi.length - 1];

      container.innerHTML = `
        <div class="kchart-shell" id="${uid}">
          <div class="kchart-topbar">
            <div class="kchart-readout" id="${uid}_readout">
              <span class="kchart-price">${fmtP(lastClose)}</span>
              <span class="kchart-chg ${isUp ? 'pos' : 'neg'}">${isUp ? '+' : ''}${rangeChg.toFixed(2)}% (${cfg.range})</span>
              <span class="kchart-meta">📅 ${d[d.length - 1]} · RSI ${lastRsiVal != null ? lastRsiVal.toFixed(1) : '—'} · Vol ${fmtVol(v[v.length - 1])}</span>
            </div>

            <div class="kchart-controls">
              <div class="kchart-seg">
                <button class="kbtn ${cfg.mode === 'candles' ? 'active' : ''}" data-mode="candles"><img class="kbtn-ico" src="./assets/stickers/indicators/candlesticks.png" alt="" />Candles</button>
                <button class="kbtn ${cfg.mode === 'line' ? 'active' : ''}" data-mode="line"><img class="kbtn-ico" src="./assets/stickers/mascots/shiba_uptrend.png" alt="" />Line</button>
              </div>
              <div class="kchart-seg">
                ${['1M', '3M', '6M', '1Y'].map((r) => `<button class="kbtn ${cfg.range === r ? 'active' : ''}" data-range="${r}">${r}</button>`).join('')}
              </div>
              ${!opts.isFullscreen ? `<button class="kfs-expand-btn" data-expand="1" title="Open Fullscreen Vertical / Horizontal Chart">⤢ Big View</button>` : ''}
            </div>
          </div>

          <div class="kchart-overlays">
            <button class="kov-pill ${cfg.showMA50 ? 'active-lilac' : ''}" data-ov="showMA50"><img class="kov-ico" src="./assets/stickers/indicators/moving_averages.png" alt="" />50 MA</button>
            <button class="kov-pill ${cfg.showMA200 ? 'active-gold' : ''}" data-ov="showMA200"><span class="dot" style="background:#c89632;"></span>200 MA</button>
            <button class="kov-pill ${cfg.showBB ? 'active-lilac' : ''}" data-ov="showBB"><img class="kov-ico" src="./assets/stickers/indicators/bollinger_bands.png" alt="" />Bollinger</button>
            <button class="kov-pill ${cfg.showSR ? 'active-mint' : ''}" data-ov="showSR"><img class="kov-ico" src="./assets/stickers/indicators/quality_dip.png" alt="" />Floor/Ceil</button>
            <button class="kov-pill ${cfg.showRSI ? 'active-pink' : ''}" data-ov="showRSI"><img class="kov-ico" src="./assets/stickers/indicators/rsi_gauge.png" alt="" />RSI</button>
            <div class="kchart-zoom-bar" role="group" aria-label="Zoom and pan chart">
              <button class="kzoom-btn" data-pan="-1" title="Earlier days" ${!canPanLeft ? 'disabled' : ''}>◀</button>
              <button class="kzoom-btn" data-zoom="out" title="Zoom Out" ${count >= nAll ? 'disabled' : ''}>🔍−</button>
              <button class="kzoom-lvl ${isZoomed ? 'zoomed' : ''}" data-zoom="reset" title="Tap to reset zoom">${zoomLabel}</button>
              <button class="kzoom-btn kzoom-in" data-zoom="in" title="Zoom In closer" ${count <= MIN_BARS ? 'disabled' : ''}>🔍+</button>
              <button class="kzoom-btn" data-pan="1" title="Later days" ${!canPanRight ? 'disabled' : ''}>▶</button>
              ${isZoomed ? `<button class="kzoom-btn" data-zoom="reset" title="Reset view">↺</button>` : ''}
            </div>
            <button class="kov-pill active-gold" data-guide="1"><img class="kov-ico" src="./assets/stickers/mascots/bear_desk.png" alt="" />📖 Guide</button>
          </div>

          <div class="kchart-svg-wrap" style="position:relative;">
            ${!opts.isFullscreen ? `<span class="kchart-tap-badge" data-expand="1">⤢ Tap chart to zoom</span>` : ''}
            <svg class="kchart-svg" viewBox="0 0 ${W} ${TOTAL_H}" preserveAspectRatio="xMidYMid meet">
              ${gridSvg}
              ${bbSvg}
              ${srSvg}
              ${mascotCornerSvg}
              ${priceSvg}
              ${ma50Svg}
              ${ma200Svg}
              ${peakStarSvg}
              ${volSvg}
              ${rsiSvg}
              ${xAxisSvg}
              <line id="${uid}_cx" x1="0" y1="${PAD_T}" x2="0" y2="${TOTAL_H - PAD_B}" stroke="var(--lilac)" stroke-width="1.3" stroke-dasharray="3 3" visibility="hidden" />
              <circle id="${uid}_dot" cx="0" cy="0" r="5" fill="var(--lilac-deep)" stroke="#fff" stroke-width="2" visibility="hidden" />
              <rect id="${uid}_hit" x="${PAD_L}" y="${PAD_T}" width="${plotW}" height="${TOTAL_H - PAD_T - PAD_B}" fill="transparent" style="cursor:crosshair;" />
            </svg>
          </div>
          <div class="kchart-hint">${!opts.isFullscreen ? '👆 Tap chart for Big View · Tap <strong>🔍+</strong> to zoom in closer!' : '👆 Slide 1 finger to inspect · Pinch or tap <strong>🔍+ / ◀ ▶</strong> to Zoom & Pan!'}</div>
        </div>
      `;

      function applyZoom(factor) {
        const nextCount = Math.max(MIN_BARS, Math.min(nAll, Math.round(count * factor)));
        if (nextCount === count) return;
        let nextEnd;
        if (end >= nAll - 1) {
          nextEnd = nAll;
        } else {
          const center = start + count / 2;
          nextEnd = Math.max(nextCount, Math.min(nAll, Math.round(center + nextCount / 2)));
        }
        if (factor > 1 && count < baseCount && nextCount >= baseCount) {
          cfg.zoomBars = null;
          cfg.viewEnd = nextEnd >= nAll - 1 ? null : Math.max(baseCount, nextEnd);
        } else {
          cfg.zoomBars = nextCount;
          cfg.viewEnd = nextEnd >= nAll ? null : nextEnd;
        }
        render();
      }

      function applyPan(dir) {
        const step = Math.max(3, Math.round(count * 0.35));
        const nextEnd = Math.max(count, Math.min(nAll, end + dir * step));
        if (nextEnd === end) return;
        cfg.zoomBars = count;
        cfg.viewEnd = nextEnd >= nAll ? null : nextEnd;
        render();
      }

      const root = container.querySelector(`#${uid}`);
      root.querySelectorAll('[data-mode]').forEach((b) => { b.onclick = () => { cfg.mode = b.dataset.mode; render(); }; });
      root.querySelectorAll('[data-range]').forEach((b) => {
        b.onclick = () => {
          cfg.range = b.dataset.range;
          cfg.zoomBars = null;
          cfg.viewEnd = null;
          render();
        };
      });
      root.querySelectorAll('[data-ov]').forEach((b) => { b.onclick = () => { cfg[b.dataset.ov] = !cfg[b.dataset.ov]; render(); }; });
      root.querySelectorAll('[data-zoom]').forEach((b) => {
        b.onclick = (e) => {
          e.stopPropagation();
          const act = b.dataset.zoom;
          if (act === 'in') applyZoom(0.6);
          else if (act === 'out') applyZoom(1.65);
          else { cfg.zoomBars = null; cfg.viewEnd = null; render(); }
        };
      });
      root.querySelectorAll('[data-pan]').forEach((b) => {
        b.onclick = (e) => {
          e.stopPropagation();
          applyPan(Number(b.dataset.pan));
        };
      });
      const guideBtn = root.querySelector('[data-guide]');
      if (guideBtn) guideBtn.onclick = () => { if (window.openChartGuideModal) window.openChartGuideModal(); };
      root.querySelectorAll('[data-expand]').forEach((el) => {
        el.onclick = (e) => { e.stopPropagation(); openFullscreenChart(quoteObj, { ...cfg }); };
      });

      const hit = root.querySelector(`#${uid}_hit`);
      const cx = root.querySelector(`#${uid}_cx`);
      const dot = root.querySelector(`#${uid}_dot`);
      const readout = root.querySelector(`#${uid}_readout`);
      const defaultReadoutHtml = readout.innerHTML;
      const svgEl = root.querySelector('svg');

      function scrub(clientX, clientY) {
        const rect = svgEl.getBoundingClientRect();
        let ratio;
        if (opts.isRotated90) {
          // When rotated 90deg clockwise on a locked portrait phone, visual X runs top-to-bottom (clientY)
          const svgX = ((clientY - rect.top) / rect.height) * W;
          ratio = Math.max(0, Math.min(1, (svgX - PAD_L) / plotW));
        } else {
          const svgX = ((clientX - rect.left) / rect.width) * W;
          ratio = Math.max(0, Math.min(1, (svgX - PAD_L) / plotW));
        }
        const idx = Math.round(ratio * (c.length - 1));
        const px = xAt(idx), py = yAt(c[idx]);
        cx.setAttribute('x1', px.toFixed(1));
        cx.setAttribute('x2', px.toFixed(1));
        cx.setAttribute('visibility', 'visible');
        dot.setAttribute('cx', px.toFixed(1));
        dot.setAttribute('cy', py.toFixed(1));
        dot.setAttribute('visibility', 'visible');

        const dayDiff = idx > 0 ? ((c[idx] - c[idx - 1]) / c[idx - 1]) * 100 : 0;
        const m50Txt = ma50[idx] != null ? ` · 50MA ${fmtP(ma50[idx])}` : '';
        const rsiTxt = rsi[idx] != null ? ` · RSI ${rsi[idx].toFixed(1)}` : '';
        readout.innerHTML = `
          <span class="kchart-price">${fmtP(c[idx])}</span>
          <span class="kchart-chg ${dayDiff >= 0 ? 'pos' : 'neg'}">${dayDiff >= 0 ? '+' : ''}${dayDiff.toFixed(2)}%</span>
          <span class="kchart-meta">📅 ${d[idx]} · O ${fmtP(o[idx])} H ${fmtP(h[idx])} L ${fmtP(l[idx])}${m50Txt}${rsiTxt} · Vol ${fmtVol(v[idx])}</span>
        `;
      }

      // Distinguish quick tap (opens Fullscreen Big View!), 1-finger slide (scrubs crosshair), and 2-finger pinch (Zoom In/Out!)
      let touchStartX = 0, touchStartY = 0, touchMoved = false;
      let pinchStartDist = 0, pinchStartCount = count, pinchStartEnd = end;
      hit.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length === 2) {
          touchMoved = true;
          const t0 = e.touches[0], t1 = e.touches[1];
          pinchStartDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
          pinchStartCount = count;
          pinchStartEnd = end;
        } else if (e.touches && e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          touchMoved = false;
          pinchStartDist = 0;
        }
      }, { passive: true });
      hit.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches.length === 2 && pinchStartDist > 10) {
          e.preventDefault();
          touchMoved = true;
          const t0 = e.touches[0], t1 = e.touches[1];
          const curDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
          const ratio = pinchStartDist / Math.max(10, curDist);
          const nextCount = Math.max(MIN_BARS, Math.min(nAll, Math.round(pinchStartCount * ratio)));
          if (Math.abs(nextCount - count) >= Math.max(2, Math.round(count * 0.1))) {
            cfg.zoomBars = nextCount;
            cfg.viewEnd = pinchStartEnd >= nAll ? null : Math.max(nextCount, Math.min(nAll, pinchStartEnd));
            render();
          }
          return;
        }
        if (e.touches && e.touches.length === 1) {
          const dx = Math.abs(e.touches[0].clientX - touchStartX);
          const dy = Math.abs(e.touches[0].clientY - touchStartY);
          if (dx > 10 || dy > 10) touchMoved = true;
          scrub(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: false });
      hit.addEventListener('touchend', (e) => {
        if (e.touches.length < 2) pinchStartDist = 0;
        if (!touchMoved && !opts.isFullscreen && e.touches.length === 0) {
          openFullscreenChart(quoteObj, { ...cfg });
        }
      });
      if (opts.isFullscreen) {
        hit.addEventListener('wheel', (e) => {
          e.preventDefault();
          if (e.deltaY < 0) applyZoom(0.75);
          else if (e.deltaY > 0) applyZoom(1.35);
        }, { passive: false });
      }
      hit.addEventListener('click', () => {
        if (!opts.isFullscreen) {
          openFullscreenChart(quoteObj, { ...cfg });
        }
      });
      hit.addEventListener('mousemove', (e) => scrub(e.clientX, e.clientY));
      hit.addEventListener('mouseleave', () => {
        cx.setAttribute('visibility', 'hidden');
        dot.setAttribute('visibility', 'hidden');
        readout.innerHTML = defaultReadoutHtml;
      });
    }

    render();
  }

  return { mount, openFullscreenChart };
})();
