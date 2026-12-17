# Requestvergleich 17.12. (.305) gegen Naturtest 16.12. (.298)

Anlass: Nutzernachfrage nach leeren Extractor-Antworten. Ausschließlich offline: aufgezeichnete Requests beider Läufe, Ledger-Nutzungsdaten (`usage` der OpenRouter-Antwort) und kostenlose Generationsbelege. Ein kontrollierter bezahlter Neuversand identischer Requests (9 Aufrufe, < 0,02 USD) war vorbereitet (`ab.mjs`), wurde aber von der Berechtigungsprüfung abgelehnt und **nicht** ausgeführt.

## Was tatsächlich versendet wurde

Der Live-Runner baut den HTTP-Body als `{...request, model, provider, usage:{include:true}}` (17.12.: `campaign_calls.mjs` `dispatch`, 16.12.: `werkzeuge/adapter.patch`). `request` ist der aufgezeichnete Request.

| Merkmal | 16.12. | 17.12. |
|---|---|---|
| Modell angefragt / geliefert | `z-ai/glm-5.3-flash` / `z-ai/glm-5.3-flash-20260826` | identisch |
| Provider-Objekt | `order:[wafer/us], only:[wafer/us], allow_fallbacks:false, max_price {0.042, 0.184, 0}` | identisch |
| Antwortprovider | 255/255 Wafer | 611/611 Wafer |
| Endpoint per Preisformel | 255/255 entsprechen wafer/us (nvfp4 wäre 0,065/0,24) | 610/611 wafer/us; die eine Ausnahme ist ein `finish=error` mit 0 USD |
| Reasoning | `reasoning_effort:"low"` für Narrator, Planner, Extractor, Forge, Gruppe | identisch, zusätzlich Testspieler |
| Extractor | `max_tokens 4000, temperature 0.1` | identisch |
| Narrator | `max_tokens 4096, temperature 0.9, top_p 0.95, Penalties 0` | identisch |
| Planner | `max_tokens 2000, temperature 0.1` | identisch |
| Extractor-Systemprompt | 38.199 Zeichen | 38.499 Zeichen; einziger Unterschied: Feld `trade` bei neuen Personen (Handel .304) |
| Extractor-Eingabe (User) | Median 12.049 Zeichen | Median 6.800–10.300 Zeichen (kürzer) |

## Was sich unterscheidet: die verbrauchten Reasoning-Tokens

| Rolle | 16.12. Reasoning-Median | 17.12. Reasoning-Median | 17.12. p90 |
|---|---:|---:|---:|
| Narrator | 60 | 470 | 1.127 |
| Extractor | 148 | 1.712 | 4.000 |
| Planner | 26 | 246 | 988 |

- 16.12.: 0 von 106 Extractor-Antworten mit `finish=length`. 17.12. (bis 13:00): 19 von 63 mit 4.000 Ausgabetokens, Inhalt leer (`content:null`), d. h. das gesamte Budget ging in Reasoning.
- Innerhalb des 17.12. steigt der Extractor-Median über 40 Minuten von 984 über 1.763 auf 2.723 Reasoning-Tokens bei unveränderten Prompts und Parametern.

## Einordnung

- **Keine abweichenden Einstellungen gefunden.** Parameter, Tokenlimits, Provider-Route, Endpoint und Modellversion sind gleich; der Prompt unterscheidet sich nur um eine Feldbeschreibung, die Eingaben sind eher kürzer.
- Der Anstieg betrifft **alle Rollen gleichzeitig** (×8 bis ×11), auch den Planner, dessen Aufgabe sich kaum geändert hat. Das spricht für ein geändertes Verhalten von Wafer/GLM bei `reasoning_effort:"low"` (Provider- oder Modellseite), nicht für den Produktstand. **Nicht bewiesen:** ohne kontrollierten Neuversand eines 16.12.-Requests bleibt ein kleiner Prompt-Anteil nicht völlig ausgeschlossen.
- Kategorie nach Auftrag §7: **Providerfehler/Modellverhalten**, mit Produktfolge: die Extractor-Grenze von 4.000 Tokens lässt bei diesem Reasoning-Verhalten keinen Raum; nach zwei leeren Antworten bucht das Produkt `extract.failed` („Weltübernahme unvollständig“, Spiel bleibt bedienbar).
- Keine Produkt- oder Einstellungsänderung. Der Test läuft mit der vorgegebenen Konfiguration weiter; `extract.failed` wird je Zug gezählt.
