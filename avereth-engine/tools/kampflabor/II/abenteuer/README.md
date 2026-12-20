# 223 Abenteuer mit einer Rogue in den Old Crown Catacombs

**Der interessanteste Zug war der Rückweg.** Die Rogue kann nach geglückter Flucht den Auftrag behalten, mit knappen Ressourcen das Tor erreichen und auf denselben verwundeten Warden treffen. Die Gildenbank gibt Kraft zurück. Unterdessen können andere Gruppen Plätze und Gegner übernehmen. Das macht Erholung zu einer Entscheidung mit Folgen, auch ohne neue Kampfressource.

## Aufbau und Grenzen

* F-Rang, Reedwatch, Start um 09:00 mit Level 1, 80 HP, 100 STA, 50 Gold und 20 Pfeilen. Registrierung für 20, Novice-Brett, Annahme von *Bounty on the Gallery Warden*, Kauf **eines** Heiltranks am örtlichen Alchemieschalter für 24. Gleicher Kauf auch bei Verzicht auf Einnahme. Zahlung von 165 bei Rückgabe, Endbestand dann 171 Gold. Tod lässt den Auftrag aktiv, Aufgabe in der Gilde beendet ihn ohne Lohn.
* Prototypen sind Entscheidungsregeln auf dem Host. Kampfsystem, Gegner, Preise, Zufallswürfe und Fortschritt kommen aus dem Spiel. `Chat4` mit organischer Ortskenntnis, natürlichem Brett und `playHud` spielt die Kampagne von der Klassenauswahl an. Modellteile sind lokal geskriptet. Wegtexte fügen keine freiwilligen Begegnungen hinzu. Ein unterbrochener Weg benötigt eine weitere legale Bewegung. Beim unterbrochenen Lager meldet die geskriptete Antwort genau den von der Engine angekündigten Gegner. Keine Aussage über Erzählqualität oder freiwillige Entscheidungen echter Spieler.
* Vorversuche mit kleinen Seednummern bis 26 dienten der Entwicklung. Für die Zählung wurden alle 52 Seeds 6101–6152 am Brett geprüft. 18 boten genau diesen Auftrag an. Aufnahme vor dem ersten Kampf. Auf jedem Brett acht Startregeln, dann zwei nachträgliche Kontrollen der Zielreihenfolge. Die 43 Zusatzläufe wiederholen **nur** tatsächlich erreichte Abzweigungen auf denselben Starts. 144 + 36 + 43 = 223 vollständige Durchläufe und 426 + 103 + 144 = 673 beendete Begegnungen. Es bleiben 18 verschiedene Starts in einem Dungeon. Gleiches Seed garantiert nach einem anderen Zug keine identischen Folgeproben. Kleine, explorative Stichprobe ohne unabhängige Bestätigung.
* Schusspriorität Power Shot, Reedline Shot, Bow Shot nach gültiger HUD-Auswahl. Erstes sichtbares Ziel, außer wo angegeben. Nach Räumen freie Punkte auf AGI und verfügbare Pfeile bergen. Gefahrenschwelle absolut 40 HP. Kein Zugriff auf kommende Würfel oder gegnerische HP für Entscheidungen. `whole` prüft Chat, Zustand, vollständiges Speichern und erneutes Falten sowie die Goldbuchungen. Zusätzlich prüft der Lauf unter anderem eindeutige Kills, Munitionsbilanz, Vertragsstatus und genau eine Zahlung bei Erfolg.

## Die ersten 180 Abenteuer

Die drei Ausgänge sind disjunkt. HP und STA sind Mittelwerte **nur bei Auszahlung**. [Hauptfeld](ergebnisse.csv) und [nachträgliche Gegenprobe](reihenfolge.csv) enthalten jeden Lauf. [Auswertung](auswertung.mjs) trennt die Ressourcen auch für Tote und Rückkehrer ohne Lohn.

| Regel je 18 Starts | Bezahlt | Aufgegeben | Tot | HP / STA bezahlt |
|---|---:|---:|---:|---:|
| `direct` offen | 10 | 0 | 8 | 31,1 / 9,6 |
| `sneak` schleichend | 12 | 0 | 6 | 58,0 / 23,0 |
| `eyes` schleichend, unaufmerksames Ziel bevorzugt | 12 | 0 | 6 | 58,0 / 23,0 |
| `drink` offen, Trank und Schuss in einer Phase bei Gefahr | 13 | 0 | 5 | 31,7 / 10,0 |
| `belt` wie eyes, Trank und Schuss bei Gefahr | 16 | 0 | 2 | 46,8 / 19,8 |
| `room` wie eyes, Trank bei Gefahr erst zwischen Räumen | 14 | 0 | 4 | 52,9 / 20,6 |
| `flee` offen, bei Gefahr im laufenden Kampf Flucht versuchen, zurück und aufgeben | 4 | 11 | 3 | 52,0 / 15,0 |
| `leave` wie eyes, gleiche Fluchtregel | 10 | 3 | 5 | 64,0 / 25,6 |
| `last` offen, letztes Ziel | 8 | 0 | 10 | 41,8 / 14,5 |
| `shadow` schleichend, letztes Ziel | 13 | 0 | 5 | 66,5 / 27,2 |

**Hinterhalt und Fortschritt.** In [6129 offen](6129-direct.tsv) kostet der Auftrag neun Schüsse und 66 HP. Beim [Schleichen](6129-sneak.tsv) fallen im ersten Raum drei Skelette durch Eröffnungen mit 48, 42 und 30 tatsächlichem HP-Verlust. Jeder Treffer beendet eine eigene Begegnung. Am Ende bleiben 80 HP, 38 STA und 19 Pfeile statt 14 HP, 6 STA und 14 Pfeilen. Zwei Minuten mehr, dieselben fünf Gegner, Power Shot mit 90 statt 54 Übungspunkten.

In allen neun beidseitig bezahlten Paaren `direct` / `sneak` bleiben beim Schleichen mehr HP. Bei je 45 eigenen Kills steigen Präzisionsbelege von 27 auf 40, Power-Shot-PP von 486 auf 720 und Fälle mit Proficiency 2 von null auf fünf. Sieben von 18 Schleichläufen erreichen schon im ersten Raum zwei Präzisionsbelege. Das reicht für die Nachweisschwelle von [classPaths](../../../../src/v4/class_growth.js), die Evolution selbst wurde hier nicht erreicht. Mehr Belohnungsquellen für dieselbe Gegnergruppe sind ein Designrisiko. Es gab keine doppelt abgerechneten Kills.

**Zielwahl.** `eyes` änderte kein einziges Eröffnungsziel. [Stealth](../../../../src/checks.js) prüft einmal gegen den besten Beobachter. Bei frischen Gruppen sind nach Erfolg alle unaufmerksam, bei Misserfolg bemerkt einer den Spieler und die anderen sind misstrauisch. Diesen zusätzlichen Filter fallen lassen. Die umgekehrte Reihenfolge liefert dagegen offene Siege nur für das erste Ziel auf 6121, 6124 und 6149 und nur für das letzte auf 6116. Schleichend gewinnt `shadow` zusätzlich 6127, aber in zwölf gemeinsam gewonnenen Läufen liegen seine End-HP fünfmal höher, fünfmal gleich und zweimal niedriger. Hinweise zu konkreter Gefahr oder Reichweite wären eine aussichtsreichere Hilfe als eine starre Zielreihenfolge.

**Das knappe Fenster in 6110.** Nach misslungenem Anschleichen stehen in Zug 12 noch zwei Skelette vor der Rogue mit 24 HP. [Trank und Schuss](6110-belt.tsv) bringen 13 HP, danach gehen 25 und später neun verloren. Mit drei HP gelingt die restliche Mission durch Hinterhalte. [Auf das Raumende warten](6110-room.tsv) endet tödlich. [Flucht](6110-leave.tsv) scheitert mit 54 gegen 40, die nächsten beiden Treffer kosten genau 24. Bei `belt` kommen gegenüber `room` zwei Erfolge hinzu, doch auf den 14 gemeinsamen Erfolgen bleiben viermal weniger HP und zehnmal gleich viele. Späteres Trinken kann nach Stufenaufstieg stärker heilen.

Die [offene Variante](6110-flee.tsv) erreicht einen anderen Zustand, flieht mit 25 HP und behält Level 3 aus dem ersten Kill. Die abgebrochene Begegnung bringt weder Power-Shot-PP noch Präzisionsbeleg. Bei `flee` wählen 14 von 18 überhaupt die Flucht, elf schaffen sie. Bei `leave` sind es acht und drei. Die gefährlichen Situationen unterscheiden sich. Daraus lässt sich kein Malus auf Flucht nach Schleichen ableiten.

## Eigene Unterreihe mit Lager und Rückkehr

[43 weitere vollständige Abenteuer](rast.csv) mit [Prüfung der gleichen Zugfolge vor der Abzweigung](rast.mjs). Die Vergleichsregeln `room`, `eyes` und `flee` werden aus der ersten Reihe wiederverwendet.

**Lager im Dungeon.** Fünf Starts erreichen das erste legale Trankfenster zwischen Räumen. Bei Verzicht und sofortigem Weitergehen werden zwei bezahlt, beim Trank vier. An derselben Stelle bringt `#wait 120` drei und `#rest 120` fünf Auszahlungen. Übrige Ausgänge sind Tode. In beiden Zeitvarianten bleibt der Trank erhalten. Die Rast bringt viermal 18–19 HP und 48–72 STA. In 6127 genügen selbst 15 HP aus dem Trank nicht, die Rast ermöglicht die Abgabe mit 29 HP und 57 STA. Der Vergleich zu gleich langem Warten isoliert die Erholung besser als sofortiges Weitergehen.

**Ein Einwand gegen „ein Beleg pro Raum“.** In [6134](6134-camp.tsv) enden beide Zeitvarianten schon nach 54 Minuten durch PULSE. Im Lager gibt es nur 8 HP und 45 STA zurück. Der Gravekeeper kommt jetzt in den ersten Raum statt später auf dem Weg zu stehen. Zwei echte Gruppen am selben Ort. Der reine Ortsdeckel würde dem Lauf einen Beleg nehmen. Eine zweite Kontrollzählung pro tatsächlich besiegter Dungeon-Gruppe erhält alle drei. Bei den neun gemeinsamen Erfolgen offen und schleichend oben ergäbe sie jeweils 27. Beide Zählungen laufen ausschließlich zur Diagnose nach dem Kampf. Die Engine schreibt unverändert alle echten Belege und PP.

**Die elf gelungenen offenen Fluchten.** Rückkehr zur Gilde wie in `flee`, Auftrag aktiv lassen, genau ein zweiter Versuch ohne weitere Flucht oder Trank. Bei vollem Tor zurück zur Gilde und aufgeben. Die Zeitkontrolle wartet auf der Gildenbank statt zu rasten. „Fremde Gruppe“ zählt Durchläufe mit mindestens einem von einer anderen Gruppe übernommenen Dungeon-Slot am Ende.

| Regel | Bezahlt | Aufgegeben | Tot | Fremde Gruppe | HP / STA bezahlt |
|---|---:|---:|---:|---:|---:|
| `returnNow` sofort ab Gilde | 8 | 1 | 2 | 1 | 18,3 / 24,5 |
| `returnWait` 120 min warten | 8 | 1 | 2 | 5 | 18,5 / 29,0 |
| `returnRest` 120 min rasten | 10 | 1 | 0 | 5 | 30,7 / 61,3 |

* Bei allen 30 geglückten Wiedereintritten stimmen Gegner-IDs und gespeicherte HP am Ort der Flucht überein. In [6149](6149-returnRest.tsv) gelingt der zweite Fluchtversuch mit einem verbliebenen HP. Nach der Bank sind es 20. Der Warden hat weiterhin nur 23 HP, der nächste Schuss beendet den Kampf. Auch ohne Rast hätte es hier gereicht.
* In 6117 und 6121 rettet die Gildenrast die Abgabe gegenüber beiden Kontrollen. In [6116](6116-returnRest.tsv) ist das Tor in allen drei Fällen voll. In [6110 nach Rast](6110-returnRest.tsv) hat eine andere Gruppe den Gravekeeper übernommen. Vier eigene Kills und 36 PP statt fünf und 54 bei sofortiger Rückkehr, gleicher Lohn.
* Ab **allen** 18 offenen Starts ergibt die zusammengesetzte Regel „fliehen und nach Rast wiederkommen“ 14 bezahlte Aufträge, eine Aufgabe und drei Tote. Vier Auszahlungen ohne Flucht und drei vor erfolgreicher Flucht Gestorbene gehören zum Nenner. Diese Rechnung ist keine weitere Simulationsserie.

## Konsequenzen und Reproduktion

Den Wechsel von Kampf zu Rückzug und Wiedereinstieg im HUD lesbar machen. Ein kleiner erster Schritt wäre, beim Rückzug den weiter aktiven Auftrag, bisherige Fortschritte und die unsichere Wiederkehr zu benennen. Erholungsort, Zeitbedarf und Unterbrechbarkeit vor der Wahl anzeigen. Für die Balance separat prüfen, ob 120 Minuten regelmäßig zu wenig kosten oder ob Konkurrenz und Fristen ausreichen. Das vorliegende Kopfgeld bietet keine belastbare Fristenprobe.

Hinterhalte erhalten. Als nächste, aufwendigere Probe Progression an die tatsächliche Gruppe im jeweiligen Zyklus binden. Erst prüfen, welche Meisterschaft gezielt pro erfolgreicher Eröffnung wachsen soll. Die hier getestete Zuordnung über besiegte IDs hat pro Beleg genau einen passenden Slot. Sie reicht für gemischte Wellen, mehrere gleichzeitige Gruppen, Unterstützung ohne Kill und die freie Welt noch nicht. Keine Produktänderung und kein Eingriff in Spielstände.

Alle Aufrufe laufen im Verzeichnis dieser Datei mit Node 24.22.1 ohne Netzzugriff oder Modellaufrufe.

```sh
node --test run.test.mjs
node run.mjs | diff -u ergebnisse.csv -
node run.mjs reverse | diff -u reihenfolge.csv -
node rast.mjs | diff -u rast.csv -
node auswertung.mjs
node run.mjs 6110 belt | diff -u 6110-belt.tsv -
```

`minute` ist die Spielminute ab Mitternacht, Start bei 540. `costs` summiert protokollierte STA-Kosten, `healing` nur Trankheilung, `during` den Verbrauch beim Schießen, `retargets` abweichende Eröffnungsziele und `breaks` Fluchtversuche. `pp` und `prof` beziehen sich nur auf Power Shot. `proof` zählt tatsächliche Präzisionsbelege, `roomProof` und `slotProof` die beiden Kontrollzählungen. `at` und `start` betreffen die Pausenentscheidung, `elapsed` die tatsächliche Pausendauer, `wander` den umherziehenden Gegner, `blocked` das volle Tor und `taken` fremd belegte Slots.
