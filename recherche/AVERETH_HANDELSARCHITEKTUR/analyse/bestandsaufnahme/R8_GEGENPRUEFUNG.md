# R8 · Adversariale Gegenprüfung der Notizen R1–R7 (Handel und Zahlung, A0 8a840f39)

Stand 16.12.2026. Produktcode `.300 (8a840f39)` (A0, 8a840f39, 4.3.0-c.6.6.300), Doku `main` (main c998ad7a).
Codeangaben stehen als `Pfad:Zeile` relativ zu `avereth-engine/`. In beiden Repos wurde nichts geändert (`git status --short` ist leer). Es gab keine Netz- und keine Modellaufrufe.

**Kennzeichnung**
- **[S]** = selbst geprüft. Das heißt: Code bei 8a840f39 gelesen, Original-Events selbst ausgewertet, oder Probe bzw. Test selbst ausgeführt.
- **[S-R]** = Probe bzw. Skript eines anderen Lesers von mir erneut ausgeführt. Die Ausgabe habe ich selbst gesehen, die Skriptlogik habe ich nur überflogen.
- **[B]** = aus einer Notiz oder einem Bericht übernommen, nicht nachgeprüft.
- **Wertung** = eigene Einschätzung, keine Tatsache.

**Eigene Hilfsskripte** liegen unter `[Notizen]/tools/r8/`:
- `gear.mjs`: die beiden GEAR-MARKET-Texte und die Listenpreise.
- `ident.mjs`: Warenabgleich über Namen (`wantedLines`, `sameWant`) an Originaldaten.
- `rx.mjs`: Zählung der Regex-Literale und der `RegExp`-Konstruktoren mit acorn.

**Erneut ausgeführt [S-R]:**
- `exp_b03_retake.test.mjs` (R2): 2/2 grün.
- `t88_probe.mjs` (R5): Gebot 123 Gold.
- `r4_sources2.mjs` (R4).
- `l14_accept.mjs` (R1).

**Produkttests [S]:** `tests/v4/ap09_engine_prices`, `ap10_trade_venue`, `ap02_supply_goods` und `ap04_booked_since` ergeben zusammen 14/14 grün.

---

## 0. Kurzfazit

1. Die tragenden Befunde der sieben Notizen halten. Von 15 geprüften Kernbehauptungen sind:
   - **11 bestätigt**,
   - **3 teilweise bestätigt bzw. zu korrigieren**,
   - **1 als Tatsache nicht prüfbar** (Einsparungsschätzung).

   Widerlegt ist im Kern keine. Widerlegt sind aber einzelne Nebenangaben:
   - R3: Ein UI-Kauf im Modus `hud_free` geht nicht an den Planner, er wird abgewiesen.
   - R2: Die Zahl der Regex-Literale stimmt nicht.
   - R7 und R4: Die Zahl der Kartenerzeuger ist zu niedrig.
   - R7: `bookPurchase` hat 5 Aufrufer, nicht 4.
2. **Die gemeinsame Ursache hinter den meisten Befunden ist schärfer als in den Notizen** [S]. Preis, Warenidentität und Eigentum werden aus Namen und Erzähltext erschlossen. Es gibt dafür kein typisiertes Feld:
   - Objekte haben **kein Eigentümerfeld**. Es gibt nur `holder` sowie die Merker `had_pc` und `laid_by_pc` (`src/v4/domain.js:199-245`).
   - Ob etwas „Ware“ ist, entscheidet ein Namensabgleich mit Angebotszeilen (`src/v4/trade.js:539-557`).
   - Die vom Erzähler vergebenen Namen (`appearance`) erreichen weder den Planner-Katalog noch den Erzählerblock noch die UI-Beschriftung.
3. **Neu geschlossene Lücken** (Abschnitt 4):
   - Warenidentität nach der Engine-Umbenennung: „River Blade“ findet keine Zeile.
   - Bestandsgrenze ist die erzählte Losgröße; ENT-438 ist nicht umgesetzt.
   - Händlererkennung ist mindestens dreifach mit eigenen Wortlisten gebaut.
   - Der UI-Knopf „Sortiment erfragen“ gibt dem Erzähler weder Preisregel noch Enginepreise.
   - Dienste: Mahlzeit ohne Spielwirkung, Unterkunft als 24-h-Status, Reisegeld ohne Kopplung an die Reise.
   - Lohn für freie Arbeit ist nur ein belegtes Geschenk.
   - Geschenke sind asymmetrisch: Gegenstand sofort, Gold nur per Karte.
   - Die Lebensdauer der Kauf- und Verkaufsentscheidungen.

---

## 1. Fünfzehn tragende Behauptungen: Urteil und Beleg

| # | Behauptung (Quelle) | Urteil | Kurzbeleg |
|---|---|---|---|
| 1 | L14: Prosa 8/14/22/10, Buch 80/80/140/96. Die Engine überschreibt jeden regulären F-Ausrüstungspreis nach der Erzählung (R1, R3, R5) | **bestätigt** | Events, `world.js:5336-5340`, R1-Probe |
| 2 | Der .300-Fix AP-09 ist ein Wortlisten-Gate am Planner-`go` (R5, R1) | **bestätigt**, verschärft | `settlement.js:157, 166-182` |
| 3 | D6: Planner und Extraktor bekommen andere Ausrüstungswerte und keine F-Listenpreise (R3) | **bestätigt** | `gear.mjs`, `items.js:259-282` |
| 4 | Thekenpreise (`counterQuotes`) sieht nur die UI. Ein Erzählpreis verdrängt das Engine-Regal (R4, R5) | **bestätigt** | grep, `counter.js:181, 201`, R4-Probe |
| 5 | Eine offene Kauf- oder Verkaufsentscheidung schaltet die Theke ab (R4) | **bestätigt**, Lebensdauer ergänzt | `counter.js:69-74`, `arrival.js:125-132` |
| 6 | B03: Verkaufte Ware, die der Käufer auslegt, kann der Spieler ohne Zahlung zurücknehmen (R2) | **bestätigt**, Ursache vertieft | Probe 2/2, `trade.js:543`, `domain.js:199-245` |
| 7 | E04: Die Bewegung eines Gegenstands aus NPC-Hand an einen Ort wird ungeprüft gebucht (R5) | **bestätigt** | `world.js:2888-2890, 5010-5127` |
| 8 | E01: Gekaufter Proviant zählt nicht für SUPPLY. Der .300-Fix ordnet die Warenklasse per Namens-Regex zu (R5) | **teilweise** | `blocks.js:400`, `items.js:77, 620-637` |
| 9 | `pay` bucht nie selbst, es leitet weiter (R2) | **bestätigt** | `commands.js:2334-2483` |
| 10 | Aufrufobergrenzen: Planner ≤ 3, Extraktor ≤ 2, Erzähler ≤ 2; Theke 0 (R3) | **bestätigt**; Nebenaussage zu `hud_free` **widerlegt** | `runtime.js:233-327, 1392-1403, 982-985` |
| 11 | II-B: alle Buchungen über HUD oder Theke, keine über Freitext (R5) | **bestätigt** | eigene Zuordnung der 13 `transaction.completed` |
| 12 | Zählungen der Buchungs- und Kartenstellen (R7, R4, R2) | **teilweise** (Zahlen korrigiert) | grep |
| 13 | `finance_evidence.js` ist eingefroren und wuchs trotzdem um +198/−7; dazu ≈ 169 Regex-Literale in Handelsmodulen (R7) | **bestätigt**; R2-Zahl widerlegt | git, `rx.mjs` |
| 14 | ivo s334: Unbeteiligte Zeilen wurden durch Wortüberlappung als `repriced` geschlossen (R3) | **bestätigt** | Events, `world.js:5291-5293, 5936`, `ident.mjs` |
| 15 | Einsparung von ≈ 1.000 (R1) bzw. 2.700–3.400 Zeilen (R7) durch engine-autoritative Angebote | **nicht prüfbar** als Tatsache | Spannen geprüft; Annahme kollidiert mit Kanon |

### 1.1 L14 – Preisüberschreibung (R1 §2.4, R3 D1, R5 E05) · bestätigt
- **[S] Originalevents** `linn.events.json.gz`: `offer.t8.1` des Verkäufers `npc.the_old_smith` hat vier Zeilen:

  | Zeile | what | appearance | price_gold | said |
  |---|---|---|---|---|
  | l1 | common F-Rank knife | Hunting Knife | 80 | „Hunting Knife — 8 gold“ |
  | l2 | common F-Rank dagger | River Blade | 80 | – |
  | l3 | fine F-Rank dagger | – | 140 | – |
  | l4 | crude F-Rank dagger, qty 2 | – | 96 | – |

  Alle Zeilen haben `evidence.reason: engine_price`. Unklare Felder sind mit – markiert.
- **[S] Code** `src/v4/world.js:5336-5340`: Für `regular && !higherNamed && !creative`, Rang F und `!revised` gilt `price_gold = gearRetailPrice(content,profile) * (l.qty ?? 1)` und `what = gearOfferName(profile)`.
  - `revised` (5328-5331) setzt ein schon offenes Angebot desselben Verkäufers am selben Ort für denselben Artikel voraus.
  - Ein erstes Erzählangebot bekommt deshalb immer den Enginepreis.
  - Weicht der genannte Preis ab, folgt die Systemzeile `PRICE CONFIRMED` (5384-5395).
- **[S] Listenpreise** (`gear.mjs`): crude 48, common 80, fine 140 für Dolch und Messer. 96 = 2 × 48; das bestätigt R1 und R5 (E15).
- **[S-R]** `l14_accept.mjs`:
  - (A) Mit „8 gold“ antwortet die Engine mit CLARIFY „standing offer is 80 … you named 8“.
  - (B) Eine schlichte Annahme ergibt `NOT BOUGHT … 30 gold short`.
  - (C) Ein Stück aus dem 2er-Los kostet −48.

### 1.2 AP-09 ist ein Wortlisten-Gate (R5 E05, R1) · bestätigt, verschärft
- **[S]** `src/v4/settlement.js:157`: `GEAR_WORDS = /\b(?:shop|buy|sell|merchant|smith|blacksmith|gear|equipment|armou?r|weapon|shield|staff|staves|focus|sword|bow|robes?)\b/i`.
  - „dagger“, „knife“, „axe“, „stall“ und „sale“ fehlen.
  - `venueStep` (176-180) verlangt zusätzlich `tradeVenueRe` auf dem Zitat eines aufgelösten `go`.
- **Verschärfung [S]:** Die Asymmetrie ist der Kern.
  - Die Überschreibung in `world.js:5336-5340` gilt **bedingungslos** für jedes reguläre F-Angebot.
  - Ob der Erzähler die Preise vorher sieht, hängt dagegen an der Wortliste auf der Spielereingabe (`gearTradeTurn`, `settlement.js:166-182`; Einbau `src/context.js:1283-1291`).
  - Jede nicht erkannte Formulierung erzeugt deshalb dieselbe L14-Divergenz.
- **[S]** Die Tests ap09 und ap10 sind grün. Sie decken nur die nachgebauten Originalformen ab.

### 1.3 D6 – zwei verschiedene GEAR-MARKET-Texte (R3) · bestätigt
- **[S]** `gear.mjs` mit den Funktionen von A0:

  | | `balance:false` (Katalog für Planner und Extraktor) | `balance:true` (Erzähler) |
  |---|---|---|
  | Funktionsaufruf | `src/v4/catalog.js:600` | `src/context.js:1289-1290` |
  | Werte | crude 4, common 6, fine 8, superior 10, exceptional 12 | 6/10/14/18/22 |
  | Textlänge | 1.823 Zeichen | 3.384 Zeichen |
  | Zeile „Regular F retail …“ | fehlt (Katalogzweig endet in `items.js:271-272`) | vorhanden (`items.js:274-281`) |

- Planner und Extraktor bekommen also veraltete Ausrüstungswerte und keine Preise. Die Preise setzt `world.js` danach selbst.

### 1.4 Thekenpreise nur in der UI; Erzählpreis verdrängt das Regal (R4 §4, R5 Nr. 4) · bestätigt
- **[S] grep:** `counterQuotes` wird nur importiert von:
  - `src/trade_input.js:2`, verwendet in `counterOffers` (82-86) und `tradeDraft` (136);
  - der UI `src/ui/stage/guild-trade.js:257`.
- Kein Leser in `context.js`, `catalog.js` oder `interpret.js`. Erzählerblock und Planner-Katalog lesen nur `s.offers`:
  - Erzählerblock: `tradeHere`, `src/context.js:977ff`.
  - Planner-Katalog: `src/v4/interpret.js:174`.
- **[S] Verdrängung:**
  - Das Regal gibt es nur bei `!history.length` (`src/v4/counter.js:201`).
  - Den Spezialistenbestand gibt es nur bei `!history.some(o=>!o.stock)` (`counter.js:181`).
- **[S-R]** `r4_sources2.mjs`: Erzählt der Alchemist einen Heiltrank für 8 oder 60 Gold, verkauft die Theke still zu 8 bzw. 60 Gold (`routine=true`) statt zu 24.
- **[S-R]** `t88_probe.mjs`: Das Enginegebot liegt bei 123 Gold für dieselben 11 Posten, die die Erzählung für 37/39/42 Gold handelte.

### 1.5 Thekensperre durch offene Entscheidungen (R4) · bestätigt, Lebensdauer geschlossen
- **[S]** `src/v4/counter.js:69-74`: `available()` verlangt `!s.decisions?.some(d => d.kind === 'purchase' || d.kind === 'sale' || d.party === party)`.
  - Der Ort wird nicht geprüft.
  - Damit ist jede projizierte Theke und jedes `ordinaryOffer` gesperrt (93-112, 170-172).
- **Lebensdauer** [S], die bei R4 offen war: Eine `purchase`- oder `sale`-Entscheidung bleibt über mehrere Züge bestehen. Sie schließt nur in diesen Fällen:
  - beim Verlassen des Ortes (`src/v4/arrival.js:125-132`);
  - bei ausdrücklicher Reise (`src/v4/world.js:3194-3196`);
  - bei passendem Kauf (`src/v4/commands.js:2734`);
  - bei einer gleichen neuen Anfrage (`commands.js:773`);
  - bei Abgleichsfehlern nach der Erzählung (`world.js:5480, 5498, 5504f.`).
- Gebucht werden darf sie aber nur im Zug ihrer Entstehung: `consent.turn !== s.turn` → Fehler (`src/v4/trade.js:837`).
- **Wertung:** Ein Freitext wie „I want rope“ ohne Preis kann die Theke am Ort für viele Züge abschalten, ohne selbst noch buchbar zu sein.

### 1.6 B03 – Rücknahme ohne Zahlung (R2 §2) · bestätigt, Ursache vertieft
- **[S-R]** `exp_b03_retake.test.mjs`, 2/2 grün:
  - Der Käufer legt die gekaufte Pfeife ins Regal; das wird angenommen.
  - TAKE des Spielers → `resolved`. Gold 88 → 88, die Pfeife ist wieder bei pc.
- **[S]** `src/v4/trade.js:543`: `if (offer.bid || …) continue;`. `wareOnSale` kennt Gebote nicht.
- **Tiefere Ursache [S]:** Es gibt kein Eigentümerfeld (`src/v4/domain.js:199-245`).
  - Eigentum wird aus `holder`, `had_pc`/`laid_by_pc` und einem Namensabgleich mit Angebotszeilen erschlossen (`trade.js:527-557`).
  - Kopfkommentar dort: „anything no offer names stay free to take“.
- **Folge [S]:** R5s Vermutung zu E04/L71 (die zurückgelegten Federn wären wieder nehmbar) ist durch R2s Experiment derselbe Mechanismus. Die Vermutung ist damit belegt.

### 1.7 E04 – Bewegung aus NPC-Hand an einen Ort ungeprüft (R5) · bestätigt
- **[S]** `src/v4/world.js:2888-2890`: Im `case 'object.move'` blockiert nur `party_custody`.
- **[S]** `objectMove` (5010-5127) prüft nur in diesen Fällen:
  - Ziel ist `pc` (5022-5110);
  - Halter ist `pc` (5072f.);
  - fehlende Objekte und Mengen (5032-5044).
- Für NPC → Ort folgt nach diesen Prüfungen direkt `emit` (5121).

### 1.8 E01 – SUPPLY und Warenklasse (R5) · teilweise
- **[S] bestätigt:**
  - `src/v4/quests/blocks.js:400`: Ohne `o.goods` gilt `headOf(x.name) === headOf(o.what)`.
  - `headOf` (`src/v4/guild.js:673-677`) nimmt das letzte Wort vor einem Relationswort. Für „three hardtack parcels, sealed …“ ist das „sealed“.
  - Nur neue Verträge erhalten `goods: 'provisions'` (`src/v4/quests/families/field.js:113`).
  - Test ap02 ist grün.
- **Korrektur [S]:** R5 schreibt, die Food-Klasse werde bei der Prüfung über den Namen nachberechnet. Das stimmt nur halb.
  - `useOf` liest zuerst das gespeicherte `o.use` (`src/v4/items.js:77`).
  - Nur `keepsLong` liest bei der Prüfung den Namen per Regex (`items.js:623`).
  - Bei der Objekterzeugung entsteht `use` allerdings selbst aus dem Namen.
  - Die Klasse bleibt also ein Wortlistenurteil, nur zu einem anderen Zeitpunkt.

### 1.9 `pay` bucht nie selbst (R2) · bestätigt
- **[S]** `src/v4/commands.js:2334-2483`: Im Handler gibt es kein `status: 'resolved'`. Er gibt weiter an:
  - `offer.accept` (2399, 2469, 2475f.),
  - `buy` (2471),
  - `paymentProposal` (2482).
- Allein für die Gildengebühr gibt es vier fallbezogene Sonderwege mit Fall-IDs im Kommentar: D1/ENT-428, KR2-02, P1-HAN-02, `plainPay` (2364-2400).
- **Ergänzung:** `pay` kann also sehr wohl buchen, aber nur indirekt.

### 1.10 Modellaufrufe pro Rolle (R3 §3) · bestätigt; Nebenaussage widerlegt
- **[S] Planner** `src/v4/runtime.js:233-327`, höchstens drei Aufrufe:
  - `plan`;
  - Transportfehler → genau ein `plan_recovery` (243);
  - ungültige Antwort → `plan_repair` (268), bei zwei leeren Antworten ein drittes `plan_recovery` (295);
  - Hinweise → ein `plan_repair` (312).
- **[S] Extraktor:** `extract` plus höchstens ein `extract_emergency` (1392-1403).
- **Erzähler:** Laut `src/v4/narrator_recovery.js:52-63` ist höchstens ein weiterer Versuch erlaubt (`attempts: 1`). Den Ablauf in `index.js` habe ich nur stichprobenhaft gelesen.
- **Widerlegt (R3 Fall b):** „im Modus hud_free zusätzlich Planner 1–3“ gilt **nicht** für einen Kauf.
  - [S] `runtime.js:982-985`: Eine Auswahl `trade.accept` mit `mode !== 'hud_roleplay'` wird abgewiesen mit „Preis und Menge ausdrücklich bestätigen …“.
  - Der Composer setzt `hud_free`, sobald Zusatztext ohne Häkchen dasteht. Bei `trade.accept` lehnt er das schon vorher ab (`src/action_composer.js:219-226`).
  - `hud_free` mit Planner bleibt nur für `trade.ask` (Gebot oder Sortiment erfragen) möglich.

### 1.11 II-B: null Freitextbuchungen (R5 §0.2) · bestätigt
- **[S]** Eigene Zuordnung aller `transaction.completed` aus den Original-Chats:

  | Kampagne | Transaktionen | davon Gold |
  |---|---|---|
  | ivo | 9 | 20, 30, 45, 80, 90, 145+72, 135, 3 |
  | linn | 3 | 20, 30, 7 |
  | mara | 1 | 20 |

  Alle 13 liegen an Nutzernachrichten mit HUD-Auswahl (`selection` im `extra`).
- `coin.changed`: 12 + 3 + 1 = 16.
- `offer.created`: 4 + 4 + 2 = 10.
- Es gibt genau eine `kind:'payment'`-Karte, `dec.pay.t15.1`, Route `free`, `expired`. Das bestätigt R2.

### 1.12 Zählungen der Buchungs- und Kartenstellen (R7, R4, R2) · teilweise
- **[S] `offer.created`:** 9 Emitstellen in 5 Dateien. Das bestätigt R7; R1s „8 Quellen“ zählt anders, siehe W1.

  | Datei | Zeilen |
  |---|---|
  | world.js | 5474, 5744 |
  | commands.js | 2587, 2609, 2691 |
  | items.js | 664 |
  | living.js | 797 |
  | guild.js | 74, 1063 |

- **[S] `bookPurchase`:** **5** Aufrufer, nicht „4“ wie bei R7 (R7 listet selbst fünf Zeilen):
  - `world.js:5183, 5507`
  - `commands.js:2710`
  - `native_pay.js:92, 110`
- **[S] `bookSale`:** 4 Aufrufer: `world.js:5760, 5909`, `commands.js:838`, `native_pay.js:121`.
- **[S] Karten** (`decision.opened` mit `kind:'payment'`): **8** Emitstellen in **7** Funktionen. R7 nennt 6 Stellen, R4 „5 Erzeuger“.

  | Stelle | Funktion bzw. Art |
  |---|---|
  | `commands.js:251` | `needs_amount` |
  | `commands.js:283` | `free` |
  | `commands.js:325` | `offer` |
  | `commands.js:356` | Fragekarte |
  | `commands.js:380` | `registration` |
  | `world.js:4188` | `receipt` |
  | `world.js:5884` | `sale` |
  | `living.js:798` | Torgebühr, ohne `route` |

### 1.13 Eingefrorener Preisleser und Regex-Zahl (R7, R2) · bestätigt; R2-Zahl widerlegt
- **[S] git:** `finance_evidence.js` wurde nach 9f80f1bd (N9 B, 10.12.) noch dreimal geändert:

  | Commit | Zeilen |
  |---|---|
  | 694ec6fc | +84/−1 |
  | df3c341f | +89/−4 |
  | 3af968e0 | +25/−2 |

  Zusammen +198/−7.
- Der Kopf (`src/v4/finance_evidence.js:14-25`) erklärt FROZEN und nennt danach die D3-Ausnahme.
- Zwischen .298 (8ba56b4e) und .300 sind `finance_evidence.js` und `trade.js` unverändert.
- **[S] `rx.mjs` (acorn), Literale:**

  | Datei | Literale | `RegExp()` |
  |---|---|---|
  | trade.js | 53 | 0 |
  | finance_evidence.js | 78 | 27 |
  | economy.js | 24 | 4 |
  | counter.js | 14 | 2 |

  Die 169 Literale sind identisch mit R7. Dazu kommen 33 `RegExp()`-Konstruktoren, die R7 nicht mitzählt.
- **R2s „65 Regex-Literale und 26 new RegExp“ für finance_evidence.js ist widerlegt.** Richtig sind 78 und 27.
- **[S]** Commitzahlen bestätigt:
  - 102 verschiedene Commits an den reinen Handelsdateien;
  - 1.492 Commits insgesamt;
  - 596 Testdateien;
  - 74.690 Zeilen in 263 `src`-Dateien.

### 1.14 Unbeteiligte Zeilen per Wortüberlappung geschlossen (R3 §4 Nr. 4) · bestätigt
- **[S] Events:** `offer.closed offer.t212.3 status:'repriced' lines:["l1","l3","l8"]`.
  - l3 ist „salt pork in a sealed crock“.
  - l8 ist „oil for lamps or cooking in a stoneware jug“.
- **[S] Code:**
  - `sameArticle` (`world.js:5291-5293`) nutzt für Nicht-Ausrüstung `sameWant` in beide Richtungen.
  - `sameWant` (`world.js:5936`) ist wahr, wenn **ein** Schlüsselwort geteilt wird.
- **[S]** `ident.mjs`: „three hardtack parcels, sealed in oil-paper …“ teilt Wörter mit dem Salzfleisch („sealed“) und mit dem Lampenöl („oil“), nicht mit dem Räucheraal.
- Das Schließen ist also ein echter Produktfehler aus Namensidentität, kein Modellfehler.

### 1.15 Einsparungsschätzungen (R1 §6, R7 §5) · nicht prüfbar als Tatsache
- **[S] Spannen:** Die Funktionsgrenzen stimmen:
  - `dealTerms` 5573-5604
  - `bid` 5664-5770
  - `giftFree` 4104-4175
  - `saleCard` 5854-5890
  - `sale` 5892-5913
  - `offerLines` 5218-5519
- Die Einteilung E/T/B ist eine Wertung.
- **Einwand:** Beide Schätzungen setzen voraus, dass die Engine auch für Dienste, Mahlzeiten, Unterkunft und Grundwaren Angebote mit Preis erzeugt. Laut R1 §2.1 gibt es dafür heute keine Tabellen. Der Kanon schließt das bisher aus oder verlangt eine eigene Entscheidung [D in R6, Wortlaut von mir nur für L149/L153/L354 gelesen]:
  - ENT-417: „Kreative Waren und Dienste liefert der Narrator“;
  - ENT-439: Listenpreis nur Orientierung;
  - Diskussion 15.12.: „keine erfundenen Preislisten“;
  - L149: Engine-Shop als „separat zu entscheidender Alternativentwurf“;
  - ENT-430: „keine neue Handelsarchitektur“.
- Ohne diese Entscheidung bleibt ein Großteil der E-Gruppe bestehen. R1 sagt das in §8.2 und §8.6 selbst; R7 führt es nur als Annahme.

---

## 2. Widersprüche zwischen den Notizen und ihre Klärung am Code

| # | Widerspruch | Klärung [S] |
|---|---|---|
| W1 | R1: 8 Angebotsquellen; R7: 9 `offer.created`-Stellen | Beide stimmen in ihrer Einheit. R1 zählt Quellen, darunter die reine Projektion `counterQuotes` ohne eigenes Event. R7 zählt Emitstellen, darunter die Thekenausgabe `commands.js:2587/2609` und die Umkehr in ein Gebot `commands.js:2691`. |
| W2 | Spanne von `bookPurchase`: R1/R7 826-944, R2 826-951, R4 826-886 | Die Funktion beginnt in `trade.js:826`. Die nächste Funktion beginnt in 953, also endet `bookPurchase` bei ≈ 951. R2 hat recht. |
| W3 | Aufrufer von `bookPurchase`: R7 „4“ | Es sind 5 (§1.12). |
| W4 | Kartenerzeuger: R4 „5“, R7 „6“ | Es sind 8 Stellen in 7 Funktionen (§1.12). Neu: `needs_amount` (`commands.js:251`) und die Torgebühr (`living.js:798`, `kind:'payment'`, ohne Route, Abschluss über `offer.accept`). |
| W5 | Regex in finance_evidence: R2 65+26, R7 78 | 78 Literale + 27 Konstruktoren (§1.13). |
| W6 | R4: „Die Engine erzeugt keine Dienstangebote selbst“; R1/R2: Registrierung und Torgebühr sind Engine-Angebote | Teilweise. Die Engine erzeugt Dienstangebote nur für die Gildenregistrierung (`guild.js:74`, `service:'guild_registration'`) und das Dungeontor (`living.js:797`, `service:'dungeon_entry'`). Für Unterkunft, Mahlzeit, Bad, Wäsche, Heilung, Unterricht und Überfahrt gibt es keine. |
| W7 | R3 (Fall b): `hud_free` + Planner bei der UI-Theke; R4: wird abgewiesen | R4 hat recht für `trade.accept` (`runtime.js:982-985`). R3 gilt nur für `trade.ask`. |
| W8 | R6 V6: „Alle Wege (HUD, Freitext, `#pay`, Bühne) laufen durch `bookPurchase`/`bookSale`“; R2/R7: ≈ 10 weitere direkte Münzbuchungen | R6 ist zu weit gefasst. Es gilt für Kauf und Verkauf. Daneben buchen direkt: `native_pay` Route `free` (69-71) und `receipt` (128-129), `giftFree` (`world.js:4173-4174`), Gildenlohn (`guild.js:982-984`), Partyanteile, `coerce` (`world.js:5803`), Beute, Kapitulation, Fracht. |
| W9 | R5: „Die Theke kennt Enginepreise, die Erzählung nicht“; R3: Der Erzähler bekommt GEAR-MARKET-Listenpreise | Beide teilweise. Der Erzähler sieht Enginepreise nur (a) als F-Listenpreise im GEAR MARKET bei wortgesteuertem `gearTradeTurn` und (b) als `s.offers` in TRADE HERE NOW (Kanon-Handbücher, Gebühr, `openEquipmentStock`). Nie sieht er `counterQuotes`: Regal, Ankauf, Sonderstück, Nachschub. |
| W10 | R2: ivo „12 coin.changed (5+2+3+1)“ | Die Summe der Aufschlüsselung ist 11. Der Partyanteil sind zwei Events (pc −72, Lisbet +72). Bei linn fehlt in R2 die Gildenauszahlung L54 (+30). |
| W11 | R2: „Handelsgruppierung atomar“ | Teilweise. `commands.js:3417-3445` fasst **alternative Beschreibungen desselben Handels** zusammen (pay/give + Annahme). Das ist Entdopplung. Zwei verschiedene Käufe einer Nachricht bucht es nicht atomar; das tut nur der HUD-Warenkorb (2579-2600). |
| W12 | R5 [E]: „take könnte die zurückgelegten Waren zurückholen“ (E04) und R2 B03-Experiment | Derselbe Mechanismus (`trade.js:543` plus fehlendes Eigentümerfeld). Durch R2s Probe belegt. |
| W13 | R1/R3/R7 empfehlen engine-autoritative Preise für alles; R6 nennt den Kanon dagegen | Kein Codewiderspruch, aber ein Entscheidungskonflikt (§1.15). Er muss als Nutzerentscheidung vorgelegt werden (Kanon §11, ENT-430). |
| W14 | Kanon L354: „Handel … bleiben erzählte Züge“, das sieht R6 nur als Vorgabe A17. Im Code bucht die Bühnenroutine still: `localTradePanel` `counter.js:225-246`, `llm:null` | [S] Wortlaut von L354 gelesen. Zusätzliche Kanonspannung neben R6 S1/S2. Spätere Entscheidungen ENT-471/486 decken die Routine; L354 ist nicht nachgezogen. |
| W15 | R6 S1/S2: Kanon L22 führt „Gold“ noch als [GEPLANT], L153 „PRICE STANDS“ als VERBINDLICH | [S] Beides wörtlich so in `02_DESIGN_KANON.md:22, 153`. Im Code: nur Gold, PRICE STANDS entfernt (`world.js:5462-5466`). Bestätigt. |

---

## 3. Weitere Einzelkorrekturen

- **R4, `offerCard`:** Der Hinweis `supplyFit` erscheint nicht nur im klassischen Panel und in der Einzelansicht. `offerCard` wird außerdem genutzt in:
  - Systemzeilen nach einer Angebotserzeugung (`src/display.js:367`);
  - `commands.js:2951`.

  Richtig bleibt: Am Tresen wird er nicht genutzt (`src/ui/stage/counter.js` importiert ihn nicht).
- **R2, Pfad #31 (Legacy-Lohn):** Die offene Frage ist geschlossen [S]. Der Pfad ist nur erreichbar, wenn `privateQuestsOf(s)` wahr ist (`world.js:2909`). In neuen Kampagnen läuft jede Geldübergabe NPC → PC über `giftFree`.
- **R2, `coerce` „theft ohne jede Prüfung“:** Ohne `mayTake`-Prüfung trifft zu (`src/v4/envelope.js:83-93` prüft nur `confiscation`/`fine` und `robbery`). Allgemeine Prüfungen gelten aber weiter (`world.js:5772-5795`):
  - der Nehmende ist anwesend;
  - keine Gegenseite eines Handels;
  - `because` vorhanden;
  - kein Neuankömmling unter PULSE.
- **R1, `growth.guild_manual_gold` 120:** Bestätigt, dass es ungelesen ist. Gelesen wird `f_balance.guild_manual_gold` 80, der Fallback 120 ist hart kodiert (`guild.js:1061`).

---

## 4. Lücken der Abdeckung und ihre Schließung

Bewertung der Abdeckung des Auftrags durch R1–R7:

| Bereich | Abdeckung vorher | Hier ergänzt |
|---|---|---|
| Kaufen/Verkaufen einzelner Waren | gut | – |
| Größere Mengen, Händlerbestände | dünn | 4.2 |
| Warenklassen | nur SUPPLY | 1.8 |
| Preisbildung | gut | 4.4 |
| Qualitätsstufen | nur Ausrüstung | 4.8 |
| Verhandlung | mittel | 4.7 |
| Dienste, Unterkunft, Mahlzeit, Reisen | dünn | 4.5 |
| Questvergütungen | nur Gilde | 4.6 |
| Warenübergaben | gut | 4.1 |
| Geschenke, freie Zahlungen | mittel | 4.7 |
| Kombinierte Handlungen | mittel | 4.5 |
| Abbruch, Ablehnung | dünn | 4.9 |
| Freitext/UI/Buchung | gut | 4.1, 4.4 |

### 4.1 Warenidentität nach der Engine-Umbenennung: Der Erzählname reicht nirgends hin [S]
- Bei regulärer F-Ausrüstung wird `what` zum kanonischen Namen. Der Erzählname bleibt nur als `appearance` (`world.js:5339`).
- **`appearance` lesen nur:**
  - `trade.js:412, 490, 517, 553` (`sameGear`, `shownFor`, `displayedWare`, `wareOnSale`);
  - die Objekterzeugung beim Kauf (`trade.js:914`).
- **`appearance` lesen nicht:**
  - der Planner-Katalog (`src/v4/interpret.js:174`: `item=${l.what}`);
  - der Erzählerblock TRADE HERE NOW (`src/context.js:977ff`, Zeilen mit `l.what`);
  - die UI-Beschriftungen (`trade_input.js:189`; `appearance` kommt in `ui_trade.js`, `trade_input.js` und `ui/stage/*` nicht vor);
  - `purchaseLines` (`trade.js:369-379`) und `wantedLines` (`world.js:5943`).
- **Probe `ident.mjs`** auf `offer.t8.1`:

  | Spielerwort | gefundene Zeile |
  |---|---|
  | „the hunting knife“ | l1 (über „knife“) |
  | „the River Blade“ | **keine** |
  | „Grinder's Companion“ | **keine** |
  | „the throwing slivers“ | **keine** |
  | „a dagger“ | drei Zeilen, also Rückfrage |

- **Folge (Codepfad, nicht live geprüft):**
  - „I buy the River Blade“ findet über `tradeTarget` kein Angebot. Das ergibt eine `purchase`-Entscheidung „WANTS … no price is known“ (`commands.js:2496-2537`), und die sperrt zugleich die Theke (§1.5).
  - „I take the River Blade“ ist ein TAKE eines neuen Dings (`commands.js:2146-2169`, Abgleich nur über `wantedLines`) und damit „authorized“. Ob ein Gegenstand entsteht, entscheidet die Erzählung (`world.js:3114-3120`).
- **Wertung:** Spieler, Erzähler, Planner und UI nennen dieselbe Ware nach der Umbenennung unterschiedlich. Das ist die strukturelle Fortsetzung von L14 auf der Identitätsseite.

### 4.2 Größere Mengen und Händlerbestände [S]
- **Bestand = erzählte Losgröße:** `purchaseQuantityLimit` (`trade.js:438-446`) begrenzt auf `lotLeft`.
  - Unbegrenzt sind nur Gildenhandbücher (`stock === 'manuals'`) und Mahlzeiten (`servedLine`, 432-436).
  - Wer 20 Rationen will, braucht ein neues Erzählangebot über 20.
  - **ENT-438** („gewöhnliche Stückwaren ohne ausdrückliche Grenze ausreichend verfügbar“) ist damit **nicht umgesetzt**. R6 hatte das als „in A0 nicht geprüft“ markiert.
- **Teilmengen:** `linePrice` (`trade.js:220-227`) teilt ein Los nur bei ganzzahligem Stückpreis. „2 for 5 gold“ ist nur ganz oder in Vielfachen kaufbar.
  - Am Tresen gilt dasselbe als Bedingung von `ordinaryOffer` (`counter.js:80-81`).
- **Engine-Bestand:** `openEquipmentStock` (`items.js:647-668`) legt Tagesware fine/superior/exceptional an.
  - Das geschieht **am Zugende nach der Erzählung** (`world.js:3388`).
  - Im Ankunftszug kennt der Erzähler den Bestand also noch nicht.
  - Nachschub gibt es nur für vollständig verkaufte Lose nach 1.440 Minuten, zum **alten Erzählerpreis** (`counter.js:137-154`).
- **Händlererkennung mehrfach mit verschiedenen Wortlisten:**

  | Ort | Erkennung |
  |---|---|
  | `items.js:650, 655` | Ortsname und Rolle |
  | `counter.js:19-37, 39-64, 161-168` | `ROLE_TRADES`, `shopKind`, `venueOf`, `SHOP_NAME` |
  | `settlement.js:150-182` | `GEAR_WORDS`, `tradeVenueRe` |

  - `counterQuotes` setzt für `openEquipmentStock` einen künstlichen Ortsnamen `'shop'` ein, um dessen Namensregex zu erfüllen (`counter.js:186`).
  - Folge: Ob ein Laden Enginepreise hat, entscheidet je nach Leser eine andere Liste (vgl. R5 E13).

### 4.3 Warenklassen und Qualitätsstufen [S]
- **Warenklasse:** Es gibt nur eine, `items.goods.provisions` (`content/rules.json`, Inhalt `use: food, keeps: preserved`).
  - Die Zugehörigkeit prüfen `useOf` (Namensregex, sofern kein `use` gespeichert ist) und `keepsLong` (Regex `preserved`) (`items.js:76-95, 620-637`).
- **Qualität:** Nur Ausrüstung hat Qualitätsstufen.
  - `qualityOf` liest Qualitätswörter, „das letzte genannte gewinnt“ (`items.js:116ff.`).
  - Tränke werden nach Wirkung bewertet.
  - Gewöhnliche Waren (Essen, Werkzeug, Kleidung) haben weder Qualität noch Enginepreis. Ihr Preis ist allein der des Erzählers.

### 4.4 Preiskontext des Erzählers: Der UI-Knopf „Sortiment erfragen“ liefert keinen [S]
- `tradeCommands` macht aus `trade.ask` ohne Angebot und ohne Zeilen den Befehl `{type:'other', what:'request trade terms'}` (`src/trade_input.js:208`).
- Der PRICES-Block erscheint nur bei einem offenen Nicht-Kanon-Angebot am Ort oder einer offenen `purchase`/`sale`-Entscheidung (`src/context.js:1230-1232`). `opts.situations` ist im V4-Weg leer (`src/v4/turn.js:163`; nur dort geprüft).
- GEAR MARKET erscheint nur über die Wortliste (§1.2).
- **Beleg:** In R3s aus den Originalen gezogenen Prompts (`…/trade/prompts/`) habe ich gezählt [S]: `ivo.s331.1.narrator.txt` und `linn.s14.2.narrator.txt` enthalten weder „GEAR MARKET“ noch „TRADE HERE NOW“ noch „PRICES —“.
- **Wertung:** Der UI-Knopf bittet den Erzähler ausdrücklich, ein Sortiment mit Preisen zu nennen, gibt ihm aber weder Regel noch Enginepreis.

### 4.5 Dienste, Unterkunft, Mahlzeiten, Reisen [S]
- **Dienstarten** (`src/v4/extract.js:62`): `lodging`, `bath`, `laundry`, `meal`, `healing`, `training`, `other`.
- Ihre mechanische Wirkung im Einzelnen:

  | Dienst | Wirkung |
  |---|---|
  | Unterkunft | `service.granted` setzt `state.lodging {at, until: +1440}` (`domain.js:311, 590-594`). Gelesen von PULSE-Sicherheit (`pulse.js:177`), Siedlungsstatus „inside“ (`settlement.js:69`), Rast-Reihenfolge (`commands.js:3297, 3508`) und eigenem Zimmer (`world.js:1749`). Bezahlen löst keine Rast aus (Panelnotiz `counter.js:240-243`). |
  | Mahlzeit | **Keine Spielwirkung.** Es gibt keinen Hunger-Mechanismus; Essen verbraucht nur Objekte (`commands.js:1202-1205`). Die Mahlzeit ist nur ein Eintrag in `state.services` für PAID HERE und Doppelzahlungsschutz (`trade.js:432-436, 635`). |
  | Heilung | Behandlung mit `treatment_pct` 30 (laut R1). |
  | Unterricht | Lernfortschritt über `growth.js`. |
  | Reisen (Überfahrt, Führer) | Nur Dienst `other`. Kein Engine-Preis, keine Theken-Routine (`counter.js:85-91`). **Keine Kopplung an die Bewegung:** Zahlung (`offer.accept`) und Reise (`go`) sind getrennte Befehle; das Planner-Beispiel zeigt beide nebeneinander (`interpret.js:27-29`). Wer zahlt, kommt nicht deshalb hinüber; wer nicht zahlt, wird nicht deshalb aufgehalten. |

- Gekoppelt ist nur die **Dungeon-Torgebühr**: Angebot und Entscheidung (`living.js:790-803`), danach `dungeon.pass` (R2 #26).
- Wegzoll durch Banditen läuft über den Kapitulations- und Verhandlungspfad (`tests/replay/nutzertest_ford_toll.test.js`, SURR-01), nicht über den Handel.
- Kombinierte Handlung „zahlen und übersetzen“: ohne `needs`-Verknüpfung des Planners bucht jeder Schritt für sich. Es gibt keine Rückabwicklung (R2 §2).

### 4.6 Questvergütungen und Lohn für freie Arbeit [S]
- **Gilde:** Der Betrag ist bei der Veröffentlichung festgelegt (`check.amounts.pay_gold` bzw. `q.payout_gold`). `coin.changed` und `transaction.completed` folgen in `guild.js:976-984`. Er ist Engine-kanonisch und an keiner Stelle Erzähltext.
- **Freie Arbeit (Nicht-Gilde) in neuen Kampagnen:**
  - Keine privaten Quests. Die Regel „FREE HELP: … offered wages are ordinary facts …“ steht in `extract.js:25-35`.
  - Lohn ist ein `coin.gift` mit `phase:'transferred'`, `relation:'independent'` und wörtlichem Beleg in der Prosa (`giftFree`, `world.js:4104-4175`).
  - Die vereinbarte Lohnhöhe wird **nirgends als Zustand gespeichert**. Die Höhe ist allein die der Erzählung, geprüft wird nur der Wortbeleg.
  - Fehlt der Betrag im Satz, entsteht eine Quittungskarte (`world.js:4179-4192`).
- **Wertung:** Bei freier Arbeit fehlt das Gegenstück zur Gildenvergütung, ein gebuchtes Lohnversprechen. Laut R6 ist HANDEL-16 (WAGE-01/OFFER-PAID) zurückgestellt.

### 4.7 Geschenke und freie Zahlungen: Asymmetrie [S]

| Richtung | Gegenstand | Gold |
|---|---|---|
| PC → NPC | **sofort** per `give` (`commands.js:2259-2290`), außer die Regex `commerce` (`/pay me|sell\w*|what it's worth/`, 2264-2268) erkennt einen Handel | **immer Karte plus `#pay`** (`commands.js:2475-2482`, `paymentProposal` 245-290) |
| NPC → PC | **sofort** als `envelope.give` (`world.js:5120`), außer `wareOnSale` | nur mit wörtlichem Prosabeleg, sonst Quittungskarte (`world.js:4104-4192`) |

- **Verhandlung von Spielerseite:** Es gibt nur `buy` mit `max_gold`. Daraus entsteht eine Entscheidung mit `priced_within`; nach der Erzählung wird gebucht, wenn der genannte Preis innerhalb der Grenze liegt (`commands.js:2523-2532`, `world.js:5475-5518`).
- Ein „Gegenangebot“ des Spielers ist also eine Kaufgrenze. Ob der Händler sie annimmt, entscheiden Erzählung und Extraktor.

### 4.8 Qualitätsstufen und Preisbildung zusammengefasst [S]
Es gibt genau drei Preisautoritäten nebeneinander:

| Autorität | Gilt für | Wird | Beleg |
|---|---|---|---|
| Engine-Formel bzw. Liste | F-Ausrüstung, Kanon (Handbücher, Gebühr, Tor), Theken-Projektion (Tränke, Ankauf, Sonderstück) | durchgesetzt | `items.js:423-435`; `counter.js:114-133, 170-223` |
| Erzähler | alles andere | mit Wortbeleg gebunden | `world.js:5573-5604` |
| alter Erzählerpreis | Nachschub | wiederverwendet | `counter.js:137-154` |

- Welche Autorität gilt, entscheiden der Ort (mehrere Wortlisten, §4.2) und die Reihenfolge, nämlich ob vorher erzählt wurde (§1.4).

### 4.9 Abbruch und Ablehnung [S]
- `offer.decline` schließt **das ganze Angebot** mit allen Zeilen und die zugehörigen Entscheidungen (`commands.js:2793-2799`). Eine Ablehnung einzelner Zeilen gibt es nicht.
- Eine Karte wird nur in der UI abgebrochen (`src/ui/view/hub.js:55`, „Abbrechen“). Gebucht wird dabei nichts; die Karte verfällt mit der nächsten handelnden Nachricht oder einem Ortswechsel (`commands.js:3692-3693`, `arrival.js:128`).
- Es gibt keinen Storno- oder Rückbuchungstyp (bestätigt R2).

---

## 5. Folgerungen für die Architekturforschung (Wertung)

1. **Typisierte Fakten fehlen an drei Stellen:**
   - Eigentum (kein `owner`);
   - Warenidentität (Name statt Artikel-ID; `appearance` nur teilweise gelesen);
   - Preisautorität (Ort und Reihenfolge entscheiden).

   B03, E04, L14, I334 (`repriced`) und die Identitätslücke in 4.1 lassen sich je auf eine dieser drei Stellen zurückführen. Neue Wortlisten (AP-05, AP-09, AP-10) behandeln jeweils nur die Erscheinung.
2. **Der zuverlässige Weg** ist belegt: HUD/Theke mit Zeilen-ID, 0 Modellaufrufe, 13/13 II-B-Buchungen. Er hängt aber für Dienste und die meisten Waren an Erzählung und Extraktion als Angebotsquelle.
3. **Die größte Einsparung setzt eine Kanonentscheidung voraus** (Engine-Preise auch für Dienste und Grundwaren, §1.15, W13). Ohne sie bleibt nur die Vereinheitlichung der vorhandenen Engine-Quellen:
   - ein GEAR-MARKET-Text;
   - `counterQuotes` für Erzähler und Planner sichtbar;
   - eine Händlererkennung.

   Dazu kommt ein Eigentumsfeld.

---

## 6. Liste der selbst geprüften Stellen (Auswahl, zum Nachschlagen)
- **world.js:** 2888-2890, 2904-2932, 3108-3120, 3194-3196, 3388, 3596-3605, 4104-4192, 5010-5127, 5286-5293, 5300-5400, 5440-5475, 5476-5507, 5772-5810, 5936, 5943
- **commands.js:** 176-205, 2140-2175, 2225-2241, 2259-2290, 2334-2483, 2484-2538, 2576-2660, 2793-2799, 3405-3450, 3684-3696
- **trade.js:** 220-277, 365-379, 425-446, 530-557, 826-870
- **counter.js:** 1-246 (vollständig)
- **Weitere Dateien:**

  | Datei | Zeilen |
  |---|---|
  | settlement.js | 150-182 |
  | items.js | 120-190, 240-290, 405-450, 620-668 |
  | context.js | 514, 977, 1220-1300, 1490-1500 |
  | runtime.js | 225-335, 490-515, 960-1020, 1385-1410 |
  | native_pay.js | 60-75, 125-132 |
  | domain.js | 195-260, 285-312 |
  | arrival.js | 118-135 |
  | envelope.js | 75-93 |
  | guild.js | 66-90, 668-680, 965-992, 1045-1065 |
  | living.js | 785-805 |
  | quests/blocks.js | 396-402 |
  | quests/families/field.js | 108-116 |
  | extract.js | 25-35, 60-80 |
  | trade_input.js | 140-216 |
  | action_composer.js | 200-235 |
  | finance_evidence.js | 12-26 |

- **Originale:** `testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/{ivo,linn,mara}.events.json.gz` und `.chat.json.gz`; `02_DESIGN_KANON.md:22, 149, 153, 354`.
