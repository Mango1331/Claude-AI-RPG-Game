# Unterbrechung I293 und Reproduktion der Gruppenentscheidung

Ivo spielte vom Pilot bis einschließlich I292. Die UI zeigte die Bestätigung „Ja, aufgeben“. Der folgende Bedienversuch überschritt in Playwright das Zeitlimit von vier Sekunden. Es gab keinen Dienstaufruf in I293 und keine ausstehende Reservierung. Ein Klick im flüchtigen Browser ist damit nicht ausgeschlossen. Kein Buchungsnachweis, kein zusätzlicher gezählter Zug. Original vor der Wiederherstellung hier als ivo.gz, Log, Sicht und lokale Entscheidung daneben. Für die Fortsetzung wurde der Lauf als ivo-292.gz adressiert. Nur die Frist der Playwright-Elementbedienung steigt auf 30 Sekunden, kein automatisches Wiederholen. Der erste Wiederaufbau wurde bei I78 bewusst unterbrochen, als sich in der separaten Engine-Prüfung die fehlende Uhrinformation zeigte. Die Dateien restore-ivo.* enthalten ausschließlich den technischen Wiederaufbau einschließlich Sperre. Ihr Verbrauch ist historisch aus der Aufnahme gelesen.

## I225 und I245

Die [Revisionsbildung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8ba56b4e/avereth-engine/src/action_input.js#L35-L63) nimmt mehrere Telemetrieblöcke aus. Die Messzeit in party_call bleibt Teil des Belegs. I225 lädt Lisbet ein. Das technische Ereignisprotokoll der Einladung passt. I240 und I243 sind lokale Befehle. Erst I245 mit M143 benötigt den gebundenen Stand. Der Engine-Runner liefert dem Aufrufer nur den Text der Gruppenentscheidung. Die Bühne übergibt zusätzlich finish und Tokenzahlen. Die interne Laufzeit kommt in beiden Fällen aus [ask](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8ba56b4e/avereth-engine/src/v4/runtime.js#L174-L181). Die gemessenen 1.640 ms des HTTP-Aufrufs im Gateway sind eine andere Zeitspanne.

Unveränderter Vergleich nach Setzen der Ankunftsoption scheitert mit „divergent events ... /245 message 143“. Diagnose von prepareGenerationAsync im Offline-Lauf ergibt „Die Welt hat sich seit der Auswahl geändert“. Kein Ereignis statt fünf. Die reine Chatprojektion enthält die Metadaten unvollständig. Deswegen werden zuerst mit der Engine sämtliche vorherigen Züge nachgerechnet.

[timing-probe.mjs](../../werkzeuge/timing-probe.mjs) arbeitet auf einer separaten Kopie dieses rekonstruierten Verlaufs. Mit den vom Gateway gemeldeten Feldern und unveränderter M143-Revision bestimmt sie für M137 den einzigen passenden Millisekundenwert in 0 bis 119.999. Die Umkehr des konstanten Endstücks der FNV-Berechnung beschleunigt die Suche. Die Probe prüft das Ergebnis mit der originalen Funktion. [Kontrollen](clock-test.json) bei 2.631 / 2.632 / 2.633 ms ergeben c73c8a4d / 8bca5512 / 599738ab. Das ist eine Rekonstruktion aus der aufgezeichneten Revision, keine unabhängige Messung der Laufzeit. Der normale Vergleich scheitert weiterhin, erwarteter Exit ungleich null.

[clock.mjs](../../werkzeuge/clock.mjs) liefert ausschließlich beim Wiedergeben von I225 für die beiden Uhrabfragen in ask die so bestimmte Differenz. Im Engine-Modus werden außerdem die drei ohnehin am Gateway vorhandenen Antwortfelder wie im Browser übergeben. Neue Eingaben und alle anderen Kampagnen bleiben unberührt. Keine Änderung von Spieleraktion, ID, Revision, Modelltext, Ereignis oder Zustand. Nur für diese feste Version benutzen. Kein allgemeiner Reparaturvorschlag. Die Wiederherstellung startet immer beim Original und kontrolliert jeden Schritt.

Im A0-Checkout mit dem archivierten Runner-Patch aus avereth-engine wie in der [Archivübersicht](../../README.md) ausführen.

```sh
unset OPENROUTER_API_KEY
D="$R/technische_vorlaeufe/ivo-293"
W="$R/werkzeuge"
C=tools/st_live/live/campaign.mjs
node --import "$W/engine-stage.mjs" --import "$W/prefix.mjs" --import "$W/timing-probe.mjs" "$C" engine "$D/ivo.gz"
node --import "$W/clock.mjs" --import "$W/engine-stage.mjs" --import "$W/prefix.mjs" "$C" engine "$D/ivo.gz"
```
