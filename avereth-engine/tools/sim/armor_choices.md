# K5 · Rüstung, Heimlichkeit und Sprint

**Entscheidung.** Sprint bleibt bei 0 / 2 / 5 STA, schwer ab STR 15 bei 3. Gegen den frühen physischen Zugriff ist schwere Rüstung nützlich. Auf kurzen Jagddistanzen ist Sprint für die hier getestete Angriffsregel entbehrlich. Eine reine Anhebung würde dort keine neue Wahl erzeugen.

Die Alternativprobe verwendet denselben erklärten Schleichversuch und denselben einzelnen d100. Nur wenn eine sichtbare Kreatur unter den tatsächlichen Beobachtern auf ENGAGED, SHORT oder MEDIUM steht, gilt ein situativer Abzug vom AGI-Beitrag. Leicht 0 %, mittel 10 %, schwer 35 %, schwer ab effektivem STR 15 noch 20 %. Die tatsächliche Chance fällt je nach AGI und gegnerischer Wahrnehmung deutlich weniger. Auf leerem Weg, nur vor Bürgern, auf LONG oder nur vor unsichtbaren Beobachtern entfällt er. Keine weitere Belastung für Initiative, DEF, Rast oder Reise. Die Geländebegegnung kann sich auf einer schleichenden Ankunft ereignen.

## Kalibrierung

`node tools/sim/armor_choices.mjs | diff -u tools/sim/armor_choices.csv -` aus dem Engine-Verzeichnis. Neun Szenen × drei Rüstungen × drei Varianten × 20 geschichtete Erstwürfe = 1.620 kurze, gepaarte Kampfproben. Nullvariante `none`, mäßige Probe `moderate` mit mittel −10 und schwer −20 bzw. −10, gewählte Probe `loaded` wie oben. Für beide Vergleiche wird ausschließlich der Beitrag der Rüstung durch den additiven situativen Modifikator ausgeglichen. Der aktive Lauf braucht keinen Ausgleich. In allen Varianten kommen Gegner, Runden, Bewegung, tatsächliche Angriffe, Ausrüstung und Schleichen aus der Engine.

Pro Fünferschritt den ersten Seed ab 9101 mit Eröffnungswurf 3, 8, …, 98 wählen. Kein Filtern nach dem Kampfergebnis. Die Stichprobe erkennt manche kleinen Chancenverschiebungen nicht. Die neun Situationen und Wirkstufen wurden nach Vorproben gewählt. Unter anderem führten gleichstufiger Bär als Boss und gepanzerter Bestienboss für alle drei Rüstungen zum Tod. Das ist eine gezielte Kalibrierung ohne unabhängigen Bestätigungssatz. Alle Gegner sind ab Start beteiligt. Synthetische XP, Startausrüstung und Ausgangslagen. Kein Host- oder Nutzerlauf.

Rogue mit Kurzbogen oder Warrior mit Schwert, identisches Profil pro Vergleich. Level 10 / 18, alle Stücke gängiger Qualität des jeweiligen Rangs. Gleiches Rüstungsbudget von 64 / 196 Gold. Stückwerte leicht, mittel, schwer 48/64/64 bzw. 140/182/196. Übriges Budget ungenutzt. 35 STA, volle HP außer `flight`, `pass` und `wound` mit einem Drittel. Die erste legale Technik ist Power Shot bzw. Heavy Slash, bei Erschöpfung folgt der Waffen- bzw. Grundangriff. In `flight` nach dem Eröffnungsangriff bei jeder Gelegenheit fliehen. In diesen Szenen verlangt die Regel keinen Sprint. Daraus folgt keine Häufigkeit für menschliche Spieler.

| Probe | Leicht | Mittel | Schwer |
|---|---:|---:|---:|
| E-Schamanenboss, Siege vorher / mäßig / gewählt | 19/19/19 | 19/19/19 | 19/19/18 |
| F-Dreiergruppe Wölfe, verwundet, Siege gewählt | 17 | 17 | 20 |
| F-Dreiergruppe Keiler, verwundet, geglückte Fluchten gewählt | 17 | 17 | 17 |
| F-Warrior, zwei Keiler, Rest-HP gewählt bei jeweils 20 Siegen | 131,45 | 138,75 | 137,55 |

**9256** würfelt 88. Die E-Rogue schleicht mit 90,57 / 89,63 / 86,19 Prozent. Leicht und mittel bleiben 182 HP nach dem Schamanenboss. Schwer misslingt der Hinterhalt und die Rogue fällt. Bei mäßiger Belastung hätten 88,48 Prozent noch gereicht. Im verwundeten F-Wolfsfall übersteht nur schwer die Angriffe mit drei HP. Auf der Flucht rettet schwer bei 9256 einen HP, bei 9118 entkommen nur leicht und mittel. Identische Fluchtquoten verdecken diesen Tausch. Ein exklusiver Boss-Sieg ist ein Grenzbeispiel, keine allgemeine Überlegenheit.

**Nächster Zugriff.** Die Handlertests in `tests/v4/k5_armor.test.js` prüfen getrennt den Sprint bei 4/5 STA, STR 14/15 und bei 14 STA die anschließend finanzierbare 12-STA-Technik. In der Hilfsprobe kommt die Figur von LONG nach SHORT. Von zehn STA bleiben für Guard acht nötig. Das reicht leicht und mittel, schwer auch mit STR-Erleichterung nicht. Hier ist ausschließlich der nächste legale Zugriff unter gleicher Distanz und ohne zwischenzeitliche Regeneration geprüft. Eine Rettung ist damit noch nicht verbucht.

Die CSV-Spalte `winnerHP` summiert nur HP bei Siegen. `turns` summiert Aufrufe bis zum Kampfende, `exclusiveVsHeavy` und `exclusiveHeavy` vergleichen ausschließlich das Überleben gepaarter Starts. Bei `flight` werden Fluchten und Tod separat ausgewiesen.
