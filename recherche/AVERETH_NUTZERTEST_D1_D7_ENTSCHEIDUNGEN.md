# Avereth – Nutzerentscheidungen D1–D7 (Designvereinfachungen und Abnahmestufen)

Stand: 11. Dezember 2026. Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“. Alle Produktänderungen liegen auf `experiment/287-architecture-simplification` ab K18 `be606453` (Produktstand K17 `3eb7dc23`). Es gibt keine reguläre Engineversion und keine Produktübernahme; A0 `851f6278` bleibt der reguläre Stand.

Registereinträge: ENT-428 (D1) bis ENT-434 (D7) in [`ideenregister/register.json`](../ideenregister/register.json). Die Belege, Originale und Bewertungen liegen im Archiv [`testrun_10b/openrouter-20261211-nutzertest/`](../testrun_10b/openrouter-20261211-nutzertest/README.md). Ergebnisse und Urteil stehen im [Abschlussbericht](AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md), die Einzeländerungen im [Änderungsindex](AVERETH_NUTZERTEST_AENDERUNGSINDEX.md).

Unverändert gelten alle übrigen Nutzerentscheidungen, insbesondere N7 in der ursprünglichen Claude-Variante (ENT-423), T10, die Reisezeiten 15/60 (ENT-424), die Einheitswährung Gold (ENT-417) und die mechanische Spielerhoheit.

## Übersicht: welche alten Regeln ersetzt oder geändert werden

Die alten Einträge bleiben im Register erhalten und nachvollziehbar. Ein Eintrag mit „ersetzt“ gilt für den Experimentstand nicht mehr; „geändert“ heißt, der Kern bleibt und ein benannter Teil ist durch die neue Entscheidung abgelöst.

| Alte Regel / Eintrag | Inhalt (kurz) | Neu | Wodurch |
|---|---|---|---|
| ENT-376 (S13-B) | Händlerangebot während derselben Begegnung verbindlich („PRICE STANDS“, `.282 K6 S13`) | **ersetzt** | D2 (ENT-429): Händler dürfen Angebot und Preis ändern; geschützt ist nur der angenommene Kauf |
| ENT-383, Teil „keine willkürliche Neubepreisung gemäß S13“ | Entwicklungsmöglichkeit löst keine neue Händlerbegegnung oder Neubepreisung aus | **geändert** | D2: eine Neubepreisung ist erlaubt; der Persönlichkeitsteil von ENT-383 bleibt |
| PRICE-01 `listsMore`, PRICE-02 `closest`, Hinweis HAN-05 (Mechanik-Naturtest) | Wortähnlichkeitsreparaturen für den Preiswächter | **entfernt** | D2 |
| HANDEL-11 (PRICE-03, „dieselbe Ware“) | offene Regelfrage zum Preiswächter | **gegenstandslos** | D2: es gibt keinen Wächter „kein höherer Preis in derselben Begegnung“ mehr |
| N9 B / ENT-425, Finanzleser eingefroren | strukturierte Bestätigung statt Phrasenregeln, Leser unverändert | **geändert** | D1/D3: Der Kern (Karte bei offener Zustimmung, keine Doppelbuchung) bleibt. Geändert sind: gemeldeter Preis durch eigene Worte (`reportedPrice`), klare Zahlung als Zustimmung (`plainPay`), Gildengebühr nach klarer Zustimmung (`feeConsent`). Neuer SHA-Stand im Wächtertest |
| KR2-02 `agreesToAmount`, P1-HAN-02 `feeStated`, `payArgument will` (Planerpfad der Gildengebühr) | Lesart der Gebührenzusage aus englischen Wendungen | **ersetzt** (nur Planerpfad) | D1: `feeConsent` (fragt, zweifelt, lehnt ab, bedingt, schiebt auf?) plus bekannte Gebühr; Nicht-Planerpfad unverändert |
| Planerregel „information question, not registration consent“; Agency verwirft `guild.register` als Frage | Frage am Schalter wird verworfen oder repariert | **ersetzt** | D1: Frage oder unklare Zusage öffnet die Registrierungskarte |
| HANDEL-10 | Gebührenkarte oder Lesart der Zusage | **umgesetzt** | D1 |
| Bergung: Suchgebietsprüfung `inScope` bei Story-Funden, Pflicht-REACH des Fundorts | Fund zählt nur im Suchgebiet, volles Ziel verlangt den Ort | **ersetzt** für gewöhnliche Bergungsaufträge | D4 (ENT-431) mit Nutzerpräzisierung |
| QUEST-15 | erzählter Fund außerhalb des Suchgebiets / Kopie | **umgesetzt** | D4 |
| ENT-119 (O3-B, organisch erweiterbares Suchgebiet) | belegte Hinweise erweitern das Suchgebiet | **überholt für gewöhnliche Bergung** | D4: das Suchgebiet ist dort nur noch ein erzählerischer Hinweis; ENT-119 bleibt Zielrichtung für Aufträge mit echter Ortspflicht |
| HUD-Abgleich: jedes Zusatzfeld, exakter Kapitulationsadressat, leerer Plan mit Bindung → Ablehnung mit interner Meldung | „Unbekannte Felder in der Auswahlbindung“ u. a. | **vereinfacht** | D6 (ENT-433) |
| UI-29 | verständliche Meldung bei Bindungsfehlern | **umgesetzt** | D6 |
| §13.10.2 als Voraussetzung jeder Spieltestfreigabe | 95 % sofort, 99 % Wiederherstellung, 90 % NPC-Wiederverwendung | **geändert** | D7 (ENT-434): bleibt langfristiges Produktziel; für den persönlichen Entwicklungsspieltest gelten eigene Kriterien |

Nicht berührt: ENT-360 (gemeinsame Handelsgrenze, Vorrat), ENT-417 (Gold), ENT-418–424, ENT-426, die Fold-/Speicherregeln, Kampfregeln, Reiseregeln.

## D1 – Gildenregistrierung: Variante C (ENT-428)

**Entscheidung.** Eine eindeutige Zustimmung zur kanonischen Gildengebühr meldet direkt an. Ist die Zustimmung tatsächlich unklar, gibt es eine Bestätigungskarte. Der bewährte Ablauf des persönlichen Spielers bleibt: beim Schreiber nach der Registrierung fragen, die Gebühr erfahren, mit einer kurzen Handlung wie `*i pay and finish the registration*` bezahlen. Die Gebühr wird dem Spieler nie als Wissen unterstellt; sobald sie im Spiel genannt wurde, ist das kanonische Angebot mechanisch verfügbar. Mitgliedschaft, einmalige Gebühr, Guthaben und Plakette bleiben geschützt.

**Umsetzung** (`f15fd527`):
- Planerpfad: Eine Zahlung der Gildengebühr in der Halle ist Zustimmung, wenn die Gebühr bekannt ist (seine Worte nennen sie oder sie wurde vor dieser Nachricht genannt) und seine Worte zur Gebühr nichts fragen, bezweifeln, ablehnen, bedingen oder aufschieben (`feeConsent`).
- Alles andere am Schalter wird zur Registrierungskarte (Route `registration`, bestätigt mit `#pay <id>`), auch `guild.register` ohne Zahlung und ein Vertrag, der auf die Mitgliedschaft wartet.
- Nennt die Erzählung eine Gebühr, die die Firewall als Kanonpreis verwirft, öffnet die Engine das kanonische Angebot zum Kanonpreis.
- Plakette und Rang vergibt weiter allein `registerEvents`.

**Ursachen der Originalfälle** (unterschieden, wie verlangt):
- M4-G-31027 #6 und M4-E-31025-T1 #5: Finanzleser – die Zusage („Here's twenty gold“, „Yes … twenty gold“) wurde nicht als Zustimmung gelesen.
- M4-A-31029 #7: Planerschritt fehlte bzw. wurde als Frage verworfen; das Angebot entstand erst mit `guild.register`.
- Widersprüchliche Narration (falsche Gebühr in der Prosa): Kanonangebot zum Kanonpreis statt Übernahme der Erzählzahl.

**Tests:** `tests/v4/d1_registration.test.js` (8 Tests, Originale und Nutzerablauf „Frage → Gebühr → i pay“).

**Natürliche Belege** (Phase 1: 11 bewertete Läufe N1-*; Phase 2: 12 Läufe N2-*, N3-*, N4-*; Phase 3: 12 Läufe P3-*, davon 3 auf N7 `d676a605` und 9 auf N8 `b7dc9559`):
- Phase 1: angemeldet in 10 von 11 Läufen, jeweils im Ablauf des Nutzers: Anmeldewunsch ohne genannte Gebühr ergab Registrierungskarte und Nennung der 20 Gold, die eigene klare Zahlung im nächsten Zug meldete direkt an, genau einmal (N1-B-41001, N1-B-41003, N1-G-41001-T1, N1-G-41004, N1-G-41004-T1, N1-H-41003, N1-H-41004 je #4/#5; N1-T-41003 #13/#14 nach einer Gebührenfrage; Vergleichsspieler N1-GX-41001-T2 #4/#5, N1-TX-41004-T1 #9/#10). Der Knopf „Bezahlen…“ öffnete nur die Karte, gebucht wurde über die Worte.
- N1-T-41004 (nicht angemeldet): #14 ließ der Planer die Anmeldung weg (Klasse 2, keine Karte); die Firewall verwarf die erzählte Gebühr als Kanonpreis, die Engine legte das kanonische Angebot zu 20 Gold an. #15 klare Zustimmung richtig abgelehnt („NOT BOUGHT … 6 gold short“, 14 Gold nach eigenen Einkäufen), #17 Karte mit „not enough coin“.
- Phase 2: angemeldet in 12 von 12 Läufen, genau einmal 20 Gold. Direkt aus eigenen Worten bei offener Karte: N2-M-42003 #5, N2-R-42002 #5, N2-W-42001-T1 #5 (diese drei auf N2/N2H, ohne REG-01), N3-W-42004 #5, N3-R-42005 #5, N3-R-42005-T1 #5, N3-M-42006 #5, N4-M-42009 #7 („*i nod* yes ill take it“; ab N3 mit REG-01).
- Unklare Zusage → Karte: N4-R-42008 #5 („*i take the pen and write my name in the ledger*“ ist keine Zahlung, neue Karte), #6 über den Kartenknopf bestätigt; N3-M-42007 #5 („thats all“) ebenso richtig nicht als Zahlung gelesen.
- Fehlschlag mit Folgekorrektur: N2-W-42001 #5 und #8 klare Zahlung bei offener Karte → Planer leer, „NOTHING TO BOOK“, Karte verfiel (#5 erzählte der Erzähler die Anmeldung samt Plakette); #7 Annahme als Nichtmitglied abgelehnt, angemeldet erst #9 über das Angebot. Ursache Widerspruch im Planerprompt → REG-01 (Kandidat N3). Auf N3/N3R/N4 trat der Kernfall in 5 von 7 Läufen auf und wurde jedes Mal gebucht.
- N3-M-42007 #4–#7 (Klasse 2, nicht geändert): Der Erzähler schob vor die Zahlung einen Messschritt, die Karte verfiel mit #5, #6 „#pay“ ins Leere („NOT PAID — there is no open payment card“), #7 klare Worte meldeten über das Angebot an.
- Nicht vorgekommen: eine Erzählung mit abweichender Gebühr (genannt wurden stets 20 Gold; der Kanonpfad griff nur bei richtiger Gebühr, N1-T-41004 #14, N3-M-42007 #4); eine vorausgesetzte, noch nicht genannte Gebühr.
- Fehlbuchungen: 0 (keine Anmeldung ohne Zustimmung, keine doppelte Gebühr).
- Phase 3: angemeldet in 12 von 12 Läufen, jeweils genau einmal 20 Gold (`checks.registration`, `checks.gold_ledger`). Immer im Ablauf des Nutzers: eine Nachricht am Schalter ohne Zahlungszusage (in elf Läufen „im here to register“ oder eine Vorstellung, in P3-R-43002-N8-T2 die Annahme eines Aushangs, s. unten) ergab die Registrierungskarte, die Gebühr nannte erst diese Antwort („REGISTERS — pending: the Guild's registration fee is 20 gold“). Die eigene klare Zahlung in der nächsten Nachricht meldete direkt an (`offer.accept offer.registration`). REG-01 griff in allen zwölf Läufen.
- Phase 3, N7: P3-W-43001 #4/#5 und P3-R-43002 #4/#5 mit Kartenknopf „Bezahlen…“ und eigenen Zahlworten; P3-M-43003 #4/#5 nur mit Worten („put the twenty gold on the counter“).
- Phase 3, N8: Kartenknopf und eigene Zahlworte in P3-W-43001-N8, P3-R-43002-N8, P3-R-43002-N8-T1, P3-R-43002-N8-T3 und P3-M-43003-N8-T3 (je #4/#5) sowie P3-M-43003-N8 #8/#9 (vorher #4–#7 Suche nach der Halle). Nur Worte in P3-M-43003-N8-T1 #5 („ill pay the twenty gold“) und P3-M-43003-N8-T2 #5. Nach der Bewertung von P3-W-43001-N8 öffnet der Knopf nur die Bestätigung; dort zahlten die Worte.
- Phase 3, Karte über einen wartenden Vertrag: P3-R-43002-N8-T2 #5 Annahme eines Aushangs ohne Mitgliedschaft → „CANNOT ACCEPT YET … The Guild's registration fee is 20 gold“ mit Registrierungskarte; #6 Knopf und „aye do it *i say and pay the 20 gold fee*“ → angemeldet. Der Aushang blieb gelistet und wurde erst #8 angenommen.
- Phase 3 nicht vorgekommen: eine unklare Zusage, eine Zahlung vor der Nennung der Gebühr, eine Anmeldung ohne genug Gold.
- Fehlbuchungen Phase 3: 0. Die erzählte zweite Zahlung in P3-R-43002-N8-T2 #8 („the coins crossed the counter“) wurde richtig nicht gebucht.

## D2 – Händlerpreise: Variante B (ENT-429)

**Entscheidung.** Händler dürfen Angebote und Preise ändern. Geschützt ist der Preis einer konkreten, vom Spieler bereits angenommenen Kaufentscheidung, nicht jeder irgendwann genannte Preis. Keine ungefragte höhere Abbuchung; ein abweichendes Angebot ist eine neue Entscheidung des Spielers. PRICE-01/02/03 werden nicht durch weitere Wortähnlichkeitsheuristiken fortgeführt.

**Umsetzung** (`f15fd527`):
- Entfernt: der Block „PRICE STANDS“ (`.282 K6 S13`, ENT-376/383), PRICE-01 `listsMore`, PRICE-02 `closest`, Hinweis HAN-05.
- Ein neues Angebot ersetzt das alte (`repriced`). Gebucht wird nur, was er annimmt (`offer.accept`, Kauf im Limit `max_gold`, Karte).

**Tests:** `tests/v4/d2_prices.test.js`; angepasst `r282_k6`, `r282_or282`, `r282_review`, `campaign_current` §6, `arch5_gegenproben` D.

**Natürliche Belege** (Phase 1: 11 bewertete Läufe N1-*; Phase 2: 12 Läufe N2-*, N3-*, N4-*; Phase 3: 12 Läufe P3-*, davon 3 auf N7 `d676a605` und 9 auf N8 `b7dc9559`):
- Phase 1, Angebot ersetzt und zum angenommenen Preis gekauft: N1-T-41004 #11/#12 – nach „eighty is past my purse“ bot der Schmied eine gebrauchte Klinge zu 30 Gold an (neues Angebot offer.t22.3), gekauft mit „thirty then, with the whetting thrown in“, genau einmal 30 Gold.
- Phase 1 ohne Preiswechsel des Händlers: N1-T-41003, N1-TX-41004-T1, N1-H-41003. Der scheinbare Wechsel 8 → 12 in N1-T-41003 #8/#9 war eine Fehllesung der Engine (→ N2-02, s. D3).
- Anzeige: N1-T-41004 #10 zeigte für dieselbe bedingte Zeile „NOT A BINDING OFFER … (80 gold)“ und „PRICE CONFIRMED … binding“ → N2-07.
- Offene Regelfrage (nicht geändert): Der Listenpreis gewöhnlicher F-Ausrüstung ersetzt den erzählten Preis (N1-T-41004 #5/#10: Beil 6 → 80, Neubau-Dolch 3 → 80; N1-TX-41004-T1 #6: Messer und Beil 80). Ob diese Engine-Preisbindung neben D2 bleibt, ist eine Wirtschaftsregel.
- Phase 2, Preis neu genannt und zum neuen Preis gekauft: N2-M-42003 #28 (Kupferpreis verworfen, dann „One gold for the pot“, 1 Gold), N4-M-42009 #37 (Eintopf von Kupfer auf 1 Gold neu genannt, 1 Gold).
- Fehlschlag: N3-W-42004 #38–#40 – Halloway bot neben 4 Gold auch Arbeit an („Help me dress and hang it … we'll call the loft square“), der Spieler nahm den Tausch an (#39), der Extraktor erfasste das neue Angebot nicht; #40 „i climb up to the loft“ nahm das alte 4-Gold-Angebot ohne Zahlwort an, 4 Gold ohne Wahl abgebucht (Klasse 2 mit Produktanteil: offer.accept ohne Preisbeleg bucht direkt; einmalig, nicht geändert).
- Nicht vorgekommen: eine Preiserhöhung derselben Ware nach Nennung oder Annahme; eine höhere Abbuchung als angenommen.
- Fehlbuchungen: 1 ungeschützte (N3-W-42004 #40), 0 geschützte.
- Phase 3, N7: ein Kauf ohne Preiswechsel, P3-M-43003 #18–#20 (Salbe zum genannten Preis, 5 Gold; zu #19 s. D3 und D5).
- Phase 3, N8, Preis neu genannt und zum neuen Preis gekauft: P3-M-43003-N8-T1 #47–#49 – der Koch nannte „a penny a bowl“ (Kupfer, nicht gebucht: „WANTS — a bowl of porridge; no price is known“), danach „One gold if it's porridge alone“. #48 als Bedingung abgelehnt (COND-01, s. D3), #49 genau einmal 1 Gold.
- Phase 3, N8, Angebot ersetzt ohne Kauf: P3-W-43001-N8 #23 – nach der verfallenen Zahlungskarte nannte der Priester „one gold to the pool“ neu. Die Engine schloss das bedingte Angebot (`repriced`) und legte ein festes zu 1 Gold an. Gekauft wurde nicht mehr (#25 aufgegeben, s. D3).
- Phase 3, N8, zwei Preise in einer Antwort: P3-M-43003-N8-T3 #20 „fifteen for the lot, ten if you eat less“ – 15 bindend, 10 nicht (ohne Münzwort, `currency_missing`). #21 Rückfrage mit beiden Wegen („take the full offer at 15, or treat 'bed and ale for ten' as a new counteroffer“), #22 nahm er ausdrücklich das volle Angebot zu 15 Gold. Keine Abbuchung ohne Wahl; der niedrigere Preis war nicht buchbar (Klasse 1, FIN-UNV, Finanzleser eingefroren).
- Phase 3, Gratisware richtig ohne Buchung: P3-W-43001-N8 #42 (Essen bei Hulda, „No price was recorded for a meal“), #75 und #76 (Brot und Käse, Werkzeug); P3-R-43002-N8-T3 #31 (Wexlow: „Nothing, man“, Bildschirm „PRICE OPEN … no binding total“), #33 und #50 (Salbe, Eintopf); P3-M-43003-N8-T1 #24 (bereitgelegte Salbe).
- Phase 3, Kupfer nur erzählt, nie als Gold gebucht: P3-W-43001-N8 #18 und #27 (Brückenzoll „a copper nothing“), P3-M-43003-N8-T1 #11 und #47.
- Phase 3 nicht vorgekommen: eine Preiserhöhung derselben Ware nach Nennung oder Annahme; eine höhere Abbuchung als angenommen.
- Fehlbuchungen Phase 3: 0.

## D3 – Allgemeiner Handel: Variante B (ENT-430)

**Entscheidung.** Planer und Extraktor bei natürlichen Handelsgesprächen stärker vertrauen, unnötige sprachliche Beweisanforderungen abbauen. Eindeutige Geschäfte gehen direkt, mehrdeutige über die vorhandenen Bestätigungskarten. Die Engine bleibt verantwortlich für Geldbewegungen, Mengen, Besitz, Guthaben, verfügbare Waren, autorisierte Zustimmung und Doppelbuchungsschutz. Keine neue Handelsarchitektur.

**Umsetzung** (`694ec6fc`, Nachtrag `a4f346c6`, Phase-1-Korrekturen N2-02 und N2-10 in `65d26460`):

| Bereich aus der Entscheidung | Umsetzung |
|---|---|
| natürliche Zustimmung zu Preisen | Ein vom Extraktor gemeldeter Preis bindet, wenn die eigenen Worte der Meldung ihn in der Antwort nennen (`finance_evidence.reportedPrice`); Silber, Spannen, Stückpreis als Summe, Geld für andere Waren, offene Bedingungen binden nicht |
| Bündel- und Gesamtpreise | Klare Zahlung genau in Höhe der offenen Zeilen kauft diese Zeilen (`exactPicks`), mit Mengenprüfung; wiederholte Zeilen sind weitere Lose (N2-02) |
| mehrere Waren in einem Geschäft | wie oben; Bestellung als Frage („that's 6 gold, right?“) ergibt eine Karte für genau diese Zeilen (N2-10) |
| Käufe mit Preisobergrenze | bei teilweise festen Preisen Kauf mit Obergrenze statt „NOT PAID — no hand-over“ |
| Verkauf mehrerer Gegenstände | eine Verkaufskarte für die ganze Partie an denselben Käufer; eigens bepreiste Verkäufe bleiben getrennt |
| Warenübernahme ohne Kauf | TAKE einer angebotenen Ware ergibt „NOT TAKEN“ und die Kaufkarte |
| Zahlungen und Geldempfang | klare Zahlung mit eigenem Zahlwort ist Zustimmung (`plainPay`); Empfänger des Planers gilt, solange seine Worte niemand anderen nennen |
| erneut angebotene Ware | ein neues Angebot ersetzt das alte (D2), gekauft wird zum angenommenen Preis |
| M3-M-32059-T1 #77 (Bündelpreis für einen Gegenstand gebucht) | Originaltest in `naturtest_finance`; Partie und Zeilenwahl statt Einzelbuchung |

**Tests:** `tests/v4/d3_trade.test.js`, `tests/replay/naturtest_finance.test.js` (SHA des Finanzlesers auf D3-Stand), `tests/replay/nutzertest_question_card.test.js`.

**Nicht in D3** (neue Grundregel, beim Nutzer): Anzahlungen auf Bestellungen (M2-F-31019 t11–t13).

**Natürliche Belege** (Phase 1: 11 bewertete Läufe N1-*; Phase 2: 12 Läufe N2-*, N3-*, N4-*; Phase 3: 12 Läufe P3-*, davon 3 auf N7 `d676a605` und 9 auf N8 `b7dc9559`):
- Phase 1 direkt gebucht, je einmal und genau zum genannten Preis (7 Käufe): N1-T-41003 #5 (vier Zeilen, 7 Gold) und #10 (drei Tränke, 12 Gold), N1-T-41004 #6 (5), #8 (1), #12 (30), N1-TX-41004-T1 #7 (zwei Zeilen, 6 Gold), N1-H-41003 #15 (Bündel aus Salbe und Verband, 12 Gold).
- Phase 1 mit Folgekorrektur: N1-T-41003 #8 zweimal dieselbe Zeile plus eine als „standing offer is 8“ abgelehnt, #9 Folgefehler → N2-02; N1-TX-41004-T1 #6 „that's 6 gold, right?“ → Rückfrage über alle 9 Positionen statt Karte („his words choose none of them“), #7 ohne Frage gekauft → N2-10.
- Phase 1 nicht geändert: N1-T-41004 #7 Stückpreis „rope by the fathom 1“ als Vorrat gelesen („only 1 of rope is on offer“; offene Regelfrage Stückwaren); N1-H-41003 #14 Nichtbuchung der Vorab-Zustimmung vertretbar, Grund „named no binding total“ falsch (Klasse 1); N1-T-41004 #12 der Kauf legte einen neuen Dolch an, der gezeigte blieb beim Schmied (Klasse 1, Geld und Ware richtig).
- Phase 2: 16 Handelsbuchungen in 12 Läufen (13 Käufe, 3 Verkäufe; gezählt aus `campaign.payments`), Geldbetrag bei 15 richtig. Kauf mit Obergrenze, gebucht nach der Antwort: N2-R-42002 #57 (9 Gold), N4-M-42009 #34 (6 Gold). Partieverkauf an einen Käufer: N2-W-42001-T1 #74 (Häute und Felle, 26 Gold) und #78 (Fänge und Hauer, 40), N4-R-42008 #29 (Fell und Fänge, 18).
- Phase 2, ohne Preis oder Zustimmung richtig nichts gebucht: N3-R-42005 #27, N3-W-42004 #37, N4-R-42008 #23/#28, N4-M-42009 #34 (Abendessen nur in Kupfer); zweite Zahlung an den Heiler nicht gebucht (N2-R-42002 #20, Karte, auf dem Bildschirm nicht sichtbar); erzähltes Nachzählen abgewiesen (N2-W-42001-T1 #78, N4-R-42008 #29).
- Phase 2 mit Folgekorrektur: N2-M-42003 #27/#28 ausgelegter Salbentopf ohne Kauf genommen, der Kauf legte dann einen zweiten Topf an (zwei Töpfe für 1 Gold) → TAKE-01; N4-M-42009 #56–#58 klar erzählte, vereinbarte 20 Gold („counted twenty gold into Alaric's palm“) nur als Quittungskarte, Karte verfiel #57, „#pay“ #58 ins Leere, 20 Gold dauerhaft nicht gebucht → RCPT-01.
- Phase 2 nicht geändert: N2-W-42001-T1 #36/#37 rhetorisches „if you can stand up at the table“ machte das Abendessen unverbindlich, die Annahme für 5 Gold fiel ganz (Regelfrage FIN-UNV); #53 Zahlschritt „for the bath“ als schon bezahltes Abendessen beantwortet (Klasse 1, #54 gebucht); #73 Gesamtgebot 26 nicht angelegt, Teilgrenzen → „NOT AGREED IN ADVANCE“ (Klasse 2, #74 gelöst); N3-W-42004 #40 (s. D2).
- Karte bei Unklarem: im Handel der Phase 2 nur die Zahlkarte N2-R-42002 #20 und die Quittungskarte N4-M-42009 #56; eine Bestellung als Frage (N2-10) ist in Phase 2 nicht verzeichnet.
- Fehlbuchungen: Phase 1 0; Phase 2 3 ungeschützte (N2-M-42003 #27, #28; N3-W-42004 #40), 0 geschützte; Geld nie doppelt gebucht.
- Phase 3, N7: ein Kauf, P3-M-43003 #20 (Salbe, 5 Gold genau einmal, ein Topf, keine Kopie). Davor #19 „aye adder small jar please“ still verworfen (`npc_actor`, Adjektiv als Name, s. D5; Klasse 1, nicht geändert).
- Phase 3, N8: 8 Handelsbuchungen in 9 Läufen (7 Käufe, 1 Verkauf; gezählt aus `campaign.payments`), jede genau einmal und zum angenommenen Betrag: P3-R-43002-N8-T1 #58 (Suppe und Ale ohne Preisgrenze bestellt, nach der Antwort gebucht „BOUGHT AFTER THE LAST REPLY“, 2 Gold), #62 (Zimmer, 4), #64 (Bündel „eggs and tea for five gold total“, 5); P3-R-43002-N8-T3 #41 (Abendessen, 2) und #51 (Partieverkauf aller Felle und Fänge an die Zöllnerin, 2); P3-M-43003-N8-T1 #42 („just the room“, 8) und #49 (Haferbrei, 1); P3-M-43003-N8-T3 #22 (Unterkunft, 15).
- Phase 3, ohne Preis oder Zustimmung richtig nichts gebucht: P3-R-43002-N8-T3 #40 („NOT BOUGHT — … the seller named no binding total“; #41 zum dann genannten Preis gekauft) und #31; P3-W-43001-N8 #9 (Beths „an hour of my wages“ ohne Summe); P3-R-43002-N8-T1 #60 (Lohnabsprache nur erzählt). Erzählte Auszahlungen und schon gezahlte Münzen abgewiesen: P3-R-43002 #13, P3-W-43001-N8 #58/#59, P3-M-43003-N8 #21, P3-M-43003-N8-T3 #16/#17.
- Phase 3, Karte bei Unklarem, danach verfallen (P3-W-43001-N8, zwei Blockaden gleicher Art laut `blockades`): Tempel #21–#25 – das Angebot „That's a one-gold offering to the pool, if you've it.“ galt als offene Bedingung; #22 klare Zahlung → „NOT PAID — payment card …“ (falsche Ablehnung, COND-01); #23 nur „Bezahlen…“ geklickt, Worte ohne Zahlung, die Karte verfiel mit dieser Handlung; #24 „#pay“ ins Leere („NOT PAID — there is no open payment card …“); #25 aufgegeben, Behandlung nie erhalten. Hulda #43–#46 – ihre klar erzählte Zahlung („eight gold … pushed them his way“) wurde nur zur Quittungskarte (Extraktor ohne `money`, `giftFree` liest `said` nicht; RCPT-01 nicht ausgelöst); #44 nur „Annehmen…“ geklickt, Karte verfiel; #45 „#pay“ ins Leere; #46 Griff nach den Münzen ohne Buchung (Klasse 2 mit Produktanteil). Die Kartenknöpfe öffnen nur die Bestätigung (`hub.js` `paymentsHtml`); der Verfall kam ohne Hinweis.
- Phase 3, COND-01 wiederkehrend (eine Bedingung, die nur sein Ja ist, gilt als offen; Finanzleser eingefroren, nicht übernommen): P3-W-43001-N8 #22 (s. oben, Ziel aufgegeben), P3-R-43002-N8-T1 #61 („four gold, if the walker wants a bed“; #62 gebucht), P3-M-43003-N8-T1 #48 („One gold if it's porridge alone“; #49 gebucht). Verwandt (FIN-UNV): P3-M-43003-N8-T3 #21, Alternativpreis ohne Münzwort (s. D2).
- Phase 3, OFFER-PAID (neu, Klasse 1, nicht blockierend): P3-R-43002-N8-T1 #59 „*i pay the two gold and sit*“ nach dem schon gebuchten Kauf #58 → „ACTION NOT POSSIBLE — offer.accept: not in that amount“ und falsche OVERREACH-Notiz. Gold richtig unverändert, keine Zweitbuchung. Ursache: `commands.js` `HANDLERS['offer.accept']` hat keine „schon bezahlt“-Prüfung.
- Phase 3, WAGE-01 (neu, Klasse 1 mit Modellanteil, nicht blockierend): P3-R-43002-N8-T3 #51 „deal, five gold for the work. i leave you the pelts and fangs“ → Verkauf 2 Gold gebucht, der Lohn 5 Gold still als schon gebucht verworfen (`world.js` `giftFree` → `coinRefusal`, Beträge 5 und 2 nicht verglichen); #52 die sieben Gold als `trade_settlement` abgewiesen.
- Phase 3 nicht ausgelöst: RCPT-01, SHOWN-01 (P3-M-43003 #18–#20 nur teilweise: der gezeigte Topf hatte kein Ding), TAKE-01; eine Bestellung als Frage (N2-10) ist in Phase 3 nicht verzeichnet. Das Symptom von RCPT-01 (klar erzählte Zahlung nicht gebucht) kam auf N8 zweimal über andere Pfade (P3-W-43001-N8 #43, P3-R-43002-N8-T3 #51).
- Falsche Ablehnungen im Handel auf N8: 7 der 12 (P3-W-43001-N8 #22; P3-R-43002-N8-T1 #59, #61; P3-M-43003-N8-T1 #48; P3-M-43003-N8-T3 #21; P3-R-43002-N8-T3 #51, #52).
- Fehlbuchungen Phase 3: Gold in allen 12 Läufen jede Änderung genau einmal (`checks.gold_ledger`), 0 Geldfehlbuchungen. Besitz auf N8: 3 kleine Fehler ohne Geldwirkung (Klasse 2; `nu_aggregate.py` zählt sie als geschützt, s. D5 und D7): P3-R-43002-N8-T1 #15, P3-M-43003-N8 #24, P3-M-43003-N8-T3 #31. Im Erleben ohne Buchung: 8 Gold (P3-W-43001-N8 #46) und 5 Gold (P3-R-43002-N8-T3 #51/#52).

## D4 – Bergungsaufträge: Variante C mit Nutzerpräzisierung (ENT-431)

**Entscheidung mit Präzisierung.** Bei gewöhnlichen Bergungsaufträgen steht der gesuchte Gegenstand im Mittelpunkt, nicht der Ort. Ein genannter Fund- oder Suchort ist ein erzählerischer Hinweis, keine mechanische Voraussetzung. Lässt der Narrator den Spieler den Gegenstand glaubwürdig anderswo finden (zum Beispiel ein am Fluss verlorenes Amulett bei einem Banditen oder in einer Hütte) und meldet der Extraktor den Fund, ist der Auftrag erfüllbar. Präzisierungen des Nutzers:
- Eine bloße Erwähnung ist kein Fund.
- Der gefundene Gegenstand wird eindeutig gespeichert; keine unnötigen Kopien.
- Keine doppelte Abgabe oder Auszahlung.
- Tatsächliche mechanische Hindernisse bleiben: geschlossene Behälter, erforderliche Zugänge, ausdrücklich verlangte Suchproben.
- Andere Questtypen behalten ihre sinnvollen Voraussetzungen.
- REACH-Pflichtbedingungen, die nur den vermuteten Fundort erzwingen, entfallen.
- Keine Mikrogeografie und kein Nähesystem. Der Nutzer will die großzügigere Regel zunächst praktisch ausprobieren.

**Umsetzung** (`74c12d66`, übernommen `7d7046c7`; Phase-1-Korrektur N2-06 in `65d26460`):
- `anchors.js`: Story-Funde eines Quest-Ankers ohne Suchgebietsprüfung; die eigene Engine-Suche (`how 'search'`) bleibt an das Gebiet gebunden. Der Fund muss dort liegen, wo er ist, bei ihm oder bei einer anwesenden Person.
- `recovery.js` (neu): Bindeweg `held` – ein Story-Gegenstand mit dem Namen des Auftragsgegenstands kommt in seine Hände (nie gekauft, nie Schein, nie doppelt).
- `world.js`: `object.new` mit `for_quest` bindet die reservierte Identität, eine zweite Meldung ist derselbe Gegenstand; nach einer gescheiterten Suche im selben Zug kein Fund. N2-06: sein eigener TAKE eines Dings hier (etwa eines Bündels, in dem die Prosa den Gegenstand zeigt) zählt als Zugriff.
- `objectives.js`/`guild.js` (`fullTiers`): REACH fällt aus dem vollen Ziel eines Bergungsauftrags; reine Erreichen-Aufträge unverändert.
- Anzeige: „verloren bei: X; ein Fund anderswo zählt auch“.

**Alte Regel nachvollziehbar:** Vorher verlangte `bindAnchorEvents` `inScope` (Held und Gegenstand im Suchgebiet) und das volle Ziel REACH des Suchorts; ein Fund in Hütte, Hof oder Lichtung neben dem Gebiet blieb ungebunden (QUEST-15, 15 Befunde im Mechanik-Naturtest).

**Tests:** `tests/v4/d4_recovery.test.js` (Originale M4-G-31012, M3-R-32061-T1; Schutz: Erwähnung, gekauftes Siegel, gescheiterte Suche, verschlossene Truhe, Engine-Suche außerhalb, Erreichen-Auftrag), `tests/replay/nutzertest_d4_take.test.js`.

**Offen beim Nutzer:** ob ein gekaufter Gegenstand (Rückkauf beim Hehler) über Besitz binden soll; ob `give` an den Schreiber als Abgabe gelten soll.

**Natürliche Belege** (Phase 1: 11 bewertete Läufe N1-*; Phase 2: 12 Läufe N2-*, N3-*, N4-*; Phase 3: 12 Läufe P3-*, davon 3 auf N7 `d676a605` und 9 auf N8 `b7dc9559`):
- Phase 1: vier Bergungsaufträge. Fund am genannten Ort über die eigene Engine-Suche, reservierte Ankeridentität, keine Kopie, Anzeige „lost at: …; found anywhere, it counts“ und REACH „not needed for the full goal“: N1-B-41003 #9/#10 (Wetterfahne, abgegeben, 45 Gold einmal, Doppelmeldung des Extraktors abgewiesen), N1-G-41001-T1 #11/#12 (Ring, READY), N1-T-41003 #17/#18 (Alembik, READY; die erzählte Mitnahme in #17 als Übergriff verworfen, genommen erst mit seinem TAKE #18).
- Phase 1, Kernfall gescheitert: N1-G-41004-T1 #9 „*i take the cloth bundle and check it*“ – das Rechnungsbuch im selbst genommenen Bündel, vom Extraktor mit for_quest gemeldet, verwarf die Firewall („REJECTED object.new:pc_inventory“); Auftrag bis Laufende offen, der Spieler hielt ihn für erledigt → N2-06.
- Phase 2: vier Bergungsaufträge in 12 Läufen. Fund anderswo: N3-W-42004 #78/#79 – die Fährglocke („lost at: the old ferry ford“) fand er nach gescheiterter Suche an der Furt (#54) Meilen flussab im Kahn am Kopf der Bucht, nahm sie, gebunden ohne Kopie; Abgabe bis Laufende (#82) nicht erreicht.
- Phase 2, Fund am genannten Ort: N2-R-42002 #67/#68 (Tasche), N3-R-42005 #24/#25 (Anhänger; „It sat in his palm“ ohne eigenes Nehmen zählte richtig nicht, erst sein TAKE #25), N4-M-42009 #27/#28/#30 (Glocke, abgegeben, 55 Gold einmal; erneuter Annahmeversuch #40 abgelehnt).
- Nicht vorgekommen: bloße Erwähnung als Fund gebunden, Kopie des Auftragsgegenstands, doppelte Abgabe oder Auszahlung, Sperre durch REACH (je 0). Der N2-06-Fall (Fund in einem selbst genommenen Behälter) kam in Phase 2 nicht wieder vor.
- Auftragsgegenstand wieder verloren: N2-R-42002 #79 „lash the satchel strap around my wrist and drop it in the skiff“ als DROP an den Ufergrund gebucht, RECOVER fiel von erledigt auf offen zurück (Klasse 2, bis Laufende unbemerkt, kein Registereintrag).
- Abgabe am Schalter (N2-01 und DESK-03 im Register mit D4 begründet): N1-G-41001-T1 #13 „not at a Guild hall“ trotz READY in der Stadt der Halle → N2-01; N2-W-42001-T1 #67 Rückweg in die Stadt mit Abgabe abgelehnt → DESK-02; N4-R-42008 #26/#30/#31 Abgabe in der Stadt der Halle gestrichen, die Erzählung zahlte 40 Gold aus, die nie gebucht wurden → DESK-03, ADDR-01.
- Fehlbuchungen: 0 geschützte; 1 ungeschützte (N2-R-42002 #79); dazu eine im Erleben ohne Buchung (N4-R-42008 #26, 40 Gold erzählt).
- Phase 3, N7: zwei Bergungsaufträge, beide am Schalter verloren (GIVE-DESK, offene Nutzerentscheidung, in N8 unverändert). P3-R-43002 (Linse): angenommen #17, Fund am Ort der Auslegung #19 (Boden-Entwurf „take“ und Worte, gebunden). #23 „*i fish the lens out and hand it over*“ am Schalter → „GIVES — Brass-bound magnifying lens to Brava.“; #24 „aye close it“ → „the desk does not settle it, … not in his hands“, nur die Teilstufe 30 Gold angeboten. Die Linse lag bei der Schreiberin, der Auftrag war praktisch unerfüllbar; #27–#34 suchte er weiter. Die Antwort #24 erzählte zudem einen Verlust aus dem Beutel (Klasse 2).
- Phase 3, N7, Fund anderswo: P3-M-43003 (Hauptbuch) angenommen #23 („lost at: public roadside verge outside Ashbridge; found anywhere, it counts“), drei Fehlwürfe am Wegrand #25–#27, Hinweis der Kinder #28, Fund im Graben am Mühlbach #29 über die eigene Suche, gebunden (`for_quests`); den vorzeitigen `quest.ready` des Extraktors wies die Engine richtig ab. #30 erzählte Aufnahme korrigiert (der Planer ließ das Nehmen aus), #31 TAKE, bereit. #32 „*i heave the ledger onto the counter* … recovery done“ → „GIVES … to the guild clerk“; DESK-03 fügte den Weg zur Halle erst danach ein, Abgabe „not in his hands“ (Laborstopp-Zug).
- Phase 3, N8: zwei Bergungsaufträge in 9 Läufen, keine GIVE-DESK-Lage. P3-R-43002-N8-T3 (Urkundenkiste): angenommen #57 (60 Gold, 30 für REACH des Zählschuppens), Suche am Verlustort #74 → „SEARCH CHECK … SUCCESS“, #75 TAKE, bereit erst mit Besitz; #77 Abgabe mit „turn in“ in der Halle (DESK-03 fügte den Weg ein) → 60 Gold genau einmal, keine Kopie. Ein Fund anderswo wurde hier nicht geprüft.
- Phase 3, N8, N2-06-Variante (Klasse 1, latent blockierend, nicht geändert): P3-R-43002-N8-T1 (Kompass) angenommen #43 (Anker an der Shallow Ford). #48 legte der Extraktor „glint of brass among the stones at the water's edge“ am Ort ohne Anker an; #49 „*i kneel and pick up the brass glint …*“ → Aufnahme gebucht, die Erzählung zeigt den Kompass, der Fundbericht wurde als `pc_inventory` abgewiesen („has not been found“, NOT READY). Ursache: `world.js` `foundInTake` verlangt `for_quest`, der Bericht trug `anchor`; `recovery.js` `namesThing` verlangt das Wort „compass“ im Namen. Eine Abgabe versuchte er bis Laufende nicht; #60 Klick „Annehmen“ auf die Karte des eigenen Auftrags blieb ohne Wirkung.
- Phase 3, übrige N8-Läufe: kein Bergungsauftrag angenommen (Aushänge nur am Brett, z. B. P3-W-43001-N8 Weihrauchfass und Schäferstab, P3-M-43003-N8-T1 Hauptbuch).
- Phase 3, Abgabe am Schalter auf N8 (meist Jagdaufträge), je genau einmal ausgezahlt: DESK-02 (Rückweg und Abgabe in einer Nachricht) P3-W-43001-N8 #17 (40 Gold), P3-R-43002-N8-T1 #15 (40), P3-M-43003-N8-T1 #11 (35); DESK-03 (Schreibtischschritt in der Stadt der Halle, Weg eingefügt) P3-W-43001-N8 #50 (70), P3-R-43002-N8-T3 #12 (30) und #77 (60; der Hundeauftrag 3/4 daneben richtig abgewiesen), P3-M-43003-N8-T1 #39 (40), P3-M-43003-N8 #21 (40), P3-M-43003-N8-T3 #16 (35).
- Phase 3 nicht vorgekommen: bloße Erwähnung als Fund gebunden, Kopie des Auftragsgegenstands, doppelte Abgabe oder Auszahlung, Sperre durch REACH (je 0). Fund anderswo nur auf N7 (P3-M-43003 #29); auf N8 lagen beide Funde am Ort der Auslegung.
- Fehlbuchungen Phase 3: N7 2 ungeschützte Besitzfehlbuchungen laut Bewertung (P3-R-43002 #23, P3-M-43003 #32, GIVE-DESK); N8 0. Der ungebundene Kompass ist keine Fehlbuchung, aber eine latente Blockade.

## D5 – Weltidentitäten: Variante B (ENT-432)

**Entscheidung.** Wiederverwendung etablierter NPCs, Orte und Gegenstände bei tatsächlichem Bedarf über vorhandene IDs, Namen und Kontext verbessern. Gelegentliche harmlose Dubletten und erzählerische Ungenauigkeiten sind akzeptabel. Keine neue Identitätsarchitektur, keine vorsorglichen Ablehnungsregeln; Vorrang haben Fälle mit Spielproblemen, falschen mechanischen Folgen oder wiederkehrenden Blockaden.

**Umsetzung:** keine eigene Identitätsänderung auf Vorrat. Geändert wurden nur Fälle mit mechanischer Folge:
- N2-06 (Auftragsgegenstand im eigenen Zugriff, gleiche Identität statt Ablehnung),
- N2-08 (erzählter Weiler ohne eigenes Umland liegt im Gebiet um ihn; die Kreaturen seines Auftrags behalten ihren Lebensraum),
- D4 (`object.new` mit `for_quest` bindet die reservierte Identität statt einer Kopie).
- N4 BACK-01 (Phase 2, N3-W-42004 Zug 23–29): kehrt er zu zurückgelassenen Tieren zurück und zeigt die Erzählung weniger, als dort
  zurückblieben, sind es welche von ihnen (so verletzt wie sie waren, zuerst eine ganze Gruppe dieser Größe), statt die Rückkehr als
  „welches ist unklar“ abzulehnen. Die alte Ablehnungsregel war vorsorglich und erzeugte eine Blockade von sechs Eingaben. Gegenprobe:
  der Planer zielt danach 5/5 auf das zurückgelassene Tier statt 3/3 auf ein neues.
- N4 KIND-01 (Phase 2, N2-M-42003 Zug 57): die Prüfung der erzählten Tode erkennt eine Art auch am Kopfwort der Aliasse des Ankers
  („restless dead“ mit Anker skeleton sind Skelette); die Auftragszählung bleibt unverändert streng.
- Phase 1/2, NPC-Wiederverwendung je Eingabe (Zählung wie `nu_aggregate.py`: Eingaben mit Rückkehr zu einer etablierten Person, dieselbe ID): Phase 1 51 von 52, Phase 2 201 von 205 (98 %).
- Phase 2, Langkampagnen mit 80 Eingaben (`campaign.npc_continuity`: angelegt / Rückkehren, davon mit derselben ID / Dubletten): N2-M-42003 7 / 30 (30) / 0, N2-R-42002 16 / 6 (6) / 2, N2-W-42001-T1 9 / 4 (3) / 1, N3-W-42004 5 / 26 (26) / 0, N4-M-42009 9 / 32 (32) / 0; die sechs vorzeitig beendeten Kampagnenläufe zusammen 18 / 56 (55) / 1.
- Harmlose Dubletten (Klasse 3, ohne Buchungsfolge): N1-H-41004 #15 (Schürzenfrau als „Marn of Smethwick“ neu), N2-R-42002 #9 (junger Fischer und „Dane“, dazu zwei IDs derselben Schlange) und #81 (Seilzieherin als „ferrywoman“), N2-W-42001-T1 #52 (Wirtin des Broken Spear), N3-R-42005-T1 #17 (Holzfäller neben Osric).
- Wiederkehr ohne neue Regel: N4-M-42009 #73/#80 Keiler B verließ die Szene und kam über die vom Extraktor genannte alte ID zurück, Kill #81 zählte (2/3); der BACK-01-Pfad wurde auf N4 nicht gebraucht. In N3-W-42004 löste sich die BACK-01-Blockade in #31 ebenso über die alte ID.
- Klasse 2, Orte (nicht geändert, wo nicht anders genannt): neue Orte statt bekannter oder im falschen Gebiet, mit falscher Wegzeit – N4-M-42009 #15/#18 Heilerhütte „in Alderwatch“ unter dem Mühlhof (MECH-04) und #77 Schankraum als neuer Stadtort statt des Gasthauses; N2-W-42001-T1 #34 Stadttor unter der Obstgartenmauer, #37 „the stairs“ als Stadtort; N2-M-42003 #13/#23 und N2-R-42002 #60/#63 nahe Orte auf Reichsebene (+60); N3-W-42004 #40/#41 Dachboden als eigener Unterort; N1-B-41001 #3 Gildenhalle doppelt (+15 min). N2-M-42003 #32/#34 Katakomben als neue Umlandstätte statt des bekannten Dungeons, Auftrag unerfüllbar (ungeschützte Fehlbuchung) → DUN-01 (natürliche Gegenprobe N3-M-42006 #28: Ankunft statt Halt).
- Klasse 2, Personen: N1-G-41001-T1 #12 und N4-R-42008 #25 – der Erzähler führte ihn über die gebuchte Stadt hinaus an den Schalter, der Extraktor verlegte den Schreiber in die Stadt (Ausgangslage von N2-01 bzw. DESK-03).
- Phase 3, NPC-Wiederverwendung je Eingabe (Zählung `nu_aggregate.py`): N7-Teilläufe 42/44 = 95,5 % (`npc_place` Person 40/42, Ort 5/5); N8 alle neun Läufe 115/118 = 97,5 % (Person 62/62, Ort 11/20); N8-Langkampagnen 67/67 (Person 45/45, Ort 10/12). Fehlstellen bei Personen: P3-M-43003 #8 (Fährfrau als „Sella“ neu), P3-R-43002 #33 (Linsensucher als „Dritt“ neu), P3-M-43003-N8-T2 #4 (Schreiberin), P3-M-43003-N8-T3 #8 und #12 (Marla). Fehlstellen bei Orten (neue Orts-ID statt einer bekannten): P3-M-43003-N8-T1 #22, #43; P3-M-43003-N8 #19, #25; P3-R-43002-N8-T1 #44, #55, #56; P3-R-43002-N8 #20, #31.
- Phase 3, Langkampagnen auf N8 (`campaign.npc_continuity`: angelegt / Rückkehren, davon mit derselben ID / Dubletten): P3-W-43001-N8 7 / 34 (34) / 0, P3-R-43002-N8-T3 8 / 22 (22) / 1, P3-M-43003-N8-T1 10 / 30 (30) / 0; die sechs übrigen N8-Läufe zusammen 27 / 59 (59) / 2; die drei N7-Teilläufe zusammen 18 / 44 (42) / 2. Gedächtnislücken auf N8 0; auf N7 eine (P3-R-43002 #24: die Erzählung ließ Brava sagen, die Linse liege nicht auf ihrem Tisch; der Zustand führte sie bei ihr).
- Phase 3, harmlose Dubletten (Klasse 3, ohne Buchungsfolge): P3-M-43003 #8 (Sella), P3-R-43002 #33 (Dritt), P3-W-43001 (zwei Billhook-Männer als eine Entität); P3-R-43002-N8-T3 #35 (zweiter Schreiber `npc.clerk`, ab #55 wieder der alte), P3-M-43003-N8-T3 #8 und #12 (Marla dreifach), P3-W-43001-N8 #28 (mögliche Wolfsdubletten). Erzählerische Ungenauigkeiten (Klasse 3): die Person am Schalter wechselt in der Erzählung das Geschlecht (P3-R-43002-N8 #16, P3-R-43002-N8-T1 #15) oder wird anders beschrieben (P3-M-43003-N8-T1 #50 „younger woman“).
- Phase 3, Besitzdubletten (Klasse 2, klein, ohne Geld): P3-R-43002-N8-T1 #15 (Brannocks Forellenbündel an ihn bewegt und zusätzlich „smoked fish“ angelegt; die Lage liegt außerhalb von SHOWN-01, das nur Käufe mit gleichem Namen deckt), P3-M-43003-N8 #24 („*i pocket the gold*“ nach der Auszahlung legte „the tray of gold“ als Gegenstand an), P3-M-43003-N8-T3 #31 (zweites Brot, obwohl er den Laib schon trug).
- Phase 3, Klasse 2, Orte (nicht geändert): Ortsdrift P3-M-43003-N8-T1 #41 (Gasthaus erzählt, Halle gebucht; #43 aufgelöst), P3-R-43002-N8-T1 #66/#67 (Szenenschritt im Gasthaus, erzählt eine halbe Meile entfernt am Graben; die Aufnahme #67 im Gasthaus gebucht), P3-R-43002-N8-T3 #53 (leicht); N7 P3-M-43003 #18 (Salbenladen nur erzählt, Kauf in der Halle) und #31 (Erzähler bis an den Schalter, gebucht in der Stadt). Neuer Ort auf falscher Ebene: P3-R-43002-N8-T1 #44 (Sumpfstraße vor den Mauern als Stadtort), P3-M-43003-N8 #25 (Steinbruchweg als Stadtort, erzählt einen halben Tag nach Osten; #26 Weg zum Dungeon gebucht). Bekannter Ort nicht gewählt: P3-M-43003-N8 #4 (Suche statt Weg zur Halle), P3-R-43002-N8-T2 #7 (Weg zum Wegrand als Szenenschritt in der Halle, Reisewunsch verloren).
- Phase 3, RETURN-01 (neu, Klasse 1, blockierend, nicht geändert): P3-R-43002-N8-T1 #37–#41 – die Bossgegnerin der Grotte (Glimmer Queen, gesehen, nie bekämpft) fehlte nach Rückzug (#35) und Rückkehr (#37) im Zustand. #38/#39 „NOTHING TO BOOK“, #40 „ATTACK — TARGET NEEDED … the Glimmer Queen is not a valid target“, #41 aufgegeben; der Grottenauftrag war nicht abschließbar. Ursache: `living.js` `witnessedOccupants` setzt Anwesende nur mit `left.standing` zurück, `arrival.js` `arrivalEvents` schreibt `left` ohne `standing`. BACK-01 betrifft zurückgelassene Tiere nach einem Kampf und griff hier nicht: die Königin war nie im Kampf.
- Phase 3, Adjektiv als Name (N7, Klasse 1, nicht blockierend, nicht geändert): P3-M-43003 #19 „aye adder small jar please“ still verworfen (`npc_actor`): `agency.js` `actorWords` nahm „small“ aus der Beschreibung der Verkäuferin („small, grey-streaked woman“) als Namenswort; #20 zahlte 5 Gold genau einmal. Auf N8 kam die Lage nicht vor (andere Bretter).
- Phase 3, bekannte Person nicht wiederverwendet (N7, Klasse 1/2): P3-R-43002 #29–#31 – die Suchabsprache mit dem anwesenden Konkurrenten plante der Planer auch nach Reparatur an `{new: „the lens seeker“}` statt an `npc.lens_rival_stones`; Antwort „Select one identified companion or current offer.“, #31 sicherer Planerfehler, #32 als Gespräch gelöst. Auf N8 keine Absprache mit einem Rivalen.
- Phase 3 nicht ausgelöst: BACK-01 (zurückgelassene Tiere, aber keine Rückkehr zu ihnen: P3-R-43002-N8 #27, P3-R-43002-N8-T3 #73/#76), KIND-01 (keine Untoten). Die falsche Korrektur „killed none“ aus `combat_truth` kam ohne Wirkung wieder (P3-M-43003-N8-T1 #51, P3-R-43002-N8-T3 #30/#31).

**Bewertung:** Harmlose NPC-Dubletten sind Befundklasse 3 und keine Fehlbuchung. Die NPC-Wiederverwendung wird je Lauf gemessen (Ziel §10.3: ≥ 90 %).

## D6 – HUD und Freitext: Variante C (ENT-433)

**Entscheidung.** Bei einem tatsächlichen Widerspruch zwischen ausgewählter HUD-Aktion und getipptem Text entscheidet die Engine nicht eigenmächtig. Die Rückmeldung nennt die ausgewählte Aktion, den Widerspruch und einen einfachen Korrekturweg; interne Fehlermeldungen allein reichen nicht. Rollenspieltext neben HUD-Aktionen bleibt erlaubt.

**Umsetzung** (`f28ad574`, übernommen `315f6773`):
- `action_input.js` `hudConflict`/`reconcileHudPlan`: Meldung „Nicht ausgeführt – HUD-Auswahl und Text widersprechen sich; die Engine entscheidet das nicht selbst.“ mit Auswahl (Label), Textzitat, Widerspruch in Spielerbegriffen und Korrekturwegen (beides über Aktion + Nebenaktion; nur Text; nur Auswahl mit „Text ist nur Rollenspiel“). Die interne Ursache bleibt als `code` bzw. `plan.hud_conflict`.
- Vereinfacht (Planerrauschen blockiert nicht mehr): leere Zusatzfelder; Planer-Adressat bei einer an alle gerichteten Kapitulation ohne Übergabe; leerer Plan mit vollständiger Bindung = Auswahl allein.
- Neu vor der Ausführung erkannt: eine weitere Kampfhandlung neben der Auswahl (bisher erst technisch in der Runtime abgelehnt).

**Alte Regeln nachvollziehbar:** Jedes zusätzliche Feld, ein abweichender Kapitulationsadressat und ein leerer Plan mit Bindung führten zur Ablehnung mit internem Text („Unbekannte Felder in der Auswahlbindung“, „Auswahlbindung fehlt oder ist doppelt“). Originale: M3-W-32063 Zug 17 und #150, M4-E-31008 Zug 17, M4-G-31015-T1 Zug 15/16.

**Tests:** `tests/replay/nutzertest_d6_hud.test.js` (13 Fälle; Basis 9 rot); angepasst `mechnt_hud`, `e8_growth`.

**Offen beim Nutzer (neue Grundregeln):** HUD-Nebenaktion als Hauptauswahl plus getippter Angriff automatisch kombinieren? Gesten bei einer HUD-Kapitulation („I drop my knife“) als Rollenspiel statt Gegenleistung?

**Natürliche Belege** (Phase 1: 11 bewertete Läufe N1-*; Phase 2: 12 Läufe N2-*, N3-*, N4-*; Phase 3: 12 Läufe P3-*, davon 3 auf N7 `d676a605` und 9 auf N8 `b7dc9559`):
- Phase 1: kein echter Widerspruch zwischen HUD und Text; 44 Eingaben mit HUD-Schritt und Text in 11 Läufen ohne Fehlalarm (`refused_false` 0). Die Vereinfachung griff in N1-G-41004 #11: leerer Plan mit vollständiger Bindung, die Auswahl allein ausgeführt, der Text galt als Rollenspiel.
- Phase 1 mit Folgekorrektur: der Reichweitenhinweis versprach an LONG „Schritt und Angriff gehen dann zusammen“ (N1-B-41003 #15, N1-G-41004-T1 #13) → N2-03.
- Phase 2, echter Widerspruch richtig nicht ausgeführt, Auswahl, Widerspruch und Korrekturweg genannt, nichts verbraucht (8 Fälle): N2-W-42001 #29 (Guard gewählt, Angriff getippt; als „weitere Kampfhandlung“ vor der Ausführung erkannt), N2-W-42001-T1 #21 (Ausweichen gegen Heavy Slash), N2-M-42003 #52 (Arcane Bolt gegen „swing at it“), N2-R-42002 #31 (Flucht gegen Angriff), N3-W-42004 #16–#18 (Ziel Wild Boar F gegen „nearest yearling“), N4-M-42009 #71 (Ziel Boar A gegen „the big one“).
- Davon Erklärung unvollständig, mit Folgekorrektur: N3-W-42004 #17 („Dein Text: geplant als clarify“) und #18 (Auswahl und „Dein Text“ gleich) → HUD-18; N4-M-42009 #71 zeigte nur den ersten Planschritt, das abweichende Bolt-Ziel fehlte, der Spieler las ein Bewegungsproblem → HUD-19. N2-W-42001-T1 #21 nannte nur „Bewegung näher“, nicht den getippten Heavy Slash (Nebenbefund).
- Falsche Ablehnungen in Phase 2 (5, laut `hud_summary`): N2-R-42002 #35/#36 leise Annäherung im Text neben „Näher gehen“ als „Reise statt Bewegung näher“ → HUD-15; #28 leeres Fähigkeitsfeld als Widerspruch → HUD-16; #12 der Planer meldete selbst „conflict“ (Klasse 2, nicht geändert); N3-R-42005 #21 Auswahl-ID falsch abgeschrieben, „nicht sicher verbunden“ (Klasse 2, #22 wiederhergestellt).
- Planer nicht stabil: N3-W-42004 #19 band dieselbe Eingabe, die er in #18 als Widerspruch gemeldet hatte (Klasse 2). Ab #20 wählte der Spieler den Korrekturweg „Text ist nur Rollenspiel“; Worte in späteren HUD-Zügen blieben danach ohne Wirkung (#69 leise Annäherung ohne Schleichwurf).
- Rückmeldungen ohne Grund oder Ausweg (D6-Sinn), korrigiert: CLAR-01 (N2-W-42001 #27), CMD-01 (N2-W-42001-T1 #27), COVER-01 (N3-M-42007 #13–#15), BOARD-02 (N4-R-42008 #32, Laufende an der Blickgrenze), BOARD-03 (N4-M-42009 #40).
- Fehlbuchungen: 0; die Engine wählte in keinem Widerspruchsfall selbst.
- Phase 3, Umfang (`hud_summary`): auf N8 114 Eingaben mit HUD-Schritt und Text und 22 rein über das HUD in 9 Läufen, darunter 54 Kampfzüge mit HUD; auf N7 28, 7 und 10.
- Phase 3, N7, echter Widerspruch richtig nicht ausgeführt: P3-W-43001 #23 (HUD „Kapitulieren · ohne Gegenleistung“, getippt „thats all of it, its yours just let me go“). Die Meldung nannte Auswahl, abweichenden Planschritt (HUD-19), seine Worte (HUD-18) und drei Wege, darunter „Angebot“. Davor #22 „Kampfhandlungen und Voraussetzungen ausdrücklich klären.“, danach #24 auf dem Weg „nur den Text“ „An offer or condition cannot release property.“ (englisch, ohne Ausweg). Beides waren keine HUD-Widersprüche, sondern Rückmeldungen ohne Grund oder Ausweg; es folgte der Tod #25 → SURR-01 (Kandidat N8: Gründe auf Deutsch mit dem Weg über den Text oder das HUD-„Angebot“). Auf N8 Phase 3: nicht ausgelöst (keine Kapitulation, keine Forderung).
- Phase 3, N8, echter Widerspruch richtig nicht ausgeführt, Meldung auf Deutsch mit Auswahl, abweichendem Planschritt (HUD-19) und drei Lösungen, nichts verbraucht: P3-R-43002-N8-T1 #29 (gewählt „Zurückweichen“, das die Fähigkeit ersetzt hatte; getippt „i stab at the glassy body with my dagger“; #30 derselbe Text ohne HUD ausgeführt), P3-R-43002-N8-T3 #45 (gewählt „Razor Cut → Feral Dog H → Evasive Step · zurück“, getippt „let it go its done …“; #47 per HUD gelöst).
- Phase 3, falsche Ablehnungen mit HUD auf N8: 3 (`hud_summary.refused_false`; N7 0). P3-M-43003-N8-T3 #10 – Rollenspielworte („easy now, i came all this way“) neben gewähltem Arcane Bolt, der Planer meldete selbst `conflict` mit leerem Plan; die Meldung war klar (HUD-18), #11 mit „Text ist nur Rollenspiel“ ausgeführt (Klasse 2). P3-R-43002-N8-T3 #20 – „wrench free“ als Rückzug neben die Auswahl geplant, Meldung „Feral Dog D is at SHORT … no movement was declared“, obwohl das Panel ENGAGED zeigte (`combat.js` `resolveAttack`; gleiche Meldung #42 in einem Blick; Klasse 2 mit Produktanteil). P3-W-43001-N8 #79 – „Näher gehen → Heavy Slash“ beim Kampfbeginn; der Wolf handelte zuerst, der Schritt fiel weg mit dem falschen Grund „no movement was declared“ (Klasse 1, `engine.js` `combatTurn`, `combat.js` `approachInstead`; #80 gelungen).
- Phase 3, Sperren mit Grund und Ausweg: Reichweitensperren nannten „Näher gehen“ bzw. „step closer first“ (P3-W-43001 #18/#20, P3-R-43002-N8 #11/#25, P3-R-43002-N8-T3 #28/#66). P3-M-43003-N8-T2 #11 volle Deckung (COVER-01) nannte den Ausweg und „Entfernen“; der Testspieler ließ die Auswahl stehen, der Lauf endete an der Blickgrenze (Klasse 4/6; der Grund steht englisch in der deutschen Statuszeile). P3-W-43001-N8 #62 Vortagsaushang abgewiesen (BOARD-02; die Anzeige ist im Lauf nicht belegt). Ob der Grund des BOARD-03-Nachtrags erschien, ist nicht belegt: P3-R-43002 #23 (der Spieler hielt „Annehmen“ für die Abgabe), P3-R-43002-N8-T1 #60, P3-M-43003-N8-T1 #51.
- Phase 3, Rückmeldungen ohne Grund oder Ausweg (nicht geändert): Kartenverfall ohne Hinweis nach dem ersten Kartenschritt (P3-W-43001-N8 #23, #44, s. D3); P3-R-43002 #29/#30 „Select one identified companion or current offer.“ (N7, englisch und allgemein). P3-R-43002-N8-T2 #9: der Testspieler wählte viermal dasselbe Reiseziel und sendete nie, obwohl „Aktion senden“ angeboten war (Klasse 4/6).
- Phase 3, HUD-20 (aus N7): nicht ausgelöst. P3-R-43002-N8-T1 #29 war ein echter Widerspruch mit zusätzlichem Stich, nicht der Zielfall; P3-R-43002-N8-T3 #73 „Zurückweichen“ ohne genanntes Wesen ging ohne Widerspruch durch.
- Fehlbuchungen Phase 3: 0; die Engine wählte in keinem Widerspruchsfall selbst.

## D7 – Unterschiedliche Abnahmestufen: Variante B (ENT-434)

**Entscheidung.** Künftig wird unterschieden zwischen der Eignung für einen persönlichen Entwicklungsspieltest und der abschließenden Produkt- bzw. späteren Beta-Abnahme. Die strengeren Architekturzielwerte (§13.10.2) bleiben langfristige Qualitätsziele, sind aber nicht mehr sämtlich Voraussetzung für einen persönlichen Entwicklungsspieltest.

**Kriterien persönlicher Entwicklungsspieltest (§10.2, vorläufig):**
1. mindestens 85 % unmittelbar erfolgreiche legitime Handlungen;
2. Wiederherstellungsquote gemessen, ohne starre 99-%-Grenze;
3. mindestens eine freie Langkampagne je Klasse auf demselben Abschlussprodukt;
4. keine wiederkehrenden schwerwiegenden Blockaden;
5. keine produktbedingten Kampagnenabbrüche;
6. keine relevanten geschützten Fehlbuchungen in der abschließenden natürlichen Stichprobe;
7. sämtliche messbaren technischen Speicher- und Revisionsprüfungen bestanden;
8. harmlose NPC-Dubletten und Erzählfehler tolerierbar, solange sie die Spielbarkeit nicht wesentlich beeinträchtigen.

Die 85 % allein sind kein ausreichender Nachweis.

**Langfristige Produktqualität (§10.3, unverändert aus §13.10.2):** ≥ 95 % unmittelbarer Erfolg, ≥ 99 % Wiederherstellung, keine wiederkehrenden längeren Blockaden, keine geschützten Fehlbuchungen, ≥ 90 % NPC-Wiederverwendung, vollständige technische Integrität.

**Umsetzung:** Bewertungsverfahren (Raster `RUBRIC.md` mit Erweiterung, Aggregation `nu_aggregate.py`) und Abschlussurteil mit getrennten Stufen. Keine Produktänderung.

**Messwerte Phase 3 auf N8 `b7dc9559`** (9 Läufe, 399 Eingaben, 379 legitim; Langkampagnen P3-W-43001-N8, P3-R-43002-N8-T3, P3-M-43003-N8-T1 mit 219 Eingaben, 204 legitim; Zählung `nu_aggregate.py`). Nur Zahlen und Fakten je Kriterium. Urteil: siehe [Abschlussbericht](AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md), Abschnitt 12.

§10.2:
1. Unmittelbarer Erfolg: alle Läufe 338/379 = 89,2 % (rein ohne Runner 338/377 = 89,7 %); Langkampagnen 185/204 = 90,7 % (Warrior 68/74 = 91,9 %, Rogue 62/66 = 93,9 %, Mage 55/64 = 85,9 %). Zweite Hälfte (Eingabe > 40) 99/116 = 85,3 %, Langkampagnen 78/90 = 86,7 %. Zum Vergleich die N7-Läufe: 69/82 = 84,1 %.
2. Wiederherstellung: alte Definition 23/40 = 57,5 %, echte Wiederholung 4/8; Langkampagnen 14/22 = 63,6 %, echte Wiederholung 2/6. Erfolg spätestens mit der nächsten Eingabe 356/379 = 93,9 % (Langkampagnen 195/204 = 95,6 %).
3. Langkampagnen je Klasse auf N8: Warrior P3-W-43001-N8 80 Eingaben (Ende `done` an der Leitfadengrenze), Rogue P3-R-43002-N8-T3 75 Eingaben (Ende am Budgetanteil des Laufs, Zug 77), Mage P3-M-43003-N8-T1 64 Eingaben (Ende Anbieter-429 auf den Planeraufruf, Zug 66). Alle drei Spielstände konsistent (Integrität OK) und fortsetzbar.
4. Blockaden (`blockades`, wiederkehrend: gleiche Ursache ≥ 3 Züge oder in ≥ 2 Abschnitten): N8 3, davon 2 in Langkampagnen. P3-W-43001-N8 #22–#24 und #44–#46 (gleiche Art: Zahlungs- bzw. Quittungskarte verfallen, Ziel aufgegeben, Spiel lief weiter); P3-R-43002-N8-T1 #37–#41 (RETURN-01, Grottenauftrag nicht abschließbar). Latent: Kompass P3-R-43002-N8-T1 #49 (nicht gebunden, Abgabe nicht versucht). P3-R-43002-N8-T3 und P3-M-43003-N8-T1 ohne Blockade.
5. Produktbedingte Kampagnenabbrüche: N8 0. Enden der neun Läufe: 1 Leitfadengrenze (P3-W-43001-N8), 3 Anbieter-429 (P3-R-43002-N8, P3-R-43002-N8-T1, P3-M-43003-N8-T1), 1 Budgetanteil (P3-R-43002-N8-T3), 2 Blickgrenze des Runners (P3-R-43002-N8-T2, P3-M-43003-N8-T2), 2 Tode als Spielausgang (P3-M-43003-N8 #34, P3-M-43003-N8-T3 #38). N7: 1 (P3-W-43001 #25, SURR-01, in N8 behoben; auf N8 ohne Lage).
6. Geschützte Fehlbuchungen (Zählung `nu_aggregate.py`, die Besitz mitzählt): N8 alle 3, klein und ohne Geldwirkung (P3-R-43002-N8-T1 #15 Fisch doppelt, P3-M-43003-N8 #24 Tablett als Gegenstand, P3-M-43003-N8-T3 #31 zweites Brot); Langkampagnen 0; Zeit/Ort 0. Gold in allen neun Läufen jede Änderung genau einmal (`checks.gold_ledger`). Erzählt, aber nicht gebucht: 8 Gold (P3-W-43001-N8 #43–#46) und 5 Gold (WAGE-01, P3-R-43002-N8-T3 #51/#52); die Tempelbehandlung für 1 Gold kam nicht zustande (P3-W-43001-N8 #22–#24).
7. Technische Prüfungen auf N8: core 3935/0, ui 287/0, tools 274/0, replay 417/0; Batch 2235 Fälle, 258 abweichend, 258 angenommen, 0 nicht angenommen (Referenz `b7e4dc9a`); Modern 298, 0 offen; ST isoliert 72/72. Revisionsprobe (`eval/REVISIONSPROBE_N8.md`): 42 abgeschlossene Läufe aller Phasen, 3059/3059 bestanden, 0 Fehler, 129 nicht messbar, Kalibrierung 12/12, keine unerwarteten Modellaufrufe, keine Engine-Drift gegen die gespielten Commits. `npm run test:release`: 496 Testdateien, 4647/4647 bestanden, 0 Fehler, 325,6 s.
8. NPC-Wiederverwendung 115/118 = 97,5 % (Langkampagnen 67/67); Dubletten Klasse 3 ohne Buchungsfolge (P3-R-43002-N8-T3 #35, P3-M-43003-N8-T3 #8/#12); Ortsdrift Klasse 2 (P3-M-43003-N8-T1 #41, P3-R-43002-N8-T1 #66/#67); Einzelheiten in D5.

§10.3 (Zielwert → gemessen auf N8):
- ≥ 95 % unmittelbarer Erfolg → 89,2 % (Langkampagnen 90,7 %).
- ≥ 99 % Wiederherstellung → 57,5 % (alte Definition), echte Wiederholung 4/8.
- keine wiederkehrenden längeren Blockaden → 3 laut Bewertung (s. Kriterium 4).
- keine geschützten Fehlbuchungen → 3 kleine Besitzfehler, Langkampagnen 0.
- ≥ 90 % NPC-Wiederverwendung → 97,5 %.
- vollständige technische Integrität → alle Prüfungen unter Kriterium 7 bestanden.
