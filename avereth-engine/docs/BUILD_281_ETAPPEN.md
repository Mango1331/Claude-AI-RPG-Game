# Build .281 – Etappenprotokoll

Auftrag: [`recherche/AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md) (main `84748956`).
Ausgangsbasis: `502b4c76` (4.3.0-c.6.6.280), Branch `experiment/211-openrouter-helper-single-runner`.
Zielbuild: 4.3.0-c.6.6.281 (Version und Vertragsrevision erst in Etappe 14).

**Zwischenpushes sind Sicherungen, keine installierbare Freigabe.** Bei Wiederaufnahme nach Sitzungswechsel: erste offene Etappe aus der Statustabelle und der Commitkette (`.281 Etappe N: …`) bestimmen, vom letzten verifizierten Etappencommit fortsetzen, nicht auf `502b4c76` zurücksetzen.

## Status

| Etappe | Inhalt | Status | Commit |
|---|---|---|---|
| 0 | Übernahme, Befundmatrix, F-M0 (offline, Teil) | abgeschlossen | `5f31ed8f` |
| 1 | Integritätsbasis F0, F4a, T6 | abgeschlossen | `6a0d62f4` |
| 2 | Reise: eine autoritative Etappe | abgeschlossen | `508e6a3d` |
| 3 | Dungeon-Lebenszyklus, Räumungsaufträge | abgeschlossen | `8ac9d9df` |
| 4 | Evidenz, Party, Kampfauswahl | abgeschlossen | `a98e8fcc` |
| 5 | Handel, Besitz, Benutzen | abgeschlossen | `ddd544fd` |
| 6 | Ausrüstungsprofil, E1 | abgeschlossen | `a0982660` |
| 7 | Lernen, Attributverteilung | abgeschlossen | `e2de7f9d` |
| 8 | F5a Kontextarchitektur | abgeschlossen | `65286c80` |
| 9 | F5b Auflösung, gestufte Verzeichnisse | abgeschlossen | `091d9cf9` |
| GR1 | Gegenreview 1 | abgeschlossen | `3fc13988` |
| 10 | B Paket 2, Hinweisplatz | abgeschlossen | `1f8f09d6` |
| 11 | C-1, C-2, C-3 (3.1–3.3) | abgeschlossen | `5cfdca91` |
| 12 | Ankerkern G-M0, D1a, I-P0 | abgeschlossen | `87016676` |
| 13 | Siedlungseigenart G-K2/I-P3 | abgeschlossen | `fdb3ae4c` |
| GR2 | Gegenreview 2 | abgeschlossen | `eb7bf81a` |
| 14 | Abschluss | abgeschlossen | dieser Commit |

## Vertragsversionen (je höchstens einmal anheben)

| Vertrag | Ausgang | aktuell | angehoben in |
|---|---|---|---|
| Extractor | extract-5.30 | extract-5.31 | Etappe 9 (gestufte Verzeichnisse, GEAR MARKET kompakt) |
| Delta | delta-1.19 | delta-1.20 | Etappe 5 (object.new.qty min 1) |
| Kommandos | cmd-1.9 | cmd-1.10 | Etappe 4 (activity.watch/shelter); Notiz erweitert Etappe 5 (offer.accept lines) |
| Brett | board-5.5 | board-5.6 | Etappe 12 (variabler Platz mit Ersatzjagd; I-P0-Beispieltexte unter derselben Version) |
| Planner | plan-c0.2 | plan-c0.3 | Etappe 4 (Beispiele watch/shelter) |
| Narrator (inhaltlich genau einmal, Etappe 11) | Revision .280 | Inhalt geändert (ein Absatz NPC CONTINUITY, v4); Revisionszeile 4.3.0-c.6.6.281 | 11 (Inhalt), 14 (Revisionszeile) |

## Schalter (Standard an)

| Schalter | Etappe | Standard | Wirkung |
|---|---|---|---|
| Kontextplan v2 (`contextPlan`) | 8 | an | F5a-Packverfahren (Register, Pflichtfelder, Regelkontingent `rulesBudget` 800, flexibles Budget `contextBudget` 2.400); aus = Packverfahren .280 (Budget 1.400) ohne Verlust mechanisch notwendiger Angaben |
| Verzeichniskappen (`catalogCaps`) | 9 | an | gestufte P/X-Verzeichnisse (PLACES 24, ANCESTRY 24, OBJECTS 16, QUESTS 6, PRESENT 12; GEAR MARKET voll nur bei Handel); aus = Verzeichnisse .280 (bytegleich geprüft) |
| Hinweisplatz (`hintSlot`) | 10 | an | gemeinsamer Hinweisplatz (B-Quellen, ab Etappe 11 C-Quellen) und Motivzeile; aus = keine optionalen Anlasszeilen, keine Hinweiswahl; PULSE-Fenster, Wurf, Art, PULSE-Zeile, Anwesenheit und Buchungen unverändert |
| Variabler Brettplatz (`boardVariable`) | 12 | an | neue Gildenbretter im Profil count_hunt_clear_v (board-5.6: variabler Platz, Ersatzjagd aus derselben Antwort); aus = Zählprofil count_hunt_clear wie .280 mit I-P0-Beispieltexten; wirkt nur auf die Erzeugung neuer Angebote, veröffentlichte/angenommene Verträge laufen über dieselben Handler weiter |

## Reviewtore

| Tor | Status |
|---|---|
| Gegenreview 1 (nach Etappe 9) | abgearbeitet: 3 lesende Reviewer, 15 Befunde, alle bestätigt und korrigiert (`3fc13988`) |
| Gegenreview 2 (nach Etappe 13) | abgearbeitet: 3 lesende Reviewer, 20 Befunde (19 eigenständig; Nr. 2 = Nr. 18). 17 bestätigt und behoben, Nr. 16 teilweise bestätigt (gebauter Teil behoben, Rest Entscheidungsbedarf), Nr. 17 bestätigt, als Grenze dokumentiert (`eb7bf81a`) |

---

## Etappe 0 – Übernahme, Reproduktion, Basismessung (keine Produktänderung)

**Versionen im Produkt bestätigt (`502b4c76`):** `ENGINE_VERSION` 4.3.0-c.6.6.280 (`src/util.js:6`), Narrator-Revisionszeile .280 (`src/util.js:9`), `extract-5.30` (`src/v4/extract.js:40`), `delta-1.19` (`content/deltas.json:2`), `cmd-1.9` (`content/commands.json:2`), `board-5.5` (`src/v4/guild.js:23`), `plan-c0.2` (`src/v4/planner.js:45`); Manifest und `package.json` 4.3.0-c.6.6.280. Remote-HEAD des Entwicklungsbranches bei Übernahme `502b4c76`.

**Befund-/Ursachenmatrix.** Drei lesende Analysen am festen Stand `502b4c76` (vorhandene Probenausgaben wiederverwendet, nur wenige Kurzproben für ungeklärte Grundlagen). Vollständige Zeilen mit Datei:Zeile, Beleg, Ursache und Umsetzungshinweisen:
[`build281/e0_matrix_gpt280_fable279.json`](build281/e0_matrix_gpt280_fable279.json) ·
[`build281/e0_matrix_dungeonreview.json`](build281/e0_matrix_dungeonreview.json) ·
[`build281/e0_matrix_wirtschaftsreview.json`](build281/e0_matrix_wirtschaftsreview.json).

| Quelle | Befund | Etappe | Status am Ausgangsstand | Ursache (Schlüssel) |
|---|---|---|---|---|
| GPT-Diffreview .280 | GPT-280-01 | 2 | statisch belegt | REISE_ETAPPE |
| | GPT-280-02 | 2 | bestätigt (Kurzprobe) | REISE_HALTBESTAETIGUNG |
| | GPT-280-03 | 4 | bestätigt (Kurzprobe) | NAMEN_EMPFAENGER |
| | GPT-280-04 | 4 | bestätigt (Kurzprobe) | EVIDENZ_SAID_INHALT |
| | GPT-280-05 | 4 | statisch belegt | KAMPF_BANDBINDUNG |
| | GPT-280-06 | 4 | statisch belegt | TAKTIK_FUEHRUNG_JE_BEGLEITER |
| | GPT-280-07 | 4 | bestätigt (Kurzprobe) | ANTEIL_EINORDNUNG |
| Fable .279 | V1 Wache/Unterstand (p8_words) | 4 | bestätigt (vorhandene Probe, rot am Ausgangsstand) | PROSA_WORTMUSTER_PAUSE |
| | W1 | 4 | statisch belegt | SPRECHER_ZWEIFACH |
| | W3 | 4 | statisch belegt | ANTEIL_EINORDNUNG |
| | W7 | 2 | statisch belegt | REISE_ETAPPE |
| | V6, W14 | 8 | statisch belegt | KONTEXT_PERSONENAUSWAHL |
| | F12 | 11 | bestätigt (vorhandene Probe) | TREFFPUNKT_WORTLISTE |
| | FV3, U2–U6, W13 | zurückgestellt | – | – |
| Dungeonreview | B1, V5 | 3 | bestätigt (Kurzprobe) | roster |
| | B2, R8 | 3 | bestätigt (Kurzprobe) / statisch | reset_ablauf |
| | B3, V2 | 3 | statisch belegt | wegreihenfolge |
| | B4 | 3 | bestätigt (Kurzprobe, >24 Clears) | gutschrift_log |
| | B5 | 3 | statisch belegt | etageninstanz |
| | B6, V4 | 3 | bestätigt (vorhandene Probe) / statisch | angebot_wege |
| | R7 | 3 | statisch belegt | party_trennung |
| | R1, R2, R5, V3 | 12 | statisch belegt | brett_wissen, status_uebergang, reset_objekte, textfelder |
| | R3 | 6 (W3-a) | statisch belegt | brett_kalibrierung |
| | GPT-DQ-07 | 8/9 | statisch belegt | kontext_pflicht |
| | R4, R6, R9, V1 | Beobachtung | – | – |
| Wirtschaftsreview | B1, B13, B15, S2 | 5 | bestätigt (Probe/Kurzprobe), S2 statisch | TAKE_USE_BINDUNG |
| | B2, S5 | 5 | bestätigt (Kurzprobe), S5 statisch | MUENZLESER_MEHRFACH |
| | B3, B4, B5, B16, S4, U6 (Geschenkteil) | 5 | bestätigt (Probe), S4 statisch | ANGEBOT_ALS_EINHEIT |
| | B6, B8 | 5 | bestätigt (vorhandene Probe) | ZWEI_GEGENSTANDSMODELLE |
| | U1, U2, U3 (nur gleicher Pfad), S1, S6 | 5 | bestätigt (Probe), S6 statisch | WORTMUSTER_STATT_FELD |
| | U4 | 5 | bestätigt (vorhandene Probe) | PREISGRENZE_EVIDENZ |
| | I2 | 5 | bestätigt (vorhandene Probe) | BEGLEITERBOERSE |
| | B7, I1 (nur protokollieren), I3, I5, S3 | 6 | bestätigt (Probe), S3 statisch | PROFILPFAD_VERSTREUT |
| | B9, B10, B11, S8 | 7 | bestätigt (Probe/Kurzprobe), S8 statisch | LERNPFAD_FORM_UND_BINDUNG |
| | B12 | 7 | bestätigt (vorhandene Probe) | ASSIGN_OHNE_KAMPFGRENZE |
| | T6 | 1 | statisch belegt (Revisionsprobe in Etappe 1) | FOLD_ABSOLUTWERT |
| | U5 | 9 | bestätigt (vorhandene Probe) | OBJEKTIDENTITAET_STAPEL |
| | U7 | bleibt (ENT-368) | – | – |
| | B14, I4, I6, S7, T5, T7, T8 | zurückgestellt/Beobachtung | – | – |

Kurzproben der Analysen (nicht ins Produkt übernommen): Dungeon `p_flucht_reset` (Überlebende/Reset), `p_flucht_ref_hilfe`, `p_gutschrift_24` (Gutschrift nach mehr als 24 späteren Clears); GPT-280-02/-03/-04/-07 je eine Kurzprobe. Statisch belegte Zeilen sind keine ausgeführte Reproduktion.

**Kontext-Basismessung F-M0 (Offline-Teil, auf Nutzeranweisung begrenzt).** Die synthetischen Langläufe wurden nach Nutzeranweisung vom 01.12.2026 abgebrochen; es werden keine weiteren Langläufe, Messwerkzeuge oder Testinfrastrukturen erstellt. Verwendet werden die vorhandenen Messungen aus Fachplan F (Basis .279, `recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/rohdaten/basis279/`) und die bis zum Abbruch fertigen Teilmessungen am Ausgangsstand ([`build281/e0_fm0_rohdaten/`](build281/e0_fm0_rohdaten/), Aufrufe in `F_M0_aufrufe.sh`):

| Messung | Ergebnis | Datei |
|---|---|---|
| Erzählerblock .279 gegen .280, Budget 1.400, 1.070 Züge (`tools/context_measure.mjs`) | identisch: Mittel 1.567 Tokens, Δ 0 in allen Klassen (Kampf, Gespräch, Begleiter, sonstige); gleiche Entfälle (lore 828, relevant 830, settlement 201, present 186, dungeon 125, goals 111 …) | `context_measure_279f_280_summary.json` |
| Abschnittsbelegung mit großem Budget, je 30 Züge aus vier 1.000er-Läufen (`f5_bigbudget`) | `relevant` ~1.280, `lore` 345–424, `present` 152–474, `party` 108–165, `npc_continuity` 122–169 Tokens; `private_recall` nie belegt | `f5_bigbudget_1000_280.txt` |
| feste Texte (`f5_content_sizes`) | Erzähler-Gearmarkt ~786, Katalog GEAR MARKET ~423, Situationsregeln 37–63 Tokens | `f5_content_sizes_280.txt` |
| Rollen statisch .277/.279/.280, Kataloge, Kurznamen, nicht gelistete Personen, GO-Ziele (1.000er-Läufe) | siehe Dateien | `rollen_statisch_*.json`, `katalog_*.json`, `personen_kurzname_*.json`, `nicht_gelistet_*.json`, `go_ziele_280.json` |

**Nicht gemessen (dokumentiert, kein Hindernis):** 5.000er-Wachstum und Personenkontinuitäts-Rechenzeit bei 5.000 Nachrichten am Ausgangsstand (Abbruch); dafür gelten die .279-Werte aus Fachplan F (`basis279/`, `tier5000.json`, `proben/`), da die Kontextpfade .279→.280 nachweislich unverändert sind (Zeile 1). Host-, World-Info- und natürliche Messungen sind nicht Teil dieses Auftrags.

**Neue Tests:** keine (keine Produktänderung). **Entscheidungsbedarf:** keiner neu.

---

## Etappe 1 – Integritätsbasis F0, F4a, T6

**Umfang.** F0-Bestandskorrekturen (1)–(4), T6 (ENT-367) und F4a Prüfstufen 1 und 2 (Fachplan F §7, §10.3; ENT-269/328/340/341). Keine Vertragsversion angehoben, kein Schalter, Narratorvertrag unverändert, keine Balanceänderung, keine Save-Migration. Speicherform, Speichervorgänge und Revisionsdienst sind unverändert.

**F0 (Teil A).**
- (1) Verschachtelte Nullfelder im Extractor-Parser: Weglassen ist jetzt gleich explizitem null. Pflichtfelder bleiben Fehler.
- (2) Eine doppelte Vertragsanlage `quest.created` wird nicht still überschrieben: Audit-Zeile am Vertrag, der Prüfer und der Logschlüssel lehnen sie ab, kein Fold-Stopp (ENT-340, begründete Abweichung von „Reducer wirft“).
- (3) `branch_register` wird jetzt ausgegeben.
- (4) `randomId` mit Fallback; ohne Web Locks erscheint ein ehrlicher Hinweis (ENT-330).

**T6 (Teil A).** `coin.changed` und `xp.changed` werden im Fold gegen Vorwert plus Änderung geprüft (`host.js absoluteMismatch`). Ein gelöschter früherer Kauf sperrt den Fold vor dem nächsten Commit; `value` wird nie durch `delta` ersetzt.

**F4a Stufe 1.**
- Linearer Prüfer `checkRecord`/`checkChat` in `tools/replay/mechanical_invariants.mjs` nach „prüfen, dann anwenden“, ohne Klon je Record.
- Logscan `createLogScan`/`scanChat` mit Schlüsseltabelle `LOG_KEYS` in `src/validate.js`: quest.created, Gildenauszahlung, Quest-XP, gift.id, Encounter-Ende, Beute je Entität, Identitäten, Karrierequelle; dazu L1 und party.claim bezahlt ≤ Anspruch.
- S8: Spielertext gleich input_hash.
- `validateState`-Regionen `STATE_REGIONS` (S1, S2, Inventarspiegel `obj.`, S3-Identität, S4, Anspruch, S6, S7), erweiterbar für Roster, Ablauf, Gutschrift und Anker. `stateHints` meldet S3-Trennungen und Karriere-Wiederholungen nur als Hinweis.
- Ergebnis: 44 Chats (Replay-Korpus, moderner Korpus, User22) mit 3.835 Records und 2.082 Spielergrenzen ohne Verstoß in 1,1 s; der lineare Zustand ist gleich dem Produkt-Fold. `mechanical262` läuft linear in 0,22 s statt 2,35 s.
- Präzisiert: Auf der Kampflinie stehen auch Anwesende (`startLine`), deshalb wird nur die Existenz geprüft. Band gleich Projektion ist keine Invariante. Inventarspiegel nur für `obj.`-Schlüssel.

**Echter Fehler, gefunden von S1.** `guild.js habitatPlace` verglich `normText`: „the X“ ergab einen zweiten Jagdort neben „X“ (Fixture batch26). Fix: `placeLabel` des Ortsbuchs (E1-B). Korpusprobe über 117 Chats: nur batch26 betroffen. modern-Replay bytegleich zu base280.

**career.recorded.** Zählt weiter einmal je source, notiert eine Wiederholung aber in `career.repeated` (sichtbar in Hinweisen und #audit); der Prüfer lehnt sie ab.

**#audit (F-P10 A).** Zeigt validateState, Hinweise und Logscan, nur auf Befehl und lazy, reine Anzeige.

**F4a Stufe 2.**
- Alle Doppelbuchungsklassen werden erkannt, inklusive Geschenk nach 7 Gutschriften, Record-Kopie ohne Würfel und Edit ohne Handler.
- M4′, M3′ und M5 über die echten Handler: gesperrt oder ganz und gültig; Wiederherstellung und Rückswipe bytegleich; Regenerate ohne Modellaufruf.
- M6 auf User22: Am Ausgangsstand ließen 4 von 61 Löschpunkten einen ganzen Fold auf kaputtem Zustand zurück. Behoben nach T6-Prinzip: `encounter.updated` verlangt den laufenden Kampf, `stat.assigned` verlangt genug freie Punkte; 0 Treffer auf 117 gültigen Chats.
- Offen und benannt (`OPEN_M6`): Abweichung des Kampfschnappschusses vom Bogen (M37). Das ist nur ein Zustandsbefund; eine Sperre darauf wurde erprobt und verworfen, weil sie einen gültigen Mechaniktest sperrte. Gehört zu F1/F12-3.

**Rot/Grün.**
- `tests/v4/r281_f0.test.js`, `tests/v4/r281_integrity.test.js` (Teil A): rot an 502b4c76, jetzt grün.
- `tests/v4/r281_invariants.test.js` (6 Tests): an 502b4c76 alle rot, bei Stufe 1 und Logscan als fehlende neue Mechanik; jetzt grün.
- `tests/v4/r281_mutations.test.js` (3 Tests): 2 rot, M4′/M3′/M5 auch am Ausgangsstand grün (Schutzgrenze); jetzt grün.
- 236 betroffene Testdateien: 2.647/2.647 grün.
- Angepasst mit Begründung: `fix153_gear_identity` (genau zwei historische S1-Paare), `patch9d` (`career.repeated`), `mechanical262` (`checkRecord`).
- Mehrzeit in npm test ca. +1,8 s.

**Offen (kein Entscheidungsbedarf).**
- M6 allgemein, gehört zu F1/F12-3: Kurzprobe auf 8 Chats ergab 35 von 861 Löschpunkten ganz aber ungültig (HP/MP über Maximum, gelöschtes Ziel, S4, Fakten oder Objekte gelöschter Personen, Schnappschuss).
- S6: Band gleich Linie nicht untersucht.
- Historische S1-Doppelorte erscheinen in der Statuszeile (nur Anzeige).
- T6-Grenze `guild.promoted`.
- `replay:check` und die volle Suite laufen in Etappe 14.

---

## Etappe 2 – Reise: eine autoritative Etappe

**Umfang.**
- Behoben: GPT-280-01, GPT-280-02, Fable .279 V4/W7, nach ENT-311/313 und Kanon §2 (Ankunft/Reise „Seit .280“, „Halt oder Unterwegs-Ereignis“).
- Nicht gebaut: zweiter Reisehandler, zusätzliches PULSE-Fenster, Zusatzzug, neue Wortliste.
- Unverändert: Vertragsversionen, Narratorvertrag, Balance, Speicherform, Speichervorgänge, Revisionsdienst. Kein Schalter, keine Save-Migration.

**Etappenwert (`src/v4/world.js` `leg`).** Wird je Antwort einmal gebildet und enthält:
- das GO: den gehaltenen Schritt, sonst den ersten Schritt im Land;
- den Start (wo der Schritt davor endete), das Ziel und den Straßennamen;
- das `with` des eigenen Schritts;
- das Fenster (Reichsstraße; Halt oder Unterwegs-Ereignis);
- `pending` und `booked` je Art.

Ihn lesen:
- Gruppe am Punkt: `companions(…, [leg.go])`;
- die gemeinsame Buchung `bookLegPoint(kind)` (W7, ersetzt bookRoadStop, bookPassingPoint und roadParty);
- Durchgangsevidenz (Ziel der Etappe);
- Ankunftsprüfung und Korrekturziel;
- Solo-Filter: `arrive(…, route)`;
- F2-Ziel und Suchziel bei Ankunft auf der Reichsstraße;
- `pulse.outcome`.

Außerhalb des Altpfads (ohne C/Ruleset 2) gibt es kein `auth.gos.at(-1)` mehr.

Die ausstehende Markierung fällt erst am Start der Etappe:
- Steht ein Schritt vor dem bestätigten lokalen Vorschritt, bucht er nichts, und der Halt bleibt erhalten.
- Wird der Vorschritt nie bestätigt, bewegt sich niemand.
- Ein Kampf verwirft die Markierung wie bisher.

Der Wert ist für Etappe 3 erweiterbar (weitere Art in `bookLegPoint`). Die Dungeon-Wegreihenfolge ist nicht gebaut.

**Haltbestätigung (GPT-280-02).** Ok gilt nur für die Fensterstraße oder den gebuchten Punkt, per ID oder über genau die Referenz, die ihn erzeugte (`stopAlias`). Der Kurzschluss `stopBooked !== roadWindow` ist entfernt. Folgen:
- Zielankunft hinter einem benannten Halt: `road_halt` mit Korrektur.
- lokaler Folgeschritt: `scene_context`.
- Der Halt wird genau einmal gebucht.

**Mitreise (ENT-313, `src/v4/commands.js` `stepCompany`).**
- Eine Regel für jeden Schritt: GO, Rückweg (`back`), `journey.continue` (beide Pfade) und Gang zum Dungeontor tragen `followers` und `solo`.
- `companionOf` nimmt bei ausdrücklichem Alleingehen keine Folgenden mehr auf. Der Schutzbefohlene der Reise geht weiter mit (Bestand).
- Bei der eigenen Ankunft der Etappe an einem erst benannten Ort findet `arrive` die Etappe über ihren gemeldeten Endpunkt.
- Alleingehen nutzt weiter die bestehende Zitatprüfung `travelsAlone` (.280), kein neues Muster.

**Befunde.**
- **GPT-280-01:** per Kurzprobe am Ausgangsstand bestätigt, behoben. Fehler waren:
  - Halt verloren, wenn die Unterwegsmeldung vor der Ankunft des lokalen Vorschritts steht;
  - Schritt am Etappenziel als Unterwegs-Punkt gebucht, weil das letzte GO ein anderes Ziel hat;
  - Gruppe, Alleingehen und Straßenname kamen vom letzten GO;
  - Alleingehen am Halt oder Unterwegs-Punkt nicht gefiltert, auch bei fehlerhaftem `with`.
- **Schutzprüfung GPT-280-01/ENT-313:** per Kurzprobe bestätigt, behoben. Fehler waren:
  - „allein weiter“ nahm Folgende mit;
  - Rückweg, Torgang und Ankunft an einem neu benannten Ort ließen Folgende zurück.
- **GPT-280-02:** bestätigt, behoben.
- **W7:** behoben. V4 ist als ein Wert umgesetzt, ohne Umbau von world.js.

**Reise-Invariante (`src/validate.js` createLogScan).** Je Nachricht gilt:
- höchstens ein `pulse.outcome`;
- nie Halt und Unterwegs-Punkt zugleich;
- höchstens ein von der Engine gebuchter Punkt auf dem Weg.

Der Korpus aus Etappe 1 (44 Chats) läuft ohne Verstoß.

**Rot/Grün.**
- `tests/v4/r281_travel_leg.test.js` (7 Tests): an 502b4c76 6 rot, 1 grün (Schutz: Wiederholung per Alias, ID oder Straße). Jetzt 7/7 grün.
- Die Teilfälle der Tests 4–6 sind einzeln per Kurzprobe am Ausgangsstand rot belegt.
- Betroffene bestehende Tests (Reise, PULSE, Halt, Party; per grep): 146 Dateien, 1.751/1.751 grün.
- `tests/replay/*`: 88/88 grün.
- `replay:check`: 0 nicht akzeptiert.
- modern-Replay (298 Fälle): Ausgabe- und Welthash identisch zu base280.
- Kein bestehender Test angepasst.

**Neue Tests:** `tests/v4/r281_travel_leg.test.js`.
**Schalter:** keiner.
**Vertragsversionen:** unverändert.
**Entscheidungsbedarf:** keiner.

**Offen.**
- PULSE hält nicht fest, welcher Schritt das Fenster bekam. Ein GO zu einem noch unbenannten Ort vor einer bekannten Überlandetappe derselben Nachricht würde als `leg` gewählt. Nur statisch gefunden; die Behebung bräuchte ein Outcome-Feld.
- Die Escort-/Delivery-Bereitschaft liest denselben `travel`-Eintrag. Nur statisch geprüft.
- Die Torzählung (`entryGroup`) zählt Folgende auch bei Alleingehen (Bestand).
- Etappe 3: Wegreihenfolge, `go.stop`, `ctx.halt` und `viaStop` auf `leg`.

---

## Etappe 3 – Dungeon-Lebenszyklus und stabile Räumungsaufträge

**Umfang.** Teile A–C nach Auftrag A Etappe 3 (Dungeonreview §2–§7; ENT-344–350; Kanon §6, §7, D9, R2-04).
- A: Etageninstanz (B5, R8), Überlebende (B1, V5), Reset-Ablauf (B2, R8).
- B: Wegreihenfolge (B3, V2), Return Stone (R7), Torzählung beim Alleingehen (offen aus Etappe 2).
- C: Gutschrift (B4), Räumungsaufträge und Angebotswege (B6, V4), Partyarbeit auf der Instanz.

Unverändert: Resetdauer, Kampf, XP, Balance, Inhalte, Vertragsversionen, Narratorvertrag, Speicherform, Speichervorgänge, Revisionsdienst. Nicht gebaut: zyklusgebundene Sonderverträge. Kein Schalter, keine Save-Migration, keine Wortliste, kein Zusatzzug.

**Etageninstanz (ENT-348).**
- `run.floors[n].instance` „l<n>c<cycle>“ samt `cycle`, festgelegt durch das bringende Event (established/reset). Die zurückgestellte Ebene behält ihre Instanz.
- An der Instanz hängen: Stempel `entity.slot`, `dungeon.slot`/`part`/`cleared`, recordWork-Schlüssel, Sonderbelohnung, Gilden-slot-Schlüssel. `roleKey` bleibt getrennt.
- Altläufe und Altevents liest der Reducer aus dem Zyklus; nichts wird umgeschrieben.

**Überlebende (ENT-346).** `openEncountersAt`/`standsAt`: Eine offene Begegnung bleibt an ihrem tatsächlichen Ort (auch ein wandernder Minion). DUNGEON AHEAD und der Extractor-Katalog nennen ihr Roster. Annahme nach Art vor `dungeon_foe`. Keine Neuerzeugung, keine XP, kein Loot.

**Reset-Ablauf (ENT-347).**
- `expiryEvents` setzt genau einen Vermerk `entity.expired`, sonst nichts.
- Abgelaufene sind keine Gefahr, kein Roster und keine Rückkehr nach Art.
- R8: Anwesende bleiben sichtbar und laufen nach der Trennung ab. Wartende Begleiter bleiben unberührt.

**Wegreihenfolge (ENT-349).**
- `encounterOnWay` bestimmt im Pfad den ersten Abschnitt mit Begegnung: die eigene des Abschnitts (`slotOfSection`, eine Regel `sections.js slotSection`) oder eine dort stehende offene.
- Dieser Abschnitt ist ein echter Halt wie eine treffende Falle (`go.stop`, `ctx.halt` by 'encounter', `viaStop`).
- Dahinter wird keine Falle gewürfelt, nichts reserviert und kein Folgeschritt ausgeführt. Das gilt auch auf dem Rückweg.

**Return Stone (ENT-345).** Er versetzt nur Alaric. Begleiter bleiben im Raum (`entity.at`, `party.member at`, Modus unverändert) und zählen in der Belegung innen. Der Hinweis steht vorab in der Optionszeile, im Inventar und in der USES-Zeile.

**R2-04.** Beim ausdrücklichen Alleingehen (`travelsAlone`/`go.solo`) zählt das Tor nur ihn.

**Gutschrift (ENT-350, B4).**
- Wo: `dungeon.cleared` mit credit pc faltet im Reducer (`living.js creditContracts`) `quest.clear_credit {dungeon, floor, instance, cycle, turn, minute}` auf jeden zu diesem Zeitpunkt aktiven Auftrag Alarics für die Ebene.
- Reihenfolge: Es gilt die Eventreihenfolge. Eine Räumung vor der Annahme bringt nichts; die erste Gutschrift bleibt.
- Wer liest sie: `clearDone` liest nur diese Gutschrift; `x.clears` (letzte 24) ist reine Anzeige. Daraus folgen READY (`slipMarks`), `contractReady`, alle Abgabewege über `completeContract`, die quest.ready-Klärung, `vestOnLeave` und die Auszahlung.
- Revision: Eine Revision, die die Räumung entfernt, entfernt auch die Gutschrift.
- Text korrigiert: „cleared by him before he took this contract; once the level renews, his clear of it counts for this contract“.

**Räumungsaufträge (ENT-344, B6/V4).**
- `withdrawnEvents` ist entfernt (toter Altpfad).
- Fremde Gruppen räumen weiter mit eigenem Credit; `activeClearConflict` bleibt.
- Ein aktiver Auftrag bleibt über Resets aktiv; Alaric liest „cleared by another company; the contract stays his: once the level renews, …“. Ein gelistetes Angebot bleibt bis zum Tagesablauf.
- Erworbene Gutschrift bleibt bei späterer Fremdräumung.
- V4: `guild.js listingsGone(ids, why, by)` ist der eine Weg mit Grund (expired, taken_by_other, withdrawn; by board oder world) und führt das Brett nach. Genutzt in world.js `listing.gone`, im Tagesablauf (commands.js) und in `takenByOthers`; die Ereignisfolge ist bytegleich.

**Partyarbeit.** Auf der zurückgestellten Ebene gilt der Schlüssel der Instanz (…/1/1/slot). Die erneuerte Instanz wird getrennt erfasst. Bei der Abgabe gibt es eine Auszahlung und einen Anteil.

**Invarianten.**
- `validate.js STATE_REGIONS.dungeons` (A): Roster gehört zur Instanz, Ablauf ist kein Kampfende.
- `STATE_REGIONS.credits` (C):
  - Gutschrift der eigenen Ebene, Instanz l<n>c<cycle>, nie auf einem Angebot;
  - READY ⇒ Gutschrift.
- `createLogScan`:
  - Instanz einmal gezogen und einmal geräumt;
  - Ablauf nur Vermerk;
  - keine Buchung hinter `go.stop`;
  - Auftrag einmal abgeschlossen.
- Prüfer `checkEvent`: Ablaufregeln; `proof.checked dungeon_clear` nur mit Gutschrift.
- Verworfen: eine Zustandsregel „completed ⇒ Gutschrift“. Gespeicherte Zustandsfixtures älterer Builds haben keine Gutschrift, die Fold der Events schon.

**Rot/Grün** (am 502b4c76 rot, jetzt grün).
- `tests/v4/r281_dungeon_instance.test.js` (6 Tests): B1, V5, B2, R8, B5, Logprüfung.
- `tests/v4/r281_dungeon_way.test.js` (6 Tests): B3, V2, D9, R7, R2-04, Haltregel.
- `tests/v4/r281_dungeon_lifecycle.test.js` (4 Tests, ca. 2,8 s). In einer basisverträglichen Variante rot:
  - Test 1: „not_cleared — …before this contract; await …“ nach 25 späteren Clears;
  - Test 2: listed→taken_by_other by others_cleared;
  - Test 3: Schlüssel mit Kalenderzyklus 2.
  - Test 4 ist neue Mechanik.
- Angepasst mit Begründung am Test:
  - `patch8 (3)` (ENT-344): 'active' statt 'failed', mit Text. Am Ausgangsstand rot.
  - `fix157` (2 Tests, ENT-350): Gutschrift und Texte.
  - `patch_batch3` (3 Tests): Das .19x-Zustandsfixture erhält die Gutschrift wie die Fold; eine neue Räumung wird als Event gebucht.
- Gemeinsame §7-Szenarien:

| Szenario | Test |
|---|---|
| Flucht/Rückkehr | A1 |
| wandernde Minions | A2 |
| zurückgestellter und erzwungener Reset | A4, A5 (mit Swipe) |
| Hin- und Rückweg | B1, B3 |
| Falle hinter Halt | B2 |
| Return Stone | B4 |
| Partyarbeit | C3 |
| fremde Räumung vor und nach Annahme, Tageswechsel | C2 |
| mehr als 24 spätere Clears und einmalige Abgabe | C1 |
| repräsentative Revision | C1: Swipe der Siegelantwort, Prefix-Fold ohne Gutschrift |

- Betroffene Dateien per grep (195, inkl. `tests/replay`): 2297/2298 grün.
- Einziger Ausfall: `user09_10_daily` „User10 …“, seit Etappe 1 rot (Generator: habitat conflict). Nicht durch Etappe 3 verursacht.
- r281_invariants (Korpus 44 Chats): ohne Verstoß.
- `replay:check`: 6 nicht akzeptiert, dieselben b17-rogue-Records wie nach Teil A (Felder instance/cycle). Teil C fügt keine weitere Abweichung hinzu. `accepted_*.json` enthalten kein others_cleared; nicht geändert.

**Neue Tests:** `r281_dungeon_instance`, `r281_dungeon_way`, `r281_dungeon_lifecycle`. **Schalter:** keiner. **Vertragsversionen:** unverändert (extract-5.30, delta-1.19, cmd-1.9, board-5.5, plan-c0.2; Narratorvertrag unverändert). Neue oder geänderte Zeilen erzeugt die Engine zur Laufzeit.

**Entscheidungsbedarf.** R8 (klein): Darstellung anwesender Altgegner bei der erzwungenen Erneuerung. Gebaut ist nur der bestätigte Teil.

**Offen.**
- Partyarbeit vor der Annahme wird beim ersten Sync danach erfasst (Bestand, statisch). ENT-350 „seit Annahme“ ist für die Gutschrift gebaut, für die Partyarbeit nicht, weil der Auflösungszeitpunkt je Slot fehlt.
- Altspielstand mit zurückgestellter Ebene: einmaliger doppelter party_work-Eintrag, harmlos (statisch).
- Story-`quest.close` failed bleibt möglich; das ist nicht automatisch.
- `party217.mjs` ist angepasst, aber nicht ausgeführt (externer Chat fehlt).
- Fingerprints und Modern-Replay: Etappe 14.
- Return-Stone-Hinweis vorab bei Freitext: Etappe 8/9.
- Nur statisch aus A: Gang von außerhalb in einen Raum mit offener Begegnung.

**Nachtrag Orchestrator (Etappe 3, zu Etappe 1):** `tests/v4/user09_10_daily.test.js` Test 1 war seit Etappe 1 rot. Ursache ist die S1-Korrektur `guild.js habitatPlace`: Die aufgezeichnete Brettantwort des zweiten User10-Tags nennt „the old quarry track east of Ashbridge“. Das ist der Jagdort des angenommenen Vertrags vom ersten Tag. Bis .280 entstand daraus ein zweiter gleichnamiger Ort mit eigener „grey wolf“-Population und damit eine fünfte, überlappende Wolfsjagd. Jetzt ist es kanongemäß derselbe Ort (E1-B, Kanon §6 keine zweite gezählte Jagd auf dieselbe Population): Die Zeile wird mit Reparaturhinweis abgelehnt, das Brett hat die vier gültigen Angebote seines Minimums, und es gibt nur einen Quarry-Ort. Der Test wurde mit dieser Begründung angepasst und prüft jetzt zusätzlich Ablehnungsgrund und Ortseinmaligkeit; 6/6 grün. `user10_phase208.test.js` (gleiche Fixture) ist grün.

---

## Etappe 4 – Evidenz, Party, Kampfauswahl

**Umfang.** GPT-280-03 bis -07 sowie Fable .279 V1 und W3; W1 nur protokolliert. Grundlage sind Kanon §2, §5 und §8 sowie ENT-130/131, 305–310, 312, 314 und 315. Kein Schalter, keine Save-Migration, kein zusätzlicher Modellaufruf. Narratorvertrag, Balance, Speicherform, Speichervorgänge und Revisionsdienst sind unverändert.

**Bestätigt und behoben**
- **GPT-280-03 (Teil A).** Gemeinsame Empfängerfunktion `knowledge.js pcNameRecipients` für Engine (`discloseName`) und Lernpfad (`pcNameSourceCheck`). Leise ist nur das vorhandene Verb whisper mit benanntem Empfänger. Bei Schrift prüft sie Verneinung und Leser.
- **GPT-280-04 (Teil A).** `spokeBeforeLeaving`: Ein wörtliches said verlangt dieselbe Polarität. Das wirkt nur bei Autoritätskonflikten.
- **GPT-280-05 (Teil B).** `expected_band` auch beim Einzelangriff, geprüft in `combat.js singlePcAction` vor jeder Buchung. Neues Entwurfsmodell `ui/model/area_aim.js`: kein stiller Zielersatz, Etikett „Ziel“ bzw. „Band“.
- **GPT-280-06 (Teil B).** Führung je Option (`tactic_ask.js`). Der Entwurf bindet nur nach gebuchter Anweisung derselben Request-ID und Revision neu (`leadBooked`, `party_actions.js tacticRequest`).
- **GPT-280-07 und W3 (Teil C).** Eine Einordnung `party.js shareOf(text)` → {odd, equal, half} für alle Aufrufer: Angebot und Annahme, `termsFrom`, `unchangedAnswer`, `invitationShare` (party_actions), `ordinaryEqualSplit` und `hasPartyTerms` (runtime). Sie prüft alle Treffer. Wettquote, Chance oder Wette nehmen nur den benachbarten Treffer aus. Der Anteilsbezug zählt außerhalb der Anteilswörter. „50:50“ gilt als fifty-fifty. Am Ausgangsstand belegt: stille Gleichteilung bei „I'm 100 percent with you and want it sixty-forty, so team up“, eine offene Abrede ohne Bedingung bei „The odds are good so I offer you 60% …“, Gespräch statt Einladung bei „60:40? No. 50:50 and we team up“.
- **V1 (Teil C).** Typisierte Felder `activity.watch` (boolean|null) und `activity.shelter` (OBJECTS-ID|null). `pulse.js shelterOf` prüft Schutzgegenstand, qty>0 und Halter in der folgenden Gruppe. `watchersOf` zählt Alaric nur bei eigenem wait mit watch:true; Begleiter mit Taktik Wache und gewährtes Quartier gelten wie bisher. WATCHING, PUTS_UP, NOT_USED und das tote pcWatches sind entfernt. Ohne Feld gibt es weder Wache noch Zeltschutz. Folgekorrektur: HUD-Auswahl study/train ignoriert beide Felder (`action_input.js`), sonst „Unbekannte Felder“.

**Nur protokolliert.** W1: `party.js evidenceOf` liegt nicht auf dem Pfad von 03/04.

**Rot/Grün.**
- `tests/v4/r281_evidence.test.js` (3 Tests), `tests/v4/r281_combat_choice.test.js` (5 Tests) und `tests/v4/r281_share_watch.test.js` (5 Tests): jeweils an 502b4c76 rot, jetzt grün.
- `b278_camp.test.js` ist mit Begründung auf die Felder umgestellt; alle Schutzfälle bleiben erhalten, der Fall ohne Feld ist ergänzt.
- Schutz grün: r280_party, r277_party_share, k279_party, k279_gpt279, b278_camp, pulse_b/c, r280_travel, Planner- und Vokabulartests, ui e6/e8/ui1. Abschlusslauf 35 Dateien, 441/441 grün.

**Neue Tests.** `r281_evidence`, `r281_combat_choice`, `r281_share_watch`.

**Schalter.** Keiner.

**Vertragsversionen.**
- Angehoben: **cmd-1.9 → cmd-1.10** (activity watch/shelter, Versionsnotiz in `content/commands.json`) und **plan-c0.2 → plan-c0.3** (Regel 8b mit Beispielen).
- Unverändert: extract-5.30, delta-1.19, board-5.5, interp-4.6, Narratorvertrag, ENGINE_VERSION, Manifest, package.json.
- Versionsprüfungen in planner_c, fix144_finance, patch9c_completion und `tools/st_live/run_c.mjs` sind nachgezogen.

**Entscheidungsbedarf (klein).**
- Weitere leise Sprechformen: nur über ein typisiertes Feld.
- Schrift bei genau einer weiteren Person: wie bisher als Leser behandelt.
- Feldform V1: nur protokolliert.

**Offen.**
- Die breiteren Annahmeschranken in `unchangedAnswer` bleiben bewusst.
- Chancenbindung: Randfall „likely go fifty-fifty“ ist jetzt kein Anteil; die Folge ist konservativ.
- Der Validator lehnt watch auf sleep/rest nicht ab; die Engine ignoriert es.
- Ältere Planner-Antworten ohne Felder ergeben bei Edit oder Regenerate weder Wache noch Zeltschutz.
- Eval-Korpus unverändert, keine Live-Bewertung.
- Composer ohne DOM-Test, Hostprobe mit zwei Begleitern ausstehend.
- Modern-Replay in Etappe 14. Keine neue Invariante.

---

## Etappe 5 – Handel, Besitz, Benutzen

**Umfang.** Teile A–C nach Auftrag A Etappe 5 (Wirtschaftsreview §3, §4, §8; ENT-354, 355, 358–363, 365, 368, 316; Kanon §2 Handel und Zustimmung).
- A: Benutzen, Munition, Leichen (B1, B15, S2, B13, B6, B8).
- B: Münzleser und Zahlungsevidenz (B2, S5, U1, U2, S6, S1).
- C: Angebotszeilen und Buchungsgrenze (B3, B4, B5, B16, S4, U4, U6 Geschenkteil) sowie Begleiterhandel (I2).

Nicht gebaut: Engine-Shop, Preisdeckel, neue Währungseinheit, Angebotsablauf, Zusammenführen von Stapeln, Preise und Sortimente, Lockerung von U7, autonomes Einkaufen. Kein Schalter, keine Save-Migration, kein Zusatzzug, keine neue Wortliste. Speicherform, Speichervorgänge und Revisionsdienst sind unverändert; neu sind nur die additiven Zustandsfelder `settled` und `sold`.

**Teil A.**
- `commands.js useItem` ist der eine Rumpf für den direkten und den bedingten Spieler-USE. Er ist an den TAKE-Schritt gebunden (`k.take`, `taken`, genau ein Objekt) und an dessen Menge (`auth.takeQty`).
- `object.new.qty` min 1 (delta-1.20).
- `trade.js heldAmmo`/`ammoSpent`: Munition je Besitzer aus Vorlage und Objektstapeln, jede Einheit wird einmal verbraucht.
- TAKE von einer Leiche in der Szene; eine ferne Leiche und lebende Halter bleiben gesperrt.

**Teil B.**
- Ein exakter Münzleser (`economy.coinEvidence` mit Brüchen): half a silver 5, 1,200 copper 1200, 2.5 silver 25; alles andere ist unvollständig.
- Ein Geschenk wird nur gebucht, wenn die Typfelder und die Worte an der Übergabestelle selbst zusammenpassen. Der Verkaufserlös-Schutz verlangt einen erfassten Verkauf.
- Tote Zweige in `coin.gift` und `offer` sind entfernt.

**Teil C.**
- **Zeilenstatus (B5, S4).**
  - `offer.closed` mit `lines` rechnet genau diese Positionen ab (nach `settled`, Status accepted oder repriced); das Angebot schließt mit seiner letzten offenen Position.
  - `transaction.completed` zählt `sold` je Position.
  - `bookPurchase` schließt nur aufgebrauchte Positionen (`trade.closeLines`). Eine Neubepreisung (`world.js`) ersetzt nur die neu bepreisten Positionen.
  - Ein Event ohne `lines` (alle vor .281) schließt wie bisher das ganze Angebot.
- **Eine Zuordnung (S4, B4).** `commands.js tradeTarget` gilt für die buy- und sell-Handler und für die Vorbelegung. Eine genannte Menge geht vor dem Muster für alles; das Muster gilt nur ohne qty.
- **B3.** Eine Annahme, die bei mehreren Positionen keine wählt, wird geklärt, nie als Kauf aller Positionen gebucht. Ein Paket bleibt atomar: eine Zeile, ein Gebot mit Gesamtpreis oder alle ids ausdrücklich gewählt; bei zu wenig Geld wird nichts davon gekauft.
- **B16.** Der bestätigte Vorrat (`purchaseQuantityLimit`: Rest des Loses, gezeigtes Objekt) gilt in `bookPurchase` für Text, HUD und Vorabzustimmung.
- **U4.**
  - `provenNumber` ist dreiwertig (belegt, fehlt, unbelegt).
  - `playerPrice` löst eine doppelte Fundstelle über das quote des eigenen Befehls.
  - Eine unbelegte Grenze bedeutet keine Vorabzustimmung (pending) und nie any_price; max_cp bindet neben any_price.
  - Die Untergrenze min gilt als `floor` in `bookSale`.
- **I2.** `companionPurse`/`companionTemplate`: Kauf und Verkauf mit einem Begleiter buchen beide Börsen mit Deckung. Ware nur aus konkretem Besitz (gezeigtes Objekt oder Blattvorlage), nie aus Zeilenworten. `ownership.js`: `offer` schreibt `entities` (wie `bid`).
- **U6 (Geschenkteil).** `wareOnSale` liest abgerechnete Positionen wie ein geschlossenes Angebot.
- **Review-S7 (freeObjectId).** In `bookPurchase` werden Objekt- und Split-Id jetzt über `freeObjectId` gebildet, verhaltensgleich.
- **U3** ist nicht mitbehandelt: `acceptanceWhy` ist unverändert (p06 identisch).

**Invarianten.**
- Teil A: Blattmengen ganzzahlig ≥1; `object.created`, `object.consumed` und `item.changed` im Prüfer.
- Teil B: ganzes Kupfer; eine Übergabe wird einmal gutgeschrieben.
- Teil C:
  - `validate.js` S7: Position offen oder einmal abgerechnet mit gültigem Status; ein offenes Angebot hat eine offene Position; ein offenes Los ist nicht aufgebraucht.
  - `createLogScan`: Hinter einem echten Halt wird kein Kauf, Verkauf oder keine Zahlung vorab vereinbart.
  - Prüfer: Kauf und Abrechnung nennen nur offene Positionen eines vorhandenen Angebots.
- Korpus 44 Chats und Mutationen (M6) ohne Verstoß.

**Rot/Grün** (rot an 502b4c76, jetzt grün).
- `tests/v4/r281_use_ammo.test.js` (5 Tests, Teil A).
- `tests/v4/r281_money.test.js` (3 Tests, Teil B).
- `tests/v4/r281_trade.test.js` (6 Tests, Teil C), am Ausgangsstand 6/6 rot:
  - Auswahl: −616 statt Klärung.
  - Zeilenstatus: zweiter Kauf refused.
  - Vorrat: 10 Flaschen für 30 cp.
  - Preisgrenze: Grenze null statt 5.
  - Begleiterbörse: Dole bleibt bei 85.
  - Invarianten: TypeError.
- Einzeln per Kurzprobe am Ausgangsstand rot: unbelegte Grenze mit any_price kauft für 50 cp; floor ignoriert; Wetzstein erfunden, 5 cp verschwunden.

**Angepasst mit Begründung am Test.**
- `review_4_1`, 2 Tests (B16): Ein Los von 1 ist kein Vorrat von 3.
- `trade_cart_207` (B5): Der Rest bleibt offen, ein zweiter Kauf schließt.
- `patch9c1` und `patch_run17` (B3, cmd-1.10): beide Positionen als ids.
- `patch_prebatch99` (Helfer): wieder geöffneter Bestand mit frischen Zeilen.
- Aus Teil A: `fix183_e3_v1` und `fix144_finance` (delta-1.20).

**Schutz grün.** 175 betroffene Dateien 2051/2051, darunter fix142/143/144_finance, fix142/143/144_host, fix142_trade_host, trade_cart_207, trade_hud_207, patch_run15_trade, patch_run15_trade_review und alle r281_*. UI-Handelstests per grep: 81/81.

**Abnahme und Nichtziele (Wirtschaftsreview §8).**

| Prüfpunkt | Beleg |
|---|---|
| Text, HUD, Vorabzustimmung, kombinierte Züge | r281_trade 1–3; Gegenprobe p14 identisch |
| Kauf, Vorrat, Teilmenge, Paket, Neubepreisung | r281_trade 1–3; Proben p02, p03, p05, p09, p12, p13 |
| Preisgrenze trotz wiederholter Zahl | r281_trade 4; p07, p16 |
| falsche Gegenpartei | `acceptanceWhy` unverändert, Schutztests grün (nur statisch geprüft, kein neuer Fall) |
| Münzevidenz, doppelte oder versprochene Zahlung | r281_money 1–2; p01, p07, p15; p14 identisch |
| beide Begleiterbörsen und Bestand | r281_trade 5; p11 |
| TAKE/USE | r281_use_ammo 1; p_nehmen_und_trinken, p05_take_paths |
| Munition je Besitzer | r281_use_ammo 3; p16_arrows |
| erreichbare oder ferne Leiche | r281_use_ammo 4; p03_dead_holder |
| positive Objektmengen | r281_use_ammo 2 und 5 |
| Nichtziele: kein Ablauf | p08 und g/p12 unverändert |
| Nichtziele: U7 | g/p14 identisch |
| Nichtziele: kein Zusammenführen | g/p02 identisch; p13 ändert nur die Etappe-1-Invariantenzeile |

Engine-Shop, Preisdeckel, neue Währungseinheit, Preise und Sortimente: kein Code dafür, statisch geprüft.

**Neue Tests:** `r281_use_ammo`, `r281_money`, `r281_trade`.

**Schalter:** keiner.

**Vertragsversionen.**
- Angehoben: delta-1.19 → **delta-1.20** (Teil A).
- **cmd-1.10**: Versionsnotiz erweitert (offer.accept lines, Teil C), nicht erneut angehoben.
- Unverändert: extract-5.30, board-5.5, plan-c0.3, interp-4.6, Narratorvertrag, ENGINE_VERSION, Manifest, package.json.

**Entscheidungsbedarf.**
- Munitionserkennung über ein typisiertes Feld (A).
- Bandgrenze für Leichen (A).
- 'a silver and a half' = 15 cp (B).
- Angebotsablauf (U6, nicht beauftragt).

**Offen.**
- `replay.test.js` wie an HEAD 2 rot. A1/C nennt zusätzlich 5 akzeptierte b19-Records: Ein Kauf schließt nur seine Position, das Handbuchangebot bleibt offen. Für Etappe 14.
- Ein Handbuch ist im selben Besuch erneut kaufbar (unbegrenzter Bestand wie im HUD).
- Planner-Katalog und Erzählerkontext zeigen bei einem teilweise gekauften Los die ursprüngliche Losgröße.
- Der Zielort-Vorabkauf übernimmt max_cp weiter ohne Wortbeleg (bindend, nie unbeschränkt). Die Umstellung hätte natürliche Fixtures geändert.
- Ausrüstung, die ein Begleiter trägt, ist nicht über ein Angebot verkäuflich.
- Legacy-Doppelbuchung privater Aufträge (B).
- Stone im selben Zug, pcLine-Pfeile (A).
- npm test und replay:check in Etappe 14.

---

## Etappe 6 – Ausrüstungsprofil und E1

**Umfang.**
- **Teil A, Profilpfad:** Wirtschaftsreview S3, B7, I3 und I5; I1 nur protokolliert. Grundlage: ENT-364, ENT-316, Fachplan E §B4 mit Ergänzung vom 01.12.2026. Fachplan G §5.2 ist vorbereitet, G-K1 ist nicht gebaut.
- **Teil B, E1:**
  - E1-N1: ENT-107, ENT-170, Fachplan E §B4.
  - E1-W3/W3-a: ENT-169, Fachplan E §D1, Dungeonreview R3/DQ-R3.
- **Prüfraster:** Fachplan E §4, Zeilen E1.
- **Unverändert:**
  - Verträge, Narratorvertrag, Speicherform, Speichervorgänge und Revisionsdienst.
  - Balance, abgesehen von den bestätigten Werten (Gewichte 10/60/25/5/0, W3-a).
- **Nicht vorhanden:** Schalter, Save-Migration, Wortliste über Prosa, zusätzlicher Modellaufruf.

**Teil A – ein Profilpfad (`src/v4/items.js`).**
- Bausteine sind templateProfile, gearProfile, wornPiece, pieceObject und pieceReturn; profileOf läuft über gearProfile.
- Alle sechs Stellen nutzen den Pfad:
  - commands.js: equip, unequip und der Wechsel beim Ausrüsten;
  - party.js: bindPartyEquipment, Party-equip und Party-give ohne Objekt;
  - surrender.js: allyReceiptEvents;
  - loot.js.
- **S3:** Das getragene Stück trägt den vollständigen Schnappschuss (`profile`). Ein objektgebundenes Stück wechselt den Besitz und wird nicht kopiert.
- **B7:** Beute hat den Rang des Stücks (gespeichert, sonst aus dem Namen, sonst F), nie den des Trägers. Das gilt auch für Kreaturwaffen.
- **I3:** Typisierte Felder gehen vor Namenswörtern.
- **I5:** Ein gemeinsamer Anzeigename wird explizit über die Weltkits aufgelöst; Vorlagen werden per ID aufgelöst.
- **I1:** nur protokolliert.
- Neue Zustandsinvariante: `STATE_REGIONS.equipment`.

**Teil B – E1-N1, rangpassende Erstausrüstung.**
- **Wer sie bekommt** (`engine.js rulesetTwoPerson`):
  - eine Person mit Starterkit-Vorlage und eigenem Level im E-Band;
  - ihre etablierte Rolle (typisierte `role` von person.new) gehört zu keiner anderen Vorlage als adventurer (vorhandene Tabelle `templateFor`).
  - Schmied, Wache oder Wirt mit E-Erfahrung behalten das F-Kit.
- **Was sie bekommt:** Waffe und Rüstung ihrer Klasse als E-Stücke.
  - Qualität je Slot aus `hash32(seed|person|gear|slot)` mit `gear.json instances.npc_starter_quality.E` = 10/60/25/5/0 (`items.js starterQuality`).
  - Werte wie bei einem E-Angebot: Waffe nach e_weapon_values, Rüstung nach der Referenzkurve (`starterPiece`).
  - Jedes Stück trägt einen Profil-Schnappschuss (`wornPiece`); `npcgen.js` übernimmt es unverändert.
  - D und höher haben keine Gewichte und bleiben gesperrt.
- **Vorrang:** Die gezeigte Waffe (armed-Fakt) ersetzt die Waffe wie bisher; die Rüstung ist trotzdem E.
- **Nur einmal:** Die Ausrüstung entsteht nur beim ersten `entity.sheet_set`. Kein zweiter Satz und kein Aufwerten bei späterer Begegnung, Reload, Revision, Levelaufstieg, Partybeitritt oder Rückkehr. Bei Tod und Beute wechseln die Objekte den Besitz; jedes Stück wird einmal erbeutet.
- **Kein PC-Scaling:** Es zählt das Level der Person.
- **Neue Prüferregel** (`tools/replay/mechanical_invariants.mjs`): `entity.sheet_set` nur für eine Person ohne Blatt. Der Korpus von 44 Chats läuft ohne Verstoß.

**Teil B – E1-W3 (W3-a).**
- **Referenz** (`living.js clearReference`): untere Grenze der festen Bossspanne der Ebene. Wächter- oder Dienerspanne gilt nur, wenn keine Bossspanne existiert.
- **Typ:** `floors[n].reference.qtype`, sonst standard.
- **Quelle der Spannen:** `dungeon.established`. Für einen noch nicht etablierten Dungeon gilt dieselbe Ableitung wie in establishEvents; der gemeinsame Helfer `levelRank` hält establishEvents bytegleich.
- **Buchung** (`guild.js bookBoard`): Neue Räumungsverträge bekommen dieses Level und diesen Typ; die Generatorzahl kommt ins `audit` (Ds Klemmregel).
- **Ergebnis auf einer F-Ebene:** 5/standard, also gleiche Quest-XP für dieselbe Ebene.
- **Unverändert:** Lohn (wie bisher frei im Richtwert, Audit wie bisher), Jagden, gebuchte Verträge und der Brettprompt.

| Befund | Status | Rot/Grün |
|---|---|---|
| WP-S3 | behoben (statisch, Kurzprobe) | r281_profile_path T1 |
| WP-B7 | behoben (Probe) | r281_profile_path T2 |
| WP-I3 | teilweise behoben, Rest offen | r281_profile_path T3 |
| WP-I5 | behoben (Probe) | r281_profile_path T1, T3 |
| WP-I1 | nur protokolliert | Schutzassertion T3 |
| E1-N1 | gebaut (bestätigter Teil) | r281_e1 T1–T3 (Sollnachweis) |
| E1-W3 / DQ-R3 | Räumungen behoben, Jagden offen | r281_e1 T4 |

**Rot/Grün.**
- `tests/v4/r281_profile_path.test.js` (3 Tests): rot an 502b4c76, jetzt grün.
- `tests/v4/r281_e1.test.js` (4 Tests): an 502b4c76 0/4, jetzt 4/4. Gründe am Ausgangsstand: keine Ziehung; „Starter Longsword“ ATK 6; Räumung mit 1 minor.
- Mit Begründung angepasst:
  - r281_profile_path Test 2, nur die Prämisse: Harl hat die Rolle caravan guard und trägt deshalb weiter das F-Kit. Alle Assertions sind unverändert.
  - user08_entry_board „first board answer“: Die Räumung bucht 5/standard mit Audit statt 3. Alle übrigen Events sind gleich.
- Betroffene Dateien (197, per grep): 2189/2191 grün. Rot sind nur die zwei seit HEAD roten Fälle in `tests/replay/replay.test.js`.
  - A1/C nennt durch W3-a zusätzlich 4 akzeptierte Records (b16-rogue-sale#5, b18-mage#7, b19-mage#13, b19-rogue#13: quest.created der Räumung).
  - Gegenprobe ohne Teil B: E1-N1 fügt keinen Record hinzu.

**Neue Tests:** r281_profile_path, r281_e1. **Schalter:** keiner.

**Vertragsversionen:** unverändert (extract-5.30, delta-1.20, cmd-1.10, board-5.5, plan-c0.3). Narratorvertrag, ENGINE_VERSION, Manifest und package.json sind unverändert.

**Entscheidungsbedarf.**
- **E1-N1, ehemalig/arm:** Ein „former adventurer“ oder „retired sellsword“ mit Abenteurerrolle oder ohne Rolle bekommt E-Ausrüstung. Es fehlt eine typisierte Quelle; eine Wortliste ist nicht erlaubt.
- **E1-N1, gezeigte Waffe:** Eine Waffe ohne Rang bleibt F (I1, ATK 8) und ist damit schwächer als die gezogene E-Waffe. Offen ist, ob sie bei E-Abenteurern E sein soll.
- **E1-W3, Bossprofil (klein):** Gebaut ist die Formel aus §D1. Eine Ebene ohne Bossslot hat trotzdem eine Bossspanne und bekommt deshalb die Bossgrenze (F: 5), nicht die Wächtergrenze (F: 4).
- **Aus Teil A:**
  - I3-Rest: equipment null mit Waffenwort im Namen.
  - Bestätigung des Kreaturwaffenrangs F.
  - I1 Balance.

**Offen.**
- **Replay** (Etappe 14): erwartete Abweichungen bei W3-a-Räumungen, E-Abenteurer-Blättern und den Folgen aus Teil A.
- **Schnappschüsse:** heldWeapon und F-Kits haben weiter keinen.
- **Etablierte Ausrüstung:** Gehaltene Objekte beim Materialisieren zählen nicht; nur der armed-Fakt hat Vorrang.
- **`floors[n].reference`:** Das E2-Feld fehlt in Content und establishEvents, daher ist qtype immer standard.
- **Jagden:** Spannenregel und Lohnkappe in Dungeons nicht gebaut, wie beauftragt.
- **Altbestände aus Teil A:** Begleiterobjekte ohne Rang; 'proceeds' wird bei objektgebundener Beute nicht vermerkt.
- **npm test:** einmal in Etappe 14.

---

## Etappe 7 – Lernen und Attributverteilung

**Umfang.** Wirtschaftsreview B9, B10, B11 und B12, dazu S8 nur an angefassten Stellen. Grundlage: ENT-356, ENT-357, Fachplan E/G (Ergänzungen 01.12.2026), Kanon §5/§8.
- Nicht vorhanden: Schalter, Balanceänderung, Save-Migration, Wortliste, Zusatzzug.
- Unverändert: Speicherform, Speichervorgänge, Revisionsdienst. Additiv sind nur das Ereignis `growth.bound` und die Felder `abandoned`/`former`.

**Behoben.**
- **B9** (`feats.js developmentFeats`): Trainingsabschnitte zählen für die Spielweise. Gelesen wird jeder Abschnitt aus `parts[]`, Quelle `training:<Ziel>:<Tag>`. Wie bisher einmalig, Gewichtung 1 je Disziplin.
- **B11** (Weiche `v4/commands.js`, Rückfall `growth.js`): train/study ohne Ziel läuft bei offenen Lernzielen über den Lernpfad.
  - Ein offenes Ziel wird fortgesetzt.
  - Bei mehreren Zielen kommt CLARIFY, ohne dass Zeit vergeht.
  - Ohne offenes Ziel bleibt es die gewöhnliche Tätigkeit.
- **B10/ENT-356, gleichwertige Quelle** (`growth.js grantSource`/`equalManual`, Ereignis `growth.bound`):
  - Ein gehaltenes Handbuch mit gleicher techniqueSignature (Funktion, Rang, Disziplinen, Aspekte; nie der Name) ersetzt die Bindung, im Studium und beim Abschluss.
  - Sonst ersetzt sie beim Abschluss ein Lehrer mit gebuchter Lektion dieses Ziels (`goal.teachers`).
  - Name, Anwesenheit oder Zusage allein genügen nicht.
  - Die frühere Quelle bleibt in `goal.former`. Tagesanspruch, Bedarf, Rang und drei Ziele bleiben.
  - Bindung und Abschluss sind ein Schritt mit alles oder nichts; die Forge-Entwürfe nutzen dieselbe Quelle.
- **B10/ENT-356, Aufgabe:** System-Befehl `#abandon <id>` (`abandonGoal`) für aktive und bereite Ziele, mit `growth.closed {abandoned}`.
  - Der Platz wird frei; der done-Eintrag behält lp/need.
  - Kein Skill; ein bezahlter Unterricht bleibt verbraucht; dieselbe Technik beginnt neu bei 0.
  - Hinweise in #help, #skills und der Ablehnung „zu viele Ziele“. HUD-Knopf „Aufgeben…“ mit Rückfrage. HUD-Aktualisierung bei `growth.closed`.
- **B12/ENT-357:**
  - `#assign` bei `encounter` oder `pending_combat`: Antwort „NOT APPLIED — not during a fight …“; keine Events, Punkte und Werte unverändert.
  - Der Freitext-Hinweis (Planner-Kampfnotiz, `otherStep`) und der HUD-Hinweis sagen „nach dem Kampf“.
- **S8:** `inFight` und `after` sind je ein Export aus `growth.js`, genutzt in `growth.js`, `src/commands.js`, `v4/commands.js`, `planner.js` (isFight entfernt) und `runtime.js` (eigene after entfernt).

**Invarianten.**
- `validate.js`: Ein aufgegebenes Ziel hat weder Skill noch Evidenz, LP höchstens bis zum Bedarf.
- Prüfer: `growth.bound` nur, solange das gebundene Handbuch nicht seins ist, und nur an eine vorhandene gleichwertige Quelle. Kein `stat.assigned` des PC im Kampf.
- Korpus ohne Verstoß.

**Rot/Grün.**
- `tests/v4/r281_learning.test.js` (6 Tests): an 502b4c76 0/6, jetzt 6/6. Rot jeweils an der Kernassertion:
  - kein Trainingsstil;
  - keine Fortsetzung;
  - kein `growth.bound` für Handbuch bzw. Lehrer;
  - `#abandon` unbekannt;
  - Assign mitten im Kampf gebucht.
- Fable-Proben: p02, p03 und p08 an base280 rot, am Arbeitsbaum grün. Die Gegenproben p07 und p09 sind bytegleich.
- Repräsentative Revision: Regenerate bucht nichts doppelt; der Fold vor der Neubindung bzw. ohne `#abandon` hat den alten Stand; Prüfer `checkChat` über alle Chats.

**Mit Begründung angepasst.**
- `patch9c1` „9C-1 A“: Der Datensatz trägt jetzt `career.recorded` (B9). Die Quelle wird zusätzlich geprüft.
- `e8_growth` „E8 mixed mode“: „I train some more“ setzt das eine Ziel fort (B11). Geprüft werden beide Fortschritte desselben Ziels.

**Schutz grün.**
- 83 Dateien per grep 800/800 (u. a. patch9c1, 9c2a/b/c mit host/live/review, 9c_completion, design149_growth, stat_growth195, patch841, Planner, UI, r281_*).
- 36 Dateien mit #assign-Fixtures 525/525.
- Replay-Nebentests 55/55.
- `replay.test.js` wie an HEAD 31/33. Neu verändert ist nur die Ausgabe von b19-mage#175: das Primer-Studium mit `career.recorded`.

**Neue Tests:** `r281_learning`. **Schalter:** keiner.

**Vertragsversionen:** unverändert (extract-5.30, delta-1.20, cmd-1.10, board-5.5, plan-c0.3). Narratorvertrag, ENGINE_VERSION, Manifest und package.json sind unverändert. Geändert ist nur der Kontexttext der LEARNING-Zeile (gleichwertiges Exemplar).

**Entscheidungsbedarf.**
- Aufgabe im Freitext: Gebaut sind nur der System-Befehl und der HUD-Knopf. Ein Planner-Kommando bräuchte Agency-Verben, also eine neue Wortliste.
- Training, das bei offenen Zielen kein Lernen sein soll: Es geht nur als andere Tätigkeit. Eine Planner-Regel „work“ ist nicht ergänzt (PULSE-Folge).
- Lehrerersatz: Jede gebuchte Lektion genügt, auch wenn der Lehrer später fehlt.
- `#abandon` ist auch im Kampf zulässig.
- Bei mehreren gleichwertigen Handbüchern wird das erste nach Id gebunden.

**Offen.**
- Replay in Etappe 14 (b19-mage#175).
- HUD-Klickpfad ohne DOM-Test.
- S8-Rest: skill_growth, passive_growth, class_growth, rankOfLevel/rankBar, ROMAN/freeName.
- Passive Ziele ergeben keinen Stil.
- `#abandon` nur per Id.
- npm test in Etappe 14.

**Schnittpunkt nach Etappe 7 (Auftrag §1):** Mit diesem Commit liegt der reine Stabilisierungsstand vor (Etappen 0–7). Er ist eine Sicherung, keine installierbare Freigabe; die reguläre Node-Suite und die Replay-Abnahmeliste laufen erst in Etappe 14. Bekannt: `tests/replay/replay.test.js` zeigt am Stand nach Etappe 6 zwei abweichende Fälle (Fingerabdrücke geänderter Mechanik), Einordnung in `accepted_r281.json` in Etappe 14.

---

## Etappe 8 – F5a Kontextarchitektur des Erzählerblocks

**Umfang (Teile A–C).**
- **Teil A:** Kontextquellen-Register `src/context_sources.js` mit 45 Quellen (Rolle, Klasse P/R/S/K, Perspektive, Kappe, Wachstum, Situationen). Die Ausgabereihenfolge folgt dem Register. „Kontextplan v2“ (`packPlan`) packt so:
  - P wird nie verdrängt; der Richtwert 900 ist nur Diagnose (ENT-331).
  - R steht einmal je Zug im Regelkontingent 800.
  - S und K teilen das flexible Budget, mit Mindestanteil und Quote je Situationsprofil.
  - Die acht Profile plus `scene` ergeben sich deterministisch aus dem gebuchten Zug.
  - Regeltexte sind von Daten getrennt. Jede Verwerfung steht mit Grund in `diagnostics.dropped`.
- **Teil B:** gemeinsame Personenauswahl (`personIndex`, `continuityCandidates`, `selectPeople`): erst bewerten, dann Text bauen; Perspektive vor der Auswahl; eine Darstellung je Person. Außerdem:
  - W14;
  - geschützte situative Pflichtangaben: ENCOUNTER STANDING HERE, LEVEL-Zyklus, TRADE HERE NOW mit Rest, Preis, Gegenpartei, Paket und Preisgrenze, Lernquelle, Pfeile;
  - Kanon C-F2-B als Diagnose.
- **Teil C:**
  - Prüfmaße M-P und M-Sem als Test.
  - Kleine Offline-A/B-Messung auf denselben 1.070 Zügen wie Etappe 0. Werkzeug ist `tools/context_measure.mjs`, minimal ergänzt um Einstellungen je Seite, die Kennzahlen M-T/S/K/E/P und `--timing` für M-L.
  - M-L und M-WI.
  - Korrektur des Diagnosegrunds in `packPlan`.
  - Ergebnisse in `build281/e8_kontext/` mit `MESSBLATT_F5A.md`.

**Bestätigte Befunde und Wirkung (Messung, 1.070 Züge; alt 1.400 an 502b4c76 → v2 2.400):**

| Kennzahl | alt 1.400 | v2 2.400 |
|---|---|---|
| F-K1 Überlaufzüge | 237 | 0 |
| F-K3/M-K KNOWN PEOPLE außerhalb von Kämpfen | 100/183 (54,6 %) | 148/148 (100 %) |
| F-K4/M-E RELEVANT | 216/1.046 | 1.046/1.046 |
| M-S | 378/378 | 378/378 |
| M-T Tokens Median / p95 / max | 1.524 / 2.034 / 3.043 | 2.260 / 3.054 / 4.278 |
| M-Sem (22 Lagen, 86 Fakten) | 75/86 an 502b4c76 | 86/86 |

- **F-K1:** Der P-Richtwert ist in 352 Zügen überschritten; das ist nur Diagnose.
- **M-K:** Kampfzüge haben nach Kanon keinen Sozialanteil.
- **M-P:** 298 Pflichtfelder bei flexiblem Budget 0 und Regelkontingent 0: keins verdrängt oder gekürzt.
- **F-K2, F-K5:** behoben bzw. strukturell ausgeschlossen.
- **K6 und Perspektive NOT HERE:** behoben.
- **GPT-DQ-07/ENT-352, Handel B1/B15/U4/U5/U6, ENT-356/362:** behoben.
- **V6/W14:** behoben. M-L:
  - npcContinuity auf den längsten vorhandenen Chats (401 Nachrichten): 0,13–0,22 ms gegen 0,54–0,94 ms.
  - Skalenprobe in 5.000er-Größe (417 Personen, 4.034 Erinnerungen): 6,2–8,1 ms gegen 442–460 ms; Ausgabe gleich.
  - Die Kosten sind linear statt Personen × Erinnerungen. Das Ziel ≤ 50 ms ist ohne 5.000er-Lauf über Skalenprobe und Komplexität belegt.
- **M-WI:** `lorebook_audit` byte-gleich.
- **Neu (Teil A):** Ein abwesender Begleiter erschien doppelt in KNOWN PEOPLE; behoben.
- **Neu (Teil C):** Kontinuitätskürzungen im Kampf trugen den Grund „flexible_budget“. Richtig ist `continuity_cap`; dazu kommt der neue Grund `source_cap`. Nur die Diagnose ist korrigiert, das Packverhalten nicht.

**Gewähltes Budget: 2.400** (Standard von `contextBudget`).
- Ab v2 1.400 sind M-K, M-E, M-S und M-Sem schon vollständig, und es gibt keine Überläufe.
- 1.400 verdrängt außerhalb von Kämpfen aber noch Szene und Kontinuität: present 4, party 7, Siedlung/Dungeons 3, goals 3, relevant 14, lore 20.
- 2.400 verdrängt keine S-Quelle; außerhalb von Kämpfen bleiben 3 Quellkappen-Kürzungen und 1 Lore-Kürzung.
- 3.200 liefert nur diese 4 Kürzungen zusätzlich, bei +206 Tokens im Mittel. Ein belegter Zusatzbedarf nach F-P4 A+ fehlt.
- Gesamter Narratorinput ≈ 12.200 Tokens im Mittel, unter dem unverifizierten Richtwert 24.000. Es gab keine Provider- und keine /v1/plan-Anfrage.

**Rot/Grün:**
- `r281_context_register`: Teil A; in Teil C um den Diagnosegrund ergänzt. Mit der alten Regel rot, jetzt grün.
- `r281_context_people`: Personenauswahl, Perspektive, V6 und Pflichtangaben; an base280 rot, jetzt grün.
- `r281_context_semantic`: an base280 0/2 (M-Sem 15/22 Lagen; M-P ohne Register), jetzt 2/2.
- Bestandstests mit Begründungskommentar angepasst, keiner abgeschwächt: `c278_npc`, `continuity211_absent_recall`, `fix158_continuity`, `npc_e3_compact_lib`, `retrieval_p1`.
- Ausgeführt:
  - 82 Kontext-/Narratorblock-Testdateien samt `r281_invariants`/`r281_mutations`: 1.089/1.089;
  - alle `r281_*`: 100/100;
  - Zusatztreffer: 20/20.

**Neue Tests:** `tests/v4/r281_context_register.test.js` (12), `r281_context_people.test.js` (9), `r281_context_semantic.test.js` (2).

**Schalter:** „Kontextplan v2“, Standard an (`contextPlan: true`, `contextBudget: 2400`, `rulesBudget: 800`). Aus: altes Packverfahren mit 1.400, byte-gleich. Ausnahme sind die mechanisch notwendigen Angaben in beiden Verfahren: ENCOUNTER STANDING HERE, LEVEL-Zyklus, Pfeile, Restbestand.

**Vertragsversionen:** unverändert (extract-5.30, delta-1.20, cmd-1.10, board-5.5, plan-c0.3). Narratorvertrag, ENGINE_VERSION, Manifest und package.json sind unverändert.

**Entscheidungsbedarf:**
1. **Regelkontingent 800 gegen GEAR MARKET** (≈ 786 Tokens): Bei allen 193 Regelentfällen ist er im Zug geliefert; in 7 Zügen liegt das Kontingent darüber. Offen: so belassen, oder als Daten bzw. mit eigenem Kontingent führen.
2. **Kanon C-F2-B in v2:** Die Orientierung 180/270 wird in 60 von 148 Zügen überschritten (max 341). Gebaut ist sie als Diagnose nach F §3.8. Offen: so belassen (Kanontext anpassen), oder als Kappe übernehmen.

**Offen:**
- 5.000er-Lauf, M-W/M-R/M-N, Host- und Gesamtpromptmessung je Rolle, Providerlimit, natürlicher Spieltest.
- Der P-Richtwert ist in 33 % der Züge überschritten (Diagnose).
- F5b-Punkte (Etappe 9).
- ownFled; LEVEL-Zyklus einer zurückgestellten Ebene nur statisch geprüft.
- Beobachtung b16-rogue-sale#71: Kaufen und Lesen im selben Zug mit alter Planner-Antwort ergibt NOT LEARNING; außerhalb F5a, nicht untersucht.
- `npm test` und Replay laufen in Etappe 14.

---

## Etappe 9 – F5b Auflösung und gestufte Verzeichnisse

**Umfang.**
- Teil A: Personen- und Gegenstandsauflösung vor den Kappen.
- Teil B: gestufte Planner- und Extractor-Verzeichnisse, GEAR MARKET situativ, Abnahme.
- Grundlage: Fachplan F §3.3.5, §3.4–§3.7, §10.3 F5b, §11; F-P5/F-P7; ENT-267, 323, 325, 333, 334; Wirtschaftsreview U5; Kanon §2/§3, E1-B.
- Nicht vorhanden: Wortliste, Zusatzzug, Modellaufruf, Save-Migration, neue Invariante (reine Projektion).
- Unverändert: Narratorvertrag, Balance, Speicherform, Revisionsdienst.

**Teil A – Auflösung (immer an).**
- Personen (`identity.js resolvePersonRef`, eingebaut in `world.js person.new` und `idOf`): Gilt für den exakten Namen oder einen eindeutigen Ruf- oder Nachnamen einer Person, der Alaric begegnet ist.
  - Ist sie hier, wird daraus `enter`; ist sie anderswo, `npc_continuity` wie beim vollen Namen.
  - Bei Mehrdeutigkeit gilt die Anwesende, sonst `npc_identity`; es entsteht keine Person.
  - `distinct_from` erhält Namensvettern.
  - Kein Namenswissen aus der Auflösung.
- Gegenstände: U5 – eigenes Gepäck ist keine Quelle eines TAKE (`takeSources`). „Existiert bereits“ greift bei gleichem anwesendem Halter bzw. gleichem Ort und Behälter; eine eigene Quelle (`in`) erlaubt ein zweites Stück.
- Orte: `place_book.js` unverändert.

**Teil B – gestufte Verzeichnisse.**
- Register `DIRECTORIES` (Klasse V, Rollen P/X) in `src/context_sources.js`, außerhalb der Erzählerquellen. Startkappen nach Plan: PLACES 24, PLACE ANCESTRY 24, OBJECTS 16 voll, QUESTS 6 ausführlich; PRESENT 12 voll (siehe Entscheidungsbedarf).
- `buildCatalog`/`extractorCatalog` (`src/v4/catalog.js`, `directoryOf`), Rendern in `interpret.js catalogText`.
- Geschützt:
  - Orte: Ausgänge, Route-Dungeons, aktive Jagdorte, Eltern- und Außenort, Dungeon des Raums, Siedlung und Halle, Ziele des Zuges.
  - Gegenstände: Ausgerüstetes, eben Erhaltenes oder Benutztes, Vertragsdinge, Dinge hier und bei Anwesenden.
  - Verträge: angebotene, Reise, Ziel oder Geber hier; in der Halle jeder Gildenvertrag.
  - Personen: Begleiter und Handelnde.
  - Immer: bekannte Namen aus Spielertext und letzter Antwort bzw. gelesener Antwort (Stringabgleich wie NOT HERE, nur nach Perspektivfilter `knownPlaceIds` bzw. Katalogeinträge).
- Gereiht: Orte zuletzt besucht zuerst, dann neue Orte der Siedlung, Realmstädte und Hallen, Dungeons, berichtete Orte; nie besuchte Geschwister und Kinder zuletzt.
- Rest:
  - Kurzzeile für Dinge, Verträge und Anwesende.
  - Orte: Hinweis „and N more places he knows …“; sie werden per Name gefunden (Ortsbuch).
- Gekappt wird nur die Darstellung: Jede ID bleibt gültige Referenz (Schema, Validator, Agency-Wächter lesen die vollen Listen).
- PLACE ANCESTRY (X): Kette von hier und von den Zielen des Zuges, dazu gezeigte Orte mit Population, Gebietsstufen oder Jagdbezug.
- Dungeon-, Roster- und Etagenzeilen (GPT-DQ-07) sind kein Verzeichnis und werden nie gekappt.

**GEAR MARKET (F-P7/ENT-325).**
- Voll bei Handel hier (offenes Angebot oder Gebot einer anwesenden Partei, eigene offene Kauf- oder Verkaufsentscheidung) oder bei Ausrüstungshandel dieses Zuges.
- Für Letzteres gilt die K3-Regel des Erzählers. Sie ist bytegleich als `settlement.js gearTradeTurn` herausgelöst; `context.js` nutzt dieselbe Funktion.
- Sonst kompakt: Planner eine Zeile (195 statt 1.817 Zeichen); Extractor Kategorien, BASES und QUALITY (1.147 Zeichen), weil jede Ausrüstungszeile `base` und `quality` braucht.

**Messung** (Messblatt [`build281/e9_verzeichnisse/MESSBLATT_F5B.md`](build281/e9_verzeichnisse/MESSBLATT_F5B.md)). Nur vorhandene Werkzeuge und Fixtures plus Kurzproben im Speicher.

| Prüfmaß | Ziel | Ergebnis |
|---|---|---|
| M-R Orte | 100 %, 0 Duplikate | 21/21 gekappte bekannte Orte per Name; GO `{new}` → bestehende ID, kein zweiter Ort (Test) |
| M-R Personen/Dinge | 100 % | jede ID im Text, Schema-IDs mit/ohne Kappen gleich; abwesende Begegnete per Rufname (Teil A) |
| M-N | ≥ 95 % | 56/56 (`go_ziele_rang.mjs` + Stufenprobe; höchstens 18 gezeigt, keine Kappe) |
| M-W 5.000/1.000 | ≤ 1,2 | Planner ×1,08, Extractor ×1,06 (vor Teil B ×1,54 / ×1,62) – Kurzprobe auf .279-Zählgrößen |
| Wissensleck | 0 | 0 (Test) |
| Schalter aus | heutige Verzeichnisse | 58 Zustände bytegleich |

- Modern-Korpus, 89 Zustände: keine Kappe greift. GEAR MARKET ist 20× voll; Katalogtext Planner −17,9 %, Extractor −9,0 %.
- `scaling262.mjs`, 1.000 Orte: 97.127 / 156.299 → 7.059 / 9.929 Zeichen. Die Bauzeit ist im Rauschen gleich.
- Linearer Rest: nur Kurzzeilen nach Inventar- und Szenengröße.
- Ein echter 5.000er-Lauf ist nicht gemessen (keine Chats, Nutzeranweisung).

**Rot/Grün.**
- `tests/v4/r281_resolution.test.js` (Teil A, 5 Tests): rot an 502b4c76, jetzt grün.
- `tests/v4/r281_directories.test.js` (Teil B, 5 Tests: Stufen/Kappen, Schalter, GEAR MARKET, M-R, Wissensleck): Sollnachweis der neuen Mechanik, an base280 rot (Modul fehlt), jetzt grün.
- Angepasst mit Begründung:
  - `npc209_reference_recall` (Teil A: kein Duplikat npc.marta mehr);
  - `fixes_4_1_5` (extract-5.31).
- Schutz grün: 182 betroffene Dateien per grep (Katalog, Planner, Extractor, GEAR MARKET, Kontextaufbau, alle r281_*), 2.252/2.252.
- `replay.test.js` 31/33, die zwei roten wie an HEAD.

**Neue Tests:** `r281_resolution`, `r281_directories`.

**Schalter:** „Verzeichniskappen“ (`settings.catalogCaps`, Standard an; Oberfläche „Directory caps (planner/extractor)“). Aus = Verzeichnisse von .280. Die Auflösung aus Teil A hat keinen Schalter.

**Vertragsversionen.**
- Angehoben: **extract-5.30 → extract-5.31** (gestufter Extractor-Katalog; Format, Schema und Regeln unverändert; einzige Anhebung im Auftrag).
- Nur Notiz erweitert, nicht angehoben: plan-c0.3 (Teil B) und delta-1.20 (Teil A).
- Unverändert: cmd-1.10, board-5.5, interp-4.6, Narratorvertrag, ENGINE_VERSION, Manifest, package.json.

**Entscheidungsbedarf.**
1. **PRESENT-Startwert:** Gebaut sind 12 volle Einträge (Registerkappe present), darüber die Kurzzeile; der Plan nennt keine Zahl. Eine Kurzzeile für alle nicht Geschützten würde Rollen- und Aussehensbezüge der Bindung unzugänglich machen (ENT-334).
2. **Kompakter Extractor-Markt:** Er enthält Kategorien, BASES und QUALITY. Offen: so belassen oder kleiner.
3. **Ausrüstungsauskunft ohne Händler oder Laden:** Sie bleibt kompakt (wie K3). Mehr ginge nur über ein typisiertes Feld.
4. **Aus Teil A:** Plausible Rückkehr per `person.new`; zweites gleichnamiges Stück ohne eigene Quelle bei derselben Person.

**Offen.**
- Modern-Replay-Prompt-Fingerabdrücke (GEAR MARKET kompakt, extract-5.31): Etappe 14.
- Natürlicher Spieltest.
- OBJECTS-Kurzzeile mit Menge.
- Aus Teil A: Personen nur vom Hörensagen; Fakten zu abwesenden Begegneten per Rufname werden jetzt gebucht.
- `npm test` und `replay:check`: Etappe 14.

**Schnittpunkt nach Etappe 9 (Auftrag §1):** Stabilisierung plus Kontextarchitektur liegen vor. Als Nächstes folgt Gegenreview 1.

---

## Gegenreview 1 – Befunde und Korrekturen

**Verfahren:** Drei unabhängige, ausschließlich lesende Reviewer mit frischem Kontext auf dem Diff `502b4c76..091d9cf9`, ohne Zusammenfassung des Implementierers. Schwerpunkte: (1) Zustand/Events/Reise/Dungeon, (2) Geld/Besitz/Autorität/Lernen, (3) Kontext/Wissensgrenzen/Identität.

**Ergebnis:** 15 Befunde, alle mit der kleinsten Gegenprobe bestätigt (Reviewerprobe wiederverwendet) und mit der kleinsten Korrektur behoben. Unbestätigt blieb keiner; Teilaspekte ohne Eingriff stehen unter „Offen“.
- Rot ist je Ursache an einer `git archive`-Kopie von `091d9cf9` nachgewiesen.
- Unverändert: Balance, Narratorvertrag, Speicherform, Revisionsdienst.
- Keine Wortliste, kein Zusatzzug, kein Modellaufruf, keine Save-Migration, kein neuer Schalter.

### Gruppe 1 – Zustand, Events, Reise, Dungeon
- **ENT-350 Partyarbeit vor der Annahme** (`living.js clearEvents`): gezählt wird nur, wer nach dem letzten Aktiv-Eintrag besiegt wurde (`sinceTaken`). Ohne Marke gilt die alte Regel.
- **ENT-311 Etappe ≠ PULSE-Fenster** (`pulse.js`, `world.js`): `auth.pulse.leg` = Schritt, über den PULSE entschieden hat. Der Halt geht vor, Altrecords ohne Feld behalten die alte Regel.
- **ENT-347 Abgelaufene per `enter`** (`delta.js bringIn`): `entity.expired` wird wie „dead“ abgewiesen. `hostile`/`intent` wies HEAD schon ab, dort kein Eingriff.
- Rot/Grün: `tests/v4/r281_gr1_state.test.js` (3 Tests).

### Gruppe 2 – Geld, Besitz, Autorität, Lernen
- **ENT-358 USE nach TAKE verbraucht Kaufware** (`world.js`): `buyEmit`/`boughtIds` an `bookPurchase`. Ein Kauf ist keine TAKE-Ankunft. Kauf derselben Ware unterdrückt den Rückfall weiter.
- **ENT-355 Begleiter ohne Börse** (`trade.js unbookedCompanion`): Fehler vor jedem Event.
- **ENT-360/361 Kauf am Reiseziel** (`commands.js`): dieselben Prüfungen `unitOnly`/`provenNumber` wie `buy`. Zwei Bestandstests mit Begründung angepasst.
- **ENT-354 Gebot je Zeile** (`commands.js acceptBid`): `closeLines`. Gesamtpreis nur, solange keine Zeile abgerechnet ist; ein unbepreister Rest wird abgelehnt.
- **Etappe 7 Lernfortsetzung**: nur bei `learn`/`teacher`/`material` oder ohne `what`.
- **ENT-359 „and a half <Ware>“** (`economy.js`): Bruch nur am Ende der Münzphrase (bestehende Grenze .107 als `PHRASE_END`).
- Rot/Grün: `tests/v4/r281_gr1_trade.test.js` (6 Tests).

### Gruppe 3 – Kontext und Wissen
- **KURZNAME_OHNE_BELEG** (hoch; `identity.js resolvePersonRef`, `world.js idOf`, ENT-323/333): Ein Ruf- oder Nachname bindet eine begegnete Person nur mit Beleg über das gleiche Wort hinaus. Belege:
  - anwesend oder in der Party (wie bisher);
  - getippte Rückkehr (`enter`);
  - der Name, unter dem Alaric sie kennt, oder dessen Rufname;
  - ihr Rufname, solange die Welt sie an diesem Ort führt (Fachplan F §3.4 1.).

  Ein Nachname allein bindet nicht, das Wort eines unbekannten Namens bei einer Person anderswo ebenso wenig. Sonst entsteht ein neuer Namensvetter: Der Vater „Merrow“ ist jetzt `npc.merrow` statt Ablehnung bzw. Doles Eintritt. Die Rückkehr-Korrektur aus Etappe 9 (User22 Dole, Embla) bleibt grün.
- **NAMENSWISSEN_AUS_AUFLOESUNG** (hoch; `world.js person.named`, Kanon §2): Kam die Bindung nur über den Kurznamen zustande, setzt `known_name` nur das Quellenmodell. Dafür ist `heardNamePart` aus `delta.js` herausgelöst (reiner Refactor des bisherigen `namePart`). Die Reviewerprobe wird wie .280 abgelehnt.
- **OBJEKT_ZWEITES_STUECK** (mittel; `world.js objectNew`, U5/ENT-333): Bei einer Person gilt „existiert bereits“ nur, wenn die Antwort das Ding dieses Namens weitergibt (`object.move {new}`). Das zweite Messer beim Schmied ist möglich, Wrens weitergegebene Tasche bleibt ihre eigene. Der Ortsfall ist unverändert.
- **ORTSERWAEHNUNG_NAMENSWORT** (mittel; `catalog.js namedPlaces`, `place_book.js placeWords`, ENT-334/267): Geschützt wird auch ein bekannter Ort, den Spielertext oder letzte Antwort über ein Namenswort nennen, das nur er trägt (Namenswörter des Ortsbuchs, ≥ 4 Zeichen). Ein gemeinsames Wort („yard“) schützt nichts. Bei 1.000 Orten +0,9 ms je Katalog.
- **V3_ALTBUDGET** (gering; `host.js`, `context.js`): `budget` und `flexBudget` werden getrennt durchgereicht. V3 und Schalter aus packen mit `settings.budget`, bytegleich.
- **Katalogkopf-Register** (gering; `context_sources.js CATALOG_HEADS`, Fachplan F §3.3.1):
  - Alle 34 P/X-Köpfe tragen Rolle, Klasse, Perspektive, Kappe und Wachstum; Verzeichnisse verweisen auf `DIRECTORIES`.
  - Kappe heißt `entries`, wo der Code kappt (GOALS 3, THREADS 6, KNOWN PERSON CONTINUITY 3, RECENT COIN HANDOVERS 6), sonst die geltende Spielregel. Es gibt keine neue Kappe.
- Rot/Grün:
  - `tests/v4/r281_gr1_context.test.js`, 5 Tests. Alle an der HEAD-Kopie rot, jetzt grün.
  - `r281_context_register` um den Registertest erweitert. Er liest die Kopf-Literale aus `catalogText`/`extractorCatalog` und die Kopfzeilen von 13 Korpuszügen. An HEAD strukturell rot (Export fehlt).

**Ausgeführt:**
- 133 Dateien per grep (Namen, Personen, `enter`, Katalog, Ortsbuch, Kontextschalter, alle `r281_*`): 1.689/1.689.
- 80 weitere Dateien (Host, V3, `person.new`/`object.new`): 871/871.
- `replay.test.js`: 31/33, dieselben zwei roten Tests wie an HEAD.
- Schnelllauf-Vergleich: Gruppe 3 ändert keinen Record. 21 Records ändern sich nur um `leg` (Gruppe 1), 1 Record `b16-rogue-sale#79` (Gruppe 2).

**Neue Tests:** `r281_gr1_state`, `r281_gr1_trade`, `r281_gr1_context`. `r281_context_register` erweitert.

**Schalter:** keiner neu.

**Vertragsversionen:** keine angehoben (extract-5.31, delta-1.20, cmd-1.10, board-5.5, plan-c0.3). Die Notizen von extract-5.31 und plan-c0.3 sind um die Namensworterwähnung erweitert (Codekommentar). Narratorvertrag unverändert.

**Entscheidungsbedarf:**
1. ENT-358: Geschenk als `object.new` an pc unter TAKE. Eine Unterscheidung bräuchte ein typisiertes Herkunftsfeld.
2. ENT-323, Belegbegriff: Gebaut zählen der Rufname am verzeichneten Ort und der bekannte Name als Beleg. Ein Fremder gleichen Namens dort wird nur über `distinct_from` getrennt. Offen ist, ob das genügt.
3. U5, Ort ohne Behälter: Ein weiteres gleichnamiges Stück an derselben Stelle ohne `in` bleibt abgelehnt. Offen: dieselbe Regel wie bei Personen, oder `in` im Vokabular öffnen?

**Offen:**
- `person.named` über eine ID schreibt weiter `known_name` ohne Quelle (vorbestehend).
- Das Ortsbuch ist unverändert: `{new: "the Pewter"}` trotz Listung legt einen neuen Ort an.
- Planner-Zeilen außerhalb des CATALOG sind nicht registriert.
- Die Notiz zu delta-1.20 (Etappe 9) beschreibt die Auflösung noch ohne Beleg.
- Gruppe 1/2: Einzelpunkte laut Teilberichten (Decision-Ownership-Testprüfung, HUD-Teilverkauf und ENT-347 per Name nur statisch geprüft).
- `replay:check`, voller Korpus, modern-Replay und `npm test` folgen in Etappe 14.

---

## Etappe 10 – B Paket 2: lebendigere Ereignisse und gemeinsamer Hinweisplatz

**Umfang:** Fachplan B §2.2, §2.4–§2.6, §4 (2A–2F), §10, §12 und Ergänzung 01.12.2026; ENT-60/61/68/134/135/142/148/324.
- **Teil A:**
  - 2F: ein gemeinsamer Hinweisplatz (`src/v4/hint_slot.js`) mit Sperre nach Belegversion. Die Sperre ist eine Projektion `hint_recent` aus `outcome.recorded`.
  - 2A: der Weltbeleg als erste B-Quelle.
  - Nachgezogene Diagnosefelder: Weltbeleg, Motiv, genutzter Hinweis.
  - Register nach ENT-324: PULSE-Tatsache P, Quelle `occasions` K (≤ 2, Kappe 140).
  - Schalter und Log-Invarianten.
- **Teil B:**
  - **2B:** `rules.json` `pulse.cues` (7–8 Spielarten für meeting, life, trouble, trace, strange), `rare_cue` (≈ 1/20, trace/strange in Wildnis und Dungeon, nie etwas Wertvolles) und `place_motifs`. Wahl aus dem Fensterwurf; `pulse.rolled.cue` und `place_motif`; Cue mit Haltung ignore/watch/follow up.
  - **2C:** Motivzeile aus `s.pulse.recent[].motif` plus `motif_ref`; entfällt bei gleichem Thread oder gleicher Population.
  - **2D:** zwei B-Quellen. Thread: gleiches Gebiet, Art passt, Verblassen beachtet, promise/debt nur sozial mit Partei. Person: abwesend, nicht in der Party, nicht tot oder in Gewahrsam, zuletzt im Gebiet bzw. am Etappenziel, gemeinsame Erinnerung, NOT YET SHOWN.
  - **2E:** Zusatzsatz zum Cue bei Gesprächspartner (interlocutorScores ≥ 50), Szenenfenster, keine Bedrohung; danger unverändert.
- **Grenzen:** kein zweiter Würfel. Chance, Artenverteilung und Dungeonformel unverändert; obstacle und danger behalten ihre Cues. Keine Modellaufrufe, keine Save-Migration, keine neue Wortliste über Prosa (Ortsmotive nur über headNoun des Ortsnamens und Ortsdaten).

**Befunde:**
- Umgesetzt: 2A–2F wie oben.
- Begründete Abweichung: Der Hinweis steht in `auth.pulse.hint`/`auth.hint`, nicht in `pulse.rolled`, weil er erst nach allen Handlern gewählt wird.
- Begründete Einordnung: Spielart, Ortsmotiv und 2E stehen in der vorhandenen Cue-Zeile (P). Sie ersetzen den .280-Cue (§2.6); 2E ist ein Zeilenzusatz (§4.5). Neue K-Zeilen sind nur Hinweis und Motivzeile, so bleiben es ≤ 2.
- Bestätigt und behoben: `#rest` lief ohne den Schalter (Integrationslücke aus Teil A).

**Rot/Grün:**
- Neue Mechaniken, an base280 strukturell rot (`r281_b2` dort: ERR_MODULE_NOT_FOUND).
- Grün: `r281_hint_slot` 8/8, `r281_b2` 7/7.

**Abnahme §10 (D-Spalte):**

| Zeile | Beleg |
|---|---|
| alle | ein `pulse.rolled` je Zug; gleiche p/roll/open/kind mit und ohne Spielarten bzw. Population; Swipe/Regenerate/Edit gleicher Record; Fold = live; `validateState` und `scanChat` leer |
| 2A | `r281_hint_slot` 1/2/7 |
| 2B/2C | `r281_b2` 1/4 und Abnahme |
| 2D | `r281_b2` 2/3 |
| 2E | `r281_b2` 5 |
| 2F | `r281_hint_slot` 1–5/8, `r281_b2` 7 |

H und N nicht ausgeführt. Würfelstrom nur statisch geprüft (keine Ziehung in den neuen Funktionen).

**Ausgeführt:**
- Betroffene Dateien gemeinsam: 427/427.
- Unit content/rules/context: 34/34.

**Kosten (offline, `docs/build281/e10_b2/MESSBLATT_E10.md`):**
- Auf den 1.070 Zügen von Etappe 8 genau 1 Zug geändert (+54). Der Korpus hat fast keine PULSE-Fenster. Mittel 2.318 unverändert, keine Verdrängung.
- Cue-Zeile je offenem Fenster: trace +9 (+24 mit Ortsmotiv); meeting, life, trouble, strange neu 52–70; 2E +31.
- Hinweis 47–68, Motivzeile 25–60 (nur neue Records).

**Neue Tests:** `tests/v4/r281_hint_slot.test.js` (8), `tests/v4/r281_b2.test.js` (7).

**Schalter:** „Hinweisplatz“ (`settings.hintSlot`), Standard an.
- Aus: kein Hinweis und keine Motivzeile, weder gewählt noch angezeigt; gilt auch für `#rest`.
- Fenster, Cue, Weltbeleg, Anwesenheit und Buchungen bleiben.

**Vertragsversionen:** unverändert (extract-5.31, delta-1.20, cmd-1.10, board-5.5, plan-c0.3). Narratorvertrag unverändert.

**Optionale Vertragssätze für Etappe 11:**
- IF-IT-FITS-Zeilen sind optional.
- NOT YET SHOWN heißt erst anwesend bei erzählter Ankunft.
- „Recent incidents“: kein unabhängiges Motiv wiederholen.

**Entscheidungsbedarf:** reisende Rollen (Fuhrmann/Händler) bei der Wiederbegegnung auf Reisen. Nur per Wortliste über occupation-Freitext möglich, was ENT-309 ausschließt. Gebaut ist nur das Reiseziel.

**Offen:**
- Host- und Natürlich-Kosten.
- 2D: Gefangenschaft nur als Gewahrsam erfasst; keine typisierte Verletzung außerhalb des Kampfes.
- 2C sieht die vier jüngsten offenen Fenster.
- Personen nur in sozialen Fenstern außerhalb von Dungeons.
- cHints in Etappe 11.
- Kanon §8 (Doku Etappe 14).
- Kampfstelle 2A nur statisch geprüft.
- Replay und `npm test` in Etappe 14.

---

## Etappe 11 – C-1, C-2, C-3 (3.1–3.3): soziale Schicht, Absichten, Begleiter

**Umfang.** Fachplan C §4.1–§4.9, §5, §6, §8, §9.2–§9.4 (3.1–3.3), §10, §11, §13 und Ergänzung 01.12.2026; ENT-88/89/91/92/95/97/98/136–147, ENT-309/314; Fable .279 F12.

Unverändert:
- kein neuer Schalter, keine Versionsanhebung, keine Balanceänderung;
- keine Save-Migration, kein zusätzlicher Modellaufruf, keine neue Wortliste;
- Speicherform, Speichervorgänge und Revisionsdienst gleich.

Nicht gebaut: C-3 Schritt 3.4 und C-4.

**Teil A – C-1, soziale Entwicklungsschicht**
- **Gewaltgrenze (ENT-143).** Bestätigt und behoben. Der einzige Schreiber (`delta.js` report.attitude) bucht nur noch mit `kind` (hostile/ally/stand_down) und Beleg. Ohne beides gilt `attitude_social`; Wert, `sideOf` und `opensViolence` bleiben.
  - An 502b4c76 rot: Groll −30 gab den Angriff frei, Dank +25 machte die Person zu „ally“.
  - Kampfhaltung genau auf ±20 bzw. 0. Das ist der kleinste Wert, der die Schwelle erreicht, weil `relStrength`/`engineStance` −20 und −40 unterscheiden.
- **Haltungsnotizen.** `memory.regard` (Variante R1) mit `regard_*`-Prüfung. Projektion `regardOf` ohne Summe, eine überwundene Notiz als „earlier“.
- **Soziale Spanne.** Fold-Index `state.social`; ein Raumwechsel ist keine Begegnung (A-01 an 502b4c76 rot).
- **Extractor.** Zeile PEOPLE WITH HISTORY nur bei Bedarf.

**Teil B – C-2 und F12**
- **F12 (bestätigt und behoben).** Eine Treffpunktänderung kommt als typisiertes `changed`. Die Prüfung ist deterministisch (Identität, Chronologie, Legalität, Autorität). Die Wortliste CHANGE ist entfernt. An 502b4c76 rot.
- **Absichten.** Thread-Art `plan` (window, mode, said), `plansAt`, Ankunftskarte mit Absicht.
- **Hinweise.** C-Quellen agreement → intent → person → regard → agenda am gemeinsamen Hinweisplatz, mit einer Sperre.
- **X-02.** Präferenz für eine Person.
- **warned** ist nicht gebaut.

**Teil C – C-3 (3.1–3.3)**
- **3.1 Einladung (ENT-98).** `party_actions.js` `invitationContext` ergänzt den einen Aufruf um Felder aus Sicht der Person, jeweils nur wenn vorhanden:
  - `history` (Kartenform)
  - `regard` (eigene Notizen)
  - `anchors`
  - `concern` (nie geheim)
  - `last_invitation` (die eigene letzte Antwort; „the same terms“ oder die alten Bedingungen)

  Dazu kommt der Systemsatz „Past experience with him may weigh either way; it never forces an answer.“ Bedingungen, Gegenangebot, Vergütung, XP und Besitz sind unverändert, nichts von Dritten.
- **3.2 Wiederholungssperre (ENT-146).** `party.js` `invitationSituation` nimmt den .280-Schlüssel (Ort, Status, Stufe, aktive Verträge, Bedingungen). Nur bei eigener Änderung kommt hinzu:
  - `regardTurn`: belegter Meinungswechsel, eine Notiz überwindet ihre Gegenfacette;
  - `ownConcern`.

  Kampf, Notiz daneben, wiederholte Notiz und Zähler lösen nichts. Ohne eigene Änderung ist der Schlüssel bytegleich mit .280; alte Ablehnungen bleiben gesperrt.
- **3.3 Eigenes Anliegen (ENT-97).** Bleibt der bestehende Fakt `agenda`. `knowledge.js` `ownConcern` ist die eine Lesart (nicht geheim, nicht none). Sie wird gelesen von:
  - Kompaktkarte: „own concern:“ nur bei Platz; die agenda-Zeile wird nicht wiederholt;
  - Begleiterblock nach §4.9: Anker, eigene Notiz (eine), Anliegen, Wendepunkt, Geschichte, zusammen ≤ 80 Zeichen; damit trägt der Block jetzt auch die Notiz;
  - Hinweisquelle agenda;
  - Einladung.

  Die Extractor-Klausel in PEOPLE WITH HISTORY lautet: „A goal one now pursues or gives up: fact p agenda (o none ends it).“ Kein Handels-, Lern-, Quest- oder Münzpfad liest das Anliegen (grep).
- **Kontextregister.** Die neuen Zeilen liegen in den registrierten Quellen `npc_compact` (≤ 5 Zeilen, Zeile ≤ 170 Zeichen) und `companions` (sozialer Teil ≤ 80 Zeichen). Die Rollentexte sind ergänzt.
- **Invariante.** `mechanical_invariants.mjs`: keine Einladungsantwort unter neuer Vereinbarung mit derselben `situation` wie eine bestehende Ablehnung.

**Narratorvertrag – die eine inhaltliche Änderung in .281.** Neuer Absatz in `Avereth_Narrator_Contract_v4.txt`, NPC CONTINUITY, nach der Zeile zum Namenswissen:

> A regard line is that person's own view of Alaric since a moment the story showed, not a score or a side in a fight: play it in what they say and do, never announce it. A plan line is only what someone said they would do: they, like anyone marked NOT YET SHOWN, are here only once the story shows them arrive. An IF IT FITS line is optional, ignoring it is fine, and it brings nothing and nobody; it, a plan or an own concern is never a task, reward or decision for Alaric.

- Aufgenommen: die Sätze C-1 und C-2 sowie die E10-Punkte 1 (IF IT FITS optional) und 2 (NOT YET SHOWN).
- Weggelassen: E10-Punkt 3 „Recent incidents“. Die Zeile erklärt sich selbst, eine verwandte Fortsetzung bleibt nach ihrem Wortlaut erlaubt, und ein Satz kostet in jedem Zug.
- Weggelassen: der Satz zu abgelaufenen Absichten. Abgelaufene plans werden nicht gezeigt.
- Kosten: +111 Tokens (estimateTokens).
- Revisionszeile unverändert (Etappe 14), v3-Vertrag unberührt.

**Abnahme Fachplan C §11**
- M-01/04/05: r281_c1 T1 und r281_c3 Abnahme; M-02: c1 T2; M-03: c1 T1/T3
- H-01–H-06: c1 T3/T4; H-07: c1 T6
- A-01–A-05: c1 T5
- S-01/S-03: c1 T3/T4; S-02: c1 T4 und c3 T3
- P-01–P-04, P-06: c2 T2; P-05: c2 T6
- I-01–I-04, I-07: c2 T4 und c3 Abnahme; I-05 statisch (keine warned-Quelle); I-06 statisch (hintSlot rein lesend)
- X-01: c2 T4; X-02: c2 T5; X-03 unverändert seit C-0
- B-01: c3 T1; B-02/B-03: c3 T2; B-04: c3 T3
- R-01: c1 T6, c2 T7; für C-3 statisch (reine Projektionen)
- T-01 nicht natürlich gemessen; T-02 überschritten (siehe Entscheidungsbedarf); T-03: ein Aufruf (c3 T1); T-04: Diagnose regard/concern/plan

**Rot/Grün**

| Ursache | Testdatei | Rot an 502b4c76 |
|---|---|---|
| Gewaltgrenze | r281_c1 T1 | ja |
| soziale Spanne A-01 | r281_c1 T5 | ja |
| F12 | r281_c2 T1 (Probekopie) | ja |
| Einladung und Sperre | r281_c3 T1/T2 | Rotprobe an base280 (danach gelöscht): Payload ohne history/concern; nach geändertem Anliegen 0 Aufrufe |

B-02 (identisch gesperrt) war schon am Ausgangsstand grün und ist nur geschützt. Die übrigen neuen Mechaniken haben einen Sollnachweis.

**Neue Tests**
- `tests/v4/r281_c1.test.js` (8)
- `tests/v4/r281_c2.test.js` (9)
- `tests/v4/r281_c3.test.js` (5)

Mit Begründungskommentar angepasst:
- Teil A (Haltungsentscheidung): fixes_4_2_1, gen35_envelope, livetest_0930_patch, npc_e3, patch_protect107, planner_c4, npc_pulse_cards, npc_pulse_runner.
- Teil B: c278_npc K-05, r281_hint_slot.
- Teil C: r281_c1 T7, Hinweisgrenze 90 → 105 Tokens, weil der Plan §4.8 die agenda-Klausel anfügt.

**Ausgeführt (Teil C), alle grün**
- Party/C: 64/64
- Kontext/Hinweis/Invarianten: 117/117
- Vertragstests: 132/132
- Replay/UI: 20/20
- weitere Kontexttests: 35/35
- Teil-A-Anpassungen: 58/58

Messung Extractor-Systemprompt: 12.942 (Etappe 10) → 13.108 (+166, Teile A/B).

**Schalter.** Kein neuer. Der Schalter hintSlot nimmt die C-Hinweise mit.

**Vertragsversionen.** Keine angehoben: extract-5.31, delta-1.20, cmd-1.10, board-5.5, plan-c0.3. Notizen erweitert:
- delta-1.20 in den Teilen A und B;
- extract-5.31 in A, B und C (Katalogklausel agenda).

**Entscheidungsbedarf**
1. Dauerfeindschaft nur in Worten.
2. Gewohnheitsbeleg ohne Rast.
3. Kampfhaltung von Partymitgliedern.
4. Stärke von X-02.
5. warned.
6. Ort und Stufe im Einladungsschlüssel. Seit .280 lösen ein Raumwechsel und ein Levelaufstieg die Sperre, gegen ENT-136 und ENT-146.
7. T-02: +166 Tokens Extractor-System statt ≤ +80.

**Offen**
- Sprechermodell: Namen mit höchstens 3 Buchstaben und Zitate ohne Sprechverb-Tag.
- Salienz „≥ 2 Spannen“ nicht gebaut.
- T-01 nicht natürlich gemessen.
- Fingerprints für Etappe 14 begründen: Engineblock, Extractor, party_decision in der modern-Baseline.
- Edit nicht eigens geprüft.
- Host-Smoke, replay:check, modern-Replay und npm test folgen in Etappe 14.
- Spieleransicht des ausgesprochenen Anliegens nicht gebaut (ENT-147 erlaubt sie).
- Bei contextPlan aus kann ein agenda doppelt erscheinen.
- Begründete Abweichungen aus Teil B: quote über said, resolution als Freitext.



---

## Ergänzung GPT – gemeinsamer Gegenreview 1 (Etappen 1–9)

**01.12.2026 · Vergleich abgeschlossen · keine weitere Produktimplementierung durch GPT.** Der gesamte vorstehende Claude-Bericht einschließlich seiner Gegenreviewbewertung, Korrekturen, Etappen 0–11 und offenen Entscheidungen bleibt unverändert. Dieses Kapitel ergänzt ihn; es ersetzt keinen seiner Befunde. Die unabhängige GPT-Reihe wurde vor Kenntnis des internen Gegenreviews vollständig auf main gesichert (52 nummerierte Befundgruppen aus neun Etappen, zusätzlich Beobachtungen). Die Zahl ist keine Zahl neuer oder bereits im vollständigen Hostlauf nachgewiesener Fehler. Gemeinsame Ursachen nur einmal bearbeiten.

**Verbindliche Vergleichsstände:** ursprünglicher Schnittpunkt [Etappe 9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/091d9cf94bb053e8b0a508eb63deaf8589338933), [Claudes GR1-Korrektur](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3fc1398882ce3594d2dcbf8fbb3931c507390bd1), [Produktstand nach Etappe 11](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5cfdca91693d55cf1301e58338379c8c7b95f436). Die beiden späteren Implementierungsetappen 10/11 wurden nur auf Auswirkungen auf die Befunde 1–9 abgeglichen, nicht als eigene vollständige Diffreviews. Etappe 12ff./Gegenreview 2 und die finale Abnahme stehen nicht zur Bewertung in diesem Kapitel.

**Originalbelege der unabhängigen Prüfung (unveränderliche Git-Historie, keine neun parallelen Arbeitsberichte mehr):** [E1](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a06ad788b015c6f97efcc863135a4774dd74d66/recherche/AVERETH_281_GPT_ETAPPE_01_DIFFREVIEW.md) · [E2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a06ad788b015c6f97efcc863135a4774dd74d66/recherche/AVERETH_281_GPT_ETAPPE_02_DIFFREVIEW.md) · [E3](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a06ad788b015c6f97efcc863135a4774dd74d66/recherche/AVERETH_281_GPT_ETAPPE_03_DIFFREVIEW.md) · [E4](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a06ad788b015c6f97efcc863135a4774dd74d66/recherche/AVERETH_281_GPT_ETAPPE_04_DIFFREVIEW.md) · [E5](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a06ad788b015c6f97efcc863135a4774dd74d66/recherche/AVERETH_281_GPT_ETAPPE_05_DIFFREVIEW.md) · [E6](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a06ad788b015c6f97efcc863135a4774dd74d66/recherche/AVERETH_281_GPT_ETAPPE_06_DIFFREVIEW.md) · [E7](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a06ad788b015c6f97efcc863135a4774dd74d66/recherche/AVERETH_281_GPT_ETAPPE_07_DIFFREVIEW.md) · [E8](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a06ad788b015c6f97efcc863135a4774dd74d66/recherche/AVERETH_281_GPT_ETAPPE_08_DIFFREVIEW.md) · [E9](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a06ad788b015c6f97efcc863135a4774dd74d66/recherche/AVERETH_281_GPT_ETAPPE_09_DIFFREVIEW.md). Alle ursprünglichen Proben, genaue Commit-/Quellpfade, Messgrenzen, positiven Besitzstände und früheren Bewertungen bleiben dort vollständig nachvollziehbar. Der Originalvergleich ist [hier](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/6a06ad788b015c6f97efcc863135a4774dd74d66/recherche) archiviert. GPT-Kürzel E1-01 usw. stehen weiterhin für GPT-281-E1-01 usw.; sie sind Belegreferenzen, keine neuen Registerentscheidungen.

**Nachprüfung:** Die konkreten GR1-Änderungen wurden gelesen, der Diff GR1→Etappe 11 abgeglichen und betroffene Quellpfade punktuell bis zum genannten Produktcommit geprüft. Erneut am tatsächlichen Endcode isoliert ausgeführt: Münzbeträge (unten) und zeitliche Zuordnung von Partyarbeit. Die früheren unabhängigen Proben wurden nicht zu einer neuen Vollsuite wiederholt. Bytegleiche Funktionen sind Quellfortbestand, kein vollständiger aktueller Hostnachweis. Keine Provideranfrage, kein neuer Langlauf, kein vollständiger Node-/ST-Test durch GPT. Claude meldet 15 bestätigte und korrigierte Ursachen; GPT widerspricht nicht deren gezielter Korrektur, weist aber unten Restbedingungen und neue Ursachen aus.

### A. Zustimmung zu Claudes Gegenreview (keine Wiederholung seiner Befunde)

| Bezug oben im Claude-Gegenreview | GPT-Abgleich |
|---|---|
| Gruppe 1 · ENT-350 Partyarbeit | **Zustimmung** (E3-05). Restpräzisierung C.1. |
| Gruppe 1 · ENT-311 PULSE-Etappe | **Zustimmung** (E2-03, tatsächliche Fenster-seq). Verbleibende Chronologie siehe B.2. |
| Gruppe 1 · ENT-347 abgelaufene Gegner | **Zustimmung** (E3-02). Der konkret beanstandete bringIn-Pfad ist korrigiert; direkter ID-Schutz geschlossen, Namensvariante wie oben noch statisch/gezielt prüfen. |
| Gruppe 2 · ENT-358 Kaufware/TAKE | **Zustimmung.** Anderer Teil derselben Besitzgrenze als E5-01/02; verbleibende zusätzliche Fälle B.4. |
| Gruppe 2 · ENT-355 fehlende Börse | **Zustimmung.** Eigenständiger Claude-Befund; E5-04 betrifft dagegen vorhandene Börse und mehrfach beanspruchten Bestand. |
| Gruppe 2 · ENT-360/361 Kauf am Reiseziel | **Zustimmung** (bereits bekannter Etappe-5-Rest in GPT-E5). |
| Gruppe 2 · ENT-354 Gebotsposition | **Zustimmung** zur Positionsabrechnung. E5-03/08 betreffen eine andere Autoritätsgrenze; Darstellung E8-02/E9-06 siehe B.5. |
| Gruppe 2 · Lernfortsetzung | **Zustimmung** (E7-02, gewöhnliches Training mit what). Noch ausdrücklich andere Quelle bei offenem Ziel, B.7. |
| Gruppe 2 · ENT-359 Halb-Warenphrase | **Zustimmung.** Andere numerische Grenzfälle E5-05 siehe B.5. |
| Gruppe 3 · KURZNAME_OHNE_BELEG | **Zustimmung** zum Belegprinzip (E9/W2, ENT-323/333). Alte allgemeine Resolvergrenze B.3 bleibt. |
| Gruppe 3 · NAMENSWISSEN_AUS_AUFLOESUNG | **Zustimmung** zur Quellenbindung. Der oben schon dokumentierte ID-Pfad bleibt offen; E4-01/02 und E8-05 sind weitere, davon getrennte Quellen-/Perspektivfälle. |
| Gruppe 3 · OBJEKT_ZWEITES_STUECK | **Zustimmung** zum Erhalt legitimer Stücke (E9-03); zur konkreten Lockerung siehe abweichende Bewertung C.2. |
| Gruppe 3 · ORTSERWAEHNUNG_NAMENSWORT | **Zustimmung** zum Schutz eindeutiger genannter Ortsnamen (E9-04/05, ENT-334). Kein Nachweis der übrigen geschützten Verzeichnisdaten. |
| Gruppe 3 · V3_ALTBUDGET | **Zustimmung.** Eigenständiger Claude-Befund; E8-03 ist der andere Rückfallrest, die mechanische Faktenbasis. |
| Gruppe 3 · Katalogkopf-Register | **Zustimmung.** E8-07 betrifft tatsächliche Kappen und Entfälle, nicht das bloße Vorhandensein der Registereinträge. |

Die oben genannten Rot/Grün-Nachweise sind Claudes Ausführungsbelege. Der enge E3-02-Befund wird nicht als neuer Restauftrag geführt; bei den teilweise überlappenden Punkten folgt nur die noch nicht erfasste Bedingung. Die übrigen bereits von Claude im Etappenprotokoll selbst offen gelassenen Punkte behalten ihren Status (Verweise in C/D); keine doppelten Aufträge.

### B. Zusätzliche GPT-Befunde, nach gemeinsamer Ursache konsolidiert

**Legende:** **F** = bereits am unabhängigen Etappencommit isoliert mit Originalfunktionen/Buchung/Fold reproduziert; am aktuellen Commit ist der maßgebliche Funktionspfad weiter vorhanden bzw. bytegleich geprüft. **S** = konkreter statischer Widerspruch; natürliche Erreichbarkeit/volle Hostfolge noch gezielt nachweisen. **B** = bedingte Beobachtung oder Schutzfall, nicht automatisch ein Pflichtpatch. Die nachfolgenden Kürzel verweisen auf die ausführlichen Originalbelege oben. Keine Aussage, dass jeder Befund bereits als natürlicher Spielfehler reproduziert ist.

#### B.1 Integrität und Revisionsabhängigkeiten (F0/F4a/T6)

**E1-01 [S, hoch] – destruktive Vertragswiederanlage.** domain.js quest.created ersetzt weiter das gesamte Objekt, sogar nach aktiver Annahme. Der Offline-Prüfer diagnostiziert, der reguläre Fold schützt diese Identität nicht. Identische wirkungslose Wiederholung ohne zweiten Effekt; widersprüchliche Anlage darf fortgeschriebene Bedingungen, Fortschritt, Anker und clear_credit nicht ersetzen. Bestehende freie ID-Vergabe beibehalten.

**E1-02 [S, hoch bei bestätigtem Hostfall] – aktive Record-/Textzuordnung.** host.js inputRecordError prüft nicht allgemein gewöhnliche alte Spielerrecords; Assistenten-text_hash-Abweichung kann Events still auslassen. Nur tatsächlich inkonsistente aktive Records vor Buchung erkennen. Normale Edit-Inaktivierung, Swipe, Regenerate und Reload nicht sperren. Kein neuer Vollscan in jedem Zug, keine F12-Vorziehung.

**E1-03 [S, hoch] – Vorzustandsabhängigkeiten** und **E3-01 [S, hoch] – einmaliger gültiger Clear:** absoluteMismatch schützt nicht durchgängig encounter.ended-ID, quest.status.from, level.up-/XP-Voraussetzung und Beförderungsgrundlage (letztere oben bereits offen). living.js dungeon.cleared ruft creditContracts auch bei current()==false; Wiederholung kann später angenommenem Auftrag Credit geben. Gültige tatsächliche Erstleistung dieser Instanz als gemeinsame Voraussetzung für Clear/Anspruch, historische einmal verdiente Ansprüche erhalten. Gezielte frische Hostrevisionen vor/nach tatsächlicher Folgeaktion; keine pauschale Rekonstruktion historischer Entscheidungen.

**E7-04/05 [F, hoch] – Revisionsschutz von Lernen und Attributen.** Gültiger finalizeGrowth-Abschluss (growth.bound, skill.defined, skill.learned, growth.closed) wurde isoliert auf veränderte Präfixe ohne bzw. mit ungleichwertigem Ersatzhandbuch gefaltet: der Skill blieb ohne Fehler. Gleiches bei früherer stat.assigned-Buchung und anschließend laufendem Kampf; 3 VIT-Punkte wurden im Fold vergeben. Direkter #assign verweigert Kampf/pending_combat korrekt, normale Verteilung bleibt. Nur den erreichbaren inkonsistenten Record an vorhandener FoldBlock-Grenze schützen, kein Neubewerten späterer Spielerhandlungen. Gemeinsamer Hosttest mit E1-02/03 und Lern-/Erlös-/Clear-Quelle; vollständiger ST-Edit nicht selbst ausgeführt.

**E1-04 [B]** LAN ohne Web Locks: vorhandene Warnung richtig, instanzlokale Queue/Revision/Readback ist kein tabübergreifender Schutz. Single-Tab-Vorgabe beibehalten; F12-2 nur bei echtem Bedarf. **E6-W2 [B]** pieceReturn kann bei synthetisch fehlender konkreter Objekt-ID ein neues Objekt erzeugen; keine natürliche Revisionsreproduktion. Zusammen mit konkreter Objektidentität B.6 prüfen, nicht als neue Migrationspflicht. Bekannte M6-Ausnahmen (35/861 ältere Löschpunkte, OPEN_M6 User22 M37) nicht als PASS oder neue .281-Fehlerquote zählen. Vor Freigabe kleine repräsentative Gegenprobe, nicht alle 861 Mutationen blind wiederholen.

Abgleich am Produktcommit: inputRecordError/absoluteMismatch/applyFolded und die genannten domain-/living-Reducerabschnitte unverändert in den geprüften Bereichen; growth.js unverändert. Etappe 11 ergänzt andere Zustandsdaten, keine allgemeine Revisionskorrektur.

#### B.2 Reise, tatsächliche Etappe, Dungeon

**E2-01/02 [S, hoch] und E3-03 [S, hoch] – chronologische Haltegrenze.** reachedBefore lässt ein früheres GO-Ziel auch nach Halt als Ausnahme zu; road_halt liest bloß nichtleeres forced_by, die tatsächliche Evidenzentscheidung forcedHere folgt erst später. Dungeon-GO zu einer Begegnung am gewählten Endpunkt setzt nicht denselben Halt wie eine Zwischenbegegnung; viaStop kann nach erreichtem Halt die weitere Ankunft passieren lassen. Gemeinsam prüfen: frühere legitime Ankunft vs. spätere freiwillige Rückkehr; unbelegte vs. tatsächlich belegte externe Verlagerung; GO/GO und zwei Arrive-Deltas nach erster Gefahr. Eine gemeinsame konkrete Schritt-/Haltidentität, keine zweite Geometrie, kein Verbot tatsächlicher externer Weltfolgen und kein Pflichtturn für jeden Raum.

**E2-03 (Rest)/04/05 [S/B] – bestätigter Etappenbeginn, Mitreise und Zeit.** GR1 schreibt auth.pulse.leg (Zustimmung oben); startOf verwendet weiterhin geplante statt tatsächlich bestätigte neue Zwischenankunft, gewöhnliche companions/arrive und bookRoadTime teils sämtliche GO/Folgende. Mehrteilige Reise gemeinsam→allein, Teilstrecke auf derselben Realm-Straße und Mana-/Zeitbuchung gemeinsam prüfen. Die bestehende verspätete Startbestätigung sichert Bewegung, nicht die vorzeitig gemeldete Gefahrengruppe: bei nicht erreichtem Start weder Gruppe am falschen Ort noch Unterwegspunkt erzeugen. Eindeutige at/scene-/Schrittbindung statt Prosa-Parser. Echte Escort-/Delivery-Gruppe und berechtigte Trennung erhalten.

**E3-04 [S, hoch] – reservierte neue Begegnung in bekanntem Raum.** Fallback-Materialisierung weiterhin an freshPart gebunden; nach Reset kann die erneuerte Instanz in besuchter Sektion ihre tatsächliche Engine-Gruppe verlieren, wenn creature.new fehlt. Reproduktion mit erneuerter Etage, bekannter Sektion, bestätigter Ankunft ohne Meldung, anschließendem GO; Reservierung an tatsächlich erreichte Instanz binden, kein automatischer Kampf, keine zusätzliche Offenbarung/Erzeugung.

**E8-04 [F, hoch] – lokales Roster.** openEncountersAt liefert korrekte lokale ids, contextLines/encounterRoster rendert trotzdem ganzen Slot. Probe: A (12 HP) im aktuellen Raum, B (7 HP) in anderem, C tot, alter expired-Gegner; ids nur A, Text A/B/C, expired korrekt ausgeschlossen. Nur aktuell dort stehende Individuen in ENCOUNTER STANDING HERE; historische Status-/andere Raumreferenzen getrennt. Auch DUNGEON AHEAD und P/X-Referenzen an dieselbe lokale Wahrheit prüfen. Kein tatsächlicher neuer Kampf durch die Probe belegt.

**E3-06 [B]** R8/erzwungener Reset vor Augen und Eintrittsgruppe/Return Stone: bereits oben teils als Entscheidungsrest benannt. Gezielte Fälle alte sichtbare Individuen ohne neuen Slotcredit/zweite Belohnung, Escort/extra und ehemalige Begleiter bei Kapazität, tatsächliche Soloentscheidung. Kein eigenmächtiger Reset-, Teleport- oder Vergütungswechsel. **E3-W1 [B]** Ressourcen werden beim Kalenderreset gemeinsam aufgefüllt, auch wenn ihre Etage zurückgestellt ist; fachliche Instanzbindung im G/E-Ausbau prüfen, nicht neu balancieren.

Aktueller Quellabgleich: GR1 leg-Fix erhalten, reachedBefore/forcedHere/bookLegPoint/companions/arrive weiterhin mit den beanstandeten Teilgrenzen; living.js seit GR1 unverändert, auch das fehlerhafte lokale Roster. Etappe 10 erweitert PULSE-Inhalt, ist keine dokumentierte Lösung dieser Chronologie.

#### B.3 Personenidentität, Wissensquelle und Absprachen

**E9-01/02 [F/S, hoch] – Eindeutigkeit bis zur endgültigen Buchung.** Zwei legitime Dole Merrow, beide abwesend oder beide anwesend: resolvePersonRef ambiguous, vorgeschaltetes makeResolver/idOf wählt ersten Treffer. Nur eine anwesend: richtige Wahl. GR1 erweitert Belegregeln, aber makeResolver bleibt unverändert und wird weiter zuerst aufgerufen. distinct_from/newcomer verhindert im V3-Bridgepfad nur resolve(n.name), nicht resolve(n.ref); ref=voller Name kann trotz geprüftem Namensvetter auf alte Person zeigen. Folgereferenzen/Reply-Aliase dürfen nicht last-wins werden. Technische eindeutige ID, geprüfte Eigenidentität und legitime Mehrdeutigkeit bis Fact/Enter/Leave/Memory erhalten; keine dritte Person bei Unsicherheit und kein Namenswissen aus Identitätsbindung. Die voll gebuchte Folge war nicht Teil der isolierten Probe.

**E4-01/02 [F, hoch] – Empfänger und Dokumentbezug.** pcSaysName("I whisper to her that my name is Alaric.") verliert bei Pronomen die quiet-Grenze und lässt zwei NPCs hören; benannter leiser Empfänger korrekt. pcNameRecipients bei geschriebenem Namen: readsDocument(...,doc=null) akzeptiert sachfremdes Lesen/Handeln (u.a. Menü statt Zettel). Tatsächlich wahrnehmende Leser/Empfänger derselben relevanten Mitteilung, kein Name aus bloßer Nähe oder fremdem Dokument. Keine Pflicht für jedes Stück Papier ein dauerhaftes Objekt anzulegen, keine neue Sprecherwortliste.

**E4-03 [F, hoch] – sachfremde Zitatbestätigung.** spokeBeforeLeaving ließ "The weather is fine" als Beleg eines Guide-Angebots und Level-1-Worte für Level 2 zu; Negationsschutz und echte Zustimmung erhalten. Etappe 11 ergänzt typed changed für Treffpunkte; die geprüfte Sprecherfunktion bleibt bytegleich, ihr Aufrufkontext hat Änderungen. Gezielte aktuelle Buchungsprobe der verbleibenden Quelle, keine pauschale semantische Vollvalidierung jedes freien Weltthreads.

**E4-04 [F, hoch] – verkürzte Spielerquote.** invitationShare("Fifty-fifty and we team up", Volltext mit weiterhin geltendem "but I want 60% of the loot") liefert equal trotz abweichender Bedingung. Kein belegter falscher Payout. Tatsächlich geltende vollständige Verhandlungsabsicht prüfen; legitimer ausdrücklich verworfener 60:40-Vorschlag mit anschließendem 50:50 bleibt erlaubt. Neue Einladungsinformationen aus C3 nicht zurücknehmen, keine Prozentvergütungsregel. **E4-W1 [B]** Anteil/Zeitphrase ("A quarter of an hour...") und Dezimalanteile können Fehlrefusals auslösen; nur bei derselben Ursache mitprüfen.

**E8-05 [F, hoch] – Perspektivkennzeichnung.** whereLines gibt aktuellen entity.at eines abwesenden NPCs als NOT HERE-Ort aus (Probe Doran aktuell unbekannte Hidden Ravine, zuletzt belegt Inn). witnessed liest nicht-sekrete Fakten ohne PC-Wissensbeleg; propText/anyLabel geben bei harter Tatsache wahren Namen einer nicht vorgestellten Wache statt Spielerlabel. Neue Namensschutzfunktion aus GR1 ist ein anderer Pfad. Erzähler darf verborgenes Weltwissen erhalten, aber nicht als bekanntes Spieler-/NPC-Wissen. Vor Auswahl/Projektion tatsächlich bekannte Referenzen, historischer letzter Ort vs. aktuelle Weltposition und perspektivische Daten trennen. P/X dürfen legitime technische Welt-IDs weiterhin binden. Mit E9-W2 und E8-06/E9-04 abstimmen.

Aktueller Abgleich: pcSaysName, pcNameRecipients, spokeBeforeLeaving, selectPeople, witnessed, whereLines und makeResolver in den geprüften Funktionsblöcken unverändert; Etappe 11 hat soziale Notizen/typed changed ergänzt. Keine pauschale Regressionsfreiheit oder vollständige Wiederholung aller C-Tests behauptet.

#### B.4 Gegenstand, Besitz, TAKE/USE

**E5-01/02 [F/S, hoch] – konkrete Besitz- und Mengenbindung.** GR1 verhindert Kaufware als TAKE-Ankunft; der zusätzliche Rest ist die tatsächliche TAKE-Identität. Isoliert nach ursprünglichem Code zwei bedingte USE desselben Fallback-TAKE-Objekts → zwei object.consumed, beide cmd.completed ok. takenByStep-Zweig prüft nach wie vor nicht aktuellen holder vor useItem; nicht mit der korrekt entfernten Kaufware verwechseln. objectNew/objectMove prüfen positive/verfügbare Menge, aber noch nicht durchgängig den autorisierten konkreten TAKE-Schritt und dessen Menge; einzelne neu gehaltene ID kann trotz anders bezeichnetem Ziel genügen. Ein realer Schrittnachweis, Gegenstands-ID, aktuelle Besitzlage und Menge vor jedem Verbrauch; mehrere echte TAKE und freiwillige Geschenke nicht blockieren. Geschenkherkunft unter TAKE oben bereits offen, nicht doppelt als neue Entscheidung.

**E5-04 [F, hoch] – Begleiterbestand aggregieren.** Zwei Angebotszeilen derselben Template-Ware je 2 Pfeile, Begleiter besitzt 3: Original-bookPurchase/Reducer bucht PC 4, Begleiter 0, eine Einheit neu entstanden. GR1 unbookedCompanion schützt fehlende Börse, nicht diese Summenprüfung. Vor Eventstapel alle Mengen je tatsächlichem Halter/Template aggregieren; keine Begleiterentwaffnung/-autonomieänderung.

**E9-03 (Rest) – Objektidentität** siehe einmalig C.2 (abweichende Bewertung von Claudes konkreter Lockerung). **E6-02** wird ausschließlich unter Ausrüstungsprofil B.6 behandelt; gemeinsame konkrete Objektidentität statt weiterer Inventararchitektur. Der aktuelle conditional USE-Block ist gegenüber vor GR1 bytegleich; boughtIds schützt takenNow, nicht den gespeicherten Fallbackzweig. Vollständige aktuelle Mehrfach-TAKE-/Gift-/Hostprobe nach gemeinsamen Korrekturen, kein neuer großer Testlauf.

#### B.5 Handelsautorität und gemeinsame Projektion

**E5-03/08 [F/S, hoch] – tatsächlich gewählte und erreichte Handelspositionen.** tradeTarget wertet alle geordneten Verkäufe für covered aus, auch spätere/andere Gegenpartei; Probe Paket 2 Fangs + 2 Hides für 50, spätere Hides für anderen Händler oder nach GO → erster Verkauf bekommt ganze Paketwahl. Akzeptanzprüfung lässt generisches "Deal, I'll take it" mit mehreren modellgewählten Zeilen-IDs als Zustimmung durch. Claudes closeLines/Restpreis-Fix beibehalten; er löst nicht die vorgezogene bzw. modellseitig erfundene Auswahl. Tatsächlicher Partner, Menge, vom Spieler gewählte Position/Paket und erreichte Reihenfolge einschließlich Halt an einer Buchungsgrenze. Berechtigte kombinierte Verkäufe und expliziter HUD-Kauf bleiben.

**E5-05 [F, mittel bis hoch] – Zahlenvollständigkeit.** Zustimmung zu Halb-Warenphrase oben; eigene aktuelle Original-coinEvidence-Probe am Stand 5cfdca91: "a silver and a half loaf of bread" =10 cp, "a silver and a half" =15 cp (richtig). Weiterhin vollständig verifiziert: "two thousand five hundred copper" =500 statt 2500; "minus five copper"/"-5 copper" =+5; "9007199254740993 cp" =9007199254740992. Unvollständige/nicht sichere Beträge nicht als gültige Teilzahl behandeln. Keine zusätzliche Währung/Balance; lieber unklar als falsche Buchung, keine riesige Zahlenwortliste.

**E5-06 [F, hoch] – Geldübergabe muss tatsächlich erfolgt sein.** giftFree-Evidenz isoliert akzeptiert "Tam did not give Alaric five copper" sowie Versprechen mit Doppelpunkt vor dem Geldbetrag, trotz unverändertem transfer-Report. Tatsächliche spätere Übergabe zulassen, Betrag/Quote allein ist keine Phase der Handlung. Keine nachgewiesene komplette Falschzahlung im natürlichen Host. Mit B.3 tatsächliche Quellen-/Handlungsautorität koordinieren.

**E5-07 [F, hoch] – unveränderter Preis + neue Zeile setzt Rest zurück.** Wasserflasche 3/9 cp, 2 verkauft; allein identisch erneut korrekt unverändert, dieselbe Zeile zusammen mit Brot schließt alte Zeile repriced und erzeugt neue Menge ohne sold. Rest 1→3 ohne tatsächliche neue Ware. Bei Repricing/Ergänzung unveränderte Positionsidentität und gebuchten Rest bewahren; echte neue Lieferung bleibt möglich. Keine neue Bestandswirtschaft.

**E8-02/E9-06 [F, hoch] – eine Handelswahrheit für N/P/X/HUD.** Kein separater Wirtschaftsauftrag. E8-02: tradeHere gibt any_price vor max_cp, jede Bid-Gesamtsumme als Paket (auch separat bepreiste Zeilen) und stale-Gebot für nicht mehr gehaltenes Objekt aus; echte bidSale-Grenze kann separat verkaufen/verweigert stale. E9-06: P/X-OFFERS zeigen ursprüngliche drei Brote für 9 statt verbleibendes 1 für 3; binding:false/condition existieren in Katalogdaten, Renderer zeigt bedingtes Öl 5 cp ohne Bedingung. GR1 korrigiert Buchung und Teilgebot, die Projektionspfade tradeHere/catalog/interpret sind bezüglich dieser Fälle unverändert. Konkrete Position/Objekt-ID, Rest, Preisgrenze vor any_price, tatsächliche Paket-/Bedingungsbindung, Gegenpartei und Besitz in den bestehenden gemeinsamen Daten ableiten, keine vier neuen Preiswahrheiten.

Weitere bereits oben bekannte Wirtschaftsreste (Zielort-Preisbeleg **korrigiert**, HUD-Teilverkauf/Gebotsrest mit GR1 abgeglichen; tatsächliche vorzeitige Gruppierung B.5 weiterhin separat) nicht nochmals beauftragen. Im Code-Abgleich tradeTarget, acceptanceWhy, companionTemplate, relevanter Reprice-/giftFree-Pfad und die Katalogprojektion weiter vorhanden. E5-06 verlangt keinen Modellzusatzaufruf.

#### B.6 Ausrüstung, Profil, Erlösanspruch

**E6-01 [F, hoch] – etabliertes Waffenprofil bewahren.** heldWeapon erzeugt korrektes Profil und verwirft Rang/Qualität im NPC-Sheet; "fine E-Rank long sword" E/fine/ATK20/Wert350 → F/common/ATK20/Wert160, andere Rang-/Qualitätsvarianten ebenso. Rangbarriere kann dadurch unterlaufen werden; natürlicher Erbeutungs-/Equip-Lauf nicht selbst ausgeführt. Vorhandenes vollständiges Profil durch wornPiece und Loot erhalten, keine Aufwertung ungerankter NPC-Waffen oder neue F-Wertetabelle.

**E6-02/05 [F, hoch/mittel] – konkretes Objekt bleibt konkretes Objekt.** Isoliert aus Vorlage materialisierter Starterdolch mit eigener ID/source.item/delivery_origin: equip legt nur Template-ID im Slot ab und verbraucht Objekt; unequip gibt Template zurück, konkrete Herkunft weg. Explizites use:tool ohne profile:null wird bei exaktem Vorlagennamen Starter Longsword ausrüstbar. Vorlagenwerte übernehmen, Identität/Typisierung/Herkunft nicht ersetzen. Abstrakte tatsächlich fungible Vorlage weiterhin effizient behandeln; keine neue Ausrüstungsarchitektur.

**E6-03 [F, hoch] – getragenes Stück trotz Verkauf.** Kauf eines objektgebundenen Begleiterschwerts für 80 cp erfolgreich, Besitzer PC, Slot des Begleiters unverändert; neue Ausrüstungsinvariante weist Widerspruch nach. Nur freiwilliger autorisierter Besitzwechsel mit tatsächlichem Ablegen in demselben Eventstapel oder bis dahin verweigern. Keine ungefragte Entwaffnung. Gemeinsam mit B.4/5.
**E6-04 [F, bereits oben offener Rest] – Erlösanspruch an übertragener Beute.** **Zustimmung** zum im Etappen-6-Protokoll bereits benannten Rest; unabhängig durch Original-lootEvents bestätigt, nicht als zusätzlicher unbekannter Fehler zählen. Herkunft der konkreten Beute und vereinbarte Erlösbindung gemeinsam erhalten.

Alle wesentlichen Profile-/NPC-/Lootfunktionen (engine.js, npcgen.js, items.js, loot.js, surrender.js) gegenüber dem ursprünglichen Etappe-9-Stand vollständig bytegleich; Equip-/Unequip-Blöcke ebenfalls weiterhin vorhanden. Die E1-Qualitätsprobe war innerhalb der Toleranz (je 1000 Hashschlüssel); keine neue Ausrüstungsbalance. E6-W1 (Boss-/Wächterreferenz) bleibt Entscheidung aus Etappe 6, nicht eigenmächtig Level 5→4 ändern; W2 unter B.1.

#### B.7 Lernen und UI

**E7-01/03 [F, hoch] – tatsächliche Gleichwertigkeit und Unterrichtsbindung.** techniqueSignature sortiert Tags, während Composer primäre Disziplin für Skalierung nutzt. Probe Arcane/Control Ward (INT) vs Control/Arcane (WIL) gleiche Signatur, andersartige Quelle akzeptiert, +15 LP. teachingCommitment nimmt irgendeinen ungenutzten Unterrichtsbeleg desselben qualifizierten Lehrers; konkret Fire Bolt gekauft, Ward gelernt (+30 LP), grantSource akzeptiert danach Lehrerersatz. Mechanisch relevante Gleichwertigkeit und konkret vereinbarte Lektion, echte freie/allgemeine Ausbildung weiterhin zulässig. Keine globale Änderung der für Skill-Dedup verwendeten Signatur ohne Prüfung und kein zweiter Composer.

**E7-02 [F, Rest nach GR1] – ausdrücklich gewählte andere Lernquelle.** Gewöhnliche Tätigkeit ist korrigiert (Zustimmung A). Bei learn-ID + gewähltem falschen anderen Handbuch und weiterhin gehaltenem Original entscheidet learningActivity weiterhin für das Originalziel/Manual. Nur wenn das Original fehlt, greift der neue Gleichwertigkeitsschutz. Die originale growth.js ist unverändert. Auswahl und Quelle bei Widerspruch nicht ignorieren; legitime implizite Fortsetzung und ausdrücklich anderer Lerninhalt trennen, nötigenfalls vorhandene Klärung ohne Lernzeit.

**E7-06 [S, mittel] – Abandon-Auswahl eindeutig.** HUD benutzt für zwei verschiedenartige Ward-Ziele denselben Labeltext und Bestätigungsfrage, obwohl intern die ID korrekt übermittelt wird. Konkrete Technik/Rang/Disziplin/Aspekte/Quelle/LP unterscheiden; kein neuer Bedienpfad. **E7-W1 [B]** Stilfortschritt je Ziel-ID/Tag lässt drei kurze tatsächliche Neuanfänge desselben Ziels dreimal zählen, bekannte Skilltrainings (skill statt goal) fehlen. Keine LP werden wiederverwendet; spätere Klassenentwicklung fachlich prüfen, nicht jetzt umgewichten. Revisionsrest E7-04/05 nur unter B.1.

#### B.8 Kontextschutz F5a/F5b (keine zweite Architektur)

**E8-01/03/07 [F/S, hoch bis mittel] – Pflichtfelder vor Erzeugung und echte Entfalldiagnose.** packPlan schützt erzeugte P-Abschnitte, nicht vorher entfallene Fakten. Originalkorrekturblock: 6 aktuelle Eingänge → nur erste 4 (zusätzlich 400 Zeichen); item-Flag bei "I study the Primer of Ward", "Do I still have the Primer of Mend?", "I drink the healing potion" false trotz relevantem Besitz. Harte Fakten auf 6 und verkürzte aktive Questdaten in NPC-Kampf sind weitere statische Schutzfälle. Der dokumentierte Switch-aus-Rest M-Sem 76/86 statt 86/86 zeigt insbesondere fehlende TRADE HERE NOW-Fakten. Zustimmung zur separaten V3-Budgetkorrektur, keine Gleichsetzung mit semantisch sicherem Rückfall. V2-Schalter darf Packen wechseln, nicht Faktenbasis.
Original-packPlan-Proben: garantiertes S-roster 405 bei flexiblem Budget 400 → K verhungert, keine P-Warnung; 25 kurze present-Einträge trotz Kappe 12 → alle enthalten; Regelvorfilter entfernt tatsächliche Trade-Regel schon bei rulesBudget=0 ohne Diagnose. Kappen/Quoten als echte Grenze oder Richtwert je Quelle bewusst unterscheiden, relevante mechanische Felder nie kappen, Entfälle vor Packer mit Grund erkennen. CATALOG_HEADS ist richtige Registrierung (Zustimmung A), aber keine Laufzeitkappengarantie.

**E8-06/E9-04 [F/S, mittel bis hoch] – Darstellungsstufe nach realer Lieferbarkeit.** selectPeople markiert NAMED als ausgewählt und entfernt aus Kurzkanälen, bevor packPlan ggf. gesamte Karte an Kappe/Budget verwirft; Tam (3 Buchstaben) ohne geschützten NOT HERE-Hinweis. P/X directoryOf schützt mit Mindestnamenslänge 4 nicht Tam und keine ausdrücklich gebundene Quelle eines offenen Lernziels. Isolierter Katalog 19 gehaltene Dinge, learn.1 bindet altes Manual: "I study my primer" nur Name/ID statt Technikprofil; voller Handbuchname schützt. Auch rollenbezogene Auswahl kann im kurzen Personeneintrag ihre notwendigen Merkmale verlieren. Tatsächlich erforderliche ID, Abwesenheit und Lern-/Besitz-/Rollenmerkmale vor Kürzung schützen; gezielte kurze Ersatzstufe bei nicht lieferbarer Vollkarte, tatsächliche Diagnose statt bloßer ausgewählter ID. Kein Wiederaufbau sechs paralleler Kanäle. Kein neues allgemeines Aliasregister; legitime F5b-Auflösung nutzen.

**E9-05 [F/S, mittel bis hoch] – Ortsreferenz und Daten zusammen schützen.** GR1 schützt nun eindeutige Ortsnamenswörter; zusätzlicher Rest: aktive Lieferziele nicht wie Jagdziele im Kandidatenpfad geschützt (bekannter Old Ferry als objective.where gültige ID, ohne Nennung nicht gezeigt). Bei 30 geschützten aktiven Jagdorten bleibt site.29 in PLACES, aber PLACE ANCESTRY kappt seine Population/Kette, außer als extraPlaces/GO-Ziel. Kein natürlicher 30-Vertragsfall behauptet; mechanisch relevante benannte/verfolgte Ziele einschließlich entsprechender Population/Geografie/Sicherheit vor gekappter Historie schützen. Keine neue Reise-/Ortsgenerierung. Konkrete lokale Roster B.2 und Perspektiven B.3 nicht nochmals hier auflisten. Handelsprojektion B.5 einmalig für alle Rollen.

Aktueller Quellabgleich: packPlan, pcLine, tradeHere, whereLines, directoryOf, ancestryIds, selectPeople/witnessed und die relevante Korrektur-/Regelvorfilterung weiter vorhanden; neue optionale Anlass-/Sozialfelder Etappen 10/11 ändern die Abnahmebasis, nicht die Schutzursachen. Ausgewählte Kappenstartwerte (24 PLACES/24 ANCESTRY/16 OBJECTS/6 QUESTS/12 PRESENT), 2400 flexible Tokens und kompakte P/X-Architektur beibehalten. Keine neue Provideranfrage, kein pauschal größerer Verlauf.

#### B.9 Kampfband (E4-05 [S/B])

Explizit gewähltes Zielband bleibt an nominellem Routinggegner verankert; verlässt dieser das Band vor Alarics Aktion, kann trotz anderem legalen Gegner die Aktion konservativ verweigert werden. Kein belegter unzulässiger Angriff. Schutzprobe mit zwei Gegnern und explizitem Band vs. expliziter Person; nur innerhalb bereits entschiedener Bandsemantik, keine neue Reichweite/Geometrie, kein Ersatz ausdrücklich gewählten Einzelziels. U2/U3 weiter beim Nutzer. Kein Blocker ohne tatsächlichen Nachweis.

### C. Abweichende bzw. einschränkende GPT-Bewertungen zu Claudes unverändertem Bericht

#### C.1 ENT-350 – Annahmegrenze im selben Turn (E3-05)

Zustimmung zur neuen sinceTaken-Prüfung für eindeutig frühere Kämpfe. Präzisierung: "in the order of the log" ist in der gegenwärtigen Funktion nur turn/minute und keine tatsächliche Ereignisreihenfolge. Eigene aktuelle Probe am Produktcode 5cfdca91: Tod Turn 2/min100 vor Annahme Turn3/min120 → false (richtig); Tod Turn3/min120 genau wie Annahme → true; surrender mit keiner endOf-Marke → true. Damit ist der enge frühere Turn-Fall korrigiert, nicht zwingend derselbe Zeitpunkt mit Tod vor Annahme, Surrender oder fehlende Marke im **neuen** Record. Kein behaupteter tatsächlich ausgeführter späterer Payout. Schutzprobe exakte Ereignisreihenfolge/ursprünglicher Workevent und neue vs. Altmarken mit B.1/2, bereits verdienter Credit bleibt. Kein neuer Auftrag für historische Migrationsfälle und keine neue Formel.

#### C.2 ENT-333 – Erhalt des zweiten Stücks reicht als Identitätsbeleg noch nicht (E9-03)

Das Ziel aus OBJEKT_ZWEITES_STUECK ist richtig: legitimer zweiter Gegenstand darf nicht nur wegen Namensgleichheit abgelehnt werden. GPT stimmt aber nicht zu, dass das Ausbleiben eines nachfolgenden object.move allein ein ausreichender Beleg für ein weiteres Stück ist. GR1 macht den Dublettencheck bei anwesendem Halter zusätzlich von handedOn abhängig. Damit wird ein zuvor funktionierender Schutz beim bloßen erneuten Melden desselben gehaltenen Stücks aufgehoben. Vorherige Original-objectNew/Reducer-Proben: gleiche Laterne beim NPC ohne in korrekt abgelehnt; gleiche Quelle "at his belt" erzeugt zweite Laterne und speichert freien in_name bei entity-holder nicht; zweimal derselbe Tischfund in demselben Reply erzeugt zwei; entfernter bekannter Gegenstand kann neu erzeugt werden (vollständige Firewall-Erreichbarkeit dieses letzten Falls offen). GR1 lässt nun legitimes zweites Stück bei Hob zu, unterscheidet aber in diesen Restfällen die konkrete Herkunft nicht vollständig. Aktueller handedOn-/sourceKey-/state.objects-Filter weiter vorhanden, neue vollständige Hostbuchung dieser Lockerungsvariante nicht selbst ausgeführt. Keine Rücknahme auf pauschales Namensverbot. Nachweis der konkreten getrennten Quelle/Stückidentität oder tatsächlichen Mehrmenge; legitime Mehrstücke/Stapeln, übergebene alte Ware und entfernte historische Referenz mit denselben Schutzfällen prüfen. Der offene Ort-ohne-Behälter-Entscheidungspunkt oben bleibt offen, nicht von GPT entschieden. Zusammen mit B.4/6, kein zweiter Objektresolver nur für diesen Randfall.

#### C.3 Abnahmestärke der Kontextmessung (E8-W1, E9-W2)

Die positiven Messwerte werden nicht bestritten. Die Aussage "Pflichtfelder 0 verdrängt" ist auf **bereits gebaute** Abschnitte begrenzt; 298 M-P-Vergleiche überspringen eine schon bei BIG fehlende Quelle. M-S prüft ID-Textvorkommen und vorhandenen companions-Abschnitt; M-K-Kandidatenmenge 183→148, M-E irgendeinen RELEVANT-Abschnitt. 86/86 M-Sem ist gute konkrete Positivprobe, aber keine Prüfung sämtlicher Negativ-/Perspektiv-/Autoritätsbedingungen. Kein Widerspruch zur Empfehlung 2400, kein Bedarf für pauschal 3200.

M-L 6,2–8,1 ms ist die isolierte npcContinuity-Skalenprobe, nicht gesamte Kontextaufbau-/Hostzeit. Weitere Vollscans je anwesender Person und Diagnose existieren. 89 moderne F5b-Zustände und 56 natürliche GO-Ziele lösten **keine** Verzeichniskappe aus. M-W ×1,083/×1,062 ist Zählgrößenprobe, kein 5000er realer Chat; Katalogzeichen sind keine tatsächlichen Modell-/Gesamttokens. User22-Auflösungsbelege: 0/4 erfolgreich aufgelöste bekannte Remote-Dungeonraumziele aus Gildenhalle, 0 Duplikate (kann legitime unmittelbare Erreichbarkeitsgrenze sein); Dole kurz/voll je 0 mapped, 1 refused, 0 Duplikate. Nicht als vier/zweimal erfolgreich gebuchte Erreichbarkeit oder als Fehler ohne Kontext zählen. Test mit 21/21 lokal gekappten bekannten Orten positiv, bleibt begrenzte Stichprobe. Kein genereller Nachweis "kein Wissensleck": geerbter Kandidatenfilter lässt widerlegten Ort (known:false) als Kandidat trotz Ausschluss aus knownPlaceIds zu; in Probe wegen anderer Kandidaten nicht gezeigt. Known_name='' und Weltidentität dürfen für X legitime Referenz sein, aber kein Spielerwissen oder automatische Rückkehr. Gezielte B.3/8-Negativproben, keine neue große Langlaufserie.

Der Schluss von durchschnittlich ca. 12.200 geschätzten Narratorinput auf maximalen Gesamtprompt ist nicht zulässig. Unverifizierte Annahme 32768, Output 4096, Eingabe-Richtwert ca. 24000; echte Rollenprompts inkl. World Info, Geschichte, Output-/Reasoningreserve im bestehenden Abnahmeumfang prüfen. Providergrenze nicht als verifiziert ausgeben. Kein /v1/plan und keine persönliche ST-Einstellungsänderung. Etappe 10/11 erhöht einzelne Kontextteile, ihre Gesamtwirkung folgt im separaten Abnahmetor.

### D. Bekannte Entscheidungen und Beobachtungen – keine Doppelbeauftragung

- **E9-W1** Zustimmung zum kompakten Markt. Offene ausdrückliche Ausrüstungsauskunft ohne Verkäufer (gearMarketDue false bei "What are the stats of superior F-Rank armor?" und Kaufabsicht ohne Händler): schon oben Entscheidung; ENT-325 verlangt tatsächlichen Bezug. Gezielt bei echter Anfrage vollständige benötigte Daten, nicht überall Markt und keine neue Wortliste oder Modellrunde. Kompakter X-Markt/PRESENT-Startwert nicht eigenmächtig ändern.
- Die bereits oben dokumentierten E1-W3-a Boss-/Wächterfrage (E6-W1), R8/Return Stone, Geschenkherkunft, weiterer gleichnamiger Gegenstand ohne Container, GEAR MARKET-Regelkontingent 800 und Sozialorientierung 180/270, person.named per ID, Ort mit Namensvariante ("the Pewter"), Planner-Köpfe außerhalb CATALOG, passive-/private-/U3-/S8-Reste bleiben genau dort offen. Keine nochmalige ausführliche Kopie. GPT empfiehlt 2400 und die bisherigen Verzeichniskappen als Messkandidaten, keine zusätzliche Freigabe.
- E4-W1, E6-W2, E7-W1, E3-W1 nur bei derselben Ursache oder späterem passenden Fachpaket, kein je eigener Patch. Kein neues Balance-/Rang-/XP-/Party-/Geometrie-Design. Weitere ursprüngliche Beobachtungs- und Schutzfälle, einschließlich UI/Host, vollständiger Originalbeleg oben; dortige bereits bewusst zurückgestellte Punkte nicht zu neuem Pflichtumfang machen.

### E. Vollständigkeit des Abgleichs / gemeinsame Restzuordnung

| Etappe | Zustimmung bereits oben | Eigenständige bzw. teilweise verbleibende Ergänzung |
|---|---|---|
| 1 (4 Gruppen) | – | E1-01–04 → B.1 |
| 2 (5) | E2-03 (Fenster-seq) | E2-01/02/03 Rest/04/05 → B.2 |
| 3 (6) | E3-02 geschlossen für bringIn; E3-05 teilweise | E3-01 → B.1; E3-03/04/06 → B.2; E3-05 Rest → C.1 |
| 4 (5) | – | E4-01–04 → B.3; E4-05 → B.9 |
| 5 (8) | bekannter Zielort-Preisbeleg; Kaufware- und Gebotsfix fachlich verwandt | E5-01/02/04 → B.4; E5-03/05–08 → B.5 |
| 6 (5) | E6-04 bereits im Implementierungsprotokoll offen, bestätigt | E6-01–03/05 → B.6; E6-04 dort nur Zustimmung/Restzuordnung |
| 7 (6) | E7-02 gewöhnliche Tätigkeit | E7-01/02 Rest/03/06 → B.7; E7-04/05 → B.1 |
| 8 (7) | eigenständige V3-Budget-/Registerkorrekturen | E8-01/03/06/07 → B.8; E8-02 → B.5; E8-04 → B.2; E8-05 → B.3 |
| 9 (6) | legitime Identitätsbindung/Namensworte, Erhalt zweiter Stücke | E9-01/02 → B.3; E9-03 → C.2; E9-04/05 → B.8; E9-06 → B.5 |

Damit sind alle 52 GPT-Kennungen berücksichtigt. Die 15 Claude-Befunde stehen weiterhin ausschließlich in seinem Originalabschnitt; Zustimmung oben ist keine zweite Implementierungsbeschreibung. **Kein separater Auftrag pro ID.** Bei Restkonsolidierung zuerst tatsächlich aktuellen Produktstand nach Etappe 12/13 prüfen; die neun Ursachenbereiche B.1–B.9 bündeln. Wo eine Ursache bereits behoben ist, nur Schutzprobe; wo S/B noch nicht erreichbar belegt, zuerst klein reproduzieren. Rest nicht als neue Nutzerentscheidung behandeln. Grundarchitektur (gemeinsame Eventwahrheit, tatsächliche Etappen, Instanzen, Profile, Lernwege, P/R/S/K, F5b) behalten. Keine neue Engine-/Vertragsversion, keine Produkt-/Register-/Kanonänderung durch GPT, keine Freigabe. Etappe 14 Node/Replay/kleine Hostabnahme und Gegenreview 2 bleiben maßgeblich.

### F. Bestätigte Nutzerentscheidungen S1–S15 für den Korrekturpatch nach .281

**01.12.2026 · ausdrückliche Nutzerentscheidungen im anschließenden GPT-Chat.** Alle zunächst als „offen“ übermittelten Antworten wurden ausdrücklich als Übernahme der GPT-Empfehlungen klargestellt; abweichend gewählt wurden S8-A und S15-A. Damit sind alle 15 Fragen entschieden. Diese Ergänzung beauftragt keine Änderungen innerhalb des noch laufenden .281-Gesamtauftrags. Sie ist die fachliche Vorgabe für den anschließenden konsolidierten Korrekturauftrag, vorbehaltlich der Prüfung des tatsächlich erreichten Produktstands und der Aufwandsgrenze. S-Kürzel sind lokale Entscheidungsreferenzen dieser Ergänzung, keine neuen kanonischen Register-IDs.

| ID | Wahl | Bestätigte Spielregel |
|---|---|---|
| S1 | B | Intelligente Gegner dürfen einen gefährlichen Fernkämpfer gezielt verfolgen, auch wenn ein anderes Ziel erreichbar ist. Instinktive Tiere bevorzugen erreichbare Ziele. Keine Pflichtverfolgung aller Magier, kein Aggrosystem; bestehende legitime taktische Prioritäten, Legalität und Flucht erhalten. |
| S2 | C | Sprint als allgemeine Ganzzugaktion für Spieler, Begleiter und Gegner: zwei legale Distanzbandschritte, dafür weder Angriff noch weitere Aktion. Keine freie Zusatzbewegung; bestehende Geometrie und Grenzen erhalten. Zusammen mit S1 gegen neue dominante Kiting-Strategien prüfen. |
| S3 | A | Vorerst keine Nahkampfbindung, kein Abfangen und keine Gelegenheitsangriffe; zunächst S1/S2 beobachten. |
| S4 | A | Bestehende Fluchtregel und Fluchtmalus unverändert; keine gleichzeitige Balanceänderung. |
| S5 | A | Außerhalb des Kampfes genügt für bewusstes Aufheben von Gegenständen getöteter Gegner der tatsächlich zugängliche gemeinsame Ort. Kein zusätzlicher Annäherungszug, kein Autoloot; Besitz, Hindernisse und Kampfgrenzen bleiben geschützt. |
| S6 | B | Dieselbe Waffenwertetabelle für Spieler und NPCs bei gleichem Rang, gleicher Qualität und gleichem Waffentyp. Keine künstlich schwächeren Werte desselben Profils aufgrund des Trägers. Vorhandene konkrete Profilidentität erhalten; gezielte Balancegegenprobe. |
| S7 | B | Bei der erstmaligen Ausstattung eines Abenteurers wird eine nicht näher spezifizierte Waffe als rangpassende Standardausrüstung behandelt, sofern die Geschichte keine andere tatsächliche Ausrüstung etabliert. Kein Aufwerten bestehender Stücke bei Levelaufstieg, Wiederkehr oder Besitzwechsel. |
| S8 | A | Auch ehemalige Abenteurer erhalten bei erstmaliger Ausstattung rangpassende Ausrüstung; keine zusätzliche Ausschlussregel nur aufgrund des ehemaligen Berufs. Konkret etablierte abweichende Ausrüstung bleibt maßgeblich; kein automatisches späteres Aufwerten. |
| S9 | B | Eine identisch abgelehnte Party-Einladung wird erst bei tatsächlich relevanter Änderung der Bedingungen, Beziehung, persönlichen Situation oder gemeinsamen Unternehmung erneut entscheidbar. Bloßer Ortswechsel oder Levelaufstieg ohne relevanten Bezug genügt nicht. ENT-136/146 beachten. |
| S10 | B | Auch bei dauerhafter gemeinsamer Anwesenheit kann eine bedeutsame spätere gemeinsame Erfahrung einen Persönlichkeitsanker begründen. Keine erzwungene Trennung/Rast und kein Anker allein durch Zeitablauf oder erste Reaktion; bestehende Beleggrenzen D3/D13 erhalten. |
| S11 | B | Soziale Feindschaft und mechanische Kampfhaltung bleiben getrennt. Erst ausreichend belegte tatsächliche Gewaltbereitschaft bzw. legitime Kampf-/Bündnisautorität verändert die mechanische Haltung. Bloße Abneigung oder Drohung ist keine automatische Gewaltfreigabe. ENT-143 erhalten. |
| S12 | A | Lernziele dürfen auch im Kampf ausdrücklich aufgegeben werden; keine neue Sperre, da kein unmittelbarer Kampfwertgewinn. Attributverteilung im Kampf bleibt gesperrt. |
| S13 | B | Händlerangebote sind während der Begegnung verbindlich; bei einer späteren Begegnung darf der Händler einen neuen Preis anbieten. Kein willkürlicher Preiswechsel im laufenden Gespräch, kein festes Zeitlimit, keine automatische Preis-/Lagerwirtschaft; konkrete Annahmen, Restmengen und Preisgrenzen schützen. |
| S14 | B | Geeigneten Anfängerauftrag auf dem Startbrett einer neuen Kampagne garantieren; spätere Bretter spiegeln die regionale Auftragslage wider, ohne erzwungenen L1-Auftrag oder PC-Skalierung. D1a, vorhandene Brettregeln und Einstiegsschutz zusammen prüfen. |
| S15 | A | Lernzielaufgabe weiterhin ausschließlich über HUD und Systembefehl #abandon; kein neuer Freitext-/Planner-Pfad und keine automatische Aufgabe. |

**Zuordnung zum späteren Korrekturpatch:** S1/S2 gemeinsam (User22 U2/U3, KAMPF-09/10); S5–S8 Beute-/Profilpfad (Wirtschaftsreview B8/I1, E1-N1, ENT-363/364); S9–S11 soziale Schicht (Etappe 11, ENT-136/143/146); S13 Handel (Etappe 5, offener Angebotsablauf U6); S14 Brett (QUEST-05, D1a). S3/S4/S12/S15 sind ausdrückliche Erhaltentscheidungen, keine neuen Implementierungsaufgaben. S5/S8 und bereits kanonisch abgedeckte Teilregeln nur ändern, wenn der finale Code tatsächlich abweicht. S1/S2 zuerst mit kleinen Gegenproben auf dem finalen Stand prüfen; falls der allgemeine Sprint eine größere Aktions-/Geometriearchitektur erfordern würde, gesonderten Umfang vorlegen, nicht eigenmächtig vereinfachen oder ausweiten. Historische User22-Simulationen sind Orientierung, kein .281-Balancenachweis.

**Weiteres Verfahren:** Laufende .281-Implementierung, GR2 und technische Gesamtabnahme ungestört abschließen. Erst danach GPT-Abgleich der Etappen 10–13 sowie verbleibender GR1-Ursachen und ein konsolidierter Korrekturauftrag mit den bestätigten Designentscheidungen. Die Registerzuordnung und Kanonpflege auf main mit dem späteren Abschluss abgleichen; keine parallele Registeränderung während Claudes laufender Pflege. Keine Produktänderung, neue Versionsnummer, Provider-/Budgetfreigabe oder persönliche Spielfreigabe durch diesen Dokumentationsnachtrag. Der ursprüngliche Claude- und GPT-Gegenreview bleibt unverändert.

---

## Etappe 12 – Ankerkern G-M0, D1a (Vertrag v2: Aufsuchen und Bergung), I-P0

**Umfang.** Vier Teile, zusammen abgenommen.
- **A – Voraussetzungen und Ankerkern:** R1 (ENT-351), R2, R5, V3 und der stabile exklusive Vertragsschlüssel (`clearKey`, getrennt vom Räumungsbeleg `clearCreditKey` aus Etappe 3). Dazu der Ankerkern G-M0 (`src/v4/anchors.js`, ein gefalteter Bestand `s.anchors` für D und G: Etablierung, Bindung, Fund, Sichtbarkeit je Publikum, Ownership, Validierung) und die gemischte Auswahl G-K4 (`rng.js mixed*`).
- **B – Vertrag und Brett:** D1a-Vertrag v2 am bestehenden Vertragsobjekt (`contract_terms.js`). Bausteine REACH und RECOVER mit den Adaptern DEFEAT und CLEAR (`objectives.js`). Variabler Brettplatz mit Ersatzjagd aus derselben Antwort. Objektbindung über Suche oder `object.new.anchor`. Einrastprüfer in Eventreihenfolge, nie hinter einem Halt. Scheinmarken, volle Abgabe, Validierung, Logschlüssel, Prüfer und Brettprofil-Schalter.
- **C – Abrechnung und Kontext:** Teilabrechnung T1 nur bei ausdrücklicher Wahl oder durch autorisierte Abgabe bei unmöglichem Vollziel. Unmöglichkeit N12 ohne Zahlung, Aufgabe ohne Abrechnung, Bericht N4 (teilweise), Beförderung nur bei vollem Ergebnis. Partyarbeit beim Einrasten und Pool auf den gezahlten Betrag. Kontextzeilen im Register (`contract_scene`), Zielzeilen in Questbereich und HUD, T17-Messung.
- **D – Prompthygiene und Abnahme:** I-P0 und die Abnahme der ganzen Etappe.

Nicht gebaut: Personenanker, Lieferung, Eskorte, Taten, Folgeaufträge, Gegenstandsbelohnung, Fundstätten, Meister, Händler. Keine Balanceänderung, keine Save-Migration, kein Zusatzaufruf, keine Wortliste über Prosa. Narratorvertrag unverändert.

**Festlegungen.**
- Typbezeichnung der Ortsanker: **`site`** (`anchors.js SITE`; geschlossene Liste nach Fachplan G §2.2).
- Brettversion: **`board-5.6`**.
- Lohnorientierung R-A als [X]-Inhaltswerte: `rules.guild.board.variable`, reach 0,6–0,8, recover 0,7–1,0.

**Befunde und Rot/Grün.**

| Befund | Status | Test |
|---|---|---|
| R1/ENT-351 Brettwissen | bestätigt, behoben | `r281_anchor_core` T1, rot an 502b4c76 (4 Teilursachen) |
| R2 Statusübergänge | bestätigt, behoben | `r281_anchor_core` T2, rot |
| R5 Reset-Objekte | bestätigt, behoben | `r281_anchor_core` T3, rot |
| V3 Laufzeitleser, stabiler Schlüssel | bestätigt, behoben | `r281_anchor_core` T6, rot |
| G-M0, G-K4 | neu | `r281_anchor_core` T4 (TG01–TG03), T5 |
| D1a Vertrag v2, Brett, Einrasten, Bindung, Marken, Abgabe, Schalter | neu | `r281_contract_v2` T1–T6 |
| D1a T1, N12, O4-C, N4, N14, §10, Register, Zielzeilen, T17 | neu; K1.1 Halbabrede bestätigt (Doran 25 statt 12), behoben | `r281_contract_settle` T1–T6 |
| I-P0 | bestätigt, behoben | `r281_prompt_hygiene`, rot an base280 |
| Gemeinsame Abnahme T16 | neu | `r281_d1a_acceptance` |

**I-P0** (Fachplan I §3, Beleg 02; ENT-227/286/287/202).

Pflichtstellen:
- `guild.js`, Beispiele zu task und desired_end_state: jetzt Platzhalter `<creature>`, `<place>`, `<what the client needs>`; gilt in allen Profilen und in den A- und C-Prompts.
- Lieferbeispiele: `<name>`, `<role>`, `<exact place>`, `"<role> at <place>"`, `"deposit at <place>"` (ENT-287).
- `deltas.json`, Beispiel bei quest.ready alternative: „the last of them fled for good“.
- `rules.json`, Stadt bei Tag: „travellers from other realms in their own dress“ (ENT-286 A).

Wahlstellen:
- Planner: „I go to the healer and hand her the basket“.
- Interpreter: „smoked fish“ und „Six of the fish, please.“

Am Ausgangsstand standen die Motivwörter in Brett A, C und Zählprofil, im Extractor, im Planner, im Interpreter und im Stadttext; jetzt in keinem davon. Die Formwörter, die Regel gegen Platzhalter-Empfänger, die 15 Interpreterbeispiele und der A/C-Unterschied von genau 2 Regeln bleiben. Kein Test band die alten Texte. Die Wirkung auf die Promptlänge ist klein: Brett-System −35 Zeichen (mit Lieferzeilen −76), Extractor −10, Planner −2, Interpreter +1, Stadttext +26 (dynamisch, kein Cache-Präfix).

**T17-Messung** (estimateTokens, in Klammern Zeichen/4; Stand nach I-P0):

| Messgröße | variabel | Zählprofil | Grenze |
|---|---|---|---|
| Brett-System | 3.071 (3.301) | 2.357 (2.533) | Zuwachs +714 (+768) ≤ 800 |
| Nutzerteil | 346 | 251 | ≤ 600 |
| Antwort kompakt | 606 | 439 | ≤ 1.000 |
| Antwort lang | 1.458 | – | ≤ 1.600 |

- Aufrufkappe des Bretts: 3.000.
- Abnahmeprobe: genau ein Brettaufruf; Planner einmal je Nachricht, Extractor einmal je Antwort; keine weitere Anfrageart.
- Die echte Generatorantwort ist ohne Provider nicht gemessen.

**Abnahme (Prüfraster, A3).**

| Fall | Beleg |
|---|---|
| T01 | v2 T1, Abnahme §1 |
| T02 | statisch: variables Profil = Zählprofil .280 (offene Schwierigkeit, Einstiegsjagd als Leitlinie) |
| T03 | v2 T2, Abnahme §1 |
| T04 | D1b; in D1a ist die Sache vor der Bindung unsichtbar, nur der Ort ist nach dem Lesen `reported` |
| T05 | `quest.detailed` hängt nur eine Notiz an; Abnahme §2 |
| T06 | v2 T3/T4, Abnahme §3 |
| T07 | v2 T3/T5, Abnahme §4 (ohne Eigentümerfeld, siehe offen) |
| T08 | v2 T3/T5 |
| T09–T11 | settle T1, Abnahme §5 |
| T12 | settle T2 |
| T13 | settle T1 |
| T14 | settle T4/T4b |
| T15 | settle T1, v2 T3, Abnahme §3/§6 |
| T16 | Abnahme |
| T17 | settle T6, Abnahme §8 |
| D/G-Gegenfälle | anchor_core T1/T3/T4, v2 T2–T5, settle T1/T2 |
| TG01–TG03 | anchor_core T4, v2 T2 |
| Ergänzung 1 | anchor_core T1–T3/T6; Fremdräumung und deferred Reset in Etappe 3 (`r281_dungeon_lifecycle`) |
| Ergänzung 2 | v2 T4/T5, anchor_core T4, `r281_use_ammo` T1/T4, `r281_trade`; Übergabe an die richtige Person ist D2 |
| Revision und Reload | `whole()` in allen Hostläufen |

`r281_d1a_acceptance` spielt Folgendes in einer neuen Kampagne durch:
- Brett mit geskripteter Antwort, Anker, Annahme, Ankunft mit Einrastung.
- Swipe und Regenerate der Ankunft.
- Fund über das Ankerfeld, Teilabrechnung nur auf Wahl.
- Regenerate der Abrechnung und Rücknahme der Nachricht.
- Speichern, Laden, Fortsetzen.
- Prüfer, Validierung und Fold.

**Neue Tests:** `r281_anchor_core` (6), `r281_contract_v2` (6), `r281_contract_settle` (7), `r281_prompt_hygiene` (1), `r281_d1a_acceptance` (1).

**Angepasst mit Begründungskommentar:** `patch841`, `patch_f_progression`, `patch_run14_board`, `user08_entry_board`, `gen35_ownership`, `r281_context_register`. Grund sind ENT-117/351 bzw. die neue Quelle `contract_scene`; die Byte-Digests der alten Packung sind unverändert.

**Ausgeführt:**
- Etappentests und Schutztests (`user09_10_daily`, `r281_context_*`, `r281_hint_slot`, `r281_c1–c3`): 81/81 grün.
- Guild/Board/Quest/Dungeon/Party/Kontext per Namens- und Importgrep: 60 und 74 Dateien grün.
- An die geänderten Prompttexte gebundene Tests (`v4_agency`, `planner_c*`, `c66x`, `regressions_0928`, `fixes_4_1_5` u. a.): grün.
- Nicht ausgeführt: Replay und gesamte Suite (Etappe 14), Präfix-Smoke (braucht ST-Live).

**Schalter:** „Variable board slot (new Guild boards)“ (`boardVariable`, Standard an). Er wirkt nur auf neue Bretter. Ist er aus, gilt `count_hunt_clear` mit den Regeln von board-5.5 und den I-P0-Beispieltexten. Laufende Verträge v2 laufen über dieselben Handler weiter.

**Vertragsversionen:**
- board-5.5 → **board-5.6**, einmal; I-P0 ohne weitere Anhebung.
- Nur Notiz erweitert:
  - delta-1.20 (B: `object.new.anchor`; D: I-P0-Beispiel);
  - extract-5.31 (B, D);
  - cmd-1.10 (C: `quest.turn_in.partial`);
  - plan-c0.3 (C, D).
- interp-4.6 unverändert, nur ein Kommentar.
- Narratorvertrag, ENGINE_VERSION, Manifest und package.json unverändert.

**Entscheidungsbedarf:**
- GPT-D-04: XP-Aufteilung bei teilweise überlappenden Mehrzielverträgen.
- Etagenbindung von Ankerorten in Dungeons; derzeit werden sie abgelehnt.
- §8.5: „Status gebundener Anker“ als eigenes Thekenwissen (es fehlt eine Faktform).

**Offen:**
- T07 „Eigentümer Auftraggeber“ ist nicht als Objektfeld gebaut: Objekte haben keinen Eigentumsbegriff, und ein solches Feld hätte keinen Leser.
- T02 ist wörtlich nur im nicht offenen Profil eine Pflichtprüfung.
- UI-Knopf für die Teilabrechnung (P3) fehlt.
- Die quest.close-Beschreibung in `deltas.json` ist unverändert; die Firewall lehnt failed bei Verträgen v2 ab.
- Statisch, nicht ausgeführt: Reihenfolge Teilabrechnung vor Aufgabe in einer Nachricht; Fold-Ergänzung von `q.clear`; READY-Marke nach Besitzverlust.
- Echo-Beobachtung der neuen Weltbeispiele aus Teil B und der alten I-P0-Motive in den nächsten Läufen.
- Etappe 14: Replay-Fingerabdrücke und Prompts (board-5.6, I-P0) in `accepted_r281.json` einordnen.
- G-K4 hat noch keinen Nutzer.

---

## Etappe 13 – Siedlungseigenart G-K2 / I-P3 (Startstädte zuerst)

**Umfang.**
- **Inhalt:** `content/lore.json` `locations[].character` für Ashbridge, Alderwatch und Glassmere (Beleg 04 §4.1–§4.3) sowie für Asterhall und Blackgate (§4.5, §4.6). Alle wörtlich unverändert; ein maschineller Vergleich mit den JSON-Blöcken aus Beleg 04 ergab Gleichheit.
- **Schema:** `schemas/lore.schema.json` um `character` ergänzt (ENT-304, Beleg 04 §6 Schritt 8):
  - geschlossene Felder;
  - Pflicht `specialty` sowie `landmark` oder `custom`;
  - `trades` nur aus den Engine-Gewerben;
  - `on_adventurers` aus der geschlossenen Liste.
  Die Länge ≤ 140 prüft der Test.
- **Weggelassen (offener Punkt):**
  - **Crownheart:** Der Brauch „every Restday“ setzt die Wochentagsnamen voraus (ENT-279, I-P1); sie sind nicht im Produkt.
  - **Cinder Throne:** „kobold trading halls“. Kobold ist im Produkt ein Goblin-Alias; I-P8a und M-S1/M-S2 sind offen.
  - **Thornheart:** Die Prämisse „keine Gildenhalle, keine Engine-Gewerbe“ gilt im Produkt nicht (`seat` hat die Größe city, SETTLEMENT LIFE nennt alle Stadtgewerbe; trifft auch auf Cinder Throne zu). Die Sapienzdarstellung ist offen.
- **`src/v4/settlement.js`:**
  - `settlementCharacter`: einziger Lesepunkt (ENT-221).
  - `settlementVisited`: abgeleitet. Nur `reported`/`unknown` gelten als unbesucht; Startwissen ohne Status gilt als besucht.
  - `characterOccasion`: Ankunft = letztes autorisiertes GO ohne Halt in eine andere Siedlung; Start = erster Story-Zug in der Startsiedlung.
  - `characterLine`: Erstbesuch mit purpose, specialty, landmark, custom, einer Druck-Saat über `mixedIndex(seed:id:pressure)` (ENT-295) und Haltung; Kurzform mit landmark und custom.
- **`src/context.js`:** Zeile direkt nach SETTLEMENT LIFE; nur C-Pfad, nicht im Kampf, nicht bei #system.
- **Register:** neue Quelle `settlement_character` (K, welt, Kappe 160; travel 3, default 2, combat/system 0).
- **Nicht geändert:** keine neuen Events, kein gespeichertes Feld, keine Save-Migration, kein Modellaufruf, kein Pflichtzug, keine Wortliste, keine Balanceänderung. Lorebook, Narratorvertrag und UI unverändert.

**Verhalten (TG25).**
- **Erstankunft:** volle Zeile in dem Zug, dessen GO hineinführt. Der Block entsteht vor der Ankunftsbuchung.
- **Wiederkehr von außen:** Kurzform.
- **Innerhalb der Siedlung:** keine Zeile.
- **Startstadt:** gilt durch Startwissen als besucht. Erster Story-Zug und jede Rückkehr bekommen die Kurzform, nie eine Erstbesuchszeile.
- **Ältere Kampagnen** (Welt von Beginn bekannt): alle Inhaltssiedlungen bekommen die Kurzform; Laden und Weiterspielen ohne Migration.
- **Revision:**
  - Regenerate und Swipe liefern dieselbe Zeile.
  - Eine zurückgenommene Ankunft nimmt den Besuch mit.
  - Reload ist zustandsgleich.
  - Die Ankunft wird 1× gebucht (bestehendes `visitEvents`).

**Rot/Grün.**
- Neue Mechanik, daher Sollnachweis: `r281_settlement_identity` 3/3.
- An base280 ausgeführt: strukturell rot (ERR_MODULE_NOT_FOUND); die Datei ist dort wieder entfernt.
- `r281_context_register` mit Begründung angepasst:
  - `LEGACY_ORDER` um `settlement_character` ergänzt;
  - Digests b16-rogue-sale#5@1400/@600 neu. Das ist der erste Story-Zug in Glassmere: +51 Tokens Kurzform, sonst unverändert; `lore` fiel schon vorher weg.

**Messung (`estimateTokens`).**

| Siedlung | voll | kurz |
|---|---|---|
| Alderwatch | 130 | 67 |
| Glassmere | 111 | 51 |
| Ashbridge | 120 | 50 |
| Asterhall | 98 | 49 |
| Blackgate | 95 | 46 |

- Planwerte waren 25–45 (voll) und 12–18 (kurz). Allein die unveränderten Inhaltsfelder umfassen 60–100 Tokens.
- Ankunftszug Blackgate: v2 2.400 (travel) 1.031 → 1.125, alt 1.400 1.030 → 1.125. Nichts anderes wird verdrängt.
- Bei Flex-Budget 0 weicht die Zeile; alle P-Abschnitte bleiben.
- Korpus (b16-rogue-sale, b17-mage, b17-rogue, User21; 327 Züge): 21 Züge mit Zeile, alle Kurzform; im Mittel +3,25 Tokens je Zug.

**Neue Tests.** `tests/v4/r281_settlement_identity.test.js` mit 3 Tests:
- Inhalt und Schema mit Ablehnungsprobe;
- TG25 als gemeinsame Projektions- und Revisionsprobe, dazu der Vergleich der Welt ohne Eigenart (gleiche Events, gleicher Zustand);
- Kontextmessung.

**Ausgeführt.**
- `r281_settlement_identity` 3/3.
- `r281_context_register` 13/13.
- 52 betroffene Dateien 523/523: per grep, dazu r281_context_*, hint_slot, b2, prompt_hygiene, d1a_acceptance, invariants, mutations, b278_camp, c665, location190_*, unit/content, unit/lorebook u. a.

**Fingerabdruckwirkung für Etappe 14.**
- Kein neues Event und kein Zustandsfeld. Replay-Record-Fingerabdrücke sowie Welt- und Ausgabe-Hashes des Modern-Replays bleiben unverändert; im Test belegt.
- Erzähler-Prompt-Hashes ändern sich in zwei Fällen:
  - im ersten Story-Zug von C-Pfad-Kampagnen in Ashbridge, Alderwatch oder Glassmere;
  - in Zügen mit autorisiertem GO von außen in eine der fünf Siedlungen.
- Modern-Replay nicht ausgeführt.
- `content/lore.json` geändert; Manifest und Content-Version folgen in Etappe 14.

**Schalter.** Keiner.

**Vertragsversionen.** Unverändert: extract-5.31, delta-1.20, cmd-1.10, board-5.6, plan-c0.3. Narratorvertrag unverändert.

**Entscheidungsbedarf.**
1. **Startstadt beim Kampagnenstart:**
   - Gebaut ist die Kurzform (Auftrag „gilt als besucht“).
   - Folge: specialty, purpose, Druck-Saat und Haltung der Startstädte erreichen den Erzähler nie. Das betrifft auch das Aal-Gegengewicht aus ENT-202.
   - Alternative: die volle Zeile im ersten Story-Zug; dafür genügt eine einzige Bedingung.
2. **Lorebook #47–#49:** Beleg 04 verlangt die gleichzeitige Anpassung, der Auftrag schließt sie aus. Mit der Kurzform ist der Widerspruch klein (Wahrzeichen und Brauch gegen „local details remain open“). Mit voller Startzeile wäre er direkt.
3. **Crownheart, Cinder Throne, Thornheart:** nach I-P1 bzw. nach einer Regel für Monstersitze (Gewerbe, M-S) übernehmen, oder die Entwürfe anpassen.
4. **Zeilenlänge (~3× Planwert):** Kürzen wäre eine Entscheidung, etwa beim Erstbesuch nur landmark oder custom (Beleg 04 §3, Tabelle) oder ein kürzerer Schlusssatz.

**Offen.**
- Organischer Katalog (O-G12-A): laut Auftrag ausgeschlossen.
- UI Orts- und Journaleintrag: nicht im Auftrag.
- `institutions`, `site` und `trades` sind nur Inhalt und werden noch nicht gelesen.
- Bei mehrzügiger Reise steht die Zeile je Zug mit GO dorthin, bis die Ankunft gebucht ist. Nur statisch geprüft.
- Modern-Replay, `npm test` und `replay:check` in Etappe 14; Gegenreview 2 steht aus.

---

## Gegenreview 2 – Befunde und Korrekturen

**Verfahren:** Drei unabhängige, ausschließlich lesende Reviewer mit frischem Kontext, ohne Zusammenfassung des Implementierers und ohne Zugriff auf dieses Protokoll, Commitnachrichten oder Fremdreviews. Schwerpunkte und Diffs: (1) Vertrag v2 und Anker, `3fc13988..fdb3ae4c` (7 Befunde); (2) Hinweisplatz und soziale Schicht, `3fc13988..fdb3ae4c` (10 Befunde); (3) Querschnitt über alle Etappen 1–13, `502b4c76..fdb3ae4c` (3 Befunde; einer davon deckt sich mit Nr. 2, daher Nr. 2/18). Die Korrekturen liefen in fünf aufeinanderfolgenden Gruppen im selben Arbeitsbaum. Rot ist je Ursache an einem HEAD-Abzug bzw. einer Vorstand-Kopie nachgewiesen, die danach gelöscht wurden. Gegenprobe des Orchestrators nach der Runde: alle `r281_*` plus Namens-Grep guild/board/quest/dungeon/party/trade/catalog/context/hint/pulse/npc/settlement/travel/items/equip/loot/learning und `user09_10_daily`, 105 Dateien, 868/868 grün.

**Umfang.** 20 Befunde (Nr. 2 und Nr. 18 sind derselbe Fehler), in fünf Gruppen am Arbeitsbaum über fdb3ae4c bearbeitet. Jeder Befund wurde mit einer ausgeführten Probe (Reviewer-Probe oder eigene Probe) geprüft und nur der bestätigte Teil minimal behoben. Rot/Grün gibt es je Ursache in fünf neuen Testdateien. Keine Versionsanhebung, keine Balanceänderung, keine Save-Migration, kein Zusatzaufruf, keine Prosa-Wortliste, kein neuer Schalter. Narratorvertrag und content/* sind unverändert.

| Nr. | Befund | Status | Beleg/Test |
|---|---|---|---|
| 1 | quest.ready v2 bucht Partyanspruch; Hälfte vom Ausschreibungslohn | bestätigt, behoben | finishReady v2 nur Erinnerung; settleQuest Hälfte = floor(gezahlt/2); `r281_gr2_settle` |
| 2/18 | Getragenes RECOVER-Objekt „gone for good“ → failed | bestätigt, behoben | anchors.js wornByPc/goneForGood; Abgabe legt ab; Prüfer; `r281_gr2_anchor` |
| 3 | „Teilstufe abrechnen und aufgeben“ abseits der Halle | bestätigt, behoben | abandonGuild wartet nur bei abrechenbarem Turn-in; `r281_gr2_settle` |
| 4 | Ankerbindung prüft Halter nicht | bestätigt, behoben | Halter pc/anwesend/Suchbereich auf Ortslinie (D §6.3); Prüfer; `r281_gr2_anchor` |
| 5 | Neuausschreibung nutzt abgegebenen/zerstörten Anker | bestätigt, behoben | variableListingWhy → Ersatzjagd (§5.3); `r281_gr2_anchor` |
| 6 | HUD sperrt T1 bei unmöglichem Vollziel | bestätigt, behoben | contractSettlement in action_input/panes; `r281_gr2_settle` |
| 7 | Ungelesene Ausschreibung angenommen → Ort unbekannt | bestätigt, behoben | acceptContract bucht board.shown + place.updated; `r281_gr2_anchor` |
| 8 | Absprache doppelt (B und C) | bestätigt, behoben | ein Schlüssel agreement:&lt;id&gt;@&lt;status&gt;; `r281_gr2_hint` |
| 9 | Panelzüge buchen Hinweis samt Sperre | bestätigt, behoben | panelUnlessOpen (intern); `r281_gr2_hint` |
| 10 | Gefahrenfenster der Szene mit Hinweis | bestätigt, behoben | dominates(w); Logscan-Invariante; `r281_gr2_hint` |
| 11 | Einladungssperre löst sich durch Ort, Stufe, fremden Auftrag | bestätigt, behoben | Schlüssel {status, goals, terms, own}; Altschlüssel ohne Migration; `r281_gr2_social` |
| 12 | Geheimer Wohnort oder Beruf im Personenhinweis | bestätigt, behoben | visibility !== 'secret'; `r281_gr2_hint` |
| 13 | Envelope verspricht Feindschaft durch Worte | bestätigt, behoben | Wortlaut „harm or hostility in deed“; `r281_gr2_social` |
| 14 | Kurze Rast beginnt neue soziale Spanne | bestätigt, behoben | Rast zählt mit Dauer, Nacht immer; `r281_gr2_social` |
| 15 | Drei optionale Anlasszeilen | bestätigt, behoben | höchstens 2, Motivzeile weicht (F §3.7); `r281_gr2_hint` |
| 16 | Plan im Journal ohne Gehörtsein | teilweise bestätigt | gehört nur vor dem Gehen (spokeBeforeLeaving); „außer Hörweite“ → Entscheidung; `r281_gr2_social` |
| 17 | Planfenster zur Abfahrts- statt Ankunftszeit | bestätigt, nicht behoben | Ankunftsminute nicht deterministisch; als Grenze kommentiert; Probe p17 |
| 19 | Katalog zeigt nach Teilkauf volles Los | bestätigt, behoben | trade.js leftText (aus context.js verschoben) für Katalog und TRADE HERE NOW; Katalogposition mit sold/left; `r281_gr2_catalog` |
| 20 | CONTRACT_V2_RULES widerspricht Teilabrechnung | bestätigt, behoben | Wortlaut wie cmd-1.10-Notiz; `r281_gr2_settle` |

**Nr. 19 (Gruppe 5) im Einzelnen.** Reviewer-Probe lot.mjs: vorher „3 for 9 cp“, nachher „1 left, 3 cp for them“. Eigene Probe p19_lot.mjs: Die Plannerprüfung (acceptanceWhy auf dem Katalogangebot) lehnte den richtigen Restpreis mit „agreed price 3 cp differs from this offer's 9 cp“ ab, nachher nicht mehr. Fix: Positionen mit line.sold &gt; 0 (nicht beim Manual-Bestand der Gilde) tragen im Katalog sold und left. catalogText zeigt left; der Extractor-Katalog nutzt denselben Aufbau. Los und Preis bleiben die Wahrheit. Eine Menge über den Rest lehnt weiter nur die Buchungsgrenze ab. Rot an einer Vorstand-Kopie (catalog.js und interpret.js aus HEAD), grün am Arbeitsbaum.

**Angepasste bestehende Tests (mit Begründungskommentar).**
- `r281_b2` (Nr. 8): Ein Versprechen hat jetzt den Schlüssel `agreement:…@open` statt `thread:…@1`, weil eine Sperridentität für B und C gilt (B §2.4, C §4.7).
- `r281_c3` B-03 (Nr. 11): Ein fremder Auftrag sperrt weiter; ein Auftrag mit giver Brenna fragt erneut. Die Altschlüssel-Prüfung läuft über sameInvitationSituation.
- `r281_c1` T5 (Nr. 14): Eine 30-Minuten-Rast getrennt beginnt nichts mehr, eine 150-Minuten-Rast schon.
- `planner_c4` (Nr. 13): Envelope-Zeile und Korrektur-Regex an den neuen Wortlaut angepasst.
- `r281_context_register` (Nr. 13): 14 Digests der F5a-Altpackung neu erfasst. Gegenprobe: Mit dem alten Wortlaut passen alle.

**Neue Tests.** `r281_gr2_settle` (4), `r281_gr2_anchor` (4), `r281_gr2_hint` (5), `r281_gr2_social` (4), `r281_gr2_catalog` (2), zusammen 19 Tests.

**Ausgeführte Tests (Rundenabschluss).**
- `r281_gr2_*`: 19/19 grün.
- Alle `tests/v4/r281_*.test.js` (41 Dateien): 205/205 grün.
- Breiter Schutzsatz, 185 Dateien und 1969 Tests, alle grün in rund 51 s. Er besteht aus:
  - allen r281-Dateien,
  - dem Namens-Grep guild/board/quest/dungeon/party/trade/catalog/context/hint/pulse/npc/settlement/travel/items/equip/loot/learning über alle Testverzeichnisse,
  - dem Inhalts-Grep nach Katalog- und Handelsfunktionen,
  - `user09_10_daily`.
- Volle Suite und Replay sind nicht ausgeführt (Etappe 14).

**Schalter.** Keine. panelUnlessOpen ist ein interner Aufrufparameter.

**Vertragsversionen.** Keine angehoben: extract-5.31, delta-1.20, cmd-1.10, board-5.6, plan-c0.3. Die Notizen von plan-c0.3 und extract-5.31 sind um Nr. 19 erweitert (OFFERS zeigt nach Teilkauf den Rest; Codekommentar). Unverändert: Narratorvertrag, envelope-1, ENGINE_VERSION, Manifest, package.json.

**Entscheidungsbedarf.**
- (1) Hälfte-Abrede, beim Austritt vestiert, Vertrag endet danach ohne Zahlung: Bleibt der Anspruch als Schuld stehen?
- (8) Ist eine neu verhandelte offene Absprache eine neue Version (ENT-92)?
- (16) „Außer Hörweite“ ohne typisierte Quelle: bräuchte ein Extractor-Feld (delta-Vertrag).
- (14) Mindestdauer einer Rast für eine neue Spanne: bräuchte eine neue Zahl.
- (17) Ankunftsintervall statt Aufbruchszeit: neue Präferenzregel.

**Offen für Etappe 14.**
- Suite, Replay und Modern-Replay-Fingerabdrücke (Envelope-Wortlaut Nr. 13, OFFERS-Rest Nr. 19).
- Nr. 19: Eine Objektzeile, deren gezeigtes Ding ohne vorherigen Teilkauf weg ist, steht im Katalog weiter als volles Los. TRADE HERE NOW lässt sie aus, die Buchung lehnt ab. Nicht Teil des Befunds.
- Nur statisch nachvollzogen:
  - Teilabrechnung eines getragenen RECOVER-Objekts,
  - kombinierter Wunsch mit Gilden-Kandidatenziel,
  - Panelzug über prepareGenerationAsync,
  - Geschwisterort bei der Ankerbindung.
- Hindernisfenster der Szene trägt weiter einen Hinweis (C §8.3).
- FITS.danger ist unerreichbar.
- Importzyklus anchors.js → contract_terms.js (TDZ, nur bei Erstimport von anchors.js).
- Der Prüfer kennt alte Array-Einladungsschlüssel nicht.
- Der Plan-Hörtest hängt von der Reihenfolge der Deltas ab.
- Die Notiz q.ready/„Outcome achieved“ bei der v2-Erinnerung (Etappe 12) ist nicht geprüft.

---

## Etappe 14 – Abschluss

**Version.** 4.3.0-c.6.6.281 in `manifest.json`, `package.json`, `ENGINE_VERSION` (`src/util.js:6`), `NARRATOR_CONTRACT_REVISION` (`src/util.js:9`) und in der Revisionszeile von `content/narrator/Avereth_Narrator_Contract_v4.txt`. Der Vertragstext ist sonst gegenüber Etappe 11 unverändert. Endstand der Verträge: extract-5.31, delta-1.20, cmd-1.10, board-5.6, plan-c0.3, envelope-1. In Etappe 14 wurde keine Vertragsversion angehoben.

**Volle Node-Suite (`npm test`), genau zweimal ausgeführt:**
- **Erster Lauf** am Stand GR2 plus Versionsanhebung: 4213 Tests, 4211 grün, 2 rot. Beide roten Tests stehen in `tests/replay/replay.test.js` (Fingerabdrücke, siehe unten); sonst war nichts rot. Laufzeit 1:52 min.
- **Behebung:** neue Replay-Abnahmeliste `accepted_r281.json`, gezielt mit `tests/replay/*.test.js` geprüft (89/89). Keine Produktänderung.
- **Finaler Lauf** am Stand dieses Commits: **4215/4215 grün**, 0 rot, 0 übersprungen, Laufzeit 1:56 min. Gegenüber dem ersten Lauf kamen zwei Tests hinzu: `r281_campaign` und der neue Listentest in `replay.test.js`.

### Suite (erster Lauf) und Replay

**Erster voller Lauf** am aktuellen Stand mit Versionsanhebung (Orchestrator): 4213 Tests, 4211 grün, 2 rot. Beide roten Tests stehen in `tests/replay/replay.test.js`:
- „A1/C …“: Fingerabdrücke angenommener Records geändert bzw. Records neu abweichend.
- „C review …“: `b19-mage#13` hat nicht mehr den .280-Fingerabdruck.

Sonst war nichts rot.

**Ermittlung.** Mit `tools/replay/replay.mjs` lief der Vollkorpus (10 Läufe, 2235 Fälle) je einmal mit der .281-Engine und mit der .280-Engine (Worktree `base280`, 502b4c76). `replay.mjs` und `contract_*` sind seit 502b4c76 unverändert.
- Das .280-Replay ist fingerabdruckgleich mit der Kette `accepted_r280.json`: 1473/1473 akzeptiert, 0 offen. Es dient damit als Vorstand.
- .281 gegen die Kette: 1478 Abweichungen zur .126-Baseline, davon 1095 unverändert akzeptiert und **383 offen**. Davon sind 378 geänderte akzeptierte Records und 5 neu abweichende (b17-rogue#16, b17-rogue#20, b17-warrior#110, b17-warrior#212, b19-warrior#70); 0 stale.

**Nachweis für alle 383 Records**, nicht nur je Klasse:
- 367 Records ergeben nach gezieltem Entfernen genau der benannten Änderung wieder ihren previous-Fingerabdruck.
- 16 Records wurden pfadweise gegen ihren .280-Record geprüft: Es weicht nur die benannte Ursache ab. 10 davon sind zusätzlich bis zum previous-Fingerabdruck wiederhergestellt.
- Keine Abweichung ist unerklärt. Kein Produktfehler, keine Produktänderung.
- (a) und (b) haben keine Produktänderungen gemacht (git diff: unter `src/` nur ENGINE_VERSION und Revision).

| Klasse (.281-Ursache) | Kat. | Records | Stichprobe | was abweicht | Nachweis |
|---|---|---|---|---|---|
| Etappe 4 V1, cmd-1.10 activity.watch/shelter | protocol | 149 | b16-rogue-sale#55 | `watch: null`, `shelter: null` im interpretierten Kommando | Entfernen → FP (144; 5 einzeln) |
| Etappe 12 C, cmd-1.10 `quest.turn_in.partial` | protocol | 58 | b17-mage#53 | `partial: null` | Entfernen → FP (58) |
| GR1 ENT-311 (Reise-Etappe) | protocol | 115 | b16-rogue-sale#13 | `auth.pulse.leg` | Entfernen → FP (114; 1 einzeln) |
| delta-1.20-Echo (E11 regard, E12 anchor) | protocol | 13 | b17-rogue#218 | `regard: null` bzw. `anchor: null` im Item abgelehnter memory/object.new | Entfernen → FP (13) |
| Etappe 3 B1/V5, Dungeoninstanz | protocol | 6 | b17-rogue#178 | `instance` l1c1 (+`cycle`) an established/part/slot/cleared | Entfernen → FP (6) |
| Etappe 6 A S3, Profil-Schnappschuss | protocol | 11 | b19-rogue#41 | `item.equipped.item.profile` | Entfernen → FP (11) |
| Etappe 10 2F/2D und Etappe 11 C-2, Hinweisplatz | semantic | 89 | b17-mage#207 | IF-IT-FITS-Zeile `occasions`, `auth.hint`/`auth.pulse.hint` (B 14, C 75) | Entfernen → FP (88; 1 einzeln) |
| Etappe 10 2A/2B, Weltbeleg/Spielart/Ortsmotiv | semantic | 24 | b17-warrior#193 | `anchor`/`cue`/`place_motif` offener Fenster; p, roll, kind gleich | Entfernen → FP (24) |
| Etappe 5 U4, unbelegte Grenze (Text) | semantic | 2 | b17-warrior#267 | `no_price` → `limit not proven`, Zeilentext; Status gleich | Pfadvergleich .280 |
| Etappe 5 B5/S4, Positionen | mechanical | 20 | b17-warrior#75 | `offer.closed.lines`: Rest bleibt offen. Folge in #143: Ablehnung des Rests resolved und `declined` statt „no open offer“ | Entfernen → FP (19); #143 per Pfadvergleich |
| Etappe 5 B5/B16, Handbuchbestand | mechanical | 2 | b19-mage#171 | kein `offer.closed` des Gilden-Handbuchangebots | Wiedereinsetzen → FP (2) |
| Etappe 6 E1-W3 (W3-a) | mechanical | 21 | b17-mage#71 | Räumung 5/standard statt Generatorwert, `quest.audit`, Brettzeile „quest level 5“; Lohn gleich | Rückrechnen aus audit → FP (21) |
| Etappe 12 A R1/ENT-351, Brettwissen | mechanical | 15 | b17-warrior#159 | Jagdort bei Buchung `unknown`; bestätigtes Lesen → `place.updated` reported (Gildenaushang) | Rücksetzen → FP (15) |
| Etappe 11 C-1 ENT-143, Gewaltgrenze | mechanical | 7 | b17-warrior#212 | Haltung ohne Kampfhaltung → `attitude_social` statt relation.set/changed; ID-Zähler | Wiederherstellen → FP (7) |
| Etappe 5 U4 und GR1 ENT-360/361, Kauf am Ziel | mechanical | 2 | b16-rogue-sale#79 | pending statt arrive_and_price, kein `decision.opened`, harter Halt ohne PULSE-Wurf | Pfadvergleich .280 |
| Etappe 7 B9, Trainingsstil | mechanical | 1 | b19-mage#175 | `+career.recorded` (Control +1) | Entfernen → FP |
| Etappe 9 F5b A und GR1 ENT-323, Namensauflösung | mechanical | 1 | b18-rogue#366 | „Tam“ → `npc_identity`, Fakt → `npc_continuity`; npc.tam samt Folgeevents fehlt | Pfadvergleich; `resolvePersonRef` am Vorzustand = ambiguous [tam_weldon, tam_breech] |

FP = previous-Fingerabdruck. Ein Record kann mehreren Klassen angehören; seine Kategorie ist die stärkste.

Keine Record-Wirkung haben: Versionsanhebung, extract-5.31, F5a-Kontext, board-5.6, I-P0, Etappe 13 und der Absatz im Narratorvertrag.

**accepted_r281.json** (`inherits accepted_r280.json`, engine 4.3.0-c.6.6.281):
- 383 Records: protocol 233, semantic 93, mechanical 57.
- Je Record: Ursache(n) mit Art der Abweichung und Prüfvermerk, `fingerprint`, `previous` (bei den 5 neuen ohne).
- Dazu `purpose` und eine Übersicht `classes`.

**Geänderte Tests**
- `tests/replay/replay.test.js`:
  - CURRENT zeigt auf `accepted_r281.json` (.281-Kommentar).
  - R281 ist in die .277-Vererbungsprüfung aufgenommen, analog R280.
  - Neuer Test „.281: …“: inherits/Engine, 383 Records, 17 Ursachenmuster mit Anzahl, Kategorien, Prüfvermerk, previous = Kette.
  - Keine Assertion abgeschwächt. A1/C und C review sind unverändert und prüfen jetzt gegen die neue Liste.
  - Im ersten Lauf war ein Muster des neuen Tests zu eng (Quest-ID `quest.secure_…`); korrigiert, die Anzahl 21 blieb.
- `package.json`: `replay:check` nutzt jetzt `accepted_r281.json`.

**Ausgeführt**
- `node --test tests/replay/*.test.js`: 89/89 grün. Rot/Grün: beide Tests waren mit r280 rot und sind mit r281 grün.
- `npm run replay:check -- --categories`: Exit 0. 2235 Fälle, 1478 abweichend, alle akzeptiert, 0 nicht akzeptiert, 0 stale. Ergebnis `{"inherited":1095,"semantic":93,"protocol":233,"mechanical":57,"unexplained":0}`.
- `tests/v4/r281_campaign.test.js` (von (a) angelegt): 1/1 grün.
- `tests/unit/st_sandbox.test.js` (Schutz der von (b) geänderten st_live-Werkzeuge): 8/8 grün.
- Nicht ausgeführt: volle Suite (Orchestrator), Modern-Replay.

**Beobachtungen**
- **Entscheidungsbedarf:** Bei zwei bekannten Namensvettern bleibt ein neuer gleichnamiger Rufname auch mit `distinct_from` auf einen der beiden ambiguous. Die Korrekturzeile rät aber zu `distinct_from`. Nicht geändert, weil es eine Vertrags- bzw. Designfrage ist.
- Die Hinweiszeile „the npc.npcgatewoman (whose name he does not know)“ ist ein Altkorpus-Artefakt: Der Fakt occupation enthält die Handle-ID. Kein .281-Fehler.

### Offline-Integration (a): Node-Hostkampagne

**Umfang:** Neue Datei `tests/v4/r281_campaign.test.js` mit genau einem Test. Eine neu begonnene Kampagne wird im Node-Hostpfad gespielt, wie index.js ihn aufruft: `prepareGenerationAsync`, `processReplyAny`, `runExtraction`, `onEditedV4`, `onSwipedV4`.
- Planner, Extractor und Brett sind geskriptet, Seed 7.
- Keine Providerrequests, kein Netz, keine persönlichen Daten.
- Wiederverwendet: `patch8_lib` (campaign/walk/say/delve), `harness` Chat4 und das `whole()`-Muster der Etappentests (scanChat, validateState je Spielergrenze, linearer Prüfer, Fold).
- Die Prosa des Erzählers ist geskriptet, ein Narratoraufruf kommt in Node also nicht vor.
- Keine Produktänderung. `tools/st_live/` wurde nicht angefasst.

**Abdeckung**

| Mechanik | Schritt/Assertion |
|---|---|
| Gildenregistrierung | Am Schalter bezahlt, nicht injiziert: `guild.registered` Novice/F genau einmal, 50 → 30 cp |
| Brett board-5.6, Schalter `boardVariable` Standard an | Ein Brettaufruf. Der Prompt trägt das variable Profil. 5 Aushänge, davon ein Vertrag v2 (`reach`, Anker a1 = site unter dem Realm) |
| Anker | Der Ort wird erst durch das Lesen des Aushangs `reported` |
| Annahme | Vertrag v2 und stabiler Räumungsauftrag in einer Nachricht angenommen, beide `active` |
| Reise: autoritative Etappe | PULSE-Halt erzwungen (`rules.pulse.force`, Hindernis `crossing`): exposure travel, halt, nicht passing |
| Reise: Ankunftsbehauptung hinter dem Halt | Die behauptete Ankunft der Antwort wird als `road_halt` abgelehnt, mit Korrekturtext. `pulse.outcome.stop` = Realm, er bleibt unterwegs |
| REACH hinter dem Halt | Kein REACH-Latch hinter dem Halt |
| Fortsetzung der Etappe | `journey.continue` „CONTINUES — toward the boundary stone“. Bei Ankunft folgt `quest.objective` in Ereignisreihenfolge nach `scene.moved`, Latch am Ankerort |
| Abrechnung an der Theke | Ankunft und Abgabe in einer Antwort: `completed`/`full`, +40 cp wie bei Veröffentlichung fixiert, `proof.checked` einmal, Quest-XP einmal |
| Revision: Regenerate | Löst keinen Modellaufruf aus. Danach sind Zustand und Buchung identisch, nichts doppelt gebucht |
| Revision: Swipe | Kein Planneraufruf, eine Extraktion des neuen Swipes, Abrechnung einmal. Zurück auf Swipe 0: weiterhin einmal |
| Handel/Besitz: Teilkauf | 2 von 3 Flaschen eines Loses (9 cp) für 6 cp. Das Los bleibt `open` mit `sold` 2. TRADE HERE NOW zeigt „1 left, 3 cp for them“. Besitz: Objekt beim Spieler und im Inventar des Bogens (2) |
| Revision: Edit | Kaufnachricht auf „one“ editiert: Der Zustand fällt auf den Stand vor dem Kauf zurück. Genau ein Planneraufruf, danach Swipe der Antwort. −3 cp, 1 Flasche (Inventar 1), `sold` 1, eine `transaction.completed` [[1], 3 cp] |
| Rest nach dem Edit | Katalog des Planners und des Extractors sowie TRADE HERE NOW zeigen „2 left, 6 cp for them“ |
| Speichern/Neuladen | JSON-Rundreise mitten in der Kampagne faltet strikt gleich, validateState leer. Danach wird weitergespielt |
| Dungeon | Instanzen `l1c1`/`l2c1` gezogen. Ein Abschnitt betreten (Begegnung der Instanz `l1c1`), danach zur Kapelle und zur Halle verlassen. Die Begegnung bleibt lebend am Ort (`left.at`), nichts geräumt, Räumungsauftrag `active` und nicht bereit |
| Ganzer Chat | scanChat leer, validateState an jeder Spielergrenze leer, linearer Prüfer, keine Fold-Fehler, Fold über structuredClone gleich, JSON-Save gleich (siehe Befund) |
| Modellaufrufe | Je Schritt geprüft: Nachricht = plan, Antwort = extract, Brettlesen = plan + board, Regenerate/Swipe-Vorbereitung = keiner, Edit = ein plan. Summe 16 plan, 18 extract, 1 board, keine Reparatur und kein anderer Zweck |

**Ergebnis (ausgeführt):**
- `node --test tests/v4/r281_campaign.test.js`: 1/1 grün (ca. 1 s), wiederholt deterministisch.
- Gezielt mitgeführte Bestandsabsicherung: campaign_212, r281_d1a_acceptance, r281_contract_v2, r281_travel_leg, r281_gr2_catalog, r281_trade und r281_dungeon_instance mit 29/29 grün.
- Die volle Suite wurde hier nicht ausgeführt. Sie wächst um einen Test.

**Befunde:** Der erste Entwurf war rot. Der Fold des JSON-gespeicherten Chats wich strikt nur in `profile.temperament: undefined` der Dungeon-Kreaturen ab.
- Ursache: `src/npcgen.js` übernimmt seit 09.2026 (vor .280) das Temperament des Ankers auch dann, wenn es fehlt.
- Gelesen wird der Wert nur als `|| anchor.temperament`. Im Produkt gibt es keinen strikten Zustandsvergleich.
- Damit ist der Unterschied JSON-identisch und mechanisch wirkungslos. Er ist **kein Produktfehler**, deshalb keine Korrektur (sie würde die Ereignisnutzlast ändern).
- Der Test vergleicht den Save am Ende mit dem JSON-normalisierten Live-Zustand, mit Begründungskommentar. Der Save in Schritt 6, vor jeder Kreatur, bleibt strikt gleich.
- Sonst fand die Kampagne keinen Fehler.

**Bewusst den Etappentests überlassen:**
- RECOVER mit gebundenem Ding und Teilstufe: r281_d1a_acceptance, r281_contract_settle.
- Unerfüllbarkeit, Adapter, Schalter-aus-Fälle: r281_contract_v2.
- Anker-Sichtbarkeit je Publikum: r281_anchor_core, r281_gr2_anchor.
- Halt mit benanntem Ort, Gefolge auf der Etappe (ENT-313): r281_travel_leg.
- Preisgrenzen, Begleiterbörse, Positionsstatus: r281_trade.
- Handbuchvorrat: r281_gr2_catalog.
- Räumung bis zum Wächter, Gutschrift über 24 Räumungen, Reset und Ablauf, Flucht und Rückkehr: r281_dungeon_lifecycle/_instance/_way.
- Kampf.
- Teil (b) ST-Hostlauf: nicht Teil dieses Abschnitts, hier nicht ausgeführt.

### Offline-Integration (b): isolierter ST-Lauf mit Mock-Provider

**Ergebnis:** Lauf 2 im Modus `campaign281` ergab **OK 62/62**, ohne PageErrors und ohne Schlüssel im Browser. Vorher lief `npm run smoke:st:check` grün.

- **Umgebung:** SillyTavern 1.19.1 (`82b64a4`), Node 22.23.5, Chromium 158, Engine 4.3.0-c.6.6.281. Die Sandbox `/tmp/avereth-st-sandbox` wurde neu angelegt.
- **Modus:** `campaign281`, aufgerufen mit `node tools/st_live/isolated.mjs --mode campaign281`.
  - Er ist eine knappe Ableitung von `campaign279`; die Datei ist `tools/st_live/campaign281_smoke.mjs`.
  - `campaign279_smoke.mjs` hat dafür optionale Haken bekommen: `board`, `afterContract`, `afterRevision`, `name`. Ohne sie läuft es wie bei .279.
  - Registriert ist der Modus wie `campaign279` in `run_c.mjs` und `isolated.mjs`.
  - Keine neue Infrastruktur, kein weiterer Modus, keine Produktänderung.
- **Modellaufrufe:** alle an den Mock auf 127.0.0.1:5001 mit Dummy-Schlüssel, kein Providerrequest. Insgesamt 56 je Lauf:
  - Erzähler 20, Extractor 20, Planner 14, Brett 1, Party-Entscheidung 1.
  - Je Schritt geprüft: erzählter Zug = Planner, Erzähler, Extractor. HUD- und Brettkartenzug ohne Planner. Swipe und Regenerate nur Erzähler und Extractor. Bearbeitete Eingabe genau einmal Planner, Erzähler und Extractor.
- **Laufzeit:**
  - Lauf 1: 141 s gesamt, davon Aufbau etwa 27 s und Smoke 114 s.
  - Lauf 2: 112 s, ohne Neuaufbau.

**Checks (62/62)**

*Aus `campaign279` (29):* freshCampaign, atGuildHall, k1NameFromHimself, k1NoProxy, narratedTurnThreeCalls, contractTaken, k2SixtyIsTalk, k2TurnNote, k2FiftyIsInvitation, gpt02ApprenticeStaysAtHall, arrivedPastThePassingEvent, travelTurnThreeCalls, enteredWithHer, fightOpened, k4LineInPanel, k4TacticInDraft, hudTurnNoPlan, fightEnded, fightRecorded, playedConsistent, reloadSameState, continuedAfterReload, swipeNewVersion, swipeNoNewPurpose, swipeBackSameState, revisionSavedAndReloaded.

*Neu in `campaign281` (7):*
- v2OnTheBoard
- v2OneBoardCall
- v2TakenByBoardCard
- v2InContractPane
- regenerateNewReply/regenerateNoPlannerCall/regenerateSameState
- editTakesTheMessageBack
- editedMessagePlayedOnce, editSavedAndReloaded

*Basis-Checks von `run_c.mjs` (26):* Kapazität, Start, Planner/Pfad C, Alias, Tippfehler, Weltnutzung, Swipe, Suche, Flächenangriff, Schlüssel, Statuszeile, noPageErrors.

**Was geprüft wurde**
- **Neue Kampagne:** Klassenwahl, Halle mit Namen K1, Gildenregistrierung mit Gebühr, Brett, Räumungsvertrag, Partygespräch 60:40 und 50:50 mit Einladung.
- **Reise:** Reise mit erzwungenem PULSE-Fenster, Ankunft in den Katakomben mit Hild, Kampf über Panel und Aktionsentwurf (Linie, „Taktik an Hild …“) bis zum Ende.
- **Speichern und Revision:** Speichern und Neuladen mit gleichem mechanischem Zustand, Fortsetzung, Swipe hin und zurück, erneutes Speichern und Neuladen.
- **Vertrag v2 im Brett und Vertragsbereich (D1a, board-5.6):**
  - Eine Generatorantwort mit drei Jagden, der Räumung, einem variablen `reach`-Vertrag und einer Ersatzjagd.
  - Auf dem Brett stehen 5 Karten. Die v2-Karte zeigt „REACH the old boundary stone“.
  - Angenommen wurde sie per Brettkarte „Annehmen“, also als getippter Entwurf ohne Planner.
  - Im Bereich „Aufträge“ erscheint sie als „aktiv“ mit der Zielzeile „○ Aufsuchen: the old boundary stone“.
- **Regenerate** der letzten Antwort: Der Record der Nachricht und der mechanische Zustand bleiben gleich.
- **Edit** der letzten Spielernachricht im nativen Editor:
  - Die folgende Antwort wird inaktiv, die Nachricht ungespielt. Der Zustand entspricht dem vor der Nachricht.
  - Danach wird die Nachricht per Swipe genau einmal neu gespielt (`turn.begun` = 1), gespeichert und mit gleichem Zustand neu geladen.

**Was nicht geprüft wurde**
- Im Host fehlen REACH-Einrasten, RECOVER, Teilabrechnung und Abgabe eines Vertrags v2. Sie sind belegt in Node und Teil (a).
- **T6:** Der Hostmechanismus ist nicht eigenständig betroffen, weil es derselbe Fold-Code ist. Indirekt gilt: Fold-Fehler 0 bei Münz- und XP-Buchungen über alle Revisionen.
- **GPT-280-05/06:** Flächenziel/Band und gemischte Führung wurden im Host nicht eigens geprüft.
- Nicht gelaufen: die Modi `standard`, `failsoft` und andere, andere ST-Versionen. Natürliches Modellverhalten ist nicht abgedeckt, es gab nur Mock-Antworten.
- Dies ist keine ST-Abnahme mit echtem Modell.

**Befunde**
- **ST281-1 (Fehler des Smoke-Skripts, kein Produktfehler):**
  - Lauf 1 ergab 61/62; nur `gpt02ApprenticeStaysAtHall` schlug fehl.
  - Der Mock-Extractor von `campaign279` meldete den vor dem Aufbruch an der Halle getroffenen Lehrling mit `person.new.at: null`.
  - Seit .280 gilt (Fable F5, ENT-309, Extractorregel in `content/deltas.json`): Ein Neuer ohne Ort gehört dem PULSE-Fenster, also dem Weg.
  - Eine Kurzprobe zeigt dasselbe Verhalten an 502b4c76 und an .281.
  - Die Mock-Antwort meldet jetzt `at: HALL`, mit Kommentar; der Check ist unverändert. Lauf 2 ergab 62/62.
- **Beobachtung:** Die Karte eines Vertrags v2 im Auftragsbereich hat keinen Knopf „Zum Ziel“ zu seinem Ankerort. Das ist nicht spezifiziert und als offener Punkt vermerkt.

**Sonstiges**
- `tests/unit/st_sandbox.test.js` lief gezielt mit 8/8 grün. Einen Test für die Modusliste gibt es nicht.
- Kopien der Berichte und Notizen beider Läufe liegen im Scratchpad unter `st281/`.
- Es bleiben keine Prozesse zurück, die Ports sind frei.

### Entscheidungsbedarf und Beobachtungen aus Etappe 14
- **Entscheidungsbedarf (Namensauflösung, Etappe 9/GR1):** Sind zwei Namensvettern bekannt (Replay `b18-rogue#366`: Tam Weldon, Tam Breech), bleibt ein neuer bloßer „Tam“ auch mit `distinct_from` auf einen der beiden mehrdeutig. Die Korrekturzeile rät aber zu `distinct_from`. Zwei Wege sind denkbar: `distinct_from` als Neulingserklärung gegen alle Treffer gelten lassen oder das Vertragsfeld erweitern. Beides wäre eine Vertrags- bzw. Designfrage und ist daher nicht gebaut.
- **Beobachtung ST281-B1:** Die Karte eines aktiven Vertrags v2 im Auftragsbereich hat keinen Knopf „Zum Ziel“ zum Ankerort (`questsModel` setzt `target` nur aus Jagdort und Dungeon). Das ist nicht spezifiziert.
- **Beobachtung I14a-1:** `src/npcgen.js` schreibt `profile.temperament: undefined`, wenn der Anker kein Temperament hat. Das stammt aus der Zeit vor .280. Ein JSON-Save behält den Schlüssel nicht. Mechanisch ist das wirkungslos, weil der Wert nur als `|| anchor.temperament` gelesen wird. Nicht geändert, weil eine Änderung die Ereignisnutzlast verändern würde.
- **Beobachtung:** Eine Hinweiszeile im Altkorpus nennt die Handle-ID als Beruf („the npc.npcgatewoman …“). Ursache ist ein Fakt aus dem aufgezeichneten Originalbuild, kein .281-Fehler.

### Nicht ausgeführt (bewusst, gemäß Auftrag)
- Modern-Replay (`npm run replay:modern`) gehört nicht zur Replay-Kette der Suite. Damit sind auch die Prompt-Fingerabdrücke nach Envelope-Wortlaut (GR2 Nr. 13), OFFERS-Rest (GR2 Nr. 19), extract-5.31 und board-5.6/I-P0 nicht verglichen.
- Weitere ST-Modi (`standard`, `failsoft`, `line279` …) und andere ST-Versionen als 1.19.1 liefen nicht.
- Natürliches Modellverhalten wurde nicht geprüft: Es gab keine Providerrequests, nur Mock- und Skriptantworten. Persönliche Profile wurden nie verwendet.
- Im Host nicht eigens geprüft: REACH-Einrasten, RECOVER, Teilabrechnung und Abgabe eines Vertrags v2 (belegt in Node und Teil a); GPT-280-05/06 (Flächenziel/Band, gemischte Führung). T6 ist im Host nicht eigenständig betroffen, weil derselbe Fold-Code läuft.

### Dokumentation auf main
Abnahme- und Installationsbericht `recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md` mit Abdeckungsmatrix, Belegen in `recherche/abnahme_281/` (Diffs .280→.281, Notizen des ST-Laufs), Kanon für die in .281 umgesetzten bestätigten Regeln, Registerstatus über `ideenregister/register.json` mit Generator, 03, 06 und `recherche/README.md`. Der Dokumentationscommit auf main folgt direkt nach diesem Abschlusscommit.

**Abschluss:** Die Etappen 0–14 und beide Gegenreviews liegen als Commits vor. Es gab keine Providerrequests und keine persönliche Spielfreigabe. Es folgen der unabhängige GPT-Diffreview .281, danach der Korrekturpatch mit den bestätigten Entscheidungen S1–S15 und die gesondert freizugebende natürliche Abnahme.

---

## Ergänzung GPT – gemeinsamer Gegenreview 2 (Etappen 10–13)

**01.12.2026 · Vergleich abgeschlossen · keine weitere Produktimplementierung durch GPT.** Der gesamte bisherige Etappenbericht einschließlich Claudes GR2-Befunden, Korrekturen, offener Entscheidungen, Etappe 14 sowie des gemeinsamen GR1 und der Nutzerentscheidungen S1–S15 bleibt unverändert. Dieses Kapitel ergänzt ihn. Vier unabhängige GPT-Etappenreviews (25 nummerierte Befundgruppen einschließlich bereits bekannter Prüfpunkte, daneben Beobachtungen) wurden vor Kenntnis des internen GR2-Berichts abgeschlossen. Claude meldet 20 Nummern, davon Nr. 2/18 dieselbe Ursache: 19 unterschiedliche Befunde, 17 bestätigt und behoben, Nr. 16 teilweise, Nr. 17 bekannte Grenze. Diese Zahlen sind keine addierbare Anzahl noch notwendiger Korrekturen.

**Verbindliche Vergleichsstände:** [Etappe 10](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1f8f09d65542ffb37893896ee37ae769b8abd387), [Etappe 11](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5cfdca91693d55cf1301e58338379c8c7b95f436), [Stand nach Etappe 12 einschließlich Dokumentationsmerge](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ff97b940383e9df301b52e294594928de3af55b2), [Etappe 13](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fdb3ae4c508817617adc0846ddce30b9638c2435), [GR2-Korrektur](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eb7bf81ac45c2ece3670cd49a892ff23481d9ea1), [Produktabschluss .281](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d49ec3a641b91af00cadb2067ab9e6faa7044df). Keine Freigabe über den Abschlussstand hinaus.

**Originalbelege der unabhängigen Prüfung (unveränderliche Git-Historie, keine vier parallelen Arbeitsberichte mehr):** [E10](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/829ee600e31e9fc23cdb129db99b2b4aecc67659/recherche/AVERETH_281_GPT_ETAPPE_10_DIFFREVIEW.md) · [E11](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/829ee600e31e9fc23cdb129db99b2b4aecc67659/recherche/AVERETH_281_GPT_ETAPPE_11_DIFFREVIEW.md) · [E12](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/829ee600e31e9fc23cdb129db99b2b4aecc67659/recherche/AVERETH_281_GPT_ETAPPE_12_DIFFREVIEW.md) · [E13](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/829ee600e31e9fc23cdb129db99b2b4aecc67659/recherche/AVERETH_281_GPT_ETAPPE_13_DIFFREVIEW.md). Alle ursprünglichen Proben, genaue Commit-/Quellpfade, Messgrenzen, positiven Besitzstände und Bewertungen bleiben dort vollständig nachvollziehbar. GPT-Kürzel E10-01 usw. sind Belegreferenzen, keine neuen Registerentscheidungen. Die vier Originaldateien bleiben in der Git-Historie von main erhalten; nur ihre redundanten aktuellen Arbeitsfassungen werden nach Prüfung der Zusammenführung entfernt.

**Nachprüfung:** Die vollständigen vier Einzelberichte und Claudes GR2-Bericht samt zugehörigem Korrekturdiff sowie Testfällen wurden abgeglichen. Die relevanten Funktionspfade am finalen Produktcommit wurden gelesen (insbesondere hint_slot, pulse, state, context/context_sources, knowledge, threads, party, party_rewards, world, anchors, contract_terms, objectives, guild, settlement, commands und Extractor). Erneut am Originalcode des Abschlussstands isoliert ausgeführt: Kampfhaltung, Ankerbindung einschließlich entferntem Halter, Neuausschreibung und Annahme eines vorhandenen Listings, Namensgleichheit von Ankern, B/C-Absprache, unveränderte Thread-Buchung, wiederholte regard-Notiz, unbekannter Name, historische harmlose Population, Motivheuristik, Kontextpacking und regardTurn. Teilweise wurden sachfremde Abhängigkeiten gestubbt; kein vollständiger integrierter Hostlauf. Andere Gegenproben bleiben am gepinnten Etappenstand nachgewiesen und am finalen Funktionspfad statisch verglichen. Keine eigene erneute Vollsuite, kein ST-Smoke, kein Provideraufruf. Claudes 4215/4215 Node-Tests, Replay und 62/62 Mock-Smokes werden nicht bestritten, aber nicht als eigene GPT-Ausführung ausgegeben.

### A. Zustimmung zu Claudes Gegenreview (keine Wiederholung seiner Befunde)

| Bezug oben im Claude-Gegenreview 2 | GPT-Abgleich |
|---|---|
| Nr. 1 Partyanspruch / Hälfte | **Zustimmung.** Eigenständiger Befund; E12-04 ist die vorgelagerte tatsächliche Mitwirkung, nicht erneut der halbe Lohn. |
| Nr. 2/18 getragenes RECOVER-Objekt | **Zustimmung.** Eigenständiger Besitz-/Unmöglichkeitsfall, kein weiterer GPT-Auftrag dafür. |
| Nr. 3 Teilabrechnung und Aufgabe | **Zustimmung.** Teil von E12-06. Noch offene Abgabechronologie C.5. |
| Nr. 4 Anker-Halter | **Zustimmung.** E12-01, räumlicher Teil am finalen Originalcode erneut korrekt abgewiesen. Weitere Besitz-/Identitätsgrenze C.4. |
| Nr. 5 Neuausschreibung | **Zustimmung.** E12-02 für neue Listings geschlossen; am finalen Code erneut bestätigt. Annahme eines bereits vorhandenen Listings siehe C.4. |
| Nr. 6 HUD-T1 | **Zustimmung.** Eigenständiger Claude-Befund; nicht mit E12-07 READY-Siegel verwechseln. |
| Nr. 7 ungelesene Ausschreibung | **Zustimmung.** ENT-351/R1, keine zweite Offenlegungsarchitektur. |
| Nr. 8 gemeinsame Absprache | **Zustimmung.** E11-04 B↔C-Teil geschlossen; B bietet jetzt agreement:<id>@open, dieselbe Sperre greift in C. Relevante Version und regard bleiben B.1. |
| Nr. 9 Panelzug | **Zustimmung.** E10-02 Teilursache geschlossen. Budget-/Auslieferungsgrenze B.1 bleibt. |
| Nr. 10 Gefahrenfenster | **Zustimmung.** Beschränkt den Wirkungsbereich von E10-04/06; dort nur die verbleibenden nicht dominierenden Fenster bewerten. |
| Nr. 11 Einladungssperre | **Zustimmung.** S9, Ort/Level/fremder Auftrag korrigiert. E11-07 betrifft weiter die Qualität des Meinungswechselbelegs (C.3). |
| Nr. 12 geheimer Wohnort/Beruf | **Zustimmung.** E10-03 Teilursache geschlossen. Verbleibender Namens-/Wissenspfad C.1. |
| Nr. 13 Gewaltgrenze | **Zustimmung** zum korrigierten Wortlaut und zu S11. E11-01 ist nicht allein eine Textfrage (C.2). |
| Nr. 14 kurze Rast | **Zustimmung.** Eigenständige Korrektur der Spanne. S10 und E11-08 bleiben davon getrennt. |
| Nr. 15 Anlasszeilen | **Zustimmung.** Die gemeinsame Obergrenze ist jetzt umgesetzt. E10-02 tatsächliche Auslieferung und E13-03 aggregierte Tokenkappe sind andere Prüfgrenzen. |
| Nr. 16 Plan gehört | **Zustimmung** zum belegten Sprechen vor dem Gehen; E11-02 Lebenszyklus bleibt B.3. Rest außerhalb Hörweite wie oben Entscheidung. |
| Nr. 17 Zeitfenster | **Zustimmung** zur dokumentierten Grenze, auch in E11-03. Keine exakte Ankunftsminute erfinden; mögliche Präzisierung in B.3 und D. |
| Nr. 19 Teilkauf-Katalog | **Zustimmung.** Auch an die bereits in GR1 E8-02/E9-06 behandelte Darstellungsgrenze anschließend. Der oben verbleibende Fall eines anderweitig verschwundenen Loses bleibt dort offen; kein neuer doppelter Auftrag. |
| Nr. 20 Vertragsregeln/T1 | **Zustimmung.** E12-06 Wortlautteil geschlossen; Abgabechronologie C.5. |

Die Rot/Grün-Nachweise zu den Claude-Befunden sind dessen oben dokumentierte Ausführungsbelege. Der enge geschlossene Teil eines GPT-Befunds wird nicht erneut als Implementierungsanforderung geführt. Die nachfolgenden Restbedingungen bedeuten keine Ablehnung bereits wirksamer Korrekturen.

### B. Zusätzliche GPT-Befunde, nach gemeinsamer Ursache konsolidiert

**Legende:** **F** = isolierter Nachweis am ursprünglichen Etappencommit und maßgeblicher Funktionspfad am finalen Code fortbestehend; wo ausdrücklich angegeben, erneute isolierte Gegenprobe am Abschlussstand. **S** = konkreter statischer Widerspruch bzw. Integrationsrisiko, vollständige Erreichbarkeit zuerst klein nachweisen. **B** = Beobachtung/Schutzfall, nicht automatisch ein Pflichtpatch. P1/P2/P3 sind die unabhängigen Arbeitsprioritäten. Zwei P1-Prüfpunkte folgen in C.2/C.4; daraus ist kein schon nachgewiesener vollständiger natürlicher Fehlzug abzuleiten.

#### B.1 Ein Hinweisplatz: relevante Version, Auswahl und tatsächliche Auslieferung (E10-01, E10-02, E11-04 Rest · P2/F/S)

**Version:** Nr. 8 schließt die Wiederholung derselben offenen Absprache über B/C. Andere Threads/Pläne nutzen noch updated.turn (hint_slot.js:205,316; threads.js:241), Dank/Verpflichtung den Turn einer regard-Erinnerung (:340–346). Am Abschlussstand erneut isoliert: unverändertes mystery-Update, zuvor gesperrt @1, erzeugt @12; identische Dankesnotiz @3 → @4 ist wieder anbietbar. Dieselbe technische Version ist nicht dieselbe fachliche Entwicklung. Nur tatsächlich relevante neue Entwicklung entsperrt; Buchungszeit, Fading und Thread-Chronologie nicht blind ändern. Neu verhandelte offene Absprache ist die bereits von Claude oben gestellte Entscheidung; keine eigene Annahme, dass jede Neuformulierung genügt. hintUsed darf bloßes Wiederbuchen nicht als neuen Inhalt behandeln.

**Auslieferung:** Nr. 9 schützt bekannte Systempanel-Züge, Nr. 15 die Zeilenanzahl. Auswahl und auth.hint werden jedoch weiterhin vor der tatsächlichen Kontextpackung im outcome.recorded gefaltet (turn.js:139; state.js:506–513). Finale packPlan-Gegenprobe: Budget 400, Szene-Kern 300+150, occasion 47 → flexible_budget, nicht geliefert. Das ist eine synthetische Budgetprobe, keine gemessene Häufigkeit im Standardprofil. Der ausgewählte Hinweis kann trotzdem als angeboten gesperrt werden. Auswahl, gelieferte Gelegenheit und tatsächliche Nutzung trennen; revisionsstabil an vorhandener Requestgrenze, kein zweiter Index, kein Pflichtsockel, kein zusätzlicher Aufruf. Budgetentfall, Schalter, Abbruch, erneute Gelegenheit, Swipe/Regenerate und echtes neues Ereignis prüfen. Alte Schlüssel der korrigierten gemeinsamen Absprache im Rahmen derselben Schutzprobe lesen, keine Save-Migration.

#### B.2 PULSE-Motive: tatsächlich gelebter Vorfall statt beliebiger Beleg (E10-04/05/06 · P2/F)

Finale Originalfunktionen erneut isoliert geprüft:
- populationCandidates (hint_slot.js:68–91): ein einziges totes früher harmloses Tier ergibt in einem meeting noch "the harmless boar ... (they do not attack)". Keine Aussage über die Aggression neuer Individuen aus toten/historischen Einzelwesen ableiten. Nr. 10 sperrt Hinweise in danger, der nicht dominierende meeting-Pfad bleibt. Neutrales Populationsmotiv bei unzureichendem Beleg; keine Änderung von Kampfmechanik, Art oder PULSE-Verteilung.
- motifOf (pulse.js:847–863): scene.entered eines bekannten NPC → null; place.created "Market Square" und neuer Fuhrmann → Markt. Ereignismenge der ganzen Antwort unterscheidet den PULSE-Vorfall nicht zuverlässig von gewöhnlicher Ankunft. Wenn kein tatsächlicher Vorfall eindeutig zuordenbar ist, Motiv unbekannt lassen; nicht normale Ankunft oder unveränderte Thread-Buchung als Vorfall zählen. Keine neue Modellrunde/Freitextanalyse.
- motifLine (hint_slot.js:444–452): diagnostischer Populationsanker passt altem Motiv, tatsächlich ausgewählter Hinweis ist anderer Thread → null. Ausnahme nur bei tatsächlich maßgeblichem Zusammenhang. Zusammen mit B.1 die Auslieferung berücksichtigen; eventCue "Avoid repeating a recent incident" als weichen Hinweis erhalten, organische Fortsetzungen nicht sperren. Nr. 10/15 bleiben gültig.

#### B.3 Plan-Lebenszyklus, Identität und Zeit (E11-02/03 · P2/F/S)

Die neue Hörprüfung (Nr. 16) gilt im World-Pfad für neu angelegte bzw. typisiert geänderte Pläne; gewöhnliche Updates/resolve vorhandener Pläne erreichen weiter die generische threadEvents-Logik (world.js:2166ff., threads.js:197–253). threads.js und knowledge.js sind gegenüber dem Vor-GR2-Stand unverändert. Original-E11-Proben: unbelegte Absage, anschließendes Wiederöffnen derselben ID und Anhängen einer anderen Person wurden angenommen. Berichtspfad mit reporter führt zu open, nicht automatisch zur belegten Absage. Planänderung, Abschluss und erneute Absicht brauchen dieselbe zulässige Partei/Übermittlerquelle; alte abgeschlossene Identität bleibt Historie. Hörensagen nicht als neue feste Zusage buchen. F12/changed typisiert erhalten. Kein weiterer Prosa-Classifier.

Zeit: concrete ohne gültiges window wird weiter zugelassen (extract.js:430/459ff., world.js:2171ff.; knowledge.js:884–895 liest ohne window jederzeit); planChanged erbt bei Wechsel zu habit das alte Zeitfenster (threads.js:262–273). Frühere Gegenproben: konkreter Plan nach sieben Tagen noch aktuell; Gewohnheit mit altem Termin am nächsten Tag abgelaufen. Fehlendes oder ungültiges Zeitfenster und bewusst geänderter Modus sauber behandeln, keine künstliche Uhrzeit. Konkrete Zusage ohne belastbares Fenster nicht als unbefristet konkrete Zusage ausgeben; belegte Möglichkeit ggf. erhalten. Mit dem ursprünglichen Planzeitpunkt Nr. 17 abgleichen: derzeit Abfahrtszeit, keine deterministische spätere Ankunftszeit. Bei ungewisser Dauer nur bedingte Präferenz, nicht autonome Präsenz; die konkrete Intervallregel bleibt die bereits offene Entscheidung oben. Test direkte/übermittelte Absage, falsche Partei, Wiederöffnung, echte neue Absicht, Moduswechsel, Ablauf/Mitternacht, Reise mit Halt. Keine zusätzliche Bewegungs- oder Kalendermechanik.

#### B.4 Kandidatenauswahl, Gespräch und soziale Indexgrenze (E11-05/06/08 · P2/F/S, P3/F)

- personHints (hint_slot.js:232–263) bevorzugt erste planpassende Person, erst hintSlot (:400–411) entfernt gesperrte. Originalprobe: gesperrte Maren verdrängt freie Dole; ohne Plan wird Dole angeboten. Reihenfolge umkehren: freie zulässige Kandidaten, dann Planpräferenz; weder erzwungene Begegnung noch zusätzlicher Wurf. Gültige, relevante Planentwicklung mit B.1/B.3 abstimmen.
- talkingWith (:369–381) nutzt Input und Auth/Resolution-IDs, interlocutorScores (context.js:1492ff.) zusätzlich letzte Antwort. Originalprobe "I nod", zwei Personen, keine IDs → null; dadurch können fremde C-Anlässe mitten in einem erkennbaren Gespräch konkurrieren. Einheitliche bestehende Erkennung des tatsächlich belegten Gesprächspartners verwenden, nicht bloße Namensnennung als sicherer Sprecher; wenn unklar, zurückhaltender Hinweis. Keine persistente Dialogdatenbank. E10-W2 mit abdecken. Planbasierte Kandidaten bezüglich Präsenz, Gewahrsam/Party-Warten und aktuelleren Aufenthaltsbelegen wie E11-W3 schützen; kein pauschal neuer Anwesenheitspfad.
- Sozialindex (state.js:69–95,244) führt weiterhin jedes V4-Nicht-PC scene.entered, damit auch Kreaturen. Nr. 14 ändert Rastgrenze, nicht Indexumfang. Originalprobe Kreatur mit since/from/apart bestätigt. Nur NPC-bezogene Sozialspannen führen bzw. nach Leserprüfung terminale Einträge bereinigen. Allgemeine scene.since, Kreaturen-/Dungeonidentität und Historie nicht verändern. P3-Wachstumsschutz, kein gemessener Performanceeinbruch; mit F/GR1-Skalierung bündeln.

#### B.5 Ankeridentität: explizite Identität vor Namensgleichheit (E12-03 · P2/F)

findAnchor / establishAnchorEvents (anchors.js:107ff.,212ff.) führen Art+Ort+normalisierten Namen auf bestehende Identität zurück. Wiederholte Gegenprobe am finalen Code: unabhängiger Weltanker mit abweichender Beschreibung und owner world, gleicher Name/Ort wie ein Questanker → reused, alter Questanker, kein Konflikthinweis. Zustimmung zu N2 und Nr. 5 (identischer Gegenstand bleibt derselbe). Widersprüchliche Spezifikation/Identität nicht still verschmelzen. Explizit identischer vorhandener Weltgegenstand weiterhin referenzierbar; kein pauschales Namensverbot und keine zweite Datenbank. Falls nicht eindeutig auflösbar: bei Brettvalidierung Ersatzjagd, sonst nachvollziehbare Ablehnung. Mit C.4 und GR1 B.4/C.2 vereinheitlichen.

#### B.6 Zielbeleg, Partyarbeit und Berichtsempfänger (E12-04/05 · P2/S)

- Latch-Erfüllung und Mitwirkung: objectives.js:120–139 liest die konkrete frühere scene.moved-Position. world.js:486–497 schreibt recordWork aber mit den zum Auswertungszeitpunkt folgenden Mitgliedern; Aufrufe u.a. vor Abgabe und am Ende (:2727,2759,3827). Die Gruppe kann sich zwischen Ankunft und späterer Auswertung ändern. Die Korrektur Nr. 1 zur Hälfte/quest.ready ist davon unabhängig. Mit tatsächlicher Zielposition zugehörige anwesende, lebende und mitwirkende Mitglieder/Vereinbarung bestimmen; RECOVER ohne REACH mitbeobachten, keine automatischen Ansprüche für bloße Anwesenheit. Erst integrierte Gegenprobe mit Wechsel der Party zwischen Ziel und Abgabe; erworbene Ansprüche erhalten. Mit GR1 B.2/C.1 (Partyarbeit/Eventreihenfolge) zusammenführen, keine zweite Leistungsarchitektur.
- Gildenbericht: guild.js:751–767 verteilt PC-Wissen mit told:pc an sämtliche wahrnehmenden lebenden NPCs. Der vorhandene deskStaff-Pfad (:119–125) fehlt hier; zusätzlich umfasst about sowohl Fakt-Subjekt als auch Objekt. Soll D §8.5: tatsächliche Theken-/Berichtsempfänger und sachlicher Bezug. Zuständige Empfänger begrenzen, belegtes Mithören darf über normale Wissenswege wirken. Weiter nur knows-Fakten, keine Gerüchte, Privat-/Geheimfakten oder fremde Erinnerungen. Fall Schreiber und unbeteiligter Abenteurer in derselben Halle. Gesonderte Faktform für gebundene Anker bleibt der bekannte offene Punkt, keine neue Mechanik vorwegnehmen.

#### B.7 Siedlungseigenart: erreichbare Ankunftskette (E13-01/02 · P2/F)

settlement.js:288–301 ist gegenüber Etappe 13 unverändert: nur letzte resolution type go, auch eine verweigerte, Vergleich mit Ausgangsort und globaler Halt. Gegenproben am ursprünglichen Commit: autorisierte journey.continue mit Ziel Blackgate → null; direkte GO → volle Zeile; GO nach Blackgate mit verweigertem Folgeschritt, Rundreise B→A oder späterem Halt → null. Der normale innerörtliche Zug ergibt korrekt keine Zeile. Die bestehende Reisemechanik kann diese Schritte autorisieren; es handelt sich um Projektionsbeispiele, nicht den Nachweis, dass jede mögliche Zwischenankunft tatsächlich stattgefunden hat.

Gemeinsame Ursache: geordnete, zulässige Ankunftsschritte einschließlich Fortsetzung lesen, Halt/Verweigerung nur in ihrer tatsächlichen Reihenfolge; keine Ankunft versprechen. Bei mehreren Siedlungen bleibt die Ausgabe auf höchstens eine kompakte Anlasszeile begrenzt, Auswahl nachvollziehbar, Formulierung nur für tatsächlich erreichte Zielorte. Nr. 15 (maximal zwei B/C/G-Anlasszeilen) erhalten. Analoges Filtermuster in arrivalPeople (context.js:1514ff.) mit derselben Schutzprobe prüfen, nicht global blind ersetzen. Direkte Reise, Continue nach Halt, verweigerter Folgeschritt, Rundreise, Halt vor/nach B, Regenerate/Swipe und Wiederkehr testen. Keine Änderung der mechanischen Reiseroute, kein erzwungener Zusatzturn.

#### B.8 Späterer Wachstumsschutz und vorbereitete Schnittstellen (E12-08, E13-03 · P3/F/B)

- foundEvents (anchors.js:293–302) prüft bei located weder konkrete zulässige Quelle noch räumliche Passung. Original-E12-Probe how:'search' an unpassendem Ort und how:'anything' → anchor.found. Vor produktivem G-M1/D1b-Einsatz abgesicherte Such-/Lokalisierungsevidenz; zulässiger Suchbereich muss nicht exakt Ankerraum sein. Bericht, Besuch, Fund, Materialisierung getrennt. Noch kein aktueller produktiver Gameplay-Blocker nachgewiesen; nicht als vorgezogenen D1b-Auftrag führen.
- settlement_character: Kappe 160; packPlan erzwingt sie für atomare Quellen nicht (context_sources.js:392,421ff.), Diagnose ist bewusst die bestehende allgemeine F5-Semantik. E13-Gegenprobe: synthetischer character mit jedem String ≤140 und drei Saaten → 205 Tokens, ausgegeben und overCap diagnostiziert. Die vorhandenen fünf realen Inhalte bleiben bei allen Saatvarianten innerhalb 94–136 Tokens voll, 46–67 kurz. Schema-/Contenttest begrenzt Einzelwerte, nicht jede aggregierte Zeile. Vor Ausbau automatische Prüfung aller Saatvarianten und knappe vollständige Feldwahl oder Contentablehnung; keine globale F5-Umstellung und keine pauschale Kürzung jetziger Lore. Nr. 15 betrifft Anzahl, nicht diesen Wachstumsschutz.

### C. Abweichende bzw. einschränkende GPT-Bewertungen zu Claudes unverändertem Bericht

#### C.1 Nr. 12 – Wissensschutz: kein secret-Fakt ist noch nicht dieselbe Spielerwissensprojektion (E10-03 · P2/F/S)

Zustimmung zum Ausschluss von visibility:'secret' für Beruf/Wohnort. knownAs (hint_slot.js:215–220) nutzt aber weiter role/descriptors[0] als Ersatz. Finale Gegenprobe: name "Maren Black", known_name:'', commoner, descriptors:['maren black'] → "the maren black (whose name he does not know)". Ein unbekannter Name kann damit über den Alternativtext wieder erscheinen; der originale E10-Test Nera Black liefert denselben Widerspruch. whereabout-/Berufsabfrage liest weiter truth ohne vollständige Erwerbs-/Perspektivprüfung; Reichweite des Restfalls private/ungewusst zunächst an realen Quellen prüfen. Gemeinsame kanonische Identitäts-/Wissensprojektion benutzen, keine zweite Namenslogik. Ganz unbekannt/Teilname, vertraulicher Beruf/Ort, aktuellerer Aufenthaltsbeleg und NOT YET SHOWN mit C-handle und GR1 B.3 schützen. Nr. 12 nicht rückgängig machen.

#### C.2 Nr. 13 – korrekter Gewalttext, aber noch unzureichende mechanische Belegautorität (E11-01 · P1-Prüfpriorität/F)

Zustimmung zur Entfernung von insult/threat als automatischem Anlass für Gewalt, S11 und ENT-143. Die tatsächlich betroffene stanceRefusal (world.js:810–821) nutzt weiterhin shownBy.ok, bei hostile nur shown.how='did'. knowledge.js:560–594 prüft kopierte Textstelle/Sprecher/Akteurszuordnung, nicht hinreichend die inhaltliche Autorität des gemeldeten kind. Finale isolierte Originalproben: "Maren folded her arms" und "Maren was struck by Alaric" mit hostile → keine Ablehnung; "I will not fight for you," Maren said, mit ally → keine Ablehnung. Kontrollfall bloße ausgesprochene Drohung mit hostile → korrekt abgewiesen. Die bereits vorhandene separate attackCommitted-Prüfung bleibt erhalten; hier ist weder ein kompletter Kampf noch eine tatsächliche natürliche Gewaltbuchung nachgewiesen.

Der Restbefund ist die mechanische Zustandsgrenze, nicht der von Claude korrigierte Prompt. Nur belegte tatsächliche Gewaltbereitschaft/Bündnisautorität und richtige Person/Ziel sollen die mechanische Haltung ändern; beliebiges Handeln, passives Erleiden oder negierte Zusage reichen nicht. Bei uneindeutiger Autorität sozial belassen. Klein integrierend reproduzieren (Parser→World→Fold→Envelope/sideOf im Folgezug); legitime echte Fälle schützen. Keine neue allgemeine Prosa-Wortliste, kein zusätzlicher Modellaufruf, keine Balanceänderung. Entsprechende Belegschwäche bei regard/plan mit B.3/C.3 betrachten, nicht die vier Beispiele als vier Pflichtpatches behandeln.

#### C.3 Nr. 11 – relevante Einladungsänderung: Gegenfacette allein ist kein belegter Meinungswechsel (E11-07 · P2/F)

Zustimmung zur neuen invitationSituation, die Ort, Level und fremde Aufträge entfernt. ownChange in party.js:43–46 nutzt unverändert regardTurn. knowledge.js:819–831,851–861 betrachtet eine neuere Gegenfacette pauschal als Überwindung. Original-E11-Probe: distrust "doubts his honesty about payment", danach trust "trusts his knowledge of healing herbs": frühere Zweifel werden Historie und der Einladungsschlüssel ändert sich. Am finalen Code erneut regardTurn='m.2'; die neue Einladung liest genau diesen Wert. Verschiedene Sachzusammenhänge dürfen gleichzeitig gelten. Keine globalen Beziehungspunkte, kein Rückbau der Nr. 11. Belegte Überwindung/Einladungsrelevanz statt automatisch verdrängter Gegenfacette; S9 bereits bestätigt. S10 (bedeutende spätere gemeinsame Erfahrung ohne erzwungene Rast) bleibt eigener bestätigter Schutzrahmen, Nr. 14 behebt nicht dessen gesamten Umfang.

#### C.4 Nr. 4/5 – räumlicher Anker- und Publikationsschutz richtig, Besitz- und Annahmerest offen (E12-01/02 · P1-Prüfpriorität/F, P2/F/S)

**E12-01:** Der entfernte Halter wird durch Nr. 4 nun korrekt abgelehnt. Finale Originalprobe bindReported + bindAnchorEvents: holder loc.other bei Suche loc.hut → keine Bindung (korrekt); holder loc.hut → lokales Ankerobjekt (korrekt). Dagegen bei auth.take=[1], takeNames[1]='a copper coin', object.new mit Name Copper coin, anchor des Brass seal, in='locked chest' und holder PC: Original bindReported erzeugt das Messingsiegel im PC-Inventar, evidence='Copper coin', grants player.take und anchor.bind. GR2 prüft den räumlichen Halter, nicht die konkrete TAKE-Ermächtigung. Der frühe Ankerpfad (world.js:3903ff.,4006–4036) läuft vor gewöhnlichen Identitäts-/Behälterprüfungen. Nicht zusätzlich einen entfernten Fund als offen führen. Integrierend die tatsächliche Parser-/Firewall-Erreichbarkeit nachstellen, insbesondere fremder TAKE, geschlossener Behälter, falsche Objektidentität. Fund, Bindung und autorisierter Besitzwechsel trennen; bestehende gemeinsame TAKE/GIVE-/Zugriffs-/Mengenlogik benutzen. Kein zweiter Gegenstandsresolver. Legitime Aufnahme im selben oder späteren Zug, kein Duplikat/Respawn, Revision. Mit GR1 B.4/C.2 und B.5 bündeln.

**E12-02:** Nr. 5 schließt die ursprüngliche erneute Neuausschreibung nach Verbrauch/Abgabe. Finale isolierte variableListingWhy-Probe mit Originalschema: abgegebenes Siegel → "was handed to the Guild already: it cannot be recovered again"; wieder zugängliches Objekt → zulässig. Keine Wiederholung des Neuausschreibungsauftrags. Restschutz aus E12-02: Bereits existierendes Listing, dessen referenziertes Objekt zwischen Veröffentlichung und Annahme endgültig abgegeben/zerstört wurde. acceptContract (guild.js:190–214) prüft aktive Exklusivkonflikte, aber nicht diesen Gegenstandszustand erneut. Synthetisches vorhandenes Listing nach Abschluss des anderen Vertrags: isolierter Handler (sachfremde Clear/Hunt/Board-/Fact-Abhängigkeiten gestubbt, activeObjectiveConflict original) gibt ok:true, quest.status und object.created; goalState für consumed:'guild' bleibt ready=false, impossible=false. Die natürliche Erreichbarkeit eines solchen noch gelisteten Auftrags ist hier nicht als vollständiger Brettablauf nachgewiesen. Gezielt mehrere Boards/zulässige Altlistings, Verlust zwischen Angebot und Annahme prüfen; falls erreichbar, denselben Verfügbarkeitsleser bei Annahme verwenden bzw. erledigtes Listing zurückziehen. Kein erneutes Materialisieren, kein pauschaler Fehlschlag bei Verkauf, keine neue Questfamilie.

#### C.5 Nr. 3/20 – korrekte Teilabrechnungsregel, tatsächlicher Abgabezeitpunkt (E12-06 · P2/S)

Zustimmung zur Korrektur des kombinierten Wunsches abseits der Halle und zum korrigierten CONTRACT_V2_RULES-Text. Die weitere Bedingung ist unabhängig davon: Bei tatsächlicher Hallenankunft verzögert world.js:3827–3863 einen turn_in, wenn contractReady (Vollerfüllung) nicht ok ist, statt die mögliche Teilabrechnung nach contractSettlement zu prüfen. Der spätere Retry (:2727–2740) verlangt weiterhin die passende Endszene. Bei einer gültigen Teilabgabe mit weiterem Ortswechsel/Aufgabe im selben Record kann dadurch die zeitlich zulässige Abgabe ausfallen bzw. später ausgewertet werden. Der einfache Ankunftstest der GR2-Korrektur Nr. 3 ist ein wertvoller Positivfall, aber kein Gegenbeleg für diese Mehrschrittkonstellation. Zuerst integrierende Probe, auch mit noch nicht im selben Zug eingelöster Voraussetzung, expliziter Wahl und Unmöglichkeitsfall. Einheitliche Abrechnungsprüfung am autorisierten Abgabezeitpunkt; spätere Leistung darf frühere Abgabe nicht rückwirkend legitimieren. Keine zweite Abgabeautorität, keine automatische Zahlung, O4-C unverändert.

### D. Bekannte Entscheidungen und Beobachtungen – keine Doppelbeauftragung

- **E12-07 READY nach Besitzverlust:** Bereits oben in Etappe 12 offen. Isoliert vorher bestätigt, aktueller slipMarks-Pfad (guild.js:630–643) ergänzt nur eine noch nicht vorhandene Markierung, entfernt/relativiert historische READY nicht. Dynamische goalState-Abgabe bleibt richtig. Gegenwärtige Anzeige aus dem tatsächlichen Zustand, Historie erhalten; Verkauf, Rückerwerb, Vernichtung, Teilstufe und Wiedererwerb prüfen. Kein neuer doppelt gezählter Fehler; in D1a-/Besitzschutz mit aufnehmen.
- **S1–S15:** Die bestätigten Entscheidungen in Abschnitt F des GR1 gelten weiterhin. Nr. 11 erfüllt einen wichtigen Teil von S9, Nr. 13 den Wortlautteil von S11, nicht automatisch alle Restbedingungen. S10 und die übrigen noch nicht vollständig umgesetzten Entscheidungen anhand Abschlussbericht zuordnen. Kein erneuter Entscheidungsdialog für bereits bestätigte Varianten. GPT-D-04 zur XP-Zuordnung teilweise überlappender Mehrzielverträge bleibt offen (guild.js:802–804 weiterhin Ganz-oder-gar-nicht bei mindestens einem frischen Schlüssel); keine neue XP-Formel. Bereits oben bekannte Fragen zu vestierter Hälfte ohne spätere Zahlung, Neuverhandlung, Hörweite, Rastdauer und Ankunftsintervall bleiben genau dort.
- **E13-W1/W2:** Startstadt wird gemäß Auftrag als besucht gelesen, erhält nur die Kurzform. Claude hat den daraus folgenden Verlust der Vollform bereits als Entscheidung dokumentiert. GPT empfiehlt eine einmalige kompakte Startvorstellung mit den Kernmerkmalen ohne falsche "first visit"-Behauptung, ohne neuen Besuchszähler; später kurze Wiederkehr. Kein neuer Pflichtblock für budgetbedingt entfallene Ortsbeschreibung. Bei Änderung der Spezialität den bekannten Lorebook-Konflikt #47–49 ausdrücklich auflösen. Die reduzierte Etappe 13 schloss Lorebookänderungen aus; kein eigenmächtiger Auftrag. Organische Siedlungen, UI-Ortseintrag, institution/site/trades-Verbraucher und die drei zurückgestellten Orte bleiben außerhalb des hier freigegebenen Umfangs.
- **Weitere Beobachtungen:** E10-W1–W3, E11-W1–W3, E13-W3 sowie E12 §4 bleiben über die Originalbelege erhalten. Dungeon-Ankeretagen, Eigentümerfeld, eigener Fakt zum gebundenen Ankerstatus, optionaler Teilabrechnungs-UI-Knopf, X-02-Präferenzstärke und warned ohne typisierte Quelle nicht eigenmächtig ausbauen. G-K4 jetzt durch Siedlungs-Druck-Saat genutzt (E12-Zeitstand "noch kein Verbraucher" historisch richtig); technische Gleichverteilung ist noch keine natürliche Variation. Keine neuen Modellaufrufe.
- **Abnahmestärke:** E10: nur ein geänderter Zug in 1.070 Korpuszügen (+54 geschätzte Tokens). E11: gemeldete +166 Extractor-Tokens statt +80 Planwert und +111 Narrator-Vertrag. E12: Board-System 3.071 statt 2.357 (+714, innerhalb +800), geskriptete kompakte/lange Antwort 606/1.458, kein realer Generatorlauf. E13: 21 von 327 Korpuszügen nur Kurzform, Ø+3,25; volle Varianten 94–136, kurz 46–67, deutlich über ursprünglichem Planwert, aktuell innerhalb Kappe. Keine dieser Messungen ersetzt reale Rollenprompts/Providerkosten und natürliche Qualität. Etappe 14 ist eine gute technische Mock-/Replay-Abnahme, keine persönliche Spielfreigabe. Die noch offenen GR2-Schutzfälle (Teilabrechnung bei getragener Sache, Gildenkandidat, Panelpfad, Geschwisterort, Katalog bei anderweitigem Verlust, q.ready-Notiz, Importzyklus TDZ, alte Prüfer-Schlüssel, Reihenfolge beim Plan-Hören, übrige FITS-/Hindernisfrage) bleiben in Claudes unverändertem Originalabschnitt; nicht zusätzlich doppelt beauftragen.
- **GR1-Schnittstelle:** Dieses Kapitel ersetzt keine der 52 GR1-Gruppen und ist keine erneute vollständige Revision der Etappen 1–9. Gemeinsame Besitz-, Ereignisreihenfolge-, Wissens-/Personen- und Kontextursachen im späteren Restauftrag einmal bündeln und den finalen Code dafür jeweils gegenprüfen; insbesondere A Nr. 19 nicht nochmals als allgemeine Teilkaufkorrektur beauftragen. Kein pauschales neues Budget, keine neue Architektur, kein großer Langlauf oder bezahlter Call ohne gesonderte Freigabe.

### E. Vollständigkeit des Abgleichs / gemeinsame Restzuordnung

| Etappe | Zustimmung zu Claude / bereits bekannte Punkte | Eigenständige oder verbleibende Ergänzungen |
|---|---|---|
| 10 (6 Gruppen) | E10-02 Teil (Nr. 9); E10-03 Teil (Nr. 12); Wirkungsbereich E10-04/06 durch Nr. 10 begrenzt | E10-01/02 Rest → B.1; E10-03 Rest → C.1; E10-04, E10-05, E10-06 → B.2 |
| 11 (8 Gruppen) | E11-01 Wortlaut/S11 (Nr. 13); E11-02 Teil Hörprüfung (Nr. 16); E11-03 Ankunftszeit (Nr. 17); E11-04 Absprache (Nr. 8); E11-07 S9-Grundlage (Nr. 11) | E11-01 Rest → C.2; E11-02/03 → B.3; E11-04 regard/Version → B.1; E11-05, E11-06, E11-08 → B.4; E11-07 Rest → C.3 |
| 12 (8 Gruppen) | E12-01 Halter (Nr. 4); E12-02 neues Listing (Nr. 5); E12-06 Teil/Prompt (Nr. 3/20); E12-07 schon in Etappe 12 offen | E12-01/02 Rest → C.4; E12-03 → B.5; E12-04, E12-05 → B.6; E12-06 Rest → C.5; E12-07 → D; E12-08 → B.8 |
| 13 (3 Gruppen) | Nr. 15 schützt Zeilenanzahl; bekannte Startstadt-/Lorebook-/Contentfragen in D | E13-01, E13-02 → B.7; E13-03 → B.8 |

Damit sind alle 25 GPT-Kennungen berücksichtigt. Claudes 19 unterschiedlichen Ursachen bleiben ausschließlich in seinem Originalabschnitt beschrieben. Die A-Tabelle ist keine zweite Implementierungsliste. **Keine 25 Einzelaufträge.** Die beiden P1-Prüfpunkte C.2 und C.4 sind trotz GR2 auf der isolierten Funktionsgrenze erneut nachweisbar; vor natürlicher Abnahme integrierend priorisieren. Die weiteren P2-Reste entlang der gemeinsam betroffenen Autoritäts-/Chronologie-/Projektionspfade bündeln. P3-Wachstumsschutz und bewusst spätere Schnittstellen nicht automatisch zu einem großen aktuellen Paket machen. Bereits behobene Teilursachen ausschließlich als Regressionsschutz. Grundarchitektur von B/C, gemeinsamer Ankerbestand, D1a-Verträge, deterministische Siedlungsidentität und F5 beibehalten.

**Kein Produktwrite, keine Register-/Kanonänderung, kein neuer Versionsstand und keine Freigabe durch GPT.** Die anschließende konsolidierte Restbeauftragung einschließlich GR1-Resten und S1–S15 ist ein gesonderter Arbeitsschritt; erst danach nach ausdrücklicher Budgetfreigabe der natürliche Vergleich mit OpenRouter und die persönliche Spielabnahme.
