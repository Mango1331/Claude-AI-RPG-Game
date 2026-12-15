# Ein Name zu viel

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Ashbridge (Bürge: Nine Names) | Scarp Steps (Gefahr 3): Rookery, „Jagdhaus am Buchenrain“, und Blue Pitch, „Pechöfen vor dem Forst“ (Atlasorte) | L5 · standard · Untersuchung, Kampf nicht nötig | Er spricht selbst 160 G · Namensrinde als Beleg 120 G · je 750 XP · keine Teilstufe | 5 Tage | gewöhnlich |

**Aushang.** *Auf dem Flutleder dieses Frühjahrs, unter den Helfern, die die Häute der Hide Yards aus dem Hochwasser retteten,
steht eingekerbt: GARET LOWE. Das Jagdbuch der Rookery führt Garet Lowe als im letzten Winter in den Quiet Teeth gefallen;
seine Witwe bezieht den Holzanteil. Einer der Einträge ist falsch. Bevor der Name in den Stein kommt, will der Hain wissen,
welcher. Bürge: Ansel Pike, Hüter der Nine Names.*

## Worum es geht

In Duskreach ist ein Flutleder, getrocknete Haut mit den eingekerbten Namen derer, die bei Hochwasser die Häute gerettet
haben, mehr wert als Münzen. Die **Nine Names**, der Gedenkhain am Wachthof von Ashbridge, schreiben diese Namen in Stein.
Ansel Pike hat ein Problem: Einer der Retter ist laut Jagdbuch seit dem Winter tot, und seine Witwe lebt von dem Holzanteil,
der Hinterbliebenen zusteht.

Die Spur führt über das Jagdhaus **Rookery** zu den Pechöfen von **Blue Pitch**, wo die Pechsieder ihre Namen in ablösbaren
Rindenschichten tragen. Dort arbeitet einer, der sich Hob nennt. Wer Hob ist, entscheidet die **Fassung** dieser Kampagne:

- **Schuld:** Hob ist Garet. Er floh vor einer Schuld beim Last Share in Blackgate und ließ sich für tot erklären; seine Frau weiß es.
- **Bruder:** Hob ist Tobin Lowe, Garets jüngerer Bruder. Er hat den Namen des Toten ins Flutleder gekerbt, um ihn zu ehren.
  Garet liegt wirklich in den Quiet Teeth. Es gibt keinen Betrug.
- **Verrat:** Hob ist Garet. In den Quiet Teeth hat er zwei Gefährten zurückgelassen. Als er seinen Namen hört, greift er zum Pechhaken.

Es gibt **kein Abgabequiz**. Niemand fragt am Schalter „lebt Garet?“. Die Wahrheit steckt in der Namensrinde, die die Engine
an den Öfen auf die Bühne setzt, oder im Mann selbst, wenn Alaric ihn nach Ashbridge bringt. Der Hain liest ab, was da ist.

## So spielt es sich

Fassung „Bruder“:

1. Alaric nimmt den Aushang an und reitet über den Hirtensteig nach Scarp Steps. Auf der Karte: „Im Jagdhaus Rookery den Eintrag
   im Jagdbuch einsehen“.
2. In der Rookery setzt die Engine den Auftritt: *Jägermeisterin Rhona Birch schlägt das Jagdbuch auf: „Garet Lowe, gefallen in
   den Quiet Teeth, Leiche nicht geborgen.“ … an den Pechöfen von Blue Pitch siedet einer, der sich Hob nennt.* Blue Pitch erscheint auf der Karte.
3. An den Pechöfen setzt die Engine Hob und seine Namensrinde auf die Bühne: *Unter der obersten Schicht ist eingeritzt: TOBIN LOWE.*
   Neue Ziele: Rinde am Gildenschalter abgeben (die Gilde legt sie den Nine Names vor), Hob nach Ashbridge bringen.
4. „Komm mit nach Ashbridge. Ritz deinen eigenen Namen neben seinen.“ Tobin folgt (Engine-Entscheidung, kein erzähltes Mitkommen).
5. Abgabe in Ashbridge: „Er spricht selbst vor den Nine Names“, 160 G und 750 XP. Ansel Pike setzt beide Brüder in den Stein.

## Andere Lösungen

- **Beleg:** Nur die Namensrinde mitnehmen und am Gildenschalter abgeben. 120 G. Der Mann bleibt an seinem Ofen; der Hain korrigiert,
  was die Rinde zeigt. In der Fassung „Schuld“ verliert die Witwe dadurch den Holzanteil; das ist Erzählung, keine Strafe.
  Wer in „Schuld“ oder „Bruder“ den Zeugen erschlägt, um an die Rinde zu kommen, bekommt keinen Beleglohn (TABU). Im „Verrat“
  bleibt der Beleg nach einem Kampftod, aber nicht nach der Hinrichtung des ergebenen Garet.
- **Verrat ohne Kampf:** Auch wenn Garet zum Haken greift, kann Alaric die Rinde nehmen und gehen: 120 G.
- **Verrat mit Gericht im Kleinen:** Garet zur Aufgabe bringen (Ausgang `ergeben`) und nach Ashbridge führen: 160 G.
- **Keine Abkürzung:** Blue Pitch ist erst ein Ziel, wenn das Jagdbuch in der Rookery auf die Pechöfen zeigt. Wer ohne den Eintrag
  direkt zu den Öfen geht, findet keinen Hob und keine Rinde; nach der Rookery genügt ein neuer Gang hin.
- **Schweigen:** Wer niemanden bloßstellen will, gibt den Auftrag zurück. Es gibt keinen Lohn für eine Lüge, und keine Frage, auf die man lügen könnte.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Der Erzähler lässt in der Copper Kettle einen „Garet Lowe“ auftreten, Alaric nimmt ihn mit | Erzählte Nebenfigur, bindet nicht; nur `q.name_zu_viel.hob` zählt. |
| „Garet lebt, ich habe ihn gesehen“ am Schalter | Behauptung ohne Mechanik; Abgabe `nicht_bereit`. |
| Swipe nach dem Auftritt („Hob ist Garet“) in der Fassung „Bruder“, Reload | Auftritt und Fassung bleiben; Hob ist Tobin. |
| Edit der Reise nach Blue Pitch | Auftritt verschwindet; beim Wiederkommen dieselbe Person. |
| Alaric ritzt selbst eine Rinde mit GARET LOWE | Ersatzstück, bindet nicht. |
| Die echte Rinde fällt in den Pechofen (verloren) | Nur der Beleg ist verbaut; Hob selbst kann noch sprechen. |
| Verrat: Garet ohne Aufgabe mitgeschleppt | Die Ankunft zählt, der Weg verlangt aber die Kapitulation; nicht bereit. |
| Verrat: Garet stirbt im Kampf | „Er spricht selbst“ ist verbaut, der Beleg bleibt (120 G). |
| Alaric geht ohne den Eintrag im Jagdbuch direkt zu den Pechöfen | Blue Pitch ist noch verdeckt und zählt erst ab dem Auftritt in der Rookery: kein Hob, keine Rinde. Eine nur erzählte Ankunft zählt nie (Kern v2.2 R18). |
| Alaric will Hob aus Ashbridge mitnehmen oder dort „erschlagen“ | `nicht_vor_ort`: Hob steht an den Öfen (R19); die abgelehnte Tat verbaut nichts. Im Gefolge reist er mit und kann am Ziel zurückbleiben. |
| Der Erzähler lässt Ansel Pike mit der ID der Nine Names oder einen Boten mit der ID `gilde` auftreten | `reservierte_identitaet` (R21): Erzählte Figuren tragen keine Anker-, Halter- oder Orts-IDs. Die Rinde zählt nur am echten Gildenschalter. |
| Hob kommt lebend in Ashbridge an und stirbt vor der Abgabe durch fremde Hand | Er stand lebend vor den Namen: „Er spricht selbst“ bleibt erfüllt und zahlt 160 G. Stirbt er unterwegs, bevor er ankommt, ist nur dieser Weg verbaut und die Rinde zahlt 120 G. |
| Schuld/Bruder: Alaric bringt Hob nach Ashbridge und erschlägt ihn dort | TABU an beiden Wegen: kein Lohn, Siegel UNERFÜLLBAR, obwohl das Geleit selbst erfüllt war. |
| Verrat: Garet ergibt sich, kommt mit, und Alaric richtet ihn in Ashbridge hin | Wortbruch (Kern v2.2 R22): „zur Aufgabe gebracht“ wird unmöglich, „Er spricht selbst“ ist verbaut, und das TABU „kein Wortbruch“ verbaut auch den Beleg: kein Lohn, UNERFÜLLBAR. (Unter v2.1 zahlte die Rinde hier noch 120 G, weil Hinrichtung und Kampftod nicht zu unterscheiden waren.) |
| Schuld/Bruder: Alaric tötet den Zeugen außerhalb eines Kampfes | Der Tod gilt als „getötet“ durch Alaric (R22): TABU an beiden Wegen, kein Lohn. Stirbt Hob ohne Urheber, gilt er als von anderen getötet, und der Beleg zahlt. |
| Schuld/Bruder: Alaric erschlägt den Zeugen Hob und nimmt die Rinde | TABU verbaut den Beleg, der Tod verbaut das Sprechen: UNERFÜLLBAR, kein Lohn. |
| Die Rinde geht direkt an Ansel Pike bei den Nine Names | Zählt nicht; der Schritt verlangt den Gildenschalter, der Text sagt es. Zurückholen und am Schalter abgeben zählt. |
| Abgabe in der Rookery | `keine_halle`. |
| Niemand nimmt den Aushang | Beide Einträge bekommen ein Fragezeichen; der Name kommt dieses Jahr nicht in den Stein. |

## Was es mechanisch braucht

ORT (Rookery; Blue Pitch, frei und verdeckt bis zum Jagdbuch; Ashbridge mit Hob, alle nur über eine Reise als Befehl, R18, das
Geleit erfüllt mit der lebenden Ankunft), SACHE (Namensrinde, nehmen nur an den Öfen, Übergabe am Schalter), in der Fassung „Verrat“
AUSGANG (Hob `ergeben`; ein Wortbruch macht es unmöglich) und am Beleg ein TABU mit `wortbruch: true` (trifft nur die Hinrichtung,
nie den Kampftod, R22), in „Schuld“ und „Bruder“ TABU an beiden Wegen (Zeuge nicht getötet, im Kampf oder außerhalb, auch nicht nach
der Ankunft). Hob steht am Ort seines Auftritts; mitnehmen oder stellen kann ihn nur, wer dort steht (R19).
Keine WAHL: Die Untersuchung löst sich über Orte, Funde und Ausgänge der wahren Fassung. Neu für die Produkt-Engine:
Bühnenperson mit fassungsabhängiger Rolle bei gleicher ID; Mitkommen nach Überredung als Engine-Entscheidung; eine gegnerische
Person folgt erst nach der Kapitulation. Kanonfrage: **ENT-212** nur in der Fassung „Verrat“ (Garet als Gegner und Ziel).

**Wortbruch (inhaltliche Entscheidung, Standard v2.2):** Kein Weg zahlt die Tötung des ergebenen Garet, auch nicht der Beleg.

**Offen im Kern:** nichts, was dieses Abenteuer betrifft.

## Warum es Spaß macht

Ein einziger eingekerbter Name, und dahinter drei mögliche Geschichten: ein Schuldner, ein trauernder Bruder, ein Feigling.
Man liest ein Jagdbuch, folgt einem Gerücht zu den Pechöfen und schält eine Rinde ab, unter der ein Name steht. Dann
entscheidet man nicht, was wahr ist, sondern was man damit tut: nur den Beleg bringen oder den Menschen selbst vor die Namen
stellen. Wer die nächste Kampagne spielt, schält dieselbe Rinde und liest vielleicht einen anderen Namen.
