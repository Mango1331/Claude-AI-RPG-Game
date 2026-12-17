# Avereth · Eine Bühne für Nahaufnahme und Übersicht

**Experiment auf Atlas IV, 17.12.2026** · [Messstand](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/319f8ad5f5f555c0adac547bbb2d997202a27c23/avereth-engine) · [Interaktive Sichtung herunterladen](Sichtung.html) · [Kurzfilm · 35 Sekunden ohne Ton](Kurzsichtung.mp4) · [Produktmessung](messung/README.md) · [Renderer und Formationen](labor/README.md)

**Auf A0 integriert · [Build .307, Nutzerentscheidung und Abnahme](INTEGRATION_307.md).** Nach dem [GPT-Gegenreview](GPT_GEGENREVIEW.md) wurden die zwei Atlas-IV-Namensprüfungen korrigiert. Der Release-Lauf auf `ddcf289b9` bestand mit 1.034 von 1.036 Prüfungen und zwei registrierten Altfehlern. Die folgenden Messungen und die [ursprüngliche Abnahme](abnahme.json) beziehen sich auf das Experiment vor der Korrektur.

Für die Sichtung die HTML-Datei über „Download raw file“ speichern und lokal öffnen. Sie enthält beide Stände samt Medien. Mit **Aufbruch** lässt sich die Lücke nach dem Stream nachvollziehen, mit **Sieg & PP** der Überlauf eines PP-Balkens. Im Labor dasselbe Bild anhalten, den Zeichner wechseln und bis auf die einzelnen Figuren zoomen. [Herkunft der Szenen und Nachbau](galerie/README.md).

## Entscheidung

Avereth behält in der Nahaufnahme bewegliche SVG-Figuren, Web Animations für die Gelenke, Canvas für Lichtspuren und Partikel sowie HTML für bedienbare Elemente und Text. Die entscheidende Änderung liegt in der Lebensdauer der Szene. Die Oberfläche kann eine neue Aktion anbieten, ohne dafür das ganze Ensemble zu ersetzen. Eine Ablösung beendet laufende Spuren, eine Abdeckung legt die darunterliegenden Figuren still. Ein gemeinsamer Bildtakt bündelt die anstehenden Zeichenarbeiten.

Für eine große Übersicht ist die individuelle Gelenkfigur zu teuer. Eine zweite, praktisch erprobte **Zeichentechnik für die Distanz** fasst gleichartige Motive in Reihen zusammen. Sie bleibt im Forschungslabor, bis es entsprechende Spielinhalte gibt. Die aktive Erweiterung liefert weder einen zweiten Grafikstapel noch PixiJS aus. Die bisherige A0-Fassung lebt nur im Vergleich und in Git weiter.

### Ausgangslage und Auftrag

Direkt vor Arbeitsbeginn wurden die Remote-Referenzen geprüft. [A0 `2a3df80ae`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2a3df80ae9e1019c907a3dc617579408de0c63a6) auf `experiment/211-openrouter-helper-single-runner` baut unmittelbar auf [Atlas IV `31a5047aa`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/31a5047aa7993d244888744c940aa8cb50596bc8) auf. Der Unterschied besteht aus acht Versions- und Dokumentationsdateien. `main` stand auf `b0383866c`. Der Experimentierbranch war frei. Bis zum Gegenreview und zur Nutzerfreigabe blieb der Versuch getrennt von A0. Die persönliche Installation blieb unverändert.

Maßgeblich sind [Arbeitsweise](../../01_ARBEITSWEISE_GPT_CODEX.md), [Kanon](../../02_DESIGN_KANON.md), [User35](../../testrun_10b/user-20261217-141700-305/REVIEW.md), die Vorarbeiten zur [lebendigen Bühne](../AVERETH_LEBENDIGE_SPIELBUEHNE/), [UI IV](../AVERETH_UI_EXPERIMENT_IV/) und zum [Feinschliff](../AVERETH_FEINSCHLIFF_I/) sowie die Perspektiven TECH-12 und [KAMPF-26](../DISKUSSION_USER_GPT_FELDSCHLACHTEN_20261217.md). Das Experiment trifft keine Kanonentscheidung.

## Welche Bildsprache zu Avereth passt

In der [Sichtung](Sichtung.html) lassen sich **Szenenvergleich**, **Bildstudien** und **Formationen** getrennt anwählen. Nur der Szenenvergleich verwendet die beiden Produktstände. Die fünf freien Szenen stellen unterschiedliche Antworten auf dieselbe Gestaltungsfrage vor. Welche Bewegung braucht der Spieler, um eine Figur, einen Richtungswechsel oder eine Unterbrechung auf Anhieb zu erkennen?

![Bildstudie der Drachenfurt mit Schwertkämpferin und Drache im Gegenlicht](galerie/drachenfurt.jpg)

| Laufende Studie | Was sich ausprobieren lässt | Entscheidung |
|---|---|---|
| [Die Klingenwacht](studien/atelier/README.md) | Rüstung, Gewand, Schwert und Stab während eines Schritts tauschen. Gelenkpunkte über die etwa sechs Kopfhöhen große Figur legen. Den Lastwechsel vor dem Schwung beobachten. | Vorbild für Proportionen, getrennte Stoffbahnen und die Haltung im Nahbild. Das einzelne Modell hat noch keine vollständige Abdeckung aller Rollen, Griffarten und Rezepte. |
| [Die Drachenfurt](studien/tusche/README.md) | Im Wechsel zwischen Spannung und Klingenbogen die große bewegliche Kontur des Drachen, die Lichtkante und die Spiegelung anhalten. | Stärkste Fernwirkung. Für große, charakteristische Gegner sind solche frei verformbaren Konturen interessant. Das aufeinander abgestimmte Licht und die Choreografie sind für diesen Bildausschnitt gezeichnet. |
| [Der Lauf des Coldwell](studien/reise/README.md) | Der goldenen Linie über eine bewegte Kartenminiatur folgen, Zwischenhalt oder Ankunft bestätigen. | Bevorzugte Richtung für lange bekannte Wege. Die Blende wird übernommen. Die Studie illustriert eine einzelne Strecke. Der Spieler braucht auf allen übrigen Wegen weiterhin eine belegte Projektion aus Atlas IV. |
| [Laternen von Alderwatch](studien/gasse/README.md) | Kamera und Lichtwechsel entlang einer Straße verfolgen. Bei Nacht werden Fenster, Figurenphasen und Spiegelungen sichtbar. | Eine starke Möglichkeit für begehbare Orte. Die wiederkehrenden kleinen Motive und der Lichtwechsel beleben dieselbe Geometrie. Ein globaler Wechsel auf kleine Pixelsprites würde die Nahaufnahme und ihre Wechselkleidung stärker einschränken. |
| [Sonnenfalke](studien/falz/README.md) | Zwischen Flug, Gleiten und Landung umschalten. Im Drahtgitter sieht man, wie der Einfluss mehrerer Gelenke über die Fläche ausläuft. | Gewichtete Netze gezielt für Flügel, lange Schweife, Banner und andere Partien ohne harte Drehachse einsetzen. Der Versuch mit 3.052 Punkten ist für einen Blickfang gedacht. |

Die Kurzproben in den einzelnen Studien zeigen die jeweilige Größenordnung. Die Figur im Hof und die Reise erreichten in ihren warmen Ausschnitten rund 59 bis 60 Bildtakte pro Sekunde, Falke und Drachenfurt rund 25 bis 27. Die Szenen unterscheiden sich in Details, interner Auflösung und Dauer. Für den direkten Technikvergleich zählt die kontrollierte Versuchsreihe im Formationslabor.

**Gewählte Gestaltung.** Avereth bekommt im Nahbild eine klarere, nach vorn gerichtete Silhouette, warme Metallkanten über dunklerem Stoff und wiederkehrende Stern- und Kompassmotive. Die tiefere Beinseitenfarbe trennt den gekreuzten Schritt. Eine kleinere Kopfzeichnung, schmalere Ärmel, gefasste Hände, überschnittene Stiefel und ein gestickter Sternensaum ersetzen die gröberen Formen. Ausrüstung und Frisuren können weiter unabhängig wechseln. Die Klingenwacht zeigt, wie weit eine noch stärker individualisierte Einzelzeichnung gehen kann. Die [Technikstudie](studien/technik.md) verbindet Entwickleraussagen, praktische Geometrie und die Lizenzfrage der Werkzeuge.

**Gewicht und Nachlauf.** Die Hand muss am Griff bleiben. Ein Saum darf beim Abbremsen weiterziehen. Für fest aufgesetzte Füße berechnet der Kandidat nach der Interpolation der Hüfte die Knieposition an den vorhandenen Zwischenpunkten erneut. Beim weiten Hieb sank die maximale Abweichung des Knöchels in 1.001 Abtastungen von 2,556 auf 0,766 Einheiten im 200 Einheiten hohen Zeichenraum. Ein gedämpftes Federverfahren berechnet getrennt für Mantel, Schal, Rock, Haar und Federbusch den begrenzten Nachlauf schon beim Erstellen des Clips. Das erhält die vorgegebenen Hand- und Trefferzeiten und vermeidet eine laufende Stoffsimulation pro Figur. Die Produktfassung bewegt Stofflagen. Das feinere Flächennetz ist in den freien Studien sichtbar.

**Übergang.** Die aus der Reisestudie abgeleitete Kompassblende öffnet sich erst nach bestätigtem Ortswechsel über der bereits aktualisierten Bühne. Sie ersetzt die beiden alten Torflügel und die separate Zoomvariante. Die Überblendung dauert bei einfachem Tempo 940 ms gegenüber 1.700 ms am Tor und 1.050 ms auf freier Strecke. Sie bleibt überspringbar. Bei reduzierter Bewegung entfällt sie. PULSE und Stillstand behalten eine eigene Rückmeldung. In der Gegenüberstellung ist links das alte Tor zu sehen.

![Bestätigter Wechsel an die Mossback Warrens, links Torflügel und rechts Kompassblende](galerie/kompass.jpg)

## Vom Spielzug zum Bild

In A0 treffen eine ereignisbasierte Engine und eine Oberfläche mit sehr unterschiedlichen Änderungsraten aufeinander. Die Figur atmet, der Text wächst in kleinen Stücken, der Weltabgleich arbeitet nach, ein Spieler prüft schon die nächste Aktion. Die meisten dieser Vorgänge ändern weder das Aussehen der Figur noch die Kamera. Trotzdem konnten sie aufeinanderfolgende Neuaufbauten auslösen. Im Duell liefen die Gelenke der verdeckten Bühne weiter. Nach dem Austausch blieb ein Teil sogar ohne sichtbares Ziel in Chromiums Dokumentzeitleiste aktiv.

| Verantwortung | Grenze im Kandidaten | Wo sie endet |
|---|---|---|
| Engine | Ausführbare Aktion, Ereignisse und gefalteter Zustand bleiben verbindlich. | Keine Animationszeit beeinflusst Treffer, Loot, Handlung oder Fortgang. |
| Projektion | `src/ui/model`, `scene-model.js`, `combat-timeline.js`, `voyage-plan.js` und `rewards-model.js` bestimmen sichtbare Daten, Absicht und belegtes Ergebnis. | Keine Auswertung von Erzählprosa zur Erfindung eines Resultats. |
| Wiedergabe | `playSequence` erhält die Kampffolge und über `playbackOptions` eine kleine Auswahl aus Darstellung, Tempo, Kamera, Ton und Abschluss. `playTrail` erhält Reisegruppe und Weg, später das Ergebnis. | Die Zeichenschleifen brauchen weder Speicherzugriff auf einen ST-Chat noch eine Sendefunktion. |
| Bedienung | `frame.js` koordiniert Szene, Bücher und Quittungen. `action_composer.js` besitzt Entwurf, Sperren, Modus und Übergabe. | Die Gültigkeit einer Auswahl wird erneut am aktuellen Zustand geprüft. Das Wiederverwenden eines Bilds erteilt keine Berechtigung. |
| Host | `index.js`, `src/host.js` und der V4-Laufzeitpfad kümmern sich um ST-Ereignisse, aktive Revision, Stream, Speicherung und sichtbare Nachrichten. | Nachrichtennummer und Swipe bleiben bei der Übergabe. Ein Bildtakt sendet keine Anfrage. |

Die Trennung ist an zwei laufenden Wiedergaben ohne ST nachprüfbar. Die HTML-Sichtung verwendet die echten Produktfunktionen auf denselben vorab gebuchten Beispielen. In der aktiven Anwendung kennen `frame.js` und der Composer weiterhin Chat, DOM-Plätze, Eingabefeld und ST-Sperren. Auch einige Lesemodelle fragen heute noch den Verlauf ab. Die Sichtung ersetzt weder Save/Load noch den Host. Für eine Desktop-Oberfläche mit Webansicht wäre der nächste Schritt, diese wenigen Lese- und Eingabewege an echte lokale Dienste zu binden. Die Darsteller, Gesten und Effekte können bleiben. Ein nativer Renderer ohne Browser müsste SVG, WAAPI und HTML neu abbilden.

### Was bei einer Änderung wirklich arbeitet

* **Eingabe und Text.** Status und Sperre haben einen gemeinsamen Aktualisierungspfad. Menü und Reiseoptionen stehen der Bühne beim selben Zustand zur Verfügung. Unveränderte Auswahlknöpfe, Kopf, Ressourcen und Questhinweis werden gezielter aktualisiert. Der Wechsel zwischen Atlas und kompakter Bedienung benötigt keinen zweiten Aufbau des gesamten Composers. Chat- und Revisionsprüfungen bleiben auch bei optisch gleichem Entwurf erhalten.
* **Figur und Kleidung.** `actor-layer.js` übernimmt genau die SVG-Zeichnung am bisherigen Ort, wenn Identität, visuelle Merkmale, Ausrüstung, Modus und Aussehen übereinstimmen. Zielknöpfe, Aktionen und Beschriftung binden sich an die aktuelle Revision. Die Zuordnung ist an DOM-Knoten gebunden. Es gibt keinen weltweiten Vorrat an NPCs. `continuity.js` liest die Fußpositionen vor den Schreibzugriffen und beendet ersetzte Spuren.
* **Kampf.** Aus bestätigten Ereignissen entstehen Zeitfolge, Rezept und Kontaktzeit. Waffenanker, Annäherung, Handgelenke, Projektil, Rückstoß und Ton folgen dieser Folge. `rig.js` hält höchstens 48 lokale Bewegungsvorlagen vor und erzeugt einzelne Gelenkspuren bei Bedarf. Der Übergang aus einer unterbrochenen Pose bleibt individuell. Wiederholte Leerlaufstarts entfallen. Bei mehr als sechs Beteiligten wird dekorative Bewegung begrenzt. Diese Zahl ist ein lokales Animationsbudget. Alle gebuchten Aktionen und Ziele bleiben erhalten. Bodenschatten ersetzen teure Konturfilter am bewegten Ensemble. Die Effektfläche wird nur bei Größenänderung neu dimensioniert.
* **Reise und Karte.** Die Reisenden bleiben im Vordergrund. Die Karte gibt Orientierung, die Parallaxe vermittelt Gangart und Tempo. Eine vorab zum Ziel durchlaufende Karte könnte eine unbestätigte Ankunft suggerieren. Die Projektion wartet daher am Ende des Weges auf das belegte Resultat. Drei wiederverwendbare Landschaftsstreifen sparen Rasterarbeit bei Wiederholung und kosten rund 9,4 MiB unkomprimiert. Die Bewegung setzt Transformationen, ein ResizeObserver meldet Maße. Die Minikarte behält die Ausgangsroute trotz sachfremder Revisionen. Atlas IV behält gemeinsame Kartendaten, begrenzte Hintergründe, eigenständige Kameraposition und Zoom.
* **Alltag und Bücher.** Gesprächsgesten bleiben an die vorhandenen Darsteller gebunden. Beim Neuaufbau werden Partner und Bühne erneut geprüft. Handel und Gilde geben Münzen, Gesten, Hinweise und Zeitgeber beim Schließen frei. Atelier-Vorschau und Chronik haben eindeutige Besitzer. Während einer Abdeckung pausieren die Leerlaufspuren der Hauptszene.
* **Uhr und Ton.** `animation-clock.js` bündelt die Anfragen aus Rahmen, Kampf, Reise, Atlas, Navigation und Atelier. Sie schläft ohne Arbeit und im verdeckten Dokument. Eine Anforderung gilt für ein Bild und kann noch im selben Durchlauf entfallen. CSS und Web Animations bleiben browsergesteuert. Die Web-Audio-Effekte besitzen bereits eine eigene Abbruchgeneration. Der Tabwechsel stoppt sie und schließt die laufende Kampfinszenierung über denselben Weg wie Überspringen ab. Die Quittung bleibt lesbar. Musik und Atmosphäre behalten ihre getrennten Kanäle samt Überblendung und Freigabe durch den Nutzer.

## User35 im Spiel

| Befund | Umsetzung und Abnahmeziel |
|---|---|
| Dunkles Short Commentary | Die echte Kommentarzeile bekommt anhand der gespeicherten Systemmarkierung eine eigene Klasse. Ihr hervorgehobener Text erbt die Farbe normaler Prosa, auch nach Wiederherstellung. Die Regel bleibt auf Kampfkommentare beschränkt. |
| Rückblende am Reiseende | Zwischen Ende der Textausgabe, Empfang der Nachricht, Speichern und Extraktion kann der Host kurz keine laufende Phase melden. Die Präsentation verfolgt den passenden Stream und hält die Übergabe an dieselbe Antwort offen. Ein `finally` schließt sie auch im Fehlerfall. Eine fehlende oder teilweise Extraktion, falsche Revision, ein anderer Chat oder Abbruch dürfen keine Zielszene erfinden. Die Galerie dehnt nur für die Sichtprüfung die Lücke auf 1,2 Sekunden. Das Produkt wartet dafür keine Millisekunde zusätzlich. |
| PP nach dem Sieg | Aus dem Beleg zählen nur passende `skill.progress`-Ereignisse des Helden zum beendeten Kampf. Endwerte werden am Blatt geprüft. Im Beispiel füllt Basic Attack aus 36/50 den ersten Balken, steigt auf P2 und behält 4/50 PP. Flame Lance endet bei 18/75 PP. Der Maximalrang und reduzierte Bewegung haben eigene Enddarstellungen. Der Zahlenwert bleibt auch ohne Animation lesbar. |
| Ruckler | Eine Taktquelle, weniger Neuaufbauten und Layoutwechsel, stillgelegte oder beendete Spuren, begrenzte Vorlagen und kein Nachholen vergangener Schläge beim Fokussieren. Die Messung zeigt Verbesserungen und weiterhin spürbare Spitzen. |
| Technische Outfit-Zeile | Der unveränderte Befehl und sein Hash bleiben der Buchungsbeleg. Die sichtbare Zeile kommt aus `item.equipped` der aktiven Heldenrevision. Vor der Bestätigung ist sie neutral. Der technische Eintrag gelangt nicht nochmals in die Erzählhistorie. Die gebuchte Nettoänderung bleibt über `outfitChange` verfügbar. Das gilt auch beim Abbrechen einer nativen Bearbeitung und beim Laden. |
| Tod und Chronik | Der Einstieg öffnet das Heldenatelier direkt auf der Chronik. Der alte Einstieg entfällt. Das eigenständige Archiv für Erzählungen und Wissen bleibt erreichbar. |

Unverändert bleiben Reise-, Kampf-, Handels- und Questentscheidungen, F-/E-Balancing und Warnungen. Die Präsentation erzeugt keine eigenen Schadenszahlen, Aktionen, Belohnungen oder Modellaufrufe. Überspringen beendet nur eine Darstellung. Eine neue Eingabe oder ein Chatwechsel verwirft veraltete Quittungen. Das Ausblenden des Tabs darf weder einen Zug zurücknehmen noch beim Fokussieren erneut spielen.

## Was die Messungen belegen

Die [sechs Messreihen mit Rohdaten](messung/README.md) verwenden in Chromium 156 jeweils dieselben vier Produktansichten, vorab berechnete Zustände und Zeitfenster. Je Zelle steht der Median von drei Läufen. Reaktion endet bei der ersten Gelegenheit zur Darstellung des erwarteten DOM. Zur Freigabe müssen die richtigen Steuerelemente tatsächlich benutzbar sein. Die Zeiten enthalten weder Modellwartezeit noch ein neu berechnetes Engine-Fold. Das Labor prüft die Produktoberfläche, die separate Hostabnahme die Anbindung. Die Maschine hat vier CPU-Kerne als Kontingent, 16 GiB und keine zugängliche Hardware-GPU. Es gab keine zusätzliche CPU-Drosselung.

| UI-Messgröße | A0 | Experiment |
|---|---:|---:|
| Erstes sichtbares Gespräch beim Laden | 1.210 ms | 1.275 ms |
| Einfügungen in die Szenenfläche beim Gesprächsstart | 5 | 1 |
| Erstes sichtbares Gruppengefecht beim Laden | 860 ms | 1.035 ms |
| Reaktion auf Gespräch / Reise / Duell / Gruppe | 74 / 107 / 84 / 55 ms | 83 / 76 / 117 / 58 ms |
| Erneut bedienbar nach Freigabe, Gespräch / Reise / Gruppe | 66 / 108 / 51 ms | 43 / 109 / 52 ms |
| Bestätigte Übernahme eines vorgemerkten Entwurfs | 98 ms | 87 ms |
| Reise unterwegs, Bildtakte pro Sekunde | 44,3 | 54,2 |
| Reise unterwegs, Stil und Layout je Bildtakt | 3,55 ms | 1,89 ms |
| Reise mit zehn Textteilen, Bildtakte pro Sekunde | 23,2 | 26,0 |
| Reise mit Text, p95 des Bildabstands | 50,1 ms | 83,3 ms |
| Reise mit Text, Stil und Layout je Bildtakt | 14,27 ms | 17,90 ms |
| Karte ab Öffnen bis zur ersten Projektion | 344 ms | 470 ms |
| Verdeckter Reisetab, Hauptthread-Arbeit in 2,4 s | 0,75 ms | 2,40 ms |
| Erster Bilddurchlauf nach Rückkehr | 43,2 ms | 37,5 ms |
| Zuwachs zwischen Duell 2 und 30, Knoten / Listener | +17.864 / +112 | 0 / 0 |
| Zuwachs JS-Heap über diese 28 Zyklen | +4,55 MB | +0,59 MB |

**Der dauerhaft wirksamste Befund ist die Freigabe von Figuren.** Nach fünf Wechseln blieben in der [A0-Gegenprobe](messung/ursache.json) 210 aktive Dauerspuren der abgelösten Kampfflächen übrig. Allein der Abbruch vor dem Austausch beseitigte den Zuwachs in dieser Probe. Im Experiment blieb die Zahl der Knoten auch über 30 Duelle konstant. Die erzwungene Speicherbereinigung und die kurze Folge erlauben keine Aussage über stundenlange Sitzungen oder den gesamten Grafikspeicher.

**Der erste Duellstart bleibt ein Prüfpunkt.** Die Einzelwerte lagen bei 71,9–95,4 gegenüber 88,9–127,7 ms. Der p95 der Bildabstände blieb dabei bei 33,3 ms. Auch nach dem Einlaufen sind die Werte gemischt. In den letzten zehn Starts der jeweiligen Serien lagen die Mediane bei 75,9 / 80,2 / 87,5 gegenüber 95,8 / 52,3 / 58,8 ms. Der Composer schrieb dort 30-mal gegenüber nullmal in die Aktionsauswahl. Beide Stände fügten je 20 Teilbäume in die Szenenfläche ein. Die Nahaufnahme erstellt weiterhin eigene Figuren und eine Effektfläche, liest die Bühnengeometrie und richtet den Übergang ein. Weniger DOM-Arbeit an den Bedienelementen allein löst diese Spitze nicht. Vor einer weiteren Umstellung den Übergang auf echter Hardware mit Layout-, Raster- und Compositor-Trace prüfen. Im verdeckten Tab entstanden beidseits null Layouts. Die kleine Differenz der dortigen Taskzeit ist kein belastbarer Gewinn.

**Wie viel bringt der gemeinsame Bewegungsvorrat?** [gelenke.mjs](gelenke.mjs) erzeugt je Durchgang 200 Aufrufe für fünf Körper und vier Bewegungen. `node gelenke.mjs /pfad/zum/avereth-engine` mit Node 24.22.1 lieferte auf A0 4.120 und im Kandidaten 4.160 Gelenkspuren einschließlich des Nachlaufs. Nach einem Aufwärmdurchgang sank der Median aus elf Wiederholungen von 81,66 auf 3,69 ms. Diese isolierte Probe misst JavaScript mit Ersatzfunktionen für `animate`. Sie lässt DOM, Zeichnung und Ausgabe aus. Sie erklärt die Entscheidung zum Zwischenspeichern und ist keine Vorhersage für die gesamte Szene.

Die Schlussmessung vergleicht `2a3df80ae` mit `319f8ad5f`. Wegen der neuen Zeichnungen und des veränderten Bewegungsmodells wurde die frühere Kandidatenmessung auf `ac90869fd` ersetzt. Beim früheren Stand erreichte die Reise mit Text 40,7 Bildtakte pro Sekunde. Die kurzen Sequenzen schwanken stark. Entscheidend für die Abnahme sind die Werte des fertigen Kandidaten.

Ein [Gegenversuch mit wechselnder Reihenfolge](messung/README.md#gegenprobe-mit-wechselnder-reihenfolge) ergab in vier Paaren im selben Browser 87,15 → 90,75 ms für den Duellstart und 282,35 → 276,20 ms für die Atlasöffnung. Beim Reisestream ohne vorherigen Tabwechsel stieg der Bildtakt von 32,52 auf 42,59 pro Sekunde, der p95 des Bildabstands sank von 50,0 auf 33,4 ms. Der leichte Rückstand beim Duell blieb bestehen. Die große Differenz beim Atlas ließ sich nicht bestätigen. Beim Stream hängt das Ergebnis vom Szenenablauf ab.

## Wie weit die Figuren tragen

Der [praktische Vergleich](labor/README.md) spielt vier echte Körper mit denselben je 20 abgetasteten Posen, derselben Wiese, Schatten, Lichtbolzen, Anordnung, Uhr und Kamera. Die ersten vier Varianten unterscheiden die Zeichentechnik. Erst die fünfte ändert die Bildsprache und bildet Reihen mit weniger Phasen. Der synthetische SVG-Versuch schreibt die Posen in Gruppen und unterscheidet sich deshalb von der kontinuierlichen Produktanimation. Die Werte sind Bildtakte pro Sekunde, gerundet. 60 Bildtakte bedeuten bei einer auf 20 Posen reduzierten Bewegungsfolge keine 60 unterschiedlichen Gelenkstellungen.

| Softwarepfad und Zeichner | 2 | 10 | 30 | 100 | 300 | 600 |
|---|---:|---:|---:|---:|---:|---:|
| CPU · SVG | 60,0 | 58,1 | 40,8 | 21,8 | 3,8 | 3,4 |
| CPU · Canvas 2D | 59,4 | 60,0 | 59,4 | 60,0 | 56,3 | 50,6 |
| CPU · Canvas mit Reihen | 59,4 | 60,0 | 55,0 | 58,8 | 58,8 | 59,4 |
| SwiftShader · SVG | 8,7 | 4,5 | 3,9 | 1,9 | 0,5 | 0,5 |
| SwiftShader · Canvas 2D | 56,6 | 45,2 | 35,4 | 38,0 | 31,2 | 26,5 |
| SwiftShader · WebGL 2 instanziert | 58,8 | 56,6 | 50,7 | 41,3 | 24,5 | 27,7 |
| SwiftShader · PixiJS 8.14.3 | 38,9 | 29,1 | 24,6 | 23,9 | 17,1 | 14,3 |
| SwiftShader · Canvas mit Reihen | 56,3 | 54,7 | 46,3 | 56,9 | 51,0 | 48,8 |

Die [91 Einzelfälle](labor/README.md#ergebnisse) umfassen je Größenserie auch einen Zoomversuch. Software-GL lief zweimal, der reine CPU-Pfad einmal. Bei den langsamsten SVG-Fällen gibt es zu wenige Bilder für verlässliche Perzentile. Die Softwarepfade liefern sehr unterschiedliche Ergebnisse. Die Höhe der GPU-Auslastung auf einem durchschnittlichen Laptop bleibt offen.

**Warum die Nahaufnahme bleibt.** Scharfe Konturen, auswechselbare Kleidung und Hände am Waffenanker sind in der Vergrößerung sichtbar. Vier vorgerasterte Körper belegen schon 19,93 MiB je RGBA-Kopie des Bildatlas. Die erste CPU-Probe war mit SVG nach 201 ms und mit Canvas nach 657 ms bereit. Hundert Kleidungsvarianten in gleicher Größe würden je Bewegungsart rechnerisch etwa 492 MiB benötigen. Die Kombination aller Fähigkeiten, Körper, Gegenstände und Phasen vorab zu backen wäre unpraktisch.

**Wo der Bildatlas gewinnt.** Bei 600 Elementen blieben durch Gruppierung rund 123 statt 603 Bildkopien pro Takt. Mit zweifachem Zoom fielen durch Sichtprüfung weitere Gruppen weg. Beide GL-Varianten kamen mit einem Zeichenbefehl aus, beanspruchten unter SwiftShader aber fast vier CPU-Kerne im Grafikprozess. PixiJS bringt Szenenbaum, Ressourcenverwaltung und Sprite-Stapel mit. Das getestete MIT-Paket kostet als vollständiges Distributionsskript rund 710 kB vor Kompression und ist nur eine optionale Laborabhängigkeit. Native Instanzierung erfordert eigenen Code für Shader, Lebensdauer und Kontextverlust. WebGPU war hier nicht verfügbar. Quellen, CPU-Prozesszeiten, Speicher, Startkosten und Wiederholungsanleitung stehen beim [Labor](labor/README.md).

### Erweiterungsweg

1. **Neue Fähigkeit.** Eine ID wählt in `combat-recipes.js` eine Bewegung und in `combat-parts.js` passende Effektbausteine. Windup, Abgabe und Kontakt kommen aus der zeitlich geordneten Projektion. Ein Pfeil kann eine andere Flugbahn bekommen. Ob er trifft, steht bereits im Beleg. Für neue Effekte die vorhandene Canvas-Fläche und dieselben Tonmarken verwenden. Ein eigener Timer pro Fähigkeit würde die Kontrolle über Tempo und Abbruch aufgeben.
2. **Neue Körper.** `battleArt` führt Motiv, Gelenkkörper und Fallback zusammen. Körperform, Waffenfamilie, sichtbare Rüstung und Pose bleiben getrennte Entscheidungen. Ein zusätzlicher visueller Parameter muss im Schlüssel der Zeichnung berücksichtigt werden. Ein Parameter, der Gelenkverläufe verändert, gehört zusätzlich in den Schlüssel der Bewegungsvorlage. Neue Motive zuerst an Fußpunkt, Handkontakt, Blickrichtung, Ausrüstungswechsel und Fall aus einer unterbrochenen Bewegung prüfen.
3. **Gruppe und taktischer Atlas.** Nah am Spieler bleiben ausgewählte Personen voll animiert. Jenseits lesbarer Einzelheiten genügen vorgerasterte Phasen, gemeinsame Reihen oder ein Banner. Die Probe verwendet wiederverwendbare Listen, Sprites bzw. Instanzpuffer und einen begrenzten Vorrat an Reihenbildern. Ein künftiger Übergang sollte sich an projizierter Größe, Lesbarkeit und Bedeutung orientieren. Aus 1.000 Personen würden bei Fünferreihen rechnerisch 200 Bilder. Das ist keine zusätzliche Messung und kein Schwellenwert für eine Schlacht.
4. **Übersicht und begehbare Orte.** Ein gemeinsamer Bezug zwischen Weltkoordinaten, Kamera und sichtbarem Ausschnitt sollte Karte, Auswahl und Darstellung speisen. Der Atlas liefert eine Basis für Gebiete, keine Kollisionsgeometrie für Wege. Eine persönliche Begegnung und eine Übersicht müssen dieselben Ereignisse sehen. Strategisch genügt die dem Spieler bekannte Formation. Weder ein Kartensymbol noch ein Übergang darf zusätzliche Gegner, Verluste oder Entscheidungen erzeugen.

### Bereinigung und Kosten

Sechs Bühnenmodule forderten an elf Stellen unmittelbar Browserbilder an. Jetzt verbleibt genau ein solcher Aufruf in der gemeinsamen Uhr. Weitere Zusammenlegungen betreffen Figurenaufbau in Auswahl und Alltag, Status im Composer, gemeinsame Routen und Menüdaten sowie die Benennung der Ausrüstungsplätze. Unbenutzte Buchzustände, Layoutvarianten und CSS-Regeln entfielen. Der Handel räumt seine vorübergehenden Elemente auf. Das native Eingabefeld, die vorhandenen kompakten Bedienwege und das Erzählarchiv haben weiter eigene Aufgaben.

Die Bestandsprüfung auf A0 erreichte alle 281 untersuchten JS-Module über den Importgraphen. 270 Medien mit zusammen 97.281.646 Byte hatten unterschiedliche Inhalte. Die 221 Atlas-WebP und 34 dynamisch gewählten Kulissen lassen sich nicht mit einer einfachen Dateinamenssuche beurteilen. Bei den verbliebenen Ressourcen gab es keinen belastbaren Löschbeleg. Es wurden weder Medien auf Verdacht entfernt noch zusätzliche Produktpakete installiert. Für die Laufzeit änderten sich 47 Dateien mit 1.002 eingefügten und 637 entfernten Zeilen. Der Zuwachs umfasst auch die neuen PP- und Übergabewege. Die Bereinigung senkt vor allem die mehrfach ausgeführte Arbeit.

## Abnahme und verbleibende Grenzen

Der [Experimentierstand `319f8ad5f`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/319f8ad5f5f555c0adac547bbb2d997202a27c23) umfasst mit Prüfungen und Hostwerkzeugen 56 geänderte Dateien, 1.328 eingefügte und 663 entfernte Zeilen gegenüber A0. Die Versionskennung bleibt 4.3.0-c.6.6.306. [Prüfergebnis, Signaturen und Hoststichproben](abnahme.json).

| Nachweis | Ergebnis |
|---|---|
| Testarchitektur 2.0, gezielt nach `--list` | Während der Arbeit unter anderem Belohnungen 13/13, Atelier 7/7, Bücher und Feinschliff 8/8, zusammenhängende Bühnenprüfungen 41/41, Browserbühne 6/6. Nach dem Fokuswechsel-Fix 19/19, neue Figuren und Bewegungen 27/27, Reise und Unterbrechung 7/7. Die Teilmengen überschneiden sich. |
| Separater Browser-Smoke | Beide Seiten bestanden. Auf A0 verwendete die Probe einen überholten Plan für die Gildengebühr und erwartete noch einen Modellaufruf für das Brett. Die korrigierte Browserprobe verwendet die aktuelle Handelsaktion und prüft zusätzlich die einmalige Registrierung und einmalige Gebühr. |
| Isoliertes SillyTavern 1.19.1, `campaign_current` | 79/79 in 188 s auf `21ab49ad0` mit lokalem Mock. Beim ersten Start nach Installation scheiterte `noPageErrors` als einziger Fall an einer HTTP-500-Antwort mit JSON-Lesefehler. Nach Ergänzung der Endpunktprotokollierung war der Fehler im selben isolierten Profil nicht mehr reproduzierbar. Die Erststartursache ist offen. Danach änderten sich ausschließlich Figuren, Reiseübergang und ein zugehöriger Test. Keine weitere Hoständerung. |
| Outfit und Farbe im echten ST | „Waffe abgelegt“ vor und nach Edit-Abbruch und Reload, einmal gebucht, kein weiterer Modellaufruf. Ein Kommentar mit bewusst dunkler Hervorhebung erhielt die Prosa-Farbe im Chat (RGB 220, 220, 210) und auf der Bühne (250, 239, 219). Der Text war ein lokaler Testeintrag im echten ST-Renderer. |
| Interaktive Sichtung | Chromium 156 mit eingebettetem Dateiinhalt. Alle acht Vergleiche, fünf Bildstudien, PULSE, PP, reduzierte Bewegung und Labor bis 600 geprüft. Keine externen Anfragen und keine Seitenfehler. Direkte `file:`-Navigation war in diesem Cloud-Browser gesperrt. Die Prüfung nutzte Playwright `setContent`. |
| **Einmaliger Release-Lauf** | **Fehlgeschlagen.** `npm run --silent test:release -- --json` am sauberen `319f8ad5f`, 156 Dateien, 126,259 s. 1.032 von 1.036 bestanden, 4 fehlgeschlagen, 0 abgebrochen, 0 übersprungen, 0 TODO. Die vollständige Ausgabe blieb gemäß Arbeitsweise lokal erhalten. |

**Zwei registrierte Fehler** stimmen mit den Signaturen in `tests/suite.json` überein. Scarp Hold liefert null statt drei Gegner und der Gildenweg fünf statt 15 Minuten.

**Zwei weitere Fehler** in `tests/v4/living_world.test.js` sind im Testregister nicht aufgenommen. Der gezielte Gegenlauf `npm run --silent test:quick -- --json living_world.test` auf dem sauberen Ausgangsstand `2a3df80ae` ergab beide identischen Signaturen. In Zeile 43 erwartet der Test die Gleichheit von „Noble District · The Crown“ und der knappen Kartenbeschriftung „Noble District“. Im zweiten Fall sucht die Hilfsfunktion in Zeile 35 für das Viertel den exakten Namen „Cold Table“. Der Vollname des Viertels ist „Market District · Cold Table“, die gleichnamige Einrichtung heißt „Cold Table“. Atlas IV trennt Vollname, Funktionsbezeichnung und Alias. Siehe [Atlas-Korrektur](../AVERETH_LEBENDIGE_SPIELBUEHNE/atlas-iv/KORREKTUR_AT4_GPT_01.md) sowie [`stage_routes.test.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/319f8ad5f5f555c0adac547bbb2d997202a27c23/avereth-engine/tests/ui/stage_routes.test.js#L375-L382). Die [Abschlusskorrektur UIR-GPT-01](INTEGRATION_307.md) änderte ausschließlich den Testvertrag. Weltbezeichnungen und Fehlerregister blieben unverändert.

**Verbleibende Messgrenzen.** Die zeitlichen Spitzen beim ersten Duell, bei der Karte und beim Stream verdienen eine Gegenprobe auf einem Rechner mit echter Grafikbeschleunigung. Die Wirkung von Filterschatten, großen Bildflächen und Speicherbereinigung hängt stark von der Grafikpipeline ab. Für einen späteren Gerätevergleich sind ein integrierter Grafikchip, höhere Pixeldichte, eine lange Kampagne und ein unvorbereitetes ST-Profil besonders aufschlussreich. Die Studie zur Feldschlacht trifft keine Aussage über KI, Spiellogik oder gleichzeitig tausend individuelle Skelette. Es gab keine kostenpflichtigen Modellaufrufe und keinen Zugriff auf die laufende persönliche Installation.
