# Singnacht der Ader

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Glassmere | The Waterglass (Gefahr 3): The Low Window („Blick in die Kristallader“), Sangkammer dahinter (organischer Ort), nahe Glimmerdeep Grotto | L10 · major | Geborgen 340 G · Versiegelt 300 G · Bezeugt 260 G · 3750 XP (Teil 150 G / 1875 XP) | 3 Tage | selten (Fach S; Folge von „Kristallbrut“, Weg „umgesiedelt“) |

**Aushang (rotes Siegel).** *Seit die Käferbrut an der Ader hinter der Low Window sitzt, singt der Kristall wieder. In der
kommenden Singnacht tritt etwas aus dem Fels, das die Gestalt dessen annimmt, der hineinsieht. Die Blue Academy sucht einen
Zeugen mit Gildenrang, der die Nacht in der Sangkammer übersteht. Was danach mit der Ader geschieht, entscheidet der Zeuge.
— Blue Academy, Hof der offenen Vorlesung, Glassmere*

## Worum es geht

Wer die Kristallbrut an die Low Window umgesiedelt hat, hat die Ader geweckt. In einer einzigen Nacht wächst dort ein
Sangkristall, und mit ihm tritt ein **Spiegelgänger** aus dem Fels, ein Geist aus Spiegelstein (Anker spirit, Elite L10,
Reichweite mittel). Die Akademie will einen Zeugen, der bis zum Morgen bleibt. Danach entscheidet der Zeuge durch eine
**Tat**, nicht durch ein Menü: den Kristall bergen, die Ader mit dem Siegelprisma der Akademie versiegeln, oder beides
lassen und nur bezeugen. Keine Fassungen.

## So spielt es sich

1. Alaric nimmt den Aushang an und meldet sich an der Low Window. Die Engine bringt Maren Holt, die Torwartin der
   Akademie, auf die Bühne; in ihrem Kästchen liegt das **Siegelprisma**. Sie nennt die Regel: Wer das Prisma trägt, muss vor
   der Dunkelheit in der Kammer sein und bleibt dann bis zum Morgen; bis die Ader zu singen beginnt, darf er noch einmal hinaus.
2. Ein Erkundungsgang in die Kammer **ohne** Prisma bindet nichts. Am Abend der Singnacht nimmt Alaric das Prisma und
   betritt die Sangkammer. Geht er vor der Nacht noch einmal hinaus und kommt mit dem Prisma zurück, verliert er nichts;
   mit Einbruch der Nacht beginnt die Wache, ab dann ist er auf Posten.
3. Mit Einbruch der Nacht (dem Beginn des Postens) setzt die Engine den Spiegelgänger und den Sangkristall auf die Bühne.
4. Alaric kämpft, oder er sieht hinein und widersteht (WIL-Probe der Engine); weicht der Spiegelgänger zurück, zählt das
   wie ein Sieg.
5. „Ich setze das Prisma in die Ader.“ → Das Prisma liegt in der Kammer. Alaric bleibt bis zum Morgen.
6. Abgabe in Glassmere: „Ader versiegelt“, 300 G und 3750 XP.

## Andere Lösungen

- **Sangkristall geborgen (340 G):** den Kristall aus der Ader brechen und mitbringen; er geht über die Gilde an die
  Akademie. Das Prisma darf dabei zurückkommen oder in der Ader stecken.
- **Bezeugt und offen gelassen (260 G):** nichts nehmen, nichts versiegeln, das Prisma mit dem Gesang der Nacht
  zurückbringen. Die Ader singt weiter.
- **Teilstufe (150 G, 1875 XP):** Der Spiegelgänger ist bestanden, aber Alaric verlässt die Kammer in der Nacht. Alle
  Vollwege sind dann verbaut, die Teilstufe zahlt ohne Nachfrage.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Alaric kommt erst nach Einbruch der Nacht mit dem Prisma an (auch eine Stunde vor dem Morgen, auch nach dem Morgen) | „Nicht rechtzeitig auf dem Posten“; kein Auftritt, Karte UNERFÜLLBAR, keine Teilstufe. Wer nur die letzte Stunde in der Kammer steht, hat die Nacht nicht gehalten. Ein nicht angenommener Aushang wird mit Einbruch der Nacht abgenommen (`fenster_geschlossen`). |
| Alaric trägt das Prisma schon am Tag in die Kammer und geht vor der Nacht wieder | Ohne Folgen, wenn er vor Einbruch der Nacht mit dem Prisma zurück ist (die Wache beginnt erst mit der Nacht). Bleibt er draußen, ist er nicht rechtzeitig auf dem Posten: Karte UNERFÜLLBAR. Ein Erkundungsgang ohne Prisma bindet ohnehin nichts. |
| Der Erzähler lässt Alaric in der Nacht „kurz hinaustreten“ | Ohne Folgen: Eine erzählte Reise bewegt Alaric nicht, sie steht nur als erzählt im Protokoll und bricht keinen Posten (R18). |
| Der Erzähler bringt Alaric mit dem Prisma in die Kammer, ohne dass die Engine reist | Keine Ankunft: Nur Ankünfte der Engine zählen (R18). Mit Einbruch der Nacht tritt nichts auf, „nicht rechtzeitig auf dem Posten“, UNERFÜLLBAR. |
| Prisma aus der Kammer von Maren nehmen; Spiegelgänger bekämpfen oder Kristall brechen von der Low Window aus | Abgelehnt (`nicht_vor_ort`, R19/R20): Maren steht mit dem Prisma an der Low Window, Spiegelgänger und Kristall in der Kammer. Wer in der Nacht hinausgeht, kann den Spiegelgänger von draußen nicht mehr bestehen. |
| Alaric war schon vorher ohne Prisma in der Kammer | Bindet den Posten nicht; erst die Ankunft mit Prisma zählt. |
| Kammer nach Einbruch der Nacht, aber vor dem Morgen verlassen | „Posten vor Ablauf verlassen“; Teilstufe, wenn der Spiegelgänger bestanden ist. |
| Der Erzähler beschreibt „etwas im Fels“ vor der Nacht, oder einen zweiten Spiegelgänger | Erzählte Wesen sind nicht der Anker; nur `q.singnacht.spiegelgaenger` zählt. Eine erzählte Figur mit dieser ID wird abgelehnt (`reservierte_identitaet`, R21). |
| „Der Spiegelgänger zerspringt an Alarics Blick“ (Behauptung, Swipe) | Ohne Mechanik; der Ausgang entsteht nur in der Befehlsphase. |
| Alaric widersteht, bis der Spiegelgänger weicht, und zerschlägt ihn danach | **Offen im Kern:** v2.2 wertet das als Wortbruch („nach dem Abzug getötet“, R22), auch bei einem Geist, der kein Wort gegeben hat. „Bestanden“ wird rückwirkend unmöglich, und da jeder Weg und die Teilstufe daran hängen, wird die Karte UNERFÜLLBAR, obwohl die Nacht gehalten ist. Gewollt ist: Beides ist „bestanden“. Festgehalten als todo-Test in `singnacht.angriff`. |
| Edit des Nachtbeginns | Der Auftritt verschwindet; mit dem echten Nachtbeginn erscheint dieselbe ID. |
| Kristall an Even Edge verkauft | Zahlt nicht, solange er beim Händler liegt; zurückgekauft bindet er wieder (ENT-440). |
| Abgabe in der Kammer, doppelte Abgabe | `keine_halle` bzw. genau eine Auszahlung. |
| Der Erzähler „erzählt die Nacht vorbei“ („Der Morgen graut“) | Abgelehnt (`nur_befehlsphase`): Zeit vergeht nur durch Befehle (Warten, Rast). Die Wache läuft weiter, bis die Engine den Morgen bucht. |
| Niemand nimmt den Aushang | Die Akademie verschließt den Spalt mit Brettern; was aus dem Fels tritt, weicht im Morgengrauen zurück. |

## Was es mechanisch braucht

ORT mit `traegt` und `halten` mit Wachbeginn (`halten.ab` = Nachtbeginn: Ankunft davor, Hinausgehen davor ohne Folgen; Posten bis
Nachtbeginn als Auslöser, Posten bis zum Morgen), AUSGANG (Spiegelgänger, getötet oder geflohen), SACHE (Kristall zur Gilde;
Kristall bleibt; Prisma in die Ader; Prisma zurück). Aus Kern v2.2: Nur Ankünfte der Engine binden den Posten und rufen den
Auftritt (R18); Maren, Spiegelgänger und Kristall haben einen Ort, Kampf und Nehmen gehen nur dort (R19/R20); die
Bühnen-IDs sind für erzählte Figuren gesperrt (R21). Neu für die Produkt-Engine:
Posten mit Wachbeginn, Auftritt zum Beginn eines Zeitfensters, Posten an ein Ding in der Hand gebunden, „Widerstehen“ als
Ausgang. Kanonfragen: Der Sangkristall ist keine Itembelohnung (ENT-115); der Zugangslohn aus D5 (Glimmerdeep gebührenfrei)
ist nicht Teil des Lohns (ENT-83); die Singnacht als wiederkehrendes Kalenderereignis ist kein Produktkanon; der
Spiegelgänger ist kein 3C-Wesen der Waterglass und braucht als einmaliger Geist eine Freigabe. Der Kern kennt keine
periodischen Fenster: Hier gibt es genau eine Nacht.

**Offen im Kern:** Widerstehen und danach Zerschlagen gilt in v2.2 als Wortbruch (R22), weil der Kern jedes eigene „geflohen“
wie ein gegebenes Wort behandelt. Ein Geist gibt kein Wort; der Schritt „bestanden“ müsste den späteren Tod zulassen. Das
kann der Schritt nicht ausdrücken (`wortbruch: true` verlangt den Wortbruch, statt ihn zu erlauben). Bis der Kern das
unterscheidet, darf die Spielleitung Alaric nach dem Widerstehen nicht nachschlagen lassen, sonst ist die Nacht ohne Lohn.

## Warum es Spaß macht

Eine Nacht, ein Ton wie ein nasser Finger auf Glas und ein Gegner mit dem eigenen Gesicht. Der Kampf ist hart, aber die
eigentliche Frage kommt danach, in der Stille vor dem Morgen: Soll die Akademie den Kristall bekommen, soll die Ader
schweigen, oder soll sie einfach weitersingen? Jede Antwort zahlt, keine ist falsch. Und sie hängt nur aus, wenn man der
Brut am Moult Shelf ein Zuhause gegeben hat.
