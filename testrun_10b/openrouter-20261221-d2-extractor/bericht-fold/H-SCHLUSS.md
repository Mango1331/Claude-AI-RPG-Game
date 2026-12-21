# H und HR auf dem Schlussstand

**Alle 16 Zustände stimmen auf `1e330921` mit der archivierten H+HR-Auswertung und den 16 Hashes in `WERTUNG.tsv` überein.** Die 17 bereits bezahlten Antworten ergaben dieselben 303 Ereignisse in derselben Reihenfolge je Fall. 15 Übernahmen blieben ohne Teilwarnung. Nur Hazel M44 brauchte HR und blieb partiell. Auch die 22 abgelehnten Meldungen in 13 Fällen blieben erhalten.

| Stand | Geprüfte Änderung gegenüber dem jeweiligen Vorgänger | Übereinstimmung mit H+HR |
|---|---|---:|
| `e296e8ce` | Ursprünglicher H-Stand mit D2 | 16/16 |
| `82df5df7` | Angriffsbezug über Satzgrenzen und Schutz vor Verstärkung aus einem Drittkampf | 16/16 |
| `74484f2f` | Gemeinsame Erinnerung nach misslungener Flucht eines Gefährten | 16/16 |
| `1e330921` | Rückfrage bei konkurrierenden Zielbezeichnungen für einen Einzelangriff | 16/16 |

Der dazwischenliegende Commit `1b07dcad` änderte nur das Testprofil. Die beiden folgenden Änderungen greifen in der Weltübernahme und hätten damit die Vergleichsmatrix verändern können. Die letzte Änderung betrifft die Planung einer Spielereingabe im Host. Die Matrix beginnt erst bei der fertigen Erzählantwort, die Eingabe wurde bereits verarbeitet. So bleibt in Cliff M24 die große Natter wegen `group_unclear` ungebucht. Ob M25 vor dem Angriff eine Rückfrage auslöst, braucht eine eigene Hostprüfung. Der Nachlauf belegt weder die Wirkung dieser Rückfrage noch eine neue Modellstichprobe.

## Nachweis und Reproduktion

Der [Einzelnachweis](nachweis-h.json) enthält je Fall SHA-256-Werte für `request`, `response.choices[0]`, Ausgangszustand, Events und Endzustände. Die Objektschlüssel sind im kompakten JSON sortiert, die Reihenfolge der Listen bleibt erhalten. [Das Skript](pruefe-h.mjs) verglich die vollständigen Fold-Dateien. Alle Felder außer dem erwartbar wechselnden `engineSha256` stimmten überein, der Index war bytegleich. Auf dem Schlussstand ergab auch das direkte Falten der archivierten H-Ereignisse denselben Zustand. `validateState` meldete vor und nach jeder Übernahme keine Fehler. JSON-Rundreise, Sperre gegen doppelte Buchung und die Wiederaufnahme in Hazel M44 bestanden.

Unter Linux mit Node 24, Git und tar im Verzeichnis mit `labor` und `tools` ausführen. `ENGINE` verweist auf ein sauberes `avereth-engine` bei `1e330921` mit lokaler Git-Historie, `OLD` auf das ursprüngliche Archiv `openrouter-20261221-narrator-lore` und `PRUEFUNG` auf den Ordner dieser Datei. Die früheren Stände und benötigten Belege werden ausschließlich in einem temporären Verzeichnis verarbeitet. Der Schlussstand läuft direkt aus dem Checkout.

```sh
set -o pipefail
node "$PRUEFUNG/pruefe-h.mjs" "$ENGINE" "$OLD" | cmp - "$PRUEFUNG/nachweis-h.json"
```
