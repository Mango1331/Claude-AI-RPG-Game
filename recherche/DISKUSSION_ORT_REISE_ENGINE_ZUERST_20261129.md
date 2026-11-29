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

---

## GPT-Gegenprüfung (29.11.2026, Zusammenfassung)

GPT hat das Protokoll gegen User17–19 und den Produktcode auf .269 geprüft (`commands.js`, `movement.js`, `sections.js`, `place_book.js`, `settlement.js`). Ergebnis: **GO für einen begrenzten Architekturentwurf, noch kein GO für die Implementierung.** Die Kernpunkte:

1. **Grundannahme nur teilweise belegt.** Sie trifft eine wesentliche Fehlerklasse:
   - Dungeonzugang User17, Mühltor User18, Holzfäller User19, Höhle als Mossback User19.
   - Nicht erfasst sind fehlende NPCs durch das Kontextbudget und Widersprüche des Narrators zu Fakten (Auszahlung, Munition).
   - Gegenbeispiel: In der .264-Serie hat der Planner bei einer Rückkehr gar keinen GO gebucht.
2. **Vieles existiert schon:** Planner-Ziele, Ortsbuch, Ortsbaum, Verbindungen, Dungeon-Abschnitte, PULSE vor der Narration, Siedlungsgrößen, Party und `approaching_at`. `movement.js` legt fest, welche Ankünfte zulässig sind, bucht die Ankunft aber nicht selbst.
3. **Vier Fälle statt automatischer Ankunft:**
   - eindeutige Bewegung zu einem bekannten Ort: Die Engine bucht.
   - neuer, eindeutig gewählter Ort: Die Engine bestimmt Identität und Einordnung.
   - Suche nach Unbekanntem: Das Ergebnis bleibt offen.
   - unklare Zustimmung, Hindernis oder Voraussetzung: Die Weltreaktion entscheidet.
   Unterbrechen dürfen auch etablierte Hindernisse, Tore, Begleiter und verweigerte Einladungen, nicht nur PULSE oder Kampf.
4. **Ortsbaum und Wegenetz trennen:** Der Elternort sagt, *wo* etwas liegt; eine Verbindung sagt, *wie* man hinkommt.
5. **Städte:** Siedlungsgröße als Rahmen ohne feste Viertelzahl. Viertel entstehen bei Bedarf und passend zur Geografie, auf Basis von `settlement.js`. Ein Stadtgenerator ist ein späteres, eigenes Paket.
6. **Anwesenheit in drei Klassen:**
   - etablierte Personen: Die Engine kennt Ort und Anwesenheit.
   - neue relevante Personen: Der Narrator erfindet sie, sie gehören fest zur aktuellen Szene.
   - Hintergrund: reine Atmosphäre.
   Vorab-Platzhalter nur dort, wo es Slots gibt (Dungeon). Ein PULSE-Treffen reserviert nur die Begegnung.
7. **Risiken:** ungewählte Bewegung, Folgen ohne Zustimmung, Tür oder Gebühr übergangen, Verfolgungen, Mehrkosten durch Modellaufrufe und eine zweite Ortsarchitektur neben .190.
8. **Prototyp:** zehn Prüffälle (User17, User18, User19, Rückkehr, neues Geschäft, erfolglose Suche, Einladung ohne Zustimmung, Zugang, Party, Speicherung). Danach zwei kurze natürliche Läufe .269 gegen Prototyp, Kosten gesondert freigeben. Abbruch, wenn sich die Probleme nur vom Extractor in den Planner verschieben.

Vorgeschlagene Grundregel: *Die Engine bestimmt, wo Alaric ist, welche räumlichen Verbindungen bestehen und welcher Szene Personen und Dinge angehören. Der Narrator bestimmt, wie diese Welt aussieht, wer in ihr lebt und was innerhalb ihrer Grenzen geschieht.* .269 bleibt als Besitzstand erhalten; PULSE, Kampf, Wirtschaft, Skills und Progression bleiben außerhalb des Experiments.

## Claude-Bewertung der GPT-Gegenprüfung

**Geprüft und bestätigt:**
- **`movement.js`:** Der Kopfkommentar sagt wörtlich, der Bewegungsnachweis besage nie, dass Alaric ankommt („an arrival is a confirmed report“).
- **Gegenbeispiel aus der .264-Abnahme** (Lauf „Shrine“): Der Narrator erzählt die Rückkehr zum Eingang, der Planner hat keinen GO gebucht. Die Einschränkung der Grundannahme ist berechtigt.
- **Siedlungsgröße:** `settlement.js` kennt Dorf, Stadt und Großstadt (`settlementSize`) und passende Gewerbe.

**Übernehmen würde ich:**
- **Die vier Fälle und die erweiterten Unterbrechungsgründe.** Meine Formulierung „nur PULSE oder Kampf“ war zu eng.
- **Die Trennung von Ortsbaum und Wegenetz.** Sie erklärt auch User19: Die Höhle liegt *unter* der Gabelung, hat aber *keine* Verbindung nach Mossback.
- **Keine Vorab-Platzhalter für gewöhnliche Begegnungen.** Neue Personen gehören fest zur aktuellen Szene; das hat .269 mit der Normalisierung von `person.new.at` schon teilweise vorweggenommen. Meinen Platzhaltervorschlag ziehe ich außerhalb von Dungeon-Slots und PULSE-Reservierungen zurück.
- **Städte ohne feste Viertelzahl**, die Weiterverwendung von `settlement.js` und die Prototyp-Prüfliste.
- **Keine zweite Ortsarchitektur** neben .190.

**Ergänzen würde ich:**

1. **Das ist eine Kanonfrage, nicht nur eine Architekturfrage.** Der Design-Kanon (`02_DESIGN_KANON.md` §2) legt fest: *„Nur autorisierte, bestätigte und chronologisch gültige `arrive`-Deltas bewegen den PC.“* „Engine bucht zuerst“ kehrt genau diese Regel um. Vor jedem Entwurf sollte der Nutzer ausdrücklich entscheiden, ob die Ankunft künftig der Standard ist und eine Abweichung begründet werden muss.
2. **Den Planner zuerst offline messen.** Bucht die Engine aus dem GO, wird die Einordnung des Planners zur kritischen Stelle: lokale Annäherung statt Ortswechsel (User18), fehlender GO (.264), Abstecher (User19). Der Engpass würde sich vom Extractor zum Planner verschieben. Die Archive enthalten Hunderte gespeicherter Planner-Antworten mit der zugehörigen Narration. Eine kostenlose Offline-Auswertung („Welche Bewegungsart hat der Planner gewählt, und was hat die Narration tatsächlich getan?“) zeigt vor jedem Prototyp, wie oft der Planner danebenliegt. Liegt er häufig falsch, verschiebt der Ansatz die Probleme nur, und genau das will GPTs Abbruchregel verhindern.
3. **Ankunft als Standard mit begründeter Abweichung.** Zwischen „Engine bucht immer“ und „Ankunft nur durch Bericht“ liegt ein dritter Weg, der GPTs vier Fälle abdeckt:
   - Bei eindeutiger Bewegung zu einem bekannten oder eindeutig gewählten Ort ist die Ankunft gebucht und steht dem Narrator als Tatsache vor.
   - Die Extraktion meldet nur noch eine *Abweichung* mit benannter Ursache, etwa Tor zu, Begleiter weigert sich, Überfall oder Umkehr. Die Engine prüft diese Ursache wie heute.
   - Damit verschiebt sich die Beweislast: Bisher musste die Ankunft belegt werden, künftig die Nicht-Ankunft.
4. **Kosten und Prompt.** Ein Planner-Aufruf ist schon heute in jedem Zug. Die Extraktion würde bei Bewegung kleiner, weil Ankunft, Ort und Ortsstruktur wegfallen. Ein zusätzlicher Aufruf ist nicht nötig. Das gehört als Messgröße in den Prototyp.
5. **Kontext und Faktentreue des Narrators** (fehlende NPCs, falsche Beträge, Munition) bleiben getrennte Themen. Sie sollten nicht in dieses Experiment wandern; sonst wird es zu groß.

**Konsolidierter nächster Schritt** (nur mit Nutzerfreigabe):

| Schritt | Inhalt | Kosten |
|---|---|---|
| 0 | Kanonentscheidung: Ankunft als Standard mit begründeter Abweichung, ja oder nein | keine |
| 1 | Offline-Messung der Bewegungseinordnung des Planners über die archivierten Runs (User08–19, Modellserien): Treffer, lokale statt echte Bewegung, fehlender GO, Abstecher | keine Modellaufrufe |
| 2 | Kurzer Fachentwurf auf Basis von .190/.269: vier Bewegungsfälle, Ortsbaum und Wegenetz, Szenenzugehörigkeit neuer Personen und Dinge, Abweichungsmeldung der Extraktion | keine |
| 3 | Prototyp auf einer Kopie, GPTs zehn Prüffälle plus die archivierten Fehlstellen | keine Modellaufrufe |
| 4 | Zwei kurze natürliche Läufe .269 gegen Prototyp | gesonderte Freigabe |

**Abbruch:** Zeigt Schritt 1, dass der Planner Bewegungen häufig falsch einordnet, würde ich vor Schritt 2 zuerst die Planner-Einordnung verbessern oder das Experiment beenden. Danach gelten GPTs Kriterien.

## Phase 1: Offline-Messung (29.11.2026)

Schritt 1 ist ausgeführt: [Planner und räumliche Autorität – Auswertung und Entscheidungsvorlage](AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md) mit [Skripten](phase1_planner/README.md).

- **Planner:** 92,9 % richtig im aktuellen Band, falsch positiv 1 von 82.
- **Nachträgliche Ankunftsverluste:** seit .241 null.
- **Szenenzuordnung:** größter Restfehler; 6 der 14 Ablehnungen sind durch die Engine bestimmbar (nach der AP1-Präzisierung, zuerst hieß es 8).

Empfehlung: kein Prototyp für B; vorerst kein vollständiger C-Prototyp und keine Kanonänderung. Stattdessen begrenzte Grundlagenarbeit G1–G3 mit festen Abbruchkriterien. Die Entscheidung treffen Nutzer, GPT und Claude gemeinsam.

## Abschluss: G2/G3 (29.11.2026)

Fachentscheidung des Nutzers: Architektur A bleibt; keine Vorabbuchung, keine Kanonänderung; G1 zurückgestellt.

Die [G2/G3-Entscheidungsvorlage](AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md) zeigt:
- Halteidentität bei offenem PULSE und Szenenzuordnung vor dem `arrive` sind als kleiner Patch ohne Sonderregeln machbar (+38/−8 Zeilen).
- 6 von 6 bestimmbaren Zielpersonen werden übernommen; die zwei Wächterfälle bleiben zu Recht verworfen.
- Keine unbegründete Regression.

Empfehlung: Umsetzung als .270 nach Nutzerfreigabe; danach endet die Architekturuntersuchung.

## Untersuchung abgeschlossen (29.11.2026)

G2/G3 ist als .270 umgesetzt: [Abnahme .270](AVERETH_270_G2G3_SZENENAUTORITAET_ABNAHME.md).

| Ergebnis | Stand |
|---|---|
| Architektur A und Design-Kanon | bleiben |
| Vorabbuchung von Reisen | keine |
| Ankunftsregel | nicht umgekehrt |
| G1 (Planner) | zurückgestellt |

Weitere allgemeine Forschungsrunden zu diesem Thema sind nicht vorgesehen. Beobachtet wird im normalen Spieltest.

