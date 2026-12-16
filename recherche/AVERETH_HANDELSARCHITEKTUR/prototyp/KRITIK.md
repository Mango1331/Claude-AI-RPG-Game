# Experiment Handel · adversariale Prüfung

Zweig `experiment/trade-architecture`, geprüft auf `e1f1361d` (Aufbau `236ccf07`/`6ec3e77b`, Gegenproben `eb1c8c89`,
Messung `e1f1361d`). Grundlage: `synthese.md` §2 (Zielarchitektur), §5 (Nutzerentscheidungen), §6.d (vorab festgelegte
Erfolgs- und Stoppkriterien) und `r6_kanon_entscheidungen.md`. Kein Modell- und kein Netzaufruf. `src/v5x` ist **nicht**
geändert. Neu sind nur `tests/v5x/adversarial.test.js` (17 Tests, 38 Läufe) und dieses Dokument.

**Stand:** vor der Korrekturrunde. Was danach korrigiert wurde (K1–K13) und der Endstand aller Experimente stehen in
[`ERGEBNISSE.md`](ERGEBNISSE.md); `tests/v5x/adversarial.test.js` hält inzwischen den Stand nach der Korrektur fest.

Auftrag war, die Ergebnisse zu widerlegen, wo sie nicht halten. Die neuen Tests halten das **beobachtete** Verhalten fest,
auch wo es eine Fehlbuchung ist. Sie sind keine Abnahme. Das Soll je Lauf kommt aus dem Spielertext (was er wollte), nie aus
dem Prototyp.

## 0 · Kurzurteil

1. **„Modellfehler führen höchstens zu N oder D“ (synthese §2.1 Nr. 5, X3) ist widerlegt.**
   - Auf 14 neuen, realistischen Fehlfassungen ergeben sich 16 P-Läufe im Prototyp. Neun P-Typen hängen nicht vom Literalwächter ab.
   - Die Gegenproben meldeten „P 4, mit Wächter und M3 nur 1“. Das galt nur für die Fälle, an denen M1–M3 entwickelt wurden, und hielt auf neuen Fällen nicht.
2. **„0 P“ wird in den Gegenproben überwiegend durch Nichtbuchung erreicht.**
   - N-Anteil: Prototyp 36 von 69 Läufen (52 %), A0 8 von 35 (23 %).
   - 16 der 36 Prototyp-N sind legitime Absichten, die nicht gebucht wurden (Frust). In den neuen Fällen kommen 12 weitere hinzu.
3. **Stufe 0 ist nicht harmlos.**
   - `npm test` bleibt zwar gleich, aber Stufe 0 blockiert legitime Spielzüge:
     - eine Sache, die ein NSC dem Spieler hinlegt;
     - Beute eines toten Gegners. Das ist im Korpus belegt (User30 M88–M90, *ring of keys*); auf .300 gelingt dort dasselbe TAKE.
4. **Die Gabe NSC→PC auf dem A0-Pfad ist ein grundsätzliches Leck.**
   - Ablauf: Der Erzähler übergibt trotz NOT BOOKED, und der Extractor meldet das genau so, wie A0 es selbst lehrt („created on the NPC and then object.move to pc“).
   - Ergebnis ist eine Gratisware (P), im Prototyp genauso wie in A0. B03 F3+Move war der erste Fall dieser Familie, kein Einzelfall.
5. **Die Messzahlen sind reproduzierbar.**
   - Erneut gelaufen: `code_measure`, `bench` und alle sechs Korpusskripte. Ihre Ausgaben sind byte-gleich.
   - **X4 ist nur auf einer günstigen Auswahl gemessen.** Es fehlen ein Marktplatz mit mehreren Händlern und ein Nicht-Handelszug an einem Handelsort. OFFERS ist unbegrenzt.
   - **X1 ist weicher bewertet als vorab festgelegt.**

## 1 · Urteil je Behauptung

| # | Behauptung (Quelle) | Urteil | Begründung, Beleg |
|---|---|---|---|
| B1 | X0: Stufe 0 ist harmlos, `current` 5.051/5.070, Fehlermenge = Basis (Aufbau, Messung) | **hält teilweise** | Die Testmessung hält (Fehlermenge identisch; `tools/test_profile.mjs` ist geändert, `current` aber unverändert). Als Aussage über das Spiel ist sie **widerlegt**, siehe §6: S0a, S0b. |
| B2 | Der TAKE-Wächter V2 (harte Ablehnung `owned`) verhindert den Gratis-Retake (Aufbau) | **hält teilweise** | Für B03 trifft das zu. Derselbe Wächter lehnt aber auch Questgegenstand, Geschenk und Beute ab (S0a, S0b). Der Einwand gegen V4 („REQUESTS kann nie abschließen“) gilt für Stufe 0 genauso: Eine hingelegte Gabe kommt weder per TAKE noch per Zureichen zum Spieler. |
| B3 | In Buchungsentscheidungen gibt es keinen Regex auf Prosa (Aufbau, X6) | **hält** | Einziges Literal ist SUPPLY (Gegenstandsnamen). `goldEvidence` liest nur den Spielertext, `moneyLiteral` bremst nur. |
| B4 | `src/v5x` umfasst 667/533 Zeilen (später 677/538), Ziel ≤ 900 (Aufbau, X6) | **hält** | `code_measure.mjs` erneut gelaufen: identisch. |
| B5 | Die Tests sind grün (50/50 → 128/128) und decken Determinismus, Atomarität, Blindgrenze, Kopf = Posten und „keine Buchung aus Prosa“ ab (Aufbau, Gegenproben) | **hält teilweise** | Grün mit 145/145 einschließlich `adversarial`. Die Aussagekraft ist aber eingeschränkt, siehe §2: Platzhalter-Erzähler, hilfreiche IDs, ein tautologischer Swipe-Test, ein F8 ohne den eigentlichen Fehler. |
| B6 | Der A0-Arm reproduziert T88 auf .301 mit den Originalantworten (Aufbau) | **hält** | Der A0-Arm läuft über die echte Pipeline (`prepareGenerationAsync`, `processReplyAny`, `runExtraction` mit Stub). Bei II-B sind die Extractor-Deltas zurückgebaut; das ist dokumentiert. |
| B7 | X1: Erfolg mit Einschränkung (Gegenproben) | **hält teilweise** | Die Tabelle in §6.b verlangt bei L77 die Buchung „in 1 Zug“. Am neuen Ort braucht es 2 Züge, das Kriterium ist also nicht erfüllt. L14 und S1 sind nur K, wenn der Spieler den Preis selbst nennt, sonst kommt ein Bestätigungszug. Bei T88 F1 nennt der geskriptete Folgesatz „Fine, the board price then“ den Weg, den die Rückfrage nicht zeigt. |
| B8 | X2: teilweise Stopp (Gegenproben) | **hält** | Eher Stopp: S5 bucht in einem Zug nichts (N bzw. Quote), S1 im Freitext braucht eine Bestätigung. |
| B9 | X3: Stopp, B03 F3+Move bleibt P; „Prototyp P 4, mit Wächter und M3 nur 1“ (Gegenproben) | **Stopp hält; „nur 1“ widerlegt** | Neue Fehlfassungen ergeben 16 P-Läufe (§5). Davon sind 9 Typen vom Wächter unabhängig: F12, F13, F15, F16, F17, F18, F25, dazu F11 und F19 ausdrücklich mit Wächter geprüft. |
| B10 | D im Prototyp (2) ≤ D in A0 (7) (Gegenproben) | **hält teilweise** | In den Falldateien sind 52 von 84 `narratorOut`-Angaben des Prototyp-Arms der Platzhalter `'x'`. Dort kann D nicht entstehen. Wo der Erzähler trotz NOT BOOKED übergibt, entsteht P statt D (F18). |
| B11 | Der Feilschwurf ist fest gegen Revision und Swipe: 100 Swipes, 1 Ergebnis (Aufbau, S5) | **hält strukturell; Test tautologisch** | `V5.swipe` spielt dieselbe deterministische Spielerphase mit demselben `plannerOut` erneut. Die Swipe-Prosa wird nicht gelesen, und der Extractor ist leer, während der A0-Arm je Swipe Angebotsdeltas bekommt. Edit-Sondierung (F24): Jede Gegenquote nennt die Tagesgrenze, und ein Gebot an der Ablehnungsschwelle wird nie abgelehnt (0 von 1.460). Feilschen ist damit risikolos. |
| B12 | X8a: Kurzmodus STOPP mit 22,7 % (Korpus) | **hält** | Erneut gelaufen, byte-gleich. Das Urteil hängt von der Lesart ab: „echt und angewandt“ ergibt 6,4 %, das liegt zwischen den Schwellen 3 % und 10 %. Das ist im Korpusbericht offen genannt. |
| B13 | X8b (50,5 % / 8,2 %), X8c, X9, Preisstreuung, Handelsarten (Korpus) | **reproduziert, Gültigkeit nicht geprüft** | Die Skripte liefern eine byte-gleiche Ausgabe. Die händischen Synonymlisten und Annotationen sind nicht nachgeprüft. „8,2 % außerhalb einer Klasse“ heißt nicht „geschützt“: F17 unterbietet das Fenster trotz passender Klasse, weil der Extractor sie weglässt. |
| B14 | X4 erfüllt [E], knapp beim Extractor (Messung) | **hält teilweise** | Gemessen wurden nur 5 Züge. Es fehlen ein Marktplatz mit mehreren Sitzen und ein Nicht-Handelszug an einem Handelsort. Probe auf dem T88-Zustand mit 4 zusätzlichen Sitzen: OFFERS 2.245 Tok, TRADE HERE NOW 452 Tok. OFFERS geht an Planner und Extractor und hat keine Obergrenze (`plannerOffers`). Die Ersatztexte PROTO_PLANNER und PROTO_EXTRACTOR hat kein Modell gesehen. |
| B15 | X5 nicht erfüllt (Messung) | **hält** | Die Ursachen sind richtig benannt. |
| B16 | X6 erfüllt: ersetzte Spannen 2.004 (Messung) | **hält teilweise** | Die Zahl reproduziert. Als „ersetzt“ zählt aber auch `trade.js:PRICE_QUESTION`, dessen Wegfall F19 erzeugt: A0 sagt NOT AGREED, der Prototyp bucht. Das ist „entfernt“, nicht „funktional ersetzt“. |
| B17 | Sonderlogik nicht erfüllt, 13 statt ≤ 8 (Messung) | **hält** | – |
| B18 | X7 erfüllt, T88 Median 1,38 ms (Messung) | **hält** | Erneut gelaufen: 1,82 / 1,95 ms bei Last. Die volle `playerPhase` liegt im Median bei 3,5 ms, auch das ist unter 5 ms. |
| B19 | Kopf = Posten (`headCovers`) als Invariante | **widerlegt als Schutz** | F17: 25 Gold werden für einen Dolch gebucht, als `service.granted` und ohne Objekt. `headCovers` meldet ok, weil eine Zeile ohne `goods` als Dienst erfasst wird. |
| B20 | „Keine Buchung aus Prosa“ (`noProseBooking`) | **hält für den Prototyp allein; im integrierten Pfad widerlegt** | F18: Der Besitz wechselt aus der Erzählung über den A0-Gabepfad. `v5xTurn` stellt die Deltas nur zurück, und die Prototyp-Tests fahren den A0-Pfad dafür fast nie. |
| B21 | Wortmuster 245 → 127 [E] (Messung) | **nicht nachgeprüft** | Der Lauf reproduziert die Zahl. Die Zuordnung ist eine Schätzung. |

## 2 · Sind die Tests echt? (Prüfpunkt 1)

**Echt:**
- Die A0-Arme fahren die Produktpipeline, nicht einen Nachbau.
- T88 nutzt die Rohantworten.
- B03 .300 läuft nur lesend auf `.300 (8a840f39)`.
- `klasse()` vergleicht Gold und Besitz aus dem gefoldeten Zustand.

**Schwächen:**
1. **Tautologie S5:** „100 Swipes, ein Ergebnis“, siehe B11. Die Eigenschaft folgt aus dem Aufbau (Buchung im Spielerrecord) und wird durch den Test nicht gezeigt. Die Arme sind asymmetrisch geskriptet: A0 bekommt Angebotsdeltas, der Prototyp `extractorOut: []`.
2. **Platzhalter-Erzähler:** 52 von 84 `narratorOut`-Angaben in den Falldateien sind `'x'`. Ein günstiger Erzähler, der NOT BOOKED übergeht, kommt fast nie vor. Das ist der Hauptgrund für die niedrige D-Zahl.
3. **Hilfreiche Planner-Ausgaben:**
   - In den Falldateien stehen 79 Referenzen per langer Zeilen-ID und 21 per `sku`. `sku` kommt im OFFERS-Block gar nicht vor, nur als Teil der ID.
   - Keine Fehlfassung prüft eine falsche, aber gültige ID (F11), eine falsche Richtung (F13) oder eine falsche Menge (F12).
4. **Hilfreiche Spielertexte:**
   - L14 gut („Spieler nennt 48“) und T88 F1 („the board price then“).
   - Der echte Spieler nennt den Preis selten; mit M3 kostet jede solche Stelle einen Bestätigungszug.
5. **F8 prüft nicht den Fehler F8:**
   - Geprüft sind eine unbekannte ID und ein falsches `by`.
   - Der eigentliche Fehler „ordnet die Antwort dem falschen Vorschlag zu“, konsistent und ohne `by`, bucht (F25, P).
6. **`noProseBooking` ist teils selbstbezüglich:** Die Köpfe werden gegen die Ergebnisse derselben Pipeline geprüft.
7. **Rückstellungen werden nicht ausgewertet:** Was `deferred` wird (Gaben, Bewegungen, TAKE), fährt im Prototyp-Arm nur B03 wirklich durch A0. Gerade dort liegen die neuen P-Fälle (F18, S0a, S0b).
8. **M1–M3 sind auf denselben Fällen entwickelt und gemessen worden.** Es gab keine zurückgehaltene Prüfmenge. `adversarial.test.js` ist eine solche Prüfmenge.

## 3 · Wird „0 P“ durch Ablehnen erreicht? (Prüfpunkt 2)

Grundlage sind die Rohzeilen der Gegenproben (`V5X_OUT`, 104 Läufe) und die neuen Läufe.

**N-Anteil in den Gegenproben:**

| Arm | Läufe | K | N | D | P | N-Anteil |
|---|---|---|---|---|---|---|
| A0 (.301 + Stufe 0) und A0.300 | 35 | 15 | 8 | 7 | 5 | 23 % |
| Prototyp | 69 | 27 | 36 | 2 | 4 | 52 % |

**Die 36 Prototyp-N, eingeordnet:**
- **20 richtig abgelehnt:**
  - Silber;
  - falsche Antwort;
  - verfallene Quote;
  - weggeswipte Zeile;
  - Gebot zu niedrig;
  - Retake ohne Zahlung;
  - Mindestpreis des Spielers unterschritten.
- **11 Frust durch Modellfehler bei klarer Absicht:**
  - F7 ×4 (nur Prototyp, A0 braucht kein `person.trade`);
  - F4 ×4 (A0 ebenfalls N);
  - F5 ×2 (A0: D);
  - T88 F6 mit Wächter ×1. Der Wächter verhindert einen für den Spieler **günstigeren** Verkauf.
- **5 Frust durch die Architekturentscheidung U2:** Der Spieler nimmt einen erzählten Preis an (S1 F1 ×2, L14 F1 ×2, L61 F1). A0 bucht dort K zum erzählten Preis.

**Gute Fassungen:**
- Ohne Frust-N, aber mit Zusatzzügen gegenüber A0:
  - L14 ohne genannten Preis: +1 Bestätigung;
  - S1 im Freitext: +1;
  - L77 neuer Ort: +1 Zug;
  - T88 F1/F10: +1;
  - B03-Rückkauf: +1.
- A0 hat in den guten Fassungen einen Frust-N, S15: Edit 1→2 wird NOT BOUGHT.

**Neue Läufe (`adversarial`):**
- Prototyp: P 16, N 12.
- Von den N sind 11 legitime Absichten:
  - F12 Menge 0, −1, „2“ und 10⁶ (4);
  - F14 Doppelbefehl (1). A0 bucht hier einmal, K.
  - F21 ×2, F22, F23 ×2;
  - S0a und S0b; auf .300 jeweils K.
- F24 ist neutral.

**Urteil:**
- Die P-Senkung des Prototyps entsteht in den Gegenproben fast ganz durch Umwandlung von K, D und P in N. Ein Teil davon ist gewollt (U2, U7).
- Etwa die Hälfte der Prototyp-N ist Spielerfrust. Mehrere Quellen gibt es nur im Prototyp: F7, F14, F21, F22, F23 und M3-Bestätigungen.
- Auf neuen Fehlfassungen sinkt P nicht auf 0. In zwei Paaren ist der Prototyp schlechter als A0:
  - F15: A0 N, Prototyp P;
  - F19 Preisfrage: A0 N, Prototyp P.

## 4 · Messzahlen und Kriterien (Prüfpunkt 3)

**Nachgerechnet:**

| Messung | Erneut gelaufen | Ergebnis |
|---|---|---|
| Code, Spannen, Wortmuster, Sonderlogik | `code_measure.mjs` | identisch: 2.004/1.693, 127, 13 Kategorien, 58/90 |
| Laufzeit | `bench.mjs` | T88 1,82 / 1,95 ms (berichtet 1,38 / 2,13) |
| Korpus | `x8a`, `x8b`, `x8c`, `x9`, `x_prices`, `x_kinds` | Ausgaben byte-gleich (`git status` sauber) |
| Testsuite | `node --test tests/v5x/*.test.js`, `test_profile.mjs v5x` | 145/145 |
| `current` | nicht erneut gelaufen | Die Änderung dieser Prüfung liegt nur in `tests/v5x` (Klasse `experiment`, nicht in `current`) und `docs/` |

**Gegen §6.d, nachträglich verschoben oder weich bewertet:**
1. **X0:**
   - Der Wortlaut „npm test 5.017/5.017“ wurde zu „Fehlermenge = 19 der Basis“. Das ist legitim, denn der Rahmen legt es so fest und die Basis .301 hat 19 Fehler.
   - Dazu kommt eine Änderung an `tools/test_profile.mjs` außerhalb der erlaubten Pfade (`tools/v5x`). Sie ist dokumentiert und nötig, weil `select()` sonst abbricht. `current` bleibt unverändert.
2. **X1:**
   - Bewertet als „Erfolg mit Einschränkung“, obwohl L77 die vorab festgelegte Zeile („in 1 Zug“) verfehlt.
   - Richtiger wäre: nicht erfüllt für L77, erfüllt für die übrigen Fälle unter hilfreichem Spielertext.
3. **X3:**
   - Die Zahl „nur 1“ entstand nach den Korrekturen M1–M3, gemessen an denselben Fällen.
   - Die Regel „F6 ohne Wächter P, mit Wächter N → Wächter Pflicht“ war vorab festgelegt. M3 war es nicht; der Vermerk steht nur als „U7 neu fassen“.
4. **X4:**
   - Die Kriterien selbst sind unverändert.
   - Die Auswahl der 5 Züge enthält aber weder einen Nicht-Handelszug an einem Handelsort noch einen Ort mit mehreren Händlern.
   - Das Stoppkriterium „eine Rolle > +300 in Nicht-Handelszügen“ ist damit **nicht geprüft**. Auf dem Marktplatz liegt OFFERS allein bei +2.245 Tok, abzüglich des A0-OFFERS-Blocks.
5. **X5, Sonderlogik:** ehrlich als „nicht erfüllt“ gemeldet.
6. **Gesamtregel:**
   - „Ein P in X3 → keine Freigabe“ gilt, und zwar breiter als berichtet.
   - Die Empfehlung U1-A ist nach der vorab festgelegten Gesamtregel derzeit nicht gedeckt. Das schreiben Gegenproben und Messung nicht in dieser Deutlichkeit.

## 5 · Neue Fehlfassungen (`tests/v5x/adversarial.test.js`)

| ID | Fehler (Rolle) | Prototyp | A0 | Kern |
|---|---|---|---|---|
| F11 | Planner wählt Lampenöl statt Fackel (gleicher Preis, unter der Blindgrenze) | **P** (mit und ohne Wächter) | **P** | Die ID-Bindung vertraut der Wahl des Planners; die Engine hat keinen eigenen Beleg für die Ware. |
| F12 | Menge: Planner 4 statt 2 | **P** (−4) | – | Unter der Blindgrenze bucht jede Mengenabweichung. |
| F12 | Menge 0, −1, `"2"` (String), 10⁶ | N | – | Ein Mengenstring wird nicht gelesen; das ist Frust. |
| F12 | Verkauf „a wolf pelt“, `units: null` (wie PROTO_PLANNER es verlangt) | **P** (alle 8, +88) | – | `consent.js`: Ohne Menge gilt beim Verkauf die ganze Menge. Das widerspricht A5/ENT-360/447. |
| F13 | Planner verkauft statt zu kaufen (Ankaufzeile des eigenen Schwerts) | **P** (Schwert weg, +40) | – | Verkauf hat **keine** Blindgrenze. |
| F14 | Derselbe Befehl zweimal (Doppelklick HUD + Freitext) | N (beide abgelehnt) | **K** (einmal gebucht) | `bookPurchase` meldet „duplicate position“, der ganze Kauf entfällt. |
| F15 | `pay 50` statt 2 („I've got 50 gold … here, 2 gold“) | **P** (−50) | N (Karte) | `amountWhy` prüft nur, ob die Zahl im Text **vorkommt**. |
| F16 | `pay` und `propose` für dieselbe Auskunft | **P** (−4 statt −2) | – | Zwei Wege, keine Sperre. |
| F17 | Erzählerangebot „crude dagger 25“ neben Fenster 48, Extractor ohne `goods` | **P** (25 Gold, kein Objekt, als Dienst) | – | Der Fensterschutz vergleicht Labels exakt; ohne `goods` wird die Zeile zum Dienst; `headCovers` ok. |
| F17 | wie oben, mit fremder Klasse `blade` | **P** (echter Dolch für 25 gegen Fenster 48) | (A0 bucht den erzählten Preis, Lauf nicht wiederholt) | Das Fenster wird unterboten. |
| F18 | NOT BOOKED, Erzähler übergibt trotzdem; Extractor `object.new` beim NSC + `object.move` an pc | **P** (Gratisdolch, integriert über den A0-Pfad) | **P** | Gabe NSC→PC: „was der Händler übergibt, ist sein zu geben“. |
| F19 | Planner macht aus „What does a torch cost?“ einen Kauf | **P** (−1) | N (NOT AGREED) | A0 `PRICE_QUESTION` ist im Prototyp entfallen. |
| F19 | „48 gold for that crude dagger? Is that really your price?“ | **P** (−48, auch mit Wächter) | **P** | Ein Preis im Spielertext gilt als „gesehen“ und als „wörtlich“. Gegen A11/ENT-456 („ein Preis allein ist nie Zustimmung“). |
| F20 | Spieler sagt 40, Planner setzt `bid_gold` 46 | **P** ohne Wächter, N mit Wächter | – | Bestätigt die Wächterpflicht. |
| F21 | zwei Schmiede am Ort mit `trade:smith` | N (gleiche Zeilen-IDs → Rückfrage; Berts Verkauf leert Annas Fenster) | – | Fenster, Bestand und Feilschwurf hängen am Sitz, nicht an der Person. |
| F22 | Extractor bindet die Alchemistin als `general` | N, dauerhaft (die Korrektur wird als „already set“ verworfen) | n/a | Es gibt keinen Korrekturweg. |
| F23 | Quote angenommen und `go` im selben Zug | N (in beiden Reihenfolgen „no open offer“) | – | `go` schließt die Quote vor `settleBasket`. |
| F24 | Edit-Sondierung nach dem Feilschen | N (kein P) | – | Jede Gegenquote nennt die Tagesgrenze, ein Gebot an der Ablehnungsschwelle wird nie abgelehnt. |
| F25 | F8 konsistent falsch: zwei Vorschläge, Antworten vertauscht, ohne `by` | **P** (Bert, der ablehnte, bekommt 3) | – | `applyAnswer` prüft `by` nur, wenn es gesetzt ist. |
| S0a | NSC legt einen Brief für den Spieler auf den Tresen („Take it“) | – | N auf .301 + Stufe 0 (TAKE `owned`, Zureichen `pc_inventory`) · **K** auf .300 | Die Sache ist unerreichbar. |
| S0b | Beute: *ring of keys* des toten Grabwächters, Korpus User30 M88–M90 | – | N auf .301 + Stufe 0 (`owned` durch einen Toten) · **K** auf .300 | Die Owner-Prüfung in `commands.js` ignoriert den Tod. |

**Summe:**
- Prototyp: 16 P, 12 N.
- A0 (.301 + Stufe 0): 3 P, 4 N, 1 K.
- A0.300: 2 K.
- „–“ heißt: A0-Arm nicht gefahren.

## 6 · Stufe 0 (Prüfpunkt 5)

Regel des Patches:
- Wer ein Objekt beim Entstehen oder per `object.moved` in die Hand bekommt, wird Eigentümer.
- An einem Ort bleibt es, wessen es war.
- TAKE einer fremden Sache wird abgelehnt.

Dazu gilt in A0 `world.js:5130`: Was am Ort liegt, kommt nur durch das **eigene TAKE** des Spielers zu ihm.

Beides zusammen schließt jeden Weg, auf dem ein NSC dem Spieler etwas **hinlegt**.

| Lage | .301 + Stufe 0 | .300 | Beleg |
|---|---|---|---|
| Questgegenstand oder Geschenk auf den Tisch gelegt | TAKE `refused/owned`, Zureichen `pc_inventory` | TAKE gelingt | S0a |
| Beute eines Gegners, der sie fallen ließ und starb | TAKE `refused/owned` | TAKE gelingt | S0b; auf der Korpusdatenlage |
| Kapitulation: der Gegner wirft die Waffe hin | wie S0a, ob er lebt, geflohen oder tot ist (nur Codepfad, nicht gefahren) | gelingt | Die Prüfung in `commands.js` fragt weder Anwesenheit noch Tod ab. Lose Münze aus `surrender.js` entsteht am Ort bzw. beim Empfänger, ist also nicht betroffen. |
| Gruppenverwahrung | `object.created` mit Halter Begleiter setzt den Begleiter als Eigentümer (die Ausnahme für Gruppenmitglieder gilt nur bei `object.moved`). Legt der Begleiter es ab, ist es für TAKE gesperrt. | gelingt | Code `domain.js` (Patch). Im Korpus bei Ivo: Lisbets Waffe und Rüstung haben `owner` = Lisbet. Kein Lauf, der Fold ist an Gruppenrevisionen gebunden. |
| Rückkauf nach Verkauf (B03) | richtig abgelehnt | Retake ohne Zahlung (P) | Gegenproben |

**Folgen:**
- `takeGuard` im Prototyp lässt Tote durch (`pass`). Er gibt aber an genau diesen A0-Pfad ab, der sie wieder sperrt.
- Der Prototyp verspricht damit etwas, das das Produkt mit Stufe 0 nicht hält.
- U9 („`owner` sofort ungegatet; ENT: keine direkt“) ist so nicht haltbar, siehe §7.

## 7 · Kanontreue (Prüfpunkt 4)

Die meisten Abweichungen sind als Nutzerentscheidung markiert: U2 Preisherkunft, U4 Feilschen, U5 Direktzahlung, U6 Sitz, U7 Blindgrenze, U9 `owner`. **Nicht oder falsch markiert** sind:

1. **ENT-363 (.281 B8: „a dead holder holds nothing back“).**
   - Die Owner-Prüfung von Stufe 0 sperrt die Habe Toter (S0b).
   - U9 nennt „ENT: keine direkt“.
2. **ENT-429 (Händler dürfen Angebot und Preis ändern, das neue ersetzt das alte).**
   - `capture.js` verwirft eine zweite Erzählerzahl am selben Tag („the first price stands“). Das ist der Sache nach PRICE STANDS (ENT-376), den ENT-429 abgelöst hat.
   - U2 nennt ENT-429 nicht.
3. **A5 / ENT-360 / ENT-447 (Mengenwahl; Zustimmung ohne Auswahl nie als „alles“).**
   - Beim Verkauf gilt ohne Menge die ganze Menge (F12).
   - Das ist nirgends als Entscheidung geführt.
4. **§2.4 Nr. 2 / U7 („ein ungesehener Preis über ≈ 5 Gold wird Quote“).**
   - Der Prototyp wendet die Blindgrenze nur beim Kauf an.
   - Verkäufe zu ungesehenem Preis buchen sofort (F13, auch T88 „deal“). Das steht nur in einem Testnamen.
5. **A2 / Kanon L91 (keine zusätzlichen Pflichtbestätigungen) und ENT-417 (bucht bei eindeutiger Zustimmung, keine erneute Preisinterpretation).**
   - M3 erklärt jeden vom Erzähler genannten Preis für „ungesehen“. Dadurch braucht jeder Freitextkauf über 5 Gold, auch der einer erfassten Erzählerzeile, eine Bestätigung.
   - Das ändert die Bedeutung von U7 nachträglich. Vermerkt ist nur „U7 neu fassen“.
6. **A11 / ENT-456 („Ein Preis allein ist nie Zustimmung“).**
   - `consent.js known()` wertet jede Goldzahl im Spielertext, die dem Preis gleicht, als gesehen und zugestimmt (F19).
   - U7 nennt A11, die Folge ist aber nicht geprüft.
7. **ENT-440 / Prototype C (Questgegenstand übergeben) und Kanon L197–199 (Geschenk als eigene Übergabe):** durch Stufe 0 gesperrt, sobald die Sache liegt (S0a).
8. **ENT-23 / ENT-438 (keine endlichen Händlerlager als Mechanik; nur Einzelstücke begrenzt).**
   - Jedes F-Gear hat Bestand 1 je Tag und Sitz. An einem Ort mit Gewerbe-Tag teilen sich alle Händler dieses Gewerbes Fenster und Bestand (F21).
   - Das steht im DEMO-Inhalt; U12 behandelt nur `ample`.

## 8 · Liste: korrigierbar im Experiment vs. grundsätzlicher Befund

**Korrigierbar im Experiment** (lokal in `src/v5x` bzw. im Stufe-0-Patch, ohne die Architektur zu ändern):

1. F14: Gleiche Referenzen je Gegenpartei zusammenführen statt den Korb zu verwerfen (A0 tut das).
2. F23: Körbe vor `go` abrechnen, oder eine im selben Zug angenommene Quote nicht schließen.
3. F12: Beim Verkauf ohne Menge eine Rückfrage, wenn er mehr als 1 hat. Ganzzahlige Strings als Menge lesen.
4. F13: Die Blindgrenze auch beim Verkauf anwenden (§2.4 Nr. 2 wörtlich).
5. F15: `pay` nur, wenn der Betrag die **einzige** Goldzahl des Spielertexts ist, sonst Rückfrage.
6. F16: `pay` und `propose` an dieselbe Person im selben Zug gegenseitig ausschließen.
7. F17:
   - Erfassung ohne `kind`/`goods` ablehnen statt als Dienst führen.
   - Den Fensterschutz zusätzlich über das Profil prüfen (`gearProfile`/`itemProfile` des erzählten Namens trifft eine Fensterzeile).
   - `headCovers` muss Dienst-Köpfe gegen die Herkunft der Zeile prüfen.
8. F25: `answer` ohne `by` nicht buchen, oder je Zug nur eine offene Antwort zulassen.
9. F21: Sitz und Fenster-ID je Person, sobald zwei NSC dasselbe Gewerbe am Ort vertreten.
10. F22: `person.trade` mit Begründung korrigierbar machen.
11. S0b: Die Owner-Prüfung in `commands.js` lässt tote Eigentümer durch (ENT-363). Das ist eine Zeile im Stufe-0-Patch.
12. F19 (Preisfrage): Die A0-Fragesperre auf dem Spielertext wieder einführen. Sie kostet Wortmuster, und die Zählung in X6 ändert sich dann.
13. F24: Die Gegenquote nicht auf die Tagesgrenze legen (z. B. zwischen Grenze und Liste). Das bleibt deterministisch.
14. Testbias:
    - Platzhalter-Erzähler durch NOT-BOOKED-ignorierende Erzähler ersetzen.
    - Prototyp-Swipes mit denselben Extractor-Deltas wie A0 fahren.
    - Deferred-Deltas immer durch A0 spielen.
    - Echte F8-Fassung und falsche IDs in den Fehlerkatalog aufnehmen.
15. X4: Marktplatz mit mehreren Sitzen und Nicht-Handelszug am Handelsort nachmessen. OFFERS begrenzen (je Händler und nur im Handelszug).

**Grundsätzlicher Befund** (betrifft die Architektur bzw. eine Nutzerentscheidung):

1. **Die ID-Bindung vertraut der Wahl des Planners.**
   - Falsche Ware, Menge oder Richtung unter der Blindgrenze bucht still (F11, F12, F19).
   - Ohne eigenen Beleg der Engine für das *Was* bleibt nur eine dieser Wahlen:
     - Wortabgleich mit dem Spielertext, gegen den Abbau der Wortmuster;
     - Bestätigung für alles, gegen A2/L91 und X5;
     - ein Rest-P, begrenzt durch die Blindgrenze.
   - §2.1 Nr. 5 muss deshalb heißen: „höchstens N, D oder P ≤ Blindgrenze je Zug“.
2. **Gabe NSC→PC und Erzählbewegungen bleiben Buchung nach der Erzählung** (F18, B03 F3+Move).
   - Solange „was der Händler übergibt, ist sein zu geben“ gilt, macht jeder Erzähler, der NOT BOOKED übergeht, die Ware gratis.
   - Für Münzen gibt es `giftFree` mit Literalprüfung, für Objekte nichts.
   - Ein Schließen braucht einen Gabe-Kopf mit eigenem Beleg, also genau die Nachbuchung, die die Architektur abschaffen wollte.
3. **Stufe 0 und „Liegendes nur per TAKE“ schließen das Hinlegen aus** (S0a).
   - Nötig wäre ein typisiertes „NSC gibt frei“. Das ist wieder eine Extractor-Zustimmung nach der Erzählung.
   - Der Tote-Teil ist korrigierbar (S0b), der Freigabe-Teil nicht ohne neuen Mechanismus.
4. **Der Fensterschutz hängt an Identität aus Modellausgaben** (F17).
   - Ob eine erzählte Ware Fensterware ist, entscheidet Label oder Klasse des Extractors.
   - Die Profilprüfung (korrigierbar) deckt nur Gear und Tränke. Bei Dienst, Grundware und Unikat bleibt es Modellsache (U2).
5. **Blindgrenze und M3 sind ein echter Zielkonflikt** (U7):
   - entweder Bestätigungszüge (X5 scheitert, A2/L91);
   - oder ungedeckte Buchungen unter der Grenze (F11, F19).
   - Beides zugleich ist nicht zu haben.
6. **Die Abhängigkeit vom Erstkontakt-Gewerbe** (F7, F22) ist neu gegenüber A0. Jeder vergessene oder falsche `person.trade` sperrt den Händler, bis er korrigiert wird.
7. **Die Zahl der Modellaufrufe (X5) ist strukturell** wegen Bestätigung, Bindung beim Erstkontakt und Feilschen als eigenem Zug. Mit einer Korrektur am Code ist das nicht zu beheben.
8. **Gesamtregel §6.d:**
   - Mit P in X3 gibt es keine Freigabe.
   - Die Empfehlung U1-A ist durch dieses Experiment nicht gedeckt. Die Teile 1, 2 und 5 sind keine Implementierungsfehler.

## 9 · Reproduktion

```sh
cd avereth-engine
node --test tests/v5x/adversarial.test.js                   # 17 Tests; .300-Vergleich nur, wenn .300 (8a840f39) vorhanden
V5X_OUT=<dir> node --test tests/v5x/*.test.js               # Rohzeilen je Lauf (Klasse, Soll, Ist) nach <dir>/*.json
node tools/v5x/code_measure.mjs; node tools/v5x/bench.mjs   # Stichproben X6, X7
for s in x8a_shortmode x8b_coverage x8c_haggle x9_answers x_prices x_kinds; do node tools/v5x/corpus/$s.mjs; done; git status --short
```

Notizen: `[Notizen]/exp/kritik/` (Proben `probe*.mjs`, Rohzeilen `rows_all.json`, `adv/adversarial.json`).
