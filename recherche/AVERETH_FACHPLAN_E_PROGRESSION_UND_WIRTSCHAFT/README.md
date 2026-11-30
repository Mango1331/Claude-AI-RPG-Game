# Fachplan E · Belegordner (Simulator, Rohdaten, Tabellen)

**30.11.2026 · Claude.** Hauptdokument: [AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md](../AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md). Produktstand `d2a4ba580d5c4f5113994746bf5f48b801e61443` (4.3.0-c.6.6.276) als Simulationsbasis, `.277`-Kopf `27bd6846` nur für eine markierte Vorprobe; beide nur gelesen. Keine Produktänderung, keine Providerrequests, keine Änderung an Kanon, Roadmap oder zentralem Register. Alle Zahlen sind experimentell ([X]) und keine Produktwerte.

| Datei | Inhalt |
|---|---|
| [sim/simplanlib.mjs](sim/simplanlib.mjs) | Expeditionssimulator; Kampfkern unverändert aus Forschung E (`sim276lib.mjs`), ergänzt um Proficiency-Wachstum während der Expedition, Hinterhalt als Heimlichkeitsprobe, Band je Gegnergruppe, gemischte Begegnungen/Gefolge (`planFrom`), Tränke außerhalb des Kampfes (`drinkBetween`) und Spielerprofile (`potionAt`, `defensive`) |
| [sim/beispieletagen.json](sim/beispieletagen.json) | drei Beispieletagen (Tierbau, Goblinfeste, Gruft) in der vorgeschlagenen Etagenstruktur, Spannenprofile F_K/F_H/E_K/E_H |
| [sim/run_grid.mjs](sim/run_grid.mjs) | Experiment K: Kalibrierraster (Spannen × Gruppengröße × Gefolge; Solo V/A offen und mit Hinterhalt; Gruppe 3/4) |
| [sim/run_plan.mjs](sim/run_plan.mjs) | Kandidatenmatrix P1 (oberes F), P2 (oberes E), Referenz Glimmerdeep F1, mit den Spielerprofilen V, A, A+T, A+N; Teilmenge `vorprobe` für den .277-Kopf |
| [sim/analyze_plan.py](sim/analyze_plan.py) | erzeugt [daten/TABELLEN_FACHPLAN_E.md](daten/TABELLEN_FACHPLAN_E.md) |
| [daten/](daten/) | Rohdaten `grid_F_r276.json`, `grid_E_r276.json`, `plan_r276.json`, `plan_r277.json` und alle Tabellen |

## Reproduktion

Isolierte Produktstände (außerhalb des Repositorys oder als Worktree):

```bash
git worktree add --detach /tmp/e276 d2a4ba580d5c4f5113994746bf5f48b801e61443
```

```bash
git worktree add --detach /tmp/e277 27bd6846
```

Raster K (F ~80 s, E ~130 s), Kandidatenmatrix (~10 min), Vorprobe .277 (~1 min), Tabellen:

```bash
cd recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/sim && node run_grid.mjs /tmp/e276/avereth-engine ../daten r276 30 F && node run_grid.mjs /tmp/e276/avereth-engine ../daten r276 30 E && node run_plan.mjs /tmp/e276/avereth-engine ../daten r276 60 40 full && node run_plan.mjs /tmp/e277/avereth-engine ../daten r277 60 40 vorprobe && python3 -I analyze_plan.py ../daten
```

Node ≥ 22, Python 3. Alle Zufallsquellen sind Seeds oder deterministische Hashes; gleiche Eingaben ergeben gleiche Dateien (bis auf die Laufzeitangabe `ms`). Prüfung: Die Rasterläufe mit der finalen Bibliothek reproduzieren die 2 × 360 Zeilen der ersten Rasterläufe (Profil V) identisch; die neuen Optionen sind nur bei `drinkBetween`, `potionAt` bzw. `defensive: false` aktiv.

## Grenzen

Kampfmechanik aus dem Produkt; Expeditionsablauf, Slotziehung, Rast/PULSE, Hinterhalt (eine Probe je Kampf), Wachstum und Spielerpolitik sind nachgebildet. Nicht simuliert: Erzählung, Gelände/Deckung, Verhandlung, Flucht/Umkehr, Fallen, andere Gruppen, Gruppen-Heimlichkeit, Rückkehr zur Stadt. Die .277-Vorprobe ist identisch mit .276, weil der Simulator weder First Strike noch gemeldete Mehrbandgruppen benutzt; die endgültige Kalibrierung braucht die Simulator-Erweiterungen aus Fachplan §A6 auf abgenommenem .277+.
