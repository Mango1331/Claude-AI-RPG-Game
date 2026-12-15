# Die Luchslinie, Seite B: Die Herde umlenken

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Waywain | Thornfell: neuer Trieb über Gorse Crown (Gefahr 2) → über den Wildpfad → Kiesweide am Tumbled Grey (Gefahr 3), beide organische Orte | L5 · standard | Kammluchsin vergrämt 140 G · kein Luchs getötet 110 G · Blut am Kamm (Teil) 55 G · 750 XP (Teil 375) | 4 Tage | gewöhnlich |

**Aushang.** *Der Kamm über Gorse Crown ist seit jeher den Luchsen frei, und der neue Schaftrieb liegt quer dazu. Jagdmeisterin
Wenna vom Quiet Shoulder in Gorse zahlt, wenn Tobins Herde über den Wildpfad auf die Kiesweide am Tumbled Grey zieht und dabei
kein Luchs stirbt. Tobin geht nur mit Geleit. Stirbt ein Luchs, zahlt das Jagdhaus die Hälfte.*

## Worum es geht

Das ist die Gegenseite zu „Luchse am neuen Trieb“. Es geht um denselben Konflikt und denselben Exklusivschlüssel
`lage:luchslinie:1`. Das Quiet Shoulder, die Spurenkunde der Jagdhäuser in Gorse, will die Linie erhalten. Die Herde soll vom Kamm
herunter, über den Wildpfad auf eine Kiesweide in den Auen des Tumbled Grey. Am Trieb sitzt eine alte **Kammluchsin** und sieht auf
die Lämmer herab. Wer sie in einem Kampf in die Flucht schlägt, ohne sie zu töten, lehrt sie die Herde zu meiden. Dafür zahlt das
Jagdhaus einen Zuschlag.

Das **TABU** gilt ab der Annahme. Stirbt ein Luchs auf dem Weg der Herde (Gorse Crown oder Tumbled Grey) oder die Kammluchsin durch
Alarics Hand, sind beide vollen Wege verbaut. Es bleibt die Hälfte. Die Karte sagt das vor der Annahme, es ist keine Falle.

## So spielt es sich

1. Alaric nimmt in Waywain die Jagdhaus-Karte an. Die Schäfer-Karte geht vom Brett.
2. Am Trieb setzt die Engine Tobin (Schützling) und die Kammluchsin auf die Bühne: *Oben am Kamm, zwischen den Kerbpfählen, sitzt
   eine alte Luchsin …*
3. Alaric stellt sich mit Fackel und Schild zwischen Kamm und Herde. Im Engine-Kampf flieht die Luchsin, und die Karte hakt
   „vergrämt“ ab.
4. „Tobin, wir gehen.“ Tobin folgt. Über den Wildpfad hinunter zur Kiesweide bucht die Reise ihn als Mitreisenden.
5. In Waywain zahlt der Weg „Umgelenkt, die Kammluchsin vergrämt“ 140 G und 750 XP.

## Andere Lösungen

- **Gar nicht kämpfen (110 G, Hauptweg):** Die Luchsin sitzen lassen und die Herde zügig umlenken.
- **Notwehr am Kamm (Teil, 55 G):** Greift ein Luchs die Herde an und Alaric tötet ihn, ist der volle Lohn verbaut. Das Jagdhaus
  zahlt noch die Hälfte, weil die Herde trotzdem umgezogen ist.
- **Die andere Seite:** aufgeben und die Schäfer-Karte nehmen. Es ist derselbe Tobin, keine zweite Person.

**Folge:** Beide vollen Wege öffnen „Die alte Bärin an der Kiesweide“ (`luchslinie_folge`). Die Herde steht jetzt dort, wo eine
alte Bärin fischt.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Ein Luchs aus Gorse Crown stirbt durch Alaric | TABU verletzt: Beide vollen Wege sind verbaut. Die Karte zeigt NUR TEILSTUFE, bis die Herde auf der Kiesweide steht, dann TEILSTUFE. Die Abgabe zahlt automatisch die Teilstufe. |
| Ein Luchs aus dem Tumbled Grey stirbt durch Alaric | TABU verletzt wie in Gorse Crown: Die Kiesweide liegt auf dem Weg der Herde. Es bleibt die Teilstufe. |
| Ein Luchs stirbt abseits des Weges (etwa in den Quiet Teeth) oder durch Fremde | Kein Tabubruch: Das Tabu gilt für Gorse Crown und das Tumbled Grey und nur für Alarics Hand. |
| Die Kammluchsin wird getötet | TABU an ihrer ID: wie oben. |
| Die Kammluchsin flieht vor Alaric, dann erschlägt er sie doch | Wortbruch: Ab der Tat gilt „getötet“. „Vergrämt“ zahlt nicht mehr („nach dem Abzug getötet“), das Tabu an ihrer ID trifft beide Vollwege. Siegel NUR TEILSTUFE; mit der Herde auf der Kiesweide zahlt „Blut am Kamm“ 55 G. |
| Alaric will aus der Ferne handeln: Tobin von Gorse aus mitnehmen, die Kammluchsin von der Kiesweide aus vergrämen | `nicht_vor_ort`. Tobin wartet bei den Pferchen am Trieb, die Luchsin steht am Kamm. Ohne Tobin im Gefolge kommt die Herde nicht an („Tobin folgt ihm nicht“). Vor Ort geht beides; Tobin reist dann mit. |
| Eine parallele Luchsjagd in Gorse Crown | Die Kammluchsin zählt dort nicht. Bühnenwesen gehören nie zu Populationen, sie trägt kein Gebiet. |
| Der Erzähler schickt Tobin „allein voraus“, oder ein erzählter Tobin folgt | Zählt nicht. Die Karte zeigt „Tobin folgt ihm nicht“. |
| Der Erzähler lässt Alaric mit Tobin auf der Kiesweide ankommen | Zählt nicht, auch nicht solange die Antwort steht: Eine erzählte Ankunft wird nur als erzählt vermerkt, nimmt niemanden mit und bewegt die Engine nicht. Erst die echte Reise mit Tobin im Gefolge zählt. |
| Tobin stirbt im Kampf | Weg und Teilstufe unerfüllbar (Siegel UNERFÜLLBAR, „Tobin ist tot“). |
| Swipe („die Luchsin ist längst fort“), Reload | Der Auftritt bleibt, die Luchsin lebt und hat keinen Ausgang. |
| Edit vor dem Auftritt | Tobin verschwindet. Beim nächsten Erreichen kommt derselbe Tobin. |
| Tobin stirbt auf dem Rückweg, nachdem er auf der Kiesweide angekommen ist | Abgeliefert bleibt abgeliefert: Die Engine prüft das Leben bei der Ankunft. Der Weg zahlt. |
| Nach der Teilstufe | Die Lage „luchslinie“ geht wie nach einem Vollweg auf Stufe 2 („Die Herde am Tumbled Grey“); die Schäfer-Seite ist entschieden. |
| Beide Seiten aufgegeben (oder ungenommen abgelaufen) | Die Lage endet mit dem Satz „Ohne Eingreifen“: Tobin treibt die Herde ins Tal, die Kammlinie bleibt frei. |

## Was es mechanisch braucht

ORT (Trieb; Kiesweide mit Schützling), AUSGANG (Kammluchsin geflohen), TABU über Population (Gorse Crown und Tumbled Grey) und ID. Neu: ein Schützling im Gefolge
und ein Bühnenwesen ohne Populationszugehörigkeit (im Prototyp: reservierte `q.`-ID und kein Gebiet; die Produkt-Engine braucht dafür ein
eigenes Merkmal). Tobin und die Luchsin stehen am Ort ihres Auftritts, Handlungen an ihnen verlangen Anwesenheit; das Gefolge reist
mit. Ein Wortbruch zählt als Tötung und zahlt keinen Lohnschritt (Standard, hier bewusst so: Das Abkommen schützt die Luchsin auch
nach ihrer Flucht). Es gibt keine Kanonfrage.

**Offen im Kern:** nichts, was diese Seite allein betrifft. Wer Tobin nach der Abgabe in Waywain zurücklässt, trifft in der Folge auf
den Widerspruch aus S2-K7 (siehe `luchslinie_folge`).

## Warum es Spaß macht

Hier ist der Erfolg das, was nicht passiert: Kein Luchs stirbt. Das ist schwerer, als es klingt, wenn eine Luchsin auf die Lämmer
starrt und die Engine den Kampf ernst nimmt. Wer sie vergrämt statt tötet, bekommt mehr Geld und eine Fortsetzung. Die Welt merkt
sich, auf welcher Seite der Linie Alaric stand.
