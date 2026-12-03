# User24 · Spielerfeedback und Einordnung

Das [Original](originals/feedback.txt) hält die Eindrücke während des Spielens fest. Die Einordnung unten stammt vom Reviewer. Die technischen Belege stehen im [Runreview](REVIEW.md).

| Rückmeldung des Spielers | Abgleich mit dem Run | Einordnung |
|---|---|---|
| Gilde, Questannahme und Dungeon funktionieren mit den Buttons inzwischen oft. Der Dungeon wirkte mechanisch in Ordnung, aber selbst für einen Anfänger auffällig leer und leicht. Hat .281 das schon geändert? Spielen Seed und Zyklus eine Rolle? | Zwei Questabschlüsse samt Belohnung gelangen. Im ersten Zyklus waren fünf Gegner vorgesehen. Eine autonome Gruppe räumte das Käferpaar vor Alarics Eintritt. Er selbst hatte zwei Kämpfe mit zusammen vier Kampfaktionen. Die Königin lag mit Stufe 5 am unteren Ende ihrer Spanne. .281 bearbeitete den Instanz- und Dungeonlebenszyklus. Die stärkeren Etagen der oberen F-Bandhälfte waren zurückgestellt. | Wiederkehrender Designbefund. Bei der Kalibrierung eigens festhalten, wie viel interessante Spielzeit Solo-Einsteigern nach NPC-Vorarbeit bleibt. Register QUEST-04 und angrenzend PROG-11. |
| Im Handel ließ sich bei bepreisten Angeboten „Kaufen“ nicht aktivieren. „Verhandeln“ war sichtbar und wurde vom Spieler nicht ausprobiert. | Der konkrete Klickzeitpunkt ist nicht überliefert. Bei den zwei Badangeboten im letzten passenden Zustand reproduziert das echte Panel das geschilderte Verhalten. Preis und Geld waren vorhanden, beide Positionen hatten kein Mengenfeld. Per Freitext wurde das gewählte Bad korrekt bezahlt. | Bestätigtes Bedienproblem. Der Nutzer hat damit keine allgemeine Freigabe erteilt, Dienstleistungen unabhängig von ihren Bedingungen im HUD zu kaufen. |
| Überlegung für mehr Platz im Reise-HUD: oben nur übergeordnete Ziele zeigen, per Klick die bekannten Orte darin wie beim Dungeon öffnen. | Konkreter Nutzungsvorschlag zur bekannten Reisekarte UI-I1. Im Endzustand dieses Runs ist der gemeldete Laden bereits eine eigene auswählbare Reiseoption. | Als Nutzeridee zu UI-I1 im Register erfasst. Ob und wie die hierarchische Ansicht umgesetzt wird, bleibt offen. |
| Der Reisefehler kommt gefühlt seit vielen Versionen wieder. | Im Schlusszug sind der gewollte Ausgang und der ungewollt vorweggenommene Eintritt in einen Händlerraum getrennt nachweisbar. Der Speicherort bleibt das Bad. | Wiederkehrendes Symptom im menschlichen Freitextspiel. Der aktuelle Beleg trägt keine Aussage über dieselbe Codeursache in allen früheren Builds. |

Keiner dieser Punkte enthält eine neue Kanonentscheidung. Über Patchumfang und Dungeonbalance entscheidet der Nutzer nach dem unabhängigen Gegenreview.

<a name="haendlerwahl"></a>

## Klarstellung des Spielers nach dem Gegenreview · 03.12.2026

> Händlerwahl ist gar nicht so wichtig. also im bestenfall sagt mir der narrator was es alles gibt an läden und ich entscheide aber wenn es mich in einen reinschickt ist okay so wie ich es geschrieben hatte

Das bezieht sich auf M61/M62: Alaric verlässt das Bad und sucht einen Laden, um seine Beute zu verkaufen. Bevorzugt beschreibt der Narrator mehrere passende Geschäfte und lässt dem Spieler die Wahl. Bei dieser offenen Formulierung ist auch ein flüssiger Übergang in einen passenden Laden ausdrücklich akzeptiert. Eine weitere Eingabe allein zur Händlerwahl ist entbehrlich.

**Folge für die Bewertung:** In M62 steht Alaric im Text bereits drinnen und spricht mit dem Händler. Diese Fortsetzung ist nach der Klarstellung zulässig. Der bestätigte Fehler liegt darin, dass der Spielstand im Bad bleibt. Beschreibt die Erzählung nur den Weg hinaus und die sichtbaren Läden, ist entsprechend der Außenstandort maßgeblich. Eine ausdrücklich engere Spielereingabe wie „Ich bleibe hier und frage nach dem Weg“ behält ihre Bedeutung. Die Händlersuche allein schließt keinen Verkauf ab. Die frühere Reviewer-Forderung nach einer zwingend separaten Ladenwahl ist damit für diesen Fall überholt. Register **ENT-400**, zugeordnet zu **WELT-09**.

<a id="weggrenze"></a>

## Spielerentscheidung nach dem Fixreview · Weggrenze beobachten (ENT-401)

Der Spieler möchte die ausdrücklich begrenzte Wegstrecke bei der lokalen Händlersuche zunächst im natürlichen Spiel beobachten. Wenn er nur bis in den Distrikt oder auf die Straße will, hält er eine Präzisierung gegenüber dem Narrator für praktikabel. Gelegentlich einen weiteren Zug dafür zu verwenden, ist für ihn akzeptabel. Diese Einschätzung bezieht sich auf das Spielgefühl mit den verwendeten günstigeren Modellen. Der kontrollierte Gegenversuch belegt die mögliche Ortsbuchung, ihre Häufigkeit im persönlichen Spiel ist offen. Die frühere Entscheidung zur offenen Händlerwahl gilt weiter. [Gegenprobe im Fixreview](GPT_DIFFREVIEW_FIXPATCH.md)
