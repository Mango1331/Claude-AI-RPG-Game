# R3 – LLM-Rollen im Handel: Zuständigkeiten, Kontext-/Tokenbedarf, Modellaufrufe

Stand: 2026-12-16. Produktcode A0 = `.300 (8a840f39)` (Branch experiment/211-openrouter-helper-single-runner, Commit 8a840f39, 4.3.0-c.6.6.300).
Alle Pfad:Zeile-Angaben beziehen sich auf `avereth-engine/`, sofern nichts anderes dasteht.

Kurzformen:
- runtime.js, commands.js, world.js, planner.js, interpret.js, extract.js, counter.js, items.js, catalog.js, native_pay.js, narrator_recovery.js liegen unter `src/v4/`.
- context.js, context_sources.js, host.js, display.js, trade_input.js liegen unter `src/`.
- index.js liegt im Wurzelverzeichnis.
- „Vertrag Z.“ meint `content/narrator/Avereth_Narrator_Contract_v4.txt`. Es wurde nichts verändert, nichts committet, und es gab keine Modellaufrufe.

Kennzeichnung der Herkunft:
- **[C]**: selbst im Code von A0 geprüft.
- **[A]**: selbst in den II-B-Originalen geprüft (Aufzeichnungen und Auswertungsdateien unter `main:testrun_10b/openrouter-20261216-ui-naturtest/`). Die Aufzeichnung stammt von Produkt .298 (8ba56b4e), nicht von A0.
- **[B]**: aus Bericht oder Archivzusammenfassung übernommen (README, KOSTEN.json) und nicht weiter nachgerechnet.
- **Einschätzung**: eigene Bewertung, kein Befund.

---

## 0. Methode und Hilfsskripte

Alle Skripte liegen unter `[Notizen]/tools/`, die Ausgaben unter `…/trade/out/`.

| Skript | Zweck | Ausgabe |
|---|---|---|
| `r3_static.mjs` | Baut die echten Systemprompts mit den A0-Funktionen:<br>• `plannerSystem(vocab,{fight:false,privateQuests:false,ruleset:2,fieldWork:false})` und die Kampfvariante<br>• `extractorSystem(worldVocab(content.deltaVocab,{meta:{private_quests:false},quests:{}}))`<br>• den Narrator-Vertrag `content/narrator/Avereth_Narrator_Contract_v4.txt`<br>Es teilt jede Zeile über Präfixtabellen einer Klasse zu: **T** = Handel, Preis, Zahlung; **H** = Übergabe, Geschenk; **M** = gemischt; **O** = sonstiges. Antwortzeilen mit „→“ in Beispielen erben die Klasse der vorausgehenden MESSAGE. Zusätzlich misst es die bedingten Engine-Blocktexte (GEAR MARKET, PRICES, PENDING TRADE …). | `out/r3_static.json`, `out/static/*.classified.txt` |
| `r3_peek.mjs`, `r3_dump.mjs` | Lesen die aufgezeichneten Requests der II-B-Kampagnen über A0 `tools/st_live/live/campaign_trace.mjs` `read()` und schreiben pro Schritt jeden Modellaufruf (Messages + Antwort) als Text. | `…/trade/prompts/<who>.s<step>.<i>.<role>.txt` |
| `r3_dynamic.py` | Misst in den Dumps die dynamischen Handelszeilen: im User-Prompt von Planner und Extractor sowie im Narrator-Engine-Block ab `[AVERETH ENGINE`. Gezählt werden Zeilen, die mit OFFERS, BIDS, OPEN DECISIONS, PAID HERE, RECENT COIN, TRADE HERE NOW, RECORDED GOODS, PRICES, PENDING TRADE … beginnen, und Aktionszeilen mit ACCEPTS, BUYS, WANTS, SELLS, NOT PAID. GEAR MARKET wird getrennt ausgewiesen. | `out/r3_dynamic.txt`, `out/r3_dynamic.json` |
| `r3_iib_calls.py` | Zählt Aufrufe und Tokens pro Spielereingabe aus `auswertung/{ivo,mara,linn}.inputs.json` (`phys` = Provider-Aufrufe der Eingabe) und teilt die Eingaben in Klassen: UI-Buchung, UI-Anfrage, Gilden-Geld, Text-Handel (von Hand geprüfte Liste), Text mit Geldwort, sonstiger Text, sonstiges HUD. | `out/r3_iib_calls.txt` |

Tokens werden als Zeichen/4 geschätzt.
- **Gegenprobe [A]:** ivo s334 Planner, System 52.533 + User 10.353 Zeichen = 62.886/4 = 15.722, beobachtet 15.987 Input-Tokens (−1,7 %). Für diese Prompts trägt die Faustregel.
- **Statische Prompts .298 → .300 [A]+[C]:** Der Planner-Systemprompt in A0 ist 52.034 Zeichen lang, aufgezeichnet waren 52.533. Die einzige Differenz ist der bedingte Magier-Anhang „Combat options“ in `plannerRequest` (src/v4/planner.js ~558). Der Extractor-Systemprompt ist zeichengleich (38.199). Die II-B-Aufzeichnungen sind deshalb für A0 repräsentativ.

---

## 1. Wer entscheidet was im Handel? [C], soweit nicht anders markiert

Pipeline nach `prepareGenerationAsync` (src/v4/runtime.js:909–1103):
- HUD-Rollenspiel: Planner wird übersprungen (runtime.js:1014–1017).
- Pfad C: `plannedTurn` → `planMessage` (runtime.js:1018–1021, 230–329).
- `executeMappedTurn` mit den Handlern aus commands.js.
- Narrator (Host/ST).
- `runExtraction` (runtime.js:1339–1410).
- Weltabgleich in world.js.

| Entscheidung | Planner (LLM) | Engine vor der Erzählung (commands.js, counter.js) | Narrator (LLM) | Extractor (LLM) | Engine nach der Erzählung (world.js) | UI/Host |
|---|---|---|---|---|---|---|
| **Absicht** (kaufen, verkaufen, zahlen, schenken) | Wählt buy / sell / offer.accept / pay / give.<br>Regeln: MECH_RULES 8 und 8-trade (planner.js:123–124), HANDOVER_RULES (planner.js:194–219), ORDER_RULES (planner.js:224–234). | Regex-Nachkorrektur im Planner-Validator: PURPOSE_ONLY, HANDING, SHOWING, PARTING, TRADER, `traderHere` (planner.js:244–258) entfernen Agency (~274–290). | Darf keine Absicht für Alaric schreiben, auch kein Feilschen (Vertrag Z. 25). | – | – | `tradeDraft`/`basketDraft` frieren die Absicht samt Ware, Menge und Preis ein (src/trade_input.js ~92–200).<br>Bei trade.* ersetzt der Host das Planner-Kommando durch sein eigenes (runtime.js:497–510: „The planner only anchors the selection …“). |
| **Ware** | Wählt IDs aus dem CATALOG (OFFERS mit line_id, OBJECTS, BIDS; interpret.js `catalogText` ~145–205). | `buy` sucht ein passendes offenes Angebot (commands.js:2484–2538). Die Engine erzeugt Thekenangebote (counter.js `counterQuotes` 165–222). | Erfindet Sortiment und Warennamen frei, wo die Engine kein Angebot hat. | Überträgt Namen, base und quality in `offer`-Zeilen (OFFER_LINE mit 15 Feldern, extract.js:75). | Ordnet über `sameArticle`/`sameWant` und Gear-Profil zu (world.js ~5280–5480). | Live-IDs aus `offerRows`/`counterOffers` (trade_input.js). |
| **Menge** | qty im Kommando. | Lose und Einheiten bei der Buchung. | Nennt Mengen in der Prosa („three parcels“, „the pair“). | qty pro Zeile. | `unitsText`, Splits (world.js:5909). | Mengenwahl im Warenkorb. |
| **Preis** | Kein Preis, nur Spielergrenzen: `max_gold`/`min_gold`/`agreed_gold` (PRICE_FIELDS, interpret.js).<br>Belegpflicht über `amountErrors` → `payArgument`/`playerPrice` (interpret.js ~250–300). | Kanon: Gilde 80 Gold pro Manual, Registrierung 20.<br>Thekenpreise: Regal = value_gold × qty; Ankauf 75 % für Material, 50 % sonst (counter.js:114–134, 205–215); Spezialisten-Gear zu `gearRetailPrice` (items.js:423–435). | **Setzt alle übrigen Preise** (Ladenliste, Gebot, Dienstleistung). | Überträgt `price_gold` mit `said`- und `pricing`-Belegen (FORMAT_RULES, extract.js:149–159). | Prüft, ob die Preiswörter in der Prosa stehen (Ablehnung „a price the reply does not name“, world.js:5350).<br>**Überschreibt F-Gear-Preise mit dem Listenpreis** und meldet „PRICE CONFIRMED“ (world.js:5384–5395).<br>Bei Geschenken korrigiert sie den Betrag aus dem Zitat (`amount.corrected`, world.js:4169). | Zeigt den gespeicherten Engine-Preis („Kaufen · 3 Gold“). |
| **Zustimmung** | offer.accept nur mit `price_evidence` aus den Spielerworten.<br>Validator: `acceptanceWhy`, `tradeTermsWhy`, `priceConflictNote` (planner.js:845–870, 646–658).<br>Danach `narrowConsent` (runtime.js:282, 301, 319); bei Konflikt ein deterministisches clarify (runtime.js:327). | Freie Zahlung → immer eine Zahlungskarte „NOT PAID“, gültig erst mit `#pay <id>` (commands.js:245–289, Text Z. 287). Kauf ohne Preis → pending; mit belegter Grenze → conditional (commands.js:2530, 2572). | Verbot: „PENDING TRADE IS A HARD STOP …“ (context.js:529); TRADE-Absatz im Vertrag (Z. 136). | Meldet `answer`-Zeilen (sold, price_gold) für die Schritte buy, pay, sell (EXPECTED_SHAPES, extract.js:104–112). | Bucht conditional-Entscheidungen, wenn der genannte Preis innerhalb der Grenze liegt (world.js:5183, 5507, 5760, 5909). | UI-Klick = Zustimmung (trade.accept nur im Modus hud_roleplay, runtime.js:982).<br>`#pay` = Zustimmung zur Karte (native_pay.js). |
| **Buchung** | – | Vor der Erzählung: offer.accept → `bookPurchase` (commands.js:2710), Verkauf auf ein Gebot → `bookSale` (commands.js:838).<br>Routine-Theke → `localTradePanel` ohne LLM (counter.js:225–247, runtime.js:630). | Darf nicht buchen; schildert nur gebuchte Zeilen (z. B. „1. ACCEPTS the offer — … 80 gold“). | Liefert nur das Material. | Nach der Erzählung: `bookPurchase` (5183, 5507), `bookSale` (5760, 5909), Geschenk-Gutschrift (4173–4174 über `giftFree`, 2904–2910). | `#pay` bucht nativ (native_pay.js:92, 110, 121) ohne Modell und ohne Erzählzug. |
| **Schilderung** | – | Bei Routine-Handel: Systempanel `[SYSTEM // HANDEL]` statt Erzählung. | Ja. | – | Systemzeilen wie „PRICE CONFIRMED“ gehen an die Anzeige (world.js:5394 → runtime.js:1483 → display.js:325). | Der nächste Erzählzug bekommt „BOOKED SINCE THE LAST REPLY“ (host.js:377–392). |

### Doppelzuständigkeiten [C], Belege [A] wo angegeben

- **D1 Preis – drei Autoritäten.** Engine (Kanon, `counterQuotes`, `gearRetailPrice`), Narrator (freie Preise) und Extractor+world.js (Übertragung, Prüfung, Override) bestimmen den Preis gemeinsam. Ob die Engine einen Preis hat, entscheidet sich nach der Erzählung; der Narrator sieht ihn oft nicht vorher.
  - Beleg [A] linn s14: Der Narrator nennt „Hunting Knife — 8 gold, River Blade — 14, Grinder's Companion — 22, Throwing Slivers — 10“. Gespeichert wurden 80 / 80 / 140 / 96 Gold mit `evidence.reason: engine_price` (linn.events, offer.t8.1).
  - Im Narrator-Engine-Block dieses Zugs fehlte GEAR MARKET mit den F-Listenpreisen (r3_dynamic: gear 0). Die Prosa und die Systemzeile „PRICE CONFIRMED“ widersprechen sich um den Faktor 4–10.
- **D2 Buchung – drei Orte.** Vor der Erzählung (commands.js:838, 2710), nach der Erzählung in world.js (5183, 5507, 5760, 5909, 4173) und nativ (`#pay`, native_pay.js). Dazu kommt die Routine-Theke (counter.js:225–247). Wann und von wem gebucht wird, hängt vom Pfad ab, nicht vom Geschäft.
- **D3 Zustimmung – doppelt.** Die Planner-Regeln (price_evidence) und die Engine (Validator, `narrowConsent`, Karten, `#pay`) entscheiden beide. Zusätzlich verbieten Narrator-Regeln das Vorwegnehmen. Bei UI-Auswahl entscheidet allein der Host, der Planner-Aufruf (Modus hud_free) verankert nur die Reihenfolge (runtime.js:497–510).
- **D4 Übergabe/Auslegen.** „Ausgelegte Ware bleibt seine“ steht dreimal in natürlicher Sprache:
  - Planner, HANDOVER_RULES (planner.js:212)
  - Extractor, deltas-Regel 26 (content/deltas.json)
  - Narrator, TRADE-Absatz (Vertrag Z. 136)
  Dazu kommen Regex-Heuristiken im Planner (planner.js:244–258).
- **D5 Warenidentität.** Der Planner arbeitet mit IDs, Narrator und Extractor mit Namen, world.js mit Wortähnlichkeit (`sameArticle`). Prosa wird Teil des Inventar-IDs.
  - Beleg [A] ivo s334/s337: Aus „Three hardtack parcels, sealed — three gold the lot …“ wird das Angebot „three hardtack parcels, sealed in oil-paper, ties thrown in“ mit qty 3 / 3 Gold.
  - Der UI-Text lautet „I buy 3 × three hardtack parcels …“.
  - Im Inventar steht danach `obj.t215.three_hardtack_parcels_sealed_in_oil_paper_ties_thrown_in: 3`.
- **D6 Ausrüstungswerte – zwei Texte.** Der GEAR-MARKET-Katalogtext für Planner und Extractor nennt „F weapon/focus common 6, fine 8, superior 10, exceptional 12“. Der Narrator-Text im selben Zug nennt „common 10, fine 14, superior 18, exceptional 22“ ([A] ivo s323).
  - Ursache [C]: `gearMarketText(content,false,'catalog')` (catalog.js:600) gegenüber `gearMarketText(content,true)` (context.js:1289–1290), Parameter `balance` (items.js:259–262).
  - Die Katalogfassung enthält **keine F-Listenpreise** (items.js:271–272), nur die Narratorfassung (items.js:274–281). Planner und Extractor kennen die F-Preise also nicht, die world.js dann durchsetzt.

---

## 2. Token- und Kontextbedarf

### 2.1 Statischer handelsbezogener Prompttext (A0, gebaut mit `r3_static.mjs`) [C]

| Prompt | Gesamt (Zeichen / ~Tok) | T Handel/Preis/Zahlung | H Übergabe | M gemischt | Anteil T | Anteil T+H+M |
|---|---|---|---|---|---|---|
| Planner, Story-System | 52.035 / ~13.009 (Engine-`estimateTokens` 12.101) | 9.020 / ~2.255 | 3.525 / ~881 | 4.340 / ~1.085 | 17,3 % | 32,4 % |
| Planner, Kampf-System | 21.019 | 1.552 | – | 2.844 | – | – |
| Extractor-System | 38.200 / ~9.550 (est. 8.884) | 6.716 / ~1.679 | 1.296 / ~324 | 6.325 / ~1.581 | 17,6 % | 37,5 % |
| Narrator-Vertrag v4 | 39.295 / ~9.824 | 678 / ~170 | – | 1.796 / ~449 | 1,7 % | 6,3 % |

Die größten Handelsbrocken [C]:
- **Planner** (planner.js):
  - MECH_RULES 7e/8/8-trade/8a (Z. 122–125)
  - HANDOVER_RULES (194–219)
  - ORDER_RULES (224–234)
  - Beispiele in EXAMPLES von interpret.js (~27–60), darunter Fährmann-Angebot, sechs Fische, Schmied-Stiefel, Bett ≤ 6 Gold, Wachen-Münze und Zoll
  - die vocab-Regeln aus content/commands.json: #4, #7, #8 sowie die Kommandobeschreibungen pay 857, buy 512, sell 446/517, offer.accept 1.280/1.374 Zeichen
- **Extractor**:
  - OFFER_LINE und bidLine (extract.js:75, 78)
  - FORMAT_RULES für Handel (149–159)
  - deltas.json-Regeln #3, #4, #8, #25, #26
  - Deltatypen offer (797 Zeichen), bid (785), coin.gift (957)
- **Narrator**: TRADE (Z. 136), COIN (Z. 141), FREE HELP (Z. 139), SELECTION LISTS (Z. 330–340).

Bedingte Engine-Blocktexte (Zeichen) [C]:
- GEAR MARKET für den Narrator: **3.384**
- GEAR MARKET im Katalog, voll: 1.823; kompakt: 195 (Planner) bzw. 1.147 (Extractor, „no trade before this reply“)
- PRICES —: 513 (context.js:1227–1232)
- PENDING TRADE: 342 (context.js:529)
- Kopf von TRADE HERE NOW: 162 (context.js:1294–1299)
- Goldsatz in der OUTPUT-Zeile: 118, in **jedem** Zug (context.js:514)

### 2.2 Dynamische Handelszeilen typischer Handelszüge (`r3_dynamic.py`) [A]

| Zug | Planner-User (Handel / GEAR) | Narrator-Engine-Block (Handel / GEAR) | Extractor-User (Handel / GEAR) |
|---|---|---|---|
| ivo s334 Text „How much for the lot?“ | 797 / 1.823 (von 10.354) | 1.483 / 0 (TRADE HERE NOW, RECORDED GOODS 646, SERVICES, PRICES 513) | 1.239 / 1.823 |
| ivo s323 Text „where can I buy rations“ | 438 / 1.823 | 624 / 3.384 | 880 / 1.823 |
| ivo s52 Text, Zahlung an NPC | 0 / 195 | 785 / 0 (NOT PAID 250, OPEN DECISION 156, PENDING TRADE 342) | 804 / 1.147 |
| linn s14 Text, Dolche ansehen | 0 / 195 | **34 / 0** | 120 / 1.147 |
| ivo s104 UI, Gilden-Manual kaufen | – | 690 / 3.384 | 750 / 1.823 |
| ivo s331 UI, „Sortiment erfragen“ | – | **34 / 0** (kein TRADE HERE NOW, kein PRICES) | 442 / 1.147 |
| linn s59 UI, „Gebot erfragen“ | – | 1.863 / 0 (HIS OPEN TRADE DECISIONS 288, PRICES 513, 2× WANTS, 2× OPEN DECISION) | 1.562 / 1.823 |
| Vergleich ivo s74, kein Handel | 0 / 195 | 34 / 0 | 184 / 1.147 |

Befund [A]:
- Die eigentlichen Handelsfakten sind klein: 0,4–1,9 k Zeichen, also ~100–470 Tokens pro Rolle.
- Der größte dynamische Block ist GEAR MARKET mit 1,8 k Zeichen (Katalog) bzw. 3,4 k (Narrator), also ~450–850 Tokens.
- Gerade die Züge, in denen der Narrator Preise **erfindet** (ivo s331 Ladenliste, linn s14 Dolche), bekommen im Narrator-Block weder TRADE HERE NOW noch PRICES noch GEAR MARKET.
- „RECENT COIN HANDOVERS“ wächst mit der Kampagne (ivo s323: 5 Gutschriften, 89 + 5 × ~60 Zeichen) und steht in jedem Extractor-Zug.

### 2.3 Gewicht des statischen Handelstexts in II-B (Schätzung aus 2.1 und den KOSTEN-Rollen)

Annahmen:
- 41 Planner-Aufrufe. Alle Story-Variante: [A] kein Planner-Aufruf in inputs.json hat weniger als 9.000 Input-Tokens.
- 106 Extractor- und 106 Narrator-Aufrufe [B].
- Gesamtinput 3.362.304 Tokens [B].

Ergebnis:
- Nur Klasse T: 41 × 2.255 + 106 × 1.679 + 106 × 170 ≈ **288 k Tokens ≈ 8,6 %** des Inputs.
- Mit H und M: ≈ **619 k ≈ 18,4 %**.

Dieser Anteil fällt in **jedem** Zug an, auch in Kampf-, Reise- und Gesprächszügen. Laut KOSTEN [B] war ein großer Teil gecacht (Cache-Anteil: Planner 61 %, Extractor 66 %, Narrator 24 %). Die Gesamtkosten lagen bei $0,1577 für 255 Aufrufe [B].

**Einschätzung:** Geldkosten sind bei diesem Modell kein Argument. Der Hebel ist Promptlast und Aufmerksamkeit: ~4–8 k Tokens Handelsregeln pro Textzug, auch ohne Handel.

---

## 3. Modellaufrufe pro Handelsfall (laut runtime.js) [C], II-B-Belege [A]

Maxima pro Rolle:
- **Planner: 1, höchstens 3 Aufrufe.**
  - Normal: `plan` (runtime.js:233).
  - Bei Transportfehler: 1× `plan_recovery` mit demselben Request (243); danach keine Reparatur mehr.
  - Bei ungültiger Antwort: 1× `plan_repair` (268); sind beide leer, folgt ein dritter `plan_recovery` mit maxTokens 4000 (295).
  - Bei gültiger Antwort mit Finanz- oder Bewegungshinweisen: 1× `plan_repair` (312).
  - Handelskonflikt → deterministisches clarify ohne weiteren Aufruf (327).
- **Narrator: 1, höchstens 2.** Ein gemeinsames Retry-Budget für Providerfehler oder leere Story (index.js:578–585, 632–643, `record.narrator_recovery` 1153; src/v4/narrator_recovery.js).
- **Extractor: 1, höchstens 2.** `extract` (runtime.js:1392) plus höchstens ein `extract_emergency` (1403).
- party_decision (maxTokens 200, runtime.js ~444/459/472/618) und forge sind möglich, aber nicht handelsspezifisch.

| Fall | Ablauf | Aufrufe normal / maximal | II-B [A] |
|---|---|---|---|
| **(a) Kauf per Freitext, Angebot offen** | plan (buy/offer.accept) → commands.js `buy` passt auf das Angebot → `bookPurchase` vor der Erzählung (2710) → Narrator schildert ACCEPTS → Extractor | **3 / 7** | – |
| (a') Kauf per Freitext, kein Angebot | Zug 1: buy → Entscheidung pending oder conditional (commands.js:2484–2538), Narrator nennt Preis, Extractor schreibt offer-Zeile. Mit belegter Grenze bucht world.js im selben Zug (5183/5507); sonst ist ein zweiter Zug nötig (Text: 3 Aufrufe; UI-Routine: 0). | 3 + (0 oder 3) / bis 14 | ivo s331 (UI-Anfrage, 2) → s334 (Text, 3) → s337 (UI-Routine, 0): **5 Aufrufe in 3 Eingaben** für 3 Rationen zu 3 Gold |
| **(b) Kauf an der UI-Theke** | trade.accept nur im Modus hud_roleplay (runtime.js:982), kein Planner (1014–1017).<br>Routine (`ordinaryOffer`, counter.js:93–113) → Systempanel (counter.js:225–247, runtime.js:630). Sonst Narrator + Extractor.<br>trade.ask („Sortiment/Gebot erfragen“) → Narrator + Extractor. | Routine **0**; Nicht-Routine **2 / 4**; ask **2 / 4**; im Modus hud_free zusätzlich Planner 1–3, wobei der Host das Kommando ersetzt (497–510) | ivo s337 und linn s61: 0. ivo s104 (Gilden-Manual, Kanon): 2 (Narrator 13.980 / 323, Extractor 12.247 / 67). ivo s331 und linn s59: je 2 |
| **(c) Verkauf mit Gebot** | Gebot anfragen per UI (trade.ask mit Zeilen → sell, trade_input.js:205–209) → Entscheidung sale (commands.js:2539–2575) → Narrator nennt Preis → Extractor bid → world.js legt Gebot an (5740–5770).<br>Annehmen per UI-Routine: 0.<br>Per Text „deal“: 3.<br>Mit `min_gold` im Text: world.js bucht im selben Zug (5760/5909).<br>Hat die Engine schon ein eigenes Ankaufsgebot (counter.js:205–215), entfällt die Anfrage. | UI: **2 + 0**; Text: **3 + 3**; Engine-Gebot + UI: **0** | linn s59 (2: Narrator 13.481 / 240, Extractor 12.453 / 265) + linn s61 (0) = **2** |
| **(d) Zahlung an NPC** | Freitext-pay → `paymentProposal` → Karte „NOT PAID“ (commands.js:245–289), Erzählung ohne Münzübergabe → Extractor. Danach `#pay <id>` nativ ohne Modell (native_pay.js). Geschildert wird erst im nächsten erzählten Zug (BOOKED SINCE, host.js:377–392). | **3 + 0** (+ 3, falls die Szene die Zahlung zeigen soll) / bis 7 + 0 | ivo s52: 3 (plan 14.578 / 120, Narrator 12.591 / 308, Extractor 11.291 / 505); Karte nie bezahlt |
| Gildenregistrierung und Abgabe | Lokales Gildenpanel (runtime.js:630, `localGuildPanel`) | 0 | 9 Eingaben mit je 0 Aufrufen |

### 3.1 II-B: Handelszüge im Vergleich mit anderen Zügen (`r3_iib_calls.py`) [A]

146 Eingaben (106 HUD, 40 Text). Mittelwerte pro Eingabe:

| Klasse | Eingaben | Aufrufe | Input-Tok | Output-Tok | pro Rolle (In / Out) |
|---|---|---|---|---|---|
| Text-Handel (ivo 52, 323, 334; linn 14) | 4 | 3,0 | 40.339 | 916 | plan 15.168 / 49 · nar 13.358 / 398 · ext 11.812 / 469 |
| Text mit Geldwort, kein Handel | 4 | 3,0 | 41.546 | 1.464 | – |
| Text sonst | 32 | 2,94 | 40.260 | 1.130 | plan 15.377 / 110 · nar 13.484 / 514 · ext 12.202 / 538 |
| UI-Handel, Anfrage | 2 | 2,0 | 26.199 | 884 | nar 13.855 / 356 · ext 12.344 / **528** |
| UI-Handel, Buchung | 3 | 0,67 (0, 0, 2) | 8.742 | 130 | – |
| Gilden-Geld | 9 | 0 | 0 | 0 | – |
| HUD sonst | 92 | 1,41 (27× 0, 63× 2) | 17.970 | 545 | nar 13.635 / 458 · ext 12.187 / 324 |

Befunde [A]:
- Ein Handelszug ist pro Aufruf **nicht teurer** als ein anderer Zug. Die Kontexte sind fast gleich groß, weil die Regeln ohnehin in jedem Zug stehen.
- Unterschiede gibt es nur in der Extractor-Ausgabe: ivo s331 mit 791 Output-Tokens für 8 offer-Zeilen mit je 15 Feldern, gegenüber einem Mittel von 324 bei HUD sonst.
- Routinekäufe und -verkäufe an der UI sowie Gildenvorgänge kommen **ganz ohne Modell** aus. Das ist bereits der billigste und zuverlässigste Pfad.
- In II-B gab es **keinen** Reparatur-, Recovery- oder Emergency-Aufruf: keine Eingabe hat mehr als einen Aufruf pro Rolle. Die Maxima oben sind Codepfade, keine Messwerte.
- In inputs.json stehen 40 Planner-Aufrufe, in KOSTEN 41 [B]; einer ist keiner Eingabe zugeordnet.

---

## 4. Freiheiten des Narrators im Handel

### Wertvoll (Belege [A], Prosa der Aufzeichnungen)
- **Persönlichkeit und Fachstimme:** die Gildenschreiberin in linn s59 („The enchanters' bench pays for clean ones — feathers for quill-work and inlay …“); der alte Schmied in linn s14 („Looking's free. Touching's free too, so long as nothing leaves the shop unbought.“).
- **Atmosphäre** der Läden: Esse, Regal, Theke (linn s14, ivo s331).
- **Lesbare Auswahllisten** im SELECTION-LISTS-Format (Vertrag Z. 330–340), z. B. linn s14 „Hunting Knife — 8 gold · plain but honest …“.
- **Haltung der NPCs:** Volker nimmt die Goldmünze nicht (ivo s52). Die HARD-STOP-Regel wurde hier eingehalten: keine Münzübergabe geschildert.
- **Feilschen als Dialog:** Das ist nur möglich, solange der Narrator Alaric keine Worte in den Mund legt (Vertrag Z. 25). Feilschen findet also nur auf der NPC-Seite statt.

### Fehlerträchtig (Belege [A], Mechanik [C])
1. **Preise, wo die Engine eigene hat.** linn s14: 8 / 14 / 22 / 10 Gold in der Prosa, 80 / 80 / 140 / 96 Gold im Spielstand.
   - Ursache: Der Narrator-Block enthielt kein GEAR MARKET mit Listenpreisen (context.js:1283–1291 nur bei `gearTradeTurn`).
   - Folge: world.js überschreibt (5384–5395) und meldet „PRICE CONFIRMED“ (display.js:325) im Widerspruch zur Erzählung.
2. **Preise, wo die Engine keine hat:** Ladenliste ivo s331 (8 Zeilen), Gebot linn s59 („Seven gold the lot“) für Krähenteile bei der Gildenschreiberin; `counterQuotes` greift nur bei Händlerrollen mit passender Art (counter.js:39–60, 114–134).
   - Der Narrator ist hier faktisch die Preisautorität. Der Extractor überträgt, world.js prüft nur, ob die Preiswörter in der Prosa stehen (5350). Es gibt zusätzlich `priceAudit` (world.js:5396), dessen Wirkung hier nicht geprüft wurde.
   - Der so gesetzte Preis wurde in linn s61 per UI ohne Modell gebucht (7 Gold).
3. **Stück- gegen Gesamtpreise und Einheiten.**
   - linn s59 nennt Teilpreise und eine Summe („Four … three … Seven gold the lot“); der Extractor wählte richtig die Summe (`pricing.basis: total`).
   - ivo s331: „a gold the half-stone“ und „two gold a length“ wurden als qty 1 / Preis 1 bzw. 2 gespeichert. Die Einheit (half-stone, length) geht verloren.
   - Gegen dieses Muster stehen die PRICES-Regel (context.js:1227–1232, 513 Zeichen), MECH 8-trade (planner.js:123) und FORMAT_RULES pricing (extract.js:149–159), also dreifache Regelung.
4. **Warennamen und Mengen** (D5): Prosa wird Artikelname und Inventar-ID („three hardtack parcels, sealed in oil-paper, ties thrown in“ ×3). Danach braucht es Wortähnlichkeitsabgleich (`sameArticle`) und Repricing.
   - ivo s334: Das alte Angebot offer.t212.3 wurde für l1, l3 und l8 mit Status „repriced“ geschlossen, obwohl nur Hardtack angefragt war.
5. **Währung:** Volker verlangt Kupfer (ivo s52: „Copper first. Then the afternoon.“). Das widerspricht der Gold-only-Regel (Goldsatz in der OUTPUT-Zeile, context.js:514; deltas-Regel #3; Vertrag COIN Z. 141). Der Extractor speichert die Kupfer-Forderung als offenen Thread; die Zahlungskarte bleibt unbezahlt.
   - Die Kupfer-Bedingung steht bereits als „Original request (heard from Master Volker …): … lessons paid in copper“ im Engine-Block von ivo s52/s104. Sie stammt also aus einer früheren Erzählung, die das Weltgedächtnis übernommen hat. Den genauen Ursprungszug habe ich nicht geprüft.
6. **Scheinangebote und Rauschen** (linn.events):
   - „the pairing board costs you nothing“ → offer mit Preis 0 → abgelehnt („a price the reply does not name“).
   - Ein wiederholtes Gebot mit falscher Objekt-ID → abgelehnt („… is not his“).
   - Jede freie Preiserwähnung in der Prosa erzeugt Extractor-Arbeit und Ablehnungen.

**Einschätzung:** Wertvoll ist, **wie** der Narrator einen Handel erzählt (Stimme, Atmosphäre, NPC-Haltung). Fehlerträchtig ist, wenn er **Zahlen und Identitäten** setzt (Preis, Menge, Einheit, Warenname, Währung).

---

## 5. Ansätze zur Vereinfachung (nur Einschätzung, nicht erprobt)

- **E1 Preis vor der Erzählung, von einer Stelle.** Die Engine liefert für jede Theke (UI „Sortiment/Gebot erfragen“ und Text-Handel am Händler) vor der Erzählung eine verbindliche Liste aus Kanon, `counterQuotes` und `gearRetailPrice`. Der Narrator spricht diese Liste nur aus.
  - Damit entfielen der F-Gear-Override nach der Erzählung (world.js:5384–5395), die Preisbelegprüfung (5350) und für Standardware die offer- und bid-Extraktion (ivo s331: 791 Output-Tokens).
  - Für Nicht-Standardware (Dienstleistung, Unikat) bliebe der heutige Weg, gekennzeichnet als „Preis nennt die Erzählung“.
- **E2 Eine Buchungsstelle.** Gebucht wird nur auf ausdrückliche Spielerzustimmung, per UI-Klick, `#pay` oder Text-`offer.accept` mit Engine-Preis, und immer vor der Erzählung.
  - Die Nachbuchungen in world.js (5183, 5507, 5760, 5909) und die conditional-Entscheidungen „seller may name ONE total“ (commands.js:2530) würden überflüssig.
  - Kosten: Ein Kauf ohne bekannten Preis braucht dann immer zwei Schritte, wie heute schon ohne Grenze.
- **E3 Regeln nur einmal.** Wenn Preis und Buchung bei der Engine liegen, können die Preis- und Übergaberegeln in Planner (T ~2,3 k Tok) und Extractor (T ~1,7 k Tok) schrumpfen. Der Narrator braucht nur „sprich die Zahlen aus dem Block, erfinde keine“.
  - Oberer Rahmen der Einsparung: die gemessenen T+H+M-Anteile, rund 18 % des II-B-Inputs.
- **E4 Ein Gear-Text.** Derselbe GEAR-MARKET-Text mit F-Listenpreisen und denselben Werten (D6) für alle Rollen; oder gar keiner, wenn die Engine die Liste nach E1 ohnehin liefert.
- **E5 Waren-IDs statt Prosa.** Angebote tragen Engine-Artikel (base, quality, Einheit). Die Prosa darf sie benennen, wird aber nicht zum Artikelnamen.

## 6. Grenzen
- Die Aufzeichnungen sind von .298. Die Systemprompts sind nachweislich gleich (Abschnitt 0); dynamische Blöcke können sich bis .300 geändert haben, das wurde nicht geprüft.
- Die Klasseneinteilung T/H/M/O in `r3_static.mjs` beruht auf Präfixtabellen. M ist eine Obergrenze und enthält auch Nicht-Handelstext.
- Nur 4 Text-Handelszüge und 5 UI-Handelszüge in II-B; die Mittelwerte sind Einzelfälle.
- Die maximalen Aufrufzahlen sind aus dem Code abgeleitet und wurden nicht ausgeführt (keine Live-Runner).
