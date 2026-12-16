# R4 · Handels-UI und Freitext bis zur Buchung (A0 8a840f39, 4.3.0-c.6.6.300)

Pfade relativ zu `avereth-engine/`, sofern nicht anders angegeben. Kennzeichnung:
**[C]** = selbst im Code gelesen · **[E]** = selbst per Experiment/Test ausgeführt (Skripte unter
`[Notizen]/tools/`) · **[B]** = aus Bericht/Original übernommen (Quelle genannt).
Nichts in `.300 (8a840f39)` oder `main` verändert; keine Modellaufrufe (Planner per Stub).

Ausgeführte Tests [E]: `tests/v4/stage_trade_routine.test.js` 21/21, `tests/v4/trade_cart_207.test.js` 4/4,
`tests/v4/trade_hud_207.test.js` 9/9, `tests/ui/u28_trade_qty.test.js` 3/3, `tests/ui/u29_trade_hud.test.js` 2/2,
`tests/ui/stage_iv_counter.test.js` 5/5, `tests/ui/stage_iv_counter_browser.test.js` 1/1 (alle grün).

---

## 0. Landkarte: es gibt drei UI-Oberflächen und einen Freitextweg

| Oberfläche | Code | Datenquelle | Buchungsart |
|---|---|---|---|
| Klassisches HUD, Tab „Handel“ (`#avereth-trade`) | `src/ui_trade.js:53-192`, eingebaut in `src/action_composer.js:233`, Tab in `src/ui/view/hub.js:20` | nur `localOffers` = `s.offers` (`src/trade_input.js:71-73`) | **immer erzählter Zug** (kein `direct` → kein `tradeRoutine`, `src/ui_trade.js:93-98`, `src/action_composer.js:226`) |
| Bühne „✦ Bühne → Handel“, Einzelansicht (`shopPage`) | `src/ui/stage/guild-trade.js:121-191` | `localOffers` | `direct:true` nur wenn `tradeDraft(...).routine` (`guild-trade.js:180`), sonst erzählt |
| Bühne „Am Tresen“ (`mountCounter`, Warenkorb, Anprobe) | `src/ui/stage/counter.js:47-315`, gewählt in `guild-trade.js:257-289` | `counterOffers` = gewöhnliche `s.offers` **plus Engine-Projektionen** `counterQuotes` (`src/trade_input.js:82-86`, `src/v4/counter.js:170-223`) | immer `direct:true` (`counter.js:123`) |
| Freitext | Planner → Handler | Planner-Katalog `OFFERS/BIDS` aus `openOffers(state)` (`src/v4/catalog.js:552`, `src/v4/interpret.js:171-175`) | Planner + Erzähler + Extraktor |

Die Bühne ist opt-in und pro Profil gemerkt (`src/ui/stage/frame.js:316-336`); das klassische HUD bleibt parallel
bestehen [C]. Alle drei UIs senden über **dieselbe** Composer-Funktion `tradeHandlers.submit`
(`src/action_composer.js:204-232`; Bühne reicht sie durch: `frame.js:106-108`) [C].

---

## 1. Kauf über die UI (Bühne, „Am Tresen“)

### 1.1 Klickfolge und Befehle [C]
1. „Handel“ in der Bühnennavigation öffnet das Buch; Partner vorgewählt nach `tradePartnerOrder` (Angebot vor Händler
   vor sonstigen, `trade_input.js:26-36`); Standardansicht „Am Tresen“, wenn `counterOffers` etwas Wählbares hat
   (`guild-trade.js:257-259`).
2. Pro Ware „Einlegen“ / „Alle“ / „+“ (`counter.js:257-274`). Anprobe (`counter.js:179-195`, `counter-fit.js`) ist nur
   Vorschau auf einer Kopie (Test „the copy used by fittings … cannot spend coin“, `tests/v4/stage_trade_routine.test.js:87`).
3. „Kaufen · N Gold“ (`counter.js:115-125`): prüft Revision, rekonstruiert `tradeDraft` auf `trade.live()` und vergleicht
   JSON mit dem angezeigten Entwurf; dann `trade.submit({...result,direct:true})`.

Kein eigener Bestätigungsdialog: der Kaufknopf mit Betrag ist die Bestätigung; Doppelklick wird verworfen (`e.detail>1`).
Minimum: **3 Klicks** für eine Ware (Handel, Einlegen, Kaufen), +1 je weiterer Ware.

`tradeDraft` (`trade_input.js:125-203`) erzeugt die typisierte Auswahl
`{kind:'trade.accept', party, at, offer, rows:[{id,units}], direction, total_gold, terms}` und ein **englisches Label**
(„I buy 1 × fine F-Rank sword from Maren, weaponsmith, merchant for 140 gold in total.“, `trade_input.js:189`).
Mehrere Angebote derselben Person → `basketDraft` (`trade_input.js:92-122`).

Composer (`action_composer.js:214-231`): legt einen Entwurf an mit `selection`, `label`, `expectedText`,
`tradeRoutine:true` (nur wenn `direct` und kein Zusatztext), `mode:'hud_roleplay'`; schreibt **das Label ins ST-Eingabefeld**
und klickt Senden. Beim Senden wird nur noch geprüft, dass der Text exakt dem Label entspricht (`action_composer.js:704`).
Befehlsübersetzung: `tradeCommands` → `{type:'offer.accept', offer, lines}`; `boundTradeCommand` hängt `hudTrade:choice` an
und entfernt `quote` (`trade_input.js:205-215`, `action_input.js:413-421`).

### 1.2 Laufzeit [C][E]
`prepareGenerationAsync` (`src/v4/runtime.js:965-1017`): bei `tradeRoutine===true`, `trade.routine` und
`trade.label === actionInput.text` wird die Auswahl zur `routine` (`runtime.js:968-972`); `hud_roleplay` →
`executeMappedTurn` **ohne Planner** (`runtime.js:1014-1017`). Handler `offer.accept` mit `hudTrade`
(`src/v4/commands.js:2576-2740`, HUD-Zweige 2579-2614 und 2640-2648) → `bookPurchase` (`src/v4/trade.js:826ff`).
Danach `localTradePanel` (`src/v4/counter.js:225-246`): nur bei ruhigem PULSE, genau einer aufgelösten Resolution,
passenden Belegen, keine Forge → Systempanel `[SYSTEM // HANDEL]`, `llm:null` → `action:'panels'`
(`runtime.js:1088-1095`), in `index.js:526-534` wird die Spielernachricht `is_system=true` (aus Prompts verborgen) und das
Panel gepostet.

**Modellaufrufe: 0** (kein Planner, kein Erzähler, kein Extraktor). [E] `r4_paths.mjs`:
„weaponsmith A Bühne → action=panels, LLM-Aufrufe [], 1 transaction.completed, 380→240“; Test
`stage_trade_routine.test.js:42-69` mit `llm:noModel`.

Bei **offenem PULSE** bleibt die Buchung, aber der Zug wird erzählt (Erzähler + Extraktor) [E: Test
`stage_trade_routine.test.js:156-171`, `result.action==='context'`].

### 1.3 Was der Spieler sieht / Nachrichten [C][B]
- Chat: **2 Einträge** — seine (verborgene, aber sichtbare) Nachricht mit dem englischen Label und das Panel
  „[SYSTEM // HANDEL] / Gekauft · 1 × … / −140 Gold · Beutel 240 Gold“ (+ „Unterkunft bezahlt · Rast separat“ usw.).
- Bühne: Buch öffnet sich am selben Stand erneut (`frame.js:274-281`), Beleg-Einblendung „Gekauft −N Gold“ mit
  Münzanimation 2,4 s (`counter.js:297-314`).
- [B] Realbeleg `testrun_10b/openrouter-20261216-ui-naturtest`: Ivo-Chat #215/#216
  („I buy 3 × three hardtack parcels, sealed in oil-paper, ties thrown in from Shopkeeper for 3 gold in total.“ +
  HANDEL-Panel), Linn #31/#32 (Verkauf, +7 Gold). Selbst im gz-Chat nachgesehen (`tools/chatpeek.py`).

### 1.4 Klassisches HUD (zum Vergleich) [C][E]
Tab „Handel“ → Partner/Angebot vorgewählt (neuestes wählbares, `ui_trade.js:141-157`) → „Hinzufügen“/Menge →
„Kaufen · N gold“. Weil `ui_trade.js` kein `direct` setzt, ist es **immer ein erzählter Zug** (Buchung vor der Erzählung,
dann Erzähler + Extraktor). [E] `r4_paths.mjs`: „weaponsmith B klassisches HUD → action=context, Buchung 380→240“.
Ein projiziertes Tresenangebot ohne `tradeRoutine` wird verweigert: „Bitte Waren und Preis am Tresen erneut bestätigen.“
(`runtime.js:972-975`; [E] alchemist B).

---

## 2. Derselbe Kauf per Freitext; gemeinsame und getrennte Mechanik

### 2.1 Ablauf [C][E]
Spielertext → `plannedTurn` (Planner-LLM, ggf. `plan_repair`) → Befehle `offer.accept`/`buy`/`sell` mit `quote`,
`party_words`, `agreed_gold`, `price_evidence` → derselbe Handler → Erzähler → Extraktor.
- [E] `r4_paths.mjs` C: „I buy the fine sword.“ mit Planner-Stub `offer.accept l1` → 1 Planner-Aufruf, gebucht, dann
  `context` (Erzähler + Extraktor folgen) ⇒ **3 Modellaufrufe, 2 Nachrichten**.
- [E] C2: „I buy a sword.“ (Planner: `buy` ohne Angebots-ID, drei Schwerter offen) → `[SYSTEM // CLARIFY] several sellers
  or offers match; select the seller and offer before buying.` — nichts gebucht, Spieler muss neu formulieren.
- [E] C3 Alchemist: „I buy a healing potion.“ → „WANTS — Healing Potion; no price is known.“ Die Theke hätte sofort
  24 g verkauft; Freitext braucht einen zweiten Zug (Erzähler nennt *seinen* Preis, Extraktor legt Angebot an, Spieler
  stimmt zu) ⇒ ≥ 4 Nachrichten, ≥ 6 Modellaufrufe.
- [E][B] Test `tests/v4/trade_hud_207.test.js:65-99`: dieselbe Annahme per Freitext brauchte `['plan','plan_repair']`
  (2 Planner-Aufrufe), per HUD keinen; die Geld-/Besitzereignisse sind identisch.

### 2.2 Wo beide dieselbe Mechanik nutzen [C]
- Gleicher Handler `offer.accept`, gleiche Buchungsgrenze `bookPurchase` (`trade.js:826-886`: Verfügbarkeit,
  `pricePositions`, `tradeTermsWhy`, Vorrat `purchaseQuantityLimit`, Doppelzahlung `paidAgainWhy/claimAgainWhy`, Münzen),
  `acceptBid`/`bidSale` beim Verkauf.
- Gleiche Angebotsdaten `s.offers` (außer den Tresen-Projektionen, s. §4).

### 2.3 Wo sie divergieren [C]
| Aspekt | UI | Freitext |
|---|---|---|
| Übersetzung | `tradeDraft` deterministisch, Zeilen-ID + Stückzahl | Planner-LLM + Planner-Validierung (`planner.js:843-870`) + Reparatur |
| Zuordnung Angebot | explizite Angebots-ID | `consentTarget` (`commands.js:216-239`), `tradeTarget` (`commands.js:176-214`), nur `!c.hudTrade` (`commands.js:2616-2624`) |
| Mengen/Preis | `pricePositions(o, hudTrade.rows)` (`commands.js:2705`) | `pickLines(o, lines, qty)`; Klärung bei Mehrdeutigkeit |
| Wortprüfungen | entfallen (kein `quote`) | `acceptanceWhy` (Frage-Regex, Rabattwörter, `party_words`; `trade.js:128-170`), `wordsChoose` (`trade.js:109-118`, nur `!hudTrade`, `commands.js:2701`), `unitOnly`, `SELLING/BUYING`-Regex (`commands.js:720-722, 2684`), `employeeQuote`, `ambiguousWork` (`commands.js:2665-2679`) |
| Eigene Zusatzprüfungen | Revision/JSON-Vergleich in UI (`counter.js:117-120`, `guild-trade.js:173-178`), Composer (`action_composer.js:214-222, 704`), `validateActionSelection` kanonischer Vergleich (`action_input.js:413-421`), Laufzeit-Labelvergleich (`runtime.js:968-985`), Handler-Neuberechnung (`commands.js:2640-2648`) | Planner-Schema/Belegprüfung, `price_evidence` |
| Ergebnistext | deutsches Panel `[SYSTEM // HANDEL]` | Erzählerprosa + ggf. englische Systemzeilen (`NOT BOUGHT —`, `CLARIFY —`, `PRICE CONFIRMED —`, Karten) |
| Nachfassen | — | Zahlungskarten (5 Erzeuger: `paymentProposal`, `purchaseCard`, `questionCard`, `registrationCard` in `commands.js:245-390`; `saleCard`, Quittungskarte in `world.js:4179-4190, 5850-5887`) → `#pay <id>` (`src/v4/native_pay.js:46-132`) |

Querwirkungen [C][E]:
- Eine offene Kauf-/Verkaufsentscheidung (`decision.kind purchase|sale`, z. B. aus Freitext „I want to buy …“ ohne Preis
  oder aus UI-„Gebot erfragen“) schaltet den gesamten Tresen für alle Händler am Ort ab: `available()` verlangt
  `!s.decisions.some(d => d.kind==='purchase'||d.kind==='sale'||d.party===party)` (`v4/counter.js:69-74`).
  [E] `r4_decision.mjs`: ohne Entscheidung 1 Tresenangebot, mit `purchase` bzw. `sale` 0. Lebensdauer dieser
  Entscheidungen nicht vollständig verfolgt (Schließen u. a. bei Ortswechsel `arrival.js:124-133`, `world.js:3193-3196`).
- Ein HUD-Handel mit Zusatztext ohne Häkchen „Zusatztext ist nur Rollenspiel“ wird schon im Composer abgelehnt
  (`action_composer.js:219-222`), in der Laufzeit nochmals (`runtime.js:982-985`); weiteres Geschäft im Begleittext wird
  im Planner-Bindungsweg abgewiesen („je Eingabe gilt ein Handel“, `action_input.js:869-875`). Kombinierte Handlungen
  (kaufen + gehen) gehen also nur per reinem Freitext oder in zwei Zügen.
- Nach einem **stillen** Tresenkauf kennt der Erzähler das Geschäft nicht aus dem Verlauf (Nachricht ist `is_system`).
  Seit .300 überbrückt `bookedSince` mit einer Zeile „BOOKED SINCE THE LAST REPLY …“ (`src/host.js:353-392, 407`;
  Test `tests/v4/ap04_booked_since.test.js`). [B] Ursache war Linn L61/L68 (BEFUNDE B03: Clerk bot verkaufte Ware erneut an
  und legte sie zurück). → ein Sonderkanal, der nur wegen der Zwei-Wege-Architektur nötig ist.
- `action_text.js:94-115` enthält natürliche Sätze für Handel („I'd take … for N gold in all.“), aber der Composer füllt
  das Feld immer mit dem Label (`action_composer.js:223-230`); `naturalText` greift nur bei leerem Feld
  (`action_composer.js:735, 823`). Für Handel ist der Zweig damit im Composer-Weg praktisch unerreichbar (Schluss aus
  dem Code). [B] Bestätigt durch Linn #29: „I ask Clerk for a bid on … The goods stay mine until I accept.“ als
  Spielernachricht.

---

## 3. Verkauf, Gebot, Teilstapel, mehrere Händler, Dienste

**Verkauf [C][B]:** Tresen-Seite „Verkaufen“ zeigt Ankaufgebote: vorhandene gewöhnliche Gebote oder projizierte
Engine-Gebote `counterQuotes` (½ Richtwert abgerundet, Monsterteile ¾ gerundet, `v4/counter.js:114-133, 210-221`).
Dann direkt, 0 Modellaufrufe. Ohne passendes Gebot: „Eigene Waren → Gebot erfragen“ (`guild-trade.js:96-102, 157`)
= `trade.ask` mit Zeilen → `sell`-Befehl mit `inquiry:true` (`trade_input.js:207, 214`) → erzählter Zug
(Erzähler + Extraktor, kein Planner) → Extraktor legt Gebot an (`world.js:5744`) → zweiter Zug „Verkaufen · N Gold“.
[B] Linn: #29 Anfrage (erzählt) → #31/#32 Verkauf (Panel) = 4 Nachrichten, 2 Modellaufrufe.

**Gebot/Verhandeln [C]:** „Verhandeln“ nur in der Einzelansicht realer Angebote (`guild-trade.js:183-186`):
`trade.ask` mit Angebot → Label „I ask X for better terms on … I have not accepted the deal.“ (`trade_input.js:153`)
→ erzählter Zug; neuer Preis kommt über den Extraktor (Neubepreisung schließt die alte Zeile, `world.js:5449-5469`).
Am Tresen gibt es nur „Gespräch“, das einen englischen Freitextentwurf ins Feld legt (`counter.js:94-97`).
Paketgebote ohne Einzelpreise sind `lot` (`trade_input.js:50-54`) und erscheinen nicht am Tresen (dort nur `rows`,
`counter.js:51-52`), nur in der Einzelansicht als Ganzes.

**Teilstapel [C]:** Bei bepreisten Gebotszeilen `max = min(line.qty, heldUnits)` (`trade_input.js:53`), Stückpreis
`price_gold/qty` (`counter.js:52`); nicht teilbare Preise sind nicht „ordinary“ (`v4/counter.js:80-81`) bzw. nur in ganzen
Losen wählbar (`ui_trade.js:131`). [E] Test „120 fangs and part of a second stack in a single bid“ grün.

**Mehrere Händler [C]:** Warenkorb nur **eine Person und eine Richtung** (`basketDraft`, `trade_input.js:92-117`; Kauf
und Verkauf getrennt). Der Korb wird unter einer Signatur mit `party` gemerkt (`counter.js:74-84, 141-143`); Partnerwechsel
verwirft ihn. Je Händler ein eigener Zug.

**Dienste [C]:** Unterkunft, Mahlzeit, Unterricht, Sofortbehandlung sind Tresenposten mit Menge 1, wenn
`routineService` passt (`v4/counter.js:85-91`; Unterricht nur bei geeignetem Lehrer, Heilung nur verletzt/anwesend).
Die Engine erzeugt **keine** Dienstangebote selbst: sie entstehen nur aus Erzählung + Extraktion. Bezahlen löst die
Folgehandlung nicht aus („Unterkunft bezahlen · Rast separat“, „Unterricht bezahlen · Lernen separat“,
`counter.js:200-204`; Panelnotizen `v4/counter.js:240-243`). Zimmer = Gespräch (erzählt) + Tresenkauf (still) +
„Rasten“ (eigener Zug). Andere Dienste (`service:'other'`, z. B. Überfahrt) sind nicht routine → erzählter Zug.

---

## 4. Woher kommen Angebote und Preise der UI? Was, wenn der Erzähler anders bepreist?

**Quellen [C]:**
1. `s.offers` aus der Extraktion der Erzählung (`world.js:5300-5474`), mit Preisbeleg (`priceEvidence`, `dealTerms`);
   reguläre F-Ausrüstung bekommt **immer** den Engine-Listenpreis (`world.js:5336-5340`) und eine Systemzeile
   „PRICE CONFIRMED — … The engine price is binding“ (`world.js:5389-5395`).
2. Engine-Bestand in `s.offers`: Spezialisten-Tagesware `openEquipmentStock` (`items.js:647-668`, am Turnende
   `world.js:3388`), Gildengebühr, Handbücher, Dungeontor.
3. **Nur UI-Projektion** `counterQuotes` (`v4/counter.js:170-223`): Trankregal (5 Stück zu `value_gold`), Ankaufgebote,
   Nachschub nach 1440 min, „special“-Stück eines Stadtmeisters. Werden erst beim Kauf zu echten Angeboten
   (`commands.js:2604-2614`, `trade_input.js:199-202`).

**Sichtbarkeit [C][E]:** Planner-Katalog (`catalog.js:552`) und Erzählerblock „TRADE HERE NOW“ (`context.js:977-1010,
1296-1299`) lesen nur `s.offers`. [E] `r4_sources.mjs`: Alchemist — `s.offers` leer, Planner-Katalog leer, Tresen zeigt
„Healing Potion x5 = 120g“ (24 g/Stück). Weaponsmith — die drei F-Schwerter (140/260/480 g) stehen in allen drei.

**Abweichender Erzählerpreis [E][B]:**
- `r4_sources2.mjs`: erzählt der Alchemist „Healing Potion 8 g“ (oder 60 g), verschwindet das Regal zu 24 g vollständig
  (Regal nur bei `!history.length`, `v4/counter.js:201`), der Tresen verkauft jetzt still zum Erzählerpreis 8 g bzw. 60 g
  (`routine=true`). Zwei Preisquellen für dieselbe Ware, abhängig davon, ob vorher gesprochen wurde.
- F-Ausrüstung umgekehrt: Erzählerpreis wird überschrieben. [B] BEFUNDE.md L14 (naturtest 16.12.):
  „Hunting Knife — 8 gold“ erzählt, Angebot 80 g (engine_price); River Blade 14 vs. 80. .300 AP-09 erweitert dafür
  die Wortregel, wann der Erzähler die Marktregeln bekommt (`settlement.js:177-181`, `venueRe` auf `quote`).
- Warenidentität: Artikelname ist Extraktorprosa. [B] Ivo I337 (BEFUNDE B07): „3 × three hardtack parcels, sealed in
  oil-paper, ties thrown in“ gekauft, zählte nicht für SUPPLY „rations“. .300 AP-02 ergänzt Warenklassen und einen Hinweis
  `supplyFit` in `offerCard` (`items.js:242-254`); `offerCard` wird nur im klassischen Panel und der Einzelansicht
  genutzt, **nicht** am Tresen (`counter.js:1-9` importiert es nicht) [C].
- Kanon-Spannung [B/C]: `02_DESIGN_KANON.md` §Freie Zahlungen: „Ein Engine-Shop ist ein separat zu entscheidender
  Alternativentwurf, kein Teil des geltenden Handelsdesigns“ (HANDEL-01 „nicht umgesetzt“), zugleich §Bühnenhandel
  (ENT-486) mit projiziertem Regal/Ankauf — faktisch ein Teil-Engine-Shop, nur in der UI sichtbar.

---

## 5. Bewertung

**Komfort / Aufwand (ruhiger PULSE)** [C][E][B]
| Vorgang | Klicks | Nachrichten | Modellaufrufe |
|---|---|---|---|
| Bühne, Tresenkauf 1 Ware | 3 | 2 (Label + Panel) | 0 |
| Bühne, Korb n Waren eines Händlers | 2+n | 2 | 0 |
| Klassisches HUD, Kauf | ~3 | 2 (Label + Erzählung) | 2 (Erzähler, Extraktor) |
| UI-Verkauf ohne Engine-Gebot | ~3 + ~2 | 4 | 2 |
| Zimmer (Gespräch + Kauf + Rast) | — | 6 | ≥ 3 (+ Rast) |
| Freitext, Angebot liegt vor, eindeutig | 0 (Tippen) | 2 | 3 (Planner, Erzähler, Extraktor), ggf. + plan_repair |
| Freitext ohne Angebot / mehrdeutig | 0 | ≥ 4 oder CLARIFY | ≥ 6 |
| Zahlungskarte bestätigen | 2–3 | +2 (`#pay` + Panel) | 0 |

**Stellen mit technischer Formulierung für den Spieler** [C][B]
- Die Spielernachricht ist immer das englische Label mit „×“, Rolle und „in total“ („… from Maren, weaponsmith, merchant for
  140 gold in total.“), auch Maschinenkontext („The goods stay mine until I accept.“).
- Begleitrede nur mit Häkchen „Zusatztext ist nur Rollenspiel“; sonst Ablehnung „Bedingungen als freien Text vorbereiten.
  Für einen festen Abschluss den Zusatz als Begleitrede bestätigen.“ — Textänderung nach Auswahl: „Handelstext geändert.
  Bitte Auswahl entfernen und neu bestätigen.“
- Karten: `#pay <id>` (in UI-Knöpfen verborgen, aber als Nachricht sichtbar); englische Kartenzeilen
  „… To sell exactly this, send on its own: #pay dec.…“ (`world.js:4190, 5887`).
- Freitext muss Positionen, Endsumme mit Münzwort, keine Frageform, Kauf- statt Verkaufsverben treffen
  (`acceptanceWhy`, `wordsChoose`, `SELLING/BUYING`), sonst CLARIFY/Karte.
- Gemischte Sprachen: deutsche UI/Panels, englische Engine-Zeilen (`NOT BOUGHT —`, `[SYSTEM // CLARIFY]`).

**Strukturbefunde (für die Architekturdiskussion)**
1. Die UI ist der zuverlässigste Buchungsweg (typisierte ID+Menge, keine Wortprüfungen, 0 Modellaufrufe) — sie
   hängt aber für Dienste und die meisten Waren an Erzählung + Extraktion als Angebotsquelle.
2. Drei Preis-/Bestandsquellen (Extraktion, Engine-`s.offers`, UI-Projektion) mit unterschiedlicher Sichtbarkeit für
   Planner/Erzähler/Spieler → Preisdivergenz in beide Richtungen.
3. Zwei UI-Handelsoberflächen mit verschiedenem Buchungsverhalten (klassisch immer erzählt; Bühne still).
4. Mehrere Reparatur-/Brückenmechanismen existieren nur wegen der Zweigleisigkeit: `bookedSince`, Labelgleichheit
   `tradeRoutine`, `available()`-Sperre, Karten-Verfall, „Am Tresen erneut bestätigen“.
5. Der Freitextweg trägt die Last der Wortheuristiken; der HUD-Weg umgeht sie per `!c.hudTrade` — gemeinsamer Kern ist
   nur `bookPurchase/acceptBid`.
