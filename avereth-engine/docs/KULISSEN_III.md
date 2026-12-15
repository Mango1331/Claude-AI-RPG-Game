# Avereth III · Kulissen

Die vollständige Erweiterung enthält alle 34 Bilder unter `src/ui/stage/scenery/`. Die Dateien bleiben im Erweiterungsordner. In den persönlichen ST-Ordner `backgrounds` muss nichts kopiert werden.

Unter **⚙ → Kulissen** stehen drei Einstellungen zur Wahl.

* **Avereth III** verwendet das mitgelieferte Paket. Das ist die Voreinstellung der Bühne.
* **Eigene ST-Bilder bevorzugen** zeigt die von der aktiven Avereth-Medienebene in ST geladene Datei für den aktuellen Ort. Das scharfe Bild wird in keiner Richtung über seine Originalgröße in CSS-Pixeln vergrößert. Die Bühne beschneidet höchstens rund ein Viertel einer Bildachse.
* **Eigene ST-Bilder ganz zeigen** passt dieselbe Datei ohne Beschnitt ein. Bei abweichendem Format oder sehr kleinen Bildern läuft die Farbe am Rand weich aus.

Fehlt die lokale Zuordnung oder ist die ST-Medienebene ausgeschaltet, greift das Paket. Fehlt bei unvollständiger Installation auch das Paketmotiv, zeigt die Bühne eine begrenzte Ersatzkachel aus den bisherigen Illustrationen. Diese Einstellung gilt nur auf der Bühne. Die klassische ST-Ansicht und die persönlichen Zuordnungen bleiben erhalten.

## Welche Szene erscheint

Die Zuordnung in [scenery.js](../src/ui/stage/scenery.js) liest den bestätigten Aufenthaltsort, die Ortsfunktion und die Spieluhr. Namen in der Tabelle sind Dateinamen ohne `.webp`.

| Umgebung | Motiv |
| --- | --- |
| Landstraße, Wegrand | road, road-night |
| Wald, Wiese, Fluss | forest, forest-night, meadow, river |
| Pass und Gebirge, Steinbruch | mountain, quarry |
| Stadt, Dorf, Gasse und Viertel | city, village, street, street-night |
| Markt | market, market-evening |
| Gildenhalle | guild, guild-night |
| Taverne und Gasthaus, Gästezimmer, sonstiger Innenraum | inn, room, house |
| Geschäft, Schmiede, Tempel | shop, smith, temple |
| Bücher, Alchemie und Magie | study |
| Mossback Warrens | warrens-gate, warrens, palisade, hollow |
| Old Crown Catacombs | crypt-gate, crypt, sanctum |
| Glimmerdeep Grotto | grotto-gate, grotto, crystal-hall |
| Weitere Höhlen und Dungeons | cave, grotto-gate, sanctum |

Der Tag beginnt um 6 Uhr, der Abend um 19 Uhr und die Nacht um 22 Uhr. Der Markt besitzt eine eigene Abendansicht, Gilde, Straßen und Wald eigene Nachtansichten. Sonst ändern Licht und Farbton des Motivs die Stimmung. Unter Tage bleibt das Licht unabhängig von der Uhr. Eigene Medien verwenden ihre vorhandenen ST-Varianten.

Die besonderen Kammern folgen sichtbar anwesenden, erkennbaren Gegnern. Ein noch unentdeckter Boss ändert das Bild nicht. Der Palisade Chief und der Moss Shaman haben unterschiedliche Räume, ebenso die Glimmer Queen und der Ossuary Lord. Der Gallery Warden teilt sich das Motiv mit dem Ossuary Lord. Nach dem Verlassen kann derselbe Raum ohne die erkennbare Figur wieder das allgemeine Dungeonmotiv zeigen.

Die Illustrationen beschreiben eine Umgebung. Gemalte Türen, Wege, Requisiten und Bauten bestätigen weder einen Ausgang noch verfügbare Gegenstände. Mehrere Städte und verschiedene Innenräume können dasselbe Motiv verwenden.

## Herkunft

Alle 34 Motive wurden für diese Erweiterung mit OpenAI ImageGen aus eigenen Szenenbeschreibungen erzeugt. Jedes Bild ist ein eigenes Querformat mit 1536 × 1024 Pixeln. ImageMagick hat die PNG-Originale ohne Skalierung nach WebP konvertiert (Qualität 85). Es wurden keine fremden Bilddateien, persönlichen ST-Medien oder lizenzpflichtigen Motivsammlungen übernommen. Die Bühne lädt die vorbereiteten Dateien lokal. Im Spiel werden keine Bilder generiert.
