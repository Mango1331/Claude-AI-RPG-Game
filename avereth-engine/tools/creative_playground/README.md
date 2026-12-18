# Nachtfalter · Creative Playground

Die [fertige Sichtung auf main](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_CREATIVE_PLAYGROUND/Sichtung.html) ist eine einzelne HTML-Datei. Alle Module in diesem Ordner gehören zur separaten Sichtung. Der Einstieg der Erweiterung lädt sie nicht.

## Erzeugen

Aus `avereth-engine` mit Node 20 oder neuer und dem extern bereitgestellten Kommando `esbuild` ausführen. Alternativ kann die Umgebungsvariable `ESBUILD` auf dessen ausführbare Datei zeigen. Verwendet wurden Node 24.22.1 und esbuild 0.25.12.

```sh
node tools/creative_playground/build.mjs /tmp/Sichtung.html
```

Der Export verarbeitet die lokale Szenario-Fixture `s01_stadt`, die öffentliche Ortsprojektion, einen Reiseplan und zwei Belege aus der vorhandenen Duellgalerie. Er prüft u. a. Ortsidentitäten, Adressen, Wegenden und Zielreihenfolge. Neben diesen Ausschnitten enthält die Datei den gebündelten Zeichencode, die verwendeten Atlasblätter, drei Bühnenhintergründe und Schriften samt Lizenztexten. Der Browser braucht weder diese Arbeitskopie noch einen Server.

## Im Browser prüfen

Das optionale Prüfskript benötigt separat verfügbares Playwright (hier 1.62.1) mit Chromium. `CHROMIUM` kann die gewünschte ausführbare Datei festlegen.

```sh
node tools/creative_playground/browser.cjs /tmp/Sichtung.html
```

Standardmäßig öffnet das Skript die Datei per `file://`. In Umgebungen mit gesperrter Dateinavigation lädt `--inline` denselben Dateiinhalt per Playwright `setContent` in einen netzlosen Browserkontext. Die Prüfung kontrolliert Bildwechsel und Eingaben, fängt Browserfehler und fremde Ressourcen ab und liest den heruntergeladenen Favoritentext zurück.

## Bildregie

- `app.js` verwendet den gemeinsamen Bildtakt aus .307, verwaltet Pause, Zeitwahl, Blenden und die flüchtige Auswahl. `ink.js` stellt gemeinsame Canvas-Zeichenfunktionen bereit.
- `atlas.js` legt die Druckblätter und deren Ortsgeometrie auf dieselbe Transformation. `street.js` hält die freie Häuseransicht räumlich vom Atlas getrennt.
- `reference.js` kapselt die originale .307-Kampfszene für den Vergleich. `magic.js` übernimmt Zeiten und Ziele aus derselben Partitur. `players.js` zeichnet die alternativen Körper. `spells.js` trennt Runenkreis, Flug, Farbe und Nachhall.
- `voice.js`, `motif.js` und `jewel.js` teilen das Faltermotiv und die gewählte Glasfarbe. Die drei Sätze liegen fest im Porträt. Der Klang entsteht lokal per Web Audio.
