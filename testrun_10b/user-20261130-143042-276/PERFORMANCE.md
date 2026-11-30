# User21 .276 – Messwerte des ersten Spielabschnitts

Grundlage: [Chat](originals/chat.jsonl) und [ST-Log](README.md), 30.11.2026. 24 Eingaben, 17 erzählte Züge, 44 protokollierte vollständige Chat-Completion-Request-/Response-Paare. Alle Requests Modell `zai-org/GLM-5.3-Flash` laut ST-Log, stream:false, reasoning_effort:low in den untersuchten Hauptrollen; Providervertrag/Abrechnung nicht belegt. Keine Messung eines OpenRouter-Preises. 

| Rolle | Requests | Input-Tokens | Output-Tokens |
|---|---:|---:|---:|
| Planner | 5 | 68647 | 181 |
| Narrator | 17 | 197029 | 7723 |
| Extractor | 17 | 263685 | 8569 |
| Boardgenerator | 2 | 6342 | 1983 |
| Einzelne NPC-Einladungsentscheidungen | 3 | 759 | 86 |
| Gesamt | 44 | 536462 | 18542 |

Summe: 555004 Tokens; 0 gemeldete Cache-Tokens. Aus den Usage-Feldern der Responseblöcke; nicht erneut zusammengezählte Prompttexte. Separate Reasoning-Tokens nicht ausgewiesen. 12 der 17 erzählten Züge ohne P-Aufruf (typisierte HUD-Auswahl); 2 Charaktererstellung und 5 nicht nummerierte Aktionen. Die Mehrfacheinladung nutzt drei Modellentscheidungen; nicht alle Systemaktionen sind daher ohne LLM.

## Zeitgrößen (Sekunden)

| Messgröße | n | Median | Mittel | Maximum |
|---|---:|---:|---:|---:|
| Planner, cmd.interpreted.ms > 0 | 5 | 5,786 | 7,240 | 13,189 |
| Host gen_started→gen_finished | 17 | 43,210 | 57,486 | 273,190 |
| Extractor extra.avereth.extraction.ms | 17 | 33,987 | 35,979 | 96,823 |
| Summe Hostspanne + X je Antwort | 17 | 91,297 | 93,465 | 297,677 |

Hostspanne umfasst nicht zwingend nur Modellrechenzeit; M12 (Board) besonders lang, mit zusätzlichen Generatoraufrufen. Kein gemessener erster lesbarer Satz oder exakter Zeitpunkt sicherer Folgeeingabe; Summe ist beschreibender Proxy, nicht Nachweis der realen Gesamtlatenz oder kausaler Unterschied zu früheren Builds/Providern. X ist größter Inputblock, 263685 von 536462 Tokens. Natürliche .276-Messung mit diesem Modell und diesen Einstellungen; keine kontrollierte A/B-Serie.

Evidenz für spätere Forschung F: Planner-Bypass funktioniert bei HUD-Zügen, aber N und X bleiben dominant. Board-Aufrufe und Einladungsentscheidungen getrennt betrachten; kein unkontrolliertes Abschaffen der Extraktion. Keine Änderung der globalen Messübersicht während laufender H-Dokumentationskonsolidierung nötig.
