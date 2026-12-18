# Avereth · Rendering- und Animationsperformance II

**U36-12** · [Review und nachträgliche Präzisierung](../../testrun_10b/user-20261218-083104-311/REVIEW.md) · [Vorarbeiten .307](../AVERETH_UI_RENDERING_ARCHITEKTUR/INTEGRATION_307.md)

## 1 · Reproduktion auf A0 .311

Basis `5beeb9e77a235e91e4f35de2025a620cbb541d66`, Branch `experiment/rendering-performance-ii`, Messwerkzeug `1247e4826`. Die fünf Feedbackdateien und die Ergänzung nach M90 trennen die inzwischen akzeptierte Kampfanimation von kurzen Pausen bei **jedem** Wechsel. Die frühere Messung betrachtete vor allem Laden und Spielaktionen. Hier bleibt dieselbe Bühne aktiv. Die lokale Bühnenprobe aus `tools/living_stage` spielt acht vorberechnete Stände von `s01_stadt` über Composer und Bühne ein. Es sind Momentaufnahmen aus Spielzügen, keine zusammenhängende Kampagne. Ein Folgezustand wird direkt präsentiert, ohne simulierte Anreise oder Anbieterzeit.

Vom Experiment in `avereth-engine/` ausführen. Für einen Vergleich nach Änderungen muss `BASE` auf das entpackte Verzeichnis zeigen.

```sh
mkdir -p "$HOME/avereth-311"
git archive 5beeb9e77 avereth-engine | tar -x -C "$HOME/avereth-311"
BASE="$HOME/avereth-311/avereth-engine"
node tools/living_stage/switches.mjs "$BASE" > reference.json
```

[Referenzdaten](reference.json) · Node 24.22.1, Chromium 156.0.8078.79 headless, Linux, 1280 × 800, vier virtuelle CPU-Kerne, 16 GiB Limit, SwiftShader, keine CPU-Drosselung. Die erste Runde beginnt nach geladenem Gildenschalter. Die zwei folgenden Runden wiederholen dieselbe Route. Je Wechsel mindestens 640 ms. Gemessen werden reale Abstände zwischen rAF-Callbacks, keine Display-Zeitstempel. `submit` misst den synchronen Aufruf, `render` die Bühnenfunktion einschließlich erzwungener Layouts, `frame` den ersten rAF nach dem Aufbau, `plate` den ersten mit gesetztem Bildstil. Letzteres belegt keine abgeschlossene Rasterung. CDP-Zeiten je Fenster in ms, lange Aufgaben ab 50 ms, Heap und Listener nach erzwungener GC außerhalb der Fenster. Keine Aussage über den Nutzerlaptop.

| Runde | FPS | p99 ms | größte Lücke ms | Median der Wechselspitzen ms | Lücken über 50 ms |
|---|---:|---:|---:|---:|---:|
| Erste 8 Wechsel | 57,5 | 58,2 | 88,8 | 39,4 | 4 |
| 16 Wiederholungen | 57,3 | 55,7 | 90,8 | 48,8 | 8 |

Beim Übergang vom Raum in den Kampf bleibt das Bild `warrens` identisch. Trotzdem entstehen 78,0 und 73,7 ms Pause. Das widerspricht einer reinen Erstladeursache. Nächster Schritt ist die Trennung von Figurenaufbau, Layout, Bild und HUD innerhalb der Spitzen.
