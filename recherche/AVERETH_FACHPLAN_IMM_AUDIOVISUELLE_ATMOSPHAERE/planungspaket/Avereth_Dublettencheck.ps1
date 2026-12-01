param([switch]$Apply, [string]$AssetRoot = $PSScriptRoot)
$ErrorActionPreference = 'Stop'
$AssetRoot = (Resolve-Path -LiteralPath $AssetRoot).Path
$bg = Join-Path $AssetRoot 'backgrounds'
$music = Join-Path $AssetRoot 'audio\music'
$ambient = Join-Path $AssetRoot 'audio\ambience'
foreach ($dir in @($bg, $music, $ambient)) { if (-not (Test-Path -LiteralPath $dir -PathType Container)) { throw "Ordner fehlt: $dir. Skript in den entpackten gemeinsamen Assetordner kopieren." } }

# Only these paired, same-category aliases are eligible. Cross-category matches remain untouched.
$groups = @(
    [pscustomobject]@{ Category='apothecary'; KeepDay='avereth_apothecary.png'; CopyDay='avereth_apothecary_01.png'; KeepNight='avereth_apothecary_night.png'; CopyNight='avereth_apothecary_01_night.png' }
    [pscustomobject]@{ Category='arcane'; KeepDay='avereth_arcane.png'; CopyDay='avereth_arcane_01.png'; KeepNight='avereth_arcane_night.png'; CopyNight='avereth_arcane_01_night.png' }
    [pscustomobject]@{ Category='city'; KeepDay='avereth_city.png'; CopyDay='avereth_city_01.png'; KeepNight='avereth_city_night.png'; CopyNight='avereth_city_01_night.png' }
    [pscustomobject]@{ Category='dungeon_inside'; KeepDay='avereth_dungeon_inside.png'; CopyDay='avereth_dungeon_inside_01.png'; KeepNight='avereth_dungeon_inside_night.png'; CopyNight='avereth_dungeon_inside_01_night.png' }
    [pscustomobject]@{ Category='forest'; KeepDay='avereth_forest.png'; CopyDay='avereth_forest_01.png'; KeepNight='avereth_forest_night.png'; CopyNight='avereth_forest_01_night.png' }
    [pscustomobject]@{ Category='general'; KeepDay='avereth_general.png'; CopyDay='avereth_general_01.png'; KeepNight='avereth_general_night.png'; CopyNight='avereth_general_01_night.png' }
    [pscustomobject]@{ Category='guild_hall'; KeepDay='avereth_guild_hall.png'; CopyDay='avereth_guild_hall_01.png'; KeepNight='avereth_guild_hall_night.png'; CopyNight='avereth_guild_hall_01_night.png' }
    [pscustomobject]@{ Category='inn'; KeepDay='avereth_inn.png'; CopyDay='avereth_inn_01.png'; KeepNight='avereth_inn_night.png'; CopyNight='avereth_inn_01_night.png' }
    [pscustomobject]@{ Category='interior'; KeepDay='avereth_interior.png'; CopyDay='avereth_interior_01.png'; KeepNight='avereth_interior_night.png'; CopyNight='avereth_interior_01_night.png' }
    [pscustomobject]@{ Category='market'; KeepDay='avereth_market.png'; CopyDay='avereth_market_02.png'; KeepNight='avereth_market_night.png'; CopyNight='avereth_market_02_night.png' }
    [pscustomobject]@{ Category='road'; KeepDay='avereth_road.png'; CopyDay='avereth_road_01.png'; KeepNight='avereth_road_night.png'; CopyNight='avereth_road_01_night.png' }
    [pscustomobject]@{ Category='smith'; KeepDay='avereth_smith.png'; CopyDay='avereth_smith_01.png'; KeepNight='avereth_smith_night.png'; CopyNight='avereth_smith_01_night.png' }
    [pscustomobject]@{ Category='street'; KeepDay='avereth_street.png'; CopyDay='avereth_street_01.png'; KeepNight='avereth_street_night.png'; CopyNight='avereth_street_01_night.png' }
    [pscustomobject]@{ Category='town'; KeepDay='avereth_town.png'; CopyDay='avereth_town_01.png'; KeepNight='avereth_town_night.png'; CopyNight='avereth_town_01_night.png' }
    [pscustomobject]@{ Category='village'; KeepDay='avereth_village.png'; CopyDay='avereth_village_01.png'; KeepNight='avereth_village_night.png'; CopyNight='avereth_village_01_night.png' }
)

$verified = @()
$skipped = @()
$already = @()
[long]$bytes = 0
foreach ($g in $groups) {
    $keepDay = Join-Path $bg $g.KeepDay
    $copyDay = Join-Path $bg $g.CopyDay
    $keepNight = Join-Path $bg $g.KeepNight
    $copyNight = Join-Path $bg $g.CopyNight
    if ((Test-Path -LiteralPath $keepDay -PathType Leaf) -and (Test-Path -LiteralPath $keepNight -PathType Leaf) -and -not (Test-Path -LiteralPath $copyDay) -and -not (Test-Path -LiteralPath $copyNight)) {
        $already += $g.Category
        Write-Host "BEREITS BEREINIGT: $($g.Category)"
        continue
    }
    if (@(@($keepDay,$copyDay,$keepNight,$copyNight) | Where-Object { -not (Test-Path -LiteralPath $_ -PathType Leaf) }).Count -gt 0) {
        $skipped += $g.Category
        Write-Warning "BEHALTEN: $($g.Category) - mindestens eine Datei fehlt."
        continue
    }
    $daySame = (Get-FileHash -LiteralPath $keepDay -Algorithm SHA256).Hash -eq (Get-FileHash -LiteralPath $copyDay -Algorithm SHA256).Hash
    $nightSame = (Get-FileHash -LiteralPath $keepNight -Algorithm SHA256).Hash -eq (Get-FileHash -LiteralPath $copyNight -Algorithm SHA256).Hash
    if ($daySame -and $nightSame) {
        $verified += $g
        $bytes += (Get-Item -LiteralPath $copyDay).Length + (Get-Item -LiteralPath $copyNight).Length
        Write-Host "IDENTISCH: $($g.CopyDay), $($g.CopyNight)"
    } else {
        $skipped += $g.Category
        Write-Warning "BEHALTEN: $($g.Category) - SHA256 unterschiedlich. Katalog muss diese Varianten getrennt erhalten."
    }
}
Write-Host ("{0} Dateien in {1} Gruppen, {2:N2} MiB zur Bereinigung geeignet." -f (2*$verified.Count), $verified.Count, ($bytes/1MB))
if (-not $Apply) { Write-Host "Nur Vorschau. Nichts verschoben. Mit -Apply werden ausschliesslich identische Gruppen gesichert und aus backgrounds verschoben."; return }

# Back up outside the three inventoried media folders, not into the game installation.
$backup = Join-Path $AssetRoot ("_Avereth_DublettenBackup_" + (Get-Date -Format "yyyyMMdd_HHmmss") + "_" + [guid]::NewGuid().ToString("N").Substring(0,8))
$moved = @()
if ($verified.Count -gt 0) {
    New-Item -ItemType Directory -Path $backup | Out-Null
    try {
        foreach ($g in $verified) {
            # Recheck both pairs just before any move.
            $daySame = (Get-FileHash -LiteralPath (Join-Path $bg $g.KeepDay) -Algorithm SHA256).Hash -eq (Get-FileHash -LiteralPath (Join-Path $bg $g.CopyDay) -Algorithm SHA256).Hash
            $nightSame = (Get-FileHash -LiteralPath (Join-Path $bg $g.KeepNight) -Algorithm SHA256).Hash -eq (Get-FileHash -LiteralPath (Join-Path $bg $g.CopyNight) -Algorithm SHA256).Hash
            if (-not ($daySame -and $nightSame)) { throw "Dateien seit Vorschau geaendert: $($g.Category)" }
            foreach ($name in @($g.CopyDay, $g.CopyNight)) {
                Move-Item -LiteralPath (Join-Path $bg $name) -Destination (Join-Path $backup $name)
                $moved += $name
            }
        }
    } catch {
        foreach ($name in $moved) {
            $from = Join-Path $backup $name; $to = Join-Path $bg $name
            if ((Test-Path -LiteralPath $from -PathType Leaf) -and -not (Test-Path -LiteralPath $to)) { Move-Item -LiteralPath $from -Destination $to }
        }
        throw
    }
    Write-Host "Sicherung: $backup"
}
$actual = foreach ($dir in @($ambient,$music,$bg)) {
    Get-ChildItem -LiteralPath $dir -File -Recurse | Where-Object { $_.Extension -in @(".png",".jpg",".jpeg",".webp",".mp3",".ogg",".wav",".m4a",".flac") } | ForEach-Object {
        $_.FullName.Substring($AssetRoot.TrimEnd("\","/").Length + 1) + "`t" + $_.Length
    }
}
$actual | Set-Content -Encoding UTF8 -LiteralPath (Join-Path $AssetRoot "Avereth_Assetliste_IST.txt")
Write-Host "Aktuelle Dateiliste: Avereth_Assetliste_IST.txt ($(@($actual).Count) Dateien)"
if ($skipped.Count -gt 0) { Write-Warning ("Nicht bereinigt: " + ($skipped -join ", ") + ". IST-Liste statt SOLL-Liste verwenden; Katalog entsprechend anpassen.") }
Write-Host "Die verschobenen Dateien sind nicht endgueltig geloescht. Original-ZIP und Sicherung behalten, bis die Installation geprueft ist."
