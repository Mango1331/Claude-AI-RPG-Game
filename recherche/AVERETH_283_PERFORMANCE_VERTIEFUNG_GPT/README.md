# Belege zur unabhängigen Performanceforschung .283

[Bericht](../AVERETH_283_PERFORMANCE_VERTIEFUNG_GPT.md) · [Primärquellen und Übertragbarkeit](QUELLEN.md). Prüfstand `606540fb841791beb6498a2f0c5109d1f349f640`. Dokumentation und Originale bei Arbeitsbeginn `c542cc1d79a63d727010f0e8d9c3192a50b08d0e`. Die Programme sind Forschungswerkzeuge. Sie verwenden Originalmodule aus einem separaten, temporären Produktexport. Die parallele neue Untersuchung von Claude war keine Quelle dieser ersten vollständigen Bewertung.

## Daten und Aussagebereich

| Datei | Herkunft, Vergleich und Grenzen |
|---|---|
| [user23.json](rohdaten/user23.json) | Physische Rollen, Zeilennummern, Usage, Cache, Fingerprints, Zeitpaare und zwei Sensitivitäten. Der reproduzierbare Parser aus Forschung F liest Request und Response. Echte Leerwerte bleiben leer. `input_digest` und `unique_wire_bodies` beziehen sich auf die Folge von Rollen und Inhaltsstrings, nicht auf den HTTP-Header oder die volle JSON-Hülle. |
| [extractor.json](rohdaten/extractor.json) | 19 einzelne Ausgangspräfixe. Baseline mit physischen Originalantworten, Null-/Whitespace-Variante, Weglassen von `quest.ready` und leere Extraktion bei leeren Erwartungsschlüsseln. `events` umfasst auch Ablehnungen, `book` schließt `delta.rejected` aus. Das technische `extract.applied` wird beim direkten Ereignisvergleich ausgeklammert. Reload/Zustand werden in jedem Arm zusätzlich geprüft. `state_paths` benennt abweichende Felder. M44 ist nur offline abgeschlossen. |
| [praefix_journal.json](rohdaten/praefix_journal.json) | Rollen-/Inhaltspräfix über alle oder zwei aufeinanderfolgende Originalrequests, mit und ohne eine einzelne Permutation. Kein Modelltokenizer. OpenRouter getrennt nach physischen IDs mit Requests, Antworten und späterer Abrechnung für ID 142. Mediane nur für erfolgreiche Antworten, die Latenz dieses Spielerabbruchs ist ausgeklammert. |
| [kampagne500.json](rohdaten/kampagne500.json), [kampagne1000.json](rohdaten/kampagne1000.json) | Zwei frische synthetische Mischkampagnen mit demselben Seed und identischer Regie ab Start. Eingebauter Textbestand, keine persönlichen Chatdaten in ST. Keine zwei unabhängigen Stichproben der Spielwelt. Die Generatorzeit ist keine Spielerlatenz. |
| [host1.json](rohdaten/host1.json) | Echte ST-Eingabe und UI-Freigabe an vier kurzen Zügen. Je vier A/B-Saves bei 45, 151 und 501 Nachrichten. Der rohe erste Lauf enthält einen PageError; im Browserlog zwei HTTP 500. Bytegleiches Speichern und korrekter Reload sind für die gemessenen Writes gesondert bestätigt. |
| [host2.json](rohdaten/host2.json) | Echte Folgezüge nach gesicherter Übernahme der frischen Zustände in ST. Vier normale Züge (frisch/151/501/1.001), je einer. Jede Zeitspur enthält Ressourcenanfang und -ende. Dazu 3/3/3 bzw. bei 1.001 2/2/2 explizite Saves je A/B/C, wechselnde Reihenfolge. A = Produkt, B = gleichwertiger vollständiger Vergleich als Prototyp, C = ursprünglicher Vergleich auf kompakter Historie. Null HTTP-/PageErrors. |
| [host3.json](rohdaten/host3.json), [host4.json](rohdaten/host4.json) | Vier vollständige gepaarte Zugvergleiche A/C bei 501 und 1.001. Zweite Runde mit umgekehrter Reihenfolge. Stimmen vor der Aktion die geladenen Zustände nicht überein, bricht das Programm ab. Nach der Aktion wird der kanonische Inhalt von Zustand, **vollständigen** neuen Ereignissen und Narration gehasht. `same_as_other_form` vergleicht auch die Ereignis-Telemetrie; daher `false` trotz gleichem Zustand. Die zweite Runde vergleicht zusätzlich die Struktur aller Ereignisfelder und benennt die einzelnen Unterschiede. Für A/C sind die Daten einsatzfertig vorgeformt, es wird keine alte Ansicht beim Zurückscrollen rekonstruiert. |
| [anzeigen501.json](rohdaten/anzeigen501.json) | Unveränderte G10-Probe des Fachplans mit .283 erzeugtem .283-Chat. 243 Antworten mit Panel/HUD, jeweils Rendervergleich aus den historischen Folds sowie Montage des sichtbaren Texts aus gespeicherten Bestandteilen. Alle erkannten HUDs `closed`. Es wird keine neue Anzeigenimplementierung erprobt. |
| [persistenzschutz.json](rohdaten/persistenzschutz.json) | Zwölf bereits vorhandene Persistenztests und sechs neue, isolierte Gegenbeispiele je Arm A/B. Im Fall Mutation nach dem Schreiben darf die Festplattenbestätigung der älteren Ausgabe zurückkommen, aber kein aktuelles `saved` gemeldet werden. |
| [lokalprofil.json](rohdaten/lokalprofil.json) | Je Funktion ein Aufwärmlauf und sieben Wiederholungen, monotone Zeit in ms, frischer Node-Prozess. Vorbereitung der Fixtures und Folds für Aufrufargumente außerhalb der jeweiligen Messung. Warmzugriff auf bestehende UI-Projektion, kein Cold-Start-Benchmark. Prüft auch den aktuell gültigen `actionPrefix` nach visueller Kompaktierung. |

## Offline reproduzieren

`D` steht für einen Checkout der Dokumentation auf dem genannten Startcommit, `E` für den Ordner `avereth-engine` aus dem festen Produktcommit, `W` für diesen Belegordner und `O` für ein leeres temporäres Ausgabeverzeichnis. Node 24.22.3 und Python 3.11 oder neuer. Der getrennte Produktexport kann über `git archive` angelegt werden. Die beiden Pythonprogramme verwenden nur Standardbibliothek und den mitgelieferten F-Parser. Eine vollständige Kopie des Logtexts oder der Originalprompts ist für die Veröffentlichung nicht erforderlich.

```bash
python "$W/werkzeuge/originalmessung.py" "$D" "$O/user23.json" "$O/x-antworten.json"
node "$W/werkzeuge/extractor_replay.mjs" "$E" "$D/testrun_10b/user-20261202-141141-283/originals/chat.jsonl" "$O/x-antworten.json" "$O/extractor.json"
python "$W/werkzeuge/praefix_journal.py" "$D" "$O/praefix_journal.json"
node "$W/werkzeuge/persistenzschutz.mjs" "$E" "$O/persistenzschutz.json"
```

`x-antworten.json` ist ein rein lokales Zwischenprodukt. Die Gleichheitsprobe hält `Date.now` innerhalb aller Vergleichsarme fest, weil Modelllaufzeiten hier nicht geschätzt werden sollen. Sie differenziert Arrayreihenfolge und Objektschlüsselreihenfolge. Ein Reload im Offlineversuch ist Serialisierung, Deserialisierung und Neubildung des Folds. Der Hostversuch lädt zusätzlich über ST und den wirklichen Server.

```bash
F="$D/recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge"
G="$D/recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/werkzeuge"
node "$F/kampagnen_regie.mjs" --engine "$E" --profile mixed --seed 283 --messages 500 --checkpoints 45,150,500 --out "$O/kurz"
node "$F/kampagnen_regie.mjs" --engine "$E" --profile mixed --seed 283 --messages 1000 --checkpoints 1000 --out "$O/lang"
C="$O/kurz/mixed_283"
cp "$O/lang/mixed_283/chat_1000.jsonl" "$C/"
node "$W/werkzeuge/lokalprofil.mjs" "$E" "$C" "$O/lokalprofil.json"
node "$G/rekonstruktion_probe.mjs" --engine "$E" --chat "$C/chat_500.jsonl" --every 1 --json "$O/anzeigen501.json"
```

Der Generator speichert an der nächsten vollständigen Zuggrenze. Dateien 150/500/1000 haben hier 151/501/1.001 Nachrichten, 45 hat 45. Keine Abhängigkeit von einem externen API-Endpunkt. [Regie](../AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/kampagnen_regie.mjs) · [G10-Werkzeug](../AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/werkzeuge/rekonstruktion_probe.mjs)

## Host reproduzieren

Getestet mit Linux, AMD EPYC 9V74, tmpfs, ST `82b64a45c34facbc98ff4b9f33c067d3ccab6a17`, Node 24.22.3, Playwright 1.65.2 und Chromium 158.0.8127.0. Der Forschungsstarter erwartet eine vom Produktwerkzeug markierte, **rein synthetische Einzelchat-Sandbox** mit installiertem ST und bereits durch ersten Start erzeugten Standardeinstellungen. `tools/st_live/sandbox.mjs` und `isolated.mjs` zeigen Erzeugung und Initialisierung. Im Versuch ließen sich ST-Abhängigkeiten und Chromium lokal ausführen. `AVERETH_ST_DIR` bezeichnet darin `SillyTavern`, `AVERETH_ST_OUT` muss innerhalb der markierten Wurzel liegen. Playwright muss für Node auflösbar sein, `AVERETH_CHROMIUM_EXECUTABLE` kann den eingesetzten Chromium angeben.

Der Verbraucher führt die Initialisierungsstrecke des per SHA-256 geprüften `tools/st_live/run_c.mjs` aus. Er entfernt deren PULSE-Testzwang, blockiert HTTP im Browser außerhalb Loopback, verwendet die in der Vorlage hinterlegten Dummy-Zugangsdaten, wählt das gelieferte Testpreset und startet einen lokalen Skriptserver. Die beiden freien Ports sind im Produktstarter standardmäßig 8123 und 5001. Jeder Durchlauf nutzt seinen eigenen Ergebnisordner, denselben Seed und eine frische Browserinstanz. Zum Erzeugen des Observers entsteht vorübergehend eine Datei im **temporären** Produktexport, die beim Beenden des Starters entfernt wird. Die Produktbasis und das Laufzeitmodul bleiben identisch. Für die B-Probe wird eine abgeleitete Modulversion nur in den Messprozess geladen.

```bash
AVERETH_ST_OUT="$SANDBOX/out/kurz" node "$W/werkzeuge/st_messung.mjs" "$E" "$C"
AVERETH_GPT_EXTENDED=1 AVERETH_ST_OUT="$SANDBOX/out/groesse" node "$W/werkzeuge/st_messung.mjs" "$E" "$C"
AVERETH_GPT_DISPLAY_COMPARE=1 AVERETH_ST_OUT="$SANDBOX/out/anzeigen1" node "$W/werkzeuge/st_messung.mjs" "$E" "$C"
AVERETH_GPT_DISPLAY_COMPARE=1 AVERETH_GPT_REVERSE=1 AVERETH_ST_OUT="$SANDBOX/out/anzeigen2" node "$W/werkzeuge/st_messung.mjs" "$E" "$C"
```

Die normale Eingabe erfolgt im selben Browser-Task wie der Start der Uhr. `requestAnimationFrame` beobachtet den ersten passenden Frame; das abschließende Warten des Treibers geht nicht in die Messung ein. Die Folgeeingabe ist das früheste beobachtete Zusammenspiel von gültigem Record, freigegebenem Engine-Status, aktivem Sendeknopf und beendeter ST-Generierung. Die Probe bucht dafür keinen künstlichen zweiten Spielerzug. `save_readback_ms` stammt aus dem vorhandenen Weltjob und beginnt erst nach dessen Commit. Zeitintervalle einzelner Ressourcen können sich überschneiden. Mock-Narration läuft ohne Streaming, aktiver Hosttest mit kleinem Test-Ausgabelimit. Die HTTP-/Browserbeobachtung selbst kostet Ressourcen. Rohwerte hängen von Browser, Server, Dateisystem und realen Modellzeiten ab.

Isolierte Speicherproben erhalten je Wiederholung einen unabhängigen Dateinamen und vorbefüllten Plattenzustand. Ein gleichursprünglicher leerer Frame liefert den direkten Fetch zum echten Server für genau einen zu prüfenden Adapter. Zeit endet nach dessen verifiziertem Write. Danach kommt ein zusätzlicher, separat gezählter Audit-GET mit Vergleich der Nachrichten, Metadatenrevision, Status und des erneut gefalteten Zustands. Er gehört nicht zur gemessenen Dauer. `A → B → B → A → A → B → B → A` in Runde 1; wechselnder A/B/C-Plan in Runde 2. B und C wurden nie als additive Einsparungen behandelt.

Die ersten Hostdateien enthalten nur die beim jeweiligen Durchlauf verfügbaren Felder. Der Starter erfasst inzwischen auch HTTP-Fehler und bei gepaarten Zügen die Event-Feldpfade. Laufzeiten sind bei Wiederholung variabel. Gegenstände der Prüfung, physische Archivzahlen und deterministische Vergleiche sind nachprüfbar. Die persönliche Installation, ein Konto, ein kostenpflichtiger Endpoint und die vollständige Produktabnahmesuite sind kein Bestandteil dieser Forschung.
