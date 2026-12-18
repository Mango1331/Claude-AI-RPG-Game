# Hauptsimulation · Die drei Kandidaten

[Regeln und ausführbare Fälle](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/e051ac7ca7856e77e8d58b237c582adeba29e138/avereth-engine/tools/sim/f2) · [Kampf- und Kettenarchive](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/0bf99c56033dd2e8b0da01e4439158bb67508c7e/avereth-engine/tools/sim/results/f2)

Die drei Kandidaten gehen auf die [Auswahl aus zwölf Paketen](SCREENING.md) zurück. Die 80.400 Einzelkämpfe und 4.608 Ketten dieser Etappe verwenden dieselben drei Regelprofile. Die historischen Laborarme sind Kontrollen in den beiden gemeinsamen Reihen H_roles und H_open. Die Resultate der anderen Reihen gelten nur für die dort aufgeführten Sets.

| Reihe | Frage | Jobs | Starts je Zelle |
|---|---|---:|---:|
| H_roles | Drei Klassen, zwei alte Sets und 14 Gegnerlagen einschließlich der tatsächlich erreichbaren Überraschung auf kurzer Distanz | 23.520 | 40 |
| H_open | Vier Elite- und Bosslagen, darunter derselbe gerüstete Boss mit und ohne eigene Überraschung | 13.440 | 80 |
| H_sets | Gegen acht Rollen je zwei alte und drei neue Zweierkombinationen bei identischem Start | 19.200 | 40 |
| H_budget | Sechs alternative Attributschwerpunkte in drei Lagen | 6.480 | 40 |
| H_critical | Annahme oder Ablehnung desselben Rare, Waffeneffekt an oder aus, Eröffnung, Körper und Set | 15.360 | 60 |
| H_dodge | Bei gleichem Set offensiv ausweichen oder auf diese Nebenbewegung verzichten | 2.400 | 60 |
| H_chain | Furt und Gruft, mit oder ohne Gefährten, Rastoption, Vorrat und Set | 4.608 | 32 |

## Was die Wahl verändert

Wacht macht den Schritt in den Kampf billig und belohnt Schutz. Der Standard-Boss auf Stufe 16 war für Figuren auf Stufe 20 selbst ohne Überraschung kaum mehr eine Herausforderung. Mit 460 Siegen von 480 schließt Wacht die Lücke zum Hinterhalt fast ganz. Gegen mehrere Banditen half die Gruppenwahl dagegen viel gezielter. Die Tode aus der früheren Gegenprobe verschwinden nicht automatisch. Die Klassen und tatsächlichen Handlungen sind im [Kampfkapitel](F2-combat.md) getrennt.

Die [Quellenprüfung](F2-kritik.md) zeigt den Preis enger Schadensgrenzen. Wer Heavy Slash bereits durch sein Passiv verstärkt, erhält am niedrigen gemeinsamen Limit kaum einen Nutzen vom zusätzlichen Hammermuster. Eine pauschal höhere Grundchance würde dieses Problem nicht lösen. Auch der Ausdaueraufwand ist für die Ausrüstung und das Set relevant. In der absichtlich häufigen Ausweichvariante gegen den Boss fehlte dem Rogue am Ende sogar die Reserve für einen Grundangriff.

In der langen [Kette](F2-ketten.md) fallen die Unterschiede zwischen den Kandidaten kleiner aus. Eine einzelne Klasse in einer einzelnen Lage trägt einen großen Teil der Differenz. Der Zusammenhang mit der Trankwirkung wird deshalb separat geprüft. Die kurze Furt zeigt, dass alte Gegner bei angemessener Vorbereitung leicht bleiben.

## Technische Rückkopplung

Die aktive Entwicklungsprobe enthält den tatsächlichen Produktstand ohne Labormodul. Die ersten Probeexporte P01 und Spur bestanden nur 630 von 653 bzw. 500 von 518 ausgewählten Prüfungen. Die beiden Teilsätze hatten verschiedenen Umfang. Darunter waren überholte Betrags-, Treffer- und Skillannahmen sowie echte Probleme bei Anzeige und Warenbestand. Die nachfolgenden Prüfungen trennen Testdatenanpassungen von Korrekturen am Produkt. Sie ersetzen die finale Release-Abnahme nicht.

Ein zusätzlicher Satz über 159 Fälle zeigte fünf Fehler in der Schutzprüfung des Straßenpulses. Der kleine Starterbestand galt durch seine Buchung im gesamten Umland als örtliche Population auf jeder angrenzenden Straße. Der Zuschlag auf die Gefahr verschob beim ursprünglichen Seed 667 den Halt vor Matwick von Minute 75 auf Minute 12. Dadurch traf die Figur die Gruppe aus dem falschen Abschnitt. Im Korrekturexport trägt nur der örtliche Bestand an Presse, Lampe oder Mühle das Merkmal `site_only`. Auf der Straße bleibt die regionale Fauna zuständig. Die Jagd am Ort bleibt verfügbar. Die unveränderten 22 Prüfungen in stage_road_pulse und pulse_ii bestanden danach, auch die Grenzen beim Aufteilen eines Weges und die Geheimhaltung unbekannter Orte.

Der Fehler und der zweite Warenzugang beim Stadtmeister werden erst nach dem Abschluss der Hauptsimulation in die nächste Quelle übernommen. Die H-Ergebnisse bleiben damit dem dokumentierten Stand zugeordnet. Die Bestätigung erfolgt ausschließlich mit der korrigierten Fassung.

## Zusammenhängende Hauptlaufbahnen

[Archiv aller 2.400 Läufe](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/171b88a0c66428e2f8e71762c74525d915036b71/avereth-engine/tools/sim/results/f2) · [Klassentabellen, Unsicherheit und Übergänge](H-tabellen.md) · [Passivdaten](F2-passivdaten.md) · [Gildenabrechnung](F2-brettdaten.md) · [Kasse](F2-kasse.md)

Die folgenden Mittel beziehen sich auf die erreichte Strecke im Gebiet um Glassmere, normaler Sofortkauf. Pro Arm 64 Starts jeder Klasse, alle 192 am Ziel. Die Ranggrenzen liegen beim tatsächlichen Levelereignis, die Endabrechnung darf später liegen. Standwache beim Treiben ist Teil der aktiven Weltzeit. Reines Warten auf Aufträge wird separat erfasst. Eine Minute in der Welt hat keine festgelegte Dauer für den Menschen am Bildschirm.

| Arm | F Eingaben / aktive Min. / Warten | E Eingaben / aktive Min. / Warten | F-Tode | Tode insgesamt / Figuren mit Tod | Ende ab 30 |
|---|---|---|---:|---|---:|
| .314 | 134 / 5.601 / 15.281 | 171 / 20.618 / 3 | 34 | 34 / 18 | 11 |
| Frontier | 144 / 5.896 / 15.549 | 147 / 12.476 / 170 | 35 | 40 / 22 | 48 |
| Spur | 130 / 5.380 / 7.917 | 202 / 18.686 / 1.147 | 15 | 268 / 85 | 89 |
| Wacht | 142 / 5.421 / 16.028 | 221 / 21.359 / 1.512 | 28 | 274 / 86 | 77 |
| Flut | 133 / 5.453 / 7.929 | 196 / 17.979 / 1.053 | 14 | 239 / 83 | 91 |

Gegen Frontier spart Spur in F paarweise 13,8 Eingaben (ungefähr 9,0 bis 18,7) und 516 aktive Minuten (263 bis 770). Gegen .314 reicht der Bereich bei den Eingaben von 8,8 weniger bis 1,7 mehr. Die Ersparnis beim Warten ist erheblich. Die Verlängerung von E hat hingegen problematische Anteile. Längere Wachen und verlorene Versuche können zusätzlichen Inhalt vortäuschen. Die 268 Tode kosten 4.332 Eingaben und 160.727 Minuten verworfene Weltzeit. 167 Tode betreffen den Mage beim Auftrag Reed Bulwark. Weitere 81 betreffen Noon Shade. In der Risikogruppe endet das Spiel beim ersten Tod. Unter 96 Starts pro Arm erreichen .314 und Frontier jeweils 82 und 78 Mal beide Schwellen, Spur 80 Mal E, aber nur 41 Mal L29. Wacht liegt bei 71 und 30, Flut bei 81 und 39. In Spur kommt nur einer der 32 risikofreudigen Mage bis 29.

Auch die Wahl des Ortes und des Kaufziels zählt. Beim Lernziel in Alderwatch hat Spur bis L15 mit 166 Eingaben und 8.092 aktiven Minuten einen Nachteil gegenüber .314 mit 152 und 6.758. Dafür sinkt die Wartezeit von 12.693 auf 10.469 Minuten. In Ashbridge kostet Vorsicht bei Spur 169 Eingaben und 7.374 aktive Minuten, gegenüber 165 und 7.641 bei .314. Beim Lernziel und bei Vorsicht erreichen alle Starts L29 mit Reload. Insgesamt weisen die vier Profile keine Verletzung der überwachten Laufbahninvarianten auf.

### Grenzen der Endprüfung

Beim normalen Spur-Lauf erreichen 89 Figuren bereits bei der Abrechnung L30 oder höher. In der vorbelasteten Rudelprobe starten 183 der 192 Figuren oberhalb von E. Ohne Rast stehen 132 Siege, 26 Fluchten und 34 Tode, mit Rast 192 Siege. Der Turm ergibt selbst nach Rast nur zwei Siege. Damit lässt sich der Effekt der Vorbereitung untersuchen. Für eine reine E-Aussage muss der Prüfstand früher gesichert werden. Die neue Messung nimmt die erste lebende Rückkehr ab L24 innerhalb von E und spielt die weiterlaufende Karriere unverändert zu Ende.

### Folgerung

Spur trägt die Einstiegswahl und den Preis. Gegen die Ausdauerfalle aus der Setprobe wird der Grundangriff kostenlos und schwächer geprüft. Die Gruppen werden nach dem Ort festgelegt. Eine Solo-Panzerbestellung und getrennte Zweiergruppen werden gegen variablere Jagden und die alte Besetzung geprüft. Ein zusätzlicher Vergleich in Ashbridge erfasst Rückzüge. Das [Optimierungsprotokoll](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/30d5c17bf9090408d33ebc23c94ce1ab67e1437c/avereth-engine/tools/sim/f2/PROTOCOL.md) enthält die getrennten Prüfungen zu Heilung, Krit, Regeln, Brett und realen Investitionen.

### Abverkauf über die Ranggrenze und veränderte Preise

Der erste aktive Probeexport Spur deckte sieben überholte Erwartungen in vier Testdateien auf. Die Suite prüfte beispielsweise noch 14 statt 18 Ausrüstungseffekte, drei Rüstungspreise ohne die neuen Qualitätsaufschläge und eine zu kleine Testkasse für den Warenkorb. Das Paar aus Kettenrüstungen zu 72 und 88 G kostet im aktiven Spur-Profil 94 und 158 G. Der Warenkorb zeigt deshalb 252 G. Beim Wiederverkauf des ersten Stücks erhält die Figur weiterhin 36 G. Der geschützte Ankauf verwendet die Hälfte des kleineren Betrags aus Richtwert und Kaufpreis.

Bei der Prüfung fiel zusätzlich ein echter Bestandsfehler auf. Der Stadtmeister konnte ein einzelnes E-Schwert für 350 G verkaufen und es anschließend unter der Kennung des regulären Stadtsortiments erneut anbieten. Eine erfolgreiche Buchung schloss nur die erste Angebotskennung. Die Probe buchte einen Kauf über den bestehenden Warenkorb und reproduzierte danach dieselbe Ware unter einer zweiten Kennung. Mit der Korrektur berücksichtigt der F/E-Tresen für diesen Warenschlüssel auch bereits angenommene E-Ausrüstungsangebote desselben Händlers am selben Ort. Der Verbrauch eines Einzelstücks bleibt bei Rangwechsel und beim Wechsel der Meisterrolle bestehen. Die reichlich vorhandenen Tränke verwenden weiterhin ihre gewöhnlichen Nachfüllregeln.

Die gezielte Prüfung der isolierten Exportkopie umfasste 41 Ausrüstungs- und Handelsfälle sowie den Chromium-Warenkorb bei 1.440 × 900, 980 × 640 und 740 × 520 Pixeln. Sowohl die aktiven Spur-Preise als auch eine Gegenprobe mit Trankfaktor 1,5 und den geänderten Ausrüstungsfaktoren bestanden. Die 41 nichtgrafischen Prüfungen bestanden außerdem in einer separaten Kopie ohne F/E-Schalter. Die erwarteten Preise sind eigenständige feste Testwerte. Der Betrag nach der Transaktion, genau eine Buchung je Position, Wiederherstellung, ungültige Auswahl und Ablehnung bei fehlendem Gold bleiben überprüft.
