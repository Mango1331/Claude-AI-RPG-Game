# Echter ST-Rahmen · nur isolierter Versuch

`run.mjs` benutzt den bestehenden Smoke-Treiber von .289 bis einschließlich der Erschaffung, danach nur die Probe hier. Die Quelle kommt aus einem frischen `git archive 9bef629d216704946edf94c91f113906797ae87b` in einem temporären Verzeichnis. ST 1.19.1, neuer Testchat, nur lokaler Mock auf 127.0.0.1. Wie in run_c wird für die erste Höhlenbegegnung **in der Testkopie** ein Gefahrfenster erzwungen. Kein realer Anbieter. Der Sandbox-Treiber ersetzt Testchat, Test-Erweiterung und Einstellungen im Testprofil. Nur eine eigene, markierte Testinstallation verwenden.

## Reproduktion unter Linux

Vorausgesetzt sind Node ≥20, Git, tar, npm, Playwright und Chromium. Vom Laborordner aus, Ports 8123 und 5001 frei. Ein vorhandener markierter Testaufbau aus `tools/st_live/isolated.mjs` ist ebenfalls geeignet. Bei Bedarf über `NODE_PATH` das Verzeichnis mit Playwright angeben.

```bash
ref=9bef629d216704946edf94c91f113906797ae87b
git fetch origin "$ref"
box=$(mktemp -d)
git -C ../.. show "$ref:avereth-engine/tools/st_live/sandbox.mjs" > "$box.mjs"
node --input-type=module -e "import {markRoot} from '$box.mjs';markRoot('$box')"
export AVERETH_ST_DIR="$box/SillyTavern"
git clone --branch 1.19.1 --depth 1 https://github.com/SillyTavern/SillyTavern.git "$AVERETH_ST_DIR"
(cd "$AVERETH_ST_DIR" && npm ci && node server.js --port 8123 --browserLaunchEnabled false)
# Nach vollständigem Erststart diesen eigenen Server mit Strg+C beenden.
export AVERETH_CHROMIUM_EXECUTABLE=/usr/bin/chromium
node st/run.mjs
LAB_MEDIA=1 node st/run.mjs
```

Der zweite Lauf überschreibt `$AVERETH_ST_DIR/avereth_live_smoke_c/frame.json`. Vorher die Datei des ersten Laufs sichern. Ausgewertete Kopien in [daten](../daten/). Keine normalen ST-Daten in die Sandbox übernehmen. Die Gestaltung wird von Playwright in die Seite eingebracht und ist keine installierbare Erweiterung. Die obere ST-Leiste bleibt erreichbar. Der Rahmen lässt das echte HUD in den Nachrichten bestehen, einschließlich der bekannten .289-Risiken. Die verschärfte Sicht gilt nur für die neue Bühne.

Bei identischem Mock-Text auf Swipe kam im Vorversuch nur ein Erzählerrequest, der Abgleich blieb angewendet. Der Test fordert im Hauptlauf **anderen** Text an und prüft einen neuen Abgleich. `hold` hält nur im Test die Antwort an, damit Stop und Eingabe während des offenen Abgleichs reproduzierbar sind. Abbruch wird von ST auf dem Fehlerkanal als „Clicked stop button“ signalisiert. Spätere Änderungen lösen eine neue Faltung aus. Die bearbeitete frühere Antwort verliert hier die vorherige Weltbuchung und die daran hängende Kampffolge. Das Experiment interpretiert die bearbeitete Prosa nicht selbst.
