# Die Krähen von Marl Watch

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Ashbridge | Miller’s Run (Gefahr 2), Marl Watch, „Leerer Turm am Eisenweg“ (Atlasort) | L3 · standard · Einstieg | Turm frei 50 G · mit Siegel 60 G · Siegel allein 25 G · 450 XP (Teil 225) | 5 Tage | gewöhnlich |

**Aushang.** *Ein Paar Felsenkrähen aus Mossback Rise, jede groß wie ein Hütehund, hat auf dem leeren Wachturm Marl Watch am
Eisenweg ein Nest gebaut und stößt auf die Fuhrleute herab. Der Kronzoll will seinen Turm zurück: Vertreiben genügt, Erlegen auch.
Seit die Vögel da sind, fehlt der Zollschreiberin ihr Messingsiegel. — Crown Toll, Kronzoll am Brückenkopf, Ashbridge*

## Worum es geht

Der erste Kampfauftrag einer neuen Kampagne in Ashbridge. Ein Krähenpaar ist aus den Felsbändern von Mossback Rise
(Atlas: „Felsenkrähen, Eidechsen“) ins flache Miller’s Run gezogen und hat sich den Turm genommen, an dem der Kronzoll
früher die Wagen vom Eisenweg zählte. Auftraggeber ist der **Crown Toll** am Brückenkopf. Die Zollschreiberin hat seit
dem Frühjahr ihr Messingsiegel nicht mehr; Krähen tragen Glänzendes ins Nest.

Das Abenteuer folgt der **Startgarantie**: genau zwei Gegner als Einzelanker der Engine (Greifvogel-Anker `raptor`),
der Hahn auf Stufe 3 (25 HP, 10 ATK), die Henne auf Stufe 2 (22 HP, 9 ATK), beide nur im Nahkampf. Es gibt keine
Population, keine Verstärkung und keine Fassungen: Wer zum ersten Mal spielt, soll genau das bekommen, was der Aushang verspricht.
Die Tiere sind von Natur aus scheu (`skittish`), Vertreiben ist deshalb ein ehrlicher, oft schnellerer Weg als Erlegen.

## So spielt es sich

1. Alaric liest das Brett in Ashbridge und nimmt den Aushang an. Auf der Karte steht ein Ziel: „Zum leeren Turm Marl Watch“.
2. „Ich gehe den Eisenweg hinaus zum Turm.“ Bei der Ankunft setzt die Engine in derselben Spielernachricht Hahn, Henne und
   das Siegel auf die Bühne. Der Erzähler bekommt einen Satz: *Auf der Turmkrone sitzt das Krähenpaar über einem Nest aus
   Reisig und Wagenplane … Zwischen den Ästen blinkt Messing.* Jetzt erscheinen die verdeckten Ziele: Hahn, Henne, Siegel.
3. „Ich werfe Steine und schreie, bis sie abdrehen.“ Die Engine eröffnet den Kampf. Die Henne flieht nach zwei Runden
   (Ausgang `geflohen`), der Hahn stößt herab und fällt (`getoetet`). Beide Häkchen sind gesetzt.
4. „Ich klettere zum Nest und nehme das Siegel.“ Das Siegel wechselt in Alarics Hand.
5. Zurück in Ashbridge, Abgabe am Schalter: Der Weg „Turm frei, Siegel zurück“ zahlt 60 G und 450 XP. Das Siegel geht an
   die Gilde, die es an den Kronzoll weiterreicht.

## Andere Lösungen

- **Nur vertreiben:** Beide Tiere fliehen lassen, kein Tier stirbt. Voller Lohn „Turm frei“ (50 G), mit Siegel 60 G.
- **Nur erlegen:** gleicher Lohn; die Engine unterscheidet Tod und Flucht hier bewusst nicht.
- **Teilstufe:** Erledigt ein anderer eine der Krähen (etwa ein Fuhrmann mit der Armbrust), ist der Turm nicht mehr Alarics
  Tat. Die Karte zeigt NUR TEILSTUFE, solange das Siegel noch im Nest liegt, danach TEILSTUFE; das Siegel bringt die fixierte
  Hälfte (25 G, 225 XP) auch ohne ausdrücklichen Teilwunsch.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Der Erzähler schreibt „kreischend fliegen beide davon“ | Behauptung ohne Mechanik; ein Ausgang aus der Antwortphase wird als `nur_befehlsphase` abgelehnt, die Krähen sind weiter da. |
| Der Erzähler lässt eine dritte Krähe kreisen und Alaric erlegt sie | Bindet nicht: nur `q.marl_watch.hahn` und `q.marl_watch.henne` zählen; eine reservierte ID aus der Antwort wird abgelehnt. |
| Swipe nach dem Auftritt („der Turm ist leer“), Reload | Auftritt steht in der Spielernachricht und bleibt. |
| Der Erzähler lässt Alaric die Turmtreppe hinaufsteigen (nur erzählt, auch in der gewählten Variante) | Keine Ankunft, keine Krähen: Nur eine Reise als Befehl zählt und ruft den Auftritt (Kern v2.2 R18). |
| Alaric will die Krähen aus Ashbridge vertreiben, das Siegel von dort aus dem Nest nehmen oder es „an die Gilde“ geben, ohne es zu halten | `nicht_vor_ort` bzw. `nicht_in_der_hand`: Die Krähen und das Nest sind am Turm (R19, R20). |
| Eine vertriebene Krähe kehrt zurück, und Alaric erlegt sie | Kernbefund: Der Kern wertet das als Wortbruch („nach dem Abzug getötet“); beide Vollwege werden unmöglich, die Karte zeigt NUR TEILSTUFE. Richtig wäre „Turm frei“. |
| Edit der Reise, bevor der Turm erreicht war | Auftritt verschwindet; beim nächsten Erreichen entstehen dieselben IDs mit denselben Stufen. |
| Abgabe am Turm statt in der Halle | `keine_halle`. |
| Doppelte Abgabe | genau eine Auszahlung. |
| Niemand nimmt den Aushang | Brückenknechte scheuchen das Paar fort; das Siegel bleibt im Nest. Kein Schaden durch Zeit. |
| Liegt die Bande aus „Zöllner im leeren Turm“ schon am Turm? | Nein. Ihre Einmalstätte entsteht erst mit dem Folgeaushang, nicht ab Kampagnenbeginn; am Einstiegsturm stehen nur die zwei Krähen (Startgarantie). |

## Was es mechanisch braucht

ORT (Marl Watch, nur über eine Reise als Befehl, R18), zweimal AUSGANG (je Tier `getoetet` oder `geflohen`), SACHE (Siegel,
Übergabe am Schalter; nehmen nur am Turm, R19/R20).
Neu für die Produkt-Engine: die Einstiegsvorlage aus Einzelankern mit Gruppendeckel 2 und Werte-Deckel (der Test rechnet
sie gegen `welt.monster` nach); Bühnenauftritt bei Ankunft an einem Atlasort; ein Ding, das an einem Ort liegt.
Keine Kanonfrage. Der Turm trägt denselben Exklusivschlüssel wie „Zöllner im leeren Turm“; nach einem erfüllten Weg darf der
Planer diesen Folgeaushang hängen („Der Turm bleibt nicht lange leer“).

**Offen im Kern:** Der Wortbruch nach eigenem Abzug (Kern v2.2 R22) trifft auch Tiere. Wird eine Krähe vertrieben, kehrt zurück und
fällt dann durch Alaric, gilt sie als „nach dem Abzug getötet“; der Schritt, der Tod und Flucht gleich zählt, wird unmöglich, und der
Einstiegsauftrag zahlt nur noch das Siegel. Ein Tier gibt kein Wort; ein Wortbruch sollte nur Wesen treffen, die eines geben können
(Personen, bzw. nach „ergeben“). Festgehalten als todo-Test „Wortbruch an Tieren“.

## Warum es Spaß macht

Ein erster Auftrag, der in zehn Minuten ein vollständiges kleines Abenteuer ist: ein Bild (zwei riesige Krähen auf einem
alten Zollturm), ein Kampf, den man auch ohne Blut gewinnen kann, und ein glänzendes Extra im Nest, für das man klettern muss.
Wer danach durch Ashbridge geht, hat schon eine Geschichte, und ein paar Tage später sitzen im selben Turm ganz andere Gäste.
