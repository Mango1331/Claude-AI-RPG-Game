# 07 · Wege zum Abbau von Komplexität und Altcode

[Bericht](README.md) · [06 Zielempfehlung](06_ZIELEMPFEHLUNG.md) · [08 Nutzerentscheidungen](08_NUTZERENTSCHEIDUNGEN.md)

**Kurzfassung**

- Heute: rund 7.000 Zeilen Handelscode, etwa 245 Wortmuster. Gold wird an 20 Stellen in 9 Dateien gebucht. Der
  Änderungsdruck steigt, und die Korrekturen der letzten Builds waren überwiegend neue Wortlisten ([01](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md)).
- Der Abbau folgt einem Grundsatz: **ersetzen statt erweitern**. Jede Wortliste fällt nur, wenn ein typisiertes Feld
  ihre Aufgabe übernimmt. Gelöscht wird erst nach der Abnahme der jeweiligen Stufe (ENT-415).
- Geschätzte Bilanz über alle Stufen [E]: **etwa 1.200–2.450 Zeilen entfernt, 400–700 neu, netto etwa −500 bis −2.000**.
  Wortmuster sinken von etwa 245 auf etwa 90–130. Der große Teil hängt an Stufe 3 und damit am Folgelauf.
- Ohne Stufe 3 bleibt der Zeilengewinn klein (netto etwa 0 bis −500 [E]). Der Wert der Stufen 0–2 liegt in klaren
  Zuständigkeiten: eine Händlererkennung, ein GEAR-MARKET-Text, ein Angebotsbuch, eine Preisquelle je Warenart.
- Der Prototyp `src/v5x` wird nicht übernommen. Übernommen werden seine Testfälle.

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
Einschätzung [E].

### Stufe 0

| entfällt oder schrumpft | Ort | Größe | Ersatz |
|---|---|---|---|
| zweiter GEAR-MARKET-Text | `src/v4/items.js` `gearMarketText`, `gearMarketHint` (259–296) | 31 Zeilen | ein Text |
| Namensabgleich der Ware, teilweise | `trade.js` `wareOnSale` (539–557), `displayedWare` (515–527), `world.js` `sameWant`, `sameArticle` | ≈ 50 Zeilen | Warenklasse und Profil am Objekt |
| Namensurteil der Warenklasse | `items.js` `keepsLong`/`useOf` | ≈ 40 Zeilen | Warenklasse am Objekt |
| Wortliste AP-05 `TERM_BIND`/`TERM_WORK` | `world.js:107-116` | ≈ 10 Zeilen | Warenklasse am Objekt (wenn B07 darüber läuft) |

Neu: enge Eigentumsregel (eine Bedingung), Goldhelfer, Invariante. Summe [E]: etwa 80–150 Zeilen weniger, 30–60 neu.

### Stufe 1

| entfällt oder schrumpft | Ort | Größe | Ersatz |
|---|---|---|---|
| dreifache Händlererkennung | `counter.js` `ROLE_TRADES`, `tradeRole`, `roleTrade`, `shopKind`, `venueOf`, `SHOP_NAME` (19–67, 160–168); `settlement.js` `GEAR_WORDS`, `gearTradeTurn` (157–182); `catalog.js` `gearMarketDue`; `items.js` `openEquipmentStock` | ≈ 110 Zeilen, 17 Regex | eine Funktion `tradeOf` (≈ 20–30 Zeilen); die 9 Wortlisten in `rules.json` stehen danach nur noch dort und fallen in Stufe 3 |
| Tresensperre und Nachschub | `counter.js` `available` (69–74), `replenish` (137–154) | 24 Zeilen | `stock: ample` |
| Erzählerpreis verdrängt das Regal | `counter.js:181`, `:201` | wenige Zeilen | ein Buch |
| Erzählerblöcke PRICES und PENDING TRADE | `context.js` (≈ 1220–1300) | ≈ 30–80 Zeilen | Zeilen des Fokus-Händlers |
| Kartenpfade für eindeutige Beträge | `commands.js` `pay`, `paymentProposal` (teilweise) | ≈ 50–100 Zeilen | `pay` direkt |
| Erzählergebote für Beute | Teile von `world.js` `bid`, Extractor-Hinweise | ≈ 30–60 Zeilen | Ankaufsfenster |

Neu: `tradeOf`, Preisschild, lokale Quittung, Block für den Erzähler, Ankauf im Freitext. Summe [E]: etwa 200–450
Zeilen weniger, 100–200 neu.

### Stufe 2

Wenig Code. Das stille Überschreiben `world.js:5336-5372` (≈ 48 Zeilen mit `5405–5420`) wird zur sichtbaren Bindung,
sobald der Folgelauf die Preistreue des Erzählers zeigt. Neu sind die Tabelle als Daten und `priceOf` (≈ 30–60 Zeilen).

### Stufe 3

Hier liegt der große Abbau. Benannte Spannen (Auswahl, Größen aus [prototyp/MESSUNG.md](prototyp/MESSUNG.md) X6):

| Datei | Funktion | Zeilen |
|---|---|---|
| `world.js` | `offerLines` (Anteile für Engine-Ware) | bis 257 |
| `world.js` | `bid` | 107 |
| `world.js` | `dealTerms`, `saleCard`, `sale`, `lotOnTable`, `chosenSale`, `bidRefused` u. a. | ≈ 130 |
| `world.js` | Buchung nach der Erzählung „priced_within“ (5475–5518) | ≈ 45 |
| `finance_evidence.js` | `RATE_WORD` … (369–539), `commercialAnchor`, `priceEvidence` u. a. | ≈ 255 |
| `finance_evidence.js` | Zahlungsleser `GIVING`, `payArgument`, `playerPrice` | ≈ 212 |
| `trade.js` | `selectionWhy`, `acceptanceWhy`, `bidPart`, `offerAdvice` u. a. | ≈ 270 |
| `commands.js` | `offer.accept` 165, `buy` 55, `sell` 37, `acceptBid` 41, Kartenhelfer | ≈ 445 |
| `interpret.js` | `narrowConsent`, `amountErrors`, `financeHints` u. a. | ≈ 145 |
| `planner.js`, `extract.js`, `native_pay.js`, `rules.json` | Preisnotizen, Wortlisten, Kaufpfade | ≈ 110 |

Die Prototyp-Messung zählt für diese Spannen 2.004 Zeilen („kern“) und 408 weitere mit Direktzahlung. Die Gutachten
halten das für zu hoch, weil Teile davon wieder neu gebaut werden müssen (`counterQuotes`, `shopKind`) und weil
`PRICE_QUESTION` nicht ersetzt, sondern nur entfernt wurde (daraus F19). Realistisch [E]: **etwa 900–1.800 Zeilen
entfernt, 250–400 neu**.

## 3 · Prompts

| Rolle | Abbau [E] | Quelle |
|---|---|---|
| Erzähler | ein GEAR-MARKET-Text statt zwei: etwa −390 Tok in Zügen mit Ausrüstungsmarkt (846 statt 456 Tok); mit nur den Zeilen des Fokus-Händlers bis etwa −680 Tok | Gutachten Einfachheit |
| Planner | Handelsregeln (Streichliste 6.321 Zeichen) gegen einen kurzen Ersatz: etwa −0,9 bis −1,1k Tok je Aufruf | [prototyp/MESSUNG.md](prototyp/MESSUNG.md) X4 |
| Extractor | Angebots-, Gebots- und Abschlussregeln für Engine-Ware (3.952 Zeichen): etwa −0,76k Tok | ebd. |

Alle Werte sind Zeichen/4 geschätzt. Kein Modell hat die Ersatztexte gesehen. Die Planner- und Extractor-Einsparung
entsteht erst mit Stufe 3. Am Markt kann der Erzählerblock teurer werden, wenn er alle Händler enthält (X4 +452 Tok);
deshalb nur der Händler im Fokus.

## 4 · Wortmuster

Die Prototyp-Messung schätzt den Rückgang von etwa 245 Mustern (dazu 9 Wortlisten in `rules.json`) auf 92–127
([prototyp/MESSUNG.md](prototyp/MESSUNG.md)). Für die empfohlene Linie gilt dieselbe Größenordnung: **etwa 90–130 [E]**.
Was bleibt, sind Muster außerhalb von Buchungsentscheidungen, etwa `moneyLiteral` für die Gabe von Münzen und die
Satzzeichenregel für Fragen.

## 5 · Tests

- Neue Tests entstehen aus den Fällen des Prototyps (F1–F25, S0a, S0b, Originalfälle). Historische Tests werden nicht
  großflächig angepasst.
- Mit der Abnahme von Stufe 3 fallen die Heuristiktests des Altpfads weg, etwa 96 Finanzbelegtests, 129
  Angebotslesertests und 17 Preisheuristiktests (≈ 240; Synthese §4.3). Sie werden gelöscht, nicht umgeschrieben
  (ENT-415).
- Die 19 Bestandsfehler von .301 betreffen keinen Handel und bleiben der Maßstab, bis sie behoben sind.

## 6 · Was bewusst bleibt

- `bookPurchase` und `bookSale` als Kern der Kasse.
- Der Extractor in jedem Zug (X8a).
- Der Gabepfad NSC→Spieler (`giftFree`) mit `moneyLiteral` als Bremse.
- Questlohn, Anteil, Gilde und Zwangspfade (Strafe, Raub) als eigene Regelpfade.
- Die Erfassung von Erzählerangeboten, aber nur noch für Unikate und Sonderdienste (X8b).
- `settleCanonicalPurchases` für Kanonangebote.

## 7 · Gesamtbilanz [E]

| Stufe | entfernt | neu | netto | Regex |
|---|---|---|---|---|
| 0 | 80–150 | 30–60 | −20 bis −120 | wenige |
| 1 | 200–450 | 100–200 | 0 bis −350 | 17 Regex an einer Stelle gesammelt |
| 2 | ≈ 50 | 30–60 | ≈ 0 | – |
| 3 | 900–1.800 | 250–400 | −500 bis −1.550 | −80 bis −120 |
| **Summe** | **≈ 1.200–2.450** | **≈ 400–700** | **≈ −500 bis −2.000** | **245 → ≈ 90–130** |

Die Spannen sind einfach addiert und deshalb breit. Sie überlappen mit der Schätzung der Synthese (netto −800 bis −1.600)
und der Gutachten (Zuverlässigkeit netto −700 bis −1.200, Einfachheit etwa −1.700 bis −2.200). Die Gutachten schätzen
vor allem die Größe der Ersatzteile unterschiedlich ein.

## 8 · Prototyp

`src/v5x` (765 Zeilen, 597 Code) bleibt auf `experiment/trade-architecture`. Grund: Etwa ein Drittel der gezählten
Sonderlogik-Zweige sind Adapterkosten an A0 (Materialisierung, Quoten, Nebenakte), ein weiteres Drittel stammt aus dem
verworfenen Vorschlagsmodell ([prototyp/MESSUNG.md](prototyp/MESSUNG.md), Gutachten Einfachheit). In der empfohlenen
Linie entfallen beide Blöcke, weil sie innerhalb des A0-Buchs schneidet.
