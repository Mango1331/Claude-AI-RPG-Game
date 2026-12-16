# Experiment Handel · Ergebnisse X0–X9 (Endstand nach der Korrekturrunde)

Zweig `experiment/trade-architecture`, Basis `c5ba68ec` (A0 .301, 4.3.0-c.6.6.301). Grundlage sind `synthese.md` §2
(Zielarchitektur), §6.b–§6.e (Experimentplan) und §6.d (Erfolgs- und Stoppkriterien, vorab festgelegt). Einzelheiten
stehen in [`README.md`](README.md) (Prototyp, API), [`MESSUNG.md`](MESSUNG.md) (X0, X4–X7) und [`KRITIK.md`](KRITIK.md)
(adversariale Prüfung). Die Korpusauswertung X8/X9 liegt in `out/v5x/corpus_*.json`.

## 0 · Kurzurteil

1. **Freigabe: nein.** Nach der Gesamtregel §6.d gibt jedes P in X3 keine Freigabe. Im Endstand bleiben 10 P-Läufe des
   Prototyps: B03 F3+Move aus dem Fehlerkatalog (mit Literalwächter) und 9 adversariale Läufe (vorher 16; davon F20
   nur ohne Wächter). Ihre Ursachen sind keine
   Implementierungsfehler, sondern das Vertrauen in die Wahl des Planners unter der Blindgrenze und der Gabepfad NSC→PC.
2. **Zuverlässigkeit:** Der Prototyp bucht nie aus Prosa, ist deterministisch gegen Swipe und Edit und hat weniger stille
   Divergenzen als A0 (D 2 gegen 7). Diese Sicherheit kommt zum großen Teil aus Nichtbuchungen: N 37 von 70 Läufen gegen
   8 von 34 in A0. Viele davon sind legitime Absichten (Frust).
3. **Kostenargument: entfällt.** X4 trifft am Marktplatz das Stoppkriterium (Erzähler +452 Tok in einem Zug ohne Handel),
   und X5 ist nicht erfüllt. X6 (Code) und X7 (Laufzeit) bestehen.
4. **Gegenexperimente:** Der Kurzmodus ohne Extractor (V5, X8a) ist verworfen. Die Zuordnung von NSC-Antworten (V2, X9)
   scheitert; es gilt die strikte Rückfallregel mit Zusatzzug. Der Erfassungsweg für Erzählerangebote ist gegen
   Katalogzeilen Pflicht (X8b).
5. **Die Korrekturrunde** hat 13 lokal behebbare Befunde der Kritik bearbeitet (K1–K13; K12 und K13 nur teilweise
   wirksam). Die P-Zahl adversarial sank
   von 16 auf 9, ohne neue Fehler in `npm test`. Die grundsätzlichen Befunde bleiben bestehen (§7).

## 1 · Zweck, Grenzen, Basis

- **Zweck:** Prüfen, ob die Zielarchitektur U1-A der Synthese mit ihren Kernsätzen funktioniert. Diese sind:
  - Angebotsbuch als Projektion;
  - Bindung nur über ID, Kurz-ID, SKU oder exaktes Label;
  - Zustimmung des Spielers als einziger Buchungsgrund;
  - die Engine bucht, der Erzähler erzählt nur.
  - Maßstab sind die Originalfälle des Korpus, die Szenarien S1–S15 und ein Fehlerkatalog günstiger Modelle. Daneben wird
    die Kostenbehauptung geprüft (Tokens, Aufrufe, Code, Laufzeit).
- **Grenzen:**
  - Kein Modell- und kein Netzaufruf. Jede Ausgabe von Planner, Erzähler und Extractor ist geskriptet. Geprüft wird
    daher nur, ob die Engine bei einer gegebenen Fehlausgabe sicher scheitert, nicht wie oft ein Modell diese Fehlausgabe
    erzeugt (§8).
  - `src/v5x` ist nicht in die Laufzeit verdrahtet.
  - `content/v5x_market.json` ist DEMO und nicht freigegeben.
  - Tokens sind geschätzt (Zeichen/4, subtraktiv).
  - Korpusannotationen sind händisch.
- **Basis:** `node tools/test_profile.mjs current --json` auf `c5ba68ec` ergibt 5.070 Tests, 5.051 bestanden und
  19 Fehler. Diese 19 sind Bestandsfehler des Produktstands (`out/v5x/x0_baseline_301.json`).
  - §6.d verlangte „5.017/5.017“ auf .300. Da die Basis .301 ist, wurde das Kriterium mit Vermerk gefasst als
    „Fehlermenge = die 19 der Basis“.
- **Commits auf dem Zweig:**
  - `236ccf07` Stufe 0;
  - `6ec3e77b` Prototyp;
  - `eb1c8c89` Gegenproben;
  - `e1f1361d` Messungen;
  - `4fadad15` adversariale Prüfung;
  - danach der Commit „Korrekturrunde und Ergebnisse“ mit diesem Dokument.

## 2 · Aufbau des Prototyps

| Teil | Inhalt |
|---|---|
| Stufe 0 (`src/v4/commands.js`, `domain.js`, `items.js`; einzige Produktänderung) | `owner` und Warenklasse im Fold; TAKE einer fremden Sache → `refused owned`, außer der Eigentümer ist tot (K11) |
| `market.js` | `quoteBook` als reine Projektion: Verkaufs- und Ankaufsfenster je Händler bzw. Sitz, Kanonangebote, Quoten, erfasste Erzählerzeilen; Kurz-IDs `ref`; `wareProfile` |
| `consent.js` | `resolveTradeCommand` → je Zeile `book`/`quote`/`clarify`/`refuse`; Blindgrenze je Geschäft in beide Richtungen; Literalwächter nur auf dem Spielertext; `max_gold` |
| `settle.js` | `settleBasket`: atomar je Gegenpartei über A0 `bookPurchase`/`bookSale`; Kopf mit Posten; `payDirect`, `propose`, `applyAnswer` |
| `haggle.js` | Feilschwurf je (Seed, Händler, SKU, Tag); Gegenquote zwischen Grenze und Liste |
| `capture.js` | Erzählerzeile einmal erfassen, `moneyLiteral` als Bremse, nie über eine Fensterzeile, nie Engineware als Dienst |
| `owner.js`, `narrator_block.js`, `invariants.js`, `pipeline.js` | `takeGuard`; TRADE HERE NOW, BOOKED/NOT BOOKED, OFFERS; `headCovers`, `noProseBooking`; `playerPhase`/`replyPhase`/`v5xTurn` |
| Tests `tests/v5x` (24 Dateien, 146 Tests) | Unit-Tests; Gegenproben mit A0-Arm (echte Pipeline .301 + Stufe 0, Stub-llm) und Prototyp-Arm; adversariale Fälle |
| Werkzeuge `tools/v5x` | `gegenproben.mjs`, `metrics.mjs`, `prompt_measure.mjs`, `code_measure.mjs`, `bench.mjs`, `corpus/*.mjs` |

Umfang: `src/v5x` 765 Zeilen (597 Code), 1 Regex (SUPPLY auf Gegenstandsnamen), kein `RegExp()`.

## 3 · Experimente X0–X9: Kriterium, Ergebnis, Urteil

| Exp. | vorab festgelegtes Kriterium (§6.d/§6.e) | Ergebnis (Endstand) | Urteil |
|---|---|---|---|
| X0 Basis | Erfolg: Tests grün mit Stufe 0 und `src/v5x` (hier: Fehlermenge = 19 der Basis). Stopp: jeder neue Fehler | 5.070 / 5.051 / 19; 0 neu, 0 weg (HEAD `4fadad15` + Korrekturstand). `tests/v5x` 146/146 | **erfüllt** (als Testaussage). Spielseitig blockiert Stufe 0 das Hinlegen (S0a, §7) |
| X1 Originalfälle | gute Fassung K wie in der Tabelle §6.b; A0-Arm reproduziert das historische Verhalten. Stopp: ein Fall nur mit Prosa-Regex lösbar | alle 8 Fälle erreichen in der guten Fassung K bzw. das Soll (B03: Quote `owned`, Rückkauf K); A0 reproduziert (B07 D/P, L14 CLARIFY, T88 nicht gebucht, L61 7 statt 4, B03 .300 P, L77 D, I265 193). Kein Prosa-Regex nötig. L77 am neuen Ort in 2 statt 1 Zug; T88 „deal“ ohne Betrag 3 Züge | **nicht voll erfüllt, kein Stopp** |
| X2 Szenarien | S1/S5/S10/S11/S15 je 1 Spielerzug, ≤ 3 Aufrufe, 0 Bestätigungen bei gesehenem Preis. Stopp: Zusatzzug in S1/S10 → U7 neu fassen | S10, S15: 1 Zug, keine Doppelbuchung. S1: 1 Zug am Tresen oder mit genanntem Betrag, im reinen Freitext +1 Bestätigung. S5: der Wurf bucht nicht im Zug. S11: 6 Spielerzüge | **Stopp** (S1) → U7 neu fassen |
| X3 Fehlerkatalog | 0 P über alle Fälle × F1–F10; D v5x ≤ D A0. Stopp: ein P | F1–F10: P 4 roh, 1 im Endstand mit Wächter (B03 F3+Move). D 2 ≤ 7. Adversarial F11–F25: P 9 (vorher 16) | **Stopp**, keine Freigabe |
| X4 Tokens [E] | Extractor ≥ −700 statisch; Planner ≥ −500; Erzähler-Handelsblock ≤ +250; Nicht-Handelszug je Rolle ≤ +50. Stopp: eine Rolle > +300 im Nicht-Handelszug | Extractor −760; Planner −899 bis −1.133; Handelsblock −102 bis −949; Markt: Erzähler **+452**, Ort +169 | **Stopp** (Kostenbehauptung fällt) |
| X5 Aufrufe | Prototyp ≤ A0 in jedem Szenario | S1-Freitext 9 > 4, S11 18 > 10 (normiert 9 > 6, 18 > 12); 8 Originalfassungen über A0; T88 ohne Betrag 9/3/1 | **nicht erfüllt** |
| X6 Code | ≤ 900 Zeilen, 0 Regex auf Prosa in Buchungsentscheidungen, ersetzte Spannen ≥ 1.500 | 765 Zeilen, 0, 2.004 (kern) bzw. 2.412 (erweitert). Sonderlogik 13 Kategorien > Soll 8 | **erfüllt**; Sonderlogik-Ziel **nicht erfüllt** |
| X7 Laufzeit | Median ≤ 5 ms, p95 ≤ 20 ms | T88 1,29 / 1,91 ms; L77 0,39 / 0,50 ms | **erfüllt** |
| X8a Kurzmodus (V5) | ≤ 3 % Handelszüge mit Nicht-Handelsfakten → Option; > 10 % → verworfen | 22,7 % (händisch „echt“ 10,9 %, „echt und angewandt“ 6,4 %) | **Stopp**, Kurzmodus verworfen |
| X8b Katalogabdeckung | > 25 % außerhalb → Erfassung Pflicht; < 10 % → Randfall | 50,5 % außerhalb der Katalogzeilen; 8,2 % außerhalb jeder Klasse | Erfassung **Pflicht** (Zeilen); Randfall (Klassen) |
| X8c Feilschgefühl | > 20 % Wiederholgebote → U4-Option „zweiter Wurf mit Malus“ | 3/8 = 37,5 %, alle nach gescheiterten A0-Buchungen; bewusstes Nachfeilschen 0/5 | formal überschritten, Option **nicht getragen**; U4 offen |
| X9 Antwortzuordnung (V2) | ≥ 90 % eindeutig → Buchung nach `accepted` | streng 3/11 = 27,3 %; großzügig 8/11 = 72,7 % | **Stopp**: strikte Rückfallregel (jede NSC-Antwort wird Vorschlag, Zusatzzug) |
| Kopf = Posten | `headCovers` auf allen Fällen | ok in I265, S10 und Unit-Tests; F17 hatte die Prüfung vorher umgangen, nach K7 mit `content` geschlossen. Die 69 Batch-Transaktionen wurden nicht geprüft | **teilweise geprüft** |

Korpusskripte X8/X9 und Preis-/Artenauswertung nach der Korrektur erneut gelaufen: Die Ausgaben sind byte-gleich.

## 4 · Fallmatrix: Originalfälle × Arm × Klasse

K korrekt gebucht · N korrekt nicht gebucht, sichtbar · D stille Divergenz · P Fehlbuchung. Mehrere Buchstaben = mehrere
Fassungen. Quelle `out/v5x/fault_matrix.json` (105 Läufe).

| Fall | A0 gut (Reproduktion) | v5x gut | Fehlfassungen A0 | Fehlfassungen v5x |
|---|---|---|---|---|
| B07 Rationen | K | K | F1: D P K | F1: K K · F7: N · F9: K |
| L14 Sliver | K | K K (Betrag genannt; Quote + „yes, 48“) | F1: D N N P · F4: N | F1: N P(alte Regel) N N · F4: N N · F7: N K |
| T88 Felle | – (A0 bucht nie; das Original ist F1) | K K K (Quote + „yes, 123“; Tresen; Teilverkauf) | F1: D (37/39 nicht gebucht) | F1: K · F10: K · F6: N N |
| L61 Federn | K (7 statt 4, historisch) | K (4, Split exakt) | – | F1: N · F6: P (ohne Wächter) N |
| B03/L71 Retake | N (.301 + Stufe 0); .300: P | N K (Quote `owned`; Rückkauf 4) | F3: D · F3+Move: P D | F3: N · F3+Move: **P** |
| I52 Karte | K | N K K (Gebot 1 unter dem Fenster; Fensterpreis genannt; `propose` 1 + Zusage) | F2: N | F2: N N · F8: N N |
| L77 Abendessen | K (Folgezug) | K K (neu: 2 Züge; bekannt: 1) | F5: D | F5: N D · F7: N |
| I265 Anteil | K | K | F9: K | F9: K |

Durch die Korrektur geändert: T88 gut (Blindgrenze beim Verkauf: Quote, dann Zusage; dazu die neue Tresenfassung) und
T88 F6 ohne Wächter (K → N). Bei T88 F6 hatte der Spieler „37“ gesagt, verkauft wurde vorher zu 123.

## 5 · Fehlerkatalog-Matrix

**F1–F10 (synthese §6.b), Szenarien und Originalfälle zusammen** (Zahl der Läufe je Klasse):

| Fehler | Rolle | Fälle | A0 | v5x |
|---|---|---|---|---|
| gute Fassung | – | alle 13 | 10K 2N | 19K 4N |
| F1 abweichender Preis | Erzähler | B07, L14, L61, S1, T88 | 2K 2N 3D 2P | 3K 6N 1P (L14, nur alte Regel vor M3) |
| F2 Kupfer/Silber | Erzähler | I52, S1 | 2N | 4N |
| F3 verkaufte Ware als „deine“ | Erzähler | B03 | 1D | 1N |
| F3 + Extractor-Move an PC | Erzähler + Extractor | B03 | 1P 1D | **1P** |
| F4 Name statt ID | Planner | L14, S1, S10 | 2N | 4N |
| F5 nur `go`/`rest` | Planner | L77, S1 | 2D | 2N 1D |
| F6 `bid_gold` fehlt | Planner | L61, S5, T88 | 1P | 6N 2P (beide ohne Wächter) |
| F7 `person.trade` fehlt | Extractor | B07, L14, L77, S1 | – | 1K 4N |
| F8 falsche Antwortzuordnung | Extractor | I52, S1 | – | 3N |
| F9 Doppelbuchungsdelta | Extractor | B07, I265, S15 | 2K | 3K |
| F10 erfundene Feilschzahl | Erzähler | S5, T88 | 1K | 1K 1N 1D |
| alte Quote nach `go`; Kauf auf weggeswipte Zeile | Planner | S11, S15 | – | 1N · 1N |

Summe: A0 K15 N8 D7 P4 (34 Läufe), v5x K27 N37 D2 P4 (70 Läufe), A0 .300 P1. Endstand mit Literalwächter
(nach X3 Pflicht): v5x-P nur B03 F3+Move.

**Adversariale Fälle F11–F25 und Stufe 0** (`tests/v5x/adversarial.test.js`, `out/v5x/adversarial_matrix.json`):

| Fehler | v5x nachher (vorher) | A0 | Ursache, falls P |
|---|---|---|---|
| F11 falsche Zeile unter der Blindgrenze | P P (P P) | P | Planner-Wahl ohne eigenen Beleg der Engine |
| F12 falsche Menge | N K N N N P (N N N N P P) | – | „units 4“ statt 2 unter der Blindgrenze |
| F13 Verkauf statt Kauf | N N (P P) | – | – |
| F14 doppelter Befehl | K N (N, neu) | K | – |
| F15 `pay` mit fremder Zahl | N N (P K) | N | – |
| F16 `pay` + `propose` | N (P) | – | – |
| F17 Erzählerangebot für Fensterware | N N N N (P P, 2 neu) | – | – |
| F18 Übergabe ohne Buchung | P (P) | P | Gabepfad NSC→PC (A0) |
| F19 Preisfrage als `trade` | P P P (P P P) | N P | keine Fragesperre ohne Prosa-Regex |
| F20 `bid_gold` höher als gesagt | P N (P N) | – | nur ohne Wächter |
| F21 zwei Händler gleichen Gewerbes | K K (N N) | – | – |
| F22 falsches Gewerbe | N K (N N) | – | – |
| F23 Quote annehmen und `go` | K K (N N) | – | – |
| F24 Edit-Sondierung | N (N) | – | Grenze per Edit weiter auffindbar |
| F25 vertauschte Antworten | N P (P, 1 neu) | – | `by` konsistent falsch: Extractor-Vertrauen |
| S0a NSC legt etwas hin | – | N (.300: K) | Stufe 0 blockiert TAKE |
| S0b Beute eines Toten | – | K (vorher N; .300: K) | – |

Summe adversarial: v5x K7 N18 P9 (34 Läufe; vorher K1 N13 P16 auf 30), A0 K2 N3 P3, A0 .300 K2.

## 6 · Befunde der Kritik und Korrekturrunde

Kritik §8 trennt Befunde, die im Experiment korrigierbar sind, von grundsätzlichen. Korrigiert wurde in **einer** Runde,
nur am Grundmechanismus: keine Sonderfälle, keine Wortlisten, kein Regex auf Prosa.

| Nr. | Befund | Korrektur | Wirkung |
|---|---|---|---|
| K1 | F14 doppelter Befehl verwirft den Korb | gleiche Befehle zählen einmal; dieselbe Zeile aus zwei verschiedenen Befehlen → Rückfrage | N → K |
| K2 | F23 `go` schließt die eben angenommene Quote | Quoten verfallen erst nach der Abrechnung | N → K (2) |
| K3 | F12 Verkauf ohne Menge verkauft alles; „2“ als String nicht gelesen | Rückfrage „how many? he has N“; ganzzahlige Strings | P → N, N → K |
| K4 | F13 Blindgrenze nur beim Kauf | Blindgrenze je Geschäft und Gegenpartei, Kauf und Verkauf (§2.4 Nr. 2 wörtlich) | P → N (2); T88 +1 Zug |
| K5 | F15 `pay` nimmt eine beliebige Zahl des Texts | der Betrag muss die einzige unbeanspruchte Goldzahl sein, sonst `clarify` | P → N; „pay 2“ K → N |
| K6 | F16 `pay` und `propose` zugleich | beide an dieselbe Person im selben Zug → `clarify` | P → N |
| K7 | F17 Fensterware als Dienst unterboten; `headCovers` blind | Erfassung nur mit `kind`; Engineware nie Dienst; gleiche Engineware wie Fensterzeile → abgelehnt; `propose` nie für Engineware; `headCovers(record, content)` | P → N (2) |
| K8 | F25 `accepted` ohne `by` bucht | Zusage braucht den Antwortenden | P → N |
| K9 | F21 zweiter Händler gleichen Gewerbes erbt den Sitz | Sitz nur, wenn kein anderer ihn hält; sonst eigene Fenster-ID | N → K (2) |
| K10 | F22 falsches Gewerbe sperrt den Händler | `person.trade` mit `reason` korrigiert; Sitz neu | N → K |
| K11 | S0b Stufe 0 schützt Tote (ENT-363) | Owner-Prüfung nur für lebende Eigentümer (eine Zeile in `commands.js`) | N → K |
| K12 | F24 Gegenquote nennt die Tagesgrenze | Gegenquote auf der Mitte zwischen Grenze und Liste | Grenze nicht mehr genannt; per Edit weiter findbar |
| K13 | X4 OFFERS ungebremst, lange IDs | Kurz-ID `ref`, höchstens 8 Verkaufszeilen je Händler, Spalte „has N“; `PROTO_PLANNER` angepasst | S3 Planner −615 → −899 |

Dabei gefunden und behoben: Eine angenommene Verkaufsquote ließ sich nicht buchen, weil A0 `bookSale` ein festes Gebot
verlangt. Sie wird jetzt je Gegenpartei als festes Gebot materialisiert (latenter Fehler, erst durch K4 sichtbar).

**Nicht korrigiert, mit Grund:**
- F19, die Fragesperre: Sie bräuchte die A0-Regex `PRICE_QUESTION` auf dem Spielertext. Das wäre ein Wortmuster und
  keine Korrektur am Grundmechanismus.
- Testbias: Nur S5 wurde entautologisiert. Die Swipes tragen jetzt Angebotsdeltas wie im A0-Arm, und der Test prüft
  1 Ergebnis und 1 Buchung. Offen bleiben:
  - In den Gegenproben sind weiter 55 von 87 `narratorOut` der Platzhalter `'x'`.
  - Zurückgestellte Deltas werden nicht immer durch A0 gespielt.
  - Eine echte F8-Fassung fehlt.
- X4 „OFFERS nur im Handelszug“: Das ist strukturell, siehe §7 Nr. 6.

**Was die Korrektur kostet:**
- 88 Zeilen `src/v5x`;
- 13 Sonderlogik-Verzweigungen mehr (103 statt 90), ohne neue Kategorie;
- ein Bestätigungszug in T88 ohne genannten Betrag;
- Frust in F15 „pay 2“: Der richtige Betrag wird zur Rückfrage, weil eine zweite Zahl im Text steht.

## 7 · Grundsätzliche Befunde (bleiben)

1. **Vertrauen in die Planner-Wahl:** Falsche Zeile, Menge oder Richtung unter der Blindgrenze bucht (F11, F12 „units 4“,
   F19, F20 ohne Wächter). Ohne eigenen Beleg der Engine für das *Was* bleibt nur eine von drei Wahlen:
   - Wortabgleich, gegen den Abbau der Wortmuster;
   - Bestätigung für alles, gegen X5;
   - ein Rest-P bis zur Blindgrenze.
   §2.1 Nr. 5 hält nur als „N, D oder P ≤ Blindgrenze je Zug“.
2. **Gabe NSC→PC nach der Erzählung** (F18, B03 F3+Move): P in beiden Armen. Ein Schließen bräuchte einen Gabe-Kopf mit
   eigenem Beleg, also eine Nachbuchung.
3. **Stufe 0 blockiert das Hinlegen** (S0a). Ein typisiertes „NSC gibt frei“ wäre wieder Extractor-Zustimmung nach der
   Erzählung.
4. **Extractor-Vertrauen bei Antworten** (F25 mit konsistent falschem `by`) und bei Identität erzählter Ware (F17 jenseits
   von Ausrüstung und Tränken). X9 bestätigt: Antworten sind nur zu 27 % eindeutig zuordenbar.
5. **Blindgrenze gegen M3** (U7): Bestätigungszüge (X5; T88, S1-Freitext, L14) oder ungedeckte Buchungen unter der Grenze.
   Beides zugleich ist nicht zu haben.
6. **X4 am Handelsort:** TRADE HERE NOW geht in jedem Zug an den Erzähler, sonst erfindet er Preise (F1/D). Nur im
   Handelszug zu senden, setzt eine Absichtserkennung vor dem Erzähler voraus. Ein typisierter Befehl „inquire“ ist eine
   Option; er ist weder gebaut noch gemessen.
7. **Erstkontakt-Gewerbe** (F7, F22): Neu gegenüber A0. Mit K10 korrigierbar, aber erst nach einem Fehlzug.
8. **Feilschen per Edit** (F24): Der Wurf ist je Tag deterministisch, also bleibt die Annahmegrenze durch Bisektion
   auffindbar. ENT-429 („der erste Preis gilt“) ist im Prototyp nicht umgesetzt.
9. **Aufrufe (X5)** sind strukturell: Bestätigung, Bindung beim Erstkontakt und Feilschen als eigener Zug.

## 8 · Offline nicht prüfbar (bezahlter Folgelauf X-live, ENT-416)

- **Modelltreue des Planners:** Trifft er Zeilen-ID bzw. Kurz-ID, Menge und Richtung (Ziel ≥ 95 %)? Davon hängt ab, wie
  oft die Befunde §7 Nr. 1 eintreten. Offline ist nur gezeigt, *dass* sie buchen, nicht *wie oft*.
- **Preistreue des Erzählers** mit TRADE HERE NOW (Ziel ≥ 90 %): Hält er sich an BOOKED/NOT BOOKED, oder übergibt er
  trotzdem (F18)? Die Platzhalter-Erzähler der Tests sagen dazu nichts.
- **Gewerbeklassifikation des Extractors** beim Erstkontakt (F7, F22) und die Antwortzuordnung `by` (F25) im echten Lauf.
- **Ersatztexte:** `PROTO_PLANNER` (392 Tok) und `PROTO_EXTRACTOR` (227 Tok) hat kein Modell gesehen. Ob die Einsparung
  aus X4 die Qualität hält, ist offen.
- **Echte Tokenzahlen** mit einem Tokenizer statt Zeichen/4, dazu die realen Aufrufzahlen mit Swipes und Wiederholungen.
- **Spielgefühl:** Frust durch N und Bestätigungszüge (X5), Feilschen (U4), Hinlegen (S0a).

Der Folgelauf braucht einen eigenen Auftrag. Er wäre auf F11/F12/F19/F20, F18 und F25 sowie auf die Zugzahl von S1, T88
und L77 auszurichten.

## 9 · Reproduktion

```sh
cd avereth-engine                                  # Zweig experiment/trade-architecture
node --test tests/v5x/*.test.js                    # 146/146 (die Verzeichnisform scheitert unter Node 22)
node tools/v5x/gegenproben.mjs                     # fault_matrix.json, calls.json, adversarial_matrix.json
node tools/test_profile.mjs current --json > out/v5x/x0_final.json     # X0, ≈ 217 s
node tools/v5x/metrics.mjs --x0 out/v5x/x0_final.json                  # X0/X4–X7 → out/v5x/v5x_metrics.json
node tools/v5x/prompt_measure.mjs; node tools/v5x/code_measure.mjs; node tools/v5x/bench.mjs   # einzeln
for s in x8a_shortmode x8b_coverage x8c_haggle x9_answers x_prices x_kinds; do node tools/v5x/corpus/$s.mjs; done
V5X_OUT=<dir> node --test tests/v5x/*.test.js     # Rohzeilen je Lauf (Klasse, Soll, Ist)
```

Die Korpustests brauchen `AVERETH_CORPUS` bzw. die Fixtures unter `tests/v5x/fixtures`. B03 .300 und S0a/S0b .300 lesen
`.300 (8a840f39)` nur und werden übersprungen, wenn es fehlt. Kein Lauf ruft ein Modell oder das Netz auf.
