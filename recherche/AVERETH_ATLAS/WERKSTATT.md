# Vom Ortsbuch zum spielbaren Kartenpfad

[Atlas und Prüfpfade](README.md) · [Bearbeitbare Quellen](quelle/) · [Bestehende Atlasgrundlage](../AVERETH_WELTERWEITERUNG_PHASE_1/03_ATLAS.md)

## Was sich durch die Sichtung geändert hat

Die vollständige Landesübersicht von 3C war für die Flächenkontrolle hilfreich. Bei der Auswahl eines Stadtviertels konkurrierten dort aber Hunderte von Informationen um Aufmerksamkeit. Das neue Landesblatt beantwortet vor allem die Frage „In welche Stadt oder Landschaft möchte ich schauen?“. Erst nach dieser Wahl werden die kleinen Flächen oder Viertel angeboten.

| Blatt | Auswahl auf dem Bild | Zurückgehalten bis zur nächsten Wahl |
|---|---|---|
| I · 1 Kontinent | Fünf Reiche und zwei unabhängige Randgebiete. Beide bisherigen Ansichten, Sitze und große Naturmerkmale. | Landesziele, Wege, einzelne Landschaftsflächen und Dienste |
| II · 7 Landesblätter | Alle 98 großen Landschaften und 107 Siedlungen über sieben Blätter verteilt. Wahlweise Relief oder politische Räume mit Namen im Buch. Ortszeichen, Fernwege, Gewässer und Grenzen bleiben stehen. | Teilgebiete, einzelne Abenteuerziele und städtische Einrichtungen |
| III · 42 Städte und 65 Dörfer | Stadtbild mit anwählbaren Vierteln. In Dörfern wenige einzelne Zeichen. | In den Städten die Dienste der einzelnen Viertel |
| III · 98 Landschaften | Nur die gewählte Landschaft mit zwei bis sechs Teilen, zugehörigen Siedlungen und bekannten Landeszielen. | Kleinere lokale Entdeckungen, sofern vorhanden |
| IV · 132 Viertel | Hervorgehobener Ausschnitt aus demselben Stadtgrundriss. Symbole markieren die Dienste im gewählten Viertel. | Ein Klick öffnet den Eintrag im Buch. Das Blatt endet hier. |
| IV · 392 Teilgebiete | Einzeln abrufbare Geländeausschnitte. Wege, Gewässer, bekannte Abenteuerziele und lokale Entdeckungen folgen demselben Raum. | Ein leerer Geländeausschnitt benötigt keine eigens vorbereitete Geschichte. |

**737 aufrufbare Kartenansichten aus 123 Grundzeichnungen.** Gezählt wird jeder Kartenpfad einmal. Ansichtswechsel, Filter, Beispielstände und einzelne Einträge zählen nicht zusätzlich. Die 123 Zeichnungen bestehen aus zwei Kontinentfassungen, 14 Landesfassungen und 107 Siedlungsbildern. Die übrigen Ansichten entstehen aus den Geometrien und Ausschnitten. Die bisherigen Versionen und ihre eigenen Vergleichskarten bleiben in den Phasenordnern auffindbar.

**Übernommen** wurden die vier Ebenen, der jederzeit erreichbare Standort, Auswahl direkt im Bild, getrennte Wissensstände und die Verfolgung aktiver Aufträge. **Abgewandelt** wurde die Gefahrenanzeige. Der Autorenblick bietet alle vier üblichen Urteile. Im Spielbeispiel stehen dagegen einzelne Berichte mit Quelle oder Alter. Eine frühere Meldung kann dem redaktionellen Urteil widersprechen. **Verworfen** wurden die Nummernübersicht als Einstieg, ein Marker pro Auftrag am selben Kartenpunkt, ein eigener Raumplan pro Gebäude und eine frei berechnete Ersatzroute zwischen zwei Zielen.

## Zeichnen und wiederverwenden

**Vier Grundformen genügen für die lokale Darstellung.** Ein Viertel nutzt das vorhandene Material der Längszeile, des geteilten Hofs oder des Platzrings aus [3C](../AVERETH_WELTERWEITERUNG_PHASE_3C/01_ENTWURF.md). Die vierte Form ist der Ausschnitt eines Landschaftsteils. Individuell gezeichnete Städte behalten ihre alten Häuser, Gewässer und Wege. Für sie gilt dieselbe Hervorhebung des angewählten Viertels. Es gibt keine Sammlung von 132 unabhängigen Viertelgrundrissen. Körperformen, Dachtypen, Farben und Dichte kommen aus dem jeweiligen Ortsblatt. Weitere Piktogramme können die Zeichen in [zeichen.js](quelle/zeichen.js) ergänzen.

- [binden.py](quelle/binden.py) nimmt die Geometrie und Zeichnungen aus den Phasen I bis IIIC auf, trennt sie von der alten Legende und verknüpft die Bildpunkte. Die sieben Konturen sind zugleich die Klickflächen des Kontinents. Landesblätter nutzen die [Zeichenwerkstatt II](../AVERETH_WELTERWEITERUNG_PHASE_2/quelle/zeichnen.py). Die 392 Konturen kommen aus den [Flächendaten 3C](../AVERETH_WELTERWEITERUNG_PHASE_3C/gebiete/). Alle 33 vorbereiteten Dungeonziele bleiben in der Datenbasis. In der Spielprobe wirkt darauf eine Wissensauswahl.
- [viertel.py](quelle/viertel.py) verwendet in Ashbridge die sieben vorhandenen Viertel, begrenzt durch Ufer, Straßen und Mauerzüge. Old Market heißt im deutschen Prüfpfad „Marktviertel“. Bei den übrigen individuellen Blättern geben die Beschriftungen aus [3B](../AVERETH_WELTERWEITERUNG_PHASE_3B/quelle/orte.py) die Zentren vor. Bei den 29 weiteren Städten bilden das örtliche Wahrzeichen und ein oder zwei weiter entfernte Baugruppen die Kerne. Die schematischen Grenzen liegen jeweils in der Mitte zwischen Nachbarn. Sie können bei Bedarf redaktionell ersetzt werden. Bei Dörfern entfällt die Teilung.
- Die Symbolwahl berücksichtigt zuerst den Zweck eines Dienstes, dann sein Bildmotiv. Die 578 Einträge liegen an 532 vorbereiteten Bildpositionen. Die Reihenfolge für die Anzeige bevorzugt Standort und Aufträge. Wenn mehrere Dienste eine Nummer teilen, trennen sich die Zeichen um den gemeinsamen Ausgangspunkt. Eine feine Linie verweist auf den Bildanker. Diese Verschiebung schützt die Lesbarkeit. Sie behauptet keine neue Lage. Auf engem Raum verschwinden zuerst zusätzliche Namen. Das Buch bleibt vollständig für die gewählten Filter.
- [zeichnung.js](quelle/zeichnung.js) schneidet die ausgewählte Landschaft an der Originalgrenze aus. Lokale Geländezeichen folgen dem Lebensraum und einer stabilen Auswahl anhand des Gebietsschlüssels. Seen, Flüsse und Wege nutzen die alten Punkte. Beim Vergrößern werden die Striche schmaler. Die [Gebietsbeispiele aus 3B](../AVERETH_WELTERWEITERUNG_PHASE_3B/quelle/wildnis.py) und [Ashbridges Umland](../AVERETH_WELTERWEITERUNG_PHASE_3/quelle/umland.py) werden über die Umkehrung ihrer jeweiligen Bildtransformation zugeordnet. 55 lokale Einträge ergänzen so die bisherigen Landesziele. Auf der Fläche einer neuen Landschaft werden keine fremden Nachbarblätter eingeblendet.
- [probe.js](quelle/probe.js) hält die Lesebeispiele getrennt von der Zeichnung. Weitere bereits erfasste Orte lassen sich über die bestehende Zuordnung, einen bekannten übergeordneten Ort und ein passendes Symbol zeigen. In der Probe stammt der stabile Punkt für Moth & Needle aus dem Ashbridge-Entwurf. Thread Camp hat seinen alten Bildanker im Umland. Der Marktstand der Schmiede teilt sich den Anker des Bell Market. Er ist der einzige eigens für den Prüfpfad hinzugefügte Beispieldienst. Die bestehenden 578 Einträge bleiben unverändert.

**Bearbeitungsbeispiel.** Für eine andere Markteinteilung die Platzkontur in [viertel.py](quelle/viertel.py) und die angrenzenden Konturen gemeinsam ändern. Eine im Dorf geänderte feste Adresse zuerst in der [Ortswerkstatt 3C](../AVERETH_WELTERWEITERUNG_PHASE_3C/02_WERKSTATT.md) nachführen. Bei einer geänderten Gebietsform die Zuordnung aller Dienste und Zielpunkte prüfen. Farben des Rahmens und die Größe der Bildzeichen stehen in [atlas.css](quelle/atlas.css), die Bedienung in [pult.js](quelle/pult.js), die Blattstruktur in [rahmen.html](quelle/rahmen.html). Der Neubau überschreibt nur die HTML-Ausgabe dieses Ordners.

## Was die Beispiele belegen

Die fünf Stände setzen für die Prüfung sieben bereiste Länder und viele bekannte öffentliche Orte voraus. So lässt sich jedes Landesblatt öffnen. Für das spätere Spiel gilt weiterhin die Freischaltung nach dem ersten Besuch. **Autorenblick** ist eine ausdrückliche Sichtungsfunktion. Das Offline-Archiv enthält alle Forschungsdaten und eignet sich daher nicht zur Geheimhaltung gegenüber Lesern des Quelltexts.

| Stand | Belegter Aufenthalt | Wichtiger Unterschied |
|---|---|---|
| Erster Besuch | Halle der Abenteurergilde in Hunters’ Rise | Nur erste Anker in Ashbridge. Das Eskortenziel ist bekannt, eine Strecke noch offen. |
| Markttag | Schmiedestand im Marktviertel | Fünf aktive Aufträge. Zwei Ziele in der Stadt, zwei in der Brückenmark und ein Eskortenziel. Moth & Needle ist bekannt. |
| Im Revier | Thread Camp in Scarp Steps | Neues Wissen aus dem Umland. Das Lager hat einen eigenen Bildpunkt. Keine aktive Eskorte mehr. |
| Heimkehr | Copper Kettle in Hearth Row | Nur das Gesprächsziel bleibt aktiv. Frühere Ziele können als Orte bekannt bleiben, ihre alten Auftragsrauten verschwinden. |
| Autorenblick | Marktstand als Positionsbeispiel | Redaktioneller Vergleich der Flächen, Dienste und Gefahren. Kein aktives Auftragsbeispiel. |

Für den Vergleich sind dies Momentaufnahmen. Ein Standwechsel ersetzt alle beispielhaften Angaben gemeinsam. Es gibt keine „Quest abschließen“-Funktion. Die Schaltfläche „Nicht verfolgen“ entfernt nur die Hervorhebung. Andere aktive Ziele bleiben sichtbar. Die Linie zwischen Ashbridge und Blackgate folgt genau dem gemeinsam vereinbarten Stück der [Königsstraße](../AVERETH_WELTERWEITERUNG_PHASE_2/quelle/dusk.txt). Sie wird auf das jeweils betroffene Gelände beschnitten. Die Zielmarkierung einer nur ungefähr bekannten Jagd bezeichnet die ganze hervorgehobene Fläche. Ein Monsterpunkt lässt sich daraus nicht ablesen.

## Spätere Anbindung, noch ohne Produktänderung

Die bestehende Trennung ist bereits im [Ortsbuch der regulären Linie](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bc4de7331ba1bf06d8bac366860411d689489c7f/avereth-engine/src/v4/place_book.js) und im [Atlasmodell der UI](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/52a197ec1e58612e0ff33ba2f5db356296ed1939/avereth-engine/src/ui/stage/atlas-model.js#L38-L98) angelegt. Daraus ergeben sich für eine spätere Umsetzung folgende Empfehlungen.

1. **Weltbestand und Wissen.** Die feste Zeichnung wird mit tatsächlich bekannten Einträgen aus dem bestehenden Ortsbuch verbunden. Die UI verwendet bereits `knownPlace`. Existenz, Angebot im Kontext und Erreichbarkeit sind nochmals getrennte Fragen. Unbekannte Inhalte bereits vor der Übergabe an die Spieleransicht auslassen.
2. **Standort.** `scene.at` liefert den belegten Aufenthaltsort. Über bekannte Eltern zum tiefsten sinnvollen Kartenblatt gehen. Ein angenähertes Ziel in `scene.approaching` ist noch kein Aufenthalt. Wenn nur das Viertel bekannt ist, reicht dessen Hervorhebung. Es entsteht kein fiktiver Gebäudepunkt. Die Kartennavigation schreibt weder den Ort noch eine Reiseabsicht zurück.
3. **Aufträge.** Das UI-Modell filtert bereits aktive eigene Aufträge und verbindet Ziel und Abgabe mit bekannten Einträgen. Daraus die sichtbaren Ziele je Ebene zusammenfassen. Kein Eintrag für fremde, abgeschlossene oder aufgegebene Aufträge. Bei unsicherem NPC-Wissen höchstens das zuletzt belegte Gebiet samt Hinweis zeigen. Aus einer Eskorte ohne belegte Strecke lässt sich kein Verlauf ableiten.
4. **Organische Orte, Speichern, Laden und Revision.** Dem bestehenden Ort seine Bilddarstellung zuordnen. Wo kein fester Anker vorliegt, eignet sich ein stabiler Platz am bekannten Bauverband oder eine Darstellung im Ortsbuch. Eine solche Zuordnung gehört zur vorhandenen Identität. Das Bildzeichen selbst erzeugt keinen Ort. Nach Reload, Rücknahme oder revidierter Szene die Anzeige aus dem gültigen Stand aufbauen. Entfallene Funde und Zielzeichen aus der Anzeige entfernen, ungültige Auswahl auf den nächsten bekannten Vorfahren zurückführen. Keine zweite Speicherdatei oder Ortsverwaltung.
5. **Kontext und Laufzeit.** In der Demo werden die komprimierten Zeichnungen mitgeliefert. Im Bild liegt eine Zeichnung, bei Ausschnittswechseln desselben Blattes wird sie weiterverwendet. Papiertextur und Bauzeichen sind geteilt. Bei einer Anbindung genügen dem Erzähler die für die aktuelle Szene relevanten bekannten Namen, Beziehungen und Folgen. SVG, sämtliche Gebietsgrenzen und fernes Händlerwissen gehören nicht in den Modellkontext. Die Beobachtung des organischen Wachstums folgt [dem Langzeitplan aus 3C](../AVERETH_WELTERWEITERUNG_PHASE_3C/01_ENTWURF.md#später-beobachten). Keine feste Obergrenze.

Die [zurückgestellte Reise-Minimap und der Wegplaner](../AVERETH_WELTERWEITERUNG_PHASE_1/03_ATLAS.md) gehören weiterhin in eine spätere Runde. Die Atlasprobe implementiert keine Reise-, Handels-, Begegnungs- oder Questmechanik.

## Nachbauen und prüfen

Die Ausgangsprüfung begann auf [acfba135](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/acfba1352e2eb517abd0264cf4659934f83beb35). Die anschließende Notiz zur Minimap und die parallel veröffentlichte Handelsprüfung wurden auf main berücksichtigt. [ENT-485](../../ideenregister/REGISTER.md#ent-485) dokumentiert das Ziel des Auftrags. Sie erteilt keine technische oder persönliche Abnahme.

Im vollständigen Checkout in diesem Verzeichnis ausführen. Die Systembibliotheken entsprechen der [Werkstatt 3C](../AVERETH_WELTERWEITERUNG_PHASE_3C/02_WERKSTATT.md). Der Browserlauf verwendet Python mit Playwright und Chromium unter `/usr/bin/chromium`.

```bash
/usr/bin/python3 -B quelle/bauen.py
python3 -B quelle/probe.py --bilder
python3 -B quelle/probe.py --alle
```

- Der Neubau prüft die flächentreue Teilung, 42 Städte, 65 Dörfer, 132 Viertel, 578 feste Einträge, 33 Dungeonziele, Elternbezüge, Schmiede und Eskortenstrecke sowie alle 123 Zeichnungen samt internen SVG-Verweisen.
- Die [Bedienprobe](quelle/probe.py) klickt mit dem Browser auf Schilder und Flächen, wechselt Beispielstände und Ansichten, prüft die Zielauswahl, die Route, verschwundene Marker, die bekannte und unbekannte Gefahr, die Wiederkehr eines Orts, Filter, Zoom, Verschieben und Rücksprung. Desktop mit 1.500 × 940 und zusätzlicher Standortprobe bei 1.280 × 720 Pixeln. Sieben Bildschirmbilder im Ordner [bilder](bilder/). Der Lauf blieb offline und ohne Browserfehler.
- Der vollständige Durchlauf öffnet alle **737** Kartenpfade und beide Fassungen von Kontinent und Landesblättern. Er prüft die Zuordnung im Browser und die Einträge im Buch. Dabei ist die Rasterung der Grafik ausgeblendet. Das ist keine optische Einzelprüfung aller 737 Ausschnitte.
- Persönliche Bildwirkung, mobile Darstellung, echte Kampagnen, Spielstandrevisionen und Performance in der Engine wurden nicht abgenommen. Es fanden keine kostenpflichtigen Modellanfragen statt.
