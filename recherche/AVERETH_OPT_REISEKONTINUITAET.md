# Avereth · Abschließende experimentelle Optimierung der offenen Reisearchitektur (05.12.2026)

**Versuchsergebnis, keine Architekturentscheidung und keine Produktübernahme.**
- Die Entscheidung folgt nach dem unabhängigen GPT-Gegenreview und der Entscheidung des Nutzers.
- Keine Kanonänderung, keine persönliche Spielfreigabe. E4b bleibt gesperrt.

**Stände** (Branch `experiment/abc2-reise`):

| Kürzel | Commit | Inhalt |
|---|---|---|
| **C-offen2** (Referenz) | `caff68c496c1b8e043711f0dd4ab30b9cdbd337d` | unverändert aus dem Vorversuch: `.285` + gemeinsamer Promptpatch + offene Bewegungsautorität |
| K1 | `53b5b8c5cc38d0d5646171449f87d89f56159d09` | C-offen2 + Kontinuitätsregeln Zyklus 1 (explorative Läufe) |
| **K2** (Kandidat) | `337acff1e907799acb4b30d8de3d136192b6114d` | K1 + D2 `search_there` (Zyklus 2); Abschlussvergleich und Abnahme |

- K1/K2 liegen auf `2510b130` (C-modified v3). Ihr Inhalt ist C-offen2 plus Kandidat; C-modified ist darin verworfen.
- Diff gegen die Referenz: `patches/kandidat_K2_gegen_C-offen2_caff68c4.diff`.

**Unverändert geblieben:**
- der reguläre Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` (`fcb0343e`);
- `experiment/285c-open-arrival` (`a22d03a5`);
- der Stand C-offen2 `caff68c4`.

**Kosten:**
- 2,1784 USD von 3,00 USD;
- Schlüsselverbrauch 6,7437 → 8,9221 USD, deckungsgleich mit dem Ledger des Wächters;
- kein Modell- oder Providerwechsel, keine Überschreitung.

**Originale, Auswertungen, Gegenproben und Prüfsummen:** [`testrun_10b/openrouter-20261205-opt-reise/`](../testrun_10b/openrouter-20261205-opt-reise/README.md).

## 1. Ergebnis in Kürze

**Kein neuer Sieger. C-offen2 bleibt die beste praktisch belegte Lösung.**
- Der Kandidat K2 ist auf identischen Modellantworten in jedem geänderten Zug besser oder gleich.
- Im natürlichen Abschlussvergleich (2 Seeds × 2 Varianten) zeigt er aber **keine nachweisbare Verbesserung**.
- Seine Bewegungskennzahlen sind sogar schlechter, aus Ursachen, die nicht an seinen Regeln liegen (§7.4).

**Natürlicher Abschlussvergleich** (Seeds 289/290, verblindet ausgewertet, adversarial geprüft):

| | K2 | C-offen2 |
|---|---|---|
| Läufe / Eingaben | 2 / 320 | 2 / 306 (C2-s290 Harness-Abbruch nach 145) |
| Bewegungsversuche | 144 | 137 |
| konsistent (Klasse 1+2) | 117 (81 %) | 125 (91 %) |
| abgelehnt mit erklärtem Zugende (Klasse 3) | 24 | 8 |
| stille Widersprüche (Klasse 4) | 5 | 4 |
| Zusatzzüge | 46 | 23 |
| **verschiedene Probleme (bereinigt)** | **94** | **95** |
| davon Reise, Ort, Person | 40 | 43 |
| davon schwer / dauerhaft | 3 / 36 | 1 / 40 |

**Je Seed gepaart:**
- Seed 289: K2 78,9 % gegen 93,8 % konsistent, Zusatzzüge 36 gegen 7, Probleme 48 gegen 50.
- Seed 290: K2 83,6 % gegen 89,0 %, Zusatzzüge 10 gegen 16, Probleme 46 gegen 45.
- Seed 290 nur über die ersten 145 Züge: 82,4 % gegen 89,0 %, Zusatzzüge 10 gegen 16, Probleme 44 gegen 44.

**Woher die schlechteren Bewegungszahlen von K2 kommen** (§7.4): aus Episoden auf Codewegen, die K2 nicht verändert.
- **K2-s289:**
  - T80–T89: Planner-Bedingung „after: … agree to come along“ und fehlendes `go`;
  - T122–T127: Zahlungs-CLARIFY zwischen zwei Angeboten, 6 Züge.
- **K2-s290:** T104–T113, `no_go`-Kette an den Netzgestellen (Erzähler bewegt ohne Schritt des Spielers, Führerbedingung).
- **Prüfung:**
  - Keiner dieser Züge gehört zu den Zügen, in denen die K2-Engine auf denselben Antworten anders bucht als C-offen2.
  - Die Häufung der `no_go`-Ablehnungen hängt nicht am Katalog von B1.
- **Der Effekt der Regeln ist klein gegenüber der Streuung der Läufe:**
  - Auf den Abschlussläufen ändern die K2-Regeln bei identischen Antworten 23 Züge von rund 620 (§7.3), alle in der beabsichtigten Richtung.
  - Je Lauf entstehen dagegen 45–50 verschiedene Probleme aus Planner, Narrator und Extractor.

**Was der Auftrag ausdrücklich verlangte und was dabei herauskam:**
- **Doppelzählungen bereinigt:**
  - 229 verschiedene Probleme aus den Vorläufen;
  - die Abschlussauswertung führt jedes Problem genau einmal und genau einer Kategorie zu (§2, §7.1).
- **Decision-Ownership geklärt:** eine Testassertion, im Produkt aus.
  - Im Produktmodus laufen alle Gegenproben fehlerfrei.
  - Die drei Fälle zeigen eine vorbestehende, variantenunabhängige Lücke am Inventartor (§3).
- **Geschärft nach den Schutzprüfungen:**
  - A1 (Rückkehr per `person.new`) ist auf den Gebäudekern begrenzt, weil die breite Fassung dokumentierte Produktschutzfälle wieder öffnete;
  - W1 (Raumwechsel ohne `go`) ist wegen der Spielersouveränität ausgeschaltet (§4.1).
- **Technische Abnahme K2 bestanden** (§10):
  - Release-Profil wie `caff68c4` bis auf die erklärte Replay-Referenz;
  - Kandidatentests 10/10;
  - isolierte Smoke 70/70, Reise-Smoke 53/53.

**Empfehlung** (§12):
- Architektur C-offen beibehalten.
- Die einzelnen K2-Regeln sind als **optionale, schaltbare Kleinkorrekturen** mit gepaartem Beleg und ohne Schutzverlust geeignet:
  - A3, G1, B2, B3, D2, Q1, „let's“, Klammerausgleich;
  - D1 und A1-eng mit Vorbehalt.
- Ein Beleg für bessere Spielqualität im natürlichen Spiel fehlt. Dafür wären deutlich mehr gepaarte Läufe nötig, als das Budget erlaubte.
- Der größere Hebel liegt nicht mehr in der Bewegungsengine, sondern bei:
  - Planner: fehlendes `go`, Bedingungen;
  - Narrator: Bewegung ohne Schritt, erfundene Ergebnisse;
  - Personenbuchhaltung von X: neue Ids, fehlendes `with`.

## 2. Ausgangslage: bereinigte Ursachenanalyse (vorhandene Daten)

**Datenbasis:** die sechs Langläufe des Vorversuchs (A2, C-offen2, C-modified; je Seeds 285/286), der abgebrochene C2-Lauf und die sechs Pilotläufe.

**Doppelzählungen bereinigt.**
- Die bisherigen Segmentauswertungen zählten dasselbe Problem mehrfach:
  - eine doppelte Ortsid zugleich als Duplikat, als Wiederbesuch mit neuer Id und als Fehlerklasse 7;
  - eine Personenspaltung in jedem späteren Zug.
- Sie vermischten außerdem Orts- und Personenidentität.
- Neu ist eine Liste **verschiedener Probleme**: jedes reale Problem genau einmal, mit genau einer Kategorie und allen betroffenen Zügen als `turns_affected` (`auswertung/offline/issues.json.xz`).
- Ergebnis: 229 verschiedene Probleme statt der früheren Mehrfachzählung.

| Kategorie | A2 | C-offen2 | C-modified |
|---|---|---|---|
| PLACE_DUPLICATE (zweite Id für denselben Ort) | 3 | 4 | 7 |
| PLACE_MERGE | 3 | 3 | 2 |
| PLACE_GEOGRAPHY (falscher Elternort) | 4 | 4 | 4 |
| QUEST_PLACE | 3 | 0 | 0 |
| SEEN_NOT_REACHED | 1 | 0 | 1 |
| ARRIVAL_LOST | 7 | 5 | 7 |
| BLOCKED_MOVE | 12 | 9 | 7 |
| PERSON_DUPLICATE | 3 | 5 | 6 |
| PERSON_ABSENT | 4 | 5 | 5 |
| PERSON_STRAY | 5 | 2 | 6 |
| COMPANION_LOST | 0 | 1 | 1 |
| PLANNER_MISREAD | 7 | 6 | 8 |
| NARRATOR_INVENTION | 13 | 9 | 12 |
| CLOCK_DRIFT | 3 | 2 | 4 |
| LOOP | 1 | 3 | 6 |
| TECHNICAL | 3 | 1 | 2 |
| OTHER | 7 | 10 | 3 |
| **verschieden, gesamt** | **79** | **69** | **81** |

Zum Vergleich die alte Zählweise für dieselben Läufe:
- Duplikate 10 / 8 / 13;
- falscher Elternort 15 / 9 / 10;
- Personenbefunde 49 / 41 / 44.

**Rangfolge der Mechanismen in den offenen Läufen** (Schwere × Dauer × Häufigkeit):
1. **Ortsidentität:** eine zweite Id für einen bekannten Ort. Zum Beispiel:
   - „Miller's Reach up the road“;
   - „Barrowmill“ neben einem Bericht, der den Ort schon so nannte;
   - ein Wehr, das aus dem P/X-Katalog gefallen war.
2. **Personen über Ortswechsel:**
   - abgewiesenes `arrive.with` für jemanden, der am Ziel wohnt;
   - der PULSE-Halt verlor Begleiter;
   - Angestellte am Arbeitsplatz wurden nicht eingetragen.
3. **Personenspaltungen:** `npc_continuity` weist ein `person.new` mit der bekannten Id ab, und X vergibt danach eine zweite Id.
4. **Planner:** fehlendes `go`, oder ein `go` verworfen, weil die Nachricht auch eine Frage enthielt.
5. **Zeitdrift:** Rast oder Suche nach einem Weg in derselben Nachricht wurde „bis zur Ankunft“ zurückgehalten.

**Engine-vermeidbar:** Bei 71 der 150 Probleme der offenen Läufe (C-offen2, C-modified) hielt die Normalisierung eine deterministische Regel (ohne Modellaufruf und ohne Wortliste) für plausibel; bei 44 weiteren teilweise. Daraus entstanden die Regeln des Kandidaten (§4).

## 3. Decision-Ownership-Abweichungen in den Gegenproben geklärt

**Ursache:**
- Die gescheiterten Gegenproben des Vorversuchs warfen „Decision Ownership: …“-Fehler.
- Diese Prüfung ist eine **reine Testassertion**: `OWNERSHIP_ASSERT` in `world.js`, eingeschaltet von `tests/helpers.js`.
- Im Produkt ist sie aus.
- Die Gegenproben luden `tests/helpers.js` und liefen deshalb mit der Assertion.

**Nachmessung** (C-offen2 `caff68c4`, 301 Ankunftszüge der sechs Langläufe, drei Politiken):

| Ownership-Assertion | Fehler | abweichend buchende Züge |
|---|---|---|
| an (Testmodus) | 3 | 29 |
| aus (Produktmodus) | **0** | 29 |

**Die drei Fälle sind variantenunabhängig und keine Reisefrage:**
- **C2-s285b T60, T85:**
  - Alaric trägt sein Seil zu Maren, X meldet `object.move {new: "…rope coil"} → npc.maren`.
  - Die Engine löst den Namen auf das Seil in seinem Gepäck auf und verschiebt es ohne `give` des Spielers.
  - Die Assertion meldet „pc.inventory ohne Tor“.
  - Das ist eine **vorbestehende Lücke im Inventartor des Produkts**, gleich in A2 und C-offen2. Empfehlung: getrennt prüfen, außerhalb dieses Auftrags.
- **C2-s286 T132:**
  - Ein `leave` schreibt die Erinnerung der ersten Sichtung (`memory.recorded`).
  - Das ist harmlos; die Ownership-Tabelle kennt diesen Nebenweg nur nicht.

Alle Gegenproben dieses Auftrags laufen im Produktmodus (`assertOwnership(false)`) und reproduzieren ohne Fehler.

## 4. Der Kandidat K2 (C-offen2 + Kontinuitätsregeln)

**Grundsätze:**
- C-offen2 (`caff68c4`) ist die Basis. Die offene Bewegungsautorität bleibt unverändert.
- Alle neuen Regeln sind allgemein:
  - keine Ortsnamen-Sonderregeln, keine neuen Wortlisten;
  - keine zusätzlichen Modellaufrufe, keine Bestätigungsschritte.
- Jede Regel hat einen Schalter in `content/rules.json` → `continuity`. Alle Schalter aus ergibt `caff68c4`, mit zwei Ausnahmen ohne Schalter (siehe Tabellenende).
- C-modified v1–v3 ist verworfen. R1 lehnte in den Langläufen drei richtige Ankünfte ab; R2 griff nie.

| Schalter | Regel | Ursprung in den Daten | Wirkung offline |
|---|---|---|---|
| `person_return` (A1) | Ein bekannter Abwesender, den X als `person.new` mit seiner Id meldet, kehrt zurück (`enter`). Nur wenn er **an diesem Ort oder einem Ort darüber/darin** gebucht ist. | Schankmagd der Inkwell, im Schankraum als neu gemeldet (CM-s285 T103/T104) | 2 Züge |
| `met_at_arrival` (A3) | Wer laut Bericht „mit ihm“ ankommt, aber am Ziel wohnt, ist bei der Ankunft dort, statt abgewiesen zu werden (`arrive.with: world_rule`). | Böttcher Berrin, Thornden-Schreiber, Wirtin, Schreiber im Gildenhaus | 6 Züge in alten Läufen, 8 in den Abschlussläufen (§7.3) |
| `catalog_visited` (B1) | Besuchte Orte der Siedlung (draußen: des Reichs) bleiben im PLACES-Katalog von P und X. | Wehr fiel aus dem Katalog, X legte `loc.the_weir` neu an (CM-s285 T80) | wirkt im Prompt, offline nicht nachspielbar |
| `clause_question` (Q1) | Ein Fragezeichen gehört zum letzten Satzteil: Eine Frage nach `;`, `:` oder Gedankenstrich hebt die zitierte Tat davor nicht auf. | „…back to town tonight; shall I fetch you?“ (CM-s285 T98), „…walk toward their fire, calling: have you seen…?“ (T152) | von 5 Fragewürfen aller Läufe bleiben 2 (die beiden falschen) erhalten |
| `local_wild` (G1) | Offenes Gelände, das X an einen **Ort einer Siedlung** hängt (Anleger, Mühle, Wegrand), wird dort offener Ort, statt ins Reich gehoben zu werden. Gelände an der Siedlung selbst bleibt im Reich. | Schlickwatt hinter dem Zaun (CM-s285 T147), Mühlteichrand (C2-s286 T151), Durchlass (T55) | 4 Züge |
| `halt_party` (A4) | Wer sich im Zug anschließt oder folgt, geht mit zum PULSE-Halt auf der Straße. | Doret und Frike verschwanden beim Halt (C2-s285b T147, schwer) | 1 Zug |
| `report_names` (B2) | Der Eigenname, mit dem ein Ortsbericht beginnt („the Barrowmill, half a mile down…“), benennt diesen bekannten Ort. | Zweite Id für die Barrowmill (C2-s286 T144) | 1 Zug |
| `head_name` (B3) | Voller Name eines bekannten Ortes plus Ortsangabe („Miller's Reach up the road“) ist dieser Ort. Der Ort als bloßes Wahrzeichen („toll house by the east gate“) bleibt neu. | Zweite Siedlung „Miller's Reach up the road“ (CM-s286 T139) | 1 Zug in den Langläufen, 2 im Batch-Korpus |
| `rest_in_town` (D1) | Rast oder Schlaf nach Wegen innerhalb der Siedlung wird gebucht, nicht bis zur Ankunft zurückgehalten. Raumbuchung, PULSE-Halt und ausstehende Zahlung prüfen weiter. | Schlaf im Zimmer der Inkwell „NOT DONE“, Uhr sprang zurück (CM-s285 T101), dazu C2-s285b T120 | 2 Züge |
| `search_there` (D2, Zyklus 2) | Eine Suche nach Wegen zu **bekannten** Orten der Siedlung (draußen: direkt daneben) wird am Ziel des letzten Wegs gewürfelt. Neue oder ferne Ziele, eine ganze Siedlung, Dungeon und Händlersuche warten wie bisher. | Explorativer Lauf K1-s287 T29–T40 (§6) | 16 Züge in allen 15 Läufen, 6 in den Abschlussläufen |
| `within_building` (W1) | Ein erzählter Raumwechsel im selben Gebäude braucht kein `go`. **Ausgeliefert AUS** (§4.1). | Hinterzimmer, Dachboden, Kammer nach bezahltem Bett | – |
| ohne Schalter | „let's“ zählt als erste Person (`agency.js`). | „Let's …“ als NPC-Tat verworfen (C2-s286 T154) | 1 Zug |
| ohne Schalter | Der JSON-Klammerausgleich verwirft eine Schließklammer der falschen Art (`delta.js`). | X-JSON beendete den Lauf C2-s285 in T48 (`extractor_failed`) | Batch-Korpus b19-mage#30: gleiche Buchung, ein Reparaturaufruf weniger |

### 4.1 Geschärft oder verworfen nach den Schutzprüfungen

Das vollständige Release-Profil des ersten Entwurfs zeigte 16 neue rote Prüfungen. Sie haben die drei breitesten Regeln zurückgeschnitten:

- **A1 in der breiten Form verworfen** (jeder bekannte Abwesende kommt per `person.new` zurück):
  - Sie hätte in den alten Läufen weitere neun Personenzüge geheilt: Maren, Fremder im Friesmantel, Frau vom Getreidehof, Taubenhalter.
  - Sie öffnete aber dokumentierte Produktfehler wieder (protect107, Run 13/14, npc209, ENT-323 „KURZNAME_OHNE_BELEG“): X meldet einen längst Abgereisten als wieder da (Brast „heading home“), oder ein Namensvetter wird zur bekannten Person.
  - Die Rückkehr mit Beleg bleibt `enter`.
  - Ebenfalls fraglich war die Wirkung in CM-s286 T155: Der Fährmann an der Alderwatch-Fähre erhielt die Id des Fährmanns Oddric.
- **W1 ausgeschaltet:**
  - Der Raumwechsel ohne eigenen Schritt bewegte ihn auch gegen seine Worte, zum Beispiel „I only want to pay. I stay here.“ (`user12_travel`; Review von .190, G3).
  - Spielersouveränität geht vor. Damit bleibt der Fall „Bett bezahlt, Erzähler schickt ihn hinauf, `no_go`“ bestehen.
- **G1 eingeschränkt:** Gelände „east of Glassmere“, das X an die Siedlung selbst hängt, liegt draußen vor dem Tor (Run16 T35) und bleibt im Reich.
- **D1:** zwei Lodging-Prüfungen beschrieben die bisherige Zurückstellung „wie immer“. Sie prüfen jetzt beide Fassungen (Schalter an/aus).

**Nicht umgesetzt**, weil zu selten, zu riskant oder nur mit Wortprüfung möglich:
- Angestellte automatisch am Arbeitsplatz eintragen (A3 deckt den häufigsten Fall ab);
- `present:false`-Personen;
- Ankunftshinweise nur für den genauen Ort;
- Namensenthaltung „the weir“ ⊂ „Riverside Weir“;
- Raumkinder gleichen Typs („common room“ einer Wirtschaft);
- vollständiges Buchen nach Ankunft für alle Tätigkeiten;
- Halt-Punkt-Ankunft bei vorgelagertem Wegstück (CM-s285 T57).

## 5. Offline-Gegenproben (kostenlos, auf vorhandenen Originalen)

**Werkzeuge:**
- `harness/cf_engine.mjs`: jede aufgezeichnete X-Antwort, mit einer anderen Engine erneut angewandt;
- `harness/cf_plan.mjs`: jede aufgezeichnete Planner-Antwort, mit einer anderen Engine erneut aufbereitet.
- Beide arbeiten im Produktmodus. Sie verglichen Referenz und Kandidat auf denselben Modellantworten.

**Datenbasis:** 13 Läufe aus dem Vorversuch (6 Langläufe, 1 Abbruch, 6 Pilotläufe) und die beiden explorativen Läufe.

**Ergebnis:**
- **Extractor-Stufe:** 15 Züge buchen mit K1 anders als mit C-offen2, alle beabsichtigt:
  - A3: Personen am Ziel;
  - G1: Geografie;
  - B2/B3: keine zweite Id;
  - A1: Schankmagd;
  - A4: Begleiter am Halt.
  - Keine Wiedergabefehler.
- **Planner-Stufe:** 8 Züge mit K1 (Q1 ×2, „let's“ ×1, D1 ×2, dazu drei Fälle, in denen nur der Grund der Ablehnung wechselt). K2 bringt 16 weitere durch D2.
- **Release-Profil gegenüber `caff68c4`:** einzige zusätzliche rote Prüfung ist die Replay-Referenz der vier Schnellläufe.
  - Im Batch-Korpus stehen 17 zusätzliche, nicht akzeptierte Abweichungen. Alle sind erklärt (D1/D2-Buchungen, B3-Auflösung, A1, Q1, Klammerausgleich); Liste in `auswertung/abnahme/release_k2_korpus.txt`.
  - Die Moderne-Korpus-Zahlen sind bis auf einen Fall gleich (D2).

## 6. Explorative Läufe (K1, Seeds 287 und 288) und Zyklus 2

**Rahmen:**
- Zwei natürliche Langläufe mit K1 (`53b5b8c5`), je 160 Eingaben, beide „done“.
- Kosten zusammen 0,713 USD.
- Diese Daten dienten nur der Optimierung; sie fließen nicht in den Abschlussvergleich ein.

**Befunde:**
- **Neue Quelle für Zusatzzüge (gilt ebenso in C-offen2):**
  - „Zum bekannten Ort X gehen und dort suchen“ in einer Nachricht stellt die Suche zurück: „NOT DONE — the earlier journey has not arrived yet“.
  - In K1-s287 T29–T40 lernte der Testspieler, Ankunft und Suche zu trennen („arrival and search must be split“), mit sieben Zurückstellungen in zwölf Zügen.
  - Daraus entstand **D2 `search_there`** (§4), der einzige Zyklus-2-Baustein.
  - Offline: 16 Züge über alle 15 Läufe, davon 8 aus den alten Läufen.
- **X-Reparaturen 10 und 12 je Lauf** (C-offen2-Referenz 5 und 6):
  - Gleiche Gründe wie dort: fehlendes `arrive` für ein erreichtes Ziel, unbeantwortete `expected`-Schlüssel, ungültige Preisangaben.
  - Kein Kandidateneffekt; die Abschlussläufe liegen bei 10/5 (K2) gegen 10/13 (C-offen2).
- **Übrige Hinweise sind keine Engine-Regel wert:**
  - W1-Fall „Dachboden bezahlt, `no_go`“ (bewusst aus);
  - X vergibt einer Person drei Ids (Cole);
  - Planner-Fehlschläge mit sicherer Fortsetzung.

Danach war die Optimierung beendet: Weitere Regeln versprachen keinen deutlichen Gewinn mehr, ohne Schutz oder Souveränität zu berühren.

## 7. Abschlussvergleich K2 gegen C-offen2

### 7.1 Durchführung

**Läufe:**
- Vier natürliche Langläufe, gepaart: Seeds **289** und **290** (frisch, weder 285/286 noch 287/288).
- Je Seed K2 (`337acff1`) und C-offen2 (`caff68c4`).
- Gleicher Leitfaden (`travel_abc2.json`), gleiches LLM-Testspielerprofil, gleiche isolierte SillyTavern-1.19.1-Sandbox.
- Alle vier liefen parallel durch denselben Kostenwächter.

**Modell:**
- Unverändert `z-ai/glm-5.3-flash`, Provider `wafer/us`, `allow_fallbacks: false`, `reasoning_effort: low`.
- Kein Fallback, kein Wechsel.

| Lauf | Commit | Eingaben | Ende |
|---|---|---|---|
| K2-s289 | `337acff1` | 160 | done |
| C2-s289 | `caff68c4` | 160 | done |
| K2-s290 | `337acff1` | 160 | done |
| C2-s290 | `caff68c4` | **145** | **Harness:** „page.evaluate: Target crashed“; der Browser-Tab des Runners stürzte bei vier parallelen Instanzen ab. Kein Engine-Fehler, Zug 146 ohne Extraktion. |

**Umgang mit dem Abbruch:**
- Der Lauf wurde nicht wiederholt. Ein Neulauf hätte einen anderen Spielverlauf ergeben und das gepaarte Design nicht verbessert.
- Seed 290 wird zusätzlich auf den ersten 145 Zügen beider Läufe verglichen (§7.2).

**Verblindung:**
- Die vier Läufe gingen unter zufällig gezogenen Kennungen F1–F4 an die Auswerter. Die Zuordnung wurde vor der Auswertung gezogen (`auswertung/final/blind_mapping_PRIVATE.json`).
- `blind.mjs` entfernt Commit, Lauf-Id und die C-Diagnose. Der Kandidat schreibt keine eigenen Diagnosefelder.

**Auswertung** (Rubrik v3 = v2 + bereinigte Problemliste):
- je Lauf vier Segmentauswerter (Züge 1–40, 41–80, 81–120, 121–Ende);
- danach ein adversarialer Prüfer je Lauf, der Bewegungsbefunde bestätigt, korrigiert oder widerlegt;
- derselbe Prüfer führt die Segmentprobleme zu **einer** Problemliste des Laufs zusammen: dasselbe Problem nur einmal, jede PLACE-, QUEST- und PERSON-Angabe gegen `digest.json` geprüft.

### 7.2 Ergebnisse je Lauf (nach Prüfung und Korrektur)

**Prüfer:**
- Sie bestätigten 62–84 Bewegungsbefunde je Lauf.
- Sie korrigierten 5–16 Befunde je Lauf, widerlegten 0–1 und ergänzten 0–3.
- Kein Segmentproblem wurde widerlegt. Mehrfach erfasste Probleme wurden zusammengeführt, falsche Kategorien berichtigt.

| | K2-s289 | C2-s289 | K2-s290 | C2-s290 | C2-s290 / K2-s290 bis Zug 145 |
|---|---|---|---|---|---|
| Eingaben | 160 | 160 | 160 | 145 | 145 / 145 |
| Bewegungsversuche | 71 | 64 | 73 | 73 | 73 / 68 |
| Klasse 1 / 2 / 3 / 4 | 50 / 6 / 14 / 1 | 56 / 4 / 4 / 0 | 58 / 3 / 10 / 2 | 61 / 4 / 4 / 4 | 61/4/4/4 · 53/3/10/4 |
| konsistent (1+2) | 78,9 % | 93,8 % | 83,6 % | 89,0 % | 89,0 % · 82,4 % |
| unverlangte Bewegungen | 2 | 1 | 6 | 1 | – |
| Zusatzzüge | 36 | 7 | 10 | 16 | 16 · 10 |
| verschiedene Probleme | 48 | 50 | 46 | 45 | 44 · 44 |
| davon Reise/Ort/Person | 20 | 24 | 20 | 19 | 19 · 18 |
| schwer / mittel | 2 / 17 | 0 / 18 | 1 / 15 | 1 / 11 | 1/11 · 1/14 |
| dauerhaft (>10 Züge) | 18 | 26 | 18 | 14 | 14 · 17 |
| Schleifenzüge (CLARIFY, Zahlung, Handel) | 22 | 14 | 20 | 15 | – |
| X-Ankünfte / gebucht / `no_go` | 56 / 48 / 8 | 45 / 45 / 2 | 66 / 49 / 13 | 63 / 58 / 3 | – |
| neue Orte | 38 | 25 | 35 | 35 | – |

**Bereinigte Problemkategorien** (beide Läufe je Variante, jedes Problem einmal):

| Kategorie | K2 | C-offen2 |
|---|---|---|
| PLACE_DUPLICATE | 8 | 6 |
| PLACE_MERGE | 1 | 1 |
| PLACE_GEOGRAPHY | 2 | 4 |
| QUEST_PLACE | 0 | 1 |
| SEEN_NOT_REACHED | 0 | 0 |
| ARRIVAL_LOST | 1 | 3 |
| BLOCKED_MOVE | 5 | 2 |
| PERSON_DUPLICATE | 10 | 7 |
| PERSON_ABSENT | 6 | 8 |
| PERSON_STRAY | 6 | 8 |
| COMPANION_LOST | 1 | 3 |
| PLANNER_MISREAD | 14 | 12 |
| NARRATOR_INVENTION | 15 | 8 |
| LOOP | 8 | 9 |
| CLOCK_DRIFT | 3 | 4 |
| TECHNICAL | 1 | 3 |
| OTHER | 13 | 16 |
| **gesamt** | **94** | **95** |

### 7.3 Gepaarte Gegenprobe auf den Abschlussläufen (identische Modellantworten)

**Methode:** Jeder aufgezeichnete Planner- und Extractor-Ruf der vier Abschlussläufe wurde mit beiden Engines erneut angewandt; keine Modellaufrufe.

**Ergebnis:** K2 bucht in **23 von rund 620 Zügen** anders als C-offen2, alle in der beabsichtigten Richtung.

- **Extractor-Stufe (10 Züge):**
  - A3, Person am Ziel statt `arrive.with: world_rule` (8). In den **C-offen2-Läufen** hätte K2 eingetragen:
    - den Schreiber im Gildenhaus (C2-s290 T14);
    - Torwärter und Tuchhändlerin (C2-s289 T10);
    - Wirt und Tochter des Hearthstone (C2-s290 T76).
  - G1, Geografie (2): das Furtufer (C2-s289 T21) und der Graben unter dem von X angelegten Haus Hoskens (K2-s289 T78) bleiben in Alderwatch statt im Reich.
- **Planner-Stufe (13 Züge):**
  - D2, Suche am Ziel statt „NOT DONE“ (6, davon 4 in C-offen2-Läufen);
  - D1, Schlaf nach Wegen in der Stadt gebucht (3);
  - Q1/„let's“, Schritt oder Annahme nicht mehr verworfen (4).

Ein Zug, in dem K2 auf den K-Läufen anders gebucht hat und der zugleich als Problem zählt: K2-s290 T74. Dort buchte D1 den Schlaf richtig; das Problem ist die falsche Ortszuordnung durch X (Speicherboden statt Gasthausboden). Der Ort stand auch ohne B1 im X-Katalog (`auswertung/final/nogo_probe_*.txt`, `harness/catalog_probe.mjs`).

### 7.4 Woher die Unterschiede im natürlichen Spiel kommen

**Mechanismen der K2-Ablehnungen (Klasse 3) laut geprüfter Auswertung:**
- Planner ohne `go` oder mit falscher Bedingung, anschließend `no_go` oder `passage`: K2-s289 T80–T89, T116–T117, T158, T160; K2-s290 T34, T45, T55, T104–T113.
- Erzähler bewegt ohne Schritt des Spielers: K2-s290 T16, T46, T90, T91, T117, T127.
- Zahlungs-CLARIFY bei zwei Angeboten: K2-s289 T122–T127.
- Raumwechsel nach bezahltem Bett ohne `go` (W1 bewusst aus, gleich in C-offen2): K2-s289 T65, T128.

Diese Wege sind in K2 und C-offen2 Code für Code gleich: Interpreter, Planner-Bedingung, Zahlungsbindung, `no_go`-Firewall.

**Gegenprüfung über alle `no_go`-Ablehnungen der Abschlussläufe** (`nogo_probe`):
- In den K2-Läufen meldete X 21 solche Ankünfte; C-offen2 kam auf 5.
- 12 davon zielten auf neue Orte, 9 auf bekannte.
- Nur 2 der bekannten Orte (K2-s290 T113, T140) standen allein durch B1 im X-Katalog. Auch dort fehlte der eigene Schritt; die Ablehnung wäre ohne B1 ebenso gekommen, nur mit neuer Id.

**Gesamtbild:**
- Die Unterschiede zwischen den Läufen entstehen in Episoden, die der Testspieler und die Modelle je Lauf anders entwickeln.
- Bei zwei Läufen je Variante überdecken sie den kleinen, gepaart nachgewiesenen Effekt der Regeln.
- Ein negativer Effekt von K2 ist nicht belegt; ein positiver im natürlichen Spiel ebenfalls nicht.

## 8. Ortsidentität, Geografie und Personen

**Ortsidentität (PLACE_DUPLICATE/MERGE):**
- 9 Fälle in K2, 7 in C-offen2.
- Alle K2-Fälle stammen aus X- oder Planner-Wahlen und berichteten Adressen, etwa:
  - Hoskens zweites Haus aus einer Händlerauskunft;
  - „Marlow's Folly“ aus einer Rede;
  - ein Wehr unter anderem Namen;
  - der Speicherboden-Fehlgriff.
- Keiner stammt aus B2 oder B3. Diese Regeln greifen nur bei Eigennamen aus Ortsberichten und vollem Namen mit Ortsangabe; offline verhindern sie die zwei bekannten Duplikate ohne Fehlgriff (§5).

**Geografie:** 2 Fälle in K2, 4 in C-offen2. G1 wirkte zweimal (§7.3). Beide K2-Geografieprobleme gehen auf X und P zurück (Wildvorrat unter den Mergelgruben, Flutkeller unter den Netzgestellen), keines auf G1.

**Personen** (Duplikat, abwesend, verirrt, Begleiter verloren):
- 23 Fälle in K2, 26 in C-offen2.
- In beiden Varianten dominieren:
  - X vergibt neue Ids für bekannte Personen (Cole, Hosken, Fischer, Keller-Mann);
  - fehlendes `with` beim Weitergehen;
  - `party_follow` trägt Gefährten mit, die die Geschichte zurücklässt.
- A3 und A4 setzen genau an den Punkten an, die die Engine selbst entscheidet. Die übrigen sind Extractor-Disziplin.

**Quest- und Populationsorte:** In K2 trat kein QUEST_PLACE-Fall auf, in C-offen2 einer.

**Gesehen statt erreicht:** in keinem Abschlusslauf.

## 9. Kosten, Aufrufe, Leistung

| Lauf | Kosten (USD) | je Eingabe | Minuten | s/Eingabe | Aufrufe P / N / X (+Reparatur X) |
|---|---|---|---|---|---|
| K1-s287 (explorativ) | 0,3578 | 0,00224 | 51 | 14,5 | 154 / 141 / 141 (+10) |
| K1-s288 (explorativ) | 0,3556 | 0,00222 | 53 | 15,2 | 149 / 144 / 144 (+12) |
| K2-s289 | 0,3719 | 0,00232 | 53 | 14,9 | 157 / 146 / 145 (+10) |
| C2-s289 | 0,3791 | 0,00237 | 57 | 16,5 | 153 / 150 / 152 (+8) |
| K2-s290 | 0,3822 | 0,00239 | 60 | 17,4 | 158 / 153 / 154 (+4) |
| C2-s290 (145) | 0,3319 | 0,00227 | 43 | 13,2 | 140 / 135 / 135 (+13) |
| **gesamt** | **2,1784** | | | | |

- K2 braucht keine zusätzlichen Modellaufrufe.
- Der Klammerausgleich spart Reparaturaufrufe, wo X-JSON nur eine falsche Schließklammer hat.
- Laufzeiten und Kosten je Eingabe liegen im Rahmen des Vorversuchs (0,0022–0,0024 USD).

**Budget:**

| Posten | USD |
|---|---|
| Exploration | 0,713 |
| Abschluss | 1,465 |
| Reserve, ungenutzt | 0,822 |

Die Reserve blieb ungenutzt, weil ein Neulauf von C2-s290 den gepaarten Vergleich nicht verbessert hätte.

## 10. Technische Abschlussprüfung (K2 `337acff1`)

| Prüfung | Ergebnis |
|---|---|
| `npm run test:release` (406 Testdateien + 2 Korpusvergleiche) | gegenüber `caff68c4`: **eine** zusätzliche rote Prüfung, die Replay-Referenz der vier Schnellläufe; Abweichungen erklärt (§5) |
| Kandidatentests `tests/replay/continuity_candidate.test.js` | 10/10 (an/aus je Schalter, Schutzfälle) |
| `npm run smoke:st:isolated` (stehende Mock-Kampagne, kein API-Schlüssel) | **OK 70/70** |
| `npm run smoke:st:isolated -- --mode travel271` (Wege und Ziele, typisierte Reise, `#go`) | **OK 53/53** |
| Speichern/Laden/Revisionen | Teil des Release-Profils (`movement_chain` AK1: Speicher-Rundlauf faltet gleich; Revisionstests); keine neue rote Prüfung |
| Natürliche Läufe | 4 von 4 K-Läufen „done“ (160 Eingaben); keine Engine-Abbrüche in K oder C-offen2 |

Die roten Prüfungen von `caff68c4` selbst (49, unter anderem `continuity211_travel` #23/#29) sind unverändert. Sie gehören zur Variante C-offen gegenüber dem Produkt `.285` und wurden im Vorversuch dokumentiert.

**Geänderte Produkttests:**
- `tests/v4/c6651_lodging.test.js`: zwei Erwartungen zur Rast nach einem Weg prüfen jetzt beide Fassungen, je nach Schalter `rest_in_town`.
- Neu: `tests/replay/continuity_candidate.test.js`.
- Sonst keine.

## 11. Grenzen dieser Messung

- **Zwei Seeds je Variante:**
  - Die natürliche Streuung zwischen Läufen ist größer als der Effekt der Regeln.
  - C-offen2 allein lag im Vorversuch bei 80 % und hier bei 91 % konsistenten Bewegungen.
  - Ein Unterschied von 10 Prozentpunkten zwischen zwei Paaren ist kein belastbarer Effekt.
- **Ein Abschlusslauf endete nach 145 Eingaben** (Harness). Der verkürzte Vergleich ändert das Bild nicht.
- **Die Auswertung ist modellgestützt:** verblindet, mit adversarialer Prüfung und Gegenprobe gegen `digest.json`. Einzelurteile bleiben Ermessenssache, etwa ob eine Begleiterzuordnung Absicht oder Versehen ist.
- **Die gepaarte Gegenprobe zeigt nur die Engine-Wirkung bei gleichen Antworten.** Folgewirkungen auf spätere Erzählungen (anderer Verlauf nach einer anderen Buchung) erfasst sie nicht.
- **B1 und D2 wirken auch auf Prompts.** Ihr Einfluss auf die Modellentscheidungen ist offline nicht messbar.

## 12. Urteil und empfohlene Architektur

**Urteil:**
- Eine deutlich bessere Variante ist **nicht ausreichend belegt**. C-offen2 bleibt die beste praktisch belegte Lösung.
- Der Auftrag erlaubt dieses Ergebnis ausdrücklich. Weitere Regeln versprechen nach den explorativen Läufen keinen messbaren Gewinn mehr, ohne Schutz oder Souveränität zu berühren.

**Empfohlene Architektur** (für das Gegenreview und die Entscheidung des Nutzers):
1. **Offene Bewegungsautorität (C-offen) als Grundlage.** Bindend bleiben:
   - Ortsidentität, mechanische Hindernisse, Dungeon-Teile und Tore;
   - PULSE-Halt, Kampf;
   - Bedingungen eines Schritts;
   - `no_go`, also kein Ortswechsel ohne Schritt des Spielers.
2. **Optional, je Schalter, auf C-offen2 aufsetzbar:** die K2-Regeln mit gepaartem Beleg und ohne Schutzverlust.
   - A3 `met_at_arrival`: am häufigsten wirksam.
   - G1 `local_wild`, B2 `report_names`, B3 `head_name`.
   - D2 `search_there`: spart Zusatzzüge bei „hin und suchen“.
   - Q1 `clause_question`, „let's“, Klammerausgleich.
   - D1 `rest_in_town`: ändert die bisher bewusst zurückgestellte Rast; Produktentscheidung.
   - A1 eng `person_return`: nur Gebäudekern; Nutzen klein.
   - A4 `halt_party`: seltener Fall, schwerer Schaden.
   - B1 `catalog_visited`: unschädlich gemessen, aber ohne eigenen Nachweis.
   - **Nicht empfohlen:** W1 (Souveränität), A1 breit (öffnet Schutzfälle), C-modified (lehnte richtige Ankünfte ab).
3. **Der nächste Hebel liegt außerhalb der Bewegungsengine:**
   - Planner: fehlendes `go`, falsch gelesene Bedingungen und Negation (K2-s289 T80, T116), Raumwechsel nach bezahltem Bett;
   - Narrator: Bewegung ohne Schritt, erfundene Ergebnisse (15 bzw. 8 Probleme);
   - X-Personenbuchhaltung: neue Ids für Bekannte, fehlendes `with`.
   - Dafür wären gezielte Prompt- oder Vertragsarbeit und eine eigene Messreihe nötig. Das gehört nicht mehr zu diesem Auftrag.
4. **Getrennt zu prüfen (Produkt, variantenunabhängig):**
   - die Inventartor-Lücke (`object.move {new}` auf einen gehaltenen Gegenstand ohne `give`, §3);
   - die Browser-Stabilität bei vier parallelen Runner-Instanzen.

## 13. Fragen für das GPT-Gegenreview

1. Reichen 23 gepaart bessere Züge (identische Antworten) ohne Schutzverlust, um einzelne K2-Regeln aufzunehmen, obwohl der natürliche Vergleich keinen Vorteil zeigt? Oder ist ein natürlicher Nachweis Voraussetzung?
2. Ist die Zuordnung der K2-Bewegungsablehnungen zu Planner-, Narrator- und Zahlungsepisoden (§7.4) überzeugend? Oder gibt es einen Weg, auf dem B1 oder D2 über die Prompts mehr Erzählerbewegungen ohne Schritt auslösen?
3. Soll D1 (Rast nach Wegen in der Siedlung sofort buchen) die bisher bewusst zurückgestellte Rast ablösen, oder bleibt die Zurückstellung Produktregel?
4. Ist die Begrenzung von A1 auf den Gebäudekern richtig? Oder sollte eine belegte Rückkehr (Name im erzählten Satz) auch bei unbekanntem Aufenthalt zugelassen werden? Das widerspräche den Schutzfällen Run 13 und Run 14.
5. Soll der nächste Schritt eine Planner- und Narrator-Messreihe sein statt weiterer Engine-Regeln?

## 14. Reproduktion

**Gegenproben** (offline, ohne Kosten):
- `harness/cf_engine.mjs` und `harness/cf_plan.mjs` mit `<engine root>` und den Laufordnern; Vergleich mit `harness/cfe_diff.mjs`.
- `harness/q1_cf.mjs`, `name_scan.mjs`, `wild_climb.mjs`, `a1_where.mjs`, `nogo_probe.mjs`, `catalog_probe.mjs` für einzelne Regeln.
- Replay-Korpus: `harness/quick_replay.mjs` und `quick_dump.mjs`.

**Läufe:** `harness/run_opt.sh <K|C2> <seed> <port>` hinter `harness/budget_guard2.mjs` (Anteile in `budget.json`, Ledger `ledger.jsonl.xz`).

**Auswertung:**
- `digest2.mjs` → `metrics.mjs` → `blind.mjs`;
- `make_eval3.sh` (Rubrik `rubric3.md`, Prompts `eval_prompt3.md`, `check3_prompt.md`);
- `consolidate3.mjs` → `aggregate3.mjs`.

**Abnahme:** `npm run test:release`, `npm run smoke:st:isolated` und `npm run smoke:st:isolated -- --mode travel271` im Checkout `337acff1`; Logs unter `auswertung/abnahme/`.

---

## 15. GPT-Gegenreview vom 05.12.2026 – Abschlussbewertung und Konsolidierung

**Eigenständige Gegenprüfung; Claudes Bericht oben bleibt unverändert.** Geprüfte Referenzen: main `71fe8412`, Entwicklungsbranch `fcb0343e` (.285), C-offen2 `caff68c4`, K1 `53b5b8c5`, K2 `337acff1`. Quellen: vollständiger Abschlussbericht, Runarchiv, aggregierte Einzelauswertung, Abnahmeprotokolle, Gegenprobenwerkzeuge, K2-Diff und betroffene Produktmodule. Vergleich mit dem zuvor geprüften ABC2-Langlauf. Keine Produktänderung durch dieses Review.

### 15.1 Ergebnis und Aussagekraft

**Zustimmung zur Architekturentscheidung als Empfehlung, nicht zur pauschalen Übernahme von K2.** C-offen2 ist die bestbelegte Grundlage für natürliches Reisen. K2 enthält nützliche Einzelkorrekturen, zeigt aber keinen nachgewiesenen Vorteil als Gesamtpaket. Keine weitere große Architektur-Messreihe erforderlich; die drei Versuche umfassen zusammen über 2.100 natürliche Spielzüge einschließlich abgebrochener Läufe.

| Abschlussvergleich | C-offen2 | K2 |
|---|---:|---:|
| Bewegungsversuche | 137 | 144 |
| Konsistent (Klasse 1+2) | 125 / 137 (91,2 %) | 117 / 144 (81,3 %) |
| Klasse 3 (erklärte Ablehnung) | 8 | 24 |
| Stille Widersprüche insgesamt | 4 | 5 |
| Zusatzzüge | 23 | 46 |
| Verschiedene Probleme | 95 | 94 |
| Reise/Ort/Person | 43 | 40 |
| Schwere Probleme | 1 | 3 |
| Dauer >10 Züge | 40 | 36 |

Die Zahlen sind mit `auswertung/final/aggregate.json` abgeglichen. Kleine Präzisierungen: Dort stehen für C2-s290 146 Eingaben, davon 145 mit abgeschlossenem Zug (Harness-Abbruch); bei K2 zählen drei Klasse-4-Befunde aus verlangten Bewegungen und insgesamt fünf stille Widersprüche einschließlich unverlangter Bewegungen. Die konsistente Quote Klasse 1+2 darf nicht direkt mit der reinen Klasse-1-Quote des ABC2-Berichts verglichen werden.

Die getrennte Problemliste verbessert die vorherige Doppelzählungsproblematik. Die Modellurteile bleiben keine lückenlose unabhängige Neuzählung. Der ausgewiesene Verbrauch 2,1784 USD liegt unter der genehmigten Grenze; ein Nachladen ist für die empfohlene Konsolidierung nicht erforderlich.

Zwei frische Seeds je Variante, ein verkürzter Referenzlauf und nichtdeterministische Geschichten erlauben weder den Schluss, K2 verursache den schlechteren Spielfluss, noch den Ausschluss einer solchen Wirkung. Die 23 Unterschiede auf identischen Modellantworten sind nützliche gezielte Evidenz, aber kein Beweis für allgemeinen Schutzbesitzstand oder bessere Langzeitspielbarkeit. Die Replay-Signaturen prüfen ausgewählte Felder; die Planner-/Extractor-Gegenproben sind nicht kumulativ und erfassen nicht alle Folgewirkungen, z. B. Zeit, Inventar, Questanker, geänderte Modellantworten oder zusätzliche Katalogeinträge. B1 und D2 können indirekt andere Modellentscheidungen verursachen. Die Erklärung der Ablehnungsketten durch unveränderte Pfade ist plausibel, kein kausaler Ausschluss indirekter Effekte.

### 15.2 Einzelentscheidungen – Empfehlung für die Konsolidierung

| Baustein | GPT-Empfehlung |
|---|---|
| C-offen2 | Grundlage; gemeinsame Modellanweisungen und eigentliche offene Bewegungsautorität berücksichtigen. Keine Rückkehr zu A oder C-modified v1–v3. |
| A3 met_at_arrival | Bevorzugt übernehmen, wenn Zielidentität und NPC-Schutz (insbesondere Party-/Kampfbindung) erhalten bleiben. |
| G1 local_wild | Übernehmen: richtige lokale Geografie statt automatisches Hochstufen ins Reich; keine neuen falschen Eltern, Habitat-/Questbezug erhalten. |
| B2 report_names, B3 head_name | Nutzen belegt; vor Übernahme gezielte Gegenproben zu falschen Verschmelzungen und unterschiedlichen Ortstypen, siehe OPT-04. |
| Q1 clause_question | Übernehmen, sofern echte Fragen, Bedingungen, Negation und bloße Absichten weiterhin korrekt behandelt werden. |
| A1 person_return (eng) | Bevorzugt enge Fassung; nicht breit öffnen. Code prüft Hierarchiebeziehung, nicht zwingend einen Gebäudekern: Grenzen der tatsächlichen Wirkung prüfen. |
| A4 halt_party | Nutzen plausibel; erst nach OPT-03. |
| D1 rest_in_town | Nutzerfreundliches Ziel beibehalten, vor Übernahme OPT-02 prüfen. |
| D2 search_there | Nutzerfreundliches Ziel beibehalten, vor Übernahme OPT-01 prüfen. |
| B1 catalog_visited | Zurückstellen, sofern kein eigenständiger Nutzen nachgewiesen; Verdrängung relevanter Katalogeinträge/Promptkosten berücksichtigen. |
| W1 within_building | Nicht übernehmen; kein vom Spieler nicht gewählter Ortswechsel allein aufgrund Erzählertextes. |
| JSON-Klammerausgleich | Bevorzugt übernehmen nach Originalgegenprobe; reparierte Antwort weiterhin vollständig validieren. |
| let's / first person | Bevorzugt übernehmen nach Schutzprobe zu Vorschlag, Frage und NPC-Rede. |

Die Schalter sind Experimentierhilfen, keine notwendige permanente Produktkonfiguration. Konsolidierung soll eine klare, möglichst einfache Produktpolitik ergeben. Keine neuen Listen von Ortsnamen, keine regelmäßig zusätzlichen Modellaufrufe und kein Übertragen sämtlicher historischer Ausnahmeregeln.

### 15.3 Konkrete Codebefunde und Schutzanforderungen

Die folgenden Punkte sind statisch begründete Reviewbefunde bzw. zu prüfende Risiken, keine bereits von GPT ausgeführten Rot-Grün-Tests. Claude soll sie am tatsächlichen Datenpfad unabhängig prüfen, bestätigen, präzisieren oder mit reproduzierbarem Gegenbeleg widerlegen; bestätigte relevante Defekte beheben.

**GPT-OPT-01 – D2: Suchfolgen vor bestätigter Ankunft.**  
`src/v4/commands.js`, commandSequence (um Z. 2721–2739) und activity/search (um Z. 1641–1690): `searchThere` deaktiviert `afterTravel`; `ctx.searchAt` setzt den Suchort auf das geplante Ziel. Bereits vor dem Narrator können `bindAnchorEvents`, `featureEvent`, `linkEvent` und `check.recorded` dauerhafte Folgen auslösen. Der positive Test in `tests/replay/continuity_candidate.test.js` verwendet sogar eine leere Ankunftsextraktion. Prüfen: Ziel erreicht/nicht erreicht, anderer zulässiger Endort, Abbruch, echter Halt/Schwelle, verborgener Weg, Questgegenstand, Wiederholungssuche und RNG/Fold. Gewünschte Spielhandlung „hingehen und dort suchen“ in einem Zug ermöglichen, aber keine Entdeckung oder Suchbuchung am unerreichten Ort. Keine Pflicht für einen zweiten Spielerzug oder zusätzlichen LLM-Aufruf. Ist eine einfache sichere Lösung nicht möglich, D2 zurückstellen statt Schutz zu verlieren.

**GPT-OPT-02 – D1: Rast und Schlaf vor bestätigter Ankunft.**  
`src/v4/commands.js`, `restInTown`/activity: die allgemeine Zurückstellung wird für lokale Ziele, auch neue Ortsnamen, aufgehoben. Prüfen, ob Rastzeit, HP/MP-Regeneration und weitere Rastfolgen trotz nicht erfolgter Ankunft, falschem Endort oder nicht erfüllter Schlafplatzbedingung gebucht werden. Die geänderten Lodging-Erwartungen und der neue positive Test belegen nicht allein den Schutz. Ziel ist „ins Zimmer gehen und schlafen“ im selben Zug, unter Erhalt der tatsächlich notwendigen Bedingungen, nicht eine neue restriktive Rastprüfung. Bei fehlender sicherer Lösung D1 nicht übernehmen.

**GPT-OPT-03 – A4: Rohmeldung über Begleiter als Bewegungsautorität.**  
`src/v4/world.js`, `bookLegPoint` (um Z. 1599): `joiners` liest rohe `answer.deltas` mit party accept/follow. Diese können noch ungeprüft, später im Zug oder abgelehnt sein. Prüfen tatsächliche Zustimmung, Reihenfolge, Ablehnung, wartende/zurückgelassene Personen, ausdrücklich allein gewählter Weg und PULSE-Halt. Nur rechtmäßig mitgehende Personen mitnehmen; eine rohe Extraktion darf keine Zustimmung ersetzen. A3 nutzt ebenfalls den Entry-Pfad; dort gezielt bestehende Präsenz-/Party-/Kampfschutzfälle prüfen.

**GPT-OPT-04 – B2/B3: Identität und Namensähnlichkeit.**  
`src/v4/place_book.js`, `reportName` und `resolvePlaceRef`: Regeln lösen anhand von Berichtskopf bzw. Namenspräfix mit lokativem Zusatz auf. Die positiven Fälle (Barrowmill, Miller's Reach) tragen eine gezielte Korrektur, aber nicht eine allgemeine Verschmelzungsautorität. Prüfen: gleichartige Namen an verschiedenen Orten, Siedlung versus eigener Ortsteil/Anlage, anderes Ortstypziel, mehrdeutiger Bericht, berichteter gegenüber besuchtem Ort, Dungeon-/Questidentität. B3 weitet bei neuen Siedlungen die Suche auf das Reich aus; ein eindeutiger sprachlicher Treffer ist nicht zwingend eindeutige Identität. Keine neue pauschale Wortprüfung für Ankünfte. G1/B2/B3 werden über veränderliche Modulschalter in placeRules/PLACE_RULES gesetzt; beim Konsolidieren einheitliche Auflösung und stabile Einstellungen in allen Pfaden sicherstellen.

### 15.4 Pflichtbefund Spielerhoheit – Inventartor

**GPT-OPT-05 (aus Claudes §3):** C2-s285b T60/T85, object.move mit {new}-Referenz auf einen bereits gehaltenen Gegenstand. Nach Namensauflösung wird laut dokumentierter Gegenprobe ein Spielerobjekt ohne autorisierte Übergabe zum NPC verschoben. Die Ownership-Assertion ist im Produkt deaktiviert; ihr Ausschalten beseitigt nur den Replay-Abbruch, nicht die unzulässige Übergabe. Schutz muss auf der tatsächlich aufgelösten Objektidentität beruhen. Originalfälle und eng passende legitime Übergabe-/Aufnahme-/Handelsfälle prüfen; bei Bestätigung vor dem persönlichen Test korrigieren. Den dritten Assertion-Befund leave → memory.recorded separat als Tabellen-/Vertragsfrage prüfen, nicht durch allgemeine Abschaltung von Schutzregeln beheben. Eine vollständige Inventar-Neugestaltung ist nicht erforderlich.

### 15.5 Technische Abnahme – keine pauschale Grünfreigabe

Bestätigt aus archivierten Protokollen: K2-Kandidatentests 10/10 (laut Implementierer), isolierte Standardkampagne 70/70, Reise-Smoke 53/53. `release_k2_vs_ref.txt` weist jedoch 49 rote Erwartungen in C-offen2 und 50 in K2 aus; die 17 zusätzlichen nicht akzeptierten Batch-Abweichungen und die offene moderne Replay-Referenz sind keine produktseitige Grünabnahme. Claudes Formulierung „technische Abnahme bestanden“ ist im Sinne des relativen Experimentvergleichs zu verstehen.

Bei Konsolidierung alle relevanten Unterschiede gegen den regulären .285-Ausgangsstand und aktuelle Referenzen sachlich klassifizieren: gewollte neue Bewegungssemantik, echter Schutzverlust, Test-/Referenzproblem oder vorbestehender Fehler. Keine blanket acceptance und kein Grünmachen durch Abschwächen bestehender Schutztests. Erwartete Änderungen mit konkretem Fall und Begründung abnehmen. Aktuelle Release-Abnahme am Abschlussstand, gezielte Tests während der Umsetzung, keine vollständige Suite für jeden Teilcommit. Keine Altspielstandmigration beauftragt.

### 15.6 Antworten auf die Fragen aus §13

1. Gezielte deterministische Evidenz genügt für eine klar abgegrenzte, nachweislich sichere Einzelkorrektur. Sie ersetzt nicht die natürliche Spielabnahme des Gesamtprodukts. Keine neue große Messreihe für jede Einzelregel.
2. §7.4 erklärt die Ablehnungsketten plausibel; indirekte Prompt-/Verlaufswirkungen sind nicht ausgeschlossen. Kein Anlass, B1 blind einzuschalten oder D2 allein anhand der Live-Quote zu verwerfen.
3. D1: gewünschte Spielhandlung in einem Zug ermöglichen, sichere Reihenfolge und tatsächliche Voraussetzungen wahren; konkrete technische Ausgestaltung nach Gegenprobe.
4. A1: enge, belegte Rückkehr bevorzugen; keine breite automatische Rückkehr anhand bloßer Namensähnlichkeit, Schutzfälle Run13/14 und ENT-323 bewahren.
5. Keine weitere große Forschungsrunde. Erst C-offen2 mit belegten geeigneten K2-Bausteinen konsolidieren; gezielte Modellvertragskorrekturen nur bei klarer Ursache und nachgewiesenem Nutzen. Danach persönliche Spielpraxis als Maßstab.

### 15.7 Schlussfolgerung und anschließender Nutzerauftrag

**Empfehlung:** Konsolidierung auf dem regulären Entwicklungsbranch als nächste Engine-Version .286. C-offen2 als Bewegungsgrundlage, die besten sicheren Einzelkorrekturen aus K2, bestätigte relevante Reviewbefunde und Inventartor beheben. Der Nutzer hat anschließend ausdrücklich die Zusammenführung beauftragt und Claude die eigenständige fachlich-technische Entscheidung über die Gültigkeit der Regelverstöße/Feedbackbefunde und deren zweckmäßige Korrektur übertragen. Die Empfehlungen dieses Reviews sind keine blind abzuarbeitende Fixliste; begründete Abweichungen sind ausdrücklich möglich. Spielerhoheit, tatsächliche Hindernisse, Dungeon/Kampf, Quest-, Eigentums- und Zustandsintegrität bleiben verbindlich. Keine neue bezahlte Langlaufserie, keine Kanonneugestaltung, keine automatische persönliche Freigabe. E4b nicht nebenbei abarbeiten; Rückbau erst nach gesondertem Nachweis des Gates.

**Prüfgrenze:** GPT hat Berichte, aggregierte Daten, Protokolle, Gegenprobenwerkzeuge und den tatsächlichen Code statisch über GitHub geprüft; die vollständigen xz-Originalarchive nicht eigenständig dekodiert und keine eigenen Node-/ST-Tests ausgeführt. Die Implementierergebnisse sind als solche gekennzeichnet. Die Reviewbefunde müssen im Konsolidierungsauftrag dynamisch gegengeprüft werden.
