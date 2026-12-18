# Kampffolgen · Zwischenbefund H

Die kurze Folge ist für alle drei Kandidaten gut machbar. In der langen Folge hat Wacht die wenigsten Tode. **Der deutlichste Unterschied zu Spur steckt im letzten Kampf des allein reisenden Mage.** Beim Warrior mit demselben Trankvorrat geht Flut ein höheres Risiko ein, ohne dort öfter ans Ziel zu kommen.

## Was verglichen wurde

`H_chain`, Quellstand `e051ac7ca`, Seedbasis 202214. Das Archiv enthält 4.608 vollständige Runnerjobs mit vier Workern in 62,942 Sekunden. Je Strecke und Arm gibt es drei Klassen, zwei Startsets, solo oder mit einem Warrior, Rast erlaubt oder aus, jeweils 32 Starts. Das ergibt 768 Beobachtungen je Strecke und Arm aus **96 verschiedenen Seeds**. Jede geplante Zelle hat dasselbe Gewicht. Der Vorrat von null oder zwei Heiltränken wechselt mit der Parität von Strecke, Set, Begleitung und Rastregel. Ein Wechsel nur der Rastregel würde hier zugleich den Vorrat ändern.

Stufe, Startausrüstung und Vorrat sind vorgegeben. Die Engine bucht Kämpfe, Zeit, Verbrauch, XP und Stufenanstiege fortlaufend. Erlaubte Rast greift in diesen Ketten erst unter 60 % HP und zielt auf 90 % bei höchstens acht Stunden pro Pause. Das misst Belastung unter festen Startbedingungen. Die separate Dungeonprobe prüft Kaufkraft, Zugangsrecht und tatsächlichen Gildenlohn.

An der Furt auf L7 folgen auf einen Banditen zwei Wassergegner. Alle drei Pakete schließen jeweils 768 von 768 Folgen ab. Bei Flut rasten sieben Warrior, bei den beiden anderen Armen niemand. Diese Furt testet normale ältere Gegner. Zur Auswahl des Pakets trägt sie wenig bei.

## Die Gruft auf L22

Die Reihenfolge ist fest. Auf zwei Skelette und einen Geist folgen Schamane und gepanzerte Bestie gemeinsam. Zuletzt kommt ein Elitebär. Alle Figuren überstehen die ersten beiden Kämpfe. Die beiden Spalten zu den einzelnen Kämpfen zählen jeweils Flucht oder Tod.

| Arm | Abschlüsse | Tod | Flucht | Aus in Kampf 3 | Aus in Kampf 4 | Zeit p50 / p90 in Minuten | PC-XP im Mittel |
|---|---:|---:|---:|---:|---:|---:|---:|
| Spur | 565 | 49 | 154 | 119 | 84 | 4 / 605 | 4.940 |
| Wacht | 583 | 28 | 157 | 95 | 90 | 4 / 546 | 5.111 |
| Flut | 589 | 36 | 143 | 84 | 95 | 4 / 665 | 5.166 |

Alle Tode betreffen Solostarts ohne erlaubte Rast. Mit erlaubter Rast schließen Spur und Wacht je 382/384 sowie Flut 379/384 ab. Tatsächlich rasten 212, 225 und 211 Figuren. Bei Wacht dauert die Hälfte dieser 384 Folgen höchstens 244 Minuten, ohne Rast höchstens vier Minuten. Mit Begleitung schafft Wacht 359/384 bei durchschnittlich 3.968 persönlichen XP, solo 224/384 bei 6.254 XP. Hier wirken Überlebenschance und Aufteilung der Kampf-XP in verschiedene Richtungen. Auch bei abgebrochenen Folgen zählt bereits gebuchte Erfahrung.

### Gepaart am selben Start

Gegenüber Spur gewinnt Wacht 29 Abschlüsse und verliert 11. Die Differenz beträgt +2,34 Prozentpunkte mit einem näherungsweisen 95-%-Intervall von +0,75 bis +3,94. Bei Flut stehen 27 gewonnene drei verlorenen Abschlüssen gegenüber, +3,12 Punkte (+1,92 bis +4,33). In den 554 beziehungsweise 562 beidseitig abgeschlossenen Folgen gibt es im Mittel **keinen zusätzlichen XP-Ertrag**. Den höheren Gesamtmittelwert erklären die unterschiedlichen Kampfverläufe.

Gegenüber Wacht gewinnt Flut zehn und verliert vier Abschlüsse, +0,78 Punkte (−0,23 bis +1,80). In elf Paaren wird eine Flucht zum Tod, in drei Paaren geschieht das Gegenteil. Die Differenz beim Todesrisiko beträgt +1,04 Punkte (+0,10 bis +1,98). Die Intervalle verwenden die Streuung der paarweisen Differenzen mit Gruppierung aller Beobachtungen desselben Seeds. Seltene Übergänge bleiben unsicher.

### Wo die Entscheidung kippt

* Mage, solo, Flame Lance und Arcane Wave, zwei Tränke, ohne Rast. Bei Spur enden 21 Starts mit Tod und vier mit Flucht am Bären. Sieben von 32 gelingen (Wilson 95 % von 11 bis 39 %). Wacht und Flut gewinnen jeweils alle 32 (89 bis 100 %). In dieser einen Zelle liegen alle 25 zusätzlichen Mage-Abschlüsse je Paket. Mit Arcane Ward statt Arcane Wave und **ohne Vorrat** scheitern alle drei Pakete 32-mal.
* Warrior, solo, Cleave und Guard, zwei Tränke, ohne Rast. Spur und Wacht fliehen in allen 32 Fällen. Flut verbraucht durchschnittlich 1,94 Tränke, flieht 22-mal und stirbt zehnmal. Ein zusätzlicher Abschluss gelingt keinem Paket.
* Rogue mit Warrior, Fan of Blades und Evasive Step, ohne Rast oder Vorrat. Wacht verliert am Bären sieben der 19 Abschlüsse, die Spur und Flut hier erreichen. Alle sieben enden mit Flucht.

Für die endgültige Wahl spricht in dieser Belastungsprobe mehr für Wacht als für Flut. Die relative Heilung beider Pakete ist eine prüfbare Erklärung für den Mage-Befund. Die Pakete unterscheiden sich zugleich bei Schutz, Bewegung und Gegnerwerten. Ein isolierter Effekt der Trankregel lässt sich erst mit sonst identischen Einstellungen bestimmen. Das gilt auch für die Frage, ob das Risiko des Warrior an der Art der Guard-Aktion liegt.

## Nachrechnung

Aus `avereth-engine/tools/sim` mit Python ab 3.11. Das Skript prüft Prüfsummen, Zellen, Vollständigkeit und Seedpaare. Für den direkten Vergleich von Flut und Wacht lautet die Referenz `--base Wacht`.

```sh
python3 -B f2/chains.py H_chain --by route,arm --show main,rooms,stats
python3 -B f2/chains.py H_chain --where route=tomb --by arm --base Spur --show pairs,change
python3 -B f2/chains.py H_chain --where route=tomb --by arm,party --show main,rooms
python3 -B f2/chains.py H_chain --where route=tomb --by arm,rest --show main,rooms,stats
python3 -B f2/chains.py H_chain --where route=tomb --by arm,cls,party,rest,kit,stock --show main,rooms,stats
```
