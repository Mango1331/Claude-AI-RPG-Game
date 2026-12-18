# Balancing I · Rohdaten (BAL-I-07)

Ergebnisse der Reihen aus `recherche/AVERETH_BALANCING_I_KAMPFGRUNDLAGEN` auf main, gesichert nach dem GPT-Gegenreview.
Gemessen am Laborstand `9ab0afba` (Reihen b1–b5, b7) bzw. `fd311961`/`9ab0afba` (b4, b6; dieselbe Engine, nur Oberflächen-Commits dazwischen, b2_bandit nach dem Merge identisch nachgemessen).
Produktbasis A0 .314. Nichts wurde nachträglich berechnet oder ergänzt.

Je Reihe (`tools/sim/balance1/export.py`):

| Datei | Inhalt |
|---|---|
| `results.jsonl.gz` | alle Ergebniszeilen, wie der Runner sie schrieb (maßgeblich) |
| `rows.csv.gz` | dieselben Zeilen flach: Identität, Aufbau, Ergebnis |
| `cells.csv` | lesbar: je Variante und Aufbauzelle Nenner `n` und Zählungen (Sieg/Tod/Flucht bzw. E erreicht/dauerhafter Tod) |
| `encounters.csv`, `contracts.csv` | nur Laufbahnen: je Kampf bzw. je Auftragsversuch eine Zeile |
| `meta.json`, `cases.json`, `summary.json`, `perf.json`, `REPORT.md` | Runner-Ausgaben: Content-Hash, Varianten, effektive Fälle, Zusammenfassung, Laufzeit |
| `SHA256SUMS` | Prüfsummen |

Hinweise zu den Nennern:
- `contracts.csv` in b4/b6: `pc_level` ist das Level **nach** dem Auftrag (BAL-I-03); `pc_level_start` fehlt in Runde I.
- `encounters.csv`: Spalte `reverted` = durch Rücksprung verworfener Kampf; Läufe mit `death_policy=reload` zählen Kämpfe auch nach einem Tod weiter. Die Tabellen in 03_RISIKO nutzen nur `reload`-Läufe für Begegnungen, aber beide Todesregeln für Ersttode.
- `variance_once.txt`: Ausgabe von `tools/sim/balance1/variance_once.mjs` (Streuung im Arbeitsspeicher ersetzt; 80 Seeds je Zelle; nicht über den Runner).

Analysehelfer der Tabellen: `tools/sim/balance1/analysis/*.py` (`python3 -I tab.py <results.jsonl> <rowkeys> <colkeys> [death|loss|dl|…]`; gz-Dateien vorher entpacken).
