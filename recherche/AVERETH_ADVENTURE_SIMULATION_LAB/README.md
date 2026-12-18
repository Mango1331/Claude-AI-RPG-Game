# Avereth – Gemeinsame Adventure Simulation Engine

Stand 18.12.2026 · Branch [`experiment/adventure-simulation-lab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/adventure-simulation-lab/avereth-engine/tools/sim) · Grundlage A0 .311 `5beeb9e7` · **Werkzeug, keine Produktfreigabe**

Eine gemeinsame, mechanische Simulationsengine für Kampf, Reise, Wirtschaft, Quests, Ausrüstung, Fähigkeiten und Progression, einzeln und zusammen nutzbar. Kein LLM, kein OpenRouter, kein Narrator, kein SillyTavern.

| Kapitel | Inhalt |
|---|---|
| [01 Architektur](01_ARCHITEKTUR.md) | Etappe 0: Zusammenführung der Fachpläne und Prototypen, Leitentscheidungen A1–A10, Zuständigkeiten |
| [02 Fundament](02_FUNDAMENT.md) | Etappe 1: Zustand, Varianten, Seeds, Profile, Journal, Runner, Statistik |

## Etappenstand

| Etappe | Inhalt | Stand | Commit |
|---|---|---|---|
| 0 | Zusammenführung, Architektur | abgeschlossen | `28790f98` |
| 1 | Gemeinsames Fundament | abgeschlossen, Werkzeugtest 5/5 | `2d9c06ba` |
| 2 | Kampfsimulation (Tactical E1) | offen | – |
| 3 | Reisesimulation | offen | – |
| 4 | Wirtschaftssimulation (W1) | offen | – |
| 5 | Klassen, Fähigkeiten, Progression | offen | – |
| 6 | Gemeinsame Abenteuersimulation | offen | – |
| 7 | Funktionsnachweis, Abschlussbericht | offen | – |

## Fortsetzen nach einer Unterbrechung

```bash
git fetch origin experiment/adventure-simulation-lab
git worktree add ../asl origin/experiment/adventure-simulation-lab
```

Alle Werkzeuge liegen unter `avereth-engine/tools/sim/`; die Übersicht steht in dessen `README.md`. Der Etappenstand oben nennt den letzten gesicherten Commit.

## Auftragsgrenzen

- Keine Änderung an `src/`, `content/` oder `tests/` und keine Integration auf A0.
- Keine neuen produktiven Gegnerfähigkeiten, Handelsmechaniken oder Reisemittel, keine Rangerweiterung.
- Keine kostenpflichtigen Aufrufe, keine historische Vollauswertung.
- Kein `test:release`, keine HUD-Matrix, keine ST-Smokes, keine OpenRouter-Tests. Nur gezielte Werkzeugtests je Etappe.
