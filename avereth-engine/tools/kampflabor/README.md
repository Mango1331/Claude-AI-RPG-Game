# Offene Kampfforschung · Avereth

[Kampfforschung II · neue Versuchsreihen und Journal](II/README.md)

**[Forschungsbericht mit Entscheidungen und Grenzen](BERICHT.md)** · [Spielprobe zum lokalen Öffnen](Spielprobe.html) · [Reproduktion](METHODE.md)

591.744 simulierte Kämpfe und 242 vollständige Offline-Spielbögen. Der wichtigste Vergleich misst, was die Spielerentscheidung bei denselben Gegnerregeln bringt. Das Journal dokumentiert auch verworfene Versuche und Korrekturen.

Arbeitsbranch `experiment/avereth-kampflabor`, ab [418d98af](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/418d98af5fbfe6df99265c36a1729395a3241df7) direkt nach 70b22b3c. GD5 mit Anschlusskorrekturen, gleiche Versionsanzeige wie A0 .326. Forschungsauftrag ohne Produktübernahme, Kanonänderung oder Modellaufrufe.

## Journal 1 · vor der Messung

- Die [Projektübergabe](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/03_AKTUELLER_PROJEKTSTAND.md) und die [Engine-Notizen](../../docs/GD5.md) identifizieren die Basis. In der [früheren Gegenprobe](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/fa05b509f6099de6c8ea5631e3d46b323e385333/recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GD4_GEGENPROBE_AD.md) änderte eine Konterwahl nur bei 32 von 640 gemeinsamen Gelegenheiten den Sieger. Wir zählen auch den Preis eines Siegs und prüfen einfache Dauerstrategien.
- Ausgangsfragen. Wann ist ein Grundangriff mehr als der Ersatz bei leerem Vorrat? Wie viel ist ein defensiver Zug **am Ende** wert? Lässt sich eine Absicht auf der Linie über Angriff, Zielwahl und Bewegung unterschiedlich beantworten? Kann ein Verbündeter von einer echten Unterstützungsentscheidung profitieren? Welche Konsequenz bleibt nach einem Kampf?
- Versuchsregeln. Echte Initiative bis zur freien Spielerwahl, Aktionen durch die Engine, gleiche Starts pro Variante, keine Kenntnis zukünftiger Würfe. Getrennte Ergebnisse für Siege, andere Ausgänge, Kosten und Dauer. Ausgewählte Entscheidungen am selben Zustand verzweigen. Harte Fälle, Fehlversuche und negative Resultate erhalten. Keine Aussage über menschliche Vorlieben aus einem Bot-Sieg.
- Die folgenden Commits ergänzen ausführbare Versuche, Protokolle und Auswertung. Für die Übergabe ausschließlich diesen Branch verwenden.

## Journal 2 · erster Wirkungsvergleich

[Ausgangsbefunde und persönliche Tests](BEFUNDE.md) · [externe Quellen und Transfer](QUELLEN.md) · [Rohsummen](defense.json)

`node tools/kampflabor/defense.mjs` ab Engine-Ordner reproduziert 1.920 Zwei-gegen-eins-Kämpfe. Gegen den Elitekeiler L10, Spieler und Helfer je L10, spart das Beachten der bereits sichtbaren Reihenfolge gegenüber ständigem Guard mit Heavy Slash 7,69 STA pro Start bei paarweise gleichen End-HP und gleicher Dauer. Im zugehörigen Schamanentest wäre das bloße Einsetzen von Guard unter Beschuss als Beleg irreführend. Die physische Abwehr spart gegen Magie keinen Lebenspunkt. Das Skript versucht eine alternative Zuordnung nur auf Kopien der Laufbahn.

Für die nächste Messung stehen 360 Konfigurationen und zwei optionale Eingriffe in die reguläre Zugauflösung bereit. Ein Angriff kann eine vorab sichtbare Bindung an die Position erhalten. Nach dem eigenen Zug kann eine tatsächlich bezahlte Abwehr versuchsweise jemand anderem zugutekommen. Im normalen Spiel bleiben beide Funktionen ungesetzt. Die Vorschau der Gegnerabsicht ist auf freie Spielerstopps im Labor begrenzt. Die Varianten sind noch unbewertet.

## Journal 3 · Kalibrierung und eingefrorener Vergleich

[GD5 im Code und die Schutzprobe](GD5.md). Der erste Probelauf mit 43.200 Enden (7100–7103) wird verworfen. Ein Fehler machte den Grundtreffer zur Kopie der Zielwahl. Der Rundenzähler stand nach dem letzten Schlag häufig schon in der nächsten Runde. Korrigiert auf die Runde des letzten Records. Im zweiten Lauf (7200–7203, 57.600 Kämpfe) erreichte die stärkere feste Routine 2.073/2.880 Siege mit der neuen Gegnerregel. Nur an angekündigten Zügen umzustellen brachte 2.181/2.880. Einfach immer den markierten Gegner anzugreifen erreichte mit der sonst offensiven Strategie 1.764/2.880. Das erneute Lesen desselben Signals mit schwacher Ausgangstaktik könnte dessen Relevanz überzeichnen.

Vorab festgelegt für die Bestätigung mit Seeds 8100–8131. Hauptvergleich `tell.watch` gegen `tell.routine` bei identischem Regelwerk. Zusätzlich in jeder Startlage beide Haltungen mit gleichem Seed testen. Bei wie vielen Paaren lohnt sich einmal der Schritt und einmal das Stehenbleiben? Was davon gilt auch gegen eine schon in der Kalibrierung je Lage ausgewählte Routine? Die eigene defensive Bindung durch Grundangriff muss sich gegen die gleiche Aktion ohne Bonus und gegen das normale Lesen der Lage bewähren. Kalibrierung und Bestätigung getrennt zählen.

## Journal 4 · Geleit

[Schutz weitergeben](geleit/README.md) mit 15.840 Gefechten über Pilot, Hauptprobe und knappe Reserve. Beim Mage überleben in der Hauptprobe 804 statt 637 Paare von 960. Zugleich gehen acht persönliche Siege verloren. Freiwilliges Schützen weiter untersuchen. Automatisches Nachrücken aus der zweiten Reihe verwerfen. Ein erster Beleg, dass ein reiner Siegzähler die wichtigste Änderung verdecken kann.

## Journal 5 · der nächste Raum

[Der echte Anlauf von Split Tusk](rush/README.md) und [242 vollständige Spielbögen ab Erstellung](verlauf/README.md). Im Rush-Versuch besiegt eine bereits vorher festgelegte Routine den Elitekeiler in 288/288 Duellen mit Warnung. In der Kampagne machte dieselbe gesparte Lanze auf einem Weg den nächsten Raum billiger und auf einem anderen Weg den Unterschied zwischen Tod und Auszahlung. Der Vorsprung der einfachen Sparregel bestätigte sich auf neuen Brettern nicht. Beim Weiterentwickeln zählen Folgekosten und mindestens ein gezielter Gegenfall.

## Journal 6 · Bestätigung und Spielprobe

[Sechs Situationen selbst entscheiden](Spielprobe.html) mit 21 vorausberechneten Wegen, [Generator](book.mjs) und den [gepaarten Ergebnissen](results/pairs.csv). Bei 23.040 Begegnungen je Antwortstrategie holt das Lesen des Angriffs gegenüber der festen Routine 881 Siege und verliert 118. Der Unterschied fällt viel kleiner aus als gegen absichtlich unpassende Antworten. Bei 588 der 11.520 Starts kehrt die Haltung des Tiers den siegreichen Weg in beide Richtungen um. Gegen die freie Ausweichmöglichkeit läuft die Gegenprobe mit einem Streiftreffer. Zugleich läuft nach Vervollständigung der synthetischen Anwesenheitsliste eine Wiederholung der Matrix. Deren Kalibrierung ist bereits bytegleich.

Der Kontrolllauf mit der normalen Engine bestand 226/226 gezielte sowie 1.311/1.311 Release-Tests (überlappend). Die Spielprobe wurde mit eingebettetem Seiteninhalt in Chromium bei 375 und 1240 Pixeln Breite über alle 21 Möglichkeiten bedient. Die Cloud-Richtlinie sperrt direkte file-URLs.

## Journal 7 · Revisionen und Wiederholung

Die vollständige Wiederholung nach Ergänzung der Anwesenheitsliste reproduzierte alle 360 Einzeldateien jedes Laufs und beide Metadateien bytegenau. [Kontrolltests](lab.test.mjs) einschließlich unabhängiger Referenz und Geleit 11/11. Beim [Streiftreffer](graze.csv) bleibt die feste Routine fast auf GD5-Niveau, der Vorteil durch Lesen sinkt auf 1,60 Prozentpunkte. [Long Lunge](ENTWICKLUNG.md) zeigt eine unerwartet große Angriffssteigerung des geschützten Stils. Erst nach Angleichung auf denselben Angriff wechselt je nach Ausdauer und Gegner die vorteilhafte Variante. Die [Auswertung der alternativen Wege](results/routes.csv) weist gesondert aus, ob schon eine Strategie jeden Start gewinnt.

## Journal 8 · die eigene Ausweichbewegung

Die [Zusatzprobe](layer.csv) umfasst 11.520 Kämpfe. Evasive Step gegen mehrere Angreifer oder den Hieb vorzuziehen rettet mit dem Dolch netto 19 Kämpfe. Mit dem Bogen gehen netto 20 verloren. Im Ogerduo ist der Effekt stark, für das gesamte Feld taugt diese Faustregel wenig. Die [Methodenübersicht](METHODE.md) dokumentiert Skripte und Datenformate.


## Abschluss

Der [Forschungsbericht](BERICHT.md) enthält die Ergebnisse und Grenzen. Die Prüfung umfasst die letzte [GD5-Endabnahme](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d5d4da8f064cba6316b23ecd3966c0ea6551b806/recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GPT_GD5_ENDABNAHME.md). Der Experimentbranch bleibt separat. Keine Freigabe und kein Merge.
