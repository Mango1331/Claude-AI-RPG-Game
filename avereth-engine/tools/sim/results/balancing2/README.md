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

## Etappe 2 – schaltbare Laborregeln

Die Laborregeln sind kleine Haken in der Engine-Kopie *dieses* Laborbranches. A0 bleibt unverändert. Jede Regel ist nur aktiv, wenn eine Variante `rules.json:lab_rules` setzt. Fehlt der Schlüssel, rechnet die Engine exakt wie das Produkt; das ist geprüft: Ein Neulauf von `c1_bridge` und `c2_career` mit den Haken ergab 0 abweichende Zeilen. Definiert sind die Regeln in `tools/sim/configs/balancing2/make.py`.

| Schlüssel | Ort | Wirkung |
|---|---|---|
| `potion_minor` | `src/combat.js` combatSlot | Ein Trank ist eine Nebenaktion, einmal pro Zug im bestehenden Haupt-/Nebenaktionsbudget. |
| `minor_skills` | `src/combat.js` combatSlot | Genannte Fähigkeiten (hier `warrior.guard`) sind Nebenaktionen. |
| `potion_pct {pct, ref}` | `src/v4/items.js` restoreEffect | Ein HP-Trank heilt `pct × maxHP × Menge/ref`. Dieselbe Quelle gilt für Vorschau und Wirkung. |
| `scaling_quad {hp, atk}` | `src/npcgen.js` scaleCreature | Zusätzlicher Term `q·g²`; Stufe 1 bleibt unverändert. |
| `signature_level {template: L}` | `src/engine.js` | Signaturschwelle je NPC-Vorlage. |
| `road_human_levels {land: [lo, hi]}` | `src/npcgen.js` roadHumanWindow; `src/v4/world.js` und Labor-Spawn | Stufenfenster für Straßenbanditen nach PULSE-Land, nur wo der Ort kein eigenes Fenster hat. |

Weitere Varianten sind reine Inhaltswerte: `basic3` (Grundangriff 3 STA) und `groups_early` (Jagdgruppen).

Drei Laborkorrekturen in Etappe 2 ändern Ergebnisse gegenüber dem ersten Etappe-1-Lauf. Die Serien c1–c4 oben sind deshalb mit dem endgültigen Stand neu gelaufen.

- **Gruppenmitglieder haben eigene Vornamen** (`tactics/situation.mjs`).
  - **Vorher:** Alle hießen „Brigand …“. Das Produkt benennt eine Signaturtechnik nach dem Vornamen. Zwei gleichnamige Personen mit gleichem Schritt teilten sich so eine Technik-ID. Bei zwei Heckenmagiern brach der Engine-Reducer ab („skill defined twice“, `src/state.js`). Ursache war das gesammelte Buchen beim Labor-Spawn, kein Produktrandfall; behoben in Etappe 3 (siehe unten).
  - **Folge:** Bandit-Paare verschieben sich deutlich, in `c1_bridge` bei der Heuristik um rund 10 Prozentpunkte Tod.
- **Jagdgruppen nach Produktregel** (`encounter: 'groups'`, `quarry.js` huntGroupSize) als Option. Die Laborquote 1..min(3, Rest) bleibt Standard für die alten Serien.
- **Paarung in `tactical`:** Wo die Engine einen Trank oder einen Guard als Nebenaktion annimmt, kombiniert der Spieler ihn mit seinem Angriff. Über die Legalitätsprüfung ist das unter Produktregeln wirkungslos.

## Etappe 3 – zweite Simulationsrunde: Hebel einzeln und kombiniert

Alle Serien nutzen die korrigierte Politik `tactical` und Produktinhalte .314. Erzeugt werden sie aus einer Quelle: `python3 -I tools/sim/configs/balancing2/make.py`. Innerhalb einer Serie laufen alle Varianten auf denselben Seeds (`pair_ignore: ["variant", …]`). Zwischen Serien sind die Seeds verschieden.

| Serie | Inhalt | Zeilen |
|---|---|---|
| `d1_levers` | Jeder Hebel einzeln und die Kombinationen A/B gegen das Produkt: drei Klassen auf L3/8/12/16, Flächen- und Einzelkit, neun Situationen. | 58 320 |
| `d2_gap` | Stufenabstand −3..+5: einzelner Goblin, Wolf oder Geist um L5/12/18, dazu gleichstufig drei Goblins. Produkt gegen `scale_q3`. | 10 800 |
| `d3_elite` | Normal, Elite und Boss allein, gleichstufig und 3 darunter, L5/12/18, Einzelkit, zwei Tränke, sieben Varianten. Elite- und Bosswerte bleiben unverändert. | 34 020 |
| `d4_warrior` | Krieger mit vier Kits aus seinem Pool (Cleave+Guard, Heavy Slash+Guard, Charge+Guard, Cleave+Charge) gegen Gruppen, Fernkämpfer und magische Gegner, L5/12/18; Magier und Schurke (Flächenkit) als Referenz. Produkt gegen `guard_minor`. | 7 560 |
| `d5_chain` | Fünf Kämpfe gegen zwei Goblins bzw. zwei Wölfe in Folge, ohne Rast, ein Trank, L3/8/14: Was bindet zuerst, und was ändern `basic3` und die Trankhebel? | 2 160 |
| `d6_career` | F→E-Laufbahnen für jeden Hebel und beide Kombinationen. Jagden mit der Gruppenregel des Produkts (`encounter: groups`), jede PULSE-Gefahr wird gekämpft. reload und end, 64 Seeds. | 3 456 |
| `d7_signature` | Ein und zwei Banditen bzw. trainierte Wächter (Signaturkontrolle) auf Stufe des SC, L5/8/9/12: Produkt gegen `sig_bandit` (Signatur für Banditen erst ab L10). | 3 840 |
| `d8_groups_bridge` | Aufbau von d6 auf eigenen Seeds: Laborquote gegen Gruppenregel des Produkts, gepaart. | 768 |

Auswertehilfen, zusätzlich zu Etappe 1:

- `tools/sim/balance2/levers.py`: jede Variante gepaart gegen das Produkt (Tod, Niederlage, diskordante Paare, Runden, Ressourcen; bei Laufbahnen E erreicht, Tod, Tode je Lauf).
- `tools/sim/balance2/window.py`: Auftragsrisiko nach Fensterabstand, wahlweise mit der Stufe bei Versuchsbeginn oder nach dem Versuch.

Eine Laborkorrektur in Etappe 3:

- **Spawn einzeln buchen** (`tactics/situation.mjs`). Das Labor hat die Materialisierung aller Gruppenmitglieder gesammelt und erst danach gebucht. Das Produkt bucht jedes Ereignis sofort (`emit` in `src/engine.js`). Zwei Mitglieder ohne verwendbaren Vornamen mit gleicher Technik bekamen so dieselbe Technik-ID, der Reducer brach ab. Das betraf 2 von 768 Läufen in d8, nur dort. Es ist ein reiner Laborfehler.
- Geprüft: `c1_bridge`, `d6_career` und `d7_signature` sind nach der Korrektur zeilengleich mit dem Lauf davor. In `d8_groups_bridge` haben sich nur die zwei zuvor abgebrochenen Läufe geändert.
