# Avereth · Rendering- und Animationsperformance II

**U36-12** · [Review und nachträgliche Präzisierung](../../testrun_10b/user-20261218-083104-311/REVIEW.md) · [Vorarbeiten .307](../AVERETH_UI_RENDERING_ARCHITEKTUR/INTEGRATION_307.md)

<a id="integration"></a>

**Integration auf A0 .313** · [Produktcommit `6a0d35d2b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6a0d35d2b705cb8bf64d32e1dd5a9a073b46c2f9) auf .312 `c8a04e553` · ENT-518

Der Nutzer bestätigte die positive GPT-Gegenreview ohne weitere Auflagen und beauftragte den Push. Der Produktteil aus `60d2dc078` und beide Teständerungen wurden übernommen. Der zwischenzeitliche U36-Feinschliff berührte alle vier Bühnenmodule. Der Vergleich der hinzugefügten und entfernten Zeilen mit dem Experiment ergab keine Abweichungen. Die Laborwerkzeuge bleiben im Experiment. Der untenstehende Fachplan dokumentiert den damaligen Stand.

**Abnahme auf .313** · [Release und isolierter Hosttest](abnahme-313.json) am unveränderten Commit. `npm run test:release` bestand in 138,8 s mit 1.076/1.076 Tests aus 161 Dateien ohne Ausnahmen oder übersprungene Tests. `npm run smoke:st:isolated` bestand mit 80/80 Prüfungen und null Seitenfehlern in 177 s unter SillyTavern 1.19.1 und Chromium 156 mit lokalem Mockanbieter. Die folgenden Performancewerte stammen aus dem Versuch auf .311. Für .313 wurden keine neuen Leistungswerte erhoben. Die persönliche Installation blieb unverändert. Für den Wechsel von .312 den Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset, Lorebook und Spielstände bleiben bestehen.

**Forschungsstand** · [Experiment 3a50320fc](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3a50320fcab896918042c5e4ac0442f91971e7d1) · [Produktänderung und Tests](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/60d2dc078f74cea59fce09c346a720028bf06c25) · [Abschluss und Fachplan](#abschluss)

Bei wiederholten Wechseln sinkt die Aufbaudauer im Median von 26,3 auf 17,5 ms. Die längste gemessene Framepause fällt von 90,8 auf 56,6 ms. Vor allem der Kampfeinstieg profitiert. Kurze Pausen bleiben, insbesondere bei Gruppenreisen.

## 1 · Reproduktion auf A0 .311

Basis `5beeb9e77a235e91e4f35de2025a620cbb541d66`, Branch `experiment/rendering-performance-ii`, Messwerkzeug `1247e4826`. Die fünf Feedbackdateien und die Ergänzung nach M90 trennen die inzwischen akzeptierte Kampfanimation von kurzen Pausen bei **jedem** Wechsel. Die frühere Messung betrachtete vor allem Laden und Spielaktionen. Hier bleibt dieselbe Bühne aktiv. Die lokale Bühnenprobe aus `tools/living_stage` spielt acht vorberechnete Stände von `s01_stadt` über Composer und Bühne ein. Es sind Momentaufnahmen aus Spielzügen, keine zusammenhängende Kampagne. Ein Folgezustand wird direkt präsentiert, ohne simulierte Anreise oder Anbieterzeit.

Vom Experiment in `avereth-engine/` ausführen. Für einen Vergleich nach Änderungen muss `BASE` auf das entpackte Verzeichnis zeigen.

```sh
mkdir -p "$HOME/avereth-311"
git -C .. archive 5beeb9e77 avereth-engine | tar -x -C "$HOME/avereth-311"
BASE="$HOME/avereth-311/avereth-engine"
node tools/living_stage/switches.mjs "$BASE" > reference.json
```

[Referenzdaten](reference.json) · Node 24.22.1, Chromium 156.0.8078.79 headless, Linux, 1280 × 800, vier virtuelle CPU-Kerne, 16 GiB Limit, SwiftShader, keine CPU-Drosselung. Die erste Runde beginnt nach geladenem Gildenschalter. Die zwei folgenden Runden wiederholen dieselbe Route. Je Wechsel mindestens 640 ms. Mediane und Perzentile per Rang (bei gerader Anzahl unterer Median). Gemessen werden reale Abstände zwischen rAF-Callbacks, keine Display-Zeitstempel. `submit` misst den synchronen Aufruf, `render` die Bühnenfunktion einschließlich erzwungener Layouts, `frame` den ersten rAF nach dem Aufbau, `plate` den ersten mit gesetztem Bildstil. Letzteres belegt keine abgeschlossene Rasterung. CDP-Zeiten je Fenster in ms, lange Aufgaben ab 50 ms, Heap und Listener nach erzwungener GC außerhalb der Fenster. Keine Aussage über den Nutzerlaptop.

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

<a id="abschluss"></a>

## 5 · Abschlussvergleich und Fachplan

Finaler Experimentcommit `3a50320fcab896918042c5e4ac0442f91971e7d1`. Das getestete Produktdelta ist seit `60d2dc078` unverändert. [Referenz](reference.json) und [Kandidat](candidate.json) auf gleicher Route ohne Profiling, Aufnahmen oder Drosselung. Die folgenden Werte beziehen sich auf die 16 Wiederholungen. Zeiten in ms, je Wechsel bzw. Fenster Median, sofern kein anderer Wert angegeben ist.

| Größe | .311 | Versuch |
|---|---:|---:|
| Bühnenaufbau | 26,3 | 17,5 |
| Synchroner Aufruf (Composer und Terminierung) | 3,5 | 4,4 |
| Erster rAF nach Aufbau | 48,1 | 40,3 |
| Erster rAF mit Bildstil | 53,6 | 40,3 |
| FPS gesamt / langsamstes Prozent¹ | 57,32 / 14,3 | 57,75 / 18,4 |
| Frameabstand p95 / p99 | 22,1 / 55,7 | 22,1 / 50,2 |
| Median der längsten Lücke je Wechsel | 48,8 | 42,1 |
| Maximum | 90,8 | 56,6 |
| Frameabstände > 50 ms / lange Tasks | 8 / 4 | 7 / 0 |
| CDP TaskDuration | 201,8 | 173,5 |
| Layout / Style / Script | 15,5 / 42,6 / 14,9 | 15,1 / 36,6 / 10,4 |
| DOM im Bühnenbaum / SVG-Nachfahren / Animationen | 556 / 440 / 42 | 556 / 440 / 42 |
| JS-Heap nach 24 Wechseln und GC in MB | 11,00 | 11,26 |

¹ 1000 geteilt durch den Mittelwert des längsten, auf ganze Frames aufgerundeten Prozents der Abstände. TaskDuration beschreibt belegte Zeit des Renderer-Hauptthreads, keine systemweite CPU-Last. Der synchrone Aufruf ist kein physischer Tastendruck. Die rAF-Latenz enthält die Wartezeit auf den nächsten Takt. Es gibt keinen neuen Eingabelock. Die Messung belegt weder eine schnellere Eingabeverarbeitung noch eine bestimmte tatsächliche Displaylatenz.

**Belegt im Versuch.** Beim erneuten Kampfeinstieg sank der Aufbau von 61,4 / 51,5 auf 29,2 / 29,2 ms, die Framepausen von 78,0 / 73,7 auf 50,4 / 50,2 ms. Die wiederholten Wechsel insgesamt haben rund ein Drittel weniger Aufbauzeit im Median. Der unveränderte p95 und sieben Lücken über 50 ms zeigen die Grenze. Verteilte Arbeit über mehrere Frames kann auch ohne einzelnen langen Task stocken. Beim **ersten** Durchlauf sank das Maximum von 88,8 auf 74,3 ms, der Median der Spitzen stieg von 39,4 auf 50,0 ms, p99 von 58,2 auf 61,9 ms. Keine belastbare Verbesserung des Kaltstarts. Kleine Stichprobe, keine statistische Hochrechnung.

### Sichtkontrolle und Reproduktion

```sh
node tools/living_stage/switches.mjs > candidate.json
node tools/living_stage/compare.mjs "$BASE" ./bilder > visual.json
node tools/living_stage/lab.mjs
# Lokal im Browser http://127.0.0.1:39299/?scene=gate
```

[Prüfsummen](visual.json) · [Raum](room-new.png) · [Kampf vorher](fight-base.png) / [nachher](fight-new.png) · [nach Kampfende](clear-new.png). Gleiche PNG-Bytes und gleiche vom Browser ausgelesene Gelenk-Keyframes samt Timing in allen vier Paaren einschließlich erneutem Raumeintritt. Endlose Spuren dafür bei 1024 ms pausiert, Übergang abgewartet. Der Vergleich prüft zusätzlich Inaktivierung einer laufenden Buchung und Reload während erneuter Wiedergabe. Er ersetzt keine durchgehende Bewegtbildkontrolle und keinen echten ST-Swipe.

**Verworfener Zusatzversuch.** [Rasteroptimierung als Patch](grid.patch) zum einmaligen Atlasaufbau. Kandidaten mit zu kleinem Abstand früh aussortieren und Kanten einmal vorberechnen. Die [1956 serialisierten Einträge](sheets.json) einschließlich aller Platzierungen blieben identisch. Im [Browserprofil](travel-grid.json) einmal 99,8 statt 136,8 ms für den Index, beim ersten Node-Aufbau 163,8 statt 136,9 ms. Schnellere Folgeaufrufe in Node sind für den einmalig aufgebauten Index unerheblich. Keine Änderung der Atlasdateien im Experiment. Falls für eine spätere Prüfung nötig, aus `avereth-engine` in einen isolierten Export kopieren. `REPORT` bezeichnet den absoluten Pfad zu diesem Berichtsordner auf main.

```sh
TMP=$(mktemp -d)
git archive 3a50320fc . | tar -x -C "$TMP"
patch -d "$TMP" -p2 < "$REPORT/grid.patch"
node "$TMP/tools/living_stage/sheets.mjs" "$BASE"
PROFILE=1 node tools/living_stage/departures.mjs "$TMP"
```

### Empfehlung zur späteren Integration

1. **Gegenreview und Nutzerentscheidung abwarten.** Vorher keine Übernahme. Dann A0 neu lesen. Beim Abgleich mit `3c9d1c8f0` war der gemeinsame Vorfahr weiterhin `5beeb9e77`. Kein direkter Dateischnitt mit dem bis dahin sichtbaren Feinschliff. Die parallelen Änderungen an Host, Laufzeit, Kampfführung und Narrator können Reihenfolge und Anzahl der Übergaben ändern. Spätere Änderungen an `frame.js`, `combat.js`, `rig.js` oder `scenery.js` händisch mit den neuen Regeln abgleichen.
2. **Nur den Produktcommit samt zwei Testdateien übernehmen.** Vier Bühnenmodule, +60/−13 Produktzeilen. Messwerkzeuge sind optional. Frühere Kameramessung von der Ergebnisaufnahme getrennt halten. Aktuelle Revision, Sichtbarkeit, Scrollposition, Fokus und Bewegungsoptionen haben Vorrang. Den Bildpuffer auf Paketressourcen beschränken. Keine Änderung an Engine, Mechanik, Speicherständen, Modellaufrufen oder Nutzerinstallation erforderlich.
3. **Prüfen.** Die sieben Quick-Filter aus Etappe 3 und den realen Hostübergang für Routinebewegung ohne Narration, Kurzkommentar, Weltabgleich, Swipe, Chatwechsel, Tab-Rückkehr, Ausrüstungswechsel und unabhängige Kampfanimation prüfen. Unter echter Hardware auf wiederholten Ortswechsel und Start der Gruppenreise achten, insbesondere bei lokaler Kulisse, knappen Grafikressourcen und kaltem Atlas. Erst am später freigegebenen Integrationsstand die reguläre Produktabnahme.
4. **Offen.** Reale Laptop-GPU, ST-Zusatzlast und lange Spielsitzungen jenseits der Schnellfolge bleiben ungemessen. Falls Gruppenreisen dort ebenfalls auffällig sind, zuerst Atlas-Erstindex und Canvas-Rasterung getrennt im Geräteprofil überprüfen. Für die spätere Rücknahme genügt das Produktdelta. Keine Datenmigration.
