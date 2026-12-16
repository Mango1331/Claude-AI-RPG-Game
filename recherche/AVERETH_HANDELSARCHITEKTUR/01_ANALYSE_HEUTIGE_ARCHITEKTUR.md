# 1 · Analyse der heutigen Architektur und ihrer Schwächen

[Bericht](README.md) · vorheriges Kapitel: – · nächstes Kapitel: [2 · Belege aus echtem Spiel und Code](02_BELEGE_SPIEL_UND_CODE.md)

**Kurzfassung**

1. Gold wird heute auf vier Wegen gebucht: durch Engine-Befehle vor der Erzählung, durch den Abgleich der Extraktion nach der Erzählung, durch die eigene Nachricht `#pay <ID>` und still am Tresen. Die Buchungen verteilen sich auf 20 Codestellen in 9 Dateien.
2. **Für denselben Gegenstand gibt es drei Preisautoritäten.** Das sind die Engine-Formel bzw. -Liste, der belegte Erzählpreis und beim Nachfüllen der alte Erzählpreis. Welche gilt, hängt von Weg, Ort und Vorgeschichte ab.
3. **Ware und Eigentum sind nicht typisiert.** Objekte kennen nur Halter und zwei Herkunftsmarken. Waren und Händler erkennt der Code über Namen und rund 245 Wortmuster. Die Händlererkennung ist dreimal getrennt gebaut.
4. **Die Buchung selbst hält die Regeln ein.** Die Schwächen liegen vor und neben ihr: Absichten im Freitext werden selten gebucht, Erzählung und Buch laufen auseinander, und gekaufte oder verkaufte Dinge verlieren Identität und Eigentümer.
5. Der Handelsteil umfasst etwa 7.000 Zeilen. Seine Änderungsrate steigt seit September Monat für Monat. Die Korrekturen in .300 und .301 erweiterten überwiegend Wortlisten.

---

## 0 Lesehilfe

### 0.1 Begriffe

| Begriff | Bedeutung in diesem Bericht |
|---|---|
| **A0** | Die heutige Produktlinie. Maßgeblich ist der Stand .301 (Version 4.3.0-c.6.6.301, Commit `c5ba68ec`). Mit „.300“ ist der Korrekturpatch gemeint (`8a840f39`). .302 (`8a79798b`) ändert am Handel nichts. |
| **II-B** | OpenRouter-Naturtest über die Oberfläche vom 16.12.2026 auf Stand .298. Er umfasst drei Kampagnen (Ivo, Linn, Mara) mit 146 bestätigten Eingaben ([BEFUNDE](../../testrun_10b/openrouter-20261216-ui-naturtest/BEFUNDE.md)). |
| **Planner** | Sprachmodell, das Freitext des Spielers in Befehle übersetzt, etwa `buy`, `sell`, `offer.accept`, `pay` oder `give`. Käufe und Verkäufe über HUD und Tresen laufen ohne Planner. |
| **Erzähler** | Sprachmodell, das die Antwort schreibt. Er führt Händler ein und nennt Waren, Preise und Gebote frei. |
| **Extractor** | Sprachmodell, das nach der Erzählung meldet, was darin geschehen ist: Angebote, Gebote, Geschenke und Bewegungen von Gegenständen. |
| **Engine** | Der deterministische Code. Er bucht Gold, Gegenstände, Angebote und Entscheidungen als Events. Der „Fold“ (`src/v4/domain.js`) baut daraus den Zustand. |
| **HUD** | Klassische Handelsleiste unter dem Chat. Sie schreibt einen festen englischen Satz („I buy 3 × … for 3 gold in total.“). Dieser läuft als erzählter Zug. |
| **Tresen** | Händlerpanel der Bühnenoberfläche, in den Quellen auch „Theke“. Es bucht Routinegeschäfte ohne Erzählung ([ENT-486](../../02_DESIGN_KANON.md), Kanon Z. 145). |
| **Zahlungskarte, `#pay`** | Sichtbare Bestätigungskarte für freie Zahlungen. Bezahlt wird erst durch die eigenständige Nachricht `#pay <ID>` (Kanon Z. 149). Gültig ist sie nur, solange Zug und Ort unverändert sind (`src/v4/native_pay.js:58-59`, [R2](analyse/bestandsaufnahme/R2_BUCHUNGSPFADE.md) Pfad 20); der Kanon nennt diese Bedingung nicht. |
| **ENT-…** | Nutzerentscheidung im [Ideenregister](../../ideenregister/REGISTER.md). |
| **K / N / D / P** | Ergebnisklassen aus dem Experiment ([Ergebnisse](prototyp/ERGEBNISSE.md)): **K** korrekt gebucht · **N** nicht gebucht und für den Spieler sichtbar (richtig bei unklarer Absicht, Frust bei klarer) · **D** stille Divergenz von Erzählung und Buch ohne Fehlbuchung · **P** Fehlbuchung. |
| **R1–R8** | Bestandsaufnahmen dieses Berichts ([analyse/bestandsaufnahme](analyse/bestandsaufnahme/)). R8 ist die Gegenprüfung der übrigen. |

### 0.2 Kennzeichnung der Aussagen

- **[gezählt]**: durch Zählen im Code, in Events oder in Dateien ermittelt (grep, git, Eventlisten).
- **[gemessen]**: durch Ausführen ermittelt, also Probe, Replay oder Test.
- **[E]**: Schätzung oder Abgrenzung mit Ermessen.
- **[vermutet]**: nicht geprüfte Annahme.

### 0.3 Codestand

- Codezitate wie `src/v4/trade.js:826` beziehen sich auf .301 (`c5ba68ec`).
- R1 bis R8 zitieren .300. Zwischen beiden Ständen haben sich im Handel nur `src/v4/world.js`, `src/v4/commands.js`, `src/v4/domain.js`, `src/v4/arrival.js` und `src/ui/stage/counter.js` geändert [gezählt, `git diff 8a840f39 c5ba68ec`].
- Die Änderung an `src/ui/stage/counter.js` betrifft nur die Darstellung: Das Bühnenkostüm des Händlers entfiel, die Datei schrumpfte von 315 auf 303 Zeilen [gezählt].
- In `world.js` und `commands.js` verschieben sich die Zeilen. Beispiel: Die Preisüberschreibung stand in .300 bei 5336-5340 und steht in .301 bei 5362-5366.
- Alle übrigen Handelsdateien sind unverändert, ihre Zeilenangaben aus R1–R8 gelten weiter.

---

## 1 Wie Handel und Zahlung heute ablaufen

### 1.1 Ein Handelszug durch die Pipeline

Ein Zug im Freitext durchläuft bis zu acht Stationen. HUD, Tresen und Gilde überspringen einige davon.

1. **Spieler.** Er schreibt Freitext oder löst im HUD oder am Tresen eine Aktion aus.
2. **Tresen.** Für einen anwesenden Händler berechnet die Engine eine Preisliste (`counterQuotes`, `src/v4/counter.js:170`). Ein Klick erzeugt einen festen Befehl. Ist die Buchung gelungen, ersetzt `localTradePanel` (`src/v4/counter.js:225`, Aufruf `src/v4/runtime.js:630`) die Erzählung durch eine Systemzeile „[SYSTEM // HANDEL]“.
3. **Planner.** Er arbeitet nur bei Freitext und übersetzt die Absicht in Befehle. Er wird höchstens dreimal aufgerufen ([R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md) §1.10).
4. **Engine vor der Erzählung.**
   - Die Befehle führt `src/v4/commands.js` aus: `pay` 2341, `buy` 2491, `sell` 2546, `offer.accept` 2583, `give` 2266.
   - Gebucht wird in `bookPurchase` (`src/v4/trade.js:826`) bzw. `bookSale` (`src/v4/trade.js:1144`).
   - Das Ergebnis geht als Statuszeile an den Erzähler, etwa „BUYS —“, „NOT BOUGHT —“, „WANTS —“, „CLARIFY“ oder „NOT PAID —“.
5. **Erzähler.** Er bekommt:
   - die Statuszeilen;
   - die offenen Angebote am Ort („TRADE HERE NOW“, `src/context.js:1296-1299`);
   - nur bei erkannten Ausrüstungszügen den GEAR-MARKET-Text (`src/context.js:1289-1290`);
   - seit .300 die bereits gebuchten Schritte (`bookedSince`, `src/host.js:376`).
6. **Extractor.** Er meldet Angebotszeilen mit Preis und Zitat, Gebote, Geldgeschenke, Objektbewegungen und Übergriffe der Erzählung.
7. **Abgleich in `world.js` nach der Erzählung.** Jede Meldung wird gegen den Wortlaut der Erzählung geprüft (`src/v4/finance_evidence.js`). Dann geschieht Folgendes:
   - Angebote werden angelegt (`offerLines`, `src/v4/world.js:5244-5545`).
   - Bei regulärer F-Ausrüstung wird der Erzählpreis durch den Enginepreis ersetzt (`world.js:5362-5366`).
   - Gebote werden angelegt (`world.js:5690`), Geldgeschenke gebucht (`giftFree`, `world.js:4129-4200`) und Bewegungen übernommen (`objectMove`, `world.js:5036-5153`).
   - Vorab zugestimmte Käufe und Verkäufe werden nachgebucht (`world.js:5209, 5533, 5786, 5935`).
   - Am Zugende kann der Ausrüstungsbestand eröffnet werden (`openEquipmentStock`, Aufruf `world.js:3413`).
8. **Fold und Anzeige.** `src/v4/domain.js` baut den neuen Zustand. HUD und Tresen zeigen ihn im nächsten Zug.

Daneben gibt es zwei Wege ohne Modellaufruf. Die native Zahlung `#pay <ID>` (`src/v4/native_pay.js`) bucht eine bestehende Karte. Die Gilde (`src/v4/guild.js`, Bühnenpanel `localGuildPanel`) bucht Registrierung, Gebühren, Auszahlung und Teilung ([ENT-471](../../ideenregister/REGISTER.md)).

### 1.2 Rollen der Bestandteile

| Bestandteil | Aufgabe im Handel | Was er entscheidet | Ort |
|---|---|---|---|
| Spieler | Absicht und Zustimmung | Ob er kauft, verkauft oder zahlt. Nach Kanon Z. 147 gilt: „Angebot ist keine Zustimmung.“ | – |
| HUD | Kauf oder Verkauf eines gespeicherten Angebots als fester Satz; erzählter Zug ohne Planner | Zeile und Menge | `src/ui_trade.js`, `src/trade_input.js` |
| Tresen | stilles Routinegeschäft | Zeile und Menge; der Preis kommt aus der Projektion | `src/v4/counter.js`, `src/ui/stage/counter.js`, `src/ui/stage/guild-trade.js` |
| Planner | Freitext in Befehle | Angebotszeile, Menge, Preisgrenze `max_gold` | `src/v4/planner.js`, `src/v4/interpret.js` |
| Engine (`trade.js`, `commands.js`) | prüft Angebot, Menge, Vorrat, Zustimmung und Preisgrenze; bucht | Buchung | `src/v4/trade.js:826, 1144` |
| Erzähler | Szene, Händler, Ware, Preis, Gebot | Ware und Preis, außer bei regulärer F-Ausrüstung | Prompt, `src/context.js` |
| Extractor | meldet Angebote, Gebote, Geschenke und Bewegungen aus der Erzählung | welche Zeilen und Beträge gemeldet werden | `src/v4/extract.js` |
| `world.js`-Abgleich | prüft Wortbelege, legt Angebote an, bucht nach | ob ein Erzählpreis gilt | `src/v4/world.js` |
| `finance_evidence.js` | Wortbelege für Beträge (Münzwort, Zitat, Bedingung) | ob ein Betrag „belegt“ ist | `src/v4/finance_evidence.js` (753 Zeilen) |
| Zahlungskarte und `#pay` | freie Zahlungen und bestätigungspflichtige Käufe | Ausführung erst in der eigenen Nachricht | Karten: `commands.js:251, 283, 325, 356, 380`, `src/v4/living.js:798`, `world.js:4213, 5910`; Buchung: `native_pay.js` |
| Gilde | Registrierung, Gebühren, Auszahlung, Teilung | alles Engine | `src/v4/guild.js`, `src/party_rewards.js` |
| Questlohn | Gildenvertrag: Engine. Lohn für private Arbeit: belegte Geldübergabe in der Erzählung, gebucht wie ein Geldgeschenk | Betrag bei Gilde fest, sonst aus der Erzählung | `guild.js:982`; `giftFree`, `world.js:4129-4200`. Nur historische Kampagnen mit formalen privaten Aufträgen: Altpfad `finishPayment`, `world.js:3621-3630` (Weiche `world.js:2928-2931`) |
| Unterkunft, Mahlzeit, Dienst | erzähltes Dienstangebot; `service.granted` | Preis vom Erzähler; ein Bett gilt 24 Stunden | `src/v4/domain.js:330, 341, 621`; Tresen: `routineService`, `counter.js:85` |
| Geschenke | NSC an Spieler (Gold): `giftFree` nach der Erzählung. Spieler an NSC: Gegenstand sofort über `give`, Gold nur über Karte | Betrag aus der Erzählung bzw. vom Spieler | `world.js:4129-4200`; `commands.js:2266` |
| Fähre und Maut | kein eigener Mechanismus; Dienstangebot der Art `other` oder freie Zahlung, nicht mit der Reise verknüpft | wie dort | [R2](analyse/bestandsaufnahme/R2_BUCHUNGSPFADE.md) Pfad 44, R8 §4 |

### 1.3 Übersicht: Handelsart, Weg, Buchungszeitpunkt, Preisquelle, Modellaufrufe

Modellaufrufe zählen hier Planner, Erzähler und Extractor zusammen. „Normal“ ist der Weg ohne Wiederholung, „max“ die Obergrenze im Code ([R3](analyse/bestandsaufnahme/R3_LLM_ROLLEN_TOKEN.md) §3, R8 §1.10). Die Maxima sind Codepfade, keine Messwerte.

| Handelsart | Weg | Buchungszeitpunkt | Preisquelle | Modellaufrufe |
|---|---|---|---|---|
| Routinekauf am Tresen | Klick → `localTradePanel` → `bookPurchase` | sofort, keine Erzählung | Tresenprojektion: gespeichertes Angebot, sonst Regal oder Spezialistenbestand (`counter.js:170-223`); F-Ausrüstung zum Enginepreis | **0** (R4: 3 Klicks, 2 Nachrichten) [gemessen] |
| Routineverkauf am Tresen | Klick → `bookSale` | sofort | belegtes Erzählgebot, sonst Engine-Ankauf 50 % bzw. 75 % (`counter.js:114`, Kanon Z. 145) | **0** |
| Kauf oder Verkauf über das HUD | fester Satz → `offer.accept` mit `hudTrade` | vor der Erzählung (`commands.js:2717`) | gespeichertes Angebot | 2 normal, 4 max |
| Kauf im Freitext, Angebot offen | Planner → `offer.accept` → `bookPurchase` | vor der Erzählung | gespeichertes Angebot | 3 normal, 7 max |
| Kauf im Freitext, kein Angebot | Planner → `buy` → „WANTS“ oder „CLARIFY“; Erzähler nennt den Preis; Extractor meldet das Angebot | nach der Erzählung, wenn eine passende Vorabzustimmung vorliegt (`world.js:5209, 5533`); sonst erst im Folgezug | Erzählpreis mit Wortbeleg (`dealTerms`, `world.js:5599`); reguläre F-Ausrüstung: Enginepreis (`world.js:5362-5366`) | 3 plus 0 oder 3, bis 14. R4 Fall C3: erster Zug gemessen („WANTS“); daraus abgeleitet ≥ 4 Nachrichten und ≥ 6 Aufrufe (nicht gemessen) |
| Verkauf im Freitext | Erzählgebot → Gebot (`world.js:5690`) → Zustimmung → `acceptBid` (`commands.js:816-856`, `bookSale` 845) | im Folgezug; mit Vorabzustimmung nach der Erzählung (`world.js:5786, 5935`) | Erzählgebot, wörtlich belegt | wie Freitextkauf |
| Unterkunft, Mahlzeit, Dienst | erzähltes Dienstangebot → `offer.accept` | wie Kauf | Erzähler; keine Engine-Preistabelle ([R1](analyse/bestandsaufnahme/R1_ANGEBOTE_PREISE_WAREN.md) §2.1) | wie Kauf; am Tresen 0 |
| Freie Zahlung (Lohn, Trinkgeld, Bestechung) | Planner `pay` → Zahlungskarte → Spieler sendet `#pay <ID>` allein | in der `#pay`-Nachricht (`native_pay.js:69, 129`) | Betrag aus den Worten des Spielers | 3 plus 0 |
| Gildengebühr, Registrierung | Gildenpanel; Registrierung als Karte `registration` | sofort bzw. per `#pay` | Kanonpreis | 0 am Gildenpanel |
| Questlohn Gilde mit Teilung | `quest.turn_in` | sofort (`guild.js:982`, `party_rewards.js:122, 186, 205`) | Vertrag und Gruppenvereinbarung | 0 am Gildenpanel |
| Lohn für private Arbeit | Erzählung → Extractor `coin.gift` → `giftFree`, also derselbe Weg wie ein Geldgeschenk; nur historische Kampagnen mit formalen privaten Aufträgen: `finishPayment` | nach der Erzählung (`world.js:4198`; Altpfad `world.js:3628`) | Erzählbetrag mit Wortbeleg | 3 |
| Geldgeschenk NSC an Spieler | Extractor → `giftFree` | nach der Erzählung (`world.js:4198`) | Erzählbetrag mit Wortbeleg | 3 |
| Geschenk Spieler an NSC | Gegenstand: `give`; Gold: Karte und `#pay` | Gegenstand sofort; Gold per `#pay` | – bzw. Spielerbetrag | 3 bzw. 3 plus 0 |
| Fähre, Maut | kein eigener Weg | wie Dienst oder freie Zahlung | Erzähler | wie dort |

---

## 2 Strukturbefunde

Die folgenden Befunde beschreiben den Bau, nicht einzelne Fehler. Die Fälle aus dem Spiel stehen in [Kapitel 2](02_BELEGE_SPIEL_UND_CODE.md).

### B1 Drei Preisautoritäten

| Autorität | Gilt für | Code |
|---|---|---|
| Engine-Formel bzw. -Liste | reguläre F-Ausrüstung (`gearRetailPrice`); Gildengebühren, Handbücher, Dungeontor; Tresen-Ankauf 50 % bzw. 75 %. Tränke und Skill-Quellen haben einen Engine-Wert (`value_gold`), der aber nur im Tresenbestand gilt | `src/v4/items.js:423-435`; `counter.js:114-133` |
| Erzählpreis mit Wortbeleg | alle übrigen Waren, Unterkunft, Mahlzeit, Dienste, Gebote; im erzählten Weg auch Tränke | `dealTerms`, `world.js:5599`; `finance_evidence.js` |
| alter Erzählpreis beim Nachfüllen | ausverkaufte Lose am Tresen nach 24 Stunden | `replenish`, `counter.js:137-154` |

- Der Erzählpreis verdrängt am Tresen die Engine-Liste. Das Regal erscheint nur, solange am Ort noch kein Angebot erzählt wurde (`counter.js:201`). Der Spezialistenbestand erscheint nur, solange dieser Händler am Ort noch kein erzähltes Angebot hat (`counter.js:181`). Belegt durch R8 §1.4.
- Dabei ist `stock` kein Vorrat, sondern eine Herkunftsmarke der Engine: `'counter'` (`counter.js:174`), `'manuals'` (`guild.js:1063`), `'f_gear'` (`items.js:664`). Bei einem Händler stammen Angebote ohne diese Marke aus der Erzählung (`offerLines`, Emit `world.js:5500`).
- Der Preis hängt also nicht am Gegenstand, sondern an Weg, Ort und Vorgeschichte.
- Gemessen: Erzählt der Alchemist einen Heiltrank für 8 oder 60 Gold, verkauft der Tresen still zu 8 bzw. 60 statt zu 24 Gold (R8 §1.4, Probe `r4_sources2`).

### B2 Drei Buchungszeitpunkte und der Tresen

1. **Vor der Erzählung** bucht `commands.js`:
   - `offer.accept` → `bookPurchase` (2717);
   - `acceptBid` → `bookSale` (845);
   - Abgabe, `give`, Kapitulation (Gold 3797).
2. **Nach der Erzählung** bucht `world.js`:
   - vorab zugestimmte Käufe (5209, 5533) und Verkäufe (5786, 5935);
   - `giftFree` (4198), auch für Lohn privater Arbeit; nur in historischen Kampagnen mit formalen privaten Aufträgen der Altpfad `finishPayment` (3628, Weiche 2928-2931);
   - erzwungene Übergaben (5829);
   - Objektbewegungen (5036-5153).
3. **In einer eigenen Nachricht** bucht `#pay <ID>` (`native_pay.js:69, 92, 110, 121, 129`).
4. **Am Tresen** wird wie unter 1 gebucht, die Erzählung entfällt aber.

Zählung [gezählt, .301, `git grep`]:

| Ereignis bzw. Aufruf | Stellen |
|---|---|
| `coin.changed` | 20 Stellen in 9 Dateien; ohne den Altpfad `src/v4/delta.js` 18 in 8 |
| `transaction.completed` | 12 Stellen in 7 Dateien: `src/party_rewards.js` 3, `world.js` 2, `trade.js` 2, `native_pay.js` 2, `commands.js`, `surrender.js`, `guild.js` je 1 (R7 §1.5 nannte 6 Dateien; auf .300 ebenfalls 7) |
| `offer.created` | 9 Stellen in 5 Dateien |
| `bookPurchase` | 5 Aufrufer (R7 nannte 4, listete aber 5; R8 §1.12) |
| `bookSale` | 4 Aufrufer |
| Zahlungskarten | 8 Stellen in 7 Funktionen (R4 nannte 5, R7 6; R8 §1.12) |

- Keine Invariante verbindet `coin.changed` mit `transaction.completed` (R2 §0).
- Etwa 10 Goldbuchungen laufen direkt, also außerhalb von `bookPurchase` und `bookSale` (R8 §2, W8).
- Atomar ist nur der Warenkorb des HUD, dazu `nativePay` und die Kapitulation. Die Gruppierung mehrerer Zeilen ist eine Entdoppelung, keine Atomarität (R8 §2, W11).

### B3 Ware, Identität und Eigentum sind nicht typisiert

- Der Objekt-Fold kennt `holder` sowie die Marken `had_pc` und `laid_by_pc` (`src/v4/domain.js:229-270`, Marken 233, 246-247, 253-255). **Ein Eigentümerfeld gibt es nicht** (R8 §1.6).
- Ob eine Sache zum Verkauf steht, entscheidet ihr Name (`wareOnSale`, `src/v4/trade.js:539-557`). Der Kopfkommentar sagt es ausdrücklich: Was kein Angebot nennt, „stay free to take“ (`trade.js:527-538`).
- Wiedererkennung über Namen und Kopfwörter: `displayedWare`, `sameArticle` (`world.js:5317-5319`), `purchaseLines`, `headOf`, `sameWant` (`world.js:5962`). Siehe R1 §3.
- Seit .300 gibt es genau eine Warenklasse (`provisions`). Sie wird per Namens-Regex vergeben (`items.js:76-95`). Qualität kennt nur die Ausrüstung (R8 §4).
- Die Ausrüstungsforschung führt die Frage offen: „Wie bleiben Profil, Preis, Eigentum und einmalige Funde bei Nachlieferung, Übergabe und Wiederverkauf erhalten?“ ([ENT-498](../AVERETH_AUSRUESTUNGSFORSCHUNG/08_GEGENREVIEW_UND_ENTSCHEIDUNGEN.md)).

### B4 Händlererkennung dreimal mit getrennten Wortlisten

| Stelle | Zweck | Code |
|---|---|---|
| `openEquipmentStock` | Ort- und Rollen-Regex für den Ausrüstungsbestand | `src/v4/items.js:650, 655` |
| Tresen | `ROLE_TRADES`, `shopKind`, `ATLAS_TRADE`, `SHOP_NAME`, `venueOf` | `src/v4/counter.js:19-37, 39-64, 160-168` |
| GEAR-MARKET-Auslöser | `GEAR_WORDS`, `gearTradeTurn` | `src/v4/settlement.js:157, 166-182` |

- Die drei Listen sind nicht abgeglichen. `GEAR_WORDS` enthält zum Beispiel „smith“ und „sword“, aber weder „dagger“ noch „knife“, „axe“, „stall“ oder „sale“ [gezählt, `settlement.js:157`].
- `counter.js:186` setzt den Ersatznamen `'shop'` ein.
- Clerk und Rudd erhielten im Korpus `shopKind` = null (R5 E13).

### B5 Den Enginebestand gibt es erst nach der Erzählung

- `openEquipmentStock` wird am Zugende aufgerufen, also nach der Erzählung (`world.js:3413`; R8 §4).
- Im ersten Handelszug an einem Ort erfindet der Erzähler daher Waren und Preise. Reguläre F-Zeilen überschreibt die Engine danach (B9).
- Der Vorrat ist die erzählte Losgröße. Die Entscheidung „Stückware ausreichend vorhanden“ (ENT-438, ENT-439) ist nicht umgesetzt (R8 §4; R6 offene Fragen).

### B6 Die Tresenpreise kennt nur die Oberfläche

- `counterQuotes` (`counter.js:170`) wird nur gelesen von `src/trade_input.js:2, 82-86, 136` und `src/ui/stage/guild-trade.js:257` (R8 §1.4) [gezählt].
- Erzähler und Planner sehen nur die gespeicherten Angebote, nämlich „TRADE HERE NOW“ (`src/context.js:977ff`) und den Planner-Katalog (`src/v4/interpret.js:174`).
- Gemessen: Für dieselben 11 Posten liegt das Enginegebot bei 123 Gold. Die Erzählung handelte 37, 39 und 42 Gold aus (R8 §1.4, Probe `t88_probe`).

### B7 Eine offene Kauf- oder Verkaufsentscheidung sperrt den Tresen

Der Code verlangt in `available()`:

```
!s.decisions?.some(d => d.kind === 'purchase' || d.kind === 'sale' || d.party === party)
```

(`src/v4/counter.js:69-74`, Zeile 73)

- Ort und Händler werden dabei nicht geprüft. Jede offene `purchase`- oder `sale`-Entscheidung sperrt also jeden Tresen.
- Eine solche Entscheidung schließt nur in diesen Fällen:
  - beim Verlassen des Ortes (`src/v4/arrival.js:116-122`);
  - bei ausdrücklicher Reise (`world.js:3219-3220`);
  - bei passendem Kauf (`commands.js:2741`);
  - bei gleicher neuer Anfrage (`commands.js:780`);
  - bei Abgleichsfehlern nach der Erzählung (`world.js:5506-5541`).
- Gebucht werden darf die Zustimmung aber nur im Zug ihrer Entstehung (`trade.js:837`: `consent.turn !== s.turn` → Fehler).
- Gemessen: Nach einer Freitextanfrage fällt der Tresen von 1 auf 0 Angebote (R4, Probe `r4_decision`).

### B8 Zwei verschiedene GEAR-MARKET-Texte

| | Planner und Extractor (Katalog) | Erzähler |
|---|---|---|
| Aufruf | `src/v4/catalog.js:600` → `items.js:259-272` | `src/context.js:1289-1290` → `items.js:274-281` |
| Werte der Qualitätsstufen | 4 / 6 / 8 / 10 / 12 | 6 / 10 / 14 / 18 / 22 |
| Zeile „Regular F retail …“ | fehlt | vorhanden |
| Länge | 1.823 Zeichen | 3.384 Zeichen |

- Quelle: R8 §1.3 [gemessen].
- Der Erzähler bekommt den Text nur, wenn die Wortliste den Zug als Ausrüstungszug erkennt (B4).
- Planner und Extractor sehen nie die Listenpreise.

### B9 Die Preisüberschreibung in `world.js`

Für jede reguläre F-Zeile setzt `world.js:5362-5366` drei Werte neu:

- `price_gold = gearRetailPrice(content, profile) * (l.qty ?? 1)`;
- `what: gearOfferName(profile)`;
- `appearance: l.what`.

Damit gilt:

- Die Überschreibung gilt für **jede neue reguläre F-Zeile**, gleich ob der Zug als Ausrüstungszug erkannt wurde (R8 §1.2).
- Ausgenommen ist nur die bezeugte Neubepreisung eines schon offenen Angebots: derselbe Verkäufer, derselbe Ort, derselbe Artikel in gleicher Menge, aber ein anderer genannter Preis (`revised`, `world.js:5354-5360`). Diese Zeile behält den belegten Erzählpreis. Wird dieselbe Zeile zum selben Preis erneut gemeldet, bleibt die bestehende Zeile (`world.js:5344-5345`).
- Ob der Erzähler den Enginepreis vorher kannte, hängt dagegen an der Wortliste von B4.
- Jede nicht erkannte Formulierung erzeugt die Abweichung aus L14: Die Erzählung nennt 8, 14, 22 und 10 Gold, das Buch 80, 80, 140 und 96 (Kapitel 2, Fall L14).

### B10 Erzählnamen und Katalognamen fallen auseinander

- Nach B9 heißt die Buchzeile etwa „common F-Rank dagger“. Der Erzählname, etwa „River Blade“, steht nur noch in `appearance`.
- `appearance` wird nur in `trade.js` gelesen (412, 490, 517, 553, 914). Planner-Katalog, „TRADE HERE NOW“ und Oberfläche (`trade_input.js:189`) zeigen ihn nicht (R8 §4.1).
- Gemessen (Probe `ident.mjs`): „the River Blade“ findet keine Zeile, „a dagger“ findet drei.

### Weitere Einzelbefunde

- `offer.decline` schließt das ganze Angebot. Einen Storno-Pfad gibt es nicht (R2 §2, R8 §4).
- Die Anfrage „Sortiment erfragen“ liefert dem Erzähler keinen Preiskontext. Ivo s331 und Linn s14 enthalten weder GEAR MARKET noch TRADE HERE NOW (R8 §4).
- `linePrice` arbeitet nur mit ganzzahligen Stückpreisen (`trade.js:220-227`).

---

## 3 Umfang und Änderungsdruck

### 3.1 Größe

| Größe | Wert | Art | Quelle |
|---|---|---|---|
| Handel und Zahlung im engeren Sinn | ≈ 7.000 Zeilen (≈ 5.800 Codezeilen), ≈ 9,4 % von 74.690 Zeilen JavaScript in 263 Dateien | Summe gezählt; Abgrenzung [E] | [R7](analyse/bestandsaufnahme/R7_KOMPLEXITAET.md) §1 |
| davon reine Handelsmodule | 4.058 (u. a. `trade.js` 1.311, `finance_evidence.js` 753, `counter.js` 246, `native_pay.js` 146, `economy.js` 310) | gezählt | R7 §1 |
| davon Handelsanteil in Pipeline-Mischdateien | 2.432 (kuratierte Gegenprobe: `world.js` ≈ 936, `commands.js` ≈ 860) | gezählt, Zuordnung [E] | R7 §1 |
| davon Inhalt und Preis | 252 | gezählt | R7 §1 |
| davon Oberfläche und Host | 277 | gezählt | R7 §1 |
| zusätzlich Besitz, Übergabe, Vergütung | ≈ 7.500 Zeilen insgesamt | [E] | R7 §1 |
| Wortmuster | 245 Regex-Literale (169 in reinen Handelsmodulen, 76 in Mischdateien); dazu 33 `RegExp()`-Konstruktionen und 9 Wortlisten in `content/rules.json`; 44 Statuslabels | gezählt, für .301 nachgezählt | R7 §1; [Messung](prototyp/MESSUNG.md) |
| `finance_evidence.js` | 78 Literale und 27 `RegExp()`; nach dem Einfrieren noch +198/−7 Zeilen | gezählt | R8 §1.13 (R2 nannte 65 + 26, widerlegt) |
| Goldbuchung | `coin.changed` an 20 Stellen in 9 Dateien | gezählt, .301 | eigene Nachzählung |
| Handelsanteil der Prompts | Planner 17,3 % von 52.035 Zeichen; Extractor 17,6 % von 38.200; Erzählervertrag 1,7 %. Mit Hilfs- und Mischsätzen 32,4 %, 37,5 % bzw. 6,3 % | gezählt | R3 §2.1 |
| Handelsanteil der Tokens in II-B | reiner Handelsteil ≈ 8,6 % des Inputs; mit Hilfs- und Mischsätzen ≈ 18,4 % (≈ 619 k von 3.362.304 Tokens) | [E] | R3 §2.3 |
| Tests | Handelsstufe: 114 Dateien, 1.142 ausgeführte Tests (22,8 %), 20.843 Zeilen Testcode. In einer Stichprobe von 36 Handelstests prüfen ≈ 53 % Heuristiken auf Modelldaten (±16 Prozentpunkte) | gezählt; Stichprobe [E] | R7 §3 |
| Replay-Korpus | 175 von 2.235 Fällen (7,8 %) mit einem Kern-Handelsereignis; 21 % der Ablehnungen (97) handelsbezogen | gezählt | R7 §4 |

Die Dateigrößen stammen aus .300. Von den reinen Handelsmodulen ändert .301 nur `src/ui/stage/counter.js` (315 → 303 Zeilen, Bühnenkostüm entfernt) [gezählt]; zu den Mischdateien siehe §0.3.

### 3.2 Änderungsrate

Reine Handelsdateien sind `trade`, `counter`, `finance_evidence`, `native_pay`, `economy`, `trade_input`, `ui_trade`, Bühnen-Tresen und Gildenhandel. Quelle der Tabelle ist R7 §2 [gezählt].

| Monat 2026 | Commits an reinen Handelsdateien | Anteil der Commit-Betreffe mit Handelsbegriff | neu angelegte Kerntestdateien des Handels |
|---|---:|---:|---:|
| September | 2 | 4 % | 4 |
| Oktober | 25 | 6 % | 25 |
| November | 33 | 11 % | 29 |
| Dezember (bis 16.12.) | **42** | **17 %** | **56** |

- Insgesamt sind es 102 Commits an reinen Handelsdateien, von 1.492 Commits.
- In den Pipeline-Mischdateien haben 376 von 655 Commits mindestens eine handelsbezogene Diffzeile. 148 Commits haben 10 oder mehr.
- An den 114 Kerntestdateien gab es 530 Änderungscommits (R7 §2.4).
- Die Rate steigt, obwohl der Dezember erst zur Hälfte gezählt ist. R7 §2.4 listet die Fix-Serien, darunter sechs Finanz-Builds an einem Tag (01.11.).

### 3.3 Art der letzten Korrekturen

| Patch | Punkt | Änderung | Art |
|---|---|---|---|
| .300 | AP-02 Proviant für SUPPLY | Warenklasse `provisions` als Feld am neuen Vertrag; ob eine Ware dazugehört, entscheidet eine Namens-Regex (`items.js:76-95`, `content/rules.json:714-719`); gilt nur für neue Verträge | Vertragsfeld (Warenklasse) plus Namens-Regex |
| .300 | AP-04 gebuchte Schritte | `bookedSince` nennt dem Erzähler bis zu 4 gebuchte Schritte (`src/host.js:376-391`) | strukturell (Kontext) |
| .300 | AP-05 Vertragsnotizen | `TERM_BIND`, `TERM_WORK` verwerfen erzählte Vertragsbedingungen | Wortliste |
| .300 | AP-09 Ausrüstungszug | `GEAR_WORDS` und `venueStep` (`settlement.js:157, 166-182`) | Wortliste |
| .300 | AP-10 Tresen am Ort | `ROLE_TRADES` und `venueOf` (`counter.js:19-37, 162-168`) | Wortliste |
| .300-Abschluss, ausgeliefert mit .301 | `TERM_BIND` erweitert | „only … if/when/once/after“, Regel für they/them, negativer Rückblick „(?<!empty )“ (`world.js:109-125`); jetzt auch für Lieferverträge | Wortliste |
| .300-Abschluss, ausgeliefert mit .301 | Übergabe am Gildenschalter | neues Tor `toDesk` (`commands.js:534-536`) in der vorhandenen `deskHandover` (Prüfung `commands.js:538`); es nutzt die schon bestehenden `DESK_TAKER`, `independentPayment` und `deskStaff` (`commands.js:730-765`, aus Paket 1B/2) | vorhandene Wortlisten plus Zustandsprüfung; keine neue Regel (.300 §9) |

- Quellen: [Korrekturpatch .300](../AVERETH_KORREKTURPATCH_300/README.md) §2 und §9, R5 §0 Nr. 3 und §2, `git diff 8a840f39 c5ba68ec`.
- Die beiden letzten Zeilen stammen aus der Abschlusskorrektur nach der GPT-Gegenprüfung von .300 (Commits `b1cbd953`, `0d86a074`). Sie sind erst im Produktstand .301 enthalten.
- Strukturell war AP-04, teilweise AP-02: Der Vertrag trägt seither eine Warenklasse, die Zugehörigkeit einer Ware entscheidet aber weiter ihr Name (R5 §2 E01). Die Übergabe am Schalter (G1) verknüpft vorhandene Wortlisten mit einer Zustandsprüfung. Die übrigen Punkte ergänzten Wortmuster.

---

## 4 Schwächen

Jede Schwäche nennt die strukturelle Ursache, das Symptom im Spiel und den Beleg. Die Fälle sind in [Kapitel 2](02_BELEGE_SPIEL_UND_CODE.md) ausgeführt.

**S1 Ein Wunsch im Freitext bucht erst im zweiten Schritt.**
- *Ursache.* Eine Buchung aus Freitext braucht vier Dinge im selben Zug: einen Planner-Befehl, eine offene Angebotszeile mit Wortbeleg, eine passende Zustimmung und einen passenden Namen. Ohne Angebot endet der Kauf mit „WANTS“ oder „CLARIFY“. Eine Zustimmung gilt nur im Zug ihrer Entstehung (`trade.js:837`).
- *Symptom.* Der Spieler handelt. Die Erzählung erzählt den Handel, gebucht wird nichts.
- *Beleg.* In II-B buchte kein Freitextzug: 0 von 9 Absichten, alle 13 Transaktionen liefen über HUD, Tresen oder Gilde [gezählt, R5 §4, R8 §1.11].
  - Ein Produktfehler war davon nur I348. Drei Nichtbuchungen waren richtig (I295, I354, L77), I52 lief bewusst über die Karte, vier Züge waren Anfragen oder eine Forderung des NSC (L14, I323, I334, I47; Einordnung in [Kapitel 2](02_BELEGE_SPIEL_UND_CODE.md) §3.1).
  - Die Zahl zeigt also, dass Freitext in II-B nie buchte. Sie zeigt nicht neun verfehlte Buchungen.
  - **Die klaren Fälle sind I348 und User30 T88** (R5-02, R5-12).
  - Im ganzen Korpus der Experimentauswertung zeigt sich das Muster: Eine Freitext-Zusage zu einem stehenden Angebot bucht in 54 von 63 Fällen, ein direkter Kauf- oder Verkaufsbefehl fast nie (Kauf 1 von 22, Verkauf 1 von 36). 57 von 72 Angebotsbuchungen fallen einen Zug nach dem Angebot [nachgezählt, [Kapitel 2](02_BELEGE_SPIEL_UND_CODE.md) §3.6].

**S2 Erzählung und Buch laufen still auseinander.**
- *Ursache.* Der Erzähler entscheidet Preis und Ausgang frei. Die Engine überschreibt danach (B9), verwirft oder meldet nur einen Hinweis (`overreach`, `world.js:5864`; Anzeige `src/v4/reply_hints.js:85-111`). Die Tresenpreise sind für ihn unsichtbar (B6).
- *Symptom.* Die Erzählung nennt 8 Gold, das Buch verlangt 80. Die Erzählung lässt eine Mahlzeit bezahlen, das Gold bleibt gleich. Der Vertrag „schließt bei 45 Gold“, das Buch steht bei 0/3.
- *Beleg.* L14, L77, I345, T88. Im Experiment liegen 7 von 34 A0-Läufen in Klasse D [gemessen, [Ergebnisse](prototyp/ERGEBNISSE.md) §5].

**S3 Der Preis hängt vom Weg ab, nicht von der Ware.**
- *Ursache.* Es gibt drei Preisautoritäten (B1). Der Erzählpreis verdrängt die Engine-Liste am Tresen.
- *Symptom.* Dieselbe Beute bringt am Tresen nach einem Erzählgebot 7 Gold, über den Engine-Ankauf 4. Ein Trank kostet je nach Erzählung 8, 24 oder 60 Gold.
- *Beleg.* L61 (R5-06), Probe `r4_sources2` (R8 §1.4). Nur 59,4 % der erzählten Preise liegen innerhalb ×0,5 bis ×2 einer Referenz [gezählt, [Korpus](analyse/experiment/KORPUS_NOTIZ.md)]. Die Referenzen sind nicht freigegeben.

**S4 Waren haben keine Identität.**
- *Ursache.* Erkennung über Namen und Kopfwörter (B3, B10).
- *Symptom.* Gekaufter Proviant zählt nicht für den Proviantvertrag. Die „River Blade“ ist nicht kaufbar. Unbeteiligte Zeilen werden wegen eines gemeinsamen Wortes als neu bepreist geschlossen.
- *Beleg.* B07 und R5-01/02 („sealed“ statt „ration“); L14 Fehler F4; Ivo s334 (R8 §1.14: l3 „salt pork in a sealed crock“ und l8 Lampenöl per `sameWant` geschlossen; die ebenfalls geschlossene Zeile l1 war derselbe Hartkeks und wurde zu Recht neu bepreist).

**S5 Eigentum ist nicht typisiert.**
- *Ursache.* Es gibt kein Eigentümerfeld (B3). `object.move` blockiert nur `party_custody` (`world.js:2909-2912`). `objectMove` prüft Besitz nur, wenn das Ziel der Spieler ist (`world.js:5036-5153`).
- *Symptom.* Verkaufte Ware, die der Käufer am Ort ablegt, kann der Spieler ohne Zahlung zurücknehmen. Eine Erzählung legt fremde Ware an den Ort.
- *Beleg.* Probe B03, 2 von 2 Läufen: Gold 88 → 88, die Pfeife ist wieder beim Spieler [gemessen, R2 §2, R8 §1.6]. Dazu L71 (R5-05) und Retake auf .300 = P (Ergebnisse §4). R2 nennt weitere Pfade ohne ausdrückliche Autorisierung.

**S6 Tresen und Freitext sperren sich gegenseitig.**
- *Ursache.* B7: Jede offene Kauf- oder Verkaufsentscheidung sperrt den Tresen, ohne Rücksicht auf Ort oder Händler.
- *Symptom.* Nach „I want rope“ ohne Preis ist der Tresen am Ort für viele Züge leer. Die Anfrage selbst ist ab dem Folgezug nicht mehr buchbar.
- *Beleg.* `counter.js:69-74`; Probe `r4_decision` 1 → 0 [gemessen, R4, R8 §1.5].

**S7 Freitexthandel kostet viele Modellaufrufe und Klärungsschleifen.**
- *Ursache.* Planner, Erzähler und Extractor sind am Freitextkauf beteiligt. Preis und Zeile entstehen erst in der Erzählung.
- *Symptom.* Ein Kauf im Freitext braucht 3 bis 7 Aufrufe, ohne Angebot bis 14. Am Tresen sind es 0.
- *Beleg.* R3 §3 (Codepfade) und R4 Fall C3: erster Zug gemessen („WANTS“), daraus abgeleitet ≥ 4 Nachrichten und ≥ 6 Aufrufe [aus dem Ablauf abgeleitet, nicht gemessen; R4 §2.1]. II-B: im Mittel 3,0 Aufrufe je Texthandel gegenüber 0,67 je Buchung über die Oberfläche [gezählt, R3 §3.1]. Der statische Handelsanteil der Planner- und Extractor-Prompts liegt bei 17 bis 18 %.

**S8 Korrekturen werden zu Wortlisten.**
- *Ursache.* Händler, Ware, Bedingung und Zustimmung werden aus Sprache erraten (B3, B4).
- *Symptom.* Jede neue Formulierung kann eine neue Lücke öffnen. Ein Beispiel: „I look over the daggers for sale at the stall“ trifft `GEAR_WORDS` nicht (R5-07).
- *Beleg.* 245 Wortmuster; .300 und .301 fast nur Wortlisten (§3.3); steigende Änderungsrate (§3.2).

**S9 Es gibt keine Rückabwicklung und kein Bindeglied zwischen Gold und Transaktion.**
- *Ursache.* Kein Storno-Pfad. `offer.decline` schließt das ganze Angebot. Keine Invariante verbindet `coin.changed` und `transaction.completed`. Etwa 10 Goldbuchungen laufen direkt (B2).
- *Symptom.* Eine Fehlbuchung lässt sich nur durch neue Erzählung oder eine Gegenbuchung beheben. Eine Prüfung „jede Goldänderung hat einen Beleg“ gibt es nicht.
- *Beleg.* R2 §0 und §2, R8 §2 (W8, W11).

**S10 Dienste haben kaum Wirkung und keine Verknüpfung.**
- *Ursache.* Dienste sind gewöhnliche Angebotszeilen ohne eigenen Typ.
- *Symptom.* Eine Mahlzeit hat keine Spielwirkung. Unterkunft ist ein 24-Stunden-Status. Fährgeld ist `other` und hängt nicht an der Reise. Verknüpft ist nur das Dungeontor. Lohn für freie Arbeit ist nur ein belegtes Geschenk ohne gespeichertes Versprechen (HANDEL-16 zurückgestellt). Gegenstände kann der Spieler sofort verschenken, Gold nur über Karte.
- *Beleg.* R8 §4, R2 Pfad 44.

**S11 Kanontexte und Code widersprechen sich an einzelnen Stellen.**
- *Ursache.* Die Entscheidungen haben sich schneller geändert als die Texte.
- *Beispiele* ([R6](analyse/bestandsaufnahme/R6_KANON_ENTSCHEIDUNGEN.md) §6 S1–S7, R8 W14):
  - Kanon Z. 363 („Handel … bleiben erzählte Züge“, .273) gegenüber dem stillen Tresen (ENT-486, Kanon Z. 145). Diese Spannung benennt R8 W14; R6 führt die Stelle nur als Vorgabe A17.
  - „PRICE STANDS“ (Z. 153) gilt im Text noch, ist im Code aber durch ENT-429 entfallen (R6 S2).
  - Gold steht in Z. 22 als [GEPLANT] (R6 S1).
  - ENT-438 und ENT-439 sind entschieden, aber nicht umgesetzt (R8 §4).
- *Spannungen, die den Tresen direkt betreffen:*
  - ENT-42 verwirft einen „Ankauf über value_cp“. ENT-486 führt den Engine-Ankauf zu 50 bzw. 75 % ein (`counter.js:114-133`; R6 S4). Nach R6 hat das jüngere ENT-486 Vorrang.
  - ENT-417 schließt eine „separate Shop-/Lagerwirtschaft“ aus, der Fachplan dazu auch „Nachlieferung“ (Kanon Z. 22; R6 S5). ENT-486 lässt ausverkaufte Lose nach 24 Stunden wieder erscheinen (`replenish`, `counter.js:135-154`).
  - Kanon Z. 149 nennt einen Engine-Shop „einen separat zu entscheidenden Alternativentwurf, kein Teil des geltenden Handelsdesigns“. Der Tresen bietet aber Engine-Regal, Spezialistenbestand und Engine-Ankauf (`counterQuotes`, `counter.js:170-223`). Ob der Tresen ein solcher Engine-Shop ist, sagt der Kanon nicht [eigene Einordnung].
  - ENT-430 legt „keine neue Handelsarchitektur“ fest (R6 S7). Das gilt für jede Neugestaltung, auch des Tresens; nach R6 braucht sie eine ausdrückliche Nutzerentscheidung.
- R6 (A17) und R8 (W14) zitieren die erste Stelle als Z. 354. Im heutigen Kanontext steht sie in Z. 363.

---

## 5 Was gut funktioniert

Diese Eigenschaften sind belegt und sollten bei jeder Änderung erhalten bleiben. Die Bewertung von Zielarchitekturen folgt in [Kapitel 6](06_ZIELEMPFEHLUNG.md).

1. **Die Buchung hält die Regeln ein.**
   - In II-B waren alle 13 Transaktionen korrekt [gezählt, R5 §4, R8 §1.11].
   - `bookPurchase` prüft vor jeder Buchung Angebot, Auswahl, Bindung, Zustimmung, Preisgrenze und Vorrat (`trade.js:826-944`; R1 §4).
   - Falsche Buchungen sind im echten Spiel selten. Die belegten Fehler liegen dort, wo eine klare Absicht nicht gebucht wird (I348, T88) oder Erzählung und Buch auseinanderlaufen (S1, S2).
   - Steht ein Angebot, bucht auch eine Zusage im Freitext meist (54 von 63 im Korpus, [Kapitel 2](02_BELEGE_SPIEL_UND_CODE.md) §3.6).
2. **Tresen-Routine und Gildenpanel brauchen keine Modellaufrufe.**
   - Ein Tresenkauf kostet 3 Klicks, 0 Aufrufe und 2 Nachrichten (R4).
   - Gildenauszahlung und Teilung (I265) laufen ganz aus Engine-Daten (R5-11).
   - Der HUD-Warenkorb bucht ohne Modell und atomar vor der Erzählung, läuft aber als erzählter Zug (2 Aufrufe normal, 4 max; §1.3).
3. **Kanonregeln schützen den Spieler.**
   - „Angebot ist keine Zustimmung“ (Kanon Z. 147).
   - Freie Zahlungen gibt es nur über Karte und `#pay` (Z. 149). Das ist der heutige Kanonstand; die Empfehlung ändert ihn: `pay` mit genau einer Goldzahl bucht direkt, die Karte bleibt für unklare Beträge ([Kapitel 6](06_ZIELEMPFEHLUNG.md) R4, [Kapitel 8](08_NUTZERENTSCHEIDUNGEN.md) H15).
   - Unklare Beträge werden weder gebucht noch gerundet (Z. 151).
   - Belege: I52, bei dem die Karte verfiel und nichts gebucht wurde (R5-08), und L77, bei dem die erzählte Mahlzeit nicht gebucht und als Übergriff angezeigt wurde (R5-09).
4. **Engine-Zahlen setzen sich gegen Erzählzahlen durch, wo die Engine sie kennt.**
   - Erzählte Nachzählungen einer Auszahlung werden abgelehnt (I268, `rule:guild_payout`, R5-11).
   - Ein Geldbeutel ohne Betrag wird nicht zu Gold (I295, R5-10).
5. **Seit .300 kennt der Erzähler gebuchte Schritte.** `bookedSince` (`src/host.js:376-391`) behebt die Wiederholung aus L68 auf der Kontextseite (R5-04).
   - Ob das Modell der Kontextzeile live folgt, ist nicht geprüft.

---

## Quellen

- [R1](analyse/bestandsaufnahme/R1_ANGEBOTE_PREISE_WAREN.md) · [R2](analyse/bestandsaufnahme/R2_BUCHUNGSPFADE.md) · [R3](analyse/bestandsaufnahme/R3_LLM_ROLLEN_TOKEN.md) · [R4](analyse/bestandsaufnahme/R4_UI_FREITEXT.md) · [R5](analyse/bestandsaufnahme/R5_BELEGE.md) · [R6](analyse/bestandsaufnahme/R6_KANON_ENTSCHEIDUNGEN.md) · [R7](analyse/bestandsaufnahme/R7_KOMPLEXITAET.md) · [R8](analyse/bestandsaufnahme/R8_GEGENPRUEFUNG.md)
- [Experiment: Ergebnisse](prototyp/ERGEBNISSE.md) · [Messung](prototyp/MESSUNG.md) · [Korpusnotiz](analyse/experiment/KORPUS_NOTIZ.md)
- [Designkanon](../../02_DESIGN_KANON.md) · [Ideenregister](../../ideenregister/REGISTER.md) · [Korrekturpatch .300](../AVERETH_KORREKTURPATCH_300/README.md)
- Produktcode: Stand `c5ba68ec` (.301). Die Nachzählungen in §2 (B2) und die Zeilenangaben wurden für .301 erneut geprüft.
