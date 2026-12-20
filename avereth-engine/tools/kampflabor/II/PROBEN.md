# Zwei Wege durch Kampfforschung II

[Freier Kampf](Spielprobe.html) · [Reise und Ergebnisvergleich](Reise.html) · [Bericht](BERICHT.md)

## Zum Spielen

Die beiden HTML-Dateien auf GitHub jeweils über den Download der Rohdatei im selben Verzeichnis speichern. Die Dateivorschau auf GitHub führt kein Spiel aus. Beide Dateien laufen einzeln lokal, auch ohne Server. Getestet mit Chromium 156. Die Kampfprobe benötigt einen modernen Browser mit `DecompressionStream` und `structuredClone`. Sie enthält das gepackte Skript, den Inhalt und die geprüften Startzustände. Beim Schließen geht der lokale Verlauf verloren. Es gibt keine Verbindung zu einem Kampagnenspeicher.

- **Kampf.** Mit einer der sieben Einstiegstasten beginnen. Vor dem Ausführen sind Ziel, Bezug des Schritts und Reihenfolge unabhängig wählbar. Im Nahkampf steht die Nebenaktion für Guard, Waffenwechsel, Nachladen oder Bewegung je nach Figur zur Verfügung. Ein ungültiger Zug zeigt den Grund. Bei „Nur Nebenaktion“ eine zweite Auswahl treffen. Eine Flucht belegt den ganzen Zug. Die Zeitleiste zeigt neue Ereignisse oben.
- **Vergleichen.** „Zug zurück“ stellt den Zustand vor der letzten Eingabe wieder her. Mehrfaches Zurückgehen ist möglich. Eine andere Einstellung in der oberen Zeile startet neu. In derselben Lage denselben Seed verwenden. Die Wahl der Figur verändert auch die Initiative.
- **Reise.** Die Tasten wählen zwischen vollständigen Hostaufzeichnungen. Zum Beispiel 6110 bis zum Trank spielen und die Varianten im aufklappbaren Vergleich nebeneinander lesen. Ereignisse mit identischer Spielminute können weitere Aktionen oder Buchungen enthalten. Die linke Seite zeigt die Werte nach dem aktuellen Eintrag. Der Link zur Kampfprobe braucht die zweite Datei im selben Verzeichnis.

### Umfang

Sechs Uferorte mit acht Grundvarianten, an zwei Orten zusätzlich der Kräuterdieb. Dazu ein Schwarmort mit vier Regeln. Elf Figuren einschließlich zweier Bogenprofile mit Reedline Shot und der zwei vorbereiteten Waffenwechselsets. Beide Wechselsets haben feste gewöhnliche Ausrüstung und 36 STA. Die weiteren Figuren können zwischen gewöhnlich und fein wechseln. Die Kampfprobe zeigt eine Auswahl der GD5-Aktionen und optionale Laborregeln. Unterstützung und erarbeitete Kombinationen sind getrennte ausführbare Versuche mit eigenen Beispielbefehlen in [Rettung](rettung/README.md) und [Synergie](synergie/README.md).

## Zur Übergabe

Alle Befehle ab `avereth-engine/tools/kampflabor/II`. Die Simulationen selbst benötigen nur Node. Getestet mit 24.22.1. Die Bilanz liest die abgelegten CSVs. Für komplette Neuberechnungen gelten die Befehle der einzelnen Reihen in [Ufer](UFER.md), [Schwarm](schwarm/README.md), [Arsenal](arsenal/README.md), [Rettung](rettung/README.md), [Synergie](synergie/README.md) und [Abenteuer](abenteuer/README.md).

```sh
node bilanz.mjs
node bilanz.mjs --details
node --test ../lab.test.mjs ../geleit/escort.test.mjs feld.test.mjs */*.test.mjs
node reise.mjs
```

[Der Kampf-Build](probe/build.mjs) verwendet webpack 5.105.4. [Die Browserprüfung](probe/browser.cjs) verwendet Playwright 1.62.1 und den Browser aus `CHROMIUM` oder `/usr/bin/chromium`. Die beiden Pakete werden ausschließlich zur Entwicklung über den Node-Modulpfad aufgelöst. Die ausgelieferten HTML-Dateien brauchen sie nicht. Wenn sie bereits lokal verfügbar sind, genügen die folgenden Aufrufe.

```sh
node probe/build.mjs
node probe/browser.cjs
git diff --exit-code -- Spielprobe.html Reise.html
```

Der Browsercheck lädt die Datei als Seiteninhalt. Er prüft alle 594 Kombinationen aus Figur, Ort und Regeln bei gewöhnlicher Ausrüstung, einzelne vollständige Gewinn- und Verlustwege, Waffentausch, Nachladen, Flucht, den Kräuterraub, Rücksprung zum gleichen Würfelstand und die Breite bei 375 Pixeln. Netzwerkzugriffe der Seite lassen ihn scheitern. Die Reise wurde zusätzlich in Chromium bei Desktopbreite und 390 Pixeln geprüft. Ein manueller Test mit persönlichen Spielständen steht aus.

Der reguläre Engine-Prüfsatz läuft im Verzeichnis `avereth-engine` mit `npm run test:release`. Das Labor gehört nicht zur Produkt-Testsuite. Vor einer Übernahme brauchen die optionalen Regeln insbesondere Ereigniswiedergabe, Hostprüfung, Prüfung der Schadensintervalle an der Kante und persönliche Spieltests. Der Branch ist kein Installationspaket.
