# V2 · Vertragsbuch: ein typisiertes Transaktionsprimitiv für alle Wirtschaftsereignisse

Stand 16.12.2026. Grundlage: A0 `.300 (8a840f39)` (8a840f39, 4.3.0-c.6.6.300), Notizen R1–R8 unter `…/scratchpad/trade/`. Pfade relativ zu `avereth-engine/`. In beiden Repos wurde nichts geändert (`git status --short` leer). Keine Modell- oder Netzaufrufe.
Kennzeichnung: **[C]** selbst im Code geprüft oder mit eigener Probe ausgeführt · **[N]** aus den Notizen übernommen · **[E]** Einschätzung.
Eigene Proben liegen unter `…/trade/design/probe_V2/` (Kopie von A0 in `wt/`, Patch `v2_probe.patch` mit 8 Zeilen, Skripte `e1_*`, `e2_*`, `e3_*`, `e4_*`, `v2_mechanisms.mjs`). Nichts davon ist committet.

---

## 0. Kernidee und Spielgefühl

1. Jedes wirtschaftliche Ereignis ist ein **Vertrag** (`deal`): Parteien, Posten (`legs`: wer gibt wem Gold, ein Objekt, eine Ware oder einen Dienst mit Wirkung), Status (`proposed → agreed → settled | void`) und Herkunft jeder Zahl (`origin`).
2. Es gibt genau **eine Buchungsfunktion `settle()`**. Sie bucht alle zugestimmten Verträge eines Schritts auf einer Kopie, und zwar alle oder keinen. Sie schreibt einen Kopf `deal.settled` und die vertrauten Posten-Events (`coin.changed`, `object.moved/created`, `service.granted`). Der Fold prüft, dass Kopf und Posten übereinstimmen. Damit ist „Gold = Summe der Verträge“ erzwungen.
3. **Eigentum und Warenidentität sind Felder**, keine Erschließung: `object.owner`, `object.sku`, `object.goods`. Der Erzählname ist nur `appearance`.
4. **Preisherkunft (schlank):** Jede Zahl hat genau einen Autor. Die Engine schreibt zuerst, wo der Inhalt eine Regel hat (Ausrüstungsliste, Warenwert, Ankauf 75/50 %, Kanon). Diese stehenden Verträge liegen vor der Erzählung für Planner, Erzähler und UI gleich vor. Der Erzähler setzt Zahlen nur, wo die Engine keine hat; sie werden einmal mit Zitat erfasst und nie überschrieben.
5. Verträge entstehen an **drei Quellen**: Engine (stehend, Kanon, Lohn, Beute), Spieler (Planner oder UI: `agree`/`propose`/`give`/`decline`) und Gegenseite in der Erzählung (Extractor: `deal.offer`/`deal.answer`/`deal.gift`). Gebucht wird an **zwei Zeitpunkten mit derselben Funktion**: vor der Erzählung, wenn der Spieler zustimmt, und nach der Extraktion, wenn die Gegenseite einem Angebot des Spielers zustimmt.

**Spielgefühl** (Freitext, alles ohne Karte und ohne `#pay`):
```
Spieler:  Ich nehme einen Heiltrank.                    → gebucht vor der Erzählung, −24 Gold
Mirelle:  „Vierundzwanzig, wie für jeden.“ Sie stellt die Phiole auf den Tresen.
Spieler:  Und was gibst du mir für die sechs Wolfsfelle?
Mirelle:  „Sechsunddreißig. Mehr zahlt dir in Glassmere keiner.“   (Engine-Ankauf, vorher bekannt)
Spieler:  Abgemacht. Und für 100 Gold nehme ich den feinen Dolch.  → Verkauf gebucht; Angebot 100 offen
Mirelle:  „Hundertzehn, und ich schleif ihn dir noch.“             → Gegenangebot 110 im Korridor
Spieler:  Einverstanden.                                          → −110, Dolch gehört Alaric
HUD:      Heiltrank −24 · Felle +36 · Feiner Dolch −110 · Beutel 152 Gold
```

---

## 1. Wer entscheidet was? Übergabetabelle

| Gegenstand | Spieler (Text/UI) | Planner | Engine vor Erzählung | Narrator | Extractor | Engine nach Erzählung / Fold | HUD | Folgezug / Revision |
|---|---|---|---|---|---|---|---|---|
| Angebot/Sortiment | fragt, sieht Theke | sieht `DEALS` im Katalog | projiziert stehende Verträge (Ware, Ankauf, Kanon, optional Grundbedarf N2) | erzählt sie; erfindet Ware nur ohne Engine-Artikel | `deal.offer` nur für anwesende Gegenseite ohne Engine-Artikel | legt `deal.proposed` mit `origin: narrator` an | Thekenliste = dieselben IDs | Erzählerverträge gelten für die Szene; stehende werden neu projiziert |
| Preis | nennt nur bei eigenem Angebot eine Zahl | übernimmt Spielerzahl mit `quote` | Engine-Zahl (Liste, Wert, Ankauf, Kanon) | spricht die Zahl aus dem Block | Erzählerzahl nur für eigene Verträge, Gegenangebot als `deal.answer counter` | prüft Literal im Text und Korridor (N5); überschreibt nie | zeigt Zahl und Herkunft | neue Zahl = neuer Vertrag (`supersedes`, ENT-429) |
| Warenidentität | nennt Namen | wählt Vertrags-ID (Katalog enthält `appearance`) | `sku` bzw. Objekt-ID im Posten | nennt frei | `deal.name {deal, appearance}`; für eigene Ware `goods`-Klasse aus fester Liste | `object.sku/goods/appearance` beim Anlegen | Name + Klasse („zählt für Auftrag“) | Objekt behält `sku/goods`; Name ist Darstellung |
| Menge | sagt oder klickt | `units` | Bestand: Los oder `unit_gold` je Stück | – | `qty` im Erzählervertrag | `settle` prüft Rest des Loses | Mengenwahl | Restlos bleibt offen |
| Zustimmung | spricht oder klickt | `agree {deal, units}` / `propose` / `give` / `decline` | prüft nur Struktur: Vertrag lebt, Partei da, Ort, Menge, Grenze | darf keine Zustimmung erfinden | `deal.answer` der Gegenseite auf Spielerangebot | Gegenseite stimmt zu → 2. Buchungszeitpunkt | Klick = `agree` | Zustimmung steht im Vertragskopf (`consent`) |
| Buchung | – | – | `settle()` für Spielerzustimmung | erzählt Gebuchtes (BOOKED) | – | `settle()` für Gegenseitenzustimmung und NSC-Geschenke | Quittung | Kopf + Posten im selben Nachrichtensatz |
| Lieferung/Leistung | – | z. B. `rest` | Wirkung je Posten: Unterkunft, Mahlzeit, Heilung 30 %, Unterricht, Überfahrt | erzählt | – | fällige Posten (`due`) bei Anfertigung | Wirkungszeile | Leistung ≠ Zahlung (A14) bleibt |
| Eigentum danach | – | – | `owner` im Posten | – | darf `holder` bewegen, nie `owner` | Fold setzt `owner` | Besitzanzeige | TAKE fremden Eigentums wird Kaufvorschlag oder Ablehnung |

---

## 2. Datenmodell

### 2.1 Vertrag und Posten
```
deal  = { id, kind, at, turn, minute,
          parties: [ 'pc', 'npc.mirelle' ],
          legs: [ Leg ], status: 'proposed'|'agreed'|'settled'|'void', void_reason?,
          standing?: true,               // Engine-Projektion, nicht gespeichert (deterministische ID)
          lot: 'whole'|'unit',           // ganzes Los oder Stückpreis (unit_gold)
          valid: 'scene'|'day'|{until},  // Ablauf
          origin: { price: 'engine.list'|'engine.value'|'engine.resale'|'engine.canon'|'engine.table'|'narrator'|'player'|'quest',
                    by: 'engine'|'narrator'|'player', quote?, turn },
          consent?: { by, via: 'ui'|'text'|'answer'|'engine', turn, limit_gold? },
          supersedes?, links?: { quest?, claim?, needs? } }
Leg   = { from, to, gold? | unit_gold? | object?+qty | ware?: { sku, qty, goods?, appearance? }
          | service?: { kind: 'lodging'|'meal'|'healing'|'training'|'passage'|'info'|'other', units?, when: 'now'|'held' },
          due?: minute, done?: true }
kind  ∈ trade · service · payment · gift · wage · reward · share · fee · loot · seizure · return · commission
```
- **Objekt:** neu `owner` (Partei oder `null` für Herrenloses), `sku` (Engine-Artikel oder `n:<slug>` für Erzählerware) und `goods` (Klasse aus `rules.items.goods`, fest beim Anlegen). Heute fehlen alle drei. Es gibt nur `holder`, `had_pc` und `laid_by_pc` (`src/v4/domain.js:199-245` [C]).
- **Stehende Verträge** sind Projektionen wie heute `counterQuotes` (`src/v4/counter.js:170-223` [C]). Die ID ist deterministisch: `deal.s.<hash(ort, partei, sku, tag)>`. Gespeichert wird nur der Schnappschuss im Kopf `deal.settled`. So bleibt es bei „kein gespeichertes Ladeninventar“ (ENT-417/486, `counter.js:1` [C]).

### 2.2 Events und Fold
| Event | Wer schreibt | Fold |
|---|---|---|
| `deal.proposed {deal}` | Engine (Kanon, Lohn bei Questannahme), Planner (Spielerangebot), Extractor-Intake (Erzählerangebot) | `state.deals[id]` |
| `deal.answered {id, answer: accept/refuse/counter, gold?}` | Extractor-Intake | Status, bei `counter` neuer Vertrag mit `supersedes` |
| `deal.named {id, appearance}` | Extractor-Intake | nur Darstellung |
| `deal.voided {id, reason}` | Engine (Ablehnung, Ortswechsel, Ablauf) | Status `void` |
| `deal.settled {deals:[Schnappschuss], net:{pc:-27,…}, purse:{pc:[vorher,nachher]}}` + Posten | **nur `settle()`** | in einem gestaffelten Schritt (wie heute `foldChat` für Kartenabschluss, `src/host.js:199-214` [C]); Kopfsumme = Summe der Posten, sonst Abbruch (`foldBlock`) |

- **Was entfällt:** `state.offers`, `state.decisions` der Arten purchase/sale/payment, `state.credits`, die Kartenrouten, `offer.created/closed`, `decision.*` für Handel und `transaction.completed` (wird Kopf). `state.services` bleibt nur als Wirkungsspeicher (Unterkunft, gehaltene Behandlung).
- **Kopf und Posten statt neuer Postenarten:** Die Posten bleiben `coin.changed` mit `value` und `delta` (heute schon gegen den Fold geprüft, `src/host.js:160-162` [C]), `object.moved` und `service.granted`. Neu ist nur der Kopf davor. Ab Regelsatz 3 gilt: kein `coin.changed` und kein Eigentumswechsel ohne Kopf in derselben Nachricht. Das prüft auch der Prüfer `tools/replay/mechanical_invariants.mjs`.
- **`owner` braucht kein neues Eventfeld.** Der Fold leitet es ab: Wer ein Objekt in die Hand bekommt (`object.moved` an eine Entität, die kein Gruppenmitglied ist), dem gehört es. An einen Ort gelegt bleibt es, wessen es war. Probe [C]: 8 Zeilen in `domain.js`/`commands.js`. Ergebnis: B03 ist geschlossen, und `npm test current` bleibt bei **5.017/5.017 grün** (§6.3).

### 2.3 Revisionsfestigkeit (ENT-470)
| Fall | Verhalten |
|---|---|
| Buchung vor der Erzählung (Spielerzustimmung) | Kopf und Posten stehen im Satz der **Spielernachricht**. Swipe oder Regenerate erzählt neu und bucht nicht erneut. Der Erzähler bekommt die Zeile „BOOKED“ (heute schon `bookedSince`, `src/host.js:376-392` [C]). |
| Buchung nach der Extraktion (Gegenseite sagt zu) | Der Satz liegt in der **Antwort je Swipe** (`src/host.js:7-9` [C]). Ein Swipe, in dem der Händler ablehnt, hat keine Buchung. Übergabe erzählt erst der Folgezug (Kanon L149, VERBINDLICH seit .185, bleibt). |
| Edit der Spielernachricht | Wie heute `inputRecordError` (`src/host.js:89ff` [C]): Plan und `settle` laufen neu. |
| Löschen oder Edit davor | `purse:[vorher,…]` im Kopf passt nicht mehr, also `foldBlock` wie heute bei `coin.changed`. |
| Stehender Vertrag hat sich inzwischen geändert (Tag, Restock) | Unerheblich: Der Fold bucht den Schnappschuss des Kopfs, nicht die Projektion. |

---

## 3. Ein Basismechanismus: Zuordnung der Forschungsbereiche

| Bereich | Mechanismus | Echte Sonderlogik, die bleibt |
|---|---|---|
| Kauf, Verkauf, Mengen, Teillose | stehender oder erzählter Vertrag + `agree {units}` + `settle` | Losregel (`lot`/`unit_gold`) |
| Angebote, Preise, Qualitätsstufen | `origin` + Engine-Artikel (`sku` mit Basis, Qualität, Rang) | Preisformeln (`gearRetailPrice`, `valueOf`, Ankauf `counter.js:114-133` [C]) |
| Feilschen | Spielerangebot `propose` → `deal.answer` (accept/refuse/counter) | Korridor für Engine-Artikel (N5) |
| Dienste, Unterkunft, Mahlzeit, Reisen | `service`-Posten mit Wirkung | Wirkungen: Unterkunft 1.440 min, Heilung 30 %, Unterricht (`trainingOfferWhy`), Überfahrt als Anspruch, den `go` verbraucht |
| Questlohn, Gruppenanteil, Warenübergabe | Lohnvertrag bei Annahme; Abgabe = `settle` aller Posten | Beweisprüfung der Quest (`goalState`), Anteilsregel |
| Geschenke, freie Zahlungen | `give` (Spieler, sofort) oder `deal.gift` (NSC, 2. Zeitpunkt) | Abgleich mit dem Zitat für Spielerbeträge (ca. 30 Zeilen) |
| Kombinationen | ein `settle` je Ortsschritt, alle oder keiner | Reihenfolge über die Ortsschritte (`commandSequence`) |
| Abbruch, Ablehnung | `decline` / `deal.voided`; stehende Verträge unberührt | – |
| Beute, Zwang, Kapitulation, Fracht | Engine-Verträge `loot` / `seizure` / `return` / `trade` | `mayTake` (`envelope.js:83-93`), Kapitulationsregeln |

Was nicht hineinpasst [E]: Das **Lesen der Gegenseite aus der Prosa** (Angebot, Antwort, Geschenk) bleibt ein Extractor-Befund. Das Modell macht ihn typisiert und überall gleich, beseitigt ihn aber nicht.

---

## 4. Pflichtszenarien

Normaler Textzug: Planner (P), Narrator (N) und Extractor (X), also 3 Aufrufe. „+0“ heißt: kein Zusatzaufruf gegenüber einem beliebigen Textzug.

**S1 Heiltrank per Freitext.**
- *Eingabe:* „Ich nehme einen Heiltrank.“
- *Ablauf:* Die Alchemistin hat `trade: herbs`. Bei Szenenbeginn projiziert die Engine `d1` (Heiltrank ×5, je 24, `engine.value`). Planner: `agree {d1, 1}`. `settle` vor der Erzählung. N erzählt die Übergabe.
- *Aufrufe:* 3 (+0), UI 0.
- *Gebucht:* Kopf `trade`, −24, `object.created` mit sku `item:healing_potion`, owner pc.
- *Risiko:* Zwei Tränke im Katalog führen zur Rückfrage mit Auswahlknöpfen. Nennt der Erzähler einen anderen Preis, bleibt das Buch bei 24, und der Folgezug bekommt die Korrektur.
- *Heute:* „WANTS … no price is known“, ≥ 6 Aufrufe in 2 Zügen [N R4 §2.1]. Die Wurzel ist, dass Planner und Erzähler `counterQuotes` nicht sehen [N R8 1.4].

**S2 Drei Rationen für SUPPLY (B07).**
- *Mit N2 (Grundbedarf):* Stehender Vertrag beim Krämer mit sku `goods:ration`, `goods: provisions`, 1 je Stück. Planner: `agree {d, 3}`. Das Objekt bekommt `goods: provisions`, auch wenn der Erzähler es „three hardtack parcels, sealed in oil-paper“ nennt.
- *Ohne N2:* Der Erzähler nennt das Los. X liefert `deal.offer` mit `goods` aus fester Liste. Kauf im Folgezug.
- *Abgabe:* Der Lohnvertrag (seit Annahme) enthält die Posten pc→Gilde 3 × Klasse provisions, Gilde→pc 45 und gegebenenfalls Anteile. Er wird nur nach Beweis gebucht, und zwar atomar. Damit entfällt die Reihenfolgefrage give/turn_in (heute `deskHandover`, `commands.js:530-545` [N]).
- *Aufrufe:* 3 (mit N2) bzw. 6.
- *Probe E3 [C]:* Klasse am Objekt → 7/7 Namen zählen. Ohne Klasse → 0/7, kein Namens-Fallback (heute zählt nur 1/7).
- *Risiko:* Der Extractor klassifiziert falsch. Gemildert wird das, weil die UI die Klasse vor dem Kauf zeigt. Gefundene oder erbeutete Objekte brauchen die Klasse bei `object.new`, sonst bleibt dort ein Namensurteil.

**S3 Monsterteile und Beutewaffen (T88, L61).**
- *Ablauf:* Ein Käufer mit `trade: loot` hat stehende Ankaufverträge je gehaltenem Objekt (75/50 %, `engine.resale`). Planner, Erzähler und UI sehen sie schon vor der Erzählung. Bei T88 wären das 123 Gold für 11 Posten [N R5 E08]. „Deal“ führt zu `agree` auf das Los oder `units`.
- *Erzählergebot 37 für Engine-Artikel:* liegt außerhalb des Korridors 70–130 % (N5) und wird nicht erfasst. Bei L61 (Gildenschreiberin ohne Gewerbe) ist das Erzählgebot 7 ein eigener Vertrag `origin: narrator`.
- *Aufrufe:* 3 (+0), UI 0.
- *Gebucht:* Kopf `trade`, +Gold, `object.moved` → Käufer, owner Käufer.
- *Risiko:* Die Prosa nennt weiter 37. Das Buch und die UI sagen 123, die Abweichung fällt zugunsten des Spielers aus.

**S4 Ausrüstungsladen mit Erzählnamen (L14).**
- *Befund [C, Probe `e4_l14_pre.mjs`]:* Der Schmied entsteht erst in der Erzählung idx 8. Vor der Erzählung gibt es keinen Händler und kein Angebot, im Inhalt aber das Gewerbe `smith` (`rules.settlements.trades`).
- *Mit N6 (Gewerbesitz):* Der Planner gibt `go {scene, trade: 'smith'}` als Aufzählungsfeld statt Wortliste. Die Engine projiziert stehende F-Verträge für den Sitz `trade:smith@loc.glassmere` vor der Erzählung, also 80/80/140/48 je Stück. Der Erzähler bekommt `DEALS`. X bindet `npc.the_old_smith` an den Sitz und meldet `deal.named {d2, "River Blade"}`. „I buy the River Blade“ wird `agree {d2}` (der Katalog zeigt `appearance`) und bucht −80.
- *Ohne N6:* Im Erstkontakt bleibt die L14-Abweichung in der Prosa. Ab dem Folgezug sind die Verträge da. Die Erzählerzahl 8 liegt außerhalb des Korridors und wird nie gebucht.
- *Aufrufe:* 3 (+0).
- *Risiko:* siehe §8.

**S5 Feilschen.**
- *Eingabe:* „Für 100 Gold nehme ich den feinen Dolch“ (Liste 120).
- *Ablauf:* Planner `propose {deal d3, gold 100, quote}`. Das ergibt Vertrag p7 mit `consent {limit 100}` des Spielers.
- *Antworten:* Der Händler sagt zu → X `deal.answer {p7, accept}` → `settle` nach der Extraktion; die Übergabe erzählt der Folgezug. Gegenangebot 110 → neuer Vertrag p8 (Korridor 84–156) → „Einverstanden“ → `agree {p8}`. Ablehnung → `void`.
- *Aufrufe:* 3 je Verhandlungsrunde.
- *Risiko:* X ordnet die Antwort falsch zu oder übersieht sie. Das ist die Bruchstelle (§8).

**S6 Unterkunft und Abendessen (L77).**
- *Eingabe:* „Ich nehme ein Zimmer und esse zu Abend.“
- *Mit N2:* `agree` auf die Wirtshausverträge Zimmer 2 und Mahlzeit 1. Ein `settle`: −3, Unterkunft `{at, until +1440}`, Mahlzeit. Danach „Ich gehe schlafen“ → `rest` nutzt die Unterkunft. Bezahlen löst die Rast nicht aus (A14).
- *L77* („I head to a busy inn for supper“): Planner `go {inn}` + `agree {sku: svc:meal}`. Die Engine löst nach dem Gang zum Mahlzeitvertrag des Wirts auf und bucht 1. Der Erzähler erzählt das Bezahlen statt einer Überschreitung.
- *Aufrufe:* 3 (+0). Ohne N2 sind es 6, und L77 bleibt wie heute ein Hinweis ohne Buchung.

**S7 Trinkgeld oder Auskunft (I47/I52).**
- *Eingabe:* „Ich gebe ihm ein Gold für die Auskunft.“
- *Ablauf:* Planner `give {to, gold: 1, quote: "ein Gold"}`. Die Engine prüft: Zitat ⊂ Eingabe, Zahl = 1 (`goldEvidence`). `settle` vor der Erzählung, Kopf `payment`. **Keine Karte, kein `#pay`** (N3).
- *I52* („One gold for this afternoon?“) ist ein Angebot für einen Dienst: `propose`. Volker lehnt ab (Kupfer) → `deal.answer refuse` oder Ablauf zum Szenenende. Gold bleibt 60. Kupfer ist im Schema nicht darstellbar.
- *Aufrufe:* 3 (+0). Heute 3 + `#pay` + ein weiterer Zug für die Schilderung [N R3].
- *Risiko:* Ob „Trinkgeld“ oder „Angebot“ vorliegt, entscheidet der Planner. Die einzige strukturelle Schranke ist das Fragezeichen (eine Regel).

**S8 Questlohn, Gruppenanteil, Warenübergabe (I265, B07).**
- *Ablauf:* Der Lohnvertrag entsteht bei `quest.accept` (Gilde→pc 145, Bedingung Beweis). Die Anteilsposten pc→Lisbet 72 kommen aus der Gruppenvereinbarung. Die Abgabe bucht ein `settle`: 120 → 193 wie im Original [N R5 §3]. Ein `give` an die Schreiberin mit Objekten, die Posten des offenen Lohnvertrags sind, wird zur Zustimmung zu diesem Vertrag, nicht zu einer eigenen Bewegung.
- *Aufrufe:* 0 (Gildenpanel) bzw. 3.
- *Risiko:* gering. Der Weg ist schon heute engine-kanonisch (13/13 korrekt).

**S9 Geschenk.**
- *PC→NSC:* `give {gold|object, quote}` → `settle` gift. Das Eigentum geht an den NSC.
- *NSC→PC:* X `deal.gift {from, gold|object, said}` → `settle` nach der Extraktion (begünstigend, keine Zustimmung nötig). Nacherzählungen fängt die Liste `SETTLED THIS SCENE` im Extractor-Kontext ab (Link auf den Lohnvertrag).
- *Aufrufe:* 3.
- *Risiko:* Gold-Geschenke vom NSC bleiben eine Erzählerzahl.

**S10 „Ich verkaufe die Felle, kaufe ein Seil und nehme ein Zimmer.“**
- *Ablauf:* Planner: drei `agree`, gegebenenfalls mit `go` dazwischen. Je Ortsschritt ein `settle` mit Nettorechnung (+36 −1 −2). Der Erlös deckt also den Kauf im selben Schritt.
- *Fehlt das Zimmer:* Am Ort wird nichts gebucht, und eine Rückfrage nennt den Grund („Zimmer nicht verfügbar; Felle und Seil trotzdem?“, mit Auswahl). So ist es kanonkonform: keine stillen Teilkäufe (A3).
- *Aufrufe:* 3.
- *Heute:* Schritte buchen einzeln, ohne Rückabwicklung [N R2 §2]. Die UI kann nur eine Person und eine Richtung [N R4 §3].

**S11 „Zu teuer, ich gehe.“**
- *Ablauf:* `decline` + `go`. Erzähler- und Spielerverträge der Szene werden `void`. Stehende Verträge bleiben, weil sie Projektionen sind.
- *Kein Thekensperre:* Es gibt keine offenen Kaufentscheidungen mehr. Damit entfällt die Sperre `counter.js:69-74` [C].
- *Rückkehr:* dieselben stehenden Preise (gleicher Tag), Restock nach 1.440 min wie ENT-486. Erzählerverträge erzählt der Erzähler gegebenenfalls neu (ENT-429).
- *Aufrufe:* 3.

**S12 Besitz nach Verkauf (B03/L71).**
- *Probe E2 [C]:*
  - Fold des Originals linn bis idx 37: Federn und Kralle liegen in der Halle (`holder loc`), `owner = npc.glassmere_clerk`.
  - B03-Versuch: TAKE → `refused, reason owned`, Halter bleibt das Regal, Gold 88 → 88.
- Die Erzählung darf weiter „auf den Tresen legen“. Das ändert den Halter, nicht das Eigentum.
- *Restrisiko:* Ein erzähltes Zurückgeben („Yours till you say otherwise“) als `deal.gift` würde schenken. Abhilfe: Ein Geschenk des NSC an Ware, die er in derselben Szene gekauft hat, wird nicht automatisch gebucht. Das ist eine Strukturregel über `links`, keine Wortliste.

**S13 Unikat und Anfertigung.**
- *Karte:* X legt `object.new` (owner Kartograf) und `deal.offer {object, gold 40, said}` an, `origin: narrator`. `agree` → owner pc. Es gibt keinen Restock.
- *Anfertigung:* Vertrag `commission`. Posten pc→Schmied Gold sofort, Schmied→pc `ware gear:sword:fine:F` mit `due`. Fällige Posten bucht die Engine, wenn Alaric anwesend ist. Material wird als Objekt-Posten verbraucht.
- *Voraussetzung:* Nutzerentscheidung zur Herstellung (HANDEL-08). Der Erweiterungspunkt ist nur `leg.due`.

**S14 UI-Theke und Freitext abwechselnd.**
- Gleiche Vertrags-IDs, gleiche Preise, dieselbe `settle`. Unterschied: Text 3 Aufrufe, UI 0 (Routine bei ruhigem PULSE).
- Die Labelbindung (`tradeRoutine`, Labelvergleich `runtime.js:965-985` [N]) schrumpft auf Vertrags-ID + Revision.
- *Heute* liefern Theke und Erzählung je nach Reihenfolge verschiedene Preise derselben Ware: 24 vs 8/60 [N R8 1.4].

**S15 Swipe, Regenerate, Edit.**
- Siehe §2.3. Probe der Eigentumsableitung: Der volle Fold der Originale läuft ohne Fehler (E2).
- Eine Probe mit Kopf und Posten steht aus (E6).

**S16 Erweiterungen.**
- Regionale Preise: ein Faktor in der Projektion (`origin: engine.list×region`).
- Rang E/D: `sku` mit Rang; `gearRetailPrice` kennt E schon mit Marktfaktor 2,5 [N R1 §2.1].
- Seltene Händler: Händlerfeld `stock: [sku…]`.
- Material: Klasse `material`, Ankauf 75 %, als Posten in `commission`.
- Keiner dieser Fälle braucht eine neue Buchungsart.

---

## 5. Prompts, Rollen, Modellaufrufe

| Rolle | Fliegt raus | Kommt hinein | Netto [E] |
|---|---|---|---|
| Planner | Handelsregeln MECH 7e/8/8-trade/8a, Handelsteile ORDER/HANDOVER, Beispiele Fährmann/Fische/Stiefel/Bett/Münze/Zoll, Kommandotexte pay/buy/sell/offer.accept (zusammen ≈ 9 k Zeichen T + ≈ 2 k H [N R3 §2.1]); dazu GEAR MARKET im Katalog (1.823 Zeichen [N]) | Kommandos `agree/propose/give/decline` mit 3 Beispielen (≈ 1,8 k Zeichen); Katalogzeile je Vertrag | −2,0 bis −2,5 k Token je Aufruf |
| Extractor | Deltatypen `offer`, `bid`, `coin.gift`, OFFER_LINE, FORMAT_RULES Handel, Regeln #3/#4/#8/#25/#26 (≈ 6,7 k T [N]) | `deal.offer/answer/name/gift` (≈ 1,8 k Zeichen); Kontext: offene Verträge mit IDs, SETTLED THIS SCENE | −1,1 bis −1,4 k Token |
| Narrator | GEAR MARKET 3.384, PRICES 513, PENDING TRADE 342 (bedingt [N]); TRADE/COIN-Absatz | Block `DEALS HERE` (≈ 150 + 60 Zeichen je Vertrag) und zwei Sätze: „Zahlen aus DEALS sprechen, keine eigenen für dort gelistete Ware; nichts gilt als bezahlt, was nicht BOOKED ist“ | ≈ 0 in Zügen ohne Handel, −0,6 k in Ausrüstungszügen |

Pro Textzug sind das etwa −3 bis −4 k Token von ≈ 40 k Input. Die Obergrenze ist der T+H+M-Anteil von 18 % [N R3].

| Szenario-Typ | heute | V2 |
|---|---|---|
| UI-Routine (S1/S3/S14) | 0 [N] | 0 |
| Freitext, Engine-Vertrag vorhanden (S1, S3, S6 mit N2, S10) | 3, ohne Angebot ≥ 6 über 2 Züge [N R4] | 3 |
| Freitext, Erzählerpreis nötig (S2/S6 ohne N2, S13) | 6 über 2 Züge | 6 über 2 Züge |
| Freie Zahlung (S7) | 3 + `#pay` + erzählter Folgezug | 3 |
| Feilschrunde (S5) | 3 + ggf. Karte | 3 je Runde |
| Questabgabe (S8) | 0 (Panel) | 0 |

Reparaturaufrufe bleiben auf ungültiges JSON beschränkt. `amountErrors` → `plan_repair` (`interpret.js:280-431` [N]) entfällt.

---

## 6. Code und Tests

### 6.1 Die 44 Buchungspfade (R2 §1) unter V2
| Gruppe | Pfade (#) | Anzahl | Wird zu |
|---|---|---:|---|
| A Spielerzustimmung vor der Erzählung | 1, 2, 3, 7, 9, 10, 11, 12, 14, 17, 18, 19, 25, 26 | 14 | `agree/give/propose` → `settle` |
| B Gegenseite sagt in der Erzählung zu | 4, 32, 33, 34, 35, 36, 37 | 7 | `deal.answer/gift` → `settle` (2. Zeitpunkt) |
| C Engine-Autorität | 5, 29, 30, 38, 39, 40, 41, 42 | 8 | Engine-Vertrag → `settle` (Autorisierung bleibt Domäne) |
| D Leistung mit Wirkung | 15, 16, 43, 44 | 4 | `service`-Posten + Wirkung |
| X entfallen | 20–24 (Kartenrouten), 31 (Altlohn) | 6 | – |
| N nicht wirtschaftlich | 6 DROP, 8 USE, 13 DECLINE, 27/28 Auftragsschein | 5 | Halterwechsel/Verbrauch ohne Eigentumswechsel |

**Ergebnis:**
- 39 wirtschaftliche Pfade enden in **einer** Buchungsfunktion mit drei Zustimmungsquellen und vier Wirkungsarten. 6 Pfade entfallen.
- Heute gibt es 20 `coin.changed`-Emitstellen in 9 Dateien, dazu 12 `transaction.completed` und 16 `object.moved` [C, grep]. Unter V2 gibt es eine wirtschaftliche Emitstelle. Nichtwirtschaftliche `object.moved` (Ablegen, Welt) bleiben.
- Die TAKE-Behandlung (`commands.js:2124-2241` [C]) hat heute 12 Sonderzweige (Beutewörter, Lager, Ware im Angebot per `wantedLines`, Duplikat, Kauf in derselben Nachricht, Verwahrer …). Davon bleiben Zugang (Behälter, Leiche, Ort) und eine Eigentumsprüfung.

### 6.2 Die 136 Sonderfallmechanismen (R1 §6) unter V2 [C, `v2_mechanisms.mjs`, Zuordnung = Wertung]
| V2-Schicksal | Anzahl | Zeilen | Herkunft |
|---|---:|---:|---|
| D entfällt durch das Datenmodell (owner, sku/goods, Vertragsstatus, Posten mit Richtung und Wirkung, eine `settle`) | 75 | 642 | E 38, T 31, B 6 |
| P entfällt durch die Preisherkunft (Engine-Zahl zuerst, nie überschrieben) | 15 | 532 | E 15 |
| Z entfällt durch das Zustimmungsmodell (ID + Menge, keine Karten) – **braucht N3/N4** | 41 | 715 | B 39, E 1, T 1 |
| R bleibt als Domäne: `giftFree` (verkleinert), `trainingOfferWhy`, Trainingszeile, `creativeGearProfile`, PRICE_QUESTION | 5 | 130 | – |

Ehrlich gelesen: Das Datenmodell allein trägt 55 % der Mechanismen, aber nur 32 % ihrer Zeilen. Die Zeilenmasse hängt an Preisherkunft und Zustimmungsmodell, also an Nutzerentscheidungen.

### 6.3 Entfällt, bleibt, neu
| Modul | heute | V2 |
|---|---:|---|
| `src/v4/finance_evidence.js` | 753 [N] | entfällt ganz (Zitatabgleich ≈ 30 Z. über `economy.js goldEvidence`) |
| `src/v4/native_pay.js` | 146 [N] | entfällt (N3) |
| `src/v4/trade.js` | 1.311 [N] | entfällt. Kern (`bookPurchase` 826-951, `bookSale` 1144-1217, `bidSale`, `linePrice/pickLines/pricePositions` 220-277, Behandlung 953-1035) geht in `deal.js` auf. |
| `src/v4/world.js` Handelspfad (`offerLines` 5218-5519, `bid` 5664-5770, `giftFree` 4104-4255, `saleCard/sale` 5854-5913 …) | ≈ 936 [N R7] | −830 bis −880 |
| `src/v4/commands.js` Handler pay/buy/sell/offer.accept/decline + Helfer 133-418, 760-849 | ≈ 860 [N R7] | −600 bis −650 |
| `src/v4/interpret.js` 272-453 | ≈ 182 [N] | −150 |
| `src/v4/counter.js` | 246 | Wortlisten `ROLE_TRADES`, `shopKind`, `venueOf`, `SHOP_NAME` (≈ 80) entfallen über ein typisiertes Feld `trade`. Projektion, Ankauf, Restock und Panel bleiben. |
| `items.js` (`standardGearFields`, `gearOfferWhy`, `priceAudit`, Rang aus Namen), `settlement.js` (`gearTradeTurn`/`venueStep`), `planner.js` 845-871 | ≈ 110 | entfällt |
| UI-Bindung (`trade_input.js` Label/Routine, `ui_trade.js` klassisches HUD optional, Composer- und Laufzeit-Labelvergleich) | ≈ 250–400 | −150 bis −300 |
| `domain.js` Fold für offers/decisions/transaction | ≈ 100 | ersetzt |

- **Summe entfällt:** ≈ 3.600–4.400 Zeilen [E].
- **Neu:**
  - `deal.js` 650–800: Schema, `settle`, Projektion, Korridor, Wirkungsverteiler;
  - Handler 150–250;
  - Extractor-Eingang 150–200;
  - Fold 100–150;
  - Gewerbesitz 60–100;
  - UI 100–150;
  - Umstellung der Engine-Zahler (Gilde, Gruppe, Beute, Kapitulation, Fracht), etwa 150 geänderte Zeilen.
  - Zusammen ≈ 1.350–1.850.
- **Netto** −2.000 bis −2.900 Zeilen, das sind 30–40 % von ≈ 7.000 [E]. Bleiben: Preisformeln, Ankauf/Restock, Gilde/Quest-Beweis, Gruppenanteile, Wirkungen, Theken-UI.

### 6.4 Tests ohne großflächige Anpassung
- **Probe [C]:** Eigentum im Fold abgeleitet, ohne neues Eventfeld (`v2_probe.patch`). Ergebnis: Stufe K 1.142/1.142, Stufe B 536/536 und `npm test` (current) **5.017/5.017 grün**, 210 s.
- **Gegenprobe [C]:** Wird `owner` als Eventfeld an `object.moved` gehängt, fällt `trade_hud_207` „User08 M61“ (Tiefenvergleich der Originalevents). Ein vorgezogener Ablehnungsgrund bricht außerdem den Textabgleich `/for sale/` in `pilot01_review_d5_provenance`. Folgerung: Bestehende Eventformen nicht ändern, Neues ableiten oder als zusätzlichen Kopf schreiben.
- **Strategie:**
  1. Posten-Events bleiben in heutiger Form. Die Invariantentests (a) zu Beutel, Besitz und Menge lesen weiter.
  2. V2 läuft als Regelsatz 3 nur für neue Kampagnen (Pre-Beta, V7). Die historischen (b)-Tests (Extractor-Preisbelege, Karten, Wortprüfungen; R7 schätzt 350–500 [N]) laufen bis zum Rückbaubeschluss nach V9/ENT-415 gegen Regelsatz 2.
  3. Neue V2-Tests nur für Invarianten: Kopf = Posten, Eigentum, Revision.
- **Preis:** Für die Übergangszeit existieren beide Wege. Die Zeilenersparnis entsteht erst mit dem Rückbau [E].

---

## 7. Kanon

**Bleibt erfüllt [E auf Basis N R6]:**
- V1 (Engine bucht), V3 (P nie geraten: mehrdeutig → Auswahl), V4 (Verträge ersetzen offers/decisions, stehende sind Projektionen), V5 (Gegenpartei, Rest und Grenze stehen im DEALS-Block), V6 (eine Buchungsgrenze, verschärft), V7.
- A1, A2 (weniger Bestätigungen), A3 (Angebot ≠ Zustimmung, keine stillen Teilkäufe durch `settle` alle oder keiner), A5, A6 (Grenze im `consent`), A7/ENT-429 (`supersedes`), A11, A12/ENT-309, A13, A14, A15.
- A16: Lohn für freie Arbeit wird als `wage`-Vertrag gespeichert und schließt damit die Lücke aus R8 4.6.
- A18/A19.
- W1/ENT-417: Gold; Standardware zum Engine-Preis; Kreatives einmal vom Erzähler; „beim Kauf keine erneute Preisinterpretation“.
- W2, W3, W4/ENT-23, W8, W10, ENT-486 (75/50 %, Restock).

**Nutzerentscheidungen (je mit Empfehlung):**

| # | Konflikt | Vorschlag | Empfehlung |
|---|---|---|---|
| N1 | ENT-430 „keine neue Handelsarchitektur“ | Vertragsbuch als neue Architektur in Regelsatz 3; Stufen: (1) Eigentum im Fold, (2) Kopf = Posten, (3) Verträge statt offers/decisions, (4) Rückbau | ja, gestuft. Stufe 1 ist ohne Testanpassung möglich (§6.4). |
| N2 | ENT-417 („Dienste liefert der Narrator“), Diskussion 15.12. („keine erfundenen Preislisten“), Handel 291 („keine Festpreise für nie angebotene Reiseware“) | Grundbedarfstabelle mit ≈ 12 Einträgen nach Siedlungsgröße: Zimmer, Mahlzeit, Bad, Ration, Seil, Fackel, Lampenöl, Wasserschlauch, Schlafrolle, Überfahrt | ja. Ohne sie bleiben S2, S6 und S10 zweizügig. |
| N3 | Kanon L149, ENT-41/42/425: freie Zahlungen nur über Karte und `#pay` | ausdrückliche Zahlungen und Geschenke des Spielers sofort buchen, Betrag aus dem Zitat; Mehrdeutiges über Auswahlknöpfe statt Karte | ja (II-B: 1 Karte, 0 bezahlt [N]) |
| N4 | ENT-425 verwarf „Planner-Betrag genügt“ | Zustimmung = Vertrags-ID + Menge, Preis immer aus dem Vertrag. Spielerbeträge nur bei eigenen Angeboten und Zahlungen mit Zitatabgleich. Keine Wortprüfungen der Zustimmung. | ja, nach Experiment E5 |
| N5 | ENT-439 (Liste = Orientierung), ENT-417 (Feilschen bleibt) | Für Engine-Artikel darf der Händler im Korridor 70–130 % abweichen (narrativ); Erzählerverträge sind frei | ja; Korridor als Inhaltskonstante |
| N6 | W9 (Kanon L134/L138/L309: Siedlungscharakter erzeugt keine Händler, Waren oder Preise) | Gewerbesitz: Nennt der Planner ein Gewerbe, das die Siedlung laut Inhalt hat, projiziert die Engine dessen Standardware vor der Erzählung. Den Händler bindet die Erzählung. | eng ja: nur Standardware, nur Gewerbe aus `rules.settlements.trades` |
| N7 | Kanon L149 (Engine-Shop ist eigener Alternativentwurf), L354 („Handel bleibt erzählter Zug“) | Stehende Verträge = die Thekenprojektion aus ENT-486, für alle Rollen sichtbar. L354 nachziehen: „Routinehandel darf still gebucht werden; Freitext bleibt vollwertig.“ | ja |

---

## 8. Stärken, Schwächen, Bruchstelle

**Stärken:**
- Eine Buchungsstelle und eine Invariante. Probe E1 [C]:
  - II-B: 14 Nachrichten mit Goldbewegung; in allen 12 mit `transaction.completed` gilt Kopf = Posten. Die zwei übrigen sind Beute.
  - Batch-Korpus (2.235 Fälle): 72 Fälle mit Gold, 69 Kopf = Posten, 0 Abweichungen, 3 Beute ohne Kopf.
  - Alle beobachteten Buchungen lassen sich also mit **einer** zusätzlichen Vertragsart (`loot`) ausdrücken.
- Eigentum und Warenklasse als Felder schließen B03, L71 und B07 strukturell (E2/E3 [C]), ohne Wortliste und ohne Änderung bestehender Events.
- UI und Freitext nutzen denselben Mechanismus, dieselben IDs und dieselben Preise (S14).
- Kombinationen werden atomar und netto gebucht (S10). Freie Zahlung ohne Karte (S7).
- Erweiterungen brauchen keine neuen Buchungsarten (S13, S16).
- Prompts schrumpfen um ≈ 3–4 k Token je Textzug [E].

**Schwächen:**
1. Für alles ohne Engine-Zahl bleibt der Extractor die Quelle des Vertrags. Betroffen sind Dienste ohne N2, Unikate, NSC-Gebote für Nicht-Standardware, NSC-Zusagen und Geschenke. Das Modell macht diese Befunde einheitlich und sichtbar, aber nicht richtiger.
2. Die Prosa kann weiter andere Zahlen nennen als das Buch (T88, L14). Das Buch bleibt konsistent, die Erzählung nicht zwingend.
3. Großer Umbau aller Goldpfade, auch derer, die heute fehlerfrei laufen (Gilde, Gruppe, Beute: 13/13 korrekt). In der Übergangszeit existieren zwei Regelsätze. Das Kaskadenrisiko „alles oder nichts“ (F4 [N R6]) besteht für die Stufen 2–3.
4. Neue Maschinerie: Gewerbesitz (N6), Korridor (N5), Klasse bei jeder Objekterzeugung. Wird N2 oder N6 abgelehnt, wird V2 im Erstkontakt zu „heutige Angebote, umbenannt“.
5. Die Zustimmung vertraut der Vertrags-ID des Planners (N4). Ein falsch gewählter Vertrag wäre ein P-Fehler, der sich nicht mit eingesparten Aufrufen verrechnen lässt [N R6 5.2].
6. „Alle oder keiner“ je Ortsschritt kann einen gewollten Teilerfolg blockieren. Dann braucht es eine Rückfrage.

**Bruchstelle (wo V2 am ehesten scheitert):** der **zweite Buchungszeitpunkt**. Was die Gegenseite erst in der Erzählung zusagt, kommt weiter über einen Extractor-Befund ins Buch: Gegenangebot, Zusage zum Feilschen, Zahl eines Erzählervertrags, NSC-Geschenk. Ordnet ein günstiges Modell `deal.answer` dem falschen offenen Vertrag zu oder übersieht es, entstehen dieselben Divergenzen wie bei T88. Sie sind dann nur besser protokolliert. Rückfallregel, falls E5 scheitert: NSC-Antworten werden nie direkt gebucht, sondern immer zu einem neuen Vorschlag, dem der Spieler zustimmt. Das ist sicher, kostet aber je Verhandlung einen Zug.

---

## 9. Falsifizierbare Offline-Experimente

| # | Eingabe / Originalfall | Erwartet | Abbruchkriterium | Stand |
|---|---|---|---|---|
| E1 Kopf = Posten über alle Pfade | II-B, Batch, Modern-Korpus; zusätzlich gestellte Fälle: Kapitulation (`surrender.js:412`), Gruppenanteil (`party_rewards.js`), Fracht (`delivery.js`), Zwang (`world.js:5803`) | jede Goldänderung des PC gehört zu genau einem Kopf, Kopfsumme = Posten; ≤ 12 Vertragsarten | > 2 % der Goldänderungen brauchen eine neue Sonderart, oder Kopf ≠ Posten in einem Fall | **vorab bestätigt** für II-B und Batch (`e1_ledger_probe.mjs`, `e1_batch_probe.mjs`); Modern und Sonderpfade offen |
| E2 Eigentum im Fold | B03 (`exp_b03_retake`), L59–L71-Fold; danach ganze Testprofile | TAKE fremden Eigentums abgelehnt, Halter unverändert; alle Tests grün | eine (a)-Invariante fällt, oder die Regel braucht Namensabgleich | **bestätigt:** B03 refused, L71 owner = Schreiberin, 5.017/5.017 grün |
| E3 Warenklasse am Objekt | Ivo bis I348 (`e3_supply_class.mjs`), 7 Proviantnamen; dann B07-Kette mit gestellter Extractor-Klasse | Klasse aus dem Vertrag entscheidet allein (7/7), ohne Klasse 0/7 | irgendein SUPPLY-Pfad braucht den Namen | **Teil 1 bestätigt**; Kette mit `deal.offer` offen |
| E4 Erstkontakt L14 mit Gewerbesitz | Fold linn bis idx 7; gestellter Planner `go {scene, trade:'smith'}`; gestellter Erzähler mit „Hunting Knife — 80 gold“, „River Blade — 80“; gestellter Extractor bindet `npc.the_old_smith` und meldet `deal.named`; Folgezug „I buy the River Blade“ → `agree` | Narrator-Block enthält die F-Liste vor der Erzählung; Buch 80; Katalog zeigt `appearance`; 0 Regex-Lesungen der Eingabe | Projektion braucht eine Wortliste auf Eingabe oder Ortsnamen, oder der Narrator-Block wächst um > 1 k Token | offen |
| E5 Zweiter Buchungszeitpunkt: Antwortzuordnung | Originalprosa T88 (M192–M198), L59/L61, I52, User32 M64–M68: jeder NSC-Preis- bzw. Antwortsatz wird von Hand gegen die in V2 dann offenen Verträge (mit IDs) annotiert; danach Zustandsautomat mit gestellten `deal.answer` | ≥ 90 % der Antwortsätze treffen genau einen offenen Vertrag; `supersedes` verliert nie einen angenommenen Vertrag | < 90 % eindeutig zuordenbar: dann gilt die Rückfallregel aus §8 | offen |
| E6 Atomarität und Revision | S10 mit drei Verträgen auf einer Kopie (alle verfügbar / Zimmer fehlt / Geld reicht erst nach dem Verkauf); dann Swipe nach Buchung vor der Erzählung, Swipe nach Zusage des Händlers, Edit der Spielernachricht, Löschen davor (Host-Szenarien wie `tests/v4/*swipe*`) | ein Kopf netto; bei Fehler nichts gebucht und eine Rückfrage; Swipe behält bzw. entfernt die richtige Buchung; Löschen → `foldBlock` | eine Doppelbuchung, ein Kopf ohne Posten, oder ein Teilerfolg ohne Spielerwissen | offen |

**Reproduktion:** `cd …/trade/design/probe_V2 && node e1_ledger_probe.mjs && node e1_batch_probe.mjs && node --test e2_b03_owner.test.mjs && node e2_l71_owner.mjs && node e3_supply_class.mjs && node e4_l14_pre.mjs && node v2_mechanisms.mjs`. Der Patch `v2_probe.patch` ist auf die Kopie `wt/avereth-engine` angewendet. Den Volllauf `node tools/test_profile.mjs current` in `wt/avereth-engine` protokolliert `e2_full_current.log`.
