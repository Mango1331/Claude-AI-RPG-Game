# Die Fähe im Birnbaum

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Alderwatch | Wolf Pear und The Low Press in Bell Vale (Gefahr 2), Auftraggeberin am Orchard Gate (Siedlungsanker) | L2 · standard | Mit Fallobst fortgelockt 60 G · Vertrieben, niedergezwungen oder erlegt 45 G · 300 XP · keine Teilstufe | 5 Tage | gewöhnlich |

**Startauftrag** für Alderwatch nach der Startgarantie. Es gibt einen Gegner, eine Laubwölfin auf dem Wolf-Anker L2
(skaliert HP 27,6 und ATK 11,0), und sie kämpft nur im Nahkampf. Der Planer hängt das Modul als erstes Brett der Halle aus
(Slot E, `meta.einstieg`).

**Aushang.** *In den Birnbäumen von Wolf Pear liegt eine Laubwölfin und lässt keinen Pflücker an die Bäume. Die Krongärten
wollen ihre Ernte zurück: Vertreiben genügt, Erlegen auch. Wer wissen will, was die Fähe dort hält, fragt am Tor.
— Pflückmeisterin Juna, Orchard Gate, Alderwatch*

## Worum es geht

Wolf Pear („Laubwölfe in den Birnbäumen“) ist ein alter Birnengarten der Krone flussab von Alderwatch. Im Flutjahr hat das
Wasser das Fallobst aus den unteren Wiesen gespült. Jetzt liegt eine magere Laubwölfin unter dem ältesten Baum, frisst, was
von den Ästen fällt, und knurrt jeden Pflücker an. Pflückmeisterin Juna vom Orchard Gate („Tor zu den Krongärten“) will die
Ernte. Ob die Fähe stirbt, ist ihr gleich, aber sie weiß einen Trick: An der Low Press („Fallobst der Krone“) gärt das
Fallobst der Krongärten in Körben, und diesem Geruch läuft eine hungrige Laubwölfin nach.

Es gibt keine Fassung, weil nichts verdeckt ist. Die Entscheidung liegt offen auf dem Tisch: kämpfen oder einen Umweg zur
Presse machen.

## So spielt es sich

1. Alaric nimmt den Aushang an und reitet nach Wolf Pear. Die Engine setzt die Laubwölfin auf die Bühne. Auf der Karte
   erscheinen die Low Press, der Köder und beide Ausgänge.
2. „Ich lasse sie liegen und gehe zur Low Press.“ Dort bekommt Alaric einen Korb gärendes Fallobst der Krone. Die Engine
   gibt ihm den Korb.
3. Zurück in Wolf Pear: „Ich stelle den Korb an den Rand des Gartens, zum Erlendickicht hin, und warte.“ Die Engine legt den
   Korb an den Ort.
4. Die Fähe hebt die Nase, schleicht zum Korb und trägt eine Birne nach der anderen ins Dickicht. Die Engine entscheidet:
   geflohen.
5. Abgabe in Alderwatch: 60 G, 300 XP. Die Pflücker stellen die Leitern auf.

## Andere Lösungen

- **Vertreiben, Niederzwingen oder Erlegen (45 G):** Alaric geht mit Schild und Fackel auf die Fähe los. Ob sie fällt, flieht
  oder sich duckt und aufgibt (Engine „ergeben“), alles zahlt dasselbe. Der Weg ist kürzer, aber weniger klug.
- **Erst kämpfen, dann ködern:** zählt nur als Vertreiben. Der Köder muss liegen, *bevor* die Fähe flieht.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Alaric legt Birnen vom Apple Ring aus | Bindet nicht, denn nur der Korb der Low Press zählt. Flieht die Fähe trotzdem, zahlt der Weg „Vertrieben, niedergezwungen oder erlegt“ 45 G. |
| Der echte Korb liegt erst nach ihrer Flucht | „Fortgelockt“ ist nicht erfüllt („vor dem vorigen Schritt geschehen“), es bleibt bei 45 G. |
| Nach der Flucht schleppt die Fähe den Korb ins Dickicht, oder Alaric nimmt ihn wieder mit zur Presse | Ändert nichts. Der Köder ist die Ankunft mit dem Korb vor ihrer Flucht, es bleibt bei 60 G. |
| Alaric trägt den Korb nach Wolf Pear, stellt ihn nicht ab und verjagt die Fähe | 60 G. Den Umweg zur Presse hat er gemacht; billiger als der Kampf allein wird es dadurch nicht. |
| Der Korb geht unterwegs verloren | Der Köderweg ist zu, der Kampf bleibt offen (45 G). |
| Alaric geht zur Low Press, bevor er im Garten war | Dort weiß niemand von einem Korb für die Krongärten (`kein_engine_ding`). Erst nach Junas Hinweis im Garten gibt die Presse den Korb heraus. |
| Erzählte Rückkehr mit dem Korb („mit dem Korb zurück in den Garten“) | Zählt nicht als Köder. Nur eine Engine-Reise mit dem Korb in der Hand lockt die Fähe fort; ein Swipe ändert daran nichts. |
| Die Fähe duckt sich und gibt auf (Engine „ergeben“) | Zählt als bezwungen: 45 G. Ohne diesen Ausgang wäre der Auftrag eine Sackgasse ohne Teilstufe. |
| Die Fähe gibt auf oder folgt dem Köder, und Alaric erlegt sie danach doch | Wortbruch (R22, „nach der Aufgabe“ bzw. „nach dem Abzug getötet“): Beide Wege sind unmöglich, die Karte zeigt sofort UNERFÜLLBAR, es gibt nichts. Bewusst so (siehe unten). |
| Erzählte Flucht („sie trottet ins Dickicht“) | Wird als `nur_befehlsphase` abgelehnt und zahlt nichts. |
| Erzählte Ankunft in Wolf Pear, danach im Spielerzug die Fähe vertreiben und abgeben | Nichts (R18): Die erzählte Ankunft rastet nicht ein und ruft keine Fähe (`kein_engine_wesen`); die Engine steht weiter in Alderwatch, die Abgabe ist `nicht_bereit`. |
| Alaric vertreibt die Fähe vom Schalter aus oder nimmt den Korb an der Presse, ohne dort zu stehen | `nicht_vor_ort` (R19, R20). Die Fähe liegt in Wolf Pear, der Korb steht an der Presse. |
| Alaric steht schon in Wolf Pear, nimmt dort den Aushang an und „reist“ an denselben Ort | `schon_dort` (R19): keine Ankunft. Der Garten rastet erst ein, wenn Alaric wirklich ankommt. |
| Erzählter zweiter Laubwolf | Zählt nie. Mit `q.`-ID wird er abgelehnt (`reservierte_identitaet`). |
| Ein Pflücker erschlägt die Fähe (fremd) | Beide Wege sind unmöglich, die Karte zeigt UNERFÜLLBAR. Es gibt keine Teilstufe. |
| Swipe nach dem Auftritt, Reload | Die Fähe bleibt, wie sie ist. |
| Edit der Reise vor Wolf Pear | Der Auftritt ist zurückgenommen. Beim nächsten Erreichen erscheint dieselbe Fähe. |
| Abgabe in Wolf Pear, doppelte Abgabe | `keine_halle` bzw. genau eine Auszahlung. |

## Was es mechanisch braucht

ORT (Wolf Pear, Low Press), ORT mit `traegt` (Alaric kommt mit dem Korb nach Wolf Pear; was danach mit dem Korb geschieht,
ändert den Lohn nicht), AUSGANG (Fähe geflohen nach dem Köder bzw. getötet, geflohen oder ergeben). Neu für die Produkt-Engine:
- Startgarantie als Einzelanker-Vorlage für Alderwatch
- ein Köder als Bühnending, das Alaric an den Ort trägt, in fester Reihenfolge vor dem Ausgang
- „geflohen“ als Engine-Entscheid auch ohne Kampf

Die Presse ist verdeckt und zählt erst nach dem Garten. Keine Kanonfrage. Werte geprüft gegen `welt.monster` (Wolf 23/9,
skaliert für L2).

Der Prototyp-Kern (v2.2) zählt nur Engine-Ankünfte (R18), entscheidet Ausgänge nur am Ort der Fähe (R19) und gibt den Korb nur an
der Presse heraus (R20).

**Wortbruch (Entscheidung):** Kein Weg zahlt für die Tötung einer Fähe, die sich ergeben hat oder vor Alaric abgezogen ist
(Standard v2.2, R22), und eine Teilstufe gibt es nicht. Das ist bewusst: Der Aushang sagt „Vertreiben genügt, Erlegen auch“,
nicht beides nacheinander. Wer sein eigenes Ergebnis zurücknimmt, bekommt nichts, und die Karte sagt es sofort mit Grund.

**Offen im Kern:** An diesem Abenteuer nichts. Der Befund aus v2.1 (erzählte Hinreise nach Wolf Pear zahlte 45 G) ist durch
R18 behoben: Gerade der Startauftrag zeigt jetzt, dass nur Engine-Taten zahlen.

## Warum es Spaß macht

Der erste Auftrag zeigt gleich, wie diese Gilde funktioniert. Es gibt einen klaren Kampf, den auch eine Stufe-1-Figur
schafft, und eine zweite Lösung, die man nur findet, wenn man zuhört und einen Umweg macht. Am Ende steht man in einem
Birnengarten und sieht einer hungrigen Wölfin nach, die mit einer Birne im Maul im Dickicht verschwindet. Danach weiß man,
was in Alderwatch zählt.
