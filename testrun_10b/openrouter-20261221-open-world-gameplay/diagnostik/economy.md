# Freie Jagd und der erste Ausrüstungskauf

**Offline-Befund für .334 und [W1](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b253cea9d075011cde40af24650ba6f4e1c99440).** Die vorhandenen Preise machen ein frühes Upgrade für erfolgreiche Rudeljäger plausibel. Für mehrere gleich starke Arten am selben Ort unterscheidet sich der Ertrag stark. Der Engpass ist, ob der Spieler vor dem Aufbruch einen Käufer und ein lohnendes Ziel erkennt.

## Was bereits zugänglich ist

Alle 42 Stadtpläne enthalten mindestens je eine Adresse für Schmiede, Magie, Jagdbedarf, Rüstungen, Gemischtwaren, Alchemie und Unterkunft. Im Jagdladen gibt es Funktionen für Trophäenankauf und Bogenausrüstung. Tageszeit, tatsächliche Anwesenheit und Handelssperren gelten weiterhin. Die ersten beiden Beispiele stammen aus den gespeicherten .334-Chats, erneut ausgelesen mit `foldChat` und `counterOffers`. Keine neuen Modellaufrufe oder Spielszenen.

- Mara M40, Ashbridge General Store. 25 Reiserationen für 25 G, in Teilmenge kaufbar. Die Standardration hält 14 Spieltage. M44, The Dry Scale. Zwei Schwänze für zusammen 2 G, ein feiner Bogen für 140 G. Die Jagdmaterialien bringen beim passenden Händler je Einheit 75 % des Richtpreises, gerundet auf ganze Gold und mindestens 1 G.
- Ivo M34, Alderwatch Magic Shop. 52 G im Beutel, feiner Stab 140 G. M278–279 in Crownheart. Haut, Schuppen und Zähne für 18 G verkauft, damit 53 G. M293 im Two Silts, Zimmer für 7 G. Das bezahlt die Unterkunft für 24 Stunden, die Rast bleibt eine eigene Handlung.
- Das reguläre feine F-Schwert, der Bogen und der Stab liefern 14 ATK bzw. MATK, gegenüber 8 beim Startschwert mit Schild und 10 bei Langschwert, Kurzbogen oder Runenbuch. Die feine F-Robe kostet 73 G, der Schild 83 G, das Kettenhemd 94 G. Beim Pfeilmacher kosten ein feiner Köcher mit 25 statt 20 Plätzen 40 G und ein feiner Pfeil mit +1 Bonus 3 G. Ein Standardpfeil kostet 1 G. Die Werkstatt rechnet genau ein geeignetes Material bis höchstens 30 % des Preises an. Spezialeffekt und 24 Stunden Wartezeit machen sie zu einer Wahl für gezielte Ausrüstung.

## Wie viele Jagden wären nötig?

Rechenmodell für 50 G Startkapital und eine 140-G-Waffe. Jede Suche dauert 45 Spielminuten. Annahmen sind neue Gruppen, vollständige Siege, alleiniger Beuteanspruch und Verkauf aller normalen Materialien beim passenden Käufer. Keine Reisekosten, Ausfälle, Sonderfunde oder Verkäufe alter Ausrüstung. Für Gruppen von 1 bis N ergibt `huntGroupSize` bei gleichverteilten Zufallszahlen im Mittel N minus die Summe von √(i/N) für i von 1 bis N−1. Die Spalten rechts teilen die Finanzierungslücke durch den mittleren Erlös und runden auf. Das sind Größenordnungen ohne Garantie und keine gemessenen Spielzeiten.

| Revier und Beute | Stufe · Gruppe | G je Tier im Mittel | G je Suche | Suchen für 90 G · reine Suchzeit | Suchen für 124 G |
|---|---|---:|---:|---:|---:|
| Meridian Fields · Pond beaver | 4–7 · 1–3 | 1,50 | 2,41 | 38 · 28 h 30 | 52 |
| Meridian Fields · Thorn runner | 4–7 · 1–3 | 6,50 | 10,44 | 9 · 6 h 45 | 12 |
| Wain Hills · Wain wolf | 4–7 · 1–5 | 10 | 22,51 | 4 · 3 h | 6 |
| Last Pitch · Widow wolf | 15–17 · 1–8 | 28 | 90,58 | 1 · 45 min | 2 |

Die zweite Lücke enthält zusätzlich drei Rationen, ein Zimmer und einen Heiltrank für zusammen 34 G. Beim F-Wolf kommen 6 G fürs Fell und je 2 G für ein bis drei Zähne zusammen. Das E-Rudel ist für Startfiguren lebensgefährlich. Ein einzelner E-Wolf bringt nur 23–33 G. Eine feine E-Waffe kostet bereits 350 G. Der Elitefund ergibt nach den Tabellen in 12,5 % der Fälle Ausrüstung. Bei einem erstmals bezwungenen Dungeonboss sind es 94 %, im übrigen Fall ein Fertigkeitsstein. Klasse, Ausrüstungsplatz und tatsächliche Verbesserung sind damit nicht garantiert.

**Empfehlung.** Zuerst beim Jagdbedarf den Absatzweg und eine bezahlbare nächste Anschaffung sichtbar machen. Beim Biber können schon zwei verlorene Standardpfeile den normalen Erlös aufzehren. Falls auch nach erfolgreichen Rudeljagden kein früher Fortschritt gelingt, zuerst ein eng begrenztes Gebrauchtangebot für einen tatsächlich schwächeren Startplatz prüfen, etwa einen gewöhnlichen F-Schild. Für den Bogen wäre ein gewöhnlicher F-Bogen mit denselben 10 ATK wie der Startbogen kein Fortschritt. Vor einer Preisänderung Nettoerlös, Munitionsverlust, Heilkosten und tatsächlich angelegte Verbesserungen pro Heimkehr vergleichen.

**Quellen.** Archiv `testrun_10b/openrouter-20261220-world-explorer-334/kampagnen/{Ivo,Mara}/b.chat.jsonl.gz`. Produkt unter `avereth-engine`, insbesondere `src/v4/{towns,settlement,shop_staff,counter,fe_market,items,ammo,workshop,quarry,loot,special_rewards}.js`, `content/{gear,monsters,prices}.json`. Für die Reviere und Zeitkosten zusätzlich `src/v4/{ranges,wild_search}.js` im Experiment. Werte über `gearOfferProfile`, `priceOf`, `ammoStock`, `itemTraits`, `rangePreview` und die Beutetabellen geprüft.
