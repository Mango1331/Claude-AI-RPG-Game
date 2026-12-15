# Der Fährmann von der Silt Tongue

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Crownheart | Silt Tongue (Gefahr 2) am Flussdamm Crownheart–Maltrow, Zungenfähre (organischer Ort); House of Measures in Crownheart | L7 · standard | Vor die Waage 200 G · Vergleich 160 G · Beseitigt 130 G · nur die Kasse 100 G · 1050 XP (Teil 525) | 4 Tage | gewöhnlich |

**Aushang.** *An der Zungenfähre, wo der Flussdamm nach Maltrow über die Silt Tongue setzt, nimmt der Fährmann Harl Voss
seit der braunen Flut Flutgeld, den dreifachen Fährlohn. Sein Pegelstein zeigt Hochwasser, der Kronpegel daneben nicht.
Das House of Measures will ihn vor seiner Waage sehen, die Mälzerfuhren aus Maltrow wollen ihr Geld zurück. Lebend zahlt
mehr. — Waagmeisterin Isolde Penn, House of Measures, Crownheart*

## Worum es geht

In Crownmeet lesen die Fährleute an zwei verschiedenfarbigen Schlammlinien ab, welcher Kai zuerst geräumt werden muss.
Wer einen Pegel fälscht, fälscht also das Maß, nach dem Zoll und Fährlohn berechnet werden. Harl Voss hat an der Spitze
der Silt Tongue, wo zwei Flüsse zusammenkommen, neben den Kronpegel einen eigenen Stein gesetzt, eine Handbreit
höher gemeißelt. Seit der braunen Flut zahlt jede Gerstenfuhre aus Maltrow dreifach. Voss ist kein Räuber. Er ist ein
Witwer mit einer Tochter, Ilka, die das Floß stakt, und mit einer Kasse voll Geld, das ihm nicht gehört.

Auftraggeberin ist das House of Measures („Gewichte und Pegelbriefe“). Die Fuhrleute aus Maltrow sind die Geschädigten.
Es gibt keine Fassungen; der Reiz liegt in der Entscheidung, nicht in einem Geheimnis.

## So spielt es sich

1. Alaric nimmt den Aushang in Crownheart an und folgt dem Flussdamm bis zur Zungenfähre.
2. Bei der Ankunft setzt die Engine Voss, zwei Fährknechte und die Flutgeldkasse im Fährhaus auf die Bühne. Der Erzähler
   bekommt die beiden Pegelsteine als Bild. Auf der Karte erscheinen: „Voss zur Aufgabe bringen“, „Voss erschlagen“,
   „Die Flutgeldkasse abgeben“.
3. Es kommt zum Kampf mit den Knechten. Alaric hält sich zurück, bis Voss allein steht: „Leg die Stange weg, Voss.“ Die
   Engine entscheidet die Kapitulation.
4. Weil Voss sich ergeben hat, bringt die Engine sein Angebot auf die Bühne: das Flutgeld zurück, den falschen Stein
   abschlagen, die Fähre behalten. Erst jetzt erscheint auf der Karte das Urteil.
5. Der Spieler tippt seine Entscheidung. Bei **Gericht** kommt Voss als Gefangener mit nach Crownheart, und die
   Ankunft am House of Measures mit ihm im Gefolge rastet ein. Abgabe am Schalter: 200 G, 1050 XP.

## Andere Lösungen

- **Vergleich (160 G):** Voss bleibt Fährmann, die Kasse geht über den Schalter an die Fuhrleute zurück. Das House of Measures
  bekommt keinen Prozess und zahlt weniger, Maltrow bekommt sein Geld. Es ist die gnädigere und die gerechtere Lösung für
  die Geschädigten, aber nicht die einträglichere.
- **Beseitigt (130 G):** Voss fällt im Kampf. Das House zahlt für einen Toten weniger, weil niemand mehr gefragt werden kann,
  wer den Stein gemeißelt hat. Für die, die es schnell wollen.
- **Teilstufe (100 G):** Flieht Voss über den Fluss oder greift ihn zuerst die Kronwache, bleibt die Kasse im Fährhaus. Wer sie
  holt, bekommt die Hälfte. Das geht auch leise, ohne Kampf.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Der Erzähler lässt Voss in der Prosa aufgeben | Ausgänge aus der Antwortphase werden abgelehnt (`nur_befehlsphase`); nur die Engine-Kapitulation zählt. |
| Der Erzähler erfindet einen zweiten Voss | Mit `q.`-ID abgelehnt; mit eigener ID zählt er nicht, das Gericht verlangt `q.faehrmann.voss` im Gefolge. |
| Urteil vor der Kapitulation getippt | `wahl_noch_nicht_moeglich`. Ein zweites Urteil danach: `schon_entschieden`. |
| Vergleich gewählt, Voss trotzdem nach Crownheart gebracht | Der Gerichtsweg bleibt verbaut; es zählt das Wort, das Alaric gegeben hat. |
| Voss stirbt als Gefangener auf dem Damm | Gericht unmöglich; mit der Kasse in der Hand zahlt die Teilstufe. |
| Voss stirbt nach der Ankunft vor der Waage, auf dem Weg zum Schalter | Der Gerichtsweg bleibt erfüllt, denn Voss stand lebend vor der Waage (200 G). |
| Alaric erschlägt Voss, nachdem er ihm ein Urteil zugesagt hat (Wortbruch) | Gericht und Vergleich sind unmöglich („nach der Aufgabe getötet“), „Beseitigt“ ebenso: Ein Wortbruch erfüllt keinen Lohnschritt (R22), und das gegebene Urteil verbaut den Weg zusätzlich. Es bleibt die Kasse (100 G). Stirbt der Gefangene durch fremde Hand, zahlt der gewählte Weg. |
| Alaric erschlägt Voss nach der Kapitulation, bevor er ein Urteil spricht | Wortbruch (R22): „Beseitigt“ zahlt nicht, denn kein Weg zahlt eine Hinrichtung; Gericht und Vergleich sind unmöglich. Die Karte zeigt NUR TEILSTUFE, die Kasse zahlt 100 G. Der ehrliche Kampftod zahlt „Beseitigt“ weiter (130 G). |
| Voss flieht vor Alaric über den Fluss, Alaric setzt ihm nach und erschlägt ihn | „Nach dem Abzug getötet“ (R22): kein „Beseitigt“, es bleibt die Kasse (100 G). Flieht Voss vor anderen, ist er fort (`schon_beendet`). |
| Alaric bringt Voss vom Schalter aus zur Aufgabe oder ruft ihn aus Crownheart ins Gefolge | `nicht_vor_ort` (R19). Voss steht an der Fähre; erst wenn Alaric dort ist, folgt er ihm, und dann reist er mit. |
| Alaric nimmt die Kasse aus dem Fährhaus oder gibt sie „an die Gilde“, während er in Crownheart steht | `nicht_vor_ort` bzw. `nicht_in_der_hand` (R20). Die Kasse zählt erst, wenn Alaric sie im Fährhaus selbst nimmt. |
| Kronwache oder Fremde bezwingen Voss | Kein Vollweg mehr; die Karte zeigt NUR TEILSTUFE, solange die Kasse im Fährhaus steht, und die Kasse zahlt die Teilstufe von selbst. |
| Voss bleibt an der Fähre zurück, Alaric reist allein zum House | Rastet nicht ein: „Voss folgt ihm nicht“. |
| Die Erzählung bringt Voss vor die Waage | Zählt nicht: Ein Gefangener kommt nur mit einer Engine-Reise an. |
| Die Erzählung lässt Alaric an der Fähre ankommen, im nächsten Zug erschlägt er Voss und gibt in Crownheart ab | Nichts (R18): Die erzählte Ankunft rastet nicht ein und ruft keinen Voss (`kein_engine_wesen`); die Engine steht weiter am Schalter, die Abgabe ist `nicht_bereit`. |
| Swipe nach dem Auftritt („die Fähre ist verlassen“), Reload | Auftritt und Kasse bleiben. |
| Edit der Reise vor der Ankunft | Der Auftritt verschwindet; beim nächsten Erreichen entstehen dieselben IDs. |
| Abgabe an der Fähre oder im House of Measures, doppelte Abgabe | `keine_halle` bzw. genau eine Auszahlung. |
| Abgabe in Alderwatch statt in Crownheart | Im Hallennetz (Standard, wie das Produkt) zahlt jede Gildenhalle. Verlangt die Gilde die aushängende Halle, lehnt Alderwatch ab (`falsche_halle`). Welche Regel gilt, ist eine offene Entscheidung. |

## Was es mechanisch braucht

ORT (Fähre; House of Measures mit Voss im Gefolge), AUSGANG (ergeben oder getötet), WAHL (Urteil, erst nach der
Kapitulation; als TABU für „Beseitigt“), SACHE (Flutgeldkasse). Neu für die Produkt-Engine: Kapitulation von Personen als
Vertragsausgang; ein Bühnenauftritt, den ein Ausgang auslöst; ein Gefangener als Schützling im Gefolge, genau einer, dessen
Leben bei der Ankunft zählt; der Tod eines Gefangenen mit Urheber (Wortbruch durch Alaric, nicht durch Fremde); Bühnenwesen
mit Engine-Ort, an dem Kampf, Kapitulation und Gefolge entschieden werden (Kern v2.2 R19), und Dinge, die nur nimmt, wer dort
steht (R20). Kanonfragen: ENT-212 (Person als Ziel; dazu die zwei Fährknechte als menschliche Bühnengegner ohne eigenes
Vertragsziel, für die kein Weg zahlt und keiner ihren Tod verlangt) und die Bestätigung, dass das House of Measures über
gefälschte Pegel richtet.

**Wortbruch (Entscheidung):** Kein Weg zahlt für die Tötung eines Ergebenen (Standard v2.2, R22); „erschlagen“ trägt kein
`wortbruch: true`. Das gilt vor und nach dem Urteil und auch für Voss, der vor Alaric geflohen ist. Das Urteil als TABU auf
„Beseitigt“ bleibt als zweites Schloss und sagt, was der Inhalt will: Wer ein Urteil gesprochen hat, rechnet keinen Toten ab.

**Offen im Kern:** An diesem Abenteuer nichts. Die Befunde aus v2.1 sind behoben: Hinrichtung nach der Kapitulation (R22),
Aufheben der Kasse aus der Ferne (R20) und die nur erzählte Hinreise zur Fähe (R18).

## Warum es Spaß macht

Ein Gegner, der kein Schurke ist, und eine Entscheidung, die man spürt. Wer Voss nach Crownheart bringt, verdient mehr
und nimmt Ilka die Fähre. Wer den Vergleich wählt, gibt den Gerstenfahrern ihr Geld zurück und verdient weniger. Wer
einfach zuschlägt, ist am schnellsten fertig und wird am schlechtesten bezahlt. Alle drei Wege bringen dieselbe
Erfahrung, und keiner ist falsch.
