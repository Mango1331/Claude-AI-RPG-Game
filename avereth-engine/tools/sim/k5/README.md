# K5 · Entscheidungstests für Rangaufstieg und Verknüpfungen

Die CSV hält einen isolierten Vergleich auf GD5 mit J1 und K fest. Die Hilfsfunktionen für Gefahren und Schutz stammen aus `937c1df07` und `688ce54d9`. Änderungen an Schamanen, Rüstung, KI und Gegnerprofilen im Gesamtstand können einzelne Ausgänge verschieben. Für die spätere Integration die identische Versuchsanordnung erneut ausführen und die Ergebnisse getrennt ausweisen.

```sh
node --test tests/v4/k5_styles.test.js tests/v4/k5_links.test.js
node tools/sim/k5/trials.mjs 16
node tools/sim/k5/trials.mjs 16 12502
```

Der optionale zweite Parameter schreibt die Zugfolgen der betreffenden Saat auf den Fehlerkanal. Jeder Treffer trägt Geber, Empfänger, HP davor, HP danach und absorbierten Schaden. Abgerechnet werden nur Buchungen der Engine. Die Strategie kennt weder den nächsten Wurf noch das spätere Ergebnis.

## J1

Rogue Stufe 18, AGI/PER/VIT nach Gewicht 2/1/2, gewöhnlicher E-Dolch und leichte E-Rüstung, Long Lunge auf P5. Das Skript setzt die Beherrschung und zwei Nachweise für den Versuchsaufbau. Angebot, Auswahl und beide Nachfolgedefinitionen durchlaufen den echten Pfad. Die Figur benutzt den Nachfolger, solange sie ihn bezahlen und erreichen kann, danach den Grundangriff. Vier Gegnerlagen, voller Vorrat und 24 STA, je beide Wahlen auf Saaten 9300–9315. Insgesamt 256 vollständige Kämpfe.

| Lage | Effizient | Guarded | Beobachtung |
|---|---:|---:|---|
| Schlange und Elitebär, voll | 12/16 | 13/16 | 9306 gewinnt ausschließlich mit Schutz. |
| Oger und Elitewolf, 24 STA | 1/16 | 0/16 | 9304 endet mit 37 HP beim günstigen Angriff. |
| Zwei Schamanen, voll | 16/16 | 16/16 | Dieselben Rest-HP, 441 gegen 567 STA in Summe. |
| Zwei Schamanen, 24 STA | 16/16 | 16/16 | 64 statt 78 eigene Züge in Summe. |

Mit diesem Profil ergibt P5 **7 gegen 9 STA**. 24 STA reichen für drei oder zwei bezahlte Vorstöße. Der Vorteil durch +2 DEF ist gegen physischen Gegendruck situativ. Eine reine Zauberlage belohnt den Preisvorteil. Bei sehr schwerem Nahkampf verlieren mit 24 STA mitunter beide. Keine weitere Kraftsteigerung durch den Schutzstil.

## K und FP-06

Zwei tatsächlich gelernte Einzelangriffe, dreimal abwechselnd gegen verschiedene Eber auf Stufe 13–15. Die drei Kämpfe pro vorbereitetem Profil nutzen die realen Kampf-, PP-, Entwicklungs- und Klassennachweise. Die Charaktererstellung setzt Stufe 15. Zwischen den Vorbereitungen werden XP, Ausrüstung und Erholung kontrolliert. Anschließend wählt der Warrior Iron oder Spellbound, der Bogen-Rogue nimmt den Hybridweg. Die Formel nutzt den niedrigeren Technikrang. Die F-Techniken kosten im Anschluss 2 Punkte aus der ersten Ressource für höchstens 6 Wirkung. Die doppelte reale E-Nachfolge mit aktiv erneuerter Auswahl prüft der FP-06-Test separat mit Preis 3 und Obergrenze 10.

Die 1.504 Vergleichsläufe nutzen die Saaten 12500–12515. Jeweils dieselbe Lage zuerst mit Waffe oder Zauber öffnen. Die Strategien wechseln danach, soweit legal, zwischen den Techniken. `normal` verzichtet, `pierce` oder `ward` kaufen jede passende Gelegenheit, `guard` nutzt den regulären Guard, `step` einen Rückschritt. Die Gegenproben `weapon` und `spell` bevorzugen durchgehend eine Technik, dazu beim Warrior Guard und beim Bogen Bewegung. Diese beiden Referenzen öffnen stets mit ihrer eigenen Priorität und erscheinen zur Vergleichbarkeit in beiden Richtungen. Handelt es sich um denselben Startzustand, sind das Wiederholungen und keine unabhängigen Stichproben.

| Situation | Ohne | Durchschlag | Schutz | Mit Guard | Rückschritt | Waffe bevorzugt | Zauber bevorzugt |
|---|---:|---:|---:|---:|---:|---:|---:|
| Iron, Waffe zuerst, voll, Skelett und Schamane | 14 | 16 | 14 | 14 | 14 | 13 | 16 |
| Iron, Waffe zuerst, 19 STA und 24 MP | 5 | 5 | 5 | 9 | 5 | 7 | 7 |
| Spellbound, Zauber zuerst, 19 STA und 24 MP | 6 | 7 | 9 | 11 | 6 | 11 | 7 |
| Spellbound, Waffe zuerst, 140 HP, Eliteschamane | 1 | 2 | 2 | 1 | 0 | 2 | 0 |
| Bogen, Waffe zuerst, 19 STA und 24 MP, Eliteeber | 13 | 16 | 13 | — | 16 | 16 | 16 |

- **Durchschlag, 12502.** Iron sieht noch 57 HP am Skelett. Der normale Zauber lässt 2 HP. Der Schutz absorbiert 6 vom Schamanen, doch das Skelett greift zusätzlich für 25 an. Beide Wege enden tödlich. Durchschlag beseitigt das Skelett sofort und Iron gewinnt mit 34 HP. Die reine Zauberroutine mit Guard gewinnt die ganze Saatgruppe ebenfalls, verbraucht in Summe aber 504 STA und 948 MP gegen 110 STA und 732 MP beim Durchschlag.
- **Schutz, 12509.** Die gezielte Gegenprobe gegen Magie wurde nach der Gruppenprobe ergänzt. Ein verwundeter Spellbound steht nach dem ersten Hieb bei 41 HP gegen einen Eliteschamanen mit 120 HP. Durchschlag reicht erkennbar nicht zum Ausschalten. Die Barriere fängt 6 ab, die Figur erreicht mit 5 HP den dritten Angriff und gewinnt als einzige der verglichenen Strategien. Der Einzelverlauf veranschaulicht eine Möglichkeit. In der Saatgruppe ist der Sieg selten.
- **Verzicht.** Beim Bogen gegen den Eliteeber mit knappen Ressourcen gewinnen Durchschlag und der regelmäßige Schritt jeweils 16 Kämpfe. Der Schritt lässt 1.160 statt 747 HP über alle Läufe übrig, benötigt dafür 96 statt 89 eigene Züge. Wer mit Thunderstone eröffnet und dann für Schutz 2 MP ausgibt, kann von 24 MP keine zweite 12-MP-Technik bezahlen. Der Schutz verliert zwei Siege gegenüber dem normalen Wechsel.

Die Zahlen belegen reale Verzichtskosten und nützliche Gegenfälle. Sie rechtfertigen im Pilot eine freiwillige Wahl. Eine optimale allgemeine Rotation, das Spielgefühl im Langzeitbetrieb und eine endgültige Kalibrierung auf E sind offen.

## Reproduzierbarkeit und Grenzen

Die CSV enthält Summen je Zeile. `hp` ist Restleben, `turns` zählt eigene Züge, `sta` und `mp` sind tatsächlich gebuchte Kosten, `skills` zählt bezahlte bevorzugte Techniken, `links` die Zusätze. `onlyWin` zählt Siege, die innerhalb derselben Zeilengruppe ausschließlich dieser Strategie gelingen. `example` nennt die erste solche Saat. `vsRef` und `refWins` zählen gegensätzliche Siege gegenüber der jeweils anderen J1-Wahl beziehungsweise dem normalen Wechsel. Die Versuche zielen auf Entscheidungsschwellen und erlauben keine Hochrechnung auf eine Kampagne.

Der Host-Test ergänzt die isolierten Kämpfe. Ein Warrior beginnt auf F, lernt den Zauber und besiegt drei freie Eliteeber mit regulären Kampfabschlüssen, XP und PP. Der Aufbau setzt Gegner und füllt Ressourcen zwischen diesen Begegnungen auf. Die gespeicherten Ereignisse laufen durch die Host-Faltung. Auswahl per `#skills link`, erneutes Laden und der Satz „I use linked ward.“ nehmen den Laufzeitweg ohne Planner-Aufruf. Die Anzeigen für Lehre, Verlauf und aktive Antwort verwenden denselben gebuchten Nachweis. Die numerische Schnellwahl der regulären Skills bleibt unverändert.
