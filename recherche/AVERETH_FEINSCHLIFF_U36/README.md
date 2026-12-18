# Avereth · Feinschliff nach User36

[Review und Originalfeedback](../../testrun_10b/user-20261218-083104-311/REVIEW.md) · [Quellenmanifest](../../testrun_10b/user-20261218-083104-311/MANIFEST.md)

## 1 · Bestandsaufnahme und Abnahmeplan

Remote am 18.12.2026 vor Beginn: main `945febc9`, A0 `experiment/211-openrouter-helper-single-runner` [5beeb9e7](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5beeb9e77a235e91e4f35de2025a620cbb541d66), .311. Ziel .312 direkt auf A0. Drei Uploadstände einer Kampagne bis M138. Befunde aus dem Review, keine erneute Naturmessung. Maßgeblich sind die jüngste Banditenpräferenz und das Ruckeln bei **jedem** Wechsel. Keine Provideraufrufe.

| U36 | Priorität und Zuständigkeit | Fall und Entscheidung |
|---|---|---|
| 10, 11, 09, 21 | hoch · 2 | M15/25/39/41 reine Annäherung lokal, Opening-Reichweite und Ambush erst beim Angriff prüfen. M77 nur gesicherte Gruppen zusammen bewegen. Zweite Schleichenprobe verändert Risiko und bleibt Designoption. |
| 14, 22, 15 | hoch · 2 | M47 Queen, M79–83 und M117–125 Banditen. Regie nach tatsächlicher Bedeutung, M49 keine Wartezeit für Zusatzprosa. Gespräch, Aufgabe, Tod und wichtige Folgen schützen. |
| 20, 23 | hoch · 2 | M68 Rollenwechsel vor Ausgabe und Folgekontext kappen. M64/76/96 bereits abgewickelte Handlungen nicht neu anfordern. M100 lebende Fracht beachten. |
| 04, 05, 06, 24 | hoch · 3 | Gildenaufträge mit Anlass, Ziel und Bedingung. Slate Crow, Krankentransport, Bark Walker samt bestätigtem Fangweg M97. |
| 25, 07 | hoch · 3/4 | Englische Oberflächen und generierte Aktionen, positive mechanische Bestätigungen erhalten. |
| 26 | hoch · 4 | Vier Banditen und zwei Pferde, Duell mit Publikum, Eingriff und Ziele. Nur Darstellung filtern. |
| 01, 08, 18 | hoch · 4 | Reise und Suche bis zum Weltabgleich, PULSE-Halt und schnelle Antwort respektieren. |
| 02, 03, 16, 19 | mittel · 4 | Zivilfigur, Hände, mehrstellige Level, Krähenbild prüfen. Große Artenbibliothek separat. |
| 12 | separat | Szenenwechselprofiling durch Performanceforschung. Lokale Renderänderungen hier festhalten. |
| 13, 17, 27, 28 | separat · Simulation | Basic/Quick Slash je 5 STA, L1→10 im ersten Dungeon, tödliche Dreiergruppe Ice Rams. Fang 525 Gold/2700 XP bei 90,91 % und 10 min plus 350 min Weg gegenüber Queen 145/1688 und Crow 30/173. Reisesatz pro Stunde HP 0 %, MP 5 %, STA 10 % auf gebuchte Teilstrecken. Keine Werte ändern. |

Prüfplan nach Testarchitektur 2.0: Filter vorab mit `npm run test:quick -- --list …`. Etappe 2 Regie, Bewegung, Stream und Spielerhoheit. Etappe 3 Quests und betroffene Textverträge. Etappe 4 Bühne, konkrete Chromium-Abläufe und Bilder. Etappe 5 einmal `npm run test:release` und `npm run smoke:st:isolated` mit lokalem Mock, Register und Remote-Abgleich. Bis dahin keine Releaseaussage.
