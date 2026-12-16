# R7 – Komplexität, Churn und Testaufwand der Handels- und Zahlungsarchitektur

Stand: A0 = `experiment/211-openrouter-helper-single-runner`, Commit `8a840f39`, Version 4.3.0-c.6.6.300. Erhoben am 16.12.2026.
Pfade ohne Präfix sind relativ zu `.300 (8a840f39):avereth-engine/`.

**Kennzeichnung.**
- **[geprüft]**: selbst im Code, in der git-Historie oder mit eigenem Skript gemessen.
- **[Bericht R1]**: aus `[Notizen]/r1_angebote_preise_waren.md` übernommen und nicht erneut nachgeprüft.
- **Schätzung** bzw. **Bewertung**: ausdrücklich so markiert.

**Arbeitsweise.**
- Im Repo wurde nichts geändert. `git -C .300 (8a840f39) status --short` war vor und nach der Arbeit leer.
- Alle Tests liefen in einer Kopie: `[Notizen]/a0copy/avereth-engine`.
- Es gab keine Modell- oder Netzaufrufe. Die Replays nutzen nur aufgezeichnete Antworten bzw. gespeicherte Referenzereignisse.
- Die git-Historie von A0 ist vollständig: 1.492 Commits, Wurzel `43e9717d` vom 23.09.2026 ohne Eltern. Die Shallow-Grenzen des Repos liegen auf anderen Zweigen (`c50922a2`, `f8cd7cca`, beide 15.12.2026).

---

## 1. Codeumfang je Wirtschaftsmechanismus

### 1.1 Methode [geprüft]

Skript `tools/r7_units.mjs` (im Scratchpad, nutzt `acorn` aus `/opt/node-tools`):
- Jede Datei wird geparst. Jede Zeile gehört zur innersten „Einheit“: einer Funktion (Deklaration, Funktionsausdruck oder Pfeilfunktion, auch verschachtelt) oder einem `case '<string>'` eines `switch`.
- **H1 (Funktionszuordnung):** Eine Einheit zählt als Handel, wenn
  - ihr Name einen Handelsbegriff trägt (Regex `TRADE` im Skript: offer, price, gold, coin, pay, purchase, buy, sell, sale, bid, trade, merchant, seller, buyer, fee, wage, gift, receipt, deliver, treatment, goods, ware, …),
  - oder ≥ 30 % ihrer eigenen Codezeilen (ohne Kommentare) einen solchen Begriff enthalten,
  - oder sie in einer Handelseinheit steckt und nicht selbst groß und handelsfremd ist.
- Für sehr große Einheiten (> 250 eigene Zeilen, z. B. `applyWorld`, `commandSequence`) und den Modulrumpf werden nur die Zeilen mit Handelsbegriff gezählt.
- Gezählt werden Zeilen einschließlich der Kommentare innerhalb der Einheit.
- **H2 (Begriffszeilen):** Codezeilen der Datei, die einen Handelsbegriff enthalten (Kommentare entfernt). H2 ist eine Untergrenze für den „Handelsstoff“.
- **Ganze Dateien:** Module, die laut Kopfkommentar nur dem Handel dienen, zählen vollständig (Gruppe A).
- **Schwäche der Heuristik:** „gold“ trifft auch Farbnamen. Darum sind UI-Bühnendateien mit Farbpaletten nicht aufgenommen (`books-hero.js`, `portraits.js`, `combat-timeline.js`, `frame.js`). `delivery`, `reward` und `settle` mischen Questlogik hinein. Für world.js und commands.js gibt es deshalb eine kuratierte Gegenprobe (§1.3).

### 1.2 Tabelle [geprüft] (Skript `tools/r7_size.mjs`, Rohdaten `out/r7_size.json`)

| Gr. | Datei | Zeilen | Codezeilen | KB | H1 Zeilen | H2 |
|---|---|---:|---:|---:|---:|---:|
| A | src/v4/trade.js | 1311 | 864 | 94 | 766 | 305 |
| A | src/v4/counter.js | 246 | 215 | 16 | 193 | 92 |
| A | src/v4/finance_evidence.js | 753 | 514 | 59 | 252 | 117 |
| A | src/v4/native_pay.js | 146 | 109 | 13 | 105 | 59 |
| A | src/economy.js | 310 | 216 | 20 | 140 | 19 |
| A | src/trade_input.js | 216 | 174 | 14 | 168 | 81 |
| A | src/ui_trade.js | 192 | 176 | 12 | 144 | 53 |
| A | src/ui/stage/counter.js | 315 | 309 | 17 | 267 | 76 |
| A | src/ui/stage/guild-trade.js | 304 | 290 | 15 | 237 | 75 |
| A | src/ui/stage/interlude{,-model,-gold,-art}.js, counter-art.js | 265 | 237 | 16 | 152 | 50 |
| **A** | **Summe Handelsmodule (ganz)** | **4058** | **3104** | **277** | (2424) | 927 |
| B | src/v4/world.js | 5970 | 4236 | 502 | 909 | 469 |
| B | src/v4/commands.js | 3815 | 2655 | 354 | 963 | 582 |
| B | src/v4/planner.js | 1492 | 1039 | 156 | 80 | 97 |
| B | src/v4/interpret.js | 497 | 327 | 41 | 90 | 68 |
| B | src/v4/agency.js | 516 | 327 | 39 | 21 | 27 |
| B | src/v4/extract.js | 667 | 508 | 48 | 24 | 34 |
| B | src/v4/runtime.js | 1723 | 1329 | 124 | 20 | 57 |
| B | src/v4/catalog.js | 740 | 499 | 65 | 54 | 49 |
| B | src/v4/firewall.js | 448 | 310 | 37 | 44 | 41 |
| B | src/context.js | 1855 | 1321 | 172 | 115 | 108 |
| B | src/v4/domain.js | 1049 | 709 | 71 | 112 | 64 |
| **B** | **Summe Pipeline-Mischdateien** | 18772 | 13260 | 1608 | **2432** | 1596 |
| C | src/v4/items.js / settlement.js / guild.js | 668 / 406 / 1186 | | | 107 / 74 / 71 | 57 / 33 / 69 |
| **C** | **Summe Inhalt/Preis** | 2260 | 1428 | 161 | **252** | 159 |
| D | display.js 52, hud.js 16, host.js 42, ui/view/hub.js 63, ui/model/panes.js 17, people.js 2, turn_changes.js 10, action_input.js 34, action_composer.js 17, action_text.js 24 | 4786 | 3769 | 391 | **277** | 273 |
| E | ownership.js 34, delivery.js 148, party_rewards.js 109, surrender.js 131, contract_terms.js 0, party.js 95 | 2172 | 1724 | 154 | **517** | 273 |

**Größenordnung [geprüft, Summe; Abgrenzung = Schätzung].**
- Handel und Zahlung im engeren Sinn (A + H1 von B, C und D): **≈ 7.000 Zeilen** (≈ 5.800 Codezeilen). Das sind ≈ 9,4 % der 74.690 Zeilen JavaScript unter `src/` (263 Dateien).
- Mit Besitz, Übergabe und Vergütung (E): ≈ 7.500 Zeilen.
- Die Zeilen sind sehr lang (world.js: 502 KB auf 5.970 Zeilen, ≈ 86 Byte/Zeile). Zeilenzahlen unterschätzen den Umfang deshalb gegenüber üblichem JS.

Hinweise zu Einzelwerten [geprüft]:
- `settlement.js` ist **kein** Zahlungs-Settlement. Es behandelt lebendige Siedlungen: Größe, Gedränge und die dort vorhandenen Gewerbe (`src/v4/settlement.js:1-10`). Handelsbezug haben nur die „trades“ (Läden).
- `finance_evidence.js` (H1 nur 252) ist trotzdem vollständig Geldlesung. Die übrigen Funktionen sind Textwerkzeuge dafür: `findQuote` 51-69, `speechPassages` 71-80, `namedSpeakers` 85-94, `sentenceOf` 149-156 usw.
- `economy.js` ist Einheitswährung plus Zahlwortleser (`src/economy.js:1-3`; `goldEvidence` laut R1 134-259 [Bericht R1]).
- planner.js, extract.js und interpret.js: Ihr Handelsanteil steckt überwiegend in **Prompttext**, nicht in Codezeilen (§1.4).

### 1.3 Kuratierte Gegenprobe der zwei großen Mischdateien [geprüft]

**world.js, Handel im engeren Sinn ≈ 936 Zeilen** (H1: 909):

| Block | Zeilen |
|---|---|
| Zustandsvorspann der Buchung pro Antwort (`counterparts`, `giftRanges`, `bought`, `buyEmit`, `purchaseOf`, `awaitsPurchase`, `handedBought`) | 645-684 (40) |
| `case 'coin.gift'` | 2904-2932 (29) |
| `tradePositions` | 3482-3495 (14) |
| `finishPayment` (Privatauftragslohn) | 3596-3605 (10) |
| `giftFree`, `receiptCard`, `coinRefusal` | 4104-4255 (152) |
| `evidenced`, `settleCanonicalPurchases`, `offer`, `settleDeferred`, `offerLines` (5218-5519, 302 Zeilen), `boughtNow`, `takesIn`, `boughtAfter`, `priceOpen`, `dealTerms`, `chosenSale`, `bidRefused`, `lotOnTable`, `namesGoods`, `bid` (5664-5770) | 5142-5771 (630) |
| `saleCard`, `sale` | 5854-5913 (60) |

Dazu kommen ≈ 296 Zeilen Besitz, Übergabe und Questlohn:
- `objectMove` 5010-5127
- `coerce` 5772-5810
- `questClaim` 3549-3594
- `finishReady` 3608-3700

**commands.js, Handel im engeren Sinn ≈ 860 Zeilen** (H1: 963, enthält zusätzlich `surrenderTransfers` 3763-3815):

| Block | Zeilen |
|---|---|
| Helfer (`MONEY_STEPS`, `provenNumber` 143-148, `limitAsk`, `unitOnly`, `tradeTarget` 176-203, `consentTarget`, `paymentProposal` 245-290, `purchaseCard` 313-333, `questionCard` 342-364, `registrationCard` 373-383, `feeWords`, `feeConsent`, `settledNote`) | 133-418 (≈ 286) |
| `registrationPaymentWords`, `paymentFor`, `bidOfOffer`, `acceptBid` | 760-849 (90) |
| Handler `pay` 2334-2483, `buy` 2484-2538, `sell` 2539-2575, `'offer.accept'` 2576-2740, `'offer.decline'` 2793-2799 | ≈ 414 |
| `tradeWalk` | 3725-3738 |
| Gruppierung der Handelsschritte in `commandSequence` 3405-3704 | ≈ 54 Begriffszeilen |

Die beiden Verfahren liegen innerhalb von ±10 % beieinander. H1 ist für diese Dateien also brauchbar.

### 1.4 Prompt- und Vokabularanteil [geprüft] (Skript `tools/r7_prompts.mjs`; Stringliterale ≥ 60 Zeichen, satzweise geprüft)

| Quelle | Zeichen gesamt | davon Sätze mit Handelsbegriff |
|---|---:|---:|
| planner.js (Regeln wie `'8-trade.'` Z. 123, `'8.'` Z. 124, `HANDOVER_RULES` 195-225, `ORDER_RULES` 226-238) | 45.006 | 7.827 (17 %) |
| interpret.js (`EXAMPLES` 26-62, `amountErrors` 273-306, `financeHints` 313-328, `narrowConsent` 371-453) | 6.346 | 2.549 (40 %) |
| extract.js (`SERVICES` 62, `MONEY_WORDS` 69, `PRICING` 70-73, `PHASE` 74, `OFFER_LINE` 75-77, `bidLine` 78, `totalOnly` 243-255) | 6.470 | 3.194 (49 %) |
| context.js (Erzählerkontext) | 20.432 | 3.652 (18 %) |
| world.js (Korrektur- und Systemzeilen an Erzähler und Spieler) | 22.646 | 8.552 (38 %) |
| commands.js (Systemzeilen, Karten) | 37.833 | 13.235 (35 %) |
| `content/commands.json`: Befehle pay/buy/sell/offer.accept/offer.decline/give/quest.turn_in/guild.register | 23.087 | 8.397 (36 %) |
| `content/commands.json` `rules` | 3.529 | 1.408 (40 %) |
| `content/deltas.json`: Deltatypen offer/bid/coin.gift/coerce (von 34 Typen) | 28.938 | 3.734 (13 %) |
| `content/deltas.json` `rules` (30 Regeln) | 11.370 | 5.797 (**51 %**) |
| `content/narrator.json` | 24.998 | 2.564 (10 %) |
| `content/narrator/Avereth_Narrator_Contract_v4.txt` | 38.766 | 4.702 (12 %) |

**Bewertung:** Die Hälfte der Extraktorregeln und rund 40 % der Interpreter- und Befehlsregeln drehen sich um Geld oder Handel.

### 1.5 Weitere Komplexitätsindikatoren [geprüft]

- **Regex-Literale** (Skript `tools/r7_regex.mjs`):
  - In den reinen Handelsmodulen 169: trade.js 53, finance_evidence.js 78, economy.js 24, counter.js 14.
  - In Handelseinheiten der Mischdateien ≈ 76: world.js 25, commands.js 31, planner.js 9, items.js 7, agency.js 2, catalog.js 2.
  - Zusammen ≈ 245 Wortmuster.
  - `finance_evidence.js:14-16` erwähnt allein „KR2 had added six“ Phrasenregeln vor dem Einfrieren.
- **Spieler- und Erzähler-Statuslabels** in Handelscode (world.js-Blöcke aus §1.3, commands.js-Blöcke, native_pay.js, trade.js, counter.js): 44 verschiedene Großbuchstabenlabels der Form „X —“ (Liste `out/r7_labels.txt`). Beispiele: NOT BOUGHT, NOT OFFERED, NOT OFFERED AS EQUIPMENT, NOT A BINDING OFFER, NOT A BINDING BID, PRICE OPEN, PRICE CONFIRMED, NOT AGREED IN ADVANCE, PAID ALREADY, SALE CARD (LAPSED), RECEIPT CARD (LAPSED), BID NOT RECORDED, TREATMENT HELD. Etwa 40 davon sind handelsspezifisch.
- **Bestätigungskarten:** 6 Stellen, die eine Zahlungskarte (`decision.opened`, `kind: 'payment'`) öffnen:
  - commands.js:283 (route `free`), :325 (`offer`), :356 (Fragekarte), :380 (`registration`)
  - world.js:4188 (`receipt`), :5884 (`sale`)
  - Die Karten werden über `#pay` in `native_pay.js` gebucht (Routenkopf `src/v4/native_pay.js:1-15`).
- **Buchungs- und Emissionsstellen:**
  - `coin.changed`: 20 Stellen in 9 Dateien. Darunter world.js:2930, 3603, 4173, 5803; trade.js:885-886, 1202-1203; native_pay.js:69, 129; commands.js:2225, 3789; party_rewards.js:122, 186, 205; guild.js:982; surrender.js:412; loot.js:225; delta.js:817, 925 (V3).
  - `transaction.completed`: 12 Stellen in 6 Dateien.
  - `offer.created`: 9 Stellen in 5 Dateien (world.js:5474, 5744; commands.js:2587, 2609, 2691; items.js:664; living.js:797; guild.js:74, 1063).
  - `object.moved`: 16 Stellen in 8 Dateien.
  - `bookPurchase` wird von 4 Stellen aufgerufen (commands.js:2710; world.js:5183, 5507; native_pay.js:92, 110), `bookSale` von 4 (commands.js:838; world.js:5760, 5909; native_pay.js:121).
  - **Bewertung:** Ein „einheitliches Transaktionsprimitiv“ gibt es heute nicht. Es gibt zwei Buchungsfunktionen in trade.js plus ≈ 10 weitere direkte Münzbuchungen (Lohn, Geschenk, Gilde, Kapitulation, Beute, Partei).

---

## 2. Churn

### 2.1 Commits je Datei seit Entstehung [geprüft] (`git log --follow --oneline -- <f> | wc -l`; Umschlag aus `--numstat`)

| Datei | Commits | entstanden | Zeilen +/− über die Historie | aktuelle Zeilen |
|---|---:|---|---|---:|
| src/v4/trade.js | 73 | 30.09. (46677255) | +1755 / −444 | 1311 |
| src/v4/counter.js | 4 | 15.12. (d1d0c64d) | +322 / −76 | 246 |
| src/v4/finance_evidence.js | 26 | 01.11. (f84e6e50) | +951 / −198 | 753 |
| src/v4/native_pay.js | 7 | 01.11. (bfe68bb3) | +174 / −28 | 146 |
| src/v4/ownership.js | 50 | 01.10. | +584 / −101 | 483 |
| src/v4/delivery.js | 10 | 24.10. | +438 / −149 | 289 |
| src/v4/items.js | 36 | 19.10. | +786 / −118 | 668 |
| src/v4/settlement.js | 15 | 16.10. | +434 / −28 | 406 |
| src/economy.js | 12 | 23.09. | +535 / −225 | 310 |
| src/trade_input.js | 13 | 23.11. (609380b3) | +252 / −36 | 216 |
| src/ui_trade.js | 10 | 23.11. | +269 / −77 | 192 |
| src/ui/stage/counter.js | 3 | 15.12. | +344 / −29 | 315 |
| src/ui/stage/guild-trade.js | 4 | 14.12. | +326 / −22 | 304 |
| src/v4/world.js | 342 | 28.09. | +10733 / −4763 | 5970 |
| src/v4/commands.js | 248 | 28.09. | +5404 / −1589 | 3815 |
| src/v4/planner.js | 133 | 02.10. | +1871 / −379 | 1492 |
| src/v4/extract.js | 141 | 28.09. | +1881 / −1214 | 667 |
| src/v4/runtime.js | 174 | 28.09. | +2681 / −958 | 1723 |
| src/v4/interpret.js | 46 | 28.09. | +665 / −168 | 497 |
| src/v4/agency.js | 39 | 28.09. | +697 / −181 | 516 |
| content/commands.json | 44 | 28.09. | – | 718 |
| content/deltas.json | 120 | 28.09. | – | – |

- Vereinigung der reinen Handelsdateien (trade, counter, finance_evidence, native_pay, economy, trade_input, ui_trade, ui/stage/counter, guild-trade): **102 verschiedene Commits** = 6,8 % aller 1.492 Commits.
- Nach Monat: Sep 2, Okt 25, Nov 33, **Dez 42** (bis 16.12.). Die Änderungsrate steigt, sie fällt nicht ab.

### 2.2 Handelsbezogene Änderungen in Mischdateien [geprüft] (Skript `tools/r7_churn.mjs`; Diffzeilen mit Handelsbegriff, ohne `--follow`)

| Datei | Commits | davon mit Handels-Diffzeilen | davon „handelslastig“ (≥ 5 Handelszeilen und ≥ 25 % des Diffs) | geänderte Zeilen | davon Handel |
|---|---:|---:|---:|---:|---:|
| world.js | 342 | 165 | 53 | 15.496 | 1.798 |
| commands.js | 248 | 138 | 57 | 6.993 | 1.774 |
| planner.js | 133 | 65 | 12 | 2.250 | 254 |
| extract.js | 141 | 49 | 16 | 3.095 | 369 |
| runtime.js | 174 | 41 | 5 | 3.639 | 138 |
| interpret.js | 46 | 25 | 11 | 833 | 290 |
| guild.js | 108 | 46 | 8 | 5.032 | 354 |
| catalog.js | 95 | 52 | 9 | 1.322 | 212 |
| deltas.json | 120 | 79 | 14 | 4.597 | 469 |
| commands.json | 44 | 33 | 7 | 1.814 | 230 |
| trade.js | 73 | 71 | 46 | 2.199 | 1.019 |
| finance_evidence.js | 26 | 26 | 18 | 1.149 | 452 |

Über 21 Pipelinedateien plus die zwei JSON-Vokabulare:
- 655 Commits insgesamt, davon 376 mit mindestens einer handelsbezogenen Diffzeile.
- **148 Commits mit ≥ 10 handelsbezogenen Diffzeilen.**

### 2.3 Commitnachrichten [geprüft]

- Betreffzeilen mit Handels- oder Geldbegriff (Handel, Zahlung, Preis, trade, payment, price, offer, gold, Kauf, Verkauf, Angebot, Gebot, bid, Münz, coin, Geld, Finanz, finance, pay, Wirtschaft, Händler, Theke, Warenkorb, Ware, Lohn, Belohnung, Vergütung): **150 von 1.492** (10 %).
  - Ohne 8 Fehltreffer (Gold-Referenz, golden tests, schwarz-goldene Audioleiste u. Ä.): ≈ 142.
  - Liste: `out/r7_trade_subjects.txt`.
- Betreff plus Text: 285 Commits (19 %).
- Monatsanteil der Betreffzeilen: Sep 4 %, Okt 6 %, Nov 11 %, **Dez 17 %**.
- Familien in den Betreffzeilen: trade/Handel 66, pay/Zahlung/finance 38, price/Preis 32, offer/bid/Angebot 31, gold/coin/Geld 28.

### 2.4 Fix- und Patchserien mit Handelsbezug [geprüft] (Entstehungscommit der Testdatei, `git log --diff-filter=A`; Anzahl der Änderungen an der Testdatei in Klammern)

| Datum | Serie (Testdatei) | Commit · Betreff (gekürzt) |
|---|---|---|
| 25.10. | patch_run15_trade (5), patch_run15_trade_review (3), patch_run15_gear (9) | a25fd5e9 „Fix Run 15 trade consent, payment and price integrity (.88)“, 05696b4b (.89) |
| 25.10. | patch10b_private_jobs (6) | 96c75ebc „pay agreed wages once (.76)“ |
| 26.10. | patch_run17 (7), patch_run19 (11) | 471d5e8c „price evidence, purchase use (.93)“, 681c2b4f „trade consent (.95)“ |
| 27.10. | patch_prebatch99 (17), patch_batch101_trade (5), patch_batch2_trade_people (7) | 15ebbc14 „unify purchase authority (.99)“, c9e3fa58 (.101), 57ec7f6e „trade direction (.102)“ |
| 28.10. | patch_batch3_guild_purchase (10), patch_failsoft_part2 (6), patch_payment_floor113 (6) | b9ffa2c1 (.104), 75a43663 „unify trade price … offer IDs (.106)“, 55c547f4 „route purchase payments through offers (.113)“ |
| 29.10. | patch_batch14_integrity119 (6) | b09274c8 „prevent repeated sale credits (.119)“ |
| 30.10. | patch_batch16_false_refusals (6), **patch123_pp_prices** (5) | 013e0dca „own-price … refusals (.122)“, c300f3d7 „bind new F gear prices (.123)“ |
| 31.10. | d133_gear (4), d134_review (5) | bc44df16 „architecture D: explicit gear offers and bounded atomic purchases (.133)“ |
| 31.10. | **fix138_finance** (13) | c3fa8565 „one trade price reading, complete handovers, pay needs his will“ (.138); danach Builds .139/.140/.141 am selben Tag (5db8657c, c37a6770, 3d8f0621) |
| 01.11. | **fix142** finance (6) / trade_host (3), **fix143** finance (4) / host (3), **fix144** finance (19) / host (4), **fix145**_payment_persistence (3), fix146 (7), fix147 (3) | f84e6e50, d2a292a1, bfe68bb3, 0a2beca3, 9136f8ff, 478a1a96: **sechs Finanz-Builds an einem Tag** |
| 02.11. | fix150_batch23 (6) | bdaacc80 „total-price evidence (.150)“ |
| 03.11. | **fix152**_payment_arrival (4) | 339f88a5 „expire source-bound free payment cards on arrival (.152)“ |
| 10.11. | pilot01_k2/k3/k7/review_d5 | 1a7f887c, 299644d8, 5d6eb822, 31ef87f8 (Pilot 01 K2/K3/K7, D5 Provenienz) |
| 13.–14.11. | **fix185**_payment (4), fix186_paid_here (2), fix187_paid_work (4) | 4e4952db „PAID HERE“, 5ec21c4a, 568d9051 „work … is no purchase“ |
| 23.11. | trade_cart_207, trade_hud_207 | 0d55ca0a, 609380b3 (HUD-Handel, Revisionsbindung) |
| 01.12. | r281_trade, r281_money, r281_gr1_trade, r282_k6 | ddd544fd „.281 Etappe 5: Handel, Besitz, Benutzen“, 95dfdb09 |
| 03.12. | r283_user24 (12) | 2dcdcd7a „lokale Händlersuche und Handels-HUD“ |
| 08.–09.12. | arch1_offers / p_errors / currency_context / gold_convert, arch2_gpt_p1, arch3_gpt_p2, arch4_trade, arch5_gpt_p34 | ec1ae855 „Einheitswährung Gold“, bcad513d „Gemeinsames Angebotssystem“, 8df0b65b, dd8336f7 |
| 10.12. | kr2_naturtest (**16**), mechnt_trade/offer/price/price2/pair/buy/finance/meal, naturtest_finance, d1_registration, d2_prices | 371949c2…2d7332ea (KR2-01…13), 6db4eb8a…3eb7dc23 (HAN/GELD/PRICE/PAIR/BUY/MECH), 9f80f1bd „Finanzbestätigung (N9 B)“, f15fd527 |
| 11.12. | d3_trade, nutzertest_price_notice / question_card / reg_card / take_bought / ford_toll / cobbler | 694ec6fc „Nutzertest D3: Handel“, 65d26460, a8fe547c, b7dc9559, d676a605 |
| 12.12. | u28_trade_ids, u28_trade_qty | 61bd3dc0, b9cde171 |
| 13.12. | user29_ap2_trade_reader / paid_treatment / guild_custody, u29_trade_hud | df3c341f „Handel, Heilung, Gildenverwahrung“ |
| 14.12. | user30_ap3_trade, user30_gpt_rest_trade | 3af968e0 „Handelsvereinfachung (C30-A3)“, 9bef629d |
| 15.12. | stage_trade_routine | d1d0c64d „Handelsprobe 291“; dazu fc5c3e79, 45b7a435, 0c17b4f7 |
| 16.12. | ap09_engine_prices, ap10_trade_venue, ap02_supply_goods | 52c89e35, 3b999932 (.300) |

**Entstehung der 114 Handels-Kerntestdateien (Stufe K, §3):** Sep 4, Okt 25, Nov 29, **Dez 56**. An diesen 114 Dateien gab es 530 Änderungscommits.

### 2.5 Eingefrorener Preisleser [geprüft]

`finance_evidence.js:14-18` erklärt die Datei mit N9 B (9f80f1bd, 10.12.) für **FROZEN**: „No further phrase rules … Any change of this file needs a decision of its own“. Ein Digest liegt in `tests/replay/naturtest_finance.test.js:321`.

In den folgenden vier Tagen änderten sie trotzdem drei Commits mit **+198 / −7 Zeilen**:

| Commit | Datum | Zeilen |
|---|---|---|
| 694ec6fc | 11.12. | +84 / −1 |
| df3c341f | 13.12. | +89 / −4 |
| 3af968e0 | 14.12. | +25 / −2 |

Jede dieser Änderungen hatte nach Kopfkommentar eine eigene Entscheidung, z. B. ENT-430 (`finance_evidence.js:20-25`).

**Bewertung:** Das Einfrieren hat den Zuwachs nicht gestoppt.

---

## 3. Tests

### 3.1 Methode [geprüft] (Skripte `tools/r7_tests.mjs`, `tools/r7_testcat.mjs`)

- Erfasst sind die Testdateien unter tests/v4, tests/ui, tests/replay, tests/scenarios und tests/unit: **596 Dateien**, 4.699 Aufrufstellen von `test()`/`it()`.
- Einzeltest „mit Wirtschaftsbezug“: Sein Titel enthält einen Handels- oder Geldbegriff (buy, sell, price, offer, bid, gold, coin, pay, purchase, trade, merchant, fee, wage, gift, lodging, meal, goods, Handel, Kauf, Preis, Zahlung, Münz, Gebühr, toll …). „receipt“, „reward“ und „counter“ sind wegen Fehltreffern ausgeschlossen (stream receipt, XP rewards, counter-case).
- **Stufe K (Kern)**, eine der drei Bedingungen genügt:
  - Dateiname mit Handelsbegriff;
  - Import eines reinen Handelsmoduls und mindestens ein Wirtschaftstitel;
  - ≥ 60 % Wirtschaftstitel bei ≥ 2 Tests.
- **Stufe B (beteiligt):** ≥ 30 % Wirtschaftstitel, Import von ownership.js oder delivery.js, oder Dateiname zu Besitz oder Lieferung.
- Von Hand ausgeschlossen: `r281_use_ammo`, `narrator_stream`, `extractor216_envelope` (Fehltreffer).
- Listen: `out/r7_tierK.txt`, `out/r7_tierB.txt`.

### 3.2 Bestand [geprüft]

| Ordner | Dateien | Aufrufstellen | Wirtschaftstitel | Stufe K: Dateien / Aufrufstellen | Stufe B: Dateien / Aufrufstellen |
|---|---:|---:|---:|---|---|
| tests/v4 | 420 | 3.629 | 887 | 89 / 884 | 49 / 445 |
| tests/ui | 76 | 399 | 48 | 10 / 50 | 8 / 34 |
| tests/replay | 68 | 408 | 105 | 15 / 77 | 6 / 27 |
| tests/scenarios | 7 | 54 | 2 | 0 | 0 |
| tests/unit | 25 | 209 | 15 | 0 | 0 |
| **Summe** | 596 | 4.699 | **1.057** | **114 / 1.011** | **63 / 506** |

- Umfang der Testdateien: Stufe K **20.843 Zeilen**, Stufe B 11.643 Zeilen. Alle Testdateien der fünf Ordner haben zusammen 107.052 Zeilen. K + B sind also ≈ 30 % des Testcodes.
- Anteil an der Normalabnahme (`npm test` = `node tools/test_profile.mjs current`, `tools/test_profile.mjs:48-59`, Profil `current` Z. 51): Sie lief in der Kopie mit **590 Dateien, 5.017 Tests, 5.017 bestanden, 209,6 s** Wand (4 Kerne, Replay-Scope `current`).
  - Stufe K stellt 1.142 der ausgeführten Tests (**22,8 %**), K + B 1.679 (**33,5 %**).

### 3.3 Ausführung [geprüft] (`node --test` in der Kopie)

- **Stufe K gemeinsam:** `node --test <114 Dateien>`, **1.142 Tests, 0 Fehler, 0 Skips, 51,5 s** Wand (parallel, 4 Kerne). Das sind ≈ 25 % der Wandzeit der gesamten `current`-Abnahme.
- **Einzeln, Datei für Datei, sequenziell** (`tools/r7_runeach.sh`, Ergebnis `out/r7_each.tsv`):

  | Stufe | Dateien | Tests | Ergebnis | Summe der Einzelläufe |
  |---|---:|---:|---|---:|
  | K | 114 | 1.142 | alle bestanden | 112,9 s |
  | B | 63 | 537 | 536 bestanden, 1 gescheitert | 65,2 s |

  - Median pro Datei: 0,64 s.
  - Langsamste Dateien: `tests/ui/stage_guild.test.js` 13,9 s, `tests/replay/area_k_chain.test.js` 6,1 s, `tests/v4/user30_gpt_rest_trade.test.js` 5,9 s, `tests/ui/u28_trade_qty.test.js` 5,6 s, `tests/ui/hud07_rest.test.js` 5,1 s, `tests/v4/user30_ap3_trade.test.js` 4,4 s.
- Nach Ordner (Einzelläufe, Wandsumme):

  | Ordner | Stufe K | Stufe B |
  |---|---|---|
  | v4 | 1.013 Tests, 73,1 s | 466 Tests, 42,4 s |
  | ui | 50 Tests, 26,1 s | 35 Tests, 12,0 s |
  | replay | 79 Tests, 13,7 s | 36 Tests, 10,8 s |

- **Der eine Fehlschlag** ist der Teil „Historical reference · K1-07“ von `tests/replay/area_k_chain.test.js`.
  - Er läuft nur, wenn `AVERETH_REPLAY_SCOPE` nicht `current` ist (`tests/replay/reference_test.js:6`).
  - Abweichung: zusätzliche `status … listed->expired` der Brettaufträge, kein Handelsbezug.
  - Mit `AVERETH_REPLAY_SCOPE=current` (wie `npm test`): 3/3 bestanden.
  - Im Profil `test:history` wäre er rot. Der Befund am Rand: Die historische Referenz ist auf A0 nicht grün. Das ist nicht weiter untersucht.

### 3.4 Kategorien (a) Invariante, (b) LLM-Datenheuristik, (c) UI

**Automatisch nach Titel-Regex** (`tools/r7_testcat.mjs`, `out/r7_testcat.json`, 875 Wirtschaftstitel der Stufen K + B):

| Kategorie | Tests | Anteil |
|---|---:|---:|
| (a) | 229 | 26 % |
| (b) | 348 | 40 % |
| (c) | 72 | 8 % |
| unklar | 226 | 26 % |

Die Regex ist grob. Zum Beispiel landet „cart work“ eines Privatauftrags fälschlich bei UI.

**Stichprobe von Hand** (40 Titel, Zufall mit festem Startwert 20261216 aus den 875; Einordnung nach Titel, zwei Testkörper gelesen):

| Ergebnis | Anzahl |
|---|---:|
| kein Handel (Fehltreffer: #6 Mautstelle/Reise, #11 Fund, #20 Händler-NSC-Bogen, #22 Geschenk ohne GO) | 4 |
| **(a)** | 13 |
| (a/b) gemischt | 3 |
| **(b)** | 19 |
| (c) | 1 |

Von den 36 echten Handelstests:
- (b) ≈ 53 % (95 %-Intervall grob ±16 Pp)
- (a) ≈ 36 %, mit den Mischfällen ≈ 44 %
- (c) ≈ 3 %. UI-Tests haben selten Wirtschaftswörter im Titel. Automatisch: 8 %.

Begründete Beispiele:
- **(a), bliebe in jeder Architektur:**
  - `review_4_1`: „a sheet item sells in whole units he has, never below zero“.
  - `pilot01_k7_shortfall`: „refusal names 80 gold needed, 70 gold in his purse, 10 gold short“.
  - `r277_party_share`: „share is never paid out of turn, never twice“.
  - `r281_trade`: „trade with a companion books both purses and their actual possession“.
  - `naturtest_finance` N9 B #16: „at the confirmation the sale is checked again (the pelt gone, the buyer away, another place)“.
  - `patch_run15_gear`: „supported gear is fixed at publication and survives purchase/equip with its exact values“.
  - `ap09_engine_prices`: „the engine's prices before any offer“. Dieser Test bekäme in der Zielarchitektur mehr Gewicht.
- **(b), Reparatur oder Absicherung von LLM-Handelsdaten:**
  - `kr2_naturtest` KR2-13: „an amount in the shared number words is loose coin: the teens, a dozen …“ (Zahlwortleser).
  - `fix185_payment` Z3.1: „"priced: true" with no offer asks the one repair“ (Extraktorreparatur).
  - `d3_trade`: „a price the reply does not say binds nothing“.
  - `fix142_finance`: „a real thanks alone … pays; proceeds, recounts and promises do not“.
  - `u28_trade_ids`: „a bid line with other units than his open sale is not assigned“.
  - `arch5_gpt_p34`-04: „named and creative gear keep the story's price; haggling moves no standard price“.
  - `nutzertest_cobbler` #57: Gelesen. Der Test prüft, dass die vom Erzähler „ausgelegte“ Dose genau das gekaufte Objekt ist und kein neues entsteht (`tests/replay/nutzertest_cobbler.test.js:26-33`). Das ist Warenidentität zwischen Erzähltext und Angebot. Mit Objekt-IDs im Engine-Angebot wird daraus eine reine Strukturfrage.
- **(a/b):** `patch_run15_trade` „one purchase and its explicit payment debit exactly once“. Gelesen (`tests/v4/patch_run15_trade.test.js:47-56`): Der Planer liefert `offer.accept` **und** `pay` für dieselbe Zeile, gebucht wird einmal. Die Invariante „genau einmal“ bleibt. Der Anlass, nämlich doppelte Befehle des LLM, entfiele mit einem einzigen Transaktionsbefehl.
- **(c):** `ui/stage_guild` „Stage trade · direct purchase, negotiation, stale revision, nonbinding and remote offers“. Er enthält Fälle wie „stale revision“ und „nonbinding“, die es nur bei Erzählerangeboten gibt.

**Schätzung:**
- Bei Engine-autoritativen Angeboten und einem Transaktionsprimitiv würde etwa die Hälfte der Wirtschaftstests der Stufen K + B obsolet: ≈ 350–500 Einzeltests.
- Etwa 35–45 % blieben als fachliche Invarianten.
- UI-Tests (≈ 5–8 %) blieben, würden aber vereinfacht. Revisions- und Bindungsfälle entfallen.

---

## 4. Replay-Korpus [geprüft] (Skript `tools/r7_corpus.mjs`)

**Batch-Referenz** `tests/replay/reference/batch.json.gz`:
- Ereignisse der Engine am Referenzstand `2d6d393d` (4.3.0-c.6.6.292).
- 2.235 Fälle aus 10 Läufen b16–b19: 1.203 Spielerfälle, 1.032 Antwortfälle.

| Merkmal | Fälle |
|---|---:|
| `offer.created` | 100 (davon 20 Gebote) |
| `offer.closed` | 74 |
| `transaction.completed` | 69 |
| `coin.changed` | 72 |
| `object.moved` | 51 |
| `service.granted`/`fulfilled` | 22 |
| Planer-Befehle buy/sell/pay/offer.accept/offer.decline (`cmd.interpreted`) | 133 |
| Zahlungs- und Kaufentscheidungen (`decision.opened`) | 69 |
| `delta.rejected` mit Handelsbezug | 115 |
| **Kernhandelsereignis** (offer/transaction/coin) | **175 (7,8 %)** |
| **irgendein Wirtschaftsbezug** | **355 (15,9 %)** |

Weitere Zahlen [geprüft]:
- Ereignissummen: 126 offer.created, 78 offer.closed, 72 transaction.completed, 75 coin.changed, 88 object.moved, 27 service.granted, 2 service.fulfilled.
- Die `why` der coin.changed sind fast alle Handel: Käufe („bed for the night with supper“), Verkäufe („sold F-Rank …“), Gildengebühr (10×), dazu 3× Beute und 1× Gildenauszahlung.
- Ablehnungen im Batch (462 `delta.rejected`) mit klarem Handelsbezug: offer|offer 22, bid|offer 21, offer|gear_offer 8, offer|guild_canon_price 5, coin.gift|* 23, fact|guild_canon 17 (Gebühren oder Auszahlungen als Fakt), expected|sale_evidence 1. Zusammen **97 (21 %)**. Hinzu kommen Teile von fact|engine_owned_fact (93) und object.move|pc_inventory (17).

**Modern-Korpus** `tests/replay/modern`:
- 298 Fälle, natürliche OpenRouter-Läufe .232–.251.
- Die Referenz `tests/replay/reference/modern.json` speichert nur Hashes. Gezählt sind deshalb die im Originallauf aufgezeichneten Ereignisse (`extra.avereth.events` der Nachricht). 15 Fälle haben keine Aufzeichnung.

| Merkmal | Fälle |
|---|---:|
| offer.created | 16 (4 Gebote) |
| offer.closed | 13 |
| transaction | 18 |
| coin | 19 |
| object.moved | 4 |
| service | 6 |
| Handelsbefehle | 18 |
| Handelsablehnungen | 18 |
| **Kernhandelsereignis** | **35 (11,7 %)** |
| **irgendein Wirtschaftsbezug** | **55 (18,5 %)** |

**Zielkorpus** `tests/corpus/target/cases.json` (Arch-Paket 1): 44 Fälle, davon **18 mit `money`-Kennzeichen** (Münzwörter des alten Systems).

Bezug zur Abnahmelast [geprüft] (`tests/replay/reference/README.md`, Abschnitt „Handel und Atlas · .292“):
- Die letzte Referenzfortschreibung für Handel nahm 38 Batch-Änderungen einzeln ab, darunter „19 Käufe mit Preisbeleg, 17 Angebote mit Kennzeichnung kreativer Waren“.
- Im Modern-Korpus waren es 144 einzeln geprüfte Änderungen.
- Jede Handelsänderung erzeugt also Einzelabnahmen im Replay.

---

## 5. Was in einer Zielarchitektur entfallen könnte (vorläufige Schätzung)

**Annahmen der Zielarchitektur:**
- Angebote entstehen nur in der Engine: Bestand, Preis, Objekt-IDs, Dienste.
- Der Erzähler erzählt nur. Der Extraktor meldet **keine** offer-, bid- oder coin.gift-Deltas und keine Preise.
- Spielerfreitext und UI erzeugen denselben typisierten Befehl auf Angebotszeilen-IDs.
- Jede Geld- und Warenbewegung läuft über **ein** Primitiv `transfer(von, an, gold, objekte, grund)` mit Autorisierungsprüfung. Freie Zahlungen laufen über Planer-Betrag plus Bestätigung.

| Baustein | heute (Zeilen) | entfällt (Schätzung) | Begründung |
|---|---:|---:|---|
| finance_evidence.js | 753 | 546–753 | Erzählerseite vollständig: `commercialAnchor` 102-146, `reportedPrice` 388-428, `openConditionNear` 484-515, `lotDelimitation` 527-534 [Funktionsbereiche geprüft; Zuordnung Erzähler/Spieler nach R1]. Spielerseite 547-753 (`namedRecipient`, `orderPaidNow`, `agreesToAmount`, `payArgument`, `playerPrice`) entfällt, wenn freie Zahlungen über Karte bestätigt werden |
| world.js, Extraktor-Handelspfad (§1.3) | ≈ 926 | 830–880 | ohne Handelsdeltas keine Angebotsprüfung, kein Preisbeleg, keine Verkaufs- oder Quittungskarte und keine Kaufentprellung gegen erzählte Übergaben. Ein kleines Geschenk-Tor (NSC→Alaric) bliebe, neu ≈ 50–100 |
| commands.js, Handelshelfer und Handler pay/buy/sell/offer.accept/offer.decline (§1.3) | ≈ 860 | 575–675 | an ihre Stelle tritt ein Transaktionshandler, neu ≈ 150–250 |
| trade.js, Textabgleich-Funktionen | 1311 | 450–520 | `selectionWhy` 50-101, `acceptanceWhy` 128-169, `wordsChoose`, `namesParty`, `sameGoods`, `leadingCount`, `wantedUnits`, `purchaseLines`, `samePurchaseRequest`, `purchaseDecisionMatches`, `shownFor`, `displayedWare` 515-527, `wareOnSale` 539-557, `paidAgainWhy`, `askedAnew`, `claimAgainWhy`, `claimsGiven` 719-768, `toldHandovers` 775-792, `tradeContradictions` 803-824, `bidAnchor` 27-32, `bidPart` 1272-1308: ≈ 345 Funktionszeilen plus Kommentare. `bookPurchase` 826-944 und `bookSale` 1144-1217 verschmelzen zum Primitiv |
| native_pay.js | 146 | 70–100 | Routen offer, sale und receipt entfallen; free bleibt im Primitiv |
| interpret.js `amountErrors`/`financeHints`/`narrowConsent` und Tabellen 272-453 | ≈ 182 | 120–182 | Zustimmung über Zeilen-ID statt über Wortbeleg |
| planner.js | 25 Code + ≈ 7.800 Zeichen Prompt | 25 Code, ≈ 4–6 k Zeichen | `priceConflictNote` 646-658, Gebots- und Angebotsseiten 487-496, Regel `'8-trade.'` 123 |
| extract.js und deltas.json | ≈ 30 Code + 3.734 Zeichen Deltatypen + 5.797 Zeichen Regeln | weitgehend | Schema 62-78, `totalOnly` 243-255 |
| economy.js Zahlwortleser (`goldEvidence`) | ≈ 126 [Bericht R1] | 0–126 | hängt an ownership.js (Klauselregel) |
| counter.js `replenish` (Nachschub zum Erzählerpreis) | 137-154 | 18–21 | der Rest von counter.js wird **die** Angebotsquelle und bleibt bzw. wächst |
| items.js `priceAudit` 441-448, `creativeGearProfile` 174-188 | ≈ 25 [Bericht R1] | ≈ 25 | – |
| UI: Revisions- und Bindungslogik für Erzählerangebote (trade_input/ui_trade/guild-trade) | – | 50–100 | – |

**Summe (Schätzung):**
- **≈ 2.700–3.400 Zeilen entfallen**, also ≈ 40–50 % der ≈ 7.000 Handelszeilen.
- Dazu kommen ≈ 10–15 k Zeichen Prompt- und Vokabulartext.
- Neu nötig wären ≈ 300–500 Zeilen: Transaktionsprimitiv, Engine-Angebotsaufbau für Dienste, Unterkunft und Mahlzeiten (heute ohne Preistabelle laut R1 §2.1 [Bericht R1]) sowie das Geschenk-Tor.
- Tests: ≈ 350–500 Einzeltests der Kategorie (b) entfallen (§3.4).
- Replay: offer- und bid-Ablehnungen sowie Erzählerpreis-Belege entfallen. Der Korpus müsste einmalig neu abgenommen werden.

**Bleiben müssen:**
- trade.js-Buchungskern: Mengen, Einheiten, Gefährten-Börse, Behandlung.
- counter.js, items.js-Preisformeln, ownership.js, delivery.js, party_rewards.js (Anteile, Lohn).
- Gildengebühr und Auszahlung.
- Die UI-Theke.
- Die Planer-Erkennung von Kauf- und Zahlwunsch im Freitext. Sie schrumpft auf „welche Zeile, wie viel, wem“.

---

## 6. Grenzen

- H1 und H2 sind Heuristiken. Für world.js und commands.js stimmen sie mit der kuratierten Zuordnung auf ±10 % überein. In anderen Mischdateien (context.js, domain.js, party.js, surrender.js) ist der Anteil nicht von Hand geprüft.
- Die Testkategorien beruhen auf Titeln. Die Stichprobe ist klein (n = 40) und nur in zwei Fällen am Testkörper geprüft.
- Die Modern-Ereignisse stammen aus den Originalläufen (.232–.251), nicht aus der heutigen Engine.
- Die Wegfall-Schätzung setzt eine Zielarchitektur voraus, die nicht gebaut und nicht gemessen ist. Insbesondere offen:
  - Wie Erzähler-Freiheiten wie Feilschen, kreative Ware und Dienste ohne Preistabelle abgebildet werden.
  - Wie viel Freitexterkennung (Planer) bleibt.

## 7. Skripte und Rohdaten (alle unter `[Notizen]/`)

**Skripte** (`tools/`):
- `r7_units.mjs`: Einheiten und H1
- `r7_dump.mjs`: Einheitenliste je Datei
- `r7_size.mjs`: Tabelle §1.2
- `r7_prompts.mjs`: §1.4
- `r7_regex.mjs`: §1.5
- `r7_churn.mjs`: §2.2
- `r7_tests.mjs`: §3.1/3.2
- `r7_runeach.sh`: §3.3
- `r7_testcat.mjs`: §3.4
- `r7_corpus.mjs`: §4

**Rohdaten** (`out/`):
- `r7_size.json`, `r7_tests.json`, `r7_testcat.json`
- `r7_tierK.txt`, `r7_tierB.txt`, `r7_tierK_dates.tsv`, `r7_fixpatch_dates.tsv`
- `r7_each.tsv`, `r7_K.xml` (junit Stufe K), `r7_current.json` (Gesamtlauf `current`)
- `r7_trade_subjects.txt`, `r7_labels.txt`

**Testkopie:** `a0copy/avereth-engine` (Kopie von A0, nur für Testläufe).
