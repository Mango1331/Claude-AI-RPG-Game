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
| 3 | Dungeon-Lebenszyklus, Räumungsaufträge | abgeschlossen | dieser Commit |
| 4 | Evidenz, Party, Kampfauswahl | offen (nächste) | |
| 5 | Handel, Besitz, Benutzen | offen | |
| 6 | Ausrüstungsprofil, E1 | offen | |
| 7 | Lernen, Attributverteilung | offen | |
| 8 | F5a Kontextarchitektur | offen | |
| 9 | F5b Auflösung, gestufte Verzeichnisse | offen | |
| GR1 | Gegenreview 1 | offen | |
| 10 | B Paket 2, Hinweisplatz | offen | |
| 11 | C-1, C-2, C-3 (3.1–3.3) | offen | |
| 12 | Ankerkern G-M0, D1a, I-P0 | offen | |
| 13 | Siedlungseigenart G-K2/I-P3 | offen | |
| GR2 | Gegenreview 2 | offen | |
| 14 | Abschluss | offen | |

## Vertragsversionen (je höchstens einmal anheben)

| Vertrag | Ausgang | aktuell | angehoben in |
|---|---|---|---|
| Extractor | extract-5.30 | extract-5.30 | – |
| Delta | delta-1.19 | delta-1.19 | – |
| Kommandos | cmd-1.9 | cmd-1.9 | – |
| Brett | board-5.5 | board-5.5 | – |
| Planner | plan-c0.2 | plan-c0.2 | – |
| Narrator (inhaltlich genau einmal, Etappe 11) | Revision .280 | unverändert | – |

## Schalter (Standard an)

| Schalter | Etappe | Standard | Wirkung |
|---|---|---|---|
| – | | | |

## Reviewtore

| Tor | Status |
|---|---|
| Gegenreview 1 (nach Etappe 9) | offen |
| Gegenreview 2 (nach Etappe 13) | offen |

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

**Nächste offene Etappe:** 4.

**Nächste offene Etappe:** 4.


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

**Nächste offene Etappe:** 4.

**Nächste offene Etappe:** 4.
