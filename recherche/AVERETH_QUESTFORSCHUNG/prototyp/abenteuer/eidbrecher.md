# Der Eidbrecher von Hollow Beacon

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Blackgate (Auftraggeber Contract Court) | Empty Signal (Gefahr 3), Hollow Beacon (Atlasort), Windpferch der Leuchtfeuerhirten (organischer Ort) | L9 · dangerous | Lebend vor Gericht 320 G · Bitte gewährt 260 G · Garnisonsrecht 220 G · je 2025 XP · keine Teilstufe | 5 Tage | gewöhnlich |

**Aushang.** *Gesucht: Hallam Rusk, Feldwebel der East Watch, eidbrüchig. Er hat seinen Posten am Hollow Beacon verlassen,
mit zwei Getreuen eine Glaskarawane auf der Fortstraße ausgeraubt und hält das ausgebrannte Leuchtfeuer auf der Blackstep-Höhe.
Tot genügt der Garnison. Das Contract Court zahlt mehr, wenn er lebend vor ihm steht.
— Contract Court, Vertragsgericht am Platz, Blackgate*

## Worum es geht

Blackgate ist eine Stadt der Verträge: Vertragsgericht, Rüstkammern, die Kapelle der Lost Company mit den Namen vermisster
Trupps. Von der East Watch blickt man zu den Höhenfeuern der Ostforts; eines davon, das **Hollow Beacon** in Empty Signal,
ist seit dem Winter dunkel. Sein Feldwebel **Hallam Rusk** (Personenvorlage `guard`, Stufe 9) hat den Eid gebrochen, mit zwei
Getreuen (`guard`, Stufe 6) eine Glaskarawane aus dem Dominion überfallen und sitzt nun im ausgebrannten Feuer.

Hallam hat eine **Bitte**: Alaric soll das Feuerbuch lesen, ehe er richtet. Die Hirten im Windpferch unter dem Kamm haben es
(die Ostforts pachten ihr Land von Hirten). Was im Buch steht, ist die **Fassung** dieser Kampagne, fest ab dem Aushang:

- **Wahr:** Hauptmann Ancel Garrow hat Öl und Ablösung gestrichen; drei Männer sind auf der Wache erfroren. Hallam brach den Eid,
  nachdem die Garnison ihren Teil des Vertrags gebrochen hatte.
- **Lüge:** Die Ablösung kam pünktlich. Hallam hat das Lampenöl an einen Glashändler verkauft; das Feuer ging aus, weil er es
  ausgehen ließ. Er hofft, dass niemand den Umweg macht.

Keine Antwort wird abgefragt. Die Fassung zeigt sich auf der Bühne, und der Spieler entscheidet danach, was er tut.

## So spielt es sich

1. Alaric nimmt den Aushang an und reitet über die Königsstraße nach Empty Signal.
2. Ankunft am Hollow Beacon. Die Engine setzt Hallam, die zwei Getreuen und die Kiste Dominion-Glas auf die Bühne. Satz für den
   Erzähler: *Hallam hebt die leere Hand: „Lies das Feuerbuch, ehe du mich richtest …“ Dann schiebt er die Kiste vor: „Oder nimm
   das Glas und lass uns über die Höhe ziehen.“* Auf der Karte erscheinen: Hallam stellen, Hallam töten, vor Gericht bringen,
   Feuerbuch einsehen, das geraubte Glas am Schalter abgeben (kein eigener Lohn) und das Angebot mit dem Vermerk „verbaut jeden Weg“.
3. „Ich lasse ihn sitzen und gehe zu den Hirten.“ Im Windpferch gibt die alte Hirtin Maud Fenwick das Feuerbuch heraus. In
   dieser Kampagne steht darin Garrows Siegel unter „Abgelehnt.“ Neue Ziele: Buch am Gildenschalter abgeben (die Gilde legt es dem
   Contract Court vor), Bitte gewähren.
4. Alaric kehrt zum Leuchtfeuer zurück. „Hallam, du kommst mit. Das Buch auch.“ Hallam gibt nicht auf; die Engine führt den Kampf,
   bei einem Drittel seiner Kraft wirft er das Schwert weg (`ergeben`). Er folgt.
5. Blackgate, Gildenschalter, Abgabe: „Lebend vor dem Contract Court“, 320 G und 2025 XP. Das Feuerbuch geht über die Gilde an den Hof;
   was der Hof daraus macht, ist Erzählung, der Lohn steht vorher fest.

## Andere Lösungen

- **Garnisonsrecht:** Hallam im Kampf töten. 220 G. Wer zuerst das Buch gelesen hat, weiß, wen er da tötet. Nimmt Alaric das
  Glas vom Toten mit, zieht der Schalter es bei der Abgabe ein; es geht an die Karawane zurück.
- **Die Bitte gewähren:** Feuerbuch holen und Hallams Bitte gewähren: Das Buch geht an den Hof, Hallam bleibt frei und wartet auf
  den Spruch. 260 G, ganz ohne Kampf. Das gegebene Wort verbaut Gericht und Garnisonsrecht, und wer Hallam erschlägt oder in die
  Flucht schlägt, verliert jeden Lohn: Die Bitte setzt voraus, dass Hallam bleibt. Eine gewährte Bitte nach einer Kapitulation ist
  erlaubt: Gnade nach dem Sieg. Fällt Hallam durch fremde Hand, bleibt die Bitte ein Weg (kein Wortbruch Alarics).
- **Bestechung:** Das Glas nehmen und Hallam ziehen lassen. Das ist eine echte, dunkle Wahl: Nach dem getippten Befehl schiebt Hallam
  die Kiste vor (ein Auftritt der Engine legt sie auf den Boden des Leuchtfeuers), Alaric nimmt sie dort und behält sie, jeder Weg ist
  verbaut, der Vertrag ist unerfüllbar. Ohne diese Wahl gibt der lebende, unbezwungene Hallam das Glas nicht her. Dieses Abenteuer hat keine Teilstufe: Jeder Weg ist schon eine ganze Tat, und eine Teilstufe
  müsste eigens gegen die Bestechung gesperrt werden. Nur auf diesem Weg bleibt das Glas bei Alaric.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Bestechung angenommen, Hallam danach trotzdem abgeführt | TABU: alle Wege verbaut, Siegel UNERFÜLLBAR, Abgabe `nicht_bereit`; das Glas bleibt bei Alaric. |
| Edit der Nachricht mit der Bestechung | Wahl und Glasübergabe verschwinden, die Wege sind wieder offen. Kein Orakel: Die Wahl deckt nichts Verdecktes auf, und die Fassung bleibt. |
| Bitte vor dem Feuerbuch, Handel vor dem Leuchtfeuer | `wahl_noch_nicht_moeglich`. |
| Alaric findet den Windpferch vor dem Leuchtfeuer | Der Windpferch ist noch verdeckt und zählt erst ab Hallams Auftritt: kein Feuerbuch, keine Bitte. Nach dem Leuchtfeuer zählt der nächste Besuch. |
| Der Erzähler lässt Alaric in den Windpferch gehen (nur erzählt) | Zählt nicht, kein Feuerbuch: Nur eine Reise als Befehl ist eine Ankunft und ruft den Auftritt (Kern v2.2 R18). |
| Alaric will Hallam vom Windpferch oder aus Blackgate aus stellen, töten oder mitnehmen | `nicht_vor_ort`: Hallam sitzt am Leuchtfeuer (R19). Als Gefangener im Gefolge reist er mit. |
| Bestechung aus Blackgate getippt | Die Wahl verbaut jeden Weg, die Kiste liegt aber am Leuchtfeuer: nehmen kann sie nur, wer dort steht (R19). Hält Alaric das Glas schon, bleibt es in seiner Hand. |
| Ein Getreuer erschlägt Hallam im Kampf (fremd) | Gericht und Garnisonsrecht unmöglich; das Feuerbuch mit der gewährten Bitte bleibt ein Weg. |
| Hallam nach Ashbridge statt nach Blackgate gebracht | Der Geleitschritt verlangt Blackgate; Abgabe in Ashbridge ist `nicht_bereit`. Weiter nach Blackgate zählt. |
| Der Erzähler lässt Alaric mit dem Gefangenen in Blackgate ankommen | Zählt nicht: Eine erzählte Ankunft nimmt niemanden mit und bewegt Alaric nicht; am Schalter `keine_halle`. Erst die Reise als Befehl zählt (320 G). |
| Der Erzähler lässt Hallam von einem Bolzen seiner Leute sterben | Tod aus der Antwortphase wird abgelehnt (`nur_befehlsphase`); Hallam lebt. |
| Bitte gewährt, dann Hallam erschlagen | Gebrochenes Wort: TABU verbaut „Bitte gewährt“, die Bitte verbaut Gericht und Garnison. Kein Lohn. Erschlagen kann Alaric ihn nur am Leuchtfeuer. |
| Hallam ergibt sich, und Alaric richtet ihn ohne Bitte hin (im Kampf oder außerhalb) | Wortbruch (R22): „ergeben“ und „getötet“ werden unmöglich („nach der Aufgabe getötet“), auch das Garnisonsrecht zahlt nicht; UNERFÜLLBAR. „Tot genügt der Garnison“ meint den Kampf, nicht die Hinrichtung eines Gefangenen. |
| Hallam entkommt Alaric im Kampf, danach Buch und Bitte | TABU: Die Bitte setzt voraus, dass Hallam bleibt; alle Wege verbaut, kein Lohn (vorher hätte der verlorene Kampf über das Buch 260 G gezahlt). |
| Glas vom Toten oder vom Ergebenen mitgenommen | Der Schalter zieht es bei jeder bezahlten Abgabe ein; Lohn des Weges, kein Gegenstand. Bei Alaric bleibt es nur über die getippte Bestechung, die jeden Weg verbaut. |
| Glas ohne Handelswahl vom lebenden, unbezwungenen Hallam genommen | `geber_wehrt_sich` (R20): Hallam gibt nichts her, auch nicht in der Erzählung. Das Glas bleibt bei ihm; die Bitte zahlt trotzdem. |
| Feuerbuch dem Contract Court direkt übergeben | Zählt nicht; der Schritt verlangt den Gildenschalter, der Text sagt es. Zurückholen und am Schalter abgeben zählt. |
| Hallam ergibt sich, Bitte gewährt, dann richtet Alaric den Gefangenen hin (im Kampf oder außerhalb) | Wortbruch: Der Tod nach der Kapitulation gilt als Tötung durch Alaric; das TABU verbaut „Bitte gewährt“, „ergeben“ wird unmöglich, kein Lohn. Stirbt Hallam durch fremde Hand, zahlt die Bitte weiter. |
| Bitte gewährt, Hallam hat sich nicht ergeben, und Alaric tötet ihn außerhalb eines Kampfes | Der Tod gilt als „getötet“ durch Alaric (R22): Das TABU greift, kein Lohn. Ohne Bitte zahlt derselbe Tod das Garnisonsrecht; stirbt Hallam ohne Urheber, gilt er als von anderen getötet. |
| Garnisonsrecht in Ashbridge statt in Blackgate abgegeben | Hängt an einer offenen Eigentümerentscheidung: Im Hallennetz (Standard, wie das Produkt) zahlt jede Gildenhalle, also auch Ashbridge; gilt „Abgabe in der aushängenden Halle“, lehnt Ashbridge mit `falsche_halle` ab und Blackgate zahlt. |
| Swipe nach dem Feuerbuch („das Buch ist leer“), Reload | Der Auftritt und seine Fassung bleiben. |
| Niemand nimmt den Aushang | Die East Watch übernimmt selbst; das Buch bleibt bei den Hirten. Niemand stirbt durch das Warten. |

## Was es mechanisch braucht

ORT (Leuchtfeuer; Windpferch, verdeckt bis zu Hallams Auftritt; Blackgate mit Hallam; alle nur über eine Reise als Befehl, R18),
AUSGANG (Hallam `ergeben` bzw. `getoetet`, immer der wirksame Ausgang: ein Tod ohne vorigen Ausgang ist „getötet“ mit Urheber, ein
Wortbruch macht `ergeben` und `getoetet` unmöglich, R22), SACHE (Feuerbuch; Glas ohne eigenen Lohn, damit der Schalter es einzieht),
WAHL (Bitte nach dem Buch, Handel nach dem Leuchtfeuer; verdeckt erst nach der Aufdeckung wählbar, R26) und TABU (gegebenes Wort;
Hallam weder getötet noch verjagt, ein Wortbruch zählt als getötet). Hallam steht am Leuchtfeuer; wer ihn stellt, tötet oder mitnimmt,
muss dort sein (R19), und solange er lebt und unbezwungen ist, gibt er nichts her (R20). Die Bestechung legt das Glas über einen
Bühneneintrag mit Wahl-Bedingung vor ihn (ein Auftritt darf ein vorhandenes Ding umsetzen, R27).
Neu für die Produkt-Engine: Gefangener als einziger Schützling; Kapitulation einer Person auch ohne Kampf; WAHL als gegebenes Wort mit
Tabuwirkung; freiwillige Übergabe eines Gegners als Folgeauftritt der Wahl; organischer Ort, der erst durch den Auftritt bekannt wird.
Kanonfragen: **ENT-212** (Person als Ziel, Tötung als bezahlter Weg) und **ENT-115** (das Glas bleibt nur über die Bestechung als
verkäuflicher Gegenstand außerhalb des Lohns bei Alaric, höchstens fine).

**Wortbruch (inhaltliche Entscheidung, Standard v2.2):** Kein Weg zahlt die Tötung des ergebenen Hallam, auch nicht das Garnisonsrecht.

**Offen im Kern:** nichts, was dieses Abenteuer betrifft. Die Wahl selbst prüft keinen Ort; eine aus der Ferne getippte Bestechung
verbaut nur Alarics eigene Wege, das Glas bleibt am Leuchtfeuer.

## Warum es Spaß macht

Ein Mann, der um eine Sache bittet, bevor man ihn richtet, und ein Umweg, der alles ändern kann. Man sitzt bei einer alten Hirtin,
liest ein vom Rauch braunes Buch und weiß danach mehr als der Hof, der einen geschickt hat. Dann muss man wählen: ihn
heimschleppen, ihn erschlagen, ihm glauben oder sein Glas nehmen. Jede Wahl ist ehrlich bezahlt oder ehrlich verloren, und
in der nächsten Kampagne steht im selben Buch vielleicht das Gegenteil.
