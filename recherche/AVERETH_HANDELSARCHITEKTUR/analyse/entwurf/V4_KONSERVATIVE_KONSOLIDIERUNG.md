# V4 · Konservative Konsolidierung der heutigen Handelsarchitektur

Stand A0 = 8a840f39 (4.3.0-c.6.6.300). Kennzeichnung: [C] im Code oder per Offline-Probe selbst geprüft, [N] aus den Notizen r1–r8, [E] Einschätzung. Pfade beziehen sich auf `avereth-engine/`.
Proben und Prototyp liegen unter `[Notizen]/design/probe_V4/` (`eng` = A0-Kopie, `eng_v4` = Prototyp).

## 0 · Kernidee

1. Die Rollen bleiben unverändert. Der Narrator erzählt und preist kreative Waren und Dienste (ENT-417), der Extractor erfasst einmal, die Engine bucht, und die Bühne bzw. Theke bedient Routine ohne Modell (ENT-481/486). Es entsteht keine neue Handelsarchitektur (ENT-430).
2. Es gibt genau eine Preisprojektion, `quoteBook(s)`. Sie vereint offene Erzählangebote (`s.offers`) und das Engine-Regal bzw. den Ankauf (`counterQuotes`). Planner-Katalog, Narrator-Block TRADE HERE NOW, Extractor-Abgleich und UI lesen alle diese eine Quelle. Freitext kann deshalb dieselben Zeilen annehmen wie die Theke; erst beim Kauf werden sie zu echten Angeboten.
3. Waren tragen eine von der Engine abgeleitete `sku` und den Erzählnamen als `label`, Objekte einen `owner`. Repricing, Nachschub, SUPPLY-Abgleich und Schutz vor dem Wiedernehmen hängen an diesen Feldern und nicht mehr an Wortüberlappung und Regex-Nachlese.
4. Jede Münzbewegung läuft über einen Transaktionshelfer, der `transaction.completed` mit `kind` und `lines` erzeugt. Damit reicht für die Finanzleser (ENT-435) eine einzige Quelle.
5. Die Grenze, ehrlich benannt: Wo die Erzählung Verkäufer, Preise oder Zahlungen im selben Zug erfindet (L14, L77, T88 M198), bleibt die Divergenz zwischen Erzählung und Buch strukturell bestehen. V4 macht sie seltener und sichtbarer, schließt sie aber nicht.

```
Spieler:  *Bei Mira, der Alchemistin:* "Einen Heiltrank, bitte."
Planner:  Katalog OFFERS zeigt offer.counter.d9416595.shelf hp=Healing Potion 24g
          -> offer.accept {offer: offer.counter.d9416595.shelf, line: hp, qty: 1}
Engine:   materialisiert die Zeile (offer.created) und bucht im Spielerrecord:
          transaction.completed {kind: purchase, lines:[{sku: item/healing_potion, units:1, gold:24}]}
          coin.changed 380->356, object.created holder pc, owner pc
Narrator: TRADE HERE NOW: "BOOKED this turn: 1 Healing Potion, 24 gold, paid."
          "Mira stellt die rote Phiole auf den Tresen und streicht die Münzen ein ..."
Extractor: erkennt die gebuchte Zeile (bookedSince) und legt kein zweites Angebot an.
HUD:      356 Gold, Healing Potion x1.  Modellaufrufe: 3 (heute >= 6 über zwei Züge).
```

## 1 · Übergabetabelle: Wer entscheidet was?

Abkürzungen: Pl = Planner, En = Engine vor der Erzählung, Na = Narrator, Ex = Extractor, Fo = Abgleich in world.js plus Fold, Rev = Folgezug, Swipe oder Edit.

| Aspekt | Eingabe | Pl | En (vor Na) | Na | Ex | Fo | HUD | Rev |
|---|---|---|---|---|---|---|---|---|
| Angebot, Sortiment | Spieler fragt; Theke klickt Projektion | liest `quoteBook` | Projektion für bekannte Händler (`tradeOf`) | erfindet Unikate und Dienste und nennt sie | erfasst neue Zeilen einmal | `offer.created` mit `sku`, `label`, `goods`, `stock` | dasselbe `quoteBook` | Projektion rein aus dem Zustand, Erzählzeilen im Antwortrecord |
| Preis | Gebot des Spielers | wählt Zeilen-ID, nennt nie selbst einen Preis | Kanon, `counterQuotes`, Listenpreis | preist Kreatives; Standardware sieht er vorher | übernimmt den Preis wörtlich | Band ×0,5–×2 um den Listenpreis (N2), sonst bindet der Listenpreis | zeigt Zeilenpreis und, falls abweichend, den Listenpreis | neueste Zeile pro (Verkäufer, sku) gilt (ENT-429) |
| Warenidentität | Spielerwort | Zeilen-ID statt Name | `skuOf(line)` | `label` (Erzählname) | `what` bzw. `label` | `sku` und `goods` einmalig bei Erzeugung | `label`, `sku` unsichtbar | Repricing nur bei gleicher sku |
| Menge | Spielerzahl | `qty` | `stock: 'ample'` für Regalware (ENT-438), `n` für Unikate | erzählt Losgrößen | `qty` | Split bei Teilverkauf (wie L61) | Menge in der Zeile | unverändert |
| Zustimmung | Klick, Wort oder Karte | Befehl aus eindeutigen Spielerworten | eindeutig: direkt; offen: Entscheidung bzw. Karte (ENT-425) | erzählt die Annahme durch NSC bei Spielerangeboten | Gebot bzw. Annahme als Delta | Entscheidung schließt zu Beginn des nächsten Spielerzugs | Karte nur bei offener Zustimmung | Spielerrecord-Zustimmung bleibt bei Swipe stehen |
| Buchung | – | – | `coinTransfer` nach `transaction.completed` im Spielerrecord | sieht "BOOKED" | – | Buchung nach der Erzählung nur für Angebote in Frageform (world.js) | Gold sofort | Antwortrecord-Buchungen fallen mit dem Swipe |
| Lieferung, Leistung | – | – | `object.created` bzw. `moved`; Dienst `service.granted` | erzählt die Übergabe | Übergabe, wo nicht gebucht | `lodging` 24 h, Mahlzeit ohne Wirkung (wie heute) | Inventar und Dienste | wie die Buchung |
| Eigentum danach | – | – | `owner` = Käufer bzw. Händler | – | Erzählbewegung NSC→Ort | Ablegen überträgt kein Eigentum, Übergabe an eine Person schon | – | `owner` reine Fold-Funktion der Events |

## 2 · Datenmodell

**Angebotszeile** (`s.offers[id].lines[]`, bestehende Felder bleiben, `extract.js:60-80` [C]):
- `sku`: von der Engine abgeleitet, nie vom Modell. Formen: `gear/<Rang>/<base>/<quality>`, `skill_source/<Rang>/<fn>`, `service/<kind>/<name>` und `item/<Normname>`. Das Schema habe ich auf 31 Zeilen aus II-B erprobt [C, P3].
- `label`: der Erzählname. Er verallgemeinert `appearance`, das heute weder den Planner-Katalog (`interpret.js:174`) noch den Narrator (`context.js:977ff`) erreicht [C]. Ab V4 zeigen alle Sichten das `label`, etwa "River Blade" zur Zeile `gear/F/sword/common`.
- `goods`: Warenklasse, einmal bei der Erzeugung bestimmt, über `goodsClass` aus `items.js:620-637` [C]. Sie erscheint vor dem Kauf in Katalog und HUD.
- `stock`: `'ample'` bei Regalware (ENT-438), sonst eine Zahl. Bisher gilt die erzählte Losgröße als Bestand (`trade.js:438-446`) [N].
- `source`: `engine`, `story` oder `canon`. Das ersetzt die Auslegung von `pricing: literal|unproven` plus Kontext.
- `list_gold`: der Listenpreis, wo einer bekannt ist (`gearRetailPrice`, `items.js:423-435` [C]). Grundlage des Bands (N2).

**Objekt** (`s.objects[id]`, Fold `domain.js:195-260` [C]):
- `owner`: `'pc'`, eine NSC-ID oder `null`. Fold-Regel aus dem Prototyp [C]:
  - `object.created` setzt einen expliziten Owner oder übernimmt den Halter, sofern er eine Person ist (pc oder npc, keine Kreatur).
  - `object.moved` überträgt das Eigentum bei Übergabe an eine Person außerhalb der Gruppe; Ablegen am Ort lässt `owner` unverändert.
  - Ein Split erbt den neuen Owner.
- `sku` und `goods` werden aus der Angebotszeile übernommen.
- `laid_by_pc` verliert seine Rolle als Nehmerlaubnis (`native_actions.js:75`, `atlas-model.js:72`). Bis zum Rückbau bleibt das Feld als Ableitung erhalten. `had_pc` bleibt, weil `delivery.js:226` und `living.js:980` es brauchen [C].

**Events.** Es gibt nur ein wirklich erweitertes Event: `transaction.completed` existiert bereits mit uneinheitlichen Feldern (`from`, `to`, `gold`, `for`, `offer`, `gift`, `job`, `claim`; `party_rewards.js:123`, `world.js:3604`, `world.js:4174` [C]). V4 ergänzt:
- `kind`: purchase, sale, service, pay, gift, reward, share, fee oder refund;
- `lines: [{sku, label, units, gold}]`;
- `via`: counter, freetext, story oder card.

Dazu kommt die Invariante "jedes `coin.changed` hat eine Transaktion im selben Record". Im Batch-Korpus stehen heute 75 `coin.changed` gegen 72 `transaction.completed` [N]. Weitere Events entstehen nicht. Die Materialisierung einer Projektion ist ein gewöhnliches `offer.created` mit deterministischer ID `offer.counter.<hash>.<shelf|buy>` [C, Prototyp].

**Was entfällt:**
- Der Emit von `openEquipmentStock` nach der Erzählung (`world.js:3388`); Engine-Bestand existiert nur noch als Projektion.
- `repriced`-Schließungen über Wortüberlappung (`world.js:5291-5293`, `5936`).
- Das Wortgate für den GEAR MARKET (`settlement.js:157,166-182`).
- Der Override, der F-Gear-Preise hart setzt (`world.js:5336-5340`); er wird durch das Band ersetzt.
- Die Thekensperre durch fremde offene Entscheidungen (`counter.js:69-74` [C]).

**Event-Log und Fold:**
- Projektionen sind reine Funktionen des gefalteten Zustands und werden nicht gespeichert.
- Gespeichert wird nur, was gebucht oder erzählt wurde.
- Neue Felder stehen nur in Events nach `rulesetOf(s) >= 3` (`content.js:106` [C]). Für ältere Events leiten Leser `skuOf(line)` rein ab. So bleiben Replays historischer Kampagnen byte-gleich.

**Revisionsfestigkeit:**
- Freitext- und Thekenkäufe aus der Projektion buchen im Spielerrecord. Ein Swipe der Antwort ändert sie nicht, ein Edit der Spielernachricht plant neu (ENT-470).
- Weil die Projektions-IDs deterministisch sind, erzeugt eine Neuplanung dieselben IDs.
- Dass Entscheidungen zu Beginn des nächsten Spielerzugs schließen, ist eine Fold-Regel über `turn` und braucht keinen Zeitstempel.

## 3 · Gemeinsamer Basismechanismus

Alle Forschungsbereiche lassen sich auf drei Schritte zurückführen: **Zeile → Zustimmung → Transaktion.**
- **Zeile:** Sie stammt aus `quoteBook`, also aus Erzählangebot oder Projektion. Bei freien Beträgen ist es eine Ad-hoc-Zeile `{sku: 'coin', gold}` aus den Spielerworten.
- **Zustimmung:** ein Klick an der Theke, ein Planner-Befehl aus eindeutigen Spielerworten, die Karte bzw. `#pay` oder die erzählte Annahme durch einen NSC bei einem Spielerangebot in Frageform.
- **Transaktion:** `coinTransfer` und Objekt- bzw. Dienstbewegung in genau einem `transaction.completed`.

Diesen Pfad gehen Kauf, Verkauf, Dienst, Feilschen (neue Zeile gleicher sku), Gruppenanteil, Gebühr und Geschenk gemeinsam. Die Händlererkennung wird zu einer einzigen Funktion `tradeOf(s, npc)`. Sie ersetzt die heutige Dreifachlogik aus `items.js:650,655`, `counter.js:19-64,161-168` und `settlement.js:150-182` [C] sowie den Ortsnamen-Hack `counter.js:186` [C].

**Echte Sonderlogik bleibt:**
- Questlohn und Teilnehmeranteil (`party_rewards.js`, Gildenauszahlung);
- Unterkunft mit Zeitwirkung (`lodging` 24 h);
- Lehrer und `skill_source`;
- Gildengebühr (`plainPay`/`feeConsent`, `commands.js:2360-2400` [C]);
- Begleiterbörse (I2);
- Anfertigung mit Wartezeit (HANDEL-08, nicht gebaut);
- die Gold-only-Regel (`context.js:514` [N]).

## 4 · Szenarien

**S1 Heiltrank per Freitext beim Alchemisten.**
- *Eingabe:* "Einen Heiltrank." Die Alchemistin ist der Engine bekannt (shopKind alchemist).
- *Ablauf:* `quoteBook` enthält das Regal (Healing Potion ×5, 24 g pro Stück). Der Planner antwortet mit `offer.accept`. Die Engine materialisiert die Zeile, bucht im Spielerrecord, und der Narrator sieht BOOKED.
- *Aufrufe:* 3. Heute sind es ≥6 über zwei Züge [N]; über die Theke 0.
- *Buchung:* 380→356 [C, P4]. Geld- und Besitzereignisse aus Theke und Freitext sind bis auf IDs und Zeit gleich [C, P4]. Heute endet derselbe Freitext mit `plan_repair` und `not_executed` [C, P4].
- *Risiken:*
  - Eine nur erzählte Alchemistin hat keine Projektion, dann gilt der heutige Zweizugpfad.
  - Der Planner kann bei mehreren Tränken die falsche Zeile wählen; das `label` im Katalog mildert das.
  - Der Narrator kann trotz BOOKED einen anderen Preis erzählen (D-b).

**S2 Drei Rationen für SUPPLY (B07).**
- *Eingabe:* wie Ivo I320–I337. Der Vertrag lautet "rations" qty 3 und hat kein `goods`-Feld. Erzählt wird "three hardtack parcels" für 3 g [N].
- *Ablauf:* Der Narrator preist, der Extractor legt die Zeile an. Dabei bestimmt die Engine `goods=provisions` einmalig [C, P3: "three hardtack parcels" → provisions]. Der Kauf erfolgt über die Theke, das Objekt erbt `goods`. Bei der Abgabe prüft SUPPLY die Klasse statt des Kopfnomens (`blocks.js:400 headOf` [N]). Altverträge ohne `goods` erhalten eine einmalige Klasse aus dem Vertragstext.
- *Aufrufe:* 3 (Preis) plus 0 (Theke) plus 0 oder 3 (Abgabe).
- *Buchung:* 3 g, danach SUPPLY 3/3.
- *Risiken:* Die Regex-Lücke bleibt; "salt pork in a sealed crock" und "dried peas" landen in "not food" [C, P3]. Sie ist aber vor dem Kauf im HUD sichtbar, statt erst bei der Abgabe aufzufallen.

**S3 Monsterteile und Beutewaffen verkaufen (T88, L61).**
- *Eingabe:* "Ich verkaufe die Felle und die Klauen."
- *Ablauf:* Ist der Aufkäufer bekannt, liegen die Ankaufszeilen schon im Katalog, bei T88 elf Zeilen für 123 g [C, P1]. Der Planner antwortet mit `offer.accept` auf die Ankaufszeile. Die Engine bucht vor der Erzählung, Beutewaffen zu 50 % von `gearRetailPrice`.
- *Aufrufe:* 3; über die Theke 0, so wie L61 heute schon korrekt läuft (Teilsplit 2/3 Federn) [N].
- *Buchung:* in P5 380→468, Felle danach 0 [C]. Heute bleibt der Fall bei `plan_repair` ohne Ausführung [C, P5].
- *Risiken:* Bei T88 erzählte der Narrator 37/39/42 statt 123 [N]. Weil er die Zahl jetzt vorher sieht, sollte das seltener werden [E]. Erzählt er dennoch eine Zahlung ohne Befehl (T88 M198), bleibt das ein `overreach` (D-a).

**S4 Ausrüstungsladen (L14).**
- *Eingabe:* Erster Besuch beim Schmied. Schmied, Laden und `offer.t8.1` entstehen in derselben Narrator-Antwort [C, Original idx 8]. Die Prosa nennt 8/14/22/10, das Buch 80/80/140/96 [N] (Override `world.js:5336-5340` [C]).
- *Ablauf:* Es gibt keine Projektion, weil vorher kein Verkäufer existiert [C, P1]. Neu ist, dass der Narrator die kompakte F-Retail-Zeile in jedem Siedlungszug ohne Wortgate erhält. Er sieht also 80/140 vor der Erzählung. Nennt er trotzdem 8, liegt das außerhalb des Bands; die Zeile bekommt dann `list_gold` 80 als bindenden Preis. Die Theke zeigt "River Blade · 80 g (erzählt 8 g)". Ein Freitextkauf mit Preisabweichung öffnet die Karte, weil die Zustimmung tatsächlich offen ist (ENT-425). Beim zweiten Besuch ist der Schmied bekannt, und die Regalprojektion steht vor der Erzählung bereit.
- *Aufrufe:* 3 (Besuch) plus 3 (Freitextkauf) oder 0 (Theke).
- *Risiken:* Die Divergenz zwischen Prosa und Buch beim Erstbesuch bleibt (D-b). Der Gewinn: Sie wird sichtbar und nicht mehr still gebucht.

**S5 Feilschen und Gegenangebot.**
- *Eingabe:* "Zwanzig für den Dolch?"
- *Ablauf:* Der Narrator antwortet "Fünfundzwanzig, letztes Wort". Der Extractor erfasst eine Zeile gleicher sku (`gear/F/dagger/common`). Sie ersetzt die alte Zeile, ein Kauf wird nicht angenommen (ENT-429). Der Spieler sagt "Einverstanden", der Planner antwortet `offer.accept`.
- *Aufrufe:* 3 pro Feilschrunde.
- *Buchung:* 25 g vor der Erzählung des Folgezugs. Nimmt der NSC dagegen das Spielergebot von 20 an, bucht world.js nach der Erzählung, weil die Frageform als Vorabzustimmung gilt (N1).
- *Risiken:*
  - Feilschen bewegt den Preis nur innerhalb des Bands; der Narrator kennt die Grenze.
  - Die Heuristik für Freitext-Zustimmung (B-Gruppe, ca. 700 Zeilen) bleibt unverändert und damit fehleranfällig.

**S6 Unterkunft und Abendessen (L77), danach Schlafen.**
- *Eingabe:* "Ein Zimmer und Abendessen."
- *Ablauf:* Die Engine kennt außer Registrierung (`guild.js:74`) und Tor (`living.js:797`) keine Dienstangebote [N]. Der Planner gibt `buy` ohne Zeile zurück, das endet als pending (WANTS). Der Narrator preist, der Extractor legt die Dienstzeilen an. Im nächsten Zug erlaubt "nehme es" `offer.accept`, danach gilt `lodging` 24 h. Schlafen am Ort mit `lodging` wird angenommen (`commands.js:1429` [C]).
- *Aufrufe:* 3 plus 3 (bzw. 0 über die Theke), Schlafen 3.
- *Risiken:* L77 war eine erzählte Zahlung ohne Angebot und ohne Befehl [N]. Das bleibt in V4 `overreach` (D-a). Erst eine Engine-Preistabelle für Mahlzeit und Zimmer (N5) würde den Fall schließen; das ist nicht V4. Die Mahlzeit bleibt ohne Spielwirkung.

**S7 Freie Zahlung und Trinkgeld (I47/I52, Kupfer).**
- *Eingabe:* I52 "One gold for this afternoon?"
- *Ablauf heute:* `pay`, dann `decision needs_confirmation`, Karte, Abbruch; die Erzählung lehnt ab ("Copper first") [N].
- *V4 ohne N1:* unverändert, 3 Aufrufe plus `#pay`.
- *V4 mit N1:*
  - Eindeutiges Trinkgeld ("Ich gebe ihm einen Gold"): Betrag aus den Spielerworten, Empfänger anwesend, also direkt `coinTransfer kind:pay` vor der Erzählung.
  - Frageform wie bei I52: Vorabzustimmung, Buchung erst, wenn die Erzählung die Annahme bestätigt.
- *Aufrufe:* 3.
- *Risiken:*
  - Die Kupferforderung (D-c) bleibt ein Modellfehler gegen die Gold-only-Regel.
  - Eine direkte Buchung, die der Narrator erzählerisch ablehnt, wäre eine neue Divergenz. Deshalb gilt "BOOKED" als harte Vorgabe im Narrator-Kontext.

**S8 Questlohn mit Gruppenanteil und Warenübergabe (I265, B07).**
- *Ablauf:* Die Auszahlung (+145) und der Anteil an Lisbet (−72 über `party.claim`) laufen schon heute ohne Zusatzschritt [N]. Hält der Spieler die Ware in derselben Nachricht an den Gildentresen, ist das die Übergabe beim turn-in (`commands.js:526-528` [C]). V4 ergänzt nur `kind: reward|share` und `lines` sowie den `goods`-Abgleich (S2).
- *Aufrufe:* 0 (HUD) oder 3 (Text).
- *Buchung:* wie heute.
- *Risiken:* Die Owner-Regel darf Gildenübergaben nicht blockieren. Im Prototyp sind die Contract-v2-Tests grün (siehe 6).

**S9 Geschenk: Gold und Gegenstand.**
- *Gegenstand:* GIVE erzeugt ein Conditional `hand_over` und bewegt nach der Erzählung (`commands.js:2282` [C]). Mit V4 geht `owner` an den NSC über; späteres Zurücknehmen erfordert REQUESTS (vgl. S12).
- *Gold ausgehend:* heute Karte bzw. `#pay` (Kanon L149/A4), mit N1 direkt.
- *Gold eingehend:* wird aus der Erzählung gebucht (`world.js:4174` [C]).
- *Aufrufe:* 3 (heute plus `#pay`).
- *Risiken:* Ein Narrator, der das Geschenk ablehnt, nachdem es bereits gebucht ist (N1). Gegenstände sind unkritisch, weil sie über das Conditional laufen.

**S10 "Verkaufe Felle, kaufe Seil, nehme Zimmer".**
- *Ablauf:* Der Planner erzeugt drei Befehle in der Reihenfolge von `COUPLED_STEPS` (`commands.js:664` [C]).
  - Felle: Ankaufsprojektion, resolved. Das Gold steht dem folgenden Kauf zur Verfügung.
  - Seil: Regalprojektion des Ausrüsters, resolved.
  - Zimmer: ohne Wirtzeile pending.
- *Aufrufe:* 3, wenn alle Preise bekannt sind; sonst 3 plus 3 für das Zimmer.
- *Risiken:*
  - Verschiedene Händler sind nicht gleichzeitig anwesend, dann wird ein Teil abgelehnt.
  - Der Narrator könnte alle drei Geschäfte als erledigt erzählen (D-a). Pro Befehl steht deshalb BOOKED oder NOT BOOKED im Kontext.

**S11 Abbruch, Ablehnung, Rückkehr.**
- *Abbruch:* Die Karte führt zu `decision.closed`. Die Entscheidung schließt spätestens zu Beginn des nächsten Spielerzugs; die Theke bleibt danach nutzbar. Heute sperrt `available()` (`counter.js:69-74`, `trade.js:837` [C]).
- *Ablehnung durch den NSC:* Die Zeile bleibt, nichts wird gebucht.
- *Rückkehr nach Tagen:* Das Regal ist `ample`. Nachschub erfolgt zum Listenpreis bzw. zur neuesten Zeile im Band, nicht zum alten Erzählerpreis (`counter.js:137-154` [C]).
- *Aufrufe:* 0 bis 3.
- *Risiken:* Erzählzeilen ohne Ablauf häufen sich. Abhilfe ist ein Ablauf von einem Tag für `source:story`, wie heute für Gebote [E].

**S12 Besitz nach Verkauf (B03, L71).**
- *Ablauf heute:* B03 nimmt die verkaufte Pfeife per TAKE gratis zurück [C, P6]. L68/L71 erzählen das verkaufte Los erneut als Gebot bzw. legen es als "yours" auf den Tresen [N]. Ursachen sind `trade.js:543`, `world.js:2888-2890` und `world.js:5010-5127` [C].
- *V4:* Nach dem Verkauf ist der Händler `owner`. TAKE am Tresen ergibt REQUESTS mit Übergabe-Conditional bzw. CANNOT TAKE, wenn der Eigentümer fehlt. Erzählbewegungen von NSC zum Ort ändern `owner` nicht. Ein Extractor-Gebot auf eine Sache mit `owner ≠ pc` wird verworfen.
- *Probe:* TAKE ist pending, die Pfeife bleibt im Regal, Gold 88 [C, P6]. Im Originalfold von L71 gehören Feder und Kralle danach `npc.glassmere_clerk` [C, P2].
- *Aufrufe:* unverändert.
- *Risiken:* Gibt der Händler erzählerisch zurück ("nimm sie wieder"), ist das ein Geschenk und gilt als autorisiert. Ein irrender Narrator kann also weiterhin verschenken.

**S13 Unikat-Karte und Anfertigung beim Schmied.**
- *Unikat:* Erzählzeile mit `stock: 1`, `sku` und `label`; Theke oder Freitext wie S4.
- *Anfertigung:* HANDEL-08 ist nicht gebaut. V4 liefert den Andockpunkt: Die Bezahlung erzeugt `object.created` mit `holder: npc.smith`, `owner: pc`, `ready_at`. Nach `ready_at` ist TAKE erlaubt, weil das Objekt dem Spieler gehört.
- *Neucode:* ca. 40 Zeilen; nicht im V4-Kern [E].
- *Aufrufe:* Bestellung 3, Abholung 0 bis 3.
- *Risiken:* Erzählte Fertigstellung vor `ready_at`.

**S14 UI-Theke und Freitext abwechselnd.**
- *Ablauf:*
  - Heute sehen Theke und Freitext verschiedene Sortimente; `counterQuotes` liest nur die UI (`trade_input.js:82,136`, `guild-trade.js:257` [C]).
  - V4 nutzt ein einziges `quoteBook`. Die Gleichheit der Ereignisse habe ich in P4 und P5 geprüft [C].
  - Ein Erzählpreis verdrängt das Regal nicht mehr ganz (`counter.js:181,201` [C]), nur dieselbe sku.
- *Aufrufe:* Theke 0, Freitext 3.
- *Risiken:*
  - Stille Thekenkäufe sieht der Narrator nur einen Zug lang über `bookedSince` (D-f).
  - Eine Projektions-ID kann zwischen Anzeige und Freitext veralten, etwa über eine Tagesgrenze. Dann gilt refused, und es wird neu geplant.

**S15 Swipe, Regenerate und Edit nach einer Buchung (ENT-470).**
- *Ablauf:* Projektionskäufe buchen im Spielerrecord; ein Swipe der Antwort lässt sie stehen, was korrekt ist. Buchungen nach der Erzählung (Annahme in Frageform, Extractor-Übergaben) liegen im Antwortrecord und fallen mit dem Swipe. Ein Edit der Spielernachricht plant neu, mit identischen deterministischen IDs. Die Owner-Werte sind eine reine Fold-Funktion, also revisionsfest [C, Fold-Code].
- *Risiken:*
  - Im Swipe nennt der Narrator einen anderen Preis als im Original. Die Zeile gilt neu, ein bereits gebuchter Kauf bleibt aber (ENT-429).
  - Ein Kauf im Folgezug auf eine weggeswipte Zeile: Der Fold liest nur aktive Swipes (`host.js:180-205` [C]), der Kauf verweist dann ins Leere. Das muss E5 klären.

**S16 Regionale Preise, Rang E/D, seltene Händler, Crafting-Material.**
- *Regionale Preise:* Es gibt kein regionales Preismodell (`counter.js` ohne Region [C]). Das Band erlaubt dem Narrator regionale Abweichung bis ×2.
- *Rang E/D:* `gearRetailPrice` kennt E über `market_factors`, sonst gelten `weapon_prices` bzw. `value_gold` (`items.js:423-435` [C]). Das Band greift nur dort, wo ein Listenpreis existiert.
- *Seltene Händler:* Sie sind der Engine unbekannt, daher Erzählzeile mit sku ohne Projektion.
- *Crafting-Material:* Ankauf von Monsterteilen über die Projektion (T88). Als Kaufware ist es eine Erzählzeile mit `goods: material`.
- *Risiken:* Für Rang D und höher gibt es kaum Listenpreise, also kaum Bandschutz.

## 5 · Prompt- und Rollenänderungen

**Planner:**
- Die Katalog-OFFERS enthalten zusätzlich die Projektionszeilen (S1: `hp`/`mp`/`sta`). Das kostet ca. 40–120 Token pro anwesendem Händler [E].
- Neue Regel, ca. 30 Token: "Eine Zeilen-ID aus OFFERS ist annehmbar wie jedes Angebot; nenne nie einen eigenen Preis."
- Der GEAR-MARKET-Text in `catalog.js:600` und `context.js:1289-1290` wird zu einer Funktion zusammengeführt (D6), mit F-Preisen in beiden: ca. +50 Token.
- Der Handelsanteil des Planner-Prompts (heute 17,3 %) bleibt etwa gleich [N/E].

**Narrator:**
- Die kompakte F-Retail-Zeile kommt unbedingt in jeden Siedlungszug: ca. 100–150 Token, statt 3.384 Zeichen (ca. 850 Token) nur bei Treffern des Wortgates [N/E].
- TRADE HERE NOW wird aus `quoteBook` gebaut und um BOOKED/NOT BOOKED pro Befehl ergänzt: ca. 30–80 Token.
- Neue Regel, ca. 60 Token: "Gebuchtes ist geschehen; nicht Gebuchtes darfst du anbieten, aber nicht als bezahlt erzählen; Standardware nur innerhalb des Bands."

**Extractor:**
- Er sieht die Zeilen-IDs aus `quoteBook`: ca. 50 Token.
- Neue Regel, ca. 40 Token: "Ein Gegenangebot zur selben Ware wiederholt deren Zeilen-ID (`ref`)." Daraus leitet die Engine die sku ab; ein neues Pflichtfeld entsteht nicht.

**Gesamt:**
- In Siedlungszügen ca. +150 bis +300 Token, außerhalb ±0.
- Nach dem Rückbau der Wortgate- und Repricing-Hinweise ca. −5 bis −10 % des Handelsregeltexts [E].

**Aufrufe pro Szenariotyp** (Werte für heute aus [N], für V4 aus Proben bzw. [E]):

| Typ | heute | V4 |
|---|---|---|
| Routine über die Theke | 0 | 0 |
| Freitextkauf bei bekanntem Händler | ≥6 über zwei Züge (bzw. 4 ohne Buchung) | 3 |
| Freitextkauf beim Erstbesuch eines erzählten Händlers | ≥6 | 3 + 3 (bzw. + 0 über die Theke) |
| Freitextverkauf bei bekanntem Aufkäufer | 4 ohne Buchung, dann ≥3 | 3 |
| Dienst (Zimmer, Essen) | 3 + 3, oft ohne Buchung | 3 + 3 |
| Freie Zahlung | 3 + `#pay` | 3 + `#pay`; mit N1: 3 |
| Feilschen | 3 pro Runde | 3 pro Runde |
| Questlohn | 0 (HUD) bzw. 3 | unverändert |

## 6 · Code

**Was entfällt** (nach Abnahme und Rückbau, ENT-415; Summe ca. 200–300 Zeilen [E]):

| Stelle | Zeilen ca. |
|---|---|
| GEAR_WORDS und `gearTradeTurn`-Gate, `settlement.js:150-185` [C] | 26 |
| Emit und Ortsregex von `openEquipmentStock`, `world.js:3388`, `items.js:640-668` [C] | 15–22 |
| Doppelter Text von `gearMarketText`, `items.js:255-290` gegen `catalog.js:600` [C] | 10 |
| Namenslogik von `wareOnSale` und `displayedWare`, `trade.js:505-557` [C] | 19 |
| Repricing über `sameArticle`/`sameWant`, `world.js:5291-5293`, `5936` [C/N] | 25 |
| F-Override, PRICE CONFIRMED und unproven, `world.js:5300-5400` [C]; als Band ca. 12 Zeilen | 25 |
| Dreifache Händlererkennung inklusive `'shop'`-Hack, `counter.js:19-64,161-168,186`, `items.js:650,655` [C] | 30 |
| Direkte Münzbuchungen außerhalb von `coinTransfer`: 20 Stellen in 9 Dateien [N], ca. 14 davon direkt | 40 |
| Finanzbeweisleser (ENT-435) | 0–80 |

**Was bleibt:**
- die B-Gruppe der Freitext-Zustimmung (ca. 700 Zeilen) [N];
- `paymentProposal` und `#pay` (`commands.js:245-290`, `native_pay.js:46-132` [C]), solange N1 offen ist;
- `party_rewards.js`, Gilde, Lodging;
- etwa 7.000 Handelszeilen insgesamt [N].

**Was neu ist** (ca. 300–400 Zeilen [E]):
- `quoteBook` ca. 60;
- `skuOf`, `labelOf` und einmaliges `goodsOf` ca. 60;
- `coinTransfer` ca. 50;
- Owner-Fold, TAKE-Schutz und Receipts-Filter ca. 55;
- Freitext-Materialisierung ca. 30;
- TRADE HERE NOW bzw. BOOKED aus `quoteBook` ca. 30;
- Extractor-Abgleich über sku bzw. `ref` ca. 30;
- Entscheidungsschluss im nächsten Zug ca. 15;
- Band ca. 20;
- `tradeOf` ca. 40.

Neue Tests: ca. 400–600 Zeilen.
Netto nach Rückbau: +50 bis +150 Zeilen. Bis zum Rückbau existieren beide Pfade hinter `rulesetOf(s) >= 3`, also zunächst +300 bis +400.

**Prototyp** [C]: 39 geänderte Zeilen in `src/v4/catalog.js` (6), `commands.js` (23), `domain.js` (8) und `world.js` (2) unter `eng_v4`, ungegatet. Ergebnisse:
- Tier K nur mit Projektion und Materialisierung: 1013/1013 (v4) bzw. 128/129 (replay/ui, U28 auch in der Baseline rot).
- Tier K vollständig mit Owner-Regel: 1141/1142. Der einzige Fehler ist der vorbestehende UI-Layouttest U28. Ausgabe: `out_tierK_v4_owner2.txt`.

Ein früherer Lauf zeigte drei Fehler in `tests/v4/r281_contract_v2.test.js`. Ursache war ein Probe-Artefakt: `tools/replay` war auf die Baseline verlinkt, deshalb lief der lineare Prüferpass ohne `owner`. Mit echter Kopie sind alle 5 Tests grün. Die Lehre daraus: Jeder zweite Reducer bzw. Prüfer (`tools/replay/mechanical_invariants.mjs`) muss neue Fold-Felder mitführen.

**Testfolgen:**
- Historische Tests bleiben unangetastet, weil das Verhalten erst ab Ruleset 3 wirkt und neue Felder nur in neuen Events stehen.
- Tests, die Fold-Zustände per JSON vergleichen, sind nach dem Prototyp nicht betroffen [C].
- Beim späteren Rückbau berührt sind:
  - `had_pc`/`laid_by_pc`: 18 Testdateien;
  - "PRICE CONFIRMED": 3;
  - `repriced`: 13;
  - `appearance`: 76 Treffer;
  - Zahlungskarte bzw. `#pay`: 20/31 (nur bei N1).

## 7 · Kanon

**Bleibt erfüllt** [N/E]:
- ENT-417: Der Narrator preist Kreatives.
- ENT-425/430: eindeutig heißt direkt, Karte nur bei offener Zustimmung, keine neue Architektur.
- ENT-429: Preisänderung pro sku, angenommener Kauf geschützt.
- ENT-438: `stock: ample`.
- ENT-470: Revisionen.
- ENT-481/486: Routine auf der Bühne, die Projektion wird gestärkt.
- ENT-23/36: Es gibt kein Lager; die Projektion gilt nur für bekannte Händler und ist kein Fallback für unbekannte.
- V9/ENT-415: Rückbau erst nach Abnahme.

**Braucht eine Nutzerentscheidung:**
- **N1:** Kanon L149/A4 ("freie ausgehende Zahlungen nur über Karte und `#pay`") steht gegen ENT-425/430 ("eindeutige autorisierte Zahlungen laufen direkt"). *Empfehlung:* Eindeutige Zahlungen und Geschenke mit Betrag in den Spielerworten und anwesendem Empfänger direkt buchen. Frageform gilt als Vorabzustimmung, gebucht wird nach der erzählten Annahme. Die Karte bleibt nur für unklare Beträge.
- **N2:** ENT-439 ("Listenpreis ist Orientierung …") widerspricht dem heutigen F-Override. *Empfehlung:* präzisieren als Band ×0,5–×2. Innerhalb des Bands bindet der Erzählpreis, außerhalb der Listenpreis, sichtbar mit Hinweis.
- **N3:** ENT-486-Projektion verbindlich für Freitext, Planner und Narrator. *Empfehlung:* ja, ausdrücklich nicht als Engine-Shop im Sinne von L149 (kein Fallback, kein Lager).
- **N4:** L354 ("Handel bleibt erzählter Zug") und L22/L153 bereinigen. *Empfehlung:* umformulieren zu "Handel wird erzählt; gebucht wird vor der Erzählung, wo Zeile und Zustimmung eindeutig sind."
- **N5:** Engine-Preise für Mahlzeit und Unterkunft. *Empfehlung:* nicht in V4. Das wäre der einzige Weg, L77 zu schließen, aber eine andere Variante.
- **N6:** Owner-Semantik "Übergabe an eine Person überträgt, Ablegen nicht, Kreaturen besitzen nichts" ins Register aufnehmen. *Empfehlung:* ja.

## 8 · Bewertung

**Stärken:**
- Geringstes Risiko aller Umbauten.
- Prototyp mit 39 Zeilen, Tier K bleibt grün.
- Löst messbar:
  - Freitext gleich Theke (P4/P5);
  - B03/L71 (P6/P2);
  - I334-Fehlschließung (P3);
  - Thekensperre;
  - D6;
  - River-Blade-Identität;
  - S1 in einem Zug statt zwei.
- Kanon bleibt weitgehend erfüllt, die Rollen sind vertraut, das Log und der Fold bleiben unverändert.

**Schwächen:**
- Die Projektion hilft nur bei Händlern, die der Engine schon bekannt sind. In II-B hatte keines der 4 Erzählangebote (L14, L59, I331, I334) vorher eine Projektion [C, P1].
- Erzählte Zahlungen ohne Befehl (D-a: L77, T88 M198), Narratorpreise trotz sichtbarer Liste (D-b), Kupfer (D-c), Extractor-Fehlpreise (D-d), nicht erkannte Händler (D-e: Rudd, Clerk, Wirt) und Regex-Fehlklassen (D-g) bleiben.
- Bis zum Rückbau doppelter Pfad hinter dem Ruleset-Gate.
- Die B-Gruppe der Freitext-Zustimmung bleibt.
- Netto wird der Code kaum kleiner.

**Stelle des wahrscheinlichsten Scheiterns:**
- Der Erstbesuch bei einem neu erzählten Händler, also das L14-Muster. Verkäufer, Ort und Preise entstehen in derselben Antwort, und kein Engine-Mechanismus kann sie vorher binden.
- Gelingt es nicht, `tradeOf` früh genug zu setzen (etwa über ein typisiertes `trade`-Tag bei der Entitätserzeugung) und hält sich der Narrator nicht an die F-Retail-Zeile, bleibt die Hauptdivergenz auf heutigem Niveau. V4 wäre dann vor allem Aufräumen.

## 9 · Falsifizierbare Offline-Experimente

**E1 · Projektionsabdeckung.**
- *Eingabe:* `tests/replay/reference/batch.json.gz` (126 `offer.created` [N]) sowie Linn, Ivo und Mara. Für jedes Erzählangebot über Standardware den Fold vor der Erzählung prüfen: Hätte `quoteBook` eine Zeile gleicher sku gehabt?
- *Erwartung:* ≥ 40 % beim Zweitbesuch, ≈ 0 % beim Erstbesuch.
- *Abbruch:* weniger als 30 % insgesamt. Dann trägt V4 nicht, und S1/S3 bleiben Ausnahmen.

**E2 · Owner-Fold auf dem Korpus.**
- *Eingabe:* 88 `object.moved` im Batch und die drei Originalchats mit `eng_v4/src/v4/domain.js`. Jede Abweichung von heute als richtigen oder falschen Schutz einstufen. Pilot P2: 3 von 3 richtig [C].
- *Erwartung:* kein falscher Schutz für eigene Sachen des Spielers, Beute oder Gildenübergaben.
- *Abbruch:* mehr falsche als richtige Schutzfälle oder ein einziger blockierter Questabschluss.

**E3 · Freitext gleich Theke.**
- *Eingabe:* P4/P5 erweitert auf S10 (Verkauf, Kauf und Zimmer in einer Nachricht), HUD-Korb und Teilsplit L61, jeweils mit Planner-Stub auf dieselben Zeilen-IDs.
- *Erwartung:* `coin.changed`, `object.*` und `transaction.completed` sind bis auf IDs und Zeit gleich.
- *Abbruch:* jede Abweichung bei Gold oder Besitz.

**E4 · Revisionsfestigkeit.**
- *Eingabe:* geskriptete Narrator- und Extractor-Ausgaben zu S1, S5 und S12. Danach Swipe der Antwort, Edit der Spielernachricht und Reload über `foldChat`.
- *Erwartung:* Der Zustand nach dem Reload gleicht dem linearen Pass; ein Kauf auf eine weggeswipte Zeile wird abgelehnt, nicht gebucht.
- *Abbruch:* jede Zustandsabweichung zwischen linearem Pass und Fold.

**E5 · sku-Repricing.**
- *Eingabe:* alle Paare von Erzählzeilen desselben Verkäufers im Korpus. Pilot: 3 Wortüberlappungen, 0 bei gleicher sku [C, P3].
- *Erwartung:* weniger falsche Schließungen als doppelt sichtbare Preise.
- *Abbruch:* Doppelte Preise derselben Ware sind häufiger als verhinderte Fehlschließungen.

**E6 · Tragfähigkeit des Bands.**
- *Eingabe:* alle natürlichen F-Gear-Erzählpreise im Korpus mit Listenpreis.
- *Erwartung:* höchstens 20 % liegen außerhalb von ×0,5–×2, sofern die Liste im Kontext stand.
- *Abbruch:* mehr als 20 % außerhalb trotz sichtbarer Liste. Dann löst das Band ENT-439 nicht, und N2 wäre neu zu fassen.

Priorität: E1 (trägt die Idee), E2 (Sicherheit der Owner-Regel), E3 (Kernversprechen Freitext gleich Theke).
