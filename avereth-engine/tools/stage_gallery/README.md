# Animationsgalerie offline erstellen

Das Erstellen erfordert Node, die beiden archivierten Originalquellen und esbuild 0.25.12. Zum Betrachten genügt ein Browser. Aus dem Engine-Ordner aufrufen und für die Ausgabe einen frischen Ordner wählen.

```sh
node tools/stage_gallery/build.mjs /tmp/proben /pfad/User33.jsonl /pfad/User32-snapshot_02.jsonl /pfad/esbuild
```

Der Sammler prüft beide SHA-256-Werte und faltet lokale Kopien bis zur jeweiligen Nachricht. Er schreibt ausgewählte Darstellungsmodelle und die Tonbank. Für die Kampfübungen erzeugt `duels.mjs` frische Testkämpfe mit der Engine. Die Probe bucht nichts in einem Spielstand. Die vier synthetischen Fähigkeiten bleiben Testdaten. Die Reisephasen laufen im Prüfstand zeitgesteuert. Die Treppe ist eine Darstellungsvariante ohne gebuchte Ankunft.

Alle Dateien des Ausgabeordners zusammenlassen und `index.html` öffnen. Bei einer Browsersperre für lokale Dateien funktioniert ein lokaler statischer Server, etwa `python3 -m http.server 8765 --bind 127.0.0.1 --directory /tmp/proben`. Danach im Browser `http://127.0.0.1:8765/` aufrufen. Das Produkt lädt den Prüfstand nie.

Unter `index.html#figuren` laufen acht Kostümproben. Sechs Klassengesten und die Reise und der Handel desselben Mage verwenden dieselben Abläufe wie die ursprünglichen Szenen. Nur die IV-Figur erhält die fünf geprüften Schlüssel. Die Vergleichsseite III zeigt das damalige Klassenbild. `node tools/stage_gallery/verify.mjs /tmp/proben` kontrolliert auch die Farben auf der Bühne und in den laufenden Übergängen.

## Abschlussstand IV Plus

Die 94 Szenen enthalten acht weitere Proben unter **Ausrüstung**. Die drei Savant-Szenen teilen Grundfigur, Farben, Schwert, schwere Rüstung und Schild. Die Reise und der Handel übernehmen dazu den Ablauf vorhandener Proben. Der Klassenname ist in diesen Beispielen gesetzt. Eine vollständige Entwicklungsentscheidung findet hier nicht statt.

Die gewählten Varianten starten über dasselbe Rezept wie im Spiel. Die Auswahlknöpfe bleiben in der Reihenfolge von IV. Mit **A merken** lässt sich etwa die Bodenentladung bei Arcane Wave mit der Druckfront vergleichen. Bei beiden Einträgen zu Long Lunge den tatsächlichen Weg beachten.

Die Prüfung mit `node tools/stage_gallery/verify.mjs /tmp/proben` kontrolliert auch die aktiven Varianten und vergleicht die getragenen Formen im Stand und während der Übergänge. Für den separaten Nachweis im Spiel gibt es `node tools/st_live/stage_final.mjs`. Dafür gelten dieselbe vorbereitete, markierte ST-Testinstallation und dieselben Umgebungsvariablen wie für die anderen Bühnenproben von `tools/st_live`. Die Probe startet neue Testchats und spielt Kopien mit Testereignissen ein.
