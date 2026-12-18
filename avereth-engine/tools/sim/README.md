# Avereth Adventure Simulation Lab

Gemeinsame, mechanische Simulationsengine für Kampf, Reise, Wirtschaft, Quests, Ausrüstung, Fähigkeiten und Progression.
Branch `experiment/adventure-simulation-lab`, Grundlage A0 .311 `5beeb9e7` (Engine `4.3.0-c.6.6.311`).

**Entwicklerwerkzeug, kein Produktcode.** `src/`, `content/` und `tests/` bleiben unverändert. Kein LLM, kein OpenRouter,
kein Narrator, kein SillyTavern, keine Netzwerkzugriffe. Node ≥ 22, keine Abhängigkeiten.

Bericht, Etappenstand und Bedienung auf `main`: `recherche/AVERETH_ADVENTURE_SIMULATION_LAB/`.

## Aufbau

| Ordner | Zuständigkeit | Herkunft |
|---|---|---|
| `core/` | Gemeinsames Fundament: Engine-Adapter mit Content-Varianten im Speicher, Meta-Block, Seeds, Profile, Buchungsjournal, Runner, Statistik | neu (Tactical D9, Wirtschaft U13, Reise §5) |
| `tactics/` | Kampf: Aufbau, Kern- und Spielzugpfad, Policies L0–L2, Gegnerverhalten, `fight(situation)`, Kreuzprobe, Export `avereth-econ-combat-v1` | neu nach Tactical-Fachplan; Vorlagen `experiment/tactical-simulation-lab` `c1cfa4ab` und Simulator V2 (.277) |
| `travel/` | Reise: Atlasrouten, Profile, PULSE-Spur; dazu die Bindung an den gemeinsamen Zustand | übernommen von `experiment/travel-simulation-lab` `6ebfb4ec` |
| `econ/` | Wirtschaft: Produktadapter, Markt, Strategien, Effektbepreisung, Schnellmodus mit vorläufigen Kampfbändern, Gegenproben G1–G7 | übernommen von `experiment/economy-simulation-lab` `3bb2f4cf` |
| `progression/` | XP, Level, Rang, Attributverteilung, Klassenevolution, Fähigkeiten | neu; Klassenforschung `experiment/class-skill-development` `33f9180a` als fachliche Vorlage |
| `adventure/` | Gemeinsamer Abenteuerablauf: Auftrag, Einkauf, Reise, Kampf, Erholung, Belohnung, Aufstieg | neu |
| `combat.mjs`, `balance/` | bestehender Kampf-Harness (10B) und Balance-Matrix, unverändert; Doku in [COMBAT_HARNESS.md](COMBAT_HARNESS.md) | A0 |

Grundsatz: **Ein Abenteurer ist ein echter Engine-Zustand.** Jedes Modul ändert ihn nur über Engine-Ereignisse, die Engine-
Funktionen erzeugen (`applyEvent`). Das Buchungsjournal ordnet jedes Ereignis einer Ursache zu. Gold, XP, Zeit und
Ressourcen werden dadurch genau einmal gebucht.
