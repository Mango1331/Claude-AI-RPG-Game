# Arbeitsnotizen R1–R8

[← Übersicht](../README.md)

Die acht Teilanalysen, auf die sich die Kapitel 01–07 mit „R1“ … „R8“ beziehen. Sie entstanden **vor** dem Prototyp und vor der adversarialen Prüfung und sind unverändert veröffentlicht, damit jede Zeilenangabe des Berichts nachprüfbar bleibt. Teils deutsch, teils englisch.

| Notiz | Gegenstand |
|---|---|
| [R1-pipeline.md](R1-pipeline.md) | Zugpipeline und Host-Koordination für Kampfzüge (.302) |
| [R2-engine.md](R2-engine.md) | deterministische Kampf-Engine, Zeiten, Erweiterbarkeit |
| [R3-extract-world.md](R3-extract-world.md) | Extraktion (X) und Weltgedächtnis rund um den Kampf |
| [R4-narrator-context.md](R4-narrator-context.md) | was der Erzähler in Kampfzügen bekommt; wie Kämpfe später erinnert werden |
| [R5-stage.md](R5-stage.md) | Spielbühne und Kampf-UI |
| [R6-research.md](R6-research.md) | frühere Forschung, Nutzertests und Entscheidungen zum Kampf |
| [R7-measure.md](R7-measure.md) | erste Offline-Messung der Kampfzüge im Archiv |
| [R8-classic.md](R8-classic.md) | externe Referenz: klassische und moderne RPG-Kampfsysteme, KI-Rollenspiel-Hybride |

**Maßgeblich sind die Kapitel des Berichts.** Wo eine Notiz und ein Kapitel voneinander abweichen, gilt das Kapitel. Bekannte Abweichungen aus der Prüfung ([08](../08_PRUEFUNG.md)):

| Notiz, Stelle | Aussage der Notiz | Stand |
|---|---|---|
| R7 (Varianten, Kopfzahlen) | Zahlen der ersten Messrunde über 95 Kampfzüge (ohne `pilot.gz`, mit zwei Story-Zügen, die einen Kampf eröffneten); Varianten A1–B3 als Situationslisten, nicht der Regie-Code | überholt durch [03](../03_MESSUNGEN.md) (Replay v3 über 93 Kampfeingaben, M1, Z-C4); dort z. B. Median N + X 6,1 s statt 7,7 s (II-B), 17/17 und 67/76 statt 18/18 und 67/77 reproduziert, 50–65 % statt 49–61 % ohne X-Beitrag |
| R7 §Fixture-Zeiten | Median 37,9 s je Kampfzug | über die 76 Fixture-Kampfeingaben 37,3 s, ohne die von u28 (keine Erzählerzeit aufgezeichnet) 41,3 s; R7 selbst ohne u28: 41,8 s (M3, Z-N3) |
| R7 Ergebnis 2, l.193 | Runden in der Kampfmitte ohne Spielertext „praktisch immer ertraglos“ | 4 von 14 mit akzeptiertem Beitrag, 2 mit Weltwert (M5) |
| R7 l.71 | 12 HUD-Züge mit eigenem Text im Kampf | 11 im Kampf; der zwölfte (u29 #21) ist eine Story-Aktion, deren Antwort den Kampf eröffnete (M13) |
| R7 (Verwerfungen) | 17 verworfene Deltas als Erfindungen des Erzählers | Zahl stimmt; mindestens 5 sind Überlesungen des Extraktors (M4) |
| R6 l.330 | `object.marked` an Kampfenden als Beitrag von X | es ist das Gildensiegel „READY“, gebucht von der Engine am Antwortende (`slipMarks`), nicht von X (M18) |
| R6 §4 (C2-F3 C) | deterministische Kapitulation aus Moral/HP unter „explicitly rejected“ | C2-F3 wurde bewusst beibehalten (Problemliste l.465); die deterministische Variante wurde nicht empfohlen, nicht abgelehnt (C11) |

Pfade der Form `/tmp/claude-0/…/scratchpad/analysis/…` bezeichnen den Arbeitsordner dieser Forschungssitzung. Die für einen Nachlauf nötigen Skripte liegen in [werkzeuge/](../werkzeuge/README.md), die Ergebnisse in [daten/](../daten/README.md).
