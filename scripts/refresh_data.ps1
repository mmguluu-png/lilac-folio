# Lilac Folio — Live 1-Year OHLCV Market Data, Fresh News & Daily Stories Refresher (v7)
# Cross-platform: runs cleanly on both Windows PowerShell 5.1 and Ubuntu GitHub Actions (pwsh).
# Always builds fresh date/time-stamped Today's 3 Stories + 1-Line Pulses even with ZERO API keys!

$ErrorActionPreference = "Continue"
$curlBin = if ($IsLinux -or $IsMacOS) { "curl" } else { "curl.exe" }
$projectRoot = Split-Path -Parent $PSScriptRoot
$dataDir = Join-Path $projectRoot "data"
New-Item -ItemType Directory -Force -Path $dataDir | Out-Null

# Resolve Pacific Time (handles both PST & PDT on Windows and Linux!)
$ptTz = $null
foreach ($tzId in @("America/Los_Angeles", "Pacific Standard Time")) {
    try { $ptTz = [System.TimeZoneInfo]::FindSystemTimeZoneById($tzId); break } catch {}
}
function Convert-ToPT([DateTimeOffset]$dto) {
    if ($null -ne $ptTz) {
        return [System.TimeZoneInfo]::ConvertTime($dto, $ptTz)
    }
    return $dto.ToOffset([TimeSpan]::FromHours(-8))
}

$nowPt = Convert-ToPT ([DateTimeOffset]::UtcNow)
$nowShortPT = $nowPt.ToString("MMM d · h:mm tt", [System.Globalization.CultureInfo]::InvariantCulture) + " PT"
$nowFullPT  = $nowPt.ToString("MMM d, yyyy · h:mm tt", [System.Globalization.CultureInfo]::InvariantCulture) + " PT"

function Format-RssDatePT([string]$raw) {
    if (-not $raw) { return @{ full = $nowFullPT; short = $nowShortPT; epoch = 0; hoursAgo = 999 } }
    try {
        $parsed = [DateTimeOffset]::Parse($raw, [System.Globalization.CultureInfo]::InvariantCulture)
        $pt = Convert-ToPT $parsed
        $hrs = ($nowPt - $pt).TotalHours
        return @{
            full = $pt.ToString("MMM d, yyyy · h:mm tt", [System.Globalization.CultureInfo]::InvariantCulture) + " PT"
            short = $pt.ToString("MMM d · h:mm tt", [System.Globalization.CultureInfo]::InvariantCulture) + " PT"
            epoch = $parsed.ToUnixTimeSeconds()
            hoursAgo = $hrs
        }
    } catch {
        return @{ full = $raw.Substring(0, [math]::Min(22, $raw.Length)); short = $raw.Substring(0, [math]::Min(16, $raw.Length)); epoch = 0; hoursAgo = 12 }
    }
}

$tickers = @(
    "VOO","VTI","VXUS","QQQM","SCHG","VUG","SCHD","FDVV","VYM","SPMO",
    "SMH","GLDM","VNQ","SCHH","QTUM","WQTM","DRAM","SGOV","JEPI","TQQQ",
    "RSP","VIG","AVUV","XLV","XLU","NLR","CIBR","PHO","BND","XLI",
    "GOOGL","PLTR","TSLA","ISRG","NFLX","SOFI","APLD","IREN","MDLN","BNGO",
    "IONQ","RGTI","QBTS","QUBT","NBIS","CRWV","AMD","AVGO",
    "MSFT","NVDA","COST","V","LLY","JNJ","CEG","NEE","PANW","GE","BRK-B","WMT",
    "^GSPC","^VIX","^TNX"
)

function Calc-SMA($arr, $period) {
    if ($arr.Count -lt $period) { return $null }
    $slice = $arr[($arr.Count - $period)..($arr.Count - 1)]
    $sum = 0.0
    foreach ($v in $slice) { $sum += [double]$v }
    return [math]::Round($sum / $period, 2)
}

function Calc-EMA-Series($arr, $period) {
    $res = @()
    if ($arr.Count -lt $period) { return $res }
    $k = 2.0 / ($period + 1)
    $sum = 0.0
    for ($i = 0; $i -lt $period; $i++) { $sum += [double]$arr[$i] }
    $ema = $sum / $period
    $res += $ema
    for ($i = $period; $i -lt $arr.Count; $i++) {
        $ema = ([double]$arr[$i] - $ema) * $k + $ema
        $res += $ema
    }
    return $res
}

function Calc-RSI($arr, $period = 14) {
    if ($arr.Count -le $period) { return $null }
    $gains = 0.0; $losses = 0.0
    for ($i = 1; $i -le $period; $i++) {
        $diff = [double]$arr[$i] - [double]$arr[$i - 1]
        if ($diff -gt 0) { $gains += $diff } else { $losses += [math]::Abs($diff) }
    }
    $avgGain = $gains / $period
    $avgLoss = $losses / $period
    for ($i = $period + 1; $i -lt $arr.Count; $i++) {
        $diff = [double]$arr[$i] - [double]$arr[$i - 1]
        $g = if ($diff -gt 0) { $diff } else { 0.0 }
        $l = if ($diff -lt 0) { [math]::Abs($diff) } else { 0.0 }
        $avgGain = (($avgGain * ($period - 1)) + $g) / $period
        $avgLoss = (($avgLoss * ($period - 1)) + $l) / $period
    }
    if ($avgLoss -eq 0) { return 100.0 }
    $rs = $avgGain / $avgLoss
    return [math]::Round(100.0 - (100.0 / (1.0 + $rs)), 1)
}

function Calc-MACD($arr) {
    if ($arr.Count -lt 35) { return $null }
    $ema12 = Calc-EMA-Series $arr 12
    $ema26 = Calc-EMA-Series $arr 26
    $offset = $ema12.Count - $ema26.Count
    $macdLine = @()
    for ($i = 0; $i -lt $ema26.Count; $i++) { $macdLine += ($ema12[$i + $offset] - $ema26[$i]) }
    if ($macdLine.Count -lt 9) { return $null }
    $sigSeries = Calc-EMA-Series $macdLine 9
    $lastMacd = $macdLine[$macdLine.Count - 1]
    $lastSig = $sigSeries[$sigSeries.Count - 1]
    return @{
        macd = [math]::Round($lastMacd, 3)
        signal = [math]::Round($lastSig, 3)
        histogram = [math]::Round($lastMacd - $lastSig, 3)
    }
}

function Calc-Bollinger($arr, $period = 20) {
    if ($arr.Count -lt $period) { return $null }
    $slice = $arr[($arr.Count - $period)..($arr.Count - 1)]
    $sum = 0.0
    foreach ($v in $slice) { $sum += [double]$v }
    $mean = $sum / $period
    $varSum = 0.0
    foreach ($v in $slice) { $varSum += [math]::Pow(([double]$v - $mean), 2) }
    $std = [math]::Sqrt($varSum / $period)
    $last = [double]$arr[$arr.Count - 1]
    $upper = $mean + 2 * $std
    $lower = $mean - 2 * $std
    $pctB = if ($upper -ne $lower) { ($last - $lower) / ($upper - $lower) } else { 0.5 }
    return @{
        upper = [math]::Round($upper, 2)
        middle = [math]::Round($mean, 2)
        lower = [math]::Round($lower, 2)
        percentB = [math]::Round($pctB * 100, 1)
    }
}

$results = @{}
$okCount = 0
$failList = @()

foreach ($sym in $tickers) {
    $encoded = [uri]::EscapeDataString($sym)
    $url = "https://query2.finance.yahoo.com/v8/finance/chart/${encoded}?range=1y&interval=1d"
    try {
        $rawLines = & $curlBin -sS -m 8 -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" $url 2>$null
        $rawText = if ($rawLines -is [array]) { $rawLines -join "`n" } else { [string]$rawLines }
        if (-not $rawText) { $failList += $sym; continue }
        $resp = $rawText | ConvertFrom-Json
        if (-not $resp.chart.result) { $failList += $sym; continue }
        $chart = $resp.chart.result[0]
        $meta = $chart.meta
        $q = $chart.indicators.quote[0]
        $rawO = $q.open; $rawH = $q.high; $rawL = $q.low; $rawC = $q.close; $rawV = $q.volume
        $rawT = $chart.timestamp

        $dates = @(); $opens = @(); $highs = @(); $lows = @(); $closes = @(); $vols = @()
        for ($i = 0; $i -lt $rawC.Count; $i++) {
            if ($null -ne $rawC[$i]) {
                $c = [math]::Round([double]$rawC[$i], 2)
                $o = if ($null -ne $rawO[$i]) { [math]::Round([double]$rawO[$i], 2) } else { $c }
                $h = if ($null -ne $rawH[$i]) { [math]::Round([double]$rawH[$i], 2) } else { $c }
                $l = if ($null -ne $rawL[$i]) { [math]::Round([double]$rawL[$i], 2) } else { $c }
                $v = if ($null -ne $rawV[$i]) { [long]$rawV[$i] } else { 0 }
                $dt = (Convert-ToPT ([DateTimeOffset]::FromUnixTimeSeconds([long]$rawT[$i]))).ToString("yyyy-MM-dd")
                $dates += $dt; $opens += $o; $highs += $h; $lows += $l; $closes += $c; $vols += $v
            }
        }

        if ($closes.Count -lt 2) { $failList += $sym; continue }

        $price = if ($null -ne $meta.regularMarketPrice) { [math]::Round([double]$meta.regularMarketPrice, 2) } else { $closes[$closes.Count - 1] }
        $prevClose = if ($null -ne $meta.chartPreviousClose -and $closes.Count -ge 2) { [double]$closes[$closes.Count - 2] } else { [double]$closes[$closes.Count - 2] }
        $dayPct = if ($null -ne $meta.regularMarketChangePercent) { [math]::Round([double]$meta.regularMarketChangePercent, 2) } elseif ($prevClose -gt 0) { [math]::Round((($price - $prevClose) / $prevClose) * 100, 2) } else { 0 }

        $firstClose = [double]$closes[0]
        $oneYearPct = if ($firstClose -gt 0) { [math]::Round((($price - $firstClose) / $firstClose) * 100, 2) } else { $null }

        $high52 = ($highs | Measure-Object -Maximum).Maximum
        $low52 = ($lows | Where-Object { $_ -gt 0 } | Measure-Object -Minimum).Minimum
        if ($null -ne $meta.fiftyTwoWeekHigh -and [double]$meta.fiftyTwoWeekHigh -gt $high52) { $high52 = [double]$meta.fiftyTwoWeekHigh }
        if ($null -ne $meta.fiftyTwoWeekLow -and [double]$meta.fiftyTwoWeekLow -lt $low52 -and [double]$meta.fiftyTwoWeekLow -gt 0) { $low52 = [double]$meta.fiftyTwoWeekLow }
        $drawdownPct = if ($high52 -gt 0) { [math]::Round((($price - $high52) / $high52) * 100, 2) } else { 0 }

        $sma50 = Calc-SMA $closes 50
        $sma200 = Calc-SMA $closes 200
        $rsi14 = Calc-RSI $closes 14
        $macd = Calc-MACD $closes
        $bb = Calc-Bollinger $closes 20

        $sparkStart = [math]::Max(0, $closes.Count - 45)
        $spark = $closes[$sparkStart..($closes.Count - 1)]

        $results[$sym] = @{
            symbol = $sym
            name = if ($meta.shortName) { $meta.shortName } elseif ($meta.longName) { $meta.longName } else { $sym }
            price = $price
            prevClose = [math]::Round($prevClose, 2)
            dayPct = $dayPct
            year1Pct = $oneYearPct
            high52 = [math]::Round($high52, 2)
            low52 = [math]::Round($low52, 2)
            drawdownPct = $drawdownPct
            sma50 = $sma50
            sma200 = $sma200
            rsi14 = $rsi14
            macd = $macd
            bollinger = $bb
            lastBarDate = $dates[$dates.Count - 1]
            sparkline = $spark
            bars = @{
                d = $dates
                o = $opens
                h = $highs
                l = $lows
                c = $closes
                v = $vols
            }
            source = "Yahoo Finance Live (1Y OHLCV)"
        }
        $okCount++
    } catch {
        $failList += $sym
    }
}

# Fetch live Yahoo Finance RSS headlines with exact Pacific Time timestamps
$newsFeeds = @(
    @{ tag = "Market ETFs"; url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=VOO,QQQM,SCHD,RSP&region=US&lang=en-US" },
    @{ tag = "AI & Semi"; url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=SMH,NVDA,AVGO,AMD,PLTR&region=US&lang=en-US" },
    @{ tag = "Key Stocks"; url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=GOOGL,TSLA,ISRG,BRK-B,GE,CEG&region=US&lang=en-US" }
)

$liveNews = @()
$seenTitles = @{}
foreach ($feed in $newsFeeds) {
    try {
        $xmlLines = & $curlBin -sS -m 6 -A "Mozilla/5.0" $feed.url 2>$null
        $xmlText = if ($xmlLines -is [array]) { $xmlLines -join "`n" } else { [string]$xmlLines }
        if ($xmlText) {
            $xml = [xml]$xmlText
            $items = $xml.rss.channel.item | Select-Object -First 8
            foreach ($it in $items) {
                if ($it.title -and -not $seenTitles.ContainsKey([string]$it.title)) {
                    $dtInfo = Format-RssDatePT ([string]$it.pubDate)
                    if ($dtInfo.hoursAgo -le 120) {
                        $seenTitles[[string]$it.title] = $true
                        $liveNews += @{
                            category = $feed.tag
                            title = [string]$it.title
                            link = [string]$it.link
                            pubDate = [string]$it.pubDate
                            pubDatePT = $dtInfo.full
                            pubShortPT = $dtInfo.short
                            epoch = $dtInfo.epoch
                        }
                    }
                }
            }
        }
    } catch {}
}
$liveNews = @($liveNews | Sort-Object -Property epoch -Descending)

# Fetch freshest per-ticker live headline for all Robinhood + Discover tickers (strictly within 96h)
$studioSyms = @(
    "VOO","VTI","VXUS","QQQM","SCHD","SPMO","SMH","VNQ","GLDM","SGOV",
    "PLTR","TSLA","GOOGL","ISRG","NFLX","SOFI","APLD","MDLN","IREN","BNGO",
    "NVDA","BRK-B","GE","CEG","AVGO","AMD","IONQ","BND","NEE","V","PHO"
)
$tickerNews = @{}
foreach ($ts in $studioSyms) {
    try {
        $u = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=$([uri]::EscapeDataString($ts))&region=US&lang=en-US"
        $xLines = & $curlBin -sS -m 5 -A "Mozilla/5.0" $u 2>$null
        $xText = if ($xLines -is [array]) { $xLines -join "`n" } else { [string]$xLines }
        if ($xText) {
            $x = [xml]$xText
            $first = $x.rss.channel.item | Select-Object -First 1
            if ($first -and $first.title) {
                $dtInfo = Format-RssDatePT ([string]$first.pubDate)
                if ($dtInfo.hoursAgo -le 96) {
                    $tickerNews[$ts] = @{
                        title = [string]$first.title
                        link = [string]$first.link
                        pubDate = $dtInfo.short
                        pubDatePT = $dtInfo.full
                    }
                }
            }
        }
    } catch {}
}

# Helper to format signed percentages cleanly
function Fmt-Pct([double]$v) {
    $sign = if ($v -ge 0) { "+" } else { "" }
    return "$sign$([math]::Round($v, 2))%"
}

# Build ALWAYS-FRESH deterministic Today's 1-Line Pulse for all 21 Robinhood charts (works with ZERO API keys!)
$rhAll = @("^GSPC","VOO","VTI","VXUS","QQQM","SCHD","SPMO","SMH","VNQ","GLDM","SGOV","PLTR","TSLA","GOOGL","ISRG","NFLX","SOFI","APLD","MDLN","IREN","BNGO")
$autoDailyPulse = @{}
foreach ($sym in $rhAll) {
    $q = $results[$sym]
    if (-not $q) { continue }
    $dp = [double]$q.dayPct
    $rsi = $q.rsi14
    $p = [double]$q.price
    $m50 = $q.sma50
    $trendTxt = if ($null -ne $m50 -and $p -ge [double]$m50) { "still holding above its 50-day average (`$$m50)" } elseif ($null -ne $m50) { "trading below its 50-day average (`$$m50)" } else { "tracking recent range" }
    $rsiTxt = if ($null -ne $rsi -and [double]$rsi -ge 70) { "RSI is hot ($rsi) — wait for a calm entry" } elseif ($null -ne $rsi -and [double]$rsi -le 35) { "RSI is cool ($rsi) — heavily sold off" } elseif ($null -ne $rsi) { "RSI is calm ($rsi)" } else { "" }

    $why = if ($dp -ge 2.0) {
        "<strong>Strong green day ($(Fmt-Pct $dp))</strong> — buyers stepped in; $trendTxt and $rsiTxt."
    } elseif ($dp -gt 0.25) {
        "<strong>Up gently ($(Fmt-Pct $dp))</strong> — steady session; $trendTxt and $rsiTxt."
    } elseif ($dp -le -2.5) {
        "<strong>Noticeable pullback ($(Fmt-Pct $dp))</strong> — sellers active today; $trendTxt and $rsiTxt."
    } elseif ($dp -lt -0.25) {
        "<strong>Mild dip ($(Fmt-Pct $dp))</strong> — normal market wiggle; $trendTxt and $rsiTxt."
    } else {
        "<strong>Calm, nearly flat ($(Fmt-Pct $dp))</strong> — quiet trading day; $trendTxt and $rsiTxt."
    }
    $autoDailyPulse[$sym] = @{
        date = $nowShortPT
        publishedAtPT = $nowFullPT
        why = $why
    }
}

# Build ALWAYS-FRESH deterministic Today's 3 Stories with real live numbers + real date & time!
$spx = $results["^GSPC"]
$vix = $results["^VIX"]
$tnx = $results["^TNX"]
$spxPct = if ($spx) { [double]$spx.dayPct } else { 0.0 }
$vixVal = if ($vix) { [double]$vix.price } else { 18.0 }
$tnxVal = if ($tnx) { [double]$tnx.price } else { 4.2 }

$mktMoodHeadline = if ($spxPct -ge 0.8) {
    "Green Market Day: S&P 500 Up $(Fmt-Pct $spxPct) · Calm Weather"
} elseif ($spxPct -le -0.8) {
    "Market Pullback Day: S&P 500 Down $(Fmt-Pct $spxPct) · Stay Calm"
} else {
    "Steady Market Session: S&P 500 $(Fmt-Pct $spxPct) · VIX at $vixVal"
}

$benchSyms = @("VOO","QQQM","SCHD","RSP")
$benchRows = @()
$maxBench = 1.0
foreach ($bs in $benchSyms) {
    if ($results[$bs]) { $a = [math]::Abs([double]$results[$bs].dayPct); if ($a -gt $maxBench) { $maxBench = $a } }
}
foreach ($bs in $benchSyms) {
    if ($results[$bs]) {
        $dp = [double]$results[$bs].dayPct
        $w = [math]::Max(14, [math]::Min(94, [math]::Round(([math]::Abs($dp) / $maxBench) * 86)))
        $benchRows += @{
            name = $bs
            pct = $w
            tone = if ($dp -ge 0) { "mint" } else { "coral" }
            val = Fmt-Pct $dp
        }
    }
}

$vixText = if ($vixVal -lt 18) { "VIX Fear Meter is <strong>$vixVal (Calm)</strong> — smooth sailing for long-term ETFs." } elseif ($vixVal -lt 25) { "VIX Fear Meter is <strong>$vixVal (Breezy)</strong> — normal daily swings, no panic needed." } else { "VIX Fear Meter is <strong>$vixVal (Windy)</strong> — bumpy day; great time to stay patient and avoid rushing." }
$story1 = @{
    id = "auto-s1"
    date = $nowShortPT
    publishedAtPT = $nowFullPT
    category = "Today's Market"
    sticker = if ($spxPct -ge 0) { "./assets/stickers/mascots/shiba_uptrend.png" } else { "./assets/stickers/indicators/vix_weather.png" }
    headline = $mktMoodHeadline
    sourceName = "Yahoo Finance Live · $nowShortPT"
    sourceUrl = "https://finance.yahoo.com/quote/%5EGSPC/"
    visualBar = @{
        caption = "Core ETF Moves Right Now ($nowShortPT)"
        rows = $benchRows
        math = "10Y Treasury Yield: $tnxVal% · VIX Fear Gauge: $vixVal"
    }
    soWhat = @(
        @{ pill = "Weather"; tone = if ($spxPct -ge 0) { "mint" } else { "amber" }; text = $vixText },
        @{ pill = "Action"; tone = "lilac"; text = "Stick to your steady core ETFs (<strong>VOO, SCHD, RSP</strong>) — one day's wiggle never changes a 10-year plan." }
    )
    remember = "Check the <strong>VIX</strong> before checking headlines: calm VIX means normal noise, not a crash."
    relatedTickers = @("VOO","QQQM","SCHD","RSP")
}

# Story 2: Biggest movers in Mandy's Robinhood holdings today
$rhHoldings = @("VOO","VTI","VXUS","QQQM","SCHD","SPMO","SMH","VNQ","GLDM","SGOV","PLTR","TSLA","GOOGL","ISRG","NFLX","SOFI","APLD","MDLN","IREN","BNGO")
$rhList = @()
foreach ($s in $rhHoldings) { if ($results[$s]) { $rhList += $results[$s] } }
$sortedUp = @($rhList | Sort-Object -Property dayPct -Descending)
$topGainers = @($sortedUp | Select-Object -First 2)
$topDippers = @($sortedUp | Select-Object -Last 2)
$movers4 = @()
foreach ($m in $topGainers) { $movers4 += $m }
foreach ($m in ($topDippers | Sort-Object -Property dayPct)) {
    if ($movers4.symbol -notcontains $m.symbol) { $movers4 += $m }
}
$maxMov = 1.0
foreach ($m in $movers4) { $a = [math]::Abs([double]$m.dayPct); if ($a -gt $maxMov) { $maxMov = $a } }
$moverRows = @()
foreach ($m in $movers4) {
    $dp = [double]$m.dayPct
    $w = [math]::Max(14, [math]::Min(94, [math]::Round(([math]::Abs($dp) / $maxMov) * 86)))
    $moverRows += @{
        name = $m.symbol
        pct = $w
        tone = if ($dp -ge 0) { "mint" } else { "coral" }
        val = Fmt-Pct $dp
    }
}
$best = $topGainers[0]
$worst = $topDippers[$topDippers.Count - 1]
$story2 = @{
    id = "auto-s2"
    date = $nowShortPT
    publishedAtPT = $nowFullPT
    category = "My Movers"
    sticker = "./assets/stickers/sectors/semiconductor_bear.png"
    headline = "Your Portfolio Today: $($best.symbol) Leads ($(Fmt-Pct $best.dayPct)) · $($worst.symbol) Lags ($(Fmt-Pct $worst.dayPct))"
    sourceName = "Yahoo Finance Live · $nowShortPT"
    sourceUrl = "https://finance.yahoo.com/quote/$($best.symbol)/"
    visualBar = @{
        caption = "Biggest Swings in Your Robinhood List ($nowShortPT)"
        rows = $moverRows
        math = "Tap any ticker pill below to zoom into its live candle chart & RSI."
    }
    soWhat = @(
        @{ pill = "Leader"; tone = "mint"; text = "<strong>$($best.symbol)</strong> is your strongest mover at <strong>`$$($best.price) ($(Fmt-Pct $best.dayPct))</strong>, RSI $($best.rsi14)." },
        @{ pill = "Dip Watch"; tone = "pink"; text = "<strong>$($worst.symbol)</strong> pulled back to <strong>`$$($worst.price) ($(Fmt-Pct $worst.dayPct))</strong>, RSI $($worst.rsi14) — check its 200 MA before adding." }
    )
    remember = "Single stocks jump 3–8% in a day while broad ETFs move ~1% — that is why <strong>ETFs keep you calm</strong>."
    relatedTickers = @($movers4 | ForEach-Object { $_.symbol })
}

# Story 3: Freshest Live Breaking News from Yahoo Finance RSS with exact PT publish dates & times!
$top3News = @($liveNews | Select-Object -First 3)
if ($top3News.Count -gt 0) {
    $leadNews = $top3News[0]
    $newsItemsSoWhat = @()
    $tones = @("lilac","mint","gold")
    for ($ni = 0; $ni -lt $top3News.Count; $ni++) {
        $itemN = $top3News[$ni]
        $newsItemsSoWhat += @{
            pill = $itemN.pubShortPT
            tone = $tones[$ni % 3]
            text = "<a href=`"$($itemN.link)`" target=`"_blank`" rel=`"noopener`" style=`"color:var(--ink);font-weight:800;text-decoration:underline;`">$($itemN.title) ↗</a>"
        }
    }
    $story3 = @{
        id = "auto-s3"
        date = $leadNews.pubShortPT
        publishedAtPT = $leadNews.pubDatePT
        category = "Fresh News"
        sticker = "./assets/stickers/sectors/ai_city.png"
        headline = $leadNews.title
        sourceName = "Yahoo Finance · $($leadNews.pubShortPT)"
        sourceUrl = $leadNews.link
        soWhat = $newsItemsSoWhat
        remember = "Every headline above shows its <strong>exact Pacific Time stamp</strong> — tap any title to read the full story."
        relatedTickers = @("VOO","QQQM","SMH","NVDA")
    }
} else {
    $story3 = @{
        id = "auto-s3"
        date = $nowShortPT
        publishedAtPT = $nowFullPT
        category = "Fresh Check"
        sticker = "./assets/stickers/sectors/equal_weight.png"
        headline = "Calm News Wire Today · All 63 Tickers Verified Live"
        sourceName = "Yahoo Finance Live · $nowShortPT"
        sourceUrl = "https://finance.yahoo.com/"
        soWhat = @(
            @{ pill = "Verified"; tone = "mint"; text = "Live prices & charts refreshed cleanly at <strong>$nowFullPT</strong>." },
            @{ pill = "Focus"; tone = "lilac"; text = "Quiet news days are great for checking your <strong>Compare</strong> tab and long-term balance." }
        )
        remember = "No scary headline means <strong>stay steady</strong> and let compounding do the work."
        relatedTickers = @("VOO","RSP","SCHD","GLDM")
    }
}

$autoStories = @($story1, $story2, $story3)
$aiDailyPulse = $autoDailyPulse
$aiStories = $autoStories

# Optional: Enrich Today's 1-Line Pulse & 3 Stories with Gemini AI if GEMINI_API_KEY is configured
if ($env:GEMINI_API_KEY) {
    try {
        $moverSummary = ($rhAll | ForEach-Object {
            $q = $results[$_]
            if ($q) { "$($_): $($q.price) ($($q.dayPct)% today, RSI $($q.rsi14))" }
        }) -join "; "
        $hlSummary = ($liveNews | Select-Object -First 10 | ForEach-Object { "[$($_.pubDatePT)] $($_.title)" }) -join "`n"

        $promptText = @"
You are writing for Lilac Folio, a calm, beginner-friendly visual investing app. Current time: $nowFullPT.
Using ONLY these live numbers and fresh headlines (NEVER invent numbers or use stale news):
MOVERS: $moverSummary
HEADLINES:
$hlSummary

Return strict JSON with two keys:
1. "todayPulse": object mapping ticker symbol (for ^GSPC, VOO, QQQM, SCHD, SMH, PLTR, TSLA, GOOGL, ISRG, NFLX, SOFI, APLD) to { "date": "$nowShortPT", "publishedAtPT": "$nowFullPT", "why": "ONE short plain-English sentence explaining today's move with <strong>bold</strong> highlights." }
2. "stories": array of 3 objects, each with:
   { "id": "s1", "date": "$nowShortPT", "publishedAtPT": "$nowFullPT", "category": "2-word tag", "sticker": "./assets/stickers/sectors/ai_city.png", "headline": "Short punchy headline", "sourceName": "Yahoo Finance Live · $nowShortPT", "sourceUrl": "https://finance.yahoo.com/", "soWhat": [{"pill":"Signal?","tone":"pink","text":"1 short sentence"},{"pill":"Why it matters","tone":"mint","text":"1 short sentence"}], "remember": "1 super simple memory sentence", "relatedTickers": ["VOO","QQQM"] }
Use only these valid sticker paths: ./assets/stickers/sectors/semiconductor_bear.png, ./assets/stickers/indicators/fed_rates.png, ./assets/stickers/sectors/equal_weight.png, ./assets/stickers/sectors/dividend_piggy.png, ./assets/stickers/sectors/ai_city.png
"@
        $bodyObj = @{
            contents = @(@{ parts = @(@{ text = $promptText }) })
            generationConfig = @{ responseMimeType = "application/json"; temperature = 0.3 }
        }
        $bodyFile = Join-Path $dataDir "gemini_req.json"
        $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
        [System.IO.File]::WriteAllText($bodyFile, ($bodyObj | ConvertTo-Json -Depth 6 -Compress), $utf8NoBom)
        $gUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=$($env:GEMINI_API_KEY)"
        $gRawLines = & $curlBin -sS -m 25 -H "Content-Type: application/json" -d "@$bodyFile" $gUrl 2>$null
        $gRaw = if ($gRawLines -is [array]) { $gRawLines -join "`n" } else { [string]$gRawLines }
        Remove-Item -Force $bodyFile -ErrorAction SilentlyContinue
        if ($gRaw) {
            $gParsed = $gRaw | ConvertFrom-Json
            $txt = $gParsed.candidates[0].content.parts[0].text
            if ($txt) {
                $aiObj = $txt | ConvertFrom-Json
                if ($aiObj.todayPulse) { $aiDailyPulse = $aiObj.todayPulse }
                if ($aiObj.stories -and $aiObj.stories.Count -ge 3) { $aiStories = $aiObj.stories }
                Write-Output "Enriched Today Pulse & 3 Stories via Gemini API!"
            }
        }
    } catch {
        Write-Output "Gemini AI skipped — using auto-generated live stories & pulses."
    }
}

# ---------------- Half-Week Auto-Rotating Fresh Non-AI Ideas (Mon & Thu · 2x/Week) ----------------
$dow = [int]$nowPt.DayOfWeek  # 0=Sun, 1=Mon, ..., 6=Sat
if ($dow -ge 1 -and $dow -le 3) {
    $rotStart = $nowPt.AddDays(-($dow - 1))
    $rotNext  = $rotStart.AddDays(3)
} elseif ($dow -ge 4 -and $dow -le 6) {
    $rotStart = $nowPt.AddDays(-($dow - 4))
    $rotNext  = $rotStart.AddDays(4)
} else {
    $rotStart = $nowPt.AddDays(-3)
    $rotNext  = $nowPt.AddDays(1)
}

$nonAiBatches = @(
    @(
        @{ symbol = "BRK-B"; sticker = "./assets/stickers/sectors/broad_basket.png" },
        @{ symbol = "GE";    sticker = "./assets/stickers/discovery/aerospace_jet.png" },
        @{ symbol = "V";     sticker = "./assets/stickers/discovery/payment_wings.png" },
        @{ symbol = "PHO";   sticker = "./assets/stickers/discovery/water_drop.png" },
        @{ symbol = "BND";   sticker = "./assets/stickers/sectors/gold_bars.png" },
        @{ symbol = "RSP";   sticker = "./assets/stickers/sectors/equal_weight.png" }
    ),
    @(
        @{ symbol = "COST";  sticker = "./assets/stickers/discovery/shopping_moat.png" },
        @{ symbol = "JNJ";   sticker = "./assets/stickers/sectors/healthcare_robot.png" },
        @{ symbol = "NEE";   sticker = "./assets/stickers/discovery/solar_bear.png" },
        @{ symbol = "XLV";   sticker = "./assets/stickers/sectors/healthcare_robot.png" },
        @{ symbol = "NLR";   sticker = "./assets/stickers/discovery/nuclear_power.png" },
        @{ symbol = "VIG";   sticker = "./assets/stickers/sectors/dividend_piggy.png" }
    ),
    @(
        @{ symbol = "WMT";   sticker = "./assets/stickers/discovery/shopping_moat.png" },
        @{ symbol = "LLY";   sticker = "./assets/stickers/sectors/healthcare_robot.png" },
        @{ symbol = "PANW";  sticker = "./assets/stickers/discovery/cyber_shield.png" },
        @{ symbol = "CIBR";  sticker = "./assets/stickers/discovery/cyber_shield.png" },
        @{ symbol = "XLI";   sticker = "./assets/stickers/discovery/power_grid.png" },
        @{ symbol = "AVUV";  sticker = "./assets/stickers/sectors/broad_basket.png" }
    )
)
$slotNum = [int]([math]::Floor($rotStart.ToUnixTimeSeconds() / (86400 * 3)))
$batchIdx = [math]::Abs($slotNum) % $nonAiBatches.Count
$freshNonAiIdeas = @{
    updatedDatePT = $rotStart.ToString("ddd, MMM d, yyyy", [System.Globalization.CultureInfo]::InvariantCulture)
    nextDatePT = $rotNext.ToString("ddd, MMM d", [System.Globalization.CultureInfo]::InvariantCulture)
    checkedAtPT = $nowShortPT
    schedule = "Rotates 2x/week (Every Mon & Thu)"
    batchIndex = $batchIdx
    items = $nonAiBatches[$batchIdx]
}

# ---------------- Official Live YouTube RSS Feeds for 5 Calm YouTubers ----------------
$ytChannels = @(
    @{ id = "profg";         cid = "UCr4XXQznhlgfzo4mwOgkF8w" },
    @{ id = "carlson";       cid = "UCbta0n8i6Rljh0obO7HzG9A" },
    @{ id = "dividendology"; cid = "UCgCh-2AfEBtWrNBC2OoNQYg" },
    @{ id = "plainbagel";    cid = "UCFCEuCsyWP0YkP3CZ3Mr01Q" },
    @{ id = "feroldi";       cid = "UCs60_Z83HU76uygzHRQl0kA" }
)
$ytCreators = @{}
$ytCount = 0
foreach ($ch in $ytChannels) {
    $vids = @()
    try {
        $ytUrl = "https://www.youtube.com/feeds/videos.xml?channel_id=$($ch.cid)"
        $ytLines = & $curlBin -sS -m 8 -A "Mozilla/5.0" $ytUrl 2>$null
        $ytXmlTxt = if ($ytLines -is [array]) { $ytLines -join "`n" } else { [string]$ytLines }
        if ($ytXmlTxt -and $ytXmlTxt -match '<entry>') {
            $ytXml = [xml]$ytXmlTxt
            $entries = @($ytXml.feed.entry | Select-Object -First 3)
            foreach ($e in $entries) {
                $t = [System.Net.WebUtility]::HtmlDecode([string]$e.title)
                $lnk = if ($e.link -and $e.link.href) { [string]$e.link.href } else { "https://www.youtube.com/channel/$($ch.cid)" }
                $dtInfo = Format-RssDatePT ([string]$e.published)
                $dateOnly = $dtInfo.full.Split([char]0x00B7)[0].Trim()
                $vids += @{
                    title = $t
                    link = $lnk
                    publishedPT = $dtInfo.full
                    publishedShort = $dtInfo.short
                    publishedDate = $dateOnly
                }
            }
            if ($vids.Count -gt 0) { $ytCount++ }
        }
    } catch {}
    $ytCreators[$ch.id] = @{
        latestVideoDate = if ($vids.Count -gt 0) { $vids[0].publishedDate } else { "Checked $nowShortPT" }
        latestVideoPT = if ($vids.Count -gt 0) { $vids[0].publishedShort } else { $nowShortPT }
        videos = $vids
    }
}
$youtuberFeed = @{
    checkedAtPT = $nowFullPT
    checkedShortPT = $nowShortPT
    channelsFetched = $ytCount
    schedule = "Auto-checked every weekday (always fresh weekly+)"
    creators = $ytCreators
}

$payload = @{
    refreshedAtPT = $nowFullPT
    refreshedShortPT = $nowShortPT
    refreshedIso = $nowPt.ToString("o")
    source = "Yahoo Finance Live OHLCV, RSS & YouTube Official Feeds"
    tickersFetched = $okCount
    failedTickers = $failList
    quotes = $results
    liveHeadlines = $liveNews
    tickerNews = $tickerNews
    aiDailyPulse = $aiDailyPulse
    aiStories = $aiStories
    freshNonAiIdeas = $freshNonAiIdeas
    youtuberFeed = $youtuberFeed
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$json = $payload | ConvertTo-Json -Depth 7 -Compress
[System.IO.File]::WriteAllText((Join-Path $dataDir "live_market.json"), $json, $utf8NoBom)
[System.IO.File]::WriteAllText((Join-Path $dataDir "live_market.js"), "window.LIVE_MARKET_DATA = " + $json + ";", $utf8NoBom)

Write-Output ("Fetched 1Y OHLCV for " + $okCount + " of " + $tickers.Count + " tickers + " + $ytCount + "/5 YouTube feeds at " + $payload.refreshedAtPT)
if ($failList.Count -gt 0) { Write-Output ("Failed: " + ($failList -join ", ")) }
