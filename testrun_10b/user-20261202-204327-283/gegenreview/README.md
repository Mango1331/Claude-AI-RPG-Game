# User24 · Proben des Claude-Gegenreviews

Zum [Gegenreview](../CODEX_GEGENREVIEW.md). Alle Proben laufen offline gegen den Produktcommit [`606540fb`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/606540fb841791beb6498a2f0c5109d1f349f640) (`avereth-engine`, etwa per `git archive 606540fb avereth-engine | tar -x`). Sie verwenden nur die archivierten Originale. Es gibt keine Providerrequests und keine Produktänderung.

## Vorbereitung

1. GPTs [`analysis/originale.py`](../analysis/originale.py) mit Pfad zum main-Checkout und einer temporären Datei als zweitem Argument ausführen. Das schreibt das Extractor-Band, das `reise_*.mjs` lesen.
2. Für `brett_probe.mjs` mit [`brett_band.py`](brett_band.py) die beiden Brettantworten zu M11 aus dem Log schreiben: `python3 -I brett_band.py <main-Checkout> <band.json>`.

## Proben

| Skript | Aufruf | Ergebnis | Belegt |
|---|---|---|---|
| [`reise_probes.mjs`](reise_probes.mjs) | `node reise_probes.mjs <avereth-engine> <extractor-band.json> <Runordner>` | [`reise_probes.json`](reise_probes.json) | §1.2: Mit dem Fokus aus M61 endet jede der vier Antworten im Bad, auch eine Erzählung, die nur hinausgeht. Die Originalantwort reproduziert die archivierten Ablehnungen und Korrekturen genau. |
| [`reise_gegenlauf.mjs`](reise_gegenlauf.mjs) | wie oben | [`reise_gegenlauf.json`](reise_gegenlauf.json) | §1.3: M61 erneut durch die Befehlsauflösung, mit der Originalantwort des Planners (Auftrag identisch zum Original) und als GO `loc.glassmere`. Mit GO wird der nicht gewählte Laden samt Händler gebucht. |
| [`ort_verlauf.mjs`](ort_verlauf.mjs) | `node ort_verlauf.mjs <avereth-engine> <Runordner>` | [`ort_verlauf.json`](ort_verlauf.json) | §1.1: Alaric stand nie auf `loc.glassmere` selbst; bekannte Wege vor M62. |
| [`brett_probe.mjs`](brett_probe.mjs) | `node brett_probe.mjs <avereth-engine> <band.json> <Runordner>` | [`brett_probe.json`](brett_probe.json) | §5.2: Die zweite Brettanfrage änderte am Ergebnis nichts. Mit der ersten Antwort ohne die zwei überzähligen Felder entsteht dasselbe Brett, auch wenn die Reparatur scheitert. |
| [`handel/`](handel/) | siehe unten | | §3 |

Die synthetischen Extractor-Antworten in `reise_gegenlauf.mjs` beantworten den erwarteten Schlüssel des Befehls nicht. Die Korrektur „left open what happened to: action 1“ in diesen Varianten ist daher ein Artefakt der Probe. Gewertet werden nur Endort und Buchung des Händlers.

## Handels-Tab

Geprüft und selbst wiederholt, die Ausgaben sind identisch. Benötigt wird Node-Playwright, im Container über `NODE_PATH=/opt/node-tools/node_modules`.

| Skript | Ergebnis | Belegt |
|---|---|---|
| [`handel_browser_gpt_port.cjs`](handel/handel_browser_gpt_port.cjs) mit [`serve.cjs`](handel/serve.cjs) | [`handel_browser_gpt_rerun.json`](handel/handel_browser_gpt_rerun.json) | GPTs Browserprobe, nach Node portiert, Code im Browser unverändert, Ergebnis identisch |
| [`handel_scan_fullrun.cjs`](handel/handel_scan_fullrun.cjs) `<avereth-engine> <originals/chat.jsonl>` | Rohausgabe (rund 340 KB, nicht abgelegt), verdichtet mit [`summarize_scan.py`](handel/summarize_scan.py) zu [`handel_scan_summary.json`](handel/handel_scan_summary.json) | echtes Panel nach jeder Nachricht M0–M62, jeder Partner und jede Quelle |
| [`handel_node_checks.mjs`](handel/handel_node_checks.mjs) `<avereth-engine> <originals/chat.jsonl>` | [`handel_node_checks.json`](handel/handel_node_checks.json) | Bindung von „Verhandeln“, erreichbare Hinweistexte, Auswahlmatrix der Diensttypen, Zahlungsspur |

## Glimmerdeep

Geprüft: Die Stichprobe mit 200 Seeds lieferte im eigenen Lauf dieselben Werte (Gegnerzahl im Mittel 5,36, analytischer Anteil der Vorbelegung 8,14 %, Neuziehung früherer Läufe stimmt). `sample.mjs` entpackt `606540fb` bei Bedarf schreibgeschützt per `git archive` neben das Skript und schreibt seine Ausgabe dorthin. Lokale Pfade in den abgelegten JSON-Dateien sind durch Platzhalter ersetzt.

| Skript | Aufruf | Ergebnis | Belegt |
|---|---|---|---|
| [`sample.mjs`](dungeon/sample.mjs) | `node sample.mjs <main-Checkout> [avereth-engine]`, mit `N=5000` für die große Stichprobe | [`sample.json`](dungeon/sample.json) (200 Seeds), [`sample_n5000.json`](dungeon/sample_n5000.json) | §4.1, §4.3: Ziehung, Kopplung, Vorbelegung beim ersten Besuch und bei Rückkehr; Validierung gegen M27/M28 |
| [`scan_history.py`](dungeon/scan_history.py), [`history_fights.py`](dungeon/history_fights.py) | `python3 -I <skript> <main-Checkout>` | [`history_scan.json`](dungeon/history_scan.json), [`history_fights.json`](dungeon/history_fights.json) | §4.2: frühere persönliche Glimmerdeep-Läufe |
| [`dayplans.mjs`](dungeon/dayplans.mjs) | `node dayplans.mjs <main-Checkout>` | [`dayplans.json`](dungeon/dayplans.json) | Tagespläne der NPC-Gruppen für Seed 777704589 |
