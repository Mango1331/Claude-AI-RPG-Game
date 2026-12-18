# Balancing III – Rohdaten

Jede Serie liegt in einem eigenen Ordner. Erzeugt ist sie mit `tools/sim/balance1/export.py` aus dem Runner-Ausgabeordner. Reproduzierbar ist sie mit `tools/sim/configs/balancing3/<serie>.json`; die Configs schreibt `make.py`, die Varianten stehen in `variants.py` / `variants.json`.

```
python3 -I tools/sim/configs/balancing3/make.py
node tools/sim/cli.mjs run tools/sim/configs/balancing3/<serie>.json --workers auto --out <dir>
python3 -I tools/sim/balance1/export.py <dir> tools/sim/results/balancing3 <serie>
```

Die Dateien sind dieselben wie in Runde I und II (siehe `../balancing1/README.md`):

| Datei | Inhalt |
|---|---|
| `results.jsonl.gz` | die Quelle; jede Zeile genau so, wie der Runner sie geschrieben hat |
| `rows.csv.gz`, `cells.csv` | Projektionen; bei Laufbahnen zusätzlich `encounters.csv`, `contracts.csv`, `offers.csv` |
| `meta.json` | Werkzeug- und Inhaltsstand, wirksame Config mit Varianten und Seeds |
| `cases.json` | wirksame Fälle |
| `summary.json`, `perf.json`, `REPORT.md` | Zusammenfassung, Laufzeit, Bericht des Runners |
| `SHA256SUMS` | Prüfsummen aller Dateien |

**Nenner:** Jede Zeile ist ein Kampf (`tactics.fight`), eine Kette (`tactics.chain`) oder eine Laufbahn (`adventure.run`). Gepaarte Seeds legt `pair_ignore` der Config fest. Innerhalb einer Serie paaren Zeilen über (Fall, Wiederholung).

**Bericht:** `recherche/AVERETH_BALANCING_III/` auf `main`.

## Serien

| Serie | Inhalt | Zeilen | sha256 (Anfang) von `results.jsonl.gz` |
|---|---|---|---|
| `x1_crit` | Krit-Matrix: K1, Chancen ×0,5/×2, Fläche, Builds, Gegnerkrits, A, A+K1 (d1-Aufbau) | 77 760 | `76e03f212ae3ce07` |
| `x2_ambush` | eigener und gegnerischer Hinterhalt, neun Modi, symmetrische Kontrollen | 161 280 | `c14c18681f1271a5` |
| `x3_targets` | ein Gegner als normal/Elite/Boss, Abstand −3/0, Einzelzielkit | 38 880 | `80dd002c780e2051` |
| `x4_mage` | Magier: Schaden, MP, Fläche, Anfälligkeit, Mixe | 30 240 | `fa1bcbaffba5e430` |
| `x4_mage_chain` | Magier in Ketten aus fünf Kämpfen | 2 160 | `67d0388237a07f95` |
| `x4b_mage_range` | Startabstand SHORT/MEDIUM/LONG, Magierschaden −10/−20/−30 % | 12 960 | `26d59679c7629fd5` |
| `x4c_heavy` | Paarung: schwere Gegner magieresistent / physisch anfällig | 4 320 | `9076fe67a38abb6f` |
| `x5_warrior` | Krieger: Trank als Nebenaktion, Anti-Magie-Werkzeuge, A | 23 760 | `25dd672147b80c50` |
| `x6_guard` | Guard als Haupt-/Nebenaktion, Stärke, STA, mit/ohne Trank als Nebenaktion | 12 600 | `492108dbb79530ee` |
| `x6b_guard_trace` | Guard mit vollständiger Entscheidungsspur (`trace: all`) | 480 | `5bb169bfcd18942b` |
| `x7_potion` | Trank im Kampf: Stärke, relativ, Nebenaktion, 0–3 dabei | 46 080 | `763e584641d2d394` |
| `x7_potion_chain` | Trank über Ketten ohne Rast | 5 400 | `8da3669af0685d46` |
| `x7c_potion_drink` | Ketten mit Trinken zwischen den Kämpfen (`drink_below` 0,5) | 9 720 | `acbfab587758e213` |
| `x8_attr` | Attributverschiebungen ±5/10 aus VIT, Trefferarm | 51 840 | `d6592850ef5dd899` |
| `x9_scaling` | Levelabstand −3…+6 unter Kreaturen- und Spielerkurven | 34 560 | `510772a80c9bad24` |
| `x9b_levelgap` | Hebel Schaden nach Levelabstand ±4/±8 % | 28 800 | `c4bb7c27124d8f74` |
| `x10_groups` | gemischte Gruppen × Eröffnungen × Begleiter | 28 350 | `0908eb282d4e4ec5` |
| `x11_dungeon` | Dungeon-Läufe mit/ohne Rast | 6 480 | `097548ea78c35250` |
| `x11b_dungeon_drink` | Dungeon-Läufe mit Trinken zwischen den Kämpfen | 8 100 | `5745f878aad150d0` |
| `c1_career` | F→L15, Laborersatz/echtes Board × Neuladen/Ende; Produkt, K1, A, A+K1, Magier-Mix (Neulauf nach `4f1ba5d1`) | 6 912 | `c7bf7552bd48e344` |
| `c2_economy` | Trankpreis, -stärke und Vorrat in Laufbahnen | 5 760 | `de253e5bd5141268` |
| `c2b_economy_drink` | wie c2, Trinken statt Rasten am Jagdort (`risk.drinkBelow` 0,5) | 2 688 | `df053883495d5b73` |
| `c3_risk` | Risikostrategien und Begleiter, Neuladen/Ende | 4 608 | `c88ee5fe9a3a4375` |
| `c4_erank` | weiter bis L22 (E) | 1 152 | `4817e859b03325b5` |
| `c4m_erank_master` | Kontrolle mit Meistermarkt | 192 | `108ded1ab3000de8` |

## Neue Felder

**Kämpfe:**
- `strikes`: seine und die gegnerischen Schläge.
  - `n`, `miss`, `crit`, `crit_ambush`, `capable`, `sum`, `max`, `max_action`, `area_n`, `area_crit`;
  - bei ihm zusätzlich `hits` (jeder Treffer);
  - `kills`: [Runde, seine Schläge auf das Ziel, One-Shot, Krit].
- `acts`: ausgeführte Aktionen mit Fertigkeits-IDs.

**Ketten:**
- `sequence`: Situationsfolge.
- `drinks_between`: zwischen den Kämpfen getrunken.

**Laufbahnen:**
- `encounters[i][8]`: im Kampf getrunkene Tränke.
- `buys`: [Art, Preis, Level, Minute].
- `unmet`: unerfüllte Kaufwünsche.
- `potions_between`: am Jagdort zwischen Kämpfen getrunken.

## Hinweise

- **c1 Erstlauf:** Er scheiterte in 913 Läufen an einem Fehler des Passivfilters der Krit-Regel (Passive als Liste statt als Objekt). Der Fehler ist in `4f1ba5d1` korrigiert. Hier liegt nur der vollständige Neulauf.
- **x1, x2 Erstlauf:** Er lief ohne Feuerlanze als Kritquelle (x1) bzw. mit symmetrischen Hinterhaltsvarianten (x2). Hier liegen nur die Neuläufe.
- **Annahmen:**
  - Krit- und Trefferwürfe nutzen einen gesalzenen Parallelstrom.
  - Ausrüstungs- und Passiveffekte sind über Filter nachgebildet.
  - Der Laborkäufer nutzt den einfachen Markt (außer c4m).
  - Tränke zwischen Kämpfen nur mit der Laborregel.
  - Siehe `recherche/AVERETH_BALANCING_III/06_CODEX_KATALOG.md` §7.

Auswertehilfen unter `tools/sim/balance3/`:
- `fights.py`: Kämpfe nach Gruppen, gepaart gegen eine Referenz.
- `careers.py`: Laufbahnen; Risiko, Zeit, Wirtschaft.
- `outlook.mjs`: Rechenmodell D/C.
