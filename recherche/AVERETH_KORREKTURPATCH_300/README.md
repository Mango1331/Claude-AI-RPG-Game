# Avereth .300 · Technischer Korrekturpatch und F/E-Questgenerierung

**Umsetzung und interne Abnahme · 16.12.2026 · Claude · Experiment, keine Produktfreigabe.** Die Gegenprüfung durch GPT folgt.

| | |
|---|---|
| Grundlage | [Abschließende Problemliste .298](../AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/ABSCHLIESSENDE_PROBLEMLISTE.md) · [GPT-Gesamtgegenreview](../AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/GPT_GESAMTGEGENREVIEW.md) |
| Branch | `experiment/211-openrouter-helper-single-runner` (A0), Ausgangsstand `6a32b6ca` (.298) |
| Version | `4.3.0-c.6.6.300` (.299 ist durch die UI-Bühne belegt) |
| Commits | `911b8821` Teil 1 · `3b999932` Teil 2 · `52c89e35` Teil 3 · **`8a840f39` Teil 4 = geprüfter Remote-HEAD** |
| Umfang | 42 Dateien in `avereth-engine`, +2063/−105; 10 neue Testdateien mit 45 Tests |
| Nicht getan | keine kostenpflichtigen Modellläufe, keine Änderung an Goldreferenzen, UI-Branch nicht übernommen, keine Änderung an `03_AKTUELLER_PROJEKTSTAND.md` |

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

  Eigene Fristen, Abgabeorte oder Bedingungen in Gildenverträgen schreibt er nicht mehr fest.
- **Handel (AP-02, AP-10).**
  - SUPPLY zählt eine Warenklasse (haltbarer Proviant) statt eines Kopfworts.
  - Die Eignung ist vor dem Kauf sichtbar.
  - Übergabe und Abgabe in einer Nachricht zahlen einmal.
  - Ein Aufkäufer wird über seine Rolle erkannt, wenn er in einem Gebäude seiner Siedlung steht („Hart & Hide“).
- **Panels (AP-16).**
  - Spielerpanels zeigen keine `(npc.…)`-IDs und keine Erzählerregie mehr.
  - Feldbefehle lesen sich als Worte (`#field clear the false signal`).
  - Der Auftrag des aktuellen Orts steht zuerst.
- **F/E-Brett (AP-06).** Das Familiengewicht ist jetzt der Anteil der Familie am Pool. Ein Platz ist für einen Auftrag ohne Kampf reserviert. Ergebnis für Novice:
  - Kampfanteil 76,5 % → 43,2 %;
  - Bretter mit einem Angebot ohne Kampf 39,7 % → 100 %;
  - Startjagd unverändert 6000/6000.
- **Feldarbeit im Freitext (AP-08).**
  - Der Planner-Befehl `field {act, target}` führt auf denselben Richter wie `#field` und die Bühne.
  - Zeile und Regel stehen nur im Prompt, wenn FIELD WORK etwas listet. Ohne FIELD WORK bleibt der Planner-Prompt zeichengleich; nur die Reparaturmeldung nennt `field` in ihrer Typenliste (ein Korpusfall, §4).
- **Abnahme.**
  - `npm run test:release` ist **rot wie auf .298**: dieselben drei historischen Referenztests (AP-15) und dieselben zwei Korpusphasen.
  - Es gibt keinen neuen roten Test.
  - Im Modern-Korpus sind 18 Fälle mehr offen, alle wegen geänderter Erzählerprompts (AP-04, AP-11) und einzeln zugeordnet (§4).
  - Referenzen wurden nicht fortgeschrieben.

## 2. AP-Zuordnung, Ursache und Änderung

| AP | Ursache | Änderung (Dateien) | Tests |
|---|---|---|---|
| **AP-01** Ortsintegrität | Allgemeine Ortswörter fanden keinen Atlasort, und die Ankunft wurde still verworfen. Ein Schritt aus offenem Gelände in eine lokale Stelle wurde nicht gebucht. | `geography.js genericAddress`/`domain.js`: eindeutiges Viertel mit dem Dienst bzw. die Dienststelle. `world.js`: Schritt im offenen Gelände wird gebucht (MOVES-Zeile, `commands.js`/`local_context.js`), PLACE NOT BOOKED als Systemzeile mit Korrektur für die nächste Erzählung. Schutzfälle bleiben: Brunnen hinter der Halle, Raum der Halle, erfundene Stadt, kein Teleport, kein neues kanonisches Viertel. | `ap01_place_integrity` (6): U34-01, II-B L14, I288, Gegenfälle |
| **AP-07** Unterkunft/Personen | „My room“ schuf einen neuen Ort. Der Wirt am Elternort wurde nicht erkannt. | `world.js`: Raum der gebuchten Unterkunft; Rollenerkennung über den Elternort **nur aus Innenräumen** (Teil 2, nach einer Replay-Regression aus Teil 1, siehe §5). | `ap07_lodging_identity` (3): N-02, zwei Wirte bleiben zwei, Außengelände legt nicht zusammen (b17-warrior#310) |
| **AP-04** Gebuchte Schritte | HUD-, System- und lokale Gildenschritte kannte die nächste Erzählung nicht. | `host.js bookedSince`: BOOKED SINCE THE LAST REPLY im Korrekturblock, höchstens vier Zeilen. Nur bei Kontextplan und V4; die alte Packung bleibt byte-gleich (Teil 3). | `ap04_booked_since` (2) · `r281_context_register` LEGACY-Digests unverändert |
| **AP-05** Auftragsbedingungen | `quest.detail` konnte bindende Fristen, Orte und Bedingungen eines v2-Vertrags festschreiben. | `world.js` (`quest.detail`): bindende Klauseln werden für Gildenverträge v2 nicht übernommen; Korrektur mit den Engine-Bedingungen. Nicht bindende Notizen (Kontakte, Wege) bleiben. | `ap02_supply_goods` AP-05 (2): I215, I348 |
| **AP-09** Engine-Preise | Ein Gang zum Händler mit Ausrüstungswörtern galt nicht als Handelszug, daher fehlte GEAR MARKET. | `settlement.js gearTradeTurn`: ein aufgelöster `go` zu einem Waren- oder Schmiedeort zählt. | `ap09_engine_prices` (2): L14 Dolch/Messer 48/80/140 = Angebotspreise; Brunnen, Wörter ohne Händler |
| **AP-10** Händler nach Rolle | Die Theke öffnete nur bei einem Ladenwort im Ortsnamen. | `counter.js venueOf`: Handelstag/-typ, Atlasdienst (Schmiede, Markt) oder der Fachhandel der Rolle (dieselbe `shopKind`-Lesart, keine neue Wortliste) in einem Gebäude der Siedlung. Nicht auf Straße, in Wildnis oder Dungeon. Das Namenswort bleibt Rückfall. | `ap10_trade_venue` (2): T88 Gebot 123 Gold statt keines; alte Frau, Wirt, Händler an der Straße ohne Theke |
| **AP-11** Erzählerkontext | Deutsche Atlasbeschreibungen im englischen Kontext; Atlastiere widersprachen den Populationen; Rang- und Ebenengrenzen fehlten. | `geography_en.js` (neu, 514 Texte, 1247/1247 Orte), `local_context.js` ohne `row.animals`. `guild.js promotionLine` plus Quelle `guild_rank` bei einer Rangfrage. `living.js`: LEVEL n END im letzten Abschnitt einer Ebene. | `ap11_narrator_context` (4): K-01, Thornfell, I221, I195 |
| **AP-16** Spielerpanels | Erzählerzeilen gingen ungefiltert ins Panel; Feldbefehle zeigten IDs; die Reihenfolge der Aufträge ignorierte den Ort. | `field_action.js playerPanelLine` (Feld- und native Panels), `field.js` lesbarer Befehl (ID-Form bleibt gültig), `panes.js hereFirst` plus Gildenbühne. | `ap16_player_panels` (3): I228/I232, I311; `stage_guild` angepasst (§5) |
| **AP-02** Warenklasse SUPPLY | SUPPLY prüfte das Kopfwort; „parcels“ und „ration pack“ scheiterten; Übergabe und Abgabe zahlten doppelt oder gar nicht. | `items.js`, `quests/blocks.js`, `objectives.js`, `commands.js`, `rules.json`: Klasse `rules.items.goods.provisions` (essbar, haltbar, nicht verdorben). Angebotszeile „counts for … / does not count“. Ein `give` an den Schreiber im selben Plan wie `quest.turn_in` ist diese Übergabe. Ablehnung nennt gezählte und nicht gezählte Ware. | `ap02_supply_goods` (6): drei Rationen, Hartkekspakete, frisches Brot, Teilstapel, fehlende Einheit, kombiniertes give/turn_in, Reihenfolge, Ivo I348 |
| **AP-06** Brettmischung | Gewichte wirkten je Angebot; die Jagd macht eins je Population (Mittel 27,8 im Pool). Regel 4 ersetzte das letzte Angebot ohne Kampf. | `quests/core.js planBoard`: Familiengewicht = Anteil (Angebot = Familiengewicht × eigenes Gewicht / Summe der Familie). Neue Regel 3: Platz ohne Kampf, wenn der Pool einen hat und kein hängender Aushang schon einer ist. Regel 5 ersetzt ihn nie. Startjagd unverändert. `rules.json`: nur `_doc` der Gewichte. | `ap06_board_mix` (4); `quest_field` Fixture angepasst (§5) |
| **AP-08** Feldarbeit im Freitext | Kein Planner-Einstieg auf `fieldAction`. | `planner.js`: Mechanikbefehl `field {act, target}`, Liste FIELD WORK, Prüfung von Act und Id, im Kampf nicht genommen. `commands.js fieldStep` auf `field_action.js fieldChoices/fieldChoice/fieldEvents` (aus `fieldAction` herausgelöst, `#field` unverändert). `agency.js`: Festlegung mit Verben für Frage, Plan und Verneinung. | `ap08_field_freetext` (11): je Familie positiv und negativ, Planner-Vertrag, Agency, Hostlauf |

Kleinere P3-Punkte wurden nur mitbehoben, wo die Ursache gemeinsam war: die Rollenerkennung aus Innenräumen (AP-07) und die Thornfell-Tierzeile (AP-11).

## 3. Questangebote vorher und nachher (AP-06)

Gemessen mit [`werkzeuge/board_mix.mjs`](werkzeuge/board_mix.mjs) über alle sechs Gildenhallen (Alderwatch, Glassmere, Ashbridge, Crownheart, Asterhall, Blackgate), 200 Seeds und 5 Tage, je Rang 6000 Bretter mit 5 Plätzen. „Erstes Brett“ heißt mit Startkampfregel, „später“ ohne. Rohdaten liegen in [`messdaten/`](messdaten/). .298 und der Stand nach Teil 3 sind identisch (`brett_vorher_298.json` = `brett_vorher_300_teil3.json`).

| Rang / Brett | Kampfanteil | Bretter mit Angebot ohne Kampf | … obwohl der Pool eins hatte, keins | Familien je Brett | Startjagd |
|---|---|---|---|---|---|
| Novice erstes, vorher | 76,5 % | 39,7 % | 3619/6000 | 2,21 | 6000/6000 |
| **Novice erstes, nachher** | **43,2 %** | **100 %** | **0/6000** | **3,80** | **6000/6000** |
| Novice später, vorher | 75,4 % | 40,3 % | 3585/6000 | 2,17 | – |
| **Novice später, nachher** | **41,9 %** | **100 %** | **0** | **3,73** | – |
| Proven, vorher | 68,5 % | 54,3 % | 2741/6000 | 2,55 | – |
| **Proven, nachher** | **43,4 %** | **100 %** | **0** | **3,85** | – |

- Jede Halle hat nachher 100 % (vorher 31–52 % je Halle).
- Jedes Brett bleibt bei 5 Aushängen.
- Die Pläne sind deterministisch je Seed.
- `planBoard` braucht im Median 0,4–0,6 ms.

Familienanteile, Novice spätere Bretter. Die Alternative ist nur gemessen, nicht eingestellt:

| Familie | vorher | nachher (Gewichte unverändert) | Alternative `supply: 1` |
|---|---|---|---|
| hunt | 63,3 % | 28,2 % | 30,0 % |
| clear / head (Dungeonplatz) | 6,8 / 3,2 % | 6,8 / 3,2 % | 6,8 / 3,2 % |
| recover | 7,0 % | 6,9 % | 8,8 % |
| capture | 3,6 % | 7,0 % | 7,3 % |
| interrupt / open | 2,5 / 2,2 % | 5,6 / 5,7 % | 7,1 / 5,5 % |
| drive / guard | 1,8 / 1,7 % | 5,8 / 5,1 % | 5,6 / 5,8 % |
| rescue / escort / reclaim | 3,1 / 1,5 / 2,1 % | 5,4 / 4,3 / 3,6 % | 6,6 / 4,8 / 4,1 % |
| **supply** | 1,2 % | **12,3 %** | 4,3 % |

**Nutzerentscheidung (Zielmischung).** Die Gewichte in `rules.json` blieben unverändert, weil sie ausdrücklich Vorschläge sind und Balancing nicht Teil des Auftrags war.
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
| modern (Korpus .232–.251) | Exit 1: **237 offen** (228 nur Prompts, 9 mit Ausgabe und Welt), 19 mit exaktem Eintrag akzeptiert | .298: 219 offen (212 nur Prompts, 7 mit Ausgabe und Welt), 37 akzeptiert. Teil 3: wie Teil 4. | **+18 offene Fälle, alle zugeordnet**, siehe unten. |

**Die 18 zusätzlich offenen Modern-Fälle.** Alle 18 waren auf .298 mit ihrem exakten Eintrag akzeptiert. Jetzt ist ihr Erzählerprompt ein anderer, deshalb sind sie wieder offen; Ausgabe, Welt und die übrigen Prompts sind gleich.

Gezählt wurde Fall für Fall gegen .298, nicht gegen die Referenz .292. Gegen .298 weichen 109 von 298 Fällen ab:
- **Erzählerprompt allein (100 Fälle).** In allen 108 geänderten Erzählerprompts ist das LOCAL SETTING englisch statt deutsch (AP-11).
  - Dazu kommen, ebenfalls AP-11, übersetzte Hinweiszeilen (15 Fälle), Zielzeilen (7), GUILD RANK (5) und LEVEL 1 END (3).
  - BOOKED SINCE THE LAST REPLY steht in 13 Fällen (AP-04).
  - Keine andere Zeilenart ist betroffen.
- **Ausgabe und Welt durch AP-02 (2 Fälle: hearth-243#57, moss-242#53).** Das Ergebnis einer Abgabe hat jetzt das Feld `booked.handed` (hier eine leere Liste). Sonst unterscheidet sich nichts.
- **Brettzüge durch AP-06 (6 Fälle: heron-250#115, sage-248#97–#109).** Das Brett zieht eine andere Region und andere Aushänge. Diese Fälle waren schon auf .298 gegen .292 offen.
- **Reparaturprompt des Planners (1 Fall: hazel-248#15).** Die Typenliste der Reparaturmeldung nennt `field` (AP-08).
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

1. **AP-06, Zielmischung.** Entscheidung über die Gewichte (§3), besonders `supply`.
2. **AP-08 ist nur mit gescripteten Planner-Antworten geprüft.** Ob das Modell `field` aus freiem Text zuverlässig wählt, zeigt erst ein Lauf mit echtem Planner (II-B-Pilot).
   - Die Planner-Version (`plan-c1.0-atlas`) blieb, weil sich ohne FIELD WORK kein Zeichen am Prompt ändert. Mit FIELD WORK kommen Befehlszeile, Regel 11 und ein Beispiel hinzu.
   - `MECH_TYPES` nennt `field` in der Reparaturmeldung auch ohne FIELD WORK.
3. **AP-08, Erzählerzeile bei `clear`.** Sie übernimmt aus dem gemeinsamen Richter die deutsche UI-Beschriftung als Zitat („Beseitigen · the false signal“). Das ist bei `#field` genauso. Kosmetisch; eine Lösung wäre, das Zitat des Spielers durchzureichen.
4. **AP-02 (2), Angebotsnamen.** Angebotszeilen tragen weiter Mengen- und Schmuckteile im Namen. Gezählt wird nach Klasse, nicht nach Namen; die Bereinigung der Namen ist offen.
5. **Alte .298-Verträge.** SUPPLY-Verträge aus Spielständen vor .300 tragen keine Warenklasse. Sie werden wie bisher gelesen; ein Migrationstest steht aus.
6. **AP-11, Übersetzungsschlüssel.** Die Übersetzungen sind über den deutschen Beschreibungstext verknüpft (`geography_en.js`). Ändert sich ein Atlastext, fehlt seine englische Fassung, und es gibt keine deutsche Rückfallzeile. Der Abdeckungstest (1247/1247) fängt das.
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
  - `abnahme_korpus_300.json`: Batch- und Modern-Phase von .298, Teil 3 und Teil 4 im Vergleich, mit Zuordnung jedes geänderten Falls
