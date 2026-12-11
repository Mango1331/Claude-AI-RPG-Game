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

## Welle B (Kandidat N3 a8fe547c, Profil user_v3) – laufend
- N3-W-42004 (Glassmere), N3-R-42005 (Alderwatch), N3-M-42006 (Ashbridge) ab 03:21 UTC parallel.
- N3-R-42005: Runner-Abbruch Zug 30 (HUD-17, unten); Wiederholung N3-R-42005-T1 auf N3R.
- N3-M-42006: Tod in Zug 37 (Mossback Warrens Abschnitt 2, zwei Goblin-Speerträger, Initiative 10/9 vor ihm, HP 64/100 und
  MP 45/152 vor dem Kampf; Runde 1: 16 + 15 Schaden, sein Arcane Bolt 49; Runde 2: 19 + 15 → 0). Mechanik regelgerecht, HUD
  warnte („vor ihm am Zug möglich: Goblin Spearman A, Goblin Spearman B“): legitime Niederlage, kein Produktabbruch
  (Bewertung folgt). Ersatzkampagne N3-M-42007 (Glassmere) auf N3R.
- Beobachtung M Zug 36: Erzählerantwort beginnt mit sichtbarem Modell-Denken („info: … Per protocol: stop when …“).
- Beobachtung W Zug 24–29: viermal „ATTACK — TARGET NEEDED … not a valid target in the active scene. ACTIVE SCENE —
  Halloway“, nachdem die Erzählung ihn den Westpfad entlang zu einem Keiler geführt hatte (Analyse nach Laufende).

## HUD-17 Runner: Blick ohne Worte leert das Eingabefeld (Klasse 6, nur Testwerkzeug) – `a96fc6b6`, Kandidat N3R
- Befund: N3-R-42005 Zug 30: Worte mit „rest-start“ → Rastknopf geschlossen („Eingabetext zuerst senden oder leeren.“),
  die Worte blieben im Feld; die nächsten Blicke ohne Worte fanden das Feld noch gefüllt, der Knopf blieb zu, nach vier
  Blicken beendete der Runner die Kampagne. Eine Person leert das Feld, wenn das Produkt es sagt.
- Lösung: driver.mjs act(): ein Blick ohne Worte leert ein gefülltes Eingabefeld vor seinen HUD-Schritten.
- Rot/Grün: tests/live_runner/hud17_clear_input.test.js (rot ohne die Änderung); alle 206 Runner-Tests grün.
- Produkt unverändert (a8fe547c..a96fc6b6 ohne src/content/index.js).

## KIND-01 Todesprüfung zählt Skelette nach dem Körperbau (Klasse 1) – Kandidat N4 (in Arbeit)
- Befund: N2-M-42003 #57: vier gebuchte skelettartige Kills (2× „restless dead“, 2× „restless skeleton“, alle Anker
  skeleton); die Prüfung der Erzählung gegen die Todesfälle (combat_truth.js) zählte nur die zwei mit „skeleton“ im Namen:
  „The engine's fights have killed 2 of the skeletons: … did not happen“ – der Erzähler sollte zwei echte Kills vergessen.
- Lösung (endgültig, src/v4/combat_truth.js ofKind): nur in dieser Prüfung nennt auch ein Alias des Ankers mit demselben
  Kopfwort (skeleton/skeletons/skeletal → skeleton) die Art. Die Zählung von Aufträgen bleibt bei namesKind („risen bones are no restless skeletons“, tests/v4 8.3).
  Eine erste Fassung (monsters.json kinds um „skeleton“ ergänzt) brach genau diese drei Auftragstests und wurde verworfen.
- Rot/Grün: tests/replay/nutzertest_kill_kind.test.js (#57 auf N3 mit der Korrektur, hier ohne; Schutz: sechs behauptete
  Skelette werden auf die vier gebuchten korrigiert; Auftragszählung unverändert).

## CMD-01 „#passives accept“ bucht still nichts (Klasse 1, D6-Sinn) – Kandidat N4 (in Arbeit)
- Befund: N2-W-42001-T1 #27: Hinweis „POSSIBLE PASSIVE … accept or decline it (#passives)“; „#passives accept“ zeigte nur
  die Liste, das Argument wurde still übergangen; der Spieler hielt das Passiv für angenommen, es blieb bis Laufende offen.
- Lösung: der Hinweis nennt den Weg („accept or decline it in his own words (#passives shows it)“, ebenso für Skills); ein
  Antwortwort hinter #passives/#skills ergibt „NOTHING BOOKED — #passives only shows them. To take an offered Passive, say it
  in his own words …“. Der Befehl bucht weiter nichts (Annahme über development.accept/passive.accept des Planers).
- Rot/Grün: tests/replay/nutzertest_passives_command.test.js (rot auf N3; Schutz: ohne Antwortwort unverändert, „decline“).

## Beobachtet, nicht geändert (Welle A, nach Prüfung)
- R #71 Erzählerausgabe bei finish=length als Wortsalat ungefiltert: Schutz läge im Host-Streaming (index.js
  readNarratorFrames/narratorRecovery), nur live prüfbar, einmalige Modellentartung → beobachten.
- M #39 Rast „just a few minutes“ zweimal zurückgefragt: Planervertrag „minutes when he names a duration“ deckt ungefähre
  Dauern nicht ab; Änderung wäre eine Planerzeile mit Gegenprobe → nach Welle B entscheiden (mit weiteren Prompt-Befunden).

## Welle B – Zwischenstand der Läufe auf N3R (a96fc6b6)
- Profiltreue v3 (eval/fidelity_N3.json, alle fünf Läufe der Welle B, 176 Eingaben): Bedienanteil 0,23 (v2 0,21; v1 0,11;
  Mensch HUD-Ära 0,62, Holdout HUD-Ära 0,56), Prosa-Median 81 Zeichen / 16 Wörter (v2 76/16, v1 72,5/15; Mensch HUD-Ära
  43,5/9), Sternchen 0,98, Kleinschreibung 0,99, Planerakte je Prosaeingabe 1,0 (Mensch HUD-Ära 0,55). Die Vorgabe „3–8 Wörter“
  wirkt nicht; Bedienung und Stil passen. v3 bleibt für Welle C und Phase 3 unverändert (keine Vermischung der Profile);
  die Länge ist eine bekannte Abweichung des Testspielers (eher strenger als der Mensch: längere Eingaben enthalten mehr).
- N3-R-42005-T1: Tod in Zug 24 (Stufe 2, HP 74; „Näher gehen → Basic Attack → Goblin A“ gegen drei Goblins, alle in der
  Initiative vor ihm, HUD-Warnung „vor ihm am Zug möglich: Goblin A, Goblin B, Goblin C“; zwei Salven vor seiner zweiten
  Entscheidung). Mechanik regelgerecht; Schwierigkeit offen für die Bewertung.
- N3-M-42007: Runner-Ende Zug 15 („4 HUD looks“): Wolf B hinter voller Deckung; die HUD sagte „HUD-Auswahl nicht sendbar:
  Wolf B is behind full cover (no line of sight)“, der Testspieler schickte viermal denselben Bolt. Produkt erklärt das
  Hindernis, nicht den Ausweg → COVER-01. Kein Runner-Fehler (der Text war sichtbar), Spielweise Klasse 4 mit Anteil 1.
- N3-R-42005 (Bewertung eval/N3-R-42005.eval.json): 27 gesendete Eingaben, 26 legitim, 25 sofort, 0 Fehlbuchungen, keine
  Klasse 1. Klasse 2: #21 der Planer schrieb die Bindungs-ID der HUD-Auswahl falsch ab („nicht sicher verbunden“), #22
  wiederhergestellt (einmalig, beobachten). #18–#20 Schleichen gelungen (Stealth 63 gegen 64,29 %), die Wölfe kamen in der
  Erzählung bis ENGAGED heran, der Extraktor buchte beim Angriff „aware“ → kein Überfall, 27 Schaden. Drittes Auftreten nach
  Welle A R #14/#48: wann gelungenes Schleichen einen Überfall ergibt, ist eine Grundregel → Frage an den Nutzer, nicht geändert.
- N3-M-42007 (Bewertung eval/N3-M-42007.eval.json): 12 gesendete Eingaben, 10 legitim, 10 sofort, 0 falsche Ablehnungen,
  0 Fehlbuchungen. Abbruch #15 aufgeteilt: Spielweise (Klasse 4, fünfmal derselbe Bolt trotz sichtbarer Deckung), Runner
  (Klasse 6, Blickgrenze; zweimal der nicht gelistete Schlüssel action-send aus dem allgemeinen Bedienbeispiel), Produkt
  (Klasse 1, Ablehnung ohne Ausweg → COVER-01; die HUD-Meldung nimmt denselben Grund aus combat.js und nennt den Ausweg auf
  N4 ebenso). Klasse 2: #14 Erzähler „he could see it proper now“ trotz MEDIUM/full cover in seiner Zeile; #4–#6 der Erzähler
  schob vor die Zahlung einen Messschritt, die Registrierungskarte verfiel, #7 mit Worten gelöst (20 Gold genau einmal).
- N3-M-42006 (Bewertung eval/N3-M-42006.eval.json): 35 Eingaben, 34 legitim, 34 sofort, 0 falsche Ablehnungen, 0 Fehlbuchungen.
  Tod #37 legitim (64/100 HP ohne Rast weiter, zwei Speerträger mit Initiative 10/9 gegen 7; Warnung sichtbar) → Balance-
  frage an den Nutzer (die Gruppe in der Spanne des Aushangs ist für einen Magier der Stufe 4 allein kaum zu gewinnen; vor dem
  Kampf sieht er keine Stufen). Weitere Befunde, nicht geändert (einmalig oder geringe Wirkung): #6 Erzählerantwort bei
  finish=length als Wortsalat (zweites Auftreten nach Welle A R #71; Schutz läge im Host-Streaming, nur live prüfbar);
  #17/#29 Bodenliste „✎ Take“ für Dinge des Ortes (Brettzettel, eine zweite Gildenplakette, das Eintragsbuch der Gilde, vom
  Spieler selbst genommen; D3 schützt Geld, Mengen, Besitz – diese Dinge gehörten niemandem im Zustand); #8 Schafweide auf
  Reichsebene statt im Umland (+15 min, huntGround erkennt „Ashbridge's“ nicht); #34 Panel zeigt Maxima vor dem
  Stufenaufstieg; #24 Extraktor schloss die Bitte des Schäfers nie (Klasse 2); #36 sichtbares Modell-Denken „info: … Per
  protocol …“ vor der Erzählung (Klasse 3; 1 von 751 Erzählerantworten aller Läufe).
- N3-R-42005-T1 (Bewertung eval/N3-R-42005-T1.eval.json; Klasse R = Rogue, nicht Ranger): 22 Eingaben, 21 legitim, 21 sofort,
  0 falsche Ablehnungen, 0 Fehlbuchungen (Gebühr und Lohn je einmal). Tod #24 legitim und nachgerechnet (Goblins L6/L6/L7,
  Initiative 10 gegen 9, kein Überfall; Runde 1: 64 Schaden von 74 HP); Warnungen von Brett, Schreiber, Holzfäller, Panel und
  HUD, „Zurückweichen“ angeboten → Spielweise Klasse 4. Balance: das Novizenbrett trägt Gruppenjagden der Stufe 4–7, die
  Warnung sagt nur „groups may be dangerous“; für Stufe 2 allein nicht zu gewinnen → Frage an den Nutzer. Klasse 2: #21 Weg
  zu einer Rinne eine halbe Meile entfernt als Szenenschritt (keine Zeit). Klasse 1 (Anzeige): nach dem Tod noch Kampfknöpfe.
- N3-W-42004 (Bewertung eval/N3-W-42004.eval.json): 80 Eingaben, 75 legitim, 64 sofort (85,3 %), zweite Hälfte 36/38 sofort;
  6 falsche Ablehnungen (#24–#29 BACK-01, #71), 2 ungeschützte Fehlbuchungen: #40 4 Gold für Loft und Abendessen, obwohl er
  in #39 Arbeit statt Geld angeboten hatte („loft and supper square that way“; der Extraktor nahm den Tausch nicht auf, #40
  „i climb up to the loft“ nahm das offene Angebot zum genannten Preis an; Klasse 2, einmalig, nicht geändert); #75 ein
  Holztäfelchen im Gepäck trotz Korrektur „did not happen“ (gering). Gebühr 20 und Lohn 70 je einmal, Meilensteine 2/2.
  Klasse 1: #18 HUD-Auswahl „Näher gehen → Heavy Slash → Wild Boar F“, Planer schrieb genau diese Schritte, nannte die Bindung
  aber conflict → abgelehnt, „Dein Text“ zeigte nur den ersten Schritt → HUD-18. #71 skillHint las „aiming past its guard“
  als Fertigkeit Guard und fragte nach (einmalig, beobachten). Klasse 2: #17 Rückfrage „welcher Jährling“ neben gewähltem Ziel.
- Beobachtung: beide Tode der Welle B nach einem Angriff auf eine Gruppe mit mehreren schnelleren Gegnern (Welle A ohne
  Tod). Balance ist nicht Teil von D1–D7: keine Produktänderung, Frage an den Nutzer im Abschlussbericht.

## COVER-01 Volle Deckung: die Ablehnung nennt den Ausweg (Klasse 1, D6-Sinn) – Kandidat N4 (in Arbeit)
- Befund: N3-M-42007 #13–#15 (oben).
- Lösung: src/combat.js: „… behind full cover (no line of sight): no attack reaches it there until it shows itself or he
  gets a clear view of it (in his words: around the cover, or wait for it)“. Regel unverändert.
- Rot/Grün: tests/replay/nutzertest_full_cover.test.js (Fixture N3-M-42007; #13 rot auf N3; Schutz: #14 Schritt näher wie
  bisher, Deckung bleibt).

## BACK-01 Zurückgelassene Tiere kommen wieder statt abgelehnt zu werden (D5, Klasse 1, Blockade) – Kandidat N4 (in Arbeit)
- Befund: N3-W-42004 Zug 23–29 (Chat 45–58): nach seiner (gescheiterten) Suche auf dem Westpfad zeigte die Erzählung einen Keiler; die
  Engine lehnte ihn ab („group_unclear: 1 wild boar: 2 of this kind were left here a short while ago; the reply does not say
  which“, Patch 5). Der Keiler fehlte in der Welt, vier Angriffe auf ihn: „ATTACK — TARGET NEEDED … not a valid target in
  the active scene“ (Züge 24, 25, 27, 28, 29: fünfmal TARGET NEEDED); in Zug 30 wandte er sich ab, in Zug 31 brachte der
  Extraktor den Keiler mit seiner alten ID zurück (Kill #33). Keine falschen Kills, Zählung 2/3 korrekt; 8 Eingaben bis zum Schlag.
- Ursache: vorsorgliche Ablehnungsregel (Patch 5 „which is the story's to say, nothing is picked“), D5 verlangt
  Wiederverwendung statt solcher Regeln, wenn sie echte Blockaden erzeugen.
- Lösung: src/v4/world.js: weniger Tiere als hier kürzlich zurückgelassen sind welche von ihnen, so verletzt wie sie waren
  (nie unverletzte Kopien): zuerst eine ganze Gruppe genau dieser Größe (zwei Gruppen werden nicht gemischt), sonst der
  Reihe nach. Gleich viele oder mehr: wie bisher alle, nur die darüber neu. Tote und lange Zurückgelassene bleiben außen vor.
- Angepasst (ADAPTED N4 BACK-01): tests/v4/patch5.test.js (19) „one of two is a question“ → einer des Paars ist wieder da,
  nichts neu; (20) zwei von vier aus zwei Rudeln → ein ganzes Rudel, nicht gemischt; der „Tag später“-Teil lässt ihn vorher
  die Höhle verlassen, damit die Prüfung ihren Sinn behält.
- Rot/Grün: tests/replay/nutzertest_left_behind.test.js (Fixture N3-W-42004; #23 auf N3 abgelehnt und kein Keiler, auf N4
  ist mon.wild_boar_1 des Paars [wild_boar_1, wild_boar_2] wieder da, kein neues Tier; #24 verkettet: der Keiler steht im
  PRESENT des Planers).
- Gegenprobe Planer (probes/back, harness/probe_back.py, Lauf X-PROBE-BACK, Gruppe x, 0,0049 USD): aufgezeichnete
  Planeranfrage #24 alt 3/3 {new:"the grown boar"}; N4-Anfrage (nur die PRESENT-Zeile anders) 5/5 Ziel mon.wild_boar_1.

# Welle C (Kandidat N4 2dc1cfc3, Profil user_v3) – laufend

- N4-R-42008 (Bewertung eval/N4-R-42008.eval.json): 30 Eingaben, 29 legitim, 25 sofort; 3 falsche Ablehnungen (#26, #30,
  #31, alle Klasse 1 → DESK-03/ADDR-01); 0 Fehlbuchungen im Zustand, aber eine im Erleben: die Erzählung zahlte 40 Gold aus
  und siegelte den Auftrag, der Spieler hielt sich für bezahlt (Gold 48 = 30 + 18, Auftrag bis zum Ende READY). Abbruch #32:
  Spielweise (Klasse 4, fünf Klicks trotz sichtbarem „the listing expired“), Runner (Klasse 6, Blickgrenze), Produkt (Klasse 1,
  BOARD-02). Klasse 2: #25 gebucht war die Stadt, die Erzählung führte ihn an den Schalter, der Extraktor setzte den Schreiber
  in die Stadt – Ausgangspunkt der Blockade #26–#32.
- N4-M-42009 (Bewertung eval/N4-M-42009.eval.json; zweite lange Magier-Kampagne): 80 Eingaben, rc 0, Meilensteine 2/2,
  73 legitim, 65 sofort (89 %); 3 falsche Ablehnungen (#45 Waten → FORD-01, #56/#58 Quittungskarte → RCPT-01), 0 Fehlbuchungen
  (acht transaction.completed, je einmal: 50 − 29 + 165 = 186 = Endstand), 0 Produktabbruch. Zweite Hälfte (#43–#82): 38/40
  legitim, 32/38 sofort. Blockaden: #45–#47 Furt (gelöst #48), #56–#58 Quittungskarte (20 Gold verloren, ungelöst). Vier Kämpfe
  gewonnen, 4 von 5 Aufträgen abgegeben, Personen stabil (9 angelegt, 32 Rückkehren, 0 Dubletten). Weitere Klasse 1: #71
  HUD-19, #40 BOARD-03. Klasse 2 (beobachtet, nicht geändert): #15/#18 Heilerhütte „in Alderwatch“ unter dem Mühlhof angelegt
  (MECH-04-Muster), #20 bezahlte Heilung ohne HP, #52 Nehmen weggelassen, #76/#77 Gasthaus nicht als Ort gebucht (Schankraum als
  neuer Stadtort). D4-Bergung (Glocke) am angegebenen Ort, einmal ausgezahlt, keine Kopie.
- N5-R-42008 / N5-R-42010 (Kandidat N5 4f58f7d3): 402 vom OpenRouter-Konto (Guthaben erschöpft: total_credits 20,
  total_usage 20,158) in Zug 13 bzw. 11; Klasse 6, keine Produktbefunde; Wächter angehalten (meter/halt.json).

## DESK-03 Schreibtischschritt in der Stadt der Halle (Klasse 1, wiederkehrende Blockade, Fehlbuchung im Erleben) – Kandidat N5
- Befund: N4-R-42008 #26 „*i walk up to the counter* morning. im here to register as an adventurer — and ive a wolf kill to
  turn in for that sheep contract“ (in Ashbridge selbst, der Gildenschreiber anwesend): der Wächter strich Registrierung und
  Abgabe als „Zweck eines späteren Besuchs“ („im here to“), die Engine sagte NOTHING TO BOOK, die Erzählung zahlte 40 Gold aus,
  die nie gebucht wurden. #30 „*i wander back to garvins counter …* garvin. the seal for my forty“: die Abgabe fiel wieder
  weg (ADDR-01) und wäre hinter dem Szenenschritt auch nicht zur Halle gegangen. #31 „have a look at the board“ am Schalter:
  „NO BOARD HERE … he is not in one“, die Erzählung führte ihn aus der Halle. #32 das Brett vom Vortag (BOARD-02) → Ende.
- Ursache: deskWay (Phase 1, DESK-02) bringt einen Schreibtischschritt in der Stadt der Halle dorthin, aber (a) der Wächter
  strich „I'm here to …“ vorher, (b) ein Schritt innerhalb der Szene ({scene: …}) zählte als eigener Weg, (c) das Lesen des
  Bretts gehörte nicht zu den Schreibtischschritten.
- Lösung (D4: die Stadt ist, wo ihre Halle ist): agency.js – „I'm here to …“ ist der Schritt jetzt, wenn deskWay die Halle der
  Stadt von hier erreicht (catalog.js guardContext.deskHall); „so I can …“, „in order to …“ bleiben Zweck. commands.js
  deskWay – ein Szenenschritt ist kein Weg anderswohin; board.read ist ein Schreibtischschritt.
- Rot/Grün: tests/replay/nutzertest_desk_here.test.js (Fixture N4-R-42008; #26, #30, #31 rot auf N4; Schutz: „so i can … later“
  bleibt gestrichen).

## ADDR-01 Anrede am Satzanfang ist kein fremder Handelnder (Klasse 1) – Kandidat N5
- Befund: N4-R-42008 #30 „garvin. the seal for my forty whenever youve a moment“: quest.turn_in gestrichen als „what someone
  else does“ (npc_actor), weil der Name des Anwesenden das erste Wort war; die Ausnahme für Anreden galt nur für party/go mit
  Komma.
- Lösung: agency.js – ein Name eines Anwesenden am Anfang, gefolgt von „,“, „.“ oder „!“, ist die Anrede; geprüft wird der Rest.
- Schutz: „garvin takes the slip off the counter and pays out the forty“ bleibt das Tun des Schreibers (npc_actor).

## BOARD-02 Aushang vom Vortag: die HUD-Ablehnung nennt das heutige Brett (Klasse 1, D6-Sinn) – Kandidat N5
- Befund: N4-R-42008 #32: fünfmal „Annehmen“ auf dem Brett des Vortags im Chat, jedes Mal nur „the listing expired“ unter dem
  Eingabefeld; der Testspieler fand keinen Weg, der Runner endete an der Blickgrenze (Klasse 6 nur als Auslöser).
- Lösung: action_input.js – „the listing expired: the Guild renews its board every day; today's notices are on the board in
  the Guild hall (he reads it there, in his own words)“. tests/replay/mechnt_board.test.js angepasst (ADAPTED N5 BOARD-02).

## HUD-18 Widerspruch HUD/Text: „Dein Text“ zeigt seine Worte, wenn der Plan nur die Auswahl spiegelt (Klasse 1, D6) – Kandidat N5
- Befund: N3-W-42004 #17/#18: „Näher gehen → Heavy Slash → Wild Boar F“ gewählt, „*i close in on the nearest yearling and swing
  heavy at its flank*“ getippt. Der Planer sah das andere Ziel und antwortete conflict (richtig: D6 lehnt ab, die Engine wählt
  nicht), seine Befehle fragten aber nur zurück (#17 clarify) oder wiederholten die Schritte der Auswahl (#18). Die Ablehnung
  zeigte „Dein Text: geplant als clarify“ bzw. „… → Wild Boar F“: der Widerspruch stand nirgends auf dem Bildschirm.
- Lösung: action_input.js reconcileHudPlan – spiegelt der Plan bei conflict nur die Auswahl oder fragt nur zurück, zeigt
  „Dein Text“ seine eigenen Worte. Ein Plan einer anderen Handlung zeigt weiter, als was er geplant wurde.
- Rot/Grün: tests/replay/nutzertest_conflict_words.test.js (#17, #18 rot auf N4; Schutz: andere Handlung bleibt „geplant als …“).

# Welle C2 (Befunde aus N4-M-42009, offline geprüft) – Kandidat N6 (in Arbeit)

## RCPT-01 Klar erzählte Zahlung neben ihren eigenen Worten wird gebucht (D3, Klasse 1, Blockade, Geld verloren) – Kandidat N6
- Befund: N4-M-42009 #56: Dredge zahlte die vereinbarten 20 Gold für die Natter: „… and counted twenty gold into Alaric's palm,
  whole coins … "Twenty, as agreed."“ Der Extraktor meldete coin.gift mit said „Twenty, as agreed.“ und den Geldworten daneben
  (money.quote). world.js giftFree suchte die Geldworte nur innerhalb von said → missing → Quittungskarte dec.pay.t51.r1
  („RECEIPT CARD — NOT BOOKED … wallet 111 gold → 131 gold“, vom Spieler als gebucht gelesen); #57 Story-Handlung → Karte
  verfallen; #58 „#pay dec.pay.t51.r1“ → „NOT PAID — there is no open payment card“. 20 Gold dauerhaft verloren, nichts falsch
  gebucht.
- Lösung (D3: klare Übergabe direkt buchen): world.js giftFree – stehen die Geldworte nicht in said, aber genau einmal im selben
  Absatz wie said, lesen sich dort exakt (moneyLiteral verified) und stehen in einem Satzteil, der selbst Geld übergibt
  („counted twenty gold into Alaric's palm“, nicht „mentions 50 gold in his purse“: tests/v4/fix143_finance Q1/Q2, der
  erste Entwurf ohne diese Bedingung fiel dort durch), sind sie die Geldworte dieser Übergabe. Alle übrigen
  Prüfungen (Phase, Beziehung, Geber anwesend, Versprechen/Verneinung an den Geldworten, doppelte Meldung, schon gebucht)
  bleiben; alles andere bleibt die Quittungskarte.
- Rot/Grün: tests/replay/nutzertest_mill_road.test.js (Fixture N4-M-42009; #56 rot auf N5: Gold 111 → 131 genau einmal, keine
  Karte). Schutz: Geldworte in einem anderen Absatz als said → weiter Quittungskarte, nichts gebucht.
- Nicht geändert: die Kartenzeile „wallet X gold → Y gold“ ist das gemeinsame Format aller Karten (Kauf, Verkauf, Gebühr,
  Quittung) und beginnt mit „NOT BOOKED“; der Verfall mit der nächsten Handlung bleibt (D1/D3: die Karte gilt für den Moment).

## HUD-19 D6-Meldung zeigt den abweichenden Planschritt (Klasse 1, D6) – Kandidat N6
- Befund: N4-M-42009 #71: „Näher gehen → Arcane Bolt → Wild Boar A“ gewählt, „*i step closer and loose the bolt at the big one
  before they notice me*“ getippt (#70 hatte mon.boar2 „the bigger one“ genannt). Planer: move closer → Boar A (wie die Auswahl),
  arcane_bolt → Boar B, Bindung conflict. Ablehnung richtig, aber „Dein Text: „i step closer“ – geplant als Bewegung näher →
  Wild Boar A“: das abweichende Ziel stand nicht da; der Spieler hielt es für ein Bewegungsproblem.
- Lösung: action_input.js reconcileHudPlan – „Dein Text“ zeigt den ersten Planschritt, der vom Schritt der Auswahl an seiner
  Stelle abweicht (sonst wie HUD-18).
- Rot/Grün: nutzertest_mill_road.test.js #71 (rot auf N5) → „Dein Text: „loose the bolt at the big one …“ – geplant als Arcane
  Bolt → Wild Boar B“. HUD-18-Tests (nutzertest_conflict_words) unverändert grün.

## FORD-01 Hindernis am Standort auf dem Weg: Vorbeikommen ist der Weg selbst (Klasse 1, Blockade) – Kandidat N6
- Befund: N4-M-42009 #43 Reise zum Mühlhof, auf dem Weg angehalten am „collapsed culvert and flooded ford“ (feat.1, am
  Standort); #45 „right then, the broad shallows it is *i wade in, keeping off the roadbed like he said*“ → journey.continue +
  attempt pass feat.1 → „NOT DONE … the earlier journey has not arrived yet“. #46/#47 Panelblick und Szenenschritt, Ankunft erst
  #48.
- Lösung: commands.js – ein attempt mit aim pass auf ein sichtbares Hindernis, das hier steht, ist kein Schritt nach der Ankunft
  (afterTravel); er wird hier gewürfelt (features.js attemptEvents, unverändert).
- Rot/Grün: nutzertest_mill_road.test.js #45 (rot auf N5) → „GETS PAST/FAILS — collapsed culvert and flooded ford“. Schutz:
  aim disable (unschädlich machen) nach dem Reiseschritt wartet weiter auf die Ankunft.

## BOARD-03 Veralteter „Annehmen“-Knopf nennt den Grund (Klasse 1, D6-Sinn) – Kandidat N6
- Befund: N4-M-42009 #40: „Annehmen“ auf der Brettkarte des Vortags für den Glocken-Auftrag, den er #30 abgegeben hatte →
  „Dieser Vertrag ist hier nicht mehr annehmbar“ ohne Grund.
- Lösung: action_input.js validateActionSelection – der Zusatz nennt den bekannten Grund: „(er hat ihn schon abgegeben und ist
  bezahlt)“, „(er gehört ihm schon: Reiter Quests)“, „(er ist gescheitert)“, „(nicht während eines Kampfes)“.
- Rot/Grün: nutzertest_mill_road.test.js #40 (rot auf N5).

# Welle D (Kandidat N6 adb2d3ca, Profil user_v3) – laufend
- Guthaben vom Nutzer ergänzt (Konto 30 USD), Halt aufgehoben (meter/halt-2-20261211T0426Z.json archiviert); Auftragsverbrauch
  bis dahin 1,559 USD (p1 0,3005, x 0,1363, p2 1,1218).
- N6-R-42010 (Glassmere): Abbruch in Zug 20 (repeated_model_failure). Ab Zug 18 war jede Planerantwort Zeichensalat (sechs in
  Folge, teils bis zur Längengrenze 2000), beginnend mit einem längeren Cache-Präfix beim Anbieter (cached 12800 → 14592); drei
  sichere Fortsetzungen, keine Fehlbuchung, Engine unverändert. Klasse 6 (Anbieter/Modell). Wiederholung N6-R-42010-T1.
- N6-R-42008 (Ashbridge): läuft.
- N6-R-42008 (Ashbridge): Abbruch in Zug 59 (ui, Blickgrenze des Runners): in der Gildenhalle am Morgen danach klickte der
  Testspieler fünfmal „Annehmen“ auf der Chat-Brettkarte des Vortags. Abgegebener und eigener Auftrag nannten ihren Grund
  (BOARD-03), der abgelaufene Aushang „Clear Mossback Warrens Level 1“ (Status expired) nur „Dieser Vertrag ist hier nicht mehr
  annehmbar“ – derselbe Ablauf wie N4-R-42008 #32 (BOARD-02 deckte nur den Pfad previewQuestAcceptance „the listing expired“
  ab). Klasse 1 (Produkt) mit Auslöser Klasse 6 (Runner-Blickgrenze). Bewertung läuft.

## BOARD-03 Nachtrag: abgelaufener Aushang (Status expired) nennt Grund und heutiges Brett (Klasse 1, wiederkehrend) – Kandidat N7
- Lösung: action_input.js validateActionSelection – „(der Aushang ist abgelaufen: die Gilde erneuert ihr Brett jeden Tag; die
  Aushänge von heute hängen am Brett in der Gildenhalle, dort liest er sie in eigenen Worten)“.
- Rot/Grün: tests/replay/nutzertest_board_expired.test.js (Fixture N6-R-42008, Endstand; rot auf N6, Schutz: die anderen
  Gründe bleiben).
- Nicht geändert: die Brettkarten im Chat sind statisches HTML des Antwortzeitpunkts; ihr Knopf bleibt stehen, die Ablehnung
  nennt den Grund.
- N6-R-42008 Bewertung (eval/N6-R-42008.eval.json): 57 Eingaben (#3–#59, #59 nicht gesendet), 49 legitim, 47 sofort (96 %);
  1 falsche Ablehnung (#27 → HUD-20); 0 Goldfehlbuchungen (50 − 20 + 30 + 55 − 4 − 2 − 2 − 1 = 106, je einmal; Kupfer nie als
  Gold gebucht, zweimal Rückfrage nach Gold), 1 ungeschützte Besitzfehlbuchung (#58 → SHOWN-01); keine wiederkehrende
  Blockade; Ende #59 Runner-Blickgrenze (product_abort false; BOARD-03-Nachtrag). REG-01 (#5) und BOARD-03 (#13) griffen;
  Wolf-Rückzug, #assign-Ablehnungen, Brandeisen-Bergung (D4, eine Auszahlung, keine Kopie) sauber. Klasse 2: #53/#54
  Kupferpreis des Erzählers (zwei Eingaben verloren).

## SHOWN-01 Die gezeigte Ware ist die gekaufte (D3/D4 Besitz, keine Kopie, Klasse 1, ungeschützte Fehlbuchung) – Kandidat N7
- Befund: N6-R-42008 #56 der Schuster legte „tin of dubbin“ ins Regal (Objekt) und bot „tin of dubbin for the boots“ für 1 Gold
  an, ohne die Zeile an das Objekt zu binden (Extraktor: zwei Namen, kein lines[].object); #57 Kauf → neue Dose
  „tin of dubbin for the boots“ im Gepäck; #58 „*i take the dubbin*“ nahm die gezeigte gratis: zwei Dosen für 1 Gold. TAKE-01
  deckt nur dieselbe Nachricht ab, wareOnSale nur den gleichen Namen.
- Lösung: trade.js bookPurchase/shownFor – eine Warenzeile ohne Objekt ist das eine Ding, das die Erzählung in derselben Antwort
  wie das Angebot gezeigt hat, wo das Angebot ist (oder beim Verkäufer), dessen Name der Zeilenname ist oder darin als ganze
  Wörter steht (oder umgekehrt): der Kauf bewegt dieses Ding. Zwei solche Dinge, ein Ding aus einer anderen Antwort oder mit
  anderen Worten: wie bisher.
- Rot/Grün: tests/replay/nutzertest_cobbler.test.js (#57, #58 rot auf N6; Schutz: ein Ding anderer Worte bleibt liegen, der
  Kauf legt wie bisher an).

## HUD-20 „Zurückweichen“ mit Worten, die das einzige Wesen nennen, ist der gewählte Schritt (Klasse 1, D6) – Kandidat N7
- Befund: N6-R-42008 #27 „Zurückweichen“ gewählt, „easy now *i say quietly and step back a few paces, giving her the den*“
  getippt; der Planer nannte als Ziel die Füchsin, das einzige andere Wesen der Szene → „Widerspruch: Ziel: ausgewählt nichts,
  dein Text Red Fox Vixen A“. Dieselbe Wahl ohne Worte (#29) wich von ihr zurück. Nicht blockierend.
- Lösung: action_input.js reconcileHudPlan – ein Schritt ohne Ziel der Auswahl, dessen Plan das einzige Wesen nennt, von dem er
  sein kann (anwesend, nicht der Spieler, nicht in seiner Gruppe), ist der Schritt der Auswahl.
- Rot/Grün: nutzertest_cobbler.test.js #27 (rot auf N6; Schutz: ein anderes Ziel bleibt Widerspruch).

## Welle D – Auswertung N6-R-42010 und N6-R-42010-T1 (Kandidat N6 adb2d3ca, Profil user_v3)
- N6-R-42010 (eval/N6-R-42010.eval.json): 15 bewertete Eingaben (t3–t17), 15 legitim, 14 sofort, 0 falsche Ablehnungen,
  0 Fehlbuchungen; Ende t20 Anbieter-Zeichensalat (Klasse 6, oben). t17 Ortsdrift (Klasse 2).
- N6-R-42010-T1 (eval/N6-R-42010-T1.eval.json, zweite Rogue-Langkampagne): 80 Züge, 78 Eingaben (t3–t80), 75 legitim,
  67 sofort (89 %); Rückgewinnung 3 von 10 Gelegenheiten; falsche Ablehnungen t42 (→ COND-01) und t70; 0 Fehlbuchungen
  (Gold, Mengen, Besitz), keine wiederkehrende Blockade, kein Produktabbruch. Ende: Budgetgrenze je Lauf des Labors
  (Turn-Reserve 0,03 USD, Klasse 6), Integrität OK, Spielstand fortsetzbar. Drei Jagdaufträge angenommen und abgegeben.
  Zweite Hälfte (ab Eingabe 41): 36/38 legitim, 29/36 sofort; die Kette t63–t68 ist Ortsdrift nach einem Erzähler-Überzug
  (Klasse 2, Mühlteich erzählt, Gildenhalle gebucht, endet mit dem Weg t69).

## COND-01 „if you say yes“ ist sein eigenes Ja (D3, Klasse 1, falsche Ablehnung eines klaren Geschäfts) – NICHT übernommen, Entscheidungsfrage
- Befund: N6-R-42010-T1 #41 der Ankäufer im Materialhaus: „Thirty-nine gold the lot, cash at this counter if you say yes
  tonight“; der Extraktor meldete das Gebot fest, finance_evidence CONDITIONAL_IF las „if you say yes“ als offene Bedingung →
  Gebot unverified; #42 „aye, thirty-nine for the lot suits me“ → „NOT AGREED“. Nicht blockierend: der Erzähler wiederholte
  das Gebot ohne Bedingung, #43 ging durch (39 Gold genau einmal).
- Erprobte Lösung: CONDITIONAL_IF – eine Bedingung, die nur sein eigenes Ja ist („if you say yes/aye“, „if you agree“), ist
  mit seiner Zustimmung erfüllt, wie „if you accept“ schon. Rot/Grün grün (Replay #41→#42 rot auf N6; Schutz „if the appraiser
  says yes“, „if the hides are dry“, „if you can bring the claws“ bleiben offen); Batch und Modern unverändert.
- Nicht übernommen: der volle Prüflauf zeigte den Schutztest „N9 B: the finance reader is frozen“ rot. Der Finanzleser ist seit
  der Mechanikrunde eingefroren (Gegenreview: keine einzelnen Sprachregeln je Lauf); D3 (ENT-430) hat ihn einmal für
  reportedPrice und den Zahlungsempfänger geöffnet, eine weitere Änderung braucht eine eigene Entscheidung. Der Fall gehört zur
  offenen Regelfrage FIN-UNV. Entwurf, Test und Fixture: eval/proposals/COND-01/ (finance_evidence.diff,
  nutzertest_glassmere.test.js, N6-R-42010-T1.json.gz). Frage an den Nutzer im Abschlussbericht.

## Beobachtet, nicht geändert (Welle D, nach Prüfung)
- Falsche Todeskorrektur „The engine's fights have killed none of the …“ (N6-R-42010-T1 t15, t28, t77; N6-R-42010 t17):
  combat_truth.js prüft erzählte Tode gegen die Kämpfe der Engine; der Zweig ohne erkannte Art greift auch bei Tieren, die nicht
  getötet wurden, sondern vertrieben oder schon tot erzählt sind. Ohne mechanische Folge (nichts gebucht, nur ein Hinweis im
  Erzählerkontext). Nicht geändert: die Lockerung schwächte den Schutz gegen erfundene Kills (D5: nur bei Spielproblemen).
- t55 veraltetes Ziel nach dem Verkauf treibt Phantomware in der Erzählung (t55–t58), nichts gebucht, die Engine lehnte t58
  richtig ab (Klasse 1/2, beobachten).
- t70 „CANNOT SELL — the material house is not here“: der Planer nannte als Käufer ein neues Wesen, der Erzähler hatte das
  Materialhaus aus der Szene gestrichen (Ortsdrift); einmalig, nicht blockierend (Klasse 1 mit Auslöser Klasse 2, beobachten).
- Ortsdrift ohne Schritt (t41–t49, t62–t68): Erzähler-Überzug, Buchung am wirklichen Ort, Korrektur im Kontext wirkungslos
  (Klasse 2, Modell; Kanonentwurf: Ortsangabe im Erzählerprompt).

# Phase 3 – eingefrorener Abschlusskandidat N7 `d676a605`
- N7 = N6 adb2d3ca + BOARD-03-Nachtrag, SHOWN-01, HUD-20. Prüflauf: core 3935/0, ui 287/0, tools 274/0, replay 413/0, Batch
  2235 Fälle / 258 abweichend, alle akzeptiert / 0 nicht akzeptiert, Modern 298 / 0 offen. Finanzleser unverändert (N9 B).
- Läufe (plans/p3.plan, Gruppe p3, je 0,21 USD): P3-W-43001 Alderwatch, P3-R-43002 Glassmere, P3-M-43003 Ashbridge, Profil
  user_v3, gestartet 11.12.2026 06:19 UTC.
- 06:25 UTC P3-W-43001 (Alderwatch): Tod in Zug 25 (defeat) nach drei abgelehnten Kapitulationen mit Gold → SURR-01
  (Produkt, Klasse 1). Phase 3 auf N7 damit nicht abschlussfähig: P3-R-43002 (34 Züge) und P3-M-43003 (32 Züge) wurden über
  ihren Anteil im Guard an der nächsten Anfrage beendet (Ende „ui: no reply after the message“, Laborstopp, Klasse 6), um das
  Budget für Phase 3 auf dem korrigierten Kandidaten zu sichern. Verbrauch der drei N7-Läufe 0,1565 USD. Alle drei werden als
  Teilläufe bewertet und archiviert (kampagnen/abgebrochen).
- Teilläufe vor der Bewertung (Ablehnungen aus digest.md): P3-M-43003 keine Ablehnung in 30 Eingaben. P3-R-43002 #25 CLARIFY
  beim Anwerben (#26 gelungen), #29/#30 „Select one identified companion or current offer.“ und #31 Planerfehler: eine
  Suchabsprache mit einem Konkurrenten („we search together, finder keeps the paper and i pay you something fair“) plante der
  Planer als Gruppenangebot an eine „neue“ Person statt an npc.lens_rival_stones; #32 als Gespräch gespielt (Klasse 1/2,
  drei Eingaben verloren, beobachten).

## SURR-01 Kapitulation mit Gold: seine Worte über die Sternchen hinweg, Angebotsworte sind ein Angebot, Grund auf Deutsch (Klasse 1, Blockade mit Tod) – Kandidat N8
- Befund: P3-W-43001 an der Furt auf der Oststraße; Zollräuber, er griff an, bei 3 HP verlangten sie „Toll. Sixty gold and
  you walk“. #22 „*i hold up my hands and drop the sword* i dont have sixty. i have sixty five total, take it and let me go“:
  der Planer zitierte über das Sternchen hinweg, plannedNegotiation (action_input.js) verglich roh (text.includes) →
  „Kampfhandlungen und Voraussetzungen ausdrücklich klären.“; #23 HUD „Kapitulieren · ohne Gegenleistung“ neben Worten über
  Gold → D6-Widerspruch mit Lösung (richtig); #24 „i surrender *i say and offer him all sixty five gold for my life*“: der
  Planer plante give, surrender.js checkTerms lehnte Angebotsworte für eine sofortige Übergabe ab → „An offer or condition
  cannot release property.“; #25 Flucht, Tod.
- Ursache: (1) der Verhandlungspfad war der einzige Befehlsweg ohne die Zitatnormalisierung von agency.js (Sternchen,
  Leerzeichen); (2) eine give-Zeile mit Angebots- oder Bedingungsworten wurde abgelehnt statt als Angebot gelesen, obwohl das
  HUD-„Angebot“ genau das ist (mode offer: nichts verlässt ihn vor der Annahme); (3) die Gründe von checkTerms erschienen
  englisch und ohne Ausweg.
- Lösung: surrender.js literalQuote (das Zitat als seine eigenen Worte der Nachricht, Sternchen und Leerzeichenfolgen außer
  Acht; nicht gefunden oder doppelt: unverändert) und offeredTerms (give/drop ohne Übergabewort oder mit „offer“, „if“,
  „promise“ → offer; zurückhaltende Worte „won't“, „would“, „pretend to“ oder eine Verneinung davor bleiben abgelehnt);
  action_input.js plannedNegotiation nutzt beides und nennt die Gründe von checkTerms auf Deutsch mit dem Weg über den Text oder
  das HUD-„Angebot“. Geld bleibt geschützt: ein Betrag ohne „gold“ (#22 „sixty five total“) wird weiter nicht gebucht.
- Rot/Grün: tests/replay/nutzertest_ford_toll.test.js (Fixture P3-W-43001; #24 und #22 rot auf N7; Schutz grün auf N7 und N8:
  „hand him sixty five gold“ übergibt sofort 65 Gold genau einmal, „i won't give him my sixty five gold“ bleibt abgelehnt).
- Nicht geändert: die Wucht der Kämpfe gegen Gruppen für einen Stufe-2-Charakter (offene Balancefrage an den Nutzer).

## Phase 3 auf N7 – Bewertung der Teilläufe (eval/P3-W-43001, P3-R-43002, P3-M-43003 .eval.json)
- P3-W-43001: 23 Eingaben, 21 legitim, 19 sofort; falsche Ablehnungen #22, #24 (SURR-01), richtige #14 (DEX), #23 (D6);
  0 Fehlbuchungen; Blockade #22–#24 mit Flucht und Tod #25; product_abort true (Bewerter: überwiegend produktbedingt,
  mitwirkend: Angriff auf eine Gruppe Stufe 4/5 mit Stufe 2 trotz angebotenem Umkehren #18, Fluchtchance 15 %, Balance).
- P3-R-43002: 32 Eingaben, 31 legitim, 24 sofort; falsche Ablehnungen #24, #25, #29, #30; 0 Goldfehlbuchungen, 1 ungeschützte
  Besitzfehlbuchung (#23, GIVE-DESK); Blockade #23/#24 ungelöst (Vertragsgegenstand beim Schreiber), #29–#31 gelöst in #32.
- P3-M-43003: 30 Eingaben, 30 legitim, 26 sofort; falsche Ablehnungen #19 (stilles Verwerfen) und #32 (Laborstopp-Zug,
  GIVE-DESK); 0 Goldfehlbuchungen, 1 ungeschützte Besitzfehlbuchung (#32); keine Blockade bis zum Stopp. Korrektur zum
  Zwischenstand oben: „keine Ablehnung“ galt nur für Systemantworten; #19 war ein stilles Verwerfen.

## GIVE-DESK Übergabe des Vertragsgegenstands am Gildenschalter wird Geschenk statt Abgabe (D4, Klasse 1, wiederkehrend, Blockade) – offene Nutzerentscheidung, N8 unverändert
- Befund: P3-R-43002 #23 „*i fish the lens out and hand it over*“ am Schalter → „GIVES … to Brava“, #24 „aye close it“ →
  Abgabe abgelehnt („not in his hands“), nur die Teilstufe 30 Gold angeboten; die Linse liegt beim Schreiber, der Vertrag ist
  praktisch unerfüllbar (zehn Eingaben Suche). P3-M-43003 #32 „*i heave the ledger onto the counter* … recovery done“ →
  „GIVES … to the guild clerk“, DESK-03 fügte den Weg zur Halle ein, die Abgabe „not in his hands“. Früher: M3-R-32061-T1 #12
  (D4_NOTIZEN: „give an den Schreiber statt Abgabe … → Offene Nutzerfrage“).
- Ursache (Bewerter): commands.js HANDLERS.give beachtet for_quests und den aktiven Bergungsvertrag nicht und liest die
  Übergabe am Schalter nicht als Abgabe; objectives.js evaluate RECOVER zählt nur Hände und getragene Dinge.
- Entscheidung: nicht in N8. Phase 3 läuft auf dem eingefrorenen N8; die Frage war seit der D4-Umsetzung als Nutzerfrage
  vermerkt. Varianten für den Nutzer: (A) die Übergabe des Vertragsgegenstands an den Schreiber der Gilde am Schalter ist die
  Abgabe; (B) die Engine bucht sie nicht als Geschenk (Besitz bleibt bei ihm) und nennt den Weg zur Abgabe; (C) die Abgabe
  zählt auch einen Gegenstand, den der Schreiber von ihm erhalten hat.

## Weitere Befunde der N7-Teilläufe (beobachten, nicht geändert)
- P3-M-43003 #19 „aye adder small jar please“ still verworfen (npc_actor): agency.js actorWords nimmt das Adjektiv „small“
  aus der Beschreibung der Verkäuferin („small, grey-streaked woman“) als Namenswort; #20 zahlte 5 Gold genau einmal (Klasse 1,
  nicht blockierend).
- P3-R-43002 #25 „corvan, come on, il take you for half the pay“ → CLARIFY (party.js partyDecision verlangt ein Wort der
  together-Liste); #26 gelungen (Klasse 1, nicht blockierend).
- P3-R-43002 #29–#31 Suchabsprache mit dem Konkurrenten (oben): Planer/Reparatur nannten eine neue Person; party_actions.js
  partyControl antwortet englisch und allgemein; #31 Reparatur mit unzulässigem Feld party_words → sicherer Planerfehler.
- P3-W-43001 #21: die Erzählung bot „Last chance to walk“ und „Sixty gold and you walk“, die Engine hatte keinen passenden
  Waffenstillstand; seine Zustimmung lief als Flucht mit 15 % (Klasse 2).

## Phase 3 auf N8 `b7dc9559` – Läufe und Bewertungen
- P3-W-43001-N8 (Warrior, Alderwatch, eval/P3-W-43001-N8.eval.json): 82 Züge, 80 Eingaben, Ende „done“ (Leitfadengrenze),
  kein Tod, Integrität OK. 74 legitim, 68 sofort (91,9 %); Rückgewinnung 2/7 (echte Wiederholung 1/4); falsche Ablehnungen
  t22, t79, t81; 0 Fehlbuchungen (50 − 20 + 40 + 70 + 50 = 190, je einmal, Kupfer nie als Gold); zwei Blockaden gleicher Art
  (Zahlungskarte verfallen, Ziel aufgegeben: t22–t24 Tempel, t44–t46 Huldas 8 Gold), Lauf ging weiter. Zweite Hälfte 32/36
  sofort (0,889). Klasse 1: t22 „one-gold offering … if you've it“ → NOT PAID (COND-01/FIN-UNV wiederkehrend, Finanzleser
  eingefroren); t79 HUD „Näher gehen → Heavy Slash“ beim Kampfbeginn, der Wolf wich zuerst aus, der Schritt fiel weg mit
  falschem Grund (engine.js combatTurn / combat.js approachInstead ohne state.encounter), t80 gelungen. SURR-01 hatte keine
  Lage (die Furt wurde nicht betreten).
- P3-R-43002-N8: Ende Zug 32 Anbieter-429 auf den Erzähleraufruf (Klasse 6). P3-R-43002-N8-T1: 66 Eingaben, Ende Zug 68
  Anbieter-429 concurrency_limit_exceeded auf den Planeraufruf (Klasse 6; die Warteschlange wiederholte diesen Code nicht,
  seit 07:05 UTC ergänzt). P3-R-43002-N8-T2: Blickgrenze Zug 9 (Testspieler wählte viermal ein Reiseziel ohne Senden,
  Klasse 4/6). P3-R-43002-N8-T3: 75 Eingaben, Ende Zug 77 an der Budgetgrenze des Laufs (Klasse 6, Kosten 0,1390); Bewertung folgt.
- P3-M-43003-N8: Tod Zug 34 (Dungeon Stufe 1, zwei Goblin-Speerträger, bei 16 HP weitergekämpft; keine Ablehnung).
  P3-M-43003-N8-T1: 64 Eingaben, Ende Zug 66 Anbieter-429 wie R-T1 (Klasse 6). P3-M-43003-N8-T2: Blickgrenze Zug 11
  (Testspieler ließ den nicht sendbaren Angriff hinter voller Deckung stehen; die Engine nannte Grund und „Entfernen“).
  P3-M-43003-N8-T3: Tod Zug 38 (Stufe 2 allein gegen vier Wölfe auf offenem Gras; Spielausgang). Kein Budget für einen
  weiteren Mage-Lauf: die Mage-Langkampagne auf N8 ist P3-M-43003-N8-T1.

### Bewertungen R-N8, R-T1, M-N8, M-T1 (Bewerter, eval/*.eval.json)
- P3-R-43002-N8-T1 (Rogue, 66 Eingaben): 64 legitim (zweimal `#assign DEX` richtig abgewiesen), 55/63 sofort (0,873),
  Rückgewinnung 2/7; falsche Ablehnungen t40, t59, t61; 0 Goldfehlbuchungen (50 − 20 + 40 − 2 − 4 − 5 = 59), ein kleines
  Besitzdoppel t15 (ein geschenkter Fisch wurde zwei Gegenstände, Klasse 2). Blockade t37–t41 (Bossgegnerin nach Rückzug
  verschwunden), latent: Kompassauftrag nicht abgebbar. Zweite Hälfte 26/26 legitim, 21/25 sofort (0,84).
- P3-M-43003-N8-T1 (Mage, 64 Eingaben): 64 legitim, 55/63 sofort (0,873), Rückgewinnung 8/8; falsche Ablehnung t48 (COND-01);
  0 Fehlbuchungen (Gold 166, „penny“ und Kupfer nie gebucht); keine Blockade. Zweite Hälfte 24/24 legitim, 19/23 sofort (0,83).
  DESK-02 (t11) und DESK-03 (t39) wirkten. Ortsdrift t41 (t43 aufgelöst).
- P3-R-43002-N8 (Rogue, 30 Eingaben): 28 legitim, 26/27 sofort, Rückgewinnung 1/1, keine falsche Ablehnung, keine
  Fehlbuchung, Gold 60, Ende 429.
- P3-M-43003-N8 (Mage, 32 Eingaben): 31 legitim, 29/31 sofort, Rückgewinnung 1/2; keine falsche Ablehnung; ein kleiner
  Besitzfehler t24 („the tray of gold“ als Gegenstand, Klasse 2). Tod t34 ist Spielausgang: Kampf bei 16/90 HP gegen einen
  unverletzten Goblin-Speerträger (81 HP), HUD bot „Flucht (ganzer Zug)“, keine Ablehnung, keine Freiangriffe; die Erzählung
  t33 deutete eine Verwundung des Goblins an (Klasse 3). Gleiches Muster wie N3-M-42006 #37. t10 Erzählerantwort mit ~17 000
  Zeichen durchgesickertem Modelldenken (finish=length, Klasse 6, bekannt).
- Keine der N7-Lagen kam wieder (andere Bretter): keine GIVE-DESK-Lage, keine Gruppen-/Absprachelage mit Rivalen, kein
  Adjektiv als Name, keine Kapitulation.

### Nach dem Einfrieren beobachtet, nicht geändert (N8)
- RETURN-01 (neu, blockierend, R-T1 t37–t41): „*i strike fast at the scored foreleg …*“ → „ATTACK — TARGET NEEDED … the
  Glimmer Queen is not a valid target“. Die Bossgegnerin war gesehen, nicht bekämpft; nach Rückzug und Rückkehr fehlte sie in
  der Szene. Ursache: living.js `witnessedOccupants` setzt Anwesende nur mit `left.standing` zurück, arrival.js
  `arrivalEvents` schreibt `left` ohne `standing`. Der Grottenauftrag war nicht abschließbar. Offen für die nächste Runde.
- N2-06-Variante (latent blockierend, R-T1 t49): „*i kneel and pick up the brass glint …*“ → Aufnahme gebucht, Kompass nicht
  an den Auftrag gebunden. Ursache: firewall.js weist den Extraktorbericht als `pc_inventory` ab; world.js `foundInTake`
  verlangt `for_quest`, der Bericht trug `anchor`; recovery.js `namesThing` verlangt das Wort „compass“ im Gegenstandsnamen.
- OFFER-PAID (neu, nicht blockierend, R-T1 t59): „*i pay the two gold and sit*“ → „offer.accept: not in that amount“ und
  falsche OVERREACH-Notiz, obwohl der Kauf nach der Antwort t58 schon gebucht war. Ursache: commands.js
  `HANDLERS['offer.accept']` hat keine „schon bezahlt“-Prüfung (nur `HANDLERS.buy`), Ausgabe „CANNOT BUY null“; die späte
  Buchung schloss das Angebot nicht. Zustand richtig.
- COND-01 wiederkehrend (R-T1 t61 „if the walker wants a bed“, M-T1 t48 „One gold if it's porridge alone“): je eine
  Zusatzeingabe. Eingefrorener Finanzleser, Nutzerentscheidung.
- combat_truth falsche „killed none“-Korrektur (M-T1 t51, ohne Wirkung); Ortsdrift R-T1 t66–t67 (Klasse 2).

### Bewertungen R-T3, M-T3, R-T2, M-T2 (Bewerter, eval/*.eval.json)
- P3-R-43002-N8-T3 (Rogue, 75 Eingaben, Langkampagne): 66 legitim, 62/66 sofort (0,94), Rückgewinnung 4/7; falsche
  Ablehnungen t20, t51, t52; 0 Fehlbuchungen im Zustand (Gold 240, je einmal); keine Blockade, Kette t51–t52. Sechs Kämpfe
  gewonnen, 5 Aufträge angenommen, 4 abgegeben; die Urkundenkiste (D4) am Verlustort gefunden (t74), genommen (t75), einmal
  abgegeben (t77, 60 Gold), keine GIVE-DESK-Lage. Zweite Hälfte (t43–t77) 30 legitim, 27/30 sofort (0,90). Ende 402 des
  Budgetwächters (Laufanteil, Klasse 6), Spielstand fortsetzbar. Gewirkt: DESK-03 (t12, t55, t77), HUD-19 (t45), REG-01.
- P3-M-43003-N8-T3 (Mage, 36 Eingaben): 36 legitim, 31/36 sofort (0,86), Rückgewinnung 3/5; falsche Ablehnungen t10, t21;
  ein kleiner Besitzfehler t31 (zweites Brotobjekt). Tod t38 als Spielausgang (Klasse 4): allein gegen vier Wölfe auf
  offenem Gras nach Warnung („groups may be dangerous“, Hüttenangebot des Schäfers, „ill take my chances“); Initiative
  13/13/13/12 gegen 7, Schaden regelgerecht, Flucht in jedem Kampfbild angeboten. Die Zielrückfragen t33/t34 („Which wolf is
  the biggest one?“) kosteten nichts, boten aber kein Unterscheidungsmerkmal (drei gleiche Wölfe; der Erzähler erfand einen
  Leitwolf, Klasse 2). t35 Basisangriff gebucht, Erzählung zeigte einen Bolt (Klasse 3).
- P3-R-43002-N8-T2 (Rogue, 6 gesendete Eingaben): 4/6 sofort, keine falsche Ablehnung; Ende an der Blickgrenze: der
  Testspieler klickte viermal denselben Reiseeintrag und sendete nie, obwohl „Aktion senden“ angeboten war (Klasse 4/6).
  t7 „head out to the east verge“ als Szenenschritt in der Halle geplant, Reisewunsch verloren (Klasse 2).
- P3-M-43003-N8-T2 (Mage, 8 Eingaben): 8/8 sofort; Ende an der Blickgrenze: Arcane Bolt hinter voller Deckung richtig
  gesperrt (COVER-01 nannte den Ausweg und „Entfernen“), der Testspieler ließ die Auswahl stehen (Klasse 4/6). Reibung:
  „Näher gehen“ ersetzt den gesperrten Angriff nicht; der Grund steht englisch in einer deutschen Statuszeile.

### Weitere Befunde nach dem Einfrieren (N8, nicht geändert)
- WAGE-01 (neu, Klasse 1, nicht blockierend, R-T3 t51): „deal, five gold for the work. i leave you the pelts and fangs“ →
  Verkauf 2 Gold gebucht, der Lohn 5 Gold still als „schon gebucht“ verworfen. Ursache: world.js `giftFree` → Zweig
  „credited“ von `coinRefusal` (told=false) behandelt jede Gutschrift desselben Gebers als „diese Münzen“, wenn der Grund kein
  „separate“-Wort trägt, und vergleicht die Beträge nicht (5 gegen 2). Modellanteil: t50 Lohn nicht als Angebot gemeldet.
  5 Gold verloren.
- COND-01/FIN-UNV wiederkehrend (M-T3 t21): „fifteen for the lot, ten if you eat less“ ohne Münzwort → `moneyLiteral`
  currency_missing, `reportedPrice` (BARE_AFTER ohne „if“) griff nicht → CLARIFY; er zahlte 15 statt 10. Finanzleser
  eingefroren.
- R-T3 t20 (Klasse 2 mit Produktanteil): „wrench free“ als Rückzug geplant; combat.js `resolveAttack` meldete „D is at SHORT
  … no movement was declared“, während das Panel ENGAGED zeigte (gleiche Meldung t42).
- combat_truth falsche Tötungskorrektur wiederkehrend (R-T3 t30/t31).
