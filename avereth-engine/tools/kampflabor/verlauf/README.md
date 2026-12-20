# Bis zur Auszahlung oder zum Tod

Wie teuer ist ein unnötiger Zauber am Ende eines Dungeons? Diese Reihe spielt den GD5-Bestand auf [418d98af](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/418d98af5fbfe6df99265c36a1729395a3241df7) mit ausgeschalteten Versuchsfunktionen. Eine Figur beginnt auf L1 vor Alderwatch. Sie tritt der Gilde bei, folgt der Spur der Cider Vole, kassiert den Jagdlohn und übernimmt die erste Etage der Old Crown Catacombs. Dort folgen zwei Begegnungen mit Skeletten und der Gallery Warden. Wer überlebt, kehrt zur Halle zurück und rechnet den Auftrag ab.

## Die Entscheidung im ersten Raum

Seed 3, Waybinder, zwei Zweiergruppen vor dem Wächter. Nach der Jagd bleiben 80 HP und 58 MP, am ersten Skelettpaar sind es 60 MP. Beide sprinten vor dem ersten eigenen Zug aus MEDIUM bis zum Kontakt heran. Eine Arcane Wave tötet das schwächere Skelett. Das andere hat noch 22 HP. Es trifft für 17. Was lohnt sich jetzt?

- [Die Lanze hinterher](gemischt.tsv) kostet 16 MP. Nach zwei weiteren Wellen im nächsten Raum sind beim Wächter nur 9 MP übrig. Der Grundangriff lässt ihm nach zwei Treffern vier Lebenspunkte. Er kommt zweimal zum Schlag. Bei der Auszahlung steht der Magier mit 5 HP da.
- [Der Grundangriff](reserve.tsv) räumt die 22 HP ebenfalls ab. Die gesparten 16 MP reichen im letzten Raum für eine Lanze. Sie nimmt dem Wächter 70 seiner 84 HP, den Rest erledigt der Grundangriff. Diesmal schlägt er einmal zu. Es bleiben 23 HP. In beiden Durchläufen stehen am Ende **74 MP Verbrauch**, 12 MP Rest, L6 und 260 Gold. Schon die Würfe im Zwischenraum unterscheiden sich. Der Vorteil stammt hier aus dem Zeitpunkt der Ausgaben und dem folgenden Verlauf.
- [Konsequent auf Einzelziele](lanze.tsv) kostet allein im ersten Raum drei Lanzen, die zweite davon für zwei Rest-HP. Der Wächter beendet den Lauf. [Mit voriger Rast](rast.tsv) gehen dieselben Prioritäten auf. Der Erfolg kostet eine Stunde auf der Gildenbank, der Spieler kehrt mit 18 HP und 6 MP zurück.

## Versuch

[Das Skript](run.mjs) nutzt den [Chat-Host](../../../tests/v4/harness.js) und [HUD-Aktionen](../../../tests/v4/walk_route.js). Startort, Seed, Freitextantworten und Entscheidungen sind vorgegeben. Die Figur muss Orte wie bei einem gewöhnlichen Start kennen oder entdecken. Lokale Skripte ersetzen Modellantworten, etwa für Reise, zehn Minuten Suche oder eine PULSE-Szene. Die Engine erzeugt Brett, Beute, Kämpfe und Abrechnung. Keine eingesetzten Gegner, Zusatzmittel, ausgeschalteten Würfe oder vorgegebenen Level. Jeder Lauf prüft das Ende mit [whole](../../../tests/v4/chain_lib.js), einschließlich Validierung, Goldbilanz und erneutem Aufbau aus dem JSON-Chat.

Für 16 der Seeds 1–26 liegt der Auftrag zur Räumung am Brett. Diese 16 Bretter bestimmen die Stichprobe vor dem ersten Kampf. Jeder Seed läuft mit vier Regeln, jeweils direkt oder nach 60 Minuten Rast zwischen Jagd und Folgeauftrag. 128 vollständige Bögen einschließlich Todesfällen. Ein Probelauf mit Seed 3 half beim Entwurf. Dieser Seed ist einmal je Variante enthalten. Keine repräsentative Stichprobe für alle Orte. Derselbe Start garantiert nach geänderten Aktionen keine identischen Folgeziehungen. PULSE und Belegung wirken nach den GD5-Regeln.

- **lance** priorisiert Flame Lance. Jede Variante greift das erste verfügbare Kreaturenziel an und fällt bei zu wenig MP auf Basic Attack zurück.
- **mixed** wählt bei mindestens zwei Gegnern im Zielband Arcane Wave, sonst Flame Lance.
- **step** hängt bei legaler Kombination an mixed einen Rückschritt vom Ziel an. Der gewählte Schritt kann durch das Ende des Kampfs entfallen.
- **reserve** nutzt dieselbe Gruppenregel wie mixed. Gegen ein Einzelziel fällt nach dem Eröffnungszug desselben Kampfs die Wahl auf Basic Attack.

Alle tragen Runenbuch und Starterrobe. Freie Punkte gehen nach der Jagdabgabe und zwischen den Dungeonkämpfen in INT. Kein Trank, keine Flucht, keine Pause im Dungeon. Die Sterberate misst daher auch diese Risikowahl.

## Ergebnisse der ersten 16 Bretter

| Strategie | Ohne Rast abgeschlossen | HP / MP bei Erfolg | Mit Rast abgeschlossen | HP / MP bei Erfolg |
| --- | ---: | ---: | ---: | ---: |
| lance | 6/16 | 24,8 / 6,8 | 10/16 | 24,7 / 6,9 |
| mixed | 11/16 | 17,3 / 11,4 | 15/16 | 31,7 / 11,9 |
| step | 11/16 | 17,3 / 11,4 | 15/16 | 31,7 / 11,9 |
| reserve | 14/16 | 17,8 / 13,1 | 14/16 | 22,8 / 29,1 |

HP und MP sind Mittelwerte nur nach Abgabe. Sie sind durch den Ausfall harter Fälle verzerrt. Deshalb zusätzlich der Paarvergleich ab gleichem Start, Tod als 0 HP gezählt.

- Ohne Rast hat reserve gegenüber mixed fünfmal mehr und einmal weniger HP, in zehn Fällen Gleichstand. Nur reserve schafft drei weitere Abschlüsse. Im direkten Vergleich gewinnt mixed keinen hinzu. Mit Rast dreht sich das Bild auf einmal mehr, neunmal weniger, sechsmal gleich. Bei Seed 26 schafft mixed die Abgabe, reserve scheitert. Die Gildenbank macht einen wenig sparsamen Stil konkurrenzfähig.
- Der automatische Schritt bringt in 32 Paaren bei 209 kombinierten Eingaben und 87 tatsächlich gebuchten Schritten **keinen Unterschied** in den erfassten Endwerten gegenüber mixed. In den engen Gängen schließt ein Gegner aus SHORT die Lücke und schlägt zu. Vor dem Ausweichen sollte die Vorschau zeigen, wer anschließend noch herankommt. Die Probe sagt wenig über Fernkämpfer oder einen Schritt *vor* dem Angriff aus.
- In den 96 erfolgreichen Durchläufen verbucht die Engine jeweils vier Arcane-Belege. Die Skilldaten unterscheiden die Stile feiner. Seed 3 ohne Rast bringt bei mixed und reserve jeweils 36 PP für Welle und Lanze, beim Grundangriff 18 bzw. 36 PP. Dazu kommen ein bzw. zwei Paarbelege. [Die Kombinationsprüfung](../../../src/v4/skill_growth.js) benötigt für eine passende Entwicklung weitere Eigenschaften wie Schutz oder Bewegung. Mehr beobachtete Paare bedeuten keine automatische neue Technik. Einmal pro Raum zu sparen rechtfertigt für sich auch keine neue Klasse.

**Gegenbeispiel zur Sparroutine.** [Seed 26 mit Rast](risiko.tsv), Zug 23. Magier 16 HP, 24 MP, Wächter 51 HP. Alle bisherigen Schritte beider Verläufe stimmen überein. Der [sparsame Abschluss](risiko-reserve.tsv) trifft für 41. Der Wächter bleibt stehen und tötet den Magier, der noch 24 MP hat. Die zweite Lanze besiegt ihn im selben Zug. Diese Lage macht eine Risikoanzeige plausibel. Ob Gegner-HP als Zahl sichtbar sein sollen, bleibt offen. Die getesteten Entscheidungen brauchen nur Gruppe, Zielband, eigene Ressourcen und die bisherigen eigenen Aktionen.

## Zweiter Versuch

Die ersten Ergebnisse waren bereits bekannt, als die zusätzliche Regel festgelegt wurde. Für die Seeds 27–52 galt dasselbe Auswahlkriterium. **urgent** spart wie reserve, wechselt aber bei höchstens 30 eigenen HP zu mixed. Beide Vergleichsstile und beide Rastzeiten wurden erneut gespielt. Die HP-Grenze ist eine einfache Heuristik.

| Strategie | Ohne Rast abgeschlossen | HP / MP bei Erfolg | Mit Rast abgeschlossen | HP / MP bei Erfolg |
| --- | ---: | ---: | ---: | ---: |
| mixed | 16/19 | 25,0 / 11,8 | 18/19 | 34,2 / 14,8 |
| reserve | 16/19 | 26,3 / 12,8 | 18/19 | 30,3 / 27,2 |
| urgent | 16/19 | 26,3 / 11,8 | 19/19 | 29,4 / 18,9 |

Der Vorteil der Sparroutine bei knappen MP hat sich auf den 19 weiteren Brettern **nicht bestätigt**. Ohne Rast scheitern alle drei Stile auf denselben Seeds 34, 43 und 52. Mit Rast hat urgent bei 18 Paaren dieselben End-HP wie reserve und zahlt im Mittel 84,3 statt 75,9 MP über alle 19 Anläufe. Ein einziger zusätzlicher Abschluss rechtfertigt keine feste Schwelle im Spiel.

Dieser einzelne Fall zeigt aber die ganze Entscheidung. [Seed 52, mit Rast](notfall.tsv). Bei noch 42 eigenen HP schlägt urgent in Raum zwei mit dem Grundangriff die restlichen neun HP weg. Das lässt 43 MP für den Wächter übrig. Nach einer Lanze und der Antwort des Wächters hat der Magier 13 HP und 27 MP. Der Wächter hat noch 42 HP. Wer jetzt weiter spart, trifft für 40 und stirbt. Die zweite Lanze sichert die Auszahlung. Wer bereits im zweiten Raum für neun HP eine Lanze verbrauchte, dem fehlen jetzt die MP für die zweite.

**Empfehlung für einen Spieltest.** Den Preis einer Aktion in der vorhandenen Vorschau als verbleibende Anwendungen einer gewählten Technik zeigen. Zum Beispiel „Danach reicht dein Mana noch für eine Flame Lance.“ Der Spieler kann selbst entscheiden, was er zurückhalten möchte. Zuerst prüfen, ob Spieler Raum zwei und den Wächter als zusammenhängende Ressourcenentscheidung verstehen. Keine automatischen Wechsel und kein Wissen über ungesehene Räume. Die Testreihe belegt den Wert des Timings in Einzelfällen. Sie liefert keine menschliche Bewertung der Anzeige.

### Wiederholung

Im Verzeichnis `avereth-engine/tools/kampflabor/verlauf` mit Node 24.22.1, offline. Die vollständigen Kampagnen sind langsamer als einzelne Engine-Duelle. Beide Auswertungen lesen die abgelegten CSV-Dateien.

```sh
node run.mjs | diff -u ergebnisse.csv -
node run.mjs check | diff -u validierung.csv -
node auswertung.mjs
node auswertung.mjs check
node run.mjs 3 mixed 0 | diff -u gemischt.tsv -
node run.mjs 26 reserve 60 | diff -u risiko-reserve.tsv -
```

[Erste Reihe](ergebnisse.csv) · [Zweite Reihe](validierung.csv) · [Auswertung](auswertung.mjs)

`complete` setzt den vollen Etagenlohn voraus. `minute` ist die absolute Spielminute seit Mitternacht, Start bei 540. `inputs` zählt Kampfeingaben samt Jagd, `spent` die MP-Kosten aus den eigenen Angriffsprotokollen, `hits` deren einzelne Zieltreffer. `attempts/moves` zählen gewählte und gebuchte Rückschritte. PP sind die Endstände innerhalb der jeweiligen Proficiency-Stufe, keine kumulative Summe über Stufen. `arcane` zählt belastbare Quellen für den Weg, `pairs` Paarmarken. Die Tabellen mit Einzelzügen geben den Zustand nach der Aktion wieder, einschließlich Reaktionen bis zur nächsten Eingabe. `#assign` erhöht den Zugzähler nicht.

Die zweite Reihe lief beim ersten Versuch in eine Reiseunterbrechung auf Seed 37. Das Skript wollte zu früh abrechnen. Der korrigierte Lauf schickt bei einem solchen Stopp eine zweite zulässige Wegeingabe. Die offline vorgegebene Antwort lässt keine zusätzlichen Straßenfiguren auftreten. Die Briganten-Vorgabe von PULSE löst damit keinen eigenen Kampf aus. Das begrenzt die Aussage zu Reiserisiko und Zeitkosten. Der abgebrochene Lauf zählt nicht mit.
