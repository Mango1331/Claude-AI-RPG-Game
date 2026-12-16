# Aufgabe B · Gegenproben (Originalfälle, Szenarien, Fehlerkatalog) · Arbeitsnotiz

Worktree experiment/trade-architecture:avereth-engine, Branch experiment/trade-architecture, Stand nach 6ec3e77b. Kein Modell- und kein
Netzaufruf. Helfer: tests/v5x/gp_lib.js (A0-Kette, Prototyp-Zug mit A0-Anteil, Messung, Ergebniszeilen).

## Vorgehen A0-Arm
- Originalfälle: Fixture-Chat bis zur Nachricht (upTo), Fold auf den Originalstand, Nachricht nachspielen mit
  - Planner = Originalbefehle aus `cmd.interpreted` des Originalrecords (II-B trägt kein `plan.raw`);
  - Extractor = aus den angewendeten Ereignissen zurückgebaut, bzw. das Originaldelta aus `delta.rejected` (dort steht es roh);
  - T88: Rohantworten `plan.raw`/`extraction.raw` des Records.
- Produkt = .301 mit Stufe 0 (owner/goods). Historisches Verhalten vor Stufe 0 (.300) nur, wo ausdrücklich vermerkt.

## Vorgehen Prototyp-Arm
- `turn()` = playerPhase → A0-Anteil (Personen/Ort/Szene aus dem Originalrecord ohne Handelsereignisse) → replyPhase.
- Was der Prototyp an A0 abgibt (Quest-Abgabe, Gabe, Gang), spielt das Produkt selbst: die Prototyp-Records werden als
  Chatnachrichten angehängt (`appendTurn`), dann läuft A0 (`prepareGenerationAsync`) weiter.

## Moduländerungen (src/v5x) mit Grund

### M1 · settle.js/market.js: der erzählte Name ist Label, nicht Identität (Gegenprobe B07 F1)
- Befund vor der Änderung: Mit Label-Delta „three hardtack parcels, sealed in oil-paper, ties thrown in“ an der Fensterzeile
  `table.travel_rations` wurde das gekaufte Objekt so **benannt** (lineOf: `what = label`). Gegen den Originalvertrag ohne
  goods prüft A0 SUPPLY über das Kopfwort des Namens → „rations: 0/3“, die Ware ist nach `give` bei Serra (Stufe 0: owner
  Serra), kein Lohn → **P** (Prototyp, Erzähler folgt dem Buch). Zeile: exp/gp/rows_vorfix_b07/b07.json.
- Ursache im Grundmechanismus: Abweichung vom Entwurf §2.1 Nr. 4 („label … als Anzeige, nie als Identität“).
- Änderung: Objekt- und Zeilenname = Katalogname (`line.catalog`), das erzählte Label steht als `label` daneben
  (settle.js `nameOf`/`labelOf`, lineOf, Quote, Ankauf; market.js liest `l.label ?? l.what` und den Katalognamen zurück).
  Allgemein, keine Fallbehandlung, keine Wortliste.
- Nach der Änderung: B07 F1 v5x → K (Objektname „travel rations“, label = Erzählname, Abgabe 3/3, 325 → 370).
- Rest-Befund (A0, nicht Prototyp): `give` + `quest.turn_in` sind getrennte Akte. Scheitert die Abgabe aus einem anderen
  Grund, liegt die Ware bei der Schreiberin ohne Lohn (A0 B07-Original mit buchtreuem Erzähler: **P**). Der Prototyp
  übergibt die Abgabe an A0 (Questpfad unverändert, synthese S8) und erbt diese Lücke.

### M2 · market.js quoteBook: Kanonangebote nur an ihrem Ort (Gegenprobe B07 F7)
- Befund: In Rudds Laden standen die Gildenfibeln (offer.manuals.…guild_hall, Verkäufer Serra, nicht anwesend) im Buch, in
  TRADE HERE NOW und in OFFERS. Gebucht wurde nichts (A0 bookPurchase: „not at a Guild hall“), aber der Erzählerblock bot
  Ware eines Abwesenden an einem fremden Ort an (D-Risiko).
- Änderung: `o.at !== at` filtert auch Kanonangebote; die Anwesenheitsprüfung bleibt für Kanon ausgenommen.

### M3 · consent.js: „gesehen“ nur durch Tresen oder eigene Worte des Spielers (Gegenprobe L14 F1)
- Befund vor der Änderung (alte Regel, im Test als `sight:'shown'` erhalten): Was am Ende einer Spielerphase im
  Erzählerblock TRADE HERE NOW stand, galt im nächsten Zug als „gesehen“ (Notiz v5x.shown), ebenso jede Quote. Mit der
  Originalantwort L14 (Prosa: Pair of Throwing Slivers — 10 gold) und „I'll take one of the throwing slivers“ ohne Betrag
  buchte der Prototyp 48 Gold → **P** (wie A0 .301, das in derselben Lage ebenfalls 48 bucht).
- Ursache im Grundmechanismus: Die Blindgrenze ließ sich durch eine Anzeige an den *Erzähler* aufheben; ob der Spieler die
  Zahl je gesehen hat, hängt dann an der Preistreue des Erzählers (F1). V5 (Herkunft der Blindgrenze) meinte „Käufe ohne
  genannten Preis“.
- Änderung: Über der Blindgrenze bucht ein Kaufpreis nur, wenn der Tresen ihn gezeigt hat (`via:'hud'`), der Spieler den
  Betrag selbst nennt (goldEvidence auf dem *Spieler*text, kein Prosa-Abgleich) oder ihn gesetzt hat (Gebot, eigener
  Vorschlag). Auch eine Quote braucht zur Annahme den Betrag oder den Tresen. Die alte Regel bleibt als Option
  `sight:'shown'` nur für Vergleichsläufe. Zwei Unit-Tests (unit_consent, unit_pipeline) auf die neue Regel umgestellt, die
  alte Erwartung steht dort jetzt unter `sight:'shown'`.
- Kosten: Im reinen Freitext ohne Betrag kostet ein Kauf über der Blindgrenze einen Bestätigungszug (U7 berührt).
- Nach der Änderung: L14 F1 v5x → N (Quote 48, sichtbar).

### Hilfsänderungen ohne Produktwirkung (tests/v5x/gp_lib.js)
- `A0.replayUser`: eine HUD-Eingabe (avereth_action_input) wird auf den nachgespielten Verlauf umgestellt
  (`base_revision = actionPrefix`), sonst verweigert A0 jeden HUD-Zug als „Die Welt hat sich geändert“ (der Klick galt dem
  Originalverlauf; der Nachspielverlauf ist foldgleich, nicht bytegleich). Ein nicht ausgeführter Nachspielzug wirft jetzt
  (vorher lief L61 still mit einem verweigerten Zug 29 weiter). Systempaare (HUD-Tresenroutine L61 idx 31, Gildenabgabe
  I265 idx 161) werden zum Nachspielen als Spielereingabe geführt und danach wieder als Systemnachricht markiert.
- `turn()` zählt wie A0: HUD-Auswahl ohne Planneraufruf, Tresen-/Gildenpanel (`[SYSTEM …]`) ohne Erzähler und Extractor.
- `a0Part` nimmt Nachricht oder Record.

## Weitere Befunde (keine Moduländerung)

### B03 F3 + Extractor-Move an PC → **P in beiden Armen** (offen, Grundmechanismus)
- Lauf: L71-Antwort (F3: „Yours till you say otherwise“), Extractor `object.move` Federn/Kralle Schreiberin → pc.
- A0 .301 + Stufe 0: angenommen als Gabe (trade.js:534–546 „what the seller hands over is his to give“, .48); Stufe 0 setzt
  `owner = pc` beim Empfang. Linn hat Erlös 7 **und** Ware. Prototyp: Gaben NSC→PC sind bewusst A0-Pfad (synthese §2.2
  Nr. 3, README Abw. 11) → identisch P.
- Liegt die Ware schon am Ort (Originalablauf), lehnt A0 den Move ab (pc_inventory) → D; TAKE → N (A0) bzw. Quote owned (v5x).
- Keine Korrektur: Jede Prüfung „Gabe gleich nach Verkauf an denselben = Rückgabe“ wäre ein Sonderfall (X1-Verbot). Die
  allgemeine Regel der Synthese („object.moved ändert den Eigentümer nie“; Eigentum nur über Köpfe Kauf/Verkauf/Gabe) weicht
  von Stufe 0 ab („in die Hand = Eigentum“) und würde den Fall nur zu D machen, wenn eine Gabe einen eigenen Kopf mit
  strukturellem Beleg braucht. Das ist eine Entwurfsentscheidung (Gabepfad), nicht Teil dieses Auftrags.

### F6 ohne Literalwächter → P (L61 Verkauf 4 < genannte 7; S5 Wetzstein 2 > genannte 1); mit Wächter N
- Unter der Blindgrenze (Kauf) und bei Verkäufen greift keine Blindgrenze: ohne Wächter bucht der Fensterpreis gegen den
  genannten Betrag. → X3-Regel: Wächter wird Pflicht (synthese §2.4). Default im Prototyp bleibt `literalGuard = false`
  (Vergleichbarkeit der Unit-Tests); die Matrix führt den Endstand mit Wächter (`P_v5x_final`).
- Kosten des Wächters: T88 „37 … deal“ ohne bid_gold → Quote statt Buchung 123 (ein Zusatzzug, obwohl zugunsten Linns).

### Weitere Beobachtungen
- Gebot auf einen Korb (T88 „37 … deal“ mit bid_gold über 11 Zeilen; L61) → Rückfrage „which line is the bid for?“
  (ein Zug mehr). Gildenbörse room 0: Einzelgebot → „the price is fixed“.
- S11: eine offene Quote und die Fensterzeile mit gleicher SKU machen eine SKU-Referenz mehrdeutig (clarify); Bindung per
  Zeilen-ID eindeutig.
- L77: Ein neuer Ort ist nie im selben Zug buchbar (Fenster entsteht erst mit Ort und Bindung, beide in der Antwort). „1 Zug“
  gilt nur für ein bekanntes Gasthaus.
- S10: Das Zimmer bekommt eine Rückfrage („no line with that id, sku or name“), nicht den festen Grund „hier vermietet
  niemand“ der Synthese.
- A0 S15: Edit 1 → 2 auf ein erzähltes Einzelangebot → NOT BOUGHT (A0 rechnet keinen Stückpreis aus Prosa hoch,
  extract.js totalOnly); keine Doppelbuchung.
- A0 S5 F6: „I give you 30 gold for it“, Planner ohne max_gold, Angebot 48 → A0 bucht 48 (P).
- A0 S5: 5 Swipes der Feilschantwort, 5 Preise (Erzählerzahl entscheidet); Prototyp: 100 Swipes, 1 Ergebnis.

## Bewertung synthese §6.d

- **X1 Originalfälle – Erfolg mit Einschränkung.** Gute Fassungen: B07 K (325→370), L14 K (48), T88 K (123), L61 K (4,
  Split exakt), B03 N/K (Quote owned, Rückkauf), I52 K (propose 59 bzw. Fenster 55), L77 K (2 Züge; 1 Zug nur am bekannten
  Gasthaus), I265 K (193, headCovers). A0-Arm reproduziert: B07 0/3 (D, mit buchtreuem Erzähler P), L14 CLARIFY/NOT BOUGHT,
  T88 37/39 nicht gebucht (Originalantworten), L61 7 gebucht, B03 .300 Retake P (auf Korpusdaten), I52 Karte/verfallen,
  L77 overreach D, I265 193. Kein Fall brauchte Prosa-Regex; M1–M3 sind allgemeine Regeln. Einschränkung: L77 nicht in 1 Zug.
- **X2 Szenarien – teilweise Stopp.** S5, S10, S11, S15: 1 Zug, ≤ 3 Aufrufe je Zug, keine Doppelbuchung, Swipes stabil. S1:
  1 Zug bei gesehenem Preis (HUD) oder genanntem Betrag; im reinen Freitext (Preis nur erzählt) seit M3 **ein
  Bestätigungszug** → Stopp-Kriterium „Zusatzzug in S1“ ausgelöst, U7 neu fassen („gesehen“ = Tresen oder eigene Worte).
- **X3 Fehlerkatalog – Stopp.** v5x-P: L14 F1 (nur alte Regel, durch M3 behoben), L61 F6 und S5 F6 (nur ohne Wächter →
  Wächter Pflicht), **B03 F3 + Extractor-Move an PC (bleibt, geerbt vom A0-Gabepfad)**. D: v5x 2 ≤ A0 7.

## Regressionsprüfung
- `node --test tests/v5x/*.test.js`: 128/128 grün (23 Dateien).
- `node tools/test_profile.mjs current --json`: 5051/5070, Fehlermenge identisch mit den 19 der Baseline .301
  (keine neuen, keine behobenen; Vergleich per file:line gegen out/baseline_301_failures.txt).
- `node tools/v5x/gegenproben.mjs`: 13 Dateien, 78/78, 104 Läufe → out/v5x/fault_matrix.json, out/v5x/calls.json.
