# Die Glocke unter dem Vigil Field

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Alderwatch | Bell Vale (Gefahr 2): Vigil Field („Knappenlager am Waldrand“), je nach Fassung Grey Cross oder Dusk Bell | L6 · standard | Ursache behoben 170 G · nur die Gerippe zerschlagen 85 G · 900 XP (Teil 450) | 4 Tage | gewöhnlich |

**Aushang.** *Seit Neumond stehen auf dem Vigil Field nachts drei Gerippe in Reih und Glied, als warteten sie auf einen
Befehl. Die Grey Lodge sucht jemanden, der herausfindet, was sie ruft, und es beendet. Wer sie nur zerschlägt, wird
bezahlt, aber nicht bedankt. Gewalt gegen Lebende nur im Notfall. — Wachmeisterin Brede, Grey Lodge, Alderwatch*

## Worum es geht

Am Waldrand des Vigil Field lagerten früher die Knappen, bevor sie ihre Wache hielten. Jetzt stehen dort drei
Knappengerippe still in einer Reihe. Sie greifen niemanden an, aber sie gehen auch nicht. In Valedorn gilt: Tote erheben
sich nicht ohne Ursache (LB15 #63). Die Grey Lodge, die das Nachtbuch der Tempelwache führt, will die Ursache beendet
sehen. Wer nur die Knochen zerschlägt, beendet bloß das Symptom.

Was die Toten ruft, legt die **Fassung** dieser Kampagne fest. Sie steht ab dem Aushang fest und zeigt sich erst auf dem
Feld, an den Gerippen selbst:

- **Glocke:** Die Gerippe schauen nach Süden, das Glockenjoch neben ihnen ist leer. Der Pilger Wido aus Goatbell hat die
  alte Knappenglocke aus dem Kapellenschutt gezogen. Er hält sie für eine Last, die man weiterreicht, und wartet am Grey
  Cross auf den nächsten Träger nach Abbotshorn. Ein Dieb ist er nicht, er hat sich nur geirrt.
- **Knappe:** Die Gerippe stehen im Kreis um eine Mulde. Darin liegt ein unbestatteter Knappe, sein Wappenring hält die
  anderen fest. Die Grauen Brüder am Dusk Bell würden ihn begraben.
- **Magier:** Die Gerippe blicken auf ein Zelt. Corvin Lisk, ein Heckenmagier, exerziert sie mit einer Knochenpfeife,
  weil er in Pippin darauf gewettet hat.

## So spielt es sich

1. Alaric nimmt den Aushang an und reitet bei Dämmerung hinaus aufs Vigil Field.
2. Bei der Ankunft setzt die Engine die drei Knappengerippe auf die Bühne, in dieser Kampagne mit Blick nach Süden und
   neben einem leeren Glockenjoch. Der Erzähler bekommt einen Satz, auf der Karte erscheinen zwei neue Ziele: „Zum Grey
   Cross“ und „Die Glocke ins Joch zurückhängen“. Außerdem steht dort optional „Die Gerippe zerschlagen“.
3. Alaric lässt die Gerippe stehen und geht zum Grey Cross. Dort bringt die Engine Wido mit der Glocke auf die Bühne.
4. „Ich biete Wido zehn Silber für seinen Weg und bitte ihn um die Glocke.“ Die Engine wickelt das als Handel ab, und die
   Glocke wechselt mit ihrer festen ID zu Alaric.
5. Zurück auf dem Feld: „Ich hänge die Glocke ins Joch.“ Die Engine setzt die Glocke an den Ort Vigil Field, und die
   Gerippe legen sich nieder.
6. Abgabe am Schalter in Alderwatch: 170 G, 900 XP. Die Glocke bleibt auf dem Feld, wo sie hingehört.

## Andere Lösungen

- **Knappe:** Den Ring aus der Mulde nehmen, notfalls an den Gerippen vorbei, und ihn am Dusk Bell Bruder Anselm übergeben,
  der den Knappen begräbt. Das zahlt den vollen Lohn.
- **Magier:** Corvin zur Aufgabe bringen (oder vertreiben), dann die Pfeife an sich nehmen und am Schalter abgeben. Auch
  das zahlt den vollen Lohn. Solange Corvin sich wehrt, gibt er die Pfeife nicht her, weder gestohlen noch gekauft. Wird Corvin
  getötet, ist der Vollweg verbaut, denn die Lodge zahlt kein Blut von Lebenden.
- **Gewaltfrei in jeder Fassung:** Kaufen, bitten, ausgraben, abnehmen. Kein Gerippe muss fallen.
- **Symptom statt Ursache:** Die drei Gerippe zerschlagen. Das zahlt die Teilstufe (85 G, 450 XP) auf Wunsch am Schalter
  oder von selbst, sobald die Ursache nicht mehr erreichbar ist.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Der Erzähler schreibt „die Gerippe sinken zurück ins Gras“ | Behauptung ohne Mechanik, der Vertrag bleibt offen. |
| Der Erzähler erfindet eine zweite Glocke oder ein viertes Gerippe | Dinge aus der Antwortphase werden abgelehnt (`nur_befehlsphase`), reservierte IDs ebenso (`reservierte_identitaet`). |
| Alaric hängt eine neue Glocke vom Red Nails ins Joch | Bindet nicht, denn nur `q.glocke_vigil.glocke` zählt. |
| Alaric verkauft die echte Glocke beim Pear Weight und kauft sie zurück | Dieselbe ID bindet wieder (ENT-440); die Karte sagt bis dahin „liegt bei Pear Weight“. |
| Alaric erschlägt Wido oder Corvin | Tabu: Der Ursachenweg ist verbaut, die Teilstufe über die Gerippe bleibt. |
| Alaric erschlägt Bruder Anselm (Fassung Knappe) | Einem Toten gibt die Engine nichts (`empfaenger_tot`), und das Tabu verbaut den Ursachenweg, auch wenn der Ring schon übergeben war. Die Teilstufe über die Gerippe bleibt. |
| Bruder Anselm stirbt durch andere (Fassung Knappe) | Der Ring lässt sich ihm nicht mehr geben (`empfaenger_tot`), und der Ursachenweg ist unmöglich („Empfänger tot“, R28). Kein Tabu; die Karte zeigt NUR TEILSTUFE, und die Gerippe zahlen die Teilstufe von selbst. Hielt Anselm den Ring schon, ist der Knappe bestattet (170 G). |
| Alaric will Corvin die Pfeife abnehmen, solange der sich wehrt (stehlen oder kaufen) | `geber_wehrt_sich` (R20). Erst wenn Corvin sich ergeben hat oder geflohen ist, gibt er sie her. |
| Alaric bringt Corvin vom Schalter aus zur Aufgabe oder nimmt den Ring aus der Mulde, ohne auf dem Feld zu stehen | `nicht_vor_ort` (R19, R20). Bühnenwesen stehen am Ort ihres Auftritts, Dinge liegen, wo sie liegen. |
| Alaric erschlägt Corvin, nachdem er sich ergeben hat (Hinrichtung) | Wortbruch (R22): Er erfüllt das Tabu „Corvin getötet“, der Ursachenweg ist verbaut, auch wenn die Pfeife schon am Schalter liegt. Die Karte zeigt NUR TEILSTUFE. Stirbt der Gefangene durch fremde Hand, bleibt „ergeben“ sein Ausgang, und die Pfeife zahlt. |
| Alaric „hängt“ die Glocke vom Grey Cross aus ins Joch oder direkt aus Widos Hand | `nicht_vor_ort` bzw. `nicht_in_der_hand`. Die Glocke zählt erst, wenn Alaric sie selbst auf dem Feld aufhängt. |
| Alaric geht zum Grey Cross oder Dusk Bell, bevor er auf dem Feld war | Dort ist niemand. Die Spur zählt erst, wenn das Feld sie aufgedeckt hat; danach ist der Weg normal offen. |
| Der Erzähler lässt Alaric am Grey Cross, am Dusk Bell oder auf dem Feld ankommen | Zählt nicht und ruft niemanden, auch nicht im nächsten Spielerzug (R18). Die Engine steht, wo Alaric zuletzt wirklich war. |
| Fremde zerschlagen ein Gerippe | Die Teilstufe ist unmöglich, der Ursachenweg bleibt offen. |
| Swipe nach dem Auftritt („die Mulde ist leer“) | Der Auftritt steht in der Spielernachricht und bleibt, auch nach einem Reload. |
| Edit der Reise, bevor das Feld erreicht war | Der Auftritt verschwindet; beim nächsten Erreichen entstehen dieselben IDs. |
| Abgabe auf dem Feld, doppelte Abgabe | `keine_halle` bzw. genau eine Auszahlung. |
| Niemand nimmt den Aushang | Die Grauen Brüder stellen eine Nachtwache. Die Gerippe bleiben, wo sie sind; nichts wird schlimmer. |

## Was es mechanisch braucht

ORT (Feld; je Fassung Grey Cross oder Dusk Bell), SACHE (Glocke an den Ort Vigil Field, Ring an Bruder Anselm oder Pfeife
an die Gilde), AUSGANG (drei Gerippe als Teilstufe) und TABU (Pilger, Magier oder Bruder Anselm getötet). Neu für die Produkt-Engine:
eine fassungsabhängige Bühne; SACHE mit einer Orts-ID als Empfänger; Handel um eine Bühnen-ID samt Rückkauf
(ENT-440); TABU über den Ausgang eines Halters oder Empfängers. Bühnenwesen dürfen nicht in Skelettjagden mitzählen. Der
Prototyp-Kern (v2.2) zählt nur Engine-Ankünfte (R18), bindet Kampf, Kapitulation und jede Übergabe an den Ort der Bühnenwesen
und Dinge (R19, R20), lässt einen lebenden Gegner nichts hergeben (R20), macht eine SACHE an einen toten Empfänger unmöglich
(R28) und lässt verdeckte Orte erst nach ihrer Aufdeckung zählen. Kanonfrage: ENT-212 für Corvin als menschlichen Gegner, obwohl
der Vertrag nur auf seine Pfeife zielt.

**Wortbruch (Entscheidung):** Kein Weg zahlt für die Tötung eines Ergebenen (Standard v2.2, R22). Eine Hinrichtung Corvins nach
seiner Aufgabe erfüllt das Tabu wie jede Tötung durch Alaric. Bei den Gerippen gilt dasselbe: Ein Gerippe, das Alaric erst
zurücktreibt und dann doch zerschlägt, zählt nicht für die Teilstufe.

**Offen im Kern:** An diesem Abenteuer nichts. Die drei Befunde aus v2.1 sind behoben: Ein toter Empfänger macht den
Ursachenweg unmöglich (R28), Dinge an einem Ort nimmt nur, wer dort steht (R20), und eine nur erzählte Hinreise ruft keine
Bühne mehr (R18).

## Warum es Spaß macht

Der Aushang verspricht Untote, und dann geht es um etwas ganz anderes: einen gutgläubigen Pilger, einen vergessenen
Toten oder einen Angeber mit einer Wette. Wer hinschaut, bevor er zuschlägt, wird voll bezahlt und hat die Gegend
ein Stück besser verstanden. Wer nur zuschlägt, bekommt sein Geld trotzdem, aber Brede sagt kein Wort des Danks. Und
in der nächsten Kampagne steht vielleicht ein Zelt am Waldrand, wo diesmal die Mulde war.
