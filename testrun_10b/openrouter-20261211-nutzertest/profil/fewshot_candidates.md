# Few-Shot-Kandidaten: echte Spielernachrichten

Erzeugt mit `python3 -I /home/user/lab/profil/scripts/fewshot.py` aus `/home/user/lab/profil/messages.jsonl`.
Die Originaltexte sind wörtlich übernommen, mit Tippfehlern, Kleinschreibung und fehlenden Apostrophen.
Alle Kandidaten stammen aus Profil-Tests; die Hold-out-Tests User16, User24 und User26 sind ausgeschlossen (siehe ANALYSE.md, Abschnitt 13).

Felder:
- **Situation**: abstrakte Lage vor der Nachricht (eigene Formulierung, ohne Spielwissen).
- **Original**: der getippte Text. Bei HUD-Bedienung steht der gedrückte Button dabei; getippt hat der Spieler nur den Text.
- **Spielinfo**: ob Text oder Button konkretes Spielwissen enthalten (Orts- oder NPC-Namen, Preise, Gebühren, Questlösungen, Gegnerorte, Gegenstände).
- **Neutral**: Fassung mit Platzhaltern, nur wo nötig. Der Stil bleibt gleich: Kleinschreibung und fehlende Apostrophe bleiben stehen.

Zur Gewichtung: Nachrichten aus der HUD-Ära (User21 bis User26) zeigen die heutige Bedienweise.
Kampf, Dungeon-Reise und Auftragsannahme laufen dort fast nur über Buttons. Getippte Reise-Prosa ist dort nur noch für Orte ohne Button belegt.
Kandidaten aus älteren Tests stehen hier für Situationen, die es in der HUD-Ära kaum gibt: Handel, Gasthaus und NPC-Gespräch.

## Gilde und Ankunft

### F01 · guild/board · User22 M7 (.277, HUD-Ära)
- Situation: Erster Besuch der Gildenhalle; eine Schreibkraft am Tresen sieht auf.
- Original: `*i walk up to the counter and say* Hello my Name is Alaric Red and im here to register`
- Kennzahlen: 86 Zeichen, 19 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: ja (Name der Spielfigur)
- Neutral: `*i walk up to the counter and say* Hello my name is <name> and im here to register`
- Hinweis: Standardsatz für die Anmeldung; "Name" im Original großgeschrieben (so in 6 Tests).

### F02 · guild/board · User21 M9 (.276, HUD-Ära)
- Situation: Die Schreibkraft nennt die Anmeldegebühr.
- Original: `*i pay the 2 silver and finish the registration*`
- Kennzahlen: 48 Zeichen, 9 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: ja (Anmeldegebühr mit Betrag)
- Neutral: `*i pay the <betrag> and finish the registration*`
- Hinweis: Zustimmung zur Zahlung durch Wiederholen des genannten Betrags; Registrierung als eine Handlung.

### F03 · guild/board · User19 M11 (.268, vor HUD-Reise)
- Situation: Anmeldung abgeschlossen; die Schreibkraft fragt, ob noch etwas sei.
- Original: `no thank you *i say and look at the questboard*`
- Kennzahlen: 47 Zeichen, 10 Wörter, Handlungen 2, Ergebnis success
- Spielinfo: nein
- Hinweis: Kurze Antwort plus Sternchenhandlung in einer Nachricht.

### F04 · guild/board · User15 M79 (.218, vor HUD-Reise)
- Situation: Zurück in der Gilde; die Schreibkraft fragt, ob er zum Brett oder zu ihr will.
- Original: `the board *i say and look at the questboard*`
- Kennzahlen: 44 Zeichen, 9 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: Antwort auf eine Auswahlfrage mit zwei Wörtern, die Handlung folgt im Sternchen.

### F05 · guild/board · User12 M13 (.211, vor HUD-Reise)
- Situation: Das Brett zeigte nur veraltete Zettel (Systemfehler beim Erzeugen der Aufträge).
- Original: `*i look at the board again as i scan it for novice quests*`
- Kennzahlen: 58 Zeichen, 13 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: Reaktion auf Fehlschlag: dieselbe Absicht neu und etwas genauer formuliert.

### F06 · quest accept/turn-in · User23 M13 (.283, HUD-Ära)
- Situation: Das Auftragsbrett mit mehreren Aufträgen ist offen; die Schreibkraft wartet auf die Wahl.
- Original: HUD-Button ohne eigenen Text: `Annehmen: Check the Verge Boundary Stone`
- Kennzahlen: 40 Zeichen, 6 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: ja (Auftragsname, nur im Button)
- Neutral: `[HUD-Button "Annehmen: <auftrag>", kein eigener Text]`
- Hinweis: Annahme immer über das HUD: 26 von 26 Annahmen, 25 als reiner Button, 1 als HUD-Auswahl mit eigenem Text.

## Reise

### F07 · travel · User12 M17 (.211, vor HUD-Reise)
- Situation: Auftrag angenommen; die Schreibkraft warnt kurz und fragt, ob noch etwas sei.
- Original: `*i shake my head and then start making my way over to the Mossback Warrens*`
- Kennzahlen: 75 Zeichen, 15 Wörter, Handlungen 2, Ergebnis success
- Spielinfo: ja (Ortsname des Auftrags)
- Neutral: `*i shake my head and then start making my way over to the <auftragsort>*`
- Hinweis: Antwort per Kopfschütteln, dann Aufbruch; Ziel = Name vom Auftragszettel.

### F08 · travel · User17 M17 (.263, vor HUD-Reise)
- Situation: Unterwegs zum Auftragsort; am Weg liegt ein verletztes Tier, eine Spur führt abseits.
- Original: `*i ignore it and continue onward to the catacombs*`
- Kennzahlen: 50 Zeichen, 9 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: ja (Ortsname)
- Neutral: `*i ignore it and continue onward to the dungeon*`
- Hinweis: Nebenhaken werden meist ausdrücklich ignoriert.

### F09 · travel · User20 M17 (.270, vor HUD-Reise)
- Situation: Am Dungeoneingang warnt ein Wächter vor dem, was unten wartet.
- Original: `*i nod and then enter the dungeon*`
- Kennzahlen: 34 Zeichen, 7 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: Nicken als Antwort, dann Betreten.

### F10 · travel · User20 M31 (.270, vor HUD-Reise)
- Situation: Im Dungeon; eine Spur endet, in der Nähe liegt ein Fundstück.
- Original: `*i crouch down and sneak deeper into the dungeon*`
- Kennzahlen: 49 Zeichen, 9 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: Schleichen als Gangart, Ziel nur "deeper"; das Fundstück wird nicht beachtet.

### F11 · travel · User18 M67 (.265/.266, vor HUD-Reise)
- Situation: Nach der Punktevergabe; aus der Tiefe kommt ein Geräusch.
- Original: `*i continue on deeper torwards the sound*`
- Kennzahlen: 41 Zeichen, 7 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: Typischer Vertipper ("torwards") beibehalten.

### F12 · travel · User08 M21 (.205, vor HUD-Reise)
- Situation: Die vorige Eingabe "*i enter the dungeon*" wurde vom System abgelehnt; der Erzähler lässt ihn an der Treppe stehen.
- Original: `*i enter the catacombs*`
- Kennzahlen: 23 Zeichen, 4 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: ja (Dungeonname)
- Neutral: `*i enter the <dungeonname>*`
- Hinweis: Reaktion auf Ablehnung: gleiche Handlung, Ziel jetzt mit Namen statt generisch.

### F13 · travel · User15 M71 (.218, vor HUD-Reise)
- Situation: Auftrag abgegeben, Punkte verteilt; die Schreibkraft bietet weitere Arbeit an.
- Original: `nah thats enough for today *i say and wave goodbye. i then walk out and look for an inn nearby*`
- Kennzahlen: 95 Zeichen, 20 Wörter, Handlungen 2, Ergebnis success
- Spielinfo: nein
- Hinweis: Ablehnen, Abschied und neues Ziel ("an inn nearby") in einer Nachricht (2 Handlungen).

### F14 · travel · User18 M35 (.265/.266, vor HUD-Reise)
- Situation: Nach dem Kampf; eine Begleiterin fragt, ob er mit der Wunde laufen kann.
- Original: `im fine *i say and we start making our way back to the guild hall*`
- Kennzahlen: 66 Zeichen, 15 Wörter, Handlungen 2, Ergebnis success
- Spielinfo: nein
- Hinweis: Kurze Antwort, dann Rückweg mit der Gruppe ("we").

### F15 · travel · User12 M99 (.211, vor HUD-Reise)
- Situation: In der Stadt nach einem Blick ins Inventar; er will Beute verkaufen und sich besser ausrüsten.
- Original: `*i look for a smith*`
- Kennzahlen: 20 Zeichen, 5 Wörter, Handlungen 1, Ergebnis partial
- Spielinfo: nein
- Hinweis: Ziel als Typ ("a smith"), nicht als Name. Ergebnis im Original: nur teilweise (nicht angekommen).

### F16 · travel · User22 M39 (.277, HUD-Ära)
- Situation: Gruppe im Dungeon nach einer Rast; nächster Abschnitt unerkundet, das HUD bietet "leise gehen".
- HUD-Button: `Reise: Weiter (unerkundet): part 3 of level 1 · leise gehen`
- Original (eigener Text): `lets keep going but still quiet`
- Kennzahlen: 31 Zeichen, 6 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: HUD-Reise mit Begleittext: der Text ist nur eine Ansage an den Begleiter.

### F17 · travel · User21 M21 (.276, HUD-Ära)
- Situation: Gruppe ist vollständig; das HUD bietet den Weg zum Dungeontor.
- HUD-Button: `Reise: Zum Tor: Glimmerdeep Grotto`
- Original (eigener Text): `Then lets go *i say to the party smiling*`
- Kennzahlen: 41 Zeichen, 9 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: ja (Ortsname, nur im HUD-Label)
- Hinweis: HUD-Reise plus Satz an die Gruppe; der Ort steht nur im Button.

### F18 · travel · User09 M19 (.207, vor HUD-Reise)
- Situation: Überquerung trotz Warnung misslungen; er ist durchnässt, ein Fuhrmann fragt, ob alles in Ordnung ist.
- Original: `*i sigh as i clean myself a little* yeah im allright. guess i will take the detour after all`
- Kennzahlen: 93 Zeichen, 19 Wörter, Handlungen 2, Ergebnis success
- Spielinfo: nein
- Hinweis: Nach einem Misserfolg den Plan ändern (Umweg), knapp und ohne Klage.

## Gespräch und Info

### F19 · talk/info · User22 M11 (.277, HUD-Ära)
- Situation: Anmeldung abgeschlossen; die Schreibkraft erklärt den Weg zum Brett.
- Original: `perfect thank you *i say smiling and then add* whats your name?`
- Kennzahlen: 63 Zeichen, 12 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: Dank plus Namensfrage; Fragezeichen, aber keine Großschreibung.

### F20 · talk/info · User10 M19 (.207, vor HUD-Reise)
- Situation: Am Auftragsort: Mauern mit Nestern in Sicht, ein Tor mit Wächter in der Nähe.
- Original: `*i walk over to the keepers gate and say* Hello can you point me towards the Wasps?`
- Kennzahlen: 83 Zeichen, 17 Wörter, Handlungen 2, Ergebnis success
- Spielinfo: ja (Ort und Auftragsziel)
- Neutral: `*i walk over to the <wächter> and say* Hello can you point me towards the <auftragsziel>?`
- Hinweis: Info holen = eine direkte, kurze Frage an die nächste Person.

### F21 · talk/info · User18 M89 (.265/.266, vor HUD-Reise)
- Situation: An der Bar hängt ein Gegenstand eines früheren Begleiters; der Wirt steht dahinter.
- Original: `did you see where he went? *i ask the barman*`
- Kennzahlen: 45 Zeichen, 10 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: Frage zuerst, die Sprechhandlung im Sternchen dahinter.

### F22 · talk/info · User14 M15 (.215, vor HUD-Reise)
- Situation: Nach der Auftragsannahme bietet ein anderer Abenteurer an, den Auftrag zu zweit zu machen.
- Original: `*i look at Ossen* Im Alaric. And Sure its always good to have someone to have ones back. im a Mage whats your class?`
- Kennzahlen: 116 Zeichen, 24 Wörter, Handlungen 2, Ergebnis success
- Spielinfo: ja (NPC-Name, Figurenname)
- Neutral: `*i look at <npc>* Im <name>. And Sure its always good to have someone to have ones back. im a Mage whats your class?`
- Hinweis: Nimmt Gruppenangebote an und fragt nach der Klasse.

### F23 · talk/info · User22 M17 (.277, HUD-Ära)
- Situation: Ein junger Abenteurer bietet an mitzukommen; die Bezahlung ist noch offen.
- Original: `*i step back with dole and look at him* split fifty-fifty and we can team up`
- Kennzahlen: 76 Zeichen, 16 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: ja (NPC-Name)
- Neutral: `*i step back with <npc> and look at him* split fifty-fifty and we can team up`
- Hinweis: Teilung knapp vorgeschlagen, kein Feilschen.

### F24 · talk/info · User21 M47 (.276, HUD-Ära)
- Situation: Gruppe aufgelöst; die Mitglieder stehen noch bei ihm.
- Original: `it was nice working with all of you *i say smiling* maybe we can work together again in the future`
- Kennzahlen: 98 Zeichen, 20 Wörter, Handlungen 0, Ergebnis success
- Spielinfo: nein
- Hinweis: Abschied ohne Spielhandlung (0 Handlungen).

### F25 · talk/info · User11 M17 (.208, vor HUD-Reise)
- Situation: Unterwegs bittet ein verletzter Mann, ihn ein Stück zu begleiten, und bietet eine Gegenleistung an.
- Original: `*i sigh and say* lets go ill help you out for the part`
- Kennzahlen: 54 Zeichen, 13 Wörter, Handlungen 1, Ergebnis partial
- Spielinfo: nein
- Hinweis: Direkte Bitten um Hilfe nimmt er an, auch wenn sie vom Auftrag wegführen.

## Handel und Zahlung

### F26 · trade/pay · User12 M91 (.211, vor HUD-Reise)
- Situation: Der Wirt nennt Schlafplatz-Optionen mit Preisen und fragt, was es sein soll.
- Original: `just the loft *i say and pay 4 copper*`
- Kennzahlen: 38 Zeichen, 9 Wörter, Handlungen 1, Ergebnis partial
- Spielinfo: ja (Preis, Unterkunftsoption)
- Neutral: `just the <günstigste option> *i say and pay <preis>*`
- Hinweis: Wählt die billigste Option; Zustimmung durch Nennen des Preises.

### F27 · trade/pay · User12 M105 (.211, vor HUD-Reise)
- Situation: Eine Händlerin bietet einen Pauschalpreis für die ganze Ware an.
- Original: `all of it for 30 silver? *i ask for confirmation again*`
- Kennzahlen: 55 Zeichen, 11 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: ja (Preis)
- Neutral: `all of it for <preis>? *i ask for confirmation again*`
- Hinweis: Rückversicherung vor dem Verkauf; vgl. Feedback .211 ("alles in doppelter anzahl an Messages").

### F28 · trade/pay · User12 M141 (.211, vor HUD-Reise)
- Situation: Ein Händler nennt ein sehr niedriges Gebot ("take it or walk").
- Original: `im not here to haggle i would accept 3. so your bid is 3?`
- Kennzahlen: 57 Zeichen, 14 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: ja (Preis)
- Neutral: `im not here to haggle i would accept <x>. so your bid is <x>?`
- Hinweis: Kein Feilschen; nimmt an und lässt sich das Gebot bestätigen.

### F29 · trade/pay · User08 M61 (.205, vor HUD-Reise)
- Situation: Eine Händlerin nennt den Gesamtpreis, empfiehlt einen anderen Laden für ein Sonderstück und fragt "ja oder nein?".
- Original: `ill sell it all to you then and thank you for the recommendation *i say and sell her all the loot i put out*`
- Kennzahlen: 108 Zeichen, 24 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: Zustimmung und Dank in einer Nachricht.

### F30 · other · User12 M137 (.211, vor HUD-Reise)
- Situation: Kauf abgeschlossen; der Verkäufer fragt, ob das alles sei.
- Original: `*i equip the Superior staff and put the starter staff into my bag*`
- Kennzahlen: 66 Zeichen, 13 Wörter, Handlungen 1, Ergebnis partial
- Spielinfo: ja (Gegenstandsnamen)
- Neutral: `*i equip the <neue waffe> and put the <alte waffe> into my bag*`
- Hinweis: Ausrüsten getrennt vom Verkauf (nach eigenem Edit aufgeteilt).

## Kampf (HUD mit eigenem Text)

### F31 · combat · User22 M35 (.277, HUD-Ära)
- Situation: Zwei Gegner am Feuer; der Begleiter flüstert "sag, wie du es willst".
- HUD-Button: `Arcane Wave → MEDIUM · trifft: Goblin Spearman A, Goblin Spearman B · 14 MP`
- Original (eigener Text): `ill ambush them you pick up whats left`
- Kennzahlen: 39 Zeichen, 8 Wörter, Handlungen 2, Ergebnis success
- Spielinfo: ja (Gegnernamen, nur im HUD-Label)
- Hinweis: HUD-Flächenangriff plus taktische Ansage an den Begleiter; der Text selbst ist neutral.

### F32 · combat · User22 M43 (.277, HUD-Ära)
- Situation: Ein großer Anführer; der Begleiter fragt nervös nach dem Plan.
- HUD-Button: `Flame Lance → Palisade Chief → Zurückweichen · 16 MP`
- Original (eigener Text): `keep your distance for now. ill tell you when to move in.`
- Kennzahlen: 58 Zeichen, 12 Wörter, Handlungen 3, Ergebnis success
- Spielinfo: ja (Bossname, nur im HUD-Label)
- Hinweis: HUD-Einzelangriff mit Zurückweichen plus Anweisung an den Begleiter; der Text selbst ist neutral.

### F33 · combat · User22 M27 (.277, HUD-Ära)
- Situation: Kampf: ein Gegner steht bei ihm, der andere ist mit dem Begleiter verkeilt.
- HUD-Button: `Basic Attack → Goblin Lookout A`
- Original (eigener Text): `Focus Goblin B *i say to Doll*`
- Kennzahlen: 30 Zeichen, 7 Wörter, Handlungen 2, Ergebnis success
- Spielinfo: ja (Gegnerlabel, NPC-Name falsch geschrieben)
- Neutral: `Focus <gegner B> *i say to <begleiter>*`
- Hinweis: HUD-Angriff auf Gegner A, der Text weist Gegner B dem Begleiter zu.

### F34 · combat · User13 M17 (.213, vor HUD-Reise)
- Situation: Unterwegs stellen sich drei Bewaffnete in den Weg und verlangen Wegzoll.
- HUD-Button: `Arcane Wave → SHORT · trifft: Bandit B, Bandit A, Bandit C → Zurückweichen · 14 MP`
- Original (eigener Text): `I didnt know there was a tax on this road *i say calmly as i get my staff ready*`
- Kennzahlen: 81 Zeichen, 19 Wörter, Handlungen 3, Ergebnis success
- Spielinfo: ja (Gegnernamen, nur im HUD-Label)
- Hinweis: Trockener Kommentar plus HUD-Angriff (Fläche mit Zurückweichen); der Text selbst ist neutral.

## Erkunden, Rast, Befehle

### F35 · explore/search/take · User20 M47 (.270, vor HUD-Reise)
- Situation: Nach dem Kampf und der Punktevergabe; leere Galerie.
- Original: `*i look around the chamber and search for any loot or treasure*`
- Kennzahlen: 63 Zeichen, 12 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: Pauschale Beutesuche, kein konkretes Objekt.

### F36 · explore/search/take · User25 M17 (.284, HUD-Ära)
- Situation: Am Auftragsgebiet: frische Spuren am Wegrand, sonst nichts zu sehen.
- Original: `*i follow the tracks in the ground*`
- Kennzahlen: 35 Zeichen, 7 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: Folgt Spuren, die zum Auftrag passen.

### F37 · rest · User08 M29 (.205, vor HUD-Reise)
- Situation: Nach dem Kampf; Lebens- und Manapunkte nicht aufgefüllt.
- Original: `*i sit down and rest for 2 hours*`
- Kennzahlen: 33 Zeichen, 8 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: Rast in Stunden; vor dem #rest-Befehl typisch.

### F38 · meta/OOC · User20 M25 (.270, vor HUD-Reise)
- Situation: Kampf vorbei, zwei Stufenaufstiege; Attributspunkte frei.
- Original: `#assign int 7 wil 3`
- Kennzahlen: 19 Zeichen, 5 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: ja (Punkteverteilung, situationsabhängig)
- Neutral: `#assign int <a> wil <b>`
- Hinweis: Stufenaufstieg wird sofort mit getipptem #assign verteilt (34 Mal), Schwerpunkt INT.

### F39 · quest accept/turn-in · User18 M37 (.265/.266, vor HUD-Reise)
- Situation: Zurück in der Gilde; die Schreibkraft wartet auf die Abgabe.
- Original: `*i turn the quest in*`
- Kennzahlen: 21 Zeichen, 5 Wörter, Handlungen 1, Ergebnis success
- Spielinfo: nein
- Hinweis: Abgabe getippt (vor .276); ab .276 per HUD-Button "Abgeben".

---

39 Kandidaten; 19 mit Spielinfo-Flag (davon 15 mit neutraler Fassung), 20 ohne.
