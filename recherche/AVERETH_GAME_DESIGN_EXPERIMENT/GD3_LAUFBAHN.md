# GD3 D · Vom Apfelhain zur E-Klasse

**Soll ich nach dem Technikwechsel beim Hecht bleiben oder zur Viper aufbrechen?** Auf der sicheren Flussroute erreicht die zweite Technik in allen sechs A0-Läufen nur P1. Mit dem vorhandenen Übungsbefehl schaffen vier den Sprung auf P2. Mit der gelockerten Kampfgrenze erreichen alle sechs P4 oder P5. Letzteres macht aus den kleinsten Gegnern des Reviers vollwertige Lehrmeister. Die Eingabenzahl allein hätte diesen Fehlanreiz übersehen.

Dieser Zusatz zu [GD2](GD2_AUSWAHL.md) prüft den Laufbahnmaßstab aus [GD1 Simulation, §8](linsen/simulation.md) für D auf [A0 .326](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91). Es geht um Power-Rank E bei L15, unabhängig vom Gildenrang. Die anderen Prototypen bleiben aus. [Skript und alle 63 Laufbahnen](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-game-design-codex/avereth-engine/tools/gd/bench/career) verwenden [die D-Varianten](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/avereth-game-design-codex/avereth-engine/tools/gd/bench/growth/path.mjs).

## Wie man die Strecke spielt

In Alderwatch mit Starterausrüstung beginnen. Im Umland am Apfelpressplatz nach einer *cider vole* suchen (L1–3). Ab L5 über den Atlas nach Three Banners reisen und dort *splitwater pike* jagen (L4–7). Ab L10 entweder nach Split Gold zur *goldscale viper* (L8–11) oder am Fluss bleiben. Ab L11 bei jedem Angriff die zweite statt der ersten Starttechnik wählen. In einer ersten Probe war die durchgehend benutzte Technik schon in F1 auf P5. Ein solcher Spezialist bleibt als Kontrolle dabei. Die Risikoreise wechselt bereits ab L2 und L3 das Gebiet.

| Solo-Stil | Erste → zweite Technik | Je fünf Punkte | Bevorzugte E-Richtung |
|---|---|---|---|
| Warrior | Heavy Slash → Quick Slash | STR 3, VIT 2 | offense |
| Rogue | Piercing Thrust → Long Lunge | AGI 2, PER 1, VIT 2 | precision |
| Mage | Arcane Bolt → Flame Lance | INT 3, VIT 2 | arcane |

Die drei Arme verwenden dieselben Startentscheidungen und Seeds. **Basis** lässt die PP-Regel und das normale Klassenangebot stehen. **Praxis** nimmt nach einem Kampf ohne PP der beobachteten Technik vor dem nächsten Versuch eine Stunde `#practice`, solange P5 fehlt, höchstens einmal am Spieltag und ohne Mitternacht zu überschreiten. Kein zusätzliches Warten auf den nächsten Tag. **Weite Grenze** verzichtet auf Üben und setzt mit `widened` im Kampf den maximal erlaubten Rückstand für offensive F-PP auf das größere von vier und Spielerlevel minus eins. Ab L6 kann damit schon ein L1-Gegner zählen. Die beiden D-Arme nutzen nach Erreichen von E das belegbasierte `classWindow`, die Basis `standardWindow`. Die Wahl selbst hat daher keinen Einfluss auf das Tempo bis E.

Jede abgeschickte Aktion zählt einmal, einschließlich beider Startwahlen, Ortswechsel, Suche, einzelner Angriffe, Rast, Übung und gebündeltem `#assign`. Der Angriff enthält bei Bedarf einen Schritt. Unter 70 % HP oder 25 % des jeweiligen Angriffsvorrats folgt vor der nächsten Jagd eine Rast von 600 Minuten. Keine Tränke, Schutzrotation, Flucht oder Ausrüstungswechsel. Die Uhr läuft über gebuchte Weltaktionen und `combatClock`. Die Eingaben enden am E-Aufstieg. Letzte Punkteverteilung und `#class choose` kosten danach in allen 57 Erfolgen zusammen zwei weitere Eingaben. Das sind Befehle, keine gemessenen Mausklicks oder Minuten am Bildschirm.

**Was gestellt ist.** Der Planner und die Erzählerantworten sind Skripte. Die Politik kennt die Arten im Voraus. Jede autorisierte Suche meldet genau ein frisches, aufmerksames Exemplar auf SHORT. Diese drei Populationen haben Gruppengröße 1. PULSE bleibt in allen Armen geschlossen. Damit fehlen Suchpech, Unterbrechungen und zusätzliche Gefahren beim Rasten. Der Versuch spielt eine freie Jagd mit festen Begegnungsbedingungen, ohne Händler, Gilde, Begleiter, weitere Entwicklungsangebote oder Erlöse durch Verkauf.

**Was die Engine entscheidet.** `startCampaign` und `playerTurn` ab L1, Zielprüfung über `chartedTrip` und `validateActionSelection`, Reisen und Suchen über `playerTurnV4` und `replyTurnV4`. Der Versuch prüft Population, Levelband, Anwesenheit und Ablehnungen. Die Antwort enthält kein Gegnerlevel. Echte Aktionen und Initiative bestimmen Treffer, Kosten, Status, PP, Beute und Kampf-XP. Kein XP-Vorschuss, keine gesetzten HP oder Lernpunkte. Das Skript prüft jede XP-Quelle, die kumulierte XP-Summe und die einzelnen Eingaben. Nach JSON-Rundlauf und `fold` ab Beginn von F2 geht es aus dem geladenen Zustand weiter. Auch jeder Endstand einschließlich Tod durchläuft vollständigen Replay, Zustandsvergleich und `validateState`.

## Ergebnisse

Je Arm drei Spezialisten auf Seed 11 als Kontrolle nach dem Vorversuch. Hinzu kommen drei Reisen mit Technikwechsel × drei Stile × zwei weitere Seeds 32607 und 32614. In den Tabellen steht die Reihenfolge **Basis / Praxis / weite Grenze**. Die P-Stufen beziehen sich auf die zweite Technik beim E-Aufstieg.

| Reise | Stil | P-Stufen für 32607 | P-Stufen für 32614 | Eingaben für 32607 | Eingaben für 32614 |
|---|---|---|---|---|---|
| Viper | Warrior | 3 / 3 / 4 | 3 / 4 / 4 | 98 / 99 / 98 | 92 / 93 / 92 |
| Viper | Rogue | 3 / 3 / 4 | 4 / 4 / 4 | 90 / 91 / 90 | 92 / 92 / 92 |
| Viper | Mage | 2 / 2 / 2 | 2 / 2 / 3 | 87 / 87 / 87 | 84 / 85 / 84 |
| Fluss | Warrior | 1 / 2 / 5 | 1 / 2 / 5 | 122 / 124 / 118 | 119 / 121 / 116 |
| Fluss | Rogue | 1 / 2 / 5 | 1 / 2 / 5 | 112 / 114 / 111 | 115 / 117 / 111 |
| Fluss | Mage | 1 / 1 / 4 | 1 / 1 / 4 | 102 / 104 / 102 | 97 / 99 / 97 |
| Risiko | Warrior | 3 / 4 / 4 | 3 / 3 / 4 | 76 / 77 / 76 | 75 / 76 / 75 |
| Risiko | Rogue | 3 / 3 / 4 | Tod | 73 / 74 / 73 | Tod bei 10 |
| Risiko | Mage | 2 / 2 / 3 | Tod | 69 / 70 / 69 | Tod bei 10 |

Die Spezialisten benötigen in allen Armen 95, 92 bzw. 91 Eingaben in obiger Klassenreihenfolge. Alle drei erhalten schon in F1 je 216 PP der ersten Technik, erreichen P5 und üben nie. `zero` in den Rohdaten zählt auch Kämpfe nach P5. Deshalb ist die Zahl allein kein Maß für verweigerten Fortschritt. Bei Technikwechsel beziehen sich `pp`, `zero` und die PP-Spalten der Kampfzeilen auf die zweite Technik, `allPP` auf beide.

| Größe je Arm | Basis | Praxis | Weite Grenze |
|---|---:|---:|---:|
| Starts / E / F-Tode | 21 / 19 / 2 | 21 / 19 / 2 | 21 / 19 / 2 |
| Kämpfe / davon Siege | 574 / 572 | 574 / 572 | 575 / 573 |
| F1 L1–7, Eingaben inkl. Todesläufe | 838 | 838 | 838 |
| F2 L8–14, Eingaben | 963 | 983 | 951 |
| F2 Spielminuten | 55.303 | 56.503 | 54.719 |
| Eingaben bis E, Median der 19 Erfolge | 92 | 92 | 92 |
| Paarweise Änderung bis E | – | 0 bis +2,06 % | −3,48 bis 0 % |
| Paarweise Änderung nur F2 | – | 0 bis +3,70 % | −5,80 bis 0 % |

Insgesamt 1.723 Kämpfe, 64.694 Ereignisse und kein Erreichen des Limits von 80 Kämpfen. Die F1-Kampfzeilen sind pro Start identisch. Bei Seed 32614 sterben Rogue und Mage mit L2 gegen einen L7-Hecht nach 137 Spielminuten, jeweils vor der ersten Wirkmöglichkeit beider Eingriffe. Diese Fälle bleiben im Todesnenner. Es gibt keinen Rücksprung. Die Zuordnung zum Rangband richtet sich nach dem Level vor der Jagd, einschließlich der daraus verdienten Punkteverteilung.

**Grenzprüfung.** Alle 19 vollständigen Paare je Variante bleiben innerhalb ±10 % bis E. Das gilt auch separat für die 16 vollständigen Reisen mit Wechsel. In 14 davon greift Praxis tatsächlich, mit insgesamt 20 Stunden und 360 PP. Sechs dieser 14 gewinnen eine ganze P-Stufe, acht nur Fortschritt darin. Die weite Grenze verändert in 14 Reisen die PP-Summe. Keiner der beiden Arme prüft in dieser Stichprobe einen gefährlichen Kampf *nach* einem wirksamen Eingriff in F1. Die unveränderten zwei Tode sind daher schwache Evidenz. Zwei weitere Seeds und mehrfach verwendete Anfangsstrecken tragen keine allgemeine Sicherheits- oder Balancefreigabe.

## Ein Gegenbeispiel zum bloßen Zählen

Rogue, Seed 32614, Fluss. Nach dem Wechsel trifft Long Lunge zuerst auf einen L5-Hecht. Der Sieg bringt 300 XP, aber bei L11 keine Kampf-PP. In der Praxisvariante steckt der Spieler vor dem nächsten Hecht eine Stunde in die Technik. Beim nächsten erlaubten Termin nach der Rast kommt eine zweite hinzu. Nur ein L7-Hecht liefert noch 18 Kampf-PP. Zusammen ergeben 54 PP gerade P2. In 36 Kämpfen kommen 10.620 XP und 173 Beuteeinheiten zusammen, genau wie in der Basis. Aus 115 werden 117 Eingaben und aus 4.881 werden 5.001 Spielminuten.

Die weite Grenze zahlt schon für den ersten L5-Hecht 18 PP. Beim siebten Kampf mit der neuen Technik fällt ein weiterer L5-Hecht in einem statt zwei Angriffen. Der Lauf endet nach 111 Eingaben mit P5 und 180 Beuteeinheiten. Bei D mit Praxis kommen *precision* und *endurance* zur Wahl. Mit der weiten Grenze erscheint zusätzlich *mobility*. Das gewohnte A0-Angebot enthält bereits *precision*, *offense* und *mobility*. Der zusätzliche D-Weg entsteht im Vergleich zur Praxis durch eine andere Beleglage. Das Beispiel zeigt, wie die PP-Grenze die Klassenwahl beeinflussen kann. In allen Armen wird *precision* angenommen.

**Beute gegenprüfen.** Die Praxispaare stimmen in der Folge der Spieler- und Gegnerstufen, XP und Angriffszahl überein. In fünf der 19 Erfolge ändert sich dennoch die Inventarmenge um −13 bis +3 Einheiten. Die Kampf-ID enthält die Zugnummer (`src/engine.js:774`). Der Materialwurf verwendet Kampf- und Figuren-ID (`src/v4/loot.js:112,147`). Ein weiterer Befehl kann spätere Beute neu bestimmen. Bei weiter Grenze weichen zusätzlich drei Gegnerstufenfolgen am Fluss ab. Die Paare vergleichen deshalb vollständige Entscheidungen ab gleichem Start, keine identischen Einzelwürfe. Der Goldbestand bleibt überall gleich. Stückzahl ist kein Marktwert.

**Folgerung.** Den Fluss als verlässlichen Beuteort erhalten. Nach einer wirkungslosen Nutzung kann die nächste reale Übung angeboten werden. Wer schneller wachsen will, hat einen Grund, eine neue Jagdregion zu suchen. Eine weiche Grenze bis zum Rangboden würde ausgerechnet das Bleiben beim Hecht mit mehr Technikfortschritt belohnen als die Reise zur Viper. Diese Variante verwerfen. Vor einer späteren Freigabe wären insbesondere freiwillige Nichtannahme, ein echter Gefahrenwechsel nach der Übung, Gruppen, andere Stile und ungeschützte Ruhephasen zu prüfen.

## Reproduktion

Im Experimentbranch unter `avereth-engine/`, Node 24.22.1. Die Wiederholung lieferte bytegleiche Rohdaten. Jede Zeile in `rows` enthält die Befehlszählung und das Kampfprotokoll in der Feldreihenfolge von `config.logFields`. Unter `log` ist der Eingabenzähler am Kampfende vor dem anschließenden Verteilen freier Punkte abgelesen.

```sh
unset OPENROUTER_API_KEY AVERETH_LLM_KEY AVERETH_LIVE_API_KEY
node tools/gd/bench/career/run.mjs | cmp - tools/gd/bench/career/results.json
```
