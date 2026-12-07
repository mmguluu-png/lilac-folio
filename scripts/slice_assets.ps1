# Slices 3x3 Japanese kawaii sticker sheets into individual transparent PNGs
# Uses edge-seeded flood-fill background removal so white details INSIDE brown outlines stay opaque!

Add-Type -AssemblyName System.Drawing

$artifactDir = "C:\Users\mlsmh\.gemini\antigravity\brain\00616f2c-614e-4d96-9c6f-811edfdf2a49"
$projectRoot = "C:\Users\mlsmh\.gemini\antigravity\scratch\mandy-master-screener"

$bannerDir = Join-Path $projectRoot "assets\banners"
$mascotDir = Join-Path $projectRoot "assets\stickers\mascots"
$sectorDir = Join-Path $projectRoot "assets\stickers\sectors"
$indDir    = Join-Path $projectRoot "assets\stickers\indicators"
$discDir   = Join-Path $projectRoot "assets\stickers\discovery"

New-Item -ItemType Directory -Force -Path $bannerDir, $mascotDir, $sectorDir, $indDir, $discDir | Out-Null

# 1. Copy the 4 wide banners
$banners = @{
    "banner_today.jpg"    = "banner_today_v2_1796595280246.jpg"
    "banner_screener.jpg" = "banner_screener_1796595266348.jpg"
    "banner_compare.jpg"  = "banner_compare_1796595265039.jpg"
    "banner_datalab.jpg"  = "banner_datalab_1796595265888.jpg"
}
foreach ($destName in $banners.Keys) {
    Copy-Item -Force (Join-Path $artifactDir $banners[$destName]) (Join-Path $bannerDir $destName)
}
Write-Output "Copied 4 wide banners."

# Compile tiny C# helper for fast edge-flood-fill transparent PNG slicing + auto-trim + resize to crisp 256x256
$csCode = @"
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class StickerSlicer {
    public static void SliceSheet(string inputPath, string outDir, string[] names, int threshold) {
        using (Bitmap src = new Bitmap(inputPath)) {
            int cellW = src.Width / 3;
            int cellH = src.Height / 3;

            for (int idx = 0; idx < 9 && idx < names.Length; idx++) {
                int row = idx / 3;
                int col = idx % 3;
                int x0 = col * cellW;
                int y0 = row * cellH;
                int w = (col == 2) ? (src.Width - x0) : cellW;
                int h = (row == 2) ? (src.Height - y0) : cellH;

                using (Bitmap cell = new Bitmap(w, h, PixelFormat.Format32bppArgb)) {
                    using (Graphics g = Graphics.FromImage(cell)) {
                        g.DrawImage(src, new Rectangle(0, 0, w, h), new Rectangle(x0, y0, w, h), GraphicsUnit.Pixel);
                    }

                    // Lock bits for fast edge flood-fill
                    BitmapData data = cell.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
                    int stride = data.Stride;
                    byte[] pixels = new byte[stride * h];
                    Marshal.Copy(data.Scan0, pixels, 0, pixels.Length);

                    bool[] visited = new bool[w * h];
                    Queue<int> q = new Queue<int>();

                    Func<int, int, bool> isBg = (px, py) => {
                        int o = py * stride + px * 4;
                        byte b = pixels[o];
                        byte gr = pixels[o + 1];
                        byte r = pixels[o + 2];
                        return (r >= threshold && gr >= threshold && b >= threshold);
                    };

                    // Seed all 4 borders
                    for (int x = 0; x < w; x++) {
                        if (isBg(x, 0)) { visited[x] = true; q.Enqueue(x); }
                        if (isBg(x, h - 1)) { int i = (h - 1) * w + x; visited[i] = true; q.Enqueue(i); }
                    }
                    for (int y = 0; y < h; y++) {
                        if (isBg(0, y)) { int i = y * w; if (!visited[i]) { visited[i] = true; q.Enqueue(i); } }
                        if (isBg(w - 1, y)) { int i = y * w + (w - 1); if (!visited[i]) { visited[i] = true; q.Enqueue(i); } }
                    }

                    int[] dx = { 1, -1, 0, 0 };
                    int[] dy = { 0, 0, 1, -1 };

                    while (q.Count > 0) {
                        int cur = q.Dequeue();
                        int cx = cur % w;
                        int cy = cur / w;
                        int o = cy * stride + cx * 4;
                        pixels[o + 3] = 0; // transparent

                        for (int d = 0; d < 4; d++) {
                            int nx = cx + dx[d];
                            int ny = cy + dy[d];
                            if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                                int ni = ny * w + nx;
                                if (!visited[ni] && isBg(nx, ny)) {
                                    visited[ni] = true;
                                    q.Enqueue(ni);
                                }
                            }
                        }
                    }

                    // Gentle 1px edge feathering for near-white anti-aliased fringe pixels next to transparent bg
                    for (int y = 1; y < h - 1; y++) {
                        for (int x = 1; x < w - 1; x++) {
                            int o = y * stride + x * 4;
                            if (pixels[o + 3] > 0) {
                                byte b = pixels[o], gr = pixels[o + 1], r = pixels[o + 2];
                                int lum = (r + gr + b) / 3;
                                if (lum >= 225) {
                                    bool touchesTrans =
                                        pixels[y * stride + (x - 1) * 4 + 3] == 0 ||
                                        pixels[y * stride + (x + 1) * 4 + 3] == 0 ||
                                        pixels[(y - 1) * stride + x * 4 + 3] == 0 ||
                                        pixels[(y + 1) * stride + x * 4 + 3] == 0;
                                    if (touchesTrans) {
                                        pixels[o + 3] = (byte)Math.Max(0, (255 - lum) * 6);
                                    }
                                }
                            }
                        }
                    }

                    // Compute tight bounding box of non-transparent pixels
                    int minX = w, minY = h, maxX = 0, maxY = 0;
                    for (int y = 0; y < h; y++) {
                        for (int x = 0; x < w; x++) {
                            if (pixels[y * stride + x * 4 + 3] > 20) {
                                if (x < minX) minX = x;
                                if (x > maxX) maxX = x;
                                if (y < minY) minY = y;
                                if (y > maxY) maxY = y;
                            }
                        }
                    }

                    Marshal.Copy(pixels, 0, data.Scan0, pixels.Length);
                    cell.UnlockBits(data);

                    if (maxX <= minX || maxY <= minY) { minX = 0; minY = 0; maxX = w - 1; maxY = h - 1; }
                    int bw = maxX - minX + 1;
                    int bh = maxY - minY + 1;
                    int pad = (int)(Math.Max(bw, bh) * 0.06);
                    int sq = Math.Max(bw, bh) + pad * 2;

                    int outSize = 240;
                    using (Bitmap finalImg = new Bitmap(outSize, outSize, PixelFormat.Format32bppArgb)) {
                        using (Graphics g2 = Graphics.FromImage(finalImg)) {
                            g2.Clear(Color.Transparent);
                            g2.InterpolationMode = InterpolationMode.HighQualityBicubic;
                            g2.SmoothingMode = SmoothingMode.HighQuality;
                            g2.PixelOffsetMode = PixelOffsetMode.HighQuality;

                            float scale = (float)(outSize - 16) / (float)Math.Max(bw, bh);
                            int drawW = (int)Math.Round(bw * scale);
                            int drawH = (int)Math.Round(bh * scale);
                            int drawX = (outSize - drawW) / 2;
                            int drawY = (outSize - drawH) / 2;

                            g2.DrawImage(cell, new Rectangle(drawX, drawY, drawW, drawH), new Rectangle(minX, minY, bw, bh), GraphicsUnit.Pixel);
                        }
                        string outPath = System.IO.Path.Combine(outDir, names[idx] + ".png");
                        finalImg.Save(outPath, ImageFormat.Png);
                    }
                }
            }
        }
    }
}
"@

Add-Type -TypeDefinition $csCode -ReferencedAssemblies System.Drawing

[StickerSlicer]::SliceSheet(
    (Join-Path $artifactDir "stickers_mascots_1796595287800.jpg"),
    $mascotDir,
    @("girl_magnifier","cat_detective","bear_desk","shiba_uptrend","cat_sleeping","cat_dividends","bear_baskets","golden_scale","girl_celebrate"),
    240
)

[StickerSlicer]::SliceSheet(
    (Join-Path $artifactDir "stickers_sectors_1796595268536.jpg"),
    $sectorDir,
    @("ai_city","semiconductor_bear","quantum_cat","datacenter_cloud","broad_basket","dividend_piggy","gold_bars","healthcare_robot","equal_weight"),
    240
)

[StickerSlicer]::SliceSheet(
    (Join-Path $artifactDir "kawaii_indicators_3x3_sheet_1796595309361.jpg"),
    $indDir,
    @("candlesticks","moving_averages","rsi_gauge","macd_waves","bollinger_bands","quality_dip","cpi_basket","fed_rates","vix_weather"),
    240
)

[StickerSlicer]::SliceSheet(
    (Join-Path $artifactDir "kawaii_sector_icons_3x3_notext_1796604235338.jpg"),
    $discDir,
    @("nuclear_power","power_grid","cyber_shield","water_drop","aerospace_jet","solar_bear","shopping_moat","payment_wings","gift_discovery"),
    240
)

Write-Output "Sliced 36 transparent PNG stickers successfully!"
