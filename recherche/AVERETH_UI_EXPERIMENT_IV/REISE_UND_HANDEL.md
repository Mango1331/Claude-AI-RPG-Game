# IV · PULSE und Handel

## Befund am Original

Gegenprobe auf dem UI-III-Stand b27ca6c6 im Vergleich zur Weiterentwicklung auf experiment/290-ui-stage. Der Nutzer lobt Reisen und Verkauf und wünscht eine ausdrückliche Unterbrechung sowie wenige symbolische Objekte und Münzberge. Die Originaldaten bestätigen die wichtige Unterscheidung.

- **User33 M17/18** hat einen offenen PULSE und erreicht die Adventurers’ Guild hall. Im Ergebnis stehen `halt: false`, `arrived_after_passing: true` und der bestätigte Zielort. Im Browser öffnet sich die Tür. Es erscheint kein PULSE-Band.
- **s05 M23/24** nennt Alderwatch als Ziel. In M23 stehen ein Reise-Wurf der Version 1 und ein zum Ziel passender aktiver Reisevorsatz. M24 bucht den Zwischenort *roadside west of Alderwatch*. Diese alte Aufzeichnung hat im Ereignis `pulse.outcome` **kein** Feld `halt`. Sie benötigt daher die zusätzliche, eng begrenzte Prüfung auf das erklärte Reiseziel und die belegte Bewegung zu einem anderen Ort.
- **s06 M21/22** enthält ebenfalls einen offenen PULSE. Nach einer Zwischenstation erreicht Alaric die Old Crown Catacombs. Maßgeblich ist sein Endort.
- **User33 M75 und M81** bringen 49 bzw. 5 Gold. Die alte Theke zeigte bis zu sechs Münzen in einer Reihe, bis zu fünf Waren und Mengenbeschriftungen. **s08 M23** ist ein Kauf für 2 Gold, die Übergabe läuft in der Gegenrichtung.

## Umsetzung und gestalterische Wahl

Die Präsentation bleibt an den bestätigten aktiven Zug gebunden. `voyage-plan.js` unterscheidet den allgemeinen Zwischenhalt vom PULSE-Signal. Für aktuelle Reiseergebnisse muss das bestätigte offene Ereignis selbst einen Halt ausweisen. Ankunft an einem tatsächlich erreichten bekannten Ziel hat Vorrang. Ein offenes Fenster, eine Pause, ein bloßer Wurf beim Aufbruch, ein Umweg oder ein verworfener Auftrag reichen jeweils für sich nicht aus. Die alte Reiseform mit ausdrücklichem Ziel wird wie oben beschrieben unterstützt. Es gelangen weder Gefahrenart noch künftige Gegner ins Bild.

In `voyage.js` und `voyage.css` geht der aktuelle Schritt in eine stehende, leicht geneigte Haltung über. Ein kurzer tiefer Klang mit Glockenanteil aus der vorhandenen Klangbank begleitet die Öffnung. Zwei Ringe breiten sich am Boden aus. Der Kompass schwingt aus. Ein besticktes Band trägt **PULSE · Reise unterbrochen**, im Fuß steht der tatsächlich gebuchte Ort. Bei 1× blendet das Band nach 1,86 s über 0,58 s aus. Überspringen und Abbruch bleiben möglich. In der reduzierten Darstellung steht nur das ruhende Band, bei ausgeschalteten Animationen bleibt der bisherige Verzicht auf den Reisefilm bestehen. Für die Vergleichsgalerie reicht die Reise die Tragevariante aus `api.carry` an die Gangbewegung weiter.

In `interlude.js`, `interlude-gold.js` und `interlude.css` treten zwischen einer und drei repräsentative Waren mit möglichst verschiedenen Umrissen auf. Eine einzelne tatsächlich übergebene Ware bleibt einzeln. Für reine Mehrfachmengen können zwei Symbole stehen. Der Betrag ist exakt auf der weiterhin manuell schließbaren Quittung und zusätzlich am Tisch lesbar. Die folgenden Grenzen sind ein Gestaltungsvorschlag.

| Tatsächlicher Betrag | Symbolische Darstellung |
|---|---|
| 0 Gold | Keine Münze und kein nachgelagertes Münzgeräusch |
| 1–9 Gold | Lose, leicht überlappende Münzen |
| 10–49 Gold | Ein aufwachsender Stapel mit seitlichen Einzelstücken |
| 50–99 Gold | Drei gestaffelte Stapel |
| Ab 100 Gold | Breiter Berg mit hoher Mitte und eigenem Vordergrund |

Die erste Fassung ließ zu viele Münzen gleichzeitig wandern. Bei großen Zahlungen verdeckten sie die Waren und den Arm. Im gewählten Ablauf fliegen höchstens fünf geprägte Münzen in Bögen zur Gegenseite, drehen sich und federn beim Aufsetzen kurz zurück. Die weiteren Stücke setzen sich am Empfängerende zu gestaffelten Säulen zusammen. Lichtreflexe laufen über die oberen Ränder. Die Objektanzahl ist auch bei sehr großen Beträgen begrenzt. Die Theke zeigt auf schmalen Bühnen den Betrag neben dem Händlernamen. Die interne Auswahl, der Warenbesitz, die Preise, die Buchung und die Ermittlung des Kaufabschlusses sind unverändert.

## Sichtproben

- [PULSE vor und nach der Anpassung](bilder/pulse-before-after.jpg) und [Zwischenhalt und erreichte Gilde](bilder/pulse-final.jpg). Im s05-Ausschnitt folgt der PULSE-Akzent dem Abschluss bei rund 3,08 s. Bei User33 hört man stattdessen die Tür.
- [Echte Handelsvorgänge aus beiden Ständen](bilder/trade-before-after.jpg). Die obere Reihe zeigt III, die untere IV. Von links nach rechts sieht man die Verkäufe für 49 und 5 Gold sowie den Kauf für 2 Gold.
- [Erste und zweite Fassung des Münzflugs](bilder/gold-iter.jpg) und [alle vier Größen](bilder/gold-scale.jpg). Die ausdrücklich als Labor gekennzeichneten 5, 25, 75 und 125 Gold zeigen kopierte Anzeigeobjekte ohne Transaktion oder Änderung eines Kontostands.
- Der [lokale Prüfstand](pruefstand/index.html) enthält die animierten Beispiele unter „Reisen“ und „Handel“. Die Ausschnitte oben stammen aus Chromium. Sie prüfen den sichtbaren Ablauf. Die Zeiten der Verarbeitung sind in der Galerie verkürzt. Bei 472 × 370 Pixeln kann die manuell schließbare Goldquittung noch Teile der Statusleiste verdecken. An der Theke bleiben der Name und der Betrag lesbar.

![Vier symbolische Zahlungsgrößen](bilder/gold-scale.jpg)
