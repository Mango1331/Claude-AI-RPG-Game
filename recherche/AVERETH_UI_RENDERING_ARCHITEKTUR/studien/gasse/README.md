# Die Laternen von Alderwatch

[Die Szene öffnen](index.html). Der Blick gleitet vom Markt über die Brücke zur Mühle. Wer kurz innehält, entdeckt die nach Futter tauchende Ente, Schwalben über dem Westturm und die Spiegelung der Laternen im Wasser. Eine fiktive Alltagsstudie ohne Spielzustand, Eingriffe in die Engine oder externe Dateien.

**Steuerung.** Ziehen oder Pfeiltasten verschieben den Bildausschnitt. `0` startet wieder Kamerafahrt und Lichtverlauf, `1` bis `3` wählen Tag, Abend und Nacht. Die Leertaste pausiert und startet. Bei aktivierter Bewegungsreduktion beginnt die Szene im Standbild.

## Umsetzung

Canvas 2D zeigt 512 × 288 Bildpunkte eines 666 Pixel breiten Panoramas. Sechs vorgezeichnete Ebenen mit je drei Lichtstimmungen trennen Wolken, Bergkamm, Stadt und Vordergrund. 53 versetzte Bildzeilen spiegeln die gerade gezeichnete Szene. Laternen, Rauch, Tiere, Wimpel und Mühlrad folgen derselben Uhr. Bei verborgenem Dokument stoppt die Schleife.

Vier Figurentypen bestehen aus eigenen Pixelmasken für Kopf, Kleidung, Arme, Beine und Ausrüstung. Pro Typ entstehen beim Laden zehn Gehbilder und zwei Standbilder. Fünf Fußstellungen folgen der zurückgelegten Strecke, die Arme und der Stoff durchlaufen beide Schrittseiten. Die Methode gibt schon in kleinen Silhouetten Kontrolle über Gestik und Material. Neue Körperformen und ausladende Ausrüstung brauchen zusätzliche Zeichnungen und eine Prüfung der Verdeckungen.

## Messprobe

Chromium 156.0.8078.79 headless unter Linux, AMD EPYC 9V74, vier virtuelle CPU-Kerne als Kontingent, ANGLE/SwiftShader laut WebGL-Abfrage. Keine Aussage zu dedizierter GPU oder Laptop-Leistung. Offline per Playwright in einem 1280 × 720 großen `iframe` mit `srcdoc`, keine Netzaufrufe und keine Seitenfehler.

Zur Wiederholung den Lichtverlauf laufen lassen, nach 500 ms im Frame die Kameraposition auf `manual = 140` setzen, sodass das Mühlrad sichtbar bleibt. Vor und nach 121 aufeinanderfolgenden Aufrufen von `frame` jeweils `performance.now()` abfragen. Die 120 Startabstände ergaben im Abschlusslauf bei rund 30 vorgesehenen Bildern/s 30,04 Bilder/s, Median 33,3 ms, p95 38,7 ms, Maximum 48,8 ms. Aufrufdauer einschließlich Canvas-Befehlen im Median 5,2 ms, p95 15,3 ms. Das misst keine vollständige GPU- oder Bildschirmzeit. Pause, Lichtwahl, Kameratasten und Wiederanlauf wurden separat geprüft.

Der einmalige Aufbau der Pixelbilder kostete in diesem Lauf bis zum Ladeereignis des Frames 1,08 s. Für viele Schauplätze bietet sich an, die Ebenen beim Build vorzuberechnen und nur sichtbare Orte zu laden.
