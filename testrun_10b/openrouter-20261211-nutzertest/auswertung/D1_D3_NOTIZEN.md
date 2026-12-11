# Notizen D1–D3 (Experimentbranch experiment/287-architecture-simplification)

## D1 – Gildenregistrierung, Variante C (ENT-428)

- Commit f15fd527 (zusammen mit D2).
- **Neu:** Auf dem Planerpfad gilt eine Zahlung der Gildengebühr in der Halle als Zustimmung, wenn zwei Dinge zutreffen:
  - Die Gebühr ist bekannt: Seine Worte nennen sie, oder sie wurde ihm vor dieser Nachricht genannt (offenes kanonisches Angebot aus einem früheren Zug).
  - Seine Worte zur Gebühr fragen nichts, zweifeln nicht, lehnen nicht ab, stellen keine Bedingung und schieben nichts auf (`feeConsent`).
- Alles andere am Schalter wird zur **Registrierungskarte** (Route `registration`, `#pay <id>`). Dazu gehören Fragen, Bedingungen, Aufschübe und eine Zahlung, deren Gebühr ihm nie genannt wurde.
- `guild.register` und `quest.accept` (Nichtmitglied in der Halle) bieten dieselbe Karte an.
- Nennt eine Erzählung die Gebühr, die die Firewall als Kanonpreis verwirft (zum Beispiel mit falscher Zahl), öffnet die Engine das kanonische Angebot zum Kanonpreis.
- **Ersetzt:**
  - Auf dem Planerpfad der Gebühr die Leser `payArgument will`, KR2-02 `agreesToAmount` und P1-HAN-02 `feeStated`. Für den Nicht-Planerpfad bleiben sie bestehen.
  - Die Planerregel „information question, not registration consent“.
  - Das Fallenlassen von `guild.register` als Frage durch die Agency.
- **Geschützt bleiben:** Mitgliedschaft, eine einmalige Gebühr, deren Betrag, Schalter oder Halle und sein Guthaben. Plakette und Rang vergibt allein `registerEvents`.
- **Tests:** `tests/v4/d1_registration.test.js` (8 Tests), mit den Originalen M4-G-31027 #6, M4-E-31025-T1 #5 und M4-A-31029 #7 sowie dem Nutzerablauf „Frage → Gebühr → i pay“.

## D2 – Händlerpreise, Variante B (ENT-429)

- **Entfernt:** Der Block `.282 K6 S13` („PRICE STANDS“, ENT-376/383), die Heuristiken PRICE-01 `listsMore` und PRICE-02 `closest` sowie der Hinweis HAN-05.
- **Neu:** Ein Händler darf Angebot und Preis ändern. Das neue Angebot ersetzt das alte (`repriced`).
- **Geschützt bleiben:**
  - der Preis eines schon angenommenen Kaufs;
  - der Preis einer Kaufentscheidung, die der Spieler selbst begrenzt hat (`max_gold`);
  - keine ungefragte Mehrbelastung.
- **Tests:** `tests/v4/d2_prices.test.js`. Angepasst wurden `r282_k6`, `r282_or282`, `r282_review`, `campaign_current` §6 und `arch5_gegenproben` D.

## D3 – Allgemeiner Handel, Variante B (ENT-430)

Ziel: Planer und Extraktor stärker vertrauen, sprachliche Beweispflichten reduzieren, keine neue Handelsarchitektur.

1. **Preisbestätigung statt Preisableitung**
   - Ort: `finance_evidence.reportedPrice`, eingebunden in `world.dealTerms`.
   - Findet der strenge Leser keinen einzelnen Betrag, bindet der vom Extraktor gemeldete Preis eines Angebots oder Gebots, wenn die eigenen Worte der Meldung (`said`) ihn in der Antwort nennen. Gründe für den Fehlschlag des strengen Lesers waren zum Beispiel unterbrochene Rede, derselbe Preis zweimal oder Mengenwörter daneben.
   - Gesucht wird nur in den Stellen der Antwort, die `said` wiedergibt (ganz, sonst in Teilen an Gedankenstrichen und Auslassungen), jeweils auf ganze Sätze erweitert. Die ganze Antwort wird nicht mehr durchsucht: Geld im Beutel, die Rede eines anderen und Zahlen zu anderen Waren lagen dort (erste Fassung, 10 Kernfehler).
   - Eine vollständige Goldsumme gleich dem Bericht zählt. Eine nackte Zahl zählt nur in einem Satz ohne Summen und Münzwörter und nur am Satzende oder vor „for“, „the lot“, „in all“ und Ähnlichem (`BARE_AFTER`).
   - Weiter keine Preise:
     - Silber, Kupfer und fremde Münzen (eine Währung Gold);
     - Spannen;
     - unvollständige Summen;
     - Geld für eine andere Ware im selben Satz („for the staff“, `otherGoods`);
     - ein Stückpreis bei mehreren Einheiten (`unit_price_as_total`);
     - bei Geboten die Rede eines anderen anwesenden Sprechers (`bid_evidence_conflict`);
     - eine offene Bedingung (das Angebot bindet dann nicht).
   - Der Spieler nimmt jedes Angebot weiter selbst an.
   - Der Kopf von `finance_evidence.js` dokumentiert, dass N9 B (eingefroren) damit durch Entscheidung D3 geändert ist. Der Hash im Wächtertest `naturtest_finance` (N9 B frozen) ist auf den D3-Stand gesetzt; eine weitere Änderung braucht wieder eine eigene Entscheidung.
2. **Verkaufskarte für die ganze Partie**
   - Ort: `world.saleCard`, `native_pay` Route `sale`, `cardSnapshot.items`.
   - Erzählt die Antwort einen Verkauf zu seinem Preis, umfasst die Karte die ganze Partie: seine weiteren Verkaufsschritte an denselben Käufer in dieser Nachricht und die Dinge, die die Antwort dem Käufer übergibt (als Story-Bewegung verworfen).
   - `#pay` verkauft die Partie für die eine Summe oder gar nichts. Fehlt ein Teil, verkauft es nichts.
   - Ein Verkaufsschritt, den die Antwort mit einem eigenen, anderen Preis erzählt, bleibt eine eigene Karte. Beispiel Replay b18-rogue #196: Platten 138 Gold, Klauen 15 Gold. Die erste Fassung hatte die Klauen in die Partie der Platten gezogen, womit 15 Gold verloren gegangen wären; das fiel in der Replayprüfung auf und ist mit einem Schutztest abgesichert.
   - Vorher (N9 B) gab es je Gegenstand eine Karte mit demselben Gesamtpreis (b16-rogue-sale #80: zweimal 17 Gold). Zweimal `#pay` hätte doppelt verkauft.
3. **Klare Zahlung ist Zustimmung**
   - Ort: `commands.pay` mit `plainPay`.
   - Auf dem Planerpfad ist eine Zahlung sein Wille, wenn drei Dinge zutreffen:
     - Seine Worte fragen nichts, zweifeln nicht, lehnen nicht ab, stellen keine Bedingung und schieben nichts auf (`feeConsent`, derselbe Leser wie D1).
     - Sie nennen keinen anderen Betrag.
     - Sie enthalten ein eigenes Zahlwort („pay“ usw.; `payArgument` ohne Geldzitat ergibt `will`). „I give Tam two plates for the 50 gold“ ist keine Zahlung (fix142).
   - Übergabeverben werden nicht mehr verlangt.
   - Mit offenem Angebot oder Kauf wird sofort gebucht, als Kauf innerhalb der Grenze.
   - **Genau die Zeilen des Angebots** (Nachtrag nach der Replayprüfung, K14-R #68): Ergeben die offenen, festen Zeilen dieses Verkäufers hier genau seinen Betrag (die Zeilen, die sein Zweck nennt, sonst alle), kauft seine klare Zahlung genau diese Zeilen sofort (`exactPicks`, `offer.accept`). Beispiel: „small room at six, supper at four … I count out ten gold and pay the barman“ kauft Zimmer und Abendessen für 10. Ohne `exactPicks` hätte `plainPay` hier ein „CLARIFY — his words choose none of them“ ergeben. Vor D3 war es eine Bestätigungskarte. **Mengenprüfung** (gefunden im vollen Core-Lauf, GPT-P34-02-Gegenfall): Nennt sein Zweck eine Anzahl („3 gold for two fish stews“), muss sie die Stückzahl der gewählten Zeilen sein; sonst gibt es keinen Direktkauf, sondern den bisherigen Weg (hier: nichts gebucht). Grund: Mit einer Fischsuppe zu 3 Gold hätte der Direktkauf eine Suppe statt der genannten zwei gebucht.
   - Ohne Zahlwort („I reach for my purse“) bleibt es bei der Bestätigungskarte (N9 B).
   - Sind nur 10 von 12 Gold fest (Bad mit offener Bedingung), wird daraus ein Kauf mit Obergrenze 12: Der Verkäufer nennt die Summe, gebucht wird danach. Vorher hieß es „NOT PAID — no hand-over“.
   - Eine freie Zahlung ohne Angebot (Trinkgeld, Gabe) bleibt eine Karte. Das schützt vor einer Doppelzahlung nach `#pay`.
4. **Empfänger**
   - Ort: `payArgument`.
   - Der vom Planer gewählte Empfänger gilt, solange seine Empfängerworte keine andere anwesende Person nennen. Beispiel: „the big drover“ für die Treiber.
5. **Rückfrage**
   - Ort: `turn.js`.
   - Ein Schritt, der mit eigener Zeile fragt (zum Beispiel „NOT PAID — which offered goods …“), zeigt diese Zeile statt eines nackten „CLARIFY — which one?“.

**Tests:** `tests/v4/d3_trade.test.js` (10 Tests); `tests/replay/naturtest_finance.test.js` (N9 B, angepasst: K14-R #68 Original als Kauf mit Obergrenze, die Kartenfälle mit „I reach for my purse“, neuer D3-Test der direkten Buchung, Partie b16-rogue-sale #80 als eine Karte, Hash des Finanzlesers).

| Bereich | Fälle |
|---|---|
| Originale | M3-W-32063 #28 und #31; M3-M-32059-T1 #73/#74, #75 und #76/#77; M4-G-31027 #16 |
| Schutzfälle | Ware nur genommen; Frage oder Aufschub; Preis, den die Antwort nicht sagt; Partie unvollständig; Silber; Stückpreis; Spanne; eigens bepreiste Verkaufsschritte bleiben getrennt |

- Auf dem Stand vor D3 sind die Originaltests rot (geprüft in einem temporären Worktree).
- Angepasst wurde `fix138_finance` #110/T55: Die 28 Gold nennt der Schmied selbst („Seven's 28 gold“). Das alte Gebot hat keine Phase und bindet deshalb nicht.

**Nicht in D3 (Grundsatzfrage, beim Nutzer):**
- **Anzahlungen** (M2-F-31019 t11–t13): eine Teilzahlung auf eine Bestellung mit Lieferanspruch. Das wäre ein neuer Mechanismus.
6. **Ware ohne Kauf nehmen**
   - Ort: `commands.take`.
   - Vorher: Ein TAKE eines neuen Dings, das ein anwesender Händler hier im offenen Angebot hat, legte nach der Antwort ein Gratisexemplar in seinen Rucksack. „A torch, 2 gold.“ – „I take the torch and walk out“ ergab eine Fackel ohne Zahlung.
   - Jetzt: genau eine solche Zeile ergibt „NOT TAKEN“ und die Kaufkarte zum Angebotspreis (`purchaseCard`). Mehrere Zeilen ergeben die Rückfrage, welche gemeint ist. Genommen wird nichts.
   - Der bestehende Schutz D5 (.175) für schon existierende Objekte bleibt.
   - Test 9 in `d3_trade`.

**Replayprüfung des Gesamtstands D1/D2/D3/D4/D6:**
- Batch: 24 offene Fälle, alle einzeln am Antworttext geprüft. Sie stehen mit Ursache und Begründung in `tests/replay/reference/accepted.json`:
  - D1-card: 13 Fälle (davon 4 schon früher abgenommene Fälle, die jetzt zusätzlich die Karte tragen);
  - D3-price: 9;
  - D2-price: 1;
  - D3-lot: 1.
- Modern: 3 Fälle in `modern_accepted.json` (quill-244 #86 D2; rowan-244 #76 und s-232 #118 D3), geprüft per Audit gegen K18 und 7d7046c7.
- Gefundener D3-Fehler: b18-rogue #196 (siehe Partie), behoben.
