# Experiment Handel · Messungen X0, X4–X7

Zweig `experiment/trade-architecture`, Basis `c5ba68ec` (A0 .301, 4.3.0-c.6.6.301), Prototyp `src/v5x` nicht verdrahtet.
Grundlage sind synthese.md §6.c (Messplan) und §6.d (Erfolgs- und Stoppkriterien). Es gab keinen Modell- und keinen Netzaufruf.

**Schätzungen sind mit [E] markiert.** Das betrifft die Prompt-Tokens des Prototyps (X4) und die Wortmuster „nachher“. Beide sind subtraktiv gerechnet: von gemessenen A0-Werten werden konkret gelistete Teile abgezogen.

## Korrekturrunde (Aufgabe E)

Nach der adversarialen Prüfung (`KRITIK.md`) folgte genau eine Korrekturrunde an `src/v5x` und an der Stufe-0-Zeile in
`src/v4/commands.js` (Liste und Begründung: `ERGEBNISSE.md` §6). Danach wurde alles neu gemessen. Geändert haben sich:

- **X0:** gleiche Fehlermenge (19 = Basis), jetzt auf HEAD `4fadad15` mit dem Korrekturstand im Arbeitsbaum. `tests/v5x`: 146/146 in 24 Dateien (vorher 128/128 in 23; die adversarialen Tests kamen mit der Prüfung hinzu).
- **X4:**
  - Kurz-IDs im OFFERS-Block (`L` + 4–8 Hexzeichen);
  - Obergrenze von 8 Verkaufszeilen je Händler;
  - `PROTO_PLANNER` 392 statt 383 Tok.
  - Neu gemessen sind zwei Nicht-Handelszüge an einem Handelsort, „Ort“ (T88-Laden) und „Markt“ (dazu 4 Sitze). Der Erzähler-Block TRADE HERE NOW kostet dort +169 bzw. **+452 Tok**. Damit greift das **Stoppkriterium von X4** (eine Rolle > +300 in einem Nicht-Handelszug). Vorher war X4 auf der günstigen Auswahl „erfüllt“.
- **X5:** T88 „deal“ ohne Betrag braucht jetzt einen Bestätigungszug (9/3/1 statt 6/2/0), weil die Blindgrenze auch beim Verkauf gilt (Kritik F13). Am Tresen (HUD) sind es 5/2/0.
- **X6:**
  - `src/v5x` hat 765/597 Zeilen statt 677/538.
  - Sonderlogik: 103 Verzweigungen statt 90, davon 67 statt 58 Sonderlogik. Weiterhin 13 Kategorien.
- **X7:** T88 1,29/1,91 ms. Der Bench nennt jetzt die Summe („Yes, 123 gold for the lot.“), sonst würde die Blindgrenze quoten.

Die Werte vor der Korrektur stehen unten in Klammern als „vorher“; Rohdaten des Vorzustands liegen in den Notizen, nicht im Zweig.

## Reproduktion

| Werkzeug | misst | Dauer |
|---|---|---|
| `node tools/v5x/metrics.mjs` | alles unten → `out/v5x/v5x_metrics.json` (inkl. `node --test tests/v5x/*.test.js`) | ≈ 15 s |
| `node tools/v5x/prompt_measure.mjs [--json] [--dump <dir>]` | X4 | 1 s |
| `node tools/v5x/code_measure.mjs [--json] [--list]` | X6, Wortmuster, Sonderlogik | 1 s |
| `node tools/v5x/bench.mjs [--json] [--n 1000]` | X7 | 5 s |
| `node tools/test_profile.mjs current --json > out/v5x/x0_final.json` | X0; wird von `metrics.mjs` gegen `out/v5x/x0_baseline_301.json` verglichen | 208 s |

`out/v5x/calls.json` (X5) stammt aus den Gegenproben (`tools/v5x/gegenproben.mjs`). Unter `tools/v5x/corpus/` und in `out/v5x/corpus_*.json` liegen die Korpusauswertungen; sie werden mit diesem Stand eingecheckt.

## Übersicht gegen §6.d

| Exp. | Kriterium (Erfolg / Stopp) | gemessen | Urteil |
|---|---|---|---|
| X0 | Erfolg: npm test grün mit Patch und `src/v5x` (hier: Fehlermenge = die 19 der Basis) | 5.070 Tests, 5.051 bestanden, 19 Fehler; dieselben 19 wie auf `c5ba68ec` (0 neu, 0 weg). `tests/v5x`: 146/146 (vorher 128/128) | **erfüllt** |
| X4 | Erfolg: Extractor ≥ −700 Tok statisch; Planner ≥ −500; Erzähler-Handelsblock ≤ +250; Nicht-Handelszüge je Rolle ≤ +50. Stopp: eine Rolle > +300 in Nicht-Handelszügen | Extractor statisch −760; Planner −899 bis −1.133 je Handelszug (statisch −1.188); Erzähler-Handelsblock −102 bis −949; Nicht-Handelszüge: Reise −1.188 / 0 / −1.047, Ort −893 / **+169** / −753, Markt −102 / **+452** / +38 | **Stopp [E]** (Markt: Erzähler +452 > +300); vorher „erfüllt“ auf der günstigen Auswahl |
| X5 | Erfolg: Prototyp ≤ A0 in jedem Szenario. Stopp-Folge: mehr Aufrufe in einem Pflichtszenario → Ursache dokumentieren, U5/U7 prüfen | Pflicht, roh: S1-Freitext 9 > 4, S5 203 > 12 (nicht vergleichbar), S11 18 > 10. Normiert: S1-Freitext 9 > 6, S11 18 > 12. Originalfälle roh: 8 von 12 Fassungen mit A0-Vergleich über A0 | **nicht erfüllt** |
| X6 | Erfolg: `src/v5x` ≤ 900 Zeilen; 0 Regex auf Prosa in Buchungsentscheidungen; ersetzte Spannen ≥ 1.500. Stopp: > 1.300 Zeilen oder ersetzte Spannen < 1.000 | 765 Zeilen (597 Code; vorher 677/538); 0 Regex auf Prosa in Buchungsentscheidungen (1 Regex auf Gegenstandsnamen); ersetzte Spannen 2.004 (kern), 2.412 (mit erweitert) | **erfüllt** |
| §6.c Nr. 6 | Sonderlogik höchstens 8 Orte gemäß §2.4 | 13 Kategorien in `consent.js`/`settle.js` (5 aus §2.4, 8 weitere), 67 von 103 Verzweigungen (vorher 58 von 90) | **nicht erfüllt** |
| X7 | Erfolg: Median ≤ 5 ms, p95 ≤ 20 ms. Stopp: Median > 20 ms | T88: Median 1,29 ms, p95 1,91 ms (vorher 1,38 / 2,13) | **erfüllt** |
| Wortmuster | Ziel laut Synthese 110–140 | vorher 245 (+ 9 Wortlisten in `rules.json`), nachher 127 (kern) bzw. 92 (erweitert) [E] | im Ziel [E] |

**Gesamtregel §6.d:** X6 und X7 bestehen. X5 scheitert, ebenso das Sonderlogik-Ziel aus §6.c. X4 trifft nach der Nachmessung am Marktplatz das Stoppkriterium; das Kostenargument entfällt damit laut §6.d ganz („Entscheidung dann nur über Zuverlässigkeit“). Code und Laufzeit tragen, Tokens nur in Handels- und Reisezügen, Aufrufe nicht. Die Empfehlung hängt laut Gesamtregel an X0–X3; X0 ist bestanden.

## X0 · Basis

- **Korrekturrunde:** `node tools/test_profile.mjs current --json` auf HEAD `4fadad15` mit dem Korrekturstand (`src/v5x`, Stufe-0-Zeile in `src/v4/commands.js`, `tests/v5x`, `tools/v5x`) im Arbeitsbaum: 598 Dateien, 5.070 Tests, 5.051 bestanden, 19 Fehler, 216,8 s. 0 neu, 0 weg.
- Vorher: `node tools/test_profile.mjs current --json` auf dem Endstand des Baums: HEAD `eb1c8c89`, dazu die ungetrackten Werkzeuge dieses Commits; unter `src/`, `tests/` und `content/` gab es keine Änderung gegenüber HEAD.
  - Ergebnis: 598 Dateien, 5.070 Tests, 5.051 bestanden, 19 Fehler, 207,9 s.
  - Die Fehlermenge ist gleich der Basisliste von `c5ba68ec` (`out/v5x/x0_baseline_301.json`): 0 neu, 0 weg.
  - Ein früherer Lauf (212,0 s) zeigte dasselbe Bild.
  - Rohdaten: `out/v5x/x0_final.json`.
- **`tests/v5x`:** `node --test tests/v5x/*.test.js` ergibt 24 Dateien, 146/146 grün, ≈ 6 s (vorher 23 Dateien, 128/128).
  - `node tools/test_profile.mjs v5x` liefert dasselbe Ergebnis.
  - Die Verzeichnisform `node --test tests/v5x/` scheitert unter Node v22.23.5 mit `Cannot find module '…/tests/v5x'` (1 Test, 1 Fehler). Node 22 nimmt ein Verzeichnisargument als Moduldatei. Das ist ein Aufrufproblem, kein Testfehler. Festgehalten, nicht umgangen.

## X4 · Prompt-Tokens je Rolle [E]

**Verfahren** (`tools/v5x/prompt_measure.mjs`):
- **A0-Seite:**
  - Gemessen werden die echten Prompts von .301 mit Stufe 0. Ein Stub-llm fängt die Requests ab: Planner (System und User) sowie Extractor (System und User).
  - Der Erzähler-Prompt besteht aus dem Vertrag `content/narrator/Avereth_Narrator_Contract_v4.txt` (9.824 Tok, in beiden Armen unverändert) und `res.context.text`.
  - Maß: Zeichen/4.
- **Sieben Züge** (Ort und Markt seit der Korrekturrunde):
  - S1: Alchemistin, Kaufzug nach dem Erzählerangebot.
  - S3: T88 M197 „deal *i say and accept 39 gold to sell it all*“ mit den Original-Planner-Antworten; Extractor M198 mit der Originalextraktion.
  - S6: L77, Bestellung nach dem genannten Preis. Nur Abendessen, ohne Zimmer und Schlafen.
  - S10: Felle, Seil und Zimmer in einem Satz.
  - Reise: II-B Ivo idx 39, `go`, ohne Handel.
  - Ort: T88-Laden (User30 vor M192, Hart & Hide gebunden), ein Gesprächszug ohne Handel (`say`).
  - Markt: derselbe Zug mit 4 weiteren gebundenen Sitzen am Ort.
- **Prototyp:** dieselben Texte, abzüglich einer Streichliste und zuzüglich der echten Ausgaben von `narrator_block.js` aus dem Prototyp-Arm desselben Szenarios. Dazu kommen ausgeschriebene Regeltexte, die es im Produkt nicht gibt.
  - `PROTO_PLANNER` (392 Tok, vorher 383): `trade`, `pay`, `propose` und zwei Beispiele. Referenz nur über Zeilen-ID oder Label; `units` darf „alles“ sein (OFFERS zeigt „has N“); `bid_gold` gilt für die ganze Zeile.
  - `PROTO_EXTRACTOR` (227 Tok): `person.trade`, `label`, `answer` und ein schmales `offer`.
  - Jeder Anker muss genau einmal treffen, sonst bricht das Werkzeug ab.

**Streichliste Planner-System** (6.321 Zeichen = 1.580 Tok, Ersatz 392 Tok):
- ganze Zeilen:
  - BID-Regel 272;
  - `pay` mit Angebots- und Kartenregeln 896;
  - `buy` 567, `sell` 562, `offer.accept` 1.429, `offer.decline` 58;
  - Fährbeispiel, fünf Zeilen, 576;
  - Verkaufsregel „Selling (story commands)“ 301;
  - BID-Beispiel 267;
  - Regel „8-trade“ 574.
- Teilsätze:
  - `any_price` (33 und 46);
  - die `offer.accept`-Klausel der Geldregel 231;
  - der Handelsteil von Regel 8 (509).
- Bewusst **nicht** gestrichen, weil sie im Zielbild bei etwa gleicher Länge umgeschrieben würden:
  - das Bett-Beispiel mit `max_gold`;
  - das Gasthaus-Beispiel;
  - der Gebührensatz bei `guild.register`;
  - „Accepting an offer of help with selling …“;
  - „Would the smith buy my old boots?“.

**Streichliste Extractor-System** (3.952 Zeichen = 988 Tok, Ersatz 227 Tok):
- Regel #9: 101;
- Regel #26: 353;
- FR4: 617;
- FR5 `offer_line`: 414;
- FR6 `pricing`/`phase`: 468 (der `money`-Satz bleibt);
- FR7 Gear-Angebote: 115 (`teaches` bleibt);
- FR8 `bid_line`: 100 (`regard` bleibt);
- `offer`-Delta 843 und `bid`-Delta 941.

Die Werte decken sich mit §4.2: offer 842, bid 940, GEAR-Katalog 1.147–1.823. FR4–FR8 kommen hier auf 1.714 statt ≈ 1.950, weil die Teile für `teaches`, `regard` und `money` bleiben.

**Katalog und Kontext je Zug:**
- Planner-User: A0-Zeilen `OFFERS:`/`BIDS:` raus, die Prototyp-Zeilen `OFFERS (id | seller | …)` (vor dem Zug) rein.
- Extractor-User:
  - die Zeile `GEAR MARKET —` (GEAR-Katalog nach §4.2) und A0-`OFFERS:`/`BIDS:` raus;
  - die Prototyp-OFFERS nach dem Zug rein. Ohne Zeilen-IDs kann der Extractor kein `label` setzen.
- Erzähler:
  - die Absätze `GEAR MARKET —` (mit RECORDED GOODS), `PRICES —` und A0-`TRADE HERE NOW (` sowie die Zeile `PENDING TRADE IS A HARD STOP` raus;
  - `tradeHereNow` und `bookedBlock` rein.
  - PLAYER ACTIONS bleibt unverändert. Das ist konservativ, weil BOOKED im Prototyp doppelt zählt.

| Zug | Planner A0 → Proto (Δ) | Planner Katalog Δ / Kurz-IDs | Erzähler A0 → Proto (Δ) | Erzähler-Handelsblock A0 → Proto (Δ) | Extractor A0 → Proto (Δ) | Extractor Katalog Δ / Kurz-IDs | Prototyp-Ergebnis |
|---|---|---|---|---|---|---|---|
| S1 | 14.021 → 12.891 (−1.130) | +58 / +55 | 11.498 → 10.770 (−728) | 847 → 119 (−728) | 10.555 → 9.439 (−1.116) | −355 / −359 | booked |
| S3 | 15.525 → 14.626 (−899) | +289 / +281 | 13.218 → 12.675 (−543) | 1.085 → 542 (−543) | 12.258 → 11.605 (−653) | +108 / +95 | 11× quote |
| S6 | 15.025 → 13.891 (−1.133) | +55 / +52 | 11.769 → 11.667 (−102) | 204 → 102 (−102) | 11.355 → 10.181 (−1.174) | −413 / −416 | booked |
| S10 | 14.040 → 12.934 (−1.106) | +82 / +77 | 11.899 → 10.950 (−949) | 1.154 → 205 (−949) | 10.830 → 9.747 (−1.083) | −322 / −328 | not_booked, clarify, booked |
| Ort | 15.233 → 14.340 (−893) | +294 / +287 | 12.216 → 12.386 (**+169**) | 0 → 169 (+169) | 11.748 → 10.995 (−753) | +7 / 0 | kein Handel |
| Markt | 15.233 → 15.131 (−102) | +1.086 / +1.065 | 12.216 → 12.669 (**+452**) | 0 → 452 (+452) | 11.748 → 11.787 (+38) | +799 / +778 | kein Handel |
| Reise | 14.848 → 13.661 (−1.188) | 0 / 0 | 12.452 → 12.452 (0) | 0 → 0 (0) | 11.982 → 10.935 (−1.047) | −287 / −287 | kein Handel |

Seit der Korrekturrunde trägt jede Zeile im OFFERS-Block schon eine Kurz-ID; die Spalte „Kurz-IDs“ ist deshalb fast gleich dem Katalog-Δ. S3 endet jetzt mit 11 Quoten statt 11 Buchungen: „accept 39 gold“ nennt nicht die Summe 123, und die Blindgrenze gilt seit der Korrektur auch beim Verkauf. Der Erzähler-Handelsblock in S3 wächst dadurch um die Quote-Zeilen (172 → 542).

Konstante Teile, in beiden Armen gleich: Planner-System A0 13.133 Tok, Extractor-System A0 9.550 Tok, Erzählervertrag 9.824 Tok. Der statische Saldo beträgt beim Planner −1.188 Tok (vorher −1.197) und beim Extractor −760 Tok, in jedem Zug.

**Stopp am Marktplatz (Korrekturrunde):**
- TRADE HERE NOW geht in jedem Zug an einem Handelsort an den Erzähler, auch ohne Handelsabsicht. Am Markt mit 5 Sitzen sind das +452 Tok; das liegt über der Stoppschwelle +300.
- Der Planner bleibt am Markt nur noch knapp im Minus (−102), weil OFFERS (+1.086) den statischen Gewinn fast aufzehrt. Der Extractor liegt bei +38.
- Den Block nur in Handelszügen zu senden, hieße, die Handelsabsicht vor dem Erzähler zu erkennen. Ohne Prosa-Regex geht das nur über den Planner, und ein Zug, den der Planner nicht als Handel erkennt, bekäme dann keine Preise: Der Erzähler erfände sie, das ist das F1/D-Risiko. Ein eigener Planner-Befehl „inquire“ wäre eine Option, ist aber nicht gebaut und nicht gemessen.
- Das ist ein **grundsätzlicher Befund**, keine Korrektur im Experiment.

**Befunde und Grenzen:**
1. **Ersparnis:** Sie entsteht fast ganz statisch. Dazu kommen beim Erzähler die GEAR-MARKET-Absätze (3.386 Zeichen ≈ 847 Tok in Gear-Zügen) und beim Extractor der GEAR-Katalog, der in jedem Zug 287–456 Tok kostet.
2. **OFFERS des Prototyps:** Vorher wurde der Block mit langen Zeilen-IDs wie `offer.window.npchart_hide_shopkeeper.localderwatchhart_hide_buyer_of_beast_parts.2.buys#obj:obj.loot.wolf.pelt.f` gerendert (S3: +582 Tok im Planner).
   - Seit der Korrekturrunde trägt jede Zeile eine Kurz-ID (`ref`, `L` + Hash, eindeutig im Buch), und je Händler stehen höchstens 8 Verkaufszeilen im Block. Der Planner bindet über `id` oder `ref`. S3 kostet jetzt +289 Tok.
   - OFFERS bleibt der größte dynamische Posten; am Markt +1.086 Tok.
3. **S3 ist der schwächste Handelszug für den Planner** (−899, vorher −615).
   - Würde `PROTO_PLANNER` in einer echten Fassung doppelt so lang (+392), läge S3 bei −507, also knapp über dem Erfolgskriterium −500.
4. **GEAR MARKET im Planner-User:** Die Zeile (1.823 Zeichen in Handelszügen) steht nicht in §4.2 und bleibt deshalb in der Hauptrechnung.
   - Gestrichen sparte der Planner weitere 456 Tok je Handelszug und 49 Tok im Reisezug.
   - §2.5 sieht für den Erzähler „einen GEAR-Text“ vor. Der Prototyp rendert keinen. Bliebe ein Text in der Größe des kompakten A0-Textes (≈ 287 Tok), sänke die Erzähler-Ersparnis in Gear-Zügen von −728 bis −949 auf etwa −440 bis −660.
5. **Ungeprüfte Texte:** Kein Modell hat die Prototyp-Texte je gesehen. Ob 392 bzw. 227 Tok Regeltext ausreichen, ist offen. X4 zeigt nur, dass Platz frei wird, nicht dass der kürzere Prompt gleich gut wirkt.
6. **Schmales `offer` im Extractor:** Es ist in §4.2 nicht vorgesehen; nach §2.5 bleibt `offer` für Nicht-Fensterzeilen. Es ist in den 227 Tok enthalten.

## X5 · Modellaufrufe je Szenario

Quelle: `out/v5x/calls.json`, Stub-Zähler der Gegenproben. Je Zeile steht A0 gegen v5x als Aufrufe gesamt / Spielerzüge / Bestätigungszüge.

| Fall | A0 | v5x (Fassungen) | roh ≤ A0 |
|---|---|---|---|
| S1 (Pflicht) | 4 / 2 / 0 | 3 / 1 / 0 (Preis am Tresen gesehen) · 3 / 1 / 0 (Spieler nennt den Preis) · 9 / 3 / 1 (reiner Freitext) | ja · ja · **nein** |
| S5 (Pflicht) | 12 / 2 / 0 (5 Swipes) | 203 / 1 / 0 (100 Swipes), zwei Fassungen | nicht vergleichbar |
| S10 (Pflicht) | 4 / 2 / 0 | 3 / 1 / 0 | ja |
| S11 (Pflicht) | 10 / 4 / 0 | 18 / 6 / 0 | **nein** |
| S15 (Pflicht) | 13 / 3 / 0 | 10 / 1 / 0 | ja |
| B07 | 6 / 2 / 0 | 7 / 3 / 0 | nein |
| L14 | 4 / 2 / 0 | 6 / 2 / 0 · 9 / 3 / 1 | nein · nein |
| T88 | (A0 bucht nie) | 9 / 3 / 1 („deal“ ohne Betrag: Quote, dann „yes, 123“; vorher 6 / 2 / 0) · 5 / 2 / 0 (am Tresen, HUD) · 6 / 2 / 0 (Teilverkauf über `units`) | – |
| L61 | 2 / 2 / 0 | 3 / 2 / 0 | nein |
| B03 | 4 / 1 | 6 / 2 · 9 / 3 / 1 | nein · nein |
| I52 | 3 / 2 / 1 | 3 / 1 · 6 / 2 / 0 · 3 / 1 / 0 | ja · nein · ja |
| L77 | 4 / 2 / 0 | 6 / 2 / 0 (neues Gasthaus) · 3 / 1 / 0 (bekanntes) | nein · ja |
| I265 | 0 / 1 / 0 | 0 / 1 / 0 | ja |

**Zählasymmetrie** (gefunden bei dieser Auswertung):
- Die A0-Arme der Pflichtszenarien enden mit dem Buchungs- bzw. Editzug ohne Antwort (letzter Aufruf `a.say`/`a.edit`). Ein Prototyp-Zug zählt Erzähler und Extractor dagegen mit.
- Normiert (A0 + 2 für die Abschlusserzählung; S5 auf A0s 5 Erzählungen):

  | Fall | A0 | v5x |
  |---|---|---|
  | S1 Tresen bzw. Preis genannt | 6 | 3 |
  | S1 reiner Freitext | 6 | 9 |
  | S5 | 14 | 11 |
  | S10 | 6 | 3 |
  | S11 | 12 | 18 |
  | S15 | 15 | 10 |

- In den Originalfällen ist die Zählweise der Arme nicht einheitlich. Dort stehen nur die Rohzahlen.

**Ursachen der Mehraufrufe:**
1. **Blindgrenze bzw. „gesehen“ (U7):**
   - Ein nur erzählter Preis gilt nicht als gesehen. Der Kauf wird deshalb zur Quote und kostet einen Bestätigungszug (S1-Freitext, L14 9/3/1).
   - A0 bucht hier direkt auf den erzählten Preis.
2. **Feilschen als eigener Zug** (S11):
   - Quote, Gebot und erneutes Gebot sind je ein Spielerzug.
   - Der Kauf zur Quote braucht den Betrag im Spielertext oder einen Klick.
3. **Bindung beim Erstkontakt:**
   - Das Fenster entsteht erst mit `person.trade` in der Antwort, die Buchung folgt im nächsten Zug (B07, L14, L77 neues Gasthaus).
   - In A0 entsteht das Angebot ebenfalls erst mit der Antwort. Dort fehlt in der Zählung aber die Abschlusserzählung (siehe oben).
4. **Eigentum (§2.4 Nr. 5):** Das Nehmen einer fremden Sache wird zur Quote und braucht einen Folgezug (B03).
5. **Blindgrenze beim Verkauf (Korrekturrunde, Kritik F13):** T88 „deal“ ohne Betrag wird zur Quote für das ganze Geschäft und kostet einen Bestätigungszug. Nennt der Spieler die Summe oder steht er am Tresen, bleibt es bei 2 Zügen.
6. **Übrige Fälle:** L61 und I52 (Fensterpreis genannt) liegen je einen Aufruf bzw. Zug über A0. Dort zählen die A0-Arme uneinheitlich (Tresenzug ohne Planner, fehlende Abschlusserzählung); eine eigene Ursache wurde nicht festgestellt.

Zu prüfen sind nach §6.d U7 (Blindgrenze; „gesehen“ auch für einen vom Erzähler aus TRADE HERE NOW genannten Preis) und U5 (Restfall Karte). X5 ist **nicht erfüllt**.

## X6 · Code

**`src/v5x`** (acorn; Codezeile = Zeile mit mindestens einem Token):

| Datei | Zeilen | Code | vorher |
|---|---|---|---|
| `capture.js` | 46 | 34 | 40 / 30 |
| `consent.js` | 84 | 59 | 71 / 52 |
| `haggle.js` | 32 | 20 | 31 / 20 |
| `invariants.js` | 44 | 36 | 41 / 34 |
| `market.js` | 180 | 146 | 157 / 127 |
| `narrator_block.js` | 52 | 40 | 44 / 35 |
| `owner.js` | 27 | 18 | 27 / 18 |
| `pipeline.js` | 132 | 112 | 110 / 94 |
| `settle.js` | 168 | 132 | 156 / 128 |
| **Summe** | **765** | **597** | **677 / 538** |

`invariants.js` wird nur von Tests importiert. Ohne diese Datei sind es 721 Zeilen (vorher 636). Die Korrekturrunde kostet 88 Zeilen.

**Regex in `src/v5x`:** genau 1 Literal (`market.js` SUPPLY) und kein `RegExp()`.
- SUPPLY liest Gegenstandsnamen, keine Erzählprosa. Es ist eine Kopie der A0-Regel `counter.js` für Alltagsware im Ankauf und entscheidet zwischen 75 % und 50 %, also über den Ankaufspreis, nicht darüber, ob gebucht wird.
- Prosa wird nur an einer Stelle gelesen: über A0 `moneyLiteral` in `capture.js`, als Bremse der Erfassung (sie kann nur ablehnen).
- Der Literalwächter in `consent.js` liest nur den Spielertext.
- Damit gilt: **0 Regex auf Prosa in Buchungsentscheidungen**.

**Ersetzte A0-Spannen** (`code_measure.mjs`):
- Gemessen auf `c5ba68ec` über `git show`. Die Grenzen bestimmt acorn: Funktion, Variablendeklaration oder Methode.
- Wo nur ein Teil einer Funktion entfällt, gilt ein Ankerbereich.
- Stufen:
  - **kern:** vom Prototyp ersetzt;
  - **erweitert:** entfiele erst mit U5 (Direktzahlung statt Karte);
  - **bleibt:** nur gelistet, nicht gezählt.
- Die Zuordnung ist eine Einschätzung [E] und Zeile für Zeile belegt.

| Zeile §4.1 | Soll | kern | erweitert |
|---|---|---|---|
| world | 500–600 | 528 (429) | – |
| finance | 250–400 | 255 (199) | 212 (136) |
| trade | 250–350 | 270 (243) | – |
| commands | 200–300 | 445 (373) | 196 (133) |
| counter | 110–130 | 151 (145) | – |
| interpret | 100–150 | 145 (118) | – |
| items | 60–100 | 44 (44) | – |
| native_pay | 60–100 | 32 (29) | – |
| context | 30–50 | 19 (15) | – |
| settlement | 30–35 | 18 (15) | – |
| planner | 25–40 | 44 (31) | – |
| extract | 20–40 | 26 (25) | – |
| rules | ≈10 | 9 (9) | – |
| ui | 50–100 | 18 (18) | – |
| **Summe** | **1.700–2.400** | **2.004** (1.693 Code) | **+408** (269 Code) |

Abweichungen vom Soll:
- **Darüber:**
  - `commands` (445; die Handler `offer.accept` 165, `buy` 55 und `sell` 37 entfallen ganz);
  - `counter` (151);
  - `planner` (44).
- **Darunter:**
  - `items` (44);
  - `native_pay` (32);
  - `context` (19; die Blöcke selbst sind Prompttext, siehe X4);
  - `settlement` (18);
  - UI (18). Als sicher entfallend eingestuft sind nur zwei Stellen in `runtime.js` und `trade_input.js counterOffers`; weitere UI-Stellen wurden nicht gezählt.

Liste im Format `Datei:Funktion:von-bis Zeilen`:

- **world** (`src/v4/world.js`, Soll 500–600): kern 528 (429 Code)
  - kern: `v4/world.js:offerLines:5244-5500` 257 · `v4/world.js:offer:5227-5230` 4 · `v4/world.js:evidenced:5168-5182` 15 · `v4/world.js:boughtNow:5548-5552` 5 · `v4/world.js:takesIn:5558-5563` 6 · `v4/world.js:priceOpen:5593-5598` 6 · `v4/world.js:dealTerms:5599-5630` 32 · `v4/world.js:chosenSale:5638-5646` 9 · `v4/world.js:bidRefused:5648-5654` 7 · `v4/world.js:lotOnTable:5663-5677` 15 · `v4/world.js:namesGoods:5679-5682` 4 · `v4/world.js:bid:5690-5796` 107 · `v4/world.js:saleCard:5880-5916` 37 · `v4/world.js:sale:5918-5939` 22 · `v4/world.js:sameWant:5962-5962` 1 · `v4/world.js:[if (cPath && !opened) openEquipmentStock(s, cont]:3413-3413` 1
  - bleibt: `v4/world.js:[// a purchase Alaric agreed to in advance]:5501-5545` 45 · `v4/world.js:settleCanonicalPurchases:5185-5224` 40 · `v4/world.js:giftFree:4129-4200` 72 · `v4/world.js:boughtAfter:5567-5571` 5
- **finance** (`src/v4/finance_evidence.js`, Soll 250–400): kern 255 (199 Code), erweitert 212 (136)
  - kern: `v4/finance_evidence.js:namedSpeakers:85-94` 10 · `v4/finance_evidence.js:goodsMentioned:96-99` 4 · `v4/finance_evidence.js:commercialAnchor:102-146` 45 · `v4/finance_evidence.js:priceEvidence:334-358` 25 · `v4/finance_evidence.js:[const RATE_WORD … ]:369-539` 171
  - erweitert: `v4/finance_evidence.js:[const GIVING … ]:540-642` 103 · `v4/finance_evidence.js:payArgument:643-739` 97 · `v4/finance_evidence.js:playerPrice:742-753` 12
  - bleibt: `v4/finance_evidence.js:moneyLiteral:235-311` 77
- **trade** (`src/v4/trade.js`, Soll 250–350): kern 270 (243 Code)
  - kern: `v4/trade.js:bidAnchor:27-32` 6 · `v4/trade.js:saleOfferLines:37-45` 9 · `v4/trade.js:rateUnits:185-191` 7 · `v4/trade.js:offerAdvice:197-218` 22 · `v4/trade.js:DEED:290-290` 1 · `v4/trade.js:ALARIC_PAID:296-296` 1 · `v4/trade.js:FOR_SIDE:297-297` 1 · `v4/trade.js:HIRED:298-298` 1 · `v4/trade.js:paidWorkLine:299-307` 9 · `v4/trade.js:termsText:319-321` 3 · `v4/trade.js:selectionWhy:50-101` 52 · `v4/trade.js:wordsChoose:109-117` 9 · `v4/trade.js:PRICE_QUESTION:120-120` 1 · `v4/trade.js:namesParty:124-127` 4 · `v4/trade.js:acceptanceWhy:128-169` 42 · `v4/trade.js:leadingCount:351-358` 8 · `v4/trade.js:wantedUnits:361-366` 6 · `v4/trade.js:requestWords:367-367` 1 · `v4/trade.js:ANEW:663-663` 1 · `v4/trade.js:askedAnew:664-667` 4 · `v4/trade.js:KEEP_BACK:1269-1269` 1 · `v4/trade.js:STAYS_WITH_ME:1270-1270` 1 · `v4/trade.js:PRICE_WORD:1271-1271` 1 · `v4/trade.js:bidPart:1272-1308` 37 · `v4/trade.js:shownFor:410-418` 9 · `v4/trade.js:sameGear:509-509` 1 · `v4/trade.js:displayedWare:515-527` 13 · `v4/trade.js:wareOnSale:539-557` 19
  - bleibt: `v4/trade.js:purchaseLines:369-379` 11 · `v4/trade.js:samePurchaseRequest:380-384` 5 · `v4/trade.js:purchaseDecisionMatches:385-389` 5 · `v4/trade.js:tradeTermsWhy:322-328` 7 · `v4/trade.js:bookPurchase:826-944` 119 · `v4/trade.js:bookSale:1144-1217` 74 · `v4/trade.js:bidSale:1225-1258` 34 · `v4/trade.js:pricePositions:259-277` 19 · `v4/trade.js:linePrice:221-228` 8 · `v4/trade.js:purchaseQuantityLimit:438-446` 9 · `v4/trade.js:toldHandovers:775-792` 18 · `v4/trade.js:tradeContradictions:803-824` 22
- **commands** (`src/v4/commands.js`, Soll 200–300): kern 445 (373 Code), erweitert 196 (133)
  - kern: `v4/commands.js:provenNumber:143-148` 6 · `v4/commands.js:limitAsk:153-153` 1 · `v4/commands.js:unitOnly:159-163` 5 · `v4/commands.js:WHOLE_LOT:165-165` 1 · `v4/commands.js:tradeTarget:176-203` 28 · `v4/commands.js:offerTotal:214-215` 2 · `v4/commands.js:consentTarget:216-229` 14 · `v4/commands.js:whichOffer:230-230` 1 · `v4/commands.js:noThingOfHis:232-237` 6 · `v4/commands.js:unitAsk:238-238` 1 · `v4/commands.js:exactPicks:301-312` 12 · `v4/commands.js:SELLING:727-727` 1 · `v4/commands.js:PART_ONLY:728-728` 1 · `v4/commands.js:BUYING:729-729` 1 · `v4/commands.js:independentPayment:730-731` 2 · `v4/commands.js:purchaseCard:313-333` 21 · `v4/commands.js:questionCard:342-364` 23 · `v4/commands.js:bidOfOffer:795-808` 14 · `v4/commands.js:acceptBid:816-856` 41 · `v4/commands.js:buy:2491-2545` 55 · `v4/commands.js:sell:2546-2582` 37 · `v4/commands.js:offer.accept:2583-2747` 165 · `v4/commands.js:offer.decline:2800-2806` 7
  - erweitert: `v4/commands.js:pay:2341-2490` 150 · `v4/commands.js:paymentProposal:245-290` 46
  - bleibt: `v4/commands.js:registrationCard:373-383` 11
- **counter** (`src/v4/counter.js`, Soll 110–130): kern 151 (145 Code)
  - kern: `v4/counter.js:available:69-74` 6 · `v4/counter.js:replenish:137-154` 18 · `v4/counter.js:counterQuotes:170-223` 54 · `v4/counter.js:resale:114-133` 20 · `v4/counter.js:venueOf:162-168` 7 · `v4/counter.js:SHOP_NAME:161-161` 1 · `v4/counter.js:ATLAS_TRADE:160-160` 1 · `v4/counter.js:shopKind:39-67` 29 · `v4/counter.js:ROLE_TRADES:19-26` 8 · `v4/counter.js:tradeRole:27-27` 1 · `v4/counter.js:roleTrade:32-37` 6
- **interpret** (`src/v4/interpret.js`, Soll 100–150): kern 145 (118 Code)
  - kern: `v4/interpret.js:PRICE_FIELDS:272-272` 1 · `v4/interpret.js:amountErrors:273-306` 34 · `v4/interpret.js:financeHints:313-328` 16 · `v4/interpret.js:PRICE:354-354` 1 · `v4/interpret.js:TARGET:356-356` 1 · `v4/interpret.js:GOODS:357-357` 1 · `v4/interpret.js:KEY:358-358` 1 · `v4/interpret.js:OUTGOING:361-361` 1 · `v4/interpret.js:PARTY:362-362` 1 · `v4/interpret.js:WORDLESS:363-363` 1 · `v4/interpret.js:shares:366-366` 1 · `v4/interpret.js:CONDITION:369-369` 1 · `v4/interpret.js:contentWords:370-370` 1 · `v4/interpret.js:narrowConsent:371-453` 83 · `v4/interpret.js:PRICE_EVIDENCE:229-229` 1
- **items** (`src/v4/items.js`, Soll 60–100): kern 44 (44 Code)
  - kern: `v4/items.js:standardGearFields:156-164` 9 · `v4/items.js:creativeGearProfile:174-188` 15 · `v4/items.js:gearOfferWhy:195-205` 11 · `v4/items.js:priceAudit:441-448` 8 · `v4/items.js:keepsLong:623-623` 1
- **native_pay** (`src/v4/native_pay.js`, Soll 60–100): kern 32 (29 Code)
  - kern: `v4/native_pay.js:[if (d.route === 'offer') { … ]:81-102` 22 · `v4/native_pay.js:[if (d.route === 'sale') { … ]:117-126` 10
- **context** (`src/context.js`, Soll 30–50): kern 19 (15 Code)
  - kern: `context.js:[if ((outcome.resolutions || []).some((r) => (r.t … ]:528-530` 3 · `context.js:[const trading = (opts.situations … ]:1230-1233` 4 · `context.js:[const gearTurn = v4 && gearTradeTurn( … ]:1282-1291` 10 · `context.js:[if (plan2 && (trading || gearTurn) … ]:1296-1297` 2
- **settlement** (`src/v4/settlement.js`, Soll 30–35): kern 18 (15 Code)
  - kern: `v4/settlement.js:GEAR_WORDS:157-157` 1 · `v4/settlement.js:gearTradeTurn:166-182` 17
- **planner** (`src/v4/planner.js`, Soll 25–40): kern 44 (31 Code)
  - kern: `v4/planner.js:priceConflictNote:647-658` 12 · `v4/planner.js:[// User30 .289 A3 (C30-A3 M193) … ]:840-871` 32
- **extract** (`src/v4/extract.js`, Soll 20–40): kern 26 (25 Code)
  - kern: `v4/extract.js:SERVICES:62-62` 1 · `v4/extract.js:MONEY_WORDS:69-69` 1 · `v4/extract.js:PRICING:70-73` 4 · `v4/extract.js:PHASE:74-74` 1 · `v4/extract.js:OFFER_LINE:75-76` 2 · `v4/extract.js:bidLine:78-78` 1 · `v4/extract.js:totalOnly:243-253` 11 · `v4/extract.js:['Trade evidence: said is required … ]:154-157` 4 · `v4/extract.js:['bid_line is {]:158-158` 1
- **rules** (`content/rules.json`, Soll 10–10): kern 9 (9 Code)
  - kern: `content/rules.json:trades[*].words:484-492` 9
- **ui** (`UI`, Soll 50–100): kern 18 (18 Code)
  - kern: `v4/runtime.js:[if (actionInput.selection?.kind === 'trade.accep … ]:968-976` 9 · `v4/runtime.js:[if (actionInput.selection?.kind === 'trade.accep … ]:982-985` 4 · `trade_input.js:counterOffers:82-86` 5

### Sonderlogik in `consent.js` und `settle.js` (§6.c Nr. 6)

Gezählt wird jede Verzweigung (`if`, `?:`, `switch-case`), die einer Kategorie zugeordnet ist. Die Regeltabelle `SONDER` steht in `code_measure.mjs`; nicht zugeordnet bleibt keine Verzweigung.

| Kategorie | consent | settle |
|---|---|---|
| GM Bindung (ID/SKU/Label) | 13 | – |
| GM Richtung/Bestand | 10 (vorher 6) | 4 |
| GM Kopf/Typisierung | – | 9 |
| §2.4 Nr. 1 Feilschwurf | 5 | 4 |
| §2.4 Nr. 2 Blindgrenze | 2 | – |
| §2.4 Nr. 3 Vorschlag | – | 12 (vorher 10) |
| §2.4 Nr. 5 Eigentum (Quote `owned`) | – | 1 |
| §2.4 Nr. 7 Erstkontakt/Sitz | – | 2 |
| X Literalwächter (§2.4 optional; nach X3 Pflicht) | 5 | – |
| X Limit `max_gold` (§2.2) | 1 | – |
| X Menge einer angenommenen Quote (Abw. 7) | 1 | – |
| X Direktzahlung `pay` (§2.2, nicht in §2.4) | – | 5 |
| X Betrag im Spielertext (`pay`/`propose`) | – | 7 (vorher 2) |
| X Materialisierung Fenster/Quote als Angebot (Abw. 4) | – | 14 (vorher 12) |
| X Quote als einzeiliges Angebot | – | 5 |
| X Nebenakte `state.v5x` (Abw. 3) | – | 3 |
| **Summe Verzweigungen** | **37** (vorher 33) | **66** (vorher 57) |

- **Gesamtbild:** 103 Verzweigungen (vorher 90). Davon gehören 36 zum Grundmechanismus und 67 zur Sonderlogik (vorher 32 und 58).
- **Zuwachs durch die Korrekturrunde:** Menge beim Verkauf (`countOf`, Rückfrage „how many?“) im Grundmechanismus; Mehrdeutigkeit des Betrags bei `pay`/`propose` (F15); Ware mit Engineprofil ist kein Vorschlag (F17); Annahme ohne `by` (F25); angenommene Verkaufsquote als festes Gebot (Materialisierung). Neue Kategorien entstanden nicht; die Regeltabelle `SONDER` bekam vier Regeln.
- **Sonderorte:** Es gibt **13 Kategorien von Sonderorten**, das Soll sind höchstens 8.
  - Aus §2.4 sind 5 vertreten (Nr. 1, 2, 3, 5, 7). Nr. 6 steht in `capture.js`, Nr. 4 und Nr. 8 bleiben in A0.
  - Dazu kommen 8 weitere Kategorien:
    - 3 davon decken §2.2 bzw. der optionale Wächter aus §2.4 ab (`pay` samt Betrag, `max_gold`, Literalwächter);
    - 4 sind Adapterkosten, weil A0-`bookPurchase`/`bookSale` wiederverwendet werden und ein Angebot in `s.offers` brauchen (Abweichungen 3, 4, 7 der README sowie die Quote als einzeiliges Angebot).
- **Urteil:** Das Ziel „≤ 8 Orte“ ist **nicht erfüllt**. Die Adapterkosten entfielen erst mit eigenen Buchungsfunktionen.

## X7 · Laufzeit der Buchung

Gemessen mit `tools/v5x/bench.mjs`: je 1.000 Iterationen nach 100 Aufwärmrunden, Node v22.23.5, Intel(R) Xeon(R) Processor @ 2.30GHz ×4, Rechner ohne Last. Die Spalten zeigen Median, p95 und Maximum in ms.

| Szenario | Prototyp `quoteBook` + `resolveTradeCommand` + `settleBasket` | davon `settleBasket` | A0-Referenz (inkl. `structuredClone`) | A0 nur Buchung |
|---|---|---|---|---|
| A T88 Verkauf (11 Zeilen, A0 `bookSale`) | 1,29 / 1,91 / 3,05 (vorher 1,38 / 2,13 / 5,58) | 1,20 / 1,77 / 2,95 | 1,07 / 1,53 / 3,21 | 0,02 / 0,03 / 1,30 |
| B L77 Mahlzeit (1 Zeile, A0 `bookPurchase`) | 0,39 / 0,50 / 1,71 (vorher 0,39 / 0,52 / 1,87) | 0,36 / 0,46 / 1,69 | 0,34 / 0,46 / 3,38 | 0,02 / 0,03 / 0,12 |

- **Szenario A, T88:** Der Zustand stammt von User30 vor M192 (558 Gold, 35 Objekte, 47 Entitäten). Hart & Hide ist als `monster_parts` gebunden; „deal“ verkauft elf Stapel für 123 Gold.
  - Die A0-Referenz ist `bookSale` derselben Stapel. Das Originalgebot ist `unverified` und wäre in A0 nicht buchbar.
  - Seit der Korrekturrunde lautet der Spielertext „Yes, 123 gold for the lot.“: Die Blindgrenze gilt je Geschäft und auch beim Verkauf, „deal“ allein würde quoten.
- **Szenario B, L77:** Linn, bekanntes Gasthaus, `svc.meal` für 2 Gold. Die A0-Referenz ist `bookPurchase` des Erzählerangebots.
- **Zeitanteile:** Fast die ganze Zeit verbraucht `structuredClone` in `settleBasket`; A0 hat beim Klonen denselben Aufwand. `quoteBook` braucht 0,05 ms, die Bindung 0,03 ms.
- **Ganze Spielerphase:** Mit Klon, Ereignissen und Blöcken braucht sie 2,62 ms (Median, T88; vorher 2,59).
- **Einzellauf (vor der Korrekturrunde):** `bench.mjs` allein ergab 1,25 / 1,57 ms. Die Werte in `v5x_metrics.json` stammen aus dem Gesamtlauf direkt nach den Tests.

X7 ist **erfüllt**.

## Wortmuster vorher/nachher [E]

- **Vorher, A0 .301, mit `rx.mjs`/acorn neu gemessen** (die Werte sind gleich den R7/R8-Werten von .300):
  - Reine Handelsmodule: 169 Literale (`trade.js` 53, `finance_evidence.js` 78, `economy.js` 24, `counter.js` 14) und 33 `RegExp()` (27 / 4 / 2).
  - Mischdateien, nur Handelseinheiten nach R7: 76 (`world` 25, `commands` 31, `planner` 9, `items` 7, `agency` 2, `catalog` 2).
  - Summe **245**, dazu 9 Wortlisten in `content/rules.json` (`trades[*].words`, zur Laufzeit RegExp).
- **Nachher:** Abgezogen werden die Literale und `RegExp()`, die in den ersetzten Spannen liegen. Näherung: Jede ersetzte Spanne einer Mischdatei gilt als Handelseinheit.

  | Stand | reine Module | Mischdateien | `src/v5x` | Summe | `RegExp()` in reinen Modulen |
  |---|---|---|---|---|---|
  | kern | 88 | 38 | 1 | **127** | 26 |
  | mit erweitert | 60 | 31 | 1 | **92** | 8 |

  - Das Ziel der Synthese, 110–140, wird mit kern erreicht.
  - Drei weitere Literale in `interpret.js` und `settlement.js` lagen außerhalb der R7-Zählung. Sie fallen ebenfalls weg, sind oben aber nicht abgezogen.
- **Entfernte Muster je Definition** (Literale und `RegExp()`; kern 130, erweitert 53):

`v4/world.js:evidenced` 2 · `v4/world.js:offerLines` 3 · `v4/world.js:takesIn` 4 · `v4/world.js:namesGoods` 4 · `v4/finance_evidence.js:namedSpeakers` 4 · `v4/finance_evidence.js:goodsMentioned` 2 · `v4/finance_evidence.js:commercialAnchor` 2 · `v4/finance_evidence.js:[const RATE_WORD … ]` 25 · `v4/finance_evidence.js:[const GIVING … ]` 26 erw. · `v4/finance_evidence.js:payArgument` 20 erw. · `v4/trade.js:selectionWhy` 8 · `v4/trade.js:wordsChoose` 1 · `v4/trade.js:namesParty` 1 · `v4/trade.js:acceptanceWhy` 4 · `v4/trade.js:offerAdvice` 7 · `v4/trade.js:DEED` 1 · `v4/trade.js:ALARIC_PAID` 1 · `v4/trade.js:FOR_SIDE` 1 · `v4/trade.js:HIRED` 1 · `v4/trade.js:leadingCount` 3 · `v4/trade.js:requestWords` 1 · `v4/trade.js:ANEW` 1 · `v4/trade.js:askedAnew` 1 · `v4/trade.js:KEEP_BACK` 1 · `v4/trade.js:STAYS_WITH_ME` 1 · `v4/trade.js:PRICE_WORD` 1 · `v4/trade.js:bidPart` 6 · `v4/commands.js:WHOLE_LOT` 1 · `v4/commands.js:noThingOfHis` 6 · `v4/commands.js:SELLING` 1 · `v4/commands.js:PART_ONLY` 1 · `v4/commands.js:BUYING` 1 · `v4/commands.js:independentPayment` 2 · `v4/commands.js:pay` 7 erw. · `v4/commands.js:offer.accept` 3 · `v4/counter.js:ROLE_TRADES` 6 · `v4/counter.js:tradeRole` 1 · `v4/counter.js:shopKind` 5 · `v4/counter.js:SHOP_NAME` 1 · `v4/counter.js:counterQuotes` 2 · `v4/interpret.js:contentWords` 2 · `v4/items.js:standardGearFields` 3 · `v4/items.js:creativeGearProfile` 2 · `v4/items.js:gearOfferWhy` 4 · `v4/settlement.js:GEAR_WORDS` 1 · `v4/planner.js:[// User30 .289 A3 (C30-A3 M193) … ]` 1 · `v4/commands.js:bidOfOffer` 1

## Grenzen dieser Messung

- **Tokens:** Zeichen/4 ist kein Tokenizer. Der Prototyp-Anteil ist subtraktiv geschätzt, und seine Regeltexte sind ausgedacht, nicht erprobt. Sieben Züge sind eine Stichprobe.
- **Aufrufe:** Die Zahlen stammen aus geskripteten Abläufen der Gegenproben. Die Zählweise der A0-Arme ist nicht einheitlich, siehe Zählasymmetrie.
- **Ersetzte Spannen:** Die Liste ist kuratiert. Ob eine Spanne im Zielbild ganz entfällt, ist eine Einschätzung; Restaufgaben sind als „bleibt“ ausgewiesen.
- **Laufzeit:** Die Werte gelten für einen Rechner und zwei Zustände. Ein Zustand mit Hunderten Objekten würde den Klon in beiden Armen gleich verteuern.
