# Änderungsregister Phase 1 → Kandidat N2 (experiment/287, auf a4f346c6)

Jede Zeile: Befund (Lauf, Zug, Klasse), Ursache, Bedeutung für den Spieler, Varianten, gewählte Lösung, Rot/Grün,
natürliche Gegenprobe (Phase 2 auf N2), entfernte Regeln, Risiko.

## N2-01 Schalterweg zur Gildenhalle (D4-Präzisierung, Klasse 2 → Produkt)
- Befund: N1-G-41001-T1 #13 (Klasse 2): Abgabe „not at a Guild hall“, obwohl der Spieler in derselben Stadt war und zum
  Schalter gehen wollte; #8/#12 dazu eine falsche „left open“-Zeile (Klasse 1).
- Ursache: quest.turn_in / guild.register / guild.promote ohne vorangestelltes go; der Planer ließ den Weg weg. hallAhead
  verlangt ein go davor.
- Bedeutung: Der Spieler muss „zur Gilde gehen“ und „abgeben“ in zwei Eingaben trennen; eine natürliche Eingabe scheitert.
- Varianten: (a) Planer-Prompt schärfen (unzuverlässig), (b) Engine fügt in derselben Siedlung den Weg zur Halle ein
  (deskWay), (c) Abgabe ortsunabhängig (widerspricht Gildenregel). Gewählt (b).
- Lösung: commands.js deskWay: in Regelwerk ≥ 2, ohne Begegnung, nicht in Halle/Dungeon, ohne eigenes go davor und mit
  bekannter Halle der Siedlung wird vor dem ersten Schalterschritt ein go zur Halle gebucht (Zeit wie ein normaler Weg).
  runtime.js: „left open“ nicht mehr für Schlüssel, die ein go waren.
- Rot/Grün: tests/replay/nutzertest_desk.test.js (Original N1-G-41001-T1 #13 rot ohne deskWay), golden_v12 X5 angepasst.
- Schutz: in anderer Siedlung, in Dungeon, im Kampf kein Weg; Gebühr/Abgabe weiter einmalig (bestehende Tests).
- Risiko: niedrig; ein Weg wird gebucht, den die Prosa evtl. kurz fasst (15 min).

## N2-02 Wiederholte Angebotszeilen (D3, Klasse 1)
- Befund: N1-T-41003 #8: zwei Heiltränke (Zeile l1 zweimal) plus eine Zeile l2 für 10 Gold → „standing offer is 8“.
- Ursache: pickLines zählte doppelte Zeilen-IDs einmal.
- Lösung: trade.js pickLines zählt Wiederholungen als weitere Lose; planner.js priceConflictNote nennt nur die gewählten
  Zeilen mit Anzahl („2 × stew, bread“).
- Rot/Grün: tests/v4/d3_trade.test.js (3 neue Fälle, rot ohne die Änderung). Schutz: Vorratsgrenze (ENT-360) unverändert:
  ein Einzelstück-Los bleibt eins („only 1 of … is on offer“), Münzen unverändert.
- Offene Regelfrage an den Nutzer: dürfen Stückwaren (Los qty 1) mehrfach gekauft werden?

## N2-03 HUD-Hinweis „Schritt und Angriff gehen zusammen“ (D6/N5 B, Klasse 1)
- Befund: N1-B-41003 #15: Ziel an LONG, Hinweis versprach Schritt und Angriff; gesendet wurde nur die Annäherung.
- Ursache: reachHint prüfte nur ok, nicht preview.approach_only.
- Lösung: action_composer.js reachHint unterscheidet: „der Schritt bringt dich näher, für den Angriff reicht er noch
  nicht (er bleibt aus)“ vs. „Schritt und Angriff gehen dann zusammen“.
- Rot/Grün: tests/ui/hud01_approach.test.js (Rogue/Wolf an MEDIUM: rot ohne Fix; Warrior/Goblin an SHORT: zusammen).
- Risiko: keins (nur Text).

## N2-04 Runner: „✎ Take“ am Boden (Klasse 6, nur Testwerkzeug)
- Befund: N1-B-41003 #10 Vorblick: „"✎ Take" is no control on the screen“.
- Lösung: hud.mjs liest die neueste Bodenliste (Schlüssel draft:<Worte>), driver.mjs sendet einen Entwurf mit dem
  Sendeknopf. Produkt unverändert.
- Rot/Grün: tests/live_runner/hud13_ground.test.js.

## N2-05 Spielerprofil v2 und Bedienhinweis (Testwerkzeug)
- Befund: Profiltreue Phase 1 (eval/fidelity_N1.json): Stil passt (Kleinschreibung, Sternchen, keine Apostrophe), aber
  Länge Median 72,5 Zeichen (Mensch 55, HUD-Ära 43,5) und Bedienelemente in ~0,25 der Züge (Mensch HUD-Ära 0,62);
  N1-G-41001-T1 #7 u. a.: „*i press accept …*“ getippt statt gedrückt (Klasse 4).
- Lösung: players.mjs: Bedienhinweis mit zweitem JSON-Beispiel (Taste in "hud"); user_v2.json: 4–10 Wörter, Bedienelemente
  „meist“ gedrückt. Keine Quote, keine Produktkenntnis. v1 bleibt für Phase 1 dokumentiert.
- Tests: tests/live_runner/player_profile.test.js (beide Profile, Wissensgrenze).

## Beobachtet, nicht geändert
- N1-G-41004 #8 (Klasse 2, abgebrochener Lauf): Planer machte den Weg zum Stadttor zu einer Szene in der Gildenhalle;
  nächster Zug glich aus. Einzelfall, keine Wortheuristik; in Phase 2 beobachten (watch go_frame_contradiction).
- N1-T-41003 t6: unaufgeforderter Chip „NOT A BINDING OFFER“; „two doors along“ mit 30 min gebucht (klein).

## N2-06 Fund im eigenen Zugriff (D4 Kernfall, Klasse 1)
- Befund: N1-G-41004-T1 #9: „*i take the cloth bundle and check it*“: TAKE des Bündels (vorhandenes Objekt) gebucht, die
  Prosa öffnet es, darin das Rechnungsbuch; der Extraktor meldet „agent's tally ledger“ in seinen Händen mit for_quest.
  Firewall: „REJECTED object.new:pc_inventory“ (ein TAKE per ID ist kein TAKE per Name). Auftrag blieb bis Laufende offen,
  der Spieler hielt ihn für erledigt.
- Ursache: Die Firewall und bindReported kannten als Beleg nur einen TAKE, der das Ding mit Namen nennt.
- Bedeutung: Der natürlichste Fund („ich nehme das Bündel und sehe nach“) zählte nicht; Kernfall von D4.
- Varianten: (a) Extraktor soll „in“ melden (unzuverlässig, fehlte hier), (b) Wortregeln für Behälter (Heuristik, nein),
  (c) Beleg aus der Engine: eigener, gebuchter TAKE eines Dings hier in diesem Zug + Meldung für seinen Auftrag mit dem
  Namen des Auftragsdings. Gewählt (c).
- Lösung: world.js tookHereNow / foundInTake (Firewall-Kontext), bindReported zählt den eigenen Zugriff als Nehmen;
  alles andere, was die Prosa im Zugriff „findet“, bleibt draußen (objectNew verweigert pc_inventory).
- Rot/Grün: tests/replay/nutzertest_d4_take.test.js (Original als Fixture; rot ohne Fix). Schutz: ohne for_quest,
  ohne eigenen TAKE, ein anderes Ding mit for_quest → nichts in seinen Händen, Auftrag offen.
- Risiko: gering; Bindung weiter über bindAnchorEvents (Identität, Halt, kein zweites Exemplar).

## N2-07 Widersprüchliche Preis-Chips (Klasse 1, Anzeige)
- Befund: N1-T-41004 #10: „NOT A BINDING OFFER … (80 gold)“ und „PRICE CONFIRMED … binding“ für dieselbe bedingte Zeile.
- Lösung: world.js: „PRICE CONFIRMED“ nur für feste Zeilen; der Preis steht im Hinweis „nicht bindend“.
- Rot/Grün: tests/replay/nutzertest_price_notice.test.js (Original N1-T-41004 als Fixture; Schutz: feste Beil-Zeile #5).

## N2-08 Lebensraum eines erzählten Weilers (Klasse 1, Vergleichsspieler)
- Befund: N1-GX-41001-T2 #7–#14 (alter Spieler, Mage): Weg zur Mühlfurt endet an „the grassy banks of the Mill Ford“
  (Umland von Alderwatch); der Extraktor legt darunter eine Siedlung „Mill Ford“ an, dort steht er. Die Nattern seines
  Auftrags („Fangs at the Mill Ford“, zählt „anywhere in Alderwatch countryside“) bekommen keinen Lebensraum; vier
  Tötungen (#10–#14) „not in Alderwatch countryside“, Auftrag dort unerfüllbar.
- Ursache: population.js habitatOf blieb an der Siedlung stehen und gab deren eigenes Umland zurück, das ein erzählter
  Weiler nicht hat (null).
- Lösung: Eine Siedlung ohne eigenes Umland liegt im Gebiet um sie herum (Linie weiter nach oben). Städte mit Umland,
  ihre Orte, Dungeons unverändert.
- Rot/Grün: tests/replay/nutzertest_habitat.test.js (Original als Fixture; rot ohne Fix; Schutzfälle Alderwatch,
  Gildenhalle, Umland, Mossback Warrens, Thornheart).
- Risiko: gering; betrifft nur Siedlungen ohne Umland (erzählte Weiler).

## N2-09 Planer-Regel „Attacks … handled elsewhere“ (Klasse 1, Vergleichsspieler und M3)
- Befund: N1-TX-41004-T1 #18 (Schurke): „I creep the last few paces … and strike for the sleeping wolf's throat“ →
  Planer {"commands":[]}, Begründung zitiert die Regel „Attacks, sneaking and # commands are handled elsewhere: no
  command.“ → NOTHING TO BOOK, kein Kampf, keine Meldung. Ebenso M3-R-32061 #37 („I strike at the nearest wolf … Wolf A“).
- Ursache: Die Regel stammt aus dem Vokabular des alten Interpreters (V4-A: dort nahm der Kampf-Leser Angriffe); im
  Story-Prompt des Planers steht sie neben „Actions with skills“ (use_skill, Regel 3 „I strike the rat“), die Angriffe
  vor einem Kampf ausdrücklich nehmen (T3, K14-R). Widerspruch im Prompt.
- Messung: alle archivierten Läufe dieses Labors, 1 599 Planeraufrufe, Regel 23-mal zitiert: richtig bei #-Befehlen
  und HUD-Bindung, falsch bei zwei klaren Schurkenangriffen.
- Varianten: (a) Regel streichen (die #-Befehle verlören ihren Hinweis), (b) Wortheuristik für Angriffe (nein),
  (c) Regel im Planer-Story-Prompt präzisieren. Gewählt (c), nur Regelwerk ≥ 2; Vokabular, alter Interpreter,
  Regelwerk 1 und Kampfprompt unverändert.
- Gegenprobe mit Modell und Route der Läufe (probes/elsewhere, aufgezeichnete Anfragen, nur diese Zeile getauscht):
  A2 alt 1/3 → neu 3/3, A1 3/3; v1-Wortlaut machte einen vorbereiteten Zauber („ready a Flame Lance at the first
  billman to reach me“) einmal von drei zum Angriff → v2 „an attack he makes now … readying, a threat or an attack for
  later is no command“: 21/21 (#-Befehle, Drohung, vorbereiteter Zauber, Warten, Annäherung ohne Angriff). Kosten
  0,034 USD (Gruppe x).
- Test: tests/v4/n2_attack_rule.test.js (rot ohne Änderung); r285 P1 Promptgrenze um den Mehrumfang erweitert
  (dokumentiert wie N6 A/T6).
- Risiko: gering; Angriffe ohne HUD vor einem Kampf laufen wie in T3 über mapPlan (Annäherung, N5 B).

## N2-10 Bestellung als Frage („that's 6 gold, right?“) (D3, Klasse 1, Vergleichsspieler)
- Befund: N1-TX-41004-T1 #6: „I'll take a flint and tinder kit and a day's road rations — that's 6 gold, right?“ I count
  out the coins. Angebot: Zunderbesteck 2, Reiseproviant 4 Gold. Plan offer.accept [l3,l5] agreed_gold 6; die
  Planerprüfung verwarf ihn („a price or availability question does not accept an offer“, trade.js acceptanceWhy), die
  Reparatur stützte sich auf „I count out the coins.“ ohne Zeilen → CLARIFY über alle 9 Positionen, „his words choose
  none of them“ (unwahr). Keine Buchung, keine Karte; #7 ohne Frage kaufte sofort.
- Ursache: Frageform sperrt die Annahme an drei Stellen (Planerprüfung → Reparatur, Wächter agency.js „question“,
  Handler); D3 verlangt für Unklares eine Karte, nicht Ablehnung.
- Varianten: (a) Frageform als Zustimmung buchen (zu weit: „is it 6 gold?“ allein ist keine Zustimmung), (b) „count out“
  als Zahlung lesen (Wortliste), (c) Karte für genau die gewählten Zeilen zum genannten, gespeicherten Gesamtpreis.
  Gewählt (c).
- Lösung: trade.js PRICE_QUESTION; planner.js keine Reparatur für eine Frageform mit Zeilen und Preis; agency.js behält
  sie markiert asked (wie die Gildenanmeldung D1), sonst weiter verworfen; commands.js questionCard: Karte route offer für
  genau diese Zeilen, nur wenn ihr gespeicherter Preis gleich dem genannten ist; ein asked-Befehl wird nie durch Worte
  gebucht (auch wenn trade.js' Einsatz-Fragetest ihn nicht erkennt). #pay bucht über native_pay.js (Preise neu geprüft).
- Rot/Grün: tests/replay/nutzertest_question_card.test.js (Original als Fixture): Karte, #pay einmal, #6 dann #7 einmal
  gekauft, Karte danach wirkungslos; Schutz: anderer Preis → keine Karte, ohne Zeilen → wie bisher, Frage in zwei Sätzen
  → Karte, nie Kauf (rot ohne den asked-Rückfall).
- Risiko: gering; eine reine Preisfrage mit vom Planer gesetzten Zeilen und Preis erzeugt eine Karte statt nichts (bucht
  nichts, verfällt mit der nächsten Eingabe).

## Vergleichsspieler (alter Profilspieler, Stress) – Phase 1 X
- N1-TX-41004-T1 (Händler, 16 Eingaben, 13 sofort, 3 falsche Ablehnungen):
  - t6 „that's 6 gold, right?“ → CLARIFY mit allen 9 Waren → N2-10 (behoben: Karte).
  - t18 Schleichangriff auf schlafenden Wolf → „NOTHING TO BOOK“ → N2-09 (behoben).
  - t14 Weg und Warten fallen weg („one kind of action per message“, Design). t17 Extraktor legte den Steinbruch unter
    die Eberhaine (Klasse 3).
  - D1 (Anmeldung mit Gebühr) ok.
- N1-GX-41001-T2 (Gilde, 12 Eingaben, 5 sofort, 5 falsche Ablehnungen):
  - t10–t14 Nattern nicht gezählt → N2-08 (behoben).
  - t7 zweite +60 in den Weiler (Reiseregel 15/60, unverändert nach Auftrag).
  - t13 #assign mitten in einer längeren Nachricht ignoriert (Design: Befehle am Nachrichtenanfang).
  - D1 ok.

## Offene Regelfragen an den Nutzer (nicht geändert)
- Stückwaren: Der Extraktor-Schema-Text sagt „qty: 1 for a price per piece“; ENT-360 liest qty als Vorrat. Folge:
  N1-T-41004 #7 „rope by the fathom 1“ – „say five“ → „only 1 of rope is on offer“, der Erzähler erfand Knappheit.
  Variante: qty 1 ohne verknüpftes Objekt = Stückpreis ohne Vorratsgrenze; Lose (qty > 1) und gezeigte Stücke behalten
  ihre Grenze. Nicht umgesetzt (Grundregel des Handels).
- Listenpreis für gewöhnliche F-Ausrüstung ersetzt den erzählten Preis (Beil 6 → 80, Neubau-Dolch 3 → 80), kreative
  Ausrüstung behält den erzählten Preis (Messer 2/5). Spieler sah Kreide 6 und „binding 80“. D2 erlaubt Preisänderungen
  des Händlers; ob die Engine-Preisbindung bleiben soll, ist eine Wirtschaftsregel.

## Weitere Beobachtungen Phase 1 (nicht geändert, in Phase 2 beobachten)
- N1-B-41001 #11 (Klasse 1, konservativ gewollt): Ein Angriff des Tieres zählt nur mit erkennbarem Akteur („a tawny
  shape … it charged“ → verworfen); Erzähler glich im nächsten Zug aus; 1 Eingabe verloren.
- N1-B-41001 #12 (Klasse 2): „step closer and meet it“ → Planer nur Schritt; #19 (Klasse 2) erzählte Ankunft als Halt
  0 min, #20 nachgebucht; #3 Gildenhalle doppelt angelegt (+15 min).
- N1-H-41003 #14 (Klasse 1, klein): falscher Ablehnungsgrund „named no binding total“ bei „do your worst“ (Zustimmung
  vor Preis; Nichtbuchung richtig nach D1/D3); #15 (Klasse 2): Paket als ein Heildienst, Salbe kein Gegenstand.
- N1-T-41004 #12 (Klasse 1): Kauf legt neues Objekt an, das gezeigte Story-Objekt bleibt beim Schmied (displayedWare
  verbindet ohne Ausrüstungsprofil nicht) – Geld und Ware korrekt, Phantom-Doppel beim Händler.
- N1-G-41004-T1 #13: HUD-Hinweis an LONG (behoben in N2-03).

# Phase 2 (freie Langkampagnen)

## HUD-14 Auswahlwert ohne Listeneintrag (Klasse 6, nur Runner) – `c8b496b4`, Kandidat N2H
- Befund: N2-W-42001 Zug 39 (Warrior, N2): Im Blick nach „Kampf beginnen“ wählte der Spieler
  ["action:skill:warrior.heavy_slash", "minor=closer"]; die Nebenaktion „minor“ hat die Werte „move:closer“, „move:away“ …
  selectOption warf, der Lauf endete nach 38 Eingaben („the control "minor" could not be used“).
- Bedeutung: kein Produktfehler; ein Mensch kann keinen nicht gelisteten Wert wählen. Kampagne verloren (Laufabbruch Klasse 6).
- Lösung: driver.mjs prüft bei einer Auswahl die Werte; ein Wert ohne Listeneintrag ist ein Blick mit den Werten, nichts gesendet.
- Rot/Grün: tests/live_runner/hud14_select.test.js (rot ohne Änderung; Schutz: gelisteter Wert wird echt gewählt).
- Produktcode gegenüber N2 `65d26460` unverändert; N2H = N2 + HUD-14. Wiederholung N2-W-42001-T1 auf N2H.

## PROFIL-v3 Spielerprofil nach Welle A (Testspieler, kein Produkt) – `cf466265`
- Befund (Profiltreue Welle A, user_v2): Prosa-Median 68/74/80 Zeichen (W/R/M), Wörter 15–16 (Mensch 55/11, HUD-Ära 43,5/9);
  Bedienzüge 13/33/28, davon ohne Worte 0/4/1 (Mensch HUD-Ära 65 von 81 HUD-Eingaben ohne eigene Worte); R #7 und #55
  „*i press the accept control …*“ neben dem Klick (Klasse 4).
- Änderung: user_v3 (3–8 Wörter; Bedienung meist ohne Worte; Worte beschreiben nie ein Bedienelement; drei wortlose
  Bedienbeispiele aus der HUD-Ära; maxChars 160). v1/v2 unverändert.
- Folge für die Auswertung: Welle A (v2) und Welle B/Phase 3 (v3) werden getrennt berichtet; Unterschiede der Erfolgsquote
  zwischen N2 und späteren Kandidaten sind nicht allein dem Produkt zuzuschreiben.

## REG-01 Registrierungskarte im Planerkatalog (D1, Klasse 1, Prompt-Widerspruch) – Kandidat N3
- Befund: N2-W-42001 #5 „*i pay the 20 gold and finish the registration*“ (Gebühr in #4 genannt, Registrierungskarte
  dec.pay.t4.2 offen; der Spieler drückte zusätzlich „pay:“, das nur die Bestätigung öffnet, und sandte die Worte): Plan
  {"commands": []}, NOTHING TO BOOK, Karte verfiel, der Erzähler erzählte die Anmeldung samt Plakette (Klasse 1). #8
  „my mistake *i say and pay the fee*“ ebenso; #9 ohne offene Karte zahlte (offer.accept). Zwei verlorene Eingaben im
  Kernablauf des Nutzers.
- Ursache: Begründung des Planers: Die pay-Zusammenfassung des Vokabulars („A PAYMENT CARD in the catalog is paid only by
  the player's own "#pay <id>" message: "yes", "I pay it" … is no new pay for it“) widerspricht der Kartenzeile
  („his own clear words of paying it … pay it“); er wählte die strengere Regel. Engine-Seite richtig: pay oder
  offer.accept bei offener Karte meldet einmal an und schließt die Karte (Replay).
- Varianten: (a) pay-Zusammenfassung in content/commands.json ändern (wirkt auf alle Regelwerke und Prompts, auch
  Regelwerk 1), (b) Kartenzeile nennt die Ausnahme und die Planung (nur wenn eine Registrierungskarte offen ist), (c)
  Engine bucht bei offener Karte jede Zahlungsabsicht selbst (Wortleser, nein). Gewählt (b).
- Lösung: catalog.js openDecisionTexts: „REGISTRATION CARD …; NOT paid, he is NOT registered. Unlike the other cards,
  his own clear words of paying this fee now pay it: plan them as pay of the fee (or offer.accept of the registration
  offer); his own message "#pay <id>" pays it as well. A question, a doubt, a condition or a delay pays nothing“.
- Gegenprobe (probes/regcard, aufgezeichnete Planeranfragen #5/#8, nur die Zeile getauscht, Modell und Route der Läufe):
  alt 18 von 20 gezahlt (dazu im Lauf 0 von 2), neu 18 von 18; „*i pay the fee*“ 2/2; Frage, Aufschub, Bedingung 6/6
  ungezahlt. Kosten 0,03 USD (Gruppe x).
- Rot/Grün: tests/replay/nutzertest_reg_card.test.js (Fixture N2-W-42001; Tests 1 und 3 rot auf N2, Test 2 Schutz:
  einmal angemeldet, Karte zu, #pay danach wirkungslos; andere Karten behalten „only #pay“).
- Risiko: gering; Zeile nur bei offener Registrierungskarte (Regelwerk ≥ 2).

## CLAR-01 Ablehnung zweier Hauptaktionen nennt beide (D6-Sinn, Klasse 2 → Rückmeldung) – Kandidat N3
- Befund: N2-W-42001 #27 „*i catch C on my flat and swing at B as it comes in*“: Planer Guard + Angriff (beide Haupt);
  Ablehnung richtig, Zeile nur „Choose at most one major and one minor.“ ohne Namen. #28 fand den Weg.
- Lösung: planner.js mapPlan nennt beide Aktionen und ihre Art („Guard and Basic Attack are both major actions; one of
  them this turn (a minor action can go with it).“). Regel unverändert.
- Rot/Grün: tests/replay/nutzertest_clarify_slots.test.js (Test 1 rot auf N2; Schutz #28).
- Risiko: keins (nur Text).

## Welle A – Auswertung (Kandidaten N2 65d26460 / N2H c8b496b4, Profil user_v2)
| Lauf | Eingaben | legit | sofort | Fehlablehnungen | Fehlbuchungen (geschützt) | 2. Hälfte |
|---|---|---|---|---|---|---|
| N2-W-42001 (Runner-Abbruch #39, HUD-14) | 38 | 32 | 28 | 3 | 0 (0) | – |
| N2-W-42001-T1 (N2H) | 80 | 76 | 64 | 4 | 0 (0) | 33/38 = 0,868 |
| N2-R-42002 | 80 | 73 | 62 | 7 | 1 (0) | 31/37 = 0,838 |
| N2-M-42003 | 80 | 74 | 63 | 2 | 3 (0) | 34/38 = 0,895 |
Kein produktbedingter Abbruch; Geld nie falsch gebucht. Wiederkehrende Blockaden: M Katakomben (#32–#54), M Jungwolf-
Auftrag (#69–#73), R leise Annäherung mit HUD (#12/#35/#36), W Mendle-Umweg (#75–#77, Planer/Erzähler, Klasse 2).

## DUN-01 Halt am eigenen Zugang eines Dungeons (Klasse 2 → Extraktorzeile, wiederkehrende Blockade) – Kandidat N3
- Befund: N2-M-42003 #32 GO zu den Old Crown Catacombs; die Antwort brachte ihn an das Kirchhoftor, die Tempelwächter
  fragten Namen und Anliegen. Extraktor: halt „the shut chapelyard gate, wardens demanding his name and business before
  the stair“ → Engine ließ ihn eine Stunde draußen im Umland „on the way“. #34 „*i make for the entrance-house and start
  down the stair*“ → go {new} → neue Umlandstätte mit den Dungeonmonstern; die Ortszeile des Extraktors für die
  Katakomben fiel am Schema (kind "dungeon_site"). Der Katakombenauftrag blieb bis Laufende unerfüllbar (#43, #54).
- Ursache: Die GO-Zeile des Extraktors nannte den Zugang („the stair beneath the ruined chapel, watched by the temple
  wardens“), sagte aber nicht, dass Tor, Hof und Wächter dieser Zugang sind; „before the stair“ las er als Halt davor.
- Varianten: (a) Engine liest den Haltgrund auf Tornamen (Wortabgleich, nein), (b) Extraktorzeile: Ankunft am Zugang
  ist Ankunft, kein Halt (gewählt), (c) Schema nimmt Ortszeilen bekannter Orte mit fremdem kind an (Folgeschaden, nicht nötig).
- Lösung: movement.js travelTargetLines (nur Extraktor): „Reaching that access, its gate or yard or its keepers (met,
  questioned, kept waiting or turned away there), is arriving at <root>, never a halt; a halt is only what stops him
  before he gets there.“
- Gegenprobe (probes/gate, aufgezeichnete Extraktoranfrage #32, nur der Satz ergänzt): alt 0 von 4 angekommen, neu 6 von
  6; Schutz „kehrt auf halbem Weg um“ bleibt Halt (neu 4/4, alt 2/2). Kosten 0,0095 USD (Gruppe x).
- Rot/Grün: tests/replay/nutzertest_dungeon_gate.test.js (Fixture N2-M-42003; Test 1 rot auf N2; Test 2: ohne Halt am
  Tor mit der Wächterin, 60 min, #34 geht in loc.old_crown_catacombs.l1_s1 statt in eine erfundene Umlandstätte).
  Werkzeug: replayTurn nimmt `extracted` (Extraktorantworten statt der aufgezeichneten).
- Risiko: gering; Erzählerzeilen unverändert.

## YEAR-01 Jagdauftrag „Yearling Wolves“ mit Zählung erwachsener Wölfe (Klasse 2 → Brettprüfung, Blockade) – Kandidat N3
- Befund: N2-M-42003 Brett Tag 2 (#68): „Drive the Yearling Wolves from the Tannery Fields“, DEFEAT „wolf“ ×2, habitat
  life_stage "adult". Die Geschichte folgte dem Titel (zwei Jährlinge), die Zählung dem Habitat („counts: grown wolf
  kind“): zwei Kills zählten 0 von 2 (#72/#73); der Spieler bemerkte den Widerspruch selbst.
- Ursache: guild.js habitatWhy prüft die Jungtierwörter nur in DEFEAT.what/unit, nicht im Titel.
- Lösung: Ein Jagdauftrag auf Erwachsene nennt die gejagte Art auch im Titel nicht jung: ein Jungtierwort der Engine
  (monsters.json) unmittelbar vor einem Wort der gejagten Art („Yearling Wolves“); sonst wird der Aushang wie andere
  abgelehnt, der Ersatz der Antwort füllt den Platz (kein weiterer Modellaufruf). Gruppenwort („Cull the Reedsnake
  Brood“, User10-Brett) ist kein Alter – die erste, breitere Fassung (jedes Jungtierwort im Titel) brach genau diesen
  Kerntest (tests/v4/user09_10_daily.test.js) und wurde verengt. Jagd auf Jungtiere unverändert.
- Rot/Grün: tests/replay/nutzertest_young_title.test.js (Brett #68 ohne den Jährlingsaushang, „Cull the Quarry Wolf Pack“
  bleibt, 4 Aushänge, nur ein Brettaufruf; rot auf N2).
- Risiko: gering (ein Aushang mehr wird neu erzeugt/ersetzt).

## HUD-15 Leise Annäherung im Text neben gewähltem „Näher gehen“ (Klasse 1, wiederkehrende Blockade) – Kandidat N3
- Befund: N2-R-42002 #35/#36 „Näher gehen → Tusker Boar A“ gewählt, „*i keep low and sneak closer along the bank,
  downwind of it*“ getippt: zweimal „Reise statt Bewegung näher“; erst #37 ohne Worte ging. (#12 dasselbe mit der Phase
  Annäherung+Razor Cut; dort meldete der Planer selbst „conflict“ – nicht geändert.)
- Ursache: Planerregel zur leisen Bewegung schreibt außerhalb des Kampfs go {scene} mit manner; reconcileHudPlan
  verglich die Typen go/move. Außerdem hätte auch der korrekte Plan move+manner als „unbekanntes Feld“ gegolten.
- Lösung: action_input.js reconcileHudPlan: außerhalb eines Kampfs ist ein an „Näher gehen“ gebundenes go zu einem Fleck
  dieser Szene (nur {scene}, ggf. leise) dieser Schritt, leise ausgeführt (commands.js moveStep: eigener Stealth-Wurf);
  manner stealth/action ist an diesem Schritt kein Zusatz. Ein Weg zu einem anderen Ort bleibt eine andere Handlung.
- Rot/Grün: tests/replay/nutzertest_hud_text.test.js (Fixture N2-R-42002; #35/#36 rot auf N2; Schutz: go {new} bleibt
  abgelehnt, ohne Bindung des Planers bindet die Engine nichts).

## HUD-16 Leeres Fähigkeitsfeld neben gewähltem Angriff (Klasse 1) – Kandidat N3
- Befund: N2-R-42002 #28 „Basic Attack → Tusker Boar B“ gewählt, „*i strike now at the throat of the lame one*“: Plan
  skill null → „Fähigkeit: ausgewählt Basic Attack, dein Text nichts“.
- Lösung: reconcileHudPlan: Ein Feld, das der Plan leer lässt, widerspricht nicht; die Auswahl füllt es (wie HUD-06 in
  Phasen). Ein anderer Wert bleibt Widerspruch (D6).
- Rot/Grün: dieselbe Testdatei (#28: Überfallangriff Basic Attack auf Boar B; Schutz: Razor Cut getippt bleibt
  „Fähigkeit: ausgewählt Basic Attack, dein Text Razor Cut“).

## TAKE-01 Nehmen neben dem Kauf derselben Ware (D3 Besitz, Klasse 1, Fehlbuchung) – Kandidat N3
- Befund: N2-M-42003 #27 Boden-Entwurf „Take“ + „*i put a coin down beside the pot*“: buy (kein Preis: WANTS) und take
  des ausgestellten Salbentopfs der Schreiberin → Topf gratis im Gepäck; #28 Kauf für 1 Gold legte einen zweiten Topf an.
- Lösung: commands.js take: Was ein buy oder angenommenes Angebot derselben Nachricht nennt (ID, Name, Kopfnomen), wird
  nur durch den Kauf seins („NOT TAKEN — … he is buying it in this message“). Der spätere Kauf bindet dann den Topf vom
  Tresen: ein Topf für ein Gold.
- Rot/Grün: tests/replay/nutzertest_take_bought.test.js (#27/#28 rot auf N2; Schutz: Kauf von etwas anderem lässt das
  Nehmen wie bisher).

## DESK-02 Rückweg in die Stadt und Abgabe in einer Nachricht (Klasse 1) – Kandidat N3
- Befund: N2-W-42001-T1 #67 „*… start walking back to ashbridge to turn in the quest and sell these skins*“: go
  loc.ashbridge + turn_in → „CANNOT TURN IN — contracts are turned in at a Guild hall“, der Erzähler zahlte 45 Gold
  (ungebucht); #68 holte es nach.
- Ursache: deskWay (Nutzertest Phase 1) leitete Schreibtischschritte nur ohne eigenen Weg zur Halle der Stadt.
- Lösung: Nach seinem eigenen Weg in eine Stadt mit bekannter Gildenhalle (nicht zur Halle, nicht in einen Dungeon) geht
  der Schreibtischschritt im selben Weg weiter zur Halle (bekannter Ort, gekoppelt, mit Zeit: 60 + 15 min).
- Rot/Grün: tests/replay/nutzertest_desk_way.test.js (Fixture N2-W-42001-T1; #67 rot auf N2; Schutz: Weg zur Halle
  selbst ohne zweiten Weg, Weg anderswohin unverändert).
- Verengung: Die erste Fassung (jeder eigene Weg vor dem Schreibtischschritt) brach den Phase-1-Schutzfall „deskWay …
  after his own go“ (Weg zum Stand des Quartiermeisters in der Stadt). Gilt jetzt nur nach einem Weg zur Stadt selbst
  (settlementOf(Ziel) = Ziel); ein Weg zu einem Ort in der Stadt (Stand, Gasthaus) oder anderswohin bleibt wie bisher.
- Angepasste Bestandstests (Begründung im Test, Markierung ADAPTED N3 DESK-02): tests/replay/area_k_chain.test.js K1-07:
  b17-mage#199 („head back … to Ashbridge to turn in … at the Guild hall“) zahlt jetzt bei Ankunft in #199 statt erst im
  Paar #211; Summen 29 Abschlüsse/29 Auszahlungen/3415 Gold/18950 EP (Referenzdatei unverändert, alte Summen weiter geprüft).
- Korpus (accepted.json, Ursache N3-DESK-02, einzeln geprüft): b17-mage#199 (Protokoll: Zuganzeige), b17-warrior#291
  („… toward the road and Valedorn to turn in the wolf contract …“), b18-warrior#251 („… head back to Alderwatch to turn
  in … at the Guild hall“), b18-warrior#279 („… head back toward town to turn in the contract“): jeweils Weg weiter zur
  Halle und Abgabe bei Ankunft statt Ablehnung.

## Korpusabnahme N3 (Replay)
- Batch (gegen b7e4dc9a): 2235 Fälle, 257 abweichend, alle 257 mit exakter Ausgabe angenommen. Neu: Ursachen N3-YEAR-01
  (b17-mage#141 „Cull the Half-starved Yearling Wolf at the Lowfields Crofts“ als Jagd auf Erwachsene abgelehnt, Ersatz
  füllt den Platz; zuvor nur Brettlesung MECH01-board) und N3-DESK-02 (4 Fälle oben).
- Modern (gegen b7e4dc9a): 298 Fälle, 0 offen. aa-234#43, flint-243#44, slate-242#44 (Ankunft Mossback Warrens, bereits
  T4) mit neuem Extraktor-Fingerabdruck durch die DUN-01-Zeile; Ausgabe und Welt gegen c8b496b4 unverändert geprüft.
- HUD-16 passt den HUD-06-Schutz in tests/replay/mechnt_hud.test.js an (ADAPTED N3 HUD-16): ein außerhalb einer Phase
  leer gelassenes Fähigkeitsfeld wird von der Auswahl gefüllt; eine andere Fähigkeit bleibt „Der Plan hat Ziel, Fähigkeit
  oder Gegenstand der Auswahl verändert“.

## Offene Regelfrage aus Welle A (nicht geändert)
- FIN-UNV (N2-W-42001-T1 #36/#37): „Room's four gold, supper's one more, if you can stand up at the table …“ – die
  Preisprüfung las „if …“ als offene Bedingung (finance_evidence openConditionNear) → Abendessen „unverified“; „room and
  supper *count out 5 gold*“ (genau 4 + 1) → „NOT AGREED — supper“, ganzer Kauf abgelehnt. Nach Build .142 §6.2 macht
  seine Bestätigung einen unbestätigten Preis nie bindend (auch nicht über eine Karte, bookPurchase prüft zuletzt).
  Frage an den Nutzer: Soll unter D3 („Unklares als Karte“) ein unbestätigter Preis, den der Spieler genau nennt, als
  Bestätigungskarte kaufbar sein? Bis dahin unverändert.

## Weitere Befunde Welle A (beobachten, nicht geändert)
- R #71 abgeschnittene Erzählerausgabe (finish=length) ungefiltert gezeigt (Klasse 1, einmal).
- R #67 ff. HUD „Here:“ zeigt eine Spur der Gegend statt des Ortes (threads.js threadHere nach Gebiet; Klasse 1, Anzeige).
- R #14/#48 Schleichangriffe ohne Überfall (Extraktor bucht „unaware“ nicht; Klasse 2).
- M #13/#23, R #60/#63 neue nahe Orte auf Reichsebene mit +60 (Ablage neuer Orte; Klasse 2, wiederkehrend).
- M #39 Rast ohne Standarddauer fragt (Klasse 1), M #51 Einladung + Angriff (eine Art je Nachricht, Regelfrage),
  M #57 namesKind „restless dead“ (Klasse 1), W-T1 #27 „#passives accept“ (Klasse 1), #53 Bad/Abendessen verwechselt.
