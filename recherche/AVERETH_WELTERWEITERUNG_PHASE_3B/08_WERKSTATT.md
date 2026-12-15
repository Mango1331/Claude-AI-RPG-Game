# Werkstatt und Nachweise

[Zum Kartentisch](Kartentisch.html) · [Editierbare Zeichnungen](karten/) · [Daten und Zeichenwerkzeuge](quelle/)

## Was feststeht und wo die Studie beginnt

Ausgangsstand auf main war [d2024d7e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2024d7ecf3e8cfe202ee23f65f370817fecafe7). Die folgenden Unterscheidungen gelten auch für die Inhalte, die im Kartentisch als Geschichte zu lesen sind.

| Quelle | Bedeutung für diese Arbeit |
|---|---|
| [Kanon](../../02_DESIGN_KANON.md), [ENT-409/410](../../ideenregister/REGISTER.md#ent-409), [ENT-478 bis 480](../../ideenregister/REGISTER.md#ent-478), [ENT-482/483](../../ideenregister/REGISTER.md#ent-482) | Freie Orts- und Reisearchitektur, Wissen und Gedächtnis. Vier mögliche Ebenen. Geografie auf den ersten beiden Ebenen fest. Geografische und politische Ansichten dort erhalten. Der Kontinent darf allgemein bekannt sein, ein Landesblatt ist nach dem ersten Besuch zugänglich. Ob ein bestimmter lokaler Ort bekannt ist, bleibt eine andere Frage. |
| [Kontinent](../AVERETH_WELTERWEITERUNG_PHASE_1/README.md), [Länder und Randgebiete](../AVERETH_WELTERWEITERUNG_PHASE_2/README.md), [Geometrie](../AVERETH_WELTERWEITERUNG_PHASE_2/quelle/raum.py) | Positionen der Landesziele, Flüsse, Seen und Fernverbindungen als angenommene Grundlage. Die Profile liefern Ideen für die Episoden. Eine angenommene Lage macht eine dort angedachte Begebenheit noch zu keinem gespielten Ereignis. |
| [Reguläre Lore im geprüften Produktstand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bc4de7331ba1bf06d8bac366860411d689489c7f/avereth-engine/content/lore.json#L317-L480), [Weltlore](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bc4de7331ba1bf06d8bac366860411d689489c7f/avereth-engine/lorebook/Avereth_World_Lore_v0.15.json) | Alderwatch mit Erlenarbeit, Straßenamt, Westwache, grauen Tempelhütern und Obstgärten. Glassmere mit Schleifern, Sternwarte, blauer Akademie und Lichterbrauch in der Nacht nach Vollmond. Asterhall mit Rat, Archiven, Steintausch und öffentlicher erster Schrift. Blackgate mit Osttor, Garnison, Rüstkammern und Vertragsgericht. Bereits verfügbare Gewerbe können auch außerhalb der ausgewählten Kartenanker tätig sein. |
| [Fachplan I zu den Siedlungen](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/04_SIEDLUNGSKARTEN.md) und [Vorarbeit zu Ashbridge](../AVERETH_WELTERWEITERUNG_PHASE_3/04_WERKSTATT.md) | Anregungen wie Bittstufen, Münze und Heilerorden in Crownheart, warmer Gaststein und Kraterhalle im Dominion sowie Gastdorn und Geistboten im Court. Die neue Vorstellung der Körper, Stimmen und Wohnformen ist zur Diskussion gestellt. Die ältere schematische Lage der Städte tritt gegenüber der angenommenen Geografie zurück. |
| [Heldenatelier](../AVERETH_WERKSTATT_CHARAKTER/SAGA.md), [Werdegang](../AVERETH_WERKSTATT_CHARAKTER/saga/chronik.mjs), [UI-I2](../../ideenregister/REGISTER.md#ui-i2), [WELT-33](../../ideenregister/REGISTER.md#welt-33) | Die freiwillig gemerkte Erinnerung und die Gültigkeit in der aktiven Geschichte liefern das Vorbild. Die Sterne in Ashbridge sind eigenständige Beispiele. Keine Verbindung zu einem echten Spielstand oder zu Miras Beispieldaten. |

Die in Phase 3B hinzugekommenen Viertel, Gebäudegruppen, Figuren, Gegenstände und Geschichten sind Entwürfe. Der Auftrag erweitert den Beispielumfang von ENT-483. Seine Architektur bleibt gültig. Der GPT-Review ist eine Empfehlung. Der politische Wandel aus WELT-34 wurde nicht ausgearbeitet.

## Geografie und Zeichensprache

**Stadt.** Lokale Zeichenfläche 1.500 × 1.100, Norden oben. Die Straßen richten sich nach Gewässern, Gelände und Fernrichtungen. Die Form einer örtlichen Flussschlinge und die Breiten im Stadtbild sind frei gezeichnet. Der Ort als Ganzes bleibt an seinem Landespunkt. Farbringe helfen beim Wiederfinden. Die Ziffer verbindet die Zeichnung mit der Legende des gerade gewählten Blattes. Sie ist keine Ortskennung. In der zweiten Ansicht der beiden Startstädte bleibt der Gebäudefußpunkt gleich, die Ziffer wandert vom seitlichen Schild zum Grundriss.

**Gelände.** Die gleiche Zeichenfläche zeigt einen rechteckigen Ausschnitt des Landes. Die Tupel in [wildnis.py](quelle/wildnis.py) geben Mittelpunkt und Vergrößerung an. Für einen festen Landespunkt (x, y) gilt `u = 750 + (x − MitteX) × Faktor` und `v = 550 + (y − MitteY) × Faktor`. Der Maßstab verwendet 1,25 km pro ursprünglicher Zeicheneinheit. Am Beispiel Alder Vale liegen 288 lokale Einheiten zwischen Stadtsymbol und Westkapelle. Das ergibt 10 km. Ein reales Reiseergebnis lässt sich daraus nicht berechnen.

Jede dieser Flächen liegt vollständig im zugehörigen Land oder Randgebiet. Landesanker im Fenster werden namentlich abgeglichen. Der Punkt einer Stadt oder einer Ruine bezeichnet den Fuß der Vignette, nicht die seitliche Nummer. Die Landeswege bleiben im Relief als breite Linien erhalten. Die feineren örtlichen Pfade sind Vorschläge, am Doe Mirror auch Übergänge über den flachen Ufersaum. Der See selbst ist keine frei zu begehende Fläche. Die Reliefzeichen beschreiben den Landschaftscharakter ohne verbindliche Messhöhen. Ein Kartenausschnitt kann den Übergang in eine Nachbarlandschaft mitzeigen, etwa zu den East Fans hinter Fork Marsh.

**Ressourcen.** Für die gemeinsame Desktop-Sichtung sind alle 33 Zeichnungen in einer HTML-Datei von rund 3,8 MB enthalten. Das gemeinsame Papierkorn ist einmal gespeichert. Die Rohgrafiken bleiben komprimiert, bis ein Blatt aufgerufen wird. Die Legende ist ein zweiter Ausschnitt desselben SVG. Beim Wechsel werden die alten Objektadressen freigegeben. Die HTML-Datei enthält auch sämtliche Autorengeheimnisse. Ihre Offline-Auswahl ist keine Zugriffskontrolle für eine Spielerfassung.

Die beiden Ortsabsätze je neuem Ziel haben zusammen etwa 370 bis 741 Zeichen. Selbst diese Texte enthalten mögliche Zukunft und Autorenwissen. Für eine spätere Szene würde ich aus der jeweiligen Ortsbeschreibung nur die tatsächlich benötigten und belegten Angaben übernehmen. Beispiel bei einer Ankunft in Glassmere nach einer Auskunft über Unterkunft und Handwerk.

> Ostufer von Glassmere, an der Mündung des Twin Spill. Das North Window nimmt Gäste auf. Die Schleifer arbeiten am Ufer. Die Gruppe kennt den Weg dorthin.

Die Fundorte, der Brief der Schwester, die anderen Länder, SVG, Wohnhäuser der fiktiven Heimkehr und ungeprüfte Erinnerungsnotizen bleiben draußen. Bei der späteren Rückkehr genügen zusätzlich ein passender Kontakt und die letzte dort tatsächlich erlebte Veränderung aus dem vorhandenen Gedächtnis. Die Zahl neuer Karten erzwingt so keine wachsende Liste im laufenden Modellkontext. Die Messwerte oben beziehen sich auf die Forschungsdateien. Laufzeitkosten im Produkt wurden nicht gemessen.

## Bearbeiten und prüfen

Die SVG-Dateien lassen sich einzeln mit Inkscape öffnen. Gelände, Gewässer, Bauten, Schrift und Legende liegen in Gruppen. Die **erneute Erzeugung überschreibt die entsprechenden Exporte**. Dauerhafte Änderungen daher in die Vorlagen zurücktragen oder die grafisch nachbearbeitete Version separat erhalten. [orte.py](quelle/orte.py) enthält Ortsentwürfe und Geschichten, [motive.py](quelle/motive.py) die Bauformen, [stadtblatt.py](quelle/stadtblatt.py) die Komposition und [heimat.py](quelle/heimat.py) die zwei neuen Ashbridge-Proben. [basis.py](quelle/basis.py) benutzt die vorhandene Zeichenwerkstatt aus Phase 3 sowie die Geografie aus Phase 1 und 2. Die alten zehn Originale bleiben dort erhalten.

Reproduktion im Ordner dieser Studie mit System-Python, GDAL/OGR, NumPy, SciPy, contourpy, lxml, Pillow, Node, Inkscape 1.4 und Liberation Serif/Sans. Node liest ausschließlich die statische Kontinentgeometrie. Der optionale Browsertest verwendet Playwright und lokales Chromium.

```bash
set -e
/usr/bin/python3 -B quelle/heimat.py
/usr/bin/python3 -B quelle/stadtblatt.py
/usr/bin/python3 -B quelle/wildnis.py
/usr/bin/python3 -B quelle/galerie.py
for src in karten/*.svg
do
  name=$(basename "$src" .svg)
  inkscape "$src" -w 840 -o "vorschau/$name.png"
  inkscape "$src" --export-png-color-mode=RGB_8 -o "karten/$name.png"
done
/usr/bin/python3 -B quelle/pult.py
/usr/bin/python3 -B quelle/pruefen.py
python3 -B quelle/pulttest.py
```

Die 23 SVG-Dateien wurden zusätzlich in einem temporären Verzeichnis neu erzeugt und bytegenau verglichen. Die lokale Prüfung kontrolliert die neuen Bilder, Referenzen, Legendentexte und Wissensbeispiele sowie die eingebetteten 33 Originalzeichnungen. Der netzlose Desktop-Test mit 1.360 × 905 prüft Auswahl, Zoom, Verschieben, Legende, Ortsgeschichten, Erinnerungen, Textprobe und den Wechsel zwischen Blättern. Die grafische Abnahme bleibt beim Nutzer. Mobile Darstellung ist in dieser Phase kein Prüfkriterium.
