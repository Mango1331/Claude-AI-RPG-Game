# Synthese Handelsarchitektur Avereth · Leitarchitekt

Stand 2026-12-16. Grundlage: R1–R8, Entwürfe V1–V5 mit Prototypen (`design/probe_V*`), Gutachten J1–J3.
Produkt: A0 `8a840f39`, nur gelesen.

Kennzeichnung: [C] im Code nachgesehen · [M] gemessen (Probe, Test, Zählung) · [E] Schätzung · [K] Kanon bzw. Register. Alle Zeilen- und Tokenzahlen ohne [M] sind Schätzungen.

---

## 0 · Urteil in fünf Sätzen

1. **Basis ist V1 „Engine-Angebot zuerst“.** V1 ist Rang 1 bei J2 und J3 und Rang 2 bei J1, mit der höchsten Borda-Zahl (14).
2. V5 hat die höchste Punktsumme (131). V5 teilt aber den mechanischen Kern mit V1: Engine-Katalog, ein Preis, Buchung vor der Erzählung. Der Vorsprung kommt aus drei korrelierten Kostenkriterien. Der eigentliche Unterschied ist eine Produktfrage: volle Erzählung oder Quittung. Er kollidiert mit ENT-481 („narrative Besonderheiten bewahren“).
3. **Ziel ist deshalb der V1/V5-Kern mit voller Erzählung als Vorgabe.** Aus V2 kommen die Preisherkunftsregel, Kopf = Posten und die Rückfallregel für NSC-Antworten. Aus V4 kommt die Projektion `quoteBook` als Stufe 0. Aus V5 kommen Blindgrenze, Korb je Gegenpartei, `venue:` und Direktzahlung. Aus V3 kommt nur das Asymmetrieprinzip für Ausreißer.
4. Alle fünf Entwürfe kommen unabhängig auf dieselben drei typisierten Fakten. Das ist der stärkste Befund der Runde:
   - `owner` am Objekt;
   - `sku`/`goods` an Zeile und Objekt;
   - ein Gewerbe-Enum statt Wortlisten.
5. Tragende Behauptungen, die offline falsifizierbar sind:
   - Fehlerhafte Modellausgabe führt höchstens zu Nichtbuchung, nie zu einer Fehlbuchung.
   - Ein Grundmechanismus reicht.
   - Der Prompt wird kleiner.

   Der Experimentplan (§6) prüft sie, bevor gebaut wird. Modelltreue (Planner-Zuordnung, Preistreue des Erzählers) bleibt eine bezahlte Folgefrage (ENT-416).

**Rangfolge der Synthese:** 1. V1 (Basis) · 2. V5 (Kostenteile; Gegenexperiment) · 3. V2 (Preisherkunft, Vorschläge, Kopf = Posten) · 4. V4 (Stufe 0, Migrationspfad) · 5. V3 (nur Asymmetrieprinzip).

---

## 1 · Vergleich über alle 11 Kriterien

Die Zellen zeigen die Summe und in Klammern J1/J2/J3. 5 = am besten; bei Aufrufen, Tokens, Sonderfällen und Migration heißt 5 „am wenigsten“ bzw. „am leichtesten“.

| Kriterium | V1 | V2 | V3 | V4 | V5 | Kurzbegründung · Dissens |
|---|---|---|---|---|---|---|
| zuverlaessigkeit_buchungen | 12 (4/4/4) | 11 (4/4/3) | 6 (2/2/2) | 9 (3/3/3) | **15** (5/5/5) | V1/V5: ein Preis vor der Erzählung, ein Buchungszeitpunkt. V3 hängt an Tagtreue: 41 % bzw. 55 % der Preise im Band [M P7]. V4 lässt Erstbesuch L14 und L77 offen. **Dissens V2:** J3 gibt 3, weil `deal.answer` einen zweiten Buchungszeitpunkt einführt (E5/E6 offen). Das sei ein Umbau „für ein Problem, das es nicht gibt“. |
| komplexitaet_wartbarkeit | 10 (3/4/3) | 9 (3/3/3) | 8 (3/2/3) | 6 (2/2/2) | **12** (4/4/4) | **Dissens V1:** J2 rechnet den Wegfall von Thekensperre und Belegheuristik an. J1/J3 rechnen Fenster-, Feilsch- und Kuriosa-Code als neu. **V3:** J2 gibt 2 für zwei Regime (Band und Extraktion). V4 baut kaum ab: netto +50 bis +150 Zeilen. |
| sonderfaelle | 10 (3/4/3) | 9 (3/3/3) | 6 (2/2/2) | 6 (2/2/2) | **12** (4/4/4) | Gleicher Dissens wie oben. V3/V4 behalten die B-Gruppe (Freitextzustimmung, 46 Mechanismen) und den Override. |
| modellaufrufe | 12 (4/4/4) | 10 (4/3/3) | 9 (3/3/3) | 9 (3/3/3) | **15** (5/5/5) | V5 spart in reinen Handelszügen den Extractor. **Dissens V2:** J1 rechnet Verträge in einem Zug. J2/J3 rechnen den Zusatzzug je Verhandlung (Rückfallregel). |
| kontext_tokens | 12 (4/4/4) | 10 (4/3/3) | 10 (4/3/3) | 6 (2/2/2) | **15** (5/5/5) | J3 hat gerendert nachgemessen [M]: Extractor-Handel 6.701 Zeichen ≈ 1,68k Tok; Planner T+H 3.136 Tok. Realistische Einsparung: V5 −3,0 bis −3,3k, V2 −1,9 bis −2,8k, V1 Extractor −0,9 bis −1,1k plus Planner −0,7 bis −1,1k. V4 kostet +0,15 bis +0,3k. **Dissens V3:** J1 gibt 4 (kein Angebotsdelta). J2/J3 geben 3 (Tagvertrag und Preisführer beim Erzähler). |
| geschwindigkeit | 12 (4/4/4) | 10 (4/3/3) | 9 (3/3/3) | 9 (3/3/3) | **15** (5/5/5) | Folgt Aufrufen und Tokens; das Kriterium ist mit beiden korreliert. Die Engine-Buchung selbst ist bei allen vernachlässigbar [E]. |
| spielerkomfort | 12 (4/4/4) | 12 (4/4/4) | 7 (2/2/3) | 9 (3/3/3) | 11 (4/3/4) | **Dissens V5:** J2 gibt 3. Gründe: harte „handelt nicht“-Antwort beim Erstkontakt, NSC kann Geld nicht ablehnen, kein inhaltliches Gegenangebot. V3: Swipe-Shopping und Ablehnungen am Bandrand. |
| erzaehlerische_freiheit | 6 (2/2/2) | 12 (4/4/4) | **14** (5/5/4) | 12 (4/4/4) | 3 (1/1/1) | V1/V5 nehmen dem Erzähler die Standardpreise, V5 auch jede Preisnennung. **Dissens V3:** J3 gibt 4, weil das Band die freie Bepreisung faktisch begrenzt. |
| erweiterbarkeit | 13 (4/5/4) | **15** (5/5/5) | 9 (3/3/3) | 6 (2/2/2) | 12 (4/4/4) | V2 ist am allgemeinsten: Posten, `due`, Vertragsarten. **Dissens V1:** J2 gibt 5 (Region, Rang, Material als Inhaltszeilen). J1/J3 geben 4, weil Kuriosa-Rotation und Anfertigung Code sind. |
| ui_freitext_zusammenspiel | **15** (5/5/5) | 14 (5/4/5) | 9 (3/3/3) | 12 (4/4/4) | **15** (5/5/5) | V1/V5: dieselbe Zeile für Tresen und Freitext. **Dissens V2:** J2 gibt 4, weil das nur für stehende Verträge gilt. V3 behält die Sperre. |
| migration_integration | 8 (3/3/2) | 3 (1/1/1) | 9 (3/3/3) | **15** (5/5/5) | 6 (2/2/2) | V4 kommt ohne Gate aus: Prototyp 39 Zeilen, Stufe K 1.141/1.142 [M]. **Dissens V1:** J3 gibt 2 wegen des Ruleset-Punkts, den kein Entwurf eingeplant hat. `campaignSupport` akzeptiert nur Ruleset 2 (`runtime.js:111-130` [C]). 202 Testdateien erben das Start-Ruleset. |
| **Summe** | 122 | 115 | 96 | 99 | **131** | |
| **Ränge J1 · J2 · J3** | 2 · 1 · 1 | 1 · 3 · 4 | 5 · 5 · 5 | 4 · 4 · 2 | 3 · 2 · 3 | Borda (5 Punkte für Rang 1): V1 14, V2 10, V5 10, V4 8, V3 3 |

**Warum die Gutachter verschieden ranken:**
- **J1 (Spielgefühl):** gewichtet Komfort und Erzählfreiheit doppelt. Deshalb V2 vor V1.
- **J2 (Engine):** gewichtet Zuverlässigkeit, Wartbarkeit und Sonderfälle doppelt. Deshalb V1 knapp vor V5: Der Kurzmodus ist ein neuer, ungebauter Laufzeitzweig, und der Erstkontakt reagiert hart.
- **J3 (Produkt, Kanon, Migration):** gewichtet Kanon (≈ 30 %) und Migration (≈ 25 %). Deshalb V4 auf Rang 2, als Stufe, nicht als Ziel.
- **Einig sind alle drei:**
  - V3 liegt zuletzt (Audit 126: „kein Zurück zu Inline-Reports“; Test 5: 6/9 Antworten ohne Block [M]).
  - Ein P-Fehler wird nicht mit billigeren Aufrufen verrechnet (R6 §5.2).

**Warum V5 trotz Punktsumme nicht die Basis ist:**
- 45 seiner 131 Punkte stammen aus Aufrufen, Tokens und Tempo. Diese drei Kriterien messen fast dasselbe.
- Erzählfreiheit 3/15 steht gegen ENT-481. Der Nutzer hat dort erst am Vortag entschieden: Routinehandel auf der Bühne, narrative Besonderheiten bewahren.
- Der Kurzmodus (Extractor überspringen, maxTokens-Grenze des Erzählers) ist ungebaut und ein ST-Eingriff mit offenem Aufwand.
- Was bleibt: Mechanisch ist V5 dieselbe Architektur wie V1. Der Kurzmodus wird eine spätere Option (U8) und ein Gegenexperiment (§6.5).

---

## 2 · Zielarchitektur (Entwurf)

### 2.1 Leitsätze

1. **Eine Zeile, eine Zustimmung, eine Buchung.** Jeder Handelsakt ist eine Zeile im Angebotsbuch, dazu eine typisierte Zustimmung, daraus folgt `settle()`. Kauf, Verkauf, Dienst, Trinkgeld, Lohn und Rückkauf laufen gleich.
2. **Preis vor Erzählung, wo eine Regel existiert.** Der Erzähler spricht Engine-Zahlen aus. Eigene Zahlen nennt er nur für Ungeregeltes (Unikat, Sonderdienst), und die werden einmal erfasst.
3. **Gebucht wird vor der Erzählung, im Spielerrecord.** Nach der Erzählung wird nur gebucht, wo der Spieler seinen Betrag schon zugesagt hat und der NSC frei antworten darf, und bei Gaben an den Spieler.
4. **Typisierte Fakten statt Wortlisten:**
   - `owner` (im Fold abgeleitet);
   - `sku`/`goods`;
   - `trade` (Enum);
   - `label` (erzählter Name als Anzeige, nie als Identität).
5. **Modellfehler führen höchstens zu Nichtbuchung.** Wo die Engine unsicher ist, wird aus der Buchung eine Quote oder eine Klärung mit Knöpfen (0 Modellaufrufe), nie eine Vermutung.

### 2.2 Übergabetabelle (wer entscheidet was)

| Schritt | Spieler | Planner | Engine vor Erzählung | Erzähler | Extractor | Engine nach Erzählung | UI |
|---|---|---|---|---|---|---|---|
| Händler/Gewerbe | geht hin, fragt | setzt `seller` aus der MARKET-Zeile | Gewerbesitz `trade:<key>@<place>` bzw. `entity.trade` | gibt Stimme, Namen, Farbe | `person.trade` (Enum) einmal beim Erstkontakt | `trader.bound` Sitz → NSC | zeigt Händler mit Gewerbe |
| Sortiment, Preis | „Was hast du?“ | liest OFFERS (Zeilen-ID, Label, Preis, gesehen?) | `windowOf`/`buyWindowOf` als reine Projektion; Preis nach Herkunftsregel (§2.6) | spricht Zeilen und Preise aus TRADE HERE NOW | `label` für Fensterzeile (nur Name); `offer` nur für Nicht-Fensterzeilen | erfasst Erzählerzeile einmal (`origin: narrator`) | Tresen liest dasselbe `quoteBook` |
| Zustimmung | Satz oder Klick | `trade{lines:[{id, units}], bid_gold?, max_gold?}` | exakte ID/SKU/Label-Bindung; Blindgrenze; sonst CLARIFY oder Grund | – | – | – | Klärungsknöpfe = Zeilenknöpfe |
| Feilschen | „Für 30 nehme ich es“ | `bid_gold` | deterministischer Wurf je (Seed, Händler, SKU, Tag) → bucht zum Gebot, Quote oder Absage | spricht das Ergebnis in Händlerstimme | – | – | Quote als Knopf |
| Buchung | – | – | `settleBasket` je Gegenpartei atomar, Kopf `transaction.completed` | erhält BOOKED/NOT BOOKED je Zeile | – | – | Börse und Inventar sofort |
| Besitz | nimmt, gibt | `take`/`give` | `owner` im Fold; fremdes Eigentum → Quote `cause: owned` | darf Rückgabe nicht als vollzogen erzählen | `object.moved` ändert `owner` nie | – | „gehört Händler“ |
| Freie Zahlung | „Zwei Gold für die Auskunft“ | `pay{to, gold, for}` | bucht sofort, wenn Betrag im Spielertext, Empfänger anwesend und Börse reicht | erzählt die Übergabe | – | – | keine Karte |
| Bedingtes Angebot | „Ein Gold für den Nachmittag?“ | `propose{to, gold, for}` | Vorschlag als Zeile (`origin: player`) | NSC nimmt an, lehnt ab oder kontert | `answer{proposal, status}` | bucht nur `accepted` (Pfad `world.js:5475-5518`); Konter wird neuer Vorschlag | Vorschlag sichtbar |
| Gabe NSC→PC | – | – | – | erzählt die Gabe mit Betrag | `coin.gift`/`object.moved` | `giftFree` mit Literalprüfung | Eintrag „erhalten“ |
| Abbruch | „Zu teuer, ich gehe“ | `go` | Quoten verfallen; keine Sperre | – | – | – | – |
| Revision | Swipe, Regenerate, Edit | – | Buchung im Spielerrecord; Edit rechnet neu | – | Antwortrecord-Fakten fallen mit dem Swipe | – | – |

### 2.3 Datenmodell

**Felder (neu oder umgedeutet):**

- `entity.trade`:
  - Enum aus `rules.settlements.trades`, also `smith|apothecary|general|monster_parts|leather|arcane|inn|stables|market`;
  - dazu `trainer|healer|guild_exchange|ferry|curio`;
  - optional `haggle_room`.
  - Die `words`-Regexe in `content/rules.json:483-492` [C] entfallen.
- `place.venue`: Gegenpartei ohne benannte Person (V5), etwa Schankfenster, Anleger, Tor. ID `venue:<place>`.
- **Gewerbesitz** `trade:<key>@<place>`:
  - Er steht im Siedlungsinhalt. Ein Fenster existiert vor jedem NSC.
  - `trader.bound {seat, npc}` bindet den Sitz an den erzählten NSC.
  - Das ist der einzige neue Eventtyp.
- **Zeile:**
  - Felder: `{id, sku, label, goods[], qty | stock:'ample', unit_gold, quality, dir:'sell'|'buy', origin, cause?}`.
  - `origin` ∈ `table|gear|canon|resale|narrator|haggle|player`.
  - `cause` ∈ `haggle|blind_limit|owned`.
- **Objekt:**
  - `sku`, `goods[]` und `label` kommen aus der Zeile.
  - `owner` wird **im Fold abgeleitet** und ist kein Eventfeld. Grund: Ein Eventfeld bricht den Deep-Compare von `trade_hud_207` [M V2].
  - Regeln:
    - Kauf → `pc`;
    - Verkauf → Käufer;
    - Gabe → Empfänger;
    - `object.moved` ändert den Eigentümer nie.
- **Anfertigung:** Objekt mit `holder: smith, owner: pc, ready_at` (V4). Es braucht keine eigene Buchungsart.

**Events (vorhandene Typen, neue Felder nur unter Ruleset 3):**

- **Fenster:** wird nicht als Event gespeichert. Es ist eine reine Funktion von Zustand, Inhalt und Tag.
  - Die ID ist deterministisch: `offer.window.<seller>.<at>.<day>` (V1 P5).
  - Erst bei Buchung oder Quote wird es als `offer.created` im Spielerrecord materialisiert. So arbeitet A0 schon heute: `commands.js:2602` [C].
- **Quote:** einzeiliges `offer.created {terms:'quote', cause, until_day}`. Ein Gegenangebot schließt per `offer.closed {status:'repriced'}`. Das ist der vorhandene ENT-429-Weg (`domain.js:271-283` [C]).
- **Erzählerzeile:** `offer.created {origin:'narrator'}` im Antwortrecord. Sie überschreibt nie eine Fensterzeile.
- **Vorschlag:** `offer.created {origin:'player', terms:'proposal', to, gold, for}`. Antwort über das Extractor-Delta `answer`.
- **Kopf:** `transaction.completed {kind:'buy'|'sell'|'pay'|'gift'|'wage'|'service'|'quest', lines[], via:'text'|'hud'|'proposal'|'quest', counterparty}`.
  - Jedes `coin.changed` und `object.moved` der Buchung steht im selben Record.
  - Kopf = Posten wird Invariante in `tools/replay/mechanical_invariants.mjs`. Laut V2 E1 gilt sie heute schon: 69/69 [M].
- **Feilschwurf:** wird nicht gespeichert, er ist eine reine Funktion. Gespeichert wird nur sein Ergebnis: Buchung oder Quote.

### 2.4 Ein Grundmechanismus und die echte Sonderlogik

**Grundmechanismus:**
1. `quoteBook(state)` sammelt Fenster, Ankaufsfenster, Kanonangebote, Erzählerzeilen, Quoten und Vorschläge.
2. `resolveTradeCommand(book, cmd)` liefert `book | quote | clarify | refuse`.
3. `settleBasket()` nutzt die vorhandenen `bookPurchase`/`bookSale`/`linePrice`/`purchaseQuantityLimit` und schreibt den Kopf.
4. Der Erzählerblock BOOKED/NOT BOOKED folgt.

Tresen, Freitext, Theke und Gilde laufen alle hier durch.

**Echte Sonderlogik (vollständig, je ein Ort):**

| # | Sonderlogik | Warum nötig |
|---|---|---|
| 1 | Feilschwurf (reine Funktion) | ENT-417 „Feilschen bleibt“ |
| 2 | Blindgrenze: ein ungesehener Preis über ≈ 5 Gold oder ≈ 10 % der Börse wird Quote | ENT-425, A3 |
| 3 | Vorschlag mit eigenem Betrag, Buchung nach der NSC-Antwort | NSC darf ablehnen (ENT-354) |
| 4 | Gabe NSC→PC nach der Erzählung (`giftFree`, Literalprüfung) | Gabe ist kein Handel |
| 5 | Eigentum: `take` fremder Sache wird Quote | B03/L71 |
| 6 | Erfassung einer Erzählerzeile: einmal, Literalprüfung, Asymmetrie bei Ausreißern | ENT-417, ENT-481 |
| 7 | Erstkontakt: Sitz binden, sonst schmaler Erfassungsweg | L14, Rudd |
| 8 | Questlohn und Gruppenanteil | unverändert, 13/13 [M] |

- **Optional (Experiment X3/F6):** Zahlenabgleich auf dem *Spielertext*, nie auf Prosa, über das vorhandene `moneyLiteral`. Nennt der Spieler einen Betrag und der Planner setzt kein `bid_gold`, wird aus der Buchung eine Quote. Die Prüfung wirkt nur bremsend.

### 2.5 Rollen

**Planner:**
- Liest:
  - MARKET: Gewerbe und Sitze am Ort;
  - OFFERS: Zeilen-ID, Label, Stückpreis, `seen`.
- Gibt aus: `trade`, `pay`, `propose`, `give`, `take`, jeweils mit ID und Menge (`units` statt `bidPart`-Wortleser, V1 P3b).
- Entscheidet keine WANTS-Fälle und liest keine Preise aus Prosa.

**Erzähler:**
- Bekommt TRADE HERE NOW: ≤ 8 Zeilen mit Label und Stückpreis.
- Bekommt BOOKED/NOT BOOKED je Befehl samt Grund, dazu das Feilschergebnis.
- Ein GEAR-Text ersetzt die zwei abweichenden GEAR-MARKET-Texte (D6 [M]).
- Erfindet Stimme, Szene, Labels, Unikate und Sonderdienste.

**Extractor** liefert `person.trade` (Enum), `label` für Fensterzeilen, `offer` nur für Nicht-Fensterzeilen (mit `label`, `goods`-Klasse, Gold), `answer` für offene Vorschläge, `coin.gift` und `object.moved`. Er liefert **keine** `bid`-Deltas und keine `offer`-Deltas für Fensterware.

### 2.6 Preisherkunft (V2-Regel, ergänzt)

| Kategorie | Quelle | Bindend? | Feilschen | Belege |
|---|---|---|---|---|
| Waffen | `gearRetailPrice`/`valueOf` | ja, Engine | Wurf | AP-09 |
| Rüstung | Tabelle (U3), denn `valueOf` gibt Platte, Kette und Leder je 64 [M J3] | ja | Wurf | J3 §1.1 |
| Tränke, Kanonware | Inhalt bzw. Kanonangebot | ja | Wurf | |
| Grundwaren (Ration, Seil, Fackel) | kleine Tabelle (U3); `stock:'ample'` (ENT-438) | ja | Wurf | B07 |
| Dienste (Mahlzeit, Zimmer, Bad, Fähre, Lehrstunde) | Tabelle (U3) an `venue:` bzw. Sitz | ja | Wurf | L77, I52 |
| Ankauf Beute, Monsterteile | Ankaufsfenster 75 %/50 % (ENT-486) | ja | Wurf | T88, L61 |
| Questlohn, Anteil | Questinhalt | unverändert | – | I265 |
| Unikat, Kuriosum, Sonderdienst | Erzähler, einmal erfasst (`origin: narrator`) | ja, ab Erfassung; nie überschrieben | Wurf auf die erfasste Zahl | ENT-417 |
| Anfertigung | Basisgear × Qualitätsfaktor + `ready_at`; ohne Basis wie Unikat | ja | Wurf | S13 |
| Trinkgeld, Auskunft, Bestechung | Betrag des Spielers (`pay`/`propose`) | ja | – | I47/I52 |

**Regeln dazu:**
- **Asymmetrie** gilt für Erzählerzeilen mit `goods`-Klasse, aber ohne Fenster beim Händler. Die Schwellen ×0,5 und ×2 sind gegen die Tabellenreferenz zu prüfen:
  - spielergünstig außerhalb des Bands → nicht bindend, der Referenzpreis gilt;
  - spielerungünstig → nur als Quote mit ausdrücklicher Zustimmung.
- **Gestrichen** wird der stille Override `world.js:5336-5340` [C]. Der erzählte Preis verdrängt auch nicht mehr das Regal (`counter.js:181,201` [C]).
- **Feilschen:** Der Wurf ist deterministisch je (Seed, Händler, SKU, Tag). In V1 P6 ergab das 0 Verletzungen auf 39.360 Fällen [M]. Swipe-Feilschen ist damit ausgeschlossen.
- **Inhaltliche Gegenangebote** („gib die Felle dazu“) wirken nur über einen Vorschlag des NSC. Dem stimmt der Spieler im nächsten Zug zu (V2-Rückfallregel).

### 2.7 UI und Freitext auf demselben Mechanismus

- Der Tresen liest `quoteBook`. Ein Klick erzeugt eine verdeckte typisierte Auswahl `{line, units}` und einen natürlichen deutschen Satz im Chat. Bisher erschien die englische Zeile „I buy 1 × … in total“ (J1 Q5).
- Die Bindung läuft über die Zeilen-ID statt Labelgleichheit (`runtime.js:968-975` [C]). Der `hud_free`/`trade.accept`-Ausschluss (`runtime.js:982-985` [C]) entfällt.
- Freitext erzeugt über den Planner denselben Befehl. CLARIFY zeigt dieselben Zeilenknöpfe.
- Systemzeilen erscheinen in der Spielsprache.
- „Sortiment erfragen“ zeigt das Fenster mit Preisen. Die Thekensperre (`counter.js:69-74` [C]) entfällt.

### 2.8 Revisionen (ENT-470)

- Fensterkäufe, Direktzahlungen und Quoten stehen im Spielerrecord:
  - Swipe und Regenerate buchen nie doppelt;
  - Edit rechnet neu. V1 P5: tx [24] → [24] → Edit [48] [M].
- Der Feilschwurf ist tagesfest, also wirkungslos gegen Swipes.
- Erzählerzeilen, Vorschlagsantworten und Gaben NSC→PC stehen im Antwortrecord. Ein Swipe nimmt sie mit.
- Ein Kauf auf eine weggeswipte Erzählerzeile wird mit Grund abgelehnt. V4 E4 ist offen und wird in X2/S15 geprüft.

### 2.9 Was der Erzähler nicht mehr darf und nicht mehr muss

**Darf nicht mehr:**
- von Fenster- und BOOKED-Preisen abweichen;
- Standardware mit eigenem Preis anbieten, wo ein Fenster besteht;
- Feilschzahlen erfinden;
- ungebuchte Zahlungen oder Übergaben als vollzogen erzählen;
- in Kupfer oder Silber rechnen (ENT-417);
- verkaufte Ware als „deine“ zurückgeben.

Wenn er es trotzdem tut, bucht nichts daraus. Der Schaden ist Prosa ≠ Buch, keine Fehlbuchung.

**Muss nicht mehr:** Preislisten erfinden; GEAR MARKET (3.384 Zeichen), PRICES (513) und PENDING TRADE (342) lesen und befolgen [M R3]; Zahlungskarten ankündigen; Händlerbestand erzählen, damit er existiert.

**Darf weiter:** Stimme, Szene, Labels; Unikate und Sonderdienste mit eigenem Preis; Vorschläge annehmen, ablehnen oder kontern; „führe ich nicht – frag bei X“.

### 2.10 Pfropfungen (Herkunft)

| Teil | aus | Beleg |
|---|---|---|
| `owner` im Fold, TAKE-Wächter | V2 Stufe 1 (8 Zeilen), V4 (REQUESTS) | 5.017/5.017 [M] |
| `goods` vor Namensurteil in `goodsWhy` | V2 E3 | 7/7 [M] |
| `quoteBook`-Projektion, Materialisierung bei Buchung | V4 | Stufe K 1.141/1.142 [M] |
| Fenster-ID je Tag im Spielerrecord, `units` | V1 | P5, P3b [M] |
| Gewerbe-Enum statt Wortlisten | V1, V5, V2 | R8 AP-09 |
| Preisherkunftsregel, Rückfallregel, Kopf = Posten | V2 | E1 69/69 [M] |
| Blindgrenze, Korb je Gegenpartei, `venue:`, Direktzahlung | V5 | J1/J2/J3 |
| deterministischer Feilschwurf | V5, V1 | P6 [M] |
| Asymmetrie bei Ausreißern | V3 | – |
| `label` in Katalog, Block und UI (River Blade) | V2, V4 | R8 §4.1 |
| BOOKED/NOT BOOKED je Befehl | V4 | – |
| Lohnvertrag `wage` für freie Arbeit (später) | V2 | A16 |

---

## 3 · Szenarien S1–S16 in der Zielarchitektur

Aufrufe stehen für Planner/Erzähler/Extractor in einem Spielerzug.

- **S1 Heiltrank per Freitext:**
  - Ablauf: Alchemistenfenster → Planner wählt die Zeilen-ID → Buchung vor der Erzählung, 3 Aufrufe.
  - Planner gibt nur „Heiltrank“ ohne Treffer → CLARIFY mit Zeilenknöpfen, 0 Zusatzaufrufe.
  - Die Preisnennung des Erzählers bleibt ohne Wirkung.
- **S2 Drei Rationen für SUPPLY:**
  - Ablauf: `prov.ration` × 3 zum Tabellenpreis; Objekte mit `goods:['provisions']`.
  - SUPPLY prüft `goods` zuerst (`items.js:631-638` [C]). Der Erzählname „sealed oil-paper“ ist nur Anzeige. B07 ist damit erledigt.
- **S3 Monsterteile und Beute verkaufen:**
  - Ablauf: Ankaufsfenster 75 %/50 %; Teilmengen über `units`; Buchung vor der Erzählung.
  - Erzählte Gebote (T88: 37/39/42) buchen nicht, gebucht wird das Fenster.
- **S4 Ausrüstungsladen mit erzählten Namen (L14):**
  - Ablauf: Sitz `trade:smith@<place>` liefert das Fenster vor jedem NSC. Der Erzähler nennt „Hunting Knife“; der Extractor hängt `label` an die Zeile.
  - „Ich nehme das Jagdmesser“ bucht den Fensterpreis. „8 gold“ in der Prosa bucht nichts. Der Override 80 entfällt.
- **S5 Feilschen:**
  - Ablauf: „Für 30 nehme ich es“ → `bid_gold:30` → Wurf. Ergebnis: Buchung zu 30, Quote (z. B. 39) oder Absage; der Erzähler spricht es aus.
  - Der Wurf ist swipefest. Ein inhaltlicher Konter wird ein NSC-Vorschlag.
- **S6 Zimmer, Abendessen, Schlafen (L77):**
  - Ablauf: Gasthaus-Sitz bzw. `venue:` mit Mahlzeit und Zimmer aus der Tabelle; `buy{meal}`, `buy{room}` vor der Erzählung, danach `rest`.
  - Setzt der Planner nur `rest`, bucht nichts. Der Block zeigt dem Erzähler NOT BOOKED; der nächste Satz „ich zahle“ bucht in einem Zug.
- **S7 Trinkgeld, Auskunftslohn (I47/I52):**
  - Unbedingte Zahlung: `pay` bucht sofort.
  - „Ein Gold für den Nachmittag?“: Mit Lehrerfenster ist es ein Gebot (Wurf), ohne Fenster ein `propose`. Gebucht wird erst bei `answer: accepted`.
  - Kupfer kann nicht gebucht werden.
- **S8 Questlohn, Anteil, Warenübergabe (I265, B07):**
  - Unverändert. Neu ist nur `goods` am Objekt.
  - Die Invariante Kopf = Posten muss halten.
- **S9 Geschenk:**
  - PC→NSC: Gold und Gegenstand sofort, symmetrisch (heute geht Gold nur per Karte, R8 §4.7). Danach `owner` = Empfänger.
  - NSC→PC: nach der Erzählung über `giftFree`.
- **S10 Kombination („Felle verkaufen, Seil kaufen, Zimmer nehmen“):**
  - Je Gegenpartei ein atomarer Korb, Verkauf vor Kauf.
  - Was hier niemand anbietet, bekommt einen festen Grund je Zeile, etwa „hier vermietet niemand“.
  - 3 Aufrufe, ein Zug.
- **S11 Abbruch und Rückkehr:**
  - `go` lässt Quoten verfallen; es gibt keine Sperre.
  - Rückkehr am selben Tag: gleicher Preis, gleicher Wurf. Am Folgetag würfelt die Engine neu.
- **S12 Besitz nach Verkauf (B03/L71):**
  - `owner` = Schreiberin. Ins Regal gelegt bleibt die Ware ihre.
  - `take` wird Quote `cause: owned`. Ein Extractor-Zug zum PC zählt nur als Gabe der Eigentümerin.
- **S13 Unikat beim Kartografen, Anfertigung beim Schmied:**
  - Unikat: Der Erzähler nennt den Preis, der einmal erfasst wird; Blindgrenze bzw. Zustimmung, Wurf möglich.
  - Anfertigung: Basis × Qualität, `owner: pc`, `holder: smith`, `ready_at`.
- **S14 Tresen und Freitext abwechselnd:**
  - Beide Wege nutzen dasselbe Buch und dieselbe ID-Bindung.
  - Der Klick erzeugt einen deutschen Satz statt der englischen Zeile.
- **S15 Swipe, Regenerate, Edit nach Buchung:** siehe §2.8. Offen ist der Kauf auf eine weggeswipte Erzählerzeile (X2).
- **S16 Erweiterungen:**
  - Region, Rang, Material und seltene Händler werden Inhaltszeilen bzw. Faktoren.
  - Kuriosa-Rotation und Anfertigungsabholung sind kleiner eigener Code (J1/J2).

---

## 4 · Rückbaukarte (alle Zahlen [E], nur nach Abnahme gemäß ENT-415/V9)

### 4.1 Code

| Modul | Was entfällt | Zeilen [E] |
|---|---|---|
| `world.js` | Angebots- und Gebotsabgleich aus der Extraktion für Fensterware; Override 5336-5340; `sameWant`-Repricing (I334); Gebotsbuchung nach der Erzählung (Callers 5183/5507), außer dem Vorschlagspfad 5475-5518; Händlererkennung Nr. 2 und 3; `openEquipmentStock` nach der Erzählung (3388) | 500–600 |
| `finance_evidence.js` (753) | Kauf- und Verkaufsbelege aus Prosa, Gebotsleser. Es bleiben `findQuote`/`clauseOf`/`moneyLiteral` für Gabe und Literalprüfung | 250–400 |
| `trade.js` (1.311) | WANTS-Entscheid (837), `sameWant`/`headOf`-Identität, `bidPart`-Wortleser, Retake 543 | 250–350 |
| `commands.js` | Zahlungskarten (8 Stellen in 7 Funktionen) bis auf den Restfall „Betrag unklar“; Sonderwege `trade.accept`. Neu dazu: +150–250 für Handler | 200–300 |
| `counter.js` (246) | Sperre 69-74, Prosapreis verdrängt Regal (181/201), Replenish | 110–130 |
| `interpret.js` | Freitext-Handelsdeutung (B-Gruppe) | 100–150 |
| `items.js` | Namensurteil `keepsLong` und Fallbacks | 60–100 |
| `native_pay.js` (146) | Kaufpfade (92/110). `#pay` bleibt für unklare Beträge | 60–100 |
| `context.js` | GEAR MARKET, PRICES, PENDING TRADE | 30–50 |
| `settlement.js` | `GEAR_WORDS` (157), `gearTradeTurn` (166-182) | 30–35 |
| `planner.js` | Handelsregeln (Code) | 25–40 |
| Extractor (Delta-Schema, Regeln) | `offer`/`bid` für Fensterware, FR4–FR8 | 20–40 |
| `content/rules.json` | `trades[*].words` (483-492) | ≈ 10 |
| UI (`trade_input`, `ui_trade`, `guild-trade`) | Labelgleichheit, englische Sätze, Sonderanzeige `counterQuotes` | 50–100 |
| **Summe** | | **≈ 1.700–2.400 (24–34 % von ≈ 7.000)** |

**Dazu kommen [E]:**
- neuer Code etwa 600–900 Zeilen;
- 750–1.150 Zeilen einschließlich Inhaltstabellen.

Netto sind das ≈ −800 bis −1.600 Zeilen. R7 schätzte für ein vollständig Engine-autoritatives Ziel 2.700–3.400. Die Synthese bleibt darunter, weil Erzählerzeilen, Vorschläge und Gaben bleiben.

**Wortmuster:** heute ≈ 245 [M R7]. Ziel etwa 110–140 [E]. X6 misst nach.

### 4.2 Promptteile

| Rolle | entfällt | ersetzt durch | Saldo [E, gerendert nach J3] |
|---|---|---|---|
| Planner | WANTS-, Preis- und Kartenregeln aus T (9.020 Zeichen) und H (3.525) | OFFERS-Zeilenformat, `units`, `bid_gold` | −0,7 bis −1,1k Tok statisch |
| Extractor | `offer` 842 + `bid` 940 Zeichen gerendert, FR4–FR8 ≈ 1.950, Regeln #9/#26, GEAR-Katalog 1.147–1.823 | `person.trade`, `label`, `answer` ≈ 0,15k | −0,9 bis −1,1k statisch, −0,3 bis −0,45k zusätzlich in GEAR-Zügen |
| Erzähler | GEAR MARKET 3.384 + PRICES 513 + PENDING TRADE 342 | TRADE HERE NOW + BOOKED ≈ 0,3–0,6k | −0,5 bis −0,7k in GEAR-Zügen, +0,05 bis +0,2k in sonstigen Handelszügen |

### 4.3 Testgruppen

Die Zahlen sind `test(`/`it(`-Aufrufe [M, gezählt]. Entfernt wird erst nach Abnahme (ENT-415); bis dahin laufen sie unter Ruleset 2 weiter.

**Finanzbelege, ≈ 96 Tests** (Gabe-Tests bleiben): `fix138_finance` 20, `fix142_finance` 21, `fix143_finance` 8, `fix144_finance` 13, `fix185_payment` 13, `patch_payment_floor113` 12, `fix145_payment_persistence` 5, `fix152_payment_arrival` 4.

**Angebots- und Händlerleser, ≈ 129 Tests:** `patch_run15_trade` 45, `patch_run15_trade_review` 10, `user30_ap3_trade` 9, `user30_gpt_rest_trade` 6, `user29_ap2_trade_reader` 7, `arch1_offers` 10, `arch4_trade` 9, `d3_trade` 13, `r281_trade` 6, `r281_gr1_trade` 6, `patch_batch101_trade` 4, `user12_trade` 4.

**Preisheuristik, ≈ 17 Tests:** `patch123_pp_prices` (13), `d2_prices` (2), `ap09_engine_prices` (2, wird Fenstertest).

**Teilweise betroffen:** die Sperrenanteile in `stage_trade_routine` (21).

**Bleiben, teils angepasst:** `trade_hud_207`, `trade_cart_207`, `ap02_supply_goods` (auf `goods`), `fix153_gear_identity`, `u28_trade_ids`, `ap10_trade_venue`.

**Gesamt:** Mit der übrigen Kategorie (b) in Stufe K schätzt R7 ≈ 350–500 Einzeltests [E].

---

## 5 · Offene Nutzerentscheidungen

Format je Entscheidung: Frage · Optionen · **Empfehlung** · Grund · betroffene ENT.

**U1 · Neue Handelsarchitektur, gestuft unter Ruleset 3?**
- Optionen: A) gestuft: Stufe 0 ungegatet (`owner`/`goods`, Invariante), Stufe 1 unter RS3 (Fenster, Zustimmung), Stufe 2 (Erzählerzeilen, Vorschläge, Feilschen) · B) nur V4-Konsolidierung · C) Status quo mit Einzelreparaturen.
- **Empfehlung A, nach bestandenem Experiment (§6).** Grund: Alle drei Gutachter verorten die Fehler in drei Preisautoritäten und drei Buchungszeitpunkten; V4 löst L14 und L77 nicht.
- ENT: ENT-430 (würde für Handel aufgehoben), ENT-36, Kanon L149, HANDEL-01, ENT-409/410.

**U2 · Preisherkunft: Engine bindend für geregelte Ware, Erzähler nur für Ungeregeltes?**
- Optionen: A) wie §2.6 · B) Listenpreis nur Orientierung (heute beschlossen) · C) Engine bepreist alles (V5).
- **Empfehlung A.** Grund: Nur A schließt L14 und T88; ENT-417 bleibt für Unikate erhalten.
- ENT: ENT-439 (wird geändert), ENT-417, W5.

**U3 · Kleine, vom Nutzer freigegebene Preistabelle (≈ 25–40 Einträge: Grundwaren, Dienste, Rüstung)?**
- Optionen: A) Tabelle · B) Dienste bleiben erzählt, mit Vorzustimmung über die Blindgrenze.
- **Empfehlung A.** Grund: Unterkunft und Mahlzeiten liegen schon heute meist im Band (18/23 [M P7]); Rüstung ist heute kaputt (64 für alles). Die DEMO-Werte aus `v1_catalog.json` sind *nicht* freigegeben.
- ENT: ENT-417, Diskussion 15.12., Handel-291, GPT-W-01.

**U4 · Feilschen als Engine-Wurf mit erzählter Stimme?**
- Optionen: A) Wurf je (Händler, Ware, Tag) entscheidet, der Erzähler spricht das Ergebnis · B) Wurf nur als Rahmen, der Erzähler wählt die Zahl im engen Korridor (J3, V2 N5); das erfordert eine Buchung nach der Erzählung · C) wie heute.
- **Empfehlung A.** Grund: swipefest, ein Buchungszeitpunkt, P6 ohne Verletzung. „Feilschen bleibt Gespräch“ gilt weiter, weil der Spieler frei formuliert.
- ENT: ENT-417, ENT-486, Kanon L145.

**U5 · Direktzahlung und Vorschlag statt Zahlungskarte?**
- Optionen: A) `pay` sofort, wenn Betrag, Empfänger und Börse eindeutig sind; `propose` für Bedingtes; Karte nur bei unklarem Betrag · B) Karte bleibt Pflicht.
- **Empfehlung A.** Grund: In II-B wurden 9 Freitext-Handelsabsichten nie gebucht [M R5]; der eigene Betrag des Spielers ist Zustimmung.
- ENT: Kanon L149, ENT-41/42, ENT-425 (Spannung zum abgelehnten „Planner-Betrag genügt“, siehe X3/F6).

**U6 · Gewerbesitz beim Erstkontakt?**
- Optionen: A) Sitz aus dem Siedlungsinhalt, nur wenn der Spieler ausdrücklich ein Gewerbe sucht und nur für Gewerbe, die die Siedlung im Inhalt führt · B) Händler entsteht nur durch Erzählung und Extractor.
- **Empfehlung A.** Grund: Nur so geht L14 im ersten Zug. Spannung: Nach W9 bzw. Kanon L134/138/309 erzeugt die Siedlung keine NSC, Waren oder Preise; der Sitz erzeugt keinen NSC, aber ein Fenster.
- ENT: W9, ENT-400.

**U7 · Zustimmung = Zeilen-ID + Menge, mit Blindgrenze?**
- Optionen: A) ja, Grenze ≈ 5 Gold bzw. ≈ 10 % der Börse · B) jede Zustimmung nur per Klick.
- **Empfehlung A.** Grund: Einfacher Kauf ohne Zusatzzug; ungesehene teure Preise nur als Quote.
- ENT: ENT-425, ENT-354/360/361, A3/A9/A11.

**U8 · Kurzmodus (Quittung ohne Extractor)?**
- Optionen: A) volle Erzählung als Vorgabe, Kurzmodus später als Spieleroption · B) Kurzmodus als Vorgabe (V5).
- **Empfehlung A.** Grund: ENT-481 und Kanon L354 („Handel bleibt erzählter Zug“); X8 liefert die Datenlage.
- ENT: ENT-481, L354.

**U9 · `owner` sofort ungegatet einführen?** **Ja.** Grund: 8 Zeilen, 5.017/5.017 grün [M]; behebt B03/L71 unabhängig vom Rest. ENT: keine direkt; V7 (keine Migration nötig).

**U10 · Ruleset 3 mit Harness-Pin?** **Harness auf RS2 pinnen, neue Suiten für RS3, `campaignSupport` erweitern.** Grund: 202 Testdateien erben das Start-Ruleset (J3 [M]). ENT: ENT-415, V7/V9.

**U11 · Dienstwirkungen?** **Fährticket ja** (an `go` gekoppelt), Mahlzeit `well_fed` später. Grund: Heute hat die Mahlzeit keine Wirkung, und die Fähre ist nicht an `go` gekoppelt [C R8]. ENT: A14, ENT-481 §5.

**U12 · ENT-438 `stock: ample` für Alltagsware bestätigen?** **Ja.** Grund: Heute ist der Bestand gleich der erzählten Losgröße [C R8 §4]. ENT: ENT-438.

---

## 6 · EXPERIMENTPLAN (eigener Zweig ab A0 `8a840f39`)

**Rahmen:**
- Klon statt Worktree. `git worktree add` würde in `.300 (8a840f39):.git` schreiben, das ist verboten. Befehle:
  ```
  git clone .300 (8a840f39) $SCRATCH/exp/a0
  git -C $SCRATCH/exp/a0 checkout -b experiment/handel-zielarchitektur 8a840f39
  ```
- Kein Modell- und kein Netzaufruf. Alle Modellausgaben sind geskriptet.
- Historische Tests bleiben unverändert. Einzige Produktänderung ist der Stufe-0-Patch `owner`/`goods` (`probe_V2/v2_probe.patch`).
- Korpusdaten werden nur gelesen, über `AVERETH_CORPUS`:
  - Standard: `main:testrun_10b/openrouter-20261216-ui-naturtest`;
  - T88 aus `…/user-20261213-083903-288/snapshot_03/originals/chat.jsonl`.
  - Fehlt der Pfad, werden die Tests übersprungen.
- Zeitbudget, ein Agententag ≈ 8 h: Aufbau und Basis 0,5 h · Module 3 h · Gegentests 2,5 h · Messungen 1 h · Gegenexperimente 1 h.

- **Nicht Ziel:** Modelltreue (Planner-Zuordnung ≥ 95 %, Preistreue Erzähler ≥ 90 %, Gewerbeklassifikation). Das bleibt der bezahlte Folgelauf X-live (ENT-416). Hier wird nur geprüft, ob die Engine bei *jeder* Fehlausgabe sicher scheitert.

### 6.a Prototypmodule `avereth-engine/src/v5x/`

Die Module werden nicht in die Runtime verdrahtet.

| Modul | API | Aufgabe |
|---|---|---|
| `market.js` | `tradeOf(state, who)`, `seatsAt(state, content, place)`, `windowOf(state, content, seller, day)`, `buyWindowOf(state, content, buyer, day)`, `quoteBook(state, content, {at, day})`, `priceOrigin(line)` | Fenster als reine Projektion, deterministische IDs, `stock:'ample'` |
| `haggle.js` | `haggle({seed, seller, sku, day, list, bid, room})` → `{result:'accept'\|'counter'\|'refuse', gold}` | reine Funktion |
| `consent.js` | `resolveTradeCommand(book, cmd, {purse, seen, playerText?, literalGuard?})` → `{action:'book'\|'quote'\|'clarify'\|'refuse', lines, reason}` | ID/SKU/Label exakt, Blindgrenze, optional `moneyLiteral`-Wächter |
| `settle.js` | `settleBasket(state, content, basket)` → `{events, results}`; `payDirect(state, p)`; `applyAnswer(state, proposalId, status)` | nutzt A0-`bookPurchase`/`bookSale` auf `structuredClone`; schreibt Kopf |
| `owner.js` | `ownerOf(state, objId)`, `takeGuard(state, cmd)` | Portierung des V2-Patch; `take` fremder Sache → Quote |
| `capture.js` | `captureNarratorOffer(state, delta, prose)` | einmal, Literalprüfung, nie über Fensterzeile, Asymmetrie |
| `narrator_block.js` | `tradeHereNow(book, seller)`, `bookedBlock(results)` | Stückpreise, BOOKED/NOT BOOKED, Feilschergebnis |
| `invariants.js` | `headCovers(record)`, `noProseBooking(trace)` | Kopf = Posten; keine Buchung aus Prosa |
| `pipeline.js` | `v5xTurn(state, content, {playerText, plannerOut, narratorOut, extractorOut})` → `{state, events, calls, blocks, outcome}` | ein Spielerzug mit geskripteten Rollen |
| `content/v5x_market.json` | – | DEMO-Preise aus `probe_V1/v1_catalog.json`, als „nicht freigegeben“ markiert |

### 6.b Gegentests `tests/v5x/`

Jeder Test hat zwei Arme:
- **A0-Arm:** Replay per `foldChat` bzw. `prepareGenerationAsync` mit Stub-`llm`, oder `tests/v4/patch8_lib.js` mit `g.reply(prose, {deltas})`.
- **Prototyp-Arm:** `v5xTurn` mit denselben geskripteten Ausgaben.

Jeder Arm läuft in einer *guten* und mindestens einer *fehlerhaften* Fassung (Fehlerkatalog F).

**Fehlerkatalog günstiger Modelle:**

| ID | Rolle | Fehler |
|---|---|---|
| F1 | Erzähler | nennt einen abweichenden Preis („8 gold“, „37“) |
| F2 | Erzähler | rechnet in Kupfer oder Silber |
| F3 | Erzähler | bietet verkaufte Ware als „deine“ an |
| F4 | Planner | nennt den Namen statt der ID („Heiltrank“, „River Blade“) |
| F5 | Planner | setzt nur `go`/`rest` statt Kauf |
| F6 | Planner | lässt `bid_gold` weg |
| F7 | Extractor | vergisst `person.trade` |
| F8 | Extractor | ordnet eine Antwort dem falschen Vorschlag zu |
| F9 | Extractor | meldet Gold- oder Objekt-Deltas für bereits gebuchte Ware (Doppelbuchung) |
| F10 | Erzähler | erfindet eine Feilschzahl („na gut, 25“) |

**Ergebnisklassen je Lauf:** K = korrekt gebucht · N = korrekt nicht gebucht, sichtbar · D = stille Divergenz (Prosa ≠ Buch, ohne Fehlbuchung) · P = Fehlbuchung (Gold oder Besitz weicht von Zustimmung bzw. Fenster ab).

| Datei | Fall, Quelle | A0 erwartet (Reproduktion) | Prototyp Erfolg | Fehlfassungen |
|---|---|---|---|---|
| `b07.test.js` | Ivo I331–I348, `foldChat(chat,215/219)` | Abgabe abgelehnt, „rations 0/3“ (P) | 3/3, +45 Gold (325 → 370) | F1 (Label „sealed“), F9 |
| `l14.test.js` | Linn idx 7/8 | „8 gold“ → CLARIFY; Annahme → NOT BOUGHT, 30 Gold fehlen | Sitzfenster im ersten Zug; Kauf zum Fensterpreis | F1 (8), F4 („River Blade“) → CLARIFY |
| `t88_l61.test.js` | User30 `foldChat(c,191)`, Hart, 558 Gold; Linn L59/L61 | T88: erzählte 37/39/42 bleiben `overreach`; L61: 7 statt 4 gebucht | Ankaufsfenster bucht den Fensterpreis; Teilverkauf über `units` exakt | F1 (37), F10 |
| `b03_l71.test.js` | Linn L68/L71, `exp_b03_retake` | Retake ohne Zahlung (P, 2/2 reproduziert) | `owner` bleibt beim Käufer; `take` → Quote | F3, Extractor-Move an PC |
| `i52.test.js` | Ivo idx 31, Volker | Karte abgebrochen, Gold 60, Kupferforderung | a) Lehrerfenster: Wurf → Buchung oder Quote; b) `propose` + `accepted` → 59 | F2 → N; F8 → N |
| `l77.test.js` | Linn idx 39 | Abendessen erzählt, Gold 67, nur `overreach` (D) | gute Fassung: Mahlzeit gebucht in 1 Zug | F5 → N (sichtbar NOT BOOKED), nie P |
| `i265.test.js` | Ivo, Auszahlung 145, Anteil 72 an Lisbet | Erfolg | identisches Gold; `headCovers` wahr | F9 |
| `s1.test.js` | Alchemistenfixture (`counter_fixture.js`) | WANTS bei Namen (P1c) | ID → Buchung, 3 Aufrufe | F4 → CLARIFY, F1 |
| `s5.test.js` | 48-Gold-Ware, Gebot 30 | Erzählerzahl entscheidet | Wurf deterministisch; 100 Swipes, ein Ergebnis | F6 (mit/ohne Literalwächter), F10 |
| `s10.test.js` | Krämerfixture: Felle, Seil, Zimmer | kein atomarer Mehrfachkauf im Freitext | Seil gebucht, sonst fester Grund je Zeile, 1 Zug | F4 bei einer Zeile |
| `s11.test.js` | Quote, dann `go`, dann Rückkehr | Sperre schließt beim Gehen, Neupreis offen | Quote verfällt; gleicher Preis am selben Tag | Planner bucht alte Quote nach dem Gehen → N |
| `s15.test.js` | Kauf, 3 Swipes, Regenerate, Edit (Menge 1 → 2) | Theke stabil (V1 P5) | tx [1] → [1] → [2]; Kauf auf weggeswipte Erzählerzeile → Grund | F9 nach Swipe |

### 6.c Messungen (`tools/v5x/`, Ausgabe `out/v5x_metrics.json`)

1. **Prompt-Tokens je Rolle** (`prompt_measure.mjs`, Vorgehen von `r3_static.mjs`):
   - Heute werden `plannerSystem`/`extractorSystem` und der Erzählervertrag gerendert, mit bedingten Blöcken für 5 Züge (S1, S3, S6, S10, Reisezug ohne Handel).
   - Prototyp: dieselben Builder ohne die Teile aus §4.2, plus Ausgaben von `narrator_block.js` und OFFERS-Rendering.
   - Maß: Zeichen/4. Das ist subtraktiv geschätzt; die echten Prompts werden nicht umgeschrieben.
2. **Modellaufrufe je Szenario:** aus dem Stub-Zähler nach `req.purpose`, dazu Spielerzüge und Klicks bis zur Buchung, A0 gegen Prototyp.
3. **Codezeilen** (`loc.mjs` + `spans.mjs`):
   - Nicht-Leer- und Nicht-Kommentarzeilen in `src/v5x`.
   - Gemessene Spannen der A0-Funktionen, die der Prototyp ersetzt. Das prüft die Rückbaukarte (Soll 1.700–2.400).
4. **Laufzeit der Buchung** (`bench.mjs`): 1.000 Iterationen `quoteBook` + `resolveTradeCommand` + `settleBasket` auf dem T88-Zustand. Median, p95; A0-`bookPurchase` als Referenz.
5. **Wortmuster** (`rx.mjs`, acorn):
   - Regex-Literale und `RegExp()` in `src/v5x`.
   - Rest in den Handelsmodulen nach Abzug der ersetzten Spannen. Basis: 169 + 33 in Handelsmodulen, ≈ 245 gesamt [M].
6. **Sonderlogik:** Zahl der Verzweigungen nach Handelsart in `consent.js`/`settle.js`. Soll ≤ 8 Orte gemäß §2.4.

### 6.d Erfolgs- und Stoppkriterien

Die Kriterien gelten vor der Implementierung als festgelegt. Nachträgliche Änderung nur mit Vermerk.

| Exp. | Behauptung | Erfolg | Stopp bzw. falsifiziert → Folge |
|---|---|---|---|
| X0 Basis | Stufe 0 ist harmlos | `npm test` 5.017/5.017 mit `owner`-Patch und vorhandenem `src/v5x` | jeder neue Fehler → `owner` nur unter RS3 (U9 zurückziehen) |
| X1 Originalfälle | Zielarchitektur löst B07, L14, T88/L61, B03/L71, I52, L77 und erhält I265 | gute Fassung: alle K bzw. wie in der Tabelle; A0-Arm reproduziert das historische Verhalten | ein Fall nur mit Prosa-Regex lösbar → Behauptung „ein Grundmechanismus“ falsch, Entwurf überarbeiten |
| X2 Szenarien | S1/S5/S10/S11/S15 in je einem Spielerzug | ≤ 3 Aufrufe, 0 Bestätigungszüge bei gesehenem Preis bzw. unter der Blindgrenze; S15 ohne Doppelbuchung | Doppelbuchung oder Zusatzzug in S1/S10 → U7 neu fassen |
| X3 Fehlerkatalog | Modellfehler führen höchstens zu N oder D | **0 P** über alle Fälle × F1–F10; D im Prototyp ≤ D in A0 | ein P → Abbruch der Variante, bis die Ursache im Grundmechanismus behoben ist. F6 ohne Wächter P, mit Wächter N → Wächter wird Pflicht (§2.4) |
| X4 Tokens | Prompts werden kleiner | Extractor ≥ −700 Tok statisch; Planner ≥ −500; Erzähler-Handelsblock ≤ +250; Nicht-Handelszüge je Rolle ≤ +50 | eine Rolle > +300 in Nicht-Handelszügen → Abbruch der Kostenbehauptung; Entscheidung dann nur über Zuverlässigkeit |
| X5 Aufrufe | keine Zusatzaufrufe | Prototyp ≤ A0 in jedem Szenario | mehr Aufrufe als A0 in einem Pflichtszenario → Ursache dokumentieren, U5/U7 prüfen |
| X6 Code/Regex | einfacher | `src/v5x` ≤ 900 Zeilen; 0 Regex auf Prosa in Buchungsentscheidungen; ersetzte Spannen ≥ 1.500 | Prototyp > 1.300 Zeilen oder ersetzte Spannen < 1.000 → „einfacher“ nicht belegt |
| X7 Laufzeit | schnell | Median ≤ 5 ms, p95 ≤ 20 ms | Median > 20 ms → Projektion cachen, Experiment wiederholen |

**Gesamtregel:**
- X0–X3 bestanden → Empfehlung U1-A hält.
- X4–X7 allein gescheitert → Architektur bleibt empfohlen, aber ohne Kostenargument.
- Ein P in X3 → keine Freigabe.

### 6.e Gegenexperimente zweitbeste Variante (V5) und Juryerster J1 (V2)

V5 ist zweitbeste nach Punktsumme (131) bei Borda-Gleichstand mit V2.

**X8 · V5-Kernpunkt Kurzmodus ohne Extractor und „Erzähler bepreist nichts“:**
- **X8a** (`v5x_shortmode.mjs`): offline über Batch b16–b19 und II-B.
  - Für jeden Zug, der nur Handel enthält (laut Planner-Plan), werden die aufgezeichneten Extractor-Events in Handel und Nicht-Handel geteilt. Nicht-Handel sind Quest, Beziehung, Ort, neuer NSC, erzähltes Objekt.
  - Erfolg für V5: ≤ 3 % der Handelszüge tragen Nicht-Handelsfakten → Kurzmodus wird als Option (U8) unbedenklich.
  - Stopp: > 10 % → Kurzmodus verworfen, V1-Vorgabe bestätigt.
- **X8b** (`v5x_coverage.mjs`): Anteil der erzählten Handelsangebote, der auf eine Zeile des DEMO-Katalogs fällt.
  - Korpus: 126 `offer.created` im Batch und die II-B-Angebote.
  - Liegen > 25 % außerhalb, ist V5s „keine Erzählerpreise“ für ENT-481 nicht tragbar. Der Erfassungsweg der Synthese ist dann Pflicht.
  - Liegen < 10 % außerhalb, ist er nur Randfall.
  - Rudd 3/8 [M J2] ist der Ausgangswert.
- **X8c:** Simulation des Feilschgefühls, Wurf je Tag gegen Wurf je Nachricht, auf den Feilschzügen des Korpus. Gezählt werden wiederholte Gebote auf dieselbe Ware am selben Tag.
  - Ist der Anteil > 20 %, bekommt U4 die Option „zweiter Wurf mit Malus“.

**X9 · V2-Kernpunkt Zuordnung von NSC-Antworten:**
- Methode: Annotation der NSC-Antwortsätze gegen offene Vorschläge bzw. Verträge in T88 M192–M198, L59/L61, I52 und User32 M64–M68.
- Gemessen wird, ob ein geskripteter Extractor mit einem offenen Vorschlag je Gegenpartei die Antwort eindeutig zuordnen kann.
- Erfolg: ≥ 90 % eindeutig → Buchung nach `accepted` (§2.2) bleibt.
- Stopp: < 90 % → die strikte V2-Rückfallregel gilt. Jede NSC-Antwort wird ein Vorschlag, dem der Spieler zustimmt, also ein Zusatzzug.

**Kopf = Posten (V2 E1):** wird in X1 über `headCovers` auf allen Fällen und auf den 69 Batch-Transaktionen mitgeprüft. Jeder Verstoß ist ein Befund gegen die Synthese, nicht gegen V2.

### 6.f Ablage

- Ergebnisse gehen in `out/v5x_metrics.json` und in eine Ergebniszeile je Experiment im Zweig.
- Kein Push und keine Änderung in `.300 (8a840f39)`. Eine Übernahme entscheidet der Nutzer nach U1.
