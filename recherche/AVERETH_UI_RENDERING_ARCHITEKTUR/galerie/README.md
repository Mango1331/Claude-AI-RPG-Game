# Die Bühnenprobe bauen

[Sichtung.html](../Sichtung.html) herunterladen und in einem Desktopbrowser öffnen. Die HTML-Datei enthält beide Präsentationsstände, lokale Medien, Schriftlizenzen und das [Formationslabor](../labor/README.md). Sie startet ohne SillyTavern, Webserver oder npm. Das separate Labor bietet zusätzlich die optionale Messung mit PixiJS.

Der [Kurzfilm](../Kurzsichtung.mp4) zeigt Ausschnitte der laufenden HTML-Sichtung in Chromium, darunter den Reisestream und die fünf Bildstudien. Die Aufnahme verwendet die Zeitstempel der übertragenen Browserbilder und ist als stummes H.264-Video mit 1280 × 720 Pixeln kodiert. Für Aussagen über Bildzeiten gelten die separaten [Messreihen](../messung/README.md).

**Für die Sichtung.** Wähle eine Szene, dann bei Bedarf die Einzelansicht oder ein anderes Tempo. Pfeil links und rechts wechseln die Szene. Escape hält sie an und setzt sie zurück. Bei Reisen spielt „Ergebnis einspielen“ die archivierte Antwort vorzeitig in den Demonstrator ein. Beide Bühnen zeigen dieselbe Buchung. Die Wiedergabe kann keine Spielaktionen auslösen.

**Was der Vergleich prüft.** Zwei getrennte Shadow Roots führen die echten Kampf-, Reise-, Gesten-, Handels- und Belohnungsfunktionen aus. Der Kandidat erhält im Kampf die Ausgabe von `playbackOptions` und stellt ruhende Figuren über `actorLayer` dar. Bei Kampf und Reise zeigt die Bildunterschrift die tatsächliche Zahl aktiver, unendlich laufender Web-Animations-Spuren des verdeckten Ensembles beim Start. Der Versuch pausiert sie über `restActors`. Die Galerie liefert beiden Seiten denselben vereinfachten Bühnenrahmen und steuert den Eingang vorab berechneter Antworten. Die Spielergebnisse der drei Kämpfe entstehen beim Bauen mit der deterministischen Engineprobe aus `tools/stage_gallery/duels.mjs`. Beide Belohnungsmodelle erhalten dieselbe Quittung aus `s01_stadt`, Nachricht 51. Die Reise nutzt die sichtbare Projektion der Nachrichten 15–16 und 83–84, der Handel `s08_handel`, Nachricht 23. Das Gespräch ist eine freie Kostüm- und Gestenprobe.

Die Szene „Aufbruch“ durchläuft die echte Funktion `presentation` beider Stände. Ein synthetischer Nachrichtenwechsel unterbricht bei einfachem Tempo für 1,2 Sekunden die Phasenmeldung. Am Ende des Texts erhält die neue Regie den Übergabeverweis per `accept`. Beide Regien erhalten dieselbe gespeicherte Antwort. Die 1,2 Sekunden sind ein Sichtfenster für den Unterschied und keine gemessene Wartezeit von User35. „Zwischenhalt“ übergibt der neuen Zeichenfunktion `playTrail` nur die projizierte Gruppe, den Weg und später das sichtbare Ergebnis.

Dadurch lassen sich Posen, Effektfolgen, Schleifen und die neue PP-Anzeige ohne Host prüfen. Das Nebeneinander erzeugt doppelte Zeichenarbeit. Für Messwerte und die zeitliche Lücke zwischen Narration und Extraktion im Host sind die [separaten Messungen](../messung/) und die Hostprüfung maßgeblich.

## Fünf eigenständige Bildstudien

Die Registerkarte **Bildstudien** enthält fünf eigenständige HTML-Dateien. Der Wechsel entfernt die bisherige Szene einschließlich ihrer Uhr. In der Klingenwacht lassen sich Waffe und Rüstung während eines Schrittes wechseln. Der Falke zeigt sein Verformungsnetz. Bei der Flussreise bestimmt die Betrachterin oder der Betrachter den Antwortzeitpunkt. Vollbild ist bei schmalen Fenstern hilfreich. Die Studien verwenden frei gestaltete Szenen ohne Buchungslogik.

## Reproduktion

Die über der jeweiligen Bühne genannten Commits als eigene, unveränderte Checkouts bereitstellen. Im Ordner `galerie/` mit Node 24 und dem reinen Buildwerkzeug esbuild 0.25.12 ausführen. Die Geschwisterverzeichnisse `labor/` und `studien/` mit den fünf Einzeldateien müssen vorliegen.

```sh
node bau.mjs /pfad/a0/avereth-engine /pfad/experiment/avereth-engine /pfad/node_modules/.bin/esbuild
```

Der Befehl erzeugt ausschließlich `../Sichtung.html`. Er vergleicht die verwendeten Medien beider Stände, überprüft die Richtung der Reise, prüft den PP-Aufstieg und schließt private Spieldaten aus der Beispielprojektion aus. Die Einbettung nutzt WebP, PNG, WOFF2 und WAV aus dem Projekt unverändert.
