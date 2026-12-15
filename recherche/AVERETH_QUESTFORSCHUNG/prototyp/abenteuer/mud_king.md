# Der Schlammkönig vom Broken Stern

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Spearbeck | Long Fen: Broken Stern (Eel Tongue, Gefahr 3), Half Oar (Crossed Reeds, Gefahr 2), Mud King „Spuren eines alten Männchens“ (Raft Shallows) | L10 · dangerous | Die alte Rinne gekauft 320 G (abzüglich Munas 40 G) · Vertrieben 300 G · Erlegt 260 G · je 2250 XP · keine Teilstufe | 4 Tage | gewöhnlich |

**Aushang.** *Seit dem Frühjahr liegt ein alter Schnapper, den die Flößer den Schlammkönig nennen, im Wrack am Broken Stern und
lässt kein Floß durch die Enge, die von der Eel Tongue nach Spearbeck führt. Die Hausbootfamilien vom Mooring House in Reedcross
zahlen über die Halle von Spearbeck, sobald der Torf wieder auf dem Wasser geht – wie, ist ihnen gleich. Die Floßälteste am Half
Oar kennt die alten Rinnen, aber im Moor wird Wissen nicht verschenkt.*

## Worum es geht

Der Schlammkönig ist ein uralter Schnapper (armored_beast, Stufe 10, Elite: 196 HP ohne Elitezuschlag, ATK ≈ 36, DEF 5). Er hat sein
altes Loch in den Raft Shallows verlassen und liegt jetzt im zerbrochenen Jagdboot am Broken Stern, mitten in der Enge der Eel
Tongue. Die Torfflöße aus Reedcross kommen nicht mehr durch und gehen seitdem mühsam über den Binsenweg. Die Hausbootfamilien
wollen nur eines: dass der Torf wieder schwimmt.

Dafür gibt es zwei Antworten mit vollem Lohn. Alaric kann den König im Wrack stellen. Oder er geht zuerst zur Floßältesten
Muna Reedgate am Half Oar. Sie kennt die alte Rinne durch die Raft Shallows, die am leeren Loch des Königs vorbeiführt und die Enge
ganz meidet. Ihr Preis sind 40 Gold, und wer zahlt, dem stakt sie das erste Torffloß selbst. Es gibt keine Fassungen und kein
Zeitfenster. Wer den Aushang liegen lässt, schadet niemandem: Die Flößer nehmen weiter den Binsenweg.

## So spielt es sich

1. Alaric nimmt in Spearbeck an und fährt zum Half Oar. Die Engine setzt den Auftritt: Muna flickt Netze, nennt die alte Rinne und
   ihren Preis. Sichtbar wird „Munas Preis für die alte Rinne: zahlen oder kämpfen“.
2. *„Ich zahle ihr die vierzig Gold.“* Alaric wählt als Befehl **zahlen**. Die Engine bucht den Preis im selben Befehl ab und setzt
   Muna (`q.mud_king.muna`) als Schützling auf die Bühne: Sie wartet mit der Stakstange am ersten Torffloß.
3. *„Muna, du führst.“* Muna folgt. Alaric reist zum Mud King in den Raft Shallows. Die Rinne führt am leeren Loch vorbei, der König
   tritt nicht auf. Das Geleit ist erfüllt, das erste Floß ist durch.
4. In Spearbeck zahlt der Weg „Die alte Rinne gekauft“ 320 G und 2250 XP. Nach Munas Preis bleiben 280 G, und niemand hat geblutet.

## Andere Lösungen

- **Vertrieben (300 G):** Alaric fährt zum Broken Stern. Die Engine setzt den König (`q.mud_king.koenig`) ins Wrack. Im Engine-Kampf
  treibt Alaric ihn aus der Enge ins tiefe Wasser der Eel Tongue. Der Torf schwimmt wieder, der alte König lebt.
- **Erlegt (260 G):** Der König stirbt im Wrack. Das bringt den geringsten Lohn, denn die Flößer hätten ihn lieber als Nachbarn behalten.
- **Kämpfen statt zahlen:** Wer am Half Oar „kämpfen“ wählt, verbaut nur die Rinne. Muna zuckt die Schultern und behält die alte
  Rinne für sich (eigene Bühnenzeile, die Rinne bleibt verdeckt). Vertreiben und Erlegen bleiben offen.
- Wer gar nicht zum Half Oar geht, verliert nichts. Die Rinne ist ein Angebot, keine Pflicht.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Wahl, bevor Alaric am Half Oar war | `wahl_noch_nicht_moeglich`: Die Wahl ist verdeckt, bis der Half Oar sie zeigt. Es wird kein Gold gebucht. |
| „zahlen“ mit weniger als 40 Gold | `kein_guthaben`. Der Handel kommt nicht zustande; „kämpfen“ bleibt möglich. |
| Der Erzähler lässt Alaric zahlen („er zählt ihr vierzig Gold in die Hand“) | `nur_befehlsphase`. Gezahlt wird nur mit dem Befehl; das Gold bleibt, Muna erscheint nicht. |
| Frühe Reise zum Loch, Muna „mitnehmen“ vor dem Handel | Muna gibt es vor dem Handel nicht (`nicht_da`). Die Rinne meldet `noch nicht aufgedeckt`. Eine frühe Reise bindet nichts, und der richtige Ablauf danach zahlt voll. |
| „kämpfen“ gewählt, Muna trotzdem mitnehmen wollen | Muna kommt nicht ans Floß (`nicht_da`). Die Rinne ist verbaut und bleibt verdeckt; die Karte zeigt nur Munas Absage. Die Kampfwege bleiben offen. |
| Alaric will aus der Ferne handeln: den König vom Half Oar aus vertreiben, Muna vom Broken Stern aus aufs Floß holen | `nicht_vor_ort`. Der König liegt am Broken Stern, Muna wartet am Half Oar. Ohne Muna im Gefolge zählt die Rinne nicht („folgt ihm nicht“). |
| Gezahlt, mit Muna durch die Rinne, dann den König doch erschlagen | TABU: Die Rinne ist verbaut, es zahlt „Erlegt“ (260 G). |
| Der König flieht aus der Enge, Alaric setzt nach und erschlägt ihn | Wortbruch: Ab der Tat gilt „getötet“. „Vertrieben“ und „Erlegt“ zahlen nicht („nach dem Abzug getötet“), die Rinne verbietet das Tabu. Es gibt keine Teilstufe, das Siegel steht auf UNERFÜLLBAR. Ergibt er sich Fremden und Alaric erschlägt ihn, bleibt „ergeben“ der Ausgang („von anderen bezwungen“); auch das zahlt keinen Kampfweg. |
| Fremde erschlagen den König | Vertreiben und Erlegen sind verbaut (`von anderen bezwungen`). Die Rinne bleibt offen und zahlt 320 G. |
| Muna stirbt unterwegs | Die Rinne ist unmöglich (`ist tot`). Der Vertrag bleibt über die Kampfwege offen. Siegel OFFEN. Die 40 G sind weg. |
| Muna stirbt auf dem Heimweg, nachdem das Floß durch die Rinne ist | Die Rinne bleibt erfüllt: Die Engine prüft das Leben bei der Ankunft. Es zahlt 320 G. |
| Der Erzähler lässt Alaric durch die Rinne fahren | Eine erzählte Ankunft zählt nicht, auch nicht solange die Antwort steht; sie wird nur als erzählt vermerkt. Nur die Engine-Reise mit Muna im Gefolge erfüllt die Rinne. |
| Der Erzähler setzt den König mit fester ID, erfindet eine zweite Muna oder behauptet „der König treibt tot im Wrack“ | `reservierte_identitaet`. Die erzählte Muna bindet die Rinne nicht, die Behauptung vergibt nichts, die Abgabe ist `nicht_bereit`. |
| Swipe („Muna stakt allein davon“), Reload | Ändern nichts. Die Wahl, die Zahlung und Muna bleiben. |
| Edit des Handels („doch kämpfen“) | Die Engine entscheidet neu und gibt die 40 G zurück; Muna verschwindet vom Floß. Die Rinne ist dann verbaut, eine zweite Wahl ist `schon_entschieden`. Kein Preis wird zweimal gebucht. Die Folgen beider Optionen stehen vorher auf der Karte, ein Edit verrät nichts Verdecktes. |
| Abgabe in einer anderen Halle (etwa Ashbridge) | Im Netzmodus (Standard) zahlt jede Gildenhalle. Im Aushangmodus `falsche_halle`: Nur Spearbeck zahlt. |
| Abgabe am Loch | `keine_halle`, in beiden Modi. Die doppelte Abgabe zahlt einmal. |

## Was es mechanisch braucht

ORT (Broken Stern; Half Oar; Mud King mit Muna im Gefolge), AUSGANG (König geflohen oder getötet), WAHL (zahlen oder kämpfen, erst
nach dem Half Oar), TABU (König irgendwie bezwungen) an der Rinne. Neu: ein Eliteprofil für Sonderwesen (FORMAT kennt keines; hier
ein Feld `elite` am Bühnenwesen), ein Preis an der Wahl „zahlen“ (die Engine bucht die 40 G mit der Wahl und lehnt sie ohne
Guthaben ab), zwei bedingte Auftritte auf demselben Auslöser „Handel“, je Eintrag gemerkt: nach „zahlen“ Muna am Floß und die
Rinne aufgedeckt (Muna erscheint erst nach dem Handel, damit keine frühere Reise die Rinne binden kann; die Rinne zählt erst ab
dann), nach „kämpfen“ nur Munas Absage. Die Wahl ist verdeckt und erst nach dem Half Oar wählbar. König und Muna stehen am Ort ihres
Auftritts, Handlungen an ihnen verlangen Anwesenheit; nur Engine-Reisen zählen. Eine Begegnungsregel „leeres Loch“ (die Rinne setzt
keinen König). Ein Wortbruch zahlt keinen Lohnschritt (Standard, hier bewusst so: wer dem fliehenden König nachsetzt, hat ihn weder
vertrieben noch ehrlich erlegt). Es gibt keine Kanonfrage: Das Ziel ist ein Tier, Muna ist Schützling und kein Ziel, und der Lohn
ist reines Gold.

**Offen im Kern:** nichts, was dieses Abenteuer betrifft. Die geteilte Aufdeckung zweier Auftritte am selben Auslöser ist mit Kern
v2.2 geschlossen; die Angriffsdatei hält sie als gehaltenen Test fest.

## Warum es Spaß macht

Ein Ungeheuer, das im Wrack liegt wie ein König auf dem Thron, und eine alte Frau, die für vierzig Gold weiß, wie man um ihn
herumkommt. Der Kampf lohnt sich, der Handel auch, und keiner von beiden ist die „richtige“ Antwort. Die Rinne ist nach Munas Preis
etwas schlechter bezahlt als das Vertreiben, dafür ohne Risiko. Das ist eine echte Wahl am Netzflickplatz, kein Rätsel.
