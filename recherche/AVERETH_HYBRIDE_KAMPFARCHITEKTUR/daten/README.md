# Daten

[← Übersicht](../README.md)

| Datei | Inhalt | Art |
|---|---|---|
| `kampfregie_replay_zeilen.json` | 93 Kampfeingaben: Quelle, Zugindex, Kategorie (start/mid/end/start_end), Eingabeart, Regie je Modus (`local`, `reason`, `beats`), aufgezeichnete N/X-Aufrufe, ms, Prompt-Tokens, USD, X-Beiträge (`xAdded`) | gemessen (Zählung) + aufgezeichnet (Zeiten) |
| `kampfregie_replay_ergebnis.json` | Summen je Modus und Quelle; erzählte Züge je Kampf; `combatSince` (Blockgrößen); `hybridClosingOnly`; `localRowsWithX` | abgeleitet |
| `r7_kampfzuege_ergebnis.json` | erste Messrunde (R7): Kampfzüge, Aufrufe je Zweck, X-Ausbeute, Verwerfungen, Narratorlänge, Varianten A1–B3 | gemessen + geschätzt (Varianten) |
| `r7_engine_buchungen.json` | welche Events die Engine im Kampf ohne X bucht | gemessen |
| `r7_perf.json` | Engine-Zeiten der Fixture-Kampfzüge | gemessen |
| `sandbox_probe_ergebnis.json` | SillyTavern-Probe: 15 Prüfungen, Zeiten, Aufrufe, Engine-Block-Ausschnitte je Zug | gemessen (Mock) |
| `sandbox_probe_zeiten.json` | Weltabgleich-Zeitstempel der Probe | gemessen (Mock) |

Die Quell-Aufnahmen bleiben an ihrem Ort (`testrun_10b/openrouter-20261216-ui-naturtest/`, `avereth-engine/tests/v4/fixtures/`). `pilot.gz` ist ausgeschlossen (identisches Präfix von `ivo.gz`).
