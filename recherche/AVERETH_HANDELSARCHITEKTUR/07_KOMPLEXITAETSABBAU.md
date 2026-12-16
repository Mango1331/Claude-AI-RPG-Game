# 07 · Wege zum Abbau von Komplexität und Altcode

[Bericht](README.md) · [06 Zielempfehlung](06_ZIELEMPFEHLUNG.md) · [08 Nutzerentscheidungen](08_NUTZERENTSCHEIDUNGEN.md)

**Kurzfassung**

- Heute: rund 7.000 Zeilen Handelscode, etwa 245 Wortmuster. Gold wird an 20 Stellen in 9 Dateien gebucht. Der
  Änderungsdruck steigt, und die Korrekturen der letzten Builds waren überwiegend neue Wortlisten ([01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md)).
- Der Abbau folgt einem Grundsatz: **ersetzen statt erweitern**. Jede Wortliste fällt nur, wenn ein typisiertes Feld
  ihre Aufgabe übernimmt. Gelöscht wird erst nach der Abnahme der jeweiligen Stufe; für Tests gilt ENT-415 (gezielt
  entfernen oder ersetzen, Schutztests behalten).
- Geschätzte Bilanz über alle Stufen [E]: **etwa 1.000–2.150 Zeilen entfernt, 400–700 neu, netto etwa −300 bis −1.750**,
  ohne einige ungeschätzte Neuteile (§7); während der Parallelversion von Stufe 3 wächst der Code vorübergehend.
  Wortmuster sinken von etwa 245 auf etwa 90–130, fast ganz in Stufe 3. Der große Teil hängt an Stufe 3 und damit am
  Folgelauf.
- Ohne Stufe 3 gibt es kaum Zeilengewinn (netto etwa +100 bis −250 [E]). Der Wert der Stufen 0–2 liegt in klaren
  Zuständigkeiten: eine Händlererkennung, ein GEAR-MARKET-Text, ein Angebotsbuch, eine Preisquelle je Warenart.
- Empfehlung (H5-A): `src/v5x` nicht übernehmen, nur seine Testfälle und die Invariante „Kopf = Posten“. Die
  Entscheidung liegt beim Nutzer ([08](08_NUTZERENTSCHEIDUNGEN.md#h5--was-geschieht-mit-dem-prototyp)).

## 1 · Woher die Komplexität kommt

Die Bestandsaufnahme ([01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md), [analyse/bestandsaufnahme/R7_KOMPLEXITAET.md](analyse/bestandsaufnahme/R7_KOMPLEXITAET.md),
[R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md)) nennt drei fehlende typisierte Fakten: Eigentum, Warenidentität und
Preisautorität. Weil sie fehlen, werden sie aus Namen und Text erschlossen, und zwar an mehreren Stellen getrennt:

| fehlender Fakt | heute erschlossen über | Folge |
|---|---|---|
| Wem gehört eine Sache? | `holder`, `had_pc`, `laid_by_pc` und Wortbelege | Gratis-Rückholung (B03) |
| Welche Ware ist das? | Namensabgleich (`wareOnSale`, `sameWant`, `sameArticle`, `displayedWare`) | B07, I334 |
| Wer ist Händler? | drei Erkennungen mit eigenen Wortlisten | unterschiedliche Antworten je Pfad |
| Welcher Preis gilt? | Engine, Erzähler und Überschreiben, je nach Pfad | L14, T88, L61 |
| Hat der Spieler zugestimmt? | Wort-Zustimmung (`selectionWhy`, `acceptanceWhy`, `narrowConsent`, `RATE_WORD` …) | ~245 Muster, Karten |

Die Zielarchitektur macht diese Fakten zu Feldern. Erst dann lassen sich die Erschließungen löschen.

## 2 · Abbau je Stufe

Die Spannen sind auf dem Stand `c5ba68ec` gemessen (Funktionsgrenzen mit acorn bzw. Zeilenbereichen; Listen in
[prototyp/MESSUNG.md](prototyp/MESSUNG.md) X6 und in den Gutachten [Einfachheit](analyse/neubewertung/GUTACHTEN_EINFACHHEIT.md)
und [Zuverlässigkeit](analyse/neubewertung/GUTACHTEN_ZUVERLAESSIGKEIT.md)). Welche Teile wirklich entfallen, ist eine
Einschätzung [E]. „Größe“ ist der Umfang der Spanne; wo nur ein Teil entfällt, steht der geschätzte Wegfall daneben.

### Stufe 0

| entfällt oder schrumpft | Ort | Größe | Ersatz |
|---|---|---|---|
| zweiter GEAR-MARKET-Text | `src/v4/items.js` `gearMarketText`, `gearMarketHint` (259–296) | 31 Zeilen, davon entfallen ≈ 5–15 [E]; ein Text und der kompakte Hinweis für Züge ohne Handel bleiben | ein Text |
| Namensabgleich der Ware, teilweise | `trade.js` `wareOnSale` (539–557), `displayedWare` (515–527), `world.js` `sameWant`, `sameArticle` u. a. | ≈ 50 Zeilen (Spanne M3, Gutachten Einfachheit), davon entfallen ≈ 20–40 [E] | Warenklasse und Profil am Objekt |
| Namensurteil der Warenklasse | `items.js` `useOf` (76–95); `keepsLong` (623) steckt schon in der Zeile darüber | 20 Zeilen, davon entfallen ≈ 0–20 [E]; `useOf` bleibt für Objekte ohne Angebotsherkunft (Beute, Erzählung) | Warenklasse am Objekt |

Neu: enge Eigentumsregel (eine Bedingung), Goldhelfer, Invariante. Summe [E]: etwa 25–75 Zeilen weniger, 30–60 neu.
Die AP-05-Wortliste `TERM_BIND`/`TERM_WORK` gehört nicht in diese Stufe (§6).

### Stufe 1

| entfällt oder schrumpft | Ort | Größe | Ersatz |
|---|---|---|---|
| dreifache Händlererkennung | `counter.js` `ROLE_TRADES`, `tradeRole`, `roleTrade`, `shopKind`, `venueOf`, `SHOP_NAME` (19–67, 160–168); `settlement.js` `GEAR_WORDS`, `gearTradeTurn` (157–182); `catalog.js` `gearMarketDue`; `items.js` `openEquipmentStock` | ≈ 110 Zeilen, 20 Muster (18 Literale, 2 `RegExp()`) | eine Funktion `tradeOf` (≈ 20–30 Zeilen); für die Händlererkennung stehen die Muster und die 9 Wortlisten aus `rules.json` danach nur dort und fallen in Stufe 3. Die Gewerbesuche (`shopSearch`, `findTrades`) und das Szenenbild (`placeTrade`) lesen die Wortlisten weiter (`settlement.js`) |
| Nachschub | `counter.js` `replenish` (137–154) | 18 Zeilen, entfallen ganz [E] | `stock: ample` |
| Tresensperre | `counter.js` `available` (69–74), Bedingung in Z. 73 | eine Bedingung; die übrigen Prüfungen in `available` braucht auch das Angebotsbuch | verengt in Stufe 1 oder entfällt mit WANTS in Stufe 3 (offen, [08](08_NUTZERENTSCHEIDUNGEN.md) H10; hängt nicht an `stock: ample`); in der Bilanz nicht gezählt |
| Erzählerpreis verdrängt das Regal | `counter.js:181`, `:201` | wenige Zeilen | ein Buch |
| Erzählerblöcke PRICES und PENDING TRADE | `context.js:528–530`, `1227–1232` | ≈ 10–20 Zeilen mit dem GEAR-Gating (1282–1291); die Ersparnis liegt im Prompttext (§3), nicht im Code | Zeilen des Fokus-Händlers |
| Kartenpfade für eindeutige Beträge | `commands.js` `pay`, `paymentProposal` (teilweise) | ≈ 50–100 Zeilen; für Zahlungen an NSC erst nach X-live-1 (H15) | `pay` direkt |
| Erzählergebote für Beute | Teile von `world.js` `bid`, Extractor-Hinweise | ≈ 30–60 Zeilen | Ankaufsfenster |

Neu: `tradeOf`, Preisschild, lokale Quittung, Block für den Erzähler, Ankauf im Freitext. Summe [E]: etwa 200–320
Zeilen weniger, 100–200 neu. Nicht geschätzt sind die Bestimmung des Händlers im Fokus ([06](06_ZIELEMPFEHLUNG.md)
§7) und der Doppelbuchungsschutz der lokalen Quittung: Der Beuteschutz der Kampfforschung liegt nur auf deren
Experimentierbranch; ein eigener Nachbau wäre neuer Code ([09](09_STUFENPLAN.md) §7).

### Stufe 2

Wenig Code. Die Preisbindung für Ware mit Profil wird sichtbar (H6). Das stille Überschreiben (`world.js:5362–5366` und
`5415–5420`; mit Umfeld `5336–5367` + `5405–5420` = 48 Zeilen, davon entfällt etwa die Hälfte [E], weil kreative
Ausrüstung und der allgemeine `dealTerms`-Pfad bleiben) bleibt aber in dieser Stufe. Es fällt erst, wenn der Folgelauf
die Preistreue des Erzählers zeigt, also mit Stufe 3, und ist dort gezählt. Neu sind die Tabelle als Daten und `priceOf`
(≈ 30–60 Zeilen); entfernt wird in Stufe 2 kaum etwas.

### Stufe 3

Hier liegt der große Abbau. Benannte Spannen (Auswahl, Größen aus [prototyp/MESSUNG.md](prototyp/MESSUNG.md) X6):

| Datei | Funktion | Zeilen |
|---|---|---|
| `world.js` | `offerLines` (Anteile für Engine-Ware; darin das stille Überschreiben und `sameArticle`) | bis 257 |
| `world.js` | `bid` | 107 |
| `world.js` | `dealTerms`, `saleCard`, `sale`, `lotOnTable`, `chosenSale`, `bidRefused` u. a. | ≈ 130 |
| `world.js` | Vorabkauf nach der Erzählung „priced_within“ (5501–5545; in MESSUNG „bleibt“, hier wegen H16 entfernt) | 45 |
| `finance_evidence.js` | `RATE_WORD` … (369–539), `commercialAnchor`, `priceEvidence` u. a. | ≈ 255 |
| `finance_evidence.js` | Zahlungsleser `GIVING`, `payArgument`, `playerPrice` | ≈ 212 |
| `trade.js` | `selectionWhy`, `acceptanceWhy`, `bidPart`, `offerAdvice` u. a. | ≈ 270 |
| `commands.js` | `offer.accept` 165, `buy` 55, `sell` 37, `acceptBid` 41, Kartenhelfer | ≈ 445 |
| `interpret.js` | `narrowConsent`, `amountErrors`, `financeHints` u. a. | ≈ 145 |
| `planner.js`, `extract.js`, `native_pay.js`, `rules.json` | Preisnotizen, Wortlisten, Kaufpfade | ≈ 110 (die 9 Zeilen `rules.json` nur bedingt, siehe Stufe 1) |

Die Tabelle ergibt ≈ 1.980 Zeilen. Sie deckt sich nicht mit den 2.004 Zeilen „kern“ der Prototyp-Messung: Dort stehen
zusätzlich `counter`, `items`, `context`, `settlement` und UI (≈ 250, hier teils in Stufe 0–1), hier zusätzlich die
Zahlungsleser (212, in der Messung „erweitert“) und der Vorabkauf (45, dort „bleibt“). „Erweitert“ umfasst 408 Zeilen
(Zahlungsleser 212, `pay` und `paymentProposal` 196).

Die Gutachten halten die 2.004 für zu hoch: `counterQuotes` und `shopKind` zählen dort als ersetzt, werden aber neu
gebaut bzw. schon in Stufe 1 ersetzt; `PRICE_QUESTION` wurde nicht ersetzt, sondern nur entfernt (daraus F19).
Realistisch [E]: **etwa 900–1.800 Zeilen entfernt, 250–400 neu**. Davon sind etwa 50–100 Zeilen schon in Stufe 0–1
gezählt (Namensabgleich in `trade.js`, Teile von `bid` und der Extractor-Hinweise); die Gesamtbilanz (§7) zieht sie ab.

Die 250–400 neuen Zeilen stammen aus dem Gutachten Einfachheit, dessen Stufe 3 weder R5 noch offene Positionen enthält.
Nicht darin geschätzt sind die offenen Positionen samt Erkennung „erzählt, nicht gebucht“ (Baustein nicht gebaut,
[06](06_ZIELEMPFEHLUNG.md) §7), der atomare Korb je Gegenpartei sowie Schalter und Parallelbetrieb des
Vertragsschnitts (H4-B1). Das Gutachten Zuverlässigkeit rechnet Preisschild, offene Positionen und Eigentum ausdrücklich
in seine 600–800 neuen Zeilen ein. Während der Parallelversion laufen Alt- und Neupfad nebeneinander, und die
Heuristiktests bleiben bis zur Abnahme; der Code wächst in dieser Zeit.

## 3 · Prompts

| Rolle | Abbau [E] | Quelle |
|---|---|---|
| Erzähler | ein GEAR-MARKET-Text statt zwei: etwa −390 Tok in Zügen mit Ausrüstungsmarkt (456 statt 846 Tok); mit nur den Zeilen des Fokus-Händlers bis etwa −680 Tok | Gutachten Einfachheit |
| Planner | Handelsregeln (Streichliste 6.321 Zeichen) gegen einen kurzen Ersatz: etwa −0,9 bis −1,1k Tok je Handelszug der Stichprobe; am Markt nur −0,1k, weil OFFERS +1,1k kostet. Gemessen mit dem OFFERS-Block des Prototyps; für die Projektion der empfohlenen Linie ungemessen | [prototyp/MESSUNG.md](prototyp/MESSUNG.md) X4 |
| Extractor | Angebots-, Gebots- und Abschlussregeln für Engine-Ware (3.952 Zeichen): etwa −0,76k Tok statisch; am Markt +38 Tok | ebd. |

Alle Werte sind Zeichen/4 geschätzt. Kein Modell hat die Ersatztexte gesehen. Die Planner- und Extractor-Einsparung
entsteht erst mit Stufe 3. Am Markt kann der Erzählerblock teurer werden, wenn er alle Händler enthält (X4 +452 Tok);
deshalb nur der Händler im Fokus.

## 4 · Wortmuster

Die Prototyp-Messung schätzt den Rückgang von etwa 245 Mustern (dazu 9 Wortlisten in `rules.json`) auf 92–127
([prototyp/MESSUNG.md](prototyp/MESSUNG.md): kern −118, erweitert −153). Für die empfohlene Linie gilt dieselbe
Größenordnung: **etwa 90–130 [E]**.

Fast der ganze Rückgang liegt in Stufe 3 (etwa −115 bis −150 [E]). Dort fallen die Zustimmungs- und Zahlungsleser und
die 20 Händlermuster, die Stufe 1 nur an einer Stelle bündelt. Das Gutachten Zuverlässigkeit schätzt für seine Stufe 3
weniger (80–110), verteilt aber weitere 40–60 auf seine Stufe 2 und 10–15 auf seine Stufe 1.

Was bleibt, sind Prüfungen, die keine Zeile wählen, aber Buchungen bremsen oder begrenzen: die Satzzeichenregel für
reine Fragesätze (`src/v4/trade.js:148`) und ein Betragsleser für den eigenen Betrag des Spielers und für Münzgaben
(heute `moneyLiteral`, `src/v4/finance_evidence.js:235`). Beide sind Textprüfungen am Spielertext; [06](06_ZIELEMPFEHLUNG.md)
R4 legt das offen. Auch die 9 Wortlisten in `rules.json` bleiben, soweit Gewerbesuche und Szenenbild sie
lesen (Stufe 1).

Weiter bleiben:
- **Namensprüfung für Objekte ohne Angebotsherkunft** (erzählte Funde, Beute ohne Profil): `useOf` (`src/v4/items.js:76`),
  `qualityOf` (`items.js:116`, über `itemProfile`) sowie `gearProfile`, `gearOf` und `supply` im Ankauf (`resale`,
  `src/v4/counter.js:114-124`). Die Warenklasse am Objekt ersetzt sie nur für Ware aus einer Angebotszeile
  ([06](06_ZIELEMPFEHLUNG.md) R6).
- **Übergangsweise der Empfänger-Wächter** für `pay` an NSC, falls er statt der Karte gewählt wird (H15): ein neuer
  Namensabgleich auf dem Spielertext bis X-live-1, danach zu entfernen.

## 5 · Tests

- Neue Tests entstehen aus den Fällen des Prototyps (F1–F25, S0a, S0b, Originalfälle). Historische Tests werden nicht
  großflächig angepasst.
- Schon Stufe 0–1 ändern einzelne Tests und Replay-Referenzen: den Nachschubtest und die Sperrenanteile in
  `stage_trade_routine` (`stock: ample`; Synthese §4.3) sowie die Replay-Referenzen der Ausrüstungs- und Handelszüge
  (ein GEAR-MARKET-Text, ein Angebotsbuch; Gutachten Einfachheit, Zweifel 11). Sie werden je Stufe gezielt ersetzt bzw.
  neu abgenommen ([09](09_STUFENPLAN.md)).
- Nach der Abnahme von Stufe 3 werden in den Testdateien des Altpfads die Heuristiktests gezielt entfernt. Die Dateien
  umfassen etwa 96 Finanzbeleg-, 129 Angebotsleser- und 17 Preisheuristiktests (≈ 240, Synthese §4.3; auf `c5ba68ec`
  248 `test(`-Aufrufe gezählt). Das ist eine Obergrenze: Darin stecken auch Invarianten-, Gabe- und Schutztests (etwa
  „BEGLEITERBOERSE“ und „Invarianten“ in `r281_trade`, „D2 protection“ in `d2_prices`, Gabe-Tests in `fix138_finance`
  und `fix142_finance`, `ap09_engine_prices`) und Tests ohne Handelsbezug (Kampf-PP in `patch123_pp_prices`,
  Etagenmeldungen in `patch_payment_floor113`). Diese bleiben oder werden ersetzt (ENT-415). Die Bestandsaufnahme R7
  schätzt den Heuristikanteil der Handelstests auf ≈ 53 %.
- Die 19 Bestandsfehler von .301 betreffen keinen Handel und bleiben der Maßstab, bis sie behoben sind.

## 6 · Was bewusst bleibt

- `bookPurchase` und `bookSale` als Kern der Kasse.
- Der Extractor in jedem Zug (X8a).
- Der Gabepfad NSC→Spieler (`giftFree`) mit `moneyLiteral` als Bremse.
- Questlohn, Anteil, Gilde und Zwangspfade (Strafe, Raub) als eigene Regelpfade.
- Die Erfassung von Erzählerangeboten, aber nur noch für Unikate und Sonderdienste (X8b).
- `settleCanonicalPurchases` für Kanonangebote.
- Die AP-05-Wortliste `TERM_BIND`/`TERM_WORK` (`world.js:109–125`). Sie schneidet erzählte Fristen, Orte und Bedingungen
  aus Gildenauftragsnotizen und hat mit Warenidentität nichts zu tun. Ersatz wäre höchstens ein typisiertes Vertragsfeld
  (Frist, Ort), keine Warenklasse.

## 7 · Gesamtbilanz [E]

| Stufe | entfernt | neu | netto | Regex |
|---|---|---|---|---|
| 0 | 25–75 | 30–60 | +35 bis −45 | wenige |
| 1 | 200–320 | 100–200 | 0 bis −220 | 20 Muster an einer Stelle gebündelt (Wegfall in Stufe 3) |
| 2 | ≈ 0 | 30–60 | +30 bis +60 | – |
| 3 | 900–1.800 (mit dem stillen Überschreiben) | 250–400 | −500 bis −1.550 | −115 bis −150 |
| Überlappung Stufe 3 mit Stufe 0–1 | −50 bis −100 | – | +50 bis +100 | – |
| **Summe** | **≈ 1.000–2.150** | **≈ 400–700** | **≈ −300 bis −1.750** | **245 → ≈ 90–130** |

Die Spannen sind addiert und deshalb breit. Die Überlappung von Stufe 3 mit Stufe 0–1 (Namensabgleich in `trade.js`,
Teile von `bid` und der Extractor-Hinweise) ist abgezogen; das stille Überschreiben ist nur in Stufe 3 gezählt. Ohne
Stufe 3 bleiben netto etwa +100 bis −250 Zeilen.

Die Spalte „neu“ gilt **ohne** diese ungeschätzten Teile: Bestimmung des Händlers im Fokus und Doppelbuchungsschutz der
lokalen Quittung (Stufe 1), offene Positionen mit ihrer Erkennung, atomarer Korb sowie Schalter und Parallelbetrieb
(Stufe 3; §2). Die Untergrenze „netto −300“ ist deshalb nicht belastbar; das Gutachten Zuverlässigkeit, das offene
Positionen einrechnet, setzt 600–800 neue Zeilen an. Während der Parallelversion wächst der Code vorübergehend, weil
Alt- und Neupfad nebeneinander bestehen.

Die Summe überlappt mit der Schätzung der Synthese (netto −800 bis −1.600) und der Gutachten (Zuverlässigkeit netto −700
bis −1.200; Einfachheit brutto etwa −1.700 bis −2.200 entfernt, netto rechnerisch etwa −1.100 bis −1.750). Die
Gutachten schätzen vor allem die Größe der Ersatzteile unterschiedlich ein.

## 8 · Prototyp

Empfehlung H5-A ([08](08_NUTZERENTSCHEIDUNGEN.md#h5--was-geschieht-mit-dem-prototyp)): `src/v5x` (765 Zeilen, 597 Code)
bleibt auf `experiment/trade-architecture` und wird nicht übernommen; die Entscheidung liegt beim Nutzer.

Grund: Etwa ein Drittel der gezählten Sonderlogik-Zweige (23 von 67) sind Adapterkosten an A0 (Materialisierung,
Quoten, Nebenakte). Ein weiteres Drittel stammt aus dem Vorschlag (12) und aus der Direktzahlung samt Betragsprüfung
(12) ([prototyp/MESSUNG.md](prototyp/MESSUNG.md), Gutachten Einfachheit). In der empfohlenen Linie entfallen die
Adapter- und die Vorschlagszweige, weil sie innerhalb des A0-Buchs schneidet und ohne `propose` auskommt. Die
Direktzahlung bleibt in einfacherer Form (H15).
