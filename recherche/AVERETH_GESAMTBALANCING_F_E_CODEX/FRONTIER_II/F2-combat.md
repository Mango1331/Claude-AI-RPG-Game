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
