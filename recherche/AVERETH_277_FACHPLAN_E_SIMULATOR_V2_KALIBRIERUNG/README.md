# Simulator V2 und produktnahe E-Kalibrierung auf .277 · Belegordner

**30.11.2026 · Claude.** Hauptbericht: [AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md](../AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md). Kalibrierbasis: .277-Produkt `cd5a9536642524b8cb8e47140aae1e6258445928`, Prüfwerkzeug-HEAD `27bd6846c8f2d901b9a35c1a7540af19e992fba7` (Produkt identisch). Gegenproben zusätzlich gegen .276 `d2a4ba580d5c4f5113994746bf5f48b801e61443`. Alle Stände nur gelesen, isolierte Worktrees. Keine Produktänderung, keine Providerrequests, keine Änderung an Kanon, Register oder Roadmap. Alle Zahlen sind experimentell und keine Produktwerte.

Die alten Simulatoren, Skripte und Rohdaten bleiben unverändert: [Forschung E](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/README.md) · [Fachplan E (V1)](../AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/README.md). Der Zerlegungslauf importiert den V1-Simulator von dort, ohne ihn zu verändern.

| Datei | Inhalt |
|---|---|
| [sim/simv2lib.mjs](sim/simv2lib.mjs) | Simulator V2: Kampagne, Charakter, Begleiter, Begegnungen und jede Spieleraktion über Produktfunktionen (`playerTurn`, `applyWorld`, `materialise`, `endEncounterEvents` …); Etagenablauf, Rast-Unterbrechung, Zeit und Spielerentscheidung als dokumentierte Simulation |
| [sim/strategies.mjs](sim/strategies.mjs) | Spielerstrategien: V1-Profile V/A/AT/AN sowie Klassenstrategien K (Warrior, Mage, Rogue) mit Ablationsschaltern; Entscheidungen nur aus HUD-Informationen |
| [sim/floors_v2.json](sim/floors_v2.json) | neue Etagenkandidaten (Wolfsklamm, Goblinfeste K2, Gruft K2), Spannenprofile F_L/F_K/F_H/E_L/E_K/E_H, Varianten |
| [sim/runner.mjs](sim/runner.mjs) | Etagen- und Variantenaufbau, Zellenläufer mit gepaarten Slotziehungen, Aggregation (Wilson-95 %-Intervall, Mittel, SD, Quantile) |
| [sim/run_checks.mjs](sim/run_checks.mjs) | Gegenproben GPT-E-01–05 (.277 gegen .276), darunter Begleiter bei Warten, Tod und Flucht |
| [sim/run_compare.mjs](sim/run_compare.mjs) | Experiment Z: Zerlegung V1 → V2 (Produktpfade, PP, Strategie, Etagen) |
| [sim/run_calib.mjs](sim/run_calib.mjs) | Experiment C: Kalibrierung F/E solo, Gruppen, Varianten, Profilband, Oberkante KP, Grenzproben (F_HH, E_HH, Kette), Rückzug (KR) |
| [sim/run_ablation.mjs](sim/run_ablation.mjs) | Experiment K-Ablation: Beitrag der einzelnen Bausteine der Klassenstrategie |
| [sim/analyze_v2.py](sim/analyze_v2.py) | erzeugt [daten/TABELLEN_V2.md](daten/TABELLEN_V2.md) |
| [daten/](daten/) | Rohdaten (`checks_v2.json`, `compare_v1_r277.json`, `compare_v2_r277.json`, `calib_*_r277.json` mit den Teilen F_solo, F_prof, KP, edge, retreat, F_var, F_dev, F_party, E_solo, E_var, E_party, `ablation_r277.json`) und Tabellen |

## Reproduktion

Isolierte Produktstände:

```bash
git worktree add --detach /tmp/v2_277 cd5a9536642524b8cb8e47140aae1e6258445928
```

```bash
git worktree add --detach /tmp/v2_276 d2a4ba580d5c4f5113994746bf5f48b801e61443
```

Gegenproben (Sekunden), Zerlegung (~1 + ~12 min), Kalibrierung (Teile parallel startbar, zusammen ~25 min), Ablation (~6 min), Tabellen:

```bash
cd recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim && node run_checks.mjs /tmp/v2_277/avereth-engine /tmp/v2_276/avereth-engine ../daten && node run_compare.mjs /tmp/v2_277/avereth-engine ../daten r277 v1 60 40 && node run_compare.mjs /tmp/v2_277/avereth-engine ../daten r277 v2 60 40
```

```bash
cd recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim && for p in F_solo F_prof KP edge retreat F_var F_dev F_party E_solo E_var E_party; do node run_calib.mjs /tmp/v2_277/avereth-engine ../daten r277 $p; done && node run_ablation.mjs /tmp/v2_277/avereth-engine ../daten r277 30 && python3 -I analyze_v2.py ../daten
```

Node ≥ 22, Python 3. Alle Zufallsquellen sind Kampagnenseeds (Würfel des Produkts) oder deterministische Hashes (Slotziehung, Rastfenster); gleiche Eingaben ergeben gleiche Dateien bis auf die Laufzeitangabe `ms`.

## Späterer Zielstand

Jedes Skript nimmt den Produktcheckout als Argument. Ein Lauf gegen .278 oder einen anderen Stand ist möglich; verbindliche Kalibrierbasis ist nur ein technisch abgenommener Stand. Benötigt werden die Produktfunktionen `playerTurn`, `applyWorld` (mit `bands`), `materialise`, `recoveryEvents`, `restoreOf/restoreEffect`, `questXp/splitPool/awardXp` und die Harness-Werkzeuge `tools/sim/combat.mjs` und `tools/sim/balance/engine.mjs`.
