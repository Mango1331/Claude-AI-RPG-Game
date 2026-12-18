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
