# V5 · Handel als mechanischer Spielmodus mit narrativer Rahmung

Stand 16.12.2026. Produkt A0 = 8a840f39 (4.3.0-c.6.6.300), Pfade relativ zu `avereth-engine/`.
Kennzeichnung: **[C]** selbst im Code oder per Probe geprüft · **[N]** aus den Notizen R1–R8 übernommen · **[E]** Einschätzung.
Proben liefen nur in der eigenen Worktree `probe_V5/wt` (detached 8a840f39, `git status` leer, nichts committet):
`probe_V5/tools/v5_probe.mjs` → `v5_probe.out`; `node --test tests/v4/stage_trade_routine.test.js` dort 21/21 grün [C].
Keine Modell- und keine Netzaufrufe. Andere Varianten wurden nicht gelesen.

---

## 0. Kernidee und Spielgefühl

1. Sobald Alaric mit einem Händler, Wirt oder Dienstleister handelt (Klick oder Freitext), ist der Zug ein **Handelszug**: Die Gegenpartei hat ein **Engine-Sortiment**, berechnet aus Archetyp, Rangstufe, Region und einem festen Charakter-Modifikator; jedes Geschäft ist eine typisierte Position gegen dieses Sortiment.
2. Freitext bildet der Planner in **einem** Aufruf auf Positionen ab (`trade.buy/sell/service/haggle/accept`, `pay`, `give`); die Bühne erzeugt dieselben Positionen ohne Modell.
3. Die Engine bucht **vor** der Erzählung atomar über die vorhandene Buchungsgrenze (`bookPurchase`/`bookSale`). Preis, Ware, Menge und Eigentum kommen nie aus Prosa; der Extractor meldet keine Angebote, Gebote und Preise mehr.
4. Feilschen ist **ein** Engine-Wurf je Händler, Ware und Spieltag mit gedeckeltem Rabatt. Dienste (Bett, Essen, Überfahrt, Heilung, Lehre, Anfertigung) kommen aus einem kleinen Dienstkatalog mit Spielwirkung. Freie Zahlungen und Geschenke bucht die Engine direkt aus dem Betrag im Spielertext, ohne Karte.
5. Der Narrator spricht danach 1–3 Sätze Händlerstimme zur Quittung, bei Bühnenroutine nichts; er nennt keine Preise, Waren oder Mengen außer denen auf Quittung und Sortiment.

**Bild:** das Händlerfenster eines klassischen CRPG. Man spricht die Händlerin an, auf der Bühne öffnet sich ihr Sortiment mit festen Preisen. Man klickt oder schreibt einfach weiter; die Antwort ist eine Quittung und ein Satz in ihrer Stimme.

```
Spieler:  „Mira, zwei Heiltränke bitte – und für 15 Gold nehme ich noch einen Manatrank.“
[HANDEL · Mira, Alchemistin (geschäftstüchtig)]  Gekauft 2 × Heiltrank  −52 Gold
[FEILSCHEN · Manatrank 22 → Gebot 15 · Wurf 31 ≤ 50 gelungen]  Miras letztes Wort: 18 Gold (offen, bis du gehst)
Mira:     „Fünfzehn? Für Mondwasser aus dem Sumpf? Achtzehn, und ich lächle dabei.“
Spieler:  „Abgemacht.“
[HANDEL]  Gekauft 1 × Manatrank  −18 Gold · Beutel 238 Gold
Mira:     „Nicht alles auf einmal trinken.“
```

---

## 1. Wer entscheidet was? (Übergabetabelle)

| Frage | Eingabe (Text/UI) | Planner | Engine (vor Erzählung) | Narrator | Extractor | Fold | HUD/Bühne | Folgezug/Revision |
|---|---|---|---|---|---|---|---|---|
| Angebot/Sortiment | „Was hast du?“ / Knopf Handel | sieht WARES der anwesenden Händler | `catalogOf(seller)` (Projektion) | bekommt WARES nur als Hintergrund, listet nicht | meldet einmal `person.trade` (Archetyp-Enum) | keine Lagerbank | dasselbe Sortiment | gleicher Tag → gleiches Sortiment |
| Preis | höchstens eigene Zahl (`offer_gold`) | übernimmt nur die Spielerzahl | **einzige** Autorität: Katalogpreis, ggf. Feilschwurf | spricht nur Quittungszahlen | – | `transaction.completed.gold` | Katalogpreis | deterministisch |
| Warenidentität | Wort oder Zeile | wählt `sku`/Objekt-ID aus WARES | prüft gegen Content-Enums | Erscheinungsname frei (nur Darstellung) | – | `object.sku`, `goods` | Katalogname | ID statt Name |
| Menge | Zahl / Stepper | `qty` | Standardware unbegrenzt (ENT-438), Einzelstück 1 | – | – | – | Stepper | – |
| Zustimmung | Kaufverb / Klick | `trade.buy` vs. `trade.haggle` (Frage) | über Blindgrenze → Quote statt Buchung | – | – | `trade.quoted` | Quote-Knopf | Quote verfällt beim Gehen |
| Buchung | – | – | `bookTrade` je Gegenpartei atomar | erzählt nur Gebuchtes | – | Events am Spielerrecord | Quittungspanel | Swipe ändert nichts, Edit löst neu |
| Lieferung/Leistung | ggf. „dann schlafe ich“ | `rest`/`go` als eigene Schritte | `service.granted` + Wirkung | erzählt die Leistung | – | `lodging`, `ticket` | Statuszeile | Ticket verbraucht `go` |
| Eigentum danach | „nehme sie zurück“ | `take` | `owner` fremd → Quote statt Take | verschiebt keinen Besitz | `object.move` fremden Eigentums nur durch Eigentümer | `object.owner` | „gehört Mira“ | – |

Gegenüber heute [N R3 D1–D3, R8 §4.8]: drei Preisautoritäten werden eine, drei Buchungszeitpunkte (vor, nach Erzählung, `#pay`) werden einer, Theke und Freitext lesen dasselbe Sortiment. Heute liest der Planner-Katalog nur `s.offers` (`src/v4/interpret.js:171-175` [C]), die Thekenpreise sieht nur die UI (`counterQuotes`, `src/v4/counter.js:170-223` [C]).

---

## 2. Datenmodell

**2.1 Neue bzw. geänderte Felder und Events**
- `entities[id].trader = {archetype, by, turn}` über Event `trader.set`. `archetype` ∈ `content/trade.json` (Start: alchemist, smith, armorer, arcane, general, parts_buyer, inn, healer, teacher, ferry, curio). Quelle: neues Enum-Feld `trade` im Extractor-Delta `person` (hat heute `role` als freien Text, `content/deltas.json` [C]); ersatzweise `trade.open {with, as}` des Planners beim ersten Handel; die Engine setzt es für Gilde und Tor. **Kein Wortabgleich** – ersetzt die drei Händlererkennungen `ROLE_TRADES/shopKind/venueOf` (`counter.js:19-67, 156-168` [C]), `GEAR_WORDS/venueStep` (`settlement.js:150-182` [N]) und `openEquipmentStock`-Regex (`items.js:647-668` [C]).
- `places[id].trader = {archetype}`: Theke ohne benannte Person (Schankfenster, Anleger); Gegenpartei `venue:<place>`, analog zum Torverkäufer `gate` heute [N R2 #26].
- Abgeleitet, nicht gespeichert: `temper = TEMPERS[hash(seed,id) % 4]` (großzügig 0,9 / fair 1,0 / geschäftstüchtig 1,1 / gierig 1,25) und `tier` aus Siedlungsgröße bzw. Tag `trade-rank:` (wie `counter.js:190-192` [C]).
- **Sortiment als Projektion:** `catalogOf(s, content, seller) → {wares:[{sku, name, unit_gold, stock:'open'|n, goods?}], buys:[{class, pct}], services:[{service, unit_gold, effect}], curio}`.
  - `unit_gold = round(base(sku, tier) × temper × region)`.
  - `base` aus vorhandenen Formeln: Tränke `itemProfile.value_gold` (Heiltrank 24, Mana 20, Ausdauer 15), Ausrüstung `gearRetailPrice` (Dolch 48/80/140, feines Schwert F/E/D 140/350/420), Beute `value_gold`, Ankauf 75/50 % aus `resale` (`counter.js:114-133`) [alle C, Probe A].
  - Für Grundwaren und Dienste gibt es **heute keinen Enginepreis** (Seil, Fackel, Ration, Lampenöl, Decke, Wasserschlauch, Pfeile, Bett, Mahlzeit, Überfahrt) [C, Probe A; N R1 §2.1]. V5 braucht dafür eine neue Tabelle `content/trade.json` (≈ 40 Zeilen).
- `objects[id]`: neu `owner` (fehlt = herrenlos), `sku`, `goods: ['provisions']`; beim Katalogkauf gesetzt, beim Verkauf `owner` = Käufer.
- `trade.quoted {id, seller, at, line:{sku|object, qty, dir}, gold, cause:'haggle'|'blind_limit'|'owned'}`, `trade.quote.closed {id, status}`.
- `trade.haggled {seller, key, day, chance, roll, result, gold}`: ein Wurf je (Händler, Ware, Spieltag).
- `transaction.completed` bekommt `kind: buy|sell|service|pay|gift` und `lines[].sku`; `coin.changed` bleibt.
- `ticket.issued/used` (Überfahrt), `commission.ordered/ready` (Anfertigung), `trade.listed {seller, sku:'curio.<hash>', name, tier, unit_gold, week}` (Kuriosum auf Nachfrage).

**2.2 Entfällt:**
- Erzähl-`offer.created` aus `world.js` und `bid`;
- `offer.closed repriced`;
- `decision.opened` der Arten purchase, sale und payment;
- die `#pay`-Routen offer, sale, receipt und free;
- `overreach` für Käufe;
- etwa 40 Statuslabels wie `PRICE CONFIRMED`, `PRICE OPEN`, `NOT A BINDING OFFER` [N R7 §1.5].

**2.3 Event-Log + Fold.**
- Alle Events stehen am Nachrichtenrecord (`src/host.js:7-9` [C]). Das Sortiment ist eine reine Funktion des gefalteten Zustands (seed, Uhr, Verkäufe, Listungen), wie heute die Theke: „Quotes are projections of the folded offer ledger, never a saved shop inventory“ (`counter.js:1` [C]). Damit gibt es keine zweite Zustandsbank (V4).
- Die Buchungsgrenze bleibt unverändert. Die Engine materialisiert die gewählte Zeile als `offer.created {stock:'catalog'}` auf einer privaten Kopie und übernimmt sie nur zusammen mit einer erfolgreichen Buchung. Genau so arbeitet die Theke schon: „Projected stock becomes a real offer only together with a successful booking“ (`src/v4/commands.js:2602-2612` [C]).

**2.4 Revisionsfestigkeit (ENT-470).**
- Jede Buchung entsteht vor der Erzählung und steht im Record der Spielernachricht. Swipe und Regenerate tauschen nur Prosa. Bei reinen Handelszügen läuft kein Extractor, also kann eine neue Antwort keinen Handelsfakt ändern.
- Für die Routine ist das heute schon getestet [C]:
  - `tests/v4/stage_trade_routine.test.js:59-62`: normal, swipe und regenerate ergeben einen identischen Zustand;
  - `:384-401`: Regenerate und Swipe stellen genau eine kombinierte Buchung wieder her.
- Edit der Spielernachricht löst den Zug neu auf. Der Feilschwurf ist eine reine Funktion von (seed, Händler, Ware, Tag); Edit und Swipe können also nicht neu würfeln [C, Prototyp E].

---

## 3. Ein gemeinsamer Basismechanismus?

| Mechanismus | Bereiche |
|---|---|
| **M1 Katalogposition** (Position gegen Engine-Sortiment, Preis aus Katalog oder Quote, atomar je Gegenpartei vor der Erzählung) | Kauf, Verkauf, Mengen, Angebote, Preise, Qualitätsstufen, Feilschen (ändert nur den Preis über eine Quote), Dienste, Unterkunft, Mahlzeiten, Reisen (Dienst + Ticket), Kombinationen, Abbruch |
| **M2 Übertragung ohne Gegenleistung** (`pay`/`give`, sofort, Betrag aus Spielertext, Empfänger anwesend) | Geschenke (Gold **und** Gegenstand symmetrisch), freie Zahlungen, Trinkgeld, Bestechung (ohne Erfolgsgarantie) |
| **M3 Engine-eigene Abrechnung** (unverändert) | Questlohn, Gruppenanteil, Beute, Kapitulation, Fracht |

**Echte Sonderlogik bleibt:**
- Lebenszyklus von Leistungen: Behandlung, Lehre, Ticket, Anfertigung (`trade.js:953-1035` [N]).
- SUPPLY-Prüfung, aber typisiert über `goods` statt über Namen.
- Geschenke NSC → PC aus der Erzählung über `giftFree` (`world.js:4104-4175` [C]). Das ist kein Handel und bleibt Extractor-Pfad.
- Eigentumsprüfung bei `take` und bei Extractor-Bewegungen.
- Kuriosum-Budget je Händler und Woche.

---

## 4. Szenarien

Aufrufzählung: Planner / Narrator / Extractor. „Kurzmodus“ heißt: reiner Handelszug, Narrator mit 1–3 Sätzen und ohne Extractor.

**S1 Heiltrank per Freitext** – „Ich nehme einen Heiltrank.“ beim Alchemisten.
- Ablauf: Planner sieht `WARES npc.mira: potion.hp Heiltrank 24 …` und gibt `trade.buy{seller, sku:'potion.hp', qty:1}`. Der Preis liegt unter der Blindgrenze, also wird direkt gebucht. Danach Kurzmodus.
- Aufrufe: **2** (Planner, Narrator kurz); 1 bei Erzählung „aus“; Bühne 0. Heute: WANTS ohne Preis, ≥ 6 Aufrufe in ≥ 2 Zügen [N R4 C3].
- Gebucht: −24 Gold, Objekt mit `sku`. **Probe B [C]:** derselbe typisierte Akt über die heutige Routinegrenze ergibt 0 Modellaufrufe, Gold 380→356, ein `transaction.completed`.
- Risiko: falsche SKU (Mana statt Heil); sichtbar auf der Quittung, Edit macht es rückgängig. Ohne Archetyp hat die Alchemistin kein Sortiment und es kommt „handelt nicht“.

**S2 Mengenkauf SUPPLY** – „Drei Rationen für die Karawanenküche.“ beim Krämer.
- Ablauf: `trade.buy{sku:'prov.ration', qty:3}` → 3 × Tabellenpreis → Objekt `Ration` ×3 mit `goods:['provisions']`, `use:'food'`. „Three hardtack parcels, sealed in oil-paper“ ist nur noch Erzählname. SUPPLY prüft zuerst `o.goods`. Das ist eine Zeile in `goodsWhy` (`items.js:631-638` [C]); heute liest `keepsLong` nur den Namen (`items.js:623` [C]).
- Aufrufe: 2/1/0. Gebucht: −3 Gold [E], 3 Einheiten, die für SUPPLY zählen. B07 ist damit strukturell erledigt.
- Risiko: Der Spieler verlangt „Pökelfleisch“ ohne eigene SKU → `trade.request` → Krämer bietet Klasse `prov` an oder lehnt ab.

**S3 Verkauf Monsterteile und Beutewaffen** – „Ich verkaufe die Wolfsfelle und die zwei Säbel.“ beim Aufkäufer.
- Ablauf: zweimal `trade.sell{buyer, object, qty}`. Felle gehen zu 75 % (`resale`). Waffen kauft dieser Archetyp nicht (`buys`); die Zeile wird mit festem Grund abgelehnt („der Schmied kauft Waffen“).
- **Probe C [C]:** 8 Felle → +88 Gold, 0 Aufrufe. T88: Engine 123 statt erzählter 37–42; L61: Engine 4 statt 7 [N R5]. Der Spieler bekommt also teils mehr, teils weniger; das ist eine Balancefrage, die einmal im Content entschieden wird.
- Aufrufe: 2/1/0. Risiko: Der Narrator nennt trotz Verbot eine andere Zahl. Dann ist die Prosa falsch, das Buch aber richtig.

**S4 Ausrüstungsladen (L14)** – „Ich sehe mir die Dolche an.“ und danach „Ich nehme das Jagdmesser.“
- Ablauf:
  - `trade.browse` öffnet das Sortiment: Dolch crude 48, common 80, fine 140, Messer 80 [C, Probe A].
  - Der Narrator beschreibt Laden und Schmied ohne Zahlen. Die Liste erscheint als Panel, nicht als Prosa.
  - Danach `trade.buy{gear:{base:'knife',quality:'common'}}` mit 80 Gold. Gebucht wird direkt, weil der Preis in dieser Sitzung gezeigt wurde; sonst entstünde eine Quote.
- Aufrufe: browse 2 (Bühne 0), Kauf 2/1/0.
- Gebucht: −80. Die L14-Divergenz (Prosa 8, Buch 80) entfällt, weil der Narrator keine Preisliste mehr verfasst.
- Risiko: Der Narrator gibt Eigennamen („River Blade“). Der Planner ordnet sie über den Verlauf zu; bei Mehrdeutigkeit kommt eine Kandidatenauswahl ohne Modell. Heute findet „River Blade“ keine Zeile [N R8 §4.1].

**S5 Feilschen und Gegenangebot** – „Für 30 Gold nehme ich es.“ (crude Dolch, 48).
- Ablauf: `trade.buy{sku, offer_gold:30}` mit 30 < 48 löst `trade.haggled` aus. Die Chance hängt vom Charakter des Händlers ab, optional auch von WIL/PER über `resolveCheck` (`src/checks.js:17` [C]).
  - Erfolg: Gegenangebot max(30, ⌈48 × 0,8⌉) = 39 als `trade.quoted`. Es wird nicht gebucht, weil 39 > 30. Die Buchung folgt erst mit „Gut, 39.“ (`trade.accept{quote}`) oder einem Klick.
  - Misserfolg: Quote 48, und heute wird nicht mehr gefeilscht.
- **Prototyp E [C]:** Tag 12/13 Wurf 67/76 > 55 → abgelehnt; Tag 14 Wurf 9 → Quote 39, bei Gebot 40 sofort Deal; ein zweites Gebot desselben Tages nutzt denselben Wurf.
- Aufrufe: 2 + 2 über zwei Züge, Bühne 0. `offer_gold` ist Obergrenze; damit gilt ENT-361 [N].
- Risiko: „30 Gold?“ als Frage muss `trade.haggle` sein. Selbst bei Verwechslung entsteht nur eine Quote, keine Buchung über 30. Ein inhaltliches Gegenangebot („gib die Felle dazu“) gibt es nicht.

**S6 Gasthaus: Zimmer, Abendessen, Schlaf** – „Ein Zimmer und etwas zu essen, dann schlafe ich.“
- Ablauf: `trade.service{lodging}`, `trade.service{meal}`, `rest{sleep, needs}`.
  - Beide Dienste gehen als ein Korb. `service.granted lodging` setzt `state.lodging` (`src/v4/domain.js:311` [C]).
  - Die Mahlzeit bekommt neu eine Wirkung, etwa STA voll und `well_fed` bis zur nächsten Rast [E]. Heute hat sie keine [N R8 §4.5].
  - Die Rast-Reihenfolge `roomFirst` gibt es schon [N R2].
- **Probe D [C]:** Bett und Essen als ein Korb über die heutige Grenze: −19 Gold, `service.granted` lodging+meal, `lodging` gesetzt, 0 Aufrufe.
- Aufrufe: **3**. Schlafen ist kein reiner Handelszug; der Handel selbst kostet nichts zusätzlich.
- L77 entfällt: Das Essen ist ein gebuchter Dienst, keine erzählte Zahlung. Gibt es keinen Wirt, ist `venue:<inn>` die Gegenpartei.
- Risiko: Ein neu erzähltes Gasthaus ohne Archetyp. Dann wird kein Dienst gebucht, und der Narrator bekommt „NOT BOOKED – no inn known here“.

**S7 Freie Zahlung (I47/I52)** – „Ich gebe ihm zwei Gold für die Auskunft.“
- Ablauf: `pay{to, gold:2, for}` wird sofort gebucht (`coin.changed` + `transaction.completed kind:pay`), wenn drei Bedingungen gelten: Empfänger anwesend, Zahl steht im Spielertext, Börse reicht. Keine Karte, kein `#pay`.
- I52 („One gold for this afternoon?“ an den Lehrer) wird zu `trade.service{seller:volker, service:'training', offer_gold:1}` gegen seinen Katalogpreis: gebucht oder Quote. Eine Kupferforderung kann nicht entstehen, weil der Narrator den Lehrpreis nicht mehr setzt.
- Aufrufe: **3** als normaler Gesprächszug, Zahlung ohne Zusatz. Heute: 3 + `#pay`-Zug, in II-B nie bezahlt [N R5 E06].
- Risiko: Eine Frageform wird als Zahlung gelesen; der Rückweg ist Edit. Der NSC kann bezahltes Geld mechanisch nicht mehr ablehnen.

**S8 Questbelohnung, Gruppenanteil, Warenübergabe** – Abgabe am Gildenschalter.
- Ablauf: unverändert (`quest.turn_in`, `deskHandover` AP-02, `party_rewards`) [N R2 #29/#30]. Neu ist nur, dass gekaufte Ware `goods` trägt; B07 (give vor turn_in, Name zählt nicht) kann deshalb nicht entstehen.
- Aufrufe: HUD 0, Text 3. Gebucht wie I265 [N R5 §3].
- Risiko: keines neu. Alte Verträge ohne `goods` bleiben alt, nach Kanon V7 braucht es keine Migration.

**S9 Geschenk an NSC** – „Ich schenke Lisbet fünf Gold und den alten Dolch.“
- Ablauf: `pay{gold:5, for:'gift'}` + `give{object}`, beide sofort. Heute geht der Gegenstand sofort, Gold nur per Karte [N R8 §4.7]. Der Dolch bekommt `owner: lisbet`, bei Gefährten bucht die Engine ihre Börse.
- Aufrufe: 3 (normaler Zug).
- Risiko: Der Narrator lässt sie ablehnen. Er bekommt „the coin is hers now“; eine Rückgabe ist ein Geschenk der Eigentümerin und damit erlaubt.

**S10 Kombination** – „Ich verkaufe die Felle, kaufe ein Seil und nehme ein Zimmer.“
- Ablauf: Je Gegenpartei bildet die Engine einen atomaren Korb, in beiden Richtungen. Gegenparteien werden unabhängig und in Nachrichtenfolge gebucht, Verkauf vor Kauf. Ist niemand passend anwesend, gibt es eine feste Ablehnung je Zeile.
  - Beispiel beim Krämer: Seil gebucht; Felle „hier kauft niemand Felle“; Zimmer „hier vermietet niemand“.
- Aufrufe: 2 im Kurzmodus.
- Heute: kein atomarer Mehrfachkauf außerhalb des HUD-Korbs [N R8 W11]; die UI erlaubt einen Korb je Person und Richtung [N R4 §3].
- Risiko: Teilerfolg. Die Quittung nennt jede abgelehnte Zeile mit Grund.

**S11 Abbruch und Rückkehr** – „Zu teuer, ich gehe.“
- Ablauf: `trade.end` + `go`; offene Quotes werden `expired`, nichts wird gebucht.
- Rückkehr:
  - Der Preis ist gleich (deterministisch), der Feilschwurf des Tages bleibt.
  - Am nächsten Tag gibt es einen neuen Wurf, Kuriosa bleiben bis zur Wochenrotation.
  - Die heutige Thekensperre durch offene Kaufentscheidungen (`counter.js:69-74` [C], Lebensdauer [N R8 §1.5]) entfällt, weil es keine purchase- oder sale-Entscheidungen mehr gibt.
- Aufrufe: 2–3. Risiko: Der Händler kann nicht von sich aus „hinterherrufen“.

**S12 Besitz nach Verkauf (B03/L71)**
- Ablauf:
  - Nach dem Verkauf gilt `owner: clerk`. Legt die Schreiberin die Ware ins Regal (Extractor: NSC → Ort), bleibt der Eigentümer.
  - „Ich nehme die Federn zurück“ (`take`) wird zur Quote `cause:'owned'` zum Katalog-Wiederverkaufspreis; ein Take ist keine Zustimmung zum Zahlen (A3).
  - Extractor-`object.move` fremden Eigentums an PC gilt nur als Gabe des Eigentümers.
- Ursache heute: kein Eigentümerfeld (`domain.js:199-245` [C]) und `wareOnSale` überspringt Gebote (`trade.js:543` [N]).
- Aufrufe: 2. Risiko: Eine erzählte „Rückgabe“ bleibt als Geschenk möglich, so wie heute (`trade.js:544-546` [N]).

**S13 Unikat und Anfertigung**
- **Unikat:** „Der alte Kartograf hat eine seltsame Karte – was will er?“ → `trade.request{seller, what:'seltsame Karte'}`.
  - Archetyp `curio` mit freiem Wochen-Slot → `trade.listed` mit Stufe aus Engine-Wurf und Preis aus Stufentabelle (z. B. selten 60 [E]).
  - Der Name ist der des Spielers bzw. der Erzählung, die Identität die SKU. Mechanische Wirkung keine; die Erweiterung „Karte enthüllt Atlasort“ bräuchte eine eigene Content-Zeile.
- **Anfertigung:** „Mach mir ein feines Schwert.“ → `trade.commission{gear:{base:'sword',quality:'fine'}}`.
  - Preis = Listenpreis × 1,25 = 175, sofort bezahlt (Anzahlung ist HANDEL-15, zurückgestellt).
  - `commission.ordered` mit Fälligkeit +3 Tage; abgeholt wird über `trade.collect`.
- Aufrufe: 2 bzw. Bühne 0.
- Risiko: Ein Händler ohne Kuriosa-Fähigkeit „hat“ in der Prosa eine besondere Ware. Dann wird abgelehnt, und es entsteht ein sichtbarer Widerspruch (siehe §8).

**S14 UI und Freitext abwechselnd**
- Gleicher Mechanismus: dasselbe `catalogOf`, dieselben Preise, dieselbe Buchung. Quotes sind in beiden sichtbar.
- Heute dagegen gibt es Thekenpreise nur in der UI, Erzählpreise verdrängen das Regal (`counter.js:181, 201` [C]), und es gibt zwei UIs mit verschiedenem Buchungsverhalten [N R4 §0].
- Aufrufe: UI 0, Text 2. Risiko: keins strukturell.

**S15 Swipe, Regenerate, Edit** – siehe §2.4.
- Buchungen bleiben bei Swipe und Regenerate unverändert [C, Test].
- Bei Edit wird neu aufgelöst, ein Neuwurf ist ausgeschlossen [C, Prototyp].
- Reine Handelszüge haben keinen Extractor-Anteil, der sich mit der Antwort ändern könnte.
- Risiko: wie heute; Edit älterer Nachrichten entwertet die Folgezüge (ST-Verhalten).

**S16 Spätere Erweiterungen** – jeweils Content-Zeilen, keine Promptregel außer der WARES-Zeile:

| Erweiterung | Umsetzung in V5 |
|---|---|
| regionale Preise | `trade.json regions` (Faktor je Reich bzw. Siedlungsgröße) |
| Rang E/D | Händler-`tier` → `gearRetailPrice` (E 350, D 420 vorhanden [C]) |
| seltene Händler | Archetyp `wandering` mit Kuriosa und Wochenrotation |
| Crafting-Material | Beuteklasse mit `value_gold`; Handwerker kauft zu 100 %, Anfertigung rechnet Material an |

---

## 5. Prompt- und Rollenänderungen

**Planner** [N R3 §2.1, Zahlen Zeichen/4]
- Fällt weg, zusammen ≈ −2,0 k Token je Aufruf:
  - Handelsregeln T ≈ 2.255 Token: MECH 8-trade/8a, Preisbeleg, `agreed_gold`/`max_gold`/`price_evidence`, Beschreibungen von pay/buy/sell/offer.accept mit ≈ 5 k Zeichen, Handels-EXAMPLES;
  - ≈ 400 Token aus HANDOVER (Kommerz in give/pay).
- Kommt hinzu:
  - eine TRADE-Regel, ≈ 180 Token: „map buying/selling/paying to WARES lines; a price alone is no purchase (→ haggle); never invent a sku (→ request)“;
  - neun Befehlsschemata, ≈ 350 Token;
  - dynamisch WARES mit ≈ 60–120 Token je anwesendem Händler, nur wenn einer da ist.

**Extractor**
- Fällt weg, ≈ −1,3 k Token: Deltas `offer` (897 Zeichen) und `bid` (1.128) [C], OFFER_LINE, PRICING und die Handelsteile der deltas-Regeln.
- Bleibt: `coin.gift` für NSC → PC.
- Kommt hinzu: Enum `person.trade`, ≈ 40 Token. In reinen Handelszügen wird der Extractor nicht aufgerufen.

**Narrator**
- Fällt weg:
  - der TRADE-Absatz (Vertrag Z. 136 [C]);
  - PENDING TRADE (342 Zeichen, `context.js:529` [C]);
  - PRICES (513);
  - GEAR MARKET (3.384 Zeichen ≈ 850 Token, bedingt) [N R3].
- Kommt hinzu: Regel TRADE RECEIPT (≈ 100 Token: „1–3 sentences in the trader's voice; name only prices, wares and amounts of the RECEIPT; the shop window shows the wares“), Quittung (≈ 50–100 Token) und ein Charakterwort.
- Kurzmodus: `maxTokens` ≈ 150.

**Hochrechnung II-B [E]:** 41 × 2,0 k + 106 × 1,3 k ≈ 220 k Token, das sind ≈ 6–7 % des Inputs (Basis 3,36 M [N R3]), in jedem Zug.

| Szenario-Typ | heute normal/max [N R3/R4] | V5 normal/max |
|---|---|---|
| Bühnenroutine | 0/0 | 0/0 |
| Freitext, reiner Handel, Angebot bekannt | 3/7 | 2/5 (1/3 bei Erzählung „aus“) |
| Freitextkauf ohne Angebot (S1) | ≥ 6 in ≥ 2 Zügen | 2/5 in 1 Zug |
| Freie Zahlung im Gespräch (S7) | 3/7 + `#pay`-Zug | 3/7, Zahlung +0 |
| Handel + anderes (S6, S9) | 3/7 | 3/7 |
| Feilschen über 2 Züge (S5) | 3 + 3 | 2 + 2, Bühne 0 |

---

## 6. Code

**Entfällt nach dem Rückbau** (Spannen [N R7 §1.3/§5, R1 §6, R8]; Dateilängen [C] `wc`):

| Baustein | Zeilen heute | entfällt [E] |
|---|---|---|
| `src/v4/finance_evidence.js` | 753 | ≈ 680; ein Zahlleser für Spielerbeträge bleibt (`moneyLiteral` 235-311) |
| `src/v4/native_pay.js` | 146 | ≈ 120; die Registrierung wandert in die Gildenroutine |
| `world.js`: `offerLines` 5218-5519, `dealTerms` 5573-5604, `bid` 5664-5770, `saleCard`/`sale` 5854-5913, `receiptCard` 4182ff., Vorab-Käufe 5142-5217 [Starts C] | ≈ 690 | ≈ 650; `giftFree` und `objectMove` bleiben |
| `commands.js`: Helfer 133-418, `bidOfOffer`/`acceptBid` 760-849, Handler pay 2334, buy 2484, sell 2539, offer.accept 2576, offer.decline 2793 [Starts C] | ≈ 860 | ≈ 700; dafür neu `trade.*` ≈ 250 |
| `trade.js` Textabgleich (`selectionWhy`, `acceptanceWhy`, `purchaseLines`, `displayedWare`, `wareOnSale`, `claimsGiven` u. a.) | 1.311 | ≈ 450–520 |
| `interpret.js` `amountErrors`/`financeHints`/`narrowConsent` 272-453 | ≈ 182 | ≈ 150 |
| `counter.js`: Händlererkennung 19-67, `venueOf` 156-168, `replenish` 135-154, Sperre 73 [C] | 246 | ≈ 90; der Rest geht in den Katalog auf |
| `settlement.js` AP-09, `items.js` `standardGearFields`/`creativeGearProfile`/`gearOfferWhy`/`priceAudit`/`gearMarketText` | ≈ 150 | ≈ 140 |
| `context.js` PRICES/GEAR MARKET/TRADE HERE NOW/PENDING; `extract.js` Schema 62-78, `totalOnly` | ≈ 110 | ≈ 100 |
| `src/ui_trade.js` (klassischer HUD-Handel, immer erzählt) + Revisionslogik in `trade_input.js` | 192 + 216 | ≈ 300 |
| **Summe** | | **≈ 3.400–3.800** |

**Bleibt:**
- `bookPurchase` 826-951 und `bookSale` 1144-1217 als einzige Buchungsgrenze;
- `linePrice`/`pickLines`/`pricePositions` 220-277;
- Behandlung und Lehre 953-1035;
- Gilde, `party_rewards`, Beute, Kapitulation;
- `giftFree`, `objectMove` (plus Eigentum);
- `resale`, `localTradePanel` 225-246 und die Bühnen-UI.

**Neu (≈ 1.100–1.300 Zeilen [E]):**

| Baustein | Zeilen |
|---|---|
| `src/v4/shop.js` (Archetypen, `catalogOf`, Temperament, Region, Bestand, Kuriosa) | ≈ 300 |
| `content/trade.json` | ≈ 150 |
| Handler `trade.*` und `pay`/`give` direkt | ≈ 250 |
| Feilschen | ≈ 60 |
| `owner` in Fold, take und Extractor | ≈ 80 |
| Dienstwirkungen (Mahlzeit, Ticket in `go`, Anfertigung) | ≈ 150 |
| Planner-/Narrator-Blöcke und Kurzmodus inkl. Extractor-Überspringen | ≈ 100 |
| Bühne: Sitzung automatisch öffnen, Quotes | ≈ 100 |

Der Kurzmodus braucht einen **neuen Laufzeitzweig**. Heute akzeptiert die Routine nur ein Label, das exakt der Spielernachricht entspricht (`src/v4/runtime.js:968-975` [C]); Planner-Befehle können projizierte Thekenzeilen nicht ansprechen.

**Tests:** Stufe K umfasst 114 Dateien mit 1.142 Tests, davon sind ≈ 53 % Kategorie (b) „LLM-Handelsdaten“ [N R7 §3]. Großflächiges Umschreiben ist ausgeschlossen. Darum:
1. V5 läuft nur bei `rulesetOf(s) >= 3`, also in neuen Kampagnen; das Muster gibt es schon (`counter.js:70` [C]). Alle Tests und Replays mit Ruleset 2 bleiben unverändert grün.
2. Dazu kommen neue V5-Tests: ≈ 15 Dateien mit ≈ 150 Fällen, darunter die Originalfälle aus §9.
3. Erst nach der Abnahme folgt eine eigene Nutzerentscheidung, den Ruleset-2-Handel mit seinen Tests zurückzubauen (ENT-415/V9).

Kosten: Bis dahin wächst der Code um ≈ +1.200 Zeilen. Der Wegfall von ≈ 3.400–3.800 Zeilen kommt erst mit dem Rückbau.

---

## 7. Kanon

| Vorgabe | Stand in V5 | Empfehlung / Nutzerentscheidung |
|---|---|---|
| V1 ENT-409/410 (Engine bucht, Narrator erzählt); V4 (keine zweite Bank, keine zusätzlichen Aufrufe); V2 günstige Modelle | erfüllt, eher verstärkt | – |
| ENT-354/360/361 (Positionen, gemeinsame Grenze, Preisgrenze nie verlieren); ENT-429 (angenommener Kauf geschützt) | erfüllt: `offer_gold` ist Obergrenze, Quote schützt | – |
| ENT-486 Ankauf 75/50 %, Nachschub; ENT-450 Heilung 30 %; ENT-417 nur Gold; ENT-23 keine Marktsimulation | erfüllt; Kuriosa sind Einzelstücke (ENT-438 erlaubt das) | – |
| ENT-470 Revisionen | erfüllt (§2.4) | – |
| **ENT-417 „kreative Waren und Dienste liefert der Narrator“, ENT-439 Listenpreis nur Orientierung, Diskussion 15.12. „keine erfundenen Preislisten“, Kanon L149 Engine-Shop als Alternativentwurf, ENT-36, HANDEL-01** | **verletzt**: Sortiment und Preise kommen nur aus der Engine, Kreatives nur über das Kuriosum mit Enginepreis | **U1:** „Engine-Shop als Hauptweg mit Content-Preistabellen für Grundwaren und Dienste; der Narrator erzählt, bepreist nicht.“ Empfehlung: annehmen, wenn Experiment X1 ≥ 80 % Abdeckung zeigt |
| **ENT-481/HANDEL-19 „narrative Besonderheiten bewahren“, Feilschen und Sonderabreden bleiben Gespräch (ENT-417/486, Kanon L145); Diskussion L31 „nicht auf ein Menü reduziert“; Kanon L354 „Handel bleibt erzählter Zug“** | **teilweise verletzt**: Freitext bleibt als Eingabe vollwertig; Besonderheiten bleiben als Stimme, Charakter, Kuriosum und Erscheinungsname; Sonderabreden sind nicht buchbar; Feilschen ist ein Wurf | **U2:** „Besonderheit = Erzählung um Engine-Fakten; Sonderabreden laufen als Gefallen oder Quest, nicht als Buchung.“ Empfehlung: nur annehmen, wenn der Nutzer den Rollenspielverlust (§8) bewusst in Kauf nimmt |
| **A4/ENT-41/42 (freie Zahlung nur Karte + `#pay`), ENT-425/A9** | **verletzt**: direkte Buchung aus dem Spielerbetrag | **U3:** direkte Zahlung, Edit als Rückweg; Blindgrenze für Käufe ohne genannten Preis (Vorschlag 25 Gold oder 10 % der Börse). Gedeckt durch den Nutzerwunsch HANDEL-03 [N R6 §3] |
| **W9 / Kanon L134/L138 (Atlas und Siedlung erzeugen keine Waren oder Preise)** | Spannung bei `venue:`-Diensten | **U4:** Ein Venue mit Archetyp (erzählt oder Atlasdienst) darf Gegenpartei sein. Beantwortet zugleich die offene Schalterfrage C2-286 [N R6 §4.2] |
| ENT-430 „keine neue Handelsarchitektur“ | verletzt (wie jede Variante) | **U0:** Grundsatzentscheidung |
| A14 (Leistung ≠ Zahlung) | erfüllt: Ticket, Bett und Lehre lösen Folgeakte nicht aus, sie ermöglichen sie | – |

---

## 8. Stärken, Schwächen, Bruchstelle

**Stärken (Steelman)**
- Ein Sortiment, ein Preis, ein Buchungszeitpunkt. Damit verschwinden die Fehlerklassen aus L14, T88, L59/L61, I47/I52, L77 und B07 strukturell, nicht per Wortliste.
- Der Weg, der in II-B schon 13/13 trug (Bühne, 0 Aufrufe [N R5]), wird der Normalfall, und Freitext nutzt ihn mit.
- Weniger Prompt (≈ −2 k / −1,3 k Token), weniger Aufrufe im reinen Handel (2 statt 3–7).
- Etwa die Hälfte der Handelstests der Kategorie (b) wird gegenstandslos.
- Erweiterungen sind Content-Zeilen.
- Klassische CRPGs zeigen, dass feste Läden mit Charakterpreisen und einem Überredungswurf als „gutes Handelssystem“ empfunden werden [E]. User32 wünschte sich direkte Angebotsknöpfe [N R5 E10].

**Schwächen und ehrliche Verluste an Rollenspielgefühl**
1. Der Narrator kann keine mechanisch wirksame Ware erfinden, keinen Preis setzen und keinen Preis ändern: keinen Freundschaftsrabatt, keine Kriegsknappheit, kein „für dich die Hälfte“. Situative Preise müssten Content-Ereignisse werden.
2. Feilschen ist ein Wurf, keine Verhandlung. Tausch, Gefallen statt Geld und „bring mir X, dann gehört es dir“ sind nicht buchbar.
3. NSC können bezahltes Geld oder Geschenke mechanisch nicht ablehnen und nicht „nur Kupfer“ verlangen.
4. Gleichförmigkeit: Alle Alchemisten verkaufen dasselbe, abgesehen von Temperament, Region und Kuriosum.
5. Routinehandel wird Quittung plus ein Satz, nicht mehr Szene. L354 „erzählter Zug“ ist damit aufgegeben.
6. Neu ist eine Abhängigkeit von der Archetyp-Typisierung („Wer ist Händler?“). Sie ist enger als heute, wo jede erzählte Person mit Preis handeln kann.
7. Übergangsweise gibt es doppelten Code (Ruleset 2 und 3).

**Vereinbarkeit mit HANDEL-19/ENT-481**
- Vereinbar: „Routinehandel wie Gildenroutine“ und „Freitext vollwertig“ als Eingabeweg.
- Nicht vereinbar: „narrative Besonderheiten bewahren“ und „kreative Begegnungen nicht auf ein Menü reduzieren“ im mechanischen Sinn. V5 reduziert die **Ergebnisse** jedes Handels auf Sortiment, Quote und Kuriosum.
- V5 braucht deshalb U2 und ist ohne U2 nicht kanonkonform.

**Die eine Stelle, an der V5 am ehesten scheitert: die Erzähl-Katalog-Grenze.**
- Günstige Narratoren nennen Waren, Preise und Händler weiterhin frei (L14-Liste, ivo s331 mit 8 Zeilen, T88). Bisher folgte die Engine der Prosa mit Prüfungen. In V5 muss die Prosa der Engine folgen.
- Wo sie es nicht tut, wird aus „Buch ≠ Prosa, still gebucht“ ein „Prosa verspricht, Engine lehnt ab“: weniger Fehlbuchungen, aber sichtbare Brüche und Frust.
- Ob der Kurzmodus mit Quittungsfakten, das Sortimentspanel und `trade.request` als Auffangnetz diese Lücke klein genug halten, lässt sich offline nicht beweisen, nur eingrenzen (X1, X6). Eine kurze Live-Probe mit günstigem Modell bleibt nötig (Budget ENT-416).

---

## 9. Falsifizierbare Experimente (offline, ohne bezahlte Aufrufe)

**P0 – bereits ausgeführt** [C] (`probe_V5/tools/v5_probe.mjs`, Ausgabe `v5_probe.out`):
- (A) Enginepreise gibt es heute für Tränke und Ausrüstung, nicht für Grundwaren, Dienste und Pfeile.
- (B/C/D) Typisierte Akte über die heutige Routinegrenze buchen S1 (−24), S3 (+88) und S6 (−19, lodging gesetzt) mit 0 Modellaufrufen.
- (E) Der Feilschprototyp ist deterministisch je Händler, Ware und Tag.
- **Nicht** gezeigt: dass ein Planner Freitext so abbildet. Die Probe setzt den typisierten Akt voraus, und der heutige Code verlangt dafür noch die Labelgleichheit (`runtime.js:968-975`).

| # | Eingabe / Originalfall | Erwartetes Ergebnis | Abbruchkriterium |
|---|---|---|---|
| **X1 Katalogabdeckung** | Alle 30 wirtschaftsrelevanten II-B-Eingaben [N R5 §4] plus User30/32/33-Handelszüge. Je Fall wird von Hand der V5-Akt gegen ein aus `trade.json` erzeugtes Sortiment bestimmt (Archetyp aus der bekannten Rolle) | ≥ 80 % der Handelsabsichten landen auf einer Sortimentszeile, einem Dienst oder M2; ≤ 10 % brauchen `trade.request` | < 70 % abbildbar → das Sortiment ist zu eng, U1 nicht empfehlen |
| **X2 Ein-Zug-Buchung mit geskriptetem Planner** | I52, L77, I334/I337, L14, T88, L59/L61 als Fold-Präfix (`foldChat`); V5-Planner-Ausgaben von Hand geskriptet; neuer Laufzeitzweig in der Probe-Worktree | Jede Absicht ist in **einem** Spielerzug gebucht oder deterministisch abgelehnt; Modellaufrufe nach dem Planner ≤ 1 (Narrator kurz); Gold, Objekte und `goods` stimmen | Ein Fall braucht einen zweiten Spielerzug, eine Karte oder einen Extractor-Fakt, um richtig zu buchen |
| **X3 Eigentum (B03/L71)** | `exp_b03_retake.test.mjs` [N R2] plus L71-Bewegung, erweitert um `owner` | Take → Quote statt Rückgabe; Extractor-Move eines fremden Objekts an PC wird abgewiesen; Gold und Ware bleiben konsistent | Irgendein Pfad (take, give, `object.move`, `coerce`) bringt fremdes Eigentum ohne Buchung oder Gabe des Eigentümers zum PC |
| **X4 Revision** | Kauf, Feilschen und Zahlung in einem Zug; danach 3× Swipe, Regenerate, Edit (Betrag geändert), Save/Reload (Muster `stage_trade_routine.test.js:384-401`) | Gold nach Swipe/Regenerate identisch; nach Edit neu gebucht; Feilschwurf unverändert | Eine Revision ändert Gold oder Wurf ohne Edit, oder es entsteht eine Doppelbuchung |
| **X5 SUPPLY typisiert (B07)** | `supply_probe.mjs` [N R5], Kauf als `sku prov.ration` mit `goods`, Erzählname beibehalten | Vertrag ready 3/3 ohne `headOf` und ohne Namensregex | `goodsWhy` braucht weiter `keepsLong`-Namensregex für Katalogware |
| **X6 Divergenz und Promptmaß** | (a) Originalprosa L14/T88/L59/L77/I52 als „ungehorsamer Narrator“ hinter V5-Buchungen geskriptet; (b) Prompts mit `r3_static.mjs` neu gebaut, T-Zeilen raus, V5-Blöcke rein | (a) 0 Buchungen aus Prosa; jede Abweichung ist auf der Quittung sichtbar. (b) Planner −1,5 k Token oder mehr, Extractor −1,0 k Token oder mehr | (a) eine Prosaangabe ändert Gold oder Besitz; (b) Einsparung < 1 k Token je Rolle |

Reihenfolge: X1 zuerst. Fällt X1, ist V5 als Ganzes widerlegt, und nur Teile bleiben übertragbar: `owner`, `goods` aus Kauf, ein Sortiment für Theke und Planner.
