# Avereth · GD3 und unabhängige Gegenproben

Lokales Forschungslabor auf [A0 .326](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91). Kein Produktmodul importiert diese Dateien. [Auftrag und Berichte auf main](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/main/recherche/AVERETH_GAME_DESIGN_EXPERIMENT). Das Verzeichnis darüber bewahrt auch die ursprünglichen GD1-Skripte mit deren damaligen, teils rechnergebundenen Pfaden. Die nachgeholten drei GD1-Prüfungen liegen separat unter `../verify/`.

## Alles reproduzieren

Zwei getrennte Checkouts. In diesem Checkout im Verzeichnis `avereth-engine` arbeiten, zur Dokumentation auf main den absoluten Pfad angeben. Der Lauf liest dort die originalen U37-Protokolle und vergleicht auch die Auswertung `GD3_PAARE.tsv`. Getestet mit Node **24.22.1** unter Linux. Eine abweichende Node-Version kann Metadaten oder Kompression ändern.

```sh
unset OPENROUTER_API_KEY AVERETH_LLM_KEY AVERETH_LIVE_API_KEY
node tools/gd/bench/verify.mjs /pfad/zum/main-checkout
```

Der Runner legt unter `tools/gd` einen leeren temporären Ordner auf derselben Ebene wie `bench` an. Er kopiert nur die Versuchsskripte, startet je Versuch einen eigenen lokalen Node-Prozess und vergleicht das Ergebnis byteweise mit den gesicherten Dateien. Er entfernt am Ende nur seinen eigenen temporären Ordner. Die Archivdateien werden nicht überschrieben. Die Einzelbefehle der Berichte schreiben hingegen häufig direkt neben ihr Skript.

Für einen Teiltest hinter dem Pfad einzelne Großbuchstaben ergänzen, etwa `B` oder `C E`. Nur im vollständigen Lauf wird auch die TSV-Datei verglichen. B enthält den durchgehenden Versuch mit der Gilde, E den Brettversuch. Für die reine Neuberechnung der Vergleichstabelle aus vorhandenen Messungen genügt `node tools/gd/bench/compare.mjs` mit Ausgabe auf stdout.

| Einstieg | Hauptdaten | Frage |
|---|---|---|
| A · `combat/controls.mjs`, `experiment.mjs`, `summary.mjs`, `mirror.mjs`, `windows.mjs` in dieser Reihenfolge | `pairs.json`, `summary.json`, `mirror.json`, `windows.json` | Ändert der Abstand nach der Warnung die beste Antwort? |
| B · `hunt/run.mjs`, `revisit.mjs` mit und ohne `--v2`, `chain.mjs`, `session.mjs` | `rows.jsonl`, `summary.json`, `v2.json`, `v3.json`, `chain.json`, `session.json` | Folgen, rasten, verkaufen oder erst später wiederkehren? |
| C · `craft/run.mjs`, `checks.mjs`, `stats.mjs` | `paired.csv`, `checks.json`, `summary.csv` | Lohnt sich das gewählte Stück gegenüber dem Regal? |
| D · `growth/run.mjs`, `checks.mjs`, `u37.mjs`, `career/run.mjs` | u. a. `growth/results.json.gz`, `career/results.json` | Welche Technik entsteht nach einem Stilwechsel? |
| E · `guild/pool.mjs`, `run.mjs`, `repeat.mjs` | `pool.json`, `results.json`, `repeat.json` | Wann entsteht eine zweite Lösung, was bezahlt die Halle? |
| GD4 · `audit_ad/`, `audit_b/`, `audit_ce/` | Rohwerte im jeweiligen Ordner | Andere Seeds, Distanzen, Gegner, Reihenfolgen, Angebotsschutz und tatsächliche Auswahlhäufigkeit |

`guild/loader.mjs` testet zwei Änderungen an der Brettveröffentlichung im Modulspeicher. `hunt/stable.mjs` bindet bei gezeichneten Tieren die zwei Beuteziehungen im Speicher an die Tieridentität. Beide brechen bei unerwartetem Quelltext ab. Erst den jeweiligen Hook, dann dynamisch die Engine importieren. Die kontrollierten Kämpfe setzen einen bestimmten Angriffsbeginn voraus. Die gezielten freien Suchen setzen eine positive Weltantwort voraus. Reisezeiten und Erholungen bilden keine vollständige Gefahrenverteilung ab. Mit diesen Versuchen weder ein automatisches Spielergebnis im Client noch die Häufigkeit im freien Spiel versprechen.
