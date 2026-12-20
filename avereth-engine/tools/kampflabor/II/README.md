# Kampfforschung II · Was ist den Sieg wert?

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
