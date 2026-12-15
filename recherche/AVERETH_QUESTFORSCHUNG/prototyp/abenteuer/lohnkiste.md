# Die Lohnkiste vom Steinbruchpfad

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Ashbridge (Auftraggeber Flint & Bell) | Mossback Rise (Gefahr 3), Quarrymen’s Hut und Old Quarry am Alten Steinbruchpfad (Atlasorte) | L6 · standard | Pfad sicher 160 G · Söldner: Cade in die High Keep 180 G · Kiste allein 80 G · 900 XP (Teil 450) | 4 Tage | gewöhnlich, nur in der Lage „Goblinzüge am Steinbruchpfad“ |

**Aushang.** *Überfall am Alten Steinbruchpfad: Die Lohnkiste für die Kalkbrecher in den Quarry Hills ist fort. Der Fuhrmann
liegt mit gebrochenem Arm in der White Ward und schwört auf Goblins, kleine Gestalten, Federpfeile, Gekreisch. Flint & Bell
zahlt für die Kiste und dafür, dass der Pfad wieder sicher ist. Die Spur beginnt an der alten Quarrymen’s Hut.
— Orrin Flint, Schmiedehof am Osttor*

## Worum es geht

Ashbridge lebt von Brückenzoll, Gerbern und Knochenleim, und die Gerber brauchen Kalk. Der Kalk kommt über den Alten
Steinbruchpfad (Ashbridge – Mossback Warrens – Scarp Hold) aus den Quarry Hills. **Orrin Flint** vom Schmiedehof Flint & Bell
verpachtet den Kalkbrechern ihr Werkzeug und zahlt ihnen den Lohn aus; die Kiste dafür wurde unterwegs geraubt. Das Abenteuer
gehört zur Lage „Goblinzüge am Steinbruchpfad“ (Stufe Anzeichen): Alle in Ashbridge halten Mossback für die Ursache.

Wer es wirklich war, entscheidet die **Fassung** dieser Kampagne, fest ab dem Aushang:

- **Späher:** Zwei Goblinspäher aus den Mossback Warrens (Anker `goblin`, Stufe 5 und 6) haben die Kiste in den aufgegebenen
  Kalkbruch geschleppt. In der Hütte findet Alaric nur ihre Spuren.
- **Söldner:** Cade Murrow und zwei Söldner zwischen zwei Verträgen (Personenvorlage `bandit`, Stufe 6 und 4) haben sich
  kalkweiß geschminkt und Goblinmasken aus Fell und Krähenfedern getragen. Sie sitzen in der Hütte und zählen.

Ist die Lage aktiv, folgt die Fassung ihrer Ursache (Schutzgeldbande → Söldner); sonst zieht der Planer sie aus Saat und ID.
Swipe, Edit und Reload ändern sie nie. Die Fassung zeigt sich nur über das, was in der Hütte auf der Bühne steht.

## So spielt es sich

Fassung „Söldner“:

1. Alaric nimmt den Aushang an und geht den Steinbruchpfad hinaus. Auf der Karte: „Die Spur an der alten Steinbrecherhütte aufnehmen“.
2. Ankunft an der Quarrymen’s Hut. Die Engine setzt Cade, seine zwei Leute und die Kiste auf die Bühne. Satz für den Erzähler:
   *In der Hütte zählen drei Männer mit kalkweiß bemalten Gesichtern Münzen aus der Lohnkiste; Masken aus Fell und Krähenfedern
   hängen am Haken.* Neue Ziele erscheinen: Cade bezwingen, Cade zur Aufgabe bringen, Cade nach Ashbridge bringen, Kiste übergeben.
3. „Ich nehme eine Maske vom Haken und frage, wie viel die Goblins diesmal verdient haben.“ Cade zieht. Die Engine führt den
   Kampf; nach dem zweiten Treffer wirft Cade den Säbel weg (`ergeben`).
4. „Die Kiste nehme ich. Und du kommst mit in die High Keep.“ Kiste in Alarics Hand, Cade im Gefolge.
5. In Ashbridge am Schalter: Weg „Cade der High Keep übergeben, Kiste zurück“ zahlt 180 G und 900 XP; die Kiste geht über die
   Gilde an Flint & Bell.

Fassung „Späher“: In der Hütte nur Kalkstaub, ein Pfeil mit Krähenfedern und kleine nackte Fußspuren. Die Karte zeigt den
neuen Ort Old Quarry. Dort hocken die zwei Späher um die aufgebrochene Kiste. Erlegen oder verjagen (beides zählt), Kiste
nehmen, heim: 160 G.

## Andere Lösungen

- **Kampf:** Späher erlegen oder verjagen bzw. Cade erschlagen oder verjagen, Kiste zurück: „Pfad sicher“, 160 G.
- **Gnade ohne Gericht:** Cade ergibt sich, Alaric lässt ihn laufen und nimmt nur die Kiste: ebenfalls „Pfad sicher“, 160 G.
  Wer ihn zusätzlich in die High Keep bringt, bekommt den Anteil des Kronzolls: 180 G.
- **Leise:** Die Kiste nachts aus dem Bruch oder der Hütte holen, ohne die Täter zu stellen. Das ist die Teilstufe „Nur die Kiste“
  (80 G, 450 XP), ausdrücklich als Teil abgegeben: Die Kalkbrecher haben ihren Lohn, aber der Pfad ist nicht sicher. Die Kiste steht
  in beiden Fassungen am Ort (Bruch bzw. Hütte), nicht in der Hand eines Gegners; deshalb bleibt das leise Holen möglich. Ein lebender,
  unbezwungener Gegner würde sie nach Kern v2.2 nicht hergeben (`geber_wehrt_sich`).
- **Keine Abkürzung:** Der Old Quarry ist erst ein Ziel, wenn die Hütte die Spur zeigt. Wer ohne sie direkt in den Bruch geht,
  findet dort nichts; nach der Hütte genügt ein neuer Gang hinauf.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Der Erzähler beschreibt in der Söldnerfassung angreifende Goblins, Alaric erschlägt einen | Erzählte Nebenfigur, bindet nicht; Cade bleibt das Ziel. Ein erzählter zweiter „Cade“ mit reservierter ID wird abgelehnt. |
| Swipe nach dem Auftritt („Goblins! Es sind doch Goblins!“), Reload | Fassung und Auftritt bleiben; Cade ist weiter ein Mensch der Vorlage `bandit`. |
| Alaric kauft am Bell Market eine ähnliche Kiste | Ersatzstück bindet nicht. Verkauft er die echte Kiste an The Dry Scale und kauft sie zurück, bindet sie wieder (ENT-440). |
| Alaric geht ohne die Spur der Hütte direkt zum Old Quarry | Der Bruch ist noch verdeckt und zählt erst ab dem Auftritt in der Hütte: keine Späher, keine Kiste. Nach der Hütte zählt die nächste Ankunft. |
| Der Erzähler lässt Alaric zur Hütte und gleich weiter in den Bruch gehen (nur erzählt, auch in der gewählten Variante) | Zählt nicht und ruft niemanden, auch nicht an der Hütte: Nur eine Reise als Befehl ist eine Ankunft (Kern v2.2 R18). Alaric steht weiter in Ashbridge. |
| Alaric will die Kiste aus Ashbridge „nehmen“ oder sie „an die Gilde“ geben, ohne sie zu halten | `nicht_vor_ort` bzw. `nicht_in_der_hand`: Die Kiste liegt im Bruch; an den Schalter geht nur, was Alaric in der Hand hat (R19, R20). |
| Der Erzähler lässt einen „Gildenboten“ mit der ID `gilde` oder Orrin Flint mit der Anker-ID auftreten | `reservierte_identitaet`: Erzählte Figuren tragen keine Halter- oder Anker-IDs (R21). Die Übergabe an die Gilde verlangt weiter eine Halle (`keine_halle`). |
| Alaric will Cade aus Ashbridge stellen oder mitnehmen | `nicht_vor_ort`: Cade sitzt in der Hütte (R19). |
| Eine fremde Kompanie erschlägt einen Späher | Der Vollweg ist unmöglich (nicht Alarics Tat); Siegel NUR TEILSTUFE, mit der Kiste TEILSTUFE. Die Kiste zahlt die Teilstufe ohne Extrawunsch. |
| Die Kiste stürzt in den Kalksee (verloren) | Siegel UNERFÜLLBAR; keine Zahlung, auch keine Teilstufe. |
| Edit der Reise vor der Hütte | Auftritt verschwindet; beim nächsten Erreichen entstehen dieselben IDs. |
| Cade fällt im Kampf | „High Keep“ ist verbaut, „Pfad sicher“ bleibt. |
| Der Erzähler lässt Alaric mit dem gefangenen Cade in Ashbridge ankommen | Zählt nicht: Eine erzählte Ankunft nimmt niemanden mit und bewegt Alaric nicht; am Schalter `keine_halle`. Erst die Reise als Befehl zählt. |
| Cade ergibt sich und stirbt unterwegs durch fremde Hand | Kein Wortbruch: „High Keep“ ist verbaut (er kam nicht lebend an), „Pfad sicher“ zahlt 160 G. |
| Alaric tötet den gefangenen Cade, unterwegs oder nach der Ankunft in Ashbridge, im Kampf oder außerhalb | Wortbruch (Kern v2.2 R22): „zur Aufgabe gebracht“ und „bezwungen“ werden unmöglich („nach der Aufgabe getötet“), „High Keep“ und „Pfad sicher“ sind verbaut, auch wenn das Geleit schon erfüllt war. Die Kiste zahlt nur die Teilstufe (80 G). |
| Niemand nimmt den Aushang | Flint & Bell zahlt den Lohn aus eigener Tasche, die nächste Kiste fährt mit Wachen. Kein Schaden durch Zeit. |
| Nur die Kiste (Teilstufe) abgegeben | 80 G. Die Lage „Goblinzüge“ läuft weiter, die Täter sind noch da; sie endet nur über „Pfad sicher“ oder „High Keep“. |

## Was es mechanisch braucht

ORT (Hütte; Bruch, frei und verdeckt, zählt erst ab der Spur in der Hütte; Ashbridge mit Cade; alle nur über eine Reise als Befehl,
R18, das Geleit nur mit lebendem Gefangenen), AUSGANG (zwei Späher `getoetet`/`geflohen`; Cade bezwungen bzw. `ergeben`; ein Wortbruch
macht beide unmöglich, R22), SACHE (Kiste, nehmen nur am Ort, Übergabe am Schalter aus der Hand, ENT-436/440, R19/R20). Bühnenwesen
stehen am Ort ihres Auftritts; Cade reist als Gefangener mit (R19). Neu für die Produkt-Engine: Lage als Voraussetzung und Fassung aus
der Lagenursache; Gefangener als einziger Schützling; Kapitulation von Personen; Bühnenwesen dürfen nicht zugleich für eine
Goblinjagd in Mossback Rise zählen (der Prototyp-Kern schließt reservierte `q.`-IDs schon aus; der Angriffstest prüft es).
Kanonfrage: **ENT-212** für die Söldnerfassung.
Goblins bleiben Kreaturen ohne Kapitulation; Verhandeln mit den Spähern ist erzählbar, zahlt aber nicht.

**Wortbruch (inhaltliche Entscheidung, Standard v2.2):** Kein Weg zahlt die Tötung eines Gefangenen. Die Teilstufe zahlt nach einem
Wortbruch weiter die Kiste (80 G): Sie bezahlt die Rückgabe an die Kalkbrecher, nicht die Tat.

**Offen im Kern:** Ein verjagter Goblinspäher, den Alaric später doch erschlägt, gilt dem Kern v2.2 als Wortbruch („nach dem Abzug
getötet“); „Pfad sicher“ wird dann unmöglich, obwohl der Schritt Tod und Flucht gleich zählt. Goblins geben kein Wort. Der Kernbefund
steht als todo-Test bei „Die Krähen von Marl Watch“.

## Warum es Spaß macht

Alle sagen Goblins, und vielleicht stimmt es. Man steht in einer leeren Hütte, liest Fußspuren im Kalkstaub und folgt ihnen
in einen weißen Bruch, oder man öffnet die Tür und sieht drei Männer, die sich gerade die Schminke aus dem Gesicht wischen.
Dann die eigentliche Frage: den Söldner, der aufgibt, laufen lassen oder ihn an den Leuten vorbei, die er bestohlen hat, in
die High Keep führen. In der nächsten Kampagne sind es vielleicht wirklich Goblins.
