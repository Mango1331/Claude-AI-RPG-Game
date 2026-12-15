# Animationsgalerie offline erstellen

Das Erstellen erfordert Node, die beiden archivierten Originalquellen und esbuild 0.25.12. Zum Betrachten genügt ein Browser. Aus dem Engine-Ordner aufrufen und für die Ausgabe einen frischen Ordner wählen.

```sh
node tools/stage_gallery/build.mjs /tmp/proben /pfad/User33.jsonl /pfad/User32-snapshot_02.jsonl /pfad/esbuild
```

Der Sammler prüft beide SHA-256-Werte und faltet lokale Kopien bis zur jeweiligen Nachricht. Er schreibt ausgewählte Darstellungsmodelle und die Tonbank. Für die Kampfübungen erzeugt `duels.mjs` frische Testkämpfe mit der Engine. Die Probe bucht nichts in einem Spielstand. Die vier synthetischen Fähigkeiten bleiben Testdaten. Die Reisephasen laufen im Prüfstand zeitgesteuert. Die Treppe ist eine Darstellungsvariante ohne gebuchte Ankunft.

Alle Dateien des Ausgabeordners zusammenlassen und `index.html` öffnen. Bei einer Browsersperre für lokale Dateien funktioniert ein lokaler statischer Server, etwa `python3 -m http.server 8765 --bind 127.0.0.1 --directory /tmp/proben`. Danach im Browser `http://127.0.0.1:8765/` aufrufen. Das Produkt lädt den Prüfstand nie.

Unter `index.html#figuren` laufen acht Kostümproben. Sechs Klassengesten und die Reise und der Handel desselben Mage verwenden dieselben Abläufe wie die ursprünglichen Szenen. Nur die IV-Figur erhält die fünf geprüften Schlüssel. Die Vergleichsseite III zeigt das damalige Klassenbild. `node tools/stage_gallery/verify.mjs /tmp/proben` kontrolliert auch die Farben auf der Bühne und in den laufenden Übergängen.
