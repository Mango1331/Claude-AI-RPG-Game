# V3: Der Erzähler schlägt vor, die Engine prüft gegen Preisbänder (ohne Extractor für Wirtschaft)

Stand: A0 = 8a840f39 (4.3.0-c.6.6.300). Codeverweise beziehen sich auf `avereth-engine/`. Markierung: [C] am Code bzw. durch eine Probe selbst geprüft, [N] aus den Recherchenotizen r1–r8, [E] Schätzung.
Proben (nur offline, keine Modellaufrufe) liegen unter `[Notizen]/design/probe_V3/`. Der Prototyp ist `v3_band.mjs`, die Proben heißen `p2`–`p7` und ihre Ausgaben `out_*.txt`. Der Worktree `wt/` steht unverändert auf 8a840f39.

## 0. Kernidee

1. Der Erzähler bleibt frei bei Sortiment, Persönlichkeit und Preis. Im selben Aufruf hängt er an jede Antwort mit Handel einen kleinen versteckten Anhang `<avereth>{"trade":[…]}</avereth>`. Darin steht je Angebot, Gebot, Forderung oder Gabe: Händler, Engine-Typ, Anzeigename, Menge und Gesamtgold.
2. Die Engine liest den Anhang deterministisch. Lesen kann sie das schon heute (`src/delta.js:18`, `:31`, `:78`). Sie prüft Händler, Typ, Menge, Börse, Übereinstimmung mit der Prosa und ein Preisband. Das Band ist Referenzpreis × Korridor je Händlerart, z. B. 0,6–1,6 ±1 Gold.
3. Im Band gilt der Preis des Erzählers (ENT-439). Ein Preis außerhalb wird nie still geklemmt. Ist er für den Spieler günstig, also Kauf unter dem Band oder Verkauf über dem Band, wird er abgelehnt. Ist er für den Spieler ungünstig, entsteht nur ein offenes Angebot, das eine ausdrückliche Zustimmung braucht.
4. Für die Wirtschaft braucht es keinen Extractor mehr: Die Delta-Typen `offer`, `bid` und `coin.gift` und die erzählerseitige Geldbeweisführung entfallen. Der Planner liest aus dem Spielertext nur Absicht, Bezug und Zahlen (kaufen, verkaufen, zahlen, geben, annehmen, ablehnen, Menge, Preisgrenze). Gebucht wird weiter nur über `bookPurchase`/`bookSale` (`src/v4/trade.js:826`, `:1144`).
5. Ein Kaufwunsch ohne Preis („Ich nehme einen Heiltrank.“) gilt als Vorabzustimmung bis zur Bandobergrenze. Ein passender Anhang bucht deshalb schon im selben Zug nach der Erzählung, am Antwortdatensatz und damit swipefest [C P4]. Theke und Bühne bleiben unverändert und kommen ohne Modellaufruf aus.

Spielgefühl:
```
Spieler: Ich nehme einen Heiltrank.
Mira:    „Sechsundzwanzig Gold, heute früh abgefüllt.“ Sie stellt die Phiole auf den Tresen.
         [versteckt: offer potion:healing ×1 26 for w1]
HUD:     GEKAUFT – Heiltrank, 26 Gold (Rahmen 13–40). Börse 74 → 48.
Spieler: Für 15 nehme ich noch einen.
Mira:    „Fünfzehn? Zwanzig, und das ist schon ein Freundschaftspreis.“   [offer ×1 20]
HUD:     Angebot Heiltrank 20 Gold – offen (deine Grenze war 15).
Spieler: Na gut, zwanzig.
HUD:     GEKAUFT – Heiltrank, 20 Gold (vor der Erzählung gebucht).
Fehlfall: Mira sagt „acht Gold“ → HUD: Kein Kauf – 8 Gold liegt unter dem Rahmen 13–40 für einen Heiltrank.
```

## 1. Übergabetabelle

| Aspekt | Spieler-Eingabe | Planner | Engine vor Erzählung | Narrator | Extractor | Fold | HUD | Folgezug / Revision |
|---|---|---|---|---|---|---|---|---|
| Angebot/Sortiment | „Was hast du?“, „Ich nehme …“ | `buy`-Wunsch `w1` (was, Menge) | PRICE GUIDE (Typen, Referenz, Band), stehende Zeilen, WANTS mit IDs | wählt frei, Tag `offer` je Position | – | `offer.created` mit `origin:'tag'` | Angebotsliste, Theke | Zeile bleibt stehen; ein neuer Tag desselben Händlers für denselben Typ ersetzt sie (`repriced`, ENT-429). Ein Swipe ersetzt sie ganz. |
| Preis | optional: Zahl → `max_gold` | `max_gold` / `null` | Band = ref × Korridor (Händlerart) | Preis in Prosa, `gold` im Tag (Gesamtsumme des Loses, A4) | – | `line.price_gold`, `ref_gold`, `band` | Preis und Rahmen | Wird die Zahl in der Prosa geändert und weicht dann vom Tag ab, fällt die Bindung (Prüfung beim Edit ohne Modellaufruf). |
| Warenidentität | Name | Zeilen-ID über Katalog mit Anzeigename (neu) | Typvokabular `content/trade_types.json` (neu) | `type` und `name` | – | `line.type` → Engine-Profil | Name (Typ) | Das Objekt trägt `type`; Klasse, `use` und `keeps` kommen vom Typ, nicht vom Namen [C P5] |
| Menge | Zahl | `qty` | ENT-438: Standardtyp ohne Grenze, Unikat 1 | `qty` | – | `line.qty` | Menge | Positionen werden einzeln abgerechnet, ein Teilkauf lässt den Rest stehen (A5). |
| Zustimmung | Worte, `#pay`, Theke | `buy`/`accept`/`decline`/`sell` (+Grenze) | offene `purchase`/`sale`-Entscheidung; implizite Grenze = Bandrand | stimmt nie für den Spieler zu | – | `decision.opened/closed` | offene Zustimmung | verfällt mit Ortswechsel oder Ablehnung |
| Buchung | – | – | bei stehender Zeile vor der Erzählung (Spielerdatensatz) | – | – | nach der Erzählung: Tag im Band und Betrag ≤ Börse → `transaction.completed` (Antwortdatensatz) | GEKAUFT / VERKAUFT / Ablehnungszeile | Ein Swipe ersetzt die Nachbuchung, ein Swipe zurück stellt sie wieder her [C P4]. |
| Lieferung/Leistung | „schlafen“, „essen“ | `sleep`/`eat` | `service.granted` (Bett 24 h) | erzählt die Übergabe | – | `object.created`, `service.granted` | Inventar, Leistung | Bezahlen ist nicht Leisten (A14). Die Folgehandlung ist ein eigener Befehl. |
| Eigentum | „Ich nehme es zurück“ | `take obj` | Wächter: `owner ≠ pc` und kein Kauf → abgelehnt bzw. Kaufangebot | erzählt das Regal | Extractor (Nicht-Wirtschaft): `object.moved` (Ort) | `object.owner` (neu) | „gehört Hedda“ | Der Besitz ändert sich nur durch Buchung oder Gabe (B03/L71). |

Der Extractor läuft weiter für NSC, Orte, Quests, Erinnerungen und Objektbewegungen, aber nicht mehr für Geld oder Handelszeilen.

## 2. Datenmodell

**Anhang (Narrator-Ausgabe, eine Zeile JSON, letzter Block gilt):**
```
<avereth>{"trade":[
 {"k":"offer","by":"npc.mira","type":"potion:healing","name":"healing draught","qty":1,"gold":26,"for":"w1"},
 {"k":"bid","by":"npc.hedda","items":[{"ref":"obj.t12.wolf_pelt","qty":6}],"gold":120},
 {"k":"ask","by":"npc.volker","gold":1,"for":"ferry seat"},
 {"k":"give","by":"npc.mira","gold":5},
 {"k":"refuse","by":"npc.mira"}]}</avereth>
```
- `k`: `offer` (Händler verkauft oder leistet), `bid` (Händler kauft Spielerobjekte), `ask` (Forderung ohne Ware, z. B. Fährgeld), `give` (NSC → Spieler: Gold oder `item`+`type`), `refuse` (schließt die Zeilen und offenen Entscheidungen dieses Händlers).
- `type` stammt aus dem Vokabular: `gear:<base>:<quality>[:<rank>]`, `potion:<id>`, `food:ration|meal|drink`, `supply:rope|torch|…`, `service:lodging|bath|ferry|training`, `material:<id>`. Fehlt `type`, ist die Ware kreativ: Sie hat kein Band und keine Mechanik, also keine Waffenwerte und keine Versorgungsklasse. Das ist die Grundregel: Mechanik nur mit Typ, Typ nur mit Band.
- `gold` ist die Gesamtsumme für `qty` Stück (A4). Das Band wird je Stück geprüft. Optional `ready` (Anfertigung, z. B. `"2d"`).

**Bandregel** (Prototyp `v3_band.mjs:19-41` [C]):
- Referenz `ref`:
  - Ausrüstung über `gearOfferProfile` + `gearRetailPrice` (F 48/80/140/260/480 je Qualität, Rang E über den Rangfaktor).
  - Tränke über `value_gold` des Profils (Heiltrank 24).
  - Verkäufe über `resale` der Objekte.
  - Nahrung, Vorräte und Dienste über die neue Tabelle (Vorschlag: ration 1, meal 1, drink 1, rope 2, torch 1, lodging 4, bath 1, ferry 2 Gold) [E].
- Band = `[max(1, floor(ref·lo) − 1), ceil(ref·hi) + 1]`. Bandklassen je Händlerart: `default` 0,6–1,6, `friendly` 0,5–1,4, `greedy` 0,8–2,0. Der Spielraum ±1 Gold verhindert Ablehnungen kleiner Summen nur wegen der Rundung.
- Urteil nach Seite (asymmetrisch): Ein für den Spieler günstiger Preis außerhalb des Bandes wird abgelehnt (`refused`). Ein ungünstiger Preis wird `open`, also eine Zeile ohne implizite Bindung, die nur eine ausdrückliche Zustimmung bucht. Im Band gilt `bound`, sofern eine Vorabzustimmung besteht, sonst `open` als stehende Zeile.
- Der Prototyp meldet beide Seiten noch als `REFUSED` (P2: T88 37/42). Das asymmetrische Urteil ist eine Verfeinerung des Entwurfs und nicht geprobt [E].

**Ablage:** Wie heute entfernt `src/v4/runtime.js:1200` den Block aus `msg.mes` (`extractReport(msg.mes).clean`). Neu ist, dass der geparste Inhalt je Swipe in `msg.extra.avereth_trade` liegt; „each swipe has its own extra“ steht im Kommentar `src/v4/runtime.js:1205` [C]. `text_hash` wird über Prosa und Tag-JSON gebildet, damit ein Edit neu prüft.

**Events (bestehend, mit neuen Feldern):**
- `offer.created` `{offer:{id, seller, origin:'tag', lines:[{what, type, qty, price_gold, ref_gold, band:[lo,hi], unique}]}}`, `offer.closed` (`repriced`/`refused`/`declined`), `decision.opened/closed` mit `kind:'purchase'|'sale'`, `max_gold`, neu `band_consent:true`, `transaction.completed`, `coin.changed`, `object.created` mit neuem Feld `owner`, `object.moved`, `service.granted`. Alle sind im Fold vorhanden (`src/v4/domain.js`, Fall-Liste [C]).
- **Neu** `trade.read` am Antwortdatensatz: `{present, error?, entries:[{…eintrag, verdict:'bound'|'open'|'refused', why, ref_gold, band}]}`. Der Fold legt es nur als Diagnose ab (`state.trade_reads[recordId]`). Der nächste Erzählerkontext bekommt daraus eine Zeile wie „dein Preis 8 für potion:healing wurde nicht gebunden, Rahmen 13–40“.
- `ownership.js` `DELTA_WRITES` (`src/v4/ownership.js:280-283` [C]) bekommt den Schreiber `trade.tag` mit denselben Rechten (`trade`, `objects`) und denselben Toren (`player.buy`, `player.sell`, `envelope.give`).

**Was wegfällt:** die Extractor-Deltas `offer`/`bid`/`coin.gift` mit den Beweisfeldern `said`, `quote`, `pricing.basis`, `phase`, `relation`, `repeat_of`; Verkaufskarten für Gebote im Band; Quittungskarten; das Feld `audit` (`src/v4/world.js:5396`), das im Bandurteil aufgeht; der Narrator-Block GEAR MARKET.

**Event-Log und Fold:** Es gibt keinen neuen Zustandsspeicher außer `object.owner` und der Diagnose. Angebote bleiben in `s.offers` (Art `trade`, `src/v4/ownership.js:28` [C]). Ein neues Schema ist pre-Beta erlaubt (V7). Neue Kampagnen laufen mit Ruleset 3 (`src/content.js:106`, vorhanden sind die Rulesets 1 und 2 [C]).

**Revisionssicherheit:** Alles, was aus dem Tag folgt, hängt am Antwortdatensatz. Ein Swipe oder Regenerate ersetzt es, ein Swipe zurück stellt es wieder her. Die Probe `p4_swipe.test.mjs` prüft das über den A0-Pfad „Zustimmung vorab, Buchung nach der Erzählung“ (`src/v4/world.js:5475-5518`): Swipe 0 bucht 4, Swipe 1 bucht 5, Swipe 2 liegt über der Grenze und bucht nichts, zurück zu Swipe 0 ergibt einen identischen Fold [C]. Buchungen vor der Erzählung bleiben am Spielerdatensatz und unberührt. Ein Edit der Antwort prüft deterministisch neu, ohne Modellaufruf, weil der Tag in `extra` liegt.

### 2.1 Anhang fehlt, widerspricht der Prosa, Swipe

| Fall | Reaktion der Engine | Spieler sieht | Beleg |
|---|---|---|---|
| Tag fehlt, Prosa nennt einen Preis | nichts gebunden, kein Nachforderungsaufruf | „Kein Preis gebunden – Swipe oder Theke“ (nur wenn ein Wunsch offen war) | Laut Test 5 hatten ohne Pflichtzeile am Ende 6 von 9 Antworten keinen Block (`src/context.js:1665`) [C]. |
| Tag gekürzt ohne Endtag | nicht gelesen, aber verborgen | wie „fehlt“ | P3 Nr. 5 [C] |
| Formatdrift `[TRADE: …]` | nicht gelesen, **sichtbar** | Text im Chat → Swipe | P3 Nr. 11 [C] |
| `<Avereth>` großgeschrieben | gelesen, beim Streamen sichtbar | Korrektur nötig: Hide-Regex `regex/avereth_hide_fact_report.json` mit Flag `/gi` | P3 Nr. 10 [C] |
| `"gold":"26"`, Schlüssel `price` | heute abgelehnt | Korrektur nötig: Zahlen aus Strings lesen, Alias `price`→`gold` | P3 Nr. 8–9 [C] |
| Prosa nennt anderen Goldbetrag als der Tag | abgelehnt (`prose names 8 gold, tag 80`) | Ablehnungszeile | P2 L14(c) [C] |
| Prosa nennt Kupfer oder Silber, Tag nennt Gold | muss abgelehnt werden (W2: nie umrechnen). **Der Prototyp bindet das noch**, weil `goldMentions` leer ist. | – | P2 I52 [C], Korrektur nötig |
| Prosa ohne Zahl, Tag mit Preis | gebunden, der Preis steht nur im HUD | HUD-Zeile | P2 L14(d) [C] |
| Prosa übergibt die Ware, Tag fehlt oder wird abgelehnt | keine Buchung. Die Prosa widerspricht dem Zustand, im nächsten Zug folgt eine Korrekturzeile wie heute (`corrections`, `src/v4/world.js:2916`) | Ware fehlt im Inventar | Das A0-Problem bleibt in dieser Form bestehen. |
| Zwei Tags | der letzte gilt | – | P3 Nr. 7 [C] |
| Unbekannter Händler (`by`) | Auflösung über den Handle in ACTIVE SCENE, sonst über den Namen eines NSC, den der Extractor in derselben Antwort anlegt, sonst verworfen | Diagnose | [E] |

## 3. Gemeinsamer Grundmechanismus und echte Sonderlogik

**Grundmechanismus „Vorschlag – Prüfung – Bindung“:** Ein Vorschlag kommt aus dem Erzähler-Tag oder vom Engine-Tresen. Die Engine prüft Händler, Typ, Band, Prosa, Börse, Eigentum und Zustimmung. Gebucht wird über `bookPurchase`/`bookSale`/Transfer, und die Events hängen am Datensatz der Quelle. Kauf, Verkauf, Mengen, Angebote, Preise, Qualitätsstufen, Feilschen und Abbruch sind nur Parameter dieses einen Ablaufs.

| Bereich | Grundmechanismus | Echte Sonderlogik |
|---|---|---|
| Kauf / Verkauf | `offer` bzw. `bid` + Band + Zustimmung | Verkauf: Referenz = Ankauf `resale` (75 % Material, 50 % sonst, `src/v4/counter.js`) [C] |
| Mengen | `qty`, Band je Stück | ENT-438 unbegrenzt bei Standardtypen; Unikat `unique:true` |
| Angebote / Preise | Zeile im Angebotsbuch, ENT-429 `repriced` | keine |
| Qualitätsstufen | Typ-Suffix `:fine` usw. → `gearRetailPrice` | keine (P2: crude 48 / common 80 / fine 140) [C] |
| Feilschen | `max_gold` auf der Zeile; ein Tag unter der Grenze bucht, einer darüber setzt einen neuen Preis | Untergrenze = Bandrand (gewollt) |
| Dienste / Unterkunft / Mahlzeiten | `offer` mit `service:*` | `service.granted` ≠ `service.fulfilled`, Bett 24 h, Schlafen als eigener Befehl (A14) |
| Reisen | `ask` bzw. `offer service:ferry` | Ankunft gehört zur Bewegung, nicht zur Zahlung |
| Questlohn | – | Gildenvertrag: Engine bucht (unverändert, auch Gruppenanteil). `give` vom Auftraggeber im selben Zug wird verworfen. |
| Warenübergabe | Planner `give obj` | Liefertor `quest.delivery` (unverändert); Ware passt über `type` statt Namen (P5) |
| Geschenke | Spieler: `pay`/`give` mit Zahl; NSC: Tag `give` | kein Band, kein Deckel (ENT-41), Prosa muss die Summe tragen |
| Freie Zahlungen | Planner `pay` mit Zahl und anwesendem Empfänger → direkt | ohne Zahl oder Empfänger: Karte `#pay` (A4) |
| Kombinationen | mehrere Einträge, Reihenfolge: Verkäufe vor Käufen | Börse wird nach jedem Eintrag geprüft, jede Position einzeln (A5) |
| Abbruch | Planner `decline`/`go` schließt die Entscheidungen; Tag `refuse` schließt die Zeilen | keine |
| Anfertigung | `offer` mit `ready` | Neu: zurückgestelltes Objekt (`ready_at`). Eine Anzahlung (HANDEL-15) bleibt zurückgestellt. |

## 4. Szenarien

Aufrufe = Planner + Narrator + Extractor je Freitextzug. Der Extractor bleibt im Zug für Nicht-Wirtschaft. „Heute“ nach [N r3/r4].

**S1 Heiltrank per Freitext.** Eingabe: „Ich nehme einen Heiltrank.“ beim Alchemisten. Der Planner setzt `buy` `w1` (qty 1, ohne Preis). Heute entsteht dabei ein WANTS-Eintrag ohne Preis. Ohne stehende Zeile bucht die Engine nicht vorab; der Kontext enthält „potion:healing 24 (13–40)“ und die Tag-Pflicht `for:"w1"`. Der Narrator schreibt „26 Gold“ und `offer potion:healing ×1 26 for w1`; Band, Prosa und Börse passen, also bucht die Engine nach der Erzählung. **Aufrufe: 3 in einem Zug** (heute ≥ 6 in zwei Zügen [N r3]; Theke 0). Mögliche Fehler: Der Erzähler nennt 8 oder 60 → abgelehnt (P2 [C]); die Prosa übergibt den Trank trotzdem → Widerspruch zum Zustand; der Tag fehlt → kein Kauf, Swipe.

**S2 3 Rationen (B07).** „Ich kaufe drei Rationen.“ → `buy` qty 3 → Tag `offer food:ration ×3 3` → Band 1–3 je Stück, gebunden (P2: „three gold the lot“ [C]). Die Objekte tragen `use:food` und `keeps:preserved` vom Typ, deshalb zählt der Versorgungsauftrag sie (P5: „dried peas“, „waybread“, „pemmican“ fallen heute durch die Namensregel, mit Typ zählen sie [C]). Aufrufe: 3. Mögliche Fehler: Der Erzähler wählt `food:meal` statt `ration` → die Ware hält nicht; die Referenz 1 Gold steht in A0 nirgends (neue Preisliste, W5).

**S3 Verkauf von Monsterteilen und Beutewaffen (T88, L61).** „Ich verkaufe die Felle und Knochen.“ → `sell` mit Objektbezügen (Auswahl aus dem Inventar bleibt Mechanik B). Die Engine kennt die Objekte; ihre Ankaufsreferenz bei T88 ist 123 aus 11 Losen, Band 72–198 [C P2]. Der Kontext erhält „HIS THINGS TO SELL“ mit Engine-Werten (~51 tok/5 Lose [C P6]). Ein Tag `bid … 120` bucht nach der Erzählung. Die Originale 37/42 liegen unter dem Band, sind also für den Spieler ungünstig und werden nur ein offenes Gebot mit der Zeile „unter Richtwert 72–198, ‚einverstanden‘ verkauft für 42“. L61: 7 bei Referenz 4 liegt im Band, weil ±1 Spielraum gilt [C]. Aufrufe: 3 (im Band) oder 6 (ausdrückliche Zustimmung); Theke 0. Mögliche Fehler: Der Erzähler nennt im Tag falsche `ref`-IDs, dann wird das Gebot verworfen. Für Objekte ohne Wert gibt es nur ausdrückliche Zustimmung, denn ohne Band würde Gold aus dem Nichts entstehen.

**S4 Ausrüstungsladen mit erzählten Namen (L14).** Der Narrator vergibt Namen wie „Hunting Knife“, „River Blade“ usw., der Tag nennt `gear:knife:common` usw. Die Zeilen bekommen den Anzeigenamen und die Werte des Engine-Profils. Die Originalpreise 8/14/22/10 bei Referenz 80/80/140/96 werden alle abgelehnt; mit Preisführer im Kontext werden 72/90/150/90 alle gebunden [C P2 a/b]. Aufrufe: 3. Mögliche Fehler: Ein falscher Typ (`dagger:fine` für ein Messer) wird abgelehnt (P2 e) oder führt im Band zu falschen Werten. Der Planner-Katalog muss den Anzeigenamen kennen, heute liest er `appearance` nicht (`src/v4/interpret.js:174`, `src/context.js:977` [N r8]).

**S5 Feilschen.** „Für 30 Gold nehme ich es.“ bei einer Zeile über 40 → `buy` mit `max_gold 30` auf der Zeile, vorab wird nicht gebucht. Der Narrator nimmt entweder an (Tag 30 im Band und ≤ Grenze → Buchung nach der Erzählung) oder bietet 35 (neue Zeile, `repriced`, keine Buchung). Auf „Na gut, 35“ folgt `accept` und eine Buchung vor der Erzählung. Aufrufe: 3 bzw. 6 mit Gegenangebot. Mögliche Fehler: Die Prosa nimmt an, der Tag sagt 35 → keine Buchung, Widerspruch. Herunterhandeln unter den Bandrand wird abgelehnt, die Untergrenze ist gewollt.

**S6 Unterkunft, Abendessen, Schlafen (L77).** „Zimmer und Abendessen, dann schlafe ich.“ Gibt es stehende Zeilen (Theke oder ein früherer Tag), bucht die Engine vor der Erzählung und `sleep` läuft im selben Zug: **3 Aufrufe**. Ohne Zeilen bindet der Tag `offer service:lodging 4`, `food:meal 2` nach der Erzählung. `sleep` kann vorher nicht laufen, weil noch kein Zimmer gebucht ist, deshalb folgt es im nächsten Zug: **6 Aufrufe**. Optional lässt sich die Folgeaktion nach der Nachbuchung verketten [E], das wäre neue Logik. Mögliche Fehler: Erzählte Übergriffe wie „er zahlt“ (L77) bleiben ein Problem der Prosa. Gebucht wird nur über die Engine, also nie doppelt.

**S7 Freie Zahlung / Trinkgeld (I47/I52).** „Ich gebe der Wirtin 2 Gold Trinkgeld.“ → `pay` an die anwesende NSC, 2 Gold ausdrücklich, Betrag ≤ Börse → Buchung vor der Erzählung, **3 Aufrufe, keine Karte** (Kanonkonflikt K4). Ohne Zahl oder Empfänger gibt es wie heute eine Karte und `#pay`. Für I52 („eine Kupfermünze“) sagt der Tag `ask 1` Gold, die Prosa „copper“; nach W2 muss das abgelehnt werden (siehe 2.1). Mögliche Fehler: Ein mehrdeutiger Empfänger („dem Barden“, zwei Barden) führt zur Karte.

**S8 Questbelohnung mit Gruppenanteil und Warenübergabe (I265, B07).** Der Spieler gibt die Rationen ab (`give` → `quest.delivery`), danach folgt `quest.turn_in`. Auszahlung und Gruppenanteil bleiben Engine-Sache (unverändert). Taggt der Narrator `give` vom Auftraggeber im selben Zug, wird das verworfen (Lohn gehört der Engine). Ein Geschenk in einem späteren Zug ist eine eigene Übergabe (A15). Aufrufe: 3. Mögliche Fehler: Ein „Bonus“ als Tag `give` im Folgezug wird gebucht. Ein Deckel ist nach ENT-41 verworfen, als Schutz bleibt nur die Prosaprüfung.

**S9 Geschenk an NSC.** Gold: „Ich schenke Mira 5 Gold“ läuft wie S7. Gegenstand: `give obj` → `object.moved`, `owner` wird zur NSC. Ohne Modellurteil. Gabe NSC → Spieler: Tag `give` (Gold oder `item`+`type`) wird gebucht, wenn die Prosa die Summe nennt oder keine Zahl enthält. Aufrufe: 3. Mögliche Fehler: Wiederholte Erzählung derselben Gabe im Folgezug ergibt eine zweite Buchung. Gegenmittel [E]: dasselbe Paar (Geber, Gold) in den letzten drei Antwortdatensätzen wird nur als Diagnose geführt.

**S10 „Ich verkaufe die Felle, kaufe ein Seil und nehme ein Zimmer.“** Der Planner setzt drei Wünsche. Was als stehende Zeile existiert, bucht die Engine vorab. Für den Rest trägt ein Tag drei Einträge (`bid`, `offer supply:rope`, `offer service:lodging`), und die Engine bucht nach der Erzählung: erst den Verkauf, dann die Käufe, jede Position einzeln. **3 Aufrufe.** Mögliche Fehler: Der Tag deckt nur zwei von drei Teilen ab → der dritte bleibt offen mit Hinweiszeile („Zimmer: kein Preis gebunden“); die Börse reicht erst nach dem Verkauf, deshalb ist die Reihenfolge zwingend.

**S11 Abbruch und Rückkehr.** „Zu teuer, ich gehe.“ → `decline` + `go`, offene Entscheidungen werden mit `declined` geschlossen, Zeilen bleiben im Buch (ENT-429), der Erzähler braucht keinen Tag. Rückkehr: „Ich nehme den Trank doch.“ → `accept` der stehenden Zeile → Buchung vor der Erzählung zum gezeigten Preis. Aufrufe: je 3. Mögliche Fehler: Bietet der Erzähler bei der Rückkehr neu an (Tag mit 30), wird die Zeile ersetzt. Gebucht wird nur, was zum Zeitpunkt der Zustimmung galt, also keine ungefragte höhere Abbuchung (A7).

**S12 Besitz nach Verkauf (B03/L71).** Nach dem Verkauf ist `holder` = `owner` = Händler. Legt die Erzählung den Gegenstand ins Regal, bewegt der Extractor ihn (`object.moved`, Ort), `owner` bleibt beim Händler. Auf „Ich nehme es zurück“ (`take`) antwortet der Wächter: „gehört Hedda – kaufen?“. Taggt der Händler `offer` mit `ref` auf das Objekt, gilt das Band des Objektprofils. Aufrufe: 3. Mögliche Fehler: Diebstahl als erzählte Absicht ist nicht abgedeckt, der Wächter lehnt ab. Heute gibt es kein `owner`-Feld (`src/v4/domain.js:199-245` [N r8]).

**S13 Unikat beim Kartografen und Anfertigung beim Schmied.** „Die seltsame Karte, vierzig Gold“ → Tag ohne `type`, also kreativ, kein Band; der Preis bindet (P2 [C]). Das Objekt hat keine Mechanik. Schmied: `offer gear:sword:fine 150 ready:"2d"` → Buchung, Objekt `ready_at`, Abholung als eigener Befehl. Aufrufe: 3. Mögliche Fehler: Ein Unikat mit Mechanik wie „Klinge +2“ ist nur über einen Typ möglich; die Anfertigung ist neue Sonderlogik, A0 hat sie nicht (`ready_in`/`commission` nicht gefunden [C]).

**S14 Theke und Freitext im Wechsel.** Die Theke zeigt Regal und stehende Tag-Zeilen und bucht ohne Modellaufruf zum gezeigten Preis (`src/v4/counter.js:225-246` [C]). „Noch einen“ im Freitext → `accept` derselben Zeile → derselbe Preis, keine erneute Preisdeutung (W1). Ein neuer Tag ersetzt die Zeile; die Theke zeigt danach den neuen Preis, der aber im Band liegen muss. Das heutige Springen 8/60 gegenüber Regal 24 (r4_sources2 [N]) verhindert das Band. `available()` sperrt die Theke weiterhin, solange eine Entscheidung offen ist (`src/v4/counter.js:66-71` [C]). Aufrufe: 0 bzw. 3.

**S15 Swipe, Regenerate, Edit nach Buchung (ENT-470).** Buchungen nach der Erzählung hängen am Antwortdatensatz: Ein Swipe bucht neu, ein Swipe zurück stellt sie wieder her (P4 [C]). Buchungen vor der Erzählung bleiben. Ein Edit der Prosa prüft den Tag neu, ohne Modellaufruf; ändert der Edit die Zahl, fällt die Bindung. Den Tag selbst sieht der Spieler im Edit nicht (er liegt in `extra`). Mögliche Fehler: „Swipe-Shopping“ bis zum Bandrand ist begrenzt und wird nach A2 hingenommen. `continue` teilt die Antwort und den Tag [E].

**S16 Erweiterung.** Für Rang E/D liefert `gearRetailPrice` mit Rang schon eine Referenz (P2: E-Dolch 200 [C]). Seltene Händler bekommen eine Bandklasse `rare`/`greedy` [0,8–2,0]. Crafting-Material wird als Typ `material:<id>` ergänzt; die Ankaufsregel „75 % Material“ besteht schon. Eine Region ist kein Faktor, das bliebe nach W5 ohnehin ein Konflikt. Erweitern heißt Inhaltszeilen ergänzen (Typ, Referenz, Klasse, `use`/`keeps`, Preisführer-Zeile), nicht Code. Mögliche Fehler: Jede neue Warengruppe braucht eine Referenz, also wächst eine Preisliste (W5).

## 5. Prompt- und Rollenänderungen

| Rolle | Änderung | Token |
|---|---|---|
| Narrator | + Tag-Pflicht als letzte Zeile vor der Generierung, nur in Handelszügen (Wunsch des Planners, Händlerrolle in der Szene oder offene Entscheidung) | +193 [C P6] |
| Narrator | + immer aktiver Preisführer (alle Grundtypen) bzw. händlerspezifisch | +175 bzw. +28…100 [C P6] |
| Narrator | + WANTS mit IDs, + HIS THINGS TO SELL | +41, +51 je 5 Lose [C P6] |
| Narrator | − GEAR MARKET (wenn heute gezeigt); V4_OUTPUT_LINE (`src/context.js:514`) wird zu „no block except the trade tag“ | −846 [C P6] |
| Narrator Ausgabe | + Tag, ~25 tok je Eintrag | +25…200 [E] |
| Extractor | − Delta-Typen `offer`/`bid`/`coin.gift` | −852 [C P6] |
| Extractor | − Handelsregeln (`content/deltas.json` 30 Regeln mit 11.370 Zeichen; Anteil Handel geschätzt), − Handelsbeleg (`src/v4/extract.js:154-158`) | −400…1.000 [E] |
| Extractor Ausgabe | − Handelszeilen (ivo s331: 791 Ausgabe-Token für 8 Zeilen [N r3]) | −100…800 [E] |
| Planner | liest nur Absicht und Zahlen; die Preisbelegdeutung entfällt | −200…500 [E] |

Entwurf der Tag-Pflicht (`p6_prompt.mjs`, 773 Zeichen [C]):
```
TRADE TAG: whenever someone in the scene names a price, makes or changes an offer, bids for Alaric's things,
asks him to pay, or hands him gold, end the reply with <avereth>{"trade":[...]}</avereth>, one entry each,
whole gold only: {"k":"offer","by":"<handle>","type":"<type from PRICE GUIDE or unique>","name":"<what you
called it>","qty":N,"gold":TOTAL,"for":"<want id if any>"} · {"k":"bid",...} · {"k":"ask",...} · {"k":"give",...}
· {"k":"refuse","by":"<handle>"}. The number in the tag is the number in your words. Prices outside the PRICE
GUIDE range are not recorded. Never write that Alaric pays or accepts: the engine books what he agreed to.
```

Netto je Handelszug: Eingabe −0,8 bis −1,9 k tok, Ausgabe etwa neutral bis −0,6 k [E]. Ohne Handel gilt nur der Preisführer, falls er immer aktiv ist (+175).

Modellaufrufe je Szenariotyp: Theke/Bühne 0. Freitextkauf mit stehender Zeile 3. Freitextkauf ohne Zeile 3 statt heute ≥ 6. Verkauf im Band 3, unter dem Band 6. Feilschen 3–6. Freie Zahlung mit Zahl 3 ohne Karte. Fehlender oder abgelehnter Tag kostet +3 (Swipe). Ein Nachforderungsaufruf wie der alte `REPORT_REQUEST_HEAD` (`src/host.js:445`, `:514` [C]) wird bewusst nicht vorgesehen.

## 6. Code

**Wegfall** (Spannen aus [N r1], Anker stichprobenartig [C]; zunächst nur hinter dem Ruleset, siehe Tests):
- `src/v4/world.js`: `bid` 5664-5770 (107), `dealTerms` 5573-5604 (32), `saleCard` 5854-5890 (37), `sale` 5892-5913 (22), Beweis- und Reparaturblöcke in `offerLines` 5218-5519 (~200 von ~300; die Vorab-Zustimmungsbuchung 5475-5518 bleibt und wird zum Konsumenten des Tags), Beweisteil von `giftFree` 4104-4175 (~50), `coin.gift`-Fall 2904-2929 (~20), `receiptCard` (12), `evidenced` 5142-5156 (15). Zusammen ≈ 500–560.
- `src/v4/finance_evidence.js` 85-146 + 369-539, also die erzählerseitige Geldbeweisführung (233). Die Spielerseite 547-753 (207) bleibt.
- `src/v4/trade.js` E-Anteil (90) und T-Anteil Übergaben/Claims (`claimsGiven` 719-768 u. a., ~60).
- `src/v4/items.js` `standardGearFields`, `creativeGearProfile`, `gearOfferWhy` (35); `priceAudit` 441-448 geht im Bandmodul auf.
- `src/v4/commands.js` `bidOfOffer`, `SELLING`-Umkehr u. a. (43); `src/v4/settlement.js` `GEAR_WORDS`-Gate 157-180 (~25); `src/v4/extract.js` Handelsbeleg und Delta-Schemaanteile (~40); `src/context.js` GEAR MARKET (~40).
- **Summe ≈ 1.000–1.250 Zeilen** [E], dazu die Handelsregeln in `content/deltas.json`. Zum Vergleich: Die engine-autoritative Schätzung aus r7 liegt bei 2.700–3.400 [N]. V3 spart weniger, weil Spielertext-Deutung (B, 697), Leistungen (T) und Theke bleiben.

**Bleibt:** `bookPurchase`/`bookSale` (V6), `src/v4/counter.js` (Theke), `src/v4/native_pay.js` (Karten für Unklares), Mechanik B (`src/v4/interpret.js` `narrowConsent` u. a.), Leistungslogik (Bett, Mahlzeit, Behandlung), `src/delta.js` `extractReport`/`tolerantJson` (wiederverwendet), Hide-Regex (Flag `i` ergänzen).

**Neu** [E]:
- `src/v4/trade_tag.js`: Lesen, Normalisieren (Strings, Aliase), Händlerauflösung, Prosaabgleich inklusive Nicht-Gold-Metall, Bandurteil, Abbildung auf Angebots- und Gebotsstrukturen, Anwenden nach der Erzählung, Reihenfolge Verkauf vor Kauf; 250–350.
- `content/trade_types.json` + `refOf`/`bandOf`: Vokabular, Referenzen, `class`/`use`/`keeps`, Bandklassen je Händlerart; 80–120 Code. Der Prototyp `v3_band.mjs` hat 73 Zeilen [C].
- `owner`-Feld (Fold `object.created`/`moved`) + `take`-Wächter; 40–60.
- Kontext: Preisführer, HIS THINGS TO SELL, WANTS-IDs, Tag-Pflicht, `trade.read`-Rückmeldung; 80–120.
- Planner: direkte Zahlung mit Zahl, Katalog mit Anzeigename; 30–50.
- Runtime: Tag je Swipe in `extra`, `text_hash`, Edit-Neuprüfung; 20–30. `ownership.js`-Schreiber ~5.
- **Summe ≈ 500–700.** Vor dem Rückbau wächst der Code netto um +500–700, nach dem Rückbau ergibt sich −400 bis −650 [E].

**Tests:** Historische Tests werden nicht angepasst. Der Tag-Pfad gilt nur für neue Kampagnen mit Ruleset 3 (`rulesetOf` `src/content.js:106`). Kampagnen mit Ruleset ≤ 2 behalten den Extractor-Pfad, deshalb bleiben die 114 K-Dateien mit 1.142 Tests [N r7] unberührt. Neu dazu kommen geschätzt 25–40 Testdateien für Ruleset 3 [E]. Der Ownership-Replaytest bekommt den Schreiber `trade.tag` als Ergänzung, nicht als Umbau. Rund 53 % der Handelstests hängen am Extractor-Pfad (b) [N r7]. Sie fallen erst beim späteren Rückbau weg oder werden ersetzt (V9, ENT-415), nicht im ersten Schritt.

## 7. Kanon

**Bleibt erfüllt:**
- V1: Der Erzähler schlägt vor, die Engine bucht.
- V6: eine Buchungsgrenze.
- V7/ENT-470: revisionsfest (P4).
- A3: Ein Angebot ist keine Zustimmung, eine Grenze bindet.
- A5: Positionen werden einzeln abgerechnet.
- A7/ENT-429: Neupreis erlaubt, die angenommene Zeile ist geschützt.
- A14 und A17: Handel bleibt ein erzählter Zug.
- W1: keine erneute Preisdeutung beim Kauf.
- W2: unter der Bedingung, dass die Metallkorrektur kommt.
- W4/ENT-23: kein Lager, kein Markt.
- ENT-438: Standardtypen unbegrenzt.
- ENT-439: Der Erzählerpreis gilt im Band, die Referenz ist Orientierung.
- ENT-486: Theke und Bühne unverändert.
- ENT-41: kein Geschenkdeckel.

**Braucht eine Nutzerentscheidung:**

| # | Konflikt | Empfehlung |
|---|---|---|
| K1 | Der Inline-Anhang widerspricht der heutigen Ausgaberegel „No <avereth> block“ (`src/context.js:514`). Laut Audit 126 (`01_CLAUDE_AUDIT.md:355`) soll es „kein Zurück zu Inline-Reports“ geben, belegt mit GLM-Daten aus Test 5. Die Neubewertung §6 nennt die schwache Strukturtreue von RP-Modellen. | Nur dann zulassen, wenn das bezahlte Folgeexperiment zu E1 die Schwellen erfüllt (siehe 9). Sonst V3 nicht bauen. |
| K2 | W3 schließt Preisdeckel aus, W5 erfundene Preislisten. Das Band ist ein Korridor, und Rationen, Seil, Bett und Mahlzeit brauchen neue Referenzen, weil A0 keine hat [N r1]. | Asymmetrisches Band: Hart ist nur die für den Spieler günstige Seite, die ungünstige Seite braucht nur ausdrückliche Zustimmung. Es wäre dann ein Plausibilitätsrahmen wie `content/gear.json` `plausible [0.5, 2.0]`, Zeile ~654 [C]. Die Referenzwerte gibt der Nutzer einzeln frei. |
| K3 | ENT-430 („keine neue Handelsarchitektur“, „Extractor vertrauen“) und W1 („der Extractor erfasst sie einmal als Angebot“) | V3 ist eine neue Handelsarchitektur. Das verlangt eine ausdrückliche ENT, die ENT-430 und W1 für Ruleset 3 ablöst. |
| K4 | A4/Kanon L149: freie Zahlungen nur per Karte und `#pay` | Direktbuchung nur bei ausdrücklicher Zahl, anwesendem und eindeutigem Empfänger und gedeckter Börse (entspricht ENT-430 „Eindeutiges direkt“); sonst Karte |
| K5 | Implizite Zustimmung „Ich nehme einen Heiltrank“ bis zum Bandrand, während A11 sagt: „ein Preis allein ist nie Zustimmung“ und A9/ENT-425: „vor Bestätigung nichts abbuchen“ | Zulassen: Die Zustimmung kommt aus den Worten des Spielers, nicht vom Preis. Es ist dieselbe Form wie das vorhandene `any_price`/`max_gold` (`src/v4/domain.js:20`, `src/v4/world.js:5475`). Die HUD-Zeile nennt den gebuchten Preis und den Rahmen. |
| K6 | Das Typurteil (Identität und Mechanik) wandert zum Erzähler | Zulassen, aber Mechanik nur mit Typ und Typ nur mit Band; kreative Ware bleibt ohne Werte |

## 8. Stärken, Schwächen, wahrscheinlichste Bruchstelle

**Stärken:**
- Freitextkäufe brauchen einen Zug statt zwei (S1: 3 statt ≥ 6 Aufrufe).
- Der Erzähler behält Stimme, Sortiment und Preis.
- Prosa und HUD zeigen dieselbe Zahl, sonst gibt es keine Bindung.
- Die Prüfung ist deterministisch und auch beim Edit ohne Modell wiederholbar.
- Die heikelste Codezone entfällt: Beweisführung über Zitate (`said`/`quote`). P4 zeigt sogar, dass A0 bei „Five gold“ gegenüber „5 gold“ ein gültiges Angebot ablehnt.
- Der Extractor wird kleiner.
- Revisionen funktionieren wie heute.
- Der Ausbau läuft über Inhalt, nicht über Wortlisten (ENT-309).

**Schwächen:**
- Alles hängt an der Tag-Treue billiger Modelle.
- Es entsteht eine neue Referenzliste (W5).
- Die Typwahl des Erzählers entscheidet über Werte und Versorgungsklasse.
- Abgelehnte Preise erzeugen Widersprüche zwischen Prosa und Zustand und wiederkehrende Ablehnungszeilen (A2).
- Gaben NSC → Spieler haben keine zweite Lesung mehr.
- Bis zum Rückbau laufen zwei Pfade parallel (Code wächst zuerst).
- Der Tag kostet in jedem Handelszug Erzähler-Token.

**Wahrscheinlichste Bruchstelle: die Preis- und Tagtreue des günstigen Erzählers.** In historischen Läufen (b16–b19, II-B) lagen nur 38 von 92 erzählten Preisen mit Engine-Referenz im Band 0,6–1,6 (41 %) [C P7]. Selbst mit dem großzügigeren A0-Rahmen 0,5–2,0 waren es nur 51 von 92 (55 %) [C P7b]. Bei frei benannter Ausrüstung liegt das Verhältnis Preis zu Referenz zwischen 0,13 und 20. Ohne verlässlich befolgten Preisführer würden also rund die Hälfte der Preise abgelehnt. Das widerspricht A2 („keine wiederkehrenden Ablehnungen“). Dazu kommt die belegte Lücke beim Inline-Block (6 von 9 ohne Pflichtzeile, Test 5). V3 steht und fällt damit, dass Pflichtzeile und Preisführer diese Raten auf über 90 % heben. Offline lässt sich das nicht beweisen.

## 9. Falsifizierbare Offline-Experimente

| # | Eingabe / Originalfall | Erwartung | Abbruchkriterium | Stand |
|---|---|---|---|---|
| E1 | Replay des Korpus b16–b19 + II-B: 124 Angebotszeilen, 92 mit Referenz und Preis (`p7_corpus_band.mjs`, `p7b_wideband.mjs`) | zeigt die Basisrate ohne Führer | – (Messung) | **erledigt:** 41 % / 55 % [C]. Folgeprobe (bezahlt, später): 60 historische Handelszüge mit V3-Prompt auf dem Zielmodell neu erzeugen; Erwartung: Tag vorhanden bei genanntem Preis ≥ 95 %, Prosa = Tag ≥ 98 %, im Band ≥ 90 %. **Abbruch von V3**, wenn der Tag in < 90 % vorhanden ist oder < 80 % im Band liegen. |
| E2 | Swipe, Regenerate, Zurück nach einem Nachkauf (`p4_swipe.test.mjs`, Bett 4/5/9) | Swipe ersetzt, Swipe zurück ergibt einen identischen Fold, über der Grenze nichts | Ein einziger Doppel- oder Restbuchungsfall | **bestanden** [C] |
| E3 | 13 Tag-Varianten durch den A0-Leser und die Hide-Regex (`p3_robust.mjs`) | Nach den Korrekturen (Flag `i`, Strings zu Zahlen, Alias) ist jede gelesene Variante verborgen und jede verborgene gelesen, Formatdrift ausgenommen | Ein Fall „gelesen, aber sichtbar“ oder „verborgen, aber verloren“ nach den Korrekturen | 10/13 sauber, 3 Korrekturen bekannt [C] |
| E4 | Originale L14 (a–e), S1 (8/26/60), B07, T88 (37/42/120), L59, I52, L77, S13 (`p2_originals.mjs`); Rationsnamen (`p5_supply_type.mjs`) | Mit Führer bindet L14 4/4; ohne Führer 0/4; T88 37/42 nicht gebunden; typisierte Rationen passen 10/10 | Ein Fall, in dem ein für den Spieler günstiger Preis außerhalb des Bandes bindet, oder ein typisierter Vorrat nicht passt | bestanden. Offen: I52 bindet „copper“ als 1 Gold → Metallkorrektur, dann wiederholen |
| E5 | B03/L71: Verkauf, `object.moved` ins Regal, `take` (Probe im Worktree, Ruleset 3) | `take` wird abgelehnt, `owner` bleibt beim Händler, ein Rückkauf über ein Tag-Angebot im Band bucht genau einmal | Das Objekt landet ohne Buchung beim Spieler, oder ein bestehender B03-Test ändert sich | geplant |
| E6 | K-Stufe (114 Dateien) nach Einbau des Tag-Pfads hinter Ruleset 3 | 1.142/1.142 grün, ohne einen historischen Test anzufassen | Irgendein Fehler oder eine nötige Testanpassung | geplant |
