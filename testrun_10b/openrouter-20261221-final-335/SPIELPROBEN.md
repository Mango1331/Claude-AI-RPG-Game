# Was auf der Bühne geschah

Als Spieler habe ich gespeicherte Stände vor jeweils einer Entscheidung geöffnet. OpenRouter übernahm ausschließlich die Spielrollen. Jeder Zweig lief in einer eigenen temporären SillyTavern-Instanz mit der aktuellen Erweiterung des im Protokoll genannten Commits, Karte, Weltbuch, Preset und Chromium. Die Desktopsteuerung wählte sichtbare Schaltflächen oder schrieb ins Eingabefeld. Vor der ersten Modellprobe wurden Auswahl, Speicherung, Reload und Zustandsvergleich kostenfrei geprüft. [Ausgangsarchiv D2](../openrouter-20261221-d2-extractor/kampagnen/).

## Iris im Gewölbe

**IrisR bis M44.** Ich hatte das Geld und zwei alte Hauer bereits angeboten. Statt den Kampf bei 17 HP wiederaufzunehmen, klickte ich auf **Apply again**. Der Spezialleser wählte den kurzen Schlusssatz, ordnete ihn dem Räuber zu und übernahm die Annahme. Der Kampf endete, das Gold fiel von 50 auf 0, die Hauer wechselten einmal den Besitzer. Die 17 HP und 35 XP blieben erhalten. Das ältere Rundenergebnis steht im Verlauf über dem abschließenden Verhandlungsbeleg. [Vorher](live/iris/before.png) · [nachher](live/iris/after.png) · [Original und Gegenproben](beleg-deal/README.md).

## Wren am Lager

**WrenRRR bis M52, The Bent Survey.** Die offene Reise führte zu einer bewaffneten Grenzziehung. Plumb sprach mich an. Als Spieler konnte ich noch reden, umkehren oder kämpfen. Das war eine plausible Reaktion. Der Erzähler zählte jedoch einen vierten Goblin hinzu, den der Extractor als weiteren Kämpfer anlegte. [Live-Bild](live/camp-low/after.png). Der korrigierte Übernahmeweg bindet die Ankunft an die vorher ausgekundschaftete Besetzung. Dieselben Modellantworten lassen jetzt drei Wachen und Wynne auf der Bühne. Die Absicht des überzähligen Wächters wird abgelehnt. [Nachspiel mit Originalantwort](again/camp-low/after.png). Ein freier Fakt über „four goblins“ bleibt im Nachspiel erhalten. Er hat keinen eigenen Körper, Zug oder Beuteanspruch, kann aber die spätere Erzählung beeinflussen.

Mit **Arrive quietly** würfelte Alaric 96 gegen 77,27 %. Plumb sprang vom Fass und griff nach einem Pfahl. [Auf der Bühne](live/sneak/after.png) erkennt er Alaric, die anderen beiden sind misstrauisch. Die Prosa lässt ihre Wahrnehmung entschlossener wirken. Der alte Bruch zwischen schlafendem Anführer und gebuchter Entdeckung tritt hier nicht auf. Die bekannte erfolgreiche Gegenprobe ist [Cairn M28](beleg-sight/README.md).

## Cairn in Cloudfall

**Cairn bis M4.** Über den Atlas suchte ich das Jagdgebiet Cloudfall und wählte die 340 Minuten lange Reise. Ich gab weder eine Jagd noch einen Angriff in Auftrag. Das Reisefenster blieb geschlossen. In einer abgebrochenen Erzählung erkannte der Leser nur ein Anzeichen. Mit dem niedrigen Denkaufwand erschienen in zwei getrennten Anläufen zwei beziehungsweise drei echte Figuren.

* [Zwei Schleime](live/hike-low/after.png). Der vordere rollte auf mich zu. Der Extractor meldete einen Angriff. „At him“ und zwei gleichartige Gegner reichten der Angriffsprüfung nicht. Ich konnte noch selbst handeln.
* [Drei Schleime](live/final/after.png). Die Engine kannte die bernsteinfarbenen Schleime bereits als Mitglieder der örtlichen Harzschleim-Population. Ein redundanter Namensvergleich verwarf diese Zuordnung trotzdem. Der Abschlussstand zählt über den gemeinsamen Populationsschlüssel. [Nachspiel](again/final/after.png) mit unveränderter Meldung. Die anschließende Zielprüfung verwirft zweimal mit `attack_commitment`. Im Feld „What changed?“ steht „No fight started. You still have the next move.“ Das Bild einer raschen Bewegung auf „ihn“ ersetzt die fehlende eindeutige Angriffsaussage nicht.
* [Freitext im gespeicherten Dreierfall](live/stand/after.png). Ich blieb bei den umgestürzten Bäumen stehen und ließ das Schwert stecken. Zwei Schleime änderten die Richtung, einer blieb am Waldrand. Eine Messingschnalle blieb beim vorderen Schleim, es gab kein kostenloses Spielerinventar. Planner, Narrator und Extractor benötigten je einen Aufruf. Der Folgeschritt lief ohne neuen PULSE-Wurf. Diese Fortsetzung basiert auf dem gespeicherten Vorlauf, nicht auf einer rückwirkenden Neubuchung.
* [Kontrollierter Gruppenangriff](again/pack/after.png). Gleicher Atlasweg, bewusst geänderter Erzählschluss und vorgegebene Gruppenmeldung. Auf dem echten ST-Kampfbild sind A, B und C mit 36, 50 und 50 HP sichtbar. Alaric hat die erste reguläre Entscheidung. Zielwahl, Bewegung, Fertigkeiten und Rückzug stehen bereit. Der Reload erhält die Begegnung. Dieser Beleg prüft die komplette technische Kette, er ist **kein spontaner Modellangriff**.

Das Gebiet bietet eine spielbare Entscheidung. Der Erzähler erfindet wiederholt Bebauung für das Wildnisziel. Die Regie hat die eindeutige Übernahme eines selbständigen Angriffs in diesen wenigen Fällen nicht zuverlässig erreicht. Ein Angriff wegen jeder Bewegung in Spielerrichtung würde bei Beobachtung, Drohungen und fremden Kämpfen die falsche Entscheidung erzwingen. Diese Grenze bleibt für den persönlichen Eindruck wichtig.

## Kosten, Rohdaten und Grenzen

**0,009418678 USD bei 0,50 USD Obergrenze.** [17 Einzelnachweise](live/kosten.tsv), darunter 9 Narrator-, 7 Extractor- und 1 Planner-Aufruf. Die Differenz zwischen [vorher](live/before.json) und [nachher](live/after.json) beträgt exakt dieselbe Summe. Kein Modellspieler und keine Auswertung durch OpenRouter. Verwendet wurde `z-ai/glm-5.3-flash` bei Wafer mit Anbieterbindung, Preisdeckel, gesperrtem gemeinsamen Kostenbuch und Reservierung vor dem Versand. Die anfänglichen 14 Aufrufe waren zusammen auf höchstens 0,476 USD reservierbar. Vor dem gezielten letzten Freitextzug wurden die [14 abgerechneten Antworten](live/after-14.json) zu 0,008398570 USD gegen den Kontostand geprüft. Danach wurden noch maximal drei Aufrufe mit je 0,034 USD Reserve zugelassen.

| Ordner | Produktstand | USD | Ergebnis |
|---|---|---:|---|
| [camp](live/camp/) | e7c39dcf | 0,002022080 | Zwei leere Antworten, Längenende. Screenshot-Timeout, keine erfolgreiche Übernahme oder Speicherprobe. |
| [hike](live/hike/) | e7c39dcf | 0,002262034 | Erst leer, zweiter Text abgeschnitten, Anzeichen und Ankunft gespeichert |
| [iris](live/iris/) | e7c39dcf | 0,000148334 | Erneute Auswertung derselben Antwort |
| [camp-low](live/camp-low/) | bee7bed0 | 0,001289154 | Offene Ankunft |
| [sneak](live/sneak/) | bee7bed0 | 0,000935082 | Heimliche Ankunft |
| [hike-low](live/hike-low/) | bee7bed0 | 0,000768822 | Zwei sichtbare Tiere |
| [final](live/final/) | bcf79115 | 0,000973064 | Drei sichtbare Tiere, vor der letzten Korrektur |
| [stand](live/stand/) | 567ebaa7 | 0,001020108 | Abwarten ohne Angriff |

Bei den ersten Narrator-Anfragen fehlte am ST-Custom-Endpunkt die explizite Verbindungseinstellung `reasoning_effort: low`. Dreimal waren die 4.096 Ausgabetokens vollständig fürs Denken verbraucht, einmal brach der Text ab. Das Testwerkzeug setzte die Einstellung anschließend wie im früheren Profil. Die Spalte Effort dokumentiert jede Anfrage. Daraus folgt keine allgemeine Leistungsprognose.

Jeder nummerierte Beleg enthält Anfrage, Antwort, Finish, Tokenverbrauch, Anbieter, ID und Kosten. Interne Gedankentexte sind entfernt. `run.json` enthält den Quellcommit, Quellarchiv-Hash, UI-Schritte und die Prüfsummen gefalteter Zustände. Alle sieben abgeschlossenen Zweige wurden über ST gespeichert und neu geladen. Beim erneuten Lesen in Iris bleibt die Liste der nach M44 hinzugekommenen Ereignisse in `run.json` leer. Das Ereignisarchiv enthält die Änderungen am Index M44 selbst. `chat.jsonl.gz` enthält die Nachrichten einschließlich Metadaten ohne ST-Dateikopf. `events.jsonl.gz` enthält die neuen Ereignisse, bei Iris die am bisherigen Antwortindex neu geschriebenen. [Kostenfreie Nachspiele](again/) benutzen gespeicherte Antworten beziehungsweise explizit markierte Kontrolldaten.
