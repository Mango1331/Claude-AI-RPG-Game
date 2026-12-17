# Avereth III · Spielproben

[18 Aufnahmen](index.html) · [72 Szenen zum Abspielen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_UI_EXPERIMENT_III/pruefstand/index.html) · [Fähigkeiten und Zeitabläufe](ANIMATIONEN.md) · [Abnahme](README.md)

**Einstieg.** Entpacke die Spielproben vollständig und öffne `index.html` im Browser. Oben rechts geht es von den Filmen direkt zu den Szenen. Ohne ST, Konto, Kampagne oder Internet. Die Repository-Ansicht zeigt den Quelltext. Für einen gesperrten lokalen Dateiaufruf genügt im entpackten Ordner `python -m http.server 8765 --bind 127.0.0.1` und anschließend `http://127.0.0.1:8765/`. Mit Strg+C beendest du den Server.

![Filmwahl mit der Lanze im Steinbruch](bilder/filmarchiv.jpg)

## Sieben ganze Züge

Zuerst **M15**, dann **M29**. Achte beim Senden auf die Größe der Figuren, auf den Weg der Stabspitze und auf den Moment, in dem das Trefferbild in den Fall übergeht. Die drei Vergleichsfilme sind Aufnahmen der vorigen Bühne mit denselben Auswahlen.

| Start | Worauf achten | Vorher |
|---|---|---|
| [M15 · Flame Lance](filme/M15.mp4) | Zielwahl, ein einziger Hinterhaltsangriff und der Übergang vom besiegten Wolf zur Beute. | [Runde II](filme/II-M15.mp4) |
| [M29 · Arcane Wave](filme/M29.mp4) | Eine Welle für drei Scouts. Fest zugeordnete HP und die unterschiedlichen Wege beim Aufschließen. | [Runde II](filme/II-M29.mp4) |
| [M57 · Palisade Chief](filme/M57.mp4) | Trotz Schleichen kein Hinterhalt. Der Gegner überlebt und schließt auf. Die Bühne bleibt im Kampf. | |
| [M59 · Trophäe und Axt](filme/M59.mp4) | Ende der Ebene, 1043 EP und Stufe 8. Das Siegel bleibt bis zum Schließen. Der Richtwert ist keine Einnahme. | |
| [M17 · PULSE auf der Rückreise](filme/M17.mp4) | Ab 5,97 s Weg zur Gilde. Ab 21,26 s bestätigter Wechsel trotz offenem Ereignis. | [Runde II](filme/II-M17.mp4) |
| [M55 · Schleichen](filme/M55.mp4) | Zwischen 7,94 und 27,22 s bleibt der geduckte Gang sichtbar. Der nächste Abschnitt wird erst nach Bestätigung gezeigt. | |
| [M75 · Verkauf](filme/M75.mp4) | Fell, drei Fänge und Trophäe. Die Buchung liegt bei der Kontrolle um 4,99 s vor. Die 49 Gold erscheinen ab 5,42 s. | |

![Gebündelte Wellenfront in M29](bilder/M29.jpg)

## Was die Filmzeiten bedeuten

Die sieben neuen Züge stammen aus einer markierten Einwegkopie von SillyTavern 1.19.1 in Chromium. Für jeden Zug wurde der User33-Chat bis unmittelbar davor gespeichert und geladen. Danach wurde die Handlung über die sichtbare Oberfläche erneut ausgeführt. Die Vergleiche prüfen unter anderem die typisierte Auswahl ohne neue Entwurfs-ID, genau eine Zugeröffnung und die einschlägigen Kosten, Treffer, Auszahlungen und Wege. Der lokale Testtreiber liefert den ursprünglichen Antworttext und einen aus dem Beleg rekonstruierten strukturierten Abgleich. Der Aufschub ab Anfrage beträgt 6,5 und 1,2 Sekunden, beim alten Vergleich 2,1 und 1,2 Sekunden. ST, Darstellung und Rechenlast kommen hinzu. Diese Längen sagen nichts über die Geschwindigkeit eines Providers aus.

Die Aufnahmen zeigen das Bühnenfenster bei eingeklappter Lesespalte. Das Prüffenster misst 1280 × 840 CSS-Pixel, die Ausgabe 1280 × 796, H.264 mit 24 Bildern/s und bei den sieben neuen Zügen AAC-Stereo mit 48 kHz. Die Bilder werden nach Zeitstempeln verteilt. Unter Last können Bilder fehlen oder mehrfach zu sehen sein. Den ersten messbaren Ton über −68 dB trennten 9 bis 38 ms vom Start der ersten Stimme. Geprüft wurde der Einsatz im Film. Lautsprecher, Mischverhältnis mit deiner Musik und durchgehende Synchronität auf anderen Geräten bleiben offen. Die drei alten Clips sind stumm.

Die Nichtreisezüge stammen aus `328213bc`. Danach kamen das eigenständige Galeriewerkzeug und eine Korrektur des ersten Reisebildes. M17 und M55 wurden aus `b27ca6c6` neu aufgenommen. Der Hosttreiber setzt in seiner Testkopie 19 feste PULSE-Texte für andere Fälle. Keiner trifft hier zu. Das Installationspaket wurde separat ohne diesen Eingriff geprüft. [Prüfsummen, Zeiten und Tonfolgen](FILME.json)

## Acht Detailfilme

Die folgenden Clips isolieren einzelne Bühnenmodule anhand der jeweiligen Ereignisse. Ihr Zeitverlauf ist kontrolliert. Für die vollständigen Übergänge gelten die sieben ST-Aufnahmen oben.

| Probe | Beobachtung |
|---|---|
| [M11 · Jagdweg](filme/M11.mp4) und [M27 · Eintritt](filme/M27.mp4) | Gang und Sprint, Torflügel und Wechsel hinter dem geschlossenen Tor. 896 × 600, 20 Bilder/s, stumm. |
| [M73 · Anfrage](filme/detail-73.mp4), [M75 · Verkauf](filme/detail-75.mp4) und [s08 M23 · Kauf](filme/detail-223.mp4) | Feder ohne Zahlung, anschließend beide Geldrichtungen mit Ton. Für den Kauf wird tatsächlich Proviant für zwei Gold gebucht. |
| [M33 · Mehrfachaufstieg](filme/detail-33.mp4), [M59 · Elite](filme/detail-59.mp4) und [s10 M81 · Boss](filme/detail-181.mp4) | Zahlfolge, Trophäe und echte Bossbelohnung beim Ossuary Lord mit Skill Stone und Stufen 21 und 22. Die sechs Detailclips zu Handel und Auszeichnung haben 1088 × 730 Pixel bei 24 Bildern/s. |

## Eigene Versuche

![Prüfstand für Kampffiguren, Weg und Beute](bilder/pruefstand.jpg)

Gruppe wählen, Szene anklicken und bei Bedarf wiederholen. Die ersten drei Gruppen enthalten alle Angriffe und Techniken der Startklassen. Unter **Waffen** lassen sich Bogen, Axt und Speer vergleichen. Unter **Aktionen** folgen Schritt, Sprint, Ausweichen, eine vollständige Absorption und die gewöhnliche Wartephase. **Kämpfe** enthält 16 Beispiele aus User33, User32 und dem Bosslabor. **Reisen** stellt die bestätigte Rückkehr M17 dem echten Zwischenhalt aus s05 gegenüber. Die alternative Kamerafahrt und die synthetische Treppenprobe stehen am Ende. Die Treppe endet ohne erfundene Ankunft. **Handel** und **Funde** enthalten drei und sieben Szenen. Die vier Techniken im **Baukasten** sind nur Testdefinitionen.

Die Galerie spielt die Bühnenmodule mit begrenzten Anzeigedaten ab. Die Aufstellung vor Beginn, die Kulissenwahl und die kurzen Verarbeitungsphasen sind für die Probe eingerichtet. Sie ersetzt weder den Eingabeweg der ST-Filme noch eine mechanische Kampfsimulation. Alle [72 Aufrufe](PROBEN.json) wurden in Chromium bei 3× geprüft. Bei den quittierbaren Tafeln wurde das Erscheinen kontrolliert. Für die gestalterische Beurteilung dienten Bilder und Filme in regulärem Tempo.

## Was die Sichtproben verändert haben

**Figuren.** In Runde II sprang die Ansicht bei M15 und M29 nach dem Senden für etwa 0,50 und 0,39 Sekunden zurück. Bei offener Lesespalte schrumpfte der Magier im Entwurf von 285 auf 54 bzw. 241 auf 36 Pixel. Die neue Kamera übernimmt die Fußpunkte aus der Szene. In engen Gruppen helfen die stabile Reihenfolge und später einsetzende HP-Karten. Während des Kreuzens bleiben kurze Überdeckungen. Die folgenden Einzelproben trennen die Haltung von den Effekten.

[18 Kreaturen](bilder/iii-cast.png) · [Markt und Gilde](bilder/iii-village.png) · [Tiere](bilder/iii-wildlife.png) · [Sieben Zauberposen](bilder/iii-b-spells.png) · [Sechs Phasen der Welle](bilder/iii-b-ensemble.png) · [Treffer bis Fall](bilder/iii-b-bridge.png)

**Feuer.** Beim [ersten Versuch](bilder/lanze-1.jpg) lag der Kreis vor dem Gesicht, der Wolf zu weit am Rand. Nach der Korrektur der Stabführung reichte der [Schweif beim Abschuss](bilder/lanze-2.jpg) noch durch Alaric. Die [letzte Fassung](bilder/lanze-3.jpg) lässt die Flamme ab dem Kristall mit der Flugstrecke wachsen. Der Zauber ist auch vor der hellen Felswand gut lesbar.

**Licht und Bewegung der arkanen Welle.** Die Tafel zeigt links die alte Zeichenfunktion auf den neuen Figuren, in der Mitte den ersten gemeinsamen Kamm und rechts die verfeinerte Front. Links suggerieren die Kreisbahnen mehrere Zauber. In der Mitte bleibt der Kamm während des Flugs zu flach. Rechts geben sich kreuzende Lichtfäden, unterschiedliche Nachläufe und Bodenreflexe der Bewegung mehr Tiefe. Die rechteckige Lichtkante ist verschwunden. Diese isolierte Bildreihe geht der letzten Korrektur der Lanze voraus.

![Vergleich dreier Effektfassungen](bilder/Zaubervergleich.jpg)

**Weg.** Eine [Kamerafahrt](bilder/draft-11-pan.jpg) ist ruhig, auf dem gebogenen Weg gleitet Alaric aber sichtbar. Die [erste eigene Laufebene](bilder/draft-11-trail.jpg) trägt seine Füße. In der [zweiten Fassung](bilder/second-11-trail.jpg) staffeln sich Zweige, Böschung, Randsteine und Staub. Dazu kamen [Schleichen](bilder/second-55-trail.jpg), [Arkaden bei der Rückkehr](bilder/third-17-trail.jpg) und eine [synthetische Treppenprobe](bilder/third-39-trail.jpg) ohne den alten periodischen Höhenversatz. Bei M55 war der kleine Magier vor dem ersten Zeichnen kurz am linken Rand abgeschnitten. Vergleiche [vorher](bilder/iii-before-m55enter.jpg) und [nachher](bilder/iii-after-m55enter.jpg).

**Dauer.** Die [65,52-Sekunden-Probe](REISE.json) mit M11 lief im belasteten Software-Renderer bei 700 × 430 ohne Neustart. An elf Messpunkten liefen jeweils 20 Figurenanimationen. Nach dem Wechsel zur Abgleichphase war der [Weg bei Sekunde 65](bilder/long-65.2.jpg) noch aktiv. 1,45 Sekunden nach Abschluss blieben keine Animationen. 758 Bildaufrufe bedeuten hier nur rund 11,6 Aufrufe pro Sekunde. Eine flüssige Wiedergabe auf schwachen Geräten bleibt offen.

**Theke und Siegel.** [Erster Verkaufstisch](bilder/handel-1.jpg) und [neue Anordnung](bilder/handel-2.jpg). Die Übergabe braucht Platz vor dem Körper, die Quittung einen eigenen festen Ort. Das Schließziel bleibt beim Verschwinden der Theke stehen. Die Zahlen in M33 wechseln einzeln. Der vollständige Gewinn bleibt im Text, auch wenn die Animation übersprungen wird.

## Weitere Ansichten

[34 Kulissen](bilder/Kulissen-III.jpg) · [Medienkatalog](bilder/medien.jpg) · [Schmale Bühne](bilder/pack-760.jpg) · [Mischer](bilder/audio-760.jpg) · [Registrierung](bilder/m7.jpg) · [Annahme](bilder/m9.jpg) · [Abgabe](bilder/m65.jpg) · [Verteilung](bilder/points.jpg)

[Spielkarte](bilder/paths-realm.jpg) · [Gemälde derselben Ebene](bilder/paths-painting.jpg) · [Ortsbaum im Dungeon](bilder/paths-tree.jpg) · [Halle](bilder/paths-hall.jpg) · [Schleichen](bilder/paths-quiet.jpg) · [Schmale Karte](bilder/paths-compact.jpg)

Die Aufnahmen zu Komfort, Karte und Figuren zeigen auch Zwischenstände aus A. Die sieben zusammenhängenden Züge zeigen die spätere integrierte Bühne.
