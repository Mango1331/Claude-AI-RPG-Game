# Daten

[← Übersicht](../README.md)

| Datei | Inhalt | Art |
|---|---|---|
| `kampfregie_replay_zeilen.json` | 93 Kampfeingaben: Quelle, Zugindex, Kategorie (start/mid/end/start_end), Eingabeart, Regie je Modus `narrated`/`hybrid`/`hybrid_strict`/`mechanical` (`local`, `reason`, `beats`, `seen`), aufgezeichnete N/X-Aufrufe, ms, Prompt-Tokens, USD, `nRan` (Erzähler gelaufen, auch ohne Zeit), `opening` (Eröffnungsrunde), `seal` (Antwort setzte das Gildensiegel), `ended`, X-Beiträge (`xAdded`) | Replay des Regie-Codes `796b7155` (Zählung) + aufgezeichnet (Zeiten) |
| `kampfregie_replay_ergebnis.json` | Summen je Modus und Quelle (`all`, `iib`, `fix`, `bySrc`): lokal/erzählt, vermiedene Aufrufe (`nCallsAvoided` mit Zeit, `nRanAvoided` gelaufen), ms, Prompt, USD, `openingsLocal`, `sealsDeferred`, Gründe, Beats; erzählte Züge je Kampf (`fightsTold`); `combatSince` (Blockgrößen nach Host-Semantik); `hybridClosingOnly`; `localRowsWithX` | abgeleitet |
| `r7_kampfzuege_ergebnis.json` | erste Messrunde (R7, ohne `pilot.gz`, 95 Kampfzüge inkl. zweier Story-Züge, die einen Kampf eröffneten): Kampfzüge, Aufrufe je Zweck, X-Ausbeute, Verwerfungen, Narratorlänge, Varianten A1–B3; für Regie-Zahlen überholt durch die beiden Replay-Dateien | gemessen + geschätzt (Varianten) |
| `r7_engine_buchungen.json` | welche Events die Engine im Kampf ohne X bucht | gemessen |
| `r7_perf.json` | Engine-Zeiten der Fixture-Kampfzüge | gemessen |
| `sandbox_probe_ergebnis.json` | SillyTavern-Probe auf `796b7155`: 17 Prüfungen, Zeiten, Aufrufe jedes Zwecks, Panel und Block vor und nach dem Neuladen, Engine-Block-Ausschnitte je Zug | gemessen (Mock, n = 1) |
| `sandbox_probe_zeiten.json` | Weltabgleich-Zeitstempel der Probe | gemessen (Mock) |
| `stufe2_sandbox_probe.json` | SillyTavern-Probe der Stufe 2 (`06e4660a`): 32 Prüfungen über alle vier Modi mit Speichern, Neuladen und Regenerate; je Zug Aufrufe, Grund, Beats, Kampfzeit, Zeiten, Quittung, Längenzeile; Regenerate- und Neuladen-Vergleiche; erzählter Zug nach lokalem Kampfende (Block, Extraktionszeile, Ablehnungen) | gemessen (Mock, n = 1) |
| `stufe2_gezielte_tests.txt` | die 56 Dateien der gezielten Nachbartests der Stufe 2 und ihr Ergebnis (503/507, vier vorbestehend) | gemessen |

Die Quell-Aufnahmen bleiben an ihrem Ort (`testrun_10b/openrouter-20261216-ui-naturtest/`, `avereth-engine/tests/v4/fixtures/`). `pilot.gz` ist ausgeschlossen (identisches Präfix von `ivo.gz`).
