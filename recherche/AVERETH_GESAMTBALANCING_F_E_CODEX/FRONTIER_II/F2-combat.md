# Frontier II – Kampf und Aktionen

## Was ein Zug kostet

Ein Schritt, eine aktive Deckung und ein Heiltrank bieten drei verschiedene Wege, den nächsten Treffer zu überstehen. Wer bereits einen Schritt braucht, um mit der Klinge heranzukommen, kann in demselben Zug keinen zweiten Nebenplatz belegen. Im Versuch mit Guard als Nebenaktion passen hingegen ein Hieb aus dem Stand und Guard zusammen. Der Hieb kann vor oder nach Guard erfolgen. Wer den Gegner mit dem ersten Schlag ausschaltet, setzt einen nachgestellten Schutz gar nicht mehr ein. Die Engine prüft beide Kosten und die Reihenfolge. Eine abgewiesene Kombination verbraucht weder Ausdauer noch Würfe.

Die Varianten verändern bei der Inhaltsindizierung die konkrete Fertigkeit. Auch ein klassengemischtes Set bezahlt die Werte der tatsächlich verwendeten Technik. Die Rolle im Versuch, die Anzeige, der Planer und die Ausführung greifen auf diese indizierte Fassung zu.

| Stellgröße unter `rules.fe.combat` | Ursprünglicher Frontier | Varianten im ersten Screening |
|---|---|---|
| `basicCost`, `basicBase` | 5 STA, Stärke 4 | 0, 2 oder 5 STA und Stärke 4 oder 6. Gilt für körperliche Grundangriffe, auch für den Bogen mit unverändertem Pfeilverbrauch. Unbewaffnet ein Punkt schwächer. Der Grundzauber bleibt bei 0 MP und Stärke 4. |
| `guardMinor`, `guardCost`, `guardScale` | Hauptaktion, 5 STA, 0,5 | Haupt- oder Nebenaktion, 5 STA bei Faktor 0,5 oder 10 STA bei 0,375. Schutz vor Proficiency beträgt 3 + abgerundetes Produkt aus VIT und Faktor. |
| `stepPct`, `approach` | 25 %, zusätzlicher Reichweitenschritt | Evasive Step mit 25, 35 oder 45 % Schutz. Charge und Storm Step mit oder ohne den eigenen zusätzlichen Schritt. Storm Step behält den zeitweiligen magischen Schutz. |
| `critScale`, `twinScale`, `precision` | 100 %, 100 %, 1 | 75, 100 oder 125 % der Technik- bzw. Waffenchance. Bei Mehrfachangriff nochmals Faktor 0,65 oder 1. Hinzu kommen 1 oder 2 Prozentpunkte je volle 5 PER oberhalb der Grundlinie, maximal 12. |
| `cap`, `maxMult`, `ambushRoll` | 45 %, ×2,4, zusätzlicher Wurf | 30 % und ×2,1 oder 45 % und ×2,4. Im echten eigenen Hinterhalt zusätzlicher Wurf an oder aus. |
| `elite`, `boss` | 8 %, 11 % | Elite 4 oder 8 % über halber HP, Boss 7 oder 11 % bei höchstens halber HP. Kein zweiter Wurf im gegnerischen Hinterhalt. |
| `gap`, `resolve` | 2, 1 | Entweder 2 % Schaden je Stufe Unterschied bis ±6 Stufen und 1 MDEF pro volle 5 zusätzliche WIL oder beide Beiträge aus. |

Die Gurtregel `fe.belt` betrifft ausschließlich wiederherstellende Gegenstände. Die Auswahl im Aktionsfenster fragt bei Guard keine Bewegungsrichtung ab. Die echte Ausweichfertigkeit behält diese Auswahl. Die optionale Labortaktik `mobile` kann nach einem beobachteten gegnerischen Angriff mit Angriff und anschließendem Rückschritt durch Evasive Step reagieren. Sie fragt die Engine nach der Zulässigkeit, berücksichtigt die vorherigen Prioritäten wie sichere Abschlüsse und Heilung und greift auf keine zukünftigen Würfe zu.

## Kritische Treffer

Eine genannte Technik geht dem Waffenprofil vor. Ausrüstung und Passive können über die aktive Kampfberechnung eigene Prozentpunkte oder zusätzliche Kritstärke liefern. Die Reduktion bei Mehrfachtreffern wirkt auf die Grundchance. Erst dann kommen erworbene Prozentpunkte hinzu. PER und ein vorbereiteter Angriff können eine bestehende Chance verstärken. Zum Schluss greifen Rundung und gemeinsame Grenzen. Beispiel aus der Probe mit Twin Fang und einem Punkt PER-Beitrag ergibt 18 × 1,25 × 0,65 + 1 und damit gerundet 16 % je tatsächlich erreichtem Schlag. Nach tödlichem erstem Treffer entfällt der zweite Wurf.

Der garantierte Faktor ×1,5 im echten Hinterhalt bleibt erhalten. Der Zufallsanteil addiert höchstens die verbleibende Differenz zum gemeinsamen Deckel. Die Vorschau enthält im Min–Max-Bereich ausschließlich den garantierten Anteil. Chance, zusätzlicher möglicher Faktor und Erwartung sind getrennt. Es gibt keinen allgemeinen Trefferwurf. Ein regulärer kritischer Treffer braucht genau einen protokollierten W100 im Kampagnenstrom nach der Varianz. Die Vorschau würfelt nie. Flächenangriffe und offensive Gegenstände erhalten keinen regulären Krit.

## Technische Gegenproben

| Vor der Änderung reproduziert | Nachweis bei aktiver Regel |
|---|---|
| Die vier neuen Parameterproben lieferten anfangs 5 statt 0 STA, Haupt- statt Nebenaktion, einen erlaubten Angriff trotz deaktivierter Annäherung und 19 statt 16 % Krit. | HUD, Fertigkeitsquelle, Taktikansicht und tatsächlich bezahlter Grundangriff stimmen überein. Guard konkurriert mit Trank oder Schritt. Angriff aus zwei Bändern scheitert mit ausgeschalteter Annäherung. Twin Fang bestätigt die getrennte Chance und das Abschalten des zusätzlichen Hinterhaltswurfs. |
| `#skill Heavy Slash` bestritt jeden regulären Krit trotz aktiver Frontier-Regel. | Die Karte nennt Chance und Faktor des normalen Schlages gemäß der Vorschau. Die unveränderte Produktreferenz behält ihren alten Text. |
| Der mobile Taktikfall erzeugte keinen zweiten Aktionsschritt. | Bei aktivierter Option folgt auf einen beobachteten Treffer in geeigneter Lage ein legaler Rückschritt. Die Gegenproben ohne Beobachtung und ohne Option behalten den einfachen Angriff. |
| Die Nebenaktion Guard erhielt nach gegnerischem Treffer keinen Verteidigungsnachweis. | Guard hinterlegt einen eigenen Vermerk neben der Hauptaktion. Erst ein Angriff während der aktiven Schutzwirkung zählt. Durchgedrungener Schaden bestätigt `layered`. Beide Reihenfolgen erhalten die Angriffsevidenz. |

Am Entwicklungsstand vor den Screeningläufen bestanden 7 von 7 neuen und mit den betroffenen Regressionen 44 von 44 Tests. Reproduktion ab `avereth-engine` mit Node 24.

```sh
node --test tools/sim/f2/combat.test.mjs tools/sim/fe/combat.test.mjs tools/sim/balance3/lab3.test.mjs tools/sim/balance2/rules.test.mjs tools/sim/tactics/tactics.test.mjs
```

Zwei zusätzliche direkte Prüfungen mit dem Testaufbau aus `f2/combat.test.mjs` ergänzen die Regressionen.

* Warrior L6 gegen Goblin L12 in Kontakt, Seed 13, Guard als Nebenaktion zu 8 STA, Faktor 0,25. Je einmal Guard vor und nach Basic Attack. Die gebundenen Befehle „I use Guard“ und „I use Basic Attack on Goblin“ laufen über `parsePlan` und `mapPlan` mit geordnetem Zug. `validateActionSelection` derselben HUD-Schritte liefert über `playerTurn` identische Kampfprotokolle. Der Fold der JSON-serialisierten Ereignisse auf den Ausgangszustand liefert dieselben Würfelpositionen, dasselbe Charakterblatt und denselben Encounter. In beiden Fällen zeigt der nächste gegnerische Treffer Guard mit `layered` und Basic Attack mit `riposte`. Das prüft den mechanischen Planer ab den gebundenen Befehlen. Es wurde kein externes Sprachmodell bewertet.
* Je zwei Techniken pro Klasse, beide Eröffnungen mit und ohne Hinterhalt, Seeds 13 und 17. Heavy Slash, Storm Step, Thunderstone, Flame Lance, Twin Fang und Piercing Thrust ergeben 24 Einzelproben. Auf denselben Kampfschnappschüssen mit den ursprünglichen Frontier-Kampfwerten stimmen Vorschau, Trefferprotokoll und Würfeljournal für die beiden Kampfmodule aus `80c28745`, die neue Fassung und die um acht Laborblöcke bereinigte Fassung in allen Fällen überein, darunter vier zufällige kritische Treffer. Andere Module sind hierfür konstant gehalten. Die Probe belegt die Trennung im Kampfpfad. Die Abnahme des vollständigen Exports wird separat ausgewiesen.

### Probeexport mit aktivierten Regeln

Im ersten Probeexport fielen sechs von 37 gezielten Tests durch. Die Bühne erwartete noch 14 statt 16 Kampfhandlungen der Klingenklassen. Die neuen Karten hatten ein abweichendes Beschriftungsformat und ältere Regeltests schlossen jeden Zufallskrit aus. Zusätzlich ließen sich widersprüchliche Systemtexte zum Krit und eine unvollständige Anzeige bei geändertem Hinterhaltswurf reproduzieren.

* Die Bühne weist jeder der 24 aktiven Klassenhandlungen einen eigenen Ablauf zu. Beim Doppelschnitt erscheinen nur wirklich gebuchte Treffer. Der zweite Schnitt zieht keine zusätzlichen Kosten ab. Storm Step und Thunderstone haben eigene Gesten, Laufzeiten und Wirkungen. Beim Stein gilt MATK mit physischer Abwehr.
* Die Karten zeigen Basisschaden, Skalierung, Ressourcen, Reichweite und tatsächliche Effekte. Die Systemabfrage projiziert die wirksamen Regeln der Sitzung. Die archivierten Quelltexte bleiben erhalten. Die Kritprobe umfasst 300 Angriffe über 150 Seeds, darunter den Grundschlag ohne Quelle und Heavy Slash. Sie prüft den Würfelpfad, normale Treffer, die Vorschau sowie zusätzlich beide Endpunkte des W100 im echten Hinterhalt.
* In drei lokalen Kopien des Probeexports bestanden je 52 von 52 gezielten Tests. Geprüft wurden ein aktiver Screeningstand, ein abweichendes aktives Profil mit anderer Kritstärke und Reichweite und eine Referenz ohne Frontier. Das prüft Programmablauf und gezeichnete Frames. Die Abnahme des endgültig aktivierten Pakets einschließlich Host steht gesondert im Abschlussbericht.

```sh
node --test --test-concurrency=1 tests/ui/{stage_iv_gestures,stage_recipes,stage_rig_cast,stage_fx,stage_iv_parts,stage_final_takes}.test.js tests/unit/{rules,content}.test.js
```

## Vorauswahl mit vorhandenen Sets

`S_fight` umfasst 26.880 abgeschlossene Einzelkämpfe. Jeder Arm hat 14 Gegnerlagen × 3 Klassen × 2 Sets × 20 Wiederholungen. Die beiden Sets teilen sich ihre jeweiligen Startseeds. Daraus folgen je Arm 1.680 Kämpfe auf 840 Starts. Die Tabelle gewichtet diese geplanten Zellen gleich. Die beiden rechten Spalten zählen gegenüber Frontier neu gewonnene und verlorene Siege derselben Fälle. HP ist der mittlere verbleibende Anteil über alle Ausgänge.

| Arm | Sieg | Flucht | Tod | HP % | Guard | Trank | Neu gewonnen | Verloren |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| .314 | 1167 | 421 | 92 | 47,64 | 36 | 30 | 11 | 275 |
| Claude A | 1310 | 296 | 74 | 48,92 | 1072 | 252 | 40 | 161 |
| Claude A+K1 | 1398 | 208 | 74 | 48,78 | 1105 | 264 | 56 | 89 |
| Frontier | 1431 | 177 | 72 | 45,44 | 3 | 431 | – | – |
| P01 | 1488 | 125 | 67 | 45,92 | 1060 | 391 | 89 | 32 |
| P02 | 1488 | 123 | 69 | 47,18 | 3 | 381 | 69 | 12 |
| P03 | 1352 | 236 | 92 | 46,50 | 1171 | 96 | 45 | 124 |
| P04 | 1505 | 105 | 70 | 49,22 | 1066 | 346 | 86 | 12 |
| P05 | 1469 | 146 | 65 | 47,36 | 1033 | 339 | 67 | 29 |
| P06 | 1354 | 242 | 84 | 45,48 | 34 | 435 | 10 | 87 |
| P07 | 1312 | 273 | 95 | 46,68 | 3 | 19 | 28 | 147 |
| P08 | 1329 | 266 | 85 | 46,23 | 3 | 107 | 38 | 140 |
| P09 | 1302 | 287 | 91 | 47,67 | 947 | 13 | 28 | 157 |
| P10 | 1459 | 151 | 70 | 46,92 | 34 | 443 | 60 | 32 |
| P11 | 1383 | 208 | 89 | 46,53 | 1161 | 74 | 85 | 133 |
| P12 | 1183 | 386 | 111 | 45,90 | 34 | 27 | 8 | 256 |

P04 hat gegen Frontier 76 Wechsel von Flucht zu Sieg und zehn von Tod zu Sieg. In Gegenrichtung stehen neun neue Fluchten und drei Tode nach vorherigem Sieg. Weitere fünf frühere Fluchten enden tödlich. So erklären sich +4,40 Prozentpunkte Siege mit näherungsweisem 95-%-Intervall [3,24, 5,57] und nur −0,12 Punkte Tode [−0,67, 0,43]. Unter 1.419 gemeinsamen Siegen verbleiben +4,87 HP-Prozentpunkte [4,17, 5,58]. Der Unterschied an taktischen Entscheidungen ist mit −0,02 [−0,04, 0,00] gering. Die niedrigste Zahl von Toden in dieser Tabelle hat P05. Dafür flieht es 41-mal häufiger als P04.

### Warum der zweite Aktionsplatz zählt

In den zwölf Screeningpaketen ergeben sich pro Slotkombination je 1.680 Warrior-Kämpfe auf 280 verschiedenen Starts. Jeweils drei unterschiedliche Pakete tragen zu einer Zeile bei. Die Mittelwerte für STA und Tränke enthalten auch die Fluchten.

| Guard | Trank | Siege | Flucht | Tod | Guard-Einsätze | Tränke | STA netto je Kampf |
|---|---|---:|---:|---:|---:|---:|---:|
| Haupt | Haupt | 1186 | 379 | 115 | 40 | 92 | 20,84 |
| Haupt | Neben | 1387 | 218 | 75 | 71 | 495 | 23,17 |
| Neben | Haupt | 1367 | 223 | 90 | 3279 | 9 | 38,23 |
| Neben | Neben | 1494 | 117 | 69 | 3159 | 328 | 36,20 |

Das gleichzeitige Angebot beider Nebenoptionen führt zur Nutzung beider Wege. Gerade als Hauptaktion bleibt Guard selten gewählt. Der billigere Kampfabschluss wird durch die aktivere Defensive keineswegs garantiert. Bei P04 braucht der Warrior im Schnitt 5,44 Entscheidungen gegenüber 5,12 in Frontier. Es endet öfter im Sieg, bezahlt aber 28,81 statt 27,06 STA netto. Welche Folgen diese Kosten für Folgeräume haben, ist in einer Kette zu prüfen. Aus den Paketkontrasten allein lässt sich kein reiner Preiseffekt bestimmen. Insbesondere fallen 0 STA Grundschlag, 35 % Evasive Step und 125 % Kritbasis im Screening stets zusammen.

### Die Wahl kann sich mit dem Gegner umkehren

Jede folgende Gegenprobe hat 240 Paare aus den zwölf Paketen und 20 Starts. Der Wechsel ist jeweils vom alten Flächen- zum alten Einzelzielset gerichtet. Bei Warrior bleibt Guard erhalten, bei Rogue Evasive Step, bei Mage Flame Lance. Die resultierenden Kämpfe sind innerhalb eines Pakets gepaart.

| Klasse und Situation | Siege Fläche | Siege Einzel | Nur Einzel | Nur Fläche | Tode Fläche → Einzel |
|---|---:|---:|---:|---:|---:|
| Warrior, zwei Banditen | 220 | 187 | 11 | 44 | 19 → 27 |
| Warrior, Oger | 54 | 191 | 137 | 0 | 1 → 2 |
| Warrior, Geist ab LONG | 167 | 240 | 73 | 0 | 31 → 0 |
| Rogue, zwei Banditen | 93 | 2 | 1 | 92 | 5 → 16 |
| Rogue, Oger | 49 | 183 | 134 | 0 | 6 → 0 |
| Rogue, Panzerboss | 193 | 143 | 5 | 55 | 2 → 8 |
| Mage, zwei Banditen | 121 | 182 | 62 | 1 | 71 → 51 |
| Mage, Oger | 202 | 202 | 0 | 0 | 21 → 21 |

Beim Rogue trifft Fan of Blades im Duell gegen den Boss kein einziges Mal. Der Vorteil des Flächensets liegt hier im tatsächlich eingesetzten Grundangriff mit 2.409 Verwendungen und 1.653 Ausweichschritten. Beim Präzisionsset stehen 1.898 Piercing Thrust, 175 Grundschläge und 1.190 Ausweichschritte. Die Taktik kann ihre Kräfte zu früh verbrauchen. Beim Mage gegen zwei Banditen gewinnt das Set mit Ward häufiger, doch Ward tritt in diesen 240 Kämpfen nur 25-mal auf. Die Angriffe wechseln gleichzeitig von 566 Waves und 139 Lances zu 853 Lances. Eine pauschale Zuschreibung aller zusätzlichen Siege an den Schutzzauber würde die tatsächliche Wahl verfehlen.

### Grenzen der Gegnerproben

P04 erreicht gegen einen einzelnen Banditen 118 Siege und zwei Fluchten aus 120 Kämpfen. Zwei Banditen verschieben das Ergebnis auf 76 Siege, 36 Fluchten und acht Tode. Drei Banditen in SHORT bleiben mit 23 Siegen, 43 Fluchten und 54 Toden gefährlich. Guard kommt hier nie zum Einsatz. Frontier verzeichnet in dieser dritten Lage 24/44/52, .314 dagegen 0/67/53. Dies sind unterschiedliche Stufen, Abstände und Gegnerzahlen. Die Rollen zeigen konkrete Risiken und erlauben keine isolierte Aussage über jeden zusätzlichen Banditen.

Die verdeckte Elite in `risk` beginnt in MEDIUM. Der Bär erreicht in seiner Eröffnung nur SHORT und hat keinen Schlag in Reichweite. Im Screening lässt sich daraus keine Wirkung eines gegnerischen Hinterhaltstreffers herleiten. Eine direkte Kontrolle mit dem Frontier-Kampfprofil, Warrior L14 und Seed 13 liefert in MEDIUM eine wartende Runde 0 und bei SHORT sowie ENGAGED jeweils einen garantierten ×1,5-Schlag. Ein eigener echter Hinterhalt liegt beim Boss vor. Die Spätproben `boss`, `group` und `ridge` ergeben bei P04 je 120 Siege in 120 Kämpfen. P05 erreicht beim Boss 89 Siege und 31 Fluchten. Für die spätere Auswahl ist eine anspruchsvollere Gegenstellung mit differenzierbaren Ergebnissen nötig.

## Vorauswahl mit neuen Fertigkeiten

Bei `S_kit` treten alle drei Klassen gegen acht ausgewählte Rollen an. Je Klasse, Rolle und Paket sind es 18 identische Starts für drei Kombinationen. Das ergibt je Arm 1.296 Kämpfe auf 432 Starts und insgesamt 16.848 abgeschlossene Kämpfe. Die Reihe hat eine eigene Seedbasis. Ein direkter gepaarter Alt-Neu-Vergleich erfolgt erst in der Hauptmatrix.

| Setkürzel | Warrior mit Storm Step | Mage mit Thunderstone | Rogue mit Twin Fang |
|---|---|---|---|
| area | Cleave | Arcane Wave | Fan of Blades |
| duel | Heavy Slash | Flame Lance | Evasive Step |
| ward | Guard | Arcane Ward | Piercing Thrust |

`ward` ist beim Rogue die zweite offensive Technik. Die folgenden Werte nennen Siege, Fluchten und Tode je 216 Kämpfe aus zwölf Paketen zu 18 Starts. Die letzte Spalte zählt gegenüber `duel` die nur mit `area` bzw. nur mit `duel` gewonnenen Paare.

| Rolle | area | duel | ward | Nur area / nur duel |
|---|---:|---:|---:|---:|
| Warrior, zwei Banditen | 102/57/57 | 90/80/46 | 18/128/70 | 34/22 |
| Warrior, Oger | 0/208/8 | 116/94/6 | 34/152/30 | 0/116 |
| Warrior, Panzerboss | 60/155/1 | 202/7/7 | 100/114/2 | 0/142 |
| Mage, zwei Banditen | 80/55/81 | 159/6/51 | 70/53/93 | 9/88 |
| Mage, Panzerboss | 214/0/2 | 214/0/2 | 213/0/3 | 0/0 |
| Rogue, zwei Banditen | 166/37/13 | 3/153/60 | 0/156/60 | 163/0 |
| Rogue, Oger | 185/28/3 | 209/7/0 | 185/28/3 | 0/24 |
| Rogue, Panzerboss | 163/44/9 | 72/142/2 | 163/44/9 | 97/6 |

* Der Warrior mit Storm Step und Heavy Slash setzt gegen den Boss 1.708-mal Heavy Slash und kein einziges Mal Storm Step ein. Gegen den Geist von LONG greift derselbe Build 55-mal zu Storm Step und 378-mal zu Heavy Slash. Bei Storm Step mit Guard sind es dort 541 Storm Steps und kein Guard. Gegen den Geist gewinnen alle drei Sets. Mit Guard als zweiter Wahl bleiben 29,76 % statt 23,52 % HP beim Heavy-Slash-Set.
* Beim Mage fällt die Wahl im Bossduell mit Thunderstone und Flame Lance 1.372-mal auf den Stein und nie auf die Lanze. Gegen den Geist fallen 216 Lances und 210 Stones. Die Kombination endet dort im Mittel nach 2,24 Entscheidungen bei 55,91 % HP. Mit Wave anstelle der Lanze stehen 2,95 Entscheidungen und 42,18 % HP. Angriffstyp und Reichweite bieten unterschiedliche Antworten.
* Der Rogue mit Evasive Step weicht im Bossfall 970-mal aus, flieht aber 142-mal. Mit Fan of Blades kommt dort kein einziger Fächer zum Einsatz. Es entstehen stattdessen 1.617 Twin Fangs gegenüber 1.317 mit Ausweichschritt. Gegen den Oger gewinnt gerade der Ausweichbuild häufiger. Die gezielte Gegenprobe `H_dodge` trennt das Ausweichverhalten vom Erwerb der Technik.

Beim Gesamtpaket P04 wechseln gegenüber Frontier 96 Kämpfe zu einem Sieg und fünf von einem Sieg zu einem anderen Ausgang. Das entspricht +7,02 Prozentpunkten [5,30, 8,75]. Von 91 zusätzlichen Siegen gehen 69 auf den Warrior zurück. Der Rogue gewinnt 22-mal häufiger, die Siegeszahl des Mage bleibt gleich. Die 36 Tode gegenüber 37 in Frontier liefern mit −0,08 Punkten [−1,14, 0,98] keine belastbare Trennung. Bei gemeinsamen Siegen braucht P04 im Mittel 0,08 zusätzliche Entscheidungen [0,04, 0,12]. Der Preis des hohen Abschlussanteils ist am Warrior deutlich, von 5,76 auf 6,71 Entscheidungen über alle Ergebnisse. Mit P05 treten 31 Tode auf, die Fluchten steigen von 66 bei P04 auf 158. P01 kommt in dieser Reihe bei 1.100 Siegen auf 58 Tode, P02 bei 1.123 Siegen auf 45. P04 ist damit für eine Prüfung der offensiveren Kombination interessant. Die Belastung durch günstigen Schutz und offensive Kritstärke muss separat geprüft werden.

## Hauptvergleich der Gegnerrollen

`H_roles` prüft 23.520 Kämpfe. Jeder Arm enthält 14 Lagen × 3 Klassen × 2 vorhandene Sets × 40 Wiederholungen, also 3.360 Kämpfe auf 1.680 Starts. Anders als in der Vorauswahl beginnt der verdeckte Bär jetzt in SHORT. Bei allen sieben Armen fallen in dieser Lage jeweils 240 echte gegnerische Hinterhaltstreffer. Die Spalten F und E trennen den Rang der Figur. Drei Zahlen bedeuten Siege, Fluchten und Tode. Der letzte Wert gibt die Änderung der Siegquote über beide Ränge gegenüber Frontier an.

| Arm | F, n = 2.400 | E, n = 960 | Entscheidungen je Kampf | Tränke gesamt | Änderung in Punkten und 95-%-Intervall |
|---|---:|---:|---:|---:|---:|
| .314 | 1538/668/194 | 674/285/1 | 3,88 | 61 | −16,67 [−18,20, −15,13] |
| Claude A | 1897/350/153 | 692/268/0 | 4,31 | 562 | −5,45 [−6,80, −4,09] |
| Claude A+K1 | 1953/302/145 | 789/165/6 | 4,37 | 600 | −0,89 [−2,04, 0,25] |
| Frontier | 1870/366/164 | 902/52/6 | 4,45 | 893 | – |
| Spur | 1970/267/163 | 947/13/0 | 4,57 | 749 | +4,32 [3,55, 5,08] |
| Wacht | 2007/239/154 | 960/0/0 | 4,63 | 802 | +5,80 [4,91, 6,70] |
| Flut | 1955/288/157 | 933/25/2 | 4,56 | 850 | +3,45 [2,63, 4,28] |

In Wacht werden 189 frühere Fluchten und 21 frühere Tode zu Siegen. Zehn Siege gehen an Flucht und fünf an Tod verloren. Die Todesquote sinkt über beide Ränge um 0,48 Punkte [−0,86, −0,09]. Im Rang F allein sind es −0,42 [−0,92, 0,09]. Unter 2.757 beiderseits gewonnenen Kämpfen verbleiben 5,17 zusätzliche Prozentpunkte der Maximal-HP [4,69, 5,64] bei +0,01 Entscheidungen [−0,00, 0,01]. Die höheren Zugzahlen über alle Ausgänge enthalten nun öfter einen bis zum Sieg ausgespielten Kampf.

Drei Lagen erklären fast den ganzen Zuwachs an Siegen. Pro 240 Kämpfe steigt die Zahl beim Oger von 120 auf 181, beim Bären von 137 auf 207 und beim Panzerboss von 183 auf 240. Sämtliche 15 verlorenen Siege entfallen auf die Banditen. Die eine, zwei und drei Personen starken Gruppen enden bei Wacht mit 220/15/5, 151/59/30 und 48/85/107 gegenüber 225/11/4, 155/54/31 und 42/94/104 in Frontier. In der dritten Lage bleiben trotz einiger zusätzlicher Siege drei weitere Tode. Ein Dreiertrupp braucht daher im Spielfluss ein verständliches Gefahrensignal. Die vier E-Rollen trennen Wacht-Builds über Siege überhaupt nicht mehr. Die drei alten Wölfe gegen eine Figur auf L21 dürfen diesen Effekt zeigen. Für den Boss braucht es eine Gegenprobe.

### Klassen und eingesetzte Mittel

Wacht insgesamt gewinnt beim Warrior 92, beim Rogue 93 und beim Mage zehn zusätzliche Kämpfe gegenüber Frontier. Die folgende Aufteilung zeigt, wie unterschiedlich die Figuren diese Ergebnisse erreichen. Treffer und Schaden sind Mittel pro Kampf als ausgeteilt/erlitten. Die Spitzen sind p95 der jeweils größten eigenen Einzeltreffer/Gesamtaktionen je Kampf. Ressourcen sind Nettoverbrauch je Kampf, die letzte Spalte zählt die ausgeführten Schutztechniken.

| Klasse und Rang | Sieg/Flucht/Tod | Treffer | Schaden | Spitzen | HP übrig % | STA oder MP | Schutz |
|---|---:|---:|---:|---:|---:|---:|---:|
| Warrior F | 693/57/50 | 5,05/5,78 | 199,28/121,88 | 91/117 | 42,42 | 26,62 STA | 1377 Guard |
| Mage F | 694/21/85 | 3,85/4,00 | 205,73/116,50 | 109/121 | 45,03 | 46,10 MP | 58 Ward |
| Rogue F | 620/161/19 | 4,53/4,40 | 173,73/113,45 | 84/102 | 44,12 | 25,51 STA | 1090 Step |
| Warrior E | 320/0/0 | 5,89/6,37 | 473,93/166,22 | 170/250 | 62,85 | 33,37 STA | 743 Guard |
| Mage E | 320/0/0 | 4,65/4,90 | 484,49/201,62 | 177/252 | 58,53 | 65,85 MP | 160 Ward |
| Rogue E | 320/0/0 | 6,10/5,49 | 478,03/180,82 | 148/222 | 60,17 | 38,26 STA | 702 Step |

Beim Warrior über 1.120 Kämpfe werden in Frontier und Flut jeweils 18 Guards als Hauptaktion gebucht. Als konkurrierende Nebenaktion sind es in Spur 2.038, in Wacht 2.120. Die Nettoausdauer je Kampf beträgt in derselben Reihenfolge 26,86, 22,55, 37,35 und 28,55. In Wacht ist der Grundschlag kostenfrei, die Figur setzt ihn 2.243-mal ein. Trotzdem ist die Kombination teurer als Frontier. Guard eignet sich als Nebenaktion, wenn der Spieler für Schutz sichtbar Ausdauer und den Platz für Schritt oder Trank aufgibt.

Der Mage liefert die stärksten Spitzen, stirbt in F aber am häufigsten. Der Rogue zieht sich dort häufig zurück und stirbt seltener. In Wacht werden beim Rogue 97 Vorschläge abgelehnt. Die Taktik findet jeweils noch einen zulässigen Zug. In allen Armen dieser drei Hauptreihen bleibt die Zahl der erzwungenen Ersatzzüge bei null. Diese Entscheidungen stammen von einer festen Taktik, die auch Rückzüge und Schritte auswählt.

## Wer den Kampf eröffnet

`H_open` enthält 13.440 Kämpfe. Für den gepaarten Vergleich tritt L20 gegen das gepanzerte Bossmonster L16 in SHORT an. Beide Male beginnt die Figur. Einmal hat der Gegner sie bemerkt, einmal greift sie aus einem echten Hinterhalt an. Je Arm sind das 480 Paare aus drei Klassen und zwei Sets bei 80 Starts je Klasse. Die letzte Spalte nennt die Änderung der Siegesquote in Prozentpunkten beim Wechsel zum Hinterhalt.

| Arm | Offen | Hinterhalt | Nur Hinterhalt / nur offen gewonnen | Änderung und 95-%-Intervall |
|---|---:|---:|---:|---:|
| .314 | 154/318/8 | 160/320/0 | 6/0 | +1,25 [−0,16, 2,66] |
| Claude A | 160/318/2 | 160/320/0 | 0/0 | 0,00 |
| Claude A+K1 | 165/313/2 | 190/288/2 | 29/4 | +5,21 [2,36, 8,05] |
| Frontier | 135/271/74 | 288/167/25 | 166/13 | +31,88 [26,10, 37,65] |
| Spur | 267/134/79 | 438/30/12 | 189/18 | +35,62 [29,71, 41,54] |
| Wacht | 460/7/13 | 478/2/0 | 20/2 | +3,75 [1,27, 6,23] |
| Flut | 309/154/17 | 402/69/9 | 102/9 | +19,38 [15,18, 23,57] |

Spur gewinnt durch den Hinterhalt am meisten und verzeichnet im offenen Angriff die meisten Tode. Allein 66 dieser 79 Tode treffen den Mage. Seine offene Bilanz ist wie in Frontier 59/35/66. Bei Flut erreicht er 144/6/10, bei Wacht 145/4/11. Zugleich gewinnt der Warrior bei Wacht offen wie verdeckt alle 160 Kämpfe. Im offenen Angriff der Flut gewinnt er mit Heavy Slash 73 von 80, mit Cleave zwei von 80. Das Angebot der Technik und der richtige Moment zählen. Auch in Wacht bleibt ein Vorteil des Hinterhalts bei 458 gemeinsamen Siegen von 8,63 HP-Prozentpunkten [7,19, 10,06]. Das ist der Effekt der ganzen Eröffnung einschließlich des garantierten Faktors und der veränderten Folgezüge. Den separaten Wurf im Hinterhalt prüft die Kritreihe. Die beiden übrigen Kontrollen `cave` und `rush` decken beim Kandidatentrio je 480 sichere Siege bzw. 430 Fluchten und 50 Tode ab. Sie illustrieren die Grenzen einer Bewertung allein über Siegquoten.

## Der Preis des zweiten Fertigkeitsplatzes

`H_sets` vergleicht 19.200 Kämpfe auf acht Lagen und fünf Sets zu 40 Starts je Klasse und Lage. Auf 4.800 Kämpfe je Arm entfallen 960 verschiedene Starts. Frontier steht bei 3835/787/178, Spur bei 4004/622/174, Flut bei 4052/597/151 und Wacht bei 4315/368/117. Gegen Frontier gewinnt Wacht 498 vorher verlorene Kämpfe und verliert 18 vorherige Siege. Dem Zugewinn von 10,00 Punkten [8,79, 11,21] stehen 0,32 zusätzliche Entscheidungen und 0,04 zusätzliche Tränke je Kampf gegenüber. Die Todesquote sinkt um 1,27 Punkte [−1,82, −0,72]. Die neue Verteilung der Gegner und Sets hat eigene Seeds. Das größere Plus als in `H_roles` erlaubt keinen direkten Schluss auf den Gewinn einer neuen Fähigkeit.

Der direkte Tausch in Wacht erfolgt daher paarweise in derselben Reihe. `aoe` enthält Cleave mit Guard, Flame Lance mit Arcane Wave bzw. Fan of Blades mit Evasive Step. `single` enthält Heavy Slash mit Guard, Flame Lance mit Arcane Ward bzw. Piercing Thrust mit Evasive Step. Die drei neuen Sets entsprechen der Vorauswahl. Jedes der folgenden Paare vergleicht den Wechsel genau einer Technik bei 320 gemeinsamen Starts. Die HP-Differenz gilt für gemeinsame Siege, der Ressourcenunterschied für alle Ausgänge.

| Klasse | Tausch | Siege vorher → nachher | Gewonnen / verloren | Δ HP in Punkten | Δ Verbrauch |
|---|---|---:|---:|---:|---:|
| Warrior | aoe → area | 306 → 229 | 0/77 | −5,60 | +8,59 STA |
| Warrior | single → duel | 315 → 311 | 1/5 | −6,91 | −12,54 STA |
| Mage | aoe → area | 290 → 297 | 8/1 | −3,87 | −15,29 MP |
| Mage | single → duel | 309 → 317 | 8/0 | +1,01 | −16,76 MP |
| Rogue | aoe → area | 264 → 300 | 37/1 | +3,33 | +25,61 STA |
| Rogue | single → duel | 263 → 263 | 0/0 | +4,94 | +3,22 STA |

* **Warrior.** Mit Storm Step und Guard gegen den Geist von LONG sind es bei Wacht 110 Storm Steps und kein Guard, mit Heavy Slash und Guard dagegen 79 Heavy Slashes. Die erste Wahl bringt bei 40 gemeinsamen Siegen 12,82 HP-Punkte [9,51, 16,14] mehr. Gegen den Oger kehrt sich der Unterschied bei ebenfalls 40 gemeinsamen Siegen auf −15,39 Punkte [−17,55, −13,23] um. Der Warrior mit Storm Step und Cleave flieht gegen den Oger alle 40 Male. Der Verzicht auf Guard kostet hier viel. Mit zusätzlicher Annäherung in Spur wechseln beim Geist 17 der Angriffe im Set `duel` zu Storm Step. In Wacht bleibt es bei 79 Heavy Slashes. Das frühere Erreichen hat auch eine Kehrseite. Gegen zwei Banditen setzt `area` in Spur 102 Storm Steps und 40 Cleaves ein und endet mit 16/10/14. In Wacht sind es 0 und 167 bei 39/0/1. Diese Pakete unterscheiden sich in weiteren Werten. Die Beobachtung warnt vor einer Taktik, die jede zusätzliche Reichweite sofort ausnutzt.
* **Mage.** Über alle vier Arme gewinnt `duel` gegenüber `single` acht bis 14 zusätzliche Kämpfe und spart jeweils mindestens 16 MP pro Kampf. In Wacht gegen den Geist nutzt dieser Build je 40 Lances und Stones. Gegen den Oger sind es 168 Stones und keine Lance, mit 40 Siegen gegenüber 32/5/3 im alten Einzelset. Gegen zwei Banditen ist der Stein in `duel` nur einmal zu sehen, die Lanze 150-mal. Der Austausch gegen `area` führt dort zu 78 Waves und 32 Stones. 18/5/17 statt 37/2/1 zeigen, wie riskant der Wechsel zu Flächenangriff und kurzer Reichweite sein kann.
* **Rogue.** In Wacht ändert Twin Fang statt Piercing Thrust neben Evasive Step bei keinem Start, ob der Kampf gewonnen wird. Über die gemeinsamen Siege bleiben 4,94 HP-Punkte [3,67, 6,22] mehr. Die Ausdauerbelastung steigt. Gegen zwei Banditen bringt erst Fan of Blades neben Twin Fang 38/2/0 mit 52 Fächern und 133 Twin Fangs. Ohne Fächer kommen die drei Sets `single`, `duel` und `ward` in dieser Lage jeweils auf 0/32/8 und keinen eigenen Treffer. Diese Zelle misst vor allem die Rückzugsentscheidung. Gegen den Boss benutzt `area` den Fächer nie. In 295 Twin Fangs liegen p95 des größten Einzelhits bei 98 und p95 der größten Aktion bei 162. `single` erreicht mit 314 Piercing Thrusts 163 bzw. 163. Der Doppelschlag verteilt das Risiko anders als der Präzisionsangriff.

Für die Auswahl spricht das für einen tatsächlich nutzbaren Guard als Nebenaktion, eine erkennbare Anti-Magie-Nische und den Erhalt der verschiedenen Typen von Magierschaden. Die starke Absicherung des Bosskampfs in Wacht und die 66 offenen Mage-Tode bei Spur sind beide Warnsignale. Die drei Gesamtpakete verändern mehrere Größen gemeinsam. Einzelne Preis-, Heilungs- und Kritbeiträge brauchen gezielte Gegenproben. Die vorgegebenen Startsets belegen den Einsatz im Kampf. Erwerb, Kosten der Ausbildung und Bewährung nach Vorbelastung gehören in die getrennten Laufbahn- und Kettenreihen.

## Reproduktion der Kampftabellen

Ab `avereth-engine/tools/sim` mit Python 3.11 oder neuer. Der Auswerter prüft die vier eingelesenen Dateien je Serie gegen SHA-256, fordert Vollständigkeit des Rasters und trennt jede Serie. Der ausführbare Runnerstand steht im jeweiligen `plan.json.gz`. Die Screening-Reihen beruhen auf `278e75cef628d2190dc67c55682f20fb78f5310c`. Mit vier Workern brauchte der Runner 172.621 ms für `S_fight` und 109.580 ms für `S_kit`. Die drei Hauptvergleiche beruhen auf `e051ac7ca7856e77e8d58b237c582adeba29e138` mit ebenfalls vier Workern. `H_roles` benötigte 169.929 ms, `H_open` 77.485 ms und `H_sets` 123.804 ms. Die Seedbasen sind in dieser Reihenfolge 201102, 201103, 202210, 202211 und 202212.

```sh
python3 f2/combat.py S_fight S_kit --by arm --show main,use,dmg
python3 f2/combat.py S_fight S_kit --by arm --base frontier --show main,pairs,change
python3 f2/combat.py S_fight --where screen=1 cls=warrior --by slots --show main,use,sta
python3 f2/combat.py S_fight S_kit --where screen=1 --by cls,role,kit --show main,use,skill
python3 f2/combat.py S_fight --where screen=1 --axis kit --base aoe --by cls,role,kit --show main,pairs,change
python3 f2/combat.py S_kit --where screen=1 --axis kit --base duel --by cls,role,kit --show main,pairs,change
python3 f2/combat.py H_roles H_open H_sets --by arm --show main,use,dmg
python3 f2/combat.py H_roles H_sets --by arm --base frontier --show main,pairs,change
python3 f2/combat.py H_roles --by rank,arm --show main,use,dmg
python3 f2/combat.py H_roles --by rank,cls,arm --show main,use,dmg
python3 f2/combat.py H_roles --by role,arm --base frontier --show main,pairs,change
python3 f2/combat.py H_open --by role,cls,kit,arm --show main,use,dmg
python3 f2/combat.py H_open --where opening=ambush --axis opening --base pc --by arm --show main,pairs,change
python3 f2/combat.py H_sets --where arm=Spur,Wacht --by arm,cls,role,kit --show main,use,skill,dmg
python3 f2/combat.py H_sets --where kit=duel --axis kit --base single --by arm,cls --show main,pairs,change
python3 f2/combat.py H_sets --where kit=area --axis kit --base aoe --by arm,cls --show main,pairs,change
python3 f2/combat.py H_sets --where kit=ward cls=warrior --axis kit --base single --by arm,role --show main,pairs,change
```

`screen=1` wählt P01 bis P12. `slots` verwendet G für Guard und B für Gurt als Nebenoption. `W/F/D/U` bedeutet Sieg, Flucht, Tod und offen. `guard`, `step`, `ward`, `drink` und die benannten Angriffe zählen ausgeführte Handlungen. `actions` zählt alle protokollierten eigenen Handlungen einschließlich Nebenaktionen. `decisions` misst taktische Entscheidungen. `refusals` erfasst im selben Entscheidungsschritt abgewiesene Vorschläge. Eine abgewiesene Aktion liefert keine Verwendung der betreffenden Fertigkeit. `potions` übernimmt die Zahl der verbrauchten Gegenstände der Versuchsanordnung, hier mit HP-Trank. `hp_used`, `sta` und `mp` sind nichtnegative Nettoverluste, `received` und `damage` Schadenssummen vor Barriere und HP-Grenze. `hit95` und `action95` sind p95 der jeweiligen Kampfmaxima mit aufgerundetem Quantilsrang. Eine Aktion umfasst alle tatsächlich ausgeführten Treffer. Kritische Hinterhaltstreffer stehen getrennt von regulären Krits. Bei kombinierten Treffern zählt der Hinterhalt.

Ein Paar teilt Fall, Startseed und Wiederholung. Beim Setwechsel dürfen sich zusätzlich Set und dessen Bezeichnung unterscheiden. `transitions` nennt zuerst die Referenz und danach die Vergleichsvariante. Paarunterschiede sind Vergleich minus Referenz. `WW` bezeichnet beiderseitigen Sieg. Quotenintervalle einzelner Zellen verwenden Wilson. Für Mittelwertdifferenzen dienen die je Startseed summierten zentrierten Paardifferenzen als unabhängige Beiträge zur Standardfehlerrechnung mit Korrektur G/(G−1) bei G verschiedenen Starts. Die angegebenen 95-%-Intervalle beruhen auf der Normalnäherung. Bei konstanten Differenzen oder nur einem Start gibt der Auswerter kein solches Intervall aus. Die Intervalle bilden die Simulationsstreuung dieser festgelegten Zusammenstellung ab. Viele gesichtete Kombinationen, veränderte Zufallspfade und die geringe Zahl von Starts einzelner Screeningzellen begrenzen die Übertragbarkeit.
