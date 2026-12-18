# Avereth – Gemeinsame Adventure Simulation Engine

Stand 18.12.2026 · Branch [`experiment/adventure-simulation-lab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/adventure-simulation-lab/avereth-engine/tools/sim) · Grundlage A0 .314 `10653b2d` mit PULSE II (bis `be46ba08`: .311 `5beeb9e7`) · **Werkzeug, keine Produktfreigabe**

Eine gemeinsame, mechanische Simulationsengine für Kampf, Reise, Wirtschaft, Quests, Ausrüstung, Fähigkeiten und Progression, einzeln und zusammen nutzbar. Kein LLM, kein OpenRouter, kein Narrator, kein SillyTavern.

| Kapitel | Inhalt |
|---|---|
| [01 Architektur](01_ARCHITEKTUR.md) | Etappe 0: Zusammenführung der Fachpläne und Prototypen, Leitentscheidungen A1–A10, Zuständigkeiten |
| [02 Fundament](02_FUNDAMENT.md) | Etappe 1: Zustand, Varianten, Seeds, Profile, Journal, Runner, Statistik |
| [03 Kampf](03_KAMPF.md) | Etappe 2: `fight(situation)`, Spielzug- und Kernpfad, Kreuzprobe, Overlays, Ketten, Export an die Wirtschaft |
| [04 Reise](04_REISE.md) | Etappe 3: `journey()` auf dem Zustand: PULSE, Halt, Kampf, Rast, Umkehr, Frist, Reisemittel als Varianten |
| [05 Wirtschaft](05_WIRTSCHAFT.md) | Etappe 4: `career()` auf dem Zustand: Handel über den HUD-Weg des Produkts, Auftragsbrett, Lohn und Teilung, Tod und Rücksprung, Strategien; Schnellmodus |
| [06 Progression](06_PROGRESSION.md) | Etappe 5: Entwicklung zwischen den Kämpfen mit den Schritten der Engine, Klassenevolution, Ausrüstungseffekte, Build-Vergleich bei gleichem Budget, Ward gegen Angriff (Klassen-Fachplan §1) |
| [07 Abenteuer](07_ABENTEUER.md) | Etappe 6: `adventure()`: Gildenweg des Produkts (Registrierung, Tagesbrett, Annahme, Jagdzählung, Abgabe, Beförderung), Einkauf, Reise, Kampf, Erholung, Aufstieg in einer Schleife; Zustandsprüfungen nach jedem Schritt |
| [08 Reihen](08_REIHEN.md) | Etappe 7: F → E mit Kaufstrategien, Risiko, Gruppen und Klassen; vorsichtig gegen riskant mit Rücksprung und dauerhaftem Tod; Geister als Todesursache der Nahkämpfer |
| [09 Abschlussbericht](09_ABSCHLUSSBERICHT.md) | Funktionsumfang, Bedienung, Grenzen, Empfehlungen B1–B13 für die erste Balancingrunde, Fragen an die GPT-Gegenreview |
| [10 GPT-Gegenreview](10_GPT_GEGENREVIEW.md) | Nachrechnung der E7-Reihen, Korrekturen ASL-01 bis ASL-10, Antworten auf die vier Fragen und Priorisierung B1–B13 vor dem F/E-Balancing |
| [11 Umsetzung der Gegenreview](11_GEGENREVIEW_UMSETZUNG.md) | Stellungnahme und Korrektur je Befund ASL-01 bis ASL-10 (Etappen A–D), Lebendfang über das Produkt, `replay`, eigene Strukturprüfung, kleine Praxisläufe, offene Punkte |
| [12 Aktualisierung auf .314](12_PULSE_II_314.md) | Produktstand .314 mit PULSE II: automatisch übernommen, notwendige Schnittstellenanpassungen, verbleibende Annahmen, regionale Proben und Abgleich der Gegnerauswahl |

## Etappenstand

| Etappe | Inhalt | Stand | Commit |
|---|---|---|---|
| 0 | Zusammenführung, Architektur | abgeschlossen | `28790f98` |
| 1 | Gemeinsames Fundament | abgeschlossen, Werkzeugtest 5/5 | `2d9c06ba` |
| 2 | Kampfsimulation (Tactical E1) | abgeschlossen, Kreuzprobe bestanden, Werkzeugtest 6/6 | `d28ee9b0`, Korrektur Gegnereröffnung `8efc87aa` |
| 3 | Reisesimulation | abgeschlossen, Werkzeugtest 5/5, Gesamttest 25/25 | `5ef916bd`, nachgerechnet `8efc87aa` |
| 4 | Wirtschaftssimulation (W1) | abgeschlossen, Werkzeugtest 6/6, Gesamttest 31/31 | `d9422b83`, nachgerechnet `8efc87aa` |
| 5 | Klassen, Fähigkeiten, Progression | abgeschlossen, Werkzeugtest 7/7, Gesamttest 38/38 | `a7b0d58f` |
| 6 | Gemeinsame Abenteuersimulation | abgeschlossen, Werkzeugtest 5/5, Gesamttest 43/43 | `4b5db15e` |
| 7 | Funktionsnachweis, Abschlussbericht | abgeschlossen, Werkzeugtest 6/6, Gesamttest 44/44; zur GPT-Gegenreview | `7d8e92ce`, `3051499f` |
| Review A | Auswertung: Zellen und Paare, Statistik, Fehlerzeilen, Schnellmodus (ASL-01, ASL-06) | abgeschlossen, Gesamttest 45/45 | `9edd867e` |
| Review B | Laufbahn: Rücksprung und Einheiten, Gruppenanteile, Ankunft und Heimkehr (ASL-02 bis ASL-04) | abgeschlossen, Gesamttest 48/48 | `5619b9c3` |
| Review C | Taktik und Konfiguration: Kernpfad-Schatten, Aktionsprotokoll, wirksame Einstellungen, Begegnungsregel, `turn_aware` (ASL-05, ASL-07, ASL-09) | abgeschlossen, Kreuzprobe 25/25 | `4a682429` |
| Review D | Praxisnachweis: Ansichten, Lebendfang, U36-Plausibilität, `replay`, Struktur (ASL-08, ASL-10) | abgeschlossen, Gesamttest 55/55, `e7_rise --reps 2` 42/42 | `ba467ed4`, `82e40f87` |
| Abschlusskorrektur | ASL-R01 bis R04, Vertreiben | abgeschlossen, Gesamttest 58/58 | `be46ba08` |
| .314 | Produktstand mit PULSE II, Straßengegner aus PULSE II | abgeschlossen, Gesamttest 59/59, PULSE-Abgleich 58/58 in den Proben, 25/25 im Abenteuer | `248c4e5c`, `258870f5` |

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
