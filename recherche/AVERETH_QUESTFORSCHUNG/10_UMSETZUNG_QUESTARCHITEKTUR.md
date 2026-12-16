# 10 · Umsetzung der Questarchitektur

**Claude, 16.12.2026.**

- **Ort:** Branch `experiment/quest-architecture`, Engine-Ordner `avereth-engine/`, Stand `11075d98`. Ausgangsstand ist A0 = `c7958ede` (Produkt .295).
- **Status:** experimentell. Es gibt keinen Produktmerge, die Testmodernisierung ist nicht integriert, es gab keine Modellaufrufe.
- **Bezug:** Fachplan in [09](09_FACHPLAN_QUESTARCHITEKTUR.md). Codex-Anleitung für die neuen Familien in [11](11_CODEX_ANLEITUNG_QUESTFAMILIEN.md).

## 1 · Kurzfassung

- **Das Brett entsteht ohne Modell.** Die Engine legt es aus den Weltdaten an: Populationen, bekannte Dungeonebenen und Orte in Reichweite der Halle. Sie wählt nach Gewichten aus registrierten Questfamilien. Dabei gelten nur die drei verlangten Regeln: ein bewältigbarer Kampf L1–4 auf dem ersten Brett, eine Räumung, wo eine Ebene verfügbar ist, und ein weiterer Kampfauftrag daneben. Eine Brettplanung dauert im Median 0,73 ms. Der Brettaufruf an das Modell entfällt, und mit ihm etwa 3.350 Eingabe- und bis zu 3.000 Ausgabetokens je Brett.
- **Jeder Gildenauftrag ist ein Vertrag v2** mit festen Bedingungen, Lohn und XP aus der Buchung. READY ist vom Abgeben getrennt, gezahlt wird einmal.
- **Jede Art Arbeit ist ein Baustein, einmal definiert** (`src/v4/quests/blocks.js`). Brett, Annahme, READY, Abgabe und Auszahlung kennen keinen Baustein beim Namen.
  - Eine neue Art Arbeit ist ein `defineBlock`-Aufruf, eine neue Art Aushang ist eine Familie.
  - Der Kern bietet Zeitfenster je Ziel (bis spätestens / bis zum Ende halten).
  - Ein Baustein kann mehrfach in einem Vertrag stehen.
- **Der Code wird kleiner:** im Quellcode 1.163 Zeilen neu und 1.754 entfernt. Brettgenerator, Prompt, Prüfer, Reparatur und Quoten sind weg.
- **Prüfungen:** `test:core` ist grün mit 4.038 von 4.038. `test:replay` hat 15 Abweichungen, alle durch den entfallenen Brettaufruf; sie sind einzeln eingeordnet (§6). Für die Erweiterbarkeit gilt: Ein neuer Baustein mit eigener Familie wurde ohne Kernänderung gezogen, gebucht, eingerastet, READY und abgerechnet (Test).

## 2 · Was gebaut ist

| Teil | Ort (Engine) | Inhalt |
|---|---|---|
| Weltsicht | `src/v4/quests/core.js` `worldView` | Populationen der Ringe R0–R2 (`reach_data.js`, erzeugt von `tools/quests/reach.mjs`), bekannte Ebenen mit Kopf und Zustand, Orte, `dangerAt`; nur lesend |
| Bauer | `core.js` `builders` | `w.hunt`, `w.clear`, `w.head`, `w.reach`, `w.recover`, `w.combine` und `w.offer` für jeden registrierten Baustein. Level, Art und Umfang kommen aus dem Ziel, nie aus dem Spielerlevel. |
| Verfügbarkeit | `offerWhy`, `contractKeys`, `boundKeys`, `boundConflict` | Rang und Level, gebundene Identitäten, Fenster, die Prüfung des Bausteins; „eine Identität, ein Aushang, ein Vertrag von ihm“ |
| Brett | `planBoard` | Pool aus allen Familien, die drei Regeln, sonst gewichtete Ziehung; ungültige oder werfende Familien werden übersprungen und genannt (`refused`) |
| Buchung | `bookOffer` | Orte, Population und Anker der Bausteine, Ziele, Stufen, Haltedauer (`hold_days`, höchstens bis zur Erneuerung der Ebene), Lohn und XP (`settle`) |
| Familien | `src/v4/quests/families/` | `hunt` 3, `clear` 2, `head` 1, `recover` 0, `composite` 0 (rules.json `guild.board.weights`) |
| Bausteine | `src/v4/quests/blocks.js` | DEFEAT, CLEAR, TARGET, REACH, RECOVER mit `book`, `keys`, `why`, `check`, `evaluate`, `latch`, `handover`, `line`, `result`, `desk`, `progress`, `label` |
| Urteil | `src/v4/objectives.js` | `evaluate` über die Registrierung; Einrasten über `latch` (Kontext jetzt mit `company()`); **Zeitfenster** `by`/`at` (`windowEvents`, vor `impossibleEvents`) |
| Vertragsprüfung | `src/v4/contract_terms.js` `termsProblems` | registrierter Baustein, sein Feld oder Anker, seine `check`, gültiges Fenster; eingerastet nur Bausteine mit `latch` oder Fenster |
| Gildentexte | `src/v4/guild.js` | Zielzeile, Fortschritt, Übergabe und Abgabe über die Registrierung, dazu `windowText` |
| Lohn | `contractReward`, rules.json `guild.reward.pay_bands` | Lohnbänder als Zahlen, monoton über F und E |
| Messwerkzeug | `tools/quests/board.mjs` | Brettzeit und Buchungszeit, Pool, Familien, Regelzählung über N Seeds je Rang |

**Entfernt** wurden der Brettgenerator (`generateBoard`, Prompt, `parseBoard`/`parseInitialBoard`, `boardSlotRepair`, `introSubstitute`, `boardQuotaError`, variabler Platz, Profile) und die Textlesung beim Buchen (`huntGround`, `cullNumbers`). Ebenso weg sind die Brettprosa in rules.json (`outdoor_boards`, `board.variable`, `payout_guide_gold`) und die Vertreibungswortliste `drive_off`.

## 3 · Architekturentscheidungen

| | Entscheidung | Grund |
|---|---|---|
| A1 | Jeder Gildenauftrag ist ein Vertrag v2. | Ein Pfad für READY, Abgabe und Lohn. Die Bedingungen werden bei der Buchung festgelegt. |
| A2 | Bausteine stehen in einer Registrierung (`defineBlock`). Der Kern ruft nur ihre Schnittstelle auf. | Vorher war ein Baustein an sechs Stellen verdrahtet: Bauer, Buchung, Schlüssel, Aushangprüfung, Urteil, Einrasten, Vertragsprüfung, Zielzeile, Fortschritt, Übergabe, Abgabe, Vertragsansicht. Jetzt ist es eine Stelle. |
| A3 | Zeitfenster gibt es nur im Kern, je Ziel, mit `by` und `at`. Die Endzeit ergibt sich aus der Annahme. | Sechs der zehn neuen Familien brauchen Zeit. Lebte sie in den Bausteinen, entstünden sechs Uhren. Ein Aushang hängt mehrere Tage, deshalb gibt es keine absolute Frist bei der Buchung. |
| A4 | Neue Bausteine tragen ihre Daten am Ziel. Anker haben freie Schlüssel (`site2`, `thing2`). | So kann ein Baustein mehrfach im Vertrag stehen: zwei Meilerplätze, drei Teile. Die Vertragsfelder `hunt`, `clear` und `target` bleiben nur für die Altbausteine. |
| A5 | TARGET rastet nicht ein. Es liest den Datensatz des Einzelwesens: Platz, Ende in seinem Kampf, nach der Annahme. | Eine Erneuerung der Ebene behält den Datensatz. Ein Latch-Ereignis ist dafür nicht nötig. |
| A6 | Bergung ist über das Gewicht 0 pausiert, nicht über eine Sonderregel. | Die Kanonentscheidung N9-04 bleibt bestehen. Einschalten heißt: Gewicht erhöhen. |
| A7 | Der erste Kampf kommt aus `start_level` (Vorgabe 4). Er wird nach Körper (HP, Angriff, Ring) gewählt, bei Gleichstand nach Seed. | Bewältigbar ohne Spielerlevel und ohne Quote |
| A8 | `hold_days` je Rang, Vorgabe 3. Ein Aushang hängt höchstens bis zur Erneuerung seiner Ebene. | rollierendes Brett; mit dem Wert 1 ergibt sich das bisherige Tagesbrett |
| A9 | Lohnbänder als Zahlen (`[bis Level, min, max]`), der Umfang legt die Stelle im Band fest. | ein Lohnweg; Lohn und XP sind bei der Veröffentlichung festgelegt |
| A10 | Wortlaut beim Lesen des Bretts: „posted before this reading“. Beim Wiederlesen: „the same as then, nothing new“. | Das Engine-Brett hängt schon vor dem Lesen aus. Der Erzähler soll kein neues Aushängen erfinden. |
| A11 | Eine Familie, die die Schnittstelle bricht oder wirft, wird übersprungen und genannt. | Eine fehlerhafte neue Familie legt das Brett nicht lahm. |

## 4 · Abweichungen vom Fachplan 09

- **Ältere Vertragspfade bleiben.** Der Fachplan wollte den zweiten Pfad in `contractReady` streichen: Geschichte, Beweis, Ware, Lieferung, `count_rule`. Das Engine-Brett erzeugt solche Gildenverträge nicht mehr. Die Pfade bleiben, weil die **privaten Aufträge** der Erzählung sie noch nutzen: Ein NPC bietet einen Auftrag an, dann folgen `quest.created` mit `kind: 'private'` (world.js `questOffer`), Beweis und Lieferung. Alte Spielstände sind dagegen kein Grund (keine Altstände). Will man diese Pfade für Gildenverträge streichen, ist das ein eigener Schritt; private Aufträge brauchen dann einen eigenen, kleinen Pfad oder werden ebenfalls v2.
- **Der Kopf einer Ebene wird nie gezogen.** `head` teilt den Schlüssel `clear:<Dungeon>:<Ebene>` mit der Räumung. Regel 2 nimmt immer die Räumung, und in Reichweite der Halle liegt nur eine Ebene. Die Familie ist gebaut und getestet, erscheint aber nicht. Das ist offene Entscheidung E1 in [11 §12](11_CODEX_ANLEITUNG_QUESTFAMILIEN.md#12--offene-entscheidungen-für-den-nutzer).
- **Mehr Kern als geplant:** Bausteinregistrierung, Zeitfenster, freie Ankerschlüssel und die Gefährten am Einrastereignis. Der Anlass war die Prüfung der zwölf Familien. Der Kern hat jetzt alle Querschnittsstellen, die sie brauchen; was fehlt, sind Weltfähigkeiten (11 §8).

## 5 · Messungen

Lokal auf dieser Maschine, ohne Modellaufruf. Zur Gesamtdauer eines natürlichen Spielzugs mache ich keine Aussage.

**Brett** (`node tools/quests/board.mjs --seeds 300`, Halle Alderwatch, 300 Seeds je Rang, Maschine ruhig):

| Rang | Planung Median / p95 / max | Buchung Median / p95 | Pool | Regeln in 300 Brettern |
|---|---|---|---|---|
| Novice | 0,73 / 1,42 / 2,98 ms | 0,29 / 0,49 ms | 22 Angebote | Startkampf 300, Räumung 300, weiterer Kampf 300, Identität doppelt 0, zu kurz 0 |
| Proven | 0,62 / 1,12 / 1,73 ms | 0,28 / 0,39 ms | 11 | Räumung 300, weiterer Kampf 300, doppelt 0, zu kurz 0 |
| Veteran und höher | 0,30–0,52 ms | – | 0 | in Reichweite von Alderwatch keine Ziele dieser Ränge |

Bei Novice kommen die gezogenen Familien heute nur aus `hunt` (1.200) und `clear` (300). Bei `recover` und `composite` liegt das am Gewicht 0, bei `head` an E1.

**Modellverträge** (gleicher Start: Weg zur Halle, Registrierung, Lesen, Jagd annehmen; Skript `contracts.mjs` mit Aufzeichnung, keine bezahlten Aufrufe):

| | A0 (.295) | neu |
|---|---|---|
| Brettaufruf | 1 Aufruf. Prompt 13.403 Zeichen (System 11.831, Nutzer 1.572; ≈ 3.351 Tokens); aufgezeichnete Antwort 2.676 Zeichen (≈ 669 Tokens); `maxTokens` 3.000 | **entfällt** |
| Planaufrufe | 4, zusammen 230.232 Zeichen | 4, zusammen 231.772 (+0,7 %) |
| Extraktionsaufrufe | 4, zusammen 187.944 Zeichen | 4, zusammen 189.132 (+0,6 %) |
| Systemprompts Plan / Extraktion | 52.034 / 38.199 | unverändert |

Die kleinen Zuwächse bei Plan und Extraktion kommen allein aus anderen Aushangtexten; das hat ein Zeichenvergleich gezeigt. Die Zeitersparnis je Brett ist nicht neu gemessen. Die frühere Forschung nennt für den Brettaufruf auf der Nutzerroute 82 s im Median ([README](README.md)). Das ist kein Messwert dieses Branches.

## 6 · Prüfungen

| Prüfung | Ergebnis |
|---|---|
| `npm run test:core` | **4.038 / 4.038**, 426 Dateien, 131 s |
| `tests/v4/quest_families.test.js` | 10/10. Geprüft werden: kein Modellaufruf; die Brettregeln über 60 Seeds; Determinismus; keine Identität doppelt; eine Inhaltsfamilie wird gezogen, gebucht und abgerechnet; Gewicht 0 pausiert; Bedingungen bleiben fest; TARGET; READY ist keine Abgabe. Neu sind: ein Baustein und eine Familie nur über die Registrierung, das Zeitfenster `by`/`at`, drei Teile in einem Vertrag und das Einrasten nach Gefährten. Eine Mutationsprobe auf die ersten sechs Tests erkannte 8 von 8 Mutanten. |
| `npm run test:replay` | 408 / 423 und Korpusvergleich: **15 Abweichungen**. Auf A0 sind alle grün (429/429). Alle 15 hängen am entfallenen Brettaufruf; Einordnung unten. |
| `npm run test:ui` | **474 / 474**, 85 Dateien, 41 s |
| `npm run test:host` | **8 / 8** (Sandbox-Schutztests) |
| `test:release`, `smoke:st:isolated` | **nicht ausgeführt.** `release` enthält `test:replay` und die Korpusvergleiche gegen die Referenz .282, die ohne Neuaufnahme rot bleiben. Der SillyTavern-Smoke braucht die Hostinstallation; er ist kein Teil dieses Experiments. |

### 6.1 Einordnung der historischen Tests

Die Einordnung folgt dem Zwischenhinweis zur Teststrategie: nichts pauschal löschen, Schutzprüfungen behalten, Offenes benennen. Jede Zeile steht mit Datei, Test, Klasse, Maßnahme und Begründung in [`arbeitsnotizen/Q1_TESTKLASSIFIKATION.tsv`](arbeitsnotizen/Q1_TESTKLASSIFIKATION.tsv), insgesamt 241 Zeilen.

| Klasse | Maßnahme | Zahl |
|---|---|---|
| obsolet: prüft Generator, Prompt, Parser, Reparatur, Quote oder Brettaufruf | entfernt (Test) | 145 |
| obsolet | entfernt (ganze Datei) | 37 |
| obsolet | Teil entfernt | 3 |
| Schutz | portiert (auf Engine-Brett, Vertrag v2, Fixture) | 24 |
| Schutz | Teil entfernt, Rest gedeckt | 1 |
| Schutz | entfernt, **Schutz teils offen** (`patch_f_progression`, s. §7) | 11 |
| veraltete Annahme | portiert | 5 |
| Regression | im Produkt behoben | 3 |
| neu | gezielte Tests | 1 Datei |
| Wiederholungsprüfung (§6.2) | offen | 11 Zeilen (15 Tests) |

### 6.2 Die 15 Abweichungen der Wiederholungsprüfung

- **Referenz-Rebase, 8 Tests:** `area_k_chain` K1-07, `fold_integrity` A2, `location264` User16/17, `naturtest_chains` K13-R, `replay.test` (Korpusreferenz) und `nutzertest_young_title` YEAR-01. Sie spielen aufgezeichnete Modell-Bretter nach oder vergleichen mit der Referenz .282, in der der Brettaufruf steckt. Für A2 gilt: Der eigentliche Schutz hält. Geladener Zustand und ungestörter Lauf ergeben dieselbe Ausgabe; nur der Vergleich mit der alten Referenz weicht ab.
- **Entfernte Funktionen, 3 Tests:** `naturtest_hunt` importiert `huntGround`, `user18_266` importiert `parseInitialBoard`, `mechnt_hunt` MECH-01 liest den Zählregeltext alter Verträge.
- **Veraltete Annahme, 5 Tests in `movement_chain`** (A5 ×2, E4a ×3): Sie zählen 23 Orte, jetzt sind es 28, weil das Engine-Brett fünf Orte bucht; ihre Aufrufliste enthält noch `board`. Die Bewegungsregeln selbst sind nicht betroffen. Portierung: Orte ohne `by: 'guild'` zählen und `board` aus der Liste nehmen. Das ist offen; der Nutzer hat für alte Tests keinen Portierungsaufwand verlangt.
- **Folge:** Bei der Produktübernahme ist eine neue Wiederholungsreferenz aufzunehmen (`replay:check`, `accepted.json`).

## 7 · Im Produkt behobene Fehler

1. `npcgen.js`: `temperament: undefined` bei Körperbauten ohne Temperament (Schleim, Skelett, Ghul, Goblin-Schamane) ließ Speichern und Laden abweichen.
2. HUD und Zielzeile: Mit den v2-Jagden fehlte die READY-Markierung. Jetzt steht sie für jeden v2-Vertrag mit erfülltem Ziel. Gefunden durch `user30_ap5` B1.
3. `board.read` nach unbestätigter Ankunft: Der Umbau meldete ein leeres Brett, obwohl für den Tag noch keines aushing. Jetzt kommt UNCONFIRMED ohne Leerbehauptung. Gefunden durch GPT-287-01.
4. Der Titel der Familie `composite` hieß „The The Low Press courier“; der doppelte Artikel ist entfernt.
5. Die Ankerbedingungen hingen von der Reihenfolge der Teile ab; jetzt sind sie unabhängig davon.

## 8 · Grenzen und Offenes

- **Teils offene Schutzprüfungen aus `patch_f_progression`:**
  - Was Populationsmechanik betrifft, ist überwiegend durch `mech_hunt` und `quest_families` gedeckt: lokale Population, feste Stufen nach einem Levelaufstieg, Habitat bei unbestätigter Ankunft, kanonische ID gemeldeter Kreaturen.
  - Offen sind die Habitatzuordnung entfernter Wildtiere und die Kontextausgabe der Population an den Erzähler vor der Begegnung.
- **E1** Kopf der Ebene nie gezogen (§4).
- **Altpfade** in `guild.js` (§4).
- **Bergung pausiert.** Das ist ein Kanon (N9-04). Die Engine kann sie jetzt ohne erfundene Sachen anbieten; zum Einschalten genügt das Gewicht.
- **Zeitfenster:** Das Urteil fällt am Ende einer Antwort. Eine Frist ist also bis zu einen Zug großzügig (11 §4).
- **Ränge ab Veteran** finden in Reichweite von Alderwatch keine Ziele. Das ist eine Frage der Weltdaten und Reichweiten, nicht der Architektur.
- **Neue Familien** brauchen Weltfähigkeiten W1–W5 (11 §8); der Kern ist dafür bereit.

## 9 · Commits auf `experiment/quest-architecture`

| Commit | Inhalt |
|---|---|
| `674e53d4` | Engine-Brett mit registrierten Questfamilien statt Brettgenerator |
| `ca3f7254` | Regressionen behoben (READY-Markierung, ungepostetes Brett), Vertrag-v2- und Ankertests portiert |
| `f413061b` | restliche historische Tests eingeordnet; Schutzprüfungen portiert, Obsoletes entfernt; Familienprüfung im Brett, Messwerkzeug |
| `39f3eaad` | Bausteinregistrierung: jeder Baustein einmal definiert |
| `9c53e7b8` | Zeitfenster je Auftragsziel im Kern |
| `11075d98` | ein Baustein mehrfach im Vertrag; Gefährten am Einrastereignis |
