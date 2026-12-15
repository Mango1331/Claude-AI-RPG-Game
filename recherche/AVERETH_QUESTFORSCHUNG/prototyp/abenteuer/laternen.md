# Die Laternenfünf kehren nicht zurück

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Blackgate | East Watch Flats (Gefahr 3), Torfstecherhütte am Jägersteg (organischer Ort) | L6 · standard | Heimgebracht 180 G · mit Ruhe 210 G · Laterne allein 90 G · 900 XP (Teil 450) | 4 Tage | gewöhnlich |

**Aushang.** *Die Laternenfünf, eine junge Kompanie aus der Lost Company, sind vor drei Nächten in die East Watch
Flats gezogen und nicht zurückgekehrt. Ihr letztes Lager war die Torfstecherhütte am Jägersteg. Die Gilde zahlt für
jede Überlebende, die lebend am Schalter steht.*

## Worum es geht

Fünf Neulinge mit einer Laterne als Kompaniezeichen wollten in den Flats Moorlichter zählen. Eine hat überlebt:
Tamsin Reed, mit zerschlagenem Bein in der Hütte. Was die Fünf zersprengt hat, entscheidet die **Fassung** dieser
Kampagne: eine Rotte **Torfkeiler** oder ein **Schlammgeist** aus den Tümpeln (die 3C-Familie dieses Gebiets).
Die Fassung steht ab dem Aushang fest; Swipe oder Edit würfeln sie nicht neu.

## So spielt es sich

1. Alaric nimmt den Aushang an, reist über die Königsstraße in die Flats und zum Jägersteg.
2. Bei der Ankunft an der Hütte setzt die Engine in derselben Spielernachricht Tamsin, die Laterne und die beiden
   Keiler auf die Bühne. Der Erzähler bekommt einen Satz: *Zwei Torfkeiler wühlen um die Hütte …* Erst jetzt erscheinen
   auf der Karte die verdeckten Ziele: Tamsin heimbringen, Laterne mitbringen, optional die Keiler vertreiben.
3. Der Spieler entscheidet: kämpfen (die Engine löst den Kampf), die Keiler vertreiben oder Tamsin leise
   herausholen. Für das Herausholen braucht es keinen Kampf.
4. „Tamsin, stütz dich auf mich“ → Tamsin folgt. Die Reise nach Blackgate bucht sie als Mitreisende.
5. Am Schalter: Abgabe. Mit erledigten oder vertriebenen Keilern zahlt der Weg „Ruhe“ 210 G, sonst „Heimgebracht“ 180 G,
   beide 900 XP.

## Andere Lösungen

- **Gewaltlos:** Tamsin ohne Kampf herausholen, voller Lohn „Heimgebracht“.
- **Gründlich:** Keiler erlegen oder vertreiben (Flucht zählt), höherer Lohn, weil die Torfstecher die Hütte zurückbekommen.
- **Teilstufe:** Stirbt Tamsin im Kampf, bringt die Laterne der Fünf die fixierte Hälfte (90 G, 450 XP).

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Der Erzähler schreibt „Tamsin ist in Sicherheit“ | Behauptung ohne Mechanik; Schritt „heim“ bleibt offen. |
| Der Erzähler erfindet eine zweite Tamsin (eigene ID) und Alaric bringt sie heim | Bindet nicht: nur `q.laternen.tamsin` zählt; reservierte IDs aus der Antwortphase werden abgelehnt. |
| Der Erzähler lässt Alaric an der Hütte ankommen (nur erzählt, auch in der gewählten Variante) | Zählt nicht und ruft niemanden: Nur eine Reise als Befehl ist eine Ankunft (Kern v2.2 R18). |
| Alaric will Tamsin aus Blackgate „mitnehmen“ oder ihr dort die Laterne abnehmen | `nicht_vor_ort`: Tamsin liegt in der Hütte; mitnehmen oder ihr etwas abnehmen kann nur, wer dort steht. Im Gefolge reist sie mit und steht dann in Blackgate (R19). |
| Swipe nach dem Auftritt („die Hütte ist leer“) | Auftritt liegt in der Spielernachricht und bleibt; Reload ebenso. |
| Edit der Reise, bevor die Hütte erreicht war | Auftritt verschwindet; beim nächsten Erreichen entsteht dieselbe ID. |
| Abgabe vor dem Ziel, doppelte Abgabe | `nicht_bereit` bzw. genau eine Auszahlung. |
| Niemand nimmt den Aushang | Nach 4 Tagen holt eine Patrouille Tamsin heim (Weltfakt ohne Strafe, kein Tod durch Zeit). |

## Was es mechanisch braucht

ORT (Hütte, Blackgate mit Schützling; beides nur über eine Reise als Befehl, R18), SACHE (Laterne, liegt bei Tamsin),
AUSGANG (Gegner der Fassung, getötet oder geflohen). Tamsin, die Laterne und die Gegner stehen am Engine-Ort ihres Auftritts;
wer handelt, muss dort sein (R19). Neu für die Produkt-Engine: Bühnenauftritt mit reservierter ID bei Ankunft; Schützling im
Gefolge, an die Reise gebunden. Keine Kanonfrage. Personen als Gegner gibt es nicht, ein Wortbruch nach einer Kapitulation ist
hier also nicht möglich.

**Offen im Kern:** Ein vertriebener Keiler (oder der vertriebene Schlammgeist), den Alaric später doch erlegt, gilt dem Kern v2.2
als Wortbruch („nach dem Abzug getötet“). Der Weg „Ruhe“ wird dadurch unmöglich, obwohl er Tod und Flucht gleich zählen soll; ein
Tier gibt kein Wort. Der Kernbefund steht als todo-Test bei „Die Krähen von Marl Watch“.

## Warum es Spaß macht

Ein klares Bild (eine Laterne, eine Verletzte, etwas im Moor) und eine echte Abwägung: schnell und leise heim oder
gründlich und für die Torfstecher. Wer die Kampagne neu beginnt, trifft vielleicht statt Keilern einen Schlammgeist.
