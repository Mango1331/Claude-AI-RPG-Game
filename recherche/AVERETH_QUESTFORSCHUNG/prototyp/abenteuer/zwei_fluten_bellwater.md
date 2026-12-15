# Das Jahr der zwei Fluten: Was flussab läutet

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Alderwatch | Bell Vale (Gefahr 2): Läutstein an der Glockenfurt, Uferbank (beide organisch), Bellwater Crypt (Atlas-Dungeon ohne Engine-Ebenen, hier Einmalstätte) | L6 · standard | Ruhe für die Toten 170 G · Ersatzglocke 160 G · nur die Totenglocke 85 G · 900 XP (Teil 450) | 5 Tage | gewöhnlich |

Modul 2 von 2 der Lagenkette **„Das Jahr der zwei Fluten“**. Es erscheint nur, wenn [Der Pegelbote](zwei_fluten.md)
abgeschlossen ist (`voraussetzung: { vertrag: 'zwei_fluten' }`), nie nach einem Datum.

**Aushang.** *Seit die braune Flut fällt, läutet bei Niedrigwasser flussab eine Glocke, wo keine hängen dürfte: in der
Bellwater Crypt an der Glockenfurt. Die Grey Lodge und die Fährleute von Pippin wollen beide, dass die Toten dort Ruhe
geben, aber nicht auf dieselbe Weise. Beide warten am Läutstein. — Wachmeisterin Brede, Grey Lodge, für die Gilde in Alderwatch*

## Worum es geht

Die Flut hat das alte Gewölbe der Bellwater Crypt („Gewölbe flussabwärts“) unter Wasser gesetzt. Dort hängt an einem
Balken eine Totenglocke. Wenn das Wasser fällt, schwingt sie in der Strömung, und ihr Läuten weckt die Ertrunkenen in den
Grabnischen. Am Läutstein warten zwei Menschen mit zwei Plänen:

- **Bruder Wendel** von der Grey Lodge will das Gewölbe räumen lassen und die Totenglocke herausholen. Dann ist Ruhe, und
  die Glocke kann nie wieder wecken.
- **Merrit**, Glockengießerin vom Red Nails, hat im Auftrag der Fährleute von Pippin eine neue, geweihte Glocke gegossen.
  Sie soll am Ufer hängen und bei Niedrigwasser läuten. So behalten die Fährleute ihre Warnung, und die alte Glocke unten
  darf schweigen. Die Krypta bleibt unangetastet.

Beide Pläne beenden das Läuten. Die Lodge will Ordnung, die Fährleute wollen ihre Warnung behalten. Alaric muss sich
entscheiden. Es gibt keine Fassung, weil hier nichts Verdecktes zu erraten ist, sondern eine offene Wahl ansteht.

## So spielt es sich

1. Alaric nimmt den Aushang an und reitet über die Glockenfurt zum Läutstein. Die Engine setzt Wendel, Merrit und die
   Ersatzglocke auf die Bühne. Erst jetzt erscheinen auf der Karte die beiden Wege und die Entscheidung.
2. Der Spieler tippt sein Wort, hier: **den Fährleuten**. Der Weg der Lodge ist damit verbaut.
3. „Merrit, wir bringen die Glocke ans Ufer.“ Merrit folgt mit dem Handkarren. An der Uferbank vor der Krypta rastet die
   Ankunft mit ihr ein.
4. „Ich hebe die Glocke vom Karren und hänge sie an den Galgen am Ufer.“ Die Engine gibt Alaric die Glocke in die Hand und
   setzt sie an den Ort. Der Auftritt folgt sofort: Beim ersten Schlag steigen zwei Ertrunkene aus dem Fluss.
5. Alaric treibt sie zurück ins Wasser, während Merrit die Schläge zählt. Abgabe in Alderwatch: 160 G, 900 XP.

## Andere Lösungen

- **Ruhe für die Toten (170 G):** Das Wort der Lodge geben, in die Bellwater Crypt gehen und die Einmalstätte räumen, also die
  Ertrunkenen und den Glöckner. Dann die Totenglocke herausholen und am Schalter abgeben. Die Stätte kehrt nicht wieder.
  Das ist der gründlichere Weg, aber Pippin verliert seine Warnglocke.
- **Das Wort an die Fährleute gilt auch unten:** Wer ihnen sein Wort gibt, lässt die Toten in der Krypta ruhen. Kämpft Alaric
  nach der Annahme im Gewölbe, ist ihr Weg verbaut. Die Totenglocke ohne Kampf herauszuholen bricht das Wort nicht; sie geht
  am Schalter an die Gilde.
- **Teilstufe (85 G):** Kann keiner der beiden Wege mehr gelingen, etwa weil Merrit vor dem Ufer fällt, zahlt die geborgene
  Totenglocke die Hälfte. Auf Wunsch zahlt sie auch sonst.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Wort getippt, bevor Alaric am Läutstein war | `wahl_noch_nicht_moeglich`. |
| Wort an die Lodge, dann trotzdem die Ersatzglocke gesetzt | Zählt nicht für die Fährleute, das gegebene Wort gilt. |
| Alaric hängt die Glocke allein auf und holt Merrit erst danach | Zahlt nicht, solange Merrit nicht am Ufer war. Kommt sie danach mit, gilt die hängende Glocke ab ihrer Ankunft; neu setzen muss Alaric sie nicht. |
| Alaric hängt die Glocke vom Läutstein aus „ans Ufer“ oder direkt von Merrits Karren | `nicht_vor_ort` bzw. `nicht_in_der_hand`: Er nimmt sie selbst und hängt sie vor Ort auf. |
| Wort an die Fährleute, dann das Gewölbe gestürmt | Wortbruch: Der Weg der Fährleute ist verbaut. Es bleibt die geborgene Totenglocke (85 G). Räumen andere das Gewölbe, bricht das Alarics Wort nicht. |
| Die Ersatzglocke geht in den Fluss | Der Weg der Fährleute ist unmöglich. |
| Alaric erschlägt Wendel oder Merrit am Läutstein | Tabu: Wer einen der Auftraggeber tötet, bekommt keinen Vollweg (Lodge: Wendel oder Merrit; Fährleute: Wendel, Merrit ist ohnehin Schützling). Die geborgene Totenglocke zahlt die Teilstufe (85 G). |
| Merrit fällt auf dem Weg ans Ufer | Der Weg der Fährleute ist unmöglich (Schützling gefallen), die Karte zeigt NUR TEILSTUFE; die Totenglocke aus dem Gewölbe zahlt die Teilstufe von selbst. |
| Merrit fällt erst nach der Ankunft am Ufer, in der Abwehr oder auf dem Heimweg | Sie kam lebend an; hängt die Glocke und weichen die Ertrunkenen, zahlen die Fährleute (160 G). |
| Erzählte Ankunft am Läutstein, am Ufer oder in der Krypta | Zählt nicht und ruft niemanden (R18): weder Wendel und Merrit noch die Totenglocke oder die Ertrunkenen. Merrit reist nur mit einer Engine-Reise. |
| Alaric ruft Merrit vom Schalter aus ins Gefolge | `nicht_vor_ort` (R19): Merrit steht am Läutstein; erst dort folgt sie ihm, dann reist sie mit. |
| Ein Ertrunkener weicht vor Alaric zurück, und Alaric erschlägt ihn danach doch | Wortbruch (R22, „nach dem Abzug getötet“): Der Schritt zählt nicht, der Weg der Fährleute ist verbaut, die Karte zeigt NUR TEILSTUFE. Wer sofort zerschlägt, ohne ihn erst ziehen zu lassen, wird bezahlt. |
| Fremde räumen das Gewölbe, solange der Pegelbote noch läuft | Abgelehnt: Die Stätte entsteht erst mit diesem Aushang, vorher steht dort niemand, den andere räumen könnten. |
| Fremde räumen das Gewölbe vor der Annahme | Der Aushang bleibt, denn der Weg der Fährleute geht noch (kein NUR TEILSTUFE). Bis zum Läutstein meldet die verdeckte Räumung neutral „nicht mehr erreichbar“ und zeigt ihren Text nicht (R26); am Läutstein zeigt die Karte den Weg der Lodge als verbaut. |
| Alaric räumt das Gewölbe selbst vor der Annahme | Die Lodge ist verbaut; am Läutstein nennt der Grund ihn („von Alaric vor der Annahme geräumt“, R30). Ein Wortbruch an den Fährleuten ist das nicht, denn vor der Annahme gab es kein Wort (Feld-Tabus zählen ab der Annahme, R29): Die Fährleute zahlen 160 G. |
| Fremde räumen nach der Annahme | Die Stätte kehrt nicht wieder: Der Weg der Lodge ist verbaut, die Karte zeigt NUR TEILSTUFE, und die geborgene Totenglocke zahlt die Teilstufe von selbst. |
| Erzählte Ruhe, ein erzählter dritter Ertrunkener | Ohne Mechanik bzw. als reservierte ID abgelehnt. |
| Swipe nach dem Auftritt, Reload | Wendel, Merrit und die Glocke bleiben. |
| Edit der Reise vor dem Läutstein | Beide Auftraggeber verschwinden und kommen beim nächsten Erreichen mit denselben IDs zurück. |

## Was es mechanisch braucht

ORT (Läutstein; Bellwater Crypt; Uferbank mit Merrit), WAHL (das Wort an Lodge oder Fährleute), AUSGANG (Einmalstätte
geräumt bzw. zwei Ertrunkene getötet oder geflohen), SACHE (Totenglocke an die Gilde, Ersatzglocke an die Orts-ID der
Uferbank). Neu für die Produkt-Engine: eine Einmalstätte (`reset: null`) an einem Atlas-Dungeon ohne Engine-Ebenen, die mit
ihrem Aushang entsteht (`staette`, mit ihrem Ort), nie erneuert wird und nach einer Fremdräumung den Weg der Lodge verbaut. Dazu
TABU über den Ausgang der Auftraggeber, TABU über die Felder der Stätte (kein Kampf in der Krypta auf dem Weg der Fährleute, ab
der Annahme), ein Ding, das Alaric selbst und vor Ort absetzt und das dabei einen Auftritt auslöst, und ein Schützling im Gefolge,
dessen Leben bei der Ankunft zählt. Der Prototyp-Kern (v2.2) zählt nur Engine-Ankünfte (R18), bindet Gefolge und Übergaben an den
Ort (R19, R20) und meldet verdeckte, schon unmögliche Schritte neutral (R26). Keine Kanonfrage.

**Wortbruch (Entscheidung):** Kein Weg zahlt für die Tötung eines Ergebenen (Standard v2.2, R22). Bei den Ertrunkenen heißt das:
zurücktreiben oder zerschlagen, nicht beides nacheinander. Ein Mord an Wendel oder Merrit verbaut ohnehin jeden Vollweg (Tabu).

**Offen im Kern:** Feldereignisse an der Stätte prüfen den Ort nicht. Die Stätte trägt ihren Ort (`staette().ort`), aber Kern
v2.2 nimmt eine Räumung durch Alaric auch an, wenn er am Läutstein steht (Angriffstest „Gewölbe aus der Ferne“, todo). Geld
bringt das nicht, weil die Totenglocke nur in der Krypta zu nehmen ist (R20). Behoben sind die Befunde aus v2.1: Die Totenglocke
nimmt nur, wer in der Krypta steht (R20), und eine nur erzählte Hinreise ruft keine Bühne mehr (R18).

## Warum es Spaß macht

Zwei vernünftige Menschen an einem Stein im Fluss, und beide haben recht. Wer der Lodge folgt, steigt in ein überflutetes
Gewölbe und macht reinen Tisch. Wer den Fährleuten folgt, steht nachts mit einer Glockengießerin am Ufer und verteidigt
eine Glocke gegen die Toten, die sie zur Ruhe bringen soll. Die Geschichte begann mit einem Jungen und einem Brief. Sie
endet damit, was Alderwatch in Zukunft bei Niedrigwasser hört.
