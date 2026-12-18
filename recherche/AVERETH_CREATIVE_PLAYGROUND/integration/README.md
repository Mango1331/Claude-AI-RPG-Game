# Avereth · Nachtfalter auf der Spielbühne

**Integrationskandidat vom 18.12.2026 · GPT-Gegenreview und endgültige Freigabe offen**

[**Interaktive Sichtung herunterladen**](Sichtung.html) · [Produktdiff](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/ddcf289b958dddd59578342a038788f296694846...f92ec335e225caa978577cef79b099e57a99e2d7) · [Prüfwerkzeuge](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/f92ec335e225caa978577cef79b099e57a99e2d7/avereth-engine/tools/nachtfalter) · [Gegenreview der ursprünglichen Studie](../GPT_GEGENREVIEW.md) · [Freie Studien](../README.md)

Der Nutzer hat die Empfehlungen zu Nachtfalter übernommen und ein allgemeines animiertes NPC-Dialogsystem beauftragt. Die Auswahl ist auf [`integration/nachtfalter` · `f92ec335e`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/f92ec335e225caa978577cef79b099e57a99e2d7/avereth-engine) spielseitig umgesetzt. A0 bleibt auf [.307 · `ddcf289b9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ddcf289b958dddd59578342a038788f296694846). Die Versionsnummer des Kandidaten wurde für die Gegenreview beibehalten. Die persönliche Installation und [`experiment/creative-playground` · `05f8753c4`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/05f8753c45cefebc9a5cf30574e8f4e68d988554) blieben unverändert.

## In fünf Minuten ansehen

Die [HTML-Datei](Sichtung.html) über **Download raw file** vollständig speichern und lokal im Desktop-Browser öffnen. Die rund 38 MB enthalten unter anderem 98 Kartenbilder, die Kartenprojektion, Schriften und Bühnenmodule. Es gibt keinen Server, keinen Spielstand und keine Modellverbindung. Die vier Kapitel benutzen denselben Darstellungscode wie der Kandidat. Der Rahmen, die Testbelege, der Zeitregler und die Auswahl der Stilproben gehören zur Sichtung.

| Kapitel | Ausprobieren | Worauf achten |
|---|---|---|
| [Atlas IV](atlas.jpg) | Mit „Schmiede“ anfangen, am Schild die Aktion prüfen, ins Nachbarviertel wechseln. Über den Ortspfad zurück bis zur Weltkarte. Karte und Relief vergleichen. | Der ausgewählte Ort bestimmt die Übergangsrichtung. Beim Klick auf das Schauglas hält die Sichtung vor dem Senden an. Die Suche und die Reiseplanung bleiben erreichbar. |
| [Reise](halt.jpg) | Im Atlas „Weg nach Matwick“ wählen. Unter „Reise“ zwischen Tag und freier Nachtbeleuchtung wechseln und den bestätigten Halt zeigen. | Drei Teilstücke der Kronstraße mit 60, 55 und 60 Minuten. Der Marker steht nach 87 von 175 Minuten im zweiten Teilstück. Das ist ein reproduzierbarer PULSE-Testfall mit lokal vorgegebenem Ereignis. |
| [Magie](feuer.jpg) | Grundangriff, Flammenlanze, Gruppenwelle und das Testrezept Eisbogen wählen. Einen Moment am Regler anhalten. Nachhall oder Stil wechseln. | Der Feuervogel und die Eklipse sind farbliche und geometrische Vorschauen höherer Ränge auf demselben Beleg. Kein zusätzlicher Angriff. Bei einer Flächenwirkung bleibt es bei der gemeinsamen Front. |
| [Gespräche](rede.jpg) | Den simulierten Erzählstrom ansehen. Mit › weiterblättern oder mit × ausblenden. Bei den sechs mechanischen Beispielen wiederholt dieselbe Schaltfläche wählen. | Sera hat eine vorangestellte, Dann Weaver eine nachgestellte Sprecherangabe. Die dritte Stimme bleibt neutral. Die Erzählerzeile wächst auch nach dem Schließen weiter. |

| Darstellung in der interaktiven Sichtung | Einbettung in die echte Bühnenoberfläche der lokalen Probe |
|---|---|
| ![Sera mit animiertem Porträt in der Gildenhalle](rede.jpg) | ![Gespräch über der laufenden Bühne mit Eingabebereich](stage-rede.jpg) |
| ![Nachthalt auf der Kronstraße](halt.jpg) | ![Bestätigte Questannahme mit Sprechblase und Auftragsbeleg](stage-contract.jpg) |

## Was übernommen wurde

**Atlas und Reise · ENT-510.** Atlas IV liefert weiterhin Orte, Entdeckungsstand, Nachbarn, Suchergebnisse und alle ausführbaren Optionen. `world/view.js` setzt den Übergang am projizierten Punkt des verlassenen bzw. gewählten Blattes an. Ohne gemeinsamen Anker bleibt der Übergang zentriert. Die beiden bisherigen Kartenansichten bleiben verfügbar. `world/relief.js` erzeugt Lichtkanten und wiederverwendbare SVG-Symbole im selben Koordinatensystem. Miniaturhäuser innerhalb bekannter Viertel sind Dekor ohne Orts-ID. Die gewählte öffentliche Adresse liefert Fassade, Schild und Bezeichnung für `world/street.js`. Die Hausansicht ist als Illustration markiert. Nur bei genau einer freigegebenen Aktion leitet sie den Klick an die bestehende Schaltfläche weiter.

`world/navigator.js` zerlegt den berechneten Weg anhand der vorhandenen Geometrie in Abschnitte. Der bezahlte Zeitanteil je Abschnitt wird auf dessen Bogenlänge abgebildet. Die ausklappbare Wegvorschau zeigt die gesamte Strecke. Die laufende Reise illustriert Bewegung ohne gemessenen Positionsanspruch und erreicht die Zielflagge nicht per Uhr. Erst das Ergebnis aus dem Reisebeleg löst Halt oder Ankunft aus. Für Wege ohne verlässliche Geometrie bleibt die bisherige unkartierte Darstellung. Die Laterne reagiert auf die Tagesphase und den belegten Halt. Unter einem geöffneten Buch pausiert der Reiseablauf auf der Bühne, während die Verarbeitung des Zuges weiterläuft.

**Kampf · ENT-510.** Die Partitur, Figuren, Ausrüstung, Kamera, Bewegungsanker und Trefferreihenfolge aus .307 bleiben erhalten. Die alternativen, auf einzelne Figuren zugeschnittenen Zeichenprogramme wurden nicht übernommen. Die Bausteine in `combat-parts.js` und `combat-fx-script.js` ergänzen Runenzifferblatt, Astrolabium, Feuervogel, Eklipse, Blüten und Prismen. Das bestehende Elementspektrum färbt alle Phasen. Einfache F-Zauber behalten den kleinen Aufbau. Komplexere Zauber und D/E erhalten Akzente, ab C ist die aufwendige Stufe vorgesehen. Die acht aktuellen Magierfähigkeiten tragen Rang F. Die Stufung betrifft ausschließlich die Darstellung. Mehrere Ziele teilen sich ein geringeres Detailbudget. Die Partitur zeichnet den Nachhall ab Kontakt an sichtbaren, protokollierten Treffern. Eine vollständige Absorption behält den Schild.

**Lebendige Gespräche · ENT-511.** Die Bühne nutzt einen gemeinsamen Sprechblasenbereich für zwei Quellen.

- Die bestätigten Ereignisse eines laufenden Spielerzugs liefern die kurzen Varianten für Gildenbeitritt, Brett, Annahme, Abgabe einschließlich Teilabrechnung, Kauf, Verkauf und gebuchte Dienstleistung. Gildengebühren zählen nicht als Warenkauf. Eine Dienstleistungsbuchung verspricht keine bereits geleistete Heilung. Für den Handel werden Beteiligte, Sichtbarkeit, Geld- und Warenwechsel bzw. der Dienstleistungsbeleg geprüft. Im wieder geöffneten Handelsbuch kann die Zeile in der Titelleiste sitzen.
- Der Host übergibt die zum bestehenden Stream gehörende Chatzeile. Die Bühne liest den aktuellen Text höchstens einmal pro gemeinsamem Frame. Sie erhält keine Rohdaten des Providers. Die Endfassung muss zum gespeicherten Text-Hash gehören. Bei der Extraktion werden die sichtbaren Personen aktualisiert. Der nächste Zug, Abbruch, bearbeitete oder ersetzte Nachricht, Chatwechsel und fehlgeschlagene Extraktion verwerfen die Wiedergabe. Die Eingabe wird unabhängig von der Lesedauer freigegeben.
- `dialogue-model.js` erkennt typografische und gerade Anführungszeichen sowie Guillemets. Es prüft nahe vor- und nachgestellte Redebegleitsätze auf einen eindeutigen öffentlichen Namen. Unklare, widersprüchliche oder nur angedeutete Sprecher bleiben neutral. Ein verdeckter Name wird nicht aufgelöst. Die Erkennung ist regelbasiert. Zitat im Zitat, Ironie, zusammengesetzte Redebegleitsätze und Pronomen können zu neutralen oder unvollständigen Abschnitten führen. Der vollständige Chat bleibt maßgeblich.
- `cameo.js` bezieht Haar, Teint, Augen, Mantel, Brille und Bart aus dem bestehenden Figurenmodell. Zwei vorbereitete Zeichenebenen pro aktivem Porträt tragen die ruhenden Teile. Blick, Blinzeln, Mundbewegung, Kopfneigung und Schmuck werden nach Zeit und Interpunktion gezeichnet. Das ist eine illustrierte Lesegeste ohne Analyse von Sprache oder Stimmung. Bei fehlender Zuordnung erscheint ein neutrales Zeichen. Die Darstellung schreibt keine Daten zurück.

Der gemeinsame `stageClock` ruht im Hintergrund. Das Schauglas stoppt außerhalb des sichtbaren Ausschnitts. Bei reduzierter Bewegung bleiben Porträt und Fassade still. Die abschaltbare Bühnenbewegung und die Abbruchpfade bleiben erhalten. Die Hoständerung in `index.js` betrifft das Weiterreichen und Verwerfen der Anzeige. Narratorvertrag, Rollen, Kosten, Befehle und Berechnungen bleiben unverändert.

## Kurzer Vergleich mit .307

[Messdaten](vergleich.json) aus der lokalen Bühnenprobe mit Node 24.22.1, Chromium 156.0.8078.79, 1280 × 800 und Linux, vier CPU-Zeitäquivalente im Container. WebGL meldete ANGLE/SwiftShader. Keine zusätzliche CPU-Drosselung. Die Werte belegen weder eine Hardware-GPU noch Laptop-Leistung. Je Szene und Stand ein aufgewärmtes Fenster von 4,2 Sekunden. Beide Stände nutzten dieselben lokalen Belege. Keine Engine- oder Modellwartezeit im Messfenster.

| Szene | Stand | Bilder/s | Median / p95 in ms | Frames über 50 ms | Skript / Layout in ms | Erster Beleg im DOM in ms |
|---|---|---:|---:|---:|---:|---:|
| Flammenlanze | .307 | 57,8 | 16,7 / 19,4 | 1 | 231,9 / 117,3 | 107,1 |
| Flammenlanze | Kandidat | 58,1 | 16,7 / 20,8 | 2 | 261,8 / 102,4 | 71,2 |
| Questannahme | .307 | 59,8 | 16,7 / 18,0 | 0 | 15,1 / 99,7 | 26,3 |
| Questannahme | mit Porträt | 58,3 | 16,8 / 18,8 | 1 | 77,8 / 98,8 | 37,5 |

Die Bildrate im Duell blieb ähnlich. Die Questannahme mit Porträt brauchte im Messfenster rund 63 ms mehr Skriptzeit. Die gesamte gemessene Browser-Aufgabenzeit stieg dabei von 807 auf 1.396 ms. Dieser Zusatzaufwand ist bei längeren Dialogen auf echter Hardware zu beobachten. Die erste DOM-Beobachtung ist kein Messwert für den tatsächlich ausgegebenen Bildpunkt. Ein einzelner Durchgang erlaubt keine Aussage über statistische Beschleunigung, Dauerbetrieb, Firefox oder größere Gruppen. Der Vergleich erfolgte vor den abschließenden Korrekturen an der Freigabe nach Extraktion, verdeckten Reisen und Atlasdarstellung. Die abschließende Browserprüfung lief mit diesen Korrekturen.

## Prüfstand und Übergabe

- [Einmaliger Quick-Test](test-quick.txt) am sauberen Stand `f92ec335e` mit Exitcode 0. 22 Dateien, 224 von 226 bestanden, keine Abbrüche oder übersprungenen Prüfungen. Die beiden registrierten Signaturen Scarp Hold und Gildenweg blieben bestehen. Die zusätzlichen Fachfälle in `stage_interlude.test.js` und `stage_iv_parts.test.js` gehören nicht zum ungefilterten Quick-Profil und wurden in diesem Auftrag nicht als gesonderte Suite gestartet.
- Die gezielte Chromium-Probe prüfte den echten Bühnenaufbau mit lokalen Belegen, den Übergang von Teiltext zu Endfassung und den Wechsel über drei Stimmen. Geprüft wurden auch Überspringen, Verwerfen, Reset, Swipe, Zeilentausch, neuer Zug, fehlgeschlagene Extraktion, Buchwechsel und der pausierende Reiseablauf. Die HTML-Prüfung besuchte vier Ebenen und ein Nachbarviertel, wählte die Adressaktion, prüfte die bewegte Dreiteilung und den stehenden Marker, fünf Zauberkonfigurationen mit Zeitsprüngen sowie sechs mechanische Interaktionen. Keine gemeldeten Browserfehler und keine HTTP-Anfragen der Sichtung.
- Die Cloud sperrte die direkte Navigation zu `file://`. Playwright lud den vollständigen HTML-Inhalt per `setContent` in ein leeres Dokument. Die Probe simuliert den eingehenden Erzählstrom und prüft die Nachrichtenzuordnung und Bühnenfunktionen. Der reale ST-Ereignisablauf mit einem Provider ist damit nicht belegt. Keine ST-Gesamtkampagne, Release-Suite, historischen Batches oder kostenpflichtigen Modellaufrufe.
- **Gegenreview erbeten** für die Übergabe aus `index.js`, die Grenzen der Sprechererkennung, das Schließen nach Abbruch und Freigabe, die Sichtbarkeit im Atlas und den Kontaktzeitpunkt der Effekte. Ein späterer Merge ist auf den dann verifizierten A0-Stand zu beziehen. Ein lokaler `git merge-tree --write-tree` mit [Claudes separater Korrektur `ac125e47a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ac125e47ab64a3929dffb48defb01134b83f6107) ergab ohne Textkonflikte `2fb5d5e5e60e8975c2ef15877c1d9738a31139d3`. Das ist eine Konfliktprüfung ohne gemeinsamen Lauf oder Branchänderung.

**Wiedergabe** im Verzeichnis `avereth-engine` des Kandidaten. Der HTML-Bau verwendet extern bereitgestelltes esbuild 0.25.12 über `ESBUILD_MODULE` oder die lokale Modulauflösung. Die Prüfungen nutzen das vorhandene Playwright mit Chromium. Der Vergleich benötigt zusätzlich die entpackte .307-Basis.

```sh
node tools/nachtfalter/build.mjs /tmp/Sichtung.html
node tools/nachtfalter/check.mjs /tmp/Sichtung.html
node tools/nachtfalter/compare.mjs /pfad/zur/entpackten/avereth-engine
```

## Für Ausrüstung und Handwerk vorgemerkt

**ENT-512.** Drehbare Gegenstände, Explosionsansichten, mechanische Schmuckstücke und besondere Animationen einzelner Fundstücke bleiben als Grundlage im [ursprünglichen Playground](../Sichtung.html). Die Opalflügel zeigen etwa, wie sich die Fassung öffnen und der Aufbau in Schichten erklären ließe. Später kommen eine Anbindung an tatsächlich bekannte Material- und Ausrüstungsdaten und eine bedarfsgesteuerte Einzelansicht infrage. Keine neue Gegenstandsarchitektur, keine Haltbarkeit, keine Rezept- oder Handwerksregel in diesem Paket.
