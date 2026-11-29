# Diskussion: Reise, Ort und Anwesenheit – „Engine bucht zuerst“ (29.11.2026)

Gesprächsprotokoll zwischen Nutzer und Claude nach der Umsetzung von .269. Zur unabhängigen Gegenprüfung durch GPT. Die Fragen des Nutzers sind sinngemäß wiedergegeben, die Antworten von Claude im Wortlaut leicht gekürzt. Das Protokoll enthält keine Entscheidung und keinen Implementierungsauftrag.

## 1. Lohnen sich weitere Einzelanalysen?

**Frage (Nutzer):** Sind mehr Analysen zu allen großen Themen einzeln sinnvoll? Wir haben viel analysiert, manche Punkte aber nie wegbekommen. Ab wann ist es zu viel, und ab wann sagt man, man bekommt es nicht besser hin?

**Antwort (Claude):** Weitere Einzelanalysen je Thema halte ich nicht für sinnvoll. Die wiederkehrenden Probleme sind längst gut verstanden:
- der Narrator folgt Hinweisen nicht;
- die Extraktion meldet falsche Formen;
- das PULSE-Gefühl stimmt nicht.

Klären lassen sie sich nur noch durch echte, kurze und billige Modellproben mit festem Abbruchkriterium. Tritt ein Punkt nach einem gezielten Patch und zwei bis drei solchen Proben weiter auf, sollte man ihn als Grenze des Modells akzeptieren und spielerisch abfedern, statt neu zu analysieren.

## 2. Der eigentliche Engpass: Reise, Ort und Anwesenheit

**Frage (Nutzer):** Es geht vor allem um Reise/Ort, Anwesenheit und das Erzeugen anwesender Dinge. NPC-Tiefe haben wir nie ganz ausgebaut, weil uns vor allem Reise- und Ortsfehler so oft aufhalten.

**Antwort (Claude):** Ich würde keine weitere Einzelanalyse machen, sondern einmal die Grundsatzfrage stellen. Fast alle Reise- und Ortsfehler haben dieselbe Ursache: Die Engine erfährt erst *nach* der Erzählung, wo Alaric ist und wer da ist. Sie muss das aus der Prosa zurücklesen und mit immer mehr Regeln absichern.

Die bisherigen Fälle:
- **User17:** Ortsidentität am Dungeonzugang.
- **User18:** lokale Annäherung statt Ortswechsel, Anwesende fehlen im Prompt.
- **User19:** NPCs der Gabelung am falschen `at` verloren, Standpunkt verworfen, Höhle als Mossback erzählt.

Jeder Patch schließt einen Einzelfall. Der nächste Fall entsteht an derselben Stelle, weil das Grundmodell gleich bleibt: erst erzählen, dann zurücklesen.

Vorschlag: eine Architekturentscheidung **„Engine bucht zuerst, Narrator beschreibt“**, nur für Reise, Ort und Anwesenheit.
- **Reiseziel und Ankunft:** Bei einer gewählten Bewegung legt die Engine vor der Narration fest, wohin Alaric kommt. Das ist ein bekannter Ort oder ein neuer Ort mit festem Namen und Elternort. Unterbrechen kann nur ein PULSE-Ereignis oder ein echter Kampf.
- **Neue Personen und Dinge:** Die Engine legt vorab Platzhalter an, etwa „ein Holzfäller, relevant“. Die Erzählung füllt sie nur aus und erfindet keine Orte oder Verbindungen frei hinzu.
- **Weniger Arbeit für die Extraktion:** Sie meldet nur noch Abweichungen und Details, keine Ankünfte und keine Ortsstruktur mehr.

Angehen würde ich das als Prototyp auf einer Kopie, gemessen an den archivierten Fehlstellen aus User17, User18 und User19 sowie einer kurzen echten Modellprobe. Vorher wird eine Abbruchregel festgelegt: Verschwinden die Fehlerklassen nicht deutlich, bleibt das jetzige Modell, und die Fehler werden spielerisch abgefedert. Danach wäre wieder Luft für NPC-Tiefe.

## 3. Grenze bei frei erfundener Welt

**Frage (Nutzer):** Das ist sinnvoll, wenn wir alle Orte und die Welt hartcoden. Wir haben aber nur bestimmte Orte vorgegeben, den Rest soll der Narrator erfinden. Stößt die Lösung da nicht an Grenzen?

**Antwort (Claude):** An eine Grenze stößt sie, aber nicht dort, wo man zuerst denkt. Die Welt muss nicht hartcodiert werden. Es reicht, die Rollen zu trennen: Der Narrator erfindet weiter den Inhalt, die Engine bestimmt nur die Struktur.

**Was der Narrator weiter frei erfindet:** Namen, Aussehen, Stimmung, Personen, Spuren, Höhlen, Nebenhandlungen.

**Was die Engine festlegt:** wo im Ortsbaum etwas hängt und wie Orte verbunden sind. Dafür genügen wenige feste Regeln:
- Folgt Alaric einer Spur oder geht in etwas hinein, entsteht ein neuer Unterort des aktuellen Orts. Den Namen liefert der Spieler oder die Erzählung, nicht die Extraktion als freie Ortsstruktur.
- Eine neue Person ist immer am aktuellen Ort anwesend. Ein freies `at` gibt es nicht; genau dieses Feld hat in User19 den Holzfäller gekostet.
- Eine Verbindung zu einem bekannten Ort, etwa zu Mossback, existiert nur, wenn die Engine sie kennt. Erfundene Wege führen ins Unbekannte, und das hört der Narrator vorher, nicht hinterher.
- Ein Ortswechsel passiert nur durch eine vorab gebuchte Bewegung. Die Extraktion meldet nur noch Unterbrechungen, keine Ankünfte.

**Die echte Grenze** ist Neues, das die Erzählung unterwegs nur zeigt, etwa „in der Ferne ein Höhleneingang“. Das muss weiter zurückgelesen werden. Es wäre aber nur noch „hier gibt es X“, nicht mehr „Alaric ist jetzt bei X“. Diese Art Fehler ist viel harmloser, weil sie Ort und Anwesende nicht verschiebt.

## 4. Analogie zum Dungeon und Aufbau neuer Städte

**Frage (Nutzer):** Also wie beim Dungeon, wo der Narrator erzählt, wie es aussieht und was drinnen ist, aber die Räume und ihr linearer Weg als Regel gegeben sind? Und neue Städte: eine einfache Regel für den Stadtaufbau, etwa Eingang mit Mauer und fünf Distrikte wie Markt, Nobel, Gilde, fest vorgegeben, und welche Distrikte das sind und wie sie aussehen, erfindet der Narrator frei? Oder missverstehe ich den Ansatz?

**Antwort (Claude):** Ja, das Prinzip ist dasselbe wie beim Dungeon. Bei Städten würde ich aber nicht alles vorab anlegen, sondern ein kleines Grundgerüst vorgeben und den Rest nach festen Einhängeregeln erst dann entstehen lassen, wenn Alaric dorthin geht.

**Städte:**
- **Grundgerüst beim ersten Betreten, abhängig von der Siedlungsgröße** (die Größe gibt es in der Engine schon):
  - Dorf: Dorfplatz plus ein bis zwei Stellen.
  - Kleinstadt: Tor, Markt, Gilde und zwei bis drei Viertel.
  - Stadt: mehrere Tore und vier bis sechs Viertel.
- **Welche Viertel es gibt,** wählt die Engine aus einer Liste passender Arten wie Markt, Hafen, Handwerk, Tempel, Arme oder Nobel. Namen, Aussehen und Bewohner erfindet der Narrator. Ein festes „immer fünf Viertel mit Nobelviertel“ würde ich vermeiden, denn ein Dorf hat kein Nobelviertel.
- **Darunter entsteht alles bei Bedarf,** mit fester Regel: ein Gebäude unter einem Viertel, ein Raum unter einem Gebäude. Betritt Alaric „die Taverne am Markt“, legt die Engine sie als Unterort des Markts an, und der Narrator beschreibt sie.

**Wildnis und Wege** (betrifft User19 direkt):
- Eine Reise zwischen zwei bekannten Orten ist ein Weg.
- Haltepunkte wie die Gabelung hängen an diesem Weg.
- Einer Spur zu folgen erzeugt einen Unterort des Haltepunkts, so wie Höhle und Treppe in User19.
- Verbindungen zu bekannten Orten gibt es nur, wenn die Engine sie kennt.

**Der Unterschied zum Dungeon:** Dort ist der Weg linear und vorab festgelegt, weil er Spielmechanik ist. In der offenen Welt legt die Engine nur fest, *wo* etwas Neues hängen darf, nicht *was* es ist. Die Welt bleibt frei erfindbar, aber Orte können nicht mehr falsch verschachtelt, verwechselt oder mit fremden Orten verbunden werden.

Nächster Schritt, falls die Richtung gewünscht ist: eine kurze Entwurfsvorlage mit diesen Regeln und Größenstufen, bevor etwas gebaut wird.

## Bitte an GPT zur Gegenprüfung

1. **Grundannahme:** Ist die These belegt, dass die wiederkehrenden Reise-, Orts- und Anwesenheitsfehler (User17–19) überwiegend aus dem Muster „erst erzählen, dann zurücklesen“ entstehen? Gibt es Gegenbeispiele in den Archiven?
2. **Bestand:** Welche Teile existieren schon? Bekannt sind: gebuchte GO-Ziele, `place.created` mit Elternort, Dungeon-Abschnitte, Siedlungsgröße, `scene.approaching` und ab .269 `approaching_at`. Was davon trägt ein Modell „Engine bucht zuerst“, und was widerspricht ihm?
3. **Risiken:** Wo würde der Ansatz Spielerfreiheit oder Erzählqualität einschränken? Etwa spontane Szenenwechsel durch NPCs, erzwungene Ortswechsel, Verfolgungen, Gruppen ohne Namen, Narration, die vom gebuchten Ziel abweicht.
4. **Städte:** Ist ein größenabhängiges Grundgerüst mit Viertelarten sinnvoll, oder reichen die Einhängeregeln allein, mit Struktur erst bei Bedarf?
5. **Prototyp und Abbruchregel:** Welche archivierten Fehlstellen und welche kurze echte Modellprobe würden die Entscheidung tragen, und ab welchem Ergebnis sollte man beim jetzigen Modell bleiben?
