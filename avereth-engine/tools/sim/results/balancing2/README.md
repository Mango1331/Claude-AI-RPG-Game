# Balancing II – Rohdaten

Jede Serie liegt in einem eigenen Ordner. Sie ist mit `tools/sim/balance1/export.py` aus dem Runner-Ausgabeordner erzeugt und mit `tools/sim/configs/balancing2/<serie>.json` reproduzierbar:

```
node tools/sim/cli.mjs run tools/sim/configs/balancing2/<serie>.json --workers auto --out <dir>
python3 -I tools/sim/balance1/export.py <dir> tools/sim/results/balancing2 <serie>
```

Die Dateien sind dieselben wie in Runde I (siehe `../balancing1/README.md`):

- `results.jsonl.gz`: die Quelle; jede Zeile genau so, wie der Runner sie geschrieben hat.
- `rows.csv.gz`, `cells.csv`, bei Laufbahnen zusätzlich `encounters.csv`, `contracts.csv` und `offers.csv`.
- `meta.json` (Werkzeug- und Inhaltsstand), `cases.json` (wirksame Fälle), `summary.json`, `perf.json`, `REPORT.md`.
- `SHA256SUMS`.

Nenner: Jede Zeile ist ein Kampf (`tactics.fight`) beziehungsweise eine Laufbahn (`adventure.run`). Gepaarte Seeds sind über `pair_ignore` der Config festgelegt.

## Etappe 1 – korrigierter Simulator auf dem unveränderten Produkt (.314)

| Serie | Inhalt | Zeilen |
|---|---|---|
| `c1_bridge` | Brücke: alte Heuristik gegen die korrigierte Politik `tactical` (BAL-I-01/02), gleiche Seeds. Krieger, Magier und Schurke auf L3/8/12/16, je mit Flächen- und Einzelkit, gegen acht Kampfsituationen. | 15 360 |
| `c2_career` | F→E-Laufbahnen (BAL-I-02/03/04): Heuristik gegen `tactical`, `danger_choice` fight gegen judge, nur Jagden gegen Jagd+Fang+Treiben, reload gegen end. | 1 152 |
| `c3_attr` | Budgetgleiche Attributverschiebungen um 5 Punkte (BAL-I-05) auf L8/12 gegen sieben einfache bis grenzwertige Situationen. | 11 760 |
| `c4_erank` | E-Kontrollen (BAL-I-06) auf L15/18 gegen sechs Situationen: Starterzustand R1, + Evolution, + Laufbahnausrüstung, + Proficiency 2, Evolution mit E-Ausrüstung. | 7 200 |

Neue Felder in den Zeilen:

- **Kämpfe:** `foes_before_pc`, die Zahl der Akteure vor dem SC in der ersten vollen Runde.
- **Laufbahnen (`contract_log`):**
  - `pc_level_accepted` und `pc_level_start`: Stufe bei Annahme und bei Versuchsbeginn. `pc_level` bleibt wie bisher die Stufe *nach* dem Versuch.
  - `retry`, `avoided` (ausgewichene PULSE-Gefahren), `lab_level` (Stufe eines Ersatzauftrags vom Laborbrett).
- **Laufbahnen (Zeile):** `board.offers` (jedes gesehene Angebot mit Fenster und Stufe beim ersten Sehen), `skills_end` mit Proficiency, `gear_end`.

Auswertehilfen liegen unter `tools/sim/balance2/`:

- `career.py`: Laufbahnzellen.
- `attr.py`: gepaarte Attributverschiebungen.
- `cases.py`: Tabelle nach Teilen der Fall-ID.

Hinzu kommt `tools/sim/balance1/analysis/md.py`, eine Tabelle nach Spec-Schlüsseln (`pol` = Politik).
