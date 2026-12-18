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

## 2 · Wo die Zeit bleibt

Werkzeug `859bbb61f`. [Profil](profile.json) und [Gegenprobe](noidle.json) mit derselben Route.

```sh
PROFILE=1 ROUNDS=2 node tools/living_stage/switches.mjs "$BASE" > profile.json
NOIDLE=1 ROUNDS=2 node tools/living_stage/switches.mjs "$BASE" > noidle.json
```

1. **Synchrones Layout der Figuren.** Im warmen Kampfeinstieg mit Trace entfallen von 65,1 ms im Renderer 11,3 auf die alte Kameraposition, 19,2 auf fünf Scroll-Aufrufe am neuen Brett und 5,3 auf die Überblendung. Das Lesen der Geometrie nach HUD- und Kulissenänderungen bzw. das Scrollen nach dem DOM-Austausch erzwingt Browserarbeit. Die Kameramessung erfolgt teilweise erst nach dem Umschalten des Layouts.
2. **Start der Gelenkspuren.** 83 Aufrufe von `animate` kosten im selben Fall 14,7 ms. Für den Raum davor sind es 58 in 12,8 ms. .307 puffert die Transformationsdaten, der Browser interpretiert die Keyframes bei jedem Neustart erneut. Allein der diagnostische Verzicht auf `breathe` reduziert die warme Median-Spitze auf 32,3 ms, die Zahl der Layouts je Fenster im Median von rund 41 auf 4. Das isoliert auch die laufende Arbeit an den Gelenken. Die Bewegung abzuschalten scheidet als Lösung aus.
3. **Bildwechsel.** Auch bei Wiederholung gibt es 36–58 ms Dekodierarbeit für einzelne Bilder auf Arbeitsthreads, beim Kampf keine. Das Setzen der Bildstile wartet bei neuem Schlüssel nochmals auf ein Ladeereignis. Rasterung und Paint bleiben auch ohne neue Datei nötig.
4. **Nachrangig auf dieser Route.** Im Kampf 4,6 ms HTML-Parsing, 1,2 ms Erzeugung der vier Figurenzeichnungen, 0,8 ms Minor-GC. Größere GC z. B. beim Gasthaus (9,5 ms) kann einzelne Spitzen verstärken. Genau ein Bühnenrender je Wechsel, Pool-Markup jeweils unter 0,5 ms. Die Standard-Minimap ist außerhalb der Reise aus. Kein Hinweis auf mehrfach verarbeitete Eingaben als Hauptursache. Kein Beleg für einen Nutzen dauerhaft geparkter DOM-Bäume.

Das Profil verändert die Laufzeit. `profile` erfasst inklusive Zeit im Messfenster, `timeline` CDP-Ereignisse mit Beginn in den ersten 150 ms der zweiten Runde im Rendererprozess. Verschachtelte Zeiten und parallele Rasteraufgaben nicht addieren. Layerize und RasterTask sind keine GPU-Zeit. Offen sind der Anteil unter Textlast und die Übertragbarkeit auf reale Geräte. Nächster Schritt ist der Vergleich von Wiederverwendung nativer Spuren, gebündelten Geometriezugriffen und sofort verfügbaren Bildmaßen.

## 3 · Experiment und Auswahl

Produktdelta `60d2dc078`, weiterhin Version .311. [Nur Gelenkspuren](tracks.json), [zusätzlich Layout und Bild-Sofortpfad](combined.json), [mit Bildpuffer](resident.json), [Fachtests](quick.txt).

- `rig.js` bindet eine ziellose native Keyframe-Vorlage über WeakMap an die bereits begrenzten Clips. Jede Figur erhält eine eigene Kopie, Laufzeit, Phase und Abbruchsteuerung. Keine Reduktion der Stützstellen. Der isolierte Versuch ergab 41,7 ms warme Median-Spitze. Mit Layoutänderungen brauchte `playRig` beim warmen Kampfeinstieg im Profil 3,4 statt 15,8 ms.
- `frame.js` liest die alte Kamera vor dem Umschalten. `combat.js` stellt nur echte Scrollversätze nach Spurbeginn wieder her. Dadurch entfällt der zusätzliche Zugriff vor Animationsstart. Die Geometrie bleibt für die Überblendung erforderlich. In der zweiten Variante kostete diese noch 21,3 ms. Scrollzeit allein war also kein vollständig einsparbarer Betrag.
- `scenery.js` nutzt sofort verfügbare Bildmaße. Allein half das hier nicht gegen erneute Dekodierung. Mit maximal vier erfolgreich angezeigten Paketbildern bis zusammen 7 Megapixel (ca. 27 MiB bei vier Bytes je Pixel, kein Limit für Browserspeicher) entfielen im warmen Profil alle vier Decode-Image-Vorgänge. `plate` lag nun beim ersten Aufbau-Frame. Aktives ST-Bild, Fehlerersatz und Prüfung des Zielknotens bleiben getrennt. Keine Voraussage eines Reiseziels. Die Spur beweist keinen isolierten FPS-Vorteil des Bildpuffers.
- Keine neue Uhr, kein DOM-Pool, kein verzögertes Einblenden. Der heutige Figurenbestand bleibt vollständig. Beim ersten Anlegen fallen weiterhin Kompilierung und Layout an. Die einzelnen Profile streuen stark, insbesondere Gasthaus 93,2 ms in der zweiten Variante. Entscheidend ist der uninstrumentierte Abschlussvergleich.

Aus dem Experiment unter `avereth-engine`. Die Zwischenvarianten lassen sich mit einem temporären Export nachstellen.

```sh
TMP=$(mktemp -d)
git archive 5beeb9e77 . | tar -x -C "$TMP"
git archive 60d2dc078 src/ui/stage/rig.js | tar -x -C "$TMP"
ROUNDS=2 node tools/living_stage/switches.mjs "$TMP" > tracks.json
git archive 60d2dc078 src/ui/stage/{combat,frame,scenery}.js | tar -x -C "$TMP"
# Für combined.json den Puffer umgehen
sed -i 's/const cached = !url && recent.get(key)/const cached = false/; /if (!url) rememberPlate(key,pic)/d' "$TMP/src/ui/stage/scenery.js"
PROFILE=1 ROUNDS=2 node tools/living_stage/switches.mjs "$TMP" > combined.json
PROFILE=1 ROUNDS=2 node tools/living_stage/switches.mjs > resident.json
npm run test:quick -- stage_iv_body_browser.test stage_scenery.test stage_iv_bridge.test stage_living_browser.test stage_combat.test stage_rig.test stage_rig_cast.test
```

29/29 bestanden, keine übersprungen. Zusätzliche Browserprüfungen für unabhängige Phasen, Zielknoten und Abbruch sowie sofortige Bildrückkehr nach Fehlerersatz. Offen bleiben Dauerlast und Spielbetrieb mit überlagerten Komponenten. Als Nächstes folgen Gruppen, Effekte, Karten- und Textlast.
