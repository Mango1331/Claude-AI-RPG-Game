# Die Kontinentkarte weiterbearbeiten

[Reliefkarte als SVG](Avereth.svg) · [Grenzstudie als SVG](Grenzstudie.svg) · [Geografische Zeichendaten](quelle/geografie.mjs) · [Zeichenwerkzeug](quelle/karte.mjs)

## Lesereihenfolge und Varianten

Die **Reliefkarte** soll zuerst wie ein Spielkontinent lesbar sein. Dann sieht man die Unterschiede zwischen den Reichen. Im Westen bricht die Küste in bewaldete Landzungen auf, im Norden schließt ein heller Grat die Ebene ab, im Südosten werden dunkle Wasserflecken und schmale trockene Rücken sichtbar. Die orangefarbenen Höhen fassen das Becken des Cinder Throne ein. Die Territorien bleiben durch die helle Kontur mit rotbrauner Binnenlinie auch dort lesbar, wo die Wald- und Gebirgsfarben eine Grenze überqueren.

Die **Grenzstudie** verwendet denselben Ausschnitt und dieselben Flächen, Ströme, Sitze und Namen. In ihr lassen sich die Länge der Grenze Duskreach–Dominion und die Lage des Unterlaufs außerhalb der Krone besonders leicht prüfen. Zum Entscheiden über die Gestalt von Avereth bevorzuge ich das Relief. Die Studie lässt offen, weshalb die lange Grenze im Osten nur wenige bequeme Übergänge bietet. Als politisches Vergleichsblatt bleibt sie nützlich.

- Großbuchstaben benennen Reiche. Eine Krone im roten Rund steht für eine Hauptstadt, ein goldener Stern in einer dunklen Raute für einen Herrschaftssitz. Beide Formen sind abstrakt. Sie setzen für Thornheart keinen Palast und für Cinder Throne keine Menschenstadt voraus.
- Kursiv stehen Großlandschaften und Gewässer. *Glassmere* im blauen Seebecken ist ausschließlich der See. Die fünf Mittelpunktzeichen sind die einzigen Ortssymbole. Bäume, Kegel und Schilf stehen für Gelände, keine einzeln besuchbaren Objekte.
- Der helle Nordsaum und das ockerfarbene Unterland im Süden sind außerhalb der fünf Großmächte dargestellt. Die Reichsgrenzen laufen bis an die Küste. Schären gehören zur Küstenzeichnung und haben keine politischen Klickflächen.
- Das Blatt enthält weder Straßen, vergangene Stationen, Quests, Gefahren, lokale Verwaltungsgrenzen, Dungeons oder Spielfiguren noch unsichtbare Ebenen mit solchen Informationen. Eine Reiseroute lässt sich nicht aus einem Flussstrich ableiten.
- Bei einer Breite um 900 Pixel sind Länder und Sitze die primäre Lesestufe. Für kleinere Flussnamen ist die große Ansicht sinnvoll. Der Rahmen gehört zum Einzelblatt und lässt sich für andere Ausschnitte ausblenden.

## Zwei Bearbeitungswege

**Direkt in einem Vektoreditor.** Die Dateien sind eigenständig. Inkscape zeigt auf der Hauptkarte 15 benannte Ebenen. Die SVG enthält echte Texte, editierbare Pfade und wiederverwendete Bildzeichen. Eine eingebettete, eigens berechnete transparente Rasterkachel erzeugt das Papierkorn. Sie kann separat ausgeblendet werden. Für die Textmetriken der PNGs wurde Liberation Serif genutzt. Ein Ersatzfont kann die Laufweite ändern. Für freie Retuschen zuerst eine Kopie der SVG anlegen, da das Zeichenwerkzeug die ausgelieferte SVG beim nächsten Lauf neu schreibt.

**Über die gemeinsamen Zeichendaten.** In [geografie.mjs](quelle/geografie.mjs) sind die wesentlichen Stützpunkte, Richtungen und Verbindungen hinterlegt. Eine neue Ausgabe beider Dateien erfolgt ausschließlich auf ausdrücklichen lokalen Aufruf. Es gibt keine Anbindung ans Spiel oder an einen Provider.

| Teil | Inhalt und Bearbeitungsregel |
|---|---|
| `coast` | Küstenabschnitte im Uhrzeigersinn. Gemeinsame Endpunkte mit Grenzen und Flussmündungen zusammen bewegen. |
| `borders` und `areas` | Jede Landgrenze hat eine Definition. Das Minuszeichen kehrt ihre Richtung für das Nachbarpolygon um. Die Zeichenroutine berechnet gemeinsame Abschnitte einmal. Die SVG enthält die fertig geschlossenen Flächen, daher bei Grenzänderungen bevorzugt die Quelle anpassen. |
| `lakes` und `rivers` | Gewässernamen im Code sind Arbeitsschlüssel. Die Stützpunkte laufen vom Ursprung zur Mündung. Zuflüsse treffen einen vorhandenen Punkt des Hauptlaufs oder eines Seerands. Der zweite Deltaarm zweigt am Unterlauf ab. |
| `seats` | Kartenpunkte, Namen, bestehende Reichs- und Ortskennungen sowie Unterscheidung `capital` / `seat`. Die Namen und Kennungen kommen aus .290. Das Spiel liefert keine Koordinaten dafür. |
| [karte.mjs](quelle/karte.mjs) | Beschriftung, Rahmen, Schären, grafische Feinheit der Linien, Geländezeichen und bewusste Freiräume. Der feste Zufallsstart dient allein dem Zeichnen. Nach Änderungen des Linienverlaufs auch die nachfolgenden Illustrationen und Schriftlagen prüfen. |

Der gemeinsame Zeichenraum reicht von (0, 0) links oben bis (1800, 1250) rechts unten. Das große PNG verdoppelt beide Achsen. Ein Punkt (x, y) auf der SVG entspricht dort (2x, 2y). Künftige eigenständige Landesblätter können die Umrisse und Flussquerungen übernehmen, ohne die grafischen Zeichen hochzuskalieren. Eine Flussmündung, ein Grenzknick und ein Sitz genügen häufig schon zum Abgleich einer neuen Zeichnung. Die endgültige Entscheidung darüber, wo die Stadt am Fluss liegt, bleibt redaktionell. Die Zeicheneinheiten sind keine Spielfelder.

| SVG-Fläche | SVG-Mittelpunkt | x | y |
|---|---|---:|---:|
| `realm.verdant_fang_court` | `loc.thornheart` | 315 | 620 |
| `realm.caelreth` | `loc.asterhall` | 639 | 604 |
| `realm.valedorn_crown` | `loc.crownheart` | 957 | 630 |
| `realm.duskreach` | `loc.blackgate` | 1252 | 899 |
| `realm.ashen_scale_dominion` | `loc.cinder_throne` | 1372 | 532 |

**GPT-WELT-02.** Der alte Punkt (974, 592) liegt 52,04 km Luftlinie vom Zusammenfluss entfernt. Beide Flusszüge und der neue Hauptstadtpunkt verwenden nun die gemeinsame Koordinate `confluence`. Der Standort bezeichnet im Kartenmaßstab die Stadt am Ufer.

Die unabhängigen Flächen `margin.north` und `margin.south` haben jeweils eine eigene Kennung. Beide SVGs markieren die fünf Reichsflächen und zwei Randgebiete mit `data-atlas-level="2"` als Ziele künftiger Karten. `data-area-kind` unterscheidet `realm` und `margin`. Das sind redaktionelle Hinweise ohne Klickfunktion. Der Maßstab `kmPerUnit` dient ausschließlich der Kartenplanung. Keine der Zeichendateien speichert Spielerwissen, aktuelle Bewohner oder Spielzustand.

## Reproduktion und Prüfung

Aus diesem Ordner mit Node.js 24 und Inkscape 1.4, ohne npm-Pakete. Die ersten drei Befehle prüfen und zeichnen, die letzten drei exportieren.

```sh
node quelle/karte.mjs --pruefen
node quelle/karte.mjs
node quelle/karte.mjs --grenzen
inkscape Avereth.svg -w 3600 --export-png-color-mode=RGB_8 -o Avereth.png
inkscape Avereth.svg -w 1800 --export-png-color-mode=RGB_8 -o Uebersicht.png
inkscape Grenzstudie.svg -w 1800 --export-png-color-mode=RGB_8 -o Grenzstudie.png
```

**Durchgeführt auf dieser Fassung**

- Kontrolle der fünf Reiche und zwei Randgebiete, der direkten Valedorn–Dominion-Grenze, der fehlenden Küste Valedorns, der beiden südlichen Crownwash-Mündungen und der Lage Crownhearts am Zusammenfluss.
- Geometrieprüfung der geschlossenen Festlandküste, der sieben Festlandflächen und der acht Seen. Kontrolle auf echte Selbstkreuzungen und Flächensumme. Alle fünf Sitze liegen im zugehörigen Land und außerhalb der Seen.
- Prüfung der 36 Flusszüge einschließlich Nebenläufen und zweitem Deltaarm auf Mündungspunkte, ungewollte Kreuzungen der Mittellinien und Lage der inneren Stützpunkte. Jeder gezeichnete See hat einen Abfluss. Das ist eine zweidimensionale Konsistenzprüfung. Die tatsächliche Höhenentwicklung eines Flusses und die Leistungsfähigkeit eines Hafens sind damit nicht berechnet.
- Beide SVGs erneut erzeugt, SHA-256 jeweils unverändert. XML und interne Referenzen geprüft. Die Gruppen für Länder, Meere und Landschaftsnamen, Reichsnamen, Sitze, Grenzen, Küstenpfade und Gewässer sind zwischen beiden Fassungen identisch. Fünf Reichskennungen und fünf Sitzkennungen mit Namen gegen `content/lore.json` auf `bc4de733` abgeglichen.
- Beide Karten gerendert und als Gesamtansicht geprüft. PNGs in sRGB mit 1800 × 1250 und für die bevorzugte Karte zusätzlich 3600 × 2500 Pixeln gelesen. Keine Produkt-, ST- oder Providerläufe. Es gibt keine ausführbare Atlasfunktion in diesem Ordner.
