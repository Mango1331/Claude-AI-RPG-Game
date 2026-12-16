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
| `stufe3_kommentar_replay.json` | Kampfforschung III ([10](../10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md)): 93 Kampfeingaben durch den echten `combatCue` von `27c9fdc6` in fünf Varianten (`narrated`, `hybrid`, `mechanical`, `commentary`, `adaptive`); je Variante C/B/A, Aufrufe, Prompt-Tokens, Größe des Kommentarauftrags (min/p50/max), Erzählgründe und Beats, Stimmenfolge je Kampf (`perFight`), Geschwindigkeitsmodell | Replay (Zählung) + aufgezeichnet (C) + geschätzt (B) |
| `stufe3_kommentar_zeit.json` | geschätzte Modellzeit bis zur nächsten Aktion je Variante (niedrig/mittel/hoch, je Kampf) | geschätzt |
| `stufe3_kommentar_ende.json` | wo die Ersparnis liegt: Summen je Variante plus die gerechnete Variante „`adaptive` mit erzählten Enden“; erzählte und kommentierte Kampfenden; Eingaben ohne C mit verlorenem Weltbeitrag aus der Prosa (mit Zeilen) | Replay + kontrafaktisch (X-Beiträge aus `kampfregie_replay_zeilen.json`) |
| `stufe3_sandbox_probe.json` | SillyTavern-Probe `kommentar_probe.mjs` auf `27c9fdc6`: 18 Prüfungen, je Zug Zeiten (gebucht, Film, Panel, Ruhe), Aufrufe, Größen von Kommentar- und Erzählerauftrag, Kommentarfakten, Farbzeile; dazu die Stufe-2-Probe als Regression (32/32) | gemessen (Mock, Kommentar mit 3 s Verzögerung, n = 1) |
| `stufe3_gezielte_tests.txt` | Kampfregie-Tests (35/35), 38 Nachbardateien (485/492, 7 auf `c610c7bb` identisch), Sandbox, Äquivalenz der Stimmentabelle | gemessen |
| `stufe3_gpt_sandbox_probe.json` | SillyTavern-Probe `kommentar_probe.mjs` nach dem GPT-Gegenreview (`9b011d93`): 18 Prüfungen, Zeiten, Panel mit neuer Überschrift, Kämpferzeilen des Kommentarauftrags ([11](../11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md)) | gemessen (Mock, n = 1) |
| `stufe3_gpt_gezielte_tests.txt` | Kampftests 38/38, Gegenproben, Kontextvergleich nach dem GPT-Gegenreview | gemessen |

Die Quell-Aufnahmen bleiben an ihrem Ort (`testrun_10b/openrouter-20261216-ui-naturtest/`, `avereth-engine/tests/v4/fixtures/`). `pilot.gz` ist ausgeschlossen (identisches Präfix von `ivo.gz`).
