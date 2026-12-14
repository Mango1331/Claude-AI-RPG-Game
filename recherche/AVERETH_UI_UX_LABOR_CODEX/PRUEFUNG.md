# Prüfprotokoll · Spiellabor .289

Die [Fortsetzung](README.md) übernimmt Aufbau, Tests und Materialien der [Claude-Prototypen](../AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/). Feste Referenz `9bef629d216704946edf94c91f113906797ae87b`, Engine 4.3.0-c.6.6.289. Der parallel eingetroffene [Mini-Patch](../../testrun_10b/user-20261214-061727-289/MINIPATCH_UMSETZUNG_UND_ABNAHME.md) liegt außerhalb des Tests. Das Archiv mit dem Labor enthält alle zum Spielen nötigen Dateien. Die Links auf frühere Forschung, die Git-Quellen für den Neubau und die persönlichen Medien gehören zum Repository bzw. deiner Installation.

## Vier Gegenproben zum [GPT-Review](../AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_GPT_REVIEW.md)

**UI2-01 · Erledigt im Labor.** [Replay.matches](prototypen/js/replay.js) verlangt die unveränderte bisherige Nachrichtenfolge, die passende Revision und die gleiche strukturierte Auswahl. Nur die Transport-ID der Handlung und ihrer einzelnen Schritte darf variieren. Unterschiedliche Reihenfolge, ausgelassener Schritt, Annäherung, Bewegungsziel, Wahl von Band oder Einzelziel, Waren-ID, Zeilen, Menge, Konditionen, Gegenstand und unerwartete Zusatzfelder verhindern die Übernahme. Im reinen Textpfad muss der Eingabetext übereinstimmen und der archivierte Zug darf keine strukturierte Auswahl haben. Das ist bewusst konservativ. Auch zwei gleich wirkende Varianten mit unterschiedlich gesetzten optionalen Feldern können als neuer Zug behandelt werden. „Originalzug abspielen“ folgt ausdrücklich der Quelle und ist nach einer Abzweigung gesperrt.

**UI2-02 · Erledigt im Labor.** [Klicktest](werkzeuge/klickpruefung.cjs) mit 21 benannten Erwartungen, je einmal mit Bühne und Foliant als Hauptansicht. Erstellung und Vergleich der alten Varianten sind gemeinsame Fälle. Eine absichtlich unbekannte Testbezeichnung lieferte Exit-Code 1. Die [Ergebnisse A](daten/klicks.json) und [B](daten/foliant.json) enthalten je Ablauf Erfolg, Modellanforderungen und, soweit verfügbar, lokale Zeiten. Die konkreten Sollwerte stehen in `checks` und den Einzeltests.

| Probe | Geprüfte Folge |
|---|---|
| Eigener Kampfbeginn und geordnete Nebenaktion | 38 HP, neun Einträge im Ergebnis und offener Abgleich. Ausweichen vor Basic Attack. |
| Fläche, Boss und kurzer Kampf | Vier Ziele und Originalprosa bei identischer Wahl. Sieg gegen Warden. Gebuchte Flame Lance mit Kampfende im selben Zug in der Katakombe. |
| Markt, Gasthaus und Brett | Nicht bindender Preis bleibt gesperrt. Echte Zahlung von 15 Gold. Abweichender Auftrag erhält `quest.status` und ist aktiv. |
| Entwicklung | INT 14, WIL 8, fünf Punkte übrig. Keine erneute Buchung aus altem Entwurf. Klassenwechsel mit `class.evolved` und Folgeangebot. |
| Reise und Rast | Unterschied zwischen bestätigter Ankunft und noch offenem Aufbruch. Schleichen nach Schließen aus. Rast bis 06:00 oder lokale Rast bis 11:15. |
| Automatischer Modellbedarf | Einladung fragt `party_decision` an. Der abweisende Ersatz lässt den Chat unverändert. Kein kostenpflichtiger Anbieter. |

**UI2-03 · Gezielte Fälle bestanden.** [grenzen.cjs](werkzeuge/grenzen.cjs) prüft das ausgelieferte Bündel. Bei gleichem sichtbarem Zustand wurden Kennzeichnung, Lebenspunkte, Reihenfolge und Treffer eines verborgenen Gegners sowie privater Beruf und unbekannter Name eines Handelspartners verändert. Erwartet wurden gleiche Modelle für Spielansicht, Initiative, Vorschau, Log, Animation, Personenbuch und Handelsentwurf. Die Gegenrichtung ist wichtig. Bei Enthüllung werden wieder vier Ziele angeboten, ein öffentlicher Beruf wird sichtbar und Alaric bleibt beim eigenen Schleichen erhalten. Der Browser vergleicht zusätzlich das erzeugte Markup der Kampfelemente und Effekte. Diese Grenzen betreffen die Anzeige. Historische Prosa wird nicht umgeschrieben. Wer die mitgelieferten Chatdaten oder Entwicklerwerkzeuge öffnet, kann auch interne Daten sehen.

**UI2-04 · Praktisch eingegrenzt.** Der [Einzeldateitest](werkzeuge/spielfluss.cjs) liefert ausschließlich die gebündelte HTML-Datei unter einem festen lokalen Pfad aus. Alle anderen Ressourcenanfragen führen zum Fehler. Er verbindet Erstellung, Gilde, Zugfolge, Jagd, Ton an/aus, Gruppenlinie, Flächenwahl, Layoutwechsel, Handel, Heilung und ausgeschaltete Effekte. Zusätzlich 30 Layoutproben mit identischer Höhe 820 px, fünf Breiten, zwei Entwürfen und drei Szenen. Kontrolliert werden Rahmenbreite, horizontaler Überlauf der Prosa, gleichbleibende Spaltenbreite, verfügbare Höhe und Erreichbarkeit der Figurenmitte. Die Helferprobe ist ausschließlich eine synthetische Anordnungsprüfung. [Rohdaten](daten/spielfluss.json)

## Messgrenzen

`foldMs` endet nach Faltung und Lagebild vor dem Neuzeichnen. `actionMs` umfasst den letzten Aufruf von `AV.act` mit JS-Aktualisierung, soweit vorhanden, einschließlich Wiederholungs- und Ablehnungsfällen. Das ist keine Messung bis zur Ausgabe auf dem Bildschirm. 20 bzw. 15 Stichproben je Durchlauf. Bücher messen von der Taste bis zum sichtbaren korrekten Reiter mit Inhalt einschließlich Browserautomation. Zeiten schwanken. Für die Fotos hält [render.cjs](werkzeuge/render.cjs) nur bei Bild 04 die tatsächlich erzeugte Fluganimation an. Der Spieler wartet darauf nie.

ST 1.19.1 war auf `82b64a45c34facbc98ff4b9f33c067d3ccab6a17` fixiert. Der bestehende Testtreiber erzwingt im temporären Aufbau eine Begegnung. [Versuchsaufbau und Reproduktion](st/README.md) · [Zeitspur und Zustände](daten/st-rahmen.json) · [Medienlauf](daten/st-medien.json). Die Zeitspur beobachtet die Oberfläche, mit einem Abtastintervall von 80 ms. 37 Aktualisierungen lagen bei 3–22 ms. Die Modellantworten wurden für Sperr- und Abbruchtests gezielt zurückgehalten. ST erzeugt auch interne Startsignale. Für die tatsächlichen Generierungen wurden die Anfragen am lokalen Modellersatz gezählt. `same` vergleicht Ort und Mana des Rahmens mit der installierten Erweiterung. `events` zählt die gespeicherten Ereignisse im Chat. Der Revisionswert wurde vor und nach erneutem Laden separat verglichen. ST meldete den absichtlichen Stopp auf dem Fehlerkanal. Bei einem frühen Teststart gab es einen temporären HTTP-500-Fehler, der sich in den Abschlussläufen nicht wiederholte.

## Nachbau

Der Spielstart braucht keine Entwicklungswerkzeuge. Für die Reproduktion wurden Node 24.22.1, Playwright 1.62.1, Chromium 156 und esbuild 0.25.12 benutzt. Die folgenden Befehle gelten ab dem Laborordner mit installiertem Playwright. Im ersten Terminal nur lokal bereitstellen.

```bash
python3 -m http.server 4371 --bind 127.0.0.1 --directory prototypen
```

Im zweiten Terminal prüfen. `CHROMIUM` bei Bedarf an den eigenen Browserpfad anpassen oder für das Playwright-eigene Chromium weglassen.

```bash
export LAB_URL=http://127.0.0.1:4371/ CHROMIUM=/usr/bin/chromium
node werkzeuge/grenzen.cjs
RESULTS=/tmp/buehne.json node werkzeuge/klickpruefung.cjs
LAB_DESIGN=foliant RESULTS=/tmp/foliant.json node werkzeuge/klickpruefung.cjs
python3 werkzeuge/einzeldatei.py /tmp/Avereth.html
node werkzeuge/spielfluss.cjs /tmp/Avereth.html
```

`spielfluss.cjs` schreibt seine Messdatei unter `daten`. Optional aktualisiert `node werkzeuge/render.cjs` die Offline-Bilder. `python3 werkzeuge/galerie.py` erstellt den Vergleich mit den fünf zusätzlichen ST-Aufnahmen. Nur zum Neubau des bereits enthaltenen Bündels aus dem Repository mit verfügbarem Referenzcommit dienen folgende Befehle.

```bash
ref=9bef629d216704946edf94c91f113906797ae87b
basis=$(mktemp -d)
git -C ../.. archive "$ref" avereth-engine | tar -x -C "$basis"
AVERETH_ENGINE="$basis/avereth-engine" ESBUILD=esbuild node werkzeuge/build_prototyp.mjs
```

Der Bau prüft die Faltung der gekürzten Chatkopien gegen ihren Ursprung. Schriftdateien und Lizenzen von Cinzel, Alegreya und Inter liegen unter [fonts](prototypen/fonts/). Die vier eigens erzeugten Illustrationen liegen als [austauschbare Bildtafel](prototypen/kulissen.png) bei.

## Begriffe

Die **Engine** berechnet Spielregeln. Eine **Buchung** hält eine Wirkung als Ereignis fest. Die **Faltung** baut daraus den Zustand bis zu einer bestimmten Nachricht auf. Der **Weltabgleich** extrahiert nach der Erzählung weitere gültige Folgen. Ein **Record** ist der technische Eintrag zu einer Nachricht. Die **Spielersicht** lässt nur dafür vorgesehene Angaben durch. Eine **Gegenprobe** ändert absichtlich eine Eingabe oder versteckte Information und prüft das erwartete Verhalten. **Fixture** steht für einen vorgegebenen Testverlauf, **Demo** für reine Gestaltung und **Prototypzug** für eine lokale Aktion. Die **ST-Sandbox** ist eine getrennte Testinstallation von SillyTavern. Ihr **Composer** ist das echte Eingabe- und Sendefeld.
