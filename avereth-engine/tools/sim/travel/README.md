# Reiselabor für A0 .311

Offline-Versuch auf `5beeb9e77a235e91e4f35de2025a620cbb541d66`. Alle Profile, Verbindungen außerhalb des Landnetzes und Geldbeträge sind Versuchsdaten. Das Labor plant Strecken und prüft Reisehalte. Es schreibt weder Spielstände noch Buchungen. Gebuchte Reisen auf dem gemeinsamen Zustand (Halt, Kampf, Rast, Umkehr, Ankunft) macht [journey.mjs](journey.mjs), siehe [../README.md](../README.md) Abschnitt „Reise“.

## Start

Im Verzeichnis `avereth-engine`, geprüft mit Node 24.22.1. Keine Installation oder Zugangsdaten erforderlich.

```sh
node --test tools/sim/travel/lab.test.mjs
node tools/sim/travel/lab.mjs > travel.jsonl
sha256sum travel.jsonl
node tools/sim/travel/lab.mjs mein-fall.json
```

[22 Stichproben](samples.json) ergeben 22 JSON-Zeilen. Seit REISE-GPT-01 ist der Referenzwert die feste Initiative des Körperplans aus dem Content. Level wirkt nur über die individuelle Initiative. Die frühere Prüfsumme im Forschungsbericht gilt ausschließlich für `2f1fec63`. Die Korrektur betrifft in der Beispieldatei den Hirsch auf Stufe 8. Nur die gezielten Tests wurden erneut ausgeführt.

Beispiel für `mein-fall.json` mit begrenztem Wissen, festem Pferd und absoluter Frist in Spielminuten

```json
{
  "id":"ritt","from":"town.alderwatch","to":"town.chalkhill",
  "known":["town.crownheart","town.maltrow"],
  "mode":"horse","animals":[{"level":1,"init":18}],
  "pc":{"level":10,"rank":"F","agi":20},
  "startMinute":480,"deadlineMinute":700,"seed":7,"interruptAt":42
}
```

Einzelobjekt oder `{ "defaults": {...}, "cases": [...] }`, flache Zusammenführung. Für den direkten Import aus einem ES-Modul dient `import {simulate} from './tools/sim/travel/lab.mjs'` mit `simulate(fall)`. Die Ausgabe enthält das Szenario zum Wiederholen.

| Eingabe | Bedeutung |
|---|---|
| `from`, `to`, `known` | Verschiedene IDs aus `atlasPlaces`, keine organischen Kampagnen-IDs. Start, Ziel und zugehörige Städte bekannt. Ohne Liste alle Siedlungen gemeldet, mit `[]` keine zusätzlichen Stationen. Synthetisches Wissen, keine Prüfung der GO-Berechtigung. |
| `prefer` | `fast` oder `sheltered`. Gelände ergibt sich aus den gewählten Kanten. |
| `pc` | Level ab 1, Rang optional gegen `rankOf` geprüft. Effektive AGI als positive Eingabe, Standard aus `human_baseline`. Keine Rekonstruktion einer Karriere. |
| `mode`, `baseKph` | Standard `foot`. Außerdem `horse`, `coach`, `deer`, `beast`, `magic`, `ferry`, `ship`, `flight`. Grundtempo optional überschreibbar. Profile und Formel in [profiles.mjs](profiles.mjs). |
| `animals` | Pro Tier Level (Standard 1), optional `variation:"strong"` oder fester positiver `init` als Vorrang. Ein Tier, nur für Kutschen auch mehrere Pferde. Arten sind über Profil und Content-Anker festgelegt. |
| `links` | Für Wasser und Luft explizite gerichtete Einträge mit `mode,from,to,km` zwischen Siedlungen. Kein automatischer Rückweg. Beispiel in `samples.json`. |
| `seed,startMinute,misses` | Standard 7, 480, 0. Leere jüngste Ereignisliste. `interruptAt` setzt einen manuellen Halt innerhalb der Strecke oder übernimmt mit `"pulse"` den ersten tatsächlichen Halt der Straßenprobe. |
| `fareGold,deadlineMinute` | Optionaler ganzzahliger Gesamtpreis und absolute Frist. Unbekannter Preis bleibt null, Fußweg standardmäßig 0. |

## Interpretation

- `reachable` bezeichnet einen zulässigen Plan im vorgegebenen Wissen. Bei Ablehnung bleiben Reise, Ersparnis und Folgebilanzen null. `reference` ist immer der unveränderte schnelle Fußplan. `trip` enthält Kilometer, Minuten und Wegabschnitte. Fehlende Geometrie bleibt leer. `savedMinutes` kann negativ sein.
- `economy` ist ein Angebot ohne Kontobewegung. `progression` meldet geplante Minuten, Ankunft und Fristpuffer ohne Aufenthalte. `minutesToDecision` endet beim ersten Halt oder am Ziel. Manueller Schnitt und PULSE-Prognose sind getrennte Versuche. `stop` prüft nach JSON-Rundlauf die Restzeit und, bei reiner Landstrecke ohne Stadtzugang, die Umkehr. Das Profil bleibt im selben Laboraufruf erhalten. Kein persistenter Moduswechsel.
- `trip.pulse` trennt mittlere Kandidatenzahl (Minuten / 45), tatsächliche Kandidatenzeiten ab Start und `roadPulse`-Prüfungen bis zum Halt. `anyOpenEstimate` schätzt bei diesen Zeitpunkten die Chance auf mindestens eine Öffnung mit unabhängigen Würfen auf dem Pfad ohne bisherigen Treffer. Der feste Seed liefert dagegen eine konkrete Spur. Keine Schätzung der Kampfzahl. Auf Wasser und in der Luft nur Zeitvergleich mit dem Straßenraster. Ohne Straßenfenster wie bei reiner Stadtstrecke bleibt dieser Block null.
- [atlas.mjs](atlas.mjs) lädt den per SHA-256 geprüften Quelltext von `routes.js` in einem isolierten Node-Modul. Eine Fabrik belegt vor Graphaufbau intern die Fußspalte mit den zulässigen Profilgeschwindigkeiten, setzt Stadt und Wildnis, sperrt unpassende Schätzungen und fügt optionale Versuchskanten hinzu. Dadurch rechnen auch die vorab gespeicherten Kantenminuten bei Umkehr im richtigen Profil. Suche, Rundung, Geometrie und Passage stammen aus der Engine. Kein Patch auf der Festplatte. Bei neuer Engine zuerst Adapter und Parität prüfen. Diese Technik bleibt im Labor.
- Der Test zu N3 dokumentiert das bestehende Fehlverhalten in `claimsGiven`. Eine künftige Produktkorrektur braucht die umgekehrte Erwartung für eine typisierte Transportleistung.
