# Die Luchslinie, Folge: Die alte Bärin an der Kiesweide

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Waywain | Thornfell: Kiesweide am Tumbled Grey (organischer Ort, Gefahr 3), Cairn Hollow „Grab unter der Heide“ (Atlas) | L6 · standard | Vertrieben 170 G · Herde umgestellt 140 G · Erlegt 120 G · je 900 XP | 4 Tage | gewöhnlich (nur nach der Jagdhaus-Seite) |

**Aushang.** *Tobins Herde steht jetzt auf der Kiesweide am Tumbled Grey, und dort kommt jeden Abend eine alte Bärin aus dem Wolf
Steam zum Fischen herunter, mitten durch die Schafe. Jagdmeisterin Wenna vom Quiet Shoulder und Tobin zahlen gemeinsam, wenn
Weide und Bärin sich nicht mehr begegnen. Das Jagdhaus zahlt mehr für eine Bärin, die lebt.*

## Worum es geht

Diese Folge gibt es nur, wenn Alaric die Herde über die Jagdhaus-Seite umgelenkt hat (`voraussetzung: luchslinie_jagdhaus`,
Wege „vergrämt“ oder „geschont“). Nach der Schäfer-Seite zieht die Herde nie ans Tumbled Grey, und die Bärin bleibt eine Geschichte,
die diese Kampagne nicht hat. Die Bärin (bear-Anker, Stufe 6: 126 HP, ATK ≈ 29) ist kein Ungeheuer, sondern eine alte Fischerin
mit grauer Schnauze. Das Problem ist nur, dass ihr Weg zum Wasser jetzt durch eine Schafherde führt.

## So spielt es sich

1. Alaric nimmt in Waywain an und geht zur Kiesweide. Die Engine setzt die Bärin und Tobin auf die Bühne (derselbe Tobin wie in
   der Luchslinie: Ist er schon da, legt die Engine keinen zweiten an).
2. Am Abend kommt die Bärin. Alaric stellt sich ihr mit Feuer und Lärm. Im Engine-Kampf flieht sie hinauf in den Wolf Steam.
3. In Waywain zahlt der Weg „Die Bärin vertrieben“ 170 G und 900 XP. Das Jagdhaus legt etwas dazu, weil die Bärin lebt.

## Andere Lösungen

- **Die Herde umstellen (140 G):** Ganz ohne Kampf. Tobin weiß, dass auf der Heide am Cairn Hollow Gras genug ist. Alaric deckt
  Herde und Schäfer dorthin (Geleit). Tötet er die Bärin danach trotzdem, zahlt nur noch der Erlegt-Lohn (TABU).
- **Erlegen (120 G):** Tobin zahlt, das Jagdhaus nicht. Das Fell gehört Alaric wie jede Beute; es ist kein Vertragslohn.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Fremde erschlagen die Bärin | Vertreiben und Erlegen sind unerfüllbar. Das Umstellen zahlt weiter, denn die Weide ist ohnehin frei. |
| Der Erzähler erfindet eine zweite Bärin, die „flieht“ | Bindet nicht: Nur `q.luchslinie_folge.baerin` zählt. |
| „Die Bärin trollt sich für immer“ (Behauptung) | Ohne Mechanik. |
| Die Bärin wird getötet statt vertrieben | Falscher Ausgang für „vertrieben“ („getötet“ erfüllt dieses Ziel nicht). Es zahlt der Erlegt-Weg. |
| Die Bärin flieht vor Alaric in den Wolf Steam, er setzt nach und erlegt sie doch | Wortbruch: Ab der Tat gilt „getötet“. Weder „vertrieben“ noch „erlegt“ zahlt („nach dem Abzug getötet“), das Umstellen verbietet das Tabu, auch wenn die Herde auf der Heide steht. Es gibt keine Teilstufe, das Siegel steht auf UNERFÜLLBAR. |
| Alaric will aus der Ferne handeln (die Bärin von der Heide aus vertreiben, Tobin aus Waywain rufen) | `nicht_vor_ort`. Die Bärin steht an der Kiesweide; Tobin steht dort, wo die Engine ihn zuletzt hatte. |
| Tobin wurde nach dem Jagdhaus in Waywain zurückgelassen | Der Auftritt an der Kiesweide erzählt Tobin dort, die Engine führt ihn weiter in Waywain: „folgt“ an der Kiesweide ist `nicht_vor_ort`. Alaric muss Tobin in Waywain holen. Kein Geldfehler und keine Sackgasse, aber ein Umweg und ein Widerspruch zur Erzählung (siehe „Offen im Kern“). |
| Tobin stirbt, bevor die Herde auf der Heide steht | Das Umstellen ist unerfüllbar, das Vertreiben bleibt offen. Siegel OFFEN. |
| Tobin stirbt auf dem Heimweg, nachdem die Herde auf der Heide steht | Abgeliefert bleibt abgeliefert: Die Engine prüft das Leben bei der Ankunft. Das Umstellen zahlt. |
| Alaric zieht mit Tobin zur Heide, bevor er an der Kiesweide war (er kennt den Ort) | Die Heide ist noch verdeckt und zählt nicht; erst die Kiesweide zeigt sie. Ein Besuch nach der Kiesweide zählt. |
| Der Erzähler lässt die Herde auf der Heide ankommen | Zählt nicht, auch nicht solange die Antwort steht: Eine erzählte Ankunft wird nur als erzählt vermerkt und nimmt niemanden mit. Erst die echte Reise mit Tobin im Gefolge zählt. |
| Swipe („Tobin steht wieder auf“), Reload | Ändern nichts. |
| Abgabe am Cairn Hollow | `keine_halle`. |

## Was es mechanisch braucht

ORT (Kiesweide; Heide mit Schützling), AUSGANG (Bärin geflohen oder getötet), TABU (Bärin getötet) am Umstell-Weg. Neu: ein
Folgemodul, das mehrere Vorgängerwege akzeptiert (FORMAT §5 kennt nur einen), und eine gemeinsame Bühnen-ID der Lage, die genau
einmal entsteht. Die Heide ist verdeckt und zählt erst ab der Kiesweide. Bärin und Tobin verlangen Anwesenheit, das Gefolge reist
mit, nur Engine-Reisen zählen. Ein Wortbruch zahlt keinen Lohnschritt (Standard, hier bewusst so). Es gibt keine Kanonfrage.

**Offen im Kern:** Ein Auftritt versetzt ein vorhandenes Bühnenwesen nicht an seinen Ort (S2-K7). Dinge setzt der Kern an den
verlangten Halter, ein schon lebendes Wesen aber bleibt dort, wo die Vorgeschichte es ließ. Bei der gemeinsamen ID Tobin laufen
Erzählung und Engine-Ort auseinander, sobald Alaric ihn nach dem Jagdhaus nicht mehr im Gefolge hat. Die Angriffsdatei hält das als
offenen Test fest.

## Warum es Spaß macht

Die Folge ist die Rechnung für die eigene Entscheidung: Wer die Luchse schonte, hat die Herde in fremdes Revier gebracht. Drei
ehrliche Antworten mit eigenem Lohn stehen offen: kämpfen und vertreiben, klug ausweichen, oder doch das Fell nehmen.
