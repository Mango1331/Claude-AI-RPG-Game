# Forschung E · Belegordner (Progression F–S, Klassen, Wirtschaft, Balance)

**Abgeschlossen 30.11.2026 · Claude.** Hauptbericht: [AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md). Produktstand `d2a4ba580d5c4f5113994746bf5f48b801e61443` (4.3.0-c.6.6.276), nur gelesen. Keine Produktänderung, keine Providerrequests, keine Änderung an Kanon, Roadmap oder zentralem Register.

| Datei | Inhalt |
|---|---|
| [01_IST_ZUSTAND_F_E_CODEBELEGE.md](01_IST_ZUSTAND_F_E_CODEBELEGE.md) | verifizierter F/E-Ist-Zustand mit Code-/Contentstellen, überholte Annahmen, Messgrößen |
| [02_KAMPF_DUNGEON_SOLO_PARTY.md](02_KAMPF_DUNGEON_SOLO_PARTY.md) | Solo-/Gruppen-/Dungeonbalance, Validierung gegen natürliche Läufe, sechs Modelle, Sensitivität |
| [03_RANGPROGRESSION_F_BIS_S.md](03_RANGPROGRESSION_F_BIS_S.md) | XP-Tempo, Fortschreibung der Formeln bis S, Rangabstände, Modelle R0–R3 |
| [04_KLASSEN_SKILLS_TATEN_BEGLEITER.md](04_KLASSEN_SKILLS_TATEN_BEGLEITER.md) | Skills, Passive, Klassenqualität, Tatkandidaten, Begleiterprogression |
| [05_WIRTSCHAFT_UND_BELOHNUNGEN.md](05_WIRTSCHAFT_UND_BELOHNUNGEN.md) | Preise, Kaufkraft, Preisabweichungen, Modelle W1–W6, Belohnungsmodelle für Forschung D |
| [06_NATUERLICHE_BELEGE.md](06_NATUERLICHE_BELEGE.md) | natürliche Usertests User08–User21 (inkl. User21-Fortsetzung), getrennt von Modell-/Fixtureläufen |
| [07_EXTERNE_FORSCHUNG.md](07_EXTERNE_FORSCHUNG.md) | externe Quellen (59) mit Prüfvermerk für Avereth |
| [08_REGISTER_PFLEGEVORSCHLAG.md](08_REGISTER_PFLEGEVORSCHLAG.md) · [register_patch.py](register_patch.py) | übernahmefertiger Registervorschlag, geprüft allein und mit Forschung C |
| [sim/](sim/) | Simulationsbibliothek und Experimente (Node ≥ 22, Python 3) |
| [daten/](daten/) | Rohdaten (JSON) und erzeugte Tabellen |
| [natuerlich/](natuerlich/) | Extraktionsskript, Rohdaten und englische Volltabellen der natürlichen Läufe |

<a name="reproduktion"></a>

## Reproduktion

Isolierter Produktstand (außerhalb des Repositorys oder als Worktree):

```bash
git worktree add --detach /tmp/e276 d2a4ba580d5c4f5113994746bf5f48b801e61443
```

Dungeon-, Gruppen-, Modell- und User21-Matrix (~160 s):

```bash
cd recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/sim && node run_dungeon.mjs /tmp/e276/avereth-engine ../daten 60
```

Rangabstand, XP-Tempo, Fortschreibung (~2 min), Sensitivität, Validierung mit Aufstieg, Begleiter, Preise, Wirtschaft, Tabellen:

```bash
cd recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/sim && node run_rank.mjs /tmp/e276/avereth-engine ../daten 40 && node run_sensitivity.mjs /tmp/e276/avereth-engine ../daten 60 && node run_grow.mjs /tmp/e276/avereth-engine ../daten 60 && node run_companion.mjs /tmp/e276/avereth-engine ../daten && node econ_table.mjs /tmp/e276/avereth-engine ../daten && python3 -I econ_model.py ../daten && python3 -I analyze.py ../daten
```

Natürliche Läufe (liest nur `testrun_10b/`, schreibt nie ins Repository):

```bash
python3 -I recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/natuerlich/extract.py --repo . --out /tmp/e276_natural --work /tmp/e276_work
```

Alle Zufallsquellen sind Seeds oder deterministische Hashes; gleiche Eingaben ergeben gleiche Dateien. Hinweis: `run_dungeon.mjs` ist mit der Bibliothek vor Ergänzung der Option `grow` gelaufen; die Ergänzung ist nur bei `grow: true` aktiv. Ein vollständiger Neulauf mit der finalen Bibliothek ergab 1.188 von 1.188 Ergebniszeilen identisch (ohne das neue Feld `endLevel`).
