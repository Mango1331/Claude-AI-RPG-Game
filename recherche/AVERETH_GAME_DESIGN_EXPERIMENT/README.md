# Avereth – Game-Design-Experiment

**Nachtrag 20.12.2026** · [GD5 und K1–K5 sind auf A0 integriert](../../testrun_10b/openrouter-20261220-a0-328/ABSCHLUSSBERICHT.md). Die früheren Freigabevorbehalte unten dokumentieren den damaligen Stand. Persönliche Abnahme offen.

**[GD5 · technisch abgenommener Kandidat 418d98af](GPT_GD5_ENDABNAHME.md)** · [Integration und Korrekturen](GD5_INTEGRATION.md) · [Integrationsgegenreview](GPT_INTEGRATION_GEGENREVIEW.md) · [Anschlussgegenreview](GPT_KORREKTUR_GEGENREVIEW.md) · [Beschlüsse](GD5_ENTSCHEIDUNGEN.md). Alle beauftragten Korrekturen geschlossen. Separater Integrationsbranch, keine A0-Übernahme oder persönliche Freigabe.

## Fachplanung nach der GPT-Gegenreview

**[Entscheidungsvorlage und empfohlene Reihenfolge](GD5_ENTSCHEIDUNGEN.md)** · [Auftrag](AUFTRAG_CODEX_FACHPLAENE_RAST.md) · [Gegenreview](GPT_GEGENREVIEW_GD4.md)

| Fachplan | Erste spielbare Entscheidung |
|---|---|
| [B · Freie Jagd](GD5_B_REVIER.md) | Der ungewöhnlichen Spur folgen, normal jagen oder später wiederkommen |
| [D · Individuelle Entwicklung](GD5_D_ENTWICKLUNG.md) | Mit einer eigenen Handlung die gewünschte Richtung verfolgen |
| [R · Rast und Übernachtung](GD5_R_RAST.md) | Hier bleiben, ein Quartier wählen oder draußen lagern · [Originalfälle und Paarversuche](GD5_R_BELEGE.md) |
| [A · Gegneridentität](GD5_A_ANSTURM.md) | Auf einen sichtbar gebundenen Anlauf reagieren |
| [C · Werkstatt](GD5_C_WERKSTATT.md) | Verkaufen, Regalware nehmen oder aus einem Teil gezielt fertigen lassen |
| [E · Questverbindungen](GD5_E_VERTRAEGE.md) | Räumen oder führen und später die unterschiedliche Folge erleben |

Historische Fachplanungsstufe; die sechs Pläne sind inzwischen auf dem separaten GD5-Integrationsbranch umgesetzt und geprüft. Die ursprünglichen Forschungsergebnisse bleiben unten erreichbar.

## Abschluss der Fortsetzung auf A0 .326

**[GD4 · Ergebnis und Entscheidungen](GD4_ABSCHLUSS.md)** · [Spielabläufe und Paarvergleich](GD3_PROTOTYPEN.md) · [Tabellendaten](GD3_PAARE.tsv) · [Prüfprogramme und Rohdaten](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/6a247348af5cfd9a20f34f83ac76797eb6c6a02e/avereth-engine/tools/gd/bench)

Der [Fortsetzungsauftrag](AUFTRAG_CODEX_FORTSETZUNG_GD2_GD4.md) ist als Forschung abgeschlossen. GD1–GD4 sind historische Versuchsdaten, keine derzeitige Produktfreigabe. Wer einen einzelnen Spielablauf lesen möchte, findet ihn [vom Gildenschalter über die Keilerjagd zur Werkstatt](GD3_PROTOTYPEN.md#ein-durchlauf-über-die-systemgrenzen). Die fünf Versuche prüfen Varianten. Die Zahlen sind keine neuen Spielregeln.

| Arbeit | Berichte |
|---|---|
| GD1 · neun Prüfungen | [Abgleich und Korrekturen](GD1_ABGLEICH.md) · [Wirtschaft](GD1_WIRTSCHAFT.md) · [Gilde](GD1_GILDE.md) · [Welt](GD1_WELT.md) |
| GD2 · offene Auswahl | [Sechs Perspektiven, zehn Kandidaten, drei unabhängige Wertungen](GD2_AUSWAHL.md) |
| GD3 · fünf Prototypen | [A Gegnerabsicht](GD3_KAMPF.md) · [B Jagd](GD3_JAGD.md) · [C Werkstatt](GD3_WERKSTATT.md) · [D Entwicklung](GD3_ENTWICKLUNG.md) und [Laufbahn](GD3_LAUFBAHN.md) · [E Karawane](GD3_GILDE.md) |
| GD4 · unabhängige Gegenproben | [Kampf und Entwicklung](GD4_GEGENPROBE_AD.md) · [Jagd und Wiederkehr](GD4_GEGENPROBE_B.md) · [Werkstatt und Gilde](GD4_GEGENPROBE_CE.md) |

## Claudes ursprünglicher Zwischenstand auf A0 .324

Spielspaß, Entscheidungstiefe, Progression und Wechselwirkungen der vorhandenen Mechaniken aus Designer- und Spielersicht. Grundlage A0 .324 `c3c9b121`, Experimentbranch `experiment/avereth-game-design`. Keine Produktintegration.

Am 20.12.2026 nach Phase GD1 auf Nutzeranweisung unterbrochen.

- **[Zwischenbericht](ZWISCHENBERICHT.md):** Kernbefunde T1–T11, Messungen, Ideenpool mit acht Kandidatenpaketen, verworfene und widerlegte Ideen, Plan GD2–GD4, offene Entscheidungen, Fortsetzungsanleitung.
- **[Befunde und Chancen je Linse](02_BEFUNDE_UND_CHANCEN.md):** 100 Schmerzpunkte und 95 Chancen mit Prüfurteil.
- **[Linsenberichte](linsen/):** Kampf, Progression, Wirtschaft, Gilde, Welt, Sozial, Erlebnis, Kanon und Simulation, dazu die Rohdaten in `gd1_results.json`.
- Proben und Workflow liegen auf dem Branch unter `avereth-engine/tools/gd/`.
