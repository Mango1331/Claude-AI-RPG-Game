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

## 4 · Spielbetrieb und Skalierung

Werkzeug `0fd5a47cf` · [A0](load-base.json) · [Versuch](load.json) · [Abfahrten](travel.json) · [80 Wechsel](soak.json)

```sh
node tools/living_stage/load.mjs > load.json
node tools/living_stage/load.mjs "$BASE" > load-base.json
PROFILE=1 node tools/living_stage/departures.mjs > travel.json
ROUNDS=10 WINDOW_MS=220 node tools/living_stage/switches.mjs > soak.json
```

Je ein kurzer Durchlauf pro Szene und Seite. Die Fenster enthalten Aufbau, Animation und Messaufwand. Die DOM-Stichprobe alle 90 ms zählt auch verdeckte Rigs und pausierte Spuren, keine Inhalte von Shadow Roots. Textlast bedeutet simulierte DOM-Erweiterung mit Bühnenanforderung ca. alle 52 ms, keine echte ST-Extraktion. Atlasbereitschaft im Shadow DOM wird separat abgefragt, anschließend Zoom, Schließen und Reise überspringen.

| Probe | FPS .311 → Versuch | längste Lücke ms .311 → Versuch |
|---|---:|---:|
| Nahkampf mit Zahl | 55,9 → 56,5 | 112 → 117 |
| Feuerlanze mit Zahl | 56,9 → 58,1 | 83 → 74 |
| Questmeldung | 57,9 → 58,0 | 50 → 70 |
| Spurensuche mit Text | 51,4 → 52,3 | 118 → 135 |
| Stadttor, Gruppe, Minimap, Text | 38,9 → 35,6 | 173 → 232 |
| Atlas während dieser Reise | 55,4 → 58,0 | 109 → 57 |
| Gilde → Straße, Abreise | 36,5 → 49,4 | 383 → 173 |
| Weltabgleich | 56,0 → 56,1 | 70 → 39 |
| Bestätigter Ortswechsel | 48,0 → 50,9 | 65 → 56 |

**Keine pauschale Beschleunigung.** Die Ergebnisse einzelner Kaltstarts schwanken erheblich. Die Atlasansicht meldete Bereitschaft nach 215 bzw. 149 ms. Beim Abspielen von `s05_pulse_halt` bleibt die Kulisse während Übergabe und Abgleich `guild`. Erst der gefaltete Folgestand wechselt zu `road`. Die Gruppenreise ab Stadttor ist ein getrennter Versuch ohne simulierte Ankunft. Drei Abfahrten im selben Dokument isolieren einen weiteren Befund. Einmalig 136,8 ms für den statischen Atlasindex, 24,7 ms für den Aufbau der Landschaftsstreifen. Danach keine Neuindexierung, aber weiterhin Spitzen um 111 ms mit Text und 97 ms ohne Text. Drei Gangspuren-Sätze kosten dann 7 bzw. 16 ms. Der Rest enthält u. a. Übergabe, Canvas, Layout und Rasterung. Der Text allein erklärt die Spitzen nicht.

**Synthetische Figurentafel.** Echte Zeichnungen und Ensemble-Regel, keine Kampfentscheidungen. Die Szene wechselt absichtlich den Modus und baut alle Figuren neu auf. Kein vollständiger Kampf mit Steuerung. Werte des Versuchs, je 1,25 s.

| Rigs | DOM im Bühnenbaum | Animationen | FPS | Spitze ms |
|---:|---:|---:|---:|---:|
| 2 | 432 | 41 | 60,1 | 43 |
| 6 | 1115 | 118 | 56,8 | 68 |
| 12 | 2114 | 41 | 56,9 | 85 |
| 30 | 5111 | 41 | 54,4 | 88 |

Über sechs Figuren bleiben hier Held und Auswahl in Bewegung, alle Figuren sichtbar. Drei überlagerte, rein synthetische Arcane Waves mit je drei Zielen auf sechs Rigs drücken die Softwaredarstellung auf 30,1 FPS (A0 34,1), p95 48 ms. Die Kosten der Zeichenfläche begrenzen diese Variante. Keine Aussage über die Taktung normaler Kampfaktionen.

**Dauerprobe.** Zehn Runden mit kurzen 220-ms-Fenstern unterbrechen auch laufende Übergänge. Nach erzwungener GC ab Runde eins konstant 2483 Knoten und 117 Listener im Dokument. JS-Heap von 11,02 auf 11,68 MB, zuletzt +10 kB. Kein Nachweis unbegrenzter Stabilität oder vollständiger nativer Speicherbilanz.

**Empfehlung für Assets.** Gemeinsame Skelett- und Rezepttypen mit wechselnden Oberflächen behalten. Für neue Körper einen Versuch mit sechs animierten Figuren und drei gleichzeitigen Effektlagen mitliefern. Große Effekte nach belegter Fläche, Überzeichnung und Dauer bewerten. Städte und Herden nach Sichtbereich und Wichtigkeit staffeln, ferne Formationen später als Gruppen zeichnen. Kein eigener Clip-Schlüssel je Kostüm und keine permanenten Einzeluhren. 30 detaillierte Rigs skalieren beim Aufbau nicht linear auf Armeen. Nächster Schritt ist der Abgleich der sichtbaren Posen, der einmaligen Indexkosten und der wiederholten Wechsel für die Integration.
