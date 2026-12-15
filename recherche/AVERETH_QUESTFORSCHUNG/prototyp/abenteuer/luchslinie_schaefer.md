# Die Luchslinie, Seite A: Luchse am neuen Trieb

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Waywain (über den Wildpfad nach Gorse) | Thornfell: Gorse Crown (Gefahr 2), der neue Schaftrieb über Gorse Crown (organischer Ort) | L5 · standard | Zwei Luchse erlegt 130 G · 750 XP | 4 Tage | gewöhnlich |

**Aushang.** *Am neuen Schaftrieb über Gorse Crown sind drei Lämmer gerissen worden, die Spuren gehören zwei Luchsen. Tobin,
Schäfer aus Gorse, zahlt für zwei erlegte Luchse aus Gorse Crown. Die Jagdhäuser sehen das nicht gern: Der Kamm ist seit jeher
den Luchsen frei.*

## Worum es geht

Im Thornfell gilt ein altes Abkommen des Bundes der Jagdhäuser: Eine Kammlinie über Gorse Crown bleibt den Luchsen frei. Tobin
hat seinen neuen Schaftrieb quer über diese Linie gelegt und drei Lämmer verloren. An Waywains Brett hängen deshalb **zwei
Aushänge, die sich ausschließen**. Dieser hier ist der des Schäfers. Der andere ist der des Jagdhauses Quiet Shoulder in Gorse
(„Die Herde umlenken“, `luchslinie_jagdhaus`). Beide halten den Exklusivschlüssel `lage:luchslinie:1`. Wer eine Seite annimmt,
nimmt die andere vom Brett. Gibt er auf, hängt die andere wieder. Es gibt keinen Schurken, nur zwei berechtigte Ansprüche.

## So spielt es sich

1. Alaric liest beide Karten in Waywain und nimmt die des Schäfers an. Die Jagdhaus-Karte verschwindet mit dem Grund „schon vergeben“.
2. Über den Wildpfad nach Gorse und hinauf zum Trieb. Die Engine setzt Tobin auf die Bühne: drei Lämmer unter Tannenreisig,
   Luchsspuren zur Kammlinie, die Kerbpfähle der Jagdhäuser. *„Zwei, und keinen mehr.“*
3. Alaric jagt am Kamm. Gezählt werden Engine-Luchse der Population von Gorse Crown ab Stufe 4, die er nach der Annahme selbst
   erlegt. Die Karte zeigt 0/2, dann 1/2, dann 2/2.
4. Zurück in Waywain gibt er ab: 130 G und 750 XP.

## Andere Lösungen

Auf dieser Seite ist der Weg bewusst gerade und gut bezahlt. Die Alternative ist die andere Karte. Wer die Luchse schonen will,
gibt diesen Auftrag auf und nimmt den des Jagdhauses an. Auf beiden Seiten tritt derselbe Tobin auf (`q.luchslinie.tobin`). Die
Engine legt ihn beim Seitenwechsel nicht ein zweites Mal an.

**Folgen der Wahl:** Nach dieser Seite ist die Linie gebrochen, und die Jagdhäuser sind kühl. Die Bärin an der Kiesweide
(`luchslinie_folge`) erscheint nicht, denn die Herde zieht nie ans Tumbled Grey. Als weitere Folgeidee bietet sich „Keiler am
Hang“ an: Ohne Luchse wühlen Rotten aus den Auen den Hang hinauf. Sie ist nicht ausgeschrieben und bräuchte einen Lagenhebel,
der eine Keilerpopulation anlegt.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Der Erzähler schreibt „Alaric erlegt beide Luchse“ | Behauptung ohne Mechanik; die Karte bleibt bei 0/2, die Abgabe wird abgelehnt. |
| Ein erzählter Luchs wird im Kampf erlegt | Zählt nicht (Quelle: erzählt). Nur Engine-Wesen der Population zählen. |
| Luchs in The Quiet Teeth, junger Luchs (Stufe 2), Luchs von Fremden, Luchs vor der Annahme | Zählt nicht: falsches Teilgebiet, unter der Mindeststufe, nicht von Alaric, vor der Annahme. |
| Ein Luchs aus einer Begegnung am Trieb soll von Waywain aus erlegt werden | `nicht_vor_ort`, wenn die Engine dem Luchs einen Ort gegeben hat. Vor Ort zählt er, ob per Kampfende oder Tod mit Alaric als Urheber. |
| Edit der Jagdnachricht | Die Kämpfe verschwinden mit dem Zweig, die Jagd steht wieder bei 0/2. |
| Abgabe in Gorse | `keine_halle`: Abgegeben wird in Waywain. |
| Doppelte Abgabe, Swipe, Reload | Genau eine Auszahlung. |
| Beide Seiten annehmen | Die zweite Annahme wird mit `schon_vergeben:lage:luchslinie:1` abgelehnt. |
| Eine parallele Luchsjagd in Gorse Crown mit denselben zwei Luchsen | Jeder Luchs zählt für genau einen Vertrag. Nach der Schäfer-Abgabe zeigen Karte und Schalter der Luchsjagd wieder 0/2. |

## Was es mechanisch braucht

ORT (Trieb) und AUSGANG über eine Population (feline, Gorse Crown, n = 2, Mindeststufe 4). Neu: ein Entscheidungspaar über einen
gemeinsamen Exklusivschlüssel und eine gemeinsame Bühnen-ID einer Lage über mehrere Verträge; dieselbe ID entsteht genau einmal.
Nur Engine-Reisen zählen. Es gibt keine Kanonfrage.

**Offen im Kern:** Populationswesen ohne Ort prüft die Engine nicht auf Anwesenheit. Das ist eine bewusste Grenze: Die Engine setzt
Begegnungen dort, wo Alaric kämpft, und gibt ihnen dann einen Ort. Sonst nichts offen.

## Warum es Spaß macht

Die Entscheidung fällt am Brett, bevor ein Schwert gezogen ist. Beide Karten haben recht. Ein Schäfer, der Lämmer verliert, und
ein Jagdhaus, das ein altes Versprechen hält, stehen gegeneinander. Wer hier den schnellen Lohn nimmt, merkt später, dass im
Thornfell eine Geschichte nicht weitergeht, die er auch hätte erleben können.
