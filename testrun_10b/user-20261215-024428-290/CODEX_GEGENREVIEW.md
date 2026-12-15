# User33 · Gegenprobe zu Bühne II

15.12.2026 · [Quellen](MANIFEST.md) · [Unabhängige Erstbewertung](REVIEW.md)

Ich habe das persönliche Feedback mit der aktiven Fassung der JSONL, dem separaten Ereignisexport und den Darstellungswegen der Bühne II abgeglichen. Der geprüfte ZIP-Stand war `4b246b8f`. Der anschließende Zweigstand `f3e7d6c5` verschärfte nur einen Test.

## Was aus dem Spielstand folgt

Die Kopfzeile zählt nicht mit. Die 83 Nachrichten ab M0 enthalten 41 Spielereingaben und 68 nicht leere Ereignislisten. Alle 654 Einträge stimmen nach Nachrichtenindex, Reihenfolge und Inhalt überein. `foldChat` liefert keine Fehler. Tag 1 endet an der Schmiede in Ashbridge mit Stufe 10, Rang F, 212 Gold, 1 Rest-EP, 32 HP, 164 MP, 100 STA. Die Attribute in Reihenfolge STR, VIT, AGI, INT, PER, WIL sind 5, 10, 15, 32, 5 und 10.

| Zug | Gegenprobe und Konsequenz für die Darstellung |
|---|---|
| 5–10 | Das Brett entsteht beim Gildenbesuch. Registrierung −20 Gold und Wolfsannahme laufen lokal. Die Registrierung ist kein Stufenaufstieg. |
| 11–16 | Jagdreise, Suche und Angriff sind getrennt. M15 bucht genau eine Flame Lance aus dem Hinterhalt, 16 MP, 60 Schaden gegen 23 HP, 90 EP, Fell und drei Fänge. Eine laufende Begegnung fehlt im Endzustand. Die Animation braucht den Beleg des Zuges. |
| 17–24 | PULSE öffnet sich auf der Rückreise. M18 erreicht trotzdem die Halle. M19 bringt 30 Gold und 173 EP, M23 den Folgeauftrag. Ein offener Impuls allein beweist weder Abbruch noch Ankunft. |
| 25–33 | Tor und Eintritt sind zwei Reisen. Die erste Welle trifft auf MEDIUM die drei Scouts für 28, 26 und 32. Erst danach laufen sie heran. M31 trifft auf ENGAGED für 25, 29 und 31, zwei Gegenangriffe kosten 17 und 14 HP. M33 trifft nur noch zwei für je 28. Drei Wellen kosten zusammen 42 MP. Bei der letzten steht der dritte Gegner nicht mehr als Ziel zur Verfügung. |
| 37–47 | Nach Rast und zwei Wegen folgen drei Warriors. Zwei Wellen treffen jeweils drei. Alaric verliert 40 und danach 20 HP bis auf 11, der Basisangriff trifft zuletzt für 27 gegen 18 HP. |
| 49–60 | M55 enthält tatsächlich `stealth:true`. M57 hat keinen Hinterhaltsbonus. Der Chief schließt auf. Seine 173 HP fallen auf 87 und 0. Sein Gegentreffer kostet 27 HP. M59 bucht 1043 EP, Stufe 8, Abschluss der ersten Ebene, Trophäe und Axt. 25 Gold ist ein Richtwert für die Trophäe. |
| 63–67 | Gekoppelte Ausreise zur Gilde, dann lokale Abgabe für 90 Gold und 1125 EP. Stufen 9 und 10. Das Kommando der Verteilung ist `#assign VIT 3 AGI 5 INT 2`. |
| 69–82 | M73 und 79 sind Anfragen. M75 und 81 verkaufen für 49 und 5. Der Kontostand steigt von 158 auf 207 und 212. Der in M76 versuchte Nachtrag mit `phase:recount` scheitert an der Schema-Prüfung. Es gibt keinen zweiten Geldeingang. |

Die 15 verworfenen Vorschläge betreffen sieben Kampfpositionen, drei fehlende unmittelbare Angriffsbelege, zwei Dungeonwege, zwei Änderungen an nicht offenen Vorhaben und den Geldnachtrag. Sie führten hier zu keiner erkennbaren Blockade. Aus vier Siegen bei acht gefallenen Gegnern lässt sich keine allgemeine Balanceaussage ableiten.

## Wann die Bühne warten muss

26 Erzählungen benötigen laut gespeicherten Einzelwerten 729,510 s, die zugehörigen Weltabgleiche 528,260 s. Die Mediane liegen bei 24,952 und 17,979 s, die Maxima bei 94,957 s in M44 und 37,474 s in M56. Dazu kommen der Brettwert 47,558 s und vier positive Planzeiten von zusammen 54,790 s. `interp.ms` spiegelt jeweils denselben Planwert. Diese Messungen sind keine Stoppuhrzeit der Sitzung.

M12 hat zusammen 49,528 s, M18 48,445 s, M26 70,248 s, M28 61,323 s, M40 44,388 s, M42 48,546 s, M56 62,784 s und M64 50,265 s. Eine kurze Türblende allein füllt diese Lücken kaum. Die Reise darf beim Senden beginnen. Das neue Ortsbild braucht das bestätigte Ziel. Beim Kampf liegt das Resultat oft bereits vor der Erzählung vor. Es kann deshalb schon während der Erzählung laufen.

## Was erst Programm und Gegenprobe zeigen

- **Gilde.** M7, 9, 19, 23 und 65 ergaben auf frischen Kopien der Vorgänger jeweils wieder dieselben Ereignisse ohne Modellaufruf. Die Antworten M8, 10, 20, 24 und 66 sind lokale Gildentexte. M18 nimmt im Original auf den Wolf Bezug. M11 kennt die Schreiberin die Annahme. M69 sind beide Abgaben gemeinsame Geschichte. Vor Ankunft in M17 und 63 enthält der Kontext nur einen knappen Hinweis zur bereits bekannten Person.
- **Konkrete Erinnerungslücke.** Bei M25 und einer zusätzlichen, lokal aufgebauten Nachfrage nach M64 schneidet die 170-Zeichen-Grenze der Personenkarte die neue bezeugte Annahme ab. Die experimentelle Änderung priorisiert nur in diesem Fall am Schalter die aktive Annahme im bestehenden Wissensfeld. Die frühere Abgabe bleibt in der gemeinsamen Geschichte. Die übrigen Vergleichskontexte M11, 17, 63, 69 blieben bytegleich. Keine zusätzlichen Ereignisse. Eine neue natürliche Antwort wurde nicht bestellt.
- **Figuren.** Die Goblinrolle „Scout“ konnte in der bisherigen Gelenkansicht den menschlichen Fernkämpfer auswählen. Die tatsächlichen Scoutprofile zeigen Speer, Messer, Messer. Die Prosa ist stellenweise abweichend. Der Chief trägt eine Axt. Darstellung aus öffentlichen Merkmalen und beobachteter Ausrüstung ist hier verlässlicher als Rollenwörter. Die zutreffende Schreiberin in diesem Lauf garantiert keine eindeutige Anrede bei jeder späteren Figur.
- **Sprünge.** Der alte Ablauf wechselt zwischen gemaltem Ensemble, Auswahlkarten und eigener Ergebnisbühne. Die ursprüngliche ST-Probe mit M15 zeigt bei eingeklappter Lesespalte einen beschnittenen Wolf und stark wechselnde Positionen. Bei der Welle liefen die Teilstrahlen trotz eines gemeinsamen Wirkzeitpunkts optisch auseinander.
- **Bedienung.** Zwei Sekunden für das Verschwinden sind die subjektive Beobachtung. Die alten Zeitgeber lagen bei 5,1 und 9,2 Sekunden. Die zusätzliche Bestätigung der Punkte, doppelte Ziele unter den Werkzeugen, Aushänge außerhalb der Gilde, fehlende Rückkehr zur Bühne und der graue Atlas-Hover sind am alten Code bzw. im Host nachvollziehbar. Aus einem exportierten Kommando folgt keine Klickzahl. Persönliche Quelldateien der Kulissen waren kein Testmaterial.
- **Abgrenzung.** Die Ortshierarchie des Runs macht Markt, Laden und Schmiede zu benachbarten Orten. Eine feste Kontinentkarte mit definierten Vierteln und Händlern bleibt ein eigener Entwurf. Die bewährten gebuchten Gilden- und Handelswege samt Entwürfen bleiben maßgeblich.
