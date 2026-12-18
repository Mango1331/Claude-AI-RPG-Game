# A0 .310 · Drei Testauffälligkeiten geklärt

18.12.2026 · [Produktcommit `0c52c0c0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0c52c0c032078b13340b2e66095c244022a2b3fb) · [Vergleich mit .309](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/5aa71dff9e4195503dcd6957732559197592dde0...0c52c0c032078b13340b2e66095c244022a2b3fb)

Beide Node-Fehler ließen sich auf A0 .309 mit den ursprünglichen Tests einzeln reproduzieren. Beide Tests entstanden, bevor der Atlas Reisezeiten aus der Karte berechnete und die Wege zu Dungeon-Eingängen einbezog. Die Ereignisse und die jeweiligen Gegenproben bestätigen das Verhalten der Engine. Die einzige Änderung unter `src/` ist die Buildnummer. Die [Abnahme von .309](../AVERETH_AUSRUESTUNGSFORSCHUNG/11_UMSETZUNG_309.md) bleibt als historischer Befund erhalten.

## Scarp Hold

Der Test setzte voraus, dass die erste gemischte Gruppe bei der Ankunft noch verfügbar ist. Er erzeugte die Ortsangabe mit einem Start in Ashbridge, schickte den Helden aber vom Standardstart bei Alderwatch los. Beim Aufbruch wird der Dungeon eingerichtet. Während der Reise schreibt [partyEvents](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c52c0c032078b13340b2e66095c244022a2b3fb/avereth-engine/src/v4/living.js#L994-L1032) die unabhängigen Gruppen fort. Jede kann je Besuch die nächste unberührte Begegnung einer erreichten Ebene erledigen. Bereits beanspruchte Plätze werden nicht nochmals besetzt.

| Spielminute im Ausgangsfall | Ereignis |
|---|---|
| 540 | Aufbruch bei Alderwatch. Die Reise dauert 845 Minuten. |
| 613 | `party.kettles_company` erledigt `watch1`. Das Ereignis `dungeon.slot` speichert Gruppe und Zeitpunkt in `taken`. |
| 895 | `party.low_road_brothers` erledigt `watch2`. |
| 1385 | Ankunft vor Scarp Hold. Der erste Platz hat einen Dreierkader, aber keine Gegner mehr für den Helden. |

[Zwei Hostfälle](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c52c0c032078b13340b2e66095c244022a2b3fb/avereth-engine/tests/v4/living_world.test.js#L165-L212) sichern beide Wege. Bei der langen Anreise muss eine fremde Gruppe vor der Ankunft eingetragen sein. Nach dem Abstieg bleibt der Platz leer, auch nach erneutem Aufbau aus dem Chat. Von Ashbridge dauert der Weg 55 Minuten. Bei Ankunft in Minute 595 ist der Platz frei. Die ursprüngliche Prüfung verlangt weiterhin drei verschiedene Gegner, die vorgesehenen Arten und Reichweiten, Kampf bis zur Räumung, Bossrolle, Beute und gespeicherte Rollen. Weder der Zeitablauf noch die anderen Gruppen werden im Test ausgeschaltet.

## Gildenweg in Alderwatch

Der Weg führt von `loc.alderwatch.guild_hall` nach `loc.alderwatch`. Die 15 Minuten in `go_min_same_settlement` sind die lokale Schätzung bei fehlender genauer Route. [Die Ankunft](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c52c0c032078b13340b2e66095c244022a2b3fb/avereth-engine/src/v4/arrival.js#L46-L50) verwendet vorrangig den Reiseplan. Der [Stadtweg](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c52c0c032078b13340b2e66095c244022a2b3fb/avereth-engine/src/v4/routes.js#L163-L176) verbindet die Halle `town.alderwatch.at5` bei (657, 513) mit der Mitte bei (750, 550). Rund 100 Karteneinheiten bei 900 Einheiten pro Kilometer und 4 km/h ergeben rund 1,67 Minuten vor der [Rundung mit Mindestzeit](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c52c0c032078b13340b2e66095c244022a2b3fb/avereth-engine/src/v4/routes.js#L10-L19). Der Plan und die tatsächliche Buchung ergeben fünf Minuten.

Der [Fristtest](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c52c0c032078b13340b2e66095c244022a2b3fb/avereth-engine/tests/v4/quest_families.test.js#L503-L529) prüft explizit den Typ `town`, die fünf Minuten und das Ziel. Eine Frist von vier Minuten wird verfehlt, eine von fünf Minuten genau eingehalten. Nach JSON-Speicherung und erneutem Anwenden der Ereignisse müssen Uhr, Ort und Auftrag übereinstimmen.

## SillyTavern und AI Horde

Ein frisches [ST-Profil](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/default/content/settings.json#L9) wählt `koboldhorde`. [Vor dem ersten UI-Eingriff](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/public/script.js#L7864-L7867) startet ST daher Modellliste und Statusabfrage. Der bisherige Runner konfigurierte den lokalen Mock erst nach dem Laden. Beim gezielten Aufruf des unveränderten [Handlers für die Modellliste](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/src/endpoints/horde.js#L96-L126) auf ST 1.19.1 scheiterte `node-fetch` hier mit `ECONNREFUSED` für `https://aihorde.net/api/v2/status/models?type=text`. Der Handler antwortete mit `sendStatus(500)`. Der [Browserclient](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/public/scripts/horde.js#L55-L63) liest die Textantwort „Internal Server Error“ ungeprüft als JSON. Das erklärt den [Fehlerverlauf von .309](../AVERETH_AUSRUESTUNGSFORSCHUNG/abnahme_309/host_browser.txt). Der alte Browserauszug allein enthält keinen Netzwerkfehlercode des Servers.

Der [Runner](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c52c0c032078b13340b2e66095c244022a2b3fb/avereth-engine/tools/st_live/run_c.mjs#L147-L156) konfiguriert im markierten Testprofil vor dem ersten Seitenaufruf Chat Completion, Quelle Custom, den lokalen Mockport und `mock-narrator`. Der Unit-Test deckt frische und bereits benutzte Profile ab. Die echte Browseranbindung, alle Spielprüfungen und `noPageErrors` bleiben aktiv. Zusätzlich muss `noHordeRequests` bestätigen, dass während der Kampagne keine Browseranfrage an `/api/horde/` ging. Keine simulierte Horde-Antwort und kein unterdrückter Fehler.

### Zweiter Befund beim Start

Der erste .310-Lauf vermied sämtliche Horde-Aufrufe, meldete aber `AbortReason @ openai.js:4565`. Eine getrennte Startprobe bis zur Presetauswahl ohne Spielzüge zeigte den Ablauf. Beim manuellen Verbinden meldet [ST für Custom](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/public/scripts/openai.js#L4536-L4565) sofort einen vorläufigen Online-Status. Die Statusabfrage läuft noch. Durch den Wechsel zum [gebundenen Preset](https://github.com/SillyTavern/SillyTavern/blob/82b64a45c34facbc98ff4b9f33c067d3ccab6a17/public/scripts/openai.js#L5067-L5073) löst ST erneut einen Quellenwechsel aus und bricht die Abfrage ab. Der Runner wartet jetzt beim Verbinden auf die [erfolgreiche und vollständig empfangene Statusantwort](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c52c0c032078b13340b2e66095c244022a2b3fb/avereth-engine/tools/st_live/run_c.mjs#L339-L354). Die Startprobe blieb danach fehlerfrei. Der Nutzer gab genau eine Wiederholung der isolierten ST-Abnahme frei.

## Abnahme und Übergabe

Die beiden Einträge in [bekannte_fehler](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0c52c0c032078b13340b2e66095c244022a2b3fb/avereth-engine/tests/suite.json) sind entfernt. Der Test der exakten Signaturerkennung verwendet eine synthetische Fehlermeldung. Der Reporter und seine Kriterien bleiben unverändert.

| Prüfung | Umfang und Ergebnis |
|---|---|
| Gezielte Tests vor dem Commit | `test:quick` auf `living_world`, `quest_families`, `test_profiles` und `st_sandbox` mit **44/44** in 5,514 s |
| Einmaliges Release auf [`fe4d8f65`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fe4d8f65c8e6ef70b43cc13144ecc31e1c221354) | `npm run --silent test:release -- --json` mit **1.055/1.055** in 157 Dateien, 137,673 s. Keine bekannten, neuen oder veralteten Fehler, keine Abbrüche, Skips oder TODOs. [Kurzbericht](abnahme_310/release.json) |
| Erste ST-Abnahme auf `fe4d8f65` | **79/80**, 183 s. Nur `noPageErrors` fehlgeschlagen. `noHordeRequests` bestanden. [Kurzbericht](abnahme_310/host_1.json) |
| Freigegebene ST-Wiederholung auf `0c52c0c0` | **80/80**, 180 s, 63 lokale Mockanfragen. Keine Seitenfehler, keine Horde-Anfragen. [Kurzbericht](abnahme_310/host_2.json) |

Beide ST-Läufe nutzten `npm run smoke:st:isolated` mit `campaign_current`, getrennten markierten Sandboxes und jeweils frisch erzeugtem Profil. SillyTavern 1.19.1 (`82b64a45`), Node 24.22.1, Chromium 156. Der Abgleich mit den [79 Prüfpunkten aus .309](../AVERETH_AUSRUESTUNGSFORSCHUNG/abnahme_309/host_checks.txt) bestätigt, dass alle erhalten sind. Hinzu kam ausschließlich `noHordeRequests`.

[Zwischen Release und Schlussstand](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/fe4d8f65c8e6ef70b43cc13144ecc31e1c221354...0c52c0c032078b13340b2e66095c244022a2b3fb) änderte sich nur `tools/st_live/run_c.mjs`. Wie vom Nutzer freigegeben wurde nur die ST-Abnahme wiederholt. Beide Commitstände waren bei der jeweiligen Abnahme sauber. Nach erneutem Remote-Abgleich wurde `fix/a0-green-reference` per Fast-Forward auf A0 integriert und der Zielstand verifiziert.

Die Freigabe betrifft diese drei Fälle. Keine Änderung der Spielregeln, der Modellverträge oder der persönlichen Installation. Keine bezahlten Modellaufrufe und kein Eingriff in den OpenRouter-Naturtest. Für .309-Spieler entsteht kein spielmechanischer Updatebedarf.
