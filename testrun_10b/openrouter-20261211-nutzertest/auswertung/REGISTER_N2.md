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
