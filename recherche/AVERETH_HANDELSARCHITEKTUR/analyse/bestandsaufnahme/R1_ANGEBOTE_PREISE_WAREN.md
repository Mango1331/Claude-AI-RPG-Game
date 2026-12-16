# R1 – Angebote, Preise, Waren (A0 = experiment/211-openrouter-helper-single-runner, 8a840f39, 4.3.0-c.6.6.300)

Alle Pfade sind relativ zu `.300 (8a840f39):avereth-engine/`, wenn nichts anderes dasteht.
Kennzeichnung: **[geprüft]** heißt, ich habe es selbst im Code, in den Daten oder mit einem eigenen Skript nachgesehen. **[Bericht]** heißt, es ist aus einem Bericht übernommen und nicht nachgeprüft. Wertungen stehen ausdrücklich als **Bewertung** da.
Im Repo wurde nichts geändert (`git -C .300 (8a840f39) status --short` ist leer). Eigene Skripte liegen unter `[Notizen]/tools/` (siehe §9).

---

## 1. Quellen von Angeboten und Geboten

Ein Angebot entsteht immer durch das Event `offer.created` (Fold: `src/v4/domain.js:268-270`, klont `d.offer`). [geprüft] Es gibt acht Quellen:

| # | Quelle (Datei:Zeile) | Wer legt Zeilen fest | Wer legt den Preis fest | Bezug Zeile→Objekt |
|---|---|---|---|---|
| 1 | Extractor-`offer` → `world.js offerLines` 5218-5519, Emit 5473-5474 (`offer.t${tag}.${n}`) | Erzähler (Text), vom Extractor als `offer_line` gemeldet (`src/v4/extract.js:75`, Regeln 154-158) | Erzähler, geprüft gegen den Antworttext (`dealTerms` 5573-5604). **Ausnahme:** reguläre F-Ausrüstung (Basis+Qualität) bekommt den Engine-Preis `gearRetailPrice × qty` (5336-5340) | meist keiner: das Objekt entsteht erst beim Kauf. Über `displayedWare` (trade.js:515-527, Aufruf world.js:5470-5472) wird nur bei exakt gleichem Namen ein liegendes oder getragenes Objekt verknüpft |
| 2 | Extractor-`bid` → `world.js bid` 5664-5770, Emit 5743-5745 | Extractor nennt `bid_line {object, qty}`, also Objekt-IDs von Alarics Sachen (`extract.js:158`) | Erzähler (ein Preis für den ganzen Posten über `dealTerms` mit `bidAnchor`/`rateUnits`) | `line.object` = Objekt-ID (direkt) |
| 3 | `guild.js openRegistration` 69-78 | Engine (kanonisch) | Engine: `guild.registration_fee_gold` 20 (`content/rules.json:536`) | – (Dienst) |
| 4 | `guild.js openGuildManuals` 1052-1064 | Engine (Bestand `manuals`, 5 Fibeln) | Engine: `f_balance.guild_manual_gold` 80 (rules.json:239), Fallback 120 | Objekt entsteht beim Kauf |
| 5 | `items.js openEquipmentStock` 647-668 (Aufruf `world.js:3388`, außerdem über counter.js) | Engine: fine/superior/exceptional sword/staff/bow/chainmail; Auslöser sind Orts- und Rollen-Regex | Engine: `gearRetailPrice` | Objekt entsteht beim Kauf |
| 6 | `living.js gateOfferEvents` 790-803 | Engine (Torgebühr des Dungeons) | Engine: `fee_gold` aus der Dungeon-Spec | – |
| 7 | `counter.js counterQuotes` 170-222 (nur Projektion für das HUD) | Engine: Spezialistenbestand, Stadtmeister-E-Stück, Regal mit Tränken, Rückkaufgebot, Nachschub nach 24 h | Engine: retail, `qty×value_gold`, `resale` 114-132, **Nachschub = alter Erzählerpreis** (`replenish` 137-157) | Rückkauf: `object` = Objekt-ID |
| 8 | `commands.js bidOfOffer` 788-801 + `acceptBid`-Pfad 2684-2695 (ein Angebot, das als Kauf gespeichert war, wird beim „sell“ zum Gebot umgedreht) | aus dem gespeicherten Angebot | aus dem gespeicherten Angebot (also vom Erzähler) | Objekt-IDs |

Weitere Punkte [geprüft]:
- Die Zähler-Projektionen (7) werden erst zu einem echten `offer.created`, wenn der Spieler sie im HUD annimmt (`src/trade_input.js tradeDraft` 128-203, `issued` 199-202, dann `commands.js` offer.accept 2604-2614). `trade_input.js` sagt von sich selbst, dass es „owns no stock, prices or transactions“.
- Den Spezialistenbestand projiziert `counterQuotes` nur, wenn es für diesen Verkäufer an diesem Ort noch kein Erzählangebot gibt (`!history.some(o=>!o.stock)`, counter.js:181). Ein Erzählangebot verdrängt also den Engine-Bestand.
- `growth.js trainingOfferWhy` 149-175 prüft nur Trainingszeilen. Den Preis setzt der Erzähler. `forge.js` ist kein Handel. `loot.js` erzeugt Waren ohne Angebot (Stapel-ID `obj.loot.<species>.<material>`, `value_gold = base × factor^rankIndex`, loot.js:47-52, 194-205).

## 2. Preisbildung

### 2.1 Formeln und Tabellen [geprüft]
- **Ausrüstung** (`items.js`):
  - `gearRetailPrice` 423-435: Bei Waffen gilt zuerst der Listenpreis `weapon_prices[rank][quality]` (gear.json:687-691: F fine 140, superior 260, exceptional 480). Für E gilt `(F-Liste ?? f_weapon_values[q]×8) × market_factors.E 2.5` (gear.json:458). Sonst gilt `profile.value_gold ?? valueOf`.
  - `valueOf` 411-420, Ausrüstungszeile 418: `(atk+matk+def+mdef) × gear_gold_per_point 8 (gear.json:651) × gear_quality_factor (nur F-Waffen mit balance 114; gear.json:664-670) × rankFactor² / rankFactor`. Dabei ist `rankFactor = 1+0.75·rankIndex` (items.js:124).
  - Die F-Waffenwerte liefert `f_weapon_values` (gear.json:672-678: crude 6, common 10, fine 14, superior 18, exceptional 22).
  - Ergebnis (Skript `l14_prices.mjs`) für Waffen und Foki F: 48/80/140/260/480. Schild F: 40/56/64/72/88. Schwere Rüstung F: 48/64/72/88/104. Leichte Rüstung F: 32/48/56/72/88. E-Dolch: 120/200/350/650/1200.
- **Verbrauchsgüter:** `valueOf` restore = `amount × restore_gold_per_point × uses × rankFactor` (items.js:417), attack = `power × 0.6 × …` (416).
- **Kanon:** Registrierung 20 (rules.json:536), Handbücher 80 (rules.json:239; `growth.guild_manual_gold` 120 in rules.json:241 wird in `src` nicht gelesen), Torgebühr aus der Dungeon-Spec, Behandlung `treatment_pct` 30 (rules.json:566).
- **Zähler:** Regal = `qty × value_gold` (Kräuter qty 5, sonst 2; counter.js:200-208). Rückkauf = `min(guide, paid_each)`, bei Material ×0.75, sonst `floor(/2)` (counter.js:128-131).
- **Keine Preistabelle** gibt es für Unterkunft, Mahlzeiten, gewöhnliche Waren, Dienste und Training. `items.goods` kennt nur `provisions` (rules.json:719). Auch `src/economy.js` hat keine Preislisten, nur Zahlwort-Parser (`goldEvidence` 134-259).

### 2.2 Wann gilt der Engine-Preis, wann der Erzählerpreis [geprüft]
- **Engine:** Quellen 3–7 oben. Dazu kommen Extractor-Angebote für reguläre F-Ausrüstung: `regular && !higherNamed && !creative && rank F && !revised`. Dann wird `price_gold = gearRetailPrice × qty`, `what = gearOfferName(profile)`, `appearance = l.what`, `engine_price: true` gesetzt (world.js:5336-5340). Die Bindung kommt aus `dealTerms(..., {enginePrice})`, das `verified/engine_price` ohne Textbeleg setzt (5578-5579). Ein abweichender Erzählerpreis führt zu `PRICE CONFIRMED` (5389-5395).
- **Erzähler:** alles andere, nämlich Waren, Dienste, Unterkunft, Mahlzeiten, Training, kreative Ausrüstung (`creativeGearProfile`, items.js:174-188), E+-Ausrüstung, eine „revised“-Gegenofferte für denselben Artikel (5328-5335) und alle Extractor-Gebote. Bindend wird der Preis nur, wenn die Wörter im Antworttext ihn tragen (`priceEvidence`, Fallback D3 `reportedPrice`, world.js:5584-5587). Sonst wird die Zeile verworfen (`unproven` → `PRICE OPEN`, 5347-5355) oder bleibt als Information stehen (`conditional`/`unverified` → `NOT A BINDING OFFER`, 5356-5360). Bei Nicht-F-Ausrüstung ist `priceAudit` (items.js:441-448) nur ein Hinweis.
- **Wiederholung:** Eine bestehende identische Zeile (gleicher Name, gleiche Menge, gleicher gesagter Preis) behält ihren Preis (5318-5319; unverändert wiederholt: `twin`/`unchanged` 5453-5457).

### 2.3 Rolle von finance_evidence (eingefroren seit N9 B, finance_evidence.js:14-19) [geprüft]
- Nur für die Erzählerseite gebraucht (world.js, trade.js): `commercialAnchor` 102-146 (wo im Text der Preis steht, wer spricht), `reportedPrice` 388-428, `openConditionNear` 484-515, `lotDelimitation` 527-538. Dazu kommt `bidAnchor` (trade.js:27-32).
- Gemeinsam mit der Spielerseite genutzt: `priceEvidence` 334-358, `moneyLiteral` 235-311, `findQuote` 51-69. Der Grund: `playerPrice` 742-753 ruft `priceEvidence` auf.
- Nur für die Spielerseite gebraucht: `claimsMoney`, `namedRecipient`, `orderPaidNow`, `agreesToAmount`, `payArgument`, `playerPrice` (547-753). Importiert werden sie von commands.js:35, interpret.js:10 und agency.js:38.

### 2.4 Fall L14 konkret
**Originaldaten [geprüft]:** `main:testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/linn.events.json.gz`, Nachricht 8, Zug 4, Build .298. Der Erzähler schrieb „Hunting Knife — 8 gold“, „River Blade — 14“, „Grinder's Companion — 22“, „Pair of Throwing Slivers — 10“. Daraus entstand `offer.t8.1` (Verkäufer `npc.the_old_smith`):

| Zeile | what (Engine) | appearance (Erzähler) | qty | price_gold | Erzähler | Faktor |
|---|---|---|---|---|---|---|
| l1 | common F-Rank knife | Hunting Knife | 1 | 80 | 8 | 10× |
| l2 | common F-Rank dagger | River Blade | 1 | 80 | 14 | 5,7× |
| l3 | fine F-Rank dagger | Grinder's Companion | 1 | 140 | 22 | 6,4× |
| l4 | crude F-Rank dagger | Pair of Throwing Slivers | 2 | 96 | 10 | 9,6× |

Alle Zeilen haben `terms firm`, `evidence.reason engine_price` und `basis engine`.

**Erklärung [geprüft]:**
- Der Extractor hat Basis und Qualität mitgeliefert. Für solche Namen hätte `standardGearFields` `null` ergeben.
- Deshalb ersetzt world.js:5336-5340 den Erzählerpreis durch `gearRetailPrice × qty`: crude Dolch 6×8×1 = 48, common Messer/Dolch 10×8 = 80, fine = Listenpreis 140.
- **„96 gegenüber Listenpreis 48“ ist kein Rechenfehler.** 96 ist der Preis des Postens: 48 je Stück × qty 2 („Pair“). Kauft man eines davon, kostet es 48 (`linePrice` trade.js:220-227, eigene Reproduktion C: −48 Gold).
- Die Formulierung im Korrekturpatch-Bericht lässt die Menge außer Acht. [Bericht: `recherche/AVERETH_KORREKTURPATCH_300/README.md:174`]

**Ursache [geprüft, Code]:** Beim ersten Gang zum Schmied fehlte dem Erzähler der GEAR MARKET. `settlement.js gearTradeTurn` 166-182 hat in .300 den `venueStep` (177-180) genau dafür bekommen (AP-09). Test `tests/v4/ap09_engine_prices.test.js`: 2/2 grün. Narrator-Prompt und Extractor-Rohdelta sind in den Laufdaten nicht gespeichert. Basis und Qualität des Extractors erschließe ich deshalb aus der Angebotszeile (die Zeile trägt `base`/`quality`).

**Eigene Reproduktion (A0, Mock-Extractor, ohne Modell) [geprüft]:** `tools/l14_offer_repro.mjs` ergibt exakt dieselben vier Zeilen (80/80/140/96, firm, engine_price), dazu viermal `PRICE CONFIRMED`. Eine Gegenprobe „whetstone for 2 gold“ ohne Gear-Profil bleibt beim Erzählerpreis 2 (`reason literal`, firm). Fehlt der Satz in der Prosa, kommt `PRICE OPEN`.

`tools/l14_accept.mjs`:
- (A) „I take the hunting knife for 8 gold“ (`agreed_gold` 8): Ergebnis ist CLARIFY „standing offer is 80 … you named 8“, es wird nichts gebucht.
- (B) Schlichte Annahme mit 50 Gold (Linns Stand laut [Bericht] BEFUNDE.md:60): Ergebnis ist `NOT BOUGHT … 80 gold needed; he has 50 gold, 30 gold short`.
- (C) Ein Stück aus dem 2er-Posten kostet 48.

**Bewertung:** Im Text steht ein Preis, das Buch bucht einen anderen (Faktor 5,7–10). Der Spieler kann also gar nicht kaufen, was ihm für 8 Gold angeboten wurde. Das liegt nicht an der Rechnung. Der Erzähler hat Preise erfunden, und die Engine überschreibt sie hinterher.

## 3. Warenidentität [geprüft]
- `state.objects`: Objekte `{id, name, appearance?, kind, stack, qty, unit, holder {entity|loc}, profile/traits, source {turn, how, from, offer, paid_each, creative?}, laid_by_pc, had_pc, …}`. Fold: `object.created` (domain.js:199-206, ein Duplikat wirft), `object.moved` (207-245, Split erzeugt ein neues Objekt mit qty und `paid_each`), `object.added` (247-258, gleicher Stapel), `object.consumed` (260-266). Daneben gibt es Bogen-Items `item.<template>` über `item.changed` (state.js:356-364; trade.js `tradeObject` 1045-1054).
- IDs:
  - `freeObjectId(state, base)` → `base`, `base_2`, … (items.js:50-54).
  - Kauf: `objectId(line.what)` = `obj.t${msg}.${slug(what)}` (commands.js offer.accept 2705-2716) bzw. `uniqueObjectId` = `obj.t${tag}.${slug(name)}` (world.js:5952-5954).
  - Split: `${id}_${turn}`.
  - Loot-Stapel: `obj.loot.<species>.<material>`.
- **Ein erzählter Artikel wird erst beim Kauf zum Objekt.** `bookPurchase` emittiert `object.created` mit `name = line.what` (bei F-Ausrüstung also „common F-Rank knife“, und `appearance` = Erzählername), Traits aus `itemTraits` mit `line.profile` und `source.how 'bought'` (trade.js:~913-916). Nur ein vorher als Objekt gezeigtes Stück wird bewegt (`object.moved`, ggf. Split).
- **Namen sind die Identität.**
  - `displayedWare` (trade.js:515-527) verknüpft über `normText` des Namens oder der `appearance`.
  - `sameArticle`/`twin` (world.js:5291-5293, 5453-5454) erkennen dieselbe Position, bei Ausrüstung über exakt gleichen Namen, sonst über `sameWant`-Wortgleichheit.
  - `purchaseLines` (trade.js:369-379) ordnet Kaufwünsche über Wörter zu.
  - `headOf` (guild.js:673-677) nimmt das letzte Wort vor einem Relationswort.
  - `keyWords`/`sameWords` (trade.js:606-609) arbeiten mit Wortmengen.
- **Katalog vs. frei benannte Güter:** Katalogisch sind Gear-Basen und -Qualitäten (gear.json, `gear_kinds` mit Wortlisten), Restoratives, Skill-Quellen und `provisions`. Alles andere ist frei benannt (`profile null`). `goodsClass`/`goodsWhy` (items.js:628-637) sind Klassen-Prüfungen.
- Engine-Angebote für Ausrüstung nennen die Ware kanonisch („fine F-Rank dagger“, `gearOfferName` items.js:147). Extractor-Angebote anderer Waren tragen den Erzählernamen.

## 4. Buchungsfunktionen und Invarianten [geprüft]
- **`bookPurchase`** (trade.js:826-944). Prüfreihenfolge:
  1. lebendes Angebot (`offerAvailability` 330-336: offen, firm, gleicher Ort, Verkäufer anwesend);
  2. `pricePositions` = übergebenes Gold;
  3. `tradeTermsWhy` (nur `firm` bindet);
  4. Zustimmung aktuell (ruleset ≥2: `consent.turn === s.turn` und `purchaseDecisionMatches`) und `max_gold`;
  5. Menge ≤ `purchaseQuantityLimit` (438-446);
  6. Ausrüstungsprofil und Slot;
  7. Training (`trainingOfferWhy`);
  8. `paidAgainWhy`/`claimAgainWhy` (Rückfrage);
  9. Münzen ≥ Gold;
  10. Verkäufer trägt das gezeigte Stück nicht;
  11. gezeigtes Objekt noch physisch vorhanden und in ausreichender Menge;
  12. Begleiter-Börse, -Vorlage und -Bestand.

  Emittiert werden, in dieser Reihenfolge:
  1. `transaction.completed {offer, lines, units?, gold, seller}`;
  2. `coin.changed pc` (Absolutwert);
  3. ggf. Verkäufer-Münzen;
  4. Ware: `object.moved` oder `item.changed` oder `object.created`;
  5. Dienste: `service.granted` (Behandlung über `giveTreatment` 983-999);
  6. `closeLines(...,'accepted')` für ausverkaufte Positionen (500-505).
- **`bookSale`** (1144-1217). Prüfungen: Käufer anwesend, lebend, nicht pc; Gold ganzzahlig ≥0 und ≥ Untergrenze; Begleiterbörse; keine doppelte Referenz; jede Einheit gehalten; gültiger Split; mit Angebot zusätzlich offenes, gleiches, firm Gebot und `bidSale(...).gold === gold`. Events: `object.moved`/`item.changed`, `coin.changed` pc + Käufer, `transaction.completed {to:'pc', from, gold, for, at, offer}`, veraltete andere Gebote → `offer.closed expired` (1208-1209).
- **`bidSale`** (1225-1258): Der Postenpreis gilt nur für den ganzen, unberührten Posten. Für Teile gelten nur eigene Zeilenpreise, sonst Fehler. Gehaltene Menge wird geprüft (`stale`).
- **Kern-Arithmetik:** `linePrice` 220-227 (Posten, Vielfache, oder bei Teilbarkeit je Stück, sonst Fehler), `pickLines` 236-256 (zählt wiederholte IDs, `lotLeft`), `pricePositions` 259-277.

## 5. Verhandlung, Gegenangebote, Zustimmungen [geprüft]
- **Annahme:** `acceptanceWhy` (trade.js:128-169) prüft:
  - Konditionen;
  - Adressat-Regex (132);
  - Frage ohne `paid` → `PRICE_QUESTION` (120, 148), dann Bestätigungskarte `questionCard` (commands.js:342-364);
  - Auswahl (`selectionWhy` 50-101: not/without/except, buy/take…);
  - Mengenfrage;
  - Rabattwort-Regex (161-162);
  - `agreed_gold ≠ Summe` → CLARIFY (Planer: `priceConflictNote`, planner.js:647; Planfehler 845-871);
  - `max_gold`/`min_gold`.
- **Gegenangebote:**
  - Seit D2 darf der Verkäufer Preise ändern. Ein neuer Bericht für denselben Artikel schließt die alte Position als `repriced` (world.js:5449-5469).
  - Bei Ausrüstung macht nur ein bezeugter neuer Preis für exakt denselben Artikel am selben Ort `revised` (5328-5335). Der Preis ist dann der des Erzählers, ohne Retail-Korrektur.
  - Gebote: Ein neues Gebot schließt überlappende ältere (5741-5742).
  - Geschützt ist nur die bereits angenommene Kaufentscheidung (Test d2_prices: 2/2 grün).
- **`state.decisions`:**
  - `purchase` (buy: `{what, seller?, at, max_gold, any_price, qty, priced:false, turn, seq}`, commands.js:2484-2538);
  - `sale` (sell: `{object, min_gold, qty, seller}`, 2539-2575);
  - `payment` (Karten mit `route` free/offer/sale/receipt/registration, `native_pay.js`);
  - `registration` (guild.js).
  - Fold: domain.js:466-482 (`decision.closed` prüft einen erwarteten Snapshot).
- **Veraltete Angebote und Zustimmungen:**
  - `offerAvailability`/`offerLocationWhy` (330-346): anderer Ort, Verkäufer abwesend, nicht firm.
  - Kaufzustimmung gilt nur im selben Zug (bookPurchase).
  - Kaufentscheidungen werden nach der Erzählung gebucht (world.js:5475-5518). Ist der Ausrüstungspreis korrigiert und fehlt `max_gold`, ist das Ergebnis `expired` (5496-5500).
  - Veraltetes Gebot → `offer.closed expired` (commands.js:834).
  - Karten verfallen mit der nächsten Handlung oder einem Ortswechsel.

## 6. Sonderfall-Mechanismen (gezählt mit `tools/mechanisms.mjs`)
Spannen ermittelt `tools/spans.mjs`, mit Klammerbilanz ab der Deklaration. Kommentarzeilen innerhalb der Spanne zählen mit, Regex-Konstanten zählen meist als eine Zeile. Feste Spannen in `offerLines`/`commands.js` habe ich an den Rändern geprüft (`--edges`). Kategorien:
- **E** entfällt mit engine-autoritativen Angeboten und Geboten. Diese Mechanismen lesen oder reparieren Erzähler- und Extractor-Handelsdaten.
- **T** teilweise. Sie betreffen erzählte Übergaben und Leistungen (Bett, Mahlzeit, Behandlung, Claims, Geschenk) sowie Namensparser und Ortsrollen. Sie entfallen nur, wenn auch Leistungen und Übergaben von der Engine gebucht werden.
- **B** bleibt. Diese Mechanismen lesen Spieler-Freitext oder Planer-Zustimmung. Sie entfallen erst, wenn Kauf und Verkauf nur noch über HUD oder Karte laufen.

| Kat. | Anzahl | Zeilen |
|---|---|---|
| **E** | **57** | **991** |
| T | 33 | 331 |
| B | 46 | 697 |
| Summe | 136 | 2019 |

Verteilung nach Datei (E/T/B):
- world.js 539/142/0
- finance_evidence.js 233/0/207
- trade.js 90/162/189
- commands.js 43/2/140
- interpret.js 0/0/134
- items.js 43/15/0
- growth.js 27/0/0
- planner.js 0/0/27
- counter.js 0/10/0
- living.js 7/0/0
- extract.js 5/0/0
- settlement.js 4/0/0

**E (Auswahl mit Zeilen):**
- world.js:
  - `bid` 5664-5770 (107), `dealTerms` 5573-5604 (32), `saleCard` 5854-5890 (37), `sale` 5892-5913 (22);
  - `offerLines`-Blöcke: Gate 5228-5240 (13), Arbeit statt Kauf/provider-employee-Regex 5241-5260 (20), Training+Drittauskunft 5261-5275 (15), Richtungsumkehr 5276-5282 (7), OR282-C01 5283-5293 (11), `quoted` 5294-5301 (8), `priced` 5302-5346 (45), PRICE OPEN/NOT BINDING 5347-5360 (14), gearOfferWhy+Retail-Korrektur+priceAudit 5361-5398 (38), PAIR-01 5420-5437 (18) + `boughtNow`/`takesIn` (11), Dienstart-Vererbung 5438-5448 (11), Neubepreisung 5449-5469 (21), displayedWare 5470-5472 (3), Vorab-Kauf nach Erzählung 5475-5518 (44);
  - `chosenSale`/`bidRefused`/`lotOnTable`/`namesGoods` (35), `WHOLE_LOT_SAID` 129, `evidenced` 5142-5156 (15), `priceOpen`/`boughtAfter` (11).
- finance_evidence.js: 85-146 (62), 369-539 (171).
- trade.js: `offerAdvice` 197-218 (22), `paidWorkLine`+DEED/ALARIC_PAID/FOR_SIDE/HIRED 290-307 (13), `displayedWare`/`shownFor`/`sameGear` (23), `tradeTermsWhy`/`termsText` (10), `saleOfferLines` (9), `rateUnits` (7), `bidAnchor` (6).
- items.js: `standardGearFields` (9), `creativeGearProfile` (15), `gearOfferWhy` (11), `priceAudit` (8).
- commands.js: `bidOfOffer` (14), employeeQuote/paidWork 2665-2680 (16), SELLING-Umkehr 2684-2695 (12) + `SELLING`.
- Weitere: living.js `ENTRY`/`entryLine` (7), growth.js `trainingOfferWhy` (27), settlement.js AP-09 `venueStep` 177-180 (4), extract.js Handelsbeleg-Regeln 154-158 (5).

**T:**
- trade.js: `claimsGiven` 719-768 (50), `tradeContradictions` (22), `toldHandovers` (18), `wareOnSale` (19), Bett (`LODGING_WORDS`, `MORE_NIGHTS`, `paidAgainWhy`: 12), Behandlung (`FOLLOW_UP`, `DEFERRED`, `deferredTreatment`, `TREAT_WORDS`, `GOODS_WORDS`, `heldTreatmentFor`: 24), `keyWords`/`sameWords`/`FILLER`, `claimFor`, `claimAgainWhy`, `SERVED`/`servedLine`.
- world.js: `giftFree` 4104-4175 (72), `receiptCard` (12), bought/awaitsPurchase/handedBought 660-685 (26), `settleDeferred` (11), PAID ALREADY 5399-5419 (21).
- items.js: `RANK_RE`/`rankInName`/`qualityOf` (15).
- counter.js: `ROLE_TRADES`/`tradeRole`/`SHOP_NAME` (10).
- commands.js: `ROOM_WORDS`/`ELSEWHERE`.

**B:**
- finance_evidence.js: 547-753 (207).
- interpret.js: `narrowConsent` (83), `amountErrors` (34), `financeHints` (16), `PRICE_FIELDS`.
- trade.js: `selectionWhy` (52), `acceptanceWhy` (42), `bidPart`+3 Regex (40), `purchaseLines`-Familie (36), `wordsChoose`, `namesParty`, `PRICE_QUESTION`, `ANEW`/`askedAnew`.
- commands.js: `tradeTarget` (28), `deskTaker`+Konstanten (29), `consentTarget` (14), `exactPicks` (12), `registrationPaymentWords` (11), Gebühren-Worte (16), `provenNumber`, `unitOnly`, `paymentFor` usw.
- planner.js: 845-871 (27).

**Nicht gezählt (Kern, bleibt):** `linePrice`, `pickLines`, `pricePositions`, `bookPurchase`, `bookSale`, `bidSale`, `purchaseQuantityLimit`, `lotLeft`, `closeLines`, `offerAvailability`, `gearRetailPrice`/`valueOf`, `openEquipmentStock`, die Fold-Cases, Karten (`purchaseCard`, `questionCard`, `paymentProposal`, `native_pay.js`).

**Bewertung:**
- Etwa 1000 Zeilen (E) existieren nur, weil Angebote und Preise aus der Erzählung zurückgelesen werden. Weitere rund 330 (T) hängen an erzählten Übergaben und Leistungen.
- Die B-Gruppe (~700) ist unabhängig davon. Sie verschwindet erst, wenn die Zustimmung strukturiert erfolgt (HUD oder Karte statt Freitext-Planer).
- Hinweis: Mehrere E-Mechanismen tragen Fall-IDs aus Naturtests (PAIR-01, OR282-C01, GELD-03, KR2-04, AP-09). Das zeigt, dass sie nach Einzelfällen nachgerüstet wurden [geprüft an den Kommentaren].

## 7. Zustandsmodell und Events [geprüft]
- **`state.offers[id]`:** `{id, seller, at, status open|accepted|repriced|expired|declined…, canon, stock?, gate?, bid?, price_gold? (Gebot: Posten), terms?, condition?, turn, lines[], settled[]}`.
  Zeile: `{id 'l1'…, what, appearance?, base?, quality?, kind goods|service, service, qty (Posten), price_gold (Postenpreis), said, terms firm|conditional|unverified, condition, evidence {source_reference, ranges, basis, derived_gold, reason}, reported_gold?, profile, equipment, object?, creative?, audit?, anew?, sold, sold_minute}`.
- **`state.decisions[]`:** siehe §5. **`state.services[]`:** gewährte Dienste und Claims, die letzten 10 plus dauerhafte (domain.js:300-312). **`state.credits`:** die letzten 6 Gutschriften an pc (domain.js:497-503). **Gold:** `entities.pc.sheet.gold`, `coin.changed` setzt einen Absolutwert (state.js:371-372).
- **Events und Fold:**
  - `offer.created` (domain.js:268-270);
  - `offer.closed` (271-284: mit `lines` → nach `settled` mit Status und Zug; das Angebot schließt, wenn keine Zeile mehr offen ist);
  - `transaction.completed` (484-505: `line.sold += units`, `sold_minute`; Gutschrift bei `to:'pc'`);
  - `coin.changed`, `object.created/moved/added/consumed`, `item.changed`;
  - `service.granted` (300-312), `service.fulfilled` (285-298);
  - `decision.opened/closed` (466-482).
  - Dazu Notizen (`note amount.corrected`) und `delta.rejected` (Regeln `offer`, `gear_offer`, `gate_fee`, `work_not_purchase`, `training_offer`, `trade_direction`, `engine_booked`).

## 8. Kurzfolgerungen für eine einfachere Architektur (Bewertung, nicht geprüft als Umsetzung)
1. **Preis- und Angebotsquelle umdrehen:** Die Engine erzeugt das Angebot vor der Erzählung, aus Bestand und Preistabelle (wie `openEquipmentStock`/`counterQuotes`). Der Erzähler bekommt es als feste Liste und erzählt nur noch. Damit entfallen `dealTerms`, `bid`, die `offerLines`-Reparaturen und der Erzählerteil von finance_evidence (E ≈ 991 Zeilen).
2. **Voraussetzung:** Preistabellen für Unterkunft, Mahlzeit, Grundwaren, Dienste und Training. Heute fehlen sie (§2.1).
3. **Warenidentität per ID statt per Name:** Angebotszeile = `{sku|object, qty, unit_price}`. `displayedWare` und die Wortgleichheit entfallen. Der Erzählername wird nur Darstellung (`appearance`), wie es bei F-Ausrüstung schon ist.
4. **Gebote ebenfalls aus der Engine** (`resale` existiert bereits). Freie Erzählergebote bleiben dann allenfalls als Information.
5. **Die Zustimmung (B) ist eine eigene Achse.** Mit HUD- oder Kartenpflicht schrumpft sie stark, beim Freitext-Planer bleibt sie.
6. **Alternative zu 1:** Den Erzählerpreis grundsätzlich binden und nur kanonische Güter fixieren. Dann bleibt fast die ganze E-Gruppe bestehen.

## 9. Eigene Hilfsskripte (nur lesend, ohne Netz/Modell)
- `[Notizen]/tools/l14_prices.mjs`: L14-Preise und F/E-Preisschema mit A0-Funktionen.
- `[Notizen]/tools/l14_offer_repro.mjs`: L14-Angebot durch `offerLines` (Mock-Extractor), plus Gegenprobe Wetzstein.
- `[Notizen]/tools/l14_accept.mjs`: Annahme mit 8 Gold, schlichte Annahme mit 50 Gold, Teilkauf aus dem 2er-Posten.
- `[Notizen]/tools/spans.mjs`, `[Notizen]/tools/mechanisms.mjs` (`--list`, `--edges`): Zählung in §6.
- Testläufe [geprüft]:
  - `node --test tests/v4/ap09_engine_prices.test.js tests/v4/d2_prices.test.js` → 4/4;
  - `arch1_offers`, `d3_trade`, `u28_trade_ids`, `user30_ap3_trade`, `arch4_trade` → 49/49.

Aus Berichten übernommen (nicht nachgeprüft): BEFUNDE.md:60 (L14 Klasse 2, Linn 50 Gold, kein Kauf), `recherche/AVERETH_KORREKTURPATCH_300/README.md:174`, `recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/ABSCHLIESSENDE_PROBLEMLISTE.md:267`.
