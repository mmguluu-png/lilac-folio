# Lilac Folio — Live 1-Year OHLCV Market Data & Technical Indicators Refresher (v6)
# Fetches real 1-year daily OHLCV bars for all 63 tickers so the Kawaii TradingView chart
# can draw real Candlesticks, Smooth Line, 50/200 MA, Bollinger Cloud, Support/Resistance, Volume & RSI(14).

$ErrorActionPreference = "Continue"
$curlBin = if ($IsLinux -or $IsMacOS) { "curl" } else { "curl.exe" }
$projectRoot = Split-Path -Parent $PSScriptRoot
$dataDir = Join-Path $projectRoot "data"
New-Item -ItemType Directory -Force -Path $dataDir | Out-Null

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
        $rawText = & $curlBin -sS -m 6 -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" $url 2>$null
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
                $dt = [DateTimeOffset]::FromUnixTimeSeconds([long]$rawT[$i]).ToOffset([TimeSpan]::FromHours(-8)).ToString("yyyy-MM-dd")
                $dates += $dt; $opens += $o; $highs += $h; $lows += $l; $closes += $c; $vols += $v
            }
        }

        if ($closes.Count -lt 2) { $failList += $sym; continue }

        $price = if ($null -ne $meta.regularMarketPrice) { [math]::Round([double]$meta.regularMarketPrice, 2) } else { $closes[$closes.Count - 1] }
        $prevClose = [double]$closes[$closes.Count - 2]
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
            # Full 1Y OHLCV bars for interactive Kawaii TradingView charts!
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

$newsFeeds = @(
    @{ tag = "Market ETFs"; url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=VOO,QQQM,SCHD,RSP&region=US&lang=en-US" },
    @{ tag = "AI & Semi"; url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=SMH,NVDA,AVGO,AMD,PLTR&region=US&lang=en-US" },
    @{ tag = "Key Stocks"; url = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=GOOGL,TSLA,ISRG,BRK-B,GE,CEG&region=US&lang=en-US" }
)

$liveNews = @()
$seenTitles = @{}
foreach ($feed in $newsFeeds) {
    try {
        $xmlText = (& $curlBin -sS -m 6 -A "Mozilla/5.0" $feed.url 2>$null) -join "`n"
        if ($xmlText) {
            $xml = [xml]$xmlText
            $items = $xml.rss.channel.item | Select-Object -First 6
            foreach ($it in $items) {
                if ($it.title -and -not $seenTitles.ContainsKey($it.title)) {
                    $seenTitles[$it.title] = $true
                    $liveNews += @{
                        category = $feed.tag
                        title = [string]$it.title
                        link = [string]$it.link
                        pubDate = [string]$it.pubDate
                    }
                }
            }
        }
    } catch {}
}

$nowPt = [DateTimeOffset]::UtcNow.ToOffset([TimeSpan]::FromHours(-8))

# Fetch freshest per-ticker live headline (strictly within last 72h, never stale 1-year-old news!)
$studioSyms = @("VOO","QQQM","SCHD","SMH","NVDA","BRK-B","GE","CEG","PLTR","TSLA","AVGO","AMD","GOOGL","IONQ","BND","NEE","V","PHO")
$tickerNews = @{}
foreach ($ts in $studioSyms) {
    try {
        $u = "https://feeds.finance.yahoo.com/rss/2.0/headline?s=$([uri]::EscapeDataString($ts))&region=US&lang=en-US"
        $xText = (& $curlBin -sS -m 5 -A "Mozilla/5.0" $u 2>$null) -join "`n"
        if ($xText) {
            $x = [xml]$xText
            $first = $x.rss.channel.item | Select-Object -First 1
            if ($first -and $first.title) {
                $isFresh = $true
                $pubStr = [string]$first.pubDate
                try {
                    $parsedDt = [DateTimeOffset]::Parse($pubStr)
                    if (($nowPt - $parsedDt).TotalHours -gt 96) { $isFresh = $false }
                } catch {}
                if ($isFresh) {
                    $tickerNews[$ts] = @{
                        title = [string]$first.title
                        link = [string]$first.link
                        pubDate = $pubStr.Substring(0, [math]::Min(16, $pubStr.Length))
                    }
                }
            }
        }
    } catch {}
}

$aiDailyPulse = $null
$aiStories = $null

# Optional: Auto-generate fresh plain-English Today's 1-Line Pulse & 3 Swipeable Stories via free Gemini API!
if ($env:GEMINI_API_KEY) {
    try {
        $rhSyms = @("^GSPC","VOO","VTI","VXUS","QQQM","SCHD","SPMO","SMH","VNQ","GLDM","SGOV","PLTR","TSLA","GOOGL","ISRG","NFLX","SOFI","APLD","MDLN","IREN","BNGO")
        $moverSummary = ($rhSyms | ForEach-Object {
            $q = $results[$_]
            if ($q) { "$($_): $($q.price) ($($q.dayPct)% today, RSI $($q.rsi14))" }
        }) -join "; "
        $hlSummary = ($liveNews | Select-Object -First 10 | ForEach-Object { "[$($_.pubDate)] $($_.title)" }) -join "`n"

        $promptText = @"
You are writing for Lilac Folio, a calm, beginner-friendly visual investing app. Date: $($nowPt.ToString("yyyy-MM-dd")).
Using ONLY these live numbers and fresh headlines (NEVER invent numbers or use stale news):
MOVERS: $moverSummary
HEADLINES:
$hlSummary

Return strict JSON with two keys:
1. "todayPulse": object mapping ticker symbol (for ^GSPC, VOO, QQQM, SCHD, SMH, PLTR, TSLA, GOOGL, ISRG, NFLX, SOFI, APLD) to { "date": "$($nowPt.ToString("MMM d"))", "why": "ONE short plain-English sentence explaining today's move with <strong>bold</strong> highlights. If no company news, say calm day moving with the market." }
2. "stories": array of 3 objects, each with:
   { "id": "s1", "date": "$($nowPt.ToString("MMM d, yyyy"))", "category": "2-word tag", "sticker": "./assets/stickers/sectors/ai_city.png", "headline": "Short punchy headline", "sourceName": "Yahoo Finance Live", "sourceUrl": "https://finance.yahoo.com/", "soWhat": [{"pill":"Signal?","tone":"pink","text":"1 short sentence"},{"pill":"Why it matters","tone":"mint","text":"1 short sentence"}], "remember": "1 super simple memory sentence", "relatedTickers": ["VOO","QQQM"] }
Use only these valid sticker paths: ./assets/stickers/sectors/semiconductor_bear.png, ./assets/stickers/indicators/fed_rates.png, ./assets/stickers/sectors/equal_weight.png, ./assets/stickers/sectors/dividend_piggy.png, ./assets/stickers/sectors/ai_city.png
"@
        $bodyObj = @{
            contents = @(@{ parts = @(@{ text = $promptText }) })
            generationConfig = @{ responseMimeType = "application/json"; temperature = 0.3 }
        }
        $bodyFile = Join-Path $dataDir "gemini_req.json"
        [System.IO.File]::WriteAllText($bodyFile, ($bodyObj | ConvertTo-Json -Depth 6 -Compress), [System.Text.Encoding]::UTF8)
        $gUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=$($env:GEMINI_API_KEY)"
        $gRaw = & $curlBin -sS -m 25 -H "Content-Type: application/json" -d "@$bodyFile" $gUrl 2>$null
        Remove-Item -Force $bodyFile -ErrorAction SilentlyContinue
        if ($gRaw) {
            $gParsed = $gRaw | ConvertFrom-Json
            $txt = $gParsed.candidates[0].content.parts[0].text
            if ($txt) {
                $aiObj = $txt | ConvertFrom-Json
                if ($aiObj.todayPulse) { $aiDailyPulse = $aiObj.todayPulse }
                if ($aiObj.stories) { $aiStories = $aiObj.stories }
                Write-Output "Generated fresh AI Today Pulse & 3 Stories via Gemini API!"
            }
        }
    } catch {
        Write-Output "Gemini AI refresh skipped (fallback to curated)."
    }
}

$payload = @{
    refreshedAtPT = $nowPt.ToString("yyyy-MM-dd hh:mm tt") + " PT"
    refreshedIso = $nowPt.ToString("o")
    source = "Yahoo Finance Live OHLCV & RSS"
    tickersFetched = $okCount
    failedTickers = $failList
    quotes = $results
    liveHeadlines = $liveNews
    tickerNews = $tickerNews
    aiDailyPulse = $aiDailyPulse
    aiStories = $aiStories
}

$json = $payload | ConvertTo-Json -Depth 6 -Compress
[System.IO.File]::WriteAllText((Join-Path $dataDir "live_market.json"), $json, [System.Text.Encoding]::UTF8)
[System.IO.File]::WriteAllText((Join-Path $dataDir "live_market.js"), "window.LIVE_MARKET_DATA = " + $json + ";", [System.Text.Encoding]::UTF8)

Write-Output ("Fetched 1Y OHLCV for " + $okCount + " of " + $tickers.Count + " tickers at " + $payload.refreshedAtPT)
if ($failList.Count -gt 0) { Write-Output ("Failed: " + ($failList -join ", ")) }
