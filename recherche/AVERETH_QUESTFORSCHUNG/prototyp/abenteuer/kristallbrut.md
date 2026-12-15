# Kristallbrut am Moult Shelf

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Glassmere | Singing Banks (Gefahr 3), Moult Shelf („Brut der Kristallkäfer“) → The Low Window („Blick in die Kristallader“, The Waterglass) | L4 · standard | Umgesiedelt 150 G · Ausgedünnt 120 G · Brutstein allein 75 G · 600 XP (Teil 300) | 4 Tage | gewöhnlich |

**Aushang.** *Am Moult Shelf über den Singing Banks hat eine Kristallkäferbrut die Abraumhalde der Pächter besetzt. Die
Pächter wollen sie weg. Even Edge will sie lebend, denn Kristallkäfer brauchen wachsenden Kristall, und die Ader hinter der
Low Window verödet ohne Brut. Bezahlt wird beides: vier erlegte Käfer oder der Brutstein heil an der Low Window. Die Blue
Academy bittet um Letzteres. — Even Edge, Ankauf von Rohkristall, Glassmere*

## Worum es geht

Die Spring Hills gehören der Akademie, und die Akademie vergibt Schürftage nach Quellhöhe. Die Pächter am Moult Shelf haben
ihre Tage bezahlt und kommen nicht an den Abraum, weil eine Kristallkäferbrut auf der Halde sitzt. Even Edge, der
Rohkristallankauf am See, will die Brut lebend an der Ader hinter der Low Window: Ohne Käfer wächst dort kein Kristall
nach. Zwei Seiten, zwei Löhne, beide ehrlich. Das Abenteuer hat keine Fassungen; die Entscheidung liegt beim Spieler und
hat Folgen am Brett.

## So spielt es sich

1. Alaric nimmt den Aushang an und reist über den Passweg nach The Waterglass und den Bruchpfad hinunter zum Moult Shelf.
2. Bei der Ankunft setzt die Engine den **Brutstein** auf die Bühne: einen kopfgroßen, warmen Kristallklumpen voller Gelege.
   Auf der Karte erscheinen die verdeckten Ziele: vier Käfer erlegen, den Stein aufnehmen, ihn an die Low Window tragen und
   dort einsetzen. Über den Hang kriechen wilde Kristallkäfer (gewöhnliche Begegnungen der Engine).
3. „Ich hebe den Brutstein auf.“ → Der Stein liegt in Alarics Händen. Im selben Zug bringt die Engine zwei **Brutwächter**
   auf die Bühne, die sich ihm am Shelf in den Weg stellen. Er kämpft oder schüttelt sie ab; sie zählen nie zur Jagd, auch
   wenn er sie erschlägt.
4. Alaric trägt den Stein über den Bruchpfad nach The Waterglass. Die Ankunft an der Low Window rastet nur ein, wenn er
   den Stein **zum Zeitpunkt der Ankunft** in der Hand hat.
5. „Ich setze den Stein in die Ader.“ → Der Stein liegt an der Low Window. Abgabe in Glassmere: „Brut umgesiedelt“,
   150 G und 600 XP.

## Andere Lösungen

- **Ausdünnen:** vier Kristallkäfer der Singing Banks (Stufe 4 oder mehr) erlegen, nach der Annahme, jeder zählt nur für
  einen Vertrag. 120 G. Die Pächter bekommen ihre Halde zurück.
- **Fliehen statt Kämpfen:** Beim Umsiedeln muss kein Käfer sterben; die Brutwächter dürfen am Shelf abgeschüttelt werden.
- **Teilstufe:** Wer nur den Stein nach Glassmere bringt und ausdrücklich die Teilstufe abgibt, bekommt 75 G und 300 XP.
  Der Stein geht an die Gilde; die Brut ist verloren.

**Folgen am Brett.** Nach „umgesiedelt“ kann in Glassmere die seltene **Singnacht der Ader** aushängen: Die Ader wächst
wieder und beginnt zu singen. Nach „ausgedünnt“ hängt **Der Pegel von Spill House** aus: Auf der frei gewordenen Halde wird
wieder geschürft, und an den Singing Banks hat bald jeder einen Verdacht, wohin das Wasser verschwindet.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Alaric kauft am Seven-Colours-Markt einen „Brutstein“ und trägt ihn zur Low Window | Bindet nicht: nur `q.kristallbrut.brutstein` zählt. Die Ankunft rastet nicht ein. |
| Der echte Stein geht an Even Edge und wird zurückgekauft | Gleiche ID, er bindet wieder (ENT-440); die Karte zeigt solange „liegt bei Even Edge“. |
| Der Erzähler lässt „ein Dutzend Käfer“ sterben oder erfindet einen Riesenkäfer | Behauptung ohne Mechanik; erzählte Wesen zählen nie zur Population. |
| Der Erzähler lässt Alaric mit dem Stein an der Low Window ankommen | Zählt nicht (Kern v2.2 R18): Eine erzählte Reise ist nur Anzeige; nur die Reise als Befehl mit dem Stein in der Hand rastet ein. |
| Alaric erschlägt die beiden Brutwächter | Sie tragen reservierte IDs und zählen nicht zu den vier Käfern. Sie stehen am Shelf (Ort ihres Auftritts, R19); ein Kampf gegen sie von anderswo wird abgelehnt (`nicht_vor_ort`). |
| Käfer vor der Annahme erlegt, oder zu junge Käfer (unter Stufe 4) | Zählen nicht (2/4, 0/4 auf der Karte). |
| Der Stein geht endgültig verloren | „Umgesiedelt“ ist verbaut, „ausgedünnt“ bleibt offen. |
| Stein vom Shelf aus „eingesetzt“, dann ohne Stein angekommen | Das Einsetzen wird abgelehnt (`nicht_in_der_hand`); eine Ankunft ohne Stein zählt nicht. Erst den Stein holen, mit ihm ankommen, dann einsetzen. |
| Mit dem Stein an der Low Window gewesen, in Glassmere „an die Ader gegeben“ | Abgelehnt (`nicht_vor_ort`): Einsetzen geht nur an der Ader selbst. „Umgesiedelt“ zahlt nicht. |
| Den Stein am Shelf gesehen und in Glassmere „aufgehoben“ | Abgelehnt (`nicht_vor_ort`, R20): Was am Shelf liegt, nimmt nur, wer dort steht. Keine Wächter in der Stadt, keine Teilstufe. |
| Am Schalter „den Brutstein abgeben“, der noch am Shelf liegt | Abgelehnt (`nicht_in_der_hand`, R20): An den Schalter geht nur, was Alaric in der Hand hat, und nur in einer Halle (`keine_halle` am Shelf). Aus der Hand abgelegt zählt der Stein ab dem Aufnehmen (R28). |
| Auftrag aufgegeben, neu ausgehängt und wieder angenommen, der Stein liegt schon am Schalter oder in der Hand | Nichts aus dem alten Lauf zählt (die Schritte sind bis zum neuen Shelf-Besuch verdeckt). Der neue Auftritt am Shelf legt den Stein zurück auf die Halde (R27), die Wächter entstehen nicht doppelt; die Teilstufe zahlt einmal. Über einem laufenden Vertrag gibt es keinen Neuaushang (`schon_ausgehaengt`, R31). |
| Ein Käfer flieht vor Alaric und fällt später doch durch ihn | **Offen im Kern** (siehe unten): Er zählt nicht zur Jagd. |
| Eine Rahmenjagd der Gilde hat dieselben vier Käfer schon bezahlt | Sie zählen hier nicht noch einmal; Karte und Schalter sagen dasselbe (OFFEN, `nicht_bereit`). |
| Swipe nach dem Auftritt, Reload | Der Stein bleibt, wo die Engine ihn hingelegt hat. |
| Edit der Reise vor der Ankunft am Shelf | Der Stein verschwindet; beim nächsten Erreichen entsteht dieselbe ID. |
| Abgabe am Shelf, doppelte Abgabe | `keine_halle` bzw. genau eine Auszahlung. |
| Niemand nimmt den Aushang | Die Pächter schütten weiter unten eine neue Halde auf und lassen die Brut in Ruhe. |

## Was es mechanisch braucht

ORT (Moult Shelf; Low Window mit dem Stein in der Hand, beides nur als Engine-Reise), AUSGANG als Population (vier `arthropod`
in den Singing Banks, Mindeststufe 4), SACHE (Stein aufnehmen; Stein an die Low Window). Bühne zweimal: der Stein bei der
Ankunft, die Brutwächter beim Aufnehmen, beide am Shelf (Engine-Ort, Kern v2.2 R19). Aufnehmen, Ablegen und die Übergabe am
Schalter gehen nur vor Ort und aus der Hand (R20); der Stein rastet ab dem Aufnehmen ein, die Übergabe an die Gilde verschiebt
das nicht (R28). Neu für die Produkt-Engine: eine ortsgebundene Jagdpopulation (die 3C-Familie der Singing Banks ist
Wasserschatten, Kristallkäfer sind Leitfauna der Lakelands), Wächter beim Aufnehmen einer Ankersache, „Ding am Ort einsetzen“
mit Anwesenheitsprüfung. Echte Verfolger, die mit dem Stein mitreisen, kann die Bühne nicht schaffen (sie setzt Wesen an den
Auftrittsort, nicht ins Gefolge); deshalb stellen sich die Wächter am Shelf in den Weg. Keine Kanonfrage.

**Offen im Kern:** Der Wortbruch nach eigenem Abzug (Kern v2.2 R22) trifft auch Käfer. Ein Kristallkäfer, der vor Alaric flieht
und später doch durch ihn fällt, gilt als „nach dem Abzug getötet“ und zählt nicht zu den vier Käfern; ein Tier gibt kein Wort.
Der Kernbefund steht als todo-Test „Wortbruch an Tieren“ in `start_glassmere.angriff`.

## Warum es Spaß macht

Ein kleiner Auftrag mit einer echten Entscheidung: Die Pächter wollen ihre Halde, Even Edge und die Akademie wollen die
Brut. Schnell und blutig oder ein warmer Stein im Arm und zwei Wächter, die ihn nicht hergeben wollen. Und das Brett merkt sich, wie man sich
entschieden hat: Wer umsiedelt, hört vielleicht bald die Ader singen.
