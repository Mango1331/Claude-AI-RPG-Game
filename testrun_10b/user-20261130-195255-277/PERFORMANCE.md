# User22 – Performance (vorläufige Messung des gelieferten Stands)

ST-Log UTF-16 (Originalbyteformat), 58 Chat Completion requests, 57 responses mit Tokenusage, ein abgebrochener Narrator-Request. GLM-5.3-Flash; keine tatsächlichen Preise/Kosten aus dem Log ableitbar.

| Rolle | Requests | Erfolgreiche Antworten | Input | Output |
|---|---:|---:|---:|---:|
| Planner | 7 | 7 | 94093 | 193 |
| Narrator | 25 | 24 | 273462 | 10304 |
| Extractor | 24 | 24 | 363545 | 9220 |
| Board | 1 | 1 | 2568 | 1162 |
| Party-Entscheidung | 1 | 1 | 248 | 27 |
| Gesamt | 58 | 57 | 733916 | 20906 |

754822 Tokens aus erfolgreichen Antworten. Fehlgeschlagener/abgebrochener Request ohne Usage nicht als kostenlos interpretieren. Aus Eventexport: 7 positive Planner-ms Median 5.174s, max 20.683s; 24 Extractor-ms Median 29.7025s, max 82.590s. Chat gen_started/gen_finished Median 30.0335s (Narration, nicht E2E; keine Aussage über Wartezeit davor/danach).

**Questboard:** M13 gesendet 19:09:19Z; Planner response created 19:09:20Z, Board response created 19:09:23Z. Darauf Narrator-Request mit derselben Nutzereingabe: Generation failed AbortError. Nächste Narrator-Antwort created 19:20:26Z, M14 fertig 19:20:56Z, Extractor response created 19:21:05Z. Der Abstand von M13 zur fertigen M14 beträgt rund 11m38s, einschließlich Abbruch/erneutem Versuch und möglicher Bedienzeit. Boardgenerator war nicht die lange Phase. Kein belegter HTTP-Timeout oder Nachweis der genauen Providerursache, ST registrierte den Abbruch. Keine doppelte Boardbuchung im Eventexport. 
