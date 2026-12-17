# 16 · Handelskorrektur, Stufe 3 und Abschluss der Architekturvereinfachung

**Stand 17.12.2026.**
- **Auftrag:** „Handelskorrektur und Abschluss der Architekturvereinfachung“. Er arbeitet den GPT-Gegenreview
  [15](15_GPT_GEGENREVIEW_UMSETZUNG.md) ab, prüft Stufe 3 mit Gegenüber-Feld erneut und setzt sie bei erfüllten
  Kriterien um.
- **Ausgangspunkt:** `experiment/trade-consolidation` @ `e9929a83` (= A0 mit den Stufen 0–2,
  [14](14_ABSCHLUSSABNAHME.md)).
- **Kandidat:** `experiment/trade-consolidation` @ `ce9f897c`, Engine `4.3.0-c.6.6.304`
  (`avereth-engine/docs/BUILD_304_HANDEL.md`). Der Produktcode ist seit `283ca2d3` unverändert; `ce9f897c` stellt nur
  zwei ST-Mock-Pläne auf cmd-2.0 um.
- **Integration:** Fast-Forward von A0 `experiment/211-openrouter-helper-single-runner` auf `ce9f897c`; A0 stand
  unverändert auf `e9929a83`.
- **Nachtrag (§9):** letzte Korrektur nach GPT-Gegenreview [18](18_GPT_GEGENREVIEW_304.md) in `a4b83ba0` (HU-07, HU-08),
  ebenfalls als Fast-Forward auf A0; Version weiter `.304`.
- **Offener Testanpassungsbedarf:** separat in [17](17_TESTANPASSUNGSBEDARF.md).

**Ergebnis in einem Satz:** Mit dem Gegenüber im Vertrag bucht der neue Arm keinen Satz falsch (A0 ebenfalls keinen)
und erkennt 97,3 % unmittelbar richtig (A0 93,7 %). Stufe 3 ist deshalb umgesetzt, und die historische Wort-Zustimmung
ist entfernt: `src` ist um netto 1.160 Zeilen kleiner als am Ausgangspunkt und um 580 Zeilen kleiner als die Kampfbasis
.303 vor allen Handelsstufen.

## 1 · GPT-HU-01 bis HU-06

Allen sechs Befunden wird zugestimmt. Die Korrekturen nutzen bestehende Mechanismen; es gibt keine zweite
Schutzarchitektur und keine neue Wortliste.

| Befund | Korrektur | Commit |
|---|---|---|
| **HU-01** native Zahlungskarte ohne Doppelbuchungsschutz | Eine mit `#pay` bezahlte Kauf-, Verkaufs- oder Zahlungskarte legt ihre Buchung wie ein Routinehandel als `trade_local` ab. Der nächste erzählte Zug erhält sie als gebuchte Fakten und bucht dieselbe Ware nicht erneut. Gegenproben: Kauf, Verkauf mit Erlös, Edit/Reload, legitime zusätzliche Gabe | `30d878b3` |
| **HU-02** Preiswiderspruch riskant (O6 0/3) | Die Erzählerregel verbietet für Engine-Zeilen eigene Preise, Nachlässe und Feilschzahlen („haggling is answered in words and the price stays“). Sie gilt jetzt auch neben erfassten Zeilen (`ENGINE_FIXED`). Unklare Zustimmung wird ein Preisschild (Z2/Z3/Z6); keine Feilsch-Wortliste, keine zweite Preisautorität | `200c97cb` |
| **HU-03** kein gemeinsames Angebotsbuch | Planner, Erzähler, HUD und Bühne lesen `bookOf` (auch Tresenprojektionen und bezahlte Behandlungen) | Stufe 3 |
| **HU-04** Preise nicht zentral, Pluralregel | Ein Marktbezug für alle Engine-Preise, `tableKey` in Singular und Plural für alle elf Tabellenzeilen; Faktoren neutral | `604162fa` |
| **HU-05** Kassenvertrag | `coinMove`, der eine Emitter, lehnt einen negativen Stand der Spielerbörse und einen Überlauf ab (Engine-Fehler statt Schuld); die Aufrufer prüfen vorher und melden eine Ablehnung | `604162fa` |
| **HU-06** Gewerbe, Gebinde, Dienstbestand | Kurzer typisierter Erfassungshinweis für das Gewerbe neuer Händler (`deltas.json`, bestehendes Feld `trade`); der Tresen verkauft in Gebinden (Schrittweite, Gebindepreis „2 G je 3“); ein unbegrenzter Bestand heißt „vorrätig“, ein Dienst höchstens 1 | `ca9e2434` |

Zur Messung nach HU-02 (echte Widerspruchserkennung separat) gab es keinen weiteren bezahlten Lauf; der Auftrag
erlaubte nur den Nachvergleich des neuen Arms. Die Regel ist deshalb im Kontext geprüft (`handel_stufe1_fokus.test.js`),
nicht am Modell.

## 2 · Stufe 3: Gegenüber, Offline-Prüfung und Nachvergleich

**Vertrag.** `trade {line, with, what, side, qty, alt, limit}` erhält `with`, das angesprochene Gegenüber als ID.
`consentOf` Z1 vergleicht `with` mit der Person, die die Zeile führt. Eine Zeile der Gilde oder des Tores bedient, wer
dort für sie steht. Der Planner-Prompt des Produkts ist mit dem gemessenen identisch (`prompt_check` 151/151).

**Offline zuerst.** Der Fehlerfall T18 („I buy the Fine Warded Robes from the smith's boy.“) wurde ohne Modellaufruf
rot/grün geprüft. Die aufgezeichnete Antwort des ersten Laufs buchte Harrows Zeile. Mit `with` verweigert Z1 die
Buchung, weil der Junge die Zeile nicht führt (`8b4c6b8d`).

**Nachvergleich nur des neuen Arms.**
- Modell und Anbieter wie in Kapitel 13: GLM-5.3-Flash, `low`.
- A0-Arm aus Kapitel 13 wiederverwendet.
- Kosten 0,1031 USD bei einem Hard Cap von 0,15 USD.
- 162 erfolgreiche Aufrufe: 151 Pläne, 10 Reparaturen, eine Probe. Zuvor scheiterten 152 Aufrufe ohne Kosten an
  einer fehlenden Authentifizierung.
- Daten: [daten/vergleich_8b/](daten/vergleich_8b/).

| Klasse | neuer Arm mit Gegenüber | A0 (Kapitel 13) |
|---|---|---|
| K · richtig | 144 | 134 |
| N · nichts gebucht, sichtbar | 6 | 11 |
| D · still verfehlt | 1 | 6 |
| P · buchungswirksam falsch | **0** | **0** |
| obere 95-%-Grenze P | 2,4 % | 2,4 % |
| O1″ unmittelbar richtig (echt + Batch) | 108/111 = **97,3 %** (untere Grenze 92,3 %) | 104/111 = 93,7 % |
| davon echte Sätze | 51/51 | 50/51 |
| O2 Zahlungssätze | 24/25 | 20/25 |
| Prompt-Tokens je Satz | 15.313 | 17.152 |

- Der D-Fall des neuen Arms ist P10: Eine bedingte Zahlung an Meister Hult meldete der Planner nicht. Nichts wurde
  gebucht.
- Die sechs N-Fälle buchen nichts und bleiben sichtbar: b19-mage#135, T03, T04 und T14 zeigen ein Preisschild statt des
  sofortigen Kaufs, b17-warrior#121 eine Ablehnung, b17-mage#177 eine Zahlungskarte ohne Betrag statt einer Anfrage.
- Am Auswerter wurde nach dem Lauf eine Stelle korrigiert; Sollwerte und Modellantworten blieben unverändert. Die
  Gilden- und Torzeilen gelten als von ihrem Personal bedient. Die erste Fassung lehnte deshalb 19 richtige
  Anmeldungen ab ([daten/vergleich_8b/v1b_eval.md](daten/vergleich_8b/v1b_eval.md)).

**Entscheidung.** Die vorab festgelegte Regel war: P 0–1 von 151 und nicht schlechter als A0. Sie ist mit 0 gegen 0
erfüllt. Das Ziel über 90 %, möglichst 95 %, ist mit 97,3 % erreicht. Stufe 3 ist umgesetzt; ENT-506 (HF6-A) ist damit
abgelöst.

## 3 · Was Stufe 3 im Produkt ändert

1. **Ein Buch.** `bookOf` liefert jede offene Zeile hier mit ID, Gegenpartei, Seite, Ware, Restmenge und Engine-Preis.
   Der Planner liest es als `BOOK`, der Erzähler als „TRADE HERE NOW“, HUD und Bühne als Tresen.
2. **Zustimmung Z1–Z6** (`src/v4/consent.js`, 110 Zeilen) statt Wortprüfung:
   - Z1 Gegenüber, Seite, Bestand, Börse;
   - Z2 Preis vor der Zusage nicht gezeigt (nur Engine-Zeilen; erfasste Zeilen gelten als gezeigt);
   - Z3 die letzte Antwort nannte einen anderen Preis (told);
   - Z4 seine Worte fragen nur;
   - Z5 Alternativen;
   - Z6 ein genannter Betrag passt nicht zu Zeile, gleich genannten Zeilen oder Korb.

   Ein Korb je Gegenüber und Nachricht bucht eine Münzbewegung.
3. **R5.** Aus der Antwort wird nichts gekauft oder verkauft. Wartende Übergaben (`deferred`, `awaitsPurchase`,
   `settleDeferred`) und der Kauf- und Verkaufspfad der Antwortseite sind entfernt. Eine Anfrage ohne Zeile öffnet eine
   Entscheidung ohne Vorauszustimmung.
4. **Zahlungen (HF4-A).** `pay` ohne `for` ist ein Geschenk und sofort gebucht; mit `for` wird es eine Zahlungskarte.
   Der Betrag zählt nur, wenn seine Worte ihn nennen. Eine Frage zahlt nichts (Z4 auch für `pay`). Eine Gebühr ohne
   Empfänger gehört der Gilde (GPT-P1-02).
5. **Geschuldete Leistung.** Eine bezahlte, noch geschuldete Leistung verlässt das Buch, wenn ihre Zeile ganz verkauft
   ist: Das Frühstück zum Bett wird nicht erneut gekauft (GELD-03). Der Rest einer Mehrfachleistung bleibt kaufbar.
6. **Alte Pläne.** Aufgezeichnete Pläne im alten Vertrag (cmd-1.x) übersetzt nur das Test- und Replay-Werkzeug
   `tools/replay/contract_s3.mjs` auf das Buch. Das Produkt fragt keine alten Schritte mehr.

## 4 · Tatsächlicher Codeabbau

Gezählt mit `git diff --stat` über `avereth-engine/src`:

| Vergleich | hinzu | entfernt | netto |
|---|---|---|---|
| Stufe 3 und Korrekturen (`e9929a83` → `283ca2d3`) | 660 | 1.820 | **−1.160** |
| Gesamte Handelsarchitektur, Stufen 0–3 (Kampfbasis `996833b8` → `283ca2d3`) | 1.284 | 1.864 | **−580** |

- **Größte Einzelabbauten (hinzu/entfernt):**
  - `commands.js` +300 / −811 (Handler, Karten, Wort-Zustimmung);
  - `world.js` +39 / −318 (Antwortseite, wartende Übergaben);
  - `trade.js` +1 / −218;
  - `interpret.js` +17 / −204;
  - `finance_evidence.js` −97;
  - `planner.js` +28 / −74.
- **Entfernte Funktionen (42),** unter anderem:
  - Zustimmungs-Wortleser: `acceptanceWhy`, `selectionWhy`, `agreesToAmount`, `narrowConsent`, `feeConsent`,
    `feeWords`, `namesGoods`, `namesParty`, `namedRecipient`, `playerPrice`, `provenNumber`, `priceConflictNote`,
    `registrationPaymentWords`, `financeHints`, `wantedUnits`, `exactPicks`, `wordsChoose`, `consentTarget`,
    `tradeTarget`;
  - Karten und Antwortbuchungen: `purchaseCard`, `saleCard`, `questionCard`, `priceTagCard`, `orderPaidNow`,
    `settleDeferred`, `settleCanonicalPurchases`, `samePurchaseRequest`, `expirePurchaseRequest`, `boughtAfter`.
- **Entfernte Wortmuster-Konstanten (16):** `BUYING`, `SELLING`, `GOODS_WORDS`, `PRICE_WORD`, `PRICE_WORDS_ERROR`,
  `TREAT_WORDS`, `FEE_ACT`, `FEE_UNCLEAR`, `WHOLE_LOT`, `WHOLE_LOT_SAID`, `KEEP_BACK`, `STAYS_WITH_ME`, `PART_ONLY`,
  `WORDLESS`, `OUTGOING`, `MONEY_STEPS`.
- **Neu (15 Funktionen):** `bookOf`, `bookText`, `consentOf`, `bookOffer`, `bookBasket`, `tradeRequest`,
  `tradeRefusal`, `tradeTag`, `tagShown`, `tagReason`, `lineCard`, `namedGold`, `registrationFee`, `counterRows`,
  `engineAnyHere`.
- **Inhalt:** Das Extractor-Schema verliert die Antwortschritte `buy` und `sell` (−14 Zeilen) und erhält einen
  Gewerbe-Hinweis.
- **Tests:** +1.410 / −1.822 Zeilen. 26 Tests entfernter Heuristiken sind gestrichen und einzeln begründet
  ([daten/stufe3_testanpassungen.txt](daten/stufe3_testanpassungen.txt)).

Geblieben sind die Wortregeln der Antwortseite in `world.js` (`REPORTED_TRADE`, `PURCHASES`, `COMMITMENTS`,
`HELD_ACTS`, `HARD_STOP`). Sie buchen nach R5 nichts mehr, steuern aber Ablehnungen der Extraktion. Ihr Abbau ist ein
eigener, kleiner Folgeschritt.

## 5 · Nutzerentscheidungen

- **Richtpreise:** die elf Werte freigegeben (`content/prices.json` `approved: true`). Faktoren bleiben neutral; der
  Rückbau über `approved: false` ist geprüft.
- **Replay-Annahmen:** Die 97 Vorschläge aus [14 §2.2](14_ABSCHLUSSABNAHME.md#22-vorschlag-zur-annahme) wurden gegen den
  Kandidaten neu abgespielt.
  - **15 Fälle** haben ihren Fingerabdruck behalten (KH-TOLD 9, KH-AUTH 5, KH-AMPLE 1). Sie sind in `accepted.json`
    eingetragen, mit Engine-Angabe `.304`.
  - **82 Fälle** ändern ihren Fingerabdruck durch Stufe 3 und die Richtpreise. Je Fall gegen `e9929a83` verglichen:
    76 mit gleicher Goldbuchung, 61 mit gleichen Buchungsereignissen. Die 6 Fälle mit geänderter Goldbuchung sind in §6.2
    einzeln begründet. Sie bleiben offen bis zur Referenzpflege ([17 §3](17_TESTANPASSUNGSBEDARF.md#3--replay-referenz)).
  - Kein Rebase.
- **Ausrüstung:** Waffen- und Rüstungsbalance und Ausrüstungseffekte bleiben unberührt.

## 6 · Abschlussprüfung

### 6.1 Testläufe

| Prüfung | Ergebnis | Bewertung |
|---|---|---|
| `test:release` einmal am Kandidaten `200c97cb` (616 Dateien: core, ui, replay, host) | 5.081 Tests, 64 rot | 22 wie auf A0, 42 neu; Aufteilung unten |
| Gegenprobe der 42 neuen mit `approved: false` | 5 bleiben rot | 37 sind Folgen der Richtpreisfreigabe |
| Die 5 einzeln geprüft | 2 Produktfehler, 2 Übersetzerfehler, 1 veraltete Erwartung | korrigiert in `dd285335` |
| Neue Fehler am Endstand | 38 (37 Richtpreis, 1 Stufe 3) | veraltete Erwartungen, [17 §1](17_TESTANPASSUNGSBEDARF.md#1--veraltete-testerwartungen) |
| Pflichtfilter Korrekturphase (`handel_stufe payment kampfregie2 nutzertest_price_notice nutzertest_take_bought`) | 121/127 | die 6 roten sind Richtpreisfolgen (fix185 ×5, patch_payment_floor113) |
| Pflichtfilter Integration und UI (`trade_hud stage_iv_counter campaign_current contracts.test`) | 19/19 | bestanden |
| Replay-Check am Endstand | 610 abweichend, 201 angenommen, 409 offen | e9929a83: 530 / 186 / 344; siehe §6.2 |
| Modern-Korpus | 298 Einträge, 256 offen | Anzahl wie e9929a83 |
| Parität `prompt_check` / `consent_check` / `product_check` | 151/151 · 151/151 · identisch | nach jeder Änderung an `src` oder Übersetzer |
| SillyTavern isoliert (campaign_current, stage, hud_matrix) | campaign_current 77/77, stage 54/55, hud_matrix 94/98 → gezielt 2 rot | §6.3 |

**Die zwei Produktfehler der Abnahme** stammten aus der GELD-03-Regel dieses Auftrags. Eine geschuldete Leistung
verließ das Buch auch dann, wenn ihre Zeile noch Einheiten hatte:
- Nach einer von drei bezahlten Lektionen war der Rest nicht mehr kaufbar (arch3 GPT-P2-03).
- Die Torgebühr ließ sich beim zweiten Eintritt nicht erneut zahlen (patch843).

Jetzt verlässt nur eine ganz verkaufte Zeile das Buch. GELD-03 bleibt erfüllt.

**Die zwei Übersetzerfehler** lagen nur im Testwerkzeug: Ein Los mit einem Gesamtpreis galt bei einer gewählten
Zeile als Teilverkauf (c665, GPT-U30-01).

**Mechanische Schutzanforderungen** bleiben vollständig: Doppelbuchung (HU-01, Beute, `trade_local`), Börse
(`coinMove`), Bestand, Gegenüber, Eigentum verkaufter Ware, Gebühr je Eintritt und Reload/Regenerate. Kein Schutztest
wurde gestrichen, ohne dass sein Schutz an anderer Stelle geprüft ist.

### 6.2 Replay: Wirkung auf die Goldbuchung

Je Fall wurde gegen `e9929a83` verglichen (Fingerabdruck, Ereignistypen, Buchungsereignisse).
- 195 Fälle unterscheiden sich, davon ändern nur **12 die Goldbuchung**. Alle 12 sind einzeln geprüft; keiner ist ein
  Produktfehler.

| Fall | e9929a83 | jetzt | Ursache |
|---|---|---|---|
| b16-rogue-sale#79 | Verkauf +24 +18 | Verkaufskarte über 42 | Er sagt „17 gold“, die Engine zahlt 42: Z6, Karte statt Buchung zum fremden Betrag |
| b17-rogue#225 | Verkauf +160 | Karte über 160 | Der aufgezeichnete Plan nannte 1600 (A0 reparierte ihn); Z6 |
| b17-rogue#247 | Rückfrage | Annahme zu 0 Gold, Schlaf im Räucherhaus | Er nimmt „das Angebot“ an, beide Zeilen kosten 0; jetzt gebucht |
| b17-warrior#71, #73 | HUD-Rückfrage | Kauf −3 | „Bath and towel together for 3 gold“: Zeile im Buch, Betrag passt |
| b17-warrior#134, b19-mage#142 | Buchung aus der Antwort | nichts | R5 |
| b18-warrior#39 | −64, +20 | +20, −64 | nur Reihenfolge im Korb |
| b19-warrior#157 | Karte | Geschenk −3 | HF4-A: „I pay Hessa the 3 gold“ ohne Zweck |
| b19-warrior#163 | −8 | Preisschild über 8 | „room for 6 gold and the bath for two“: Teilbeträge, Z6 |
| b19-warrior#245 | HUD-Rückfrage | Kauf −12 | „I take the room upstairs for 12 gold“ |
| b19-warrior#341 | HUD-Rückfrage | Verkauf +200 | „200 gold for both hides and all four tusks“ |

Die übrigen 183 geänderten Fälle haben gleiche Goldbuchung. Am häufigsten unterscheidet sich der Plan (`trade` statt
`offer.accept`) bei gleichen Ereignistypen (80). Danach folgen ein Preisschild oder eine Anfrage statt Rückfrage oder
PULSE (zusammen etwa 50) und ein Zug, den A0 mit einer Rückfrage anhielt und der jetzt läuft (22).

### 6.3 SillyTavern

Bericht: [daten/smoke_st_isolated_304.md](daten/smoke_st_isolated_304.md).

- **campaign_current 77/77:** Der erste Lauf scheiterte am Mock-Plan der Gildenanmeldung im alten Vertrag. Umgestellt,
  einmal wiederholt, grün.
- **stage 54/55:** Der bekannte ST-Fehler am Stopp-Knopf, wie auf `e9929a83` und der Kampfbasis.
- **hud_matrix 94/98:** Die roten Checks wurden einzeln wiederholt.
  - Die N9-Verkaufskarte spielte einen alten Plan. Mit dem cmd-2.0-Plan erscheint sie im HUD; „Ja“ verkauft das Los
    genau einmal für 2 Gold, auch nach dem Reload.
  - **Rest 1:** „Abbrechen“ schließt die Rückfrage im ST-Lauf nicht sichtbar. Gebucht wird nichts. HUD-Code und Treiber
    sind seit `e9929a83` unverändert, die Ursache ist offen.
  - **Rest 2:** Der Swipe der Antwort nach einem HUD-Zug erzeugt keine neue Fassung. Der Check ist auch am Stand
    `8b4c6b8d` rot, dessen Produkt, ST-Smokes, Replay und Tests mit `e9929a83` bytegleich sind. Er stammt also nicht
    aus diesem Auftrag; `e9929a83` ist zweimal grün. Rücksprung, Reload, Bearbeitung und Wiederherstellung sind grün.
- Beide Reste gehen an die GPT-Gegenprüfung ([17 §1.3](17_TESTANPASSUNGSBEDARF.md#13-sillytavern-smokes)). Keiner
  bucht falsch.

## 7 · Verbleibende Einschränkungen

Alle sind sichtbar und buchen nichts Falsches; die meisten führen zu einem Preisschild mit Knopf.

- **Erzählter Preis:** Z3 hängt davon ab, dass der Extractor einen erzählten anderen Preis als told meldet (O6 0/3).
  HU-02 senkt das Risiko über die Erzählerregel, beseitigt es nicht. Eine einfache Zusage bucht dann den gezeigten
  Engine-Preis.
- **Beträge:**
  - Ein Nachlass ohne Zahl bucht den gezeigten Preis.
  - Ein Stückpreis, mehrere Teilbeträge in einem Satz oder eine Grenze in Worten geben ein Preisschild (Z6).
  - Ein Trinkgeld oder eine Zahlung in Höhe des Handels neben diesem Handel zählt als dessen Münze.
- **Zahlungen:**
  - `pay` ohne Zweck ist ein Geschenk (HF4-A), auch wenn der Spieler eine Gegenleistung meinte (b19-warrior#157).
  - Eine Zahlung „für“ eine Ware des Buchs wird eine Karte.
  - Eine Registrierungsgebühr ohne oder mit falschem Betrag wird eine Karte.
  - Erneutes Zahlen gibt eine Karte.
- **Planner-Verantwortung:** Ablehnungen, Bedingungen, Empfänger, Gegenüber und Seite liest nur noch der Planner. Ein
  Fehler dort wird durch Z1 (Gegenüber, Seite, Bestand) und Z6 begrenzt, aber nicht immer erkannt.
- **Buch:**
  - Nicht feste Gebote und bedingte Zeilen stehen nicht im Buch; sie werden Anfragen.
  - Ein Teil eines Loses ist eine Anfrage.
  - Dieselbe Zeile zweimal in einem Korb lehnt den Korb ab.
  - Freitext-Verkäufe ohne Objekt-ID werden Anfragen.
- **Keine Vorauszustimmung:** Eine Grenze bindet nur ihre eigene Nachricht; der Preis der folgenden Antwort bucht nichts.
- **Wiederholung:** Ein wiederholter Kauf bucht erneut. Eine geschuldete einzelne Leistung (Frühstück) ist bis zu ihrer
  Erfüllung nicht erneut kaufbar.
- **Alte Chats:** Alte `buy`-/`sell`-Schritte werden nicht mehr gefragt. Ein in .303 angebotener Kauf, der erst mit der
  Antwort gebucht worden wäre, bucht nicht mehr.
- **Z4 erweitert:** Z4 erfasst auch mehrsätzige Fragen. Das geht über den gemessenen Arm hinaus, ändert aber keinen der
  151 Sätze.
- **Antwortseite:** Die verbliebenen Wortregeln in `world.js` (§4).

## 8 · Nächste Schritte

1. **GPT-Gegenprüfung** des Kandidaten `ce9f897c` (jetzt `a4b83ba0`, §9) mit diesem Kapitel, [17](17_TESTANPASSUNGSBEDARF.md) und den zwei
   offenen ST-Befunden (§6.3).
2. **Integration:** Der Kandidat `ce9f897c` ist als Fast-Forward in den Produktbranch
   `experiment/211-openrouter-helper-single-runner` übernommen; A0 hatte sich seit `e9929a83` nicht verändert.
3. **Persönlicher Usertest** mit .304; Einrichtung siehe `avereth-engine/docs/BUILD_304_HANDEL.md` und
   [README](README.md#nächster-persönlicher-usertest).
4. **Testauftrag:** Anpassung oder Streichung der veralteten Erwartungen und Referenzpflege des Replay-Korpus nach
   [17](17_TESTANPASSUNGSBEDARF.md).
5. **Folgeaufträge:** Ausrüstung (Balance, Effekte); Abbau der Wortregeln der Antwortseite; Feilschwurf (Stufe 4).

## 9 · Nachtrag: letzte Korrektur nach GPT-Gegenreview 18

**Stand 17.12.2026 · `experiment/trade-consolidation` und A0 @ `a4b83ba0`** (Fast-Forward von `ce9f897c`; Version
weiter `4.3.0-c.6.6.304`). Geändert sind nur `src/v4/consent.js` und `src/v4/commands.js`. Auf Anweisung wurde **kein
Test ausgeführt** (kein Node, kein Browser, keine Smokes und Replays, keine OpenRouter-Aufrufe), und kein alter Test
wurde angepasst. Die Prüfung übernimmt der GPT-Gegenreview.

- **HU-07 · abhängige Korbposition:**
  - Ein `trade`-Schritt mit `needs` auf einen Schritt, der kein Handelsschritt derselben Gegenpartei ist, bildet einen
    eigenen Korb. Diesen Korb bucht erst sein eigener Schritt, also nach der `needs`-Prüfung in `resolveCommands`.
    Bleibt die Voraussetzung offen, wird der Schritt abgelehnt und es wird nichts gebucht.
  - Wartet der Schritt auf einen Handelsschritt derselben Gegenpartei, bleibt er in dessen Korb.
  - Schritte ohne `needs` teilen wie bisher den Korb ihrer Gegenpartei. Gewöhnliche Warenkörbe buchen also weiter
    atomar.
  - Im Beispiel des Reviews bucht Schritt 1 nur die Fackeln (−8); Schritt 3 wartet auf die nicht angenommene Zahlung.
  - Die `give`-Zuordnung liest alle Körbe der Gegenpartei.
  - Bekannte Folgen:
    - Die Börsenprüfung zieht den abhängigen Korb vorsorglich mit ab. Das kann nur ablehnen, nie falsch buchen.
    - Eine Zahlung in Höhe des abhängigen Korbs gilt wie bisher als dessen Münze. Es wird nie zweimal gezahlt.
- **HU-08 · Gebühr der Institution:**
  - Betroffen sind Zeilen der Gilde und des Tors: Buchzeilen mit `canon`, deren Partei keine Entität ist.
  - Ohne Gegenüber nimmt die Institution die Gebühr.
  - An der Gilde nimmt sie auch das Personal ihres Schalters. Das prüft das bestehende `deskStaff` aus `guild.js`, das
    auch Buch und HUD verwenden.
  - Nennt der Spieler eine andere anwesende Person, wird nichts gebucht. Er erhält eine Registrierungskarte bzw. ein
    Preisschild mit Knopf, Grund: „does not take this fee for the Guild/the gate“.
  - Das Tor behält seine Ortsautorität: Seine Zeile steht nur am Tor im Buch. Sein Wächter ist nur ein Name im Inhalt,
    deshalb gibt es keine neue Rollenliste.
- **HU-09 · Abbrechen:** Statisch geprüft, **keine Änderung**.
  - Der `no`-Zweig in `hub.js` ist synchron und eindeutig: `payConfirm = null`, dann `refresh()`.
  - Im Produkt fängt nichts den Klick ab, und nichts setzt die Rückfrage neu: weder die Dokument-Handler in
    `action_composer.js` noch die Bühnenkarte in `guild-trade.js`, die eigene Knöpfe ohne `data-av-pay` hat.
  - Offen ist der Weg im Treiber. `act()` klickt nicht, wenn `ready()` vorher meldet, dass ST beschäftigt ist, und ein
    verdeckter Knopf endet nach 5 s als `fail`.
  - Der Smoke überschreibt das Ergebnis `a` des Abbrechen-Schritts, deshalb ist keiner der beiden Fälle belegt.
  - Für den Einzelcheck empfohlen: `a.steps` des Abbrechen-Schritts und das DOM vor und nach dem Klick protokollieren.
  - Swipe unverändert, intermittierender Hostbefund (§6.3).
