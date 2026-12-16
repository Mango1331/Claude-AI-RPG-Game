# Atlas III · Wegenetz und geografisches PULSE

## Abschlusskorrektur nach dem GPT-Gegenreview

**Finaler Produktcode auf dem Experimentierbranch** · [5f7e304879a08d9407b5ecdb261c795829e6b591](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5f7e304879a08d9407b5ecdb261c795829e6b591) · [Differenz seit der ersten Atlas-III-Abnahme](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/56a941f49a7c0a68f29c90df3d66b4555c7a9f47...5f7e304879a08d9407b5ecdb261c795829e6b591)

Alle vier Befunde ließen sich am Remote-Ausgangspunkt `56a941f49` nachvollziehen. Die Korrekturen bleiben auf `experiment/299-living-stage`. Reisegeschwindigkeiten, PULSE-Zeitfenster, Wahrscheinlichkeiten und Regeneration sind unverändert. Die Korrektur nutzt den bestehenden Erzählablauf und fügt keine Modellanfragen hinzu. Pferd und Kutsche bleiben Rechenprofile. Es gibt keine neuen Reisekosten, Bedürfnisse oder Versorgungsregeln.

### Gegenprüfung und Ergebnis

| Befund | Ausgangsverhalten | Korrektur und Nachweis |
|---|---|---|
| Umkehr auf geschätztem Weg | Ohne Kenntnis von Raft End kostete die Rückkehr nach 150 von 300 Minuten nur 30 Minuten. Die Schätzung begann am Umland. | [Rückweg und Landeszuordnung](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c20d76ecb) erhalten die bezahlte Zeit bis zum Ausgangspunkt. Nach 93 Minuten hin und 22 zurück bleiben 71 bis Alderwatch oder 229 bis Matwick. Nach erneuter Umkehr und Ankunft stimmen alle 344 Minuten. |
| Mehrere Reisebefehle | Beim ersten GO war die einzige Entscheidung belegt. Ein Halt nach Crownheart blieb bei einer Aufteilung aus. | [Gemeinsame Reiseentscheidung](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ccebe63dd) führt die Uhr und die Fehlserie über anschließende GO-Schritte weiter. In der Probe mit Seed 667 treffen die Reisenden nach zwölf Minuten aufeinander. Die Gefahr folgt nach 60 + 15 Minuten, ein dritter Befehl wird abgewiesen. |
| Landesgrenze | Bei einem anonymen Halt blieb das Ausgangsreich zuständig. | Auf dem Weg nach Glassmere wechselt der Straßenverlauf nach 135 Minuten nach Caelreth. Bei Minute 172 stimmen Reich, Standort, 43 Minuten Restzeit und 172 Minuten Rückweg. Der PULSE-Halt und der unabhängig gemeldete Halt wurden getrennt geprüft. Das Landesblatt blieb gesperrt. |
| Dynamische Hinweise | Die Verarbeitung geografischer Durchreisen übersprang die Auswahl von Welthinweisen, gespeicherten Erzählvarianten und Ortsmotiven. | [Ortsbezogene Hinweise](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0e3a2d228) verwenden wieder dieselbe optionale Auswahl und Wiederholungssperre. Bei Seed 82 passt das Spurenfenster bei Minute 72 zum Wassermotiv und kann den bekannten Flussschleim aufgreifen. Bei unbekanntem Gebiet fehlen Art, Name und Gebietskennung. |

[Abschließender Regressionstest](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5f7e304879a08d9407b5ecdb261c795829e6b591) · Der ältere Rückweg zur Obstwiese erwartete die lokale Pauschale von 15 Minuten. Der Test prüft nun zuerst den tatsächlichen Ausgangsort und die bereits gebuchte halbe Stunde, dann die 30 Minuten für die Rückkehr, die Anwesenheit der Bäuerin und das Ende des Halts.

### Reichweite der Lösung

- **Schätzwege.** Ein Rückweg auf derselben Spur kostet die bisher zurückgelegten Minuten. Für weitere Richtungswechsel speichert der Halt zusätzlich die Restzeit zum anderen Ende. Es gibt keine erfundene Kartenlinie. Ein beliebiges drittes Ziel wird ohne belastbare Geometrie weiter vom verfügbaren Ortsanker aus geschätzt.
- **Folgeschritte.** Bei direkt aufeinanderfolgenden GO-Befehlen mit berechenbarer Reisedauer verwendet die Engine je Schritt die vorangegangene Zielposition und die bereits verstrichene Zeit. Die Engine schreibt eine gemeinsame `pulse.rolled`-Entscheidung. Beim Aufbau des Spielstands berücksichtigt sie pro Schritt nur wirklich gebuchte Minuten. Ein früher gemeldeter Halt nach 25 Minuten verhindert die Übernahme späterer Fenster. In beiden Proben mit drei GO-Schritten stimmen die Zeitpunkte und Ereignisarten mit der durchgehenden Reise überein. Das gilt auch bei einem ruhigen Schlussabschnitt und bei einer Gefahr im dritten Abschnitt. Unbestimmte Suchwege, Pausen, bedingte Fortsetzungen und dazwischenliegende andere Befehle werden nicht zu einer hypothetischen Route verkettet. Pro Nachricht bleibt ein maßgeblicher Vorfall mit höchstens drei vorherigen harmlosen Hinweisen.
- **Geografische Grenze.** Maßgeblich ist der gedruckte Abschnitt am gebuchten Zeitpunkt. Der Grenzpunkt selbst zählt zum zuletzt vollständig begangenen Abschnitt. Ein bekanntes, besuchtes Habitat darf als Halteort dienen. Ein anonymer Halt in einem vorhandenen bekannten Reich löst weder einen Besuch im Ortsbuch noch ein erreichtes Reiseziel aus. Frühere anonyme Reichspositionen in der Szenenhistorie öffnen keine Karte. Fehlen eine verlässliche Strecke oder ein bekanntes Reich in der Kampagne, bleibt die grobe bisherige Zuordnung bestehen.
- **Erzählung.** Das optionale Populationsmotiv darf nur aus dem erreichten, bereits besuchten Lebensraum stammen. Ein Hinweis stellt weder eine Person noch eine Kreatur in die Szene. Bei einem blockierenden Vorfall hat der Halt Vorrang. Die sprachliche Qualität echter Modellantworten und die natürliche Balance bleiben offen.

### Gezielte Abnahme

Die [gezielte Regression](Abschlusspruefung.txt) auf `5f7e30487` bestand alle **156 Tests in 22 Dateien**, einschließlich der Chromium-Prüfungen. Kein Fall wurde übersprungen. Der [isolierte SillyTavern-Durchlauf](Abschluss-Host.json) bestand **14 von 14 Prüfungen** ohne Seitenfehler. Bis zum Halt vergingen 75 Minuten, danach weitere 100 bis zum Ziel. Die gesonderte Rückwegprobe nach Crownheart dauerte 15 Minuten. Der lokale Mock protokollierte je Eingabe genau eine Erzählung und eine Extraktion. Keine bezahlten Modellaufrufe und keine erneute historische Batch-Auswertung. Die frühere Gesamtprüfung unten bezieht sich ausschließlich auf den damaligen Stand.

Aus `avereth-engine` mit Node 24.22.1, Chromium und den vorhandenen Testabhängigkeiten. Die Hosttour benötigt die markierte isolierte SillyTavern-Installation und ihren lokalen Mock.

```bash
node --test --test-concurrency=2 tests/ui/{stage_{routes,road_pulse,atlas,atlas_round2,atlas_round3,pocket,voyage,world,living},r277_ui,ui1_travel}.test.js tests/v4/{r281_hint_slot,r281_gr2_hint,b278_travel,pulse_269,r281_dungeon_way,r281_travel_leg,travel_mana219,user29_ap3_regen_passive,user30_ap1_pulse_presence,fix181_pulse_road_stop}.test.js tests/ui/stage_living_browser.test.js
node tools/st_live/stage_atlas2.mjs --atlas-iii
```

### Hinweise zur Übernahme

**Empfehlung** · Atlas und Reise für diesen Experimentstand abschließen und zur kontrollierten Zusammenführung vorsehen. Keine persönliche Spielfreigabe. Die erste Atlas-III-Abnahme weiter unten bleibt als eigener Messstand erhalten.

- [Technischer Korrekturpatch .300](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b1cbd953d171f299c2679f42bab4cb95c59eb30f) · Bei der Übernahme in `world.js` die Reihenfolge von Reisebuchung, Zielerreichung und tatsächlicher Übergabe am Schalter gemeinsam prüfen. Die Neuzuordnung eines Halts darf weder eine Lieferung noch einen Questfortschritt auslösen. In `domain.js` die PULSE-Erinnerung und die Ergänzungen der Ortsauflösung zusammen behalten. Die neuen Schutzfälle für Feldarbeit und Lieferverträge aus .300 wiederholen.
- [Kontext- und Modellarchitektur](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/86fe5d6dab76d432294aeefd6de9f9c60679d7a0) · Der geprüfte Stand enthält .300 bis `8a840f392`. Die spätere Abschlusskorrektur `b1cbd953d` muss bei der Zusammenführung separat berücksichtigt werden. Mit dem aktiven Erzählervertrag prüfen, dass Schritt, Haltminute und der Ausschluss nachfolgender Handlungen erhalten bleiben. Optionale Hinweise dürfen bei knappem Kontext entfallen. Die Reisebuchung ist davon unabhängig.
- Der dreiseitige Dateivergleich des gesamten Experiments mit beiden Linien ergab keine Textkonflikte. Gemeinsame Dateien sind `guild.js`, `domain.js`, `geography.js` und `world.js`, im Kontextversuch zusätzlich `index.js`. Bei der vorliegenden Abschlusskorrektur allein überschneiden sich `domain.js` und `world.js`. Ein gemeinsamer Laufzeitstand wurde nicht erzeugt. Vor einer Produktübernahme Remote-Stände erneut vergleichen und die betroffenen Reise-, Quest-, Kontext- und Hostprüfungen auf der zusammengeführten Fassung wiederholen.

---

## Erste Atlas-III-Abnahme auf `56a941f49`

**Stand vom 16. Dezember 2026** · [Experiment 299, 56a941f49](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/56a941f49a7c0a68f29c90df3d66b4555c7a9f47/avereth-engine) · [Änderungen seit Atlas II](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/ab66112465f23bfad965ac9f0eea934becd03a2b...56a941f49a7c0a68f29c90df3d66b4555c7a9f47) · [Vorheriger Bericht](../atlas-ii/README.md)

**Empfehlung** · Die Reisegrundlage zur kontrollierten Übernahme auf dem dann aktuellen Produktstand vormerken. Vor dem Merge die Ortsauflösung, Questschritte und Erzählerhinweise gemeinsam mit .300 prüfen. Für eine endgültige Balanceentscheidung fehlen natürliche Spielverläufe. Der Code liegt ausschließlich auf `experiment/299-living-stage`. Es gibt keine Produktintegration und keine persönliche Spielfreigabe.

![Unterbrechung der Reise auf der Kronstraße im isolierten SillyTavern-Host](bilder/halt.jpg)

## Eine Fahrt, zwei mögliche Ausgänge

Alderwatch → Crownheart → Raft End → Matwick dauert zu Fuß **175 Minuten**. Die drei Abschnitte kosten 60, 55 und 60 Minuten. Das Durchqueren des Gebiets setzt keinen Besuch der Zwischenorte.

| Probe | Halt | Nach Matwick | Zurück nach Crownheart | Zurück nach Alderwatch |
|---|---:|---:|---:|---:|
| Gegenreview, erzwungene Halbzeit | 87 | 88 | 27 | 87 |
| SillyTavern, Spiel-Seed 667, reguläre PULSE-Fenster | 75 | 100 | 15 | 75 |

Im zweiten Lauf geht es um 09:00 Uhr los. PULSE gibt nach zwölf Minuten eine harmlose Begegnung frei und hält die Reise um 10:15 Uhr an. Das lokale Modellimitat erzählt von Reisenden und einer feindlichen Gruppe. Der Spielstand enthält nur die 75 tatsächlich gebuchten Minuten. Vom selben gespeicherten Halt aus erreicht die Figur in zwei getrennten Versuchen Matwick um 11:55 Uhr oder Crownheart um 10:30 Uhr. Beim Weitergehen folgt nach weiteren 50 Minuten ein Spurenfenster. Der feste Mocktext prüft die Buchung, die sprachliche Ausgestaltung durch ein echtes Modell bleibt offen.

| Bildschirmprobe | Was zu prüfen ist |
|---|---|
| [Planung](bilder/target.jpg) und [Fahrt](bilder/road.jpg) | Fußweg und Dauer vor dem Senden, danach ein simulierter Pfeil auf der Kronstraße. |
| [Halt](bilder/halt.jpg) und [Restweg](bilder/continue.jpg) | Goldener Ring am gebuchten Punkt und verbleibende Zeit nach dem Neuladen. |
| [Weiterfahrt](bilder/resume.jpg) | Die Kamera beginnt am Halt. Der Schweif ist vorläufig. |
| [Rückweg planen](bilder/turn.jpg) und [Rückfahrt](bilder/back.jpg) | 15 Minuten zurück bis Crownheart, umgekehrte Geometrie ab demselben Haltepunkt. |
| [Wegvergleich](bilder/alternative.jpg) | Zwei bekannte Möglichkeiten nach Chalkhill und ein eindeutig buchbarer Standardweg. |

## Wegenetz und Korrekturen

[Generator](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/56a941f49a7c0a68f29c90df3d66b4555c7a9f47/avereth-engine/tools/atlas/routes.mjs) · [Routenplaner](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/56a941f49a7c0a68f29c90df3d66b4555c7a9f47/avereth-engine/src/v4/routes.js) · [Navi](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/56a941f49a7c0a68f29c90df3d66b4555c7a9f47/avereth-engine/src/ui/stage/world/navigator.js)

Die sieben vorhandenen Landestafeln liefern 1.488 Anker, 174 gedruckte Verbindungen und 16 gemeinsame Grenzanschlüsse. Der Generator prüft die Bögen offline in Schritten von höchstens einer Karteneinheit gegen die Wildnispolygone. Er speichert 577 aufeinanderfolgende Teilstücke mit relativer Bogenposition. Im Spiel fallen dafür keine Polygonberechnungen pro Bild an. Die Einteilung in Straßenklassen ist eine Modellannahme aus Namen und Geländedaten. Die Tafeln liefern keine verlässlichen Straßenbreiten oder historischen Fahrgeschwindigkeiten.

| Weg | Fuß | Reittier | Kutsche | Gewicht für die defensivere Variante |
|---|---:|---:|---:|---:|
| Handelsstraße | 5 | 10 | 8 | 0,7 |
| Landstraße | 5 | 8 | 6 | 1,0 |
| Waldweg | 4 | 6 | – | 1,3 |
| Schmaler Pfad | 3,5 | – | – | 1,45 |
| Pass | 3 | 4 | – | 1,6 |
| Wildnis oder geschätzter Landweg | 3 | – | – | 1,5 bzw. 1,25 |
| Stadtweg | 4 | zu Fuß | zu Fuß | 0,35 |

Geschwindigkeiten in km/h. Auf der Landkarte entsprechen 15 Einheiten einem Modellkilometer, auf dem unabhängigen Stadtplan 900. Gerundet wird pro Abschnitt auf fünf Minuten, mindestens zehn auf Straßen, fünf in der Stadt und 15 im freien Gelände. Ein angebrochener Bogen behält seine gebuchten ganzen Minuten.

**AT2-01** · Im Ereignis `time.advanced` stehen bei Unterbrechungen kompakte Referenzen auf Richtung, Straßenindex, Bogenanteile und Minuten. Der Fold stellt `scene.passage` wieder her. Beim Umkehren stehen beide Ausgänge des aktuellen Bogens zur Wahl. Die günstigste zulässige Verbindung vom Halt zum neuen Ziel gewinnt. Ein zweiter Test kehrt nach 87 Minuten um und hält nach weiteren 43 Minuten erneut. Dann sind es 44 Minuten nach Alderwatch, 16 nach Crownheart und 131 nach Matwick. Das Navi schneidet die gleiche Linie an der bezahlten Position ab. Die Animation kann niemals selbst Zeit oder Ankunft buchen.

Atlas-II-Spielstände ohne gespeicherte Abschnitte lassen sich über die frühere Signatur und Gesamtdauer rekonstruieren, solange der Weg gleich geblieben ist. Bei nicht mehr rekonstruierbaren Verbindungen bleibt die Restdauer zum bisherigen Ziel erhalten. Ohne rekonstruierbaren Straßenbogen bleibt eine Richtungsänderung ungenau. Auf Schätzwegen erhält die Umkehr seit der Abschlusskorrektur die bereits bezahlten Minuten. Die ersten 166 Straßenindizes bleiben erhalten. Bei künftigen Änderungen müssen diese Indizes und Endpunkte stabil bleiben oder die Referenzen versioniert werden.

**AT2-02** · Acht weitere gedruckte Verbindungen mit Dungeon-Endpunkten stehen am Ende der Tabelle. Bekannte Tore sind Start oder Ziel, kein Durchgang durch verborgene Räume. Alderwatch → Old Crown Catacombs kostet am Kapellenritt zehn Minuten. Ein kontrollierter Halt nach fünf Minuten lässt fünf bis zum Tor. Die Dungeon-Logik behält Zugangsprüfung, Gruppen, Gebühren, Raumwege, Fallen und Populationen. Für bekannte geografische Tore ohne Anschluss gilt die Geländeschätzung. Fehlt ein belastbarer Anker, bleibt die bestehende Grundzeit.

**AT2-03** · Ohne bekannten Straßenweg nutzt die Schätzung nur die beiden verorteten Enden. Auf die Luftlinie kommen 30 Prozent Umweg und der mittlere Geländefaktor der Enden. Wald, Moor und Seeufer erhalten Faktor 1,2, schwieriges Hochland, Fels, Vulkangelände, Eis, Steilküste oder offenes Wasser 1,45. Sonst gilt 1. Das Modell schätzt benötigte Zeit, es garantiert keine Begehbarkeit und erfindet keine Furt, Fähre oder Linie. In der Startprobe ohne Kenntnis von Raft End oder eines vollständigen Umwegs steigt die Zeit nach Matwick von 175 auf 300 Minuten. Der Ersatzweg enthält weder den verborgenen Zwischenort noch den Straßennamen.

### Welche Route ist spielbar?

Der Planer verwendet Dijkstra über bekannte Anschlüsse. Im Standard zählt die Zeit. Für den Vergleich zählt die Summe aus Abschnittsminuten mal Weggewicht. Die alternative Route kennt keine geheimen Gefahrenwerte und verspricht keine Sicherheit. Bei vollständiger Testkenntnis ergeben sich ab Alderwatch 32 Ziele mit längerer defensiver Variante.

![Routenvergleich im Atlas für Chalkhill](bilder/alternative.jpg)

Die Fußreise nach Chalkhill dauert über den Moortritt 255 Minuten. Die Alternative über Flussdamm und Kornweg braucht 265, eine zulässige Kutschenroute rechnerisch 215. Der Atlas zeigt die zweite Fußroute als Vergleich. Der einzige Reisebutton bucht die Standardroute. Ein verbindlicher Wechsel des Verkehrsmittels oder des Weges bräuchte eine durchgängige Autorisierung in Freitext, Auftrag, Fortsetzung und Replay. Bis dahin bleiben `mode` und `prefer` Rechenoptionen. Der Besitz eines Pferds oder die Verfügbarkeit einer Kutsche werden nicht vorausgesetzt. Es gibt keine neue Wirtschaftsmechanik.

## PULSE auf der Strecke

[Zeitfenster und Gelände](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/56a941f49a7c0a68f29c90df3d66b4555c7a9f47/avereth-engine/src/v4/road_exposure.js) · [PULSE](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/56a941f49a7c0a68f29c90df3d66b4555c7a9f47/avereth-engine/src/v4/pulse.js) · [Buchung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/56a941f49a7c0a68f29c90df3d66b4555c7a9f47/avereth-engine/src/v4/world.js) · [Fachplan und frühere Machbarkeitsproben](../../AVERETH_FACHPLAN_B_WELT_UND_PULSE/README.md)

1. Die bestehende Freigabe einer Reise bleibt zuständig. Kampf, gebundene Bedrohungen, gesperrte Schritte, Zugang und die Reihenfolge der Befehle gelten weiter. Ein wiederholter Weiterreisebefehl überspringt keine neuen Zeitfenster.
2. Für geografisch berechenbare Reisen liegt in jedem 45-Minuten-Block der absoluten Spieluhr ein möglicher Prüfzeitpunkt. Kampagnen-Seed und Block liefern deterministisch Zeitpunkt, Wurf und Auswahl der Art. Gezählt wird nach dem Aufbruch bis einschließlich der gebuchten Endminute. Ein Schnitt exakt am Prüfzeitpunkt zählt ihn nur einmal. Die Zeit vergeht ausschließlich durch die vorhandenen Engine-Ereignisse.
3. Am Prüfzeitpunkt wird der bezahlte Anteil auf den aktuellen Abschnitt und das zugehörige Polygon abgebildet. Die bestehende PULSE-Formel berücksichtigt Tagesphase, regionale Fehlserie und Obergrenze. Wegart und regionales Risiko verschieben die Öffnungschance leicht. Die Verteilung der Ereignisarten berücksichtigt Wegtyp, Gefahr, lokale oder regionale Population und jüngste Ereignisse. Handelsstraßen begünstigen Begegnungen, Waldwege Spuren und enge oder steile Wege Hindernisse.
4. Eine Gefahr oder ein blockierendes Hindernis beendet die Auswertung sofort. Ein einziges `pulse.rolled` hält die Vorschau der Fenster fest. Erst die wirklich gebuchten Reiseminuten aktualisieren die Fehlserie und die Erinnerung. Ein früherer erzählter Halt verbraucht keine späteren Fenster. Bei vorab gebuchten gekoppelten Schritten zählt der bereits gebuchte Anteil. Ein fehlender Bericht lässt keinen Vorschauzustand in den nächsten Zug wandern.
5. Die vorhandene Erzählpipeline bekommt die Hauptentscheidung und höchstens drei vorherige harmlose Momente mit Zeit und Wegtyp. Die weiteren Vorfälle sind erzählerische Hinweise, keine eigenen Inventar-, Kampf- oder Auftragsbuchungen. Die bestehende Grenze einer maßgeblichen Reiseentscheidung pro Nachricht bleibt erhalten. Seit der Abschlusskorrektur werden auch unmittelbar anschließende berechenbare GO-Schritte derselben Nachricht zeitabhängig geprüft. Für unbestimmte Suchwege, ältere Halte und erzwungene Kontrollwürfe bleibt die bisherige Regel verfügbar.
6. Ein besuchter, bekannter offener Lebensraum darf den Halt und eine passende Art liefern. Im Test mit bekanntem Gebiet bei Minute 75 ist das der Flussschleim (`river slime`). Ein gebuchter Bestand hat Vorrang. Bleibt die Gegend unbekannt, nutzt die Gewichtung intern das Gelände und die regionalen Profile. Der Erzähler erhält dafür keine Gebiets- oder Artenliste. Der anonyme Halt nutzt dann das bestehende Reich als groben Bezugsort. Es entsteht kein eigener Ort. Seit der Abschlusskorrektur liefert der erreichte Straßenabschnitt das Land, soweit es in der Kampagne bekannt ist. Die Geometrie im Navi folgt dem gespeicherten Abschnitt.

### Wie häufig öffnet sich ein Fenster?

Je 1.000 deterministische Seeds von 1 bis 1.000, gleiche Ausgangslage mit vollständiger Siedlungskenntnis, unterschiedlich lange Ausschnitte der Kronstraße bis Matwick. Jede Zeile beginnt mit frischer Historie. Ausgewertet wurde bis zum ersten Halt. Mehrere Ereignisse können auch eine harmlose Begegnung vor einem Halt sein.

| Start | Minuten | Mindestens ein Ereignis | Davon mit Halt | Mehrere Ereignisse |
|---|---:|---:|---:|---:|
| 09:00 | 10 | 12 | 2 | 0 |
| 09:00 | 60 | 118 | 26 | 1 |
| 09:00 | 175 | 369 | 94 | 33 |
| 22:00 | 10 | 30 | 13 | 0 |
| 22:00 | 60 | 200 | 70 | 4 |
| 22:00 | 175 | 485 | 211 | 71 |

Die Zahlen messen das Verhalten dieses Ausschnitts. Andere Strecken, Vorgeschichten, Tagesphasen und tatsächlich eingeschobene Pausen können andere Ergebnisse liefern. Das Zerlegen derselben ununterbrochenen Zeit in 400 Ein-Minuten-Stücke lieferte dieselben Kandidaten und Würfe. Sieben Schnitte vor, auf und nach der ersten Begegnung prüften zusätzlich die Ereignisfolge mit gebuchter Historie.

## Langreisen und offene Fragen

Die Vollnetzprobe fand **5.671 von 5.671** ungeordneten Paaren zwischen 107 Siedlungen über gedruckte Verbindungen, davon 4.889 länderübergreifend. Alle Zeiten waren positiv und in beiden Richtungen gleich. Kein Kurvenanschluss lag auseinander. Die Kronstraße des Beispiels berührt sechs Wildnisgebiete.

Netcross → Crowlip ist mit 22 Abschnitten und 1.655 Minuten der längste Standardweg der Probe. Bei kontrolliert ruhiger Reise geht die Uhr von 09:00 Uhr an Tag 1 auf 12:35 Uhr an Tag 2. Der Abgleich versuchte 2.000 Reiseminuten zu melden. Gebucht wurde einmal die Engine-Dauer. Die regulären Regenerationsregeln und Obergrenzen gelten einschließlich der Begleitung. Auf langen Wegen können MP und Ausdauer schon früh voll sein. Ein Auftrag kann zwischen Aufbruch und Ankunft fällig werden. Eine vollständige Questkampagne mit allen Fristen wurde hier nicht nachgespielt.

Für die Sichtung besonders wichtig sind lange Wege ohne Schlaf, das Verhältnis von Straßenvorteil zu sehr weiten Umwegen, die Häufung nächtlicher Unterbrechungen und die grobe Darstellung eines Halts ohne bekanntes Gebiet. Ein bekannter sehr langer Straßenumweg kann zeitlich ungünstiger als die vorherige Schätzung sein. Hunger, Durst, Müdigkeit, Versorgung, zusätzliche Ausdauerkosten, Pflichtpausen und Tageslimits bleiben ausdrücklich außen vor. Spätere Regeln können die bereits getrennten Zeitanteile verwenden.

## Abnahme auf dem Experiment

| Prüfung | Ergebnis |
|---|---|
| [Aktuelle gezielte Prüfungen](Pruefungen.txt) | 104/104 in 14 Dateien. Dazu zählen die neuen Reise- und PULSE-Fälle, Dungeon-Wege, Gruppen am Tor, Reisebegleitung, Regeneration, Anwesenheit, Fold-Schutz und Testprofilzuordnung. |
| [Vollständiges UI-Profil](UI.txt) | 508/508 in 92 Dateien, 186,7 Sekunden. Keine Fehler, Abbrüche oder übersprungenen Fälle. |
| [Isoliertes SillyTavern 1.19.1](Host.json) | 14/14 in Chromium bei 1.550 × 940. Keine unerwarteten Browserfehler, kein Testschlüssel im Browser. Pro Reise genau ein lokaler Erzähleraufruf und ein lokaler Weltabgleich. Keine kostenpflichtigen Modellaufrufe. |
| [Nachmessbare Netz- und Zeitprobe](Messung.mjs) · [Rohwerte](Messung.txt) | 2.111 Halte auf Reisen von Alderwatch zu den übrigen Siedlungen, darunter 2.005 mit zweitem Richtungswechsel. Jeder Rückweg entsprach dem gebuchten Anteil. Hin- und Rückwege wurden dabei über serialisierte Haltestände geprüft. |

Die Prüfgruppen überschneiden sich. Die Zahl der UI-Fälle wird nicht zur Zahl der gezielten Tests addiert. Im ersten UI-Lauf machte eine zu lange Dungeon-Rangzeile einen der 508 Fälle rot. Die Dauer steht jetzt als separates Abzeichen am Ziel. Die ursprüngliche Kompaktheitsprüfung blieb bestehen. Frühere Pauschalwerte für die direkte Toranreise, Rest- und Stadtwege und den ersten geografischen Wahrscheinlichkeitsaufschlag wurden in den betroffenen Tests konkret nachgeführt.

**Historische Referenzabweichung** · Ein Zusatzlauf mit aktiviertem strengem Vergleich in `tests/replay/fold_integrity.test.js` ergab 104/105. Die alte Referenz des reparierten Gildenbretts erwartet unter anderem „eel weirs of the Reed Flats“, die Engine liefert „Thornfell“ mit Atlasadresse `dusk-02`. Auf dem unveränderten Ausgangscommit `ab6611246` ergab derselbe Einzelvergleich denselben Fehler. Der ausgegebene Differenzblock bis zum Stacktrace war identisch. Der heutige Vergleich zwischen repariertem und intaktem Verlauf besteht. Die alte Referenz wurde nicht geändert. Es gab keinen historischen Batchlauf und keine vollständige Produktabnahme.

**Leistung** · Lokale Node-Probe mit 20 Warmläufen und 150 Einzelmessungen pro Funktion. Die PULSE-Probe verwendet den berechneten Weg nach Matwick und volle Siedlungskenntnis. Die übrigen Messungen verwenden `s09_party` mit 28 Orten und 16 Reiseoptionen. Die Werte enthalten weder Bilddekodierung noch Modell- oder Netzwerkzeit.

| Arbeitsschritt | Median in ms | 95. Perzentil in ms |
|---|---:|---:|
| PULSE für einen vorbereiteten Reiseplan | 0,033 | 0,049 |
| Reiseplan nach Crownheart | 0,028 | 0,047 |
| Reiseauswahl | 0,239 | 0,316 |
| Atlasprojektion | 1,132 | 1,740 |
| Nachbargebiete | 0,783 | 0,936 |

Der Host brauchte bei diesem Lauf 445 ms vom Klick auf die Minimap zum lokalen Kartenblatt. Ab dem Senden war der simulierte Pfeil bei der Hinfahrt nach 758 ms sichtbar, bei der Fortsetzung nach 983 ms und beim Umkehren nach 836 ms. Das sind einzelne Beobachtungen einschließlich Browser und Host. Der lokale Erzähler wurde für die Bildprobe angehalten. Die Messungen erlauben keine Aussage zur Antwortzeit externer Modelle.

### Reproduktion

Im Verzeichnis `avereth-engine` auf [56a941f49](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/56a941f49a7c0a68f29c90df3d66b4555c7a9f47) mit Node 24.22.1, vorhandenen UI-Testabhängigkeiten und für den letzten Aufruf dem markierten isolierten ST-Host aus [Atlas II](../atlas-ii/README.md). `BERICHT` bezeichnet den separaten Ordner dieses Berichts aus main.

```bash
node tools/atlas/routes.mjs
git diff --exit-code -- src/v4/routes_data.js
node --input-type=module < "$BERICHT/Messung.mjs"
AVERETH_REPLAY_SCOPE=current node --test --test-concurrency=1 tests/v4/{b278_travel,r277_gate_group,user29_ap3_regen_passive,pulse_269,r281_dungeon_way,r281_travel_leg,travel_mana219,user30_ap1_pulse_presence,patch_run21_habitat_catalog,fix181_pulse_road_stop}.test.js tests/ui/stage_{routes,road_pulse}.test.js tests/replay/fold_integrity.test.js tests/unit/test_profiles.test.js
npm run test:ui
node tools/st_live/stage_atlas2.mjs --atlas-iii
```

### Frühere Integrationshinweise zum ersten Stand

- Basis des Experiments bleibt .298, `6a32b6ca8`. Atlas III setzt [Atlas II](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ab66112465f23bfad965ac9f0eea934becd03a2b) fort. Die [sieben nachfolgenden Entwicklungscommits](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/ab66112465f23bfad965ac9f0eea934becd03a2b...56a941f49a7c0a68f29c90df3d66b4555c7a9f47) betreffen Bogenfortschritt, Wegenetz, PULSE, Restweg am Stadttor, UI und Hosttour, neutrale Halte sowie das kompakte Zeitabzeichen. Keine Änderung der Produktversion.
- [Technische Korrekturen und Quests .300](../../AVERETH_KORREKTURPATCH_300/README.md) auf [8a840f392](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8a840f3921362e692749219562a69604c7b8b783) berühren im gesamten Experiment ebenfalls `guild.js`, `domain.js`, `geography.js` und `world.js`. Bei Atlas III allein überschneiden sich `domain.js` und `world.js`. Bei der Übernahme die eindeutige Ortszuordnung aus AP-01 und den gebuchten Auftragsschritt aus AP-04 zusammen mit Torankunft, Halt und Abgabe prüfen. AP-08-Feldaktionen und AP-11-Populationen samt englischer Ortsbeschreibung beibehalten.
- Der [Kontext- und Modellversuch](../../AVERETH_KONTEXT_MODELLARCHITEKTUR/README.md) enthält auf [33f90869d](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/33f90869ddc0f0d62376f8ed251317e4f2f29ce5) bereits .300. Zusätzlich überschneidet sich `index.js` mit der älteren Bühnenarbeit. Die kompakte PULSE-Zeile mit den optionalen Erzählerverträgen und deren Budget prüfen. Insbesondere müssen die Haltminute und der Ausschluss nachfolgender Schritte in der Erzählung erhalten bleiben.
- Ein dreiseitiger Textvergleich auf Dateiebene ergab bei diesen Ständen keine Konfliktmarker. Es gab keine gemeinsame Laufzeitprüfung der fremden Branches. Vor einer tatsächlichen Übernahme erneut Remote-Stände prüfen, auf aktualisierter Basis Core-, UI- und relevante Replay-Prüfungen sowie die ST-Fahrt wiederholen. Die spätere Versions- und Produktpflege gehört zu diesem Integrationsschritt.

[Prüfsummen für Bericht, Nachweise und Bilder](SHA256SUMS)
