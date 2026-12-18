# Avereth · Nachtfalter

[**Sichtung.html herunterladen**](Sichtung.html) · [Sechs Einblicke](Einblicke.jpg) · [Quellcode und Browserprüfung](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/05f8753c45cefebc9a5cf30574e8f4e68d988554/avereth-engine/tools/creative_playground)

**Creative Playground · 18.12.2026** · Eigenständige Bildstudie auf [A0 .307](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ddcf289b958dddd59578342a038788f296694846). Die ursprüngliche Studie ist erhalten. [Die spätere Nutzerauswahl und der Kandidat zur Gegenreview](integration/README.md) haben eine [eigene interaktive Sichtung](integration/Sichtung.html).

Ein kleiner Falter zieht über das beleuchtete Relief von Ashbridge. Im Fenster der Gilde flattert er vor den Fahnen. Im Gespräch trägt Neris ihn als Brosche. Erst aus der Nähe sieht man, wie die Flügel aus Glas und Messing ineinandergreifen. Ein Motiv verbindet Karte, Figur und Fundstück, auch wenn sie in ganz verschiedenen Maßstäben erscheinen.

![Ashbridge bei Nacht, Gildenfenster, Aschenvogel, Kronenhirsch, Gespräch mit Neris und geöffnete Opalflügel](Einblicke.jpg)

## Ausprobieren

Auf GitHub über **Download raw file** die vollständige HTML-Datei speichern und lokal im Browser öffnen. Bilder, Schriften und Code sind eingebettet. Ton lässt sich oben rechts einschalten. **1–4** wechseln die Szene, **F** vergrößert die Bühne, **Esc** führt zurück. Der Zeitregler hält die Bewegung an. **R** spielt von vorn.

| Station | Ein Weg durch die Studie |
|---|---|
| Weltglas | Bei **Welt** anfangen und über Duskreach und Ashbridge March in die Stadt fliegen. Zwischen **Druck .307** und Relief umschalten. Im **Schauglas** des Market District die Schmiede wählen und Schnee einschalten. Ein Klick ins Fenster blättert zur nächsten Adresse. |
| Reise | **Königsstraße ansehen** folgt dem geplanten Straßenabschnitt Ashbridge–Blackgate. **Erinnerung öffnen** führt zu einer anderen, archivierten Reise. Den Regler über den Moment ziehen, in dem die Laterne zur Ruhe kommt. |
| Magie | Den Aschenvogel im Flug anhalten und zwischen **Mondsee**, **Scherenschnitt** und **A0 .307** wechseln. Unter **Runen mischen** etwa Sonnenrad, Aschenvogel, Eis und Eissplitter verbinden. Für den Kronenhirsch **Boss** und **Finsternis** wählen. |
| Gespräch | Neris mit dem Zeiger um sich blicken lassen. Den heiteren Satz mit dem besorgten vergleichen. Kleidung, Fensterlicht und Flügelglas wechseln. Auf die Brosche klicken. |
| Fundstück | Die Brosche durch Ziehen kippen, das **Uhrwerk** auseinanderziehen lassen und das Glas mit eingeschaltetem Ton antippen. Mit **An Neris ansehen** die neue Farbe am Mantel betrachten. |

**☆ Merken** speichert eine Variante mit ihrer Zeitposition. Über **Favoriten** lässt sie sich als Standbild erneut aufrufen. Vor dem Schließen oder Neuladen **Liste als Text sichern** wählen. Die Datei enthält die gewählten Varianten und Prozentpositionen. Die Sichtung sendet keine Auswahl.

## Was sich für Avereth lohnt

| Reife | Einschätzung |
|---|---|
| Sofort integrierbare Einzelideen | Die Ortsmarke kann beim Ebenenwechsel das Zentrum der Blende bestimmen. Für die bekannte Straße lässt sich die Kamera am vorhandenen Linienzug entlangführen. Bei Magie können Kreis, Lichtfarbe und Nachhall auf der bevorzugten .307-Bühne unabhängig voneinander variiert werden. Der Kontakt bleibt an den Kampfbeleg gebunden. |
| Mit Entwicklungsbedarf | Das Schauglas zeigt, wie ein bekanntes Schild eine Straße wiedererkennbar macht. Noch teilen sich viele Adressen einen Fassadentyp. Das Porträt lebt von Blick, unterschiedlich gesetzten Pausen und nachschwingendem Schmuck. Für freie Texte fehlen eine allgemeine Phrasierung und weitere Gesichter. Die neuen Kampffiguren decken nur die gezeigten Posen ab. |
| Experimentelle Zukunftsideen | Der Scherenschnitt könnte seltene Begegnungen oder Chronikbilder kennzeichnen. Einzelne Erinnerungsstücke könnten eine eigene, drehbare Innenansicht bekommen. Beim Falter werden Metallplatten, Flügelachsen und Steinflächen räumlich projiziert. Aus flachen Winkeln kann die vereinfachte Tiefensortierung sichtbar werden. |

**Mein Favorit ist das Schauglas.** Beim Wechsel vom Schmiedeschild zur Esse bleibt links die Lage im Viertel sichtbar. Man kann den Ort einordnen und bekommt gleichzeitig einen Eindruck vom Leben dort. Für den Kampf würde ich zuerst einen neuen Nachhall auf der bestehenden Bühne ausprobieren.

## Herkunft und Grenzen

- [Atlas IV](../AVERETH_LEBENDIGE_SPIELBUEHNE/atlas-iv/INTEGRATION_306.md) liefert vier konkrete Blätter. Die Projektion der lokalen Testszene `s01_stadt` bei M15 enthält nach Anwendung des öffentlichen Stadtverzeichnisses auf einer Kopie 7 Länder, für Duskreach 13 Regionen, in Ashbridge March 4 Geländeabschnitte sowie in Ashbridge 7 Viertel und 18 öffentliche Adressen. Die Kartenreise führt entlang dieses einen Pfads durch die Ebenen. Namen, Umrisse der auswählbaren Flächen, Adresspunkte und Schilder kommen aus dem Atlas. Dachformen, Passanten, Licht und Wetter sind freie Illustrationen.
- Die Königsstraße zeigt die Geometrie aus `travelPlan` und `geometry` für 75 Minuten zu Fuß. Der Falter markiert den Verlauf einer Vorschau. Die separate Erinnerung übernimmt den bestätigten Halt aus M83/M84. Ein offenes PULSE-Fenster allein belegt keine Ursache. Der Halt bekommt keine erfundene Kartenposition.
- Aus der [Renderingarchitektur .307](../AVERETH_UI_RENDERING_ARCHITEKTUR/INTEGRATION_307.md) stammen der gemeinsame Bildtakt und die Kampfpartitur. Die Originalansicht nutzt die Figuren und Effekte der Produktbühne in einem neutralen Rahmen. Duell und Gruppe verwenden dieselben vorbereiteten Belege für *Flame Lance* und *Arcane Wave* in allen drei Ansichten. Vier Kreise, Flugformen, Farben und Nachklänge ergeben 256 visuelle Kombinationen. Kronenhirsch, Neris, ihre drei Sätze und das Schmuckstück sind frei erfunden. Die Tonspur besteht aus synthetischen Klängen. Es gibt keine Sprachausgabe.
- **Prüfung bestanden** mit Playwright 1.62.1 und Chromium 156.0.8078.79 im Offline-Kontext. Wegen der gesperrten lokalen Dateinavigation des Cloud-Browsers lud die Prüfung den unveränderten HTML-Inhalt per `setContent`. Das Öffnen per Doppelklick auf einem persönlichen Gerät bleibt ungeprüft. Geprüft wurden unter anderem die 18 Adressen, das Umschalten und Zurückspulen der Originalszene, unterbrochene Blenden, der Schmuckwechsel, der Favoritenexport und das Layout bei 390 Pixel Breite. Keine externen Anfragen oder Browserfehler. Zwei Exporte waren bytegleich. Die Prüfung umfasst keine Leistungszusage für andere Geräte.

Der [Experimentierbranch](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/creative-playground) ergänzt ausschließlich `avereth-engine/tools/creative_playground/`. Die persönliche Installation und A0 blieben unverändert. Keine Spielbuchung, Modellanfrage, Release- oder ST-Kampagne.
