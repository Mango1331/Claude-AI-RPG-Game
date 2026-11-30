# Beleg 01 – Originaldaten User21 (.276) und User22 (.277)

Quellen: [User22 ST-Log und Chat](../../../testrun_10b/user-20261130-195255-277/README.md), [User21 ST-Logs 01–10 und Chat](../../../testrun_10b/user-20261130-143042-276/). Beide Läufe: GLM-5.3-Flash, `reasoning_effort: low`, `stream:false` in allen Requests, persönliche Route. Nur gelesen, nichts verändert. Die ST-Logs wurden mit [`st_log_parse.py`](../werkzeuge/st_log_parse.py) ohne Codeauswertung geparst (cp850-Fehldekodierung der Windows-Konsole repariert).

## Requests und Tokens

| Lauf | Requests | mit Usage | Eingabe | Ausgabe | gecacht |
|---|---:|---:|---:|---:|---:|
| User22 (.277) | 58 | 57 | 733.916 | 20.906 | 0 |
| User21 (.276, Logs 01–10) | 74 | 73 | 927.934 | – | 0 |

Rollenwerte: [Prompt-Anatomie User22](../rohdaten/prompt_anatomie_user22_277.json) · [User21](../rohdaten/prompt_anatomie_user21_276.json). Requestparameter User22 (identisch je Rolle): Narrator `temperature 0.9`, `max_tokens 4096`; Extractor `0.1`/`4000`; Planner `0.1`/`2000`; Brett `0.6`/`3000`; Partyentscheidung `0.3`/`200`; alle `clear_thinking: true`, `reasoning_effort: low`, `stream: false`.

## Ausgabe: Inhalt und Reasoning (User22, Zeichen je Antwort)

| Rolle | Inhalt Ø | Reasoning Ø (max) | Ausgabetokens Ø |
|---|---:|---:|---:|
| Narrator | 1.503 | 278 (778) | 429 |
| Extractor | 765 | 562 (2.020) | 384 |
| Planner | 85 | 14 (41) | 28 |
| Brett | 3.712 | 66 | 1.162 |

## Latenz des Extractors (User22, 24 Aufrufe, Werte aus `extraction.llm` der Chat-Records)

- OLS: `ms = 8.070 + 61,2 × Ausgabetokens`, R² 0,636 → ≈ 16 Tokens/s.
- Theil-Sen (robust): `ms = 5.861 + 53,2 × Ausgabetokens` → ≈ 19 Tokens/s.
- Median 29,7 s, Maximum 82,6 s (1.196 Ausgabetokens).
- Planner: 7 Aufrufe, 6–78 Ausgabetokens, 2,4–20,7 s (Median 5,2 s) → fester Anteil dominiert.

Die Eingabegröße schwankt bei X nur zwischen 13.589 und 15.909 Tokens und erklärt die Streuung nicht; das bestätigt den .203-Befund (Spearman X 0,81 zur Ausgabelänge, [R1](../../AVERETH_203_PERFORMANCE_EFFIZIENZ_UNABHAENGIGE_RECHERCHE_2026-11-19.md)).

## Engine-Telemetrie im echten Spiel (User22, `rec.perf` der Spielerzüge)

31 Züge: `engine_ms` 1–22, `folds` 1 je Vorbereitung, `fold_ms` 0–5. Bei 63 Nachrichten ist die Engine-Zeit gegenüber den Modellzeiten vernachlässigbar.

## Speicherzusammensetzung User22 (1.145.324 Bytes, 63 Nachrichten)

| Anteil | Bytes | % |
|---|---:|---:|
| `swipe_info[].extra` (Kopie des aktiven `extra`) | 434.582 | 37,9 |
| `extra.avereth.events` | 244.507 | 21,3 |
| `extra.display_text` | 179.672 | 15,7 |
| `extra.avereth.hud` | 99.507 | 8,7 |
| Nachrichtentexte und Swipe-Texte | 85.019 | 7,4 |
| übrige Record-Felder (Erzählung, Extraktion, Panel, Plan, …) | ≈ 100.000 | ≈ 9 |

Größte Eventtypen: `outcome.recorded` 57.323 B (27 Stück), `encounter.updated` 38.060 B (4 Stück, Ø 9,5 KB), `encounter.started` 20.857 B (3), `delta.rejected` 12.350 B (32), `memory.recorded` 10.674 B (25).

## Invariantenprüfung User22

0 Verletzungen, 1 Hinweis: an Nachricht 55 folgt `npc.dole` im Partymodus, ist aber nicht bei Alaric in der Gildenhalle (S3). Das ist der Kontinuitätsbefund U22-R7 (M54, `leave` vor Doles Satz gebucht), bestätigt im [Claude-Gegenreview](../../../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md).
