# V1 · Engine-Angebot zuerst (Schaufenster vor der Erzählung, Erzählung bleibt voll)

Stand 16.12.2026. Produkt A0 = `.300 (8a840f39)` (8a840f39, 4.3.0-c.6.6.300), nur gelesen. Pfade relativ zu `avereth-engine/`.
Kennzeichnung: **[C]** selbst im Code geprüft oder per Offline-Probe ausgeführt · **[N]** aus den Notizen R1–R8 · **[E]** Einschätzung.
Proben (ohne Modell, ohne Netz, Planner als Stub, Code aus einem losgelösten Worktree auf 8a840f39) liegen unter
`[Notizen]/design/probe_V1/` (`p1`…`p6`, `cov.mjs`, Ausgaben `out_*.txt`, Demo-Katalog
`v1_catalog.json`, Prototyp `v1_window.mjs`). In beiden Repos ist `git status` leer.

---

## 0. Kernidee und Spielgefühl

1. Jeder Händler hat ein **typisiertes Gewerbe** (`entity.trade`, Schlüssel aus `rules.settlements.trades` plus wenige Zusatzschlüssel); aus Gewerbe × Siedlung × Rang × Region erzeugt die Engine **vor der Erzählung** ein Schaufenster: Zeilen mit SKU, Menge, Stückpreis und Qualität, dazu ein Ankaufsfenster für Alarics Sachen.
2. Das Fenster ist ein gewöhnliches `offer.created` mit deterministischer ID `offer.window.<Verkäufer>.<Ort>.<Tag>` im Spielerrecord. Planner-Katalog (OFFERS), Erzählerblock (TRADE HERE NOW), Tresen und Buchung lesen **dieselben Zeilen**.
3. Der Erzähler spricht Fenster und Buchung in der Stimme des Händlers aus, mit Atmosphäre, Rat, Gerüchten und Feilschdialog. Er erfindet aber **weder Standardware noch Preis**. Der Extraktor meldet keine `offer`/`bid`-Zeilen und keine Preise mehr.
4. Kauf, Verkauf, Dienste und Feilschen wählen per Freitext oder UI Fensterzeilen mit Stückzahl; gebucht wird vor der Erzählung über die vorhandenen Grenzen `bookPurchase`/`bookSale`.
   - **Feilschen** ist ein Engine-Wurf gegen das Preisband des Händlers.
   - **Unikate und Anfertigungen** sind Engine-Profile mit Preisformel.
5. Was nicht im Fenster steht, ist hier nicht zu kaufen. Der Erzähler darf das ausspielen („führe ich nicht – frag beim Kartografen“), aber keine Ersatzware mit eigenem Preis anbieten.

**Bild für den Spieler** (Freitext; die Bühne zeigt dasselbe Fenster als Tresen):
```
Spieler:  Ich gehe zu Mirelle, der Alchemistin.            [HUD: Heiltrank 24 · Manatrank 20 · Tonikum 15 · Verband 1]
Mirelle:  „Heiltränke vierundzwanzig das Stück, Mana zwanzig. Für die Straße das Tonikum, fünfzehn.“
Spieler:  Ich nehme einen Heiltrank.                         [gebucht vor der Erzählung: −24 Gold, 1 Heiltrank]
Mirelle:  Sie wickelt die Phiole in Wachstuch. „Vierundzwanzig, danke. Vor dem Trinken schütteln.“
Spieler:  Für zwanzig nehme ich noch einen.                  [Engine-Feilschen: Untergrenze 22, Gegenangebot 22]
Mirelle:  „Zweiundzwanzig. Weil du freundlich fragst – und nur heute.“
Spieler:  Abgemacht.                                         [gebucht: −22 Gold]
```

---

## 1. Wer entscheidet was? (Übergabetabelle)

Fett steht, wer entscheidet. „–“ heißt: keine Rolle. „Folgezug/Revision“ bezeichnet, was ein Swipe/Regenerate oder ein Edit ändert.

| Gegenstand | Spieler (Freitext/UI) | Planner | Engine vor Erzählung | Narrator | Extractor | Fold / HUD | Folgezug / Revision |
|---|---|---|---|---|---|---|---|
| Angebot/Sortiment | betritt Laden, fragt | setzt `trade` am `go`/`search` aus der MARKET-Zeile | **Fenster aus Gewerbe × Siedlung × Rang** (`openWindows`, auch nach Bewegung im Zug) | spricht es aus, erfindet keine Standardware | meldet nur `person.trade` (Enum) für neue Händler | `offer.created` gefoldet; HUD-Tresen liest es | Spielerrecord: Swipe ändert nichts, Edit rechnet neu |
| Preis | nennt ggf. Grenze/Gebot | überträgt `max_gold`/`bid_gold` aus seinen Worten | **SKU-Preis bzw. Profilpreis; Feilschwurf** | spricht exakte Goldsumme | – | Zeile trägt `price_gold` | Feilschergebnis gilt bis Tagesende |
| Warenidentität | wählt Zeile / benennt Ware | **wählt `line_id`/SKU aus dem Katalog** | prüft Zeile; Objekt erhält kanonischen Namen + `sku`/`goods` | darf beschreiben, nicht umbenennen | – | Objekt mit `sku` | stabil (ID statt Name) |
| Menge | „drei“, Mengenwahl | `rows:[{line,units}]` | **prüft Los/Bestand** (`purchaseQuantityLimit`) | – | – | `line.sold` | – |
| Zustimmung | eigene Kauf-/Verkaufsworte oder Klick | übersetzt in typisierten Befehl | **eindeutig → buchen**; Preisgrenze bindet (ENT-361); sonst CLARIFY mit Fensterliste | – | – | – | Edit hebt Zustimmung und Buchung auf |
| Buchung | – | – | **`bookPurchase`/`bookSale` vor der Erzählung** | erzählt Gebuchtes | – (`overreach` bleibt Hinweis) | `transaction.completed`, `coin.changed` | Regenerate bucht nie doppelt (Probe P5) |
| Lieferung/Leistung | „ich schlafe“, „abholen“ | eigener Befehl (`rest`, `collect`) | **`service.granted`; Leistung getrennt** (A14) | erzählt Übergabe | – | `lodging`, `services` | wie heute |
| Eigentum danach | – | – | **`owner` am Objekt** bei jeder Übergabe | erzählt frei, auch Umlegen | `object_moved` erlaubt, ändert `owner` nicht | Tresen zeigt Rückkauf als Fensterzeile | TAKE fremden Eigentums = Kauf oder Ablehnung |

**Kern [E]:** Die drei Preisautoritäten (R8 §4.8) werden zu einer. Die drei Buchungszeitpunkte (R3 D2) werden zu einem, nämlich vor der Erzählung. Die Namensidentität (R8 §4.1) wird zu ID plus SKU.

---

## 2. Datenmodell

**Neue typisierte Felder (alle im vorhandenen Event-Log, keine zweite Zustandsbank):**
- `entity.trade`: Enum `smith|apothecary|general|monster_parts|leather|arcane|inn|stables|market` aus `content/rules.json:465ff` `settlements.trades` [C], dazu `trainer|healer|guild_exchange|ferry|curio`. Optional `trade_rank` (F/E…) und `haggle_room`.
  - Gesetzt wird das Feld einmal: entweder durch die Engine, wenn sie auf ein typisiertes `go{trade}`/`search{trade}` einen Händler der Siedlung etabliert (Ort `kind:'shop'`, Tag `trade:<key>`), oder durch ein Enum-Feld `trade` der Extraktor-`person`-Zeile (heute nur `role` als Freitext, `content/deltas.json` `person` [C]).
  - Es ersetzt die drei Wortlisten-Erkennungen: `counter.js:19-67` `ROLE_TRADES`/`shopKind`, `counter.js:161-168` `SHOP_NAME`/`venueOf`, `items.js:650` Ortsregex in `openEquipmentStock` [C], `settlement.js:157-182` `GEAR_WORDS`/`gearTradeTurn` [C].
- **Fensterangebot** = `offer.created {id:'offer.window.<seller>.<at>.<day>', seller, at, status:'open', canon:false, stock:'window', terms:'firm', lines[]}`.
  - Zeile: `{id:<sku-key>, sku, what:<kanonischer Name>, kind:'goods'|'service', service?, quality?, profile?, goods?, unit_gold, qty, price_gold, unbounded?}`.
  - Das Muster existiert schon: `items.js:647-668` `openEquipmentStock` mit Tages-ID („consumed stock stays consumed for this day, including replay“) [C]. V1 zieht es vor die Planung und verallgemeinert es.
- **Ankaufsfenster** = `offer.created {…, bid:true, lines:[{object, qty, price_gold}]}`. Die Regel 75 % für Material (gerundet), 50 % sonst (abgerundet), mindestens 1, stammt unverändert aus `counter.js:114-133` [C].
- **Feilschen:** kein neuer Eventtyp. Ein angenommenes Gebot wird sofort gebucht. Ein Gegenangebot ist `offer.closed {lines:[l], status:'repriced'}` plus ein einzeiliges `offer.created offer.window.<…>.h<turn>` mit `until_day`, also der vorhandene ENT-429-Weg (`domain.js:271-283`; Status `repriced` in `validate.js:26`, `world.js:5469`) [C].
- **Objekt:** `object.created` aus Fensterzeilen trägt zusätzlich `sku` und `goods` (+3 Zeilen in `trade.js:911ff`). Neues Feld `owner`: Es wird bei jeder Übergabe an eine Person gesetzt; eine Bewegung an einen Ort lässt es unverändert. Heute gibt es kein Eigentümerfeld (`domain.js:199-245`) [C][N R8 §1.6].
- **Inhalt `content/market.json`:**
  - `trades{key:{sells:[sku], buys:[class], room}}`.
  - `skus{key:{name, kind, base/quality | template | gold, unit, lot|unbounded, goods}}`.
  - `size_factor`, später `region_factor`.
  - Ausrüstung und Tränke nutzen vorhandene Preise (`gearRetailPrice` `items.js:423-435`; Heiltrank 24, Mana 20, Tonikum 15 laut `gear.json instances.value._restore_note`) [C].
  - **Neu und offen** sind Preise für Grundwaren (Ration, Seil, Fackel …) und Dienste (Mahlzeit, Zimmer, Bad, Lektion, Überfahrt). Heute gibt es dafür keine Tabelle (`rules.json items.goods` kennt nur `provisions`) [C][N R1 §2.1].

**Was entfällt:**
- Extraktor-Deltas `offer` und `bid` samt `offer_line`, `bid_line`, `pricing`, `phase`, `said` (`extract.js:62-78, 149-159`) [C].
- `appearance` als Zweitname.
- Wortgleichheit `sameArticle`/`sameWant`/`displayedWare`.
- Nachbuchungen nach der Erzählung (`world.js:5183, 5507, 5760, 5909`) [N R3].
- GEAR MARKET für alle Rollen (`context.js:1282-1290`, `catalog.js:600`) [C].
- PRICES-Vertrag (`context.js:1232`) [C].
- Projektion `counterQuotes` als zweite Angebotsquelle (`counter.js:170-223`) [C]. Der Tresen liest danach `s.offers`.

**Revisionsfestigkeit (ENT-470):**
- Fenster, Feilschergebnis und Buchung entstehen in `playerTurn` und liegen im Record der Spielernachricht. `prepareGeneration` verwendet diesen Record bei gleichem `input_hash` wieder (`host.js:301-313`) [C].
- **Probe P5** [C], Ausgabe `out_p5_revision.txt`:
  - Das Fenster ist über zwei Folds identisch, einer davon über JSON.
  - Regenerate erzeugt keinen neuen Planner-Aufruf und keine Doppelbuchung (tx `[24]`).
  - Save/Reload ergibt denselben Zustand.
  - Ein Edit der Spielernachricht („zwei Heiltränke“) rechnet neu (tx `[48]`, Gold 380→332) und verwirft die alte Buchung.
- Händler, die erst eine Erzählung einführt, bekommen `trade` im Antwortrecord und damit pro Swipe. Ihr Fenster öffnet sich deterministisch zu Beginn des nächsten Spielerzugs.

---

## 3. Ein Basismechanismus? Zuordnung der Forschungsbereiche

**Basismechanismus W = Fensterzeile + typisierte Auswahl (`rows`) + eine Buchungsgrenze vor der Erzählung.**
Dazu kommen **H** = Engine-Feilschen auf einer Fensterzeile, **T** = Übergabe/Transfer (`give`, `pay`), **Q** = Gildenweg (unverändert).

| Bereich | Mechanismus | Bemerkung |
|---|---|---|
| Kauf, Verkauf, Mengen, Angebote, Preise, Qualitätsstufen | W | Qualität ist Teil der SKU; Teilmengen über `units` statt Wortleser `bidPart` |
| Feilschen | H | ein Versuch je Zeile und Tag; Gegenangebot ist neue Fensterzeile |
| Dienste, Unterkunft, Mahlzeiten | W | `svc:*`-SKUs; `service.granted`, Unterkunft 24 h (`domain.js:311, 590`) bleiben |
| Reisen (Fähre, Führer) | W für den Preis, **Sonderlogik** für die Kopplung | Zahlung ≠ Ankunft (A14); Kopplung bleibt offene Frage [N R8 §4.5] |
| Questlohn, Warenübergabe bei Abgabe | Q | SUPPLY zählt über kanonische SKU bzw. `goods` (Probe P4) |
| Geschenke, freie Zahlungen | T | PC→NPC: Gegenstand sofort; Gold direkt nur mit Nutzerentscheidung N6. NPC→PC bleibt `giftFree` |
| Kombinationen | W/T in `commandSequence` | jede Buchung für sich, wie heute (R2 §2) |
| Abbruch | – | Fenster bleibt offen; es entsteht keine `purchase`-Entscheidung und damit keine Tresensperre (`counter.js:69-74`) |

**Echte Sonderlogik bleibt:**
- Quest-Abgabe mit Anteilen (`guild.js`, `party_rewards.js`).
- Lebenszyklus von Behandlung und Unterricht.
- Unterkunft.
- NPC→PC-Geschenke mit Prosabeleg.
- Zwang, Beute, Kapitulation, Begleiterbörsen.
- Anfertigung (Lieferzeit).
- Fähren- und Führerkopplung.

---

## 4. Pflichtszenarien

Aufrufe als P/N/X = Planner/Narrator/Extractor, im Normalfall. Die Maxima ergeben sich aus den Wiederholungen (≤ 7), handelsspezifische Reparaturen entfallen. „UI“ meint den Bühnentresen.

**S1 Heiltrank per Freitext beim Alchemisten.**
- Ablauf: Das Fenster stand schon beim Betreten. Der Planner wählt `offer.accept {line:'healing_potion', units:1}`, die Engine bucht 24 Gold, der Erzähler erzählt.
- Aufrufe: **3** (UI: 0). Heute: WANTS, dann ≥ 6 Aufrufe und ≥ 4 Nachrichten [N R4 §2.1].
- Probe P1 [C]: Mit Zeilen-ID bucht der Code von A0 unverändert 24 Gold (`calls ["plan"]`, 380→356). `buy {what:'Healing Potion'}` bucht ebenfalls.
- **Risiko:** `buy {what:'Heiltrank'}` ergibt „WANTS — Heiltrank; no price is known“, obwohl das Fenster offen ist (P1 c). V1 braucht deshalb die Zeilen-ID bzw. SKU vom Planner und ersetzt WANTS durch CLARIFY mit Fensterliste.

**S2 Drei Rationen für SUPPLY.**
- Ablauf: Fensterzeile `travel_rations`, `units:3`, Buchung 3 Gold; das Objekt heißt kanonisch „travel rations“.
- Aufrufe: 3 (UI: 0).
- Probe P4 [C] auf Ivo vor I334:
  - Kauf gebucht (tx `[3]`), Objekt `obj.t213.travel_rations`, `use:food`.
  - Der **Originalvertrag ohne `goods`** ist erfüllt: `goalState` ready, `deskTakes` true, `headOf` „ration“ = „ration“.
  - Heute 0/3 (B07) [N R5 E01]. B07 verschwindet also ohne Migration und ohne die Regex-Warenklasse.
- Risiko: Vielfalt der Prosa („hardtack, salt pork“) wird zu einer SKU.

**S3 Monsterteile und Beutewaffen verkaufen.**
- Ablauf: Das Ankaufsfenster existiert ab Anwesenheit des Käufers. „Ich verkaufe die Pelze“ wird zu `rows` und wird sofort gebucht, ohne Anfragezug.
- Probe P3 [C]:
  - T88: Das Fenster zeigt 123 Gold (Erzählung im Original 37/39/42); der Erzählerblock zeigt „BID FOR HIS THINGS“; „Deal.“ bucht 123 Gold (558→681).
  - L59: Clerk als `guild_exchange` zahlt 4 Gold für 2 Federn und die Kralle statt der erzählten 7 (P3b, `offer.accept` mit Zeilen).
- Aufrufe: **3** statt heute 2 + 3 bzw. 6 (UI: 0).
- Risiko P3b [C]: Zwei getrennte `sell`-Schritte buchen nur die ganze Kralle; die Teilmenge „2 von 3 Federn“ wird „WANTS TO SELL“. V1 braucht dafür `rows` mit `units` im Planner-Befehl statt `bidPart`-Wörtern.

**S4 Ausrüstungsladen mit erzählten Namen (L14).**
- Ablauf: „I walk up to the smith“. Der Planner setzt `go{trade:'smith'}`, die Engine etabliert den Schmied mit Fenster (Dolch 48/80/140, Messer 80 …) vor der Erzählung.
- Probe P2 [C]: TRADE HERE NOW enthält alle Zeilen mit Preis. „I take the hunting knife“ ergibt „NOT BOUGHT … 30 gold short“ (Linn hat 50 Gold). Der grobe Dolch für 48 wird gebucht (50→2).
- Prosa und Buch können nur noch auseinanderlaufen, wenn der Erzähler den Fensterpreis missachtet. Dann wird nichts zum Prosapreis gebucht.
- Aufrufe: 3 je Zug.
- Befund [C]: Die Engine-Preise machen sichtbar, dass Linn sich mit 50 Gold nur den groben Dolch leisten kann (Balancefrage ENT-110, Beobachtungspunkt 2).

**S5 Feilschen („Für 30 Gold nehme ich es“) und Gegenangebot.**
- Ablauf: Der Planner setzt `bid_gold:30`, die Engine wendet `haggle(list, 30, {room, regard, roll})` an. Der Wurf wird einmal je Spielernachricht gezogen und ist deshalb swipe-fest.
  - Liste ≤ 30: Buchung zum Listenpreis.
  - Gebot ≥ Untergrenze und Wurf trifft: Buchung zu 30.
  - Sonst: genau ein Gegenangebot `max(Untergrenze, Mittelwert)` als neue Fensterzeile; nichts gebucht, `max_gold` bindet (ENT-361).
- Beispiel: Liste 40, Spielraum 15 %, Gebot 30 ergibt Gegenangebot 35. Der Erzähler spielt „fünfunddreißig, mein letztes Wort“, „Gut, 35“ bucht.
- Aufrufe: 3 + 3.
- Probe P6 [C]: 39.360 Gitterfälle, 0 Verletzungen. Nie über Liste, nie über das eigene Gebot außer bei Liste ≤ Gebot, Gegenangebot nie unter der Untergrenze.
- Risiko: Feilschen wird Mechanik statt Gespräch (Kanon ENT-417 „Feilschen bleibt“). Ein Gegenangebot des Händlers **ohne** Spielergebot (Erzähler: „für dich 20“) ist wirkungslos.

**S6 Zimmer, Abendessen, danach schlafen (L77).**
- Ablauf: Das Gasthausfenster hat `meal` 2, `room_common` 3, `room_private` 8, `bath` 1 (Demo-Werte).
  - „Ich nehme ein Zimmer und esse zu Abend, dann schlafe ich“ wird zu `rows [room_common, meal]` plus `rest`. `roomFirst` sortiert die Rast hinter den Kauf (`commands.js:3279-3324`) [N R2].
  - L77 („I head to a busy inn for supper“) wird zu `go{trade:'inn'}` plus `buy{sku:'meal'}` und wird gebucht. Der Erzähler erzählt genau 2 Gold.
- Aufrufe: **3** (UI: 0 + Rast).
- Risiko: Setzt der Planner nur `go`, bleibt die erzählte Zahlung `overreach` wie heute.

**S7 Trinkgeld oder Auskunftslohn (I47/I52).**
- Ablauf: Volker ist `trainer`; sein Fenster zeigt „ward lesson · 5 Gold“.
  - Der Erzähler hat einen Goldpreis und keinen Anlass für Kupfer.
  - „One gold for this afternoon?“ ist ein Feilschgebot; das Gegenangebot ist 4 (P6).
  - Freies Trinkgeld „Ich gebe ihm 2 Gold“: Mit **N6** bucht `pay` direkt, wenn der Betrag wörtlich in seiner Nachricht steht und der Empfänger anwesend ist. Ohne N6 bleibt es bei Karte plus `#pay` wie heute.
- Aufrufe: 3 (+ 0 für `#pay`).
- Risiko: Wird Volker erst in dieser Antwort Lehrer, hat der Erzähler noch kein Fenster. Er darf dann keinen Preis nennen; tut er es doch, bleibt die Prosa ohne Buchung.

**S8 Questlohn mit Gruppenanteil und Warenübergabe (I265, B07).**
- Ablauf: unverändert Gildenweg (`guild.js:976-984`, `party_rewards.js`) [N]. `deskHandover` bündelt `give` und `turn_in` (AP-02).
- V1 ändert nur die SUPPLY-Zählung (SKU/`goods`, P4).
- Aufrufe: 0 (Gildenpanel) bzw. 3.
- Risiko: keins neu.

**S9 Geschenk an NPC.**
- Gegenstand: `give` sofort (heute schon).
- Gold: N6 wie bei S7.
- NPC→PC: `giftFree` mit Prosabeleg bleibt; V1 vereinfacht das nicht.
- Aufrufe: 3.

**S10 „Ich verkaufe die Felle, kaufe ein Seil und nehme ein Zimmer.“**
- Ablauf: Der Planner erzeugt `go{trade:monster_parts}` → `sell rows` → `go{trade:general}` → `buy rope` → `go{trade:inn}` → `buy room`. `openWindows` läuft nach jeder Bewegung. Jede Buchung steht für sich, der Erlös steht dem nächsten Kauf schon zur Verfügung (sofortiges `emit`, `commands.js:3383-3388`) [N R2].
- Aufrufe: **3**.
- Risiko: Sechs Schritte für ein günstiges Modell; PULSE und Zeit zwischen den Läden. Die UI braucht drei Tresenbesuche (je 0 Aufrufe).

**S11 „Zu teuer, ich gehe“ und spätere Rückkehr.**
- Ablauf: kein Befehl, nichts gebucht. Es gibt keine offene `purchase`-Entscheidung, also keine Tresensperre (heute `counter.js:69-74`) [C].
  - Rückkehr am selben Tag: dasselbe Fenster minus Verkauftes, ein erfeilschter Preis gilt weiter.
  - Am nächsten Tag: neues Fenster, Feilschen zurückgesetzt.
- Aufrufe: 3.
- Risiko: keins.

**S12 Verkaufte Ware liegt im Regal, Spieler nimmt sie (B03/L71).**
- Ablauf: Der Verkauf setzt `owner:clerk`. Der Extraktor darf das Umlegen ins Regal melden; `owner` bleibt dabei. Das Stück erscheint als Rückkaufzeile im Händlerfenster.
- Ein TAKE wird zum Kauf dieser Zeile oder zur Ablehnung „gehört dem Clerk“ statt zum freien Nehmen.
- Ersetzt `wareOnSale` mit Namensabgleich (`trade.js:539-557`, überspringt Gebote) [C].
- Aufrufe: 3.
- Risiko: Alte Objekte ohne `owner`. Pre-Beta neue Kampagne, also unkritisch.

**S13 Unikat beim Kartografen, Anfertigung beim Schmied.**
- Unikat:
  - Zug 1: Der Erzähler führt „eine seltsame Karte“ ein; Extraktor-`object` mit Halter Kartograf (vorhandenes Delta).
  - Zu Beginn von Zug 2: Die Engine setzt eine Fensterzeile `curio:<obj>` mit Preis = Seltenheitsstufe × Rangfaktor. Die Stufe kommt aus dem `trade_rank` des Händlers und einem deterministischen Wurf.
  - Der Erzähler nennt den Preis in Zug 2.
  - Aufrufe: 3 + 3 (+ 3 Kauf).
- Anfertigung: SKU `svc:commission` (Basis × Qualität, Preis = Liste × 1,25, Lieferzeit). Volle Zahlung bei Bestellung (Anzahlungen HANDEL-15 bleiben zurückgestellt). Es entsteht ein `service.granted {ready_minute, profile}`; `collect` beim Schmied nach Ablauf erzeugt das Objekt.
- Risiko: ein Zug Verzögerung bei jedem erzählten Unikat; die Seltenheitsformel kann beliebig wirken.

**S14 Tresen und Freitext abwechselnd.**
- Ablauf: dasselbe Angebot, dieselbe ID, dieselben Preise. HUD-`rows` und Planner-`rows` laufen in denselben `offer.accept`-Handler.
- Probe P1 a/b [C]: identische Events wie der HUD-Weg (vgl. `tests/v4/trade_hud_207.test.js:65-99`) [N R4].
- Der Tresen braucht `counterQuotes` nicht mehr.
- Aufrufe: 0 bzw. 3.
- Risiko: keins neu.

**S15 Swipe, Regenerate, Edit nach Buchung.**
- Ergebnis aus P5: Swipe/Regenerate ändern Fenster und Buchung nicht (2 Aufrufe N + X, kein Planner); Edit rechnet neu.
- Risiko: Ein Swipe, der einen erst erzählten Händler weglässt, lässt auch das Folgefenster weg. Das ist erwünscht.

**S16 Erweiterungen.**
- Alle als reine Inhaltserweiterung von `market.json`:
  - regionale Preise: `region_factor` je Realm/Region;
  - Rang E/D: `trade_rank` am Händler bzw. Ortstag; Preise über `gearRetailPrice` mit `market_factors`;
  - seltene Händler: Gewerbe `curio` mit Tageshash-Rotation;
  - Handwerksmaterial: SKU-Klasse `material` mit An- und Verkauf.
- Kein neuer Codepfad [E].
- Risiko: Der Katalog wächst zur Preisliste, die gepflegt werden muss.

---

## 5. Prompt- und Rollenänderungen

| Rolle | fliegt raus | kommt hinein | Netto (Schätzung) |
|---|---|---|---|
| Extractor (jeder Zug) | Deltas `offer` 897 + `bid` 1.128 Zeichen; FORMAT_RULES Handel (FR4 622, FR5 418, FR6 ≈ 400, FR7 333, FR8 182); Regeln #9 98, #26 350, Teile #5/#30; GEAR-MARKET-Katalog 1.147–1.823 Zeichen [C] | `person.trade`-Enum ≈ 150 Zeichen | **≈ −1.150 Tok statisch, −290 bis −450 Tok GEAR** [E] |
| Planner (jeder Textzug) | `price_evidence`/`agreed_gold`-Regeln, unbepreiste Käufe (WANTS), 8-trade, Fährmann-/Bett-Beispiele; heute T-Anteil 9.020 Zeichen [N R3] | MARKET-Zeile (Gewerbe und SKUs der Siedlung, ≈ 400–900 Zeichen), Regel „rows/units, bid_gold = Feilschen“ (≈ 300) | **≈ −700 bis −1.100 Tok** [E] |
| Narrator | GEAR MARKET 3.384 Zeichen, PRICES 513, Shop-Teil SELECTION LISTS [C][N R3] | Fenstervertrag ≈ 350 Zeichen („standard wares and prices only from the window; exact gold; invent none; say what is not stocked“); Fensterzeilen ≈ 300–900 Zeichen nur im Eröffnungszug und in Handelszügen | **≈ −700 Tok im Ausrüstungszug, +50 bis +200 Tok im Handelszug** [E] |

**Modellaufrufe je Szenariotyp** [E, aus den Probenpfaden]:

| Szenariotyp | V1 | heute [N R3/R4] |
|---|---|---|
| UI-Tresen (Kauf, Verkauf, Dienst) | 0 | 0 |
| Freitextkauf oder -verkauf (S1, S2, S3) | 3 | 3 (Angebot da) bis ≥ 6 (kein Angebot) |
| Feilschen | 3 + 3 | 3 + 3 + ggf. Repair |
| Dienst plus Rast (S6), Kombination (S10) | 3 | ≥ 3 + Folgezug |
| Freie Zahlung (S7) | 3 (N6) bzw. 3 + `#pay` | 3 + `#pay` |
| Erzähltes Unikat (S13) | 3 + 3 | 3 (Preis aus Prosa) |
| Regenerate | 2 | 2 |

---

## 6. Code: Wegfall, Bestand, Neues

**Entfällt** [N R1/R7/R8 für Spannen, E für Anteile]:

| Datei | Teil | Zeilen |
|---|---|---|
| `world.js` | `offerLines` 5218-5519 (302), `dealTerms` 5573-5604 (32), `bid` 5664-5770 (107), `saleCard`/`sale` 5854-5913 (60), `chosenSale`/`bidRefused`/`lotOnTable`/`namesGoods` (35), Vorab-Kauf nach Erzählung 5475-5518 (44), Teile Vorspann 645-684 | ≈ 600–680 |
| `finance_evidence.js` | Erzählerseite 85-146 und 369-539 (233); mit N6 Teile von `payArgument`/`playerPrice` | 233–400 |
| `trade.js` | E-Gruppe (≈ 90: `offerAdvice`, `displayedWare`/`shownFor`/`sameGear`, `tradeTermsWhy`, `saleOfferLines`, `rateUnits`, `bidAnchor`); `wareOnSale` 539-557; `selectionWhy`, `bidPart`, `purchaseLines` (Wortauswahl, ersetzt durch `rows`) | ≈ 220–300 |
| `counter.js` | `ROLE_TRADES`…`shopKind` 19-67, `venueOf`/`SHOP_NAME` 156-168, `replenish` 135-154, Spezialisten-/Regalzweige von `counterQuotes` | ≈ 130 von 246 |
| `items.js` | `openEquipmentStock` 647-668 (wandert), `gearMarketText` ≈ 259-282, `creativeGearProfile`, `gearOfferWhy`, `priceAudit`, `standardGearFields` | ≈ 100 |
| `settlement.js` | `GEAR_WORDS`, `gearTradeTurn`, `venueStep` 150-182 | ≈ 35 |
| `commands.js` | WANTS/Kaufentscheidung in `buy`, Anfrage-`sell`, `bidOfOffer`+SELLING-Umkehr, `employeeQuote`, `tradeTarget`, `consentTarget`, `questionCard` | ≈ 150–200 |
| übrige | `extract.js` Schema (≈ 30), `interpret.js` `amountErrors`/`financeHints` teilweise (30–60), `planner.js` `priceConflictNote`/845-871 (25–40), `context.js` GEAR/PRICES (≈ 20), `native_pay.js` Route `sale` (20–40) | ≈ 125–190 |
| **Summe** | | **≈ 1.600–2.100 Zeilen** (≈ 23–30 % der ≈ 7.000), dazu ≈ 6–8 k Zeichen Prompttext |

- R7s 2.700–3.400 Zeilen [N] erreicht V1 nicht, weil diese Teile bleiben:
  - Zustimmungslesung im Freitext (Planner),
  - `giftFree` (152),
  - `objectMove`,
  - Karten für unklare Zahlungen.
- **Bleibt:** `bookPurchase`/`bookSale`/`bidSale`/`linePrice`/`pickLines`/`pricePositions`, `localTradePanel`, `ordinaryOffer`, `resale` (wandern nach `market.js`), Gildenweg, `native_pay` (`free`/`receipt`/`registration`), Behandlung und Unterricht, `giftFree`, `coerce`, Beute.
- **Neu** [E]:
  - `src/v4/market.js` mit `openWindows`, `buyWindow`, `haggle`, Händleretablierung, `curio`, `commission`, `owner`-Prüfung: ≈ 300–400 Zeilen;
  - `content/market.json`: ≈ 150–250 Datenzeilen;
  - Planner-Befehl `rows/units/bid_gold/sku`, `go{trade}`: ≈ 80–120;
  - `owner`-Fold und TAKE-Regel: ≈ 30–40;
  - `person.trade` im Extraktor und in `world.js`: ≈ 30;
  - MARKET-Katalogzeile und Fensterdarstellung je Stück: ≈ 50.
  - **Summe ≈ 500–650 Code + Daten.**
- Prototyp für Fenster, Ankauf und Feilschen: 80 Zeilen (`v1_window.mjs`) [C].
- **Tests (keine großflächige Anpassung historischer Tests):**
  - V1 läuft hinter `ruleset 3` für neue Kampagnen, so wie `rulesetOf(s) >= 2` heute überall gattet [C].
  - Die Altpfade und ihre ≈ 1.000 Stufe-K-Tests [N R7 §3] bleiben bis zum gezielten Rückbau nach Abnahme (ENT-415) unverändert grün.
  - Neu sind ≈ 25–40 V1-Tests (Fenster, Feilschen, `owner`, Revision, SUPPLY).
  - Die Einsparung wird erst mit dem Rückbau real. Bis dahin wächst der Code um den Neuteil (ehrliche Übergangslast).

---

## 7. Kanon

**Bleibt erfüllt [E auf Basis N R6]:**
- V1 (Engine bucht);
- V4: kein Zusatzaufruf; keine zweite Bank, Fenster sind `s.offers`;
- V6 (eine Buchungsgrenze);
- V7/ENT-470 (P5);
- A5/A6/ENT-354/360/361 (Positionen, Bestand, Preisgrenzen; `haggle` bucht nie über `max_gold`, P6);
- A7/ENT-429: Händler ändern Preise über Gegenangebot oder neuen Tag; der gebuchte Kauf ist geschützt;
- A8/ENT-430 (Eindeutiges direkt);
- A11 (ein Preis allein ist keine Zustimmung: genannter Preis = Gebot);
- A14 (Leistung ≠ Zahlung);
- W1 Gold, W2 (kein Kupfer: der Erzähler bekommt Goldzahlen);
- W3, W4/ENT-23: Tagesfenster wie `openEquipmentStock` heute, kein Lager, keine Bank;
- W7/ENT-438 (Stückwaren `unbounded`);
- W8 (Heilung 30 %);
- ENT-481/486 (Routine an der Bühne, 0 Aufrufe).

**Bräuchte Nutzerentscheidungen:**

| # | Kanonstelle | Konflikt | Empfehlung |
|---|---|---|---|
| N1 | Kanon L149, HANDEL-01, ENT-430 „keine neue Handelsarchitektur“ | V1 **ist** der „separat zu entscheidende Engine-Shop-Alternativentwurf“ und eine neue Architektur. ENT-36 verwirft den Engine-Shop nur als **Notfall-Fallback** für ungültige Belege; V1 ist kein Fallback, sondern einzige Quelle für Standardware | annehmen für Standardware und -dienste in Siedlungen; ENT-36 bleibt gültig |
| N2 | ENT-439 (Listenpreis nur Orientierung), Diskussion 15.12. §4 („lokaler Standardpreis nicht automatisch verbindlich“) | Der Fensterpreis ist verbindlich; Abweichung nur über Feilschen, Beziehung, Region | ändern; ENT-439 war beschlossen, aber nie gebaut [N R6] |
| N3 | ENT-417 („kreative Waren und Dienste frei vom Narrator, Extractor erfasst einmal“; „Feilschen bleibt“) | Dienste aus der Tabelle, Unikate über Engine-Profil, Feilschen als Engine-Wurf mit Erzählstimme | ändern; ENT-417-Kern (Gold, eine Oberfläche, keine Neuinterpretation beim Kauf) bleibt |
| N4 | Diskussion 15.12. §4 „keine **still** erfundenen Preislisten“, Handel-291 „keine Festpreise für nie angebotene Reiseware“, PRÜFBERICHT „kein Vollkatalog pro Laden“ | Es braucht eine sichtbare Tabelle mit ≈ 25 SKUs für Grundwaren und Dienste; schmal je Gewerbe, aber fest | eine kleine, vom Nutzer abgenommene Tabelle; Werte einzeln vorlegen, nicht still setzen |
| N5 | W9, Kanon L134/138/309 („Siedlungscharakter erzeugt keine NPCs, Waren oder Preise“) | Die Engine etabliert auf sein typisiertes `go{trade}` einen Händler des Gewerbes | nur auf ausdrückliche Spielerhandlung, nie ambient; bekannte Händler zuerst |
| N6 | Kanon L149, ENT-41 (freie Zahlung nur Karte plus `#pay`) | direkte Buchung bei wörtlichem Betrag und anwesendem Empfänger | optional; empfohlen (A2: keine Pflichtbestätigungen), Karte nur bei unklarem Betrag |
| – | Kanon L354 „Handel bleibt erzählter Zug“ | kein neuer Konflikt (Freitext bleibt erzählt; Bühnenroutine besteht seit ENT-486) | – |

---

## 8. Stärken, Schwächen, Bruchstelle

**Stärken:**
- **Eine** Preis- und Sortimentsquelle für Spieler, Planner, Erzähler und UI.
- Die Belegfälle L14, T88, L61, B07 und I334 (`repriced` durch Wortüberlappung) verlieren ihre Ursache, statt eine neue Wortliste zu bekommen.
- Die Buchungsgrenze bleibt unverändert: Die Proben P1–P4 buchen mit A0-Code, sobald das Fenster vor der Planung im Buch steht.
- Freitext und UI sind dasselbe Geschäft.
- Der Extraktor wird in jedem Zug um ≈ 1.150 Tokens leichter.
- Erweiterungen sind Inhaltszeilen.
- Es fühlt sich wie ein RPG-Laden an: Preise stehen, Feilschen ist ein Wurf mit Ergebnis.

**Schwächen:**
- Es braucht neue Preistabellen und mehrere Kanonänderungen (N1–N5).
- Erzählerische Preisfreiheit geht verloren: der Schmied, der „acht Gold“ sagt; Schnäppchen; Ware mit Lokalkolorit.
- Abdeckung der II-B-Erzählangebote durch das Demo-Fenster (`cov.mjs`) [C]: L14 4/4, L59 2/2, T88 11/11, aber Rudd I331 nur 3/8. Räucheraal, Käse, Salzfleisch, Erbsen und „Wasserschlauch füllen“ wären nicht kaufbar oder würden zu einer SKU.
- Erzählte Unikate und erst erzählte Händler kosten einen Zug Verzögerung.
- Hält der Erzähler das Fenster nicht ein, bleibt sichtbarer Prosa-Widerspruch. V1 sieht bewusst keinen Reparaturmechanismus vor; das Buch stimmt, die Erzählung nicht.
- Die Übergangszeit mit zwei Rulesets.
- Engine-Preise legen Balanceprobleme offen (Linn: 50 Gold, billigster Dolch 48).

**Wo V1 am ehesten scheitert:** am **Moment, in dem ein Händler entsteht**.
- Die Wortlisten-Händlererkennung (dreifach, R8 §4.2) wird durch `trade` ersetzt. Das Feld setzt entweder der Planner (`go{trade}`) oder der Extraktor (Enum) – also wieder ein Klassifikationsschritt eines günstigen Modells.
- Verfehlt er, entsteht ein erzählter Händler ohne Fenster. Genau in den lebendigen, frei erzählten Szenen, die der Nutzer schützen will, steht der Spieler dann vor „hier ist nichts zu kaufen“ oder vor einem Erzählpreis ohne Buchung.
- Der Kern der Variante ist diese Klassifikation plus Erzählertreue zum Fenster. Beides ist offline nicht messbar. Die Buchungsseite ist dagegen durch die Proben gut belegt.

---

## 9. Falsifizierbare Offline-Experimente

| # | Eingabe / Originalfall | Erwartung (V1-Behauptung) | Abbruchkriterium | Stand |
|---|---|---|---|---|
| X1 | Fenster als `offer.created` vor der Planung in gefaltete Originalzustände (Alchemist-Fixture, Linn L14, Ivo I334, User30 T88, Linn L59), Planner-Stub mit Zeilen-ID | bucht mit **unverändertem** `bookPurchase`/`bookSale`/`acceptBid` zum Fensterpreis; der Erzählerblock enthält jede gebuchte Zeile mit Preis | ein Fall braucht mehr als `sku`/`owner`/`units` als Änderung an der Buchungsgrenze, oder TRADE HERE NOW fehlt einer gebuchten Zeile | **durchgeführt, bestätigt** für S1/S2/S3/S4 (P1–P4); Teilmengen brauchen typisierte `units` (P3b) |
| X2 | II-B-Erzählangebote (10 `offer.created`, `cov.mjs`) gegen ein vom Nutzer freigegebenes `market.json` | ≥ 80 % der erzählten Standardwaren und -dienste haben eine Fensterzeile; jede Abweichung ist Kolorit, kein Spielzweck | < 70 % Abdeckung oder ein spielrelevanter Gegenstand (Questware, Proviantklasse) ohne Zeile | Demo: 20/25 (3/8 bei Rudd); mit Nutzerwerten wiederholen |
| X3 | `haggle` auf dem Gitter (Liste 1–480, Spielraum 0–20 %, Ansehen 0–2, Wurf) plus Wiederholung derselben Spielernachricht | nie Buchung über `max_gold`/Liste; Gegenangebot zwischen Untergrenze und Liste und über dem Gebot; gleiches Ergebnis bei Regenerate | eine Verletzung | **durchgeführt, 0/39.360** (P6); Swipe-Festigkeit des Wurfs noch im Engine-Pfad zu prüfen |
| X4 | R2-Probe `exp_b03_retake` in einer Probenkopie mit `owner`-Fold und TAKE-Regel; dazu ein eigenes Ablegen und Wiederaufnehmen | Pfeife im Regal nach Verkauf: TAKE wird Kauf oder Ablehnung, Gold bleibt 88; eigene abgelegte Sachen bleiben frei nehmbar | TAKE gibt fremdes Eigentum ohne Zahlung frei, **oder** ein legitimes Wiederaufnehmen wird blockiert | offen |
| X5 | Revision: Fenster und Kauf im Spielerrecord; Swipe einer Antwort, die einen Händler erst **einführt** (Antwortrecord mit `person.trade`) | Regenerate bucht nie doppelt, Edit rechnet neu, Save/Reload gleich; das Folgefenster existiert genau in den Swipes, die den Händler kennen | eine Buchung oder ein Fenster überlebt eine Revision, die seinen Grund entfernt | **Teil 1 durchgeführt, bestätigt** (P5); Teil 2 offen |
| X6 | Prompt-Diff: `r3_static.mjs` auf einer Probenkopie mit gestrichenen Handels-Deltas, -Regeln und GEAR MARKET sowie dem Fenstervertrag | Extractor −≥ 1.000 Tok statisch; Erzählerblock im Handelszug ≤ +250 Tok gegenüber heute | Ersparnis < 700 Tok je Extractor-Aufruf **oder** Erzählerblock > +400 Tok | offen |

**Nicht offline prüfbar** (Folgeschritt mit Freigabe):
- ob günstige Planner Zeilen-IDs und `go{trade}` zuverlässig setzen;
- ob günstige Erzähler Fensterpreise wörtlich übernehmen.

Vorschlag: je 20 Fälle mit gleichem Präfix, ein Modell, Abbruch bei < 90 % korrekter Zeilenwahl oder < 90 % Preistreue.
