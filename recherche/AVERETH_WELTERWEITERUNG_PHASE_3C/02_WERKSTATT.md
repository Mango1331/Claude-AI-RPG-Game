# Quellen und Bearbeitung

[Zur Sichtung](README.md) · [Entwurf und Abwägung](01_ENTWURF.md) · [Quelldateien](quelle/)

## Abgrenzung

Ausgangspunkt war der verifizierte [Stand von main vor Phase 3C](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/50f7fcf33d0ac7a7b1831e80dbdf1c46100754db). Den parallel hinzugekommenen [Handelsversuch 291](../AVERETH_HANDEL_291/README.md) habe ich bei der Trennung zwischen Adresse und echtem Angebot berücksichtigt. Am Versuchsstand und an der regulären Engine wurde nichts geändert.

| Grundlage | Bedeutung |
|---|---|
| [Kanon](../../02_DESIGN_KANON.md), [ENT-409 und 410](../../ideenregister/REGISTER.md#ent-409), [ENT-478 bis 480](../../ideenregister/REGISTER.md#ent-478), [ENT-482 und 483](../../ideenregister/REGISTER.md#ent-482) | Kein erzwungener Halt an einer Grenze, keine zweite Ortsverwaltung. Eine Karte auf einmal. Die ersten beiden Ebenen sind vorgegeben, darunter bleibt Raum für dauerhafte lokale Ergänzungen. Geografische und politische Ansichten der ersten beiden Ebenen bleiben erhalten. |
| [Kontinent](../AVERETH_WELTERWEITERUNG_PHASE_1/README.md), [Landeskarten](../AVERETH_WELTERWEITERUNG_PHASE_2/README.md), [Flächenberechnung](../AVERETH_WELTERWEITERUNG_PHASE_2/quelle/raum.py), [Bestand](../AVERETH_WELTERWEITERUNG_PHASE_2/quelle/bestand.py) | Unveränderte Namen und Lagen der 107 Siedlungen, Landesziele, Wege, Flussläufe, Seen und die 98 Bezugsflächen. Die regionale Leitfauna und der erste Satz zum Wirtschaftsleben fließen in die Bücher ein. |
| [Ashbridge](../AVERETH_WELTERWEITERUNG_PHASE_3/README.md), [bisherige Vorbereitungstiefen](../AVERETH_WELTERWEITERUNG_PHASE_3B/06_INDEX.md), [Bildwerkstatt 3B](../AVERETH_WELTERWEITERUNG_PHASE_3B/08_WERKSTATT.md) | Die älteren Einzelblätter und ihre Entdeckungsstände bleiben unverändert. Die Empfehlung zur Zeichentiefe wird mit den neuen Vorlagen weiterentwickelt. Eine eigene Grafik verpflichtet zu keiner vollständig vorbereiteten Ortsgeschichte. |
| [Reguläre Lore](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bc4de7331ba1bf06d8bac366860411d689489c7f/avereth-engine/content/lore.json), [Weltlore](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bc4de7331ba1bf06d8bac366860411d689489c7f/avereth-engine/lorebook/Avereth_World_Lore_v0.15.json), [WELT-33](../../ideenregister/REGISTER.md#welt-33), [Handel](../../ideenregister/REGISTER.md#ent-481) | Vertraute Anlaufstellen für wiederkehrende Anliegen. Keine Zusage zu Inventar, Preisen, Verfügbarkeit, Akzeptanz von Besuchern oder zum technischen Handelsablauf. |
| [ENT-484](../../ideenregister/REGISTER.md#ent-484) | Der Auftrag 3C und die Ergänzung zur Wiederverwendung liefern die Leitlinien. Die Anzahl der Unterteilungen, Gebäudenamen, Artenbeispiele, Bilder und die Interpretation der Gefahrenstufen bleiben Vorschläge. |

## Ein Ortsblatt ändern

1. In [haeuser.txt](quelle/haeuser.txt) steht pro neuer Siedlung eine Zeile. Beispiel Pippin mit „H vbt“. H wählt den geteilten Hof, v Vorräte, b Ankauf und t Unterkunft. Auf den Code folgen das örtliche Wahrzeichen, sein Zweck und das Bildmotiv. L steht für Längszeile, P für Platzring. Die erste Bildnummer ist dem örtlichen Merkmal vorbehalten.
2. [ortsbuch.py](quelle/ortsbuch.py) enthält die Auflösung der Dienste und ihre kulturellen Varianten. Für die 29 Städte enthält [schilder.txt](quelle/schilder.txt) einzeln gesetzte Namen in derselben Reihenfolge. Dorfzeichen stammen aus einem regionalen Wortvorrat. Ein Stern übernimmt den Gildennamen. [ergaenzung.txt](quelle/ergaenzung.txt) verweist bei den 13 Altblättern auf vorhandene Nummern. Die geheimen und kampagnenbezogenen Beispielorte von Ashbridge wurden bei der Übernahme in die feste Liste ausgelassen.
3. [werkhof.py](quelle/werkhof.py) enthält die drei Wegeskizzen mit bis zu acht Ankerpunkten, die regionalen Zitate und die Zeichnung der Baukörper. Der Name liefert eine stabile Variation. Größe, Spiegelung, Achse, Hausabstand und Bewuchs variieren. Die örtlichen Straßen treffen die Fernrichtung zum nächsten Stützpunkt des Landeswegs. Der Name am Rand nennt das nächste benannte Ziel auf diesem Weg. Das Schild bedeutet keine direkte Sichtlinie.
4. Eine neue Variante mit dem bisherigen Zeichenvorrat braucht meist nur einen geänderten Formbuchstaben, Dienste und ein Wahrzeichen. In Letterhaven ist zusätzlich die Trennung der beiden Ufer eingetragen. Das Ortsblatt zeigt zwei Wegenetze mit einer Brücke. Ein Ortsname mit Küstenbezug allein ist kein Grund, Meer an den Siedlungskern zu zeichnen. Nail Bay etwa liegt nach der Landesgeometrie rund 43 km von der offenen Küste entfernt. Der Treibholzhandel kann trotzdem den Ort prägen.
5. Die SVGs haben getrennte Ebenen für Gelände, Wege, Häuser, Anker und Namen. In Inkscape bearbeitbar. Bei einem neuen Zeichendurchlauf werden direkte SVG-Änderungen überschrieben. Eigene Fassungen gesondert sichern oder die Änderung in den Quellen nachführen. Der Kartentisch bündelt den zuletzt gesetzten SVG-Stand.

**Auswertung der 578 Einträge.** 143 übernommene feste Anker, 46 neue Dienste an Altadressen, 94 neue örtliche Merkmale und 295 weitere Dienste. Das ergibt 532 verschiedene nummerierte Positionen über alle Blätter hinweg. Für Hausnamen, Nummern und Bildpunkte besteht kein Anspruch auf eine eigene technische Ortsidentität. Die [gemeinsame Datei](orte/orte.json) ist eine redaktionelle Aufstellung.

## Landschaften ändern

[teilung.py](quelle/teilung.py) übernimmt die vollständigen Konturen aus Ebene 2. Die Flächengröße und ein Zuschlag für schwieriges Gelände beeinflussen die Zahl der Teile. Drei bewusste Setzungen betreffen Glassmere Lakelands, Ashbridge March und Fork Marsh mit je vier Teilgebieten. Als Teilungslinien dienen bevorzugt vorhandene Flussabschnitte. Wenn dadurch schmale Reste oder getrennte Inseln im Polygon entstehen würden, werden kurze, geschwungene Übergänge gesucht. Die freien Linien sind plausible Entwürfe. Für eine metergenaue Wasserscheide fehlt ein Höhenmodell.

| Teile je Landschaft | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|
| Zahl der Landschaften | 4 | 22 | 45 | 24 | 3 |

Die 98 zugrunde liegenden Flächen decken das Festland einschließlich der Binnengewässer ab. Vorgelagerte Inseln behalten die [Gruppenzuordnung der Landesblätter](../AVERETH_WELTERWEITERUNG_PHASE_2/02_WERKSTATT.md). Sie erhalten in dieser Studie keine eigenen Teilflächen. Kleinste und größte Teilfläche umfassen rund 1.806 und 7.267 km². Ein Gebiet bleibt groß genug für viele Geschichten.

In [fluren.txt](quelle/fluren.txt) stehen die Namen und redaktionellen Einschätzungen pro Landschaft, von Norden nach Süden nach Flächenschwerpunkt sortiert. Der Buchstabe vor der Ziffer wählt einen von 15 Lebensräumen aus [fluren.py](quelle/fluren.py). Die Ziffer steht für die übliche Gefahr. Die Beispiele für Tiere und mögliche fantastische Familien werden innerhalb dieses Milieus reproduzierbar aus dem Namen gewählt. Bei Umbenennung oder neuer Teilung die Zuordnung nochmals fachlich prüfen. Es gibt keine Gewichtung für das Auftreten im Spiel.

In den [sieben Geometriedateien](gebiete/) beschreibt „ring“ die vollständige Umrandung in Kontinentkoordinaten, „zentrum“ den Flächenschwerpunkt und „schild“ einen innen liegenden Punkt für die Beschriftung. Die y-Achse verläuft nach Süden. Eine Zeicheneinheit entspricht 1,25 km. Breite und Höhe beziehen sich auf die äußere Ausdehnung entlang der Kartenachsen. Wege und Wasserläufe werden in den Büchern bei nennenswerter Überschneidung aufgeführt. Ziele unmittelbar auf einer Teilung können auf beiden Seiten genannt sein. Aus keiner dieser Angaben folgt eine Reisezeit.

[landschaft.py](quelle/landschaft.py) zeichnet die sieben Blätter mit auswählbaren Flächen, Orientierungssymbolen und einer ausgeblendeten Gefahrenschicht. Ein durchgezogener Strich markiert die frühere Landschaft, ein gestrichelter den inneren Übergang. Siedlungssymbole und ausgeschriebene Namen weichen bei Platzkonflikten den eindeutigen Flächenschildern. Die vollständige Zuordnung bleibt im Gebietsbuch.

## Lokale Reproduktion

Aus diesem Ordner in der vollständigen Forschungsablage. Verwendet wurden System-Python 3.13 mit GDAL/OGR, NumPy, SciPy, lxml und Pillow, Node für die Geografie aus Phase 1, Liberation Serif und Sans, Inkscape 1.4 und ImageMagick. Die Bedienprobe verwendet ein Python mit Playwright und lokalem Chromium. Für das bloße Öffnen der HTML-Datei genügt ein aktueller Desktopbrowser mit DecompressionStream.

```bash
/usr/bin/python3 -B quelle/fluren.py
/usr/bin/python3 -B quelle/landschaft.py
/usr/bin/python3 -B quelle/ortsbuch.py
/usr/bin/python3 -B quelle/werkhof.py
bash quelle/export.sh
/usr/bin/python3 -B quelle/galerie.py
/usr/bin/python3 -B quelle/pult.py
/usr/bin/python3 -B quelle/pruefen.py
python3 -B quelle/pulttest.py
```

Für den Neusatz eines einzelnen Orts nach einer Änderung am Ortsbuch genügen der Ortsbuchlauf, etwa `/usr/bin/python3 -B quelle/werkhof.py pippin`, `bash quelle/export.sh karten/pippin.svg` und das erneute Bündeln. Bei Änderungen am gemeinsamen Wortvorrat oder zur Vermeidung doppelter Namen auch die anderen betroffenen Orte neu setzen. Der Export liefert für die Gebietsblätter große PNGs und für die Ortsblätter JPEG-Vorschaubilder. Die [Beispielbilder der Gefahrenansicht](vorschau/gefahr.jpg) und [der Reiseberichte](vorschau/berichte.jpg) sind Aufnahmen des Kartentischs.

## Prüfung und Grenzen

- [Geometrie und Dateiabgleich](quelle/pruefen.py) prüfen gültige zusammenhängende Polygone, Flächensumme und Vereinigung je Landschaft, eindeutige Namen, Schildpositionen, Ortsbezüge, SVG-Verweise, Bildgrößen, Buchdaten, Archiv und lokale Links. Die Flächentoleranz pro Landschaft liegt unter 0,00001 Quadratzeicheneinheiten.
- In einer eigenen temporären Ablage wurden alle Gebiets- und Ortsdaten, Texte der Einzelbücher, 101 neuen SVGs, Galerie und Kartentisch neu erzeugt und bytegenau verglichen. Die 33 früheren SVGs sind im neuen Kartentisch nach dem Entpacken unverändert.
- [Browserprobe](quelle/pulttest.py) mit 1.360 × 905 Pixeln, ohne Netzwerk. Alle 134 Zeichnungen geladen, Auswahl, Ausschnitt, Ortsbuch, Rücksprung, Wissen, Legenden, Geschichten, Erinnerungen und Textentwurf geprüft. Keine externen Anfragen, Browserfehler oder über den rechten Rand laufenden Legendentexte im Prüflauf. Stichproben der Bildwirkung ergänzen die automatischen Prüfungen. Die persönliche grafische Bewertung bleibt offen.
- Der Kartentisch ist eine lokale Demonstration mit Autorenbestand. Das Ausblenden einer Ansicht begrenzt nur die Anzeige. Eine spätere Spielerkarte müsste tatsächlich unbekannte Daten beim Bereitstellen weglassen. Mobile Darstellung, Langzeitspiel, produktive Laufzeit, Handelsintegration und PULSE wurden hier nicht erprobt. Keine kostenpflichtigen Modellanfragen.
