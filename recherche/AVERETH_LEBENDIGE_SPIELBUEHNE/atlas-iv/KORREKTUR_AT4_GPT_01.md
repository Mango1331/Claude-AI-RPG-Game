# Atlas IV · Adelsviertel in acht Städten

**AT4-GPT-01 korrigiert** auf [`experiment/atlas-iv`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/atlas-iv) mit [`31a5047aa7993d244888744c940aa8cb50596bc8`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/31a5047aa7993d244888744c940aa8cb50596bc8). [Änderungen gegenüber dem geprüften Stand](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/e41f9cfd21096bdb59eb60bd663931e9d55f9aad...31a5047aa7993d244888744c940aa8cb50596bc8) · [GPT-Gegenreview](GPT_GEGENREVIEW.md) · [Erstfassung](README.md)

Die Gegenprüfung bestätigte den Befund. In der Erstfassung erhielt keines der 132 Viertel die Funktion **Noble District**. Die Zuordnung erfolgt jetzt gezielt auf den acht ausführlichen [Stadtplänen der Welterweiterung 3B](../../AVERETH_WELTERWEITERUNG_PHASE_3B/README.md). Die Namen und Grenzen dieser Viertel bleiben erhalten.

| Hauptstädte und Herrschaftssitze | Adelsviertel | Große Startstädte | Adelsviertel |
|---|---|---|---|
| Crownheart | The Crown | Ashbridge | Kingsyard |
| Asterhall | Sky Court | Alderwatch | Alder Rise |
| Blackgate | The Bar | Glassmere | North Lens |
| Cinder Throne | The Deep Face | | |
| Thornheart | Thorn Crown | | |

In Ashbridge bleibt Hearth Row das Wohnviertel. Kingsyard übernimmt die Adelsfunktion. Wo eine bisherige Funktion Platz brauchte, teilen sich vorhandene Einrichtungen ein Viertel. Die fünf Standardgeschäfte bleiben in jeder der 42 Städte erreichbar. Die 65 Dörfer behalten ihre Ausstattung.

**Das Viertel selbst ist ein Reiseziel.** In Cinder Throne und Thornheart bleibt die Verwaltung bei der Gilde. Ihre Adelsviertel sind ohne vorgegebene öffentliche Anlaufstelle betretbar. In den übrigen sechs Städten ist die vorhandene Town Hall im Adelsviertel zu finden. Weitere Orte können sich aus der Geschichte ergeben.

## Bekanntheit und Spielstände

- Der Stadtname allein schaltet den Viertelplan in der Suche nicht mehr frei. Nach bestätigter Ankunft findet der Atlas das Viertel über „Noble District“, „Adelsviertel“ und seinen Eigennamen. Ein Kartenklick bleibt eine Vorschau.
- Beim nächsten bestätigten Eintreffen aktualisiert die Engine die betroffenen öffentlichen Verzeichnisse einmalig. Ortskennungen, frühere Besuche und eigene Entdeckungen bleiben erhalten. Geheime Adressen bleiben verborgen.
- Ein separater Vergleich aller acht Verzeichnisse aus `e41f9cfd2` mit einer frischen Anlage unter `31a5047aa` ergab nach der Aktualisierung jeweils identische Ortsdaten und keine zusätzlichen Orte.

## Prüfung auf dem Korrekturcommit

**42 von 42 bestanden** in fünf Dateien, 0 übersprungen, 12,9 Sekunden. [Originalprotokoll](pruefung-adelsviertel.json). Testarchitektur 2.0 in `avereth-engine/`, Auswahl mit `--list` geprüft und anschließend mit `--json` ausgeführt.

```sh
node tools/test_profile.mjs quick -- stage_routes stage_pocket stage_world stage_atlas_round2 ap01_place_integrity --json
```

Geprüft wurden unter anderem die 107 Siedlungsvorlagen, Sichtbarkeit und Anreise in alle acht Viertel, die erzählte Ankunft in Alder Rise ohne doppelten Ort, frühere Besuche und die Atlasbedienung im lokalen Chromium. Keine Live-Modellaufrufe und keine persönliche Spielabnahme. A0 und die Produktversion bleiben bis zur gesonderten Freigabe unverändert.

## Aufnahmen aus dem Prüflauf

| Ashbridge nach dem Stadteintritt | Kingsyard mit Nachbarvierteln |
|---|---|
| [![Stadtplan mit Adelsviertel im Südosten](bilder/adel-ashbridge.jpg)](bilder/adel-ashbridge.jpg) | [![Kingsyard mit Rathaus](bilder/10-kingsyard.jpg)](bilder/10-kingsyard.jpg) |
| **Crownheart · The Crown** | **Cinder Throne · The Deep Face** |
| [![Adelsviertel der Hauptstadt](bilder/11-crownheart.jpg)](bilder/11-crownheart.jpg) | [![Erreichbares Adelsviertel ohne vorgegebene Anlaufstelle](bilder/12-cinder.jpg)](bilder/12-cinder.jpg) |
