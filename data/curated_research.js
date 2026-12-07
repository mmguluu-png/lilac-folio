// Mandy's Master Screener — Plain-English Analyst Brain, Study Guides, News Interpretations & Portfolio Model
// Strictly grounded in real Dec 2026 data & Mandy's Claude + ChatGPT Handoff Notes.
// Rules: Beginner-friendly English, 1 idea per card, small round dollar examples, "What it CAN'T do", Case A vs Case B.

window.CURATED_RESEARCH = {
  studyGuides: {
    ma: {
      title: "50-Day & 200-Day Moving Averages",
      sticker: "./assets/stickers/indicators/moving_averages.png",
      define: "The average closing price over the last 50 days (medium-term) or 200 days (long-term), drawn as a smooth road.",
      dollarExample: "Say the 200-day average price is $100. If today's price is $108 (above the road), the big trend is healthy. If it drops to $92 (below the road), the stock is cooling off or on sale.",
      cantDo: "Moving averages are a rearview mirror. They only show where price has been — they cannot warn you before surprise bad news hits tomorrow.",
      remember: "The 200-day average is the big weather trend: above it = sunny skies, below it = put on a jacket first."
    },
    rsi: {
      title: "RSI (14-Day Strength Thermometer)",
      sticker: "./assets/stickers/indicators/rsi_gauge.png",
      define: "A 0 to 100 thermometer measuring whether buyers have been rushing in too fast (hot) or sellers have been panicking (cold) over the past 14 days.",
      dollarExample: "Above 70 = overheated (like paying $130 for a $100 bag because everyone is hyped). Below 30 = very cold (panic selling that might be a discount).",
      cantDo: "Great stocks can stay above 70 for weeks and keep rising. Broken companies can drop below 30 and STILL get cut in half! Never buy just because RSI is low.",
      remember: "RSI is a thermometer: >70 means don't chase the fever; <30 means check if the company is actually healthy first."
    },
    macd: {
      title: "MACD (Speed & Gas Pedal)",
      sticker: "./assets/stickers/indicators/macd_waves.png",
      define: "Compares a fast speed line against a slower speed line to see if a move up or down is gaining power or running out of gas.",
      dollarExample: "Green bars getting taller = pressing the gas pedal harder upward. Bars shrinking or flipping red = lifting your foot off the gas.",
      cantDo: "When a stock moves sideways in a boring range, MACD flips back and forth and gives lots of false alarms.",
      remember: "MACD doesn't tell you where the car is — it tells you whether the foot is on the gas or the brake."
    },
    bollinger: {
      title: "Bollinger Bands (Elastic Cloud Tunnel)",
      sticker: "./assets/stickers/indicators/bollinger_bands.png",
      define: "A soft cloud tunnel drawn around the 20-day average price. About 90% of the time, the stock walks inside this tunnel.",
      dollarExample: "If the middle line is $100, the top edge is $110, and the bottom edge is $90: touching $90 means the drop stretched far fast. A tight, narrow tunnel means a big move is brewing.",
      cantDo: "Touching the bottom band does NOT guarantee an instant bounce! On really bad news, a stock can slide down the bottom edge for weeks.",
      remember: "Think of a rubber band tunnel: stretched far often snaps back, unless bad news snaps the band."
    },
    expense: {
      title: "Expense Ratio (Annual ETF Fee)",
      sticker: "./assets/stickers/sectors/broad_basket.png",
      define: "The tiny yearly fee the ETF company quietly takes out of the fund to manage it (you never get a bill; it comes out automatically).",
      dollarExample: "On $1,000 invested: 0.03% (like VOO) costs $0.30 a year (30 cents!). A 0.65% theme ETF costs $6.50 a year — more than 20 times pricier.",
      cantDo: "A cheap fee does NOT guarantee the ETF will go up — what's inside the basket still matters most.",
      remember: "1% of $1,000 = $10. 0.10% of $1,000 = $1. For broad ETFs, aim under 0.15%."
    },
    yield: {
      title: "SEC Yield & Dividend Trap Check",
      sticker: "./assets/stickers/sectors/dividend_piggy.png",
      define: "SEC Yield is the honest, standardized yearly cash income an ETF earned over the past 30 days AFTER fees.",
      dollarExample: "Put $1,000 into a 3.4% yield ETF (like SCHD) → roughly $34/year in cash dividends. If a fund promises 12% yield ($120) while its share price drops 20% ($200), you actually LOST $80 — that's a Dividend Trap!",
      cantDo: "High dividend yield does NOT equal high total return (Total Return = Price Change + Dividends). Some high-yield funds cap your upside.",
      remember: "Whenever you see >6% yield, ask: is this real profit, or is it handing back my own money?"
    },
    pe: {
      title: "P/E Ratio (Price Tag vs. Profit)",
      sticker: "./assets/stickers/indicators/quality_dip.png",
      define: "Stock Price divided by Earnings Per Share (EPS). Think of it as how many years of today's profit you are paying up front.",
      dollarExample: "A boba shop makes $10/year profit. Paying $150 = P/E of 15 (reasonable). Paying $500 = P/E of 50 (expensive — buyers expect huge future growth).",
      cantDo: "Companies losing money have NO meaningful P/E (N/A). Also, unstoppable monopolies (like ISRG) often stay pricey for years, so high P/E alone isn't an automatic 'no'.",
      remember: "P/E is the price tag: paying extra is fine for a superstar, until growth slows down."
    },
    fcf: {
      title: "Free Cash Flow (Real Cash Left Over)",
      sticker: "./assets/stickers/mascots/cat_dividends.png",
      define: "The actual cash a company has left in its pocket AFTER paying for workers, rent, and buying new machines or data centers.",
      dollarExample: "If a company brings in $100 and spends $70 running and building its business, it keeps +$30 (healthy positive FCF). If it spends $130, FCF is -$30 (burning cash).",
      cantDo: "Great fast-growing companies occasionally dip in FCF while building a huge factory — check whether they're building a moat or just unable to turn a profit.",
      remember: "Accounting profits can wear makeup, but real leftover cash (positive FCF) never lies."
    },
    spread: {
      title: "Bid-Ask Spread & NAV (Hidden Trading Cost)",
      sticker: "./assets/stickers/mascots/golden_scale.png",
      define: "Ask is the price you pay to BUY. Bid is the price you get to SELL. NAV is the true value of all stocks inside the ETF basket.",
      dollarExample: "Big ETF (like VOO): Buy at $100.01, Sell at $100.00 → $0.01 spread (basically free!). Tiny niche ETF: Buy at $100.50, Sell at $100.00 → you lose $0.50 instantly just walking in the door.",
      cantDo: "A tiny spread only means the ETF is easy and cheap to trade — it doesn't protect you from market drops.",
      remember: "Stick to popular ETFs with big volume so you don't pay a hidden 'door toll' on every trade."
    }
  },

  macroWeather: [
    {
      id: "sp500", label: "S&P 500", quoteKey: "^GSPC", fallbackVal: "7,297",
      sticker: "./assets/stickers/indicators/candlesticks.png", status: "Breather", statusTone: "amber",
      plain: "Down slightly on <strong>chip dips</strong>. Long-term base stays strong."
    },
    {
      id: "vix", label: "VIX Fear", quoteKey: "^VIX", fallbackVal: "21.7",
      sticker: "./assets/stickers/indicators/vix_weather.png", status: "Breezy", statusTone: "amber",
      plain: "Mild nerves (<strong>down from 36</strong> in Nov). Good for dip-watching."
    },
    {
      id: "fed", label: "Fed Rate", quoteKey: null, fallbackVal: "3.75–4.00%",
      sticker: "./assets/stickers/indicators/fed_rates.png", status: "Dec 8–9", statusTone: "coral",
      plain: "Likely <strong>+0.25% hike</strong> next week. Cash-rich giants win."
    },
    {
      id: "tnx", label: "10Y Bond", quoteKey: "^TNX", fallbackVal: "5.02%",
      sticker: "./assets/stickers/sectors/gold_bars.png", status: "High ~5%", statusTone: "amber",
      plain: "Safe bonds pay <strong>~5%</strong>. Great for SGOV; tough on REITs."
    },
    {
      id: "cpi", label: "CPI & Jobs", quoteKey: null, fallbackVal: "Sticky CPI",
      sticker: "./assets/stickers/indicators/cpi_basket.png", status: "Tug-of-War", statusTone: "lilac",
      plain: "Jobs <strong>cooled a bit</strong>, but prices still sit above <strong>2%</strong>."
    }
  ],

  interpretedNews: [
    {
      id: "news-ai-pullback",
      date: "Dec 2026",
      category: "AI & Chips",
      sticker: "./assets/stickers/sectors/semiconductor_bear.png",
      headline: "AI & Chip Leaders Dropped 6%–9% Fast",
      sourceName: "Motley Fool / VanEck",
      sourceUrl: "https://finance.yahoo.com/quote/SMH/",
      visualBar: {
        caption: "Early-December drop size (giants vs. small builders)",
        rows: [
          { name: "Broad (VOO)", pct: 15, val: "-1.5%", tone: "soft" },
          { name: "Chips (SMH)", pct: 60, val: "-6.1%", tone: "pink" },
          { name: "Small AI (CRWV)", pct: 95, val: "-12.2%", tone: "pink" }
        ],
        math: "On $1,000 invested: a -6% drop = -$60. A -12% drop = -$120."
      },
      whatHappened: "Chip leaders like <strong>SMH, NVDA, AVGO, and AMD</strong> slid <strong>6%–9%</strong> in early December.",
      why: "Two scares hit together: reports said <strong>OpenAI's Nov revenue ran ~20% below goal</strong>, and <strong>Nvidia delayed its 10-Q paperwork</strong> during export hearings.",
      soWhat: [
        { pill: "Signal or noise?", tone: "pink", text: "Air coming out of a crowded balloon — <strong>NOT</strong> the end of AI." },
        { pill: "The split", tone: "mint", text: "Profitable giants (<strong>SMH, NVDA, AVGO</strong>) = calm watch. Cash-burning builders (<strong>APLD, CRWV</strong>) = risky knives." },
        { pill: "For you", tone: "lilac", text: "Your Roth holds <strong>SMH & QQQM</strong>, and Individual holds <strong>APLD</strong> — very different safety levels." }
      ],
      remember: "Good AI giants dropped 6–9% on headline nerves; cash-burning AI startups fell twice as hard.",
      relatedTickers: ["SMH", "NVDA", "AVGO", "AMD", "APLD"]
    },
    {
      id: "news-fed-dec",
      date: "Dec 2026",
      category: "Fed & Rates",
      sticker: "./assets/stickers/indicators/fed_rates.png",
      headline: "Fed Meeting Dec 8–9: Rates Likely Heading Above 4%",
      sourceName: "Trading Economics / Benzinga",
      sourceUrl: "https://finance.yahoo.com/quote/%5ETNX/",
      visualBar: {
        caption: "Benchmark Fed interest rate target",
        rows: [
          { name: "Right now", pct: 72, val: "3.75–4.00%", tone: "soft" },
          { name: "Expected Dec 9", pct: 86, val: "4.00–4.25%", tone: "pink" }
        ],
        math: "At 4%–5% rates, $10,000 in safe Treasuries (SGOV) pays ~$400–$500/year."
      },
      whatHappened: "Markets expect the <strong>Federal Reserve</strong> to nudge interest rates up <strong>+0.25%</strong> next week.",
      why: "Everyday prices (<strong>CPI inflation</strong>) are still sticky above the Fed's <strong>2% goal</strong>, so the Fed keeps the ice pack on.",
      soWhat: [
        { pill: "Who hurts?", tone: "coral", text: "Debt-heavy startups and real estate funds (<strong>VNQ</strong>) hate expensive loans." },
        { pill: "Who wins?", tone: "mint", text: "Cash-rich giants (<strong>GOOGL, MSFT</strong>), dividend payers (<strong>SCHD</strong>), and safe <strong>SGOV</strong>." },
        { pill: "For you", tone: "lilac", text: "High rates are why <strong>VNQ (9.4% of Trad IRA)</strong> has stayed sluggish." }
      ],
      remember: "Sticky prices = higher rates = borrow-heavy companies hurt while cash-rich giants stay comfy.",
      relatedTickers: ["VOO", "SCHD", "VNQ", "SGOV"]
    },
    {
      id: "news-breadth-rsp",
      date: "Dec 2026",
      category: "ETF Trend",
      sticker: "./assets/stickers/sectors/equal_weight.png",
      headline: "Tech Swings Put Equal-Weight (RSP) Back in the Spotlight",
      sourceName: "24/7 Wall St / ETF.com",
      sourceUrl: "https://finance.yahoo.com/quote/RSP/",
      visualBar: {
        caption: "Share of your money inside the Top 10 giant stocks",
        rows: [
          { name: "Equal-Weight (RSP)", pct: 8, val: "2.5%", tone: "mint" },
          { name: "S&P 500 (VOO)", pct: 56, val: "38.4%", tone: "soft" },
          { name: "Nasdaq 100 (QQQM)", pct: 76, val: "50.5%", tone: "pink" }
        ],
        math: "In VOO, $384 of every $1,000 goes to just 10 giants. In RSP, only $25 does!"
      },
      whatHappened: "More investors are rotating into <strong>equal-weight RSP</strong> and steady <strong>SCHD</strong> after tech volatility.",
      why: "In normal cap-weight funds (<strong>VOO, QQQM</strong>), a handful of mega-cap tech names drive almost half the ride.",
      soWhat: [
        { pill: "Why it matters", tone: "pink", text: "RSP gives all <strong>500 companies 0.2% each</strong> — built-in rebalancing every quarter." },
        { pill: "The trade-off", tone: "gold", text: "RSP costs <strong>0.20%</strong> ($2 per $1,000) vs. VOO's tiny <strong>0.03%</strong> ($0.30)." },
        { pill: "For you", tone: "lilac", text: "Great calm partner if you already own heavy tech (<strong>PLTR, TSLA, QQQM</strong>)." }
      ],
      remember: "VOO lets 10 giants drive the bus (38%); RSP gives all 500 companies the exact same 0.2% seat.",
      relatedTickers: ["RSP", "VOO", "SCHD", "QQQM"]
    },
    {
      id: "news-jepi-schd",
      date: "Dec 2026",
      category: "Dividend Lesson",
      sticker: "./assets/stickers/sectors/dividend_piggy.png",
      headline: "Why JEPI's ~7.4% Monthly Cash Still Trails Steady Compounders",
      sourceName: "ETF.com / 24/7 Wall St",
      sourceUrl: "https://finance.yahoo.com/quote/JEPI/",
      visualBar: {
        caption: "Upfront yearly cash yield on $1,000 invested",
        rows: [
          { name: "VIG (Grower)", pct: 24, val: "~1.7% ($17)", tone: "soft" },
          { name: "SCHD (Value)", pct: 46, val: "~3.4% ($34)", tone: "mint" },
          { name: "JEPI (Options)", pct: 92, val: "~7.4% ($74)", tone: "pink" }
        ],
        math: "JEPI pays $74/yr cash today, BUT sells away big rally gains using covered calls."
      },
      whatHappened: "<strong>JEPI</strong> cushioned autumn tech dips nicely, yet still trailed the S&P 500 on full-year total return.",
      why: "JEPI sells call options for monthly cash — like <strong>collecting rent while capping how much your house can rise</strong>.",
      soWhat: [
        { pill: "Best for", tone: "mint", text: "Retirees who need <strong>monthly paycheck cash right now</strong>." },
        { pill: "The catch", tone: "coral", text: "Caps big bull runs + taxed at higher <strong>ordinary income</strong> rates outside an IRA." },
        { pill: "For you", tone: "lilac", text: "While growing for retirement, <strong>SCHD or VIG</strong> usually win over 10+ years." }
      ],
      remember: "JEPI trades future upside for today's monthly cash — awesome for retirees, slower for wealth builders.",
      relatedTickers: ["JEPI", "SCHD", "VIG", "VYM"]
    }
  ],

  // Fresh 1-sentence plain-English "Why It Moved Today" pulse (Dec 4–6, 2026 close)
  // Auto-refreshed by Gemini API at 7 AM & 2 PM PT once deployed — rejects stale news!
  todayPulse: {
    "^GSPC": { date: "Dec 4 Close", why: "Slipped because <strong>AI chip stocks sold off hard</strong> and traders stayed nervous before next week's <strong>Fed rate meeting</strong>." },
    VOO:     { date: "Dec 4 Close", why: "Dipped right alongside the S&P 500 as <strong>Big Tech & chip giants</strong> dragged down the index before the Dec 8–9 Fed meeting." },
    QQQM:    { date: "Dec 4 Close", why: "Fell harder than VOO because <strong>tech & semiconductor stocks</strong> make up over half of Nasdaq-100." },
    SCHD:    { date: "Dec 4 Close", why: "<strong>Stayed green while tech fell!</strong> Nervous investors moved into calm, cash-rich dividend stocks for safety." },
    SMH:     { date: "Dec 4 Close", why: "Dropped sharply after reports of <strong>slower OpenAI Q4 revenue</strong> and <strong>Nvidia's 10-Q filing delay</strong> spooked chip buyers." },
    NVDA:    { date: "Dec 4 Close", why: "Sold off on <strong>delayed 10-Q paperwork</strong> plus U.S.–China chip export hearings — traders hate surprise uncertainty." },
    AVGO:    { date: "Dec 4 Close", why: "Pulled back with the whole AI chip group on worries that big AI labs could slow spending pace." },
    AMD:     { date: "Dec 4 Close", why: "Dropped alongside Nvidia & Broadcom as traders trimmed chip stocks ahead of next week's Fed meeting." },
    "BRK-B": { date: "Dec 4 Close", why: "<strong>Calm defensive day</strong> — no bad company news; Buffett's cash-rich fortress barely flinched during tech selling." },
    GE:      { date: "Dec 4 Close", why: "Moved gently with broader industrial stocks — <strong>no company trouble</strong>, long-term jet-engine demand stays steady." },
    CEG:     { date: "Dec 4 Close", why: "Wobbled alongside AI infrastructure names since investors link nuclear power demand closely to AI data centers." },
    PLTR:    { date: "Dec 4 Close", why: "Pulled back mildly with software & AI peers — normal breathing after a massive run-up." },
    TSLA:    { date: "Dec 4 Close", why: "Dipped with high-valuation growth stocks as higher Treasury yields (~5%) pressured pricey tech names." },
    GOOGL:   { date: "Dec 4 Close", why: "Slid gently with Big Tech — no major company shock, mostly broad tech profit-taking." },
    IONQ:    { date: "Dec 4 Close", why: "<strong>Dropped hard (-10%+)</strong> — whenever traders get scared about high rates, speculative unprofitable stocks get sold first." },
    BND:     { date: "Dec 4 Close", why: "Quiet bond day — ticking slightly as 10-year Treasury yields hovered near 5% ahead of the Fed." },
    SGOV:    { date: "Dec 4 Close", why: "<strong>Steady as a rock!</strong> Short-term U.S. Treasuries barely budge while quietly earning ~4%+ interest." }
  },

  // Prominent, unmistakable asset-type & mixed-role stamp for EVERY single ticker (60 total)
  roleStamps: {
    // 30 ETFs
    VOO:  { label: "🏛️ Foundation (S&P 500)", cls: "role-foundation" },
    VTI:  { label: "🏛️ Foundation (Total U.S. Market)", cls: "role-foundation" },
    VXUS: { label: "🏛️+💰 Mixed: Foundation + Dividend (Intl)", cls: "role-mixed" },
    RSP:  { label: "🏛️ Foundation (Equal-Weight S&P 500)", cls: "role-foundation" },
    AVUV: { label: "🏛️ Foundation (Small-Cap Value)", cls: "role-foundation" },
    QQQM: { label: "🚀 Growth (Nasdaq-100)", cls: "role-growth" },
    SCHG: { label: "🚀 Growth (Large-Cap Growth)", cls: "role-growth" },
    VUG:  { label: "🚀 Growth (Vanguard Growth)", cls: "role-growth" },
    SPMO: { label: "🚀 Growth (Momentum Factor)", cls: "role-growth" },
    SCHD: { label: "💰 Dividend Base (Quality Value)", cls: "role-dividend" },
    VIG:  { label: "🏛️+💰 Mixed: Foundation + Dividend Growth", cls: "role-mixed" },
    FDVV: { label: "🚀+💰 Mixed: Growth + Dividend", cls: "role-mixed" },
    VYM:  { label: "💰 Dividend Base (Broad Value)", cls: "role-dividend" },
    JEPI: { label: "💸 Income (Covered-Call Options)", cls: "role-income" },
    SGOV: { label: "🏦 Short-Term U.S. Treasury (Cash-Like)", cls: "role-bond" },
    BND:  { label: "📜 Total U.S. Bonds (Treasury + Corp)", cls: "role-bond" },
    GLDM: { label: "🪙 Gold / Safe Hedge", cls: "role-bond" },
    VNQ:  { label: "🏠+💰 Mixed: Real Estate (REIT) + Dividend", cls: "role-mixed" },
    SCHH: { label: "🏠+💰 Mixed: Real Estate (REIT) + Dividend", cls: "role-mixed" },
    XLV:  { label: "🛡️+💰 Mixed: Defensive Healthcare + Dividend", cls: "role-mixed" },
    XLU:  { label: "⚡+💰 Mixed: Utilities + Dividend", cls: "role-mixed" },
    XLI:  { label: "🏭+🚀 Mixed: Industrials + Growth", cls: "role-mixed" },
    SMH:  { label: "🚀 Sector Growth (Semiconductors)", cls: "role-growth" },
    NLR:  { label: "⚡+🚀 Sector Growth (Nuclear Energy)", cls: "role-growth" },
    CIBR: { label: "🛡️+🚀 Sector Growth (Cybersecurity)", cls: "role-growth" },
    PHO:  { label: "💧+🛡️ Mixed: Water Theme + Defensive", cls: "role-mixed" },
    QTUM: { label: "🚀 Thematic Growth (Quantum Basket)", cls: "role-growth" },
    WQTM: { label: "🎲 Niche Thematic (Low Liquidity Quantum)", cls: "role-spec" },
    DRAM: { label: "🎲 Concentrated Sector (Memory Chips)", cls: "role-spec" },
    TQQQ: { label: "🎲 High-Risk (3x Leveraged Trading)", cls: "role-spec" },
    // 30 Stocks
    "BRK-B": { label: "🏛️ Foundation + Defensive (Buffett Fortress)", cls: "role-foundation" },
    GOOGL: { label: "🏛️+🚀 Mixed: Core Foundation + Growth", cls: "role-mixed" },
    MSFT:  { label: "🏛️+🚀+💰 Mixed: Foundation + Growth + Div", cls: "role-mixed" },
    V:     { label: "🚀+💰 Mixed: Growth + Dividend", cls: "role-mixed" },
    COST:  { label: "🛡️+🚀 Mixed: Defensive + Growth", cls: "role-mixed" },
    WMT:   { label: "🛡️+💰 Mixed: Defensive + Dividend", cls: "role-mixed" },
    JNJ:   { label: "🛡️+💰 Mixed: Defensive + Dividend King", cls: "role-mixed" },
    NEE:   { label: "⚡+💰 Mixed: Clean Power + Dividend", cls: "role-mixed" },
    GE:    { label: "🏭+🚀 Mixed: Industrial + Growth", cls: "role-mixed" },
    AVGO:  { label: "🚀+💰 Mixed: AI Growth + Dividend", cls: "role-mixed" },
    ISRG:  { label: "🚀 Core Growth (Medical Robotics)", cls: "role-growth" },
    NFLX:  { label: "🚀 Core Growth (Streaming)", cls: "role-growth" },
    LLY:   { label: "🚀+💰 Mixed: Healthcare Growth + Div", cls: "role-mixed" },
    NVDA:  { label: "🚀 High-Growth Leader (AI Chips)", cls: "role-growth" },
    AMD:   { label: "🚀 Growth (Semiconductors)", cls: "role-growth" },
    PANW:  { label: "🚀 Growth (Cybersecurity)", cls: "role-growth" },
    CEG:   { label: "⚡+🚀 Mixed: Energy + Growth (Nuclear)", cls: "role-mixed" },
    MDLN:  { label: "🛡️ Defensive (Hospital Supplies)", cls: "role-defensive" },
    SOFI:  { label: "🚀 Growth (Digital Banking)", cls: "role-growth" },
    PLTR:  { label: "🚀 High-Growth / High-Valuation", cls: "role-growth" },
    TSLA:  { label: "🚀 High-Volatility Growth", cls: "role-growth" },
    APLD:  { label: "🎲 High-Risk / Speculative (AI Infra)", cls: "role-spec" },
    IREN:  { label: "🎲 High-Risk / Speculative (Crypto + AI)", cls: "role-spec" },
    NBIS:  { label: "🎲 High-Risk / Speculative (AI Cloud)", cls: "role-spec" },
    CRWV:  { label: "🎲 High-Risk / Speculative (Debt-Heavy)", cls: "role-spec" },
    IONQ:  { label: "🎲 High-Risk / Speculative (Quantum)", cls: "role-spec" },
    RGTI:  { label: "🎲 High-Risk / Speculative (Quantum)", cls: "role-spec" },
    QBTS:  { label: "🎲 High-Risk / Speculative (Quantum)", cls: "role-spec" },
    QUBT:  { label: "🎲 High-Risk / Speculative (Quantum)", cls: "role-spec" },
    BNGO:  { label: "🎲 Extreme Risk (Micro-Cap Burn)", cls: "role-spec" }
  },

  outsideBubble: [
    {
      symbol: "BRK-B",
      pill: "🏛️ Buffett Fortress",
      pillTone: "lilac",
      whyUnexpected: "Zero tech hype! Owns <strong>railroads, insurance, energy & $300B+ cash</strong> like a mini-ETF.",
      sticker: "./assets/stickers/sectors/broad_basket.png"
    },
    {
      symbol: "GE",
      pill: "✈️ Jet Engines",
      pillTone: "pink",
      whyUnexpected: "Powers <strong>3 of every 4 flights</strong> — 70%+ revenue is recurring maintenance parts.",
      sticker: "./assets/stickers/discovery/aerospace_jet.png"
    },
    {
      symbol: "V",
      pill: "💳 Payment Toll",
      pillTone: "gold",
      whyUnexpected: "<strong>52% profit margin</strong>, zero bad-loan risk — earns a tiny fee every swipe worldwide.",
      sticker: "./assets/stickers/discovery/payment_wings.png"
    },
    {
      symbol: "NEE",
      pill: "☀️ Power + Div",
      pillTone: "mint",
      whyUnexpected: "America's <strong>#1 electric utility + renewables builder</strong> paying ~3% growing dividend.",
      sticker: "./assets/stickers/discovery/solar_bear.png"
    },
    {
      symbol: "PHO",
      pill: "💧 Clean Water",
      pillTone: "sky",
      whyUnexpected: "Pipes, pumps & purification — <strong>zero hype</strong>, steady demand for decades.",
      sticker: "./assets/stickers/discovery/water_drop.png"
    },
    {
      symbol: "BND",
      pill: "📜 Total Bonds",
      pillTone: "gold",
      whyUnexpected: "11,000+ U.S. government & top corporate bonds for <strong>0.03% fee</strong> — classic shock absorber.",
      sticker: "./assets/stickers/sectors/gold_bars.png"
    }
  ],

  youtubers: [
    {
      id: "profg",
      name: "Professor G",
      channel: "Investing Simplified",
      tag: "Your #1 Favorite · 3-Fund Steady",
      sticker: "./assets/stickers/mascots/girl_magnifier.png",
      style: "Makes investing simple with his Foundation + Growth + Dividend 3-fund style. Clear, direct, zero get-rich-quick hype — lately talking about smart ways to evaluate beaten-down AI leaders.",
      latestTheme: "Dec Focus: Don't chase speculative tiny AI names on a dip. Keep VOO/SCHD/QQQM as your anchor, and if exploring AI pullbacks, stick to profitable giants (NVDA, AVGO, GOOGL).",
      dataCheck: "Data Cross-Check: Spot on for your setup! Including your 401(k), your Broad base is already strong (57%), while Dividend sits below your 20% target. Also remember your SMH + QQQM already hold big chunks of chip leaders.",
      tickers: ["VOO", "QQQM", "SCHD", "SMH", "AVGO"]
    },
    {
      id: "carlson",
      name: "Joseph Carlson",
      channel: "The Joseph Carlson Show",
      tag: "Best for Quality Individual Stocks",
      sticker: "./assets/stickers/mascots/bear_desk.png",
      style: "Super calm, transparent, zero clickbait. Focuses on world-class 'compounders' with strong Free Cash Flow, wide moats, and honest valuation math — explains financial statements like chatting over coffee.",
      latestTheme: "Recent Focus: Breaking down real earnings power of Big Tech (GOOGL, MSFT, NFLX) and toll-booth compounders (COST, V) instead of paying sky-high prices for unprofitable hype.",
      dataCheck: "Data Cross-Check: Perfect match for your 50% individual-stock side! By his rules, GOOGL, ISRG, NFLX, MSFT, and V pass with flying colors, while BNGO, IONQ, and RGTI are pure speculation.",
      tickers: ["GOOGL", "MSFT", "NFLX", "COST", "V"]
    },
    {
      id: "dividendology",
      name: "Dividendology",
      channel: "Dividendology",
      tag: "Dividend ETF & Trap Detector",
      sticker: "./assets/stickers/mascots/cat_dividends.png",
      style: "Clean visuals and clear side-by-side math comparing SCHD, VIG, VYM, FDVV, and JEPI. Teaches you how to spot a Dividend Trap in 60 seconds.",
      latestTheme: "Recent Focus: SCHD year-end payout check + why a 3.4% dividend that grows every year beats a 7%–9% options-income ETF over 10+ years.",
      dataCheck: "Data Cross-Check: Directly answers your JEPI vs. SCHD question! Putting Roth cash ($4,000) into SCHD or VIG grows tax-free without JEPI's upside cap.",
      tickers: ["SCHD", "VIG", "FDVV", "VYM", "JEPI"]
    },
    {
      id: "plainbagel",
      name: "The Plain Bagel",
      channel: "Richard Coffin, CFA",
      tag: "Licensed CFA · Anti-Hype Voice",
      sticker: "./assets/stickers/mascots/cat_detective.png",
      style: "A real licensed CFA who gently debunks social media stock myths, explains macro news clearly, and keeps you calm during market swings.",
      latestTheme: "Recent Focus: Why 3x leveraged ETFs (like TQQQ) quietly lose money in choppy sideways markets, and why diversification beats guessing the next hot sector.",
      dataCheck: "Data Cross-Check: Great match for your curiosity about TQQQ — learn how leveraged decay works, then stick to 1x QQQM for real long-term money!",
      tickers: ["TQQQ", "VOO", "RSP", "GLDM", "SGOV"]
    },
    {
      id: "feroldi",
      name: "Brian Feroldi",
      channel: "Brian Feroldi",
      tag: "Visual Financial Statements Coach",
      sticker: "./assets/stickers/mascots/shiba_uptrend.png",
      style: "A visual learner's dream! Uses colorful checklists and diagrams to explain Balance Sheets, Income Statements, Cash Flow, and company moats without confusing math.",
      latestTheme: "Recent Focus: The simple Business Quality Checklist — more cash than debt, positive Free Cash Flow, high profit margins, and no single-customer dependency.",
      dataCheck: "Data Cross-Check: Run his checklist on your watchlist: ISRG (zero debt + 28% net margin) scores an A+, while CRWV and APLD raise red flags on debt and cash burn.",
      tickers: ["ISRG", "MSFT", "LLY", "JNJ", "AVGO"]
    }
  ],

  comparePresets: [
    {
      id: "voo-rsp",
      label: "VOO vs. RSP (Cap-Weight vs. Equal-Weight)",
      tickers: ["VOO", "RSP"],
      verdict: "Both hold the EXACT same 500 U.S. companies — the only difference is who gets the biggest seat! In VOO, the top 10 tech giants take ~38% of your money (faster in tech booms, bumpier in tech dips). RSP gives every single one of the 500 companies an equal 0.2% seat and auto-rebalances every quarter, though its fee is higher (0.20% vs. 0.03%).",
      winnerA: "Pick VOO if you want the lowest possible fee ($0.30 per $1,000/yr) and want to ride the biggest winners automatically.",
      winnerB: "Pick RSP (as a sidekick) if you already hold lots of tech (QQQM / SMH / tech stocks) and want new money spread across the other 490 companies."
    },
    {
      id: "schd-jepi-vig",
      label: "SCHD vs. JEPI vs. VIG (Dividend 3-Way)",
      tickers: ["SCHD", "JEPI", "VIG"],
      verdict: "These three look similar on the surface, but do totally different jobs! SCHD picks rock-solid value companies paying ~3.4% today with strong cash flow. VIG picks blue-chips that raised dividends for 10+ straight years (smaller ~1.7% yield today, faster price growth). JEPI sells options to pay ~7% monthly cash, but caps big upside gains.",
      winnerA: "Still building wealth for retirement: SCHD (steady income + value) or VIG (steady growth + rising payouts) win long-term.",
      winnerB: "Only for people needing monthly paycheck cash right now: JEPI (and best held inside an IRA to avoid higher ordinary-income taxes)."
    },
    {
      id: "qqqm-schg-smh",
      label: "QQQM vs. SCHG vs. SMH (Growth Overlap Check)",
      tickers: ["QQQM", "SCHG", "SMH"],
      verdict: "Watch out for hidden overlap! QQQM and SCHG share ~65%+ of the exact same giant tech names (Apple, Microsoft, Nvidia, Broadcom, Google), so owning both barely adds diversification. SMH is a concentrated chip basket (Top 10 = 73%!) — super powerful in AI booms, super bumpy in pullbacks.",
      winnerA: "Pick just ONE of QQQM or SCHG as your Growth core (SCHG has an ultra-low 0.04% fee; QQQM tracks the famous Nasdaq-100).",
      winnerB: "Keep SMH as a small 'spice' position (e.g., 5% or less of total assets), never a main course."
    },
    {
      id: "ionq-qtum-nvda",
      label: "IONQ vs. QTUM vs. NVDA (Quantum & AI Safety)",
      tickers: ["IONQ", "QTUM", "NVDA"],
      verdict: "Huge safety gap between these three! NVDA is already printing massive real profits (so pullbacks have real earnings underneath). QTUM spreads your bet across 70+ quantum & AI-computing companies so one failure can't wipe you out. IONQ is a pure quantum moonshot still burning cash — huge upside dream, huge drop risk.",
      winnerA: "For steady 10-year AI/computing exposure: NVDA (or SMH) is proven; for quantum curiosity, basket QTUM lets you sleep much better than single-stock IONQ.",
      winnerB: "Only touch single quantum stocks like IONQ with tiny 'fun money' (1%–2%) you wouldn't mind seeing cut in half."
    },
    {
      id: "googl-isrg-nflx-pltr",
      label: "GOOGL vs. ISRG vs. NFLX vs. PLTR (Your Core Stocks)",
      tickers: ["GOOGL", "ISRG", "NFLX", "PLTR"],
      verdict: "Putting your biggest stock names side by side makes valuation risk crystal clear: GOOGL offers the friendliest price tag with giant cash flow. ISRG and NFLX have near-30% profit margins and wide moats, though priced for quality. PLTR is growing fast with zero debt, but trades above 100x earnings AND already makes up 47.7% of your Individual account!",
      winnerA: "Best balance of quality + reasonable price: GOOGL. Best non-tech moat: ISRG.",
      winnerB: "Biggest concentration watch item: PLTR — celebrate the gains, pause new buys, and check tax lots before any trim."
    }
  ],

  // 48 Tickers (24 ETFs + 24 Stocks) — 100% of Mandy's existing tickers + 10 fresh steady picks
  universe: [
    // ======================== 24 ETFs ========================
    {
      symbol: "VOO", type: "ETF", name: "Vanguard S&P 500 ETF", role: "Foundation",
      tags: ["foundation", "broad", "owned"], owned: true, accounts: ["Trad IRA", "Roth IRA"], freshPick: false,
      sticker: "./assets/stickers/sectors/broad_basket.png",
      expenseRatio: 0.03, yieldPct: 1.18, holdingsCount: 504, top10Pct: 38.4, aum: "$600B+", pe: 26.5, fcfNote: "Top 500 U.S. profitable leaders", currentRatio: null,
      verdictBadge: "Core Anchor", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "The #1 steady U.S. foundation ETF loved by Professor G — 500 giant companies for just $0.30 per $1,000 a year.",
      plainStory: "Buying one share of VOO makes you a tiny owner of America's 500 largest companies (Apple, Microsoft, Nvidia, Costco, J&J, and more). Its fee is almost zero (0.03%). The only catch: the top 10 tech giants make up ~38% of the basket, so tech dips make VOO wobble — yet over 10+ years, it remains the ultimate steady base.",
      caseA: "You want simple, automatic wealth compounding without stressing over single-company news: steady adding on pullbacks works great.",
      caseB: "You worry big tech is too heavy inside VOO: keep VOO, and simply balance new money with SCHD, RSP, or VXUS.",
      forYou: "Already a core anchor in your Trad IRA & Roth IRA! Indirectly gives you ~2% Broadcom (AVGO) and ~7% Nvidia (NVDA)."
    },
    {
      symbol: "VTI", type: "ETF", name: "Vanguard Total Stock Market ETF", role: "Foundation",
      tags: ["foundation", "broad", "owned"], owned: true, accounts: ["Roth IRA"], freshPick: false,
      sticker: "./assets/stickers/sectors/broad_basket.png",
      expenseRatio: 0.03, yieldPct: 1.15, holdingsCount: 3511, top10Pct: 33.7, aum: "$470B+", pe: 25.8, fcfNote: "All U.S. large, mid & small caps", currentRatio: null,
      verdictBadge: "Core Anchor", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "Owns the ENTIRE U.S. stock market (3,500+ companies) for 0.03% — basically VOO's twin sibling.",
      plainStory: "VTI adds 3,000 smaller U.S. companies on top of VOO's 500 giants. Because giants are so huge, VOO and VTI still move ~99% identically and overlap by ~87%! Same tiny $0.30-per-$1,000 annual fee.",
      caseA: "You want one simple ticket that covers big, medium, and small U.S. companies: pick either VTI or VOO as your main base.",
      caseB: "You think owning BOTH VOO and VTI doubles your diversification: they're twins — just count them together in your 45% Broad bucket.",
      forYou: "In your Dec review, putting $4,000 Roth cash into VTI was the top Broad option for the 3-account view (vs. SCHD for the 4-account view)."
    },
    {
      symbol: "VXUS", type: "ETF", name: "Vanguard Total International Stock ETF", role: "Foundation",
      tags: ["foundation", "broad", "international", "owned"], owned: true, accounts: ["Trad IRA"], freshPick: false,
      sticker: "./assets/stickers/sectors/broad_basket.png",
      expenseRatio: 0.05, yieldPct: 2.85, holdingsCount: 8500, top10Pct: 10.2, aum: "$150B+", pe: 15.8, fcfNote: "8,500 companies outside the U.S.", currentRatio: null,
      verdictBadge: "Core Anchor", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "One cheap basket (0.05%) of 8,500 global companies outside the U.S. — Europe, Japan, TSMC, and more.",
      plainStory: "Your old Google Sheet mislabeled VXUS as 'High-risk thematic' — totally unfair! It's actually one of the broadest, cheapest (0.05% = $0.50 per $1,000), most diversified ETFs on earth. Top 10 holdings are only 10%, valuation is cheaper (~16x P/E), and it pays nearly 3% dividends.",
      caseA: "You want insurance in case international stocks beat the U.S. over the next 10 years: keeping 10%–20% in VXUS is super smart.",
      caseB: "You get impatient when U.S. tech outruns it: remember it's your global seatbelt, not your race car.",
      forYou: "Lives neatly in your Trad IRA, where its ~2.85% dividend grows tax-deferred without yearly dividend taxes."
    },
    {
      symbol: "RSP", type: "ETF", name: "Invesco S&P 500 Equal Weight ETF", role: "Foundation",
      tags: ["foundation", "broad", "equal-weight", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/sectors/equal_weight.png",
      expenseRatio: 0.20, yieldPct: 1.55, holdingsCount: 503, top10Pct: 2.5, aum: "$75B+", pe: 20.4, fcfNote: "Every S&P 500 stock gets 0.2%", currentRatio: null,
      verdictBadge: "Fresh Pick · Anti-Concentration", verdictTone: "lilac", dipVerdict: "Fair / Steady",
      oneLiner: "Gives all 500 S&P companies the exact same 0.2% weight — the cure for 'too much Big Tech' anxiety.",
      plainStory: "You wanted to understand Equal-Weight vs. Cap-Weight: while VOO lets top tech giants dominate 38%, RSP resets every company to 0.2% each quarter — automatically trimming high-flyers and buying laggards! The trade-off: a higher 0.20% fee ($2 per $1,000 vs. VOO's $0.30).",
      caseA: "You already hold lots of tech (QQQM, SMH, PLTR, TSLA) and want broad S&P 500 exposure WITHOUT piling more into mega-cap tech: RSP shines.",
      caseB: "If the top 7 tech giants keep dominating for years: RSP will trail VOO, so it works best as a partner rather than a full replacement.",
      forYou: "✨ Fresh Pick! A clean, beginner-friendly way to spread out from tech concentration."
    },
    {
      symbol: "QQQM", type: "ETF", name: "Invesco NASDAQ 100 ETF", role: "Growth",
      tags: ["growth", "ai-semi", "owned"], owned: true, accounts: ["Roth IRA"], freshPick: false,
      sticker: "./assets/stickers/sectors/ai_city.png",
      expenseRatio: 0.15, yieldPct: 0.55, holdingsCount: 101, top10Pct: 50.5, aum: "$45B+", pe: 33.0, fcfNote: "Top 100 Nasdaq innovators", currentRatio: null,
      verdictBadge: "Quality Dip Watch", verdictTone: "lilac", dipVerdict: "Quality Dip",
      oneLiner: "The cheaper, long-term sibling of famous QQQ — Professor G's go-to Growth engine.",
      plainStory: "QQQM owns the exact same 100 innovative Nasdaq giants as QQQ (Microsoft, Apple, Nvidia, Broadcom ~5%, Google, Costco) for a lower fee (0.15% vs. 0.20%). Because the top 10 make up ~50%, tech corrections sting more — which is also why pullbacks offer better long-term entry points.",
      caseA: "You believe in 10-year tech & AI earnings growth and can stomach 15%–25% dips: holding QQQM inside Roth IRA lets big gains grow tax-free.",
      caseB: "Don't treat it as a safe bond: keep it sized inside your 20% Growth ETF bucket.",
      forYou: "Already in your Roth IRA! Answers your Broadcom question: QQQM already gives you ~5% indirect AVGO exposure."
    },
    {
      symbol: "SCHG", type: "ETF", name: "Schwab U.S. Large-Cap Growth ETF", role: "Growth",
      tags: ["growth"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/ai_city.png",
      expenseRatio: 0.04, yieldPct: 0.40, holdingsCount: 200, top10Pct: 57.5, aum: "$40B+", pe: 34.5, fcfNote: "200 U.S. large growth leaders", currentRatio: null,
      verdictBadge: "Quality Growth", verdictTone: "mint", dipVerdict: "Quality Dip",
      oneLiner: "Ultra-cheap (0.04% fee!) growth ETF — QQQM's closest rival, with non-Nasdaq stars like Eli Lilly & Visa.",
      plainStory: "SCHG costs just $0.40 per $1,000 a year (nearly 4x cheaper than QQQM) and includes ~200 growth leaders beyond Nasdaq. However, its top 10 tech giants still make up 57.5%, creating heavy overlap with QQQM.",
      caseA: "If you didn't already own QQQM and wanted the cheapest possible growth core: SCHG is terrific.",
      caseB: "Since you already own QQQM: no need to hold both — they do the same job (~65%+ overlap).",
      forYou: "Great for side-by-side comparison with QQQM, no need to duplicate."
    },
    {
      symbol: "VUG", type: "ETF", name: "Vanguard Growth ETF", role: "Growth",
      tags: ["growth"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/ai_city.png",
      expenseRatio: 0.04, yieldPct: 0.42, holdingsCount: 165, top10Pct: 62.0, aum: "$280B+", pe: 35.0, fcfNote: "Vanguard flagship growth ETF", currentRatio: null,
      verdictBadge: "Quality Growth", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "Vanguard's ultra-cheap (0.04%) growth giant, but very top-heavy with 62% in its top 10 stocks.",
      plainStory: "Tiny spread, huge size ($280B+), dirt-cheap fee. The catch is concentration: more than 60 cents of every dollar goes to just 10 mega-cap stocks.",
      caseA: "Simple growth choice for Vanguard loyalists who don't own QQQM or SCHG.",
      caseB: "You already have QQQM + GOOGL + TSLA, so VUG would just repeat the exact same bet.",
      forYou: "Keep for comparison only; QQQM already fills this seat."
    },
    {
      symbol: "SCHD", type: "ETF", name: "Schwab U.S. Dividend Equity ETF", role: "Dividend",
      tags: ["dividend", "owned"], owned: true, accounts: ["Trad IRA"], freshPick: false,
      sticker: "./assets/stickers/sectors/dividend_piggy.png",
      expenseRatio: 0.06, yieldPct: 3.45, holdingsCount: 103, top10Pct: 41.5, aum: "$70B+", pe: 16.2, fcfNote: "100 cash-rich dividend growers", currentRatio: null,
      verdictBadge: "Safe Dividend", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "The gold-standard Dividend ETF (Professor G + Dividendology favorite) with a built-in Dividend Trap filter.",
      plainStory: "SCHD only allows companies with 10+ straight years of dividends AND top scores in cash flow, profitability, and dividend growth — for a tiny 0.06% fee ($0.60 per $1,000). Because it avoids pricey tech bubbles, it stayed super calm during autumn's tech sell-off!",
      caseA: "You want a steady shock-absorber that pays ~3.4% cash AND raises its payout over time: SCHD is hard to beat.",
      caseB: "In roaring tech bull markets, SCHD feels slow like a turtle — that's its job! It protects you when tech stumbles.",
      forYou: "In your Trad IRA (28.3%); in your 4-account view (with 401k), Dividend is still under 20% — putting Roth $4,000 cash into SCHD is a super clean fit!"
    },
    {
      symbol: "VIG", type: "ETF", name: "Vanguard Dividend Appreciation ETF", role: "Dividend",
      tags: ["dividend", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/sectors/dividend_piggy.png",
      expenseRatio: 0.06, yieldPct: 1.72, holdingsCount: 337, top10Pct: 31.8, aum: "$100B+", pe: 23.5, fcfNote: "10+ yr dividend raisers (quality)", currentRatio: null,
      verdictBadge: "Fresh Pick · Quality Growth + Div", verdictTone: "lilac", dipVerdict: "Fair / Steady",
      oneLiner: "Doesn't chase the highest yield today — instead buys 337 elite blue-chips (MSFT, AVGO, V, JNJ) that raise payouts 10+ years straight.",
      plainStory: "VIG is SCHD's smoother, slightly growthier cousin! It intentionally throws out the highest-yielding 25% of stocks to dodge Dividend Traps automatically. Smaller yield today (~1.7% vs. SCHD's 3.4%), but broader holdings (337 stocks) and stronger price growth over time.",
      caseA: "You want something steadier than QQQM yet faster-growing than traditional value: VIG sits right in the sweet spot.",
      caseB: "You want higher cash dividends today (>3%): SCHD gives you nearly double the upfront cash.",
      forYou: "✨ Fresh Pick! Compare VIG vs. SCHD vs. JEPI in the Compare tab — it's an eye-opener."
    },
    {
      symbol: "FDVV", type: "ETF", name: "Fidelity High Dividend ETF", role: "Dividend",
      tags: ["dividend"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/dividend_piggy.png",
      expenseRatio: 0.15, yieldPct: 2.95, holdingsCount: 108, top10Pct: 33.0, aum: "$5B+", pe: 18.5, fcfNote: "High dividend with a splash of tech", currentRatio: null,
      verdictBadge: "Safe Dividend", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "A 'hybrid' dividend ETF (~3% yield) that mixes dividend stocks with big tech payers like Apple & Microsoft.",
      plainStory: "FDVV beat many pure-value dividend funds over the past 5 years because it includes tech giants that pay small dividends. The trade-off: a slightly higher fee (0.15% vs. SCHD's 0.06%) and slightly bigger dips when tech sells off.",
      caseA: "You want ~3% yield without completely giving up big tech participation.",
      caseB: "Since you already hold lots of tech, SCHD gives cleaner separation from your tech stocks.",
      forYou: "Great side-by-side comparison partner for SCHD."
    },
    {
      symbol: "VYM", type: "ETF", name: "Vanguard High Dividend Yield ETF", role: "Dividend",
      tags: ["dividend"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/dividend_piggy.png",
      expenseRatio: 0.06, yieldPct: 2.65, holdingsCount: 550, top10Pct: 27.5, aum: "$75B+", pe: 18.0, fcfNote: "550 broad high-yield value stocks", currentRatio: null,
      verdictBadge: "Safe Dividend", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "Ultra-diversified basket of 550 dividend-paying U.S. companies for 0.06% — almost zero single-stock risk.",
      plainStory: "VYM spreads across 550 value companies (Top 10 only 27.5%), making it super calm. Its quality filter is looser than SCHD's and its yield (~2.65%) is slightly lower.",
      caseA: "You want maximum spread across hundreds of traditional value dividend payers.",
      caseB: "You already own SCHD — holding both mostly duplicates your Dividend bucket.",
      forYou: "Good reference benchmark alongside SCHD."
    },
    {
      symbol: "JEPI", type: "ETF", name: "JPMorgan Equity Premium Income ETF", role: "Income / Specialty",
      tags: ["dividend", "income", "curious"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/mascots/cat_dividends.png",
      expenseRatio: 0.35, yieldPct: 7.40, holdingsCount: 130, top10Pct: 16.5, aum: "$38B+", pe: 19.0, fcfNote: "Defensive stocks + covered-call options", currentRatio: null,
      verdictBadge: "Caution: Upside Cap", verdictTone: "amber", dipVerdict: "Fair / Steady",
      oneLiner: "Pays ~7%+ monthly cash using options — great for retirees needing bills paid today, but caps big market rallies.",
      plainStory: "You wanted to learn about JEPI: it buys calm stocks and sells call options to generate fat monthly cash. During autumn's tech drop it cushioned losses nicely! The catch: when markets soar, JEPI gets left behind, its fee is 0.35%, and its payouts are mostly taxed at higher ordinary income rates.",
      caseA: "You need steady monthly cash right now to spend AND hold it inside a tax-sheltered IRA: JEPI does its job well.",
      caseB: "You are still growing wealth for 10+ years: SCHD, VIG, or VOO typically build a bigger nest egg over time.",
      forYou: "Super valuable concept to understand! If you ever try it, keep it in an IRA — never taxable Individual."
    },
    {
      symbol: "SPMO", type: "ETF", name: "Invesco S&P 500 Momentum ETF", role: "Growth",
      tags: ["growth", "owned"], owned: true, accounts: ["Roth IRA"], freshPick: false,
      sticker: "./assets/stickers/mascots/shiba_uptrend.png",
      expenseRatio: 0.13, yieldPct: 0.75, holdingsCount: 100, top10Pct: 51.0, aum: "$6B+", pe: 28.0, fcfNote: "Top 100 momentum S&P 500 stocks", currentRatio: null,
      verdictBadge: "Factor Star", verdictTone: "mint", dipVerdict: "Quality Dip",
      oneLiner: "Automatically picks the 100 strongest-trending S&P 500 companies twice a year — adapts if leadership shifts!",
      plainStory: "Instead of betting only on tech forever, SPMO rotates every 6 months into whichever 100 S&P 500 companies have the strongest steady momentum (for a very fair 0.13% fee). If healthcare or industrials take over next year, SPMO automatically follows the winners.",
      caseA: "You want a smart, rules-based Growth booster that adapts to new 10-year trends automatically.",
      caseB: "During sudden sharp market reversals, momentum winners can drop fast — balance it with VOO and SCHD.",
      forYou: "Already working nicely inside your Roth IRA Growth bucket!"
    },
    {
      symbol: "SMH", type: "ETF", name: "VanEck Semiconductor ETF", role: "AI & Semi",
      tags: ["ai-semi", "growth", "dip", "owned"], owned: true, accounts: ["Roth IRA"], freshPick: false,
      sticker: "./assets/stickers/sectors/semiconductor_bear.png",
      expenseRatio: 0.35, yieldPct: 0.45, holdingsCount: 26, top10Pct: 73.2, aum: "$25B+", pe: 36.0, fcfNote: "Top 25 global chip makers", currentRatio: null,
      verdictBadge: "Quality Dip Watch", verdictTone: "lilac", dipVerdict: "Quality Dip",
      oneLiner: "The 'picks and shovels' chip basket of the AI era (NVDA + TSM + AVGO lead the pack) — sharp Dec pullback puts it on watch.",
      plainStory: "Whichever AI lab wins, they all need chips! SMH bundles the 25 strongest global semiconductor leaders. The risk is concentration: the top 10 stocks are 73% of the fund, and chips swing wildly in cycles (as early Dec's sharp sell-off reminded everyone).",
      caseA: "You want 10-year AI chip exposure without betting on just one single chip company: SMH on big pullbacks is cleaner than stock-picking.",
      caseB: "Because you already own QQQM, PLTR, and APLD, keep SMH sized modestly (around 5% or less of total assets).",
      forYou: "Already in your Roth IRA! Answers your AVGO question: SMH holds a big ~10%+ slice of Broadcom (AVGO) already."
    },
    {
      symbol: "GLDM", type: "ETF", name: "SPDR Gold MiniShares Trust", role: "Defensive / Safe",
      tags: ["defensive", "gold", "owned"], owned: true, accounts: ["Individual"], freshPick: false,
      sticker: "./assets/stickers/sectors/gold_bars.png",
      expenseRatio: 0.10, yieldPct: 0.0, holdingsCount: 1, top10Pct: 100.0, aum: "$12B+", pe: null, fcfNote: "Physical gold · No dividends", currentRatio: null,
      verdictBadge: "Safe Hedge", verdictTone: "gold", dipVerdict: "Fair / Steady",
      oneLiner: "One of the cheapest physical gold ETFs (0.10% fee) — your calm umbrella when stocks panic or inflation stays sticky.",
      plainStory: "Gold doesn't earn profits or pay dividends, so it's not meant to replace stocks. Its superpower is zigging when stocks zag (notice it rose on the exact day chip stocks tumbled!).",
      caseA: "Holding a small 3%–5% slice as portfolio insurance against inflation and geopolitical shocks: GLDM does it cheaply.",
      caseB: "Putting too much into gold drags down 10-year compounding compared to productive businesses.",
      forYou: "Currently ~2.7% of your Individual account — a very healthy, sensible hedge size."
    },
    {
      symbol: "SGOV", type: "ETF", name: "iShares 0-3 Month Treasury Bond ETF", role: "Defensive / Safe",
      tags: ["defensive", "owned"], owned: true, accounts: ["Joint Account"], freshPick: false,
      sticker: "./assets/stickers/sectors/gold_bars.png",
      expenseRatio: 0.09, yieldPct: 4.10, holdingsCount: 25, top10Pct: 65.0, aum: "$40B+", pe: null, fcfNote: "Ultra-safe U.S. T-Bills · Cash-like", currentRatio: null,
      verdictBadge: "Cash Reserve", verdictTone: "sky", dipVerdict: "Fair / Steady",
      oneLiner: "Your super-safe, cash-like Treasury parking spot with your husband — almost zero price swing while earning ~4%+ monthly interest.",
      plainStory: "SGOV holds U.S. government Treasury bills maturing in 0–3 months. Its chart looks like tiny saw-teeth around $100 (rising a few pennies each day, then paying out monthly interest). Bonus: U.S. Treasury interest is usually exempt from state income tax!",
      caseA: "Perfect home for household cash reserves, emergency funds, or 'dry powder' waiting for great opportunities.",
      caseB: "If the Fed cuts rates sharply in future years, its yield will come down with rates.",
      forYou: "Holds nearly all of your Joint Reserve account — shown separately as Household Reserves in Data Lab."
    },
    {
      symbol: "VNQ", type: "ETF", name: "Vanguard Real Estate ETF", role: "Defensive / Safe",
      tags: ["dividend", "defensive", "owned"], owned: true, accounts: ["Trad IRA"], freshPick: false,
      sticker: "./assets/stickers/sectors/broad_basket.png",
      expenseRatio: 0.13, yieldPct: 3.75, holdingsCount: 158, top10Pct: 50.5, aum: "$35B+", pe: 34.0, fcfNote: "Data center, warehouse & retail REITs", currentRatio: null,
      verdictBadge: "Rate-Sensitive", verdictTone: "amber", dipVerdict: "Wait / Expensive",
      oneLiner: "Lets you be a landlord across 158 real-estate companies (including data centers), but struggles whenever interest rates stay near 5%.",
      plainStory: "Real estate companies borrow heavily to buy buildings. With 10-year Treasury yields around 5% and the Fed still firm, VNQ's price has been stuck in mud for years, relying on its ~3.75% dividend.",
      caseA: "You specifically want real estate in your retirement mix and hold it in Trad IRA (avoiding ordinary-income tax on REIT dividends): hold patiently.",
      caseB: "If you don't care about owning real estate long-term: rotating VNQ → SCHD inside Trad IRA has ZERO immediate tax bill! Test it in Data Lab.",
      forYou: "Currently 9.4% of your Trad IRA — flagged in your Dec review as a clean candidate to revisit."
    },
    {
      symbol: "SCHH", type: "ETF", name: "Schwab U.S. REIT ETF", role: "Defensive / Safe",
      tags: ["dividend", "defensive"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/broad_basket.png",
      expenseRatio: 0.07, yieldPct: 3.35, holdingsCount: 120, top10Pct: 49.5, aum: "$7.5B+", pe: 33.0, fcfNote: "Low-cost U.S. REIT basket", currentRatio: null,
      verdictBadge: "Rate-Sensitive", verdictTone: "amber", dipVerdict: "Wait / Expensive",
      oneLiner: "A cheaper twin to VNQ (0.07% fee), facing the exact same high-interest-rate headwind.",
      plainStory: "SCHH cuts the management fee almost in half compared to VNQ, but still moves right alongside interest rates.",
      caseA: "Slightly cheaper choice ONLY if you definitely want a REIT ETF.",
      caseB: "You already own VNQ and are unsure about keeping real estate — no reason to add SCHH.",
      forYou: "Kept for comparison against VNQ."
    },
    {
      symbol: "QTUM", type: "ETF", name: "Defiance Quantum ETF", role: "Quantum",
      tags: ["quantum", "ai-semi", "dip"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/quantum_cat.png",
      expenseRatio: 0.40, yieldPct: 0.70, holdingsCount: 74, top10Pct: 22.0, aum: "$3.7B+", pe: 32.0, fcfNote: "Equal-weighted quantum + AI hardware", currentRatio: null,
      verdictBadge: "10Y Theme Basket", verdictTone: "lilac", dipVerdict: "Quality Dip",
      oneLiner: "The safest, most liquid way to explore the 10-year quantum computing wave — way calmer than betting on one quantum stock.",
      plainStory: "QTUM smartly spreads across 74 companies (Top 10 only 22%), blending tiny quantum startups (IONQ, RGTI, QBTS) with profitable computing & chip giants (IBM, Nvidia, TSMC). If one tiny quantum startup flops, the basket survives.",
      caseA: "You're curious about quantum computing over the next decade: QTUM beats gambling on a single unprofitable stock.",
      caseB: "0.40% fee is pricier than broad ETFs and quantum tech takes years to mature — keep any explore slice small (2%–5%).",
      forYou: "Strongest quantum option on your whole list compared to IONQ, RGTI, QBTS, QUBT, or tiny WQTM."
    },
    {
      symbol: "WQTM", type: "ETF", name: "WisdomTree Quantum Computing ETF", role: "Quantum",
      tags: ["quantum"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/quantum_cat.png",
      expenseRatio: 0.45, yieldPct: 0.20, holdingsCount: 47, top10Pct: 44.2, aum: "$80M", pe: null, fcfNote: "Small new fund · Thin trading volume", currentRatio: null,
      verdictBadge: "Caution: Low Liquidity", verdictTone: "amber", dipVerdict: "Wait / Expensive",
      oneLiner: "A newer, tiny (~$80M) quantum fund — thin daily volume means wider Bid-Ask Spread costs.",
      plainStory: "Great real-world example of the Bid-Ask Spread lesson you're studying! Because WQTM is tiny and trades sparsely, buying and selling costs extra friction, and its top 10 concentration (44%) is double QTUM's.",
      caseA: "Watchlist reference only.",
      caseB: "If you want a quantum ETF, QTUM is much bigger, cheaper (0.40% vs 0.45%), and far more liquid.",
      forYou: "Preserved from your old sheet — QTUM wins clearly on liquidity & diversification."
    },
    {
      symbol: "DRAM", type: "ETF", name: "Memory / Semiconductor Focused ETF", role: "AI & Semi",
      tags: ["ai-semi"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/semiconductor_bear.png",
      expenseRatio: 0.65, yieldPct: 0.0, holdingsCount: 18, top10Pct: 80.0, aum: "$9B", pe: 22.0, fcfNote: "Only 18 memory-chip stocks", currentRatio: null,
      verdictBadge: "High Concentration", verdictTone: "coral", dipVerdict: "Wait / Expensive",
      oneLiner: "Hyper-narrow bet on just 18 memory-chip stocks with a pricey 0.65% annual fee.",
      plainStory: "AI servers need tons of high-bandwidth memory, so memory chips boom hard — and bust hard! With just 18 holdings and a 0.65% fee ($6.50 per $1,000/yr), it's a bumpy niche ride.",
      caseA: "Only for advanced traders timing the memory-chip cycle.",
      caseB: "For steady AI chip exposure, SMH is broader, cheaper (0.35%), and already in your Roth IRA.",
      forYou: "Preserved for reference; your SMH already covers semiconductors cleanly."
    },
    {
      symbol: "TQQQ", type: "ETF", name: "ProShares UltraPro QQQ (3x Leveraged)", role: "Speculative",
      tags: ["curious", "speculative"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/indicators/vix_weather.png",
      expenseRatio: 0.84, yieldPct: 0.90, holdingsCount: 101, top10Pct: 50.5, aum: "$25B+", pe: 33.0, fcfNote: "3x daily leveraged derivatives", currentRatio: null,
      verdictBadge: "Danger: 3x Leverage", verdictTone: "coral", dipVerdict: "Falling Knife Risk",
      oneLiner: "A 3x rollercoaster of Nasdaq-100 — great to LEARN how leverage decay works, dangerous to hold long-term!",
      plainStory: "Simple $100 math shows the trap: if a normal ETF drops 10% ($100 → $90) then rises 10% ($90 → $99), you're down 1%. At 3x leverage, you drop 30% ($100 → $70) then rise 30% ($70 → $91) — you're down 9% even though the market barely moved! Plus a steep 0.84% fee.",
      caseA: "Amazing finance classroom example to understand why 3x leveraged ETFs are short-term trading tools, not retirement investments.",
      caseB: "Want Nasdaq-100 growth safely? Stick to 1x QQQM and sleep peacefully.",
      forYou: "You asked to learn about TQQQ — now you know the math! Keep it strictly in 'Study Only'."
    },
    {
      symbol: "AVUV", type: "ETF", name: "Avantis U.S. Small Cap Value ETF", role: "Foundation",
      tags: ["foundation", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/sectors/equal_weight.png",
      expenseRatio: 0.25, yieldPct: 1.85, holdingsCount: 750, top10Pct: 7.5, aum: "$16B+", pe: 12.8, fcfNote: "Profitable, cheap U.S. small caps", currentRatio: null,
      verdictBadge: "Fresh Pick · Zero Overlap", verdictTone: "lilac", dipVerdict: "Fair / Steady",
      oneLiner: "750 profitable, bargain-priced U.S. small companies (~13x P/E) with almost ZERO overlap with VOO or QQQM!",
      plainStory: "Unlike ordinary small-cap ETFs packed with money-losing companies, AVUV filters strictly for small U.S. businesses that actually make solid profits and trade cheaply. Top 10 holdings are only 7.5% — true diversification away from mega-cap tech.",
      caseA: "You want a genuine 10-year diversifier that doesn't repeat Apple, Nvidia, or Microsoft: AVUV is a fan favorite among evidence-based investors.",
      caseB: "Small-cap value can sit quiet for a couple of years before suddenly sprinting — needs 5–10 year patience.",
      forYou: "✨ Fresh Pick! Virtually 0% overlap with your current holdings — awesome long-term Roth IRA candidate."
    },
    {
      symbol: "XLV", type: "ETF", name: "Health Care Select Sector SPDR Fund", role: "Defensive / Safe",
      tags: ["defensive", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/sectors/healthcare_robot.png",
      expenseRatio: 0.09, yieldPct: 1.65, holdingsCount: 63, top10Pct: 55.0, aum: "$38B+", pe: 21.5, fcfNote: "63 top U.S. healthcare leaders", currentRatio: null,
      verdictBadge: "Fresh Pick · 10Y Aging Trend", verdictTone: "lilac", dipVerdict: "Fair / Steady",
      oneLiner: "Aging populations + medical breakthroughs are a rock-solid 10-year trend — people need healthcare in every economy.",
      plainStory: "For just 0.09% ($0.90 per $1,000/yr), XLV bundles Eli Lilly (LLY), Johnson & Johnson (JNJ), Intuitive Surgical (ISRG), and 60 other healthcare giants. Often holds steady when tech stocks sell off.",
      caseA: "You want a durable 10-year trend completely outside AI/semiconductors: XLV is cheap and defensive.",
      caseB: "Healthcare occasionally wobbles on Washington drug-pricing headlines, so a basket beats betting on one drug company.",
      forYou: "✨ Fresh Pick! Matches your existing interest in healthcare leaders like ISRG and MDLN."
    },
    {
      symbol: "XLU", type: "ETF", name: "Utilities Select Sector SPDR Fund", role: "Energy & Power",
      tags: ["energy-power", "dividend", "defensive", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/discovery/power_grid.png",
      shortTag: "⚡ Power Grid", shortHook: "<strong>AI data centers need power</strong> + ~3% steady dividend.",
      expenseRatio: 0.09, yieldPct: 2.95, holdingsCount: 31, top10Pct: 58.0, aum: "$18B+", pe: 20.0, fcfNote: "Top U.S. electric & power utilities", currentRatio: null,
      verdictBadge: "Fresh Pick · AI Power Grid", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "Powering every home AND every AI data center — cheap 0.09% fee with steady ~3% dividends.",
      plainStory: "Utilities used to be boring slow stocks, but giant AI data centers suddenly made electricity America's hottest bottleneck! XLU owns top electric companies (NextEra, Constellation, Southern) for just $0.90 per $1,000/yr.",
      caseA: "You want a calmer, dividend-paying way to ride the AI electricity boom without chip volatility.",
      caseB: "Utilities borrow money to build power plants, so super-high interest rates can slow them short-term.",
      forYou: "✨ Outside Your Bubble! Adds Energy/Power exposure you don't own directly today."
    },
    {
      symbol: "NLR", type: "ETF", name: "VanEck Uranium and Nuclear ETF", role: "Energy & Power",
      tags: ["energy-power", "growth", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/discovery/nuclear_power.png",
      shortTag: "🔋 Nuclear AI", shortHook: "<strong>24/7 clean nuclear power</strong> basket for AI hubs.",
      expenseRatio: 0.56, yieldPct: 1.40, holdingsCount: 28, top10Pct: 58.0, aum: "$1.2B+", pe: 26.0, fcfNote: "Nuclear utilities + uranium suppliers", currentRatio: null,
      verdictBadge: "Fresh Pick · Nuclear Theme", verdictTone: "lilac", dipVerdict: "Quality Dip",
      oneLiner: "Bundles nuclear power generators and uranium suppliers — the 24/7 clean energy Big Tech is signing deals for.",
      plainStory: "Solar and wind pause when clouds roll in, but AI data centers run 24/7! That's why Microsoft, Google, and Amazon are signing 20-year nuclear power deals. NLR spreads across ~28 nuclear names so you don't gamble on one mine.",
      caseA: "Exciting 10-year energy theme completely outside silicon chips — keep as a small 3%–5% satellite.",
      caseB: "0.56% fee is higher and uranium prices swing sharply — expect bumpier rides than XLU.",
      forYou: "✨ Outside Your Bubble! Directly taps the 'AI needs electricity' megatrend."
    },
    {
      symbol: "CIBR", type: "ETF", name: "First Trust NASDAQ Cybersecurity ETF", role: "Cyber & Water",
      tags: ["cyber-water", "growth", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/discovery/cyber_shield.png",
      shortTag: "🛡️ Cyber Shield", shortHook: "<strong>Digital bodyguards</strong> — every firm must pay to stay safe.",
      expenseRatio: 0.59, yieldPct: 0.35, holdingsCount: 34, top10Pct: 50.0, aum: "$8B+", pe: 34.0, fcfNote: "Top 34 global cybersecurity firms", currentRatio: null,
      verdictBadge: "Fresh Pick · Must-Have Security", verdictTone: "lilac", dipVerdict: "Quality Dip",
      oneLiner: "Owns the world's top digital security guards (Palo Alto, CrowdStrike, Fortinet, Broadcom) in one basket.",
      plainStory: "Even if companies cut software budgets in a recession, they NEVER turn off cybersecurity — especially as AI makes cyberattacks smarter! Buying CIBR avoids picking the single winner.",
      caseA: "Strong 10-year recurring-revenue theme that's safer than gambling on tiny AI startups.",
      caseB: "Fee is 0.59% ($5.90 per $1,000/yr) — treat as a focused growth theme, not a broad base.",
      forYou: "✨ Outside Your Bubble! Adds pure cybersecurity defense missing from your current lineup."
    },
    {
      symbol: "PHO", type: "ETF", name: "Invesco Water Resources ETF", role: "Cyber & Water",
      tags: ["cyber-water", "defensive", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/discovery/water_drop.png",
      shortTag: "💧 Water Tech", shortHook: "<strong>Clean water & pipes</strong> — quiet 10-year necessity.",
      expenseRatio: 0.59, yieldPct: 0.65, holdingsCount: 39, top10Pct: 60.0, aum: "$2.2B+", pe: 25.0, fcfNote: "Water pipes, pumps & purification", currentRatio: null,
      verdictBadge: "Fresh Pick · Quiet Moat", verdictTone: "sky", dipVerdict: "Fair / Steady",
      oneLiner: "Pipes, filtration, and smart water meters — zero hype, essential for cities, farms, and industry.",
      plainStory: "Almost nobody brags about water stocks on social media, yet aging U.S. pipes and clean-water upgrades create steady, predictable demand for decades.",
      caseA: "Ultra-refreshing, low-drama 10-year theme that barely moves with tech hype.",
      caseB: "Higher 0.59% fee — best kept as a small diversifier alongside cheap VOO.",
      forYou: "✨ Outside Your Bubble! Zero overlap with your tech & quantum stocks."
    },
    {
      symbol: "BND", type: "ETF", name: "Vanguard Total Bond Market ETF", role: "Bonds & Treasury",
      tags: ["bonds", "defensive", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/sectors/gold_bars.png",
      shortTag: "📜 Total Bonds", shortHook: "<strong>11,000+ U.S. bonds</strong> · 0.03% fee · monthly interest.",
      expenseRatio: 0.03, yieldPct: 4.35, holdingsCount: 11200, top10Pct: 4.0, aum: "$120B+", pe: null, fcfNote: "U.S. Treasuries + high-grade corporate bonds", currentRatio: null,
      verdictBadge: "Fresh Pick · Bond Cushion", verdictTone: "gold", dipVerdict: "Fair / Steady",
      oneLiner: "Owns 11,000+ U.S. government & investment-grade bonds for $0.30 per $1,000 — pays steady monthly interest.",
      plainStory: "Unlike short-term SGOV (which acts like cash), BND holds medium-term bonds (average ~6 years). When interest rates eventually drop or recessions hit, BND tends to rise while paying ~4%+ monthly interest!",
      caseA: "Classic retirement shock absorber if you want steady bond income outside your 401(k).",
      caseB: "Bond prices dip slightly whenever interest rates jump up, so it moves more than SGOV.",
      forYou: "✨ Outside Your Bubble! Great benchmark to understand Bonds vs. Short-Term Treasury (SGOV)."
    },
    {
      symbol: "XLI", type: "ETF", name: "Industrial Select Sector SPDR Fund", role: "Industrials",
      tags: ["growth", "foundation", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/discovery/aerospace_jet.png",
      shortTag: "🏭 U.S. Builders", shortHook: "<strong>GE, Caterpillar, Uber, railroads</strong> — real-world economy.",
      expenseRatio: 0.09, yieldPct: 1.35, holdingsCount: 78, top10Pct: 37.0, aum: "$22B+", pe: 24.0, fcfNote: "78 U.S. aerospace, machinery & logistics leaders", currentRatio: null,
      verdictBadge: "Fresh Pick · Real Economy", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "Airplanes, factories, trains, construction & logistics — the backbone of the physical U.S. economy for 0.09%.",
      plainStory: "Completely outside software & Silicon Valley! XLI bundles GE Aerospace, Caterpillar, Union Pacific, and 75 other real-world builders benefiting from U.S. factory reshoring and infrastructure upgrades.",
      caseA: "Super clean, cheap (0.09%) way to balance a tech-heavy portfolio with real-world industry.",
      caseB: "Industrials slow down during recessions, so pair it with broad VOO and defensive dividends.",
      forYou: "✨ Outside Your Bubble! Pure physical-economy diversification you don't own directly yet."
    },

    // ======================== 24 Stocks ========================
    {
      symbol: "GOOGL", type: "Stock", name: "Alphabet Inc.", role: "Growth",
      tags: ["growth", "ai-semi", "owned"], owned: true, accounts: ["Individual"], freshPick: false,
      sticker: "./assets/stickers/sectors/ai_city.png",
      expenseRatio: null, yieldPct: 0.30, holdingsCount: null, top10Pct: null, aum: "$3.4T", pe: 18.5, fcfNote: "$70B+/yr Free Cash Flow · Cash fortress", currentRatio: 1.95,
      verdictBadge: "Quality Compounder", verdictTone: "mint", dipVerdict: "Quality Dip",
      oneLiner: "The most reasonably priced Big Tech cash machine — Google Search, YouTube, Cloud, and Gemini AI under one roof.",
      plainStory: "Your old sheet gave GOOGL a '0' score — way too harsh! It prints massive real cash (~28% net margin, huge cash pile) while trading at a much gentler P/E than other tech giants. Investors worry about antitrust rules and AI search rivals, but YouTube and Google Cloud keep powering earnings higher.",
      caseA: "You want a sleep-well AI & tech leader without paying a crazy 100x price tag: GOOGL is a model compounder.",
      caseB: "Keep an eye on Google Cloud growth and search ad health each earnings season.",
      forYou: "One of the highest-quality, best-valued individual stocks in your Individual account!"
    },
    {
      symbol: "PLTR", type: "Stock", name: "Palantir Technologies Inc.", role: "AI & Semi",
      tags: ["ai-semi", "growth", "owned"], owned: true, accounts: ["Individual"], freshPick: false,
      sticker: "./assets/stickers/sectors/ai_city.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$420B", pe: 125.0, fcfNote: "Positive FCF · Zero debt · Very pricey P/E", currentRatio: 5.20,
      verdictBadge: "Pricey · Watch Weight", verdictTone: "amber", dipVerdict: "Wait / Expensive",
      oneLiner: "Real AI software winner with zero debt and strong cash flow — BUT priced for perfection at >100x earnings.",
      plainStory: "Classic lesson in 'Great Company ≠ Cheap Stock'! Palantir's business is genuinely thriving with zero debt and strong margins. The catch: at >100x P/E, the market expects A+ perfection every single quarter — even one slightly 'B+' quarter could trigger a sharp 30% drop.",
      caseA: "You already have big gains and believe in its 10-year enterprise AI dominance: holding a core position makes sense.",
      caseB: "It is 47.7% of your Individual account! Pause adding more, and check long-term vs. short-term tax lots if you ever want to trim for balance.",
      forYou: "⚠️ Largest single-stock concentration across your accounts — test a gentle trim scenario in Data Lab!"
    },
    {
      symbol: "TSLA", type: "Stock", name: "Tesla Inc.", role: "Growth",
      tags: ["growth", "ai-semi", "owned"], owned: true, accounts: ["Individual"], freshPick: false,
      sticker: "./assets/stickers/sectors/ai_city.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$1.5T", pe: 180.0, fcfNote: "$16B+ cash · Thin auto margins", currentRatio: 1.85,
      verdictBadge: "High Volatility · Story Priced In", verdictTone: "amber", dipVerdict: "Wait / Expensive",
      oneLiner: "No longer priced like a car company — today's sky-high price bets heavily on Robotaxis and Optimus robots.",
      plainStory: "Look at the numbers together: car profit margins thinned out and P/E is sky-high, yet the stock stays huge because investors are betting on Musk's AI self-driving, energy storage, and robotics future. Big dream, big swings.",
      caseA: "You believe self-driving and robotics will pay off over 5–10 years and can handle wild rollercoasters: hold your existing stake patiently.",
      caseB: "Together, PLTR + TSLA are 75.8% of your Individual account — pause new buys so Broad & Dividend buckets can catch up.",
      forYou: "PLTR + TSLA = 26.4% of 3-account total (17.6% of 4-account total). Best move now: hold steady, don't add."
    },
    {
      symbol: "ISRG", type: "Stock", name: "Intuitive Surgical Inc.", role: "Growth",
      tags: ["growth", "defensive", "owned"], owned: true, accounts: ["Individual", "Roth IRA"], freshPick: false,
      sticker: "./assets/stickers/sectors/healthcare_robot.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$150B", pe: 52.0, fcfNote: "$2.8B FCF · Zero debt · 28% net margin", currentRatio: 4.50,
      verdictBadge: "Quality Compounder", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "The undisputed king of robotic surgery (da Vinci) — sells the robot once, then sells disposable tools for every surgery!",
      plainStory: "Brian Feroldi & Joseph Carlson's dream moat: once a hospital buys a multi-million-dollar da Vinci robot and trains surgeons on it, switching is nearly impossible. Zero debt, $2.8B+ free cash flow, 28% net margin! Only downside: quality this good rarely goes on deep sale (~50x P/E).",
      caseA: "Want a 10-year non-tech superstar you can hold with pride: ISRG is top-tier; watch for 10%–15% market dips.",
      caseB: "Because it's always priced at a premium (~50x P/E), avoid going all-in at highs.",
      forYou: "One of the very strongest long-term moats in your portfolio!"
    },
    {
      symbol: "NFLX", type: "Stock", name: "Netflix Inc.", role: "Growth",
      tags: ["growth", "owned"], owned: true, accounts: ["Individual"], freshPick: false,
      sticker: "./assets/stickers/sectors/ai_city.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$240B", pe: 34.0, fcfNote: "Huge positive FCF · ~28% net margin", currentRatio: 1.25,
      verdictBadge: "Quality Compounder", verdictTone: "mint", dipVerdict: "Quality Dip",
      oneLiner: "The clear winner of the streaming wars — now printing massive cash with ads, live events, and strong pricing power.",
      plainStory: "Years ago Netflix burned cash to make shows; today it generates billions in Free Cash Flow with ~28% net margins while rivals struggle. Compared to unprofitable AI stories, its real earnings are rock solid.",
      caseA: "Great core consumer-tech compounder backed by real cash flow and loyal global subscribers.",
      caseB: "Watch content costs and subscriber growth — if growth slows, its ~34x valuation can cool off.",
      forYou: "Solid diversifier outside chips & quantum in your Individual account."
    },
    {
      symbol: "SOFI", type: "Stock", name: "SoFi Technologies Inc.", role: "Growth",
      tags: ["growth", "owned"], owned: true, accounts: ["Individual"], freshPick: false,
      sticker: "./assets/stickers/sectors/dividend_piggy.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$17B", pe: 26.0, fcfNote: "Profitable · Fast revenue growth", currentRatio: null,
      verdictBadge: "Growing Fintech", verdictTone: "lilac", dipVerdict: "Quality Dip",
      oneLiner: "Fast-growing digital bank for younger professionals — crossed into real profits with strong revenue momentum.",
      plainStory: "Unlike unprofitable fintech startups, SoFi owns a real bank charter, attracts sticky high-income deposits, and crossed into solid profitability (~15% margin). Main risk: like all banks, if unemployment jumps, loan defaults rise.",
      caseA: "Nice medium-sized growth pick if you believe digital banking keeps taking share from old brick-and-mortar banks.",
      caseB: "Sensitive to recessions and credit cycles — keep it sized modestly.",
      forYou: "Adds financial-sector variety to your tech-heavy Individual account."
    },
    {
      symbol: "NVDA", type: "Stock", name: "NVIDIA Corporation", role: "AI & Semi",
      tags: ["ai-semi", "growth", "dip", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/sectors/ai_city.png",
      shortTag: "👑 AI Chip King", shortHook: "<strong>55% profit margin</strong> — down on 10-Q delay nerves.",
      expenseRatio: null, yieldPct: 0.03, holdingsCount: null, top10Pct: null, aum: "$3.5T+", pe: 42.0, fcfNote: "55%+ net margin · Cash-flow titan", currentRatio: 4.10,
      verdictBadge: "Fresh Pick · AI Dip Watch", verdictTone: "lilac", dipVerdict: "Quality Dip",
      oneLiner: "The engine powering global AI — early Dec's drop on a 10-Q delay & export news makes it a textbook 'Quality Dip' watch.",
      plainStory: "Unlike small cash-burning AI names, Nvidia earns 55%+ net margins and massive real cash. Early Dec's ~8% slide came from a delayed 10-Q filing and China export hearings. Watch closely to confirm the 10-Q filing clears cleanly with no accounting surprises!",
      caseA: "Once the 10-Q clears cleanly, sharp pullbacks in a cash-printing monopoly are far safer to study than chasing highs.",
      caseB: "Remember you ALREADY hold ~7% NVDA inside VOO, ~9% inside QQQM, and ~17% inside SMH — count your hidden overlap first!",
      forYou: "✨ Top AI dip-watch study case — you already own a healthy slice indirectly via VOO, QQQM & SMH."
    },
    {
      symbol: "AVGO", type: "Stock", name: "Broadcom Inc.", role: "AI & Semi",
      tags: ["ai-semi", "dividend", "dip", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/mascots/cat_dividends.png",
      shortTag: "💎 Chips + Divs", shortHook: "<strong>Custom AI chips</strong> + fast-growing dividends.",
      expenseRatio: null, yieldPct: 1.15, holdingsCount: null, top10Pct: null, aum: "$1.1T+", pe: 46.0, fcfNote: "Massive FCF · Fast dividend grower", currentRatio: 1.45,
      verdictBadge: "Fresh Pick · AI + Dividend", verdictTone: "lilac", dipVerdict: "Quality Dip",
      oneLiner: "The Broadcom you asked about! Builds custom AI chips for Google/Meta + collects VMware software fees + raises dividends fast.",
      plainStory: "Broadcom is a rare 'AI growth + strong dividend growth' hybrid. Early Dec's ~8% drop on OpenAI spending worries pulled back a deeply profitable giant, not a fragile startup.",
      caseA: "If you want one individual chip leader that also grows dividends aggressively, AVGO is a premier candidate on pullbacks.",
      caseB: "Don't forget hidden overlap: your SMH (~10%+), QQQM (~5%+), and VOO (~2%) already own Broadcom for you!",
      forYou: "Directly answers your ChatGPT note question: YES, you already have meaningful indirect AVGO exposure via SMH, QQQM, and VOO."
    },
    {
      symbol: "AMD", type: "Stock", name: "Advanced Micro Devices", role: "AI & Semi",
      tags: ["ai-semi", "dip"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/mascots/shiba_uptrend.png",
      shortTag: "🥈 #2 AI Chips", shortHook: "<strong>Clean balance sheet</strong> — swings harder than Nvidia.",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$240B", pe: 48.0, fcfNote: "Positive FCF · Clean balance sheet", currentRatio: 2.50,
      verdictBadge: "Quality Dip Watch", verdictTone: "amber", dipVerdict: "Quality Dip",
      oneLiner: "The #1 challenger to Nvidia in AI chips and server CPUs — financially healthy, but swings wildly whenever AI sentiment cools.",
      plainStory: "AMD has a clean balance sheet and growing data center sales, so it's NOT a broken company. However, as the #2 player behind Nvidia, it tends to get hit harder whenever Wall Street worries about AI budgets.",
      caseA: "Interesting watch on deep pullbacks if you believe big tech wants a strong #2 chip alternative.",
      caseB: "Owning SMH already gives you NVDA + TSM + AVGO + AMD together without guessing who wins next quarter.",
      forYou: "Preserved from your watchlist — SMH is the calmer way to own this whole race."
    },
    {
      symbol: "MSFT", type: "Stock", name: "Microsoft Corporation", role: "Growth",
      tags: ["growth", "ai-semi", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/sectors/datacenter_cloud.png",
      expenseRatio: null, yieldPct: 0.72, holdingsCount: null, top10Pct: null, aum: "$3.4T+", pe: 33.0, fcfNote: "AAA credit rating · Cloud & Office moat", currentRatio: 1.35,
      verdictBadge: "Fresh Pick · Fortress Tech", verdictTone: "mint", dipVerdict: "Quality Dip",
      oneLiner: "One of only TWO AAA-rated companies in America (higher credit rating than the U.S. government!) — Office + Azure Cloud + AI.",
      plainStory: "Almost every business on earth pays Microsoft a recurring subscription for Office and Azure cloud. Even if OpenAI headlines wobble for a month, Microsoft's core recurring cash machine barely blinks — plus it raises its dividend every year.",
      caseA: "The ultimate 'sleep like a baby' 10-year tech compounder.",
      caseB: "Already a top-3 holding inside your VOO and QQQM, so buying it individually increases your tilt rather than diversifying.",
      forYou: "✨ Fresh Pick! A perennial A+ student on Joseph Carlson and Brian Feroldi's quality checklists."
    },
    {
      symbol: "COST", type: "Stock", name: "Costco Wholesale Corp.", role: "Defensive / Safe",
      tags: ["defensive", "growth", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/discovery/shopping_moat.png",
      shortTag: "🛒 92% Renewal", shortHook: "<strong>Membership fee machine</strong> — wait for a dip!",
      expenseRatio: null, yieldPct: 0.50, holdingsCount: null, top10Pct: null, aum: "$420B", pe: 52.0, fcfNote: ">92% membership renewal · Cash rich", currentRatio: 1.05,
      verdictBadge: "Fresh Pick · Moat King", verdictTone: "mint", dipVerdict: "Wait / Expensive",
      oneLiner: "The easiest moat to understand in real life: caps store markups at 14% and makes almost all its profit from 92%-renewing membership fees!",
      plainStory: "When inflation hurts families, shoppers flock to Costco even MORE! Its only flaw is that everyone knows how wonderful it is, keeping its P/E around 50x (expensive). Put it on your Watchlist and wait for a market-wide pullback.",
      caseA: "Keep on your Watchlist — if it pulls back 12%–15% or RSI cools under 35, it's a dream 10-year hold.",
      caseB: "At ~50x P/E, no rush to chase when it's at all-time highs.",
      forYou: "✨ Fresh Pick! Zero AI bubble exposure — pure everyday consumer power."
    },
    {
      symbol: "V", type: "Stock", name: "Visa Inc.", role: "Growth",
      tags: ["growth", "dividend", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/discovery/payment_wings.png",
      shortTag: "💳 52% Margin", shortHook: "<strong>Global swipe toll booth</strong> — zero loan risk.",
      expenseRatio: null, yieldPct: 0.78, holdingsCount: null, top10Pct: null, aum: "$640B", pe: 30.0, fcfNote: "52%+ net margin · Zero loan-default risk", currentRatio: 1.30,
      verdictBadge: "Fresh Pick · Toll Booth", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "The global 'highway toll booth' for card payments — takes a tiny fee on every swipe with 50%+ profit margins and NO bad-loan risk!",
      plainStory: "Many beginners think Visa loses money when people don't pay credit cards — nope! The banks (Chase, Wells Fargo) take that risk. Visa just runs the payment rails, carries no inventory, naturally benefits from inflation (higher prices = bigger tolls), and grows dividends at double digits.",
      caseA: "Simple, ultra-high-margin 10-year compounder that works great alongside tech.",
      caseB: "Occasional government fee-regulation headlines cause short dips, rarely breaking the moat.",
      forYou: "✨ Fresh Pick! Calm, steady cash-flow machine to balance bumpy tech stocks."
    },
    {
      symbol: "LLY", type: "Stock", name: "Eli Lilly and Company", role: "Growth",
      tags: ["growth", "defensive", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/sectors/healthcare_robot.png",
      expenseRatio: null, yieldPct: 0.65, holdingsCount: null, top10Pct: null, aum: "$820B", pe: 58.0, fcfNote: "GLP-1 metabolic & weight-loss leader", currentRatio: 1.40,
      verdictBadge: "Fresh Pick · Healthcare Growth", verdictTone: "lilac", dipVerdict: "Quality Dip",
      oneLiner: "The 'Nvidia of Healthcare' — leading the 10-year revolution in GLP-1 metabolic, diabetes, and weight-loss medicines.",
      plainStory: "Outside AI, healthcare innovation is the biggest 10-year secular wave. Lilly's revenue growth rivals tech giants, though its P/E is steep (~58x) and drug trial or Medicare pricing headlines can spark sharp swings.",
      caseA: "Strong non-AI 10-year growth engine worth studying whenever healthcare dips.",
      caseB: "Prefer less single-drug headline risk? Buy the whole basket with XLV instead.",
      forYou: "✨ Fresh Pick! Gives you a powerful growth track completely separate from Silicon Valley."
    },
    {
      symbol: "JNJ", type: "Stock", name: "Johnson & Johnson", role: "Defensive / Safe",
      tags: ["dividend", "defensive", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/sectors/healthcare_robot.png",
      shortTag: "🏛️ AAA King", shortHook: "<strong>60+ yrs dividend hikes</strong> · calm ~16x P/E.",
      expenseRatio: null, yieldPct: 3.15, holdingsCount: null, top10Pct: null, aum: "$390B", pe: 16.5, fcfNote: "AAA credit rating · 60+ yrs dividend hikes", currentRatio: 1.15,
      verdictBadge: "Fresh Pick · Dividend King", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "America's other AAA-rated fortress — over 60 straight years of dividend raises, ~3.1% yield, and a modest ~16x P/E.",
      plainStory: "Now focused purely on innovative medicines and MedTech, J&J generates over $20B/year in Free Cash Flow. It won't double overnight, and old talc lawsuits pop up occasionally, but during market storms it's a comforting rock.",
      caseA: "Classic low-drama defensive anchor with steady 3%+ income.",
      caseB: "Too slow if you're looking for high growth — pairs best with SCHD/XLV.",
      forYou: "✨ Fresh Pick! Textbook defensive value balance."
    },
    {
      symbol: "CEG", type: "Stock", name: "Constellation Energy Corp.", role: "Energy & Power",
      tags: ["energy-power", "growth", "fresh", "dip"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/discovery/nuclear_power.png",
      shortTag: "⚡ AI Nuclear #1", shortHook: "<strong>#1 U.S. nuclear fleet</strong> powering Big Tech AI.",
      expenseRatio: null, yieldPct: 0.60, holdingsCount: null, top10Pct: null, aum: "$80B+", pe: 30.0, fcfNote: "Largest U.S. carbon-free nuclear fleet", currentRatio: 1.50,
      verdictBadge: "Fresh Pick · AI Power King", verdictTone: "mint", dipVerdict: "Quality Dip",
      oneLiner: "America's #1 nuclear power producer — signing massive 20-year electricity contracts directly with Big Tech for AI!",
      plainStory: "You nailed it: AI eats massive electricity! Constellation owns the biggest clean nuclear fleet in the U.S., giving it rare 24/7 power pricing power that startups cannot copy overnight.",
      caseA: "Top pick if you want direct exposure to the 'AI needs electricity' 10-year boom with real profits.",
      caseB: "Stock has already run hard over 2 years — buy patiently on dips or use XLU/NLR baskets.",
      forYou: "✨ Outside Your Bubble! Zero overlap with chips, yet rides the exact same AI data-center wave."
    },
    {
      symbol: "NEE", type: "Stock", name: "NextEra Energy Inc.", role: "Energy & Power",
      tags: ["energy-power", "dividend", "defensive", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/discovery/solar_bear.png",
      shortTag: "☀️ Clean Power", shortHook: "<strong>#1 clean utility</strong> + ~3% growing dividend.",
      expenseRatio: null, yieldPct: 3.00, holdingsCount: null, top10Pct: null, aum: "$150B+", pe: 21.0, fcfNote: "Florida utility + #1 U.S. renewables", currentRatio: 0.70,
      verdictBadge: "Fresh Pick · Power + Div", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "America's biggest regulated electric utility + #1 solar/wind/storage builder — pays ~3% and grows its dividend fast.",
      plainStory: "NextEra combines steady Florida electricity bills with massive renewable + battery projects powering AI data centers. Calmer than CEG, with a ~3% dividend.",
      caseA: "Great fit if you want steady Energy + Dividend growth in one blue-chip stock.",
      caseB: "Utilities carry debt to build grids, so high Fed rates keep the stock calmer until rates ease.",
      forYou: "✨ Outside Your Bubble! Adds steady clean-energy dividends to balance tech."
    },
    {
      symbol: "PANW", type: "Stock", name: "Palo Alto Networks Inc.", role: "Cyber & Water",
      tags: ["cyber-water", "growth", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/discovery/cyber_shield.png",
      shortTag: "🛡️ Cyber Leader", shortHook: "<strong>#1 cybersecurity platform</strong> · huge cash flow.",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$130B+", pe: 48.0, fcfNote: "35%+ Free Cash Flow margin · Sticky subscriptions", currentRatio: 1.15,
      verdictBadge: "Fresh Pick · Cyber Moat", verdictTone: "lilac", dipVerdict: "Quality Dip",
      oneLiner: "The global 'one-stop security guard' protecting big companies' clouds and AI networks — prints huge Free Cash Flow.",
      plainStory: "Companies are tired of juggling 15 separate security apps and are consolidating onto Palo Alto's all-in-one platform. High ~35%+ Free Cash Flow margins, though priced at a quality premium (~48x P/E).",
      caseA: "Strong 10-year software moat with real cash flow — watch on tech dips.",
      caseB: "Don't want single-stock risk? CIBR ETF holds PANW alongside 33 peers.",
      forYou: "✨ Outside Your Bubble! Adds high-cash-flow cybersecurity completely missing from your portfolio."
    },
    {
      symbol: "GE", type: "Stock", name: "GE Aerospace", role: "Aerospace",
      tags: ["defensive", "growth", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/discovery/aerospace_jet.png",
      shortTag: "✈️ Jet Engines", shortHook: "<strong>70%+ recurring engine parts</strong> — pure non-tech moat.",
      expenseRatio: null, yieldPct: 0.65, holdingsCount: null, top10Pct: null, aum: "$210B+", pe: 34.0, fcfNote: "Powers 3 of every 4 commercial flights", currentRatio: 1.25,
      verdictBadge: "Fresh Pick · Industrial King", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "Powers 3 out of every 4 commercial planes in the sky — makes most of its profit servicing engines for 25+ years!",
      plainStory: "Just like ISRG's surgery robots, GE sells a jet engine once, then airlines MUST pay GE for parts and servicing for the next 25 years! Totally separate from AI/tech hype.",
      caseA: "Fantastic real-world industrial compounder to diversify away from Silicon Valley.",
      caseB: "After a big 2-year run, watch for pullbacks rather than chasing highs.",
      forYou: "✨ Outside Your Bubble! World-class industrial moat with zero tech overlap."
    },
    {
      symbol: "BRK-B", type: "Stock", name: "Berkshire Hathaway Inc. (Class B)", role: "Foundation",
      tags: ["foundation", "defensive", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/sectors/broad_basket.png",
      shortTag: "🏛️ Mini-ETF Stock", shortHook: "<strong>GEICO, railroads, energy & $300B+ cash</strong> fortress.",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$1.0T+", pe: 21.0, fcfNote: "Massive cash fortress · Zero annual ETF fee", currentRatio: null,
      verdictBadge: "Fresh Pick · Foundation Fortress", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "Warren Buffett's masterpiece — behaves like a super-safe value ETF (insurance, railroads, energy) with ZERO fee and ZERO dividend tax drag!",
      plainStory: "If you want ONE individual stock that acts like a calm Foundation ETF, Berkshire is it! It owns GEICO, BNSF Railway, utilities, and a giant pile of U.S. Treasuries — so when the market crashes, Berkshire has hundreds of billions ready to go shopping.",
      caseA: "Amazing anchor for a taxable Individual account because it pays 0% dividend (no yearly tax bill while it compounds!).",
      caseB: "Doesn't pay cash dividends and won't skyrocket like a tiny tech stock — built for steady safety.",
      forYou: "✨ Outside Your Bubble! Arguably the calmest single stock on earth to balance PLTR & TSLA in your Individual account."
    },
    {
      symbol: "WMT", type: "Stock", name: "Walmart Inc.", role: "Defensive / Safe",
      tags: ["defensive", "dividend", "fresh"], owned: false, accounts: [], freshPick: true,
      sticker: "./assets/stickers/discovery/shopping_moat.png",
      shortTag: "🛒 Everyday Giant", shortHook: "<strong>Groceries + e-commerce + 50+ yr dividend grower</strong>.",
      expenseRatio: null, yieldPct: 0.90, holdingsCount: null, top10Pct: null, aum: "$750B+", pe: 38.0, fcfNote: "50+ straight years raising dividends · Grocery leader", currentRatio: 0.85,
      verdictBadge: "Fresh Pick · Recession Shield", verdictTone: "mint", dipVerdict: "Wait / Expensive",
      oneLiner: "America's #1 grocery and everyday retailer — people shop here even MORE when budgets feel tight!",
      plainStory: "Walmart quietly transformed into an e-commerce, delivery, and advertising powerhouse on top of selling everyday groceries. It's raised its dividend for 50+ straight years. Only watch item: its recent rally pushed its P/E up (~38x), so watch for pullbacks.",
      caseA: "Wonderful everyday-life business to keep on your Watchlist for market pullbacks.",
      caseB: "Pricey (~38x P/E) compared to its historical ~22x — don't chase at all-time highs.",
      forYou: "✨ Outside Your Bubble! Classic recession-resistant consumer staple."
    },
    {
      symbol: "APLD", type: "Stock", name: "Applied Digital Corp.", role: "Speculative",
      tags: ["ai-semi", "speculative", "dip", "owned"], owned: true, accounts: ["Individual"], freshPick: false,
      sticker: "./assets/stickers/sectors/datacenter_cloud.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$4.4B", pe: null, fcfNote: "Unprofitable · Heavy data-center spending", currentRatio: 0.90,
      verdictBadge: "High Risk · Cash Burn", verdictTone: "coral", dipVerdict: "Falling Knife Risk",
      oneLiner: "Small AI data-center builder with huge upside swings — but still losing money and spending heavily in a high-rate world.",
      plainStory: "Never confuse APLD with profitable giants like NVDA or MSFT! Building data centers costs billions up front; when interest rates sit near 4%–5% and AI sentiment wobbles, small cash-burning builders drop 10% in a single day.",
      caseA: "Treat strictly as a tiny 'venture-style' explore bet inside your 15% stock slice.",
      caseB: "Be very careful about buying more just because it fell 10% — wait for proven profits and signed long-term revenue first!",
      forYou: "Owned in your Individual account — keep it capped as a small explore stake, don't average down blindly."
    },
    {
      symbol: "IREN", type: "Stock", name: "IREN Limited", role: "Speculative",
      tags: ["ai-semi", "speculative", "dip"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/datacenter_cloud.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$6.1B", pe: null, fcfNote: "Bitcoin mining + AI data centers · Wild swings", currentRatio: 1.40,
      verdictBadge: "High Risk · Crypto + AI", verdictTone: "coral", dipVerdict: "Falling Knife Risk",
      oneLiner: "Part Bitcoin miner, part AI data-center pivot — rides TWO volatile rollercoasters at once.",
      plainStory: "IREN's results swing sharply with Bitcoin prices, electricity costs, and massive equipment spending, with negative EPS. It sits far outside Professor G's steady compounding framework.",
      caseA: "Keep only as a curiosity to watch the Bitcoin-miner-to-AI trend.",
      caseB: "For steady compounding, stick to profitable giants (MSFT, SMH, VOO).",
      forYou: "Preserved from your watchlist — since you already hold APLD & crypto, no need to stack another volatile miner."
    },
    {
      symbol: "NBIS", type: "Stock", name: "Nebius Group N.V.", role: "Speculative",
      tags: ["ai-semi", "speculative", "dip"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/datacenter_cloud.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$29B", pe: null, fcfNote: "Strong cash cushion · Deeply unprofitable now", currentRatio: 6.50,
      verdictBadge: "Speculative AI Cloud", verdictTone: "coral", dipVerdict: "Falling Knife Risk",
      oneLiner: "Well-funded pure-play AI cloud challenger — lots of cash on hand, but fighting Amazon, Microsoft & Google while losing money.",
      plainStory: "The good news: a thick cash cushion (high Current Ratio) means it won't run out of cash soon. The bad news: profit margins are deeply negative and competing against trillion-dollar cloud giants is brutal.",
      caseA: "Watch from the sidelines to see if customer contracts turn into real profits.",
      caseB: "Don't mistake a big pullback in an unprofitable cloud challenger for a safe bargain.",
      forYou: "Great contrast against MSFT — shows why profit margins matter when tech sells off."
    },
    {
      symbol: "CRWV", type: "Stock", name: "CoreWeave Inc.", role: "Speculative",
      tags: ["ai-semi", "speculative", "dip"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/datacenter_cloud.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$26B", pe: null, fcfNote: "Heavy GPU debt · Concentrated customers", currentRatio: 0.85,
      verdictBadge: "High Risk · Heavy Debt", verdictTone: "coral", dipVerdict: "Falling Knife Risk",
      oneLiner: "Borrows billions to buy Nvidia GPUs and rent them out — flies in boom times, hurts badly when rates stay high or big labs pause.",
      plainStory: "Textbook Balance Sheet lesson! CoreWeave relies heavily on just a few giant AI customers AND carries steep debt. So when OpenAI spending worries hit alongside ~5% Treasury yields, it dropped harder than almost everything else.",
      caseA: "Fantastic real-life study case on why Brian Feroldi checks Debt & Customer Concentration first.",
      caseB: "Avoid catching this falling knife until it proves sustainable self-funded profits.",
      forYou: "Preserved as your high-risk benchmark in AI infrastructure."
    },
    {
      symbol: "IONQ", type: "Stock", name: "IonQ Inc.", role: "Quantum",
      tags: ["quantum", "speculative", "dip", "curious"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/quantum_cat.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$14B", pe: null, fcfNote: "$2B cash · -$159M Free Cash Flow burn", currentRatio: 7.50,
      verdictBadge: "Moonshot · Quantum Leader", verdictTone: "coral", dipVerdict: "Falling Knife Risk",
      oneLiner: "The quantum stock you were curious about! Real tech pioneer with ~$2B cash, but still tiny revenue and burning $150M+/yr.",
      plainStory: "THIS is the exact 'one metric looks amazing, put them together and be careful' case you asked for! IONQ's revenue growth % looks wild and its $2B cash pile prevents bankruptcy soon — YET its actual dollar sales are still tiny, Free Cash Flow is -$159M, and the stock carries a multi-billion price tag!",
      caseA: "Love the 10-year quantum story? QTUM ETF is much safer. If you ever want IONQ itself, keep it tiny (1% 'fun money' you can afford to lose half of).",
      caseB: "Never assume a -10% day makes a moonshot 'cheap' — quantum stocks routinely swing 50%+ either way.",
      forYou: "You asked earlier whether you owned IONQ — it's high-risk speculative; compare it side-by-side with QTUM first!"
    },
    {
      symbol: "RGTI", type: "Stock", name: "Rigetti Computing Inc.", role: "Quantum",
      tags: ["quantum", "speculative", "dip"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/quantum_cat.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$3.6B", pe: null, fcfNote: "Early R&D · Ongoing losses", currentRatio: 5.00,
      verdictBadge: "Moonshot · Speculative", verdictTone: "coral", dipVerdict: "Falling Knife Risk",
      oneLiner: "Early-stage quantum hardware stock driven almost entirely by hype cycles rather than profits.",
      plainStory: "Unlike Google or IBM (who fund quantum research using billions from profitable businesses), Rigetti has no safety net of big profits yet, causing extreme rollercoaster swings.",
      caseA: "Watchlist curiosity only to track quantum sentiment.",
      caseB: "Keep steady retirement money far away from single unprofitable hardware startups.",
      forYou: "Preserved from your watchlist — QTUM already includes exposure without single-stock wipeout risk."
    },
    {
      symbol: "QBTS", type: "Stock", name: "D-Wave Quantum Inc.", role: "Quantum",
      tags: ["quantum", "speculative", "dip"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/quantum_cat.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$3.6B", pe: null, fcfNote: "Quantum annealing · Unprofitable", currentRatio: 3.50,
      verdictBadge: "Moonshot · Speculative", verdictTone: "coral", dipVerdict: "Falling Knife Risk",
      oneLiner: "Focuses on 'quantum annealing' optimization computers — has early customers, but tiny sales and huge swings.",
      plainStory: "While D-Wave has real paying pilots, overall revenue is still very small and it remains unprofitable, making it very vulnerable whenever market nerves rise.",
      caseA: "Watchlist reference for learning quantum tech approaches.",
      caseB: "Not a steady long-term compounding stock.",
      forYou: "Preserved for reference; skip for core investing."
    },
    {
      symbol: "QUBT", type: "Stock", name: "Quantum Computing Inc.", role: "Quantum",
      tags: ["quantum", "speculative", "dip"], owned: false, accounts: [], freshPick: false,
      sticker: "./assets/stickers/sectors/quantum_cat.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$2.0B", pe: null, fcfNote: "Tiny revenue · Heavy hype risk", currentRatio: 4.00,
      verdictBadge: "Extreme Risk", verdictTone: "coral", dipVerdict: "Falling Knife Risk",
      oneLiner: "Catchiest name in quantum, but real-world sales are minuscule — pure retail-hype rollercoaster.",
      plainStory: "The ultimate reminder to ALWAYS peek past a cool company name and check actual revenue and cash flow! Its market valuation towers over tiny actual business sales.",
      caseA: "Keep as a 'what to avoid' reminder on your watchlist.",
      caseB: "Hard pass for steady investors.",
      forYou: "Preserved from your watchlist as a red-flag example."
    },
    {
      symbol: "MDLN", type: "Stock", name: "Medline Industries", role: "Defensive / Safe",
      tags: ["defensive", "owned"], owned: true, accounts: ["Individual"], freshPick: false,
      sticker: "./assets/stickers/sectors/healthcare_robot.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$51B", pe: 45.0, fcfNote: "Essential hospital supplies · Steady demand", currentRatio: 1.60,
      verdictBadge: "Steady Healthcare", verdictTone: "mint", dipVerdict: "Fair / Steady",
      oneLiner: "Everyday hospital supply giant (gloves, surgical kits, medical gear) — calm, recession-resistant demand, though not cheap.",
      plainStory: "Hospitals must restock Medline supplies every single week regardless of the economy (notice it rose +2% on the day chip stocks crashed!). Main watch item: its price tag (~45x P/E) already reflects a lot of quality.",
      caseA: "Nice calm counterweight to high-beta tech inside your Individual account.",
      caseB: "Watch its profit margins grow into its valuation — expect steady steps, not fireworks.",
      forYou: "Helpful non-tech ballast in your Individual account."
    },
    {
      symbol: "BNGO", type: "Stock", name: "Bionano Genomics Inc.", role: "Speculative",
      tags: ["speculative", "owned"], owned: true, accounts: ["Individual"], freshPick: false,
      sticker: "./assets/stickers/sectors/healthcare_robot.png",
      expenseRatio: null, yieldPct: 0.0, holdingsCount: null, top10Pct: null, aum: "$15M", pe: null, fcfNote: "Micro-cap · Shrinking sales & cash burn", currentRatio: 1.98,
      verdictBadge: "Danger: Micro-Cap Burn", verdictTone: "coral", dipVerdict: "Falling Knife Risk",
      oneLiner: "Tiny ~$15M micro-cap burning cash with shrinking revenue — NEVER add more money just because the share price looks like $1!",
      plainStory: "Classic 'cheap share price ≠ cheap stock' lesson! A $1 stock can STILL fall 90% to $0.10. Shrinking sales, deep losses, and dilution risk make it purely a past tuition reminder.",
      caseA: "If only a tiny sliver remains, leave it as a lesson — do NOT put fresh dollars in to 'average down.'",
      caseB: "Put every fresh dollar into VOO, SCHD, or real cash-generating businesses instead.",
      forYou: "Your old sheet's Highest-Risk ticker — preserved as a clear 'never average down on broken micro-caps' reminder."
    }
  ],

  // Privacy-Safe Percentage-Normalized Portfolio Model (Zero real dollar amounts stored!)
  // Normalized to 1,000 total units across the 5 accounts so all exact ratios & What-If % match cleanly.
  portfolioSnapshot: {
    asOf: "Dec 3, 2026 (Privacy-Safe % Mode)",
    trialTarget: { broad: 45, growth: 20, dividend: 20, stocks: 15 },
    accounts: {
      individual: { name: "Robinhood Individual (Taxable)", total: 219.3, broad: 0, growth: 0, dividend: 0, stocks: 189.0, other: 30.3, pltrTsla: 166.2, note: "PLTR ~48% + TSLA ~28% · GLDM ~3% · GOOGL · APLD" },
      tradIra:    { name: "Robinhood Traditional IRA", total: 319.0, broad: 166.8, growth: 31.9, dividend: 90.3, stocks: 0, other: 30.0, pltrTsla: 0, note: "Broad 52.3% (VOO/VXUS) · SCHD 28.3% · Growth 10% · VNQ 9.4%" },
      rothIra:    { name: "Robinhood Roth IRA", total: 92.1, broad: 26.9, growth: 32.3, dividend: 0, stocks: 15.7, other: 17.2, pltrTsla: 0, note: "Growth 35.1% (QQQM/SMH/SPMO) · Broad 29.2% · Stocks 17% · Cash ~18.7%" },
      kaiser401k: { name: "Work 401(k)", total: 311.9, broad: 260.0, growth: 0, dividend: 0, stocks: 0, other: 51.9, pltrTsla: 0, note: "US & Intl Broad Index + 2045 TDF + Bond allocation" },
      jointSgov:  { name: "Joint Reserve Account", total: 57.7, broad: 0, growth: 0, dividend: 0, stocks: 0, other: 57.7, pltrTsla: 0, note: "Short-Term U.S. Treasury Reserve (SGOV)" }
    },
    whatIfPresets: [
      { id: "baseline", label: "Current Baseline (%)", delta: { broad: 0, growth: 0, dividend: 0, stocks: 0, other: 0, pltrTsla: 0 }, note: "Exact portfolio ratios — real dollar amounts hidden for privacy." },
      { id: "roth-schd", label: "Deploy Roth Cash → SCHD", delta: { broad: 0, growth: 0, dividend: 16.0, stocks: 0, other: -16.0, pltrTsla: 0 }, note: "Best gap-filler in the 4-Account view! Boosts your tax-free Dividend bucket." },
      { id: "roth-vti", label: "Deploy Roth Cash → VTI", delta: { broad: 16.0, growth: 0, dividend: 0, stocks: 0, other: -16.0, pltrTsla: 0 }, note: "Moves Broad closer to your 45% target in the 3-Account Robinhood view." },
      { id: "vnq-to-schd", label: "Rotate Trad IRA VNQ → SCHD", delta: { broad: 0, growth: 0, dividend: 30.0, stocks: 0, other: -30.0, pltrTsla: 0 }, note: "Zero immediate tax bill inside Trad IRA! Shifts rate-heavy REIT weight into quality dividends." },
      { id: "trim-pltr", label: "Scenario: Trim Top Stock → Broad + Div", delta: { broad: 20.0, growth: 0, dividend: 20.0, stocks: -40.0, other: 0, pltrTsla: -40.0 }, note: "Illustrative rebalance scenario (check tax lots first!) — noticeably lowers single-stock concentration." }
    ]
  }
};
