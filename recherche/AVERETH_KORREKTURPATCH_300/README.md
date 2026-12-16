# Avereth .300 · Technischer Korrekturpatch und F/E-Questgenerierung

**Umsetzung, interne Abnahme und Abschlusskorrektur · 16.12.2026 · Claude · Experiment, keine Produktfreigabe und keine persönliche Spielfreigabe.** Die GPT-Gegenprüfung ist in §9 beantwortet. §1–§8 beschreiben den Stand `8a840f39`; wo die Abschlusskorrektur etwas ändert, ist es dort vermerkt.

| | |
|---|---|
| Grundlage | [Abschließende Problemliste .298](../AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/ABSCHLIESSENDE_PROBLEMLISTE.md) · [GPT-Gesamtgegenreview](../AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/GPT_GESAMTGEGENREVIEW.md) |
| Branch | `experiment/211-openrouter-helper-single-runner` (A0), Ausgangsstand `6a32b6ca` (.298) |
| Version | `4.3.0-c.6.6.300` (.299 ist durch die UI-Bühne belegt), mit der Abschlusskorrektur nicht erhöht |
| Commits | `911b8821` Teil 1 · `3b999932` Teil 2 · `52c89e35` Teil 3 · `8a840f39` Teil 4 · `b1cbd953` Abschlusskorrektur · **`0d86a074` Nachbesserung G3 = finaler Produktstand .300, geprüfter Remote-HEAD** |
| Umfang | 44 Dateien in `avereth-engine`, +2534/−111; 11 neue Testdateien mit 58 Tests (davon Abschlusskorrektur: 6 Dateien, +490/−25, 13 Tests) |
| Nicht getan | keine kostenpflichtigen Modellläufe, keine Änderung an Goldreferenzen, Replay-Referenzen oder Akzeptanzdateien, keine parallelen Experimente übernommen, keine Änderung an `03_AKTUELLER_PROJEKTSTAND.md` |

Die Architektur bleibt: Planner → Engine → Erzähler → Extraktor → Weltabgleich, das Engine-Brett mit registrierten Questfamilien. Es gibt kein zweites Erfüllungs-, Handels- oder Reisesystem.

## 1. Ergebnis in Kürze

- **Ort und Personen (AP-01, AP-07).**
  - Eine erzählte Ankunft an einem allgemeinen Ort („the market district“, „the smith's shop“) wird auf den passenden Atlasort gebucht. Sie wird nicht mehr still verworfen.
  - Wird ein Ort nicht gebucht, steht das sichtbar in den Systemzeilen, und der nächste Erzähler bekommt eine Korrektur.
  - „My room“ führt in die gebuchte Unterkunft.
  - Der Wirt am übergeordneten Ort wird über seine Rolle wiedererkannt, aber nur aus Innenräumen.
- **Erzählerwissen (AP-04, AP-05, AP-09, AP-11).** Der Erzähler bekommt:
  - die seit der letzten Erzählung gebuchten Schritte;
  - die verbindlichen Engine-Preise bei einem Gang zum Händler;
  - englische Ortsbeschreibungen ohne zweite Tierquelle;
  - auf Nachfrage die echten Rangbedingungen;
  - am Ende einer Dungeonebene deren Grenze.

  Eigene Fristen, Abgabeorte oder Bedingungen in Gildenverträgen schreibt er nicht mehr fest; seit der Abschlusskorrektur gilt das auch für alte Gildenlieferungen (§9).
- **Handel (AP-02, AP-10).**
  - SUPPLY zählt eine Warenklasse (haltbarer Proviant) statt eines Kopfworts.
  - Die Eignung ist vor dem Kauf sichtbar.
  - Übergabe und Abgabe in einer Nachricht zahlen einmal. Seit der Abschlusskorrektur ist nur ein GIVE an den Schalter diese Übergabe; Gaben an andere Personen bleiben gewöhnliche GIVEs (§9).
  - Ein Aufkäufer wird über seine Rolle erkannt, wenn er in einem Gebäude seiner Siedlung steht („Hart & Hide“).
- **Panels (AP-16).**
  - Spielerpanels zeigen keine `(npc.…)`-IDs und keine Erzählerregie mehr.
  - Feldbefehle lesen sich als Worte (`#field clear the false signal`).
  - Der Auftrag des aktuellen Orts steht zuerst.
- **F/E-Brett (AP-06).** Das Familiengewicht ist jetzt der Anteil der Familie am Pool. Ein Platz ist für einen Auftrag ohne Kampf reserviert. Mit der Abschlusskorrektur ist `supply` auf 1 gesetzt (§9). Ergebnis für Novice, erstes Brett, Endstand:
  - Kampfanteil 76,5 % → 45,8 % (43,2 % mit dem früheren `supply: 5`);
  - Bretter mit einem Angebot ohne Kampf 39,7 % → 100 %;
  - Startjagd unverändert 6000/6000.
- **Feldarbeit im Freitext (AP-08).**
  - Der Planner-Befehl `field {act, target}` führt auf denselben Richter wie `#field` und die Bühne.
  - Ein gescheiterter Fang-, Treib- oder Beseitigungsversuch trägt seit der Abschlusskorrektur keinen davon abhängigen Schritt (§9).
  - Zeile und Regel stehen nur im Prompt, wenn FIELD WORK etwas listet. Ohne FIELD WORK bleibt der Planner-Prompt zeichengleich; nur die Reparaturmeldung nennt `field` in ihrer Typenliste (ein Korpusfall, §4).
- **Abnahme.**
  - `npm run test:release` ist **rot wie auf .298**: dieselben drei historischen Referenztests (AP-15) und dieselben zwei Korpusphasen.
  - Es gibt keinen neuen roten Test.
  - Im Modern-Korpus sind 18 Fälle mehr offen, alle wegen geänderter Erzählerprompts (AP-04, AP-11) und einzeln zugeordnet (§4).
  - Referenzen wurden nicht fortgeschrieben.
  - Der Endstand `0d86a074` ändert daran nichts: dieselben roten Phasen, dieselben offenen Fälle (§9.5).

## 2. AP-Zuordnung, Ursache und Änderung

| AP | Ursache | Änderung (Dateien) | Tests |
|---|---|---|---|
| **AP-01** Ortsintegrität | Allgemeine Ortswörter fanden keinen Atlasort, und die Ankunft wurde still verworfen. Ein Schritt aus offenem Gelände in eine lokale Stelle wurde nicht gebucht. | `geography.js genericAddress`/`domain.js`: eindeutiges Viertel mit dem Dienst bzw. die Dienststelle. `world.js`: Schritt im offenen Gelände wird gebucht (MOVES-Zeile, `commands.js`/`local_context.js`), PLACE NOT BOOKED als Systemzeile mit Korrektur für die nächste Erzählung. Schutzfälle bleiben: Brunnen hinter der Halle, Raum der Halle, erfundene Stadt, kein Teleport, kein neues kanonisches Viertel. | `ap01_place_integrity` (6): U34-01, II-B L14, I288, Gegenfälle |
| **AP-07** Unterkunft/Personen | „My room“ schuf einen neuen Ort. Der Wirt am Elternort wurde nicht erkannt. | `world.js`: Raum der gebuchten Unterkunft; Rollenerkennung über den Elternort **nur aus Innenräumen** (Teil 2, nach einer Replay-Regression aus Teil 1, siehe §5). | `ap07_lodging_identity` (3): N-02, zwei Wirte bleiben zwei, Außengelände legt nicht zusammen (b17-warrior#310) |
| **AP-04** Gebuchte Schritte | HUD-, System- und lokale Gildenschritte kannte die nächste Erzählung nicht. | `host.js bookedSince`: BOOKED SINCE THE LAST REPLY im Korrekturblock, höchstens vier Zeilen. Nur bei Kontextplan und V4; die alte Packung bleibt byte-gleich (Teil 3). | `ap04_booked_since` (2) · `r281_context_register` LEGACY-Digests unverändert |
| **AP-05** Auftragsbedingungen | `quest.detail` konnte bindende Fristen, Orte und Bedingungen eines v2-Vertrags festschreiben. | `world.js` (`quest.detail`): bindende Klauseln werden für Gildenverträge v2 nicht übernommen; Korrektur mit den Engine-Bedingungen. Nicht bindende Notizen (Kontakte, Wege) bleiben. Abschlusskorrektur: auch alte Gildenlieferungen (DELIVER/GIVE), ohne Warenwort-Heuristik (§9). | `ap02_supply_goods` AP-05 (2): I215, I348 |
| **AP-09** Engine-Preise | Ein Gang zum Händler mit Ausrüstungswörtern galt nicht als Handelszug, daher fehlte GEAR MARKET. | `settlement.js gearTradeTurn`: ein aufgelöster `go` zu einem Waren- oder Schmiedeort zählt. | `ap09_engine_prices` (2): L14 Dolch/Messer 48/80/140 = Angebotspreise; Brunnen, Wörter ohne Händler |
| **AP-10** Händler nach Rolle | Die Theke öffnete nur bei einem Ladenwort im Ortsnamen. | `counter.js venueOf`: Handelstag/-typ, Atlasdienst (Schmiede, Markt) oder der Fachhandel der Rolle (dieselbe `shopKind`-Lesart, keine neue Wortliste) in einem Gebäude der Siedlung. Nicht auf Straße, in Wildnis oder Dungeon. Das Namenswort bleibt Rückfall. | `ap10_trade_venue` (2): T88 Gebot 123 Gold statt keines; alte Frau, Wirt, Händler an der Straße ohne Theke |
| **AP-11** Erzählerkontext | Deutsche Atlasbeschreibungen im englischen Kontext; Atlastiere widersprachen den Populationen; Rang- und Ebenengrenzen fehlten. | `geography_en.js` (neu, 514 Texte, 1247/1247 Orte), `local_context.js` ohne `row.animals`. `guild.js promotionLine` plus Quelle `guild_rank` bei einer Rangfrage. `living.js`: LEVEL n END im letzten Abschnitt einer Ebene. | `ap11_narrator_context` (4): K-01, Thornfell, I221, I195 |
| **AP-16** Spielerpanels | Erzählerzeilen gingen ungefiltert ins Panel; Feldbefehle zeigten IDs; die Reihenfolge der Aufträge ignorierte den Ort. | `field_action.js playerPanelLine` (Feld- und native Panels), `field.js` lesbarer Befehl (ID-Form bleibt gültig), `panes.js hereFirst` plus Gildenbühne. | `ap16_player_panels` (3): I228/I232, I311; `stage_guild` angepasst (§5) |
| **AP-02** Warenklasse SUPPLY | SUPPLY prüfte das Kopfwort; „parcels“ und „ration pack“ scheiterten; Übergabe und Abgabe zahlten doppelt oder gar nicht. | `items.js`, `quests/blocks.js`, `objectives.js`, `commands.js`, `rules.json`: Klasse `rules.items.goods.provisions` (essbar, haltbar, nicht verdorben). Angebotszeile „counts for … / does not count“. Ein `give` an den Schreiber im selben Plan wie `quest.turn_in` ist diese Übergabe (Abschlusskorrektur: nur an den Schalter, nicht an andere Personen, §9). Ablehnung nennt gezählte und nicht gezählte Ware. | `ap02_supply_goods` (6): drei Rationen, Hartkekspakete, frisches Brot, Teilstapel, fehlende Einheit, kombiniertes give/turn_in, Reihenfolge, Ivo I348 |
| **AP-06** Brettmischung | Gewichte wirkten je Angebot; die Jagd macht eins je Population (Mittel 27,8 im Pool). Regel 4 ersetzte das letzte Angebot ohne Kampf. | `quests/core.js planBoard`: Familiengewicht = Anteil (Angebot = Familiengewicht × eigenes Gewicht / Summe der Familie). Neue Regel 3: Platz ohne Kampf, wenn der Pool einen hat und kein hängender Aushang schon einer ist. Regel 5 ersetzt ihn nie. Startjagd unverändert. `rules.json`: nur `_doc` der Gewichte; Abschlusskorrektur: `supply` 5 → 1 (§9). | `ap06_board_mix` (4); `quest_field` Fixture angepasst (§5) |
| **AP-08** Feldarbeit im Freitext | Kein Planner-Einstieg auf `fieldAction`. | `planner.js`: Mechanikbefehl `field {act, target}`, Liste FIELD WORK, Prüfung von Act und Id, im Kampf nicht genommen. `commands.js fieldStep` auf `field_action.js fieldChoices/fieldChoice/fieldEvents` (aus `fieldAction` herausgelöst, `#field` unverändert). `agency.js`: Festlegung mit Verben für Frage, Plan und Verneinung. Abschlusskorrektur: ein gescheiterter `field`-Schritt sperrt abhängige Schritte wie ein gescheiterter `attempt` (§9). | `ap08_field_freetext` (11): je Familie positiv und negativ, Planner-Vertrag, Agency, Hostlauf |

Kleinere P3-Punkte wurden nur mitbehoben, wo die Ursache gemeinsam war: die Rollenerkennung aus Innenräumen (AP-07) und die Thornfell-Tierzeile (AP-11).

## 3. Questangebote vorher und nachher (AP-06)

Gemessen mit [`werkzeuge/board_mix.mjs`](werkzeuge/board_mix.mjs) über alle sechs Gildenhallen (Alderwatch, Glassmere, Ashbridge, Crownheart, Asterhall, Blackgate), 200 Seeds und 5 Tage, je Rang 6000 Bretter mit 5 Plätzen. „Erstes Brett“ heißt mit Startkampfregel, „später“ ohne. Rohdaten liegen in [`messdaten/`](messdaten/). .298 und der Stand nach Teil 3 sind identisch (`brett_vorher_298.json` = `brett_vorher_300_teil3.json`).

| Rang / Brett | Kampfanteil | Bretter mit Angebot ohne Kampf | … obwohl der Pool eins hatte, keins | Familien je Brett | Startjagd |
|---|---|---|---|---|---|
| Novice erstes, vorher | 76,5 % | 39,7 % | 3619/6000 | 2,21 | 6000/6000 |
| Novice erstes, nachher (Teil 4) | 43,2 % | 100 % | 0/6000 | 3,80 | 6000/6000 |
| Novice später, vorher | 75,4 % | 40,3 % | 3585/6000 | 2,17 | – |
| Novice später, nachher (Teil 4) | 41,9 % | 100 % | 0 | 3,73 | – |
| Proven, vorher | 68,5 % | 54,3 % | 2741/6000 | 2,55 | – |
| Proven, nachher (Teil 4) | 43,4 % | 100 % | 0 | 3,85 | – |
| **Novice erstes, Endstand (`supply: 1`)** | **45,8 %** | **100 %** | **0/6000** | **3,61** | **6000/6000** |
| **Novice später, Endstand** | **44,2 %** | **100 %** | **0** | **3,54** | – |
| **Proven, Endstand** | **48,4 %** | **100 %** | **0** | **3,59** | – |

- Jede Halle hat nachher und im Endstand 100 % (vorher 31–52 % je Halle).
- Jedes Brett bleibt bei 5 Aushängen.
- Die Pläne sind deterministisch je Seed.
- `planBoard` braucht im Median 0,4–0,6 ms (Endstand ebenso, §9.3).

Familienanteile, Novice spätere Bretter. Die Spalte `supply: 1` war in Teil 4 nur gemessen; mit der Abschlusskorrektur ist sie der Endstand (`brett_final_300.json`, bis auf die Laufzeit gleich `brett_alternative_supply1.json`):

| Familie | vorher | Teil 4 (Gewichte unverändert) | **Endstand `supply: 1`** |
|---|---|---|---|
| hunt | 63,3 % | 28,2 % | 30,0 % |
| clear / head (Dungeonplatz) | 6,8 / 3,2 % | 6,8 / 3,2 % | 6,8 / 3,2 % |
| recover | 7,0 % | 6,9 % | 8,8 % |
| capture | 3,6 % | 7,0 % | 7,3 % |
| interrupt / open | 2,5 / 2,2 % | 5,6 / 5,7 % | 7,1 / 5,5 % |
| drive / guard | 1,8 / 1,7 % | 5,8 / 5,1 % | 5,6 / 5,8 % |
| rescue / escort / reclaim | 3,1 / 1,5 / 2,1 % | 5,4 / 4,3 / 3,6 % | 6,6 / 4,8 / 4,1 % |
| **supply** | 1,2 % | **12,3 %** | 4,3 % |

**Nutzerentscheidung (Zielmischung), inzwischen getroffen: `supply: 1` (§9).** In Teil 4 blieben die Gewichte in `rules.json` unverändert, weil sie ausdrücklich Vorschläge sind und Balancing nicht Teil des Auftrags war.
- Unter der neuen Bedeutung ist `supply: 5` die zweithäufigste Familie (12 %). Das Gewicht 5 glich früher aus, dass SUPPLY nur ein Angebot je Pool macht.
- `supply: 1` ergäbe 4,3 % bei einem Kampfanteil von 44–48 %.

## 4. Tests und Abnahme

| Prüfung | Ergebnis |
|---|---|
| Neue Tests (10 Dateien, 45 Tests) | 45/45. Geprüft gegen den jeweils vorherigen Stand: AP-06 (4/4) und AP-08 (11/11) scheitern dort; AP-07 Test 3 scheitert auf Teil 1; die Positivfälle von AP-09 und AP-10 scheitern auf Teil 2 (ihre Gegenfälle gelten dort auch). |
| `npm run test:quick` (Teil 4) | 209/209 |
| `npm run test:core` (Teil 4, Baum = `8a840f39`) | 4115/4115 |
| **`npm run test:release`** (einmal, sauberer Baum `8a840f39`, 305 s) | **Rot, wie schon auf .298.** Kein neuer roter Test, keine neue rote Phase. Die Phase modern hat 18 offene Fälle mehr; alle sind zugeordnet. Einzelheiten in der Tabelle unten. |
| Replay gegen Goldstand `2d6d393d` (.292) | 2235 Fälle, **110 abweichend, dieselben Fälle wie der Ausgangsstand `6a32b6ca`** (95 state:mechanical, 15 diagnostic), kein neuer Fall. Teile 2 und 3: auch die Pfade identisch (Teil 1 hatte vier zusätzliche Abweichungen, siehe §5). Teil 4: in 89 der 110 Fälle andere Brettinhalte (`guild.boards`, `quests`, `places`, `anchors`, `features`), weil das Brett jetzt anders mischt; diese Fälle wichen schon vorher ab (Brett seit .297). Goldreferenzen und `accepted.json` unverändert. |
| `npm run smoke:st:isolated` (Sandbox, Mock-Provider) | **OK, campaign_current 77/77**, 0 Seitenfehler, 63 Mock-Aufrufe, 140 s. SillyTavern 1.19.1 in eigener Sandbox, sauberer Baum `8a840f39`. Keine persönlichen Profile, kein echtes Modell. |

**`npm run test:release` im Einzelnen.** Jede rote Phase wurde auf .298 (`6a32b6ca`) und Teil 3 (`52c89e35`) einzeln nachgeprüft. Daten: [`messdaten/abnahme_korpus_300.json`](messdaten/abnahme_korpus_300.json).

| Phase | `8a840f39` | .298 und Teil 3 | Bewertung |
|---|---|---|---|
| node (core + ui + replay + host, strikt) | 5028 Tests: **5025 bestanden, 3 gescheitert**, 0 übersprungen, 0 todo, 0 abgebrochen | Dieselben drei Tests scheitern. Geprüft mit `area_k_chain`, `fold_integrity` und `replay.test.js` im strikten Umfang: 30 Tests, 27 bestanden, 3 gescheitert in allen drei Ständen. | Das sind die drei offenen II-A-Fälle aus AP-15 (K1-07, A2, Replay der vier Kurzläufe). **K1-07** ist inhaltlich gleich. Bei **A2** und den **Kurzläufen** sind es dieselben 26 Fallereignisse; nur der Brettinhalt der Abweichung ist ein anderer (AP-06). |
| batch (`replay.mjs --check`) | Exit 1: 2235 Fälle, 110 abweichend, 0 akzeptiert. Je Arm 0 Replay-, 0 Fold- und 0 Validierungsfehler. | Gleich, Exit 1 | Unverändert rot (siehe Replay-Zeile oben). |
| modern (Korpus .232–.251) | Exit 1: **237 offen** (228 nur Prompts, 9 mit Ausgabe und Welt), 19 mit exaktem Eintrag akzeptiert, 2 Fälle mit bekanntem Fehler geändert, 40 gleich der Referenz | .298: 219 offen (212 nur Prompts, 7 mit Ausgabe und Welt), 37 akzeptiert, dieselben 2 bekannten Fehler, 40 gleich. Teil 3: wie Teil 4. | **+18 offene Fälle, alle zugeordnet**, siehe unten. |

**Die 18 zusätzlich offenen Modern-Fälle.** Alle 18 waren auf .298 mit ihrem exakten Eintrag akzeptiert. Jetzt ist ihr Erzählerprompt ein anderer, deshalb sind sie wieder offen; Ausgabe, Welt und die übrigen Prompts sind gleich.

**Wie die Zahlen zusammenpassen** (bereinigt mit der Abschlusskorrektur, §9.4):
- Jeder Stand teilt die 298 Fälle vollständig auf: offen + akzeptiert + 2 bekannte Fehler + gleich. Auf .298 sind das 219 + 37 + 2 + 40, auf .300 237 + 19 + 2 + 40.
- Die zwei Fälle mit bekanntem Fehler sind vale-242#24 und vale-242#34. Sie sind in jedem Stand geändert, mit demselben Eintrag, und zählen nicht zu den offenen Fällen. Die Review-Datei von `--write-review` führt sie mit; deshalb hat sie 221 bzw. 239 Einträge.
- Offen sind 18 Fälle mehr, nur Prompts aber nur 16 mehr: hearth-243#57 und moss-242#53 waren schon auf .298 offen (nur Prompts) und ändern jetzt auch Ausgabe und Welt (AP-02). Also 212 + 18 − 2 = 228 und 7 + 2 = 9.

Gezählt wurde Fall für Fall gegen .298, nicht gegen die Referenz .292. Gegen .298 weichen 109 von 298 Fällen ab:
- **Erzählerprompt allein (100 Fälle).** Geändert ist der Erzählerprompt in 108 Fällen: diese 100 sowie die 2 Abgabe- und die 6 Brettfälle unten. In allen 108 ist das LOCAL SETTING englisch statt deutsch (AP-11).
  - Die Messdaten nennen für Teil 3 gegen .298 106 Fälle nur mit Erzählerprompt: Die sechs Brettfälle änderten in Teil 3 nur den Erzählerprompt und erst in Teil 4 auch Ausgabe und Welt.
  - Dazu kommen, ebenfalls AP-11, übersetzte Hinweiszeilen (15 Fälle), Zielzeilen (7), GUILD RANK (5) und LEVEL 1 END (3).
  - BOOKED SINCE THE LAST REPLY steht in 13 Fällen (AP-04).
  - Keine andere Zeilenart ist betroffen.
- **Ausgabe und Welt durch AP-02 (2 Fälle: hearth-243#57, moss-242#53).** Das Ergebnis einer Abgabe hat jetzt das Feld `booked.handed` (hier eine leere Liste). Sonst unterscheidet sich nichts.
- **Brettzüge durch AP-06 (6 Fälle: heron-250#115, sage-248#97–#109).** Das Brett zieht eine andere Region und andere Aushänge. Diese Fälle waren schon auf .298 gegen .292 offen.
- **Reparaturprompt des Planners (1 Fall: hazel-248#15).** Die Typenliste der Reparaturmeldung nennt `field` (AP-08). Sein Erzählerprompt ist unverändert; zusammen 100 + 2 + 6 + 1 = 109.
- **Unverändert:** In keinem Fall ändern sich die Aufrufreihenfolge, unbenutzte Antworten oder unerwartete Aufrufe. Die Fold-, `validateState`-, Persistenz- und Invariantenprüfung jedes Falls ist bestanden.

Weder die Modern-Referenz noch `modern_accepted.json` wurde fortgeschrieben (keine Änderung an Goldreferenzen ohne Auftrag). Die 18 Fälle stehen zur Entscheidung, siehe §6.

Gezielte Originalfälle (offline aus den Originalchats):
- **L14** (Linn, Chat 7): GEAR MARKET mit 48/80/140 Gold im Kontext; vorher fehlte die Zeile.
- **T88** (User30, Snapshot 03 bis 191): Ankaufgebot der Engine 123 Gold für 11 Posten; vorher keins, der Erzähler nannte 37/39.
- **I221** (Ivo 133): GUILD RANK „5 full Novice contracts (he has 3 …) and Power Rank E (he is F at level 8; E from level 15)“. Der Befund sprach von Stufe 9; der Engine-Stand sagt 8.
- **I195** (Ivo 103–117): LEVEL 1 END nennt „2 restless skeleton (foes, part 2), The Gallery Warden (guardian, part 4 …)“.
- **I228/I232/I311**: Panelzeilen und Reihenfolge wie in den Tests.
- **Ivo I348**: Hartkekspakete zählen, Übergabe und Abgabe zahlen einmal.

Beispiel AP-08, Engine-Zeilen eines `field`-Zugs (aus dem Test, Fang mit Prüfung):

```
FIELD WORK (the contract's) — hedge kobold is caught alive and in his hands now (check: SUCCESS). Tell exactly this result, no other.
FELDARBEIT — Lebend fangen · hedge kobold · AGI 5 vs easy 3: 62.5% (d100 1) → SUCCESS
NOT DONE — "…": none of his contracts has this work here now (here: catch hedge kobold); nothing was caught, taken along, driven off, cleared or watched for a contract. Tell no such result.
```

## 5. Geänderte bestehende Tests und Korrekturen im Verlauf

- **Geänderte bestehende Tests.** Es sind drei, alle mit gewollter Verhaltensänderung; keine Assertion wurde abgeschwächt.
  - `r282_or282` (Teil 1): Die MOVES-Zeile im offenen Gelände nennt jetzt den Schritt in eine Stelle (AP-01).
  - `ui/stage_guild` (Teil 3): Der Feldknopf sendet `#field guide <ziel>` statt `#field guide npc.…`. Zusätzlich wird geprüft, dass keine ID im Befehl steht.
  - `quest_field` (Teil 4): Die Fixture wählt ein Angebot, das kein Aushang des ersten Bretts bindet. Das Brett der Halle listet jetzt einen interrupt-Auftrag mit demselben Asset.
- **Falsche Replay-Angabe in Teil 1.** Die Commitnachricht von `911b8821` behauptete „Replay unverändert“. Das war falsch: Die Rollenerkennung über den Elternort galt auch im Freien und brachte vier neue mechanische Abweichungen (b17-rogue#76/#90, b17-warrior#310/#322). Teil 2 hat das auf Innenräume beschränkt und einen Regressionstest ergänzt.
- **Ein Core-Fehler in Teil 2.** `3b999932` hatte genau einen Core-Fehler (`r281_context_register` LEGACY-Digest b17-mage#33; 4088/4089), weil BOOKED SINCE in die alte Packung kam. Teil 3 hat das behoben, der Digest ist unverändert.

## 6. Offene Punkte

1. **AP-06, Zielmischung.** Entscheidung über die Gewichte (§3), besonders `supply`. **Erledigt:** `supply: 1`, übrige Gewichte und Startjagd unverändert (§9).
2. **AP-08 ist nur mit gescripteten Planner-Antworten geprüft.** Ob das Modell `field` aus freiem Text zuverlässig wählt, zeigt erst ein Lauf mit echtem Planner (II-B-Pilot).
   - Die Planner-Version (`plan-c1.0-atlas`) blieb, weil sich ohne FIELD WORK kein Zeichen am Prompt ändert. Mit FIELD WORK kommen Befehlszeile, Regel 11 und ein Beispiel hinzu.
   - `MECH_TYPES` nennt `field` in der Reparaturmeldung auch ohne FIELD WORK.
3. **AP-08, Erzählerzeile bei `clear`.** Sie übernimmt aus dem gemeinsamen Richter die deutsche UI-Beschriftung als Zitat („Beseitigen · the false signal“). Das ist bei `#field` genauso. Kosmetisch; eine Lösung wäre, das Zitat des Spielers durchzureichen.
4. **AP-02 (2), Angebotsnamen.** Angebotszeilen tragen weiter Mengen- und Schmuckteile im Namen. Gezählt wird nach Klasse, nicht nach Namen; die Bereinigung der Namen ist offen.
5. **Alte .298-Verträge.** SUPPLY-Verträge aus Spielständen vor .300 tragen keine Warenklasse. Sie werden wie bisher gelesen. **Erledigt:** mit einem echten .298-Vertrag geprüft, keine Migration nötig (§9.4).
6. **AP-11, Übersetzungsschlüssel.** Die Übersetzungen sind über den deutschen Beschreibungstext verknüpft (`geography_en.js`). Ändert sich ein Atlastext, fehlt seine englische Fassung, und es gibt keine deutsche Rückfallzeile. Der Abdeckungstest (1247/1247) fängt das. Für die Atlas-Integration geprüft (§9.4, §9.8).
7. **Beobachtung L14.** Das Angebot hatte einen „crude dagger“ zu 96 Gold gegenüber einem Listenpreis von 48. Nicht behoben: AP-09 betrifft die Übermittlung der Preise, nicht ihre Bildung.
8. **AP-10.** Fahrende Händler an der Straße bekommen bewusst keine Theke über ihre Rolle (Gegenfall im Test). Ob Straßenhandel gewollt ist, wäre eine eigene Entscheidung.
9. **Release-Gate (AP-15).** `npm run test:release` bleibt rot wie auf .298. Grund sind die drei II-A-Referenztests und die Batch-Phase gegen .292. Das ist die Entscheidung N6/N7 aus AP-15 und lag außerhalb dieses Auftrags.
10. **Modern-Korpus, 18 neu offene Fälle (§4).** Zu entscheiden ist eine von drei Möglichkeiten:
    - Fall für Fall mit exaktem Eintrag und Begründung in `modern_accepted.json` annehmen;
    - eine Promptregel für den Zweck `narrator` aufstellen;
    - eine neue Referenz mit `--rebase` schreiben (das setzt voraus, dass nichts offen ist).

    Die Referenzen wurden ohne Auftrag nicht verändert. Dasselbe gilt für die geänderten Einträge der beiden Abgabefälle (AP-02) und der sechs Brettzüge (AP-06).

## 7. Schnittstellen zum UI-Experiment

Der UI-Branch wurde nicht übernommen. Bei einer Zusammenführung sind diese Stellen relevant:

- **Feldaktionen** (`src/v4/field.js fieldOptions`):
  - `command` ist jetzt lesbar (`#field <act> <ziel in Worten>`);
  - `legacy` trägt die ID-Form, die weiter gilt (alte Knöpfe und Chats);
  - ein Feldknopf der Bühne sollte `command` senden, wie `src/ui/stage/guild.js` es tut;
  - `fieldChoices(state)` (`field_action.js`) liefert dieselbe Liste wie für Planner und `#field`.
- **Panelfilter:** `playerPanelLine(line)` (`src/v4/field_action.js`) für jedes Panel, das Engine-Zeilen zeigt.
- **Reihenfolge:** `hereFirst(state, rows)` (`src/ui/model/panes.js`) stellt den Auftrag des Orts nach vorn. Die Gildenbühne sortiert danach stabil.
- **Handelskarten:** `counterOffers` liefert jetzt auch an Rollenorten (AP-10) Gebote und Angebote. SUPPLY-Eignung steht in der Angebotszeile („counts for …“, AP-02).
- **Brett:** Angebote aus `planBoard` tragen `calm: true` für den Platz ohne Kampf, nur im Planergebnis und nicht im Vertrag. Es gibt kein neues Feld im Zustand.
- **Kontext (nur Erzähler, keine UI):**
  - BOOKED SINCE THE LAST REPLY, GUILD RANK (Quelle `guild_rank` in `context_sources.js`) und LEVEL n END;
  - englisches LOCAL SETTING.
- **Ortsbuchung:** PLACE NOT BOOKED als Systemzeile (AP-01). Minikarte und Ortsliste sehen die per `genericAddress` gebuchten Atlasorte.
- **Kein neuer HUD-Auswahltyp.** Freitext erreicht Feldarbeit jetzt über den Planner; der Knopf bleibt der direkte Weg.

## 8. Dateien

- [`werkzeuge/board_mix.mjs`](werkzeuge/board_mix.mjs): Messung der Brettmischung, Aufruf `node board_mix.mjs <avereth-engine> 200 5`.
- [`messdaten/`](messdaten/):
  - `brett_vorher_298.json`
  - `brett_vorher_300_teil3.json`
  - `brett_nachher_300.json`
  - `brett_alternative_supply1.json`
  - `brett_final_300.json`: Endstand `0d86a074` mit `supply: 1` (Abschlusskorrektur)
  - `abnahme_korpus_300.json`: Batch- und Modern-Phase von .298, Teil 3, Teil 4 und dem Endstand im Vergleich, mit Zuordnung jedes geänderten Falls

## 9. Abschlusskorrektur nach der GPT-Gegenprüfung

Geprüft am Produktcode auf `8a840f39`. Korrigiert in `b1cbd953` und, nach einer eigenen Nachprüfung zu G3, in **`0d86a074`** auf demselben Branch. Gesucht war jeweils die allgemeine Lösung in der bestehenden Architektur. Es gibt keine neue Sonderfallregel, kein zweites Erfüllungssystem und keine Änderung an Handel, Reise, Kontext oder Modellen.

### 9.1 Gegenprüfung der GPT-Befunde

| Befund | Prüfung auf `8a840f39` | Urteil |
|---|---|---|
| **G1** `deskHandover()` beachtet den tatsächlichen Empfänger nicht | Szene in der Gildenhalle mit Träger und Schreiberin. Ein GIVE an den Träger im selben Zug wie die Abgabe wurde als Übergabe am Schalter gelesen; die Abgabe bezahlte mit seinem Dörrfleisch. Gab er nach der Abgabe den Rest dem Träger, verschwand auch dieser in der Abgabe. Ebenso ein ausdrückliches Geschenk an die Schreiberin. Richtig waren nur die Gaben an die Schreiberin ohne Geschenkwort: Bei fünf Stück nahm sie drei, zwei blieben bei ihm; was er ihr nach der Abgabe gab, war eine gewöhnliche Gabe. | **Bestätigt** |
| **G2** Gescheiterte Fang-, Treib- oder Beseitigungsversuche dienen als Grundlage für Folgeaktionen | `fieldStep` meldete jeden Feldschritt als `resolved` ohne `success`. Die Schrittschleife sperrt abhängige Schritte (`needs`) aber nur bei `success === false`. Nach einem gescheiterten Versuch lief ein abhängiger Schritt deshalb als getan. | **Bestätigt** |
| **G3** Lieferquests sind vom Bedingungsschutz (AP-05) ausgenommen | Der Ausschluss `!delivery` traf nie einen Vertrag v2. Kein v2-Block (BRING, CLEAR, DEFEAT, REACH, RECOVER, SUPPLY, TARGET) trägt ein DELIVER/GIVE-Verb; BRING und SUPPLY waren also geschützt. Ungeschützt waren alte Gildenlieferungen (`verb` DELIVER/GIVE, ohne `terms_v`), weil der Schutz nur für v2 galt. Dort konnte der Erzähler Fristen, andere Abgabeorte und Bedingungen festschreiben. | **Teilweise abweichend.** Die Lücke ist echt. Ihre Ursache ist aber die Grenze „nur v2“, nicht der Ausschluss. |

### 9.2 Umgesetzte Korrekturen

**G1, Übergabe am Schalter (`commands.js`).**
- Ein GIVE ist nur dann die Übergabe einer Abgabe, wenn es an den Schalter geht (`toDesk`):
  - ohne Empfänger;
  - an eine anwesende Schreibkraft der Halle, nach der bestehenden Regel `deskStaff` (Paket 1B/2);
  - an ein neues Gegenüber mit Schalterwort („the clerk“, `DESK_TAKER`).
- Ausdrückliche Geschenke, Trinkgeld oder Spenden (`independentPayment`) bleiben gewöhnliche GIVEs, auch an die Schreibkraft.
- Alles andere ist ein gewöhnliches GIVE. Teilmengen und Reihenfolge brauchen deshalb keine eigene Regel: Was vorher weggegeben ist, fehlt der Abgabe; was danach übrig bleibt, kann danach verschenkt werden.
- Die Erzählerzeile sagt jetzt, dass die Abgabe nur nimmt, was der Vertrag verlangt, und ein Überschuss bei ihm bleibt.

**G2, Feldarbeit (`field_action.js`, `commands.js`).**
- `fieldEvents` liefert neben dem Text auch `success`: bei `clear` das Urteil des bestehenden attempt-Richters, bei `catch` und `drive` den Wurf. `guide` und `stand` sind unverändert.
- `fieldStep` gibt `success` weiter. Die Schrittschleife behandelt einen gescheiterten `field`-Schritt wie einen gescheiterten `attempt`: Abhängige Schritte werden „NOT DONE — … which failed“.
- Ein gescheiterter Versuch bucht weder Gewahrsam noch Flucht noch Sperre. Ein gelungener trägt den Folgeschritt wie bisher.

**G3, Gildenlieferungen (`world.js`, `termClause` und `quest.detail`).**
- Der Bedingungsschutz gilt jetzt auch für Gildenverträge mit DELIVER/GIVE ab Regelwerk 2. Für beide Vertragsformen gilt dieselbe Regel.
- Ein Satz einer Notiz ist eine Vertragsbedingung, wenn er bindend formuliert ist (Pflicht, Frist, Bedingung) und eines dieser Merkmale hat:
  - die Arbeit oder die Abrechnung des Vertrags (liefern, abgeben, bezahlen, abschließen) oder ein Zeitfenster;
  - die verlangte Ware, mit ihrem Wort oder danach mit „they“/„them“.
- Ein leerer Behälter ist keine Ware des Vertrags. F60-2 lässt „The wagon must be back by noon with an empty crate beside the driver“ bewusst als Erzählnotiz stehen.
- „Only … if“ bindet auch mit Wörtern dazwischen („will only accept them if the seals are unbroken“).
- Ergebnis für eine Lieferung (Tests in `gpt300_review`):
  - Geschnitten werden z. B. „The crates must be delivered before dusk tomorrow“, „Payment only once the quartermaster signs for them at the north gate“, „The crates must reach the depot by tomorrow“, „Drop them at the north gate before dusk“, „The quartermaster must sign for them first“, „They need to be there before nightfall“.
  - Bei jedem Schnitt nennt die Korrektur die gebuchte Lieferung („deliver tonic crates to Quarry Depot clerk; paid only at a Guild desk at his turn-in“). Ein Zeitplan aus dem geschnittenen Satz wird nicht übernommen.
  - Hinweise bleiben: „Brenna works in the Receiving Shed“, „Ask for her at the side door“, „Brenna is usually at the shed until dusk“, „The wagon must be back by noon“.
- Die eigene Korrektur für zusätzliche Behälterrückgaben bleibt. Sie steht jetzt nur noch bei solchen Klauseln, nicht bei jeder geschnittenen.
- **Zur Nachbesserung.** `b1cbd953` hatte Lieferungen ohne den Warenteil geschützt, um F60-2 nicht zu verletzen. Damit blieben erfundene Bedingungen ohne Arbeitswort stehen (die Beispiele oben ab „reach the depot“). Das fiel bei der Prüfung für diesen Bericht auf. `0d86a074` ersetzt die Sonderregel durch die eine Regel oben.
- Für Verträge v2 ändert sich wenig: Rückbezug mit „they/them“, Warenwort vor einem Satzzeichen, „empty“ und „only … if“ werden jetzt erkannt. Im Modern- und im Batch-Korpus ändert das keinen Fall (§9.5).

**Balance (`content/rules.json`).** `guild.board.weights.supply` 5 → 1. Alle anderen Gewichte, die Brettregeln und die Startjagd sind unverändert.

### 9.3 Brett im Endstand

Messung wie in §3 auf `0d86a074`: [`messdaten/brett_final_300.json`](messdaten/brett_final_300.json). Bis auf die Laufzeit ist sie gleich der Alternative aus Teil 4 und der Messung auf `b1cbd953`.

| Rang / Brett | Kampfanteil | Bretter mit Angebot ohne Kampf | … obwohl der Pool eins hatte, keins | Familien je Brett | Anteil `supply` | Startjagd |
|---|---|---|---|---|---|---|
| Novice erstes | 45,8 % | 100 % | 0/6000 | 3,61 | 4,3 % | 6000/6000 |
| Novice später | 44,2 % | 100 % | 0/6000 | 3,54 | 4,3 % | – |
| Proven erstes und später | 48,4 % | 100 % | 0/6000 | 3,59 | 4,2 % | – |

- `supply` ist mit rund 4 % die elftgrößte von 13 Familien. Sie bleibt möglich, führt aber nicht.
- Kein Brett hat weniger als 5 Aushänge, die Pläne sind deterministisch je Seed.
- `planBoard` braucht im Median unter 0,6 ms; gemessen wurde parallel zu einem Testlauf.

### 9.4 Restprüfungen

**SUPPLY-Verträge aus alten Spielständen.**
- Die Fixture `tests/v4/fixtures/supply_contract_298.json` enthält einen SUPPLY-Vertrag, den die .298-Engine (`6a32b6ca`) erzeugt und angenommen hat: Ziel `rations ×3`, ohne Warenklasse.
- In einen .300-Spielstand gefaltet gilt:
  - kein Validierungsfehler, keine nachträgliche Warenklasse;
  - Kurzzeile und Angebotskarte wie auf .298, also ohne „counts for“-Zeile;
  - gezählt wird wie auf .298 nach Kopfwort: Rationen ja, Hartkekspakete nein;
  - Übergabe an die Schreiberin und Abgabe zahlen und schließen einmal.
- **Entscheidung: keine Migration.** Ein alter Vertrag behält die Lesart, unter der er angenommen wurde. Neue Verträge zählen nach Warenklasse.
- Zum Test: Die aktuelle Testkampagne hängt bereits einen eigenen „Provisions for the road“ aus. Der Test gibt dem alten Vertrag deshalb eine andere Id, damit er nicht als Wiederholung dieses Aushangs gilt. Die Ereignisse sind sonst unverändert.

**Modern-Zählungen.** In §4 und in `abnahme_korpus_300.json` bereinigt.
- `classes` zählte die Einträge der Review-Datei: offene Fälle plus die zwei Fälle mit bekanntem Fehler (vale-242#24, vale-242#34), also 221 bzw. 239. Jetzt zählt `classes` nur die offenen Fälle (219 bzw. 237); die zwei stehen getrennt.
- 18 Fälle mehr offen, aber nur 16 mehr „nur Prompts“: hearth-243#57 und moss-242#53 wechselten von „nur Prompts“ zu „Ausgabe und Welt“.
- 106 (Teil 3 gegen .298) und 100 (Endstand gegen .298) Fälle nur mit Erzählerprompt widersprechen sich nicht: Die sechs Brettfälle änderten in Teil 3 nur den Erzählerprompt.

**Englische Atlasbeschreibungen bei der späteren Atlas-Integration.** Geprüft gegen `experiment/299-living-stage` (Atlas III, zuletzt `5f7e3048`).
- `geography_en.js` ist eine reine Ausgabetabelle für den Erzähler, verknüpft über den deutschen Beschreibungstext. Ist eine Beschreibung nicht übersetzt, fehlt sie im LOCAL SETTING; Deutsch erscheint nie.
- Atlas III ändert `geography_data.js` nicht. Die Tabelle bleibt also vollständig (1247/1247).
- Atlas III liest selbst nur die deutschen Originale, und zwar als Logik, nicht als Text für den Erzähler:
  - `city_directory.js` erkennt öffentliche Heiler- und Alchemistentüren am deutschen Beschreibungstext;
  - `routes.js` leitet den Straßentyp aus deutschen Straßennamen ab („Kronstraße“, „…pfad“).
- Die Orte des Stadtverzeichnisses tragen ihre `atlas`-Id. Über `fixedAddress` bekommen sie deshalb automatisch die englische Beschreibung.
- Deutsche Straßennamen erreichen nur die UI (Reiseplan, Navigator), nicht den Erzähler.
- **Besondere Behandlung ist nur in zwei Fällen nötig:**
  - Ein neuer Atlasexport mit geänderten oder neuen Beschreibungen braucht die passende Ergänzung in `geography_en.js`; der Abdeckungstest schlägt sonst fehl.
  - Sollen Straßennamen später im Erzählertext stehen, brauchen sie dieselbe Übersetzungstabelle.
- Logik bleibt auf den deutschen Originalen. Sie darf nicht auf die englischen Texte umgestellt werden.

### 9.5 Testergebnisse

| Prüfung | Ergebnis |
|---|---|
| Neue Tests `gpt300_review` (13) mit Fixture `supply_contract_298.json` | **13/13** auf `0d86a074`. Gegenprobe mit derselben Datei: Auf `8a840f39` scheitern **9 der 11 Tests der ersten Fassung**; Test 4 scheitert dort nur an der neuen Erzählerzeile, die Mengen stimmten schon. Die beiden übrigen sind Charakterisierungstests (Behälterrückgabe, alter Vertrag) und gelten auch dort. Auf `b1cbd953` scheitern genau die zwei G3-Tests der Nachbesserung. |
| Betroffene Testdateien | Auf `b1cbd953`: **191/191** in 17 Dateien (Übergabe, Feldarbeit, AP-02/06/08, Brett-, Planner- und Liefertests). Nach der Nachbesserung, noch ohne ihre zwei neuen Tests: **216/216** in allen 16 Dateien, die `quest.detail` oder die Behälterregel prüfen, darunter `patch10b2b` (F60-2) und `patch10b3b`. |
| `npm run test:core` | **4128/4128** (Baum inhaltsgleich mit `0d86a074`); auf `b1cbd953` 4126/4126 |
| **`npm run test:release`** (einmal, sauberer Baum `0d86a074`, 346 s) | **Rot wie auf .298 und Teil 4.** Kein neuer roter Test, keine neue rote Phase. Einzelheiten unter der Tabelle. |
| Replay gegen den Vorstand | `b1cbd953` gegen `8a840f39`: Modern ändert nur die sechs Brettfälle (anderer Brettzug durch `supply: 1`); G1–G3 ändern keinen Fall. Batch: dieselben 110 Fälle und Klassen. `0d86a074` gegen `b1cbd953`: alle 298 Modern-Fälle und alle 110 abweichenden Batch-Fälle einzeln gleich. |
| Brett | §9.3 |
| `npm run smoke:st:isolated` | **Nicht wiederholt.** Die Abschlusskorrektur ändert keine Host-, UI- oder Bühnendatei. Letzter Lauf auf Teil 4: OK, 77/77. |

**`npm run test:release` im Einzelnen:**
- **node** (core, ui, replay, host, strikt): 5041 Tests, **5038 bestanden, 3 gescheitert**, 0 übersprungen, 0 todo, 0 abgebrochen. Es scheitern dieselben drei II-A-Referenztests aus AP-15 (K1-07, A2, Kurzläufe).
- **batch und modern:** Exit 1 wie zuvor. Die Einzelläufe auf demselben Baum ergeben 110 abweichende Batch-Fälle (95 state:mechanical, 15 diagnostic) und 237 offene Modern-Fälle (19 akzeptiert, 2 bekannte Fehler, 40 gleich).
- Auf `b1cbd953` war das Bild gleich: 5039 Tests, davon 3 gescheitert.

Keine kostenpflichtigen Modellaufrufe. Keine Referenz, kein Goldstand und keine Akzeptanzdatei wurden geändert; es gab kein `--rebase`.

### 9.6 Verbleibende Einschränkungen

- **Feldarbeit braucht `needs`.** Die Sperre greift nur für Schritte, die der Planner ausdrücklich vom Feldschritt abhängig macht; das ist dieselbe Regel wie bei `attempt`. Ob der echte Planner das zuverlässig tut, zeigt erst ein Lauf mit Modell (wie AP-08, §6 Punkt 2).
- **Übergabe am Schalter nach Wortlaut.** Ein neues Gegenüber ohne Schalterwort („the woman behind the table“) gilt nicht als Schalter; das GIVE läuft dann als gewöhnliche Gabe.
- **Bedingungsschutz nach Wortmerkmalen** (für Verträge v2 wie für Lieferungen).
  - Ein Befehl ohne bindendes Wort („Deliver them to the north gate instead.“) bleibt Notiz. Mechanisch zählt die Abgabe trotzdem nur am festgelegten Ort (F60-1) und bezahlt wird nur am Schalter.
  - Umgekehrt gilt ein bindender Satz mit „they/them“ über andere Personen („They must not see you“) als Bedingung. Er wird mit Korrektur geschnitten. Diese Abwägung fällt bewusst zugunsten des Vertrags aus.
- **Alte SUPPLY-Verträge** zählen weiter nach Kopfwort (bewusst, §9.4).
- **Release-Gate und Modern-Korpus** sind unverändert offen (§6 Punkte 9 und 10). Die Abschlusskorrektur hat keine Referenz angefasst.
- Alle übrigen offenen Punkte aus §6 (2, 3, 4, 6, 7, 8) bestehen weiter; sie lagen außerhalb dieses Auftrags.

### 9.7 Finaler Produktstand

| | |
|---|---|
| Branch | `experiment/211-openrouter-helper-single-runner`, Remote-HEAD **`0d86a074`** (geprüft nach dem Push) |
| Version | `4.3.0-c.6.6.300`, nicht erhöht: Die Abschlusskorrektur schließt das Korrekturpaket .300 ab und eröffnet keine neue Stufe. Den Stand bezeichnet der Commit. |
| Commits des Pakets | `911b8821`, `3b999932`, `52c89e35`, `8a840f39` (Teile 1–4), `b1cbd953` (Abschlusskorrektur), `0d86a074` (Nachbesserung G3) |
| Freigabe | keine Produktfreigabe, keine persönliche Spielfreigabe |

### 9.8 Hinweise für die spätere Integration der parallelen Experimente

Nichts davon wurde zusammengeführt. Geprüft wurde nur mit einem dreiseitigen Textvergleich (`git merge-tree`) gegen `0d86a074`, mit den Remote-Ständen vom 16.12.2026 am Ende dieser Arbeit. Gemeinsame Laufzeitprüfungen gab es nicht. Zwei der Branches bekamen während der Arbeit neue Commits.

| Branch | Stand | Basis | Textkonflikte | Gemeinsame Dateien mit dem Paket .300 | … mit der Abschlusskorrektur |
|---|---|---|---|---|---|
| `experiment/299-living-stage` (Bühne, Atlas III) | `5f7e3048` | .298 `6a32b6ca` | keine | `domain.js`, `geography.js`, `world.js`, `ui/stage/guild.js` | `world.js` |
| `experiment/context-model-architecture` | `a778f6a7` | .300 Teil 4 `8a840f39` | keine | (enthält Teile 1–4) | keine |
| `experiment/abc2-reise` | `337acff1` | `fcb0343e`, 336 Commits zurück | 13 Dateien, u. a. `commands.js`, `world.js`, `context.js`, `turn.js` | `rules.json`, `context.js`, `agency.js`, `commands.js`, `planner.js`, `world.js` | `rules.json`, `commands.js`, `world.js` |

- **Living-Stage / Atlas III.** Zu den [Integrationshinweisen dort](../AVERETH_LEBENDIGE_SPIELBUEHNE/atlas-iii/README.md) kommt hinzu:
  - In `world.js` liegen neben den Reiseänderungen AP-01 (Ortsbuchung), AP-07 (Unterkunft) sowie AP-05 und G3 (Bedingungsschutz). Nach dem Zusammenführen diese Tests ausführen: `ap01_place_integrity`, `ap07_lodging_identity`, `ap02_supply_goods`, `patch10b2b`, `patch10b3b`, `gpt300_review`.
  - Das Stadtverzeichnis legt Orte mit `directoryEntry` an. Die AP-01-Zuordnung allgemeiner Ortswörter (`genericAddress`) muss diese Orte finden und darf sie nicht doppelt anlegen. Dafür gibt es noch keinen gemeinsamen Test.
  - Zur Atlasbeschreibung siehe §9.4.
- **Kontext und Modelle.** Der Branch enthält .300 bis Teil 4. `b1cbd953` und `0d86a074` fehlen ihm, überschneiden sich aber nicht mit seinen Dateien. Seine Erzählerverträge müssen zwei neue Zeilen tragen:
  - „NOT DONE — … which failed“ nach gescheiterter Feldarbeit;
  - die Korrektur „its terms are the engine's and unchanged (…)“ jetzt auch für Gildenlieferungen.
- **abc2-reise.** Der Branch steht auf einem alten Stand. Eine Übernahme ist eine Neuportierung auf den dann aktuellen Produktstand, kein Merge. Die Konflikte liegen überwiegend in Dateien, die schon vor .300 auseinanderliefen.
- **Für jede Übernahme:**
  - Remote-Stände neu prüfen;
  - auf der neuen Basis `test:core`, die betroffenen Replay-Phasen und die ST-Sandbox wiederholen;
  - Versionspflege im Integrationsschritt erledigen;
  - Referenzen nur mit eigenem Auftrag fortschreiben.
