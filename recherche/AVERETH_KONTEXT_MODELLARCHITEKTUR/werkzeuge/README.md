# Werkzeuge

Die Skripte sind die tatsächlich benutzten Fassungen. Sie enthalten absolute Pfade der Arbeitsumgebung
(Arbeitskopie des Experimentbranches unter `/home/user/cma`, Aufzeichnungen unter
`testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/`, Zwischendaten in einem temporären Verzeichnis); vor
einer Wiederholung anpassen. Kein Skript liest oder enthält einen API-Schlüssel; OpenRouter-Anfragen liefen über
einen authentifizierenden Proxy (`NODE_USE_ENV_PROXY=1`).

## analyse/

| Datei | Zweck |
|---|---|
| `rec.mjs`, `dump.mjs`, `overview.mjs`, `roles.mjs` | Aufzeichnungen lesen, Rollenaufrufe zählen |
| `capture.mjs` | Narrator-Anfrage je Zug mit dem echten Engine-Code und den ST-Einstellungen nachbauen |
| `comp.py`, `comp2.py` | Promptzusammensetzung Narrator bzw. Extractor/Planner (→ `daten/*promptzusammensetzung.txt`) |
| `overlap.py` | 6-Gramm-Überschneidungen zwischen Vertrag, Engine-Block und Verlauf |

## experimente/

| Datei | Zweck |
|---|---|
| `build_turns.mjs`, `steps.mjs` | 112 Züge mit Planner-, Narrator- und Extractor-Anfrage/-Antwort bündeln |
| `select.mjs` | deterministische Auswahl der Situationen (Narrator 12, Extractor 24, Planner 40) |
| `history.mjs`, `check_history.mjs` | Verlauf für 2/4/6 Züge nachbauen; Bytegleichheit bei 4 geprüft (112/112) |
| `contract_stats.mjs` | Ersparnis des situativen Vertrags über alle 112 Anfragen |
| `experiments.mjs` | Definition der Läufe E1–E10 und der Routen |
| `drive.mjs` | Treiber: Budget-Guard, Reservierung, Lauf, Ergebnis-JSONL; `--dry` berechnet nur die Höchstreservierung |
| `probe.mjs` | Reasoning-Verhalten der Referenzroute |
| `verify.mjs` | jede Abrechnung über `/generation` nachprüfen |
| `sig.mjs`, `check_sig.mjs`, `analyze_role.mjs` | Signaturen und Übereinstimmung für Extractor/Planner |
| `analyze_narr.mjs` | Narrator-Messwerte |
| `judge_build.mjs`, `judge_build2.mjs`, `judge_analyze.mjs` | Blindpakete bauen und auswerten |
| `ap04.mjs` | Systemzüge vor erzählten Zügen zählen |
| `sample.mjs` | Stichproben einzelner Anfragen |
| `examples.mjs` | Beispiele für `beispiele/` erzeugen |

Laufzeit-Bausteine (Guard, Runner) liegen im Experimentbranch unter `avereth-engine/tools/cma/` mit Tests in
`avereth-engine/tests/live_runner/cma_guard.test.js`.

## fortsetzung/ (Bericht 07)

| Datei | Zweck |
|---|---|
| `replay300.mjs`, `check300.mjs`, `gear300.mjs` | 108 Extraktionen der II-B-Kampagnen auf .300 nachbauen; `GEAR MARKET`-Stufung prüfen (F2) |
| `narr300.mjs` | Narrator-Engine-Block jedes aufgezeichneten Zugs auf Basis- und Experimentstand (`BASE`/`NEXT`/`ALT`) |
| `sections.mjs`, `rel_overlap.mjs`, `rel_overlap2.mjs`, `pops.mjs`, `npcs.mjs`, `mems.mjs`, `bare.mjs` | Abschnittsgrößen, `RELEVANT`-Zitate, Populationen, Personen, Erinnerungen, Wegbefehle (F2/F4) |
| `f4diff.mjs` | `RELEVANT` vor/nach dem Wegbefehl-Filter (→ `daten/fortsetzung/f4_relevant_vorher_nachher.txt`) |
| `select.mjs` | 30 Extraktionssituationen, geschichtet nach Kampagne und Ereignisart (F3) |
| `f3.mjs` | F3-Treiber: Produktpfad `runExtraction` + `applyExtraction` auf .300 je Route; Budget-Guard, `--dry`, Wiederaufnahme |
| `verify_rest.mjs` | noch vorläufige F3-Abrechnungen über `/generation` bestätigen (Anbieter geprüft) |
| `analyze.mjs` | F3-Mechanik je Route (→ `daten/fortsetzung/f3_mechanik.json`) |
| `packets.mjs`, `judge_analyze.mjs` | F3-Blindpakete bauen und nach Entblindung auswerten |
