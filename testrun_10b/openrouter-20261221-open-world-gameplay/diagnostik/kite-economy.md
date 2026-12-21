# Kite · Wie die Jagd den ersten Dolch finanzierte

**Der Kauf ist vollständig gebucht. Der hohe Erlös hängt am erzählten Gebot des Schmieds.** Die 14 und die 100 Gold beziehen sich jeweils auf denselben Fünferstapel. Sie belegen keinen festen Preisunterschied zwischen Blue Loom und Glassmere.

| Schritt und Nachricht | Beleg | Gold danach |
| --- | --- | ---: |
| S32 M11–12, S44 M19–20 | Erste Jagd, sechs Platten. Ludger kauft alle sechs für 30 Gold. | 50 → 80 |
| S61 M27–28, S79 M33–34 | Zweite Jagd, fünf Platten. Ludger bietet wegen Fahrt und Absatzrisiko 13 für alle. | 80 |
| S83 M35–36, S84 M37–38 | 14 einschließlich Begleitschutz ersetzen das erste Gebot. Das Angebot bleibt bedingt. Am Tor bestätigt Ludger den Preis in der Erzählung, die Engine führt ihn weiter im Wollspeicher. Der Verkaufsversuch scheitert im Planner (S87 M39–40). | 80 |
| S94 M45–46, S105 M49–50 | Der Schmied will Chitin für Griffe und Parierstangen. Den Stückpreis von 20 verwirft die Engine zunächst als unklar. Erst die konkrete Gesamtsumme von 100 erzeugt das feste Gebot `offer.t50.7`. | 80 |
| S107 M51–52 | Die Annahme bewegt den Stapel zum Schmied, verbucht einmal +100 und lässt Ludgers Gebot verfallen. Die Wiederholung als `coin.gift` wird mit `coin_already_received` abgewiesen. | 180 |
| S111 M53–54, S117 M55–56 | Kauf über `offer.t48.6` für 140. Der feine F-Dolch wird angelegt, der Starterdolch wandert ins Inventar. Waffen-ATK 10 → 14. | 40 |

## Wer den Preis festlegte

Beide Beutestapel tragen `value_gold: 3` je Platte. Ein regulärer Aufkäufer für Monsterteile (`loot`) zahlt gerundet 75 % je Stück, also 2 Gold. Für sechs und fünf wären das 12 und 10 Gold. Beim Nachspielen der gespeicherten Events liefert `ankaufGold` für beide tatsächlichen Käufer hier jedoch `null`.

* Bei Ludger meldet der Extraktor in S40 M16 und S41 M18 jeweils `trade: loot`. Die erste Anlage als abwesende Person übernimmt den Wert nicht. Beim späteren Eintritt ist Ludger bereits bekannt. Seine Rolle „factor“ allein führt zu keinem erkannten Gewerbe.
* Beim Schmied ist `trade: smith` gespeichert. Sein regulärer Ankauf umfasst kein Chitin. Der Erzähler darf laut offener Verkaufsanfrage in S105 einen Preis nennen. Ohne feste Ankaufszeile übernimmt die Engine das belegte Gesamtgebot (`canon: false`, `basis: total`, `reason: literal`). Die angeblichen städtischen 14–15 pro Platte sind nur eine Aussage des Schmieds aus M46.

Für den Dolch gilt dagegen der Engine-Preis. In S98 M48 ordnet die Engine die erzählten 280 dem gewöhnlichen feinen F-Dolch zu und korrigiert auf 140 (`price_told`). Die Bühne zeigt daneben die eigene Variante „Split Second“ für 280 (S99, S109). Gekauft wurde die 140er-Zeile ohne deren Kritbonus.

**Folge für die Auswertung.** Bei zwei Verkäufen zum regulären Aufkäuferpreis hätte Kite 72 Gold gehabt. Der Jagderfolg und das Upgrade sind real, die Geschwindigkeit des Upgrades lässt sich aus dieser Partie kaum verallgemeinern.

Geprüft an Kites `tape.jsonl.gz` und `.raw.jsonl.receipts`, W2 `a1ae950a`. Maßgeblich sind `avereth-engine/src/v4/counter.js` (tradeOf, resale, ankaufGold) und `src/v4/world.js` (Personenanlage um 1520 und 2200, personSteps, price_told um 5468 und bid um 5719). Alle Zahlen stammen aus dem Lauf oder der ausdrücklich genannten Vergleichsrechnung.
