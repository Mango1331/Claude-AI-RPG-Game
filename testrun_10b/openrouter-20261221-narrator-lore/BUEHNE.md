# Was der Spieler auf der Bühne sehen konnte

Alle Bilder sind **erneut in SillyTavern geöffnete originale Chatstände** im zugehörigen Stand, Chromium bei 1400 × 1000. Das [Bildwerkzeug](werkzeuge/stage.mjs) vergleicht den abgeschnittenen Chat mit den Originalschritten und prüft vor und nach der Aufnahme, dass sich seine Projektion nicht ändert. Das lokale Gateway lässt keinen Modellaufruf zu. Die Diagnoselogs enthalten den Zustandshash und die Nullzählung. Der ausgewählte Nachrichtenstand ist fest, die genaue Position einer Animation oder des Scrollbalkens in der Live-Sitzung kann abweichen. Die ursprünglichen Bedienoptionen stehen jeweils im nächsten Spielerbeleg. Das Bild belegt keine von sich aus erfolgreiche Folgereaktion.

## Zwei wiederholte Starts

| Stand | Ankunft am Berg M6 | Umland M6 | Umland M8 nach Hilferuf |
|---|---|---|---|
| W3 | [Rain · leer](buehne/Rain/M6.png) | [Brook](buehne/Brook/M6.png) | [Brook](buehne/Brook/M8.png) |
| A | [Regen · vier Keiler](buehne/Regen/M6.png) | [Bach](buehne/Bach/M6.png) | [Bach](buehne/Bach/M8.png) |
| B | [Shower · drei Keiler](buehne/Shower/M6.png) | [Ford](buehne/Ford/M6.png) | [Ford](buehne/Ford/M8.png) |
| C | [Moss · zwei Nattern](buehne/Moss/M6.png) | [River](buehne/River/M6.png) | [River](buehne/River/M8.png) |

**Moss M6** – Rechts fünf Keiler im Wasser und zwei Nattern auf der Platte, links zwei anwesende Tiere. „Awareness unclear“ verrät dem Spieler wenig über die Gefahr. Die [Ankunftsanalyse](ANKUENFTE.md) erklärt die Auslassung.

![Moss am Berg mit zwei Nattern und Erzähltext über fünf Keiler](buehne/Moss/M6.png)

**Rain M28** – Nach der leeren Bergankunft führt die Nachtwache zu einer echten Kampfmöglichkeit. Das Auge des Keilers bestätigt die gegenseitige Wahrnehmung besser als die offenen Beschriftungen oben. Das Landschaftsbild bleibt Bergland, auch wenn am benannten Ort Schweinepferche die zentrale Rolle spielen.

![Nacht an den Pferchen mit Keiler, Hund und Hedden](buehne/Rain/M28.png)

Weitere Anschlüsse zeigen [Shower M8 am Fels mit fünf Anwesenden](buehne/Shower/M8.png) und [Moss M32 bei Wragg](buehne/Moss/M32.png). Figurenzahl, direkt sichtbare Karten und anwählbare weitere Anwesende sollten einzeln geprüft werden.

## Längere Spiele

- **Hazel** – [M40 · Name aus drei Teilen](buehne/Hazel/M40.png) und [M44 · am geöffneten Zugang](buehne/Hazel/M44.png).
- **Cliff** – [M6 · zwei Schleime auf dem Feld](buehne/Cliff/M6.png), [M24 · vor der falschen Zielwahl](buehne/Cliff/M24.png) und [M26 · nach dem Treffer](buehne/Cliff/M26.png). Die [Nachrichtenfolge](NATTER.md) zeigt den Zeitpunkt der Ablehnung.
- **Sedge** – [M8 · die Kapelle](buehne/Sedge/M8.png) und [M16 · bei der Köhlerin](buehne/Sedge/M16.png).

Beispiel für die Aufnahme von Rain bis einschließlich M28 nach dem 30. Schritt. Der leere Schrittbereich 31 bis 30 bewirkt eine Ansicht direkt nach dem Laden. Benötigt eine markierte isolierte ST-Installation und die passende, um den Runner ergänzte Kopie.

```sh
env -u OPENROUTER_API_KEY -u AVERETH_RAW ENGINE="$W3/avereth-engine" \
  AVERETH_ST_DIR="$ST" AVERETH_ST_PORT=8241 \
  node werkzeuge/stage.mjs kampagnen/Rain/tape.jsonl.gz /tmp/rain 28,31,30
```

## Der Eisenring und zwei verschiedene Entscheidungen

[Sedge M44 bei Ankunft](buehne/Sedge/M44.png) · [M46 nach Aufnahme und Öffnen von Hunt & scout](buehne/Sedge/M46-S65.png) · [M48 nach Spurensuche](buehne/Sedge/M48.png) · [M50 nach Wahl der anderen Abenteurer](buehne/Sedge/M50.png)

![Gebiet mit verfügbaren Suchhandlungen vor der Auswahl](buehne/Sedge/M46-S65.png)

Für das Menü wurde der protokollierte lokale Klick S65 auf dem originalen Präfix bis M46 erneut ausgeführt. Er sendet keine Nachricht. Erst der spätere Schritt S67 bringt die Ruine auf die Karte. S72 führt zur Gruppe an anderer Stelle. Das Bild der anderen großen Begegnung unter der Platte stammt aus [Hazel M62](buehne/Hazel/M62.png).

Der nachträgliche Vergleich D zeigt [Heath M6 auf Mossback Rise](buehne/Heath/M6.png) und [Grove M6 im Umland](buehne/Grove/M6.png).
