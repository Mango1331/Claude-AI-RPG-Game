# Gildenbrett und Reviere · GPT-FE-01 und GPT-FE-03

## Was sich am Start ändert

In Alderwatch verrät eine schmale Spur zwischen Presse und Fallobst die Apfelwühlmaus. In Glassmere nagt eine Maus den Talg von Lampendochten, in Ashbridge hat eine Ratte unter dem Mehlkasten ihren Bau. Diese drei kleinen Bestände sind vor dem ersten Aushang im jeweiligen Umland festgelegt. Sie leben einzeln auf Stufe 1–3. Das Fenster der Population bleibt bei jedem Fortschritt erhalten.

| Schalter in `rules.fe.board` | Wirkung |
|---|---|
| `entry: 1` | Bei der Einstiegsjagd haben kleine Gruppen und kurze Wege Vorrang. Die drei Startstädte erhalten ihre örtlichen Kleintiere. Bei den normalen Ziehungen sinkt innerhalb der Jagdfamilie das relative Gewicht von Populationen bis Stufe 7 mit möglichen Gruppen ab vier Tieren von 1 auf 0,6. |
| `entry: 2` | Zusätzlich dürfen Fang und Treiben geeignete erreichbare Wildnisorte als Alternative zu benannten Arbeitsstätten nutzen. Auf dem ersten Brett ist bei freiem Platz und geeignetem Angebot eine solche Aufgabe bis Auftragsstufe 4 vorgesehen. Das tatsächliche Tier kann dabei Stufe 7 erreichen. |
| `pay: "trail"` oder `"guild"` | Ersetzt die bisherigen F/E-Vergütungssätze für die unten genannten Aufträge. Kann unabhängig von der Brettwahl geprüft werden. |
| `danger: true` | Vier weitere Hochrisikoreviere mit festen Gruppen, je 1,5-fachem Auswahlgewicht innerhalb der Jagdfamilie und einem Gruppenhinweis vor der Annahme. |

Ohne diese Schalter gelten die bisherigen Regeln. Der vorhandene Frontier-Schalter `fe.foes.habitats` steuert weiterhin nur die ursprünglichen zwei Reviere. Das Brett behält seine Kapazität, die Bindungen schon veröffentlichter Ziele, den Dungeonplatz und die Möglichkeit einer kampffreien Aufgabe. Es gibt keine feste L1-Quote auf späteren Brettern. Der Spieler kann eine andere Arbeit wählen. Auch auf dem Weg zu einem leichten Auftrag kann etwas passieren.

Die erhoffte Wirkung ist weniger Reise- und Warteaufwand in F. Eine erste Jagd in kurzer Entfernung kann zugleich weniger Kampfbeute und weniger Übung bringen. Die zusätzliche Wahl muss deshalb gegen die tatsächlichen Eingaben, Todesfälle und Erwerbswege einer ganzen Laufbahn geprüft werden.

## Wie sich Gold und Quest-XP unterscheiden

`trail` honoriert das lebende Zurückbringen eines Tiers in F mit vollen Quest-XP. `guild` setzt den Schwerpunkt auf das fristgebundene Treiben und verschiebt in E mehr Fortschritt zu den tatsächlichen Kämpfen. Der Wegzuschlag gilt nur für Gold. Die Tabelle nennt je Zelle **Gold in Prozent / Quest-XP in Prozent / zusätzliche Gold-Prozentpunkte pro Ring**. Der Ring ist auf vier begrenzt. Grundlage bleiben das bestehende Lohnband, der Umfang, der Auftragstyp und die normale XP-Formel.

| Plan und Rang | Fang | Treiben | Jagd | Räumung | Einzelziel im Dungeon |
|---|---:|---:|---:|---:|---:|
| trail F | 72 / 100 / 4 | 68 / 85 / 6 | 100 / 100 / 3 | 110 / 100 / 0 | 115 / 100 / 0 |
| trail E | 52 / 60 / 4 | 62 / 73 / 4 | 86 / 80 / 3 | 110 / 95 / 0 | 115 / 100 / 0 |
| guild F | 68 / 90 / 6 | 78 / 100 / 4 | 95 / 100 / 5 | 120 / 100 / 0 | 110 / 100 / 0 |
| guild E | 50 / 48 / 5 | 58 / 58 / 5 | 72 / 64 / 5 | 120 / 90 / 0 | 110 / 95 / 0 |

Jagdaufträge erhalten je weiterem verlangten Tier fünf zusätzliche Gold-Prozentpunkte, höchstens 15. Bei einer Population mit mindestens zwei Tieren je Gruppe kommen 20 Gold- und zehn XP-Prozentpunkte hinzu. Die Konditionen stehen bei Veröffentlichung fest. Ein besonders glücklicher Wurf, eine andere Reiseroute, ein späterer Stufenwechsel oder weitere Aufgabenbausteine erhöhen die Zahlung nicht. Die Regeln für Gruppenanteile und Teilabschluss bleiben bestehen. Ab Auftragsstufe 30 greift diese Staffel nicht.

### Direkte Preisproben

Gleiche Standardaufträge in Ring 2, jeweils **Gold / Quest-XP** ohne persönlichen Testfaktor. Umfang 0,7 für Fang und 0,5 für Treiben sowie die Jagd auf zwei Tiere einer gewöhnlichen Population. Das sind kontrollierte Eingaben der echten Vergütungsfunktion. Die Zahlen enthalten keine Beute, Kampf-XP oder individuellen Anteile.

| Probe | Frontier | trail | guild |
|---|---:|---:|---:|
| Fang L12 | 395 / 1.170 | 420 / 1.800 | 420 / 1.620 |
| Treiben L12 | 355 / 1.170 | 380 / 1.530 | 410 / 1.800 |
| Jagd L12 | 500 / 1.800 | 525 / 1.800 | 525 / 1.800 |
| Fang L24 | 455 / 2.340 | 365 / 2.160 | 365 / 1.728 |
| Treiben L24 | 430 / 2.340 | 405 / 2.628 | 390 / 2.088 |
| Jagd L24 | 605 / 3.600 | 560 / 2.880 | 500 / 2.304 |

## Neue freiwillige E-Jagden

| Gebiet und Atlasort | Gegner und Rolle | Feste Stufen | Filialen und Reichweite |
|---|---|---|---|
| Thirteenth Shadow · `cael-03e` | Noon Shade, magischer Fernangriff | 22–25 | Glassmere R2, Asterhall R3 |
| The Outer Shell · `cael-12e` | Reed Bulwark, gepanzerter Nahkampf | 26–29 | Glassmere R3, Asterhall R2 |
| Icefeather · `vale-03b` | Ice Quill Shaman, magische Angriffe | 22–25 | Alderwatch R4, Crownheart R3 |
| Blind Bells · `dusk-05c` | Bell Wraith, magischer Fernangriff | 26–29 | Ashbridge R2, Blackgate R3 |

Alle vier Orte sind bereits als Risiko 4 im Atlas verzeichnet. Der Bestand wird beim Kampagnenstart noch unbekannt angelegt. Aus der Weltposition ergeben sich die erreichbaren Filialen. Cinder Throne und Thornheart erhalten über diesen Schalter keine dieser Populationen. Ein bestehender Spielstand bekommt die Bestände nicht rückwirkend.

Die Tiere treten in Zweier- bis Dreiergruppen auf. Die Gilde verlangt gewöhnlich zwei Abschüsse, die auch aus verschiedenen gültigen Kämpfen stammen können. Der Auftrag weist auf die Gruppengröße hin. Es handelt sich um unterschiedliche Rollen an verschiedenen Orten. Im einzelnen Revier begegnet die Figur einer Gruppe derselben Art. Es gibt keine freie Eliteaufwertung. Die Ortsbindung hat einen Preis. Auch wer keinen solchen Auftrag annimmt, kann in diesen Gebieten auf gefährliche Kreaturen treffen.

Die realen Standardangebote in Glassmere ergeben mit `trail` 675 G und 2.970 XP für die Schatten sowie 840 G und 3.510 XP für die gepanzerte Gruppe. Mit `guild` liegen die Beträge bei 615 G und 2.442 XP sowie 785 G und 2.886 XP.

## Gegenproben und Grenzen

Vor der Erweiterung schlugen alle vier neuen Verhaltensproben fehl. In Glassmere erschien für Seed 4 die Schieferkrähe als Einstieg. Fang und Treiben lieferten im Beispiel L8 jeweils 780 XP. Die zusätzlichen E-Gruppen waren nicht vorhanden. Nach der Umsetzung bestanden alle vier Fälle und zusammen mit den direkt betroffenen Regressionsprüfungen **63 von 63**.

- In allen drei Startstädten stehen eine örtliche Einzeljagd und im zweiten Einstiegsarm eine Feldaufgabe zur Wahl. Die Brettangebote derselben Gildenstufe stimmen bei Figuren auf Stufe 1 und 29 überein.
- In Glassmere wurde die Maus auf Stufe 1 nach realer Anmeldung, Annahme, Hinreise und Kampf gezählt. Nach der Rückreise zahlte die Gilde genau einmal. Für diesen isolierten Nachweis waren zufällige Weggefahren ausgeschaltet.
- Die Preisproben unterscheiden Aufgabenart, Ring, Rang und Zahl der Ziele. Unveränderte Versorgung und die Grenze ab L30 sind mitgeprüft.
- Die E-Probe prüft Veröffentlichung, Gefahrentext und das Erzeugen der Gruppe über die Engine-Funktion `findIndividual` am Wildnisort. Die Figuren auf Stufe 1 und 29 trafen bei gleichem Seed dieselben individuellen Stufen an. Der künstliche Ortswechsel in dieser isolierten Prüfung sagt nichts über Reiseerfolg oder Gewinnchance aus.

Reproduktion ab `avereth-engine`

```sh
node --test tools/sim/f2/board.test.mjs tools/sim/fe/habitats.test.mjs tests/v4/{quest_field,quest_families,ap06_board_mix,p3h_hunt_area}.test.js
```
## Folgerung aus dem Screening · Kurze Fangroute

Die Zahl der Eingaben allein unterschätzt den Zeitaufwand eines Treibauftrags. Auch nach erfolgreichem Vertreiben muss am Stichtag die Bedingung erfüllt sein. Das macht einen kurzen Fang in der Nähe zu einer interessanten Alternative. `entry: 3` lässt die gewöhnlichen Treibaufträge und ihre Fristen bestehen. Nur der Fang nutzt die zusätzlich erschlossenen Wildnisorte. Auf dem ersten Brett wird dafür der Platz für einen Auftrag ohne Kampf genutzt, wenn ein geeigneter Fang bis Auftragsstufe 4 verfügbar ist. Die Gilde wählt den nächsten freien Ring und innerhalb dieses Rings mit dem regulären gewichteten Verfahren. Die Einstiegsjagd bleibt eine eigene Möglichkeit.

`pay: "track"` behält die Goldbeträge von `trail`. In F bringt der Lebendfang 90 % und Treiben 100 % der Quest-XP. Eine Jagd auf Auftragsstufe 6–14 erhält 115 %, wenn mehrere Abschüsse verlangt werden, ein fester Gruppenbestand vorliegt oder das Ziel mindestens zwei Ringe entfernt ist. Der Zuschlag wird nur einmal angewendet. Frühe Leichtjagden und die Sätze ab E bleiben gegenüber `trail` unverändert.

**Kontrollbeispiel.** An allen drei Startorten war die zusätzliche Fangoption im innersten Ring verfügbar. Bei einer Gegenprobe in Glassmere mit Mage auf Stufe 1, ausgeschalteter zufälliger Weggefahr und regulärer AGI-Probe lag der ausgeschriebene Fang von Thorn Runner am Lantern Edge bei 110 G und 540 XP. Seed 4 scheiterte bei einer Erfolgschance von 62,5 % dreimal und erhielt keine Zahlung. Seed 5 gelang der erste Fang. Nach Rückreise und Übergabe wurden genau 110 G und 540 XP gebucht. Dieses Beispiel prüft die Buchung und erlaubt keine Schätzung der Ausfallhäufigkeit. Die beiden neuen Prüfungen zu Aushang und Vergütung schlugen vor der Ergänzung fehl. Danach bestanden alle sechs Brettprüfungen in `tools/sim/f2/board.test.mjs`.
