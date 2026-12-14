# Avereth · Bühne oder Foliant?

**Spielbares Forschungsergebnis vom 14.12.2026.** [Einstieg](prototypen/index.html) · [Bildvergleich](galerie.html) · [51 Einzelbilder](bilder/) · [ST-Versuch](st/README.md) · [94 Befunde](BEFUNDE.md) · [Nachweise und Nachbau](PRUEFUNG.md)

**Meine Empfehlung ist die Bühne mit Pixel-Figuren und einer festen Lesespalte.** An der Furt kann ich einen Goblin auswählen, die vier Ziele von Arcane Wave prüfen und den vorigen Zug nachlesen, ohne dass der Text seinen Platz wechselt. Den Foliant würde ich als von Hand wählbare Lesesicht behalten. Zwischen den beiden lässt sich mitten in der Zielwahl wechseln. Keine automatische Umschaltung bei jedem Kampf.

| Bühne · [Gildenhalle](bilder/buehne-gilde.jpg) | Foliant · [Gildenhalle](bilder/foliant-gilde.jpg) |
|---|---|
| ![Bühne mit seitlichem Inventarzugriff, Gilde und Erzählung](bilder/buehne-gilde.jpg) | ![Foliant mit heller Textseite links und Gilde rechts](bilder/foliant-gilde.jpg) |
| ![Bühne mit vier Gegnern an der Furt](bilder/buehne-goblins_r2.jpg) | ![Foliant mit derselben Kampfrunde](bilder/foliant-goblins_r2.jpg) |
| Viel Höhe für Figuren, Initiative und Effekte. Aktionsdetails links gut erreichbar. Die Lesespalte wird bei 1024 px schmal. | Lange Prosa und Dialog wirken ruhiger. Bei 1440 px stehen rund 610 statt 441 px für die Textspalte zur Verfügung. Weniger Höhe für Kampf, Aufstellung und lange Aktionslisten. |

Das ist mein Gestaltungsurteil nach dem Durchspielen. Welches Layout du lieber über mehrere Stunden spielst, bleibt eine persönliche Entscheidung.

## Ausprobieren

Den Laborordner herunterladen und entpacken. **`prototypen/index.html` öffnen.** Wer die gebündelte `Avereth.html` hat, braucht nur diese eine Datei. GitHub zeigt den Quelltext. Falls der Browser lokale Skripte blockiert, im Laborordner `python3 -m http.server 4371 --bind 127.0.0.1` starten und [den Einstieg](http://127.0.0.1:4371/prototypen/) öffnen. Die Galerie liegt daneben unter [galerie.html](http://127.0.0.1:4371/galerie.html). In der Testumgebung war der direkte Dateiabruf gesperrt. Geprüft wurden der lokale Start und die Einzeldatei mit abgefangenen Browseranfragen.

1. **Eine Geschichte verfolgen.** In „Szenen“ den Einstieg „Vor Alderwatch“ wählen. Siebenmal „Originalzug abspielen“ führt vom Stadtrand über die Gilde und den Auftrag zum Überfall und bis Stufe 2. Die Eingabe unten zeigt durchgehend die Herkunft. In der Gilde kannst du auch mit `Q` einen anderen Auftrag annehmen.
2. **Den Unterschied spüren.** „Mühlenfurt – Kampf, Runde 2“ wählen, `3` drücken, „Nahkampf“ anklicken. Vier Ziele leuchten. Oben auf Foliant wechseln, die Reichweite kontrollieren und „Ausführen“ wählen. Für einen kurzen Kampf in „Old Crown Catacombs – Teil 3“ auf „Kampf beginnen“, dann `2` und „Ausführen“. Bei einem gültigen Einzelziel wird es vorgewählt.
3. **Selbst handeln.** Im Gasthaus „Handel“ öffnen, für das erste getestete Angebot eine Einheit wählen und annehmen. 193 Gold werden zu 178. Am Markt lässt sich dagegen das unverbindliche Gebot über „Wo steht das?“ im Text nachprüfen. Bei „Auf der Fährte“ zeigt erst der Originalzug die drei erfassten Tiere.
4. **Weiter vergleichen.** „Nach dem Kampf – Stufe 4“ bietet die experimentelle Verteilung, „Rang E“ die Klassenentwicklung. „Partykampf · Rückblick“ → „Aufstellung“ zeigt die echte Linie der Testgruppe. Unter „Design“ Pixel, Schatten, Medaillon, Bildstärke sowie volle, reduzierte oder sofortige Wiedergabe ausprobieren. Ton ist anfangs aus.

`C` Charakter · `I` Inventar · `J` Chronik · `P` Personen · `Q` Aufträge · `M` Atlas · `1–8` Aktionen · `Esc` schließen. Die Kürzel gelten im Labor außerhalb der Texteingabe. **Szenenwechsel und Neuladen verwerfen eigene Züge.** Der Layoutwechsel erhält den aktuellen Zug.

### Woher kommen die Ergebnisse?

- **Aufzeichnung.** 17 Einstiege in den archivierten User30-Chat, Snapshot 03 aus .288, Nachrichten 0–198. Drei weitere Einstiege stammen aus zwei als „Fixture“ bezeichneten Engine-Testverläufen. Das Labor faltet diese Ereignisse mit .289 zum jeweiligen Stand. Aufgezeichnete Antworten stammen direkt aus dem Archiv.
- **Eigene Aktion.** Die echte Engine .289 berechnet die mechanische Wirkung im Tab. Neue Erzählung und Weltabgleich bleiben offen. Benötigt schon die Entscheidung ein Modell, etwa bei einer Einladung, lehnt das Labor den Versuch ohne Buchung ab. Eigener Freitext bleibt Entwurf. Die Charaktererstellung berechnet einen echten Startbogen, der anschließende Link öffnet den aufgezeichneten Alaric.
- **Darstellung.** Vier vorbereitete Ersatzkulissen, eigene Pixelgrafik, Silhouetten und synthetischer Ton. Die persönlichen 97 Hintergründe, 15 Musik- und elf Ambient-Dateien waren nur als Verzeichnisangaben verfügbar. „Design → Eigene Medien“ kann lokale Dateien nach der Namenslogik der Engine zuordnen. Es gab keine Sicht- oder Hörabnahme deiner Originale und keine Bildgenerierung zur Laufzeit.

## Was die Experimente ändern

**Grafik.** Die [volle Furt](bilder/stil-sprite.jpg) gibt dem Kampf einen Ort. Bei dichtem Geschehen trennt die [gedimmte Furt](bilder/bild-gedimmt.jpg) Lebensleisten und Figuren besser vom Wasser. [Ohne Bild](bilder/bild-aus.jpg) bleiben die Ziele klar, die Szene verliert ihren Ortscharakter. In der Gilde würde ich die Kulisse voll zeigen. Hinter längerer Prosa bleibt die Fläche deckend. Die generische Halle wirkt im Gasthaus zu feierlich. Für wiederkehrende Orte lohnt sich ein passendes Motiv. [Medaillons](bilder/stil-token.jpg) markieren Auswahlflächen sauber, vier gleiche Steine brauchen aber gut lesbare Namen. [Schatten](bilder/stil-silhouette.jpg) verlieren im Dunkeln Kontur. Die kleinen Pixel-Figuren bleiben auch dann unterscheidbar, ihre wenigen Typen decken noch keinen ganzen Bestiariumsbestand ab.

**Rhythmus.** Bereits gebuchte Folgen sofort zeigen. [Flame Lance](bilder/04_kampf_choreografie.jpg) erscheint nur mit passendem Angriffsdatensatz. Schritte, Treffer, Fehlschläge und Heilung folgen sichtbaren Ereignissen bzw. HP-Änderungen. Die Animation gibt die Eingabe sofort frei. Ein kurzer Kampf kehrt ohne Bestätigung zurück. Bei offener Reise bleibt der bisherige Ort sichtbar, bis eine Ankunft gebucht ist. Eine gekoppelte Reise kann das schon vor der Erzählung erreichen. Die Fährtensuche zeigt, warum die Erzählung und der spätere Abgleich beide Platz brauchen.

| Messung | Ergebnis und Bedeutung |
|---|---|
| Lokale Faltung mit Ansichtsmodell | Median 9,5 ms bei Bühne und 10,5 ms bei Foliant. Die lokalen Aktionspfade einschließlich JS-Aktualisierung lagen bei 65 bzw. 85 ms im Median. Einzelne Läufe, keine Rangfolge der Designs. |
| Bücher bei 199 Nachrichten | Chronik 340 und 408 ms, übrige Bücher 17–112 ms. Chronik erst bei Bedarf berechnen und bei einer Revision ab der geänderten Stelle erneuern. |
| Echter ST-Lauf mit lokalem Mock | Ab Start der ersten Freitextgenerierung erschien „Gebucht“ nach 359 ms, „Weltabgleich“ nach 600 ms und „Bereit“ nach 1.088 ms. Die Aktualisierung des Rahmens selbst brauchte im Median 7 ms. |
| Historischer User30-Lauf | Rund 27 s bis zur fertigen Erzählung, 15 s Weltabgleich im Median, bei Ankünften 17 s. Alle 208 Modellanfragen ohne Stream. Keine Messung des ersten Tokens. Quelle [Phase II, §§3.2 und 4.3](../AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE.md). |

Die kurzen Effekte helfen beim Verstehen des Ergebnisses. Die langen Modellpausen bleiben. In dieser Zeit sind der vorherige Text, Bücher und ein erhaltener Entwurf nützlicher als eine verlangsamte Animation. Der Versuch simuliert keine historischen Pausen und liefert keinen Langzeittest mit echten Modelllatenzen.

## SillyTavern bleibt vorerst sinnvoll

[Vor dem Zug](bilder/st-inventar.jpg) · [Kampf](bilder/st-ort.jpg) · [offener Abgleich](bilder/st-abgleich.jpg) · [nach dem Abgleich](bilder/st-kampf.jpg) · [zurück in ST](bilder/st-zurueck.jpg)

Im isolierten **SillyTavern 1.19.1** lief die echte .289-Erweiterung mit lokalem Modellersatz. Der Versuch lässt `#sheld` und `#form_sheld` sichtbar und nutzt rechts den vorhandenen Chat samt Eingabe. Links stehen Bühne, Status, Charakter, Inventar und Aktionsleiste. Die obere ST-Leiste bleibt erreichbar. Der Kampfbefehl wählt die native Fähigkeit, die Ziel- und Sendelogik bleibt bei ST.

- Freitext führte zu Planung, Erzählung und Abgleich. Der HUD-Zug mit Doppelklick kostete genau einmal 16 MP, von 72 auf 56. Während des angehaltenen Abgleichs blieb `m123` im Eingabefeld. Enter und Senden lösten keinen weiteren Zug aus.
- Swipe mit geändertem Text und erneute Generierung führten jeweils zu einer Erzählung und einem Abgleich. Keine weitere Manaabbuchung. Ein Abbruch der Neuerzählung ließ den Spielerzug mit 56 MP und ohne neue Antwort stehen.
- Nach Änderung einer früheren Antwort fiel die davon abhängige Kampffolge weg. Der Zustand sprang auf 72 MP und den vorherigen Ort zurück. Nach erneutem Laden stimmte die Revision überein. Das Bearbeiten löste in diesem Fall keine automatische Neuinterpretation des Texts aus.
- Rückkehr zu ST gelang mit den ursprünglichen vier sichtbaren DOM-Elementen. Im separaten Medienlauf bestanden 24 Funktionsprüfungen mit Testbildern und stummen Tondateien, darunter Ortswechsel, Kampfmusik, zwei Kanäle, Autoplay und Dynamic Audio.

**Grenze des Nachweises.** Ein schmaler Funktionsversuch mit zwei Buchansichten und einem Fertigkeitszugang. Das vollständige Offline-Design ist noch keine installierbare ST-Erweiterung. Der Rahmen beobachtet ST-Ereignisse und prüft zusätzlich alle 80 ms. Das alte Nachrichten-HUD erscheint weiterhin doppelt und behält seine eigenen Wissensrisiken. Die Probe belegt weder Konfliktfreiheit aller Erweiterungen und Themes noch die Lesbarkeit bei jeder ST-Fensterbreite. [Protokoll und Messdaten](PRUEFUNG.md)

## Was außerhalb von ST bleiben kann

| Baustein | Konsequenz für die Weiterarbeit |
|---|---|
| Ansichtsmodelle, sichtbare Ziele, Buchungsbelege | [views.mjs](werkzeuge/views.mjs) wurde unverändert im Browserbündel und in ST benutzt. Übergabe von Zustand und Verlauf später über eine kleine Schnittstelle. |
| Figuren und Bühnenanordnung | [stage.js](prototypen/js/stage.js) und [figuren.js](prototypen/js/figuren.js) laufen in beiden Umgebungen. Pixelgrafik, Effekte, Audio und die großen Bücher sind browserbasiert. Für Wiederverwendung müssen ihre Zugriffe auf `AV` und feste DOM-IDs gelöst werden. |
| Bedienung und Host | Auswahl, Vorschau und Vortippen können gemeinsam bleiben. Chat-Ereignisse, Generieren, Stop, Revision, Speichern und ST-Medienzugriff gehören in die [Anbindung](st/rahmen.js). Ein eigener Client müsste diese Aufgaben neu übernehmen. Die Entwicklung lohnt sich derzeit nicht. |
| P03 | Die Zeichnung kennt freie Plätze und Seiten. Nur das aktuelle Engine-Band oder die archivierte Sieben-Punkt-Linie belegt eine Entfernung. Für P03 Zielmenge, Beschriftungen und Reichweitenvorschau gemeinsam austauschen. Solo und Gruppenrückblick sind belegt. Für Helfer ist nur die Anordnung mit synthetischen Daten geprüft. Ein offener Helferkampf und die neue relative Geometrie bleiben ungetestet. |

## Welche Entscheidungen jetzt zählen

Von den [25 bisherigen Fragen](../AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE.md) würde ich **zwei vor dem Rahmen- und Kampffachplan** entscheiden. Zwei weitere können bis zum jeweiligen Funktionsbereich warten.

1. **Welchen Rahmen möchtest du spielen?** Empfehlung Bühne mit fester Lesespalte, Foliant auf Wunsch und Rückkehr zum normalen Chat. Das bündelt E1, E3 und E5. Eine Übernahme ändert MP-D1, den Layoutteil von ENT-25 und Kanon §9. Bücher bleiben manuell gemäß ENT-71 und MP §6.4.
2. **Soll die Bühne die Kampfsteuerung übernehmen?** Empfehlung direkte Zielwahl mit erreichbarer Listenalternative und einer einzigen Ausführung. Das betrifft E2, MP-F3 und ENT-310. Die Deckungsanzeige sollte dabei einheitlich festgelegt werden. Die mechanischen Fragen zu P03 bleiben separat.
3. **Vor der Revisionsoberfläche** muss UI-21 zwischen Antwort ersetzen, anders erzählen und sichtbarem Rücksprung unterscheiden. Empfehlung zunächst die bestehende ST-Semantik erklären und keinen zusätzlichen Rücksprung nach Tod anbieten.
4. **Vor dem Aufstiegsbereich** bleibt E6 offen. Die Vorschau lässt sich ausprobieren. Ohne ausdrückliche Änderung von ENT-40 bleibt es bei `#assign`.

Figurenstil, Helligkeit, Bewegung, Tasten, Kartenform und Klang lassen sich am gewählten Entwurf verfeinern. Der Name bleibt Alaric Red. Die geltenden Regeln für Tasten, Fenster, Stil, Bildrotation, HUDs und Sendesperre bleiben verbindlich. [Bindungen und Detailfragen](BEFUNDE.md)

## Konsequenz für den Designkatalog und den späteren Fachplan

Ausgangspunkt ist die [bestehende Bewertung der 205 Einträge](../AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/REGISTER_NEUBEWERTUNG.md) mit 53 Prüfvermerken. Die 41 Aufwertungen, 22 Vereinfachungen, sieben Ersatzvorschläge und eine entfallende Form sind die frühere Einordnung. Meine Auswahl daraus folgt den praktischen Ergebnissen.

| Einschätzung | Beispiele |
|---|---|
| Direkt weiterverwenden | UI-02 für Phasen und Entwürfe, UI-I1 bis UI-I3 für Atlas, Chronik und Personen, UI-19 und UI-I7 für optionale Kulissen und beide Tonkanäle. |
| Einfacher | UI-04, UI-06, UI-25 und UI-26 teilen sich eine sichtbare Szene und Auswahl. Die Kandidatenliste allein erlaubt noch keine neuen Zielknöpfe. |
| Andere Form | UI-01, UI-03, UI-07 und UI-24 als stabiler Rahmen, knappe Zugbilanz und leistengestützte Handlung. Die Kampfnachricht bleibt Protokoll, falls die neue Steuerung genehmigt wird. |
| Entbehrlich | Die alte Sammelform von UI-22 kann entfallen. Zoom, Tastatur und Bildschirmleser bleiben Abnahmekriterien. Weder ein vorberechneter Zugbaum noch erzwungenes Absatzblättern lohnt sich. |
| Fachlich getrennt | UI-18 und Namenswahl, UI-21, NPC-Wissen und Korrekturen, Party-Einladung sowie MON-08. Die Oberfläche darf keine Wahrnehmung oder Zustimmung erzeugen. |

**Empfohlene Reihenfolge nach Freigabe.** Zuerst eine gemeinsame Spielersicht einschließlich der bekannten .289-Lecks, eindeutige Revisionen und genau einen Buchungspfad absichern. Dann den reversiblen ST-Rahmen mit Chat, Tastatur und Status erproben. Anschließend die Kampfwahl mit P03 an einem kurzen und einem längeren Gefecht abnehmen. Danach Bücher, Handel, Reise und Entwicklung ergänzen. Zum Schluss die tatsächlichen lokalen Medien, lange Spielsitzungen, Zoom und Rückfall auf ST prüfen. Alt-HUDs erst bei vollständiger Funktionsabdeckung und nach Entscheidung zu MP-F4 und ENT-72 ablösen.

Dies ist eine Empfehlung für die gemeinsame Planung. Der nach User31 akzeptierte Architekturstandard bleibt unangetastet. Stand der Forschung ist ausschließlich `9bef629d216704946edf94c91f113906797ae87b`. Keine Änderungen an Produkt, Kanon, Register, privaten Spielständen oder Claudes parallelem Patch.
