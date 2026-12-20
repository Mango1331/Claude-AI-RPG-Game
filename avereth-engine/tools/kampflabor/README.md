# Offene Kampfforschung · Avereth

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
