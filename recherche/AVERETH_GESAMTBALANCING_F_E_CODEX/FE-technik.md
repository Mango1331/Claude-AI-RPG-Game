# Zeit bis zum Rangziel und Entscheidungen bei Fehlschlägen

## BAL-III-01 · Aktive Spieltage

**Die Laufbahnen in Balancing III dauerten aktiv länger als berichtet.** Im Gildenpfad von c1 ergeben sich 3,82 aktive Welttage bis Stufe 15. Die alte Rechnung ergab 2,2. Der größte Teil der Weltzeit entfällt weiterhin auf Warten. Wie viel Zeit eine Person vor dem Bildschirm verbringt, lässt sich daraus nicht ableiten.

`idle_days` zählt Wartevorgänge. Deren Dauer kann weit unter 24 Stunden liegen. Die korrigierte Auswertung in `tools/sim/balance3/careers.py` berechnet für jede gültige Laufbahn zuerst Weltzeit `minutes / 1440`, Wartezeit `idle_minutes / 1440` und Aktivzeit `(minutes - idle_minutes) / 1440`. Erst danach werden die Mediane gebildet. Aktivzeit umfasst Wege und reguläre Rast. Zeit auf verworfenen Spielständen kommt ausschließlich aus `effort.lost_minutes`. Die modellierten Eingaben bilden einen zusätzlichen Maßstab für den Aufwand.

### Neuauswertung der unveränderten Archive

Die sechs Prüfsummenlisten der c-Reihen von `9762b0ab` stimmen. Alle 21.312 Zeilen sind technisch gültig. Von 15.552 Laufbahnen mit Neuladen erreichen 15.504 das Ziel. Die 48 übrigen stehen im Nenner der Zielquote. Sie gehen ebenso wie die 5.760 Laufbahnen mit endgültigem Tod als Regel nicht in die hier ausgewiesene Zeit bis zum Ziel ein. Für den direkten Vergleich der Rechenweisen sind alle Varianten einer Reihe zusammengefasst. `wait` bezeichnet den regulären Gildenpfad, `lab` erlaubt Ersatzaufträge. c4 und c4m umfassen den gesamten Weg von Stufe 1 bis 22.

| Reihe | Pfad | Ziel erreicht | Welttage | Wartetage | Aktiv alt | Aktiv korrigiert | Eingaben | Läufe mit Zeitverlust | Verlorene Min. je Lauf |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| c1 | lab | 1.728/1.728 | 6,07 | 2,50 | 2,2 | 3,36 | 107 | 223 | 104,2 |
| c1 | wait | 1.722/1.728 | 12,30 | 8,58 | 2,2 | 3,82 | 131 | 185 | 95,9 |
| c2 | wait | 5.730/5.760 | 13,18 | 9,12 | 2,2 | 3,86 | 134 | 681 | 104,4 |
| c2b | wait | 2.688/2.688 | 13,80 | 9,79 | 2,5 | 3,84 | 137 | 406 | 118,3 |
| c3 | wait | 2.292/2.304 | 15,19 | 10,83 | 2,5 | 4,12 | 151 | 227 | 75,3 |
| c4 | lab | 576/576 | 9,17 | 2,90 | 5,1 | 6,33 | 165 | 73 | 94,7 |
| c4 | wait | 576/576 | 15,24 | 8,21 | 5,7 | 7,14 | 187 | 64 | 88,2 |
| c4m | wait | 192/192 | 15,90 | 8,79 | 5,7 | 7,19 | 196 | 28 | 122,4 |

Tage und Eingaben sind Mediane. Die letzte Spalte ist das arithmetische Mittel einschließlich Nullwerten unter den Zielerreichern. Der Median des Verlusts beträgt in jeder Zeile null. Das verdeckt 1.887 Fälle mit Zeitverlust. In diesen Fällen gingen im Median 742 Weltminuten verloren. Über alle 15.504 Zielerreicher sind es durchschnittlich 100,8 Minuten.

**Warum die Spielweise wichtig bleibt.** Nur die Referenz `product` in c3, Gildenpfad mit Neuladen, zeigt bereits deutliche Unterschiede.

| Strategie | Ziel erreicht | Welttage | Wartetage | Aktivtage | Eingaben |
|---|---:|---:|---:|---:|---:|
| draufgaenger | 192/192 | 10,30 | 6,44 | 3,83 | 130 |
| sofortkaeufer | 192/192 | 13,20 | 9,31 | 3,92 | 137 |
| vorsichtig | 192/192 | 16,53 | 12,27 | 4,05 | 154 |
| gruppe1 | 188/192 | 24,09 | 17,62 | 5,83 | 214 |

Zwischen Draufgänger und vorsichtigem Spiel liegen rund sechs Welttage, aber nur 0,22 aktive Tage. Bei `gruppe1` steigen dagegen auch die aktive Dauer und der Bedienaufwand. Wer F zügiger machen will, sollte zuerst die passenden Gildenangebote und die Wartephasen prüfen. Eine pauschal höhere Erfahrungsausbeute verkürzt auch die Zeit zum Erproben neuer Fähigkeiten.

## BAL-III-02 · Was weiß die Kampfpolitik?

Die Schadensspanne der Vorschau setzt einen Treffer voraus. `tactical` und `heuristic` dürfen einen Angriff nur bei sicherem Treffen aufgrund seines Mindestschadens als endgültigen Schlag werten. Das gilt auch bei mehreren Schlägen auf dasselbe Ziel. `tactical` kann dafür eine schwächere, zuverlässige Fähigkeit wählen. Die Erwartung enthält die Trefferchance genau einmal. Für die Bedrohungsrechnung berücksichtigt die Politik bei Trefferchance p und n unabhängigen Schlägen mindestens `1 / (1 - (1 - p)^n)` Aktionen bis zum ersten Treffer. Bei 50 % und zwei Schlägen sind das 1,33 Aktionen. Auch ein sehr hoher möglicher Schaden lässt also Raum für Gegenwehr.

Bei Flächenangriffen fehlt eine direkte Vorschau. Die Politik nutzt die Untergrenze der öffentlichen Trefferregel oder deren konstanten Wert. Sie liest dafür keine verborgenen Gegnerattribute. Als Flächenschaden merkt sie sich nur Treffer auf verschiedene Ziele derselben Aktion. Der kleinste beobachtete Schaden ist eine Erfahrungsgröße und kann bei einer neuen Gegnergruppe zu optimistisch sein. Die Schätzung bis zum ersten Treffer bildet auch die Verteilung mehrerer benötigter Treffer nur näherungsweise ab. Der historische optionale Trefferarm bleibt vorläufig. Daraus folgt keine allgemeine Trefferprobe für F/E.

Die Legalitätsprüfung in `tactics/play.mjs` und `tactics/core.mjs` benötigt keine künftigen Schadenswürfe. Der frühere Pfad auf Kopien las den Erfolg der Prüfung, ohne die Schadenshöhe zur Auswahl zu verwenden. Der neue Pfad vermeidet bereits die betreffenden Würfe. Das trennt die beobachtbare Entscheidung der Spielfigur von der späteren Auflösung durch die Engine.

### Gezielte Gegenproben

| Fall | Vor der Korrektur | Nach der Korrektur |
|---|---|---|
| Drei gültige Zeitzeilen und eine Fehlerzeile | 0,2 aktive Tage | 1,00 aktiv, 1,25 Welt, 0,50 Warten und 0,25 verworfen. Eine Differenz der Mediane ergäbe fälschlich 0,75 aktiv. |
| 5 eigene HP, 35 beobachteter Gegenschaden, 50 % Trefferchance | Angriff als sicherer Abschluss | Rückzug bei Einzel-, Doppel- und Flächenangriff. Bei garantiertem Treffer bleibt der Abschluss möglich. |
| 15 Ziel-HP, Mindestschaden 40 bei 80 % oder 15 bei 100 % | Unsichere stärkere Fähigkeit | Zuverlässige schwächere Fähigkeit |
| Flächenangriff mit konstanter 80-%-Regel | Chance in der Ansicht fehlte | 0,8 sichtbar |
| Legalität eines Standardangriffs in beiden Kampfschnittstellen | Drei Aufrufe der Schadensstreuung auf Kopien | Null Aufrufe |
| 8 und 9 Schaden am gleichen Ziel | 8 als gelernter Flächenschaden | Kein Flächenwissen. Erst 14 und 16 an zwei Zielen ergeben den Merkwert 14. |

Bei der gezielten Prüfung bestanden 25 von 25 Node-Tests einschließlich sechs neuer Gegenproben sowie der Python-Test. Reproduktion ab `avereth-engine/tools/sim` mit den archivierten Daten und ohne neue Laufbahnen.

```sh
python3 -I balance3/time_test.py
node --test tactics/tactics.test.mjs balance3/*.test.mjs
for dir in results/balancing3/c*; do
  (cd "$dir" && sha256sum --check SHA256SUMS --quiet) || exit 1
  python3 -I balance3/careers.py "$dir/results.jsonl.gz" fallback+reached death_policy=reload cols=time
done
python3 -I balance3/careers.py results/balancing3/c3_risk/results.jsonl.gz fallback+strategy+reached variant=product death_policy=reload cols=time
```

## Prüfkriterien aus Balancing I

- **Kampfstärke und Flucht trennen.** Bei gleicher Ausgangslage zählen gewonnene Kämpfe, Rückzüge, Niederlagen, eigene Aktionen, erlittene Treffer und verbrauchte Ressourcen. Hohe Überlebenswerte allein belegen keine offensive Stärke des Rogue. Gefährliche Gruppen und Dungeons bleiben erwünscht.
- **Ursachen eingrenzen.** Beim Geist hängen die Probleme des Warrior auch von Distanz und Fähigkeiten ab. Deshalb Annäherung und magischen Schutz getrennt beurteilen. Zwei Banditen und der Erwerb der Signaturfähigkeit um Stufe 5 sind eigene Prüfstellen. Daraus folgt weder eine pauschale Absenkung des E-Rangs noch der Bedarf an einer weiteren allgemeinen Dungeonwarnung.
- **Vergleiche fair halten.** Gleiche Attributbudgets, Gegner, Startdistanz und gepaarte Seeds verwenden. Bei Aufträgen zählen Stufe bei Annahme und Kampfbeginn. Den Endstand gesondert ausweisen. Ein konstruierter E-Build kann die Wirkung einer Mechanik zeigen. Wie oft sie erreichbar ist, zeigt erst die gespielte Laufbahn.
- **Grenzen sichtbar lassen.** Gildenangebote und Laborersatz getrennt auswerten. Jede PULSE-Gefahr auszukämpfen ist eine Belastungsprobe. Die taktische Politik mit Vorschau und Kampferinnerung modelliert eine Spielweise. Gerade die Attraktivität von Wahlmöglichkeiten und das Gefühl von Fortschritt bleiben Gegenstand persönlicher Spieltests.
