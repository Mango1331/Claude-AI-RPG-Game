
## lens
Einfachheit, Wartbarkeit, Migration und Erweiterbarkeit, nach dem Vorbild der Reise- und Ortsforschung. Dort wurde eine schmale Engine-zuerst-Schnittlinie mit bestehenden Validatoren gewählt (Reise-Abschluss: 572 Zeilen eingefügt, 94 entfernt; Leitsatz vom 29.11.: „Engine bucht zuerst, Narrator beschreibt“). Dieser Blickwinkel fragt: Welche Schnittlinie erzeugt die wenigste Sonderlogik? Was lässt sich sofort und rückbaubar vereinfachen? Und wie tragen ENT-495–498, regionale Unterschiede, besondere Händler und seltene Waren, ohne neue Wortlisten?

## verdict_on_synthesis
ÄNDERN. Die Richtung der Synthese bleibt, aber die Schnittlinie wird ersetzt.

BEHALTEN:
(1) Typisierte Fakten statt Wortlisten: enger owner, goods/sku/Profil, trade-Enum, Label. r8 nennt genau drei fehlende Fakten: Eigentum, Warenidentität, Preisautorität.
(2) Enginepreis vor der Erzählung, aber nur für Waren mit Profil.
(3) Eine Angebotsprojektion für UI, Planner und Erzähler.
(4) Bindung über die Zeilen-ID.
(5) Kopf = Summe der Posten als Replay-Invariante.
(6) stock ample (U12).

STREICHEN oder ZURÜCKSTELLEN:
- Paralleles quoteBook mit Fenstern und Sitzen (trade:<key>@<place>).
- Nebenakte state.v5x, Kurz-IDs und die Materialisierungsadapter.
- Gewerbesitz beim Erstkontakt (U6).
- propose/applyAnswer mit Buchung nach der Erzählung (X9 27,3 % streng; F25).
- Blindgrenze als Zahlenschwelle min(5 Gold, 10 % Börse): sie trägt F11, F12, F19 und F20.
- Literalwächter (Wortprüfung im Spielertext).
- Kurzmodus (X8a 22,7 %).
- Ein neuer Befehl „trade“.

BEGRÜNDUNG:
Die 13 Sonderlogik-Kategorien (MESSUNG.md, nur consent.js und settle.js, 67 von 103 Zweigen) entstehen großenteils aus der gewählten Schnittlinie, nicht aus dem Handel selbst.
- Materialisierung 14 + Quote einzeilig 5 + Nebenakte 3 + Menge Quote 1 = 23 Zweige sind Adapterkosten. MESSUNG sagt selbst: A0 bookPurchase verlangt ein Angebot in s.offers und lotLeft.
- Vorschlag 12 + pay 5 + Betrag im Spielertext 7 = 24 Zweige stammen aus dem Zustimmungsmodell nach der Erzählung.
- Schneidet man INNERHALB des A0-Ledgers, entfallen beide Blöcke. Dann gilt: counterQuotes (counter.js) ist schon eine Engine-Projektion mit deterministischen IDs offer.counter.<hash>.<shelf|bid|special|refill> und wird das eine Angebotsbuch; offer.accept bleibt der eine Zustimmungsbefehl; bookPurchase/bookSale bleiben der Kern.
- Übrig bleiben etwa 5–6 Kategorien (Bindung, Richtung/Bestand, Kopf, Eigentum, max_gold, optional Feilschen). Das liegt unter der Zielmarke ≤ 8.

Das Gesamtkriterium „ein P → keine Freigabe“ war schlecht gestellt. A0 selbst hat P bei F11 und F18 und N/P bei F19 (eigene Probe rows_base/). Eine echte Regression gegenüber A0 ist nur F19. Die übrigen P-Klassen kommen aus den neuen v5x-Funktionen (Blindgrenze, Vorschlag).

V4 (d_V4_konservative_konsolidierung.md) liegt dieser Linie am nächsten: quoteBook über s.offers plus counterQuotes, tradeOf, coinTransfer, netto +50 bis +150 Zeilen. Es fehlen dort aber der Rückbau des Wortkonsenses und die enge Eigentumssperre. Empfehlung: V4 als Stufen 0–2, darauf eine typisierte Zustimmung als Stufe 3 unter X-live-Gate.

## target_architecture
BAUSTEINE

B1 Warenidentität
- Objekt-ID plus Profil, unveränderlich ab Entstehung (ENT-496): sku bzw. Unikat-ID, goods-Klasse, Qualität, Herkunft, Effekt.
- label ist nur Anzeige.

B2 Eigentum
- owner ist ein im Fold abgeleitetes Feld (domain.js:234/261–264, Stufe 0).
- Die TAKE-Sperre greift nur, wenn o.had_pc gilt und der Eigentümer lebt (commands.js:2229, eine Bedingung mehr).
- Damit ist verkaufte oder verschenkte Ware geschützt; Hinlegen und Übergaben bleiben frei.

B3 Händleridentität
- Eine Funktion tradeOf(entity|place) liest ein typisiertes trade-Enum von Person, Ort oder Atlas.
- Sie ersetzt die Dreifachlogik in items.js 650/655, counter.js 19–64/161–168 und settlement.js 150–182 sowie den Hack 'shop' in counter.js:186.
- Fehlt das Enum, gibt es keine Engine-Zeilen. Es gilt das heutige Verhalten mit Erzählerangeboten (Ergebnis N, nicht P).

B4 Preisautorität
- priceOf(profil, händler, ort) = Richtpreis (gearRetailPrice items.js:423, valueOf, U3-Tabelle) × Qualitätsfaktor × Händlerfaktor × Regionalfaktor.
- Ankauf 75 % bzw. 50 % wie in counter.js resale.
- Faktoren sind Daten, keine Wortlisten.
- Für profillose Ware (Unikate, Sonderdienste) setzt der Erzähler den Preis. Er wird als A0-Angebot erfasst und gilt danach fest im Ledger.

B5 Angebotsbuch
- s.offers plus counterQuotes-Projektion, gleicher Text für OFFERS (Planner), TRADE HERE NOW (Erzähler) und HUD.
- Sichtbar nur für anwesende bzw. angesprochene Händler.
- Ein einziger GEAR-MARKET-Text (heute zwei mit unterschiedlichen Werten, D6).

B6 Zustimmung
- Zeilen-ID plus Menge, über UI-Klick oder Planner-offer.accept.
- Gebucht wird im Spielerzug vor der Erzählung, wenn der Preis sichtbar war (HUD, OFFERS, Ledger aus dem Vorzug) oder vom Spieler genannt wurde.
- Sonst entsteht eine lokale Klick-Quote im HUD mit 0 Aufrufen, wie die lokale Panel-Quittung im Kampf.

B7 Buchung
- Ausschließlich bookPurchase/bookSale (Ware) und ein Helfer postGold (direkte Zahlung, Lohn, Gebühr) statt 20 coin.changed-Stellen in 9 Dateien.
- Jede Buchung schreibt transaction.completed mit Posten; Kopf = Posten wird geprüft.

B8 Altpfade, unverändert und als Modelltreue-Risiko markiert
- Gabe NSC→PC (coin.gift/giftFree), Vorabzustimmung max_gold/priced_within (world.js ~5501–5545), Erfassung profilloser Erzählerangebote (offerLines, vereinfacht).

ROLLEN

| Rolle | Aufgabe |
|---|---|
| Spieler | Freitext oder Klick, keine Pflichtbestätigung bei einfachem Kauf, Verkauf oder Zahlung |
| UI | Zeigt die Projektion, sendet Zeilen-ID und Menge, zeigt die Quittung lokal |
| Planner | Nur Zeilen-ID, Menge und Richtung; kein Preis, kein Wortkonsens |
| Engine | Bindet, prüft Bestand, Börse und Eigentum, setzt den Preis, bucht vor der Erzählung |
| Erzähler | Stimme, Feilschgespräch, Unikate und Sonderdienste mit eigenem Preis; beschreibt gebuchte Ergebnisse, bucht nie |
| Extractor | trade-Enum bei neuen Personen, Label-Zuordnung erzählter Ware zu einer Engine-Zeile (statt Preis-Override), profillose Angebote, Gaben |

BUCHUNGSZEITPUNKTE
(a) Spielerzug vor der Erzählung, für alles mit Zeilen-ID.
(b) Nach der Erzählung nur die A0-Altpfade aus B8.

IDENTITÄT
Objekt-ID trägt Profil und Eigentum. Das Label wird nie für Preis oder Bindung verwendet.

## elements
- {"element": "Ein GEAR-MARKET-Text statt zwei (D6)", "status": "belegt_sofort", "evidence": "Eigene Messung gear_texts.mjs (Worktree .301): Erzähler-Fassung (balance:true) 3.384 Zeichen ≈ 846 Tok, Katalog (balance:false) 1.823 Zeichen ≈ 456 Tok. Stab-matk weicht ab: Erzähler 10/14/18/22, Katalog 6/8/10/12. items.js gearMarketText 259–282 und gearMarketHint 290–296 (Spanne M4 = 31 Zeilen). r8 nennt die Abweichung als D6.", "gate": "keine; Replay-Referenzen mit Gear-Zügen neu abnehmen"}
- {"element": "Händleridentität in einer Funktion tradeOf zusammenführen (Konsolidierung, Wortlisten anfangs an einer Stelle)", "status": "belegt_sofort", "evidence": "Spanne M1 = 110 Zeilen mit 17 Regex: ROLE_TRADES, shopKind 29, venueOf, SHOP_NAME, tradeVenueRe, GEAR_WORDS:157, gearTradeTurn 166–182, gearMarketDue 344–349, openEquipmentStock 649–670 mit 6 Regex. Dazu 9 Wortlisten in rules.json. r8 belegt die Dreifachlogik und den Hack 'shop' in counter.js:186.", "gate": "keine"}
- {"element": "trade-Enum als typisiertes Feld ersetzt die Wortlisten ganz", "status": "bedingt", "evidence": "Beim Erstkontakt erkennt das Modell das Gewerbe unsicher (F7, F22 in ERGEBNISSE §7). Der v5x-Sitz (U6) ist daran gescheitert. Für Orte und Atlas ist das Enum Weltdatenarbeit ohne Modellrisiko.", "gate": "U13; X-live-Messung trade-Enum beim Erstkontakt"}
- {"element": "owner mit enger Sperre (had_pc und lebender Eigentümer)", "status": "belegt_sofort", "evidence": "Eigene Offline-Probe auf einer Kopie (commands.js:2229 plus Bedingung o.had_pc; had_pc ist ein bestehendes Faltfeld, domain.js:249/256). S0a A0 wird von N zu K, S0b bleibt K, B03 „gut“ (Rücknahme) bleibt N, B03 F3+Move bleibt P (Gabepfad). Profil current, 5.070 Tests: Basiskopie und Patch-Kopie haben dieselben 61 Fehler (umgebungsbedingt: UI, Browser, Replay-Pfade). Der Patch erzeugt also keinen neuen Fehler. Nur der v5x-Test, der das alte N festschreibt, wird rot (24/25).", "gate": "keine; der v5x-Pin-Test wird angepasst"}
- {"element": "goods/sku statt Namensabgleich (sameWant, sameArticle, displayedWare, wareOnSale u. a.)", "status": "bedingt", "evidence": "Spanne M3 = 53 Zeilen. Stufe 0 liest o.goods bereits in goodsWhy (items.js). Dass I334 und B07 damit geschlossen werden, stammt aus Synthese und r8 und ist nicht selbst nachgeprüft.", "gate": "Offline-Gegentest I334/B07 mit sku-Repricing"}
- {"element": "Override world.js 5336–5367 und 5405–5420 (PRICE CONFIRMED) durch Label-Zuordnung ersetzen", "status": "bedingt", "evidence": "Spanne M2 = 48 Zeilen. Der Override überschreibt bedingungslos price_gold = gearRetailPrice × qty bei 5362. Ob der Erzähler die Gear-Zeilen sieht, hängt dagegen an GEAR_WORDS (r8). Daraus entsteht die Asymmetrie. Entfernt man den Override ohne sichtbare Projektion, setzen sich wieder Erzählerpreise durch.", "gate": "Stufe 1 (Projektion sichtbar); U14; X-live Erzähler-Preistreue ≥ 90 %"}
- {"element": "Thekensperre (counter.js:69–74), replenish und Regalverdrängung entfernen", "status": "bedingt", "evidence": "Spanne M5 = 24 Zeilen. Mit stock ample (U12) sind diese Teile überflüssig. Ankauf und Wiederverkauf decken 93/98 Fälle (korpus.md).", "gate": "U12"}
- {"element": "counterQuotes als einziges Angebotsbuch, sichtbar für Planner und Erzähler", "status": "bedingt", "evidence": "Heute liest nur die UI counterQuotes (r8). V4-Probe P4: Freitext-Heiltrank 380→356 in 3 Aufrufen gebucht; derselbe Fall endet heute in plan_repair/not_executed (d_V4; nicht selbst wiederholt). X4: der v5x-Block kostete den Erzähler am Markt +452 Tok. Ein schlanker Block, der GEAR MARKET ersetzt, spart dagegen.", "gate": "X-live Planner-Bindung; Tokenmessung"}
- {"element": "Ein Gold-Buchungshelfer postGold statt 20 coin.changed-Stellen", "status": "belegt_sofort", "evidence": "coin.changed steht an 20 Stellen in 9 Dateien: party_rewards 122/186/205; world 2951/3628/4198/5829; trade 885/886/1202/1203; commands 2235/3800; surrender 412; guild 982; native_pay 69/129; loot 225; delta.js 817/925 (V3). Die Umstellung ist mechanisch; wenn die Events identisch bleiben, ändert sich nichts.", "gate": "Abnahme: Replay-Events gleich"}
- {"element": "Invariante Kopf = Posten für transaction.completed", "status": "belegt_sofort", "evidence": "In v5x invariants.js (9 Zweige) generisch umgesetzt. korpus.md meldet, dass die .301-Wiedergabe 3 Angebote doppelt bucht und im Batch nur 1 statt 31 Questlöhne zahlt (nicht selbst geprüft). Eine Prüfung würde solche Fehler zeigen.", "gate": "keine (nur Prüfung)"}
- {"element": "Typisierte Zustimmung ersetzt den Wortkonsens (selectionWhy 52, acceptanceWhy 42, narrowConsent 83, bidPart 37, RATE_WORD 171, Karten außer „Betrag unklar“)", "status": "bedingt", "evidence": "Die Spannen stammen aus MESSUNG.md. Der Freitext ist Nebenpfad: User28–33 hatten 35 von 43 Handelszügen über das HUD (r5). Die II-B-Buchungen waren 13/13 korrekt. Die .300-Fixes sind Wortlisten (AP-05/09/10/02).", "gate": "X-live Planner ≥ 95 %; CONTRACT_SINCE-Bump; Replay-Neuabnahme"}
- {"element": "U3-Tabelle (25–40 Einträge) und stock ample", "status": "bedingt", "evidence": "Nach X8b liegen 50,5 % außerhalb der Zeilen, aber nur 8,2 % außerhalb der Klassen. Standardware 15, Dienst 87 (78 Z). L77 braucht heute 2 Züge (X1).", "gate": "U3"}
- {"element": "v5x quoteBook mit Fenstern, Sitzen, Nebenakte state.v5x und Materialisierung <windowId>.t<turn>", "status": "verworfen", "evidence": "23 Adapterzweige (Materialisierung 14, Quote 5, Nebenakte 3, Menge 1). Sitz K9 in seatKey. U6 an F7/F22 gescheitert. X2 und X5 strukturell nicht erfüllt (S1 9 > 4, S11 18 > 10)."}
- {"element": "propose/applyAnswer, Buchung nach der Erzählung", "status": "verworfen", "evidence": "X9 27,3 % streng; F25 (Extractor-Vertrauen bei Antworten); 12 Vorschlagszweige plus 7 für den Betrag im Spielertext."}
- {"element": "Blindgrenze als Zahlenschwelle min(5 Gold, 10 % Börse)", "status": "verworfen", "evidence": "Sie erzeugt F11, F12, F19 und F20 (ERGEBNISSE §7). F19 ist die einzige echte Regression gegenüber A0 (A0 N/P, v5x P/P/P, rows_base). Sie steht auch gegen M3. Ersetzt wird sie durch die Regel „Preis sichtbar oder vom Spieler genannt“."}
- {"element": "Literalwächter (Wortprüfung im Spielertext)", "status": "verworfen", "evidence": "5 Zweige. Er ist eine Wortprüfung und widerspricht damit dem Ziel. X3: der Wächter senkt adversariales P nur von 16 auf 9."}
- {"element": "Kurzmodus", "status": "verworfen", "evidence": "X8a 22,7 %."}
- {"element": "Feilschwurf je (Seed, Händler, SKU, Tag)", "status": "offen", "evidence": "9 Zweige (Feilschen 5+4). F24: Feilschen per Edit ist nicht gelöst. Fürs Spielgefühl reicht ein erzähltes Feilschen ohne Engine-Wirkung.", "gate": "U4"}
- {"element": "Gabe NSC→PC", "status": "offen", "evidence": "F18 ist in A0 und v5x P; B03 F3+Move ist in beiden Pfaden P (eigene Probe). Das ist kein Schnittlinienproblem, sondern Modelltreue des Extractors.", "gate": "U18; X-live-Häufigkeit"}
- {"element": "Vorabzustimmung max_gold/priced_within", "status": "bedingt", "evidence": "Bleibt A0-Pfad (world.js ~5501–5545). In MESSUNG nur 1 Sonderzweig. Es ist der einzige Kauf, der nach der Erzählung gebucht wird.", "gate": "bleibt bis Stufe 3; danach prüfen"}
- {"element": "Regionalfaktor, besondere Händler, seltene Waren als Daten", "status": "bedingt", "evidence": "counterQuotes kennt bereits die Zeilenart special. priceOf nimmt Faktoren auf. Ausrüstung streut im Korpus zu 47 % in ×0,5–2.", "gate": "nach Stufe 1; Inhalt; ENT-498"}
- {"element": "Auftragsfertigung als Zeilenart commission", "status": "bedingt", "evidence": "ENT-497: Auftragsfertigung in Städten mit Wahl der Ausführung. ENT-498 fragt, wann die Variante verbindlich wird und wie Material, Zahlung, Dauer und Übergabe gebucht werden.", "gate": "ENT-498-Fachplan; U17"}
- {"element": "Rückkehr zu V5 vollständig (nur Engine bucht, Freitext rein erzählend)", "status": "verworfen", "evidence": "X8a, X5, X2 (S1-Freitext +1 Bestätigung). Widerspricht dem Wunsch nach natürlichem Freitext."}

## user_decisions
- {"id": "U1", "question": "Welcher Architekturweg für den Handel?", "options": "A: gestuft V5 unter RS3 (Synthese). B: Konsolidierung im A0-Ledger in Stufen 0–3, V4 als Basis. C: nur V4 ohne Zustimmungsrückbau. D: Status quo .301.", "recommendation": "B (ändern)", "reason": "Mit dieser Schnittlinie entfallen 23 Adapter- und 24 Vorschlags- bzw. Zahlungszweige. Jede Stufe bleibt einzeln lauffähig. Die negativen X-Ergebnisse betreffen vor allem A-spezifische Teile."}
- {"id": "U2", "question": "Ist der Enginepreis bindend?", "options": "A: für alle geregelte Ware. B: nur für Ware mit Profil (Ausrüstung, U3-Tabelle, Ankauf). C: nie.", "recommendation": "B (behalten, enger)", "reason": "Unikate und Sonderdienste haben keinen Richtpreis. Dort bleibt der Erzählerpreis, erfasst im Ledger, das Spaßigere und Einfachere."}
- {"id": "U3", "question": "Kommt eine Richtpreistabelle für Standardware und Dienste?", "options": "A: 25–40 Einträge. B: keine. C: nur Klassen.", "recommendation": "A, nach Stufe 1 (behalten)", "reason": "X8b: nur 8,2 % liegen außerhalb der Klassen. Die Tabelle ist reine Datenarbeit und behebt L77 in einem Zug."}
- {"id": "U4", "question": "Hat Feilschen eine Engine-Wirkung?", "options": "A: Feilschwurf je (Seed, Händler, SKU, Tag). B: nur erzählt, Preis unverändert. C: fester Rabattschritt über die UI.", "recommendation": "B jetzt, C optional später (zurückstellen)", "reason": "9 Zweige und F24 ungelöst. Spielspaß vor Realismus: das Gespräch trägt das Feilschen."}
- {"id": "U5", "question": "Wie laufen direkte Zahlungen ohne Angebot?", "options": "A: pay und propose (Synthese). B: pay nur, wenn der Spielertext genau eine Goldzahl und einen Empfänger hat; sonst Karte „Betrag unklar“. C: weiter Karte plus #pay.", "recommendation": "B (ändern, propose streichen)", "reason": "X9 27,3 % und F25 sprechen gegen propose. Eine einzelne genannte Zahl ist eindeutig; dafür reicht ein Zweig statt 24."}
- {"id": "U6", "question": "Kommt der Gewerbesitz beim Erstkontakt?", "options": "A: Sitz trade:<key>@<place>. B: streichen und durch das trade-Enum (U13) ersetzen.", "recommendation": "B (streichen)", "reason": "F7 und F22; zudem ein neuer Zustandstyp ohne Mehrwert gegenüber einem Feld an der Person."}
- {"id": "U7", "question": "Wann bucht der Planner ohne Rückfrage?", "options": "A: Zeilen-ID plus Blindgrenze min(5 Gold, 10 %). B: Zeilen-ID plus „Preis sichtbar (HUD, OFFERS, Ledger) oder vom Spieler genannt“, sonst lokale Klick-Quote. C: immer Klick.", "recommendation": "B (ändern)", "reason": "Die Blindgrenze erzeugt F11, F12, F19 und F20. B braucht keine Zahlenschwelle, und die Klick-Quote kostet 0 Aufrufe."}
- {"id": "U8", "question": "Kommt ein Kurzmodus?", "options": "A: ja. B: streichen.", "recommendation": "B (streichen)", "reason": "X8a 22,7 %."}
- {"id": "U9", "question": "Wie streng ist die Eigentumssperre?", "options": "A: owner ungegatet (Stufe 0, breit). B: TAKE-Sperre nur bei had_pc und lebendem Eigentümer. C: keine Sperre.", "recommendation": "B (ändern)", "reason": "Offline belegt: S0a wird K, B03 bleibt geschützt, current 5.070 Tests ohne neuen Fehler (61 = 61)."}
- {"id": "U10", "question": "Braucht es RS3 mit Harness-Pin?", "options": "A: RS3 für alles. B: kein RS-Bump für Stufen 0–2; für Stufe 3 ein CONTRACT_SINCE-Bump mit Kampagnenschnitt wie in runtime.js:112–133.", "recommendation": "B (ändern)", "reason": "Die Stufen 0–2 sind abgeleitete Faltfelder bzw. Projektionen ohne neue Eventtypen. Nur der Planner-Vertrag ändert sich in Stufe 3."}
- {"id": "U11", "question": "Bekommen Dienste eine Wirkung (Mahlzeit, Fähre an go)?", "options": "A: jetzt. B: nachrangig nach Stufe 1. C: nie.", "recommendation": "B (behalten)", "reason": "r8: Mahlzeit ohne Wirkung, Fähre nicht an go gekoppelt. Wichtig fürs Gefühl, aber unabhängig von der Schnittlinie."}
- {"id": "U12", "question": "Wird der Bestand vereinfacht?", "options": "A: stock ample (keine Regalknappheit für Standardware). B: Theke mit Nachschub wie heute.", "recommendation": "A (behalten)", "reason": "Damit entfallen 24 Zeilen (Thekensperre, replenish) und eine ganze Klasse von Divergenzen. Seltenheit wird über die Zeilenart special abgebildet."}
- {"id": "U13", "question": "Wer setzt das typisierte trade-Enum?", "options": "A: Weltgenerator bzw. Atlas für Orte und vordefinierte NSC, Extractor bei neuen Personen. B: nur Weltdaten, neue Personen ohne Enum (heutiges Verhalten). C: weiter Wortlisten.", "recommendation": "A, mit Rückfall B bei schwacher X-live-Quote", "reason": "Ersetzt 110 Zeilen und 9 Wortlisten durch ein Feld. Fehlt das Enum, entsteht nur N, nicht P."}
- {"id": "U14", "question": "Was gilt bei einem Erzählerpreis für Ware mit Profil?", "options": "A: Override bleibt (A0). B: Projektion sichtbar, Extractor ordnet nur das Label der Engine-Zeile zu, Override fällt. C: der Erzählerpreis gewinnt.", "recommendation": "B, Override erst nach X-live-Preistreue ≥ 90 % entfernen", "reason": "So verschwindet die Asymmetrie (Override bedingungslos, Sichtbarkeit nur über GEAR_WORDS), und mit ihr 48 Zeilen."}
- {"id": "U15", "question": "Wann wird der Altpfad (Wortkonsens) zurückgebaut?", "options": "A: sofort mit Stufe 3. B: eine Version parallel hinter Flag, dann Schnitt. C: nie.", "recommendation": "B", "reason": "Hält Stufe 3 rückbaubar. Die Heuristiktests (~53 % der Stufe-K-Tests laut r7) werden beim Schnitt gelöscht statt angepasst."}
- {"id": "U16", "question": "Wird ein bezahlter X-live-Lauf freigegeben?", "options": "A: ~40 Handelszüge × 2 Arme. B: keiner, Stufe 3 bleibt gesperrt. C: groß (>100 Züge).", "recommendation": "A, vor Stufe 3", "reason": "Planner-Bindung, Erzähler-Preistreue und Erstkontakt-Enum lassen sich offline nicht messen."}
- {"id": "U17", "question": "Wird Auftragsfertigung als Zeilenart commission im selben Angebotsbuch geführt?", "options": "A: ja; Variante bei Bestellung fest, Zahlung bei Bestellung, ready_at, Übergabe über bookPurchase-Objekterzeugung. B: eigenes Subsystem. C: nur erzählt.", "recommendation": "A, im ENT-498-Fachplan festlegen", "reason": "Beantwortet die ENT-498-Fragen ohne neue Sonderlogik im Handel."}
- {"id": "U18", "question": "Erhält eine Gabe von Händlerware (NSC→PC) das Engine-Profil?", "options": "A: Gabe = Zeile mit Preis 0 über bookSale/bookPurchase. B: A0-Gabepfad bleibt.", "recommendation": "B jetzt, A prüfen, wenn F18 in X-live häufig ist", "reason": "F18 ist in beiden Pfaden P. Das Problem ist die Modelltreue, nicht die Architektur."}
- {"id": "U19", "question": "Was geschieht mit dem v5x-Prototyp (src/v5x, tests/v5x, docs/v5x)?", "options": "A: archivieren, nicht mergen; Invariante Kopf = Posten und Adversarial-Fälle übernehmen. B: mergen und anpassen.", "recommendation": "A", "reason": "765 Zeilen mit 258 Zweigen, davon 155 außerhalb der Zählung. Wertvoll sind die Testfälle F1–F25 und S0a/S0b, nicht der Code."}

## stages
- {"name": "Stufe 0: Fakten", "content": "owner als Faltfeld mit enger TAKE-Sperre (had_pc, lebender Eigentümer). goods-Klasse am Objekt. Repricing über sku statt sameWant. Invariante Kopf = Posten als Testprüfung. Adversarial-Fälle aus tests/v5x als Schutzfälle übernehmen.", "gate": "keines; Abnahme: current gleiche Fehlermenge (offline belegt 61 = 61 bei 5.070 Tests in der Kopie) und Offline-Gegentest I334/B07", "removable": "wenig: sameWant und sameArticle teilweise (Teil von M3, 53 Zeilen)", "risk": "gering: abgeleitete Felder, keine neuen Events, Rückbau durch Revert. Diebstahl von Händlerware, die der PC nie besaß, bleibt wie in A0 möglich."}
- {"name": "Stufe 1: eine Händleridentität, eine Projektion, ein Text", "content": "tradeOf statt Dreifachlogik (Wortlisten zunächst an einer Stelle). counterQuotes als Angebotsbuch auch in OFFERS und TRADE HERE NOW, nur für anwesende Händler. Ein GEAR-MARKET-Text. postGold-Helfer. Thekensperre, replenish und Regalverdrängung entfallen (U12). Override world.js 5336–5367/5405–5420 durch Label-Zuordnung ersetzen (U14).", "gate": "U12, U14; Replay-Referenzen der Gear-Züge neu abnehmen; Override erst nach X-live-Preistreue entfernen", "removable": "Kuratierte Spannen M1 110 + M2 48 + M3 53 + M4 31 + M5 24 = 266 Zeilen; realistisch 180–230 entfernt, neu 60–120. 17 Regex und 9 Wortlisten (nach U13). Erzähler in Gear-Zügen −390 bis −680 Tok; Extractor-Hint (1.147 Zeichen) kürzer.", "risk": "mittel: Replay-Abweichungen in Gear-Zügen; X4 zeigt, dass ein schlechter Block den Erzähler teurer macht (+452)"}
- {"name": "Stufe 2: Richtpreise als Daten", "content": "U3-Tabelle (25–40 Einträge), stock ample, priceOf mit Qualitäts-, Händler- und Regionalfaktor als Daten. Die Zeilenart special für seltene Waren nutzen.", "gate": "U3; Inhalt", "removable": "kaum Code; ersetzt Erzählerpreise für Standardware und Dienste", "risk": "gering: Balancing (Rüstung heute billiger als die common-Waffe zu 80; heavy und light armor 48–104)"}
- {"name": "Stufe 3: typisierte Zustimmung", "content": "Planner liefert nur Zeilen-ID, Menge und Richtung. Gebucht wird vor der Erzählung, wenn der Preis sichtbar war oder vom Spieler genannt wurde; sonst lokale Klick-Quote. pay nur bei einer genannten Goldzahl. Wortkonsens und Karten außer „Betrag unklar“ entfallen.", "gate": "X-live Planner ≥ 95 % (90–95 % nur mit der Regel „sichtbarer Preis“), Erzähler-Preistreue ≥ 90 %; CONTRACT_SINCE-Bump; U15 Parallelbetrieb eine Version", "removable": "selectionWhy 52, acceptanceWhy 42, narrowConsent 83, bidPart 37, RATE_WORD 171, bid 107, offerLines 257 (größtenteils), offer.accept 165 und pay 150 (Großteil), buy 55, sell 37: benannt 1.156, insgesamt geschätzt 1.400–1.800 [E], neu 250–400. Planner −900 bis −1.100 Tok, Extractor −760 Tok (nach X4) [E]. ~240 Heuristiktests.", "risk": "hoch: Modelltreue des Planners; Altkampagnen ab dem Schnitt nicht mehr unterstützt (Präzedenz runtime.js:112–133)"}
- {"name": "Stufe 4: Erweiterungen", "content": "Zeilenart commission (ENT-497/498), Regional- und Händlerprofile, optionale Feilschregel (U4-C), Dienstwirkungen (U11), später eigenes Handwerk über object.created mit Profil.", "gate": "ENT-498-Fachplan; U4, U11, U17", "removable": "nichts; jeweils Daten plus eine Zeilenart", "risk": "gering bis mittel, solange keine neuen Buchungswege entstehen"}

## removal
BEFUND
Rund 7.000 Handelszeilen (r7). Churn: 102 Commits, davon 42 im Dezember. finance_evidence ist FROZEN und wuchs trotzdem um +198/−7.

SOFORT ODER MIT STUFE 1 (Worktree-Spannen, eigene Messung spans.mjs)

| Gruppe | Zeilen | Inhalt | Ersatz |
|---|---|---|---|
| M1 Händleridentität | 110 | ROLE_TRADES/tradeRole/roleTrade, counter.js shopKind 29/SHOP_NAME/venueOf, settlement.js GEAR_TRADES/tradeVenueRe/GEAR_WORDS/gearTradeTurn 17/tradesWanted, catalog.js gearMarketDue 6, items.js openEquipmentStock 22; 17 Regex, 9 Wortlisten in rules.json | tradeOf, ca. 20–30 Zeilen |
| M2 Override | 48 | world.js 5336–5367 und 5405–5420 | Label-Zuordnung, ca. 20–30 Zeilen |
| M3 Namensidentität | 53 | sameWant, sameArticle, wantedLines, shownFor, sameGear, displayedWare 13, wareOnSale 19, headOf, keepsLong | sku/Objekt-ID |
| M4 GEAR MARKET | 31 | gearMarketText 24, gearMarketHint 7 | ein Text |
| M5 Theke | 24 | available 6, replenish 18 | – |

Summe 266 Zeilen. Netto −120 bis −200.

STUFE 3
Die Spannen aus MESSUNG.md (Kern 2.004, erweitert 2.412) sind überzeichnet:
- counterQuotes 54 und shopKind 29 werden in meiner Linie wiederverwendet bzw. schon in Stufe 1 ersetzt.
- PRICE_QUESTION ist entfernt, nicht ersetzt (B16).
Realistisch: −1.400 bis −1.800, neu 250–400, dazu ~240 Heuristiktests weg [E].
Wortmuster nach MESSUNG 245 → 92–127; mit tradeOf und Enum zusätzlich die 17 Regex aus M1.

PROTOTYP
src/v5x 765 Zeilen (597 Code) nicht mergen.

PROMPT
- Erzähler: −390 bis −680 Tok in Gear-Zügen (Stufe 1).
- Planner: −900 bis −1.100 Tok (Stufe 3, nach X4) [E].
- Extractor: −760 Tok (Stufe 3) [E].

GESAMT
Etwa −1.700 bis −2.200 Zeilen. Das ist weniger als die 2.700–3.400 aus r7 für ein voll engine-autoritatives Modell, weil profillose Erzählerangebote, Gabe und max_gold als A0-Pfade bleiben.

VORAUSSETZUNG
Je Stufe die Abnahme über Replay-Gleichheit (Stufen 0–1) bzw. das X-live-Gate (Stufe 3).

## player_experience
KAUF ÜBER DAS HUD
Klick auf die Zeile, Menge wählen. Die Engine bucht im selben Zug, der Erzähler beschreibt die Übergabe. 0 Zusatzaufrufe, keine Bestätigung. Das ist heute schon der Hauptweg (35 von 43 Handelszügen User28–33).

KAUF IM FREITEXT („Ich nehme den Heiltrank“)
- Mit sichtbarer Projektion bindet der Planner die Zeilen-ID. Gebucht wird vor der Erzählung, ein Zug.
- Ohne sichtbaren Preis erscheint eine lokale Klick-Quote im HUD (0 Aufrufe). Der Erzähler spielt das Gespräch, ohne einen Abschluss zu behaupten.
- Profillose Unikate: Der Erzähler nennt den Preis, gekauft wird im Folgezug (wie A0).

VERKAUF
Ankaufszeile 75 % bzw. 50 %, identisch in HUD und Erzählung. T88 bleibt ein Zug.

DIENST, MAHLZEIT, UNTERKUNFT
Zeile aus der Tabelle (Stufe 2). Ohne Wirkung bleibt das flach (U11).

FEILSCHEN
Erzählt, der Preis bleibt fest (U4-B). Ein Gewinn für die Verlässlichkeit, ein kleiner Verlust an Spannung. Eine optionale Rabattregel ist später möglich.

GESCHENK
Unverändert A0. F18 bleibt Risiko.

KOMBINATION (5–12 % der Fälle)
Mehrere Zeilen-IDs in einem offer.accept. Die Engine prüft die Gesamtsumme gegen die Börse; bucht sie alles oder nichts, ist das ein Zweig. Bedingt, offline zu prüfen.

ABBRUCH
Ohne Klick und ohne sichtbaren Preis wird nichts gebucht. Eine stille Divergenz (D) entsteht nur, wenn der Erzähler trotzdem einen Abschluss behauptet. Das misst X-live als Preistreue.

FREITEXT GEGEN UI
Freitext bleibt erstklassig, aber nur dort bindend, wo die Engine eine Zeile hat. Sonst wird er ehrlich erzählt.

## performance
BELEGT
- X7: Engine T88 1,29/1,91 ms, vernachlässigbar.
- X4: Ein v5x-Block erhöht den Erzähler am Markt um +452 Tok und am Ort um +169. Die Planner-Ersparnis lag bei −899 bis −1.133, die Extractor-Ersparnis bei −760.
- Eigene Messung: GEAR MARKET für den Erzähler 3.384 Zeichen ≈ 846 Tok, Katalogfassung 1.823 ≈ 456 Tok. Ein Text spart sofort ≈ 390 Tok in Gear-Zügen. Ersetzt eine kurze Projektion nur der anwesenden Händlerzeilen den Gesamttext, sind bis ≈ 680 Tok möglich (Tokens = Zeichen/4, geschätzt).

AUFRUFE
Die Zielarchitektur fügt keinen LLM-Aufruf hinzu: weiter 4 Rollen je Zug, die Klick-Quote ist lokal.

ZÜGE BIS ZUR BUCHUNG
HUD 1. Freitext mit sichtbarem Preis 1. L77 nach U3 1 statt 2 (X1).

OFFEN, NUR X-LIVE KLÄRT DAS
- Wie viele Tokens kostet die Projektion in OFFERS den Planner?
- Wie oft löst der Freitext eine Klick-Quote aus statt einer Buchung? (Das ist ein Spielgefühlsmaß.)

TESTLAUFZEIT
current ≈ 175 s für 5.070 Tests (eigene Kopie). Stufe 3 entfernt ~240 Tests.

## extensibility
ENT-495/496 (Qualität, Herkunft, Effekte ab Entstehung fest)
Das Profil hängt am Objekt (B1). priceOf = Richtpreis × Qualitätsfaktor (crude/common 1, fine, superior, exceptional) plus Effektzuschlag. Wiederverkauf nutzt dasselbe Profil (75 %/50 %). Damit ist die ENT-498-Frage „Wie bleiben Profil, Preis, Eigentum und einmalige Funde bei Nachlieferung, Übergabe und Wiederverkauf erhalten?“ beantwortet: über Objekt-ID, owner und had_pc; Nachlieferung erzeugt neue Objekte mit Tabellenprofil.

ENT-497 (Auftragsfertigung)
Zeilenart commission im selben Angebotsbuch. Die Variante wird bei der Bestellung verbindlich, die Zahlung über bookPurchase bei Bestellung oder als Anzahlung plus Rest. ready_at ist ein Tag; die Übergabe erzeugt per object.created das Objekt mit Profil. Kein neuer Buchungsweg.

ENT-498 (gemeinsamer Fachplan)
Profil, priceOf und die Zeilenarten (shelf, bid, special, refill, commission) bilden die Schnittstelle. Späteres eigenes Handwerk: Materialverbrauch plus object.created mit Profil, ohne Handelslogik.

REGIONALE UNTERSCHIEDE
Ein Faktor je Ort, Region oder Atlas-Eintrag als Daten in priceOf. Optional Warenlisten je Region.

BESONDERE HÄNDLER
trade-Enum plus Datenzeile (Sortiment, Faktor, special-Zeilen).

SELTENE WAREN
Zeilenart special (gibt es bereits in counterQuotes), Einzelstück mit Objekt-ID. Seltenheit über das Sortiment statt über Regalknappheit (U12).

ALLES DATEN
Jede Erweiterung ist Daten oder eine Zeilenart. Keine neue Worterkennung, kein neuer Zustimmungszweig. Grenze: profillose, frei erfundene Waren bleiben Erzählerpreise.

## xlive_plan
Nur ein Vorschlag, nicht ausgeführt.

UMFANG
- ~40 Handelszüge × 2 Arme mit GLM-5.3-Flash low, 4 Rollen, also ≈ 320 Aufrufe.
- Arm A: .301 (A0).
- Arm B: Stufe 1 plus Prototyp der Stufe-3-Planner-Anweisung (Zeilen-ID, Menge, Richtung) hinter Flag.
- Spielereingaben aus dem Korpus: L14 (Erstbesuch), T88 (Verkauf), L77 (Menge), S1, S10, S11, I52, I334, F7/F22 (Erstkontakt neue Person), F18 (Gabe), F19 (Preisfrage), F24 (Feilschen), dazu 2–3 Kombinationen und 2 Abbrüche.

MESSGRÖSSEN
(1) Planner-Bindung: richtige Zeilen-ID und Menge bei sichtbarer Zeile.
(2) Erzähler-Preistreue: genannter Preis = Engine-Preis bei Ware mit Profil; kein behaupteter Abschluss ohne Buchung.
(3) trade-Enum beim Erstkontakt korrekt.
(4) Häufigkeit von F18.
(5) Ergebnisklassen K/N/D/P je Arm, P relativ zu A0 statt absolut 0.
(6) Tokens je Rolle.
(7) Züge bis Buchung (S1 ≤ 4, S11 ≤ 10).

SCHWELLEN

| Messgröße | Ergebnis | Folge |
|---|---|---|
| Planner | < 90 % | keine Stufe 3; Freitext erzeugt nur Klick-Quoten |
| Planner | 90–95 % | Stufe 3 nur für Zeilen mit sichtbarem Preis |
| Planner | ≥ 95 % | volle Stufe 3 |
| Preistreue | < 90 % | Override bleibt (U14-A) |
| Erstkontakt-Enum | < 85 % | nur Weltdaten (U13-B) |
| P im Arm B | > P im Arm A | Stopp |
| D im Arm B | mehr als im Arm A | Erzählregel prüfen, nicht mehr Worterkennung |

## radical_alternative
Ernsthaft geprüft: gebucht wird nur über die Händleransicht (Klick), Freitext wird nur erzählt. Das entspricht dem lokalen Kampfmuster und der Gildenroutine aus der Diskussion vom 15.12.

DAFÜR
- Der ganze Wortkonsens fällt weg: geschätzt −1.400 bis −1.800 Zeilen, ~240 Tests, Planner −900 Tok.
- 0 P aus Freitext.
- Freitext ist schon heute der Nebenpfad (8 von 43 Handelszügen).

DAGEGEN
- Natürliches Handeln im Text geht verloren.
- Der Erzähler muss bei Freitext jeden Abschluss vermeiden, sonst entsteht D (stille Divergenz). Das ist eine neue Promptregel und genau die Art Reparatur, die vermieden werden soll.
- X2 zeigt, dass Zusatzbestätigungen das Spielgefühl stören.

URTEIL
Als Zielarchitektur nein. Als Rückfallprinzip ja: Liegt der Planner in X-live unter 90 %, wird Freitext zur lokalen Klick-Quote (0 Aufrufe) statt zur Buchung. Das ist in Stufe 3 als Schwelle eingebaut.

ZWEITE GEPRÜFTE ALTERNATIVE
V5 vollständig engine-autoritativ (r7: −2.700 bis −3.400 Zeilen). Verworfen wegen X8a, X5 und der Erstkontakt-Befunde F7/F22.

DRITTE
Nur Stufen 0–2 ohne Stufe 3. Das ist sicher und bringt ≈ −150 bis −200 Zeilen sowie die Behebung von D6 und der Asymmetrie. Diesen Weg empfehle ich, falls U16 (X-live) abgelehnt wird.

## doubts
(1) „765 Zeilen ersetzen ~2.000“ ist überzeichnet.
- Die Zahl stammt aus MESSUNG.md über tools/v5x/code_measure.mjs. Dessen SONDER-Tabelle zählt nur consent.js und settle.js (103 Zweige).
- Meine Zählung (branches.mjs, einfache Regex auf if, ?:, &&, ||, case, also nur ungefähr) ergibt 258 Zweige in src/v5x. Rund 155 liegen außerhalb der Zählung, z. B. pipeline 35, market 50 (quoteBook 11, resaleEach 11, seatKey 3), narrator_block 22.
- In den ersetzten Spannen gelten counterQuotes und shopKind als „ersetzt“, werden aber in market.js neu gebaut. PRICE_QUESTION ist entfernt, nicht ersetzt (KRITIK B16, daraus F19).
- Integration, UI und RS3 fehlen in der Rechnung.
- code_measure.mjs selbst habe ich nicht ausgeführt, weil es git show nutzt.

(2) Die 13 Kategorien sind zu rund 23 Zweigen Adapter- und zu 24 Zweigen Vorschlags- bzw. Zahlungslogik. Mit einer anderen Schnittlinie wären diese vermeidbar. Das schließe ich aus der Kategorienliste in MESSUNG und dem Code; eine Implementierung habe ich nicht gebaut.

(3) „Freitext 0 von 9“ (r5) ist gemischt: I295, I354 und L77 sind korrekt nicht gebucht, I52 lief per Karte, I348 ist ein SUPPLY-Produktfehler.

(4) Das Kriterium „ein P → keine Freigabe“ ignoriert, dass A0 selbst P hat (F11, F18, F19 N/P; eigene Probe rows_base).

(5) Die Stufe-0-Kritik (S0a blockiert) gilt nur für die breite Sperre. Gegenprobe offline:
- Mit had_pc wird S0a K, S0b bleibt K, B03 „gut“ bleibt N.
- Profil current: Basis- und Patch-Kopie haben je 5.070 Tests, 61 Fehler, identische Fehlermenge (cmp.mjs: keine Differenz).
- Die 61 Fehler sind umgebungsbedingt (UI, Browser, Replay-Pfade wie stage_guild 7, u28_area_anchor 5, hud01 4). X0 meldet in der echten Umgebung 19. Ich kann also nur sagen „kein neuer Fehler durch den Patch“, nicht „alles grün“.
- Die v5x-Tests gehören nicht zum Profil current (test_profile.mjs:37).
- Diebstahl von Händlerware, die der PC nie besaß, bleibt möglich. Ob das kanonisch erwünscht ist, habe ich nicht geprüft.

(6) Der Abschluss von I334/B07 durch sku-Repricing ist übernommen, nicht nachgeprüft.

(7) J3s „Platte, Kette und Leder je 64“ stimmt nur teilweise (gear_bases2.mjs). Platte und Kette sind gleich (48/64/72/88/104), Leder kostet common 48. Rüstung ist billiger als die common-Waffe zu 80. Das ist ein Balancing-Befund.

(8) Die Doppelbuchung und der fehlende Questlohn in der .301-Wiedergabe (korpus.md) sind nicht selbst geprüft. Ebenso die V4-Probe P4 (380→356).

(9) Tokens sind durchgehend Zeichen/4. Alle Stufe-3-Einsparungen sind Schätzungen [E] auf Basis der X4-Messung des v5x-Blocks, nicht meiner Zielarchitektur.

(10) Ob der Planner Zeilen-IDs aus einer Projektion zuverlässig bindet, ist der zentrale offene Punkt. Ihn klärt nur X-live.

(11) Replay-Referenzen (batch b16–b19 .292, modern) ändern sich schon ab Stufe 1. Der Neuabnahmeaufwand ist nicht beziffert.

Arbeitsdateien: [Notizen]/reassess/simplicity/ (spans.mjs, groups.json, branches.mjs, gear_texts.mjs, gear_bases2.mjs, cmp.mjs, rows_base/, rows_narrow/, x0_base_copy.json, x0_narrow_hadpc2.json).
