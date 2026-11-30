# User21 .276 – ergänzende Performance-Messung

Fortsetzung desselben Runs, nicht als zweite unabhängige Kampagne zählen. ST-Log komplett 74 Requests, 73 erfolgreiche Antworten mit usage, 1 HTTP 524 (Featherless, Request 55 Narrator für M57, erfolgreich wiederholt in Request 56). Erster Abschnitt 44 erfolgreiche Paare. Neu 30 Requests / 29 erfolgreiche Antworten; 13 erzählte Züge, 2 native #assign, keine neuen Board-/Invite-Aufrufe.

| Rolle (neuer Abschnitt) | erfolgreiche Antworten | Input | Output | Total |
|---|---:|---:|---:|---:|
| Planner | 3 | 42730 | 190 | 42920 |
| Narrator | 13 | 145579 | 5229 | 150808 |
| Extractor | 13 | 203163 | 3594 | 206757 |
| Summe | 29 | 391472 | 9013 | 400485 |

Kumulativ 73 erfolgreiche Antworten: 927934 Input + 27555 Output = 955489 Tokens laut ST usage. Nicht enthalten: unbekannte Berechnung/Abrechnung des abgebrochenen Requests. Keine echte Kostenabrechnung; nicht mit OpenRouter-Preisen vermischen. 10 von 13 neuen erzählten Zügen ohne Planner. Board erneut gelesen ohne neuen Generator; PULSE vier zusätzliche Würfe, kein offenes Fenster; insgesamt 11 Würfe, ein offenes Fenster. Kleine nicht unabhängige Stichprobe, keine PULSE-Balanceentscheidung.

13 gespeicherte Narrator-/Extractor-Messpaare: Median Narrator 31,042 s, Extractor 19,045 s, Summe paarweise 70,201 s (Mittel 65,722 s, Maximum 115,334 s). Host+Extractor ist Proxy, keine exakte Ende-zu-Ende-Spielerzeit. Retry-Wartezeit des 524 nicht vollständig in den gespeicherten Erfolgszeiten enthalten; keine Aussage über Cache oder tatsächliche Kosten aus einer Fehlermeldung. Erster Abschnitt [PERFORMANCE.md](../PERFORMANCE.md). Für F separat auswerten, nicht als kontrolliertes A/B.
