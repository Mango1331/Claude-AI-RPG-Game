# Frontier II · Reproduktion

## Drei Stände mit verschiedenen Aufgaben

* [386d95cb0](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/386d95cb0c2079be7e0b89f6032cd8efddfa7bde/avereth-engine/tools/sim/f2) fixiert den Produktentwurf, `final.json`, die festen Gebiete und die geplanten V-Fälle. Den tatsächlichen Produktbaum, Übernahmepatch und das ZIP erzeugt [die separate Abnahme](ABNAHME.md) gegen A0 .314.
* [7663d93bc](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2) enthält alle Rohdaten. Je Reihe belegt `plan.json.gz` den zur Ausführung benutzten Commit. `cases.json.gz` enthält die Fälle, `results.jsonl.gz` die Zeilen mit Seeds und Inhaltskennung, `perf.json.gz` die gemessene Runnerzeit. `SHA256SUMS` prüft die komprimierten Bytes. Die Berichte im Archiv sind unmittelbare Runnerausgaben.
* [b0d313427](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/b0d313427f8db33b6171e3ee629811f0e1987e3c/avereth-engine/tools/sim/f2) enthält zusätzlich die unabhängige Prüfung der Fingerabdrücke anhand der Git-Objekte. Zwischen Einfrieren und Archivschluss gibt es keine Änderung an `src/`, `content/`, `f2/final.json`, `f2/export.py`, `f2/pack.py` oder den Produktübertragungen unter `f2/product/`. In der Versuchsdefinition kommt nur die Kontrollreihe R_ward dazu. Die [Fehlerkorrekturen der Reise- und Kampfsimulation](ABNAHME.md) sind getrennt nachgewiesen.

## Auswerten ohne erneute Simulation

Vom Stamm des Experimentalstands `b0d313427` mit lokaler Historie unter Linux. Die Python-Auswerter benötigen die Standardbibliothek und eingeschaltete Assertions. Der Stand der Auswertung ist durch den Commit fixiert. Der ursprüngliche Fingerabdruck des Simulators bildet nur die dort erfassten MJS-, Markdown- und JSON-Dateien ab. Die Prüfung umfasst 43 Archivpläne aus 14 unterschiedlichen Quellständen einschließlich der drei unvollständigen Reihen. Sämtliche Engine-, Inhalts- und Werkzeugfingerabdrücke stimmen mit dem jeweiligen Git-Bestand überein.

```sh
set -eu
python3 -B avereth-engine/tools/sim/f2/verify_sources.py
cd avereth-engine/tools/sim
out=$(mktemp -d)
python3 -B f2/index.py 7663d93bc48f428dc4e7bb12106b6f0ae993035a > "$out/ARCHIV.md"
python3 -B f2/repairs.py > "$out/V-repairs.md"
python3 -B f2/paths.py V_regular V_cautious V_risk V_study V_party V_novice V_reserve V_choices > "$out/V-tabellen.md"
python3 -B f2/late.py V_regular V_cautious V_risk V_study V_party > "$out/V-spaet.md"
python3 -B f2/evolution.py V_regular V_cautious V_risk V_study V_party V_novice > "$out/V-entwicklung.md"
python3 -B f2/choices.py > "$out/V-entscheidungen.md"
python3 -B f2/purse.py V_regular V_cautious V_risk V_study V_party V_novice V_reserve V_choices > "$out/kassen.json"
python3 -B f2/motives.py V_choices --by case --show n,learnF,rareFirst,rareFE,rareFELocal,active,local,duplicate,L50
```

[Einzelkämpfe](F2-Vkampf.md), [Räume und Aufgaben](F2-Vwege.md), [Passive](F2-Vpassiv.md), [Kaufpfade](F2-Vmarkt.md) und [erworbene Builds](F2-invest.md) enthalten die zugehörigen Detailabfragen. Für das getrennte Verzeichnis `incomplete` vergleicht `repairs.py` alle Paarungen und Ergebniszeilen mit dem korrigierten Lauf. Die sechs hier erzeugten Markdown-Dateien wurden noch einmal aus den Archiven erstellt und stimmen bytegenau mit den Berichtstabellen überein. Die Summen im [Verzeichnis](ARCHIV.md) sind ausschließlich die 40 vollständigen Serien. 6.175,301 Sekunden plus 320,725 Sekunden für die drei Erstversuche ergeben 6.496,026 Sekunden gemessenen Runneraufwand. Vorproben, gezielte Gegenproben, Auswertungen, Tests und andere Arbeit zählen separat. Eine isolierte Zeitmessung der Modellarbeit liegt nicht vor.

## Eine Reihe unabhängig wiederholen

In einer frischen lokalen Kopie auf dem in der Spalte **Quelle** verlinkten Commit ausführen, mit Node 24.22.1. Die historischen Commitstände enthalten jeweils die zugehörige Politik. Als Beispiel eignet sich die Serie V_roles am eingefrorenen Stand. Der Runner prüft auf unveränderten Quellbestand und verweigert ein schon vorhandenes Ziel. Ein wiederholter Lauf schreibt ausschließlich im dafür vorgesehenen Versuchsverzeichnis der Kopie.

```sh
cd avereth-engine/tools/sim
node f2/run.mjs V_roles
(cd results/f2/V_roles && sha256sum -c SHA256SUMS)
```

Die Ergebnisse lassen sich nach Fall, Variante und Wiederholung mit den [archivierten Zeilen](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_roles) abgleichen. Zeiten, Host- und Laufmetadaten hängen von der jeweiligen Ausführung ab. Die Paarung verbindet gleiche Startseeds. Nach zusätzlichen Würfen dürfen sich die späteren Verläufe unterscheiden. Die vier Überschneidungen zwischen Reihen im Archivverzeichnis sind geplante Brücken zwischen Kontrollläufen, Sets oder Gruppenprofilen. Der innerhalb einer solchen Brücke wiederverwendete Start ist keine neue unabhängige Beobachtung.
