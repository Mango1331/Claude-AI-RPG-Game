# R5 · Belege: Handels- und Zahlungsfehler und -erfolge aus Originaldurchläufen, Ursachen gegen 8a840f39 geprüft

Stand 2026-12-16. Produktcode: .300 (8a840f39), Branch experiment/211-openrouter-helper-single-runner, Commit 8a840f39, Version 4.3.0-c.6.6.300. Doku: main, main c998ad7a. Nur gelesen, nichts geändert. `git status` in .300 (8a840f39) ist nach allen Proben leer.

Alle Codeangaben stehen als `Pfad:Zeile` relativ zu `avereth-engine/`.

Legende zur Herkunft:
- **[S]** bedeutet selbst geprüft. Das umfasst Code bei 8a840f39 gelesen, Original-Chat oder Event-Export selbst ausgewertet oder Probe bzw. Test selbst ausgeführt. Was genau geprüft wurde, steht jeweils dabei.
- **[B]** bedeutet aus einem Bericht übernommen und nicht selbst nachgeprüft. Die Quelle steht jeweils dabei.
- **[E]** bedeutet eigene Einschätzung, ausdrücklich keine Tatsache.

---

## 0. Kurzfazit

1. **Kein einziger Handelsfehler der jüngsten Durchläufe ist eine regelwidrige Geldbuchung.** Jede Goldänderung in II-B (13 `transaction.completed`, 16 `coin.changed`) ist korrekt [S]. Auch die geprüften Auszüge aus User30, User32 und User33 zeigen keine regelwidrige Buchung [S]. Niedrige Erzählpreise wurden regelgemäß gebucht, siehe E09 und E11. Die Fehler liegen woanders:
   - **Erzählung und Buch laufen auseinander:** L68, L71, L77, I345, I348, T88 und I47/I52.
   - **Warenidentität:** B07 SUPPLY, gekaufte Parzellen zählen nicht als „rations“.
   - **Preisquelle:** L14, und Erzählerpreis gegen Enginepreis bei L59, T88 und U33.
2. **Alle Buchungen in II-B liefen über HUD oder Theke, null über Freitext** [S]. Von 9 Freitextzügen mit Handels- oder Zahlungsabsicht wurde keiner gebucht.
   - Bei L77 ist das richtig, denn es gab kein Angebot.
   - Bei I52 ist es Absicht: Die Zahlungskarte verlangt `#pay`.
   - Bei I348 ist es ein Produktfehler.
3. **Die .300-Fixes für Handel sind überwiegend Wortlisten oder Sonderfälle** [S, Code gelesen]:
   - AP-05: `TERM_BIND`/`TERM_WORK` (src/v4/world.js:107-116).
   - AP-09: `GEAR_WORDS` plus `venueStep` (src/v4/settlement.js:157, 166-182).
   - AP-10: `ROLE_TRADES` (src/v4/counter.js:19-37).
   - AP-02: Das Vertragsmodell bekommt eine Warenklasse. Die Zugehörigkeit hängt aber weiter an Namens-Regex (src/v4/items.js:76-95, 625-638; content/rules.json:714-719). Sie gilt nur für neu erzeugte Verträge (src/v4/quests/families/field.js:113).
   - Strukturell und generisch ist nur AP-04 `bookedSince` (src/host.js:376-391).
4. **Die Theke kennt Enginepreise, die Erzählung nicht.**
   - `counterQuotes`/`counterOffers` werden nur von UI und trade_input gelesen (src/trade_input.js:82, 136; src/ui/stage/guild-trade.js:257) [S, grep].
   - Erzähler und Theke zeigen deshalb verschiedene Preise derselben Ware:
     - T88: Enginegebot 123 Gold, Erzählung 37/39/42 [S, Probe].
     - L59/L61: Erzählung 7, Engine-Rückkauf 4 [S, Probe].
     - L14: Prosa 8/14/22/10, Angebot 80/80/140/96 [S].
5. Der eine Produktfehler der Klasse 1 im Handelsbereich ist B07. Der .300-Fix hilft dem Originalstand nicht: Ein Vertrag ohne `goods` bleibt bei 0/3 [S, Probe `supply_probe.mjs`].

---

## 1. Quellen und Methode

**Primärquellen** (Originale, selbst ausgewertet):
- II-B-Naturtest .298, Produkt 8ba56b4e: `testrun_10b/openrouter-20261216-ui-naturtest/`.
  - `kampagnen/{ivo,linn,mara}.chat|events|state.json.gz`
  - `auswertung/*.eval.json`, `*.inputs.json`
  - Schritt → Chatindex über `eval.turns[].step/index`. I = Ivo, L = Linn, M = Mara.
  - Die Bewerterklassen folgen `testrun_10b/openrouter-20261211-nutzertest/auswertung/RUBRIC.md:67`:
    - 1 = Produktfehler
    - 2 = Modellfehler mit mechanischer Wirkung
    - 3 = harmlose erzählerische Ungenauigkeit
- User30 (.288): `testrun_10b/user-20261213-083903-288/snapshot_03/originals/chat.jsonl`, M189–M198 (T88).
- User32 (.290): `testrun_10b/user-20261214-180151-290/snapshot_02/…jsonl`, M63–M68.
- User33 (.290): `testrun_10b/user-20261215-024428-290/…jsonl`, M73–M82.
- User31 (.289): snapshot_02, zwei Verkäufe zu 92 und 60, Gold 565→717. Korrekt, sonst nichts Handelsrelevantes.

**Berichte** (nur übernommen, wo mit [B] markiert):
- II-B: `BEFUNDE.md` (B03, B04, B07, L14), `ABSCHLUSSBERICHT.md`, `TESTABDECKUNG.md`.
- `recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/ABSCHLIESSENDE_PROBLEMLISTE.md` (AP-02, 04, 05, 09, 10, 21, 23, 24) und GPT-Gegenreview (GG-04, GG-06).
- `recherche/AVERETH_KORREKTURPATCH_300/README.md` (offene Punkte 4, 5, 7, 8).
- `recherche/AVERETH_HANDEL_291/UEBERNAHME.md`.
- `recherche/AVERETH_USER30_KORREKTURPATCH_289_UMSETZUNG_UND_ABNAHME.md` (§13.1 GPT-U30-01).
- User32 und User33 REVIEW/CODEX_GEGENREVIEW.
- User34 `user-20261216-071037-298/REVIEW.md` liegt ohne Originale im Repo vor. U34-01, das Marktviertel, ist ein Ortsbuchungsproblem (AP-01) und kein Handelsfehler [B].

**Proben** (alle offline, ohne Modellaufruf, unter `[Notizen]/tools/`):
- `foldChat` (src/host.js) faltet die Originalchats unter .300 ohne Fehler [S].
- `supply_probe.mjs`: Ivo bis idx 219 unter .300, SUPPLY-Prüfung mit und ohne `goods`.
- `goods_probe.mjs`: `goodsWhy` (src/v4/items.js:629-636) über typische Proviantnamen.
- `booked_probe.mjs`: `bookedSince` (src/host.js:376-391) auf den Originalchats.
- `t88_probe.mjs`: User30 bis M191, `counterOffers` und `shopKind`.
- `counter_probe.mjs`: Linn-Clerk, Rudd & Sons und Linn-Schmied unter .300.
- Tests bei 8a840f39: `node --test tests/v4/ap02_supply_goods.test.js ap04_booked_since ap09_engine_prices ap10_trade_venue` ergibt 14/14 grün [S]. Die AP-05-Tests liegen in ap02_supply_goods.test.js:127-150.
- Zählskripte: `tradeturns.mjs` (Ausgabe `tradeturns.out`), `quant.mjs` (`quant_rows.json`), `rej.mjs`, `cmds2.mjs`, `step.mjs`.

**Grenzen:**
- Keine Live-Läufe. Was ein Erzählmodell unter .300 tatsächlich schriebe, ist nicht geprüft.
- „.300 behebt“ heißt deshalb immer: Der Codepfad bzw. Test zeigt es. Ob das Modell folgt, ist offen.

---

## 2. Befundkatalog

Kategorien:
- PREIS = Preiskonsistenz Erzählung/Engine
- IDENT = Warenidentität
- BUCH = Buchung
- AUTH = Autorisierung
- DIV = Erzählung/Buchung-Divergenz
- UI
- QUEST = Questware

| ID | Quelle | Kurz | Kategorie | .300 behoben? | Art des Fixes |
|---|---|---|---|---|---|
| E01 | II-B I320–I348 (B07, AP-02) | gekaufte „three hardtack parcels“ zählen nicht als „rations“, 0/3 | IDENT, QUEST | nur für neue Verträge; Original nein | Vertragsklasse strukturell, Zuordnung per Namens-Regex |
| E02 | II-B I348 (AP-05) | Erzählung erfindet „Südkai“-Lieferbedingung, Extraktor schreibt sie in den Vertrag | DIV, QUEST | ja (Test, synthetisch) | Wortliste `TERM_BIND`/`TERM_WORK` |
| E03 | II-B I345 | Serra kündigt „closes at forty-five gold“ an, Engine 0/3 | DIV | Folge von E01 | – |
| E04 | II-B L59–L71 (B03, AP-04) | verkauftes Los wird erneut als offenes Gebot erzählt (L68), dann als „yours“ auf den Tresen gelegt und verschoben (L71) | DIV, BUCH | L68 teilweise (Kontextzeile); L71 nein | `bookedSince` strukturell; Besitzschutz fehlt |
| E05 | II-B L14 (AP-09) | Prosa 8/14/22/10 Gold, Angebot 80/80/140/96 Gold | PREIS | für die L14-Form ja (Test) | Wortliste `GEAR_WORDS` plus Planner-`go` |
| E06 | II-B I47–I55 (B04, AP-23) | Lehrer verlangt Kupfer; Gold-Angebot wird Zahlungskarte, Erzählung lehnt ab, Karte verfällt | PREIS (Währung), AUTH, DIV | nein | – |
| E07 | II-B L77 (AP-23) | Abendessen „pays … two gold“ ohne Befehl, nur `overreach.noted` | DIV, BUCH | nein | – |
| E08 | User30 T88 (M189–M198) | Käufer ohne Engine-Gebot: Erzählung 37/39/42, Engine 123; Zustimmung scheitert, Erzählung verkauft trotzdem | PREIS, AUTH, DIV | AP-10 lässt jetzt eine Theke zu (Probe) | Ortstyp-Regex; Konsenspfad .289 [B] |
| E09 | II-B L59/L61 | Erzählgebot 7 statt Engine-Rückkauf 4 gebucht | PREIS | nein (by design) | – |
| E10 | User32 M64/M66/M68 | drei erzählte Gebote (50, 48, 30) verworfen: `no_action_anchor`, `currency_missing` | PREIS (Belegprüfung) | unverändert | – |
| E11 | User33 M79/M81 | 5 Waffen inkl. Häuptlingsaxt für 5 Gold gebucht | PREIS | unverändert | – |
| E12 | User32 M68, User33 M76, II-B I268 | Nacherzählung schon gebuchten Geldes als `coin.gift` → abgewiesen | BUCH (harmlos) | unverändert, korrekt | – |
| E13 | II-B Theke Clerk/Rudd (AP-10) | Gilden-Clerk und Rudd's Shopkeeper bleiben unter .300 ohne Engine-Theke | UI, PREIS | nein | Rollen-Regex greift nicht |
| E14 | II-B I334/I337 (Offene Punkte 4) | Angebotsname trägt Menge: „3 × three hardtack parcels …“ | IDENT, UI | nein | – |
| E15 | KORREKTURPATCH_300 Offener Punkt 7 | „L14 crude dagger 96 vs Listenpreis 48 ungelöst“ | – | Fehlbefund: 96 = 2 × 48 | – |

Erfolgsfälle stehen in Abschnitt 3, Zahlen in Abschnitt 4.

### E01 · B07 · SUPPLY: gekaufter Proviant zählt nicht (Klassen 1 und 2)

**Ablauf** [S, Original `ivo.chat.json.gz`, Events]:
- **I320 (idx 205, HUD):** Er nimmt `quest.provisions_for_the_road` an. Der Vertrag ist SUPPLY „rations“ qty 3, Kunde Caravan-Küche, 45 Gold, 225 XP. Er wurde unter .298 erzeugt und hat **kein `goods`-Feld**.
- **I323 (idx 207, Text):** „Serra, where can I buy travel rations…“. Serra nennt Rudd & Sons. `place.created` kind site, tags [].
- **I331 (idx 211, Theke „Sortiment erfragen“):** Der Planner erzeugt `other`. Die Erzählung nennt eine Liste. `offer.t212.3` hat 8 Zeilen, alle `literal`.
- **I334 (idx 213, Text):** „The Guild sent me. I need three rations for the caravan kitchen. How much for the lot?“
  - Planner `commands: []`.
  - Erzählung: „Three hardtack parcels, sealed — three gold the lot, and I'll throw the oil-paper ties.“
  - `offer.closed t212.3 repriced`.
  - `offer.created offer.t214.4`, Zeile `what:"three hardtack parcels, sealed in oil-paper, ties thrown in"`, qty 3, price 3, `literal`.
- **I337 (idx 215, Theke „Kaufen · 3 Gold“):**
  - `offer.accept` mit `hudTrade`, dann `transaction.completed` 3 Gold, `coin.changed` 328→325.
  - `object.created obj.t215.three_hardtack_parcels_sealed_in_oil_paper_ties_thrown_in`: qty 3, `use:"food"`, `fresh_until:23562`, `paid_each:1`.
- **I345 (idx 217, HUD-Reise zur Gilde):** `delta.rejected quest.ready`, rule `quest_goal`, reason „rations: 0/3“ (siehe E03).
- **I348 (idx 219, Text):** „I hand Serra the three parcels from Rudd's to complete Provisions for the road.“
  - Planner erzeugt `give` (obj.t215…, qty 3, an npc.clerkalderwatch) und `quest.turn_in`.
  - `object.moved` zum Clerk.
  - `proof.checked ok:false reason:"rations: 0/3"`.
  - `cmd.resolved quest.turn_in refused`.
  - Dann E02.

**Ursache in 8a840f39** [S, Code gelesen]:
- src/v4/quests/blocks.js:400:
  `const supplyFits = (s, content, o) => (x) => o.goods && content ? fitsGoods(s, content, x, o.goods) : headOf(x.name) === headOf(o.what);`
- Ohne `goods` vergleicht die Engine Kopfwörter des Namens (src/v4/guild.js:673). `headOf("three hardtack parcels, sealed …")` ergibt „sealed“, `headOf("rations")` ergibt „ration“ [S, `goods_probe.mjs`].
- Nur neu erzeugte SUPPLY-Angebote erhalten `goods: 'provisions'` (src/v4/quests/families/field.js:113).
- Es gibt keine Migration alter Verträge. Das ist auch in KORREKTURPATCH_300 Offener Punkt 5 benannt [B]. Selbst bestätigt durch `supply_probe.mjs`:
  - Fold Ivo bis idx 219 unter .300, Gold 325, 0 Fehler.
  - Originalvertrag: `goalState` nicht ready („rations: 0/3“), `deskTakes` (src/v4/guild.js:743) false.
  - Derselbe Zustand mit von Hand gesetztem `goods:'provisions'`: ready, 3 Einheiten, `deskTakes` true.

**Bewertung des .300-Fixes** [S]:
- Die Klasse ist ein Feld des Vertrags (rules.json `items.goods.provisions = {use: food, keeps: preserved, …}`). Das ist eine strukturelle Idee.
- Die Zugehörigkeit prüft aber `useOf` (src/v4/items.js:76-95, Food per Namens-Regex) und `keepsLong` (Regex `preserved`, content/rules.json:714-719). Das ist eine breitere Wortliste.
- `goods_probe.mjs` unter .300:
  - zählen: „three hardtack parcels“, „travel rations“, „smoked river eel“, „hard cheese“, „salted fish“, „cheese wheel“
  - abgelehnt als „not food“: „dried peas/oats“, „salt pork in a sealed crock“, „waybread“, „pemmican“, „oatcakes“
  - abgelehnt als „does not keep“: „trail bread“, „sausages“
- Zusätzlich sitzt die Food-Klasse am Objekt (`use:"food"` wurde bei I337 gesetzt). Sie wird aber bei der Klassenprüfung über den Namen nachberechnet, statt allein das gebuchte Objektmerkmal zu verwenden [S, items.js:76-95]. [E] Ein Objekt hat bereits `use` und `fresh_until`, ein Merkmal „haltbar“ könnte genauso beim Kauf gesetzt werden.

**Kategorie:** IDENT, QUEST. Strukturell nur halb, die Zuordnung ist eine Wortliste.

### E02 · AP-05 · erfundene Lieferbedingung „south wharves“ (Klasse 2)

- **Erzählung I348 (idx 220)** [S]: „The contract isn't 'buy rations.' It's 'supply rations' — to the caravan kitchen, south wharf side … Come back once they're actually delivered and this closes at forty-five gold“.
- **Extraktor** [S]:
  - `object.moved` obj.t215… zurück an pc.
  - `quest.detailed` mit note „Turn-in refused: the contract requires supplying the rations to the caravan kitchen at the south wharves …“ und schedule „convoy camped at the south wharves, staging before it moves out“.
  - Unter .298 angewendet.
- **Ursache:** Die Erzählung bekommt nur die Ablehnung „rations: 0/3“ und erfindet einen Grund. Der Extraktor durfte unter .298 Notizen und Zeitpläne an einen Gildenvertrag schreiben.
- **.300** [S, Code und Test]:
  - Gate `termClause` (src/v4/world.js:107-116), angewendet in src/v4/world.js:2963-2984.
  - Test „AP-05 a note that binds the contract to a place, deadline or condition …“ (tests/v4/ap02_supply_goods.test.js:129) ist grün.
  - Getestet ist eine nachgebaute Antwort, nicht der Originaltext.
- **Art:** Wortliste. `TERM_BIND` enthält u. a. „must|requires?|…|before|once|…|by dusk|…“, `TERM_WORK` „contracts?|deliver\w*|suppl…|gold|coins?|…“.
- **Kategorie:** DIV, QUEST. [E] Die eigentliche Lücke ist, dass die Erzählung einen Ablehnungsgrund erfindet. Der Fix filtert nur das Wiedereinlesen.

### E03 · I345 · angekündigte Auszahlung ohne Grundlage (Klasse 3)

- **[S] idx 218:** „Provisions for the road — you've the parcels, and I take it the kitchen can expect them. That closes at forty-five gold.“
- `delta.rejected` `quest.ready`, rule `quest_goal`, reason „rations: 0/3“.
- Die Erzählung nahm die Erfüllung an, das Buch nicht. Das ist eine reine Folge von E01. Mit `goods` wäre das Buch hier einig.

### E04 · B03 · verkauftes Los kehrt zurück (L68 Klasse 3, L71 Klasse 2)

**[S] Ablauf:**
- **L59 (idx 29, Theke „Gebot erfragen“):**
  - Text: „I ask Clerk for a bid on 2 × F-Rank Slate Crow Feather, 1 × F-Rank Slate Crow Talon. The goods stay mine until I accept.“
  - Planner `sell` mit `inquiry` (2×), `decision.opened` sale ×2.
  - Erzählung: „Four gold for the pair of feathers, and three for the talon. Seven gold the lot“.
  - `offer.t30.4`, bid, gesamt 7, `literal`.
- **L61 (idx 31, Theke „Verkaufen · 7 Gold“):**
  - `offer.accept` mit `hudTrade`.
  - `object.moved` Feder qty 2 (Split `…feather.f_t15`) an den Clerk, Kralle `…talon.f` an den Clerk.
  - `coin.changed` 60→67, `transaction.completed`.
  - Lokale Antwort [SYSTEM // HANDEL] mit `is_system:true`, kein Erzähler.
  - Eine Feder bleibt (`obj.loot.slate_crow.feather.f` qty 1).
- **L68 (idx 33, Text):**
  - „"Is there anyone here looking to team up for the kobold contract?" I ask the clerk.“
  - Erzählung: „this lot's still priced and waiting on your word — seven gold, whenever you say yes or send it back“.
  - `delta.rejected` bid, rule `offer`, reason: „a bid is for things Alaric holds ("obj.loot.slate_crow.feather.f_t15" is not his)“. Das Buch ist korrekt.
- **L71 (idx 35, Text):**
  - Erzählung: „She sets the feathers and the talon to one side of the counter … "These'll sit here while you wait. Yours till you say otherwise."“
  - `object.moved` `…feather.f_t15` und `…talon.f` nach `{loc: loc.glassmere.guild_hall}` **angewendet**.

**Ursachen** [S]:
1. Die Erzählung von L68 kannte den Verkauf nicht. Er war durch eine lokale Systemantwort ohne Erzähler gebucht. Unter .298 gab es keine Kontextzeile dafür.
2. Ein vom Clerk gekaufter Gegenstand darf vom Extraktor frei verschoben werden. Im `case 'object.move'` (src/v4/world.js:2888-2890) blockiert nur `party_custody`. `objectMove` (src/v4/world.js:5010 ff.) prüft Herkunft und Besitz nur, wenn das Ziel `pc` ist (5022, 5043-5079, 5097-5110). Eine Bewegung aus NPC-Hand an einen Ort wird ohne weitere Prüfung emittiert (5121).

**.300** [S]:
- `bookedSince` (src/host.js:376-391) fügt „BOOKED SINCE THE LAST REPLY …“ ein. `booked_probe.mjs` auf dem Original:
  - Bei u=33 (L68) steht „SELLS — F-Rank Slate Crow Feather ×2, … Talon ×1 to the clerk for 7 gold: the coin is his now, the things are the clerk's“.
  - Bei u=35 (L71) ist die Zeile leer, weil die L68-Antwort als „erzählt“ gilt (`lastReplyIndex`, src/host.js:270-273).
  - L68 ist damit kontextseitig adressiert, L71 nicht.
- Der Code-Pfad, über den die Verschiebung an `loc` lief, ist unverändert (world.js:2888-2890). Nicht nachgespielt, nur Code gelesen.
- [E] Möglich, aber nicht geprüft: Liegen die Waren als `loc`-Objekt in der Halle, könnte ein eigenes „take“ des Spielers sie zurückholen (src/v4/world.js:5104 verlangt dafür nur seinen Take-Namen), obwohl die 7 Gold gebucht sind.

**Art:** `bookedSince` ist strukturell (generisch aus Events). Eine Besitzregel für Objekte in NPC-Hand fehlt.

**Kategorie:** DIV, BUCH.

### E05 · L14 · Erzählpreise gegen Enginepreise beim Schmied (Klasse 2)

- **[S] idx 7:** „I walk up to the smith in the market and look over the daggers for sale.“
  - Planner `go {scene:"the smith in the market"}`, resolved „within the place“.
- **Erzählung idx 8** [S]: „Hunting Knife — 8 gold · River Blade — 14 gold · Grinder's Companion — 22 gold · Pair of Throwing Slivers — 10 gold“.
- **`offer.t8.1`** [S]:
  - Zeilen `engine_price`: 80, 80, 140 und 96 (die letzte qty 2).
  - `said:"Hunting Knife — 8 gold"` neben `price_gold:80`.
  - Gold 50, kein Kauf.
- **Snap:** „no way or search of his this turn goes to the smith's shop: he stays at Glassmere“.

**Ursache** [S]:
- Engine-Ausrüstungspreise entstehen erst beim Extrahieren (src/v4/world.js:5336-5339: `price_gold = gearRetailPrice(content,profile) * (l.qty ?? 1)`).
- Die Erzählung bekam vor dem Angebot keine Preise, weil `gearTradeTurn` die L14-Form nicht als Handelszug erkannte.

**.300** [S, Code und Test ap09 grün]:
- `venueStep` (src/v4/settlement.js:166-182) erkennt den `go` mit `resolved` und einem Quote, der `GEAR_WORDS` (settlement.js:157) und `tradeVenueRe` trifft.
- Das Gate ist eine Wortliste und hängt am Planner-`go`. Ein Satz ohne Gang und ohne die Wörter, z. B. „I look over the daggers for sale at the stall“, trifft `GEAR_WORDS` nicht („dagger“, „sale“, „stall“ stehen nicht darin) [S, Regex gelesen].
- Bei 8a840f39 hat der Schmied laut `counter_probe.mjs` `shopKind` smith, aber keinen Venue. Die Theke böte nur das Erzählangebot.

**Art:** Sonderfall/Wortliste. **Kategorie:** PREIS.

### E06 · B04 · Kupferforderung und Zahlungskarte (I47 Klasse 3, I52 Klasse 2)

- **I47 (idx 29, Text)** [S]: Volker „A copper a seat … One copper now if you want the afternoon.“ Planner ohne Befehle.
- **I52 (idx 31, Text)** [S]:
  - „"I've only got gold. One gold for this afternoon?" I hold out a coin to Volker.“
  - Planner `pay {to:npc.mitreandkeyoldman, amount_gold:1, money:{quote:"One gold"}}`.
  - `decision.opened dec.pay.t15.1` mit `state:needs_confirmation`, `route:free`.
  - `cmd.resolved pending payment_unconfirmed`.
  - Erzählung lehnt ab: „Copper first … Copper, or the door.“
  - UI-Schritt I55: Karte „Offene Zahlung · Prüfen … · Abbrechen“ abgebrochen. Gold bleibt 60. Die Entscheidung verfällt (`decision.closed expired`, idx 33).

**Ursachen** [S]:
- Die Kontextregel „Every sum of money is whole gold … copper and silver are metals, never money“ (src/context.js:514) bestand **wortgleich schon in .298**. `git diff 6a32b6ca 8a840f39` zeigt keine Änderung dieser Zeile. Die Kupferforderung ist also Modell-Nichtbefolgung.
- Freie Zahlungen werden nie sofort gebucht. `paymentProposal` (src/v4/commands.js:245-288) erzeugt immer eine Karte. Die Zeile an den Erzähler lautet „NOT PAID — payment card … Only the player's own message "#pay id", sent on its own, pays exactly this; words do not.“ (commands.js:287).
- Die Erzählung spielte das Nicht-Bezahlt als Ablehnung aus.

**.300:** keine Änderung. AP-23 sieht für B04 ausdrücklich nichts vor [B, ABSCHLIESSENDE_PROBLEMLISTE].

**Art:** –. **Kategorie:** PREIS (Währung), AUTH, DIV.

[E] Ein Zug mit klarer Zahlungsabsicht an einen anwesenden Empfänger braucht einen zweiten Spielerzug (`#pay`). Das ist eine Autorisierungsbremse, die genau hier zum Abbruch führte.

### E07 · L77 · erzähltes Abendessen ohne Buchung (Klasse 3)

- **[S] idx 39:** „I head to a busy inn for supper and see who's swapping stories…“. Planner nur `go`.
- Erzählung: „he pays what she names — two gold for the pair“.
- `overreach.noted` purchase „a stew and a mug of small beer for two gold at the Lens and Ladle“. Gold bleibt 67.

**Ursache** [S]:
- Es gab keinen Befehl und kein Angebot.
- Die Erzählung behauptet eine Zahlung. Der Extraktor meldet `overreach` (emit src/v4/world.js:5839). Das wird nur ein Hinweis unter der Antwort (src/v4/reply_hints.js:85-90, „swipe to retell“).
- Kein Abzug, also ist das Buch richtig und die Prosa falsch.

**.300:** nicht adressiert (AP-23) [B]. Der Code ist unverändert [S].

**Kategorie:** DIV. [E] Freitext-Kleinkäufe (Essen, Unterkunft) haben keinen eigenen Pfad. Die Theke kennt zwar Dienstleistungen („Mahlzeit bezahlt“, src/v4/counter.js:225-246), aber nur über die UI.

### E08 · User30 T88 · Käufer ohne Engine-Gebot, Zustimmung scheitert (.288)

**[S, chat.jsonl]:**
- **M189:** „i look for a shop that i can sell my monster loot to“. Planner `activity search`, resolved „ordinary trade“.
- **M191 (Theke-Text):** „I ask monster-parts buyer … for a bid on 6 × F-Rank Wolf Pelt, 10 × F-Rank Wolf Fang, …“, 11 Zeilen.
  - 11× `sell` mit `inquiry`, alle `pending no_price`.
- **M192:** `offer.t192.6`, bid, 37 Gold. Alle 11 Sale-Entscheidungen `expired`.
- **M193:** „37 gold *i ponder for a second before i hold out my hand* deal“. Antwort M194: „NOT EXECUTED — planner failed“.
- **M195 (Theke „bessere Bedingungen“):** Planner `other`.
- **M196:**
  - `offer.t192.6 expired`.
  - `offer.t196.7` 39 Gold, sofort `expired`.
  - `offer.t196.8` 42 Gold, Teilmenge mit anderen Zeilen.
- **M197:** „deal *i say and accept 39 gold to sell it all*“.
  - Planner `sell {object:{new:"the whole lot of beast parts"}, min_gold:39}`.
  - `refused` „he does not hold it“.
- **M198:** Erzählung „"Thirty-nine it is, all of it."“, Sack wird geholt. `overreach.noted` „selling the whole lot of beast parts for 39 gold, though the engine records he holds no such lot“.

**Unter .300** [S, `t88_probe.mjs`, Fold bis M191, 0 Fehler]:
- Ort „Hart & Hide — Buyer of Beast Parts“, kind site, ohne Tags. `shopKind` = loot.
- `counterOffers` liefert ein **Enginegebot von 123 Gold** für dieselben 11 Zeilen (Pelze 6→36, Zähne 10→20, …). Gold 558.
- Die Erzählung bot 37/39/42, also etwa ein Drittel.
- Wie sich die Zustimmung (M193/M197) unter .300 verhielte, ist nicht nachgespielt.
- Laut Bericht wurden Teilzustimmung und „Deal“ in .289 mit `bidPart`/`acceptBid` neu gefasst [B, USER30_KORREKTURPATCH_289 §13.1].

**Ursachen** [S]:
- Zwei Preisquellen für dieselbe Ware: Theke `counterQuotes` (src/v4/counter.js:170-223) gegen Erzählgebot `literal`.
- Die Erzählung sieht die Thekenpreise nicht. Nur UI und trade_input lesen `counterOffers` (src/trade_input.js:82, 136; src/ui/stage/guild-trade.js:257).
- Die Zustimmung zu einem Erzählgebot hängt am Planner. Wird das Gebot durch ein neueres ersetzt, verweist „deal 39“ ins Leere.

**Kategorie:** PREIS, AUTH, DIV.

### E09 · L59/L61 · Erzählgebot schlägt Engine-Rückkauf

**[S, `counter_probe.mjs`]:**
- Engine-Rückkauf: Monsterteile 75 % des Werts, min. 1 (src/v4/counter.js:114-133). Für die Linn-Teile ergibt das 4 Gold: Federn 1+1, Kralle 2.
- Gebucht wurden die Erzählung-7 (`literal`).
- Der Gilden-Clerk hat unter .300 `shopKind` null, also gibt es keine Engine-Theke (siehe E13).

**Bewertung:** Kein Fehler im Sinne der Regeln. Die Engine bucht belegte Erzählpreise (Spielerseite profitiert). [E] Damit gibt es pro Ort entweder einen Engine- oder einen Erzählpreis, je nachdem ob die Ortserkennung greift.

**Kategorie:** PREIS.

### E10 · User32 (.290) M64/M66/M68 · erzählte Gebote verworfen

**[S, jsonl]:**
- **M63:** „i walk to the market district and look to sell my loot“, Planner `go`.
- **M64:** Erzählgebot „Pelt and fangs together, twenty gold. The bones and dust—thirty for the lot. Fifty the whole take“. `delta.rejected` offer, `no_action_anchor`.
- **M66:** Gebot 18 Gold gebucht (`offer.t66.3`). Alternative „forty-eight if you'd sooner be rid of everything“ ist `currency_missing`, denn im Satz steht kein „gold“.
- **M67:** HUD-Verkauf 18 Gold, 235→253, korrekt.
- **M68:** „my thirty stands till you're back this way“ ist `currency_missing`.

**Ursache** [S]: Prüfung des Literalbelegs in src/v4/finance_evidence.js:286 (`currency_missing`) und :342/:659 (`no_action_anchor`). Die Datei ist in .300 unverändert (`git diff --stat 6a32b6ca 8a840f39`).

**Bewertung:** Der Nutzer urteilte „Handel passt“ und wünschte Angebotsknöpfe direkt [B, User32-REVIEW].

**Kategorie:** PREIS (Belegprüfung). [E] Gebote gehen still verloren. Die Erzählung bleibt stehen („my thirty stands“), das Buch nicht. Das ist eine weitere Divergenzquelle.

### E11 · User33 (.290) M73–M82 · Ramschpreis per Erzählung

- **[S]:**
  - M73/M75: Gebot 49 (`literal`), verkauft 158→207.
  - M79/M81: 5 Gold für 5 Waffen einschließlich der Häuptlingsaxt (Erzählpreis), 207→212.
- Den Engine-Rückkaufwert habe ich **nicht nachgerechnet**. Die Einstufung „weit unter Engine-Rückkauf“ stammt aus dem Bericht [B, User33 REVIEW].
- **Kategorie:** PREIS.

### E12 · Nacherzählung gebuchten Geldes (harmlos)

**[S]:**
- User32 M68: `coin.gift` recount 18 Gold → `coin_already_received` (src/v4/world.js:4130-4131).
- User33 M76: `coin.gift` mit `phase:"recount"` → Schema-Abweisung (`$.phase: "recount" not in [transferred,promised,unclear,null]`). Laut src/v4/extract.js:30 ist „recount“ ein Wert von `relation` (mit `repeat_of`), nicht von `phase`. Das Modell hat also das Feld verwechselt. Das ist ein Modellfehler, kein Widerspruch zwischen Prompt und Schema.
- II-B I268: `coin.gift` 145 vom Clerk → `guild_payout` (src/v4/firewall.js:242/249).
- II-B I9: `guild_canon` auf die Anmeldegebühr.

**Kategorie:** BUCH. Alle Abweisungen sind korrekt und ohne Wirkung auf das Gold.

### E13 · AP-10 · Theke nur bei erkanntem Ladentyp

**[S, `counter_probe.mjs` unter .300]:**
- Linn-Gilden-Clerk: `shopKind` null, keine Engine-Theke, nur Erzählgebot `offer.t30.4`.
- Ivo Rudd & Sons: `shopKind` null, kein Engine-Sortiment, nur Erzählangebot `t214.4`. Ort kind site, tags [], der Name „Rudd & Sons“ trifft `SHOP_NAME` (src/v4/counter.js:161) nicht.
- Linn-Schmied: `shopKind` smith, aber kein Venue (Ort `loc.glassmere`, kind settlement).

**Ursache** [S]:
- `venueOf` (src/v4/counter.js:162-168): Atlas-Service forge/market, oder `roleTrade` (`ROLE_TRADES`-Regex, counter.js:19-37) in site/interior einer Siedlung, oder Ortsname über `SHOP_NAME`.
- Ein frei erzählter Laden ohne passendes Wort bekommt keine Engine-Theke.
- Das ist im Bericht als Offener Punkt 8 „Reisehändler“ benannt [B].

**Kategorie:** UI, PREIS. **Art:** Wortlisten.

### E14 · Angebotsname mit Menge

**[S]:** Die Zeile `what:"three hardtack parcels, sealed in oil-paper, ties thrown in"` mit qty 3 führt zum HUD-Text „I buy 3 × three hardtack parcels …“. Das Objekt heißt ebenso (idx 215).
- In .300 offen [B, KORREKTURPATCH_300 Offener Punkt 4]. Code unverändert, nicht weiter geprüft.
- Die Bewertung I334 ist Klasse 2 „ration_label“, I337 Klasse 1 [S, eval].

**Kategorie:** IDENT, UI.

### E15 · Korrektur eines Berichtsbefunds

KORREKTURPATCH_300 Offener Punkt 7 nennt „crude dagger 96 vs Listenpreis 48“ ungelöst [B]. Selbst geprüft: Die Zeile hat qty 2, und src/v4/world.js:5338 setzt `price_gold = gearRetailPrice(...) * (l.qty ?? 1)`. 96 = 2 × 48 ist also kein Fehler. Der echte L14-Befund ist E05, Prosa gegen Angebot.

---

## 3. Erfolgsfälle, die erhalten bleiben sollten

Alle [S] aus Events.

1. **Gildenroutine über HUD, 9 Buchungszüge in II-B, alle korrekt:**
   - Anmeldungen L21, M11, I11: `offer.registration`, 20 Gold, 50→30.
   - Auszahlungen L54 +30, I41 +30, I101 +45, I140 +90, I265 +145, I314 +135.
   - Eine fehlgeleitete Doppelbuchung (I268 recount) wurde abgewiesen.
2. **Teilnehmeranteil I265:**
   - `party.claim` aus der Vereinbarung von I225 (#party invite, gleiche Anteile).
   - Danach −72 an Lisbet und `transaction.completed` pc→Lisbet, netto 120→193.
   - Ohne Zusatzschritt, ohne Erzählzahl.
3. **Theke-Kauf eines Kanon-Handbuchs I104:**
   - Primer of Ward, 80 Gold, 110→30.
   - Später gelernt und genutzt (eval q 5).
4. **Teilverkauf eines Stapels L61:**
   - 2 von 3 Federn plus Kralle für 7 Gold.
   - Der Split (`…feather.f_t15`) lässt eine Feder korrekt zurück.
   - Lokale Systemantwort ohne Modellaufruf.
5. **Kauf über die Theke I337:**
   - Das Objekt entsteht mit `use:food`, `fresh_until`, `paid_each`.
   - Das Gold stimmt (328→325).
6. **Geschenkverzicht I295:**
   - Padrig bot einen „river-damp purse of crossing money“ als Objekt ohne Betrag.
   - Ivo: „Keep the money for the ferry, Padrig.“ `object.moved` an npc.padrig, kein Gold gebucht.
   - Geld als Gegenstand ohne Zahl wird nicht zu Gold.
7. **Rückgabe eines Auftragsscheins I354:** Schein an Clerk, dann in die Halle, keine Auszahlung. Korrekt.
8. **Korrekte Ablehnungen:**
   - L68 `bid` auf fremde Ware.
   - I345 und I348 `quest_goal`: Nach dem Zustand von .298 ist das korrekt, auch wenn das Ergebnis aus Spielersicht falsch ist.
   - I268 `guild_payout`, User32 M68 `coin_already_received`.
9. **Frühere Nutzer:**
   - User31 zwei Verkäufe (92 und 60).
   - User32 M67 HUD-Verkauf 18.
   - User33 M75 Verkauf 49.
   - Alle korrekt gebucht.
   - User32 bewertete den Handel ausdrücklich positiv [B].
   - Querschnitt User28–33: 43 Handelszüge, 35 HUD, 8 Freitext, 0 Handelsreparaturen [B, BEFUNDE N-01/K-04/V4].

---

## 4. Zahlen II-B (.298, Ivo 116, Linn 20, Mara 10 bestätigte Eingaben, zusammen 146)

**Events über alle drei Kampagnen** [S, selbst gezählt aus `*.chat`-Events]:

| Event | Anzahl | Aufschlüsselung |
|---|---|---|
| `transaction.completed` | 13 | 3 Anmeldungen, 6 Gildenauszahlungen, 1 Gruppenanteil, 3 Markthandel (L61 Verkauf, I104, I337) |
| `coin.changed` | 16 | davon 2 Beute |
| `offer.created` | 10 | 3 Anmeldung, 3 Kanon-Handbuchangebote bei Hallenankunft, 4 Erzählangebote (L14, L59, I331, I334); **0 gebuchte Theke-Quotes** |
| `offer.closed` | 6 | |
| `proof.checked` | 7 | |
| `overreach.noted` | 1 | L77 |
| `delta.rejected` gesamt | 68 | |

Davon wirtschaftsbezogen: L68 ×2, I9 `guild_canon`, I268 `guild_payout`, I345 `quest_goal`. Dazu I46 `quest_goal`, das ist eine Kreaturenzählung und kein Handel.

**Planner-Befehle** mit Wirtschaftsbezug:

| Befehl | Anzahl |
|---|---|
| pay | 4 |
| sell (inquiry) | 2 |
| offer.accept (hudTrade) | 3 |
| quest.turn_in | 7 |
| give | 2 |
| other (Sortiment / bessere Bedingungen) | 2 |

**Klassifizierung der 30 wirtschaftsrelevanten Eingaben** (von 146 bestätigten bzw. 140 gewöhnlichen) [S]:

| Klasse | Anzahl | Züge |
|---|---|---|
| A. Mit Buchung | 12 | 9 HUD-Gildenroutine, 3 Theke (L61, I104, I337), **0 Freitext** |
| B. Theke-Anfrage an den Erzähler | 2 | L59, I331 |
| C. Freitext mit Handels- oder Zahlungsabsicht | 9 | L14, I47, I52, I323, I334, I348, I354, I295, L77 |
| D. Ohne Handelsabsicht, mit Handelsnebenwirkung | 5 | L68, L71, I345, I268, I9 |
| E. Gruppenanteil | 2 | I225, I254 |

Zu C: Gebucht wurden davon 0. Richtigerweise keine Buchung gab es bei I295, I354 und L77. Durch das Kartenverfahren blieb I52 ohne Buchung. Ein Produktfehler ist I348.

**Theke gegen Freitext beim Markthandel:**
- Theke-Sendungen: 5 (L59, L61, I104, I331, I337), dazu ein Kartenabbruch I55.
- Freitext-Marktabsicht: etwa 6 (L14, I47, I52, I323, I334, L77).
- Von den 3 Marktbuchungen beruhen 2 auf Erzählpreisen (7, 3) und 1 auf einem Kanonpreis (80). Keine einzige auf einem Engine-Thekenpreis.

**Bewerterklassen der Wirtschaftszüge** [S, eval]:

| Bewerterklasse | Züge |
|---|---|
| Klasse 1 | I337 |
| Klasse 2 | L14, I52, I334, I348, L71 |
| Klasse 3 | L68, L77, I47, I345 |

Mechanische Ablehnung kam nur bei I348 vor, und sie ist nach Zustand korrekt.

---

## 5. Querschnitt der Ursachen [E, aus den Befunden abgeleitet]

1. **Zwei Preisquellen**:
   - Engine: `counterQuotes`, Ausrüstung über `gearRetailPrice`, Kanon.
   - Erzählung: `literal` mit Belegprüfung.
   - Welche gilt, entscheidet Ortserkennung per Wortliste (E05, E08, E09, E13). Die Erzählung sieht Engine-Thekenpreise grundsätzlich nicht.
2. **Gebuchtes erreicht die Erzählung nur teilweise:**
   - Lokale Systemantworten haben keinen Erzähler (L61).
   - `bookedSince` hilft für genau einen Folgezug.
   - Objektbesitz in NPC-Hand ist nicht gegen Erzählbewegung geschützt (E04).
3. **Waren werden über Namen identifiziert** und nicht über gebuchte Merkmale:
   - SUPPLY mit `headOf` bzw. Regex-Klasse (E01).
   - Angebotszeilen tragen Erzählnamen samt Menge (E14).
4. **Ablehnungen bekommen erfundene Gründe** (E02, E03). Die Engine nennt „rations: 0/3“, die Erzählung macht daraus eine Lieferbedingung.
5. **Freitext-Zahlungen sind dreistufig:** Planner, Karte, `#pay`. Kleinkäufe ohne Angebot landen als `overreach` (E06, E07).
6. Die .300-Fixes adressieren je einen Originalsatz über neue Wortlisten (AP-05, AP-09, AP-10) oder nur Neuverträge (AP-02).

---

## 6. Reproduktion

- Fälle maschinenlesbar: `[Notizen]/r5_faelle.json`.
- Werkzeuge: `[Notizen]/tools/`:
  - `step.mjs <ivo|linn|mara> <step…>`: Eingabe, Antwort, Events.
  - `supply_probe.mjs`, `goods_probe.mjs`, `booked_probe.mjs`, `t88_probe.mjs`, `counter_probe.mjs`: Proben gegen .300.
  - `u30.mjs`, `u32.mjs`, `u33.mjs`: Auszüge aus den Original-jsonl.
  - `tradeturns.mjs`, `quant.mjs`: Zählungen.
- Alle Proben laden Produktinhalte über `loadProductContent` (tests/helpers.js:42) und falten mit `foldChat` (src/host.js). Es gibt keine Netzwerkzugriffe.
