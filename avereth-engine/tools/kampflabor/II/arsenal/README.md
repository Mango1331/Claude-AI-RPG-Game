# Arsenal · Was kostet der zweite Schuss?

**Der Wechsel lohnt sich dann, wenn die nächste Waffe tatsächlich zum Zug kommt.** Oft entscheidet darüber der Gegner. Eine Stichprobe aus [Kampfforschung II](../README.md) nach dem [Gegenreview zu Teil I](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0284681df53ecf9e6f835315a79af66b1a190b90/recherche/AVERETH_KAMPFLABOR/GPT_GEGENREVIEW.md). Basis `cdd567b3`, regulärer GD5-Kampfpfad ohne die Haltungen aus Teil I.

## Zwei Züge am selben Panzer

Rogue L10, AGI 28, PER 13, leichte Rüstung, 36 STA, offener Angriff auf ein Elite-Panzertier aus SHORT. Im Köcher stecken zwei Pfeile mit Widerhaken, im Beutel fünf gewöhnliche. Seed 7101.

1. Power Shot. Das Tier fällt von 343 auf 271 HP, kommt heran und trifft. Alaric hat noch 173 HP und 24 STA.
2. **Dolch ziehen und Twin Fang.** Die bezahlte Nebenaktion verbraucht die Gelegenheit zum Rückschritt. Beide Schnitte treffen die Wunde des ersten Pfeils mit +10 %. Das Tier steht bei 221 HP. Im dritten Zug wirkt die Wunde nicht mehr. Nach dem zweiten Twin Fang reichen vier Grundangriffe. Alaric bleibt mit 18 HP und sechs Pfeilen stehen.
3. **Alternativ im zweiten Zug erneut schießen.** Das Tier steht sogar bei nur 200 HP. Beim dritten Schuss nachladen, dann vier Bow Shots. Das Tier behält drei HP und tötet Alaric. Alle sieben Pfeile sind verbraucht.

Seed 7112 kehrt das Ende um. Beim Dolch bleiben dem Tier zehn HP, beim Bogen überlebt Alaric mit 13 HP. Im selben Aufbau gibt es sieben exklusive Siege mit Dolch und drei mit Nachladen in 24 Paaren. Die künftige Würfelreihe ist unbekannt. Das Beispiel zeigt den Wert der verbliebenen Pfeile und die Grenzen einer Prognose allein aus dem zweiten Treffer.

## Vergleich der vier Routinen

Jede Zeile enthält 10.560 Starts mit derselben Verteilung. Berücksichtigt sind die fünf regulären Pfeilsorten bzw. Profile, ohne die experimentelle Frostvariante. Der erste lebende Gegner in der vorgegebenen Reihenfolge ist das Ziel. Power Shot und Twin Fang kosten je 12 STA. Geht die Ausdauer aus, folgen Bow Shot oder Basic Attack. Bei vollständig erschöpftem Pfeilvorrat ziehen alle den Dolch. Ein Wechsel, ein Rückschritt oder das Nachladen beansprucht jeweils die Nebenaktion.

| Routine | Siege | Exklusiv gewonnen / verloren gegen Nachladen | Ziehen / Nachladen | Pfeile verbraucht | Runden gesamt |
|---|---:|---:|---:|---:|---:|
| Power Shot, bei leerem Köcher nachladen | 6.562 | – | 1.519 / 10.120 | 54.232 | 52.822 |
| Nach dem ersten Schuss bei Kontakt wechseln | 6.860 | 451 / 153 | 9.360 / 960 | 17.045 | 51.932 |
| Mit Twin Shot eröffnen, dann wie erste Zeile | 6.150 | 51 / 463 | 3.433 / 10.560 | 62.185 | 54.082 |
| Wie erste Zeile, ab freier Wahl nach Schuss zurückweichen, wenn möglich | 6.593 | 31 / 0 | 1.556 / 10.320 | 54.752 | 53.597 |

**Das Umfeld kehrt die Wahl um.** Gegen drei Wölfe verliert der frühe Wechsel 20 Siege und gewinnt keinen. Gegen den Bären sind es 69 hinzu und 72 verloren. Beim Oger mit Goblin 7 hinzu, 17 verloren. Bei den Schamanen bringt allein deren Hinterhalt 158 der netto 298 zusätzlichen Siege. Das Beibehalten der Distanz kostet bei Rückzug oft mehr Zeit. Die Routine verbesserte die Siegsumme nur beim eigenen Hinterhalt. Die erste Angriffsdeklaration bei offenem Start enthält noch keinen Rückschritt.

### Gegenprobe zur Gegner-KI

Ein Schamane kann Hex Bolt auf MEDIUM einsetzen. Bei eigenem Hinterhalt erklärt der [Kern](../../../../src/combat.js) für die Kreatur auch aus SHORT ausdrücklich den Schritt zum Spieler. Dadurch landet sie in Dolchreichweite. Offener Schuss und eigener Hinterhalt erlauben im untersuchten Aufbau diesen Wechsel gegen die Schamanen nicht.

[Kontrollierte Alternative](shaman.mjs) auf 24 weiteren Seeds. Derselbe gegnerische Eröffnungstreffer wird mit der echten `attackAction` ohne den unnötigen Schritt ausgelöst. Normaler Zugablauf danach. Die Rekonstruktion **mit** Schritt stimmt in 960 Kontrollen am ersten Spielerstopp samt Encounter und Würfeln vollständig mit dem Original überein.

| Gegnerischer Hinterhalt | Nachladen | Wechsel bei Kontakt |
|---|---:|---:|
| Original, Schamane zieht heran | 240/480 | 352/480 |
| Schamane hält die Distanz | 240/480 | 240/480 |

112 exklusive Siege des Wechsels entfallen. Kein Gegenfall. **Empfehlung** für Fernkämpfer den Hinterhalt zunächst aus der aktuellen Reichweite prüfen. Bei einem Gegner, der heranwill, kann ein sichtbares Motiv die Annäherung erklären. Der Vergleich untersucht nur eine Eröffnung und zwei Rollen im selben Gegnerpaar. Ein schwacher Fernkämpfer im Nahbereich sollte seine Absicht bereits vor der Auswahl erkennen lassen.

### Die Reserve verändert die Wertung

[Neue Seeds](reserve.csv) gegen Elitekeiler, Elite-Panzertier und Schamanen, je 768 Starts pro Feld. Inferiert wird keine Trefferwahrscheinlichkeit für andere Klassen.

| Pfeile im Beutel | STA | Nachladen | Wechsel | Twin Shot zuerst |
|---|---:|---:|---:|---:|
| 0 | 35 | 316 | 312 | 331 |
| 0 | 36 | 360 | 417 | 331 |
| 0 | 100 | 550 | 631 | 612 |
| 5 | 35 | 275 | 320 | 332 |
| 5 | 36 | 364 | 423 | 332 |
| 5 | 100 | 526 | 633 | 504 |

Mit 35 STA passen 11 + 12 + 12 hinein. Drei Power Shots brauchen 36. Kein universeller Vorteil für Doppelschuss oder Nachladen. Beim Ausgehen der Munition erzwingt die jeweilige Routine den Wechsel. Dass zusätzliche Pfeile dadurch in manchen Zellen schaden, ist ein Befund über die Routine. Der Spieler kann sie jederzeit behalten. In der Vorschau sind die **nach dem Zug noch finanzierbaren Angriffe**, Pfeile im Köcher, freie Nebenaktion und Wunddauer gemeinsam nützlich.

## Was die Pfeile und die Rüstung verändern

| Eröffnungspfeil, jeweils zwei geladen | Siege / 8.448 | Exklusiv gewonnen / verloren gegen Superior | Brutto / nach möglicher Bergung in Gold |
|---|---:|---:|---:|
| Standard | 5.113 | 7 / 67 | 37.957 / 27.020 |
| Superior ohne Effekt | 5.173 | – | 186.756 / 114.510 |
| Superior Piercing | 5.257 | 86 / 2 | 272.925 / 164.655 |
| Superior Frost | 5.246 | 75 / 2 | 272.994 / 200.076 |
| Superior Barbed | 5.376 | 213 / 10 | 272.846 / 210.174 |
| Versuch Frost mit doppeltem Abzug | 5.323 | – | 272.917 / 199.286 |

Die Bruttowerte summieren die Richtpreise aller verbrauchten Pfeile einschließlich Reserve. Die zweite Zahl zieht das ab, was `recoverable` bei sofortigem Einsammeln anbieten würde. Nach Tod keine Bergung. Treffer verbrauchen die Frosteigenschaft. Die synthetische Begegnungs-ID `enc.t<Seed>` variiert, weil sie in den Bergungswurf eingeht. Keine realen Einkäufe, Verkaufserlöse oder gebuchten Bergungen.

Die Widerhakenwunde wirkte allein beim frühen Wechsel auf 2.998 einzelne Twin-Fang-Treffer. Effekte aus derselben Quelle werden regulär erneuert. Künftige Alternativen sollten Nutzen und Kosten auch bei zweitem Schlag und Waffenwechsel zeigen. **Keine pauschale Frostverstärkung.** Verdoppelung der Grundwirkung über die Inhaltstabelle von −2 auf −4 DEF in F und von −4 auf −7 in E bringt 88 Siege hinzu und 11 Verluste gegenüber regulärem Frost. Gegen Widerhaken sind es 24 hinzu und 77 verloren. Auch beim Elite-Panzertier bleibt der Versuch hinter Widerhaken, 252 gegen 271 Siege aus je 1.152. Piercing bietet schon heute eine billigere Perspektive bei Bergung. Die hohen Grenzkosten von Widerhaken sind in einer echten Reise mit Kauf und Verlust noch zu prüfen.

**Schwere Rüstung** gewinnt mit demselben Rogue 13.439 statt 12.726 von je 21.120 Starts. 725 hinzu, 12 verloren, alle 12 gegen Schamanen. Die F-Profile haben DEF/MDEF 6/2 bzw. 3/3, E 11/3 bzw. 5/5. Die Schamanen sind die einzige rein magische Gegnergruppe. Anschaffung und Folgen außerhalb des Kampfes bleiben offen. Eine Klassensperre lässt sich daraus nicht begründen.

### Anreiz zum absichtlichen Einstecken

[Reproduzierbarer Test](duel.test.mjs) mit echten Spielerzügen. Ein Rogue L14 startet 120 XP vor E in schwerer Rüstung. Gegen zwei einzeln angegriffene L1-Wölfe im Kontakt jeweils einmal bewusst warten und mit Power Shot gewinnen. Zwei Bisse zu je einem HP, 258/260 HP verbleiben, null Präzisionsbelege, zwei Verteidigungsbelege. Der E-Entwurf bietet Steadfast Rogue an, die Wahl gelingt. Bei leichter Rüstung oder sofortigem Schuss in schwerer Rüstung entfällt diese Wahl.

[GD5 D1](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GD5_D_ENTWICKLUNG.md) wollte die vorhandene Rüstungspraxis erhalten. [Die aktuelle Regel](../../../../src/v4/feats.js) genügt diesem Wortlaut. Sie zählt bereits positiven HP-Verlust in schwerer Rüstung ohne Stufenprüfung des Angreifers. Im Hauptversuch gegen den L14-Panzerboss erhält der L18-Rogue bei schwerer Rüstung in 955/955 regulären Siegen Defense, nie Precision. Für Steadfast als Nächstes qualifizierten Angreifer und tatsächlichen Schutzbeitrag beim Treffer prüfen. Keine Gutschrift für bloßen Lebensverlust. Rüstungspraxis, persönliche Kills und Unterstützungsbelege getrennt halten.

## Reproduktion und Grenzen

Im Ordner `avereth-engine/tools/kampflabor/II/arsenal`, Node 24.22.1, offline.

```sh
node --test duel.test.mjs
node run.mjs --pilot
node run.mjs
node shaman.mjs
node pairs.mjs --example
```

- [Pilot](pilot.csv) 5.280 Ausgänge und [Schwellenprobe](thresholds.csv) 1.944, Seeds 10–12. Beide anfänglichen Bosse ließen im Pilot keine Siege zu. Für die Hauptreihe Bär L11 → L6, Panzertier L18 → L14. Die Schwellenprobe nutzte SHORT auch beim Panzertier. Auswahl bewusst auf interessante Übergänge.
- [Hauptreihe](main.csv) 50.688 Ausgänge, Seeds 7101–7124. [Acht Situationen](duel.mjs), offen oder echter eigener Hinterhalt. In sechs SHORT-Lagen zusätzlich gegnerischer Hinterhalt. Zwei Gewichtungen AGI/PER/VIT von 3∶1∶2 und 1∶3∶2. Keine E-Klassenwahl vorgegeben. Eindeutige Rüstung, gleichrangiger Common-Bogen und Dolch, Power Shot, Twin Shot und zusätzlich über `learnSkill` gesetztes Twin Fang auf P1. Der vorbereitete Köcher hat absichtlich nur zwei Pfeile, fünf weitere liegen im Beutel. Sechs Profile einschließlich [Frostversuch](run.mjs) und vier Routinen. Die Bewegungen der Kreaturen, Treffer, Ausrüstungstransaktionen und Kosten laufen im Kampfkern. Gruppen sind bereits Teilnehmer. Ein echter Hinterhalt setzt hier die gelungene Heimlichkeit voraus.
- [Reserveprobe](reserve.csv) 13.824 Ausgänge mit Seeds 8701–8712, nur Standard und Widerhaken, ohne Rückzugsroutine. [Schamanenprobe](shaman.csv) 1.920 mit Seeds 11021–11044. Zusammen **73.656 vollständige Verläufe** einschließlich Kalibrierung, ohne technische Tests oder Wiederholungen.
- [Paarbildung](pairs.mjs) über identischen Aufbau außer der verglichenen Dimension und demselben Seed. `results` enthält aufsteigend ab `first` je Seed W Sieg, D Tod, E Gegnerflucht, F eigene Flucht, S Aufgabe des Gegners. Sieg erfordert alle Gegner besiegt. Es traten nur W/D auf. Alle Messspalten ab `rounds` sind Summen, HP vor XP und Aufstieg, `staLeft` Rest-STA, `left` und `spare` Köcher und Beutel. In der Schamanenprobe enthält jede Strategiezelle die 24 Ausgänge in Seedreihenfolge. Nach anderen Aktionen können sich spätere Würfe verschieben. Gleiche Seeds werden über mehrere Aufbauten verwendet. Keine Stichprobe unabhängiger Spieler.
- 11/11 Tests. Sechs Duelle prüfen die Treffer und Kosten des Laborpfads bis zum Ende gegen die echte HUD-Auswahl mit `playerTurn` und serialisiertem Event-Replay. Doppelwechsel, ungültige Kombinationen, Doppelschuss mit nur einem Pfeil und zusätzliche Hinterhaltsaktion scheitern. Die zwei Pfeile eines legalen Twin Shot werden auch bei Tod nach dem ersten Treffer verbraucht. Solche vorzeitig verkürzten Salven traten im gezielten Test auf, in der Hauptreihe keinmal. Kein Browser- oder Modelltest.
