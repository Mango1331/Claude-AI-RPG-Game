# Technische Belege zu U41

[Analyse](../CODEX_GEGENREVIEW_336.md) · [Umsetzung und Bildschirmbilder](../KORREKTUR_336.md) · [Archiv](../originale/MANIFEST.json)

## Zuordnung

| Datei | Inhalt |
|---|---|
| [zustand.jsonl](zustand.jsonl) | M0–65 in Originalreihenfolge. Jede Zeile enthält Zustand nach der Nachricht, Eventtypen, Szene, Uhrzeit in Spielminuten, Ressourcen und SHA-256 des gefalteten Zustands. Hash über die JSON-Ausgabe der Engine. Die Datei enthält die historische Buchung einschließlich der Fehlzustände. |
| [ref-replay.json](ref-replay.json) und [fix-replay.json](fix-replay.json) | Dieselbe historische Vorgeschichte je Antwort. `delta` nennt die abweichenden obersten Zustandsfelder. `errors` enthält abgewiesene Extractor-Zeilen, auch regelkonforme Ablehnungen. |
| [ref-proben.txt](ref-proben.txt) und [fix-proben.txt](fix-proben.txt) | Gezielte abweichende Kreaturenberichte und anschließend durchgehende Verarbeitung von M42, M43, M45 und M46. Die Eingaben wurden auf den neu berechneten Präfix gebunden. Die Textausgabe beschränkt lange Memory-Events auf einen Auszug. |
| [kontext.txt](kontext.txt) | Auszüge aus den neu berechneten Kontexten. Das tatsächlich gesendete lokale N65 enthält die Zeile über den einzigen Boss, siehe `roster` im Bühnenprotokoll. |
| [profile.tsv](profile.tsv) und [host.tsv](host.tsv) | N und X in ms, TTFT nur wenn vorhanden, geschätzter Kontext, Antwortlänge, X-Prompttokens aus Telemetrie. Bei M65 bedeutet der Wert 0 in der Spalte x_prompt fehlende Usage. Diese Spalte misst keine Erfahrungspunkte. ST-Fenster aus dem Chat und Differenz zum N-Timer in ms. |
| [calls.tsv](calls.tsv) | Aufrufnummer ab 1, Nachrichtenindex ab 0. Vollständige Inhaltslänge in UTF-16 ohne JSON-Hülle. Tokenzahlen nur bei vorhandener Usage. Dubletten zählen identische Inhaltsblöcke über 90 Zeichen. Hash über Rollen und dekodierte Nachrichteninhalte als JSON. |
| [read.jsonl](read.jsonl) und [controls.json](controls.json) | Speicherabfragen über zwei Stände und 429-Kontrolle auf .336. Zwei getrennte Instanzen mit gemeinsamem Speicher. |
| [335](335/run.json), [boss](boss/run.json), [lokal](lokal/run.json), [tor](tor/run.json), [eingabe](eingabe/run.json) | Build, Hash des entpackten Originalchats, Browser, Schritte, lokale HTTP-Aufrufe, Status und Folds. `ms` ist der Ankunftszeitpunkt am Simulator in Unix-Millisekunden. `size` bezeichnet die Länge des Requeststrings. Ein vorangestelltes Ausrufezeichen in den Kontrollen der einzelnen Bilder markiert ein deaktiviertes Element. |
| [Gezielte Tests](focused.log), [Release](release.log), [ST](st.json), [Zeiten](accept.log), [Register](check-register.log), [Paket](install.json) | Abschlussbelege. Der ST-Bericht ersetzt den lokalen Sandboxpfad durch einen Platzhalter. |

Ungefährer Zeitraum vom ersten Bühnenbild bis zum Ende der Probe, aus den lokalen Dateizeiten vor dem Kopieren ermittelt. Auf .335 etwa 25 s, für die beiden .336-Bosswege 114 s und 56 s, für das Tor 72 s und für die separate Eingabe 20 s. Diese Werte enthalten Bedienung, Bilder, Wartebedingungen und teils Reload. Sie messen keine Anbieterleistung.

## Reproduktion ohne externe Modellverbindung

Zwei saubere Checkouts verwenden. `E335` und `E` bezeichnen die absoluten Pfade zu den jeweiligen Verzeichnissen `avereth-engine` bei 567ebaa7 und f5e9b49c. `O` bezeichnet den absoluten U41-Ordner auf main mit benachbartem U40-Archiv. In einer leeren Arbeitskopie der [Werkzeuge](werkzeuge/) ausführen, da temporär Originaltexte und Zustandskopien entstehen. Keinen temporären Rohdatenordner veröffentlichen.

```bash
export E E335 O
unset OPENROUTER_API_KEY PASS_PAID
python3 log.py
python3 perf.py
E="$E335" node audit.mjs ref
E="$E335" node challenge.mjs ref
node audit.mjs fix
node challenge.mjs fix
node brief.mjs
E="$E335" node read.mjs
node read.mjs
node controls.mjs
```

Für die Browserproben `AVERETH_ST_DIR` auf das saubere, festgelegte SillyTavern 1.19.1 in einer vorbereiteten isolierten Testinstallation setzen. Der Projekttreiber legt getrennte temporäre Profile mit lokaler Verbindung an. Die Skripte füttern das Antwortende ausschließlich über 127.0.0.1. Die Ausgabenamen steuern die jeweilige Variante.

```bash
export AVERETH_ST_DIR
E="$E335" node pre.mjs old
node boss.mjs boss2
node boss.mjs localFinal
node gate.mjs gateFinal
node unbound.mjs input1
```

Die archivierte separate Eingabeprobe lief vor der letzten Kontextänderung bei 51afa8be. `boss.mjs` enthält auch den beim lokalen Durchgang ergänzten Vergleich des historischen Kontexts. In beiden Durchgängen wurde der Unterschied zusätzlich aus den gespeicherten Zuständen geprüft. Die Skripte enthalten keinen produktiven Endpunkt. Für die Paketprüfung aus dem sauberen Produktverzeichnis `python3 /pfad/zu/pack.py /zielordner` ausführen.

Die gezielte Auswahl vor der Abschlussabnahme umfasste `tests/unit/contracts.test.js` sowie in `tests/v4` die Tests `arch4_snapping`, `living_world`, `action_input`, `action_request_control`, `action_persistence`, `r281_dungeon_lifecycle` und `wild_dungeons`. Danach liefen nacheinander `npm run test:release` und `npm run --silent smoke:st:isolated`.
