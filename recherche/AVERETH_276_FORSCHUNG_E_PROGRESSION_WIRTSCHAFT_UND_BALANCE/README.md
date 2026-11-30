# Forschung E · Belegordner (Progression F–S, Klassen, Wirtschaft, Balance)

**Zwischenstand 30.11.2026 · Claude.** Hauptbericht: [AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) (folgt). Produktstand `d2a4ba580d5c4f5113994746bf5f48b801e61443` (4.3.0-c.6.6.276), nur gelesen. Keine Produktänderung, keine Providerrequests.

| Datei | Inhalt |
|---|---|
| [02_KAMPF_DUNGEON_SOLO_PARTY.md](02_KAMPF_DUNGEON_SOLO_PARTY.md) | Solo-/Gruppen-/Dungeonbalance, sechs Modelle, Sensitivität |
| [sim/](sim/) | Simulationsbibliothek und Experimente (Node ≥ 22, Python 3) |
| [daten/](daten/) | Rohdaten (JSON) und erzeugte Tabellen |

<a name="reproduktion"></a>

## Reproduktion

```bash
git worktree add --detach /tmp/e276 d2a4ba580d5c4f5113994746bf5f48b801e61443
```

```bash
cd recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/sim && node run_dungeon.mjs /tmp/e276/avereth-engine ../daten 60
```

```bash
cd recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/sim && node run_rank.mjs /tmp/e276/avereth-engine ../daten 40 && node run_sensitivity.mjs /tmp/e276/avereth-engine ../daten 60 && node run_companion.mjs /tmp/e276/avereth-engine ../daten && node econ_table.mjs /tmp/e276/avereth-engine ../daten && python3 -I econ_model.py ../daten && python3 -I analyze.py ../daten
```

Laufzeit auf einem Cloud-Container: Dungeonmatrix ~160 s, Rangmatrix ~2 min, übrige Sekunden. Alle Zufallsquellen sind Seeds bzw. deterministische Hashes; gleiche Eingaben ergeben gleiche Dateien.
