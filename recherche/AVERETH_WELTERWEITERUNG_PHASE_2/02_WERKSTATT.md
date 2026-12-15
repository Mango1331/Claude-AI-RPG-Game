# Die sieben Karten lesen und weiterbearbeiten

[Übersicht und Entscheidung](README.md) · [Vergleichsgalerie](GALERIE.md) · [Quellen](01_GRUNDLAGEN.md)

## Warum zwei Ansichten

**Geografie.** Dunkle Nadelwälder, gedeckte Auen, lichte Hänge, Schnee und ausgebrannte Kegel übernehmen die Bildsprache des Kontinents. Größere Siedlungen sind durch Schrift und Silhouette hervorgehoben. Der Kartenrand ordnet jeder Nummer einen Lebensraum zu. Das erleichtert die Frage, wo sich eine Herde bei Tauwetter hinbewegt. Die Namen der kleinen Wälder und Fluren stehen kursiv. Baumgruppen und einzelne Gipfelzeichen illustrieren jeweils ihre benannte Landschaft. Sie erzeugen keine weiteren Orte.

**Politik.** Die gleiche Geometrie erhält vier Farben je Blatt. Stärker umrandete Räume zeigen vorherrschende Ansprüche, die feine Binnenlinie trennt Landschaften. Die Farbbedeutung ergibt sich aus der örtlichen Legende. So teilen sich in Valedorn mehrere räumlich getrennte Besitzungen das Recht der Höhenhäuser. Auf dem Nordblatt markiert die vierte Farbe ausdrücklich die Gebiete ohne dauerhafte Vertretung. Die Flüsse bleiben als Orientierung. Dungeonzeichen, Ruinen und zusätzliche Flurnamen entfallen. Auf dem vollständigen Autorenblatt können weiterhin Pfade zu verborgenen Zielen erkennbar sein. Eine spätere Spielerfassung muss auch verräterische Zuwege und Legendentexte nach Wissen filtern.

Ein Blick auf die Färberroute in Duskreach zeigt den Unterschied. Auf der geografischen Karte wechseln feuchter Grund und Eichenwald, auf der politischen Karte wechseln Gastrecht, Jagdrechte und Brückenzoll. Zusammen machen beide die Entscheidung verständlich, einen verletzten Färber bei einem fremden Hof unterzubringen oder zur Brücke weiterzufahren.

**Geprüfte Alternativen.** Ein Blatt pro Reich mit sämtlichen Farben und Zeichen würde vor allem am Ostufer von Glassmere den Kristallschnitt, das Wasser und den Akademieeinfluss gegeneinander ausspielen. Eine dritte Handelsansicht wäre bei wechselnden Warenströmen interessant. Für den festen Stand reichen zwei Wegsignaturen und die benannten Verläufe in den Verzeichnissen. Eine Gefahrenkarte mit festen Rängen würde hingegen zu viel über unentdeckte Orte verraten und ein Wolfsrevier mit einem konkreten Auftrag gleichsetzen. Deshalb empfehle ich zwei Ansichten je Gebiet.

## Durchgehende Geografie

Die Landesblätter übernehmen die fein gezeichneten Festlandpfade aus [Avereth.svg](../AVERETH_WELTERWEITERUNG_PHASE_1/Avereth.svg) und die Maßangaben aus [geografie.mjs](../AVERETH_WELTERWEITERUNG_PHASE_1/quelle/geografie.mjs). Norden liegt oben, x wächst nach Osten, y nach Süden. Der gemeinsame Bezug bleibt 1,25 km je Zeicheneinheit. Der zweifarbige Balken misst zweimal 50 km. Die Blätter füllen je nach Umriss unterschiedliche Formate. Direkte Pixelvergleiche zwischen zwei PNGs wären irreführend.

Die Redaktion setzt Namen, Mittelpunkte, zusätzliche Leitpunkte für langgestreckte Landschaften, Siedlungen und Wege. Aus den Punkten entstehen zusammenhängende Flächen mit gemeinsam gewellten Kanten. Kleine durch Buchten abgetrennte Reste gehen zur Nachbarfläche mit der längsten gemeinsamen Landkante. Die Lage der Namen und ihre Zugehörigkeit stehen damit für alle Kampagnen fest. Die generierten Linien sind Vorschläge zur Orientierung. Für einen späteren besonders wichtigen Grenzstreit lohnt sich eine handgezeichnete lokale Präzisierung am jeweiligen Tal oder Kamm.

Jede Festlandposition lässt sich einer der 98 nummerierten Landschaften zuordnen. Die acht Seen überlagern die Flächen mit eigenem Namen. Die 36 Flusszüge besitzen feste Bezeichnungen. Für die vorgelagerten Inseln gilt die geografische Gruppe des jeweils nächstgelegenen Gruppenankers am ersten Konturpunkt. Die helle Inselfarbe bezeichnet die Zuordnung zum Blatt und gibt keinen Herrschaftsanspruch vor. Auf der Ebene eines Landes zeigt ein Dorfsymbol den benannten Siedlungskern eines ländlichen Einzugsgebiets. Ein einzelner Hof und seine Bewohner können auf der unteren Ebene Platz finden. Auch in dünn besiedelten Gebieten gibt es keinen Raum, in dem der Narrator eine weitere Stadt oder Region einsetzen soll.

## Über die Blattkante

Die Raute bezeichnet einen gut erkennbaren Übergang. Der Pfeil im Zeichen steht für einen Blattwechsel in beide Richtungen. Die Wege sind keine vollständige Liste zulässiger Bewegungen. Die konkreten Punkte liegen auf beiden Festlandgrenzen. Low Sill liegt am Strom, North Weir bezeichnet den Höhenübergang östlich des Greywater.

| Übergang | x / y | Anschlüsse | Möglicher Anlass für eine Reise |
|---|---|---|---|
| Pine Saddle | 475 / 484 | Court ↔ Caelreth | Rindenstoff gegen Linsen, mit denen die Quellhüter ihre Fasern prüfen |
| White Bark | 449 / 649 | Court ↔ Caelreth | Küstenfelle erreichen die Weber ohne Umweg über Thornheart |
| Slate Gate | 738 / 525 | Caelreth ↔ Valedorn | Schiefertafeln für die Zollstellen am Alder |
| Weavers Gap | 737 / 731 | Caelreth ↔ Valedorn | Tuchzüge und die Gerstenlieferungen der Stromstädte |
| Oath Stair | 1150 / 531 | Valedorn ↔ Dominion | Kronpferde und das erste Essen am Gasttisch |
| Drovers Rest | 1078 / 753 | Valedorn ↔ Duskreach | Viehtriebe in die Gerberstadt, Rückfracht aus Leder |
| Lantern Ridge | 1045 / 868 | Valedorn ↔ Duskreach | Raseneisen gegen Winterfutter, leichter Pfad auf der Kronseite |
| Blue Cinder | 1348 / 777 | Duskreach ↔ Dominion | Rot gefärbte Tücher, Harz für die Seiler |
| North Weir | 1230 / 673 | Duskreach ↔ Dominion | Quellzeugen und Streit um verkohltes Holz |
| High Antler | 457 / 322 | Nordrand ↔ Court | Herden am Übergang vom Eis zum Wald |
| Glass Pass | 615 / 327 | Nordrand ↔ Caelreth | Kühle Lasten und das Eis der Heilkundigen |
| Snowbell | 885 / 279 | Nordrand ↔ Valedorn | Erste Nachricht über die Stärke der Schmelze |
| Hissing Gate | 1179 / 327 | Nordrand ↔ Dominion | Gäste auf der Suche nach warmen Winterweiden |
| Wool Steps | 632 / 877 | Caelreth ↔ Südrand | Gesungene Quittungen treffen auf geeichte Gewichte |
| Low Sill | 906 / 868 | Valedorn ↔ Südrand | Korn umladen und die Pegel beider Ufer vergleichen |
| Sedge Gate | 1005 / 980 | Duskreach ↔ Südrand | Färber und Deichleute teilen dieselben Torfkähne |

**Ränge.** Die jeweils vier Spielideen sind unabhängig voneinander nutzbar. F und E bleiben überschaubar und ortsnah. Bei D und C sind Fachkenntnis und Gefahrenabwägung gefragt. B und A können mehrere Gruppen oder Länder betreffen. S erprobt, was passieren würde, wenn eine örtliche Überlieferung wahr wäre. Kein Land wird durch diese Skizzen zu einer festen Rangzone. Sie geben weder Begegnungen noch die Weiterentwicklung der Spielmechanik frei.

## Werkstatt

Jede SVG lässt sich einzeln öffnen. Die sieben Ebenen trennen Hintergrund und Nachbarn, Landschaften, Papier, Gewässer mit Wegen, Ortszeichen, Beschriftung sowie Kartenrand und Register. Texte bleiben Text. Die eingebettete Papierstruktur stammt vom Kontinentblatt. Die Buchstaben wirken mit Liberation Serif wie im PNG. Wer nur das Aussehen ändern will, kann eine SVG-Kopie bearbeiten. Ein neuer Export aus der Quelle überschreibt direkte Änderungen an den erzeugten Dateien.

- [bestand.py](quelle/bestand.py) enthält die Blattnamen, politischen Gruppen, Gewässer, Inselgruppen und Übergänge.
- Die sieben [Textdateien](quelle/) enthalten je Landschaft x, y, Gelände, politische Gruppe, Namen, Lebensraum und Konfliktidee. Unter `@Orte` stehen Sitz (K), Stadt (C), Dorf (V), Dungeon (D), Ruine (R), Wald (F) und Flur (H). G entsteht beidseitig aus dem gemeinsamen Übergang. Unter `@Wege` verbinden Handelsweg (T) und Pfad (W) feste Ortsnamen und gegebenenfalls zusätzliche Knickpunkte.
- [raum.py](quelle/raum.py) schneidet die Geometrie. [zeichnen.py](quelle/zeichnen.py) setzt Relief, Symbole und Beschriftungen. Feste Startwerte machen die Illustration wiederholbar. [verzeichnis.py](quelle/verzeichnis.py) prüft den Bestand und verbindet die [Profile](quelle/profile/) mit den jeweiligen Tabellen. Die Kennungen wie `dusk-04` gelten nur innerhalb dieses Entwurfs.
- Die Offline-Werkzeuge brauchen Node.js, Python 3 mit GDAL/OGR, NumPy, SciPy, lxml und Pillow, Liberation Serif und Inkscape. Im Forschungsordner mit unverändertem Phase-1-Nachbarordner ausführen.

```bash
/usr/bin/python3 -B quelle/zeichnen.py
for f in karten/*.svg
do
  inkscape "$f" --export-png-color-mode=RGB_8 -o "${f%.svg}.png"
  inkscape "$f" --export-png-color-mode=RGB_8 -w 550 -o "vorschau/$(basename "$f" .svg).png"
done
/usr/bin/python3 -B quelle/verzeichnis.py --schreiben
```

Ohne `--schreiben` läuft die Prüfung der Blätter ohne Dateiausgabe. Sie prüft u. a. die Flächenvereinigung und Flächensumme gegen das Festland, die fünf Sitzkoordinaten, die sechs direkten Verbindungen der Startstädte, den Anschluss aller Siedlungen und Übergänge, Wege außerhalb des Landes oder durch Seen, die Inselrahmen, die SVG-Verweise, die Gleichheit der Landschaftspfade beider Ansichten und die PNG-Abmessungen. Die Wege sind generalisierte Linien. Flussquerungen lassen Brücke, Furt oder Fähre offen, soweit der Bestand nichts festlegt. Die Prüfung simuliert weder Gefälle noch Fahrbarkeit. Die anschließende [Abnahme durch den Nutzer](README.md) ist in ENT-482/483 dokumentiert.
