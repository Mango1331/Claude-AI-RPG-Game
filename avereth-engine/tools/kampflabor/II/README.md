# Kampfforschung II · Was ist den Sieg wert?

[**Forschungsbericht und Empfehlungen**](BERICHT.md) · [Kampf frei spielen](Spielprobe.html) · [Zehn Reiseverläufe vergleichen](Reise.html) · [Anleitung und Prüfung](PROBEN.md)

## 01 · Ausgangspunkt und Prüfplan

Fortsetzung auf `experiment/avereth-kampflabor` ab [cdd567b3](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cdd567b39101d8f4ccbfb368f71b42d01890ca17) nach dem [GPT-Gegenreview auf main](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0284681df53ecf9e6f835315a79af66b1a190b90/recherche/AVERETH_KAMPFLABOR/GPT_GEGENREVIEW.md). [Teil I](../BERICHT.md) bleibt die fachlich abgenommene Grundlage. Keine Übernahme ins Produkt und keine Modellaufrufe.

Der Gewinn durch das Lesen eines Signals betrug in Teil I gegenüber der starken Routine unter identischen Regeln 3,31 Prozentpunkte. Ein großer Teil der Umkehrungen konzentrierte sich auf wenige Gefechte. Hier interessiert daher der Wechsel der sinnvollen Entscheidung innerhalb eines Abenteuers. Welcher Preis folgt dem Spieler aus dem Gefecht? Wann wechselt das bevorzugte Ziel, ohne einfach seine HP zu erhöhen?

- [Sieben neue Primärquellen](QUELLEN.md) liefern Gegenproben. Auf der bestehenden Linie testen wir eine Deckung in beiden Richtungen. Als zerbrechliche Fracht kann dasselbe Hindernis später fehlen. Können Gegner einander helfen, ohne Extrazüge zu erhalten?
- Für dieselbe Figur werden Rüstung, erster Schuss, Munitionsart und bezahlter Waffenwechsel variiert. Ein Hybridversuch trennt ausgelöste Folgeeffekte von zusätzlicher Gratisstärke und beobachtet Wachstumsbelege.
- Ein verbündeter Helfer braucht einen freien Weg. Überleben, tatsächliche Rettung und Ausgang für den Spieler werden getrennt. Nur echte Kontakte und eingesetzte Fähigkeiten sollen zählen.
- Die Reise beginnt im Host vor dem ersten Kampf. Wir prüfen, wie Schleichen, Auftragswahl, Einkauf, Heilzeitpunkt und Flucht die nächsten Möglichkeiten und die Fortschrittszählung verändern.

Jede Reihe hält eigene Starts, Seedbereiche, Vergleichsregeln, Reproduktion und Grenzen fest. Verschiedene Ziele und Populationen werden getrennt bewertet. Die Spielprobe soll freie Entscheidungen auf dem ausführbaren Regelstand anbieten. F/E ist die Messpopulation. D/C und Schlachten sind Architekturfragen.

## 02 · Uferpilot und Festlegung der Gegenprobe

[Regeln](feld.mjs) · [Aufstellungen](ufer.mjs) · [Versuchsablauf](vergleich.mjs) · [Pilotdaten](pilot.csv)

6.912 Gefechte, Seeds 1101–1102. Bei drei Ladungen stehen 113 Siege und 41 Lieferungen mit der Routine gegen 114 und 114 beim Wechsel auf die Seite des Schützen. 18 neue Siege, 17 frühere Siege verloren. In der Variante mit nur einem zerbrechlichen Fass bleiben selbst beim Seitenwechsel 50 Lieferungen aus 101 Siegen. Initiative vor dem ersten PC-Zug ist ein Risiko. Der erste Zangenentwurf kostet den Gegner unter der Routine in 110 von 144 Starts den ganzen Angriff.

Für die Bestätigung frieren wir Seeds 8101–8116, sechs Orte, sechs Figuren, zwei Qualitäten, acht Varianten und acht Regeln ein. Hinzu kommen ein Gang über dieselbe Kante unabhängig vom Restbestand und der verzögerte Schutz des letzten Vorrats. Letzterer setzt bei zwei Dosen ein, weil ein eigener und ein gegnerischer Schuss beide vor der nächsten Eingabe verbrauchen können. Ziel sind getrennte Zahlen für Siegen und Liefern. Der feste Routenvergleich isoliert die Wirkung der Deckung von der Entscheidung zum Wechsel.

## 03 · Zweite Ziele und Anschlüsse

- [Glassmere](rettung/README.md) dokumentiert 17.664 Verläufe. Bei knappen Reserven verbessert das eigene Entkommen nach der Botin die gemeinsame Ankunft für den Warrior von 110 auf 202 je 320 Starts. Bei voller Stärke kehrt sich der Vergleich knapp um. Die neue Regel für Rückendeckung hat keinen stabilen Vorteil. Besser funktioniert es in einigen Lagen, vor dem eigenen Ausbruch einen Gegner mit einem letzten Angriff auszuschalten.
- [Synergien](synergie/README.md) dokumentiert 45.120 Kämpfe. Voller Schutz schlägt Durchschlag in der Nachprobe 88 zu 5 exklusive Siege. Kostenabhängig begrenzt sind es 21 zu 25. Eine erhaltene Nebenaktion ist selbst für einen Hybrid wertvoll. Achtung beim Urteil über neue Stärke. Die jeweils nachträglich stärkste Kontrollroutine übertrifft schon den vollen Schutz.
- [Sieben gezielte Ufertests](feld.test.mjs) prüfen auch Vorschau, Verwerfen, Kontakt und echte Reihenfolge. Die reine Schadensintervallfunktion im Produkt kennt das Laborhindernis nicht. Deshalb zeigt die Spielprobe die bestehenden legalen Wege und Preise, die Kreuzung am Wagen und die aufgelösten Treffer. Sie sagt keine Würfe oder Schadensintervalle voraus.

## 04 · Aufwand einer Aktion

[Arsenal](arsenal/README.md) mit 73.656 Gefechten. Bei 36 STA gewinnt der Kontaktwechsel nach dem ersten Schuss häufiger als Nachladen. Beim gegnerischen Hinterhalt kann der Schritt eines Schamanen diesen Vorteil allein erklären. Zwei Ein-HP-Bisse im falschen Kontext können eine defensive Laufbahn öffnen. Beides ist direkt reproduziert.

[Schwärme](schwarm/README.md) mit 32.256 Gefechten. Der zweite Stich bleibt nur oberhalb halber HP. Zwei gezielte Verwundungen vor dem Flächenangriff retten den Magier im Beispiel 97207. Beim Rogue kostet die gleiche Reihenfolge in der Gegenprobe 26 von 32 Siegen.

[Ufer, Hauptdaten](ufer.csv) mit 73.728 Gefechten. Drei Dosen, sofort über die Kante 881 Siege und Lieferungen. Verzögert 992 Siege, 851 Lieferungen. Vor einem Urteil über den Schritt selbst trennen wir die Folgetaktik ab. [Einziger Unterschied](weiche.mjs) wird die Reihenfolge von Schritt zum Rufer und gezieltem Angriff beim ersten Stopp. Seeds 33100–33131, zwei festgelegte Fortsetzungen, drei Orte, zwei Qualitäten, drei Fernkampfprofile. Dieselbe Regel beim Rest des Kampfs kann je nach Zustand unterschiedliche Folgeaktionen auslösen.

## 05 · Reihenfolge und Gegenmittel

[3.456 gepaarte Eröffnungen](weiche.csv) mit 6.912 Gefechten. Bei normaler Fortsetzung auf freiem Ufer gibt es keine exklusiven Siege durch die Reihenfolge. Mit Wagen rettet der Schritt vor dem Schuss 18 Kämpfe, umgekehrt sind es neun. Ein Gegenfall ist die Salzfurt, Runenbuch, Common, Seed 33105. Der eigene frühe Treffer zerstört eine Dosis, damit trifft später der stärkere Zauber ohne Deckung. Die erste [Spielprobe](probe/app.mjs) hat beide Schwarmenden, Waffenwechsel, Nachladen, Flucht und Wiederholung im Browser erreicht.

Der gewohnte Bogenstil lieferte in der Hauptreihe bei 177 Siegen kein einziges Mal. Der nächste Test nutzt eine schon vorhandene Fähigkeit. Alle Figuren lernen über das reguläre Ereignis zusätzlich Reedline Shot. Gleiche Figur, dieselben Gegner, jeweils Stehenbleiben, Rück- oder Vorschritt **nach** dem Schuss. Verglichen werden Power Shot, Reedline oder bedingte Priorität an der Kante auf neuen Seeds 40200–40223. Die Sonderfähigkeit darf keine neue Pflicht für die Bergung werden.

## 06 · Der Weg zurück und die Frage nach Pflichtfähigkeiten

[223 vollständige Offline-Abenteuer](abenteuer/README.md) mit 673 beendeten Kämpfen. Nach elf gelungenen offenen Fluchten enden acht sofortige Rückwege und zehn Rückwege nach Gildenrast mit einer Auszahlung. Andere Gruppen haben während der Rast häufiger einen Platz übernommen. Eine Kontrollzählung der Fortschrittsbelege je Dungeon-Gruppe gleicht die Zahl für Schleichen und offenes Vorgehen in neun vergleichbaren Erfolgen an. Ein Deckel je Raum würde auch eine zweite, eigenständige Gruppe entwerten.

[Reedline](faden.mjs) mit 5.184 Erkundungsgefechten und 10.368 Folgekämpfen mit identischen Seeds 40300–40323 für beide Attributprofile. Der PER-Bogen erzielt mit Reedline und Rückschritt 159 Siege und Lieferungen aus 192 Starts. Der AGI-Bogen erreicht mit Power Shot und Rückschritt 188 Siege ohne Lieferung. Nur an der Kante auf Reedline zu wechseln bringt ihm mit 183 Siegen 183 Lieferungen. Beim selben AGI-Bogen schafft Power Shot mit Vorschritt 175 Lieferungen bei Power-Shot-Priorität.

## 07 · Freie Spielprobe und letzter Bossvergleich

[Die Kampfprobe](Spielprobe.html) hat zwei echte Enden in derselben Schwarm- und Salzfurtlage erreicht. Die [Reise](Reise.html) spielt zehn aufgezeichnete Pfade ab. Die Bots erhalten keine Einsicht in die zukünftige Würfelfolge. Zurücksetzen ist eine Laborhilfe.

Die Zange gibt dem Spieler in vielen Gefechten einen kostenlosen Zug. [Ein weiterer Bossversuch](boss.mjs) bindet stattdessen den regulären Angriff des verwundeten Bosses einmal an die sichtbare Fracht. Der Spieler kann ihn im Kontakt zum normalen Angriff zwingen. Seeds 64200–64231, zwei Bossorte, sechs Profile, zwei Qualitäten, vier bekannte Routinen und eine zusätzliche Reaktion auf die Ansage. Wie viel der gewonnenen Zeit kompensiert der Heileffekt und wie oft ist das Verhindern selbst ein Fehler?

## 08 · Aus dem Kontakt heraus verteidigen

[Ergebnisse der Uferreihe](UFER.md) und [Zählprüfung](bilanz.mjs). Gegen den Boss am Wagen hilft der erzwungene Kontakt der Lieferung, kostet aber häufig das Leben. Bei der Routine fallen drei Verluste von Lieferungen weg, sobald der Held im bestehenden Kontakt seine bisherige Abwehr behalten darf. In der Kombination mit verzögertem Schutz überleben von 768 Starts nur noch 349 statt 462, dafür gelingen 349 statt 231 Lieferungen. Eine Alternative für Fernkämpfer fehlt.

Die neuen Daten enthalten 281.784 Vergleichskämpfe einschließlich einzelner Piloten und Kalibrierungen. Wiederholungen und die 673 Begegnungen in den 223 Abenteuern sind separat. Alle 4.608 Datenzeilen des Uferhauptlaufs wurden in vier getrennten Seedbereichen erneut berechnet und stimmen nach Addition überein. Paarprobe und alle drei Bogenläufe stimmen byteweise. Die Browserprobe enthält jetzt auch den Kräuterdieb und beide Attributvarianten des Bogens. Alle 594 geprüften Startkombinationen zeigen eine Vorschau oder eine Ablehnung.

## 09 · Abschluss und Übergabe

[Der Bericht](BERICHT.md) bewertet die beiden Forschungsstände gemeinsam. [Die Prüfanleitung](PROBEN.md) beschreibt beide Offline-Dateien, die Browserprüfungen und die Herkunft der Zahlen. Beide HTML-Dateien wurden aus den abgelegten Quellen erneut identisch erzeugt. Die Laborprüfungen beider Teile bestehen mit 56/56, die reguläre Suite mit 1.311/1.311. Keine persönliche Langzeitstudie. Keine Freigabe zur Übernahme.
