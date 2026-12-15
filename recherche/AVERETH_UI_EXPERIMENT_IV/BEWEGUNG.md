# Wie eine Figur greift, läuft und trifft

Im [Vergleichsfilm](filme/Gelenke.mp4) stehen die Gelenkfiguren für neun Sekunden auf derselben Stelle. Oben läuft III, in der Mitte der Vorschlag für IV und unten jeweils eine Alternative. Der zweite Durchgang läuft mit zwei Dritteln des ersten Tempos. [Die 17 Bildtafeln](GESTEN.md) ergänzen den Film um die einzelnen Hiebe, Abwehrhaltungen und Reaktionen.

## Die Hand als Bezugspunkt

Die erste Messung am gezeichneten Bogen war aufschlussreicher als die reine Prüfung der Winkel. Im lokalen Gelenksystem lagen Pfeil und Sehne zusammen. Im Browser war das Pfeilende um 8,005 Zeicheneinheiten versetzt. Der SVG-Aufbau addierte eine Verschiebung doppelt. Der neue Test rechnet beide Punkte über die tatsächlich gezeichneten Matrizen auf dieselbe Fläche zurück. Er prüft beide Blickrichtungen, beide Varianten und den Scout in Schritten von 10 ms. Der verbliebene Abstand ist kleiner als 0,01 Zeicheneinheiten.

![Zug und Freigabe](bilder/draw3.png)

Die Schultern bewegen sich nun mit dem Brustkorb. Der Oberarm kann in der Drehung perspektivisch kürzer erscheinen. Der Ellenbogen bleibt auf der vorgesehenen Seite der Armkette, die Hand gleicht die Drehungen von Schulter und Ellenbogen aus. Vor der Interpolation werden die Drehwinkel über die Gelenke der Kette zusammengesetzt und über den Sprung zwischen −180° und 180° hinweg fortgeführt. Eine monotone kubische Hermite-Interpolation verbindet die vorbereiteten Posen. An einem lokalen Umkehrpunkt bremst sie ab, zwischen zwei gleichgerichteten Abschnitten behält sie Bewegung. Die bereits verwendeten Laufbahnen der menschlichen Beine und die Zauberposen bleiben erhalten.

Beim **Bogen** führt das Handgelenk die Sehne bis zur Abgabe. Erst dann öffnen sich die Finger. Der Ellenbogen bewegt sich noch etwas weiter, die Bogenhand bleibt zunächst am Ziel. Der gerade Zug gibt die Richtung am besten zu erkennen. Die Alternative hebt den Bogen an, senkt den Stand zum Schuss und lässt die Hand tiefer auslaufen. In der bewegten Probe mit zwölf Figuren betrug der größte gemessene Spannhandabstand zur Sehne in III 6,811 Einheiten, in IV 0,714 beim Standard und 0,839 beim hohen Zug. Das waren je 9, 13 und 15 Stichproben zwischen 250 und 995 ms. Nach Abbruch blieben keine laufenden Animationen.

## Schritte und Gewichtsverlagerung

- Beim Gehen, Schleichen und Sprinten schwingt der freie Arm gegen das Bein. Der Ellenbogen folgt dem Oberarm und das Handgelenk folgt dem Ellenbogen. Die aufrechte Schwertführung hält Gesicht und Gegenhand frei. Die zweite Variante lässt die Waffe tiefer und weiter schwingen.
- Beim [Speer](bilder/attack2.png) rückte die Stützhand in der ersten Fassung zu weit zur Spitze. Jetzt hält sie beim Ausholen den Schaft und löst sich vor dem geraden Stich. Stab und Speer haben im Lauf zwei Griffpunkte. In der Stichprobe blieb die Stützhand am Stab unter 0,54 Einheiten vom vorgesehenen Griffpunkt entfernt. Die Axt nutzt die schwere Bewegung mit der gleichen Schulterführung.
- Beim [Wolf](bilder/paws2.png) gleitet das Schulterblatt am Brustkorb. Die Pfoten rollen über getrennte Stütz- und Schwungphasen ab. Im Gehen folgen vier Kontakte, beim Sprint ein diagonaler Trab. Die Sprungvariante stützt paarweise und bewegt den Rücken deutlicher. Der Trab hält den Kopf ruhiger. Beim Sprint in User32 M19 ist die Zwischenposition tatsächlich gebucht. Der gemessene Beugebereich der Knie und Ellenbogen liegt im Standardzyklus bei 49–135° gegenüber 0–164° in III. Diese Winkel beschreiben die lokalen Posen.
- Beim **Ausfallschritt** setzt der Rogue das Gewicht zuerst nach hinten. In der Variante mit Annäherung wird zuvor der ausgewiesene Weg gespielt. Aus der Nahdistanz beginnt die Aktion sofort mit derselben tiefen Pose. Beide Proben stammen aus der regulären Aktionsauflösung und haben je einen Treffer.

## Kontakt und Rückkehr

Der [Stahlfilm](filme/Stahl.mp4) zeigt drei gleichzeitige Fassungen jeder Geste. Die schmale Lichtspur folgt bis zu acht gemessenen Griff- und Spitzenpositionen. Die größere Kurve von Cleave setzt den Halbkreis in die Seitenansicht um. Sie kann eine Gruppe auf beiden Seiten des Angreifers umfassen. Fan of Blades eröffnet den Wurf mit zwölf zusätzlichen Silhouetten je sichtbarer Zielseite, im Modus „Klar“ mit sieben. Sie verblassen zwischen 65 und 93 Prozent der Flugphase. Nur die Klingen für gebuchte Ziele laufen bis zum Kontakt. Die Bilder erzeugen weder weitere Treffer noch Munitionskosten.

In [User32 M33](filme/Skelett-III.mp4) beträgt der horizontale Abstand vom vorderen Handgelenk zum Kopf Alarics beim ersten und letzten Kontakt in III jeweils etwa 167 Pixel. Die Schlagfolge ist **C, A, C**. Beim letzten Kontakt steht A dazwischen. In der [neuen Ansicht](bilder/Skelett-Kontakt.jpg) rücken Angreifer und Ziel nur für einen einzelnen körperlichen Nahkontakt am selben Ort ins Vorderbild. Dritte Figuren und ihre Schilder treten für diesen Moment zurück. Die feste Position in der Begegnung und die eigentliche Wegliste bleiben erhalten. Bei der Speerantwort in User33 M45 vermeidet dasselbe Verfahren die zuvor fast bildbreite weiße Spitze.

Die nächste Ansicht übernimmt den letzten sichtbaren Fußpunkt und die Höhe des SVG. Die Zielwahl berücksichtigt auch ein späteres Anwachsen des Eingabefelds. Die Liste der Besiegten hat eine eigene Zeile. Bei passender Feldgröße kann eine Figur für die Dauer des Wechsels über die Feldkante ragen. Bei absichtlich gescrollter oder zu großer Aufstellung hat die gewählte Position der Ansicht Vorrang. Ein eigener Browsertest deckt kurze und lange Listen ab.

## Wo die Grenzen liegen

Die Zeichnungen nutzen eine seitliche Projektion. Bei dichter Aufstellung können Waffe, Hand, Gewand und Schadenszahl einander kurz verdecken. Eine Spur ist eine Zeichnung und kein physikalischer Kollisionsnachweis. Ein Kameraschwenk kann einen kleinen Versatz unter einer Pfote sichtbar machen. Der stumme Gelenkfilm zeigt die Bahnen unabhängig von der Bildrate des Spielrechners. Für die Spielwirkung sind die durchgehenden Aufnahmen im [Filmarchiv](index.html) und die Wiedergabe im [Prüfstand](pruefstand/index.html) maßgeblich.
