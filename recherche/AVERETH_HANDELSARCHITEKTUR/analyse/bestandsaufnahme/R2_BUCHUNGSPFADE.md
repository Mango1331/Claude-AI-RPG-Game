# R2 – Buchungspfade für Gold und Besitz (Avereth A0)

Stand: Produktcode .300 (8a840f39), Branch experiment/211-openrouter-helper-single-runner, Commit 8a840f39 (4.3.0-c.6.6.300).
Alle Pfadangaben sind relativ zu `avereth-engine/`. Ich habe nur gelesen; im Repo wurde nichts geändert. Meine Hilfsskripte liegen unter
[Notizen]/tools/ (count_events.mjs, guards.sh, exp_b03_retake.test.mjs).

Kennzeichnung:
- **[geprüft]**: selbst im Code nachgelesen oder durch Test/Experiment ausgeführt.
- **[Bericht]**: aus BEFUNDE.md (testrun_10b/openrouter-20261216-ui-naturtest), dem Register (ENT-…) oder 02_DESIGN_KANON.md übernommen. Diese Punkte sind nicht selbst nachgestellt.

---

## 0. Grundmechanik (die Speicherebene) [geprüft]

- **Gold** ist ein absoluter Wert. `coin.changed {id, value, delta}` setzt `sheet.gold = d.value` (src/state.js:371).
  `transaction.completed` ist ein eigenes Event (src/v4/domain.js:484–508). Es dient dem Audit, den Gutschriften und dem Zählen verkaufter Zeilen.
  **Keine Invariante** verknüpft die beiden: Coin kann ohne Transaction wechseln (Beute, Rücklage, Partyanteil) und umgekehrt.
- **Besitz** liegt in zwei Speichern:
  - Objekte: `object.created/moved/consumed/added` (src/v4/domain.js:199–266).
  - Sheet-Inventar-Vorlagen: `item.changed` (src/state.js:356).
- **Angebote**: `offer.created/closed`, die Abrechnung erfolgt je Zeile (src/v4/domain.js:268–283).
- **Leistungen**: `service.granted` (bei Unterkunft wird `state.lodging` gesetzt) und `service.fulfilled` (src/v4/domain.js:285–339).
- **Entscheidungen (Karten)**: `decision.opened/closed` (src/v4/domain.js:466–483). `decision.closed` mit `expect` vergleicht den Kartenschnappschuss und wirft bei Abweichung. Das ist der einzige eingebaute Optimistic-Lock.
- **emit** wendet jedes Event sofort an (Kommentar in commandSequence, src/v4/commands.js:3383–3388). Ein späterer Schritt sieht also den Zustand nach den früheren Schritten. Ein Rollback gibt es nur dort, wo ausdrücklich auf einem `structuredClone` gerechnet wird (siehe §2).

---

## 1. Tabelle aller Pfade, über die Gold oder Besitz wechseln [geprüft, soweit nicht anders markiert]

Abkürzungen: PC = Spielerfigur, Ext = Extraktor-Delta, Pl = Planner-Command, Eng = engine-eigen.

| # | Pfad | Auslöser | Autorisierung | Evidence | Events | Fehlermodi / Sonderlogik | Datei:Zeile |
|---|---|---|---|---|---|---|---|
| 1 | TAKE vom Boden/Ort | Pl `take` | Spielerbefehl | Name muss passen; wareOnSale-Prüfung | object.moved → pc (ggf. split) | „used where it lies“ bucht nicht. Eine Ware auf offenem Angebot wird zur Kaufkarte. **Ware auf bid-Angebot wird nicht erkannt (B03)** | src/v4/commands.js:2124–2241 (Boden 2228–2240) |
| 2 | TAKE Ware auf offenem Angebot | Pl `take` | wird zur Kaufkarte | Preis aus der Angebotszeile | decision.opened (route offer) | Zahlung nur über `#pay` | src/v4/commands.js:2152, 313–341 |
| 3 | TAKE neues Ding | Pl `take` | 'authorized' | keine; die Welt legt es später an | später object.created (world) | **Fallback-Objekt aus dem Take-Namen bei bloßer Bestätigung `taken:true`** | src/v4/commands.js:2168–2169; src/v4/world.js:3119–3120 |
| 4 | TAKE von NPC-Verwahrer | Pl `take` | pending, Conditional `receive` | Story muss die Übergabe zeigen | object.moved nach der Antwort | Verfall, wenn die Story es nicht zeigt | src/v4/commands.js:2193–2199 |
| 5 | TAKE Rückgabe abgegebener Münzen | Pl `take` | Spielerbefehl | Kapitulationsbestand | coin.changed direkt | Sonderfall Surrender | src/v4/commands.js:~2220–2226 |
| 6 | DROP | Pl `drop` | Spielerbefehl | – | object.moved → loc | – | src/v4/commands.js:2242–2258 |
| 7 | GIVE an Person | Pl `give` | Spielerbefehl | Empfänger anwesend | object.moved / coin.changed | **verweigert kommerzielle Übergabe** (pay/offer zuständig). An einem Weg: Conditional `hand_over`. Am Schalter mit turn_in in derselben Nachricht: wird die Übergabe des turn_in (deskHandover, AP-02) | src/v4/commands.js:2259–2293, 530–545 |
| 8 | USE (verbraucht) | Pl `use` | Spielerbefehl | – | object.consumed | – | src/v4/commands.js:2294–2333 |
| 9 | PAY | Pl `pay` | Spielerbefehl **plus** `#pay`-Karte im Regelfall | finance_evidence.payArgument (act/amount) | **bucht selbst kein Gold**. Leitet weiter an offer.accept / buy / paymentProposal | verified+exakte Angebotszeile → offer.accept; sonst Karte (free/offer). Silber/Kupfer, Stückpreis, Frageform → clarify/Karte | src/v4/commands.js:2334–2483 |
| 10 | BUY | Pl `buy` | Spielerbefehl + Zustimmung (consentTarget/limitAsk) | provenNumber, unitOnly | über bookPurchase oder Karte | „Kauf ohne Übergabewort“ → Karte | src/v4/commands.js:2484–2538, 143–216 |
| 11 | SELL | Pl `sell` | Spielerbefehl | Gebot (bid) des Käufers | bookSale bzw. Verkaufskarte (saleCard) | Untergrenze (floor), Begleiterbörse, Los gehalten, Gebot passend | src/v4/commands.js:2539–2575; src/v4/trade.js:1144–1223 |
| 12 | OFFER.ACCEPT | Pl / HUD | Spielerbefehl | acceptanceWhy, terms, paidWork, Richtung „selling“, Mehrzeilen → clarify | bookPurchase-Events | HUD-Warenkorb atomar auf Clone | src/v4/commands.js:2576–2742 (Clone 2579–2600) |
| 13 | OFFER.DECLINE | Pl | Spielerbefehl | – | offer.closed | – | src/v4/commands.js:2793–2799 |
| 14 | bookPurchase (Kern) | 10/12/Karten/world | durch Aufrufer | Verfügbarkeit, terms, consent.turn, max_gold, supply, coin, getragene Ausrüstung, paidAgain/claimAgain | transaction.completed, coin.changed, object.moved/created, service.granted, closeLines | **eine** Buchungsgrenze für Käufe (ENT-358 „one booking boundary“) | src/v4/trade.js:826–951 |
| 15 | Behandlungen/Training/Heilung | Kauf einer Dienstleistungszeile | wie 14 | trainingOfferWhy | service.granted, später redeemTreatment | eigene Einlöselogik | src/v4/trade.js:953–1035; src/v4/growth.js:149 |
| 16 | Unterkunft/Mahlzeit | Kauf Dienstleistungszeile | wie 14 | paidLodging, paidAgainWhy | service.granted (lodging) | roomFirst sortiert sleep hinter den Zimmerkauf | src/v4/trade.js:577–594; src/v4/commands.js:3279–3324 |
| 17 | bookSale / bidSale / bidPart | SELL, Karte, world bid | durch Aufrufer | Gebot, floor | coin.changed, object.moved, transaction, ggf. claim/payClaim | Aufteilung auf Party (claim) | src/v4/trade.js:1144–1290 |
| 18 | acceptBid | offer.accept auf Gebot | Spielerbefehl | bidOfOffer | wie 17 | – | src/v4/commands.js:788–855 |
| 19 | HUD-Routine (Handel) | HUD-Klick | tradeRoutine + Label-Abgleich, sonst refused | – | wie 12 | sonst Pfad `hud_roleplay` (LLM) | src/trade_input.js:125–212; src/v4/runtime.js:965–1018 |
| 20 | Karte route `free` | `#pay <id>` | **nur** wörtliche `#pay`-Nachricht, gleicher Zug, gleicher Ort | Kartenschnappschuss | coin.changed + transaction.completed | Verfall bei nächster Nachricht/Ortswechsel | src/v4/native_pay.js:46–132; src/v4/commands.js:245–290 |
| 21 | Karte route `offer` | `#pay` | wie 20 | exactPicks | bookPurchase auf Clone | – | src/v4/native_pay.js:76; src/v4/commands.js:301–341 |
| 22 | Karte route `registration` | `#pay` | wie 20 | registrationOpen | bookPurchase + registerEvents (Plakette object.created) | – | src/v4/commands.js:373–385; src/v4/guild.js:81–88 |
| 23 | Karte route `sale` | `#pay` (bzw. Bestätigung) | wie 20 | Gebot | bookSale | – | src/v4/native_pay.js; src/v4/world.js:5854 |
| 24 | Karte route `receipt` | `#pay` | wie 20 | – | coin + Geschenk-Transaktion | entsteht, wenn bei einem Geschenk der Betrag fehlt | src/v4/world.js:4182 |
| 25 | Gildenregistrierung | guild.register | Spieler (Karte) | Gebühr kanonisch | registerEvents | – | src/v4/commands.js:2919–2929 |
| 26 | Torgebühr (Dungeon) | offer.accept auf `gate`-Angebot | Spielerbefehl | Kanonangebot | bookPurchase + dungeon.pass | Verkäufer `gate` ist kein Wesen | src/v4/living.js:790; src/v4/commands.js:2576ff |
| 27 | Quest annehmen (Vertragszettel) | quest.accept | Spielerbefehl | – | object.created (slip) | – | src/v4/commands.js:2800–2849; src/v4/guild.js:196 |
| 28 | Quest abbrechen | quest.abandon | Spielerbefehl | – | object.consumed (slip) | – | src/v4/commands.js:2908; src/v4/guild.js:209 |
| 29 | Quest abgeben, Lohn, Verbrauch | quest.turn_in | Spielerbefehl | contractReady, deskTakes, headOf/Warenklasse (SUPPLY) | object.consumed, coin.changed, transaction.completed, settleQuest | 9 refused-Zweige; Übergabe nach Prüfung (AP-02) | src/v4/commands.js:2850–2907; src/v4/guild.js:743–1011 (consume 973, coin 982, tx 984); src/v4/quests/blocks.js:397–441 |
| 30 | Partyanteile/Gildenverwahrung | Eng beim turn_in | frühere Absprache (claim) | – | coin.changed pc→Mitglied, transaction, party.claim; Verwahrung bei der Gilde | **Abzug aus der Spielerbörse ohne neue Bestätigung** | src/party_rewards.js:91–196, 198 |
| 31 | Privater Auftrag, Auszahlung (Legacy) | Ext `coin.gift` | NPC | Altpfad | coin.changed | Legacy-Sonderweg | src/v4/world.js:2904, 3603 |
| 32 | Pre-Consent-Kauf nach der Antwort | Ext `offer` + offene purchase-Entscheidung (max_gold/any_price, gleicher Zug) | frühere Zustimmung mit Obergrenze | Angebotszeile ≤ Grenze | bookPurchase, dann boughtAfter | Bucht **nach** der Erzählung | src/v4/world.js:5218ff |
| 33 | Pre-Consent-Verkauf nach der Antwort | Ext `bid` + sale-Entscheidung mit min_gold (gleicher Zug) | frühere Zustimmung | Gebot ≥ min_gold | bookSale automatisch | wie 32 | src/v4/world.js:5664–5770 |
| 34 | Geschenk NPC→PC (Geld) | Ext `coin.gift` | **keine Spielerhandlung nötig** | giftFree: Phase, Beziehung, finance_evidence | coin.changed + transaction | fehlender Betrag → receiptCard; Firewall `guild_payout`; „coin_already_received“ | src/v4/world.js:4104–4195; src/v4/firewall.js:233–290 |
| 35 | Übergabe NPC→PC (Ding) | Ext `object.move` | **keine Spielerhandlung nötig** („envelope.give“) | – | object.moved | gekaufte Ware desselben Verkäufers = der Kauf (engine_booked) | src/v4/world.js:5010–5130, 640–700 |
| 36 | Übergabe PC→andere | Ext `object.move` weg von pc | nur mit give-Conditional | handingOver | object.moved | sonst `pc_inventory` refused | src/v4/world.js:5010ff; src/v4/firewall.js:233–290 |
| 37 | Neues Objekt | Ext `object.new` | an pc nur mit take/gather | – | object.created | sonst `pc_inventory` | src/v4/world.js:4777; src/v4/firewall.js |
| 38 | Zwang (coerce) | Ext `coerce` | mayTake: fine/confiscation brauchen Autoritätsrolle, robbery Feind/Kampf, **theft: keine Prüfung** | Anwesenheit des Nehmenden | coin.changed / object.moved | ohne anwesenden Nehmer: Korrekturtext | src/v4/world.js:5772–5810; src/v4/envelope.js:83–93 |
| 39 | Beute | Eng | automatisch | Kampfausgang | coin.changed (225), object.* | – | src/v4/loot.js:69–225 |
| 40 | Kapitulation/Ergebung | Eng | atomar auf Clone | – | surrenderTransfers, allyReceiptEvents | – | src/v4/commands.js:3763; src/v4/surrender.js:~400–430; src/engine.js:836/919 |
| 41 | Lieferung/Fracht | Eng | Auftrag | – | transferCargo, bookDelivery | – | src/v4/delivery.js:253–267 |
| 42 | Partyforderung zahlen | Eng (Verkauf/Auftrag) | claim | – | coin pc→Mitglied + transaction + party.claim | – | src/party_rewards.js:114–132 |
| 43 | Leistung als erbracht | Eng nach der Antwort | – | claimsGiven (Stichworte, Übergabe, Ortswechsel, Versprechen, Auskunft) | service.fulfilled | Gleichstand → bleibt geschuldet | src/v4/trade.js:719–770; src/v4/world.js:~3455–3465 |
| 44 | Fähre/Maut | – | **kein Engine-Mechanismus** | – | nur als Angebotszeile (12/14) oder coerce (38) | – | (Fehlanzeige per grep geprüft) |

Hinweis zu #31: Ich habe nur die Dispatch-Stellen geprüft. Ob dieser Pfad im Planner-Modus noch erreicht wird, habe ich nicht im Detail geprüft.

---

## 2. Kombinierte Handlungen, Reihenfolge, Teilerfolg, Abbruch/Rückbuchung

**Reihenfolge und Abhängigkeiten [geprüft]**
- `commandSequence` (src/v4/commands.js:3405–3706) arbeitet die Schritte in `seq`-Reihenfolge ab.
  - Handelsgruppierung (3420–3445): pay/give mit einem Angebot desselben Zugs werden zu einer Annahme zusammengefasst.
  - `needs`: Schlägt der vorausgesetzte Schritt fehl, wird der abhängige blockiert (3466–3485).
  - Guard-Kette (3627–3650).
  - Kartenverfall am Ende (~3690).
- Sonderumstellungen:
  - roomFirst/roomSteps (3279–3324): erst Zimmer kaufen, dann schlafen.
  - deskWay (3326): fügt einen Gang zur Halle ein.
  - deskHandover (530–545): GIVE plus turn_in wird zu einer einzigen Übergabe.
  - overdrawnDispositions (3352–3388).
- COUPLED_STEPS (664) koppelt Bewegung und Folgehandlung.

**Teilerfolg [geprüft]**
- Jeder Schritt emittiert sofort. Erfolgreiche frühere Schritte werden **nicht** zurückgerollt, wenn ein späterer scheitert.
- Atomar sind nur:
  - der HUD-Warenkorb (src/v4/commands.js:2579–2600, Clone),
  - nativePay (src/v4/native_pay.js:76, Clone),
  - surrenderTransfers (src/v4/commands.js:3763),
  - die Handelsgruppierung (3420–3445).
- Folge: „Kaufe A, dann B, dann gib C“ kann A gebucht, B abgelehnt und C ausgeführt hinterlassen.
- Bei Conditionals (`hand_over`, `receive`) entscheidet die Welt erst nach der Erzählung. Zeigt die Story die Übergabe nicht, verfällt der Schritt ohne Rückbuchung. Es gab ja noch keine Buchung.

**Abbruch, Ablehnung, Verfall [geprüft]**
- Karten verfallen bei der nächsten Nachricht oder einem Ortswechsel. Dabei wird nichts gebucht, eine Rückbuchung ist also nicht nötig.
- `decision.closed` mit `expect` verhindert die Buchung auf einer veränderten Karte (src/v4/domain.js:466–483).
- **Es gibt keinen allgemeinen Storno- oder Rückbuchungspfad.**
  - Rückgaben laufen nur über neue Vorwärtsbuchungen, z. B. Rückgabe abgegebener Münzen (#5) oder eine Rückgabe per object.move NPC→PC (#35).
  - Die Erstattung eines Kaufs ist kein eigener Typ.

**B03 – Rückkauf/Wiedernehmen ohne Zahlung [geprüft, eigenes Experiment]**
- Testdatei: [Notizen]/tools/exp_b03_retake.test.mjs. Sie nutzt tests/v4/pilot01_lib.js. Ergebnis: 2/2 grün.
- Ablauf: Die Pfeife wird über ein Gebot für 4 Gold verkauft (Gold danach 88). Der Käufer legt sie ohne neues Angebot ins Regal; das wird akzeptiert und der Halter ist der Ort. Der TAKE des Spielers ist `resolved`, die Pfeife ist wieder bei pc und das Gold bleibt 88.
  → **Der Spieler behält Ware und Erlös.**
- Ursache:
  - wareOnSale überspringt `offer.bid` (src/v4/trade.js:543).
  - Der TAKE-Bodenpfad bucht direkt (src/v4/commands.js:2239).
- Variante 2: Der Käufer schiebt die Pfeife per object.move zurück zu pc. Das wird als Geschenk akzeptiert, das Gold bleibt 88. Das ist so gewollt (Kommentar zu .48/.281: „what the seller hands over is his to give“, src/v4/trade.js:544–546).
- Der Produkttest pilot01_review_d5_provenance.test.js deckt nur „mit Angebot ausgelegt“ und „Angebot abgelehnt“ ab, **nicht** „ohne Angebot“.
- [Bericht] Den B03-Ablauf im Live-Lauf habe ich BEFUNDE.md entnommen.

**B07 – Übergabe bei kombinierter Abgabe**
- [Bericht] In BEFUNDE.md ist die Übergabereihenfolge bei GIVE plus turn_in beschrieben, mit headOf-Benennung.
- [geprüft] Seit .300 gilt: deskHandover (src/v4/commands.js:530–545) bündelt GIVE und turn_in. supplyFits nutzt die Warenklasse vor headOf (src/v4/quests/blocks.js:397–441).
- [geprüft] Die Tests ap02_supply_goods, c6651_lodging und ap07_lodging_identity sind 20/20 grün. Die Übergabe erfolgt einmal, nach der Prüfung.

---

## 3. finance_evidence.js und native_pay.js; Häufigkeit der PAYMENT CARD

**finance_evidence.js (753 Zeilen) [geprüft]**
- Laut Kopf seit N9 B (ENT-425) eingefroren. ENT-425 selbst ist [Bericht].
- Die Datei ist eine reine Textprüfung: Tragen die Worte eines Anspruchs die genannte Zahl?
  - Ergebnisse: `verified`, `missing`, `incomplete`, `contradicted`.
  - Kern ist payArgument (643–740). Es klassifiziert act = outgoing / will / claim / other / unclear und den Betrag mit Satz- und Klauselgrenzen (sentenceOf 149, clauseOf 164).
  - Weitere Funktionen:
    - commercialAnchor 102
    - moneyLiteral 235 (nur Gold; Silber/Kupfer nicht als Betrag)
    - priceEvidence 334
    - reportedPrice 388
    - openConditionNear 484
    - lotDelimitation 527
    - claimsMoney 547
    - namedRecipient 565
    - orderPaidNow 592
    - agreesToAmount 623
    - playerPrice 742
  - Umfang: 65 Regex-Literale und 26 `new RegExp`.
- Wovor schützt die Datei?
  - Vor erfundenen Beträgen in Planner-Commands: amountErrors in interpret.js:280/293/431 lösen **einen** Reparaturaufruf des Planners aus.
  - Vor einem pay, das nur Geld behauptet (agency.js:470 verwirft es).
  - Vor unbelegten offer/bid/gift-Beträgen des Extraktors (world.js:58).
  - Bei der Stückpreis-/Gesamt-Verwechslung (unitOnly, src/v4/commands.js:159).
  - Bei Angeboten unter Vorbehalt (openConditionNear).
- Die Datei entscheidet **nicht**, ob Gold wechselt. Sie liefert nur die Beweislage. Die Entscheidung treffen die Handler (pay/buy/giftFree).

**native_pay.js (146 Zeilen) [geprüft]**
- CARD_ROUTES (28): free, offer, sale, receipt, registration.
- payCommandId (37) erkennt nur eine Nachricht, die **genau** `#pay <id>` lautet.
- nativePay (46–132) prüft gleichen Zug, gleichen Ort, Anwesenheit des Empfängers und die Börse. Danach bucht es je Route; die Routen offer und registration rechnen auf einem Clone (76).
- paidCardFacts (135) liefert der Erzählung die bezahlten Fakten.
- Schutzzweck: Die Zahlung braucht ausdrücklichen Spielerwillen, wenn Planner oder Evidence Betrag oder Empfänger nicht sicher belegen. Das LLM kann sie nicht auslösen.

**Häufigkeit der Karte [geprüft, eigene Zählung]**
- Zählskript: count_events.mjs. Korpus: UI-Naturtest 20261216 mit 3 Kampagnen, zusammen 2255 Events (ivo 1774, linn 321, mara 160).
- Es gab **genau 1** PAYMENT CARD: route `free`, ivo, Volker. Sie wurde **nie bezahlt** und ist verfallen.
- Karten der Routen offer, sale und receipt: 0.
- Zum Vergleich:
  - ivo: 12 coin.changed (5 Gildenlohn, 2 Beute, 3 Kauf/Gebühr, 1 Partyanteil) und 9 transaction.completed.
  - linn: 2 sale-Entscheidungen, 1 Verkauf per Gebot, 1 Registrierung.
  - mara: nur die Registrierung.
- [Bericht] B04 beschreibt den Fall: Karte, während der NPC in Kupfer gegenbietet.

**Guard-Zählung [geprüft, guards.sh, statische Zählung von Return-Stellen, nicht Laufzeit]**
- pay: 0× resolved, 4× clarify, 2× pending, 6× refused.
- offer.accept: 5× resolved, 6× clarify, 9× refused.
- take: etwa 12 refused.
- quest.turn_in: 9 refused.
- Dispatch-Guard-Kette: 12 refused, 3 clarify.
- Karten-Helfer: 6 pending.
- world.js-Ablehnungsregeln:
  - engine_booked 14
  - offer 9
  - pc_inventory 8
  - coerce 4
  - coin 3
  - coin_already_received 2
  - object_quantity 2
  - party_custody 2
  - je 1: purchase_unbooked, pulse_take, sale, possible_engine_duplicate, trade_direction, work_not_purchase
- Delta-Ablehnungen im Korpus (ivo): 55 delta.rejected, davon geldrelevant guild_payout 1, party_custody 1, guild_canon 3.

---

## 4. Ein Transaktionsprimitiv: was passt hinein, was braucht Sonderlogik?

**Vorschlag (Analyse, keine Tatsache):** `transfer{ from, to, gold?, objects?[], service?, consideration_of?, authorized_by }`.
- Es wird atomar auf einem Clone gerechnet.
- Es schreibt coin und transaction zusammen; damit gilt die Invariante „kein Coin ohne Transaction“.
- Beide Seiten werden in einem Schritt geprüft: Börse/Besitz, Anwesenheit, Ort.

**Passt direkt (dieselbe Form: Gegenwert gegen Gold, beide Seiten bekannt) [Analyse auf Basis geprüfter Pfade]**
- Kauf von Ware oder Dienstleistung: #10, #12, #14, #16, #21, #26.
  - bookPurchase ist faktisch schon dieses Primitiv. Es ist bereits die einzige Buchungsgrenze für Käufe (ENT-358 [Bericht]).
- Verkauf: #11, #17, #18, #23. bookSale ist das Spiegelbild von bookPurchase.
- Freie Zahlung bzw. Geschenk PC→NPC: #20.
- Geschenk NPC→PC (Geld oder Ding): #24, #34, #35.
- GIVE, DROP, TAKE vom Boden: #6, #7, #1.
- Registrierung: #22/#25. Kauf plus ein ausgegebenes Objekt.
- Partyforderung: #42.
- Fracht: #41.
- Kapitulation: #40. Ist schon atomar.
- Beute: #39. Ein Transfer von „niemand/Leiche“ an pc.

**Braucht echte Sonderlogik (Fachregeln, nicht nur Buchung)**
- **Quest-Abgabe #29/#30.**
  - Gründe: Prüfung der Bedingungen (contractReady, SUPPLY/Warenklasse), Verbrauch der Ware, Auszahlung und Verteilung auf Partyanteile mit Verwahrung.
  - Die Buchung selbst passt ins Primitiv als ein Mehrfach-Transfer.
  - Die **Bedingungsprüfung** und die **Anteilsregel** sind Domänenlogik.
- **Dienstleistungs-Erfüllung #15/#43.**
  - Die Zahlung ist ein Transfer.
  - Die Erfüllung über die Zeit (geschuldet, teilweise erbracht, redeemTreatment, Unterkunft) ist ein eigener Lebenszyklus.
- **Zwang #38.**
  - Die Autorisierung kommt von der Welt, nicht vom Spieler. Dafür braucht es eine Rollen- und Kampfprüfung (mayTake).
  - Die Buchung selbst wäre ein Transfer mit `authorized_by: 'force'`.
- **Pre-Consent-Buchungen #32/#33.**
  - Hier gilt eine Zustimmung mit Grenze, die erst später eingelöst wird. Das ist im Kern eine **Vorab-Autorisierung** (Limit-Order).
  - Sauber modelliert wäre das ein Transfer mit `authorized_by: decision:<id>`. Die Sonderlogik liegt im Abgleich „Zeile ≤ Grenze, gleicher Zug, gleicher Verkäufer“.
- **Torgebühr #26:** Der Effekt dungeon.pass ist eine Folge, keine Buchung.
- **TAKE mit Angebots-Erkennung #2/B03:** Die Prüfung „ist das Ding jemandes Ware?“ ist eine Eigentumsfrage und gehört nicht zur Zahlung. B03 zeigt, dass diese Prüfung heute an Angebotsarten hängt statt an Eigentum.
- **Legacy-Auszahlung des privaten Auftrags #31:** Kandidat zur Entfernung (Analyse).

**Begründung**
- Die Vielfalt liegt heute vor allem in der **Autorisierung**: Spielerbefehl, `#pay`, Vorab-Zustimmung, NPC-Wille, Gewalt, Engine.
- Dazu kommt die **Evidence**: Wortbeleg für Beträge.
- Die eigentliche Buchung ist dagegen selten verschieden.
- Ein Primitiv mit explizitem `authorized_by` und einer Börsen- und Besitzprüfung würde die Sonderfälle auf zwei Stellen reduzieren: (a) wer darf autorisieren, (b) welcher Betrag ist belegt.

---

## 5. Wechsel ohne ausdrückliche Spielerautorisierung vs. blockierte legitime Handlungen

**Gold oder Besitz wechselt ohne ausdrücklichen Spielerbefehl [geprüft]**
1. coin.gift NPC→PC (giftFree, src/v4/world.js:4104–4180). Geprüft werden Evidence, Phase und Beziehung. Das ist zugunsten des Spielers und unkritisch.
2. object.move NPC→PC als „envelope.give“ (src/v4/world.js:5010–5130). Auch zugunsten des Spielers.
3. Das Fallback-Objekt bei bloßer TAKE-Bestätigung `taken:true` (src/v4/world.js:3119). Hier legt das LLM Besitz an.
4. coerce (src/v4/world.js:5772–5810):
   - **theft ohne jede mayTake-Prüfung** (src/v4/envelope.js:83–93).
   - fine und confiscation nur mit Autoritätsrolle.
   - robbery nur durch einen Feind.
5. Beute (src/v4/loot.js). Zugunsten des Spielers.
6. Gildenlohn und **Partyanteile aus der Spielerbörse** beim turn_in (src/party_rewards.js:134–196). Grundlage ist eine frühere Absprache; im Zug selbst wird nicht bestätigt.
7. Pre-Consent-Kauf und -Verkauf nach der Erzählung (src/v4/world.js:5218ff, 5664–5770). Eine frühere Zustimmung mit Grenze, aber die Buchung folgt der LLM-Erzählung.
8. **B03:** Das freie Wiedernehmen verkaufter Ware ohne Zahlung. Der Spieler handelt zwar, aber ohne Gegenleistung; zulasten des NPC (Experiment, §2).

**Die Absicherung blockiert legitime Handlungen [geprüft im Code; Fälle aus dem Lauf als Bericht]**
- Eine bloße „ich zahle ihm X“-Zahlung ohne exakte Angebotszeile führt immer zur Karte. Sie braucht `#pay` im selben Zug am selben Ort (src/v4/commands.js:245–290; src/v4/native_pay.js:37–60).
- Kauf ohne Übergabewort → Karte. Eine Bestellung in Frageform → Karte (questionCard 342–372).
- Ein Stückpreis gilt nicht als Gesamtpreis → clarify (unitOnly 159).
- Silber oder Kupfer führen zu clarify bzw. werden nicht als Betrag erkannt (moneyLiteral, finance_evidence.js:235).
- Zustimmung über mehrere Positionen → clarify (offer.accept, 2576ff).
- Die Karte verfällt bei der nächsten Nachricht oder einem Ortswechsel (~3690). Im Korpus ist sie 1 von 1 Mal unbezahlt verfallen.
- Die Reparaturschleife des Planners bei amountErrors kostet einen zusätzlichen LLM-Aufruf (interpret.js:280/293/431).
- [Bericht] B04: Eine Karte erscheint, während der NPC in Kupfer gegenbietet.
- [Bericht] B06: party_custody blockiert die Übergabe der Flasche.
- [geprüft, statisch] Im Code von pay gibt es keinen einzigen `resolved`-Return. pay ist nie selbst der Abschluss.

---

## 6. Offene Punkte / nicht geprüft
- Ob der Legacy-Pfad #31 im Planner-Modus noch erreichbar ist: nicht live verifiziert.
- Die Laufzeit-Häufigkeit der Guard-Zweige: nur statisch gezählt, keine Laufzeit-Instrumentierung.
- B04 und B06 wurden nicht nachgestellt (nur [Bericht]).
