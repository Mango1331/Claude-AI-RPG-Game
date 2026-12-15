# Zöllner im leeren Turm

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Ashbridge | Miller’s Run (Gefahr 2), Marl Watch am Eisenweg (Atlasort, als Einmalstätte besetzt) | L4 · standard | Mabry vor dem Kronzoll 140 G · Turm geräumt 120 G · Zollkiste allein 60 G · 600 XP (Teil 300) | 4 Tage | gewöhnlich |

**Aushang.** *Am Marl Watch, dem leeren Turm am Eisenweg, hängt eine Kette quer über der Straße. Fremde nehmen dort den
Fuhrleuten aus Redhurdle einen „Turmzoll“ ab, den die Krone nie verordnet hat. Der Kronzoll zahlt für einen freien Turm und
mehr, wenn die Zöllnerin lebend vor ihm steht. Für Gerede zahlt niemand. — Crown Toll, Kronzoll am Brückenkopf, Ashbridge*

## Worum es geht

Der Eisenweg verbindet Lantern Ridge, Redhurdle und Ashbridge; auf ihm kommt das Moorerz aus den Sortierhöfen von Redhurdle
in die Stadt. Seit die Fuhrhöfe Knechte entlassen haben, sitzt eine kleine Bande im leeren Wachturm Marl Watch: **Mabry
Tollhand**, eine ehemalige Fuhrmeisterin (Personenvorlage `bandit`, Stufe 5), und drei entlassene Wagenknechte (`bandit`, Stufe 3).
Sie spannen eine Kette über die Straße und kassieren. Der **Crown Toll** in Ashbridge sieht darin einen Angriff auf das Zollrecht
der Krone.

Der Turm ist eine **Einmalstätte**: eine Ebene mit eigener Instanz und ohne Erneuerung, mit zwei Feldern (die Knechte, Mabry als
Kopf). Sie entsteht mit dem Aushang, nicht vorher. Wer sie räumt, räumt sie für immer, auch wenn es andere sind. Das Feld „Mabry“
und die Person Mabry sind dasselbe: Wer das eine entscheidet, entscheidet das andere. Wer Mabry zur Aufgabe bringt, kann sie als
Gefangene vor den Kronzoll führen.
Es gibt keine Fassungen; die Spannung liegt in der Entscheidung, wie man den Turm nimmt.

Wer zuvor „Die Krähen von Marl Watch“ erledigt hat, kennt den Turm schon: Er blieb nicht lange leer.

## So spielt es sich

1. Alaric nimmt den Aushang an. Auf der Karte stehen „Zum Marl Watch“ und „Den Turm räumen“.
2. „Ich folge dem Eisenweg bis zur Kette.“ Bei der Ankunft setzt die Engine die Zollkiste und Mabry Tollhand auf die Bühne;
   die Felder der Einmalstätte, die mit dem Aushang entstanden ist, stehen bereit. Sätze für den Erzähler: *Die Kette über dem
   Eisenweg hängt an einem Ring in der Turmmauer. Neben der Treppe steht die eisenbeschlagene Zollkiste.* und *In der Tür steht
   Mabry Tollhand, die Daumen im Gürtel, und verlangt den Turmzoll.* Nun erscheinen die verdeckten Ziele: Mabry stellen, Mabry
   abführen, Zollkiste.
3. „Ich sage ihr, dass der Kronzoll sie hängen sieht, wenn sie kämpft, und ziehe das Schwert.“ Die Engine führt den Kampf.
   Die Knechte laufen davon (Feld „knechte“ aufgelöst), Mabry kapituliert nach dem ersten Treffer (`ergeben`); damit ist auch ihr
   Feld „mabry“ aufgelöst, die Engine koppelt beides.
4. „Mabry, du kommst mit.“ Sie folgt; die Reise nach Ashbridge bucht sie als Mitreisende.
5. Am Schalter: Weg „Mabry vor dem Kronzoll“ zahlt 140 G und 600 XP. Dass der Turm nebenbei auch geräumt ist, zahlt nicht
   doppelt: Es gilt der vorab höhere Weg.

## Andere Lösungen

- **Sturm:** Den Turm räumen. Getötet, geflohen und ergeben zählen gleich; die Gutschrift geht an Alaric, wenn er mindestens die
  Hälfte der Felder oder den Kopf (Mabry) auflöst. Weg „Turm geräumt“, 120 G. Wer Mabry nach ihrer Kapitulation selbst tötet, bekommt
  dafür keinen Räumungslohn.
- **Nur die Anführerin:** Mabry zur Aufgabe bringen und abführen, ihre Leute laufen lassen. Die Stätte bleibt dann ungeräumt,
  der volle Lohn von 140 G gilt trotzdem.
- **Teilstufe:** Wer nur die Zollkiste aus dem Turm holt und sie ausdrücklich als Teil abgibt, bekommt 60 G und 300 XP; das
  Geld geht über die Gilde an die Fuhrleute zurück. Sind beide Vollwege verbaut, zeigt die Karte NUR TEILSTUFE, und die Kiste
  zahlt ohne Teilwunsch.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Der Erzähler lässt Mabry „durch die Hintertür entkommen“ | Behauptung ohne Mechanik; ein Ausgang aus der Antwortphase wird abgelehnt (`nur_befehlsphase`). Mabry steht noch im Turm. |
| Mabry fällt im Kampf (getötet statt ergeben) | Weg „vor dem Kronzoll“ ist verbaut („Ausgang ‚getötet‘ erfüllt dieses Ziel nicht“), „Turm geräumt“ bleibt offen. |
| Mabry ergibt sich, Alaric geht ohne sie | „Mabry Tollhand folgt ihm nicht“; der Geleitschritt bleibt offen, bis sie im Gefolge reist. |
| Swipe nach der Kapitulation, Reload | Die Kapitulation steht in der Spielernachricht und bleibt. |
| Abgabe in Redhurdle | `keine_halle`: Redhurdle hat keine Gildenhalle. |
| Fremde räumen den Turm, bevor jemand den Aushang nimmt | Beide Vollwege sind im selben Datensatz gesperrt (die Stätte kehrt nicht wieder, Mabry ist abgeführt). Der Aushang bleibt hängen, solange die Zollkiste noch zu holen ist, und trägt am Brett den Hinweis NUR TEILSTUFE (Kern v2.2 R30). Nach der Annahme zeigt die Karte sofort NUR TEILSTUFE; die verdeckten Mabry-Schritte melden neutral „nicht mehr erreichbar“, ihr Text bleibt verdeckt (R26). Am Turm steht Mabry nicht mehr in der Tür (R27). Die Kiste zahlt 60 G. |
| Alaric räumt den Turm, bevor er den Aushang nimmt | Die Räumung zahlt nie (vor der Annahme), Mabry ist dabei gefallen, das Geleit verbaut. Nur die Zollkiste, nach der Annahme gebracht, zahlt die Teilstufe. Der Grund auf der Karte lautet „von Alaric vor der Annahme geräumt; die Stätte kehrt nicht wieder“ (R30). |
| Mabry ergibt sich, und Alaric tötet sie danach (im Kampf oder außerhalb) | Wortbruch (R22): Das Geleit ist verbaut („nach der Aufgabe getötet“). Der Turm ist zwar geräumt, aber das TABU „kein Wortbruch“ verbaut auch „Turm geräumt“. Die Zollkiste zahlt die Teilstufe (60 G). Fällt Mabry ohne Kapitulation im Kampf, zahlt „Turm geräumt“ 120 G. |
| Mabry stirbt außerhalb eines Kampfes (ein Bolzen der Streife oder Alarics Hand) | Ihr Feld ist mit diesem Urheber aufgelöst (R22, R23). Durch die Streife: Geleit verbaut, die Räumung bleibt über die Hälfteregel möglich. Durch Alaric ohne vorige Kapitulation: kein Wortbruch, „Turm geräumt“ zahlt. |
| Alaric will Mabry aus Ashbridge stellen, ihr Feld auflösen, sie mitnehmen oder die Zollkiste von dort nehmen | `nicht_vor_ort` (R19, R20): Mabry und die Kiste sind am Turm; an die Gilde geht nur, was Alaric in der Hand hat (`nicht_in_der_hand`). |
| Die Knechte aus Ashbridge „vertreiben“ (Feld ohne Person) | Kernbefund: Der Kern nimmt das Feld an, weil die Stätte keinen Engine-Ort trägt; nur das an Mabry gekoppelte Feld prüft den Ort. |
| Zwei Abgaben | genau eine Auszahlung, auch wenn beide Wege erfüllt sind. |
| Niemand nimmt den Aushang | Die Bande zieht mit der Kiste Richtung Lantern Ridge weiter; der Turm steht wieder leer. Kein Schaden durch Zeit. |
| Eine Streife räumt den Turm, nachdem Alaric angenommen hat | „Turm geräumt“ ist verbaut: Die Einmalstätte kehrt nie wieder. Hat die Streife Mabry abgeführt, ist auch ihr Geleit verbaut, und ihr Auftritt in der Tür entfällt. Siegel NUR TEILSTUFE; die Kiste zahlt 60 G ohne Teilwunsch. |
| Eine Streife nimmt Mabry fest, während Alaric im Turm steht | Ihr Ausgang ist entschieden (ergeben, aber nicht vor Alaric): Geleit verbaut. Vertreibt Alaric die Knechte, bekommt er die Räumung nach der Hälfteregel (120 G). |
| Jemand will die Besatzung auflösen, bevor „Zöllner“ aushängt (etwa während „Die Krähen von Marl Watch“) | `keine_ebene`: Die Stätte entsteht erst mit dem Aushang; am Einstiegsturm stehen nur die Krähen. |
| Der geräumte Turm, Tage später | Bleibt leer. Die Stätte wird nie erneuert, auch nicht in der Brettsimulation. |

## Was es mechanisch braucht

ORT (Marl Watch; Ashbridge mit Mabry im Gefolge; beides nur über eine Reise als Befehl, R18), AUSGANG (Einmalstätte als Ebene mit
Räumungsgutschrift, angelegt mit dem Aushang, nach Fremdräumung verbaut; Mabry `ergeben`; als Bedingung ihres Auftritts: Feld
„mabry“ nicht schon von anderen aufgelöst, im Weltzustand auch vor der Annahme, R27), SACHE (Zollkiste, nehmen nur am Turm, Übergabe
am Schalter aus der Hand, R20) und am Weg „Turm geräumt“ ein TABU `{ziel: Mabry, wie: getötet, wortbruch: true}` (R22). Mabrys Ausgang
und ihr Feld sind in beide Richtungen gekoppelt, auch über einen Tod außerhalb des Kampfes (R23); wer an ihr handelt, muss am Turm
stehen (R19). Neu für die Produkt-Engine: Einmalstätte mit `reset:null`, angelegt mit dem Aushang;
Kopplung von Mabrys Ausgang an das Feld der Stätte; Gefangene als einziger Schützling dieses Vertrags; Kapitulation von Personen.
Kanonfrage: **ENT-212** (Personen als Vertragsziele), dazu der Brettschutz nach ENT-293/301.

**Wortbruch (inhaltliche Entscheidung, Standard v2.2):** Kein Weg zahlt die Tötung der ergebenen Mabry, auch nicht die Räumung, die
ihre Kapitulation mitgetragen hat. Die Teilstufe zahlt weiter die Zollkiste: Sie bezahlt die Rückgabe an die Fuhrleute, nicht die Tat.

**Offen im Kern:** Das ungekoppelte Feld „knechte“ prüft keinen Ort; die Einmalstätte trägt im Kern keinen Engine-Ort, eine
Feldauflösung aus Ashbridge wird angenommen. Und die Räumungsgutschrift einer Ebene sieht keinen Wortbruch an einem gekoppelten Feld
(R22 gilt für Ziel-, Populations- und Feldfragen, nicht für die Ebene); dieses Abenteuer sperrt den Fall selbst mit dem TABU.
Beides steht als todo-Test in den Angriffen.

## Warum es Spaß macht

Eine Bande, die man versteht: entlassene Fuhrleute, die sich ihren Lohn mit einer Kette über der Straße holen. Man kann
den Turm stürmen oder die Anführerin mit einem guten Treffer und einem besseren Satz zum Aufgeben bringen und sie dann
an der Kette vorbei nach Ashbridge führen, an den Fuhrleuten vorbei, denen sie das Geld abgenommen hat. Wer schon
die Krähen aus diesem Turm vertrieben hat, merkt: Die Welt hat sich seinen Sieg gemerkt.
