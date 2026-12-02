# User23 R1 – unabhängige GPT-Restabnahme

02.12.2026 · Kandidat `606540fb841791beb6498a2f0c5109d1f349f640`, Ausgangsstand `63c3aaf922f03638149156bcb95edd6a9f4bd0f6`. [Bewertung](../KORREKTUR_R1_S14.md#gpt-restabnahme).

| Selbst ausgeführt | Ergebnis |
|---|---|
| ursprüngliche eigene Restprobe bytegleich auf `63c3aaf9` | Exit 1, aktueller Fortschritt fälschlich `done`; [Log](red.txt), [Daten](red-results.json) |
| dieselbe Probe auf `606540fb` | Exit 0, beide falschen Fertigbehauptungen fehlen; [Log](green.txt), [Daten](green-results.json) |
| `r283_user23`, `r281_contract_v2`, `r281_contract_settle`, `unit/context` | 25/25 grün; [Log](targeted-tests.txt) |
| ergänzender normaler Abschluss des RECOVER-Vertrags | `completed`, einmal 90 cp, Gegenstand bei der Gilde, keine Validierungsfehler; P3-Notizungenauigkeit in `#quests`, [Daten](terminal-results.json) |

Die frühere [Probe](../korrektur_gpt/probes.mjs) und [diese Kopie](probes.mjs) sind bytegleich. Aufruf wie dort mit Enginepfad, User23-Runordner und aus dem redigierten ST-Original geparster `calls.json`; schreibt `probe-results.json` neben die Probe. Für Rot und Grün jeweils einen separaten Ordner verwenden. [Direkter Vergleich](comparison.json).

Die [Zusatzprobe zum Abschluss](terminal-notes.mjs) ergänzt denselben Verlauf um tatsächliche Aufnahme, Reise und Abgabe über den geskripteten Produkthost und schreibt `terminal-probe-results.json`. Die frühere mechanische Vorbedingung für das Ablegen bleibt offengelegt. Kein natürlicher Providerlauf, kein ST-/Browsertest und keine neue vollständige Core-/Replaywiederholung. Die 1040/1040 und Replay-OK im Claude-Bericht sind Implementiererangaben.
