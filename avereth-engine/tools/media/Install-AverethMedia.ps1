<#
.SYNOPSIS
  Avereth Engine – lokales Medienpaket (Hintergründe, Musik, Umgebungsgeräusche) in SillyTavern installieren.
  Fachplan IMM §9 (Build .283, GPT-IMM-05). Windows PowerShell 5.1 oder PowerShell 7.

.DESCRIPTION
  Vorschau ist der Standard: es wird nur geprüft, nichts geändert. Kopiert wird erst mit -Ausfuehren, und nie über eine
  vorhandene Datei (eine gleiche wird übersprungen, eine abweichende bleibt; Ersetzen nur mit -Ersetzen -Sicherung).
  Die Arbeit macht install_media.mjs im selben Ordner mit Node (Node gehört zu SillyTavern und ist daher vorhanden).
  Der Installationsnachweis liegt in SillyTavern\data\<Benutzer>\avereth_media_install.json; der Bericht
  Avereth_Media_Installbericht.txt im Quellordner.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\Install-AverethMedia.ps1 -Quelle "D:\Avereth_Assets" -SillyTavern "C:\SillyTavern"
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\Install-AverethMedia.ps1 -Quelle "D:\Avereth_Assets" -SillyTavern "C:\SillyTavern" -Ausfuehren
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\Install-AverethMedia.ps1 -SillyTavern "C:\SillyTavern" -Entfernen
#>
[CmdletBinding()]
param(
    [string]$Quelle,
    [Parameter(Mandatory = $true)][string]$SillyTavern,
    [string]$Benutzer = 'default-user',
    [switch]$Ausfuehren,
    [switch]$OggKopien,
    [switch]$NurPruefen,
    [switch]$Entfernen,
    [switch]$Ersetzen,
    [string]$Sicherung
)
$ErrorActionPreference = 'Stop'

$node = Get-Command node -ErrorAction SilentlyContinue
if (-not $node) {
    Write-Host 'Node.js wurde nicht gefunden. SillyTavern braucht Node; bitte das Skript in derselben Umgebung starten, in der SillyTavern läuft (node -v muss eine Version zeigen).' -ForegroundColor Red
    exit 2
}
$core = Join-Path $PSScriptRoot 'install_media.mjs'
if (-not (Test-Path -LiteralPath $core)) {
    Write-Host "install_media.mjs fehlt neben diesem Skript ($core)." -ForegroundColor Red
    exit 2
}

$common = @('--sillytavern', $SillyTavern, '--user', $Benutzer)
if ($Quelle) { $common += @('--source', $Quelle) }

if ($Entfernen) {
    & $node.Source $core @common --remove
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    $answer = Read-Host 'Die oben als entfernbar genannten Dateien wirklich entfernen? Zum Bestätigen genau JA eingeben'
    if ($answer -cne 'JA') { Write-Host 'Abgebrochen; nichts entfernt.'; exit 0 }
    & $node.Source $core @common --remove --confirm
    exit $LASTEXITCODE
}

$args2 = @() + $common
if ($NurPruefen) { $args2 += '--check-only' }
elseif ($Ausfuehren) {
    $args2 += '--execute'
    if ($OggKopien) { $args2 += '--ogg' }
    if ($Ersetzen) {
        if (-not $Sicherung) { Write-Host '-Ersetzen braucht -Sicherung "<Ordner außerhalb von SillyTavern>".' -ForegroundColor Red; exit 2 }
        $args2 += @('--replace', '--backup', $Sicherung)
    }
}
elseif ($OggKopien -or $Ersetzen) {
    Write-Host '-OggKopien und -Ersetzen wirken nur zusammen mit -Ausfuehren; es folgt die Vorschau.' -ForegroundColor Yellow
}
& $node.Source $core @args2
exit $LASTEXITCODE
