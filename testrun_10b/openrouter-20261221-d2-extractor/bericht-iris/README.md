# IrisR S6 · Der Räuber nimmt an, das Spiel wartet weiter

**Der Erzähler beendete M44 mit „The robber accepts the offer.“** Beide Extraktionen erkannten die Annahme durch den einzigen berechtigten Gegner. Beide lieferten ungültige Zitate. Die Engine hielt die Verhandlung zu Recht offen. Für den Spieler blieb eine eindeutige Zusage ohne Wirkung. Der spätere Abbruch kostete Alaric das Leben.

## Ein Sondervertrag innerhalb des Laufs mit H

IrisR lief auf `82df5df7`. Das Offline-Replay verwendet `1e330921`. Dazwischen änderten sich in `src` nur Planner und World. Der Kapitulationsvertrag in `src/v4/surrender.js` blieb seit D auf `8160e384` unverändert.

In M43 bot Alaric dem Räuber 50 Gold und zwei **Old Boar Tusks** an. Die Hauptaktion war verbraucht, die Gegenstände noch in seinem Besitz. Bei einem offenen Angebot wählt `src/v4/runtime.js` in Zeilen 1293–1295 direkt `negotiationExtraction`. Die Versionsangabe `extract-H` erfasst auch diesen Sonderfall. Für den Vergleich der gewöhnlichen Weltübernahme durch H sollte man ihn gesondert ausweisen.

S6 Aufrufe 2 und 3 erhielten dieselbe Anfrage. Der Ersatzversuch wiederholt sie ohne Fehlerhinweis gemäß Zeilen 1400–1401. GLM 5.3 Flash über Wafer lieferte zweimal bytegleiches, lesbares JSON im Markdown-Block mit Abschluss `stop`, je 827 Eingabe- und 302 bzw. 318 Ausgabetokens bei einem Limit von 6400. Die Belege summieren sich auf 0,000182780 USD und 8,069 Sekunden. Die Engine erfasste 8,575 Sekunden für die Extraktion.

## Warum die Prüfung scheitert

Angebotskennung, Sprecher, Teilnehmer und `accept` stimmen. Leere `terms` sind bei Annahme korrekt. Die folgenden Einzelprüfungen verwenden `reactionError` aus `src/v4/surrender.js`.

| Eingereichte Zitate | Ergebnis |
|---|---|
| Beide echten Antworten | Der Hauptbeleg ersetzt zwei Absatzgrenzen durch Leerzeichen. Bereits die wörtliche Suche scheitert in Zeilen 48 und 294. Die Fehlermeldung nennt zugleich den hier korrekten Sprecher. |
| Langer Hauptbeleg mit echten Umbrüchen und gültigem Teilnehmerbeleg | Zwei Redepassagen und der Schlusssatz überlappen mehrere Einträge. Zeilen 250–287 und 328 verlangen genau einen zugeordneten Eintrag. |
| Nur Hauptbeleg auf den Schlusssatz gekürzt | Das Teilnehmerzitat ersetzt einen Absatz durch drei Punkte. Zeile 377 verwirft es. |
| Schlusssatz in beiden Feldern | Zeile 379 erlaubt denselben Beleg für den Sprecher selbst. Die gesamte Prüfung einschließlich widersprechender Entscheidungen besteht. |

## Was im Spiel geschah

M44 schrieb ausschließlich `extract.failed`. Gegenüber M43 kam im Zustand nur `last.extract_error` hinzu. Vor S7 bis S13 erschien **Apply again** im Paneltext. Der Runner filterte `#avereth-action-retry` jedoch aus der Liste bedienbarer Elemente. Siehe `tools/st_live/live/stage_player.mjs`, Zeilen 18–20 und 67–69, sowie die sieben gespeicherten Bildschirmlisten.

- **S8** Alaric bekräftigte die Zahlung im Freitext. Der erste Plan endete leer am Limit von 2000 Tokens. Der zweite enthielt ein neues `surrender` mit Übergabe. Die offene Verhandlung blockierte es gemäß `src/v4/runtime.js`, Zeilen 333–336. M45 und M46 buchten nichts.
- **S9** Der bedienbare Knopf **↻ Retry** zielte auf die Neugenerierung in SillyTavern gemäß `src/ui/stage/frame.js`, Zeilen 44 und 512. Es folgte kein Spielmodellaufruf. Chatrevision und Zustand blieben gleich. **Apply again** hätte über `index.js`, Zeilen 179–194, die bestehende Antwort erneut lesen lassen.
- **S12 und S13** Erst entwarf der Spieler den Abbruch mit **End negotiations**, dann bestätigte er ihn mit **Send action**. M47 enthält `negotiation_answer` mit `accept=false`. Die Initiative lief weiter. Der Räuber verursachte mit Long Lunge 26 Schaden bei 17 HP. Der Tod stand bereits vor der Erzählung M48 fest. Siehe `src/engine.js`, Zeilen 201–202 und 942–975.

## Gegenprobe auf getrennten Chatkopien

Die Originalantworten reproduzieren über `runExtraction` den gespeicherten Zustand von S6 einschließlich Prüfsumme. Für die Gegenprobe ersetzt das Skript ausschließlich `evidence` und `members[0].evidence` durch den einmaligen Schlusssatz aus M44. Die Engine selbst übernimmt den Transfer.

| Zustand | Nach M44 real | Nach M47 real | Gegenprobe nach M44 oder M46 |
|---|---|---|---|
| Ergebnis | Angebot offen | Alaric tot | Kampf durch Einigung beendet |
| HP und Gold | 17 und 50 | 0 und 50 | 17 und 0 |
| Besitzer der zwei alten Hauer | Alaric | Alaric | Räuber, dazu 50 Gold |
| Zug, Spielminute, Zufallszähler | 21, 822, 15 | 22, 823, 16 | 21, 822, 15 |

Beide Gegenproben ergeben denselben validen, erneut ladbaren Zustand. Beutel, zwei gewöhnliche Hauer und 35 XP bleiben erhalten. Die Engine verhindert eine doppelte Übernahme. Ab M47 sperrt sie auch im echten Verlauf die Neuauswertung von M44. Der Versuch belegt die mögliche Einigung. Ob eine weitere echte Modellantwort sie erzielt hätte, bleibt offen. Der Spielstand blieb unverändert.

## Nächster Versuch

Im bestehenden Ersatzversuch den konkreten Zitatfehler zurückmelden und den kürzesten vollständigen, eindeutig zugeordneten Originalsatz verlangen. Derselbe Sprecher darf diesen Satz in beiden Feldern verwenden. Unabhängige Teilnehmer brauchen eigene Belege. Gegenangebote, Widersprüche, Sprecherbindung und Besitz weiterhin am gesamten Text und am offenen Angebot prüfen. Bei Unsicherheit bleibt die Entscheidung offen.

Im Runner gezielt **Apply again** zur ausdrücklichen Wahl anbieten, wenn die Oberfläche diese Aktion freigibt. Die Sperren in `reopenExtraction` beibehalten. In der Anzeige erneutes Lesen, Neugenerierung und Rückzug samt fortgesetztem Kampf verständlich unterscheiden.

## Nachvollziehen

Aus diesem Ordner mit Node 24 und der unveränderten Engine auf `1e330921` ausführen.

```sh
node replay.mjs /pfad/zu/avereth-engine | diff -u beleg.json -
```

[Das Skript](replay.mjs) liest [IrisR](../kampagnen/IrisR/) oder den als zweites Argument angegebenen Kampagnenordner. Es akzeptiert komprimierte und offene Rohdaten. [Der Nachweis](beleg.json) enthält die Prüfsummen der entpackten Daten, die beiden Antwortprüfsummen, Zitate, Kontrollen und Ereignisse. Eine leere Differenz bestätigt die Reproduktion. Der Versuch benötigt weder Netzwerk noch Modellzugriff.
