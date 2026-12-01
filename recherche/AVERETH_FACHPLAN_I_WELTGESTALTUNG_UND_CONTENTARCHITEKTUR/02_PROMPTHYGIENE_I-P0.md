# Fachplan I · Beleg 02 – Prompt-Hygiene I-P0: Promptstellen, Funktion, Echo-Befund und Bereinigung

[Hauptbericht](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) · [Belegordner](README.md) · [Forschung I §10.4](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#104-prompt-hygiene-beispielsätze-werden-weltinhalt)

**Status:** **[P]** Befund am Produkt .278 `208b9b1d` (.279-Abweichungen genannt) · **[T]** Bereinigungsvorschlag als eigenständig beauftragbares Paket (ENT-227). Zählung der Wiederkehr in den 18 natürlichen Nutzerläufen mit Chatlog (`testrun_10b/user-*`, `testrun_10b/archiv/user-*`); die 68 OpenRouter-Läufe teilen ein zwischengespeichertes Tagesbrett und sind nicht unabhängig.

---

## 1. Funktionsklassen

| Klasse | Bedeutung | Umgang |
|---|---|---|
| **(a) Formatbeispiel** | zeigt Form einer JSON-Zeile oder Ausgabe | Form behalten, Weltinhalt durch Platzhalter ersetzen, wenn er übernommen wird |
| **(b) Schutzregel** | Beispiel innerhalb einer Regel, die etwas verbietet oder abgrenzt | unverändert, solange kein Echo belegt ist |
| **(c) Mechanischer Sonderfall** | der Parser oder Validator hängt an der Form | Form und Schlüsselwörter unverändert; Namen darin dürfen Platzhalter werden |
| **(d) Weltbeispiel** | Farbe, kein Formatzwang | nur bei belegtem Echo ändern |
| **(e) Unbeabsichtigte Contentvorlage** | vollständiger Weltsatz (Art, Ort, Auftraggeber, Lage), der übernommen wird | ersetzen |

---

## 2. Befundmatrix

### 2.1 Die geprüften Forschung-I-Fälle

| Fall (Forschung I) | Stelle .278 | Anfrage | statisch? | Klasse | Wiederkehr in 18 Nutzerläufen | Befund |
|---|---|---|---|---|---|---|
| „bog strider colony at the eel-weirs of the Reed Flats“ | `src/v4/guild.js:808` | Boardgenerator (System) | ja, alle Profile | **(e)** | eel-weir(s) 7, Reed Flat(s) 4, bog strider(s) 3 Läufe, auch in .276/.277; Caelreth **und** Duskreach; einmal mit falschem Körperplan (`raptor`) gebucht | **echte Contentvorlage**. Im Zählprofil schreibt die Engine Aufgabe und Endzustand selbst (`guild.js:847`); die Formatrolle der Zeile ist dort hinfällig. Die Distanzierung „examples demonstrate structure only“ (`:818`) gilt nur für die zwei Strukturbeispiele `:816–817`. Herkunft: Satz aus einem Live-Brett vom 30.09., eingefügt in 4.1.2. |
| Verstärkung desselben Motivs | `content/deltas.json:738` („the last strider fled the flats for good“) | Extractor (System) | ja | (c) + (d) | nicht getrennt messbar | trägt Strider/Flats in **jeden** Extractor-Aufruf; Form (ein Satz) ist mechanisch nötig, die Wörter nicht |
| „Fenwick“, „toll clerk“, „Quarry Gate Toll Station“ | `guild.js:832` | Boardgenerator | bedingt | (a) Form, (e) Inhalt | 0 aus diesem Prompt | **im Produkt unerreichbar**: Zählprofil (`runtime.js:778`) setzt `noDelivery` (`guild.js:720`). Echo in älteren Läufen belegt (`tests/v4/fixtures/run13_boards.json`, `run14_world.json`). Wird mit Fachplan D (D2a, Lieferungen) wieder erreichbar. |
| „Gretha at Thornhollow“, „Healer at Quarry Camp Infirmary“, „deposit at Receiving Shed“ | `guild.js:833` | Boardgenerator | bedingt | (c) Form, (e) Inhalt | 0 | wie oben; der Parser `deliveryWhere` (`guild.js:741–747`) liest die Formen „Name/Rolle at Ort“ und „deposit at“ |
| „Sister Maren“ | `src/v4/planner.js:138` | Planner (System) | ja | (d) | **0** in Prosa; jeder Dateitreffer ist ein Prompt-Mitschnitt; „Maren“ als Figur einmal (Schreiberin, U22) | **Forschung I korrigiert:** keine nachweisbare Wiederkehr; der Planner schreibt keine Prosa. Geringes Risiko, weil `{"new": "<who>"}` Namen in Personenvorschläge tragen kann. |
| „Fenwick“ als Figur | `content/rules.json:676` `living.leader_names` („Mira Fenwick“) | Narrator über fremde Gesellschaften in Dungeons (`living.js:415, 1004`) | Inhalt | – | 5 Läufe, davon 4 die Anführerin „Mira Fenwick“, 1 Auftraggeberin „Marga Fenwick“ | **kein Prompt-Echo**, sondern der kleine globale Namenspool (8 Anführer), aus dem die Engine absichtlich wählt |
| „Old Harl“ | `rules.json:676` | wie oben | Inhalt | – | 6 Läufe als Anführer; „Harl“ anderweitig 3 Läufe | Pool, nicht Beispiel; kollidiert mit dem G-Beispiel „Harl“ (UN2) |

### 2.2 Weitere Stellen mit Weltinhalt (vollständige Liste der geprüften Anfragen)

| Stelle | Inhalt | Anfrage | Klasse | Test bindet | Empfehlung |
|---|---|---|---|---|---|
| `guild.js:800/801` | „repair the old watch post and clear out what nests in it“, „GATHER the herbs“, „(bandits, raiders, deserters)“, „the reeve's word“, „(ears, teeth, claws, leg joints …)“ | Board | (b) | `planner_c6.test.js:457, 467`; `review_4_1_2.test.js:174`; `review_4_1_3.test.js:116` | **unverändert** (Abgrenzungsbeispiele, Tests); „leg joints“ stammt aus dem Strider-Lauf, ist aber generisch |
| `guild.js:812–813` | „such as wolves, goblins or feral dogs“, „Do not preferentially default to rats“ | Board | (d)/(b) | `regressions_0928_afternoon.test.js:267–268` | unverändert |
| `guild.js:816–818` | Strukturbeispiele „livestock owner … pen break-ins“, „survey team … official seal“ + Distanzierung | Board | (d), distanziert | `planner_c6.test.js:464–468` (A/C-Varianten unterscheiden sich in genau 2 Zeilen) | unverändert; 0 Wiederkehr |
| `guild.js:826, 842, 862` | „(pups, cubs, yearlings …)“, Titelverben „Clear/Purge/Secure, never Cull or Thin“, „("upper galleries" alone names no level)“ | Board | (c) | `patch841.test.js:165` | unverändert |
| `planner.js:56–73, 93–108, 121–125, 139–168, 237–262` | Spielersätze, MECH_EXAMPLES („Cave Rat A/B“, `loc.mill (the old mill)`), Kestrel Ford, Fährschein, Kürschner, Brannoc als Lehrer | Planner | (a)/(b) | zahlreich (`location190_stage4`, `c66`, `patch843`, `planner_c2`, `c663`, `planner_c5`, `planner_c`) | unverändert; als „another town“ gekennzeichnet, 0 Wiederkehr |
| `interpret.js:21–58` | Kestrel Ford, Fährmann „smoked eel 3 for 2 cp“, „marsh road“, „Wagon to Fenmoor“ | Planner/Interpreter | (a) | `regressions:163, 344`; `c6651_lodging.test.js:173–175`; `v4_agency.test.js:201–202` (≥ 9 Beispiele) | optional: „smoked eel“ → „smoked fish“ (schwaches Aalmotiv, ENT-202) |
| `deltas.json:16` | „only "Red"“, „Alaric Red“, „his Guild plate“ | Extractor | (b) | `regressions:67`; **.279 umformuliert** | unverändert (.279 maßgeblich) |
| `deltas.json:28` | „plated wallow beast … anchor armored_beast“ | Extractor | (a)/(d) | `regressions:324` (Regelsatz davor) | unverändert; 0 Wiederkehr |
| `deltas.json:39, 534, 627` | forced_by-Zitat „two men seized him …“, „signed by the waystation master“, „the bandit's purse“ | Extractor | (c)/(a) | eigene Testdaten | unverändert |
| Narratorvertrag v4, Stil-Preset | Wald/Wölfe, Nordstraße, Vermeidungsliste von Floskeln | Narrator | (b) | – | unverändert |
| `context.js:949`, `world.js:4035` | Preisformen „fifty-six copper …“ | Narrator/Korrektur | (c) | eigene Testdaten | unverändert |
| `rules.json:472` | „now and then folk of other peoples“ | Narrator (SETTLEMENT LIFE) | (d) | – | **präzisieren** (Beleg 03 §7, ENT-206) |

### 2.3 Namensmonotonie

Brenna, Tam, Marda, Doran, Sera, Hessa, Odrik, Tomas und Aldous stehen in **keinem** Prompt (nur in Codekommentaren). Sie entstehen aus Modellvorlieben. Kein Prompt verlangt Namensvielfalt. Die wiederkehrenden Anführernamen kommen aus `rules.json:675–676` (je 8 Gesellschafts- und Anführernamen, reichsunabhängig). `npcgen.js`, `npc_templates.json` und `campaign_start.json` enthalten keine Personennamen.

---

## 3. Varianten der Bereinigung

| Variante | Beschreibung | Vorteil | Nachteil | Urteil |
|---|---|---|---|---|
| **V1 Abstrakte Platzhalter** | Weltinhalt im Beispiel durch `<creature>`, `<place>`, `<need>` ersetzen, Satzbau und Pflichtwörter bleiben | kein neuer Inhalt, den das Modell kopieren kann; Format bleibt sichtbar | Modelle übernehmen Platzhalter selten wörtlich; Risiko gering, prüfbar | **für (e) empfohlen** |
| V2 Bewusst generisches Beispiel | „Hunt the wolves at the north pasture …“ | natürlicher Satz | wird selbst zur neuen Vorlage („north pasture“) | nicht empfohlen |
| V3 Reichspassendes Beispiel je Brett | Beispiel aus dem Reich der Gildenhalle wählen | regional stimmig | Board-System ändert sich je Halle; mehr Inhalt, der kopiert wird; widerspricht „keine Laufzeitrotation“ | verworfen |
| V4 Format- und Weltvorgaben trennen | Formatbeispiele ohne Weltwörter, Weltfarbe nur im dynamischen User-Teil aus Spielzustand (ESTABLISHED HUNTING SITES existiert schon) | sauberste Trennung | größerer Umbau des Board-Prompts | als Leitlinie für künftige Promptpflege |
| V5 Beispiel streichen | Zeile `:808` ohne Beispiel | einfach | im Nicht-Zählprofil (Altpfad) fehlt die Formhilfe | nicht empfohlen |

**Cache (Forschung F, ENT-272):** Alle betroffenen Stellen liegen in statischen Systemteilen. Jede Änderung verschiebt das Cache-Präfix **einmal je Build**, nicht je Zug. V3 (Rotation) würde es je Halle oder je Zug verschieben und scheidet deshalb aus.

---

## 4. Paket I-P0 (eigenständig beauftragbar)

### 4.1 Pflichtumfang

| # | Stelle | Neu (Vorschlag) | Klasse bleibt | Test/Version |
|---|---|---|---|---|
| 1 | `guild.js:808` | `- task is what the notice asks the adventurer to do, one imperative sentence the board shows ("Hunt the <creature> at <place> so <what the client needs> can go on again."). desired_end_state is the COMPLETE outcome the Guild recognizes when it is reached ("The <creature> are culled and <what the client needs> goes on again."). Keep the two apart.` | (a) | kein Text-Assert; `BOARD_VERSION` `board-5.5` → nächste Version (`patch841.test.js:166` nachziehen); A/C-Invariante bleibt (Zeile in beiden Varianten gleich) |
| 2 | `deltas.json:738` | Alternativbeispiel `("the last of them fled for good")` | (c) Satzform | Extractor-Version erhöhen (`extract-5.28`/.279 `5.29` → nächste; `fixes_4_1_5.test.js:216`, Delta-Freigabelisten `fix183_e3_v1.test.js:49`, `fix144_finance.test.js:181` prüfen) |
| 3 | `guild.js:832–833` | `recipient:"<name>" or "<role>",place:"<exact place>"` und `where "<role> at <place>" or "<name> at <place>", or "deposit at <place>"` | (c) Form unverändert | heute unerreichbar; Parserdaten der Tests sind eigene Daten und bleiben; vorbeugend vor D2a |
| 4 | `rules.json:472` | „now and then travellers from other realms in their own dress“ (Beleg 03 §7) | (d) | dynamischer Abschnitt, kein Cache-Präfix |

### 4.2 Wahlumfang (niedrige Priorität, gleicher Auftrag möglich)

| # | Stelle | Vorschlag | Grund |
|---|---|---|---|
| 5 | `planner.js:138` | „I go to the healer and hand her the basket“ | kein gemessenes Echo; Personenname im statischen Planner unnötig; Tests prüfen andere Zeilenteile |
| 6 | `interpret.js` Fährmann | „smoked fish 3 for 2 cp“ | schwaches Aalmotiv (ENT-202); Test-Mindestzahl der Beispiele unverändert |

### 4.3 Bewusst nicht in I-P0

- **Anführernamen-Pool** (`rules.json:676`): Erweiterung auf reichsgebundene Pools wäre Content plus kleine Auswahländerung in `living.js`. Die Auswahl `(roll + i) % length` hängt an der Poolgröße; Replay- und Fixturedaten mit den heutigen Namen (`tests/v4/fixtures/*`) müssten geprüft werden. Eigene kleine Entscheidung I-N1 (Hauptbericht §14).
- **Namensvielfaltsregel im Narratorvertrag:** Vertragsänderung, gehört zu I-P2.
- **Board-Schutz für anerkannte Völker** (Beleg 08 §5.2): mechanische Prüfung, gehört zu I-P8a.
- Alle Schutzregeln, Abgrenzungsbeispiele und Formbeispiele mit Testbindung (§2.2).

### 4.4 Abnahme

1. **Rot/Grün:** Prompt-Snapshot des Boardgenerators (C- und A-Variante) und des Extractor-Systems enthält vorher „bog strider“, „Reed Flats“, „strider“, „Fenwick“, „Thornhollow“, nachher keines davon; die Formwörter (`task`, `desired_end_state`, `delivery:{v:1,mode:"give"…}`, „deposit at“) bleiben.
2. Reguläre Node-Suite grün mit nachgezogenen Versionsstiften; keine Testabschwächung (ENT-227: Schutzfälle unverändert).
3. Kein zusätzlicher Modellaufruf; statische Präfixe ändern sich genau einmal (Vergleich der Präfixlänge mit `tools/st_live/prompt_prefix_smoke.mjs`).
4. **Natürliche Beobachtung:** In den nächsten persönlichen Läufen wird gezählt, ob „eel-weir“, „Reed Flats“, „bog strider“ neu entstehen. Organisch entstandene Aal- oder Moormotive bleiben erlaubt.

**Größe:** 4 Pflichtstellen, 2 Wahlstellen, ≈ 10–20 Zeilen Produkt, Versionsstifte in 3–4 Tests. Unabhängig von allen anderen Paketen.

---

## 5. Leitlinie für künftige Promptpflege [T]

1. Formatbeispiele tragen Platzhalter, keine Weltnamen.
2. Ein konkretes Beispiel aus einem Live-Lauf wird vor der Übernahme anonymisiert.
3. Weltfarbe kommt aus dem dynamischen Spielzustand (ESTABLISHED HUNTING SITES, Kataloge) und nicht aus dem statischen Systemprompt.
4. Distanzierungen („structure only“) gelten nur für die Zeilen, die sie nennen; sie ersetzen keine Platzhalter.
5. Promptänderungen bündeln, damit das Cache-Präfix je Build höchstens einmal wechselt.
