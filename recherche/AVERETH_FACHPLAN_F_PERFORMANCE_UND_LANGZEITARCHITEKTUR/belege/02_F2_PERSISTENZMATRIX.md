# Fachplan F – Anlage F2: Persistenzmatrix (Datenmodell je Nachricht, historische Anzeigen, SillyTavern, Reduktion)

**Herkunft:** Arbeitsanlage zu [Fachplan F](../../AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md), erstellt als lesende Codekarte; die tragenden Aussagen wurden für den Plan im Code gegengelesen. Worktrees: `git worktree add --detach <p279> 8ccd337b` bzw. `<p277> cd5a9536`; Langlauf-Momentaufnahmen mit `kampagnen_regie.mjs` aus [Forschung F](../../AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/README.md) neu erzeugen (`<runs>`).

**Basis und Kennzeichnung** wie Anlage F1: ENGINE = `<p279>/avereth-engine` @ 8ccd337b; ST = SillyTavern 1.19.1 (`ST script.js` = public/script.js, `ST chats.js` = src/endpoints/chats.js, `ST server-main.js`, `ST extensions.js`). Ohne Zusatz = **Code**; **Schluss:** = Folgerung; **Messung:** = eigene Messung mit `werkzeuge/feldgroessen.py` (nur lesend) an zwei natürlichen Chats: `testrun_10b/user-20261130-195255-277/originals/chat.jsonl` (.277, 63 Nachrichten, 1.145.324 B) und `testrun_10b/user-20261130-143042-276/originals/chat.jsonl` (.276, 49 Nachrichten, 1.011.097 B). Messwerte zu .279 liegen nicht vor; .279 schreibt keine neuen Felder, vergrößert aber Kampf-HUDs (s. a6).

Klassen: **1** autoritatives Ereignis · **2** Originaltext · **3** Revisions-/Identitätsinformation · **4** abgeleitete Anzeige (auch prompt-wirksam abgeleitete Hinweise) · **5** Diagnose/Messung · **6** Host-Kopie/Metadaten.
„rekonstruierbar?“: aus `fold(Präfix bis zur Nachricht)` + eigenem Record; sonst wird die fehlende Eingabe genannt.

---

## (a) Datenmodell je Nachricht

### a1. Record `extra.avereth` – alle Nachrichtentypen

| Feld | Schreiber | Leser | Klasse | rekonstruierbar? |
|---|---|---|---|---|
| `events` | Spieler `runtime.js:893` (`commit`; Inhalt aus `plannedTurn`/`executeMappedTurn`/`playerTurn`/`nativeAction`); Antwort `runtime.js:1295,1314,1323–1324,828`; Begrüßung `host.js:206`; leer bei pending/skipped/system_answer/incomplete (`runtime.js:1099,1111,1118`; `index.js:122,636`) | Faltung `host.js:113,133–139`; damit Prompt (`turnContext`, `host.js:257–271`), UI-Projektion, `combatChronicle` (`host.js:264`, `runtime.js:1160,1318`), Zugkarten (`turn_changes.js:71,86,120,176,210`), Export (`index.js:818`), historyKey (F1 M10), verifySavedChat (F1 M17) | 1 – enthält aber auch Audit-Ereignisse mit Laufzeitdaten: `extract.applied.d.ms` (`turn.js:134`), `extract.failed.d.ms` (`world.js:4337`), `turn.begun.d.input` = erste 240 Zeichen des Spielertexts (`turn.js:76`); der Reducer ignoriert `cmd.*`/`extract.applied` (`domain.js:348–357`) | **Nein.** Entsteht aus Modellausgaben (Planner/Interpreter, Extraktor, Board, Forge), RNG-Stand und Content-/Engine-Version. *Schluss:* allenfalls durch Wiederausführung mit gespeicherten Modellantworten (`interp.commands`, `extraction.raw`) bei gleicher Version |
| `v` | alle Record-Literale (`host.js:206`; `runtime.js:63` → `:423,532,551,574,602,943,967,975,993,1099,1111,1118,1324,1471`) | kein Leser im Produkt (grep) | 3 | ja (Konstante je Schreibpfad) |
| `build` | `host.js:32` bei **jedem** `setRec` (in place am übergebenen Objekt) | Ereignisexport `index.js:818` | 3/5 | nein (Build zur Schreibzeit; 8ccd337b schreibt noch `…278`, `util.js:6`) |

### a2. Spieler-Record (V4)

| Feld | Schreiber | Leser | Klasse | rekonstruierbar? |
|---|---|---|---|---|
| `input_hash` | `runtime.js:867` → Records | F1 M3 | 3 | nein (Beleg des gebuchten Texts; aus dem aktuellen Text gerechnet wertlos) |
| `route` | `runtime.js:423,532,551,574,602,943,967,975,993` | `retryBoard` `runtime.js:879` | 3 | *Schluss:* aus `ir`/`plan` ableitbar |
| `ir` {v, route, reason, links, acts} | `runtime.js:423,465,551,574,602` (`irRec` aus `:521,933,938,947`), `:943,967,975,994` | kein Produktleser außer Export (grep) | 5 | teilweise: `readTurn(mes, fold(<u).state, content)` (`ir.js`) deterministisch (*Schluss*); `acts` aus Planner nein |
| `plan` {version, mode, ms, repaired, failed, error, **raw[]** (≤3×2000 Z.), **llm[]**, recovery, a0, dropped, notes, free, hint, mapped, travel_frame, hud_binding, hud_normalized} | `runtime.js:412–419,512–516` | Board-Wiederholung `runtime.js:395–396` (raw, travel_frame, hud_*); `notExecutedCause` `:1039–1044`; `perfSummary` `:1353`; F1 M17 (`failed`) | 5 (raw = Modelltext) | nein (Modellausgabe, Zeit) |
| `interp` {version, ms, failed, repaired, commands, error, llm} | `runtime.js:420,976,995` | Wiederverwendung `:396,971`; Fehlerpfade `:880,955,1012`; Prompt-Projektion entfernt abgelehnte Eingaben `host.js:604`; F1 M17 | 3 (`failed`, prompt-wirksam) / 5 (`commands` = Modellentscheidung, `ms`, `llm`) | nein |
| `command` {panels, llm, posted} | `runtime.js:423,532,551,605,943,967,997`; `posted` in place `:1020` | `lastPlayerIndex` `host.js:183`; `turnBlock` `host.js:254,256,268`; `processReplyAny` `runtime.js:1098`; `:1018–1024`; Panel-Text → System-Nachricht `index.js:510` | `panels` 4; `posted`/`llm` 3 | `panels`: *Schluss:* durch Wiederausführung des Befehls aus fold(<u); `posted`: nein |
| `board` {branch, rank, ms, failed, manualRetry, listings, llm} | `runtime.js:603,996` | `retryBoard` `:879`; `perfSummary` `:1354` | 3/5 | nein (Modellausgang); die Aushänge selbst stehen in Events |
| `forge` {version, entries{key:{hash,name,flavor?,fallback?}}, ms, llm, repaired, reused} | `runtime.js:687` (`withGrowth`) | Wiederverwendung `runtime.js:628–633`; `perfSummary` `:1355` | 5 (Cache von Modellnamen) | nein; gebuchte Namen stehen in `skill.defined`-Events |
| `party_call` / `party_calls` | `runtime.js:527,604,941,943` | `turnPerf` `runtime.js:838` | 5 | nein |
| `action_error` | `runtime.js:532` | Prompt-Projektion `host.js:604`; Composer `action_composer.js:402,526`; Zugkarten `turn_changes.js:73`, `turncard.js:29`; `runtime.js:954,1011` | 3 (prompt-wirksam: Eingabe fällt aus dem Prompt) | *Schluss:* nur bei rein deterministischen Ablehnungen |
| `own_phase_refused` | `runtime.js:574` | `turnBlock` `host.js:258`; Prompt-Projektion `host.js:608–609`; `extractionRequest` `runtime.js:1136` | 3 (prompt-wirksam) | *Schluss:* ja aus `outcome.recorded` (keine pc-Aktion) |
| `target_question` | `runtime.js:574` | `runtime.js:1024` | 4 | nein (Planner-Intent) |
| `continuation` {kind:'planner_not_executed', reason} | `runtime.js:957` | `turnBlock` `host.js:250–251` (Korrektur im nächsten Prompt); F1 M17 | 3 (prompt-wirksam) | nein (Laufzeitursache) |
| `perf` {wait_ms, engine_ms, folds, fold_ms} | `runtime.js:953,979,1001` | `perfSummary` `runtime.js:1340–1352` (nur letzter Zug) | 5 | nein (Zeit) |
| `action_input` (Kopie) + `action_input_hash` | `runtime.js:892` | F1 M4 (`host.js:84–85`); `turnBlock` `host.js:259–260` (INPUT MODE im Prompt) | 3 (gebuchter Schnappschuss) | nein, sobald `extra.avereth_action_input` später geändert wurde – genau das soll erkannt werden |
| `narrator_recovery` | `index.js:613`; `narrator_recovery.js:63` | `narrator_recovery.js:52`; `index.js:994` | 3 (Einmal-Marker) | nein |

### a3. Antwort-Record (V4) und Begrüßung

| Feld | Schreiber | Leser | Klasse | rekonstruierbar? |
|---|---|---|---|---|
| `text_hash` | F1 M2 | F1 M2 | 3 | nein |
| `extraction.status` (pending/applied/failed/late/skipped/incomplete) | `runtime.js:828,1111,1118,1295,1315,1325,1471`; `index.js:122,181,636` | historyKey; `current()`; `world_jobs.js:45`; `pendingExtraction`; `index.js:113,161,456`; Zugkarten `turn_changes.js:83`; Stempel `projection.js:22`; F1 M17 | 3 | nein (Lebenszyklus) |
| `extraction.raw` (validierter Extraktor-JSON) | `runtime.js:1315,1325` | kein Produktleser (grep) | 5 (Modellausgabe, Evidenz) | nein – **einzige** Quelle, um Antwort-Events neu abzuleiten |
| `extraction.{version, ms, repaired, recovery, deltas, missing, llm, error, error_kind, movement_reviewed, reason}` | wie oben | `perfSummary` `:1357`; UI-Status | 5 | nein |
| `narration` {ms, context (Prompt-Diagnose `context.js:1172–1178`), empty} | `runtime.js:1081,1104,1111,1118,1326` | `perfSummary` `:1356`; `narrator_recovery.js:52` (`empty`); `context` nur Werkzeuge (`tools/st_live/*`) | 5 | nein (Zeit, Prompt-Diagnose) |
| `corrections` | `runtime.js:828,1111,1118,1295,1319–1321` | `turnBlock` `host.js:260` – nur die **vorige** Antwort speist den nächsten Prompt | 4 (prompt-wirksam) | teilweise: Konstanten + `stillAt(fold)` ja; Weltkorrekturen nur durch erneutes `applyWorld` mit `extraction.raw` (*Schluss*) |
| `rejected` | `runtime.js:1327` | `turnBlock` `host.js:262` (WHERE-Kopf); `historyMark` `host.js:640–647` (Prompt-Historie im Fenster); `worldPanel` beim Rendern | 4 (prompt-wirksam) | **ja** aus `delta.rejected`-Events (gleiche Daten, `world.js:366–371`) |
| `system` | `runtime.js:1315,1327` | nur `worldPanel` beim Rendern | 4 | *Schluss:* nur durch erneutes `applyWorld` |
| `panel` (System-Block, Zeilen) | `display()` `runtime.js:1055,1058` → `:1111,1118,1294–1295,1313–1314,1322–1328`; `index.js:636` | `showPanel` bei Neuanzeige `runtime.js:1386,1409,1421,1450,1460` | 4 | ja (V4): `worldPanel(fold(<id).state, content, reply)` (`display.js:244–322`), `reply` aus Events, `rejected`, `system`, Status; `opened` nicht gespeichert (*Schluss:* aus Events oder erneutem `replyTurnV4`). Byte-gleich nur mit gleicher Content- und Renderer-Version |
| `hud` (HTML) | `display()` `runtime.js:1056` (gleiche Stellen wie `panel`); das HUD des Panels-Pfads (`runtime.js:1024`) landet nicht im Record, sondern im `display_text` der System-Nachricht (`index.js:263,510`) | `showPanel`; `display_text`; das **letzte** Kampf-HUD im DOM ist Eingabefläche des Composers (`action_composer.js:329–333,415–420`) | 4 | ja: `boardView(…) + renderHud(fold(≤id).state, content, mode)` (`runtime.js:1056`; `hud.js:70–73,364–386`); `mode` = damalige Einstellung `settings().hud`, im HTML ablesbar; Content-/Renderer-Version |
| `system_answer` | `runtime.js:1099` | `turnBlock` `host.js:260,262` | 3 | ja (aus `command.llm` der Spielernachricht) |
| `continuation` {kind:'world_not_applied'} | `runtime.js:1295`; gelöscht `index.js:181` | `index.js:371`; F1 M17 | 3 | nein |
| Begrüßungs-Record {v:2, events (`campaign.started` …), text_hash, build} | `host.js:206` | Faltung; `campaignSupport` `runtime.js:128–158`; `campaignSeed` `index.js:914` | 1/3 | nein (Seed aus `newSeed()` `index.js:411` → `Math.random` `rng.js:25`) |
| V3-Felder (`report_error`, `attackers*`, `unplaced*`, `recovery`, `accepted`, `retcon`) | `host.js:413–417,457–463,574–577` | nur V3-Pfad; V3-Kampagnen werden abgewiesen (`runtime.js:137–158`, `index.js:408,755`) | – | – |

### a4. `extra` außerhalb des Records

| Feld | Schreiber | Leser | Klasse | rekonstruierbar? |
|---|---|---|---|---|
| `extra.display_text` | Antworten `host.js:544` (`showPanel`); System-Panels mit HUD `index.js:263`; Spieler mit HUD `action_composer.js:33`; inaktive Zeilen `runtime.js:1380,1404`; Wiederherstellung `:1384,1453`; gelöscht `runtime.js:889,1071,1382,1454`, `host.js:546` | ST-Rendering (`ST script.js:2529,2036`); `onNativeEditRendered` `index.js:741–744`; Archiv `runtime.js:1379,1462` | 4 | ja: `displaySystemPanel(panel) + mes + hud` (`host.js:506–547`); Spieler: `displayInput` aus `avereth_action_input` (`action_composer.js:30–35`); inaktiv: Konstante + `mes`; unplayed: `restoreEditedView` (`runtime.js:1405–1408`) |
| `extra.avereth_action_input` {v, id, revision, origin{avatar_url, file_name, ch_name, campaign}, base_revision, encounter, mode, selection, text, label} | `action_composer.js:528,625` | F1 M4/M5; `plannedTurn` `runtime.js:393–394`; Request-Meta `index.js:586,594,599`; Stream `narrator_stream.js:54–55`; historyKey; F1 M17 | 3 (+ `text` Klasse 2) | nein (Spielerauswahl) |
| `extra.avereth_reply_parent` | `revisions.js:37` | `parentOf` `revisions.js:24`; F1 M17 | 3 | nein |
| `extra.avereth_notice_for` | `index.js:484` | `index.js:481`; Prompt-Projektion `host.js:614`; Composer `action_composer.js:530` | 3 | nein |
| `extra.{type:'comment', isSmallSys:false, avereth_panel:true}` (System-Nachrichten) | `index.js:261` | ST (`isSmallSys` steuert Swipes, `ST script.js:6846`) | 6 | – |

### a5. Felder auf Nachrichtenebene (nicht in `swipe_info`)

| Feld | Schreiber | Leser | Klasse | rekonstruierbar? |
|---|---|---|---|---|
| `avereth_parent` | `revisions.js:68` | `revisions.js:24,31,58`; F1 M17 | 3 | nein |
| `avereth_fork` | `revisions.js:57` | `revisions.js:58`; F1 M17 | 3 | nein |
| `avereth_inactive` | `revisions.js:72–73` | `activeMessage` `revisions.js:49–51` → Faltung, Prompt, UI; `actionPrefix` `action_input.js:28`; Stempel; Zugkarten `turncard.js:24–25`; F1 M17 | 3 | ja aus Elternlinks (`reconcileRevisions`), sofern Links existieren |
| `avereth_unplayed` | `runtime.js:1433,1463`; gelöscht `:890,1436,1457` | `messageEvents` `host.js:49`; historyKey; actionPrefix; Prompt-Projektion `host.js:613`; `turnBlock` `host.js:249`; Stempel; F1 M17 | 3 | nein |
| `avereth_protected_edit` | `runtime.js:1432`; gelöscht `:1435` | `runtime.js:873,1405,1429`; `index.js:132`; F1 M17 | 3 | *Schluss:* ja über `inputRecordError(msg)` (`host.js:82`); der Text ist eine Kopie |
| `avereth_edits[]` {swipe, hash, text?, record} | `runtime.js:1442–1444` | Wiederherstellung `runtime.js:1446,1458`; F1 M17 serialisiert es ganz | 2 + 3 (Archiv mit **vollständigem** altem Record inkl. `hud`/`panel`) | nein |
| `avereth_edit_display` / `avereth_prior_display` | `runtime.js:1462` / `:1379` | `runtime.js:1453` / `:1383–1385` | 4 | ja wie `display_text` |
| `is_system = true` auf Befehlszeilen | `index.js:508` | ST-Prompt (`ST script.js:4496`); `lastPlayerIndex` `host.js:183` | 3 | nein |
| `mes` (umgeschrieben) | `runtime.js:1096` (Tracker-/Report-Blöcke entfernt); `index.js:96` (Begrüßung aufgelöst) | alle | 2 | der Text vor dem Umschreiben wird nicht gespeichert |

### a6. Host-Kopien, Metadaten, Neues in .279

| Feld | Schreiber | Leser | Klasse | rekonstruierbar? |
|---|---|---|---|---|
| `swipes[swipe_id]` | `host.js:40` (`syncSwipe`); ST (c1) | ST beim Swipe (`ST script.js:7011`) | 2/6 | nein für Alternativen |
| `swipe_info[n].extra` (vollständige `extra`-Kopie: Record, `display_text`, Eingabe, Elternlink) | `host.js:42` bei jedem `setRec` (nur bei vorhandenen Swipes); ST `script.js:3711,3841,6797,6807,6939,10351` | ST `syncSwipeToMes` (`:7015`) → wird beim Swipe wieder `extra`; F1 M17 (`continuation.js:9`) | 6 | aktiver Swipe = `extra`; für **inaktive** Swipes einzige Quelle ihrer Records → nein |
| `swipe_info[n].{send_date, gen_started, gen_finished}` | ST | ST | 6 | – |
| `chat_metadata.avereth_save_revision` | `action_persistence.js:62–63` | F1 M19 | 3 | nein |
| `chat_metadata.pending_action_input` | `action_composer.js:617,627` | F1 M6 | 3 | nein |
| `chat_metadata.integrity` (ST) | `ST script.js:7665–7667` | `ST chats.js:337–369` | 6 | – |
| **.279 Kampflinie** | kein neues Feld: HTML in `record.hud` (`hud.js:342–343`, `combatLineHtml` `:272–291`) mit `data-line-bands` (JSON aller Paarbänder, `:290`), `data-line-reach` (`:287`), `data-avereth-skill-reach` (`:333`), leere `data-line-of` (`:303`); damit auch in `display_text` und beiden `swipe_info`-Kopien | Composer nur am **aktiven** Kampf-HUD (`action_composer.js:329–333,415–420`) | 4 | ja: `combatLine(fold(≤id).state, label)` (`combat_line.js:37–70`) |
| **.279 „Taktik anfragen“** | nichts gespeichert (`tactic_ask.js:15–27`; `action_composer.js:423–436,510–520`); Ergebnis ist eine Spielernachricht `#party tactic …` mit Record (native Party-Steuerung `runtime.js:919–925,935–943`: `party.*`-Events, `command.panels`, `party_call`) + System-Panel (`index.js:504–511`) | – | – | – |

Diff .277→.279 bestätigt: keine neuen `setRec`-, `extra.*`-, `chat_metadata`- oder `avereth_*`-Schreiber (grep über alle geänderten `src`-Dateien).

### a7. Gewicht der Klassen in natürlichen Chats (Messung)

| Anteil an der Datei | .277 (63 Nachr., ⌀ 18,2 KB) | .276 (49 Nachr., ⌀ 20,6 KB) |
|---|---:|---:|
| K1 `events` im Record | 19,5 % | 22,3 % |
| K1 `events` in `swipe_info`-Kopien | 5,8 % | 6,6 % |
| K4 `display_text` in `extra` | 15,7 % | 15,4 % |
| K4 `display_text` in `swipe_info` | 15,5 % | 15,2 % |
| K4 `hud`+`panel` im Record | 10,0 % | 9,5 % |
| K4 `hud`+`panel` in `swipe_info` | 10,0 % | 9,5 % |
| K4 `corrections`+`rejected`+`system` | 0,5 % | 0,4 % |
| K2 `mes`+`swipes` | 7,4 % | 7,0 % |
| K5 Telemetrie im Record (`narration.context` allein 2,2 % / 2,0 %; `extraction.raw` 1,7 % / 1,9 %) | 5,2 % | 5,0 % |
| K3 Identität/Revision (Hashes, Eingaben, `command`, `v`, `build`) | 2,3 % | 1,9 % |
| K6 übrige `swipe_info`-Inhalte + ST-Felder | 6,2 % | 5,8 % |
| **Anzeige gesamt (K4)** | **51,3 %** | **49,5 %** |
| **`swipe_info` gesamt** | **37,0 %** | **36,6 %** |

Rest bis 100 %: JSON-Syntax. In beiden Chats gab es keine Edits/Forks (keine `avereth_*`-Felder auf Nachrichtenebene). *Schluss:* Anzeigen machen rund die Hälfte der Datei aus; das liegt über der Spanne „−25–35 %“ des Vorberichts (§6.3, synthetische Läufe).

---

## (b) Historische Anzeigen

| Anzeige | Renderer und Eingaben | deterministisch aus fold(Präfix)+Record? | Verlust, wenn nur Events + Prosa bleiben | Wechselwirkung mit Swipes und späteren Edits |
|---|---|---|---|---|
| **Kampf-HUD** (mit .279-Kampflinie und Partyzeile) | `renderHud` → `combatHud(state, content)` (`hud.js:293–352,364–368`) ← `display()` (`runtime.js:1054–1059`) mit `reply.state` = Zustand **nach** der Antwort (solange `pending`: Zustand davor, `runtime.js:1117`; nach Extraktion neu, `:1322`). Eingaben: `encounter` (combatants, order, current, line, log), Szene, Content (Skills, Items), Modus | ja bei gleichem Build und Content (reine Funktion, `hud.js:10–12`) | Für die Spielmechanik nichts. Historisch: das Bild, das der Spieler damals sah (alte Panels sind ohnehin deaktiviert, `action_composer.js:333`). Für die **letzte** Antwort ist das HUD Eingabefläche des Composers (`:329–333,415–420`) → muss gerendert werden | Jeder Swipe hat eigenes HUD in `swipe_info`. Ein Edit davor macht das Suffix inaktiv: Anzeige wird „[AVERETH · Inactive revision …]“ (`runtime.js:1380`), `hud` bleibt im Record und kehrt bei Reaktivierung zurück (`:1382–1386`). *Schluss:* das gespeicherte HUD wird nie nachgeführt, wenn eine ältere Änderung die Faltung verschiebt; Neurendern zeigte den neuen Stand |
| **Charakter- und Weltpanel** (außerhalb des Kampfs) | `renderHud` (`hud.js:364–386`): `panel('Alaric', characterRows …)`, `panel('World', worldRows …)`, `groundItems`, `skillOfferLines`, `partyView`; dazu `boardView` (`hud.js:70–73`) | ja (Zustand, Content, Modus; Panels-Pfad zusätzlich `showFreePoints`, `runtime.js:1024`) | nichts für das Spiel. Seit .277 blendet CSS Charakterpanel und Partyzeile in **allen** Antworten aus, außer bei `legacyHud` (`style.css:514–519`, `index.js:909–911`) → gespeichert, aber standardmäßig unsichtbar | wie oben |
| **System-Block** (`panel` → `displaySystemPanel`) | `worldPanel(before, content, reply)` (`display.js:244–322`); Darstellung `displaySystemPanel` + `playerFacingLines` (`host.js:473–532`). Eingaben: fold(<id), `reply` {events, state, rejected, system, opened, failed, pending}, Content | teilweise: `rejected` aus Events, `system`/`opened` nur durch erneutes `applyWorld` (*Schluss*) | der in der Antwort sichtbare Auflösungsbericht (Kampflog, Proben, Ablehnungen, NOT ARRIVED); vieles ist aus Events ableitbar (die Zugkarten tun das, `turn_changes.js`) | wie oben; Edit einer Antwort ohne Extraktion behält Panel/HUD (`runtime.js:1419–1423`) |
| **`display_text`** | Zusammensetzung `showPanel` (`host.js:539–547`); Spieler `displayInput` (`action_composer.js:30–35`); inaktiv/unplayed (`runtime.js:1380,1408`) | ja aus `panel`+`mes`+`hud` bzw. `avereth_action_input` | ST zeigt ohne `display_text` nur `mes` (`ST script.js:2529,2036`) | ST löscht `display_text` beim Swipe und stellt die Kopie der Alternative aus `swipe_info` her (`ST script.js:10122,7015`); Translate kann es leeren → `restoreEditedView` baut aus `panel`/`hud` neu (`runtime.js:1398–1410`) |
| **Zugkarten** „Was hat sich geändert?“ | `turnChanges(before, after, playerRecord, answerRecord, content)` (`turn_changes.js:66–222`) über `projection.turns` (`projection.js:141–166`), Ansicht `turncard.js:36–62` | ja; nie gespeichert (`turncard.js:1–4`) | nichts; nur die letzten 12 beantworteten Züge (`TURN_CARDS`, `turncard.js:9,20–33`) | nur aktive Revisionen (`turncard.js:24–27`); Memo über Stempel (`projection.js:146`) |
| **Kampflinie (.279)** | `combatLine(state, label)` (`combat_line.js:37–70`) → `combatLineHtml` (`hud.js:272–291`). Eingaben: `enc.line` (x, lo, hi), `enc.log` seit Alarics letzter Aktion, HP/Seite, Labels | ja | nichts für das Spiel; letzte Antwort muss gerendert sein (Composer liest `data-line-*`) | wie Kampf-HUD; vergrößert jedes Kampf-HUD in `hud`, `display_text` und zwei `swipe_info`-Kopien (*Schluss:* 4 Kopien je Kampfantwort) |
| **Partyzeile** | `partyView(s, content, true)` (`party.js:494–`), in `renderHud` (`hud.js:366–367`) | ja | nichts; ohnehin ausgeblendet (`style.css:519`) | wie oben |
| **Taktik anfragen (.279)** | `tacticAsk(state, content, {draft})` (`tactic_ask.js:15–27`) im Composer | ja, nur aus dem aktuellen Zustand | nichts (nie gespeichert); gespeichert ist nur das Ergebnis (`#party tactic …` + Record + Panel) | Optionen werden nach jeder Änderung neu berechnet (Stempel `action_composer.js:430`) |
| **Befehls-Panels** (System-Nachrichten) | `postPanel` (`index.js:257–267`) mit `command.panels` (+ HUD aus `foldChat(chat)`, `runtime.js:1024`) | Text: gespeichert im Spieler-Record (`command.panels`); HUD ja | eigene System-Nachricht mit `mes` = Panel-Text bleibt (Klasse 2/4) | *Schluss:* ST kann für sie Swipes anlegen (`isSmallSys:false`, `ST script.js:6846`) und `display_text` nach `swipe_info` klonen |

**Gesamtbild „nur Events + Prosa“:** Es gingen nicht nur Anzeigen verloren, sondern auch Klasse-3-Daten, ohne die Faltung und Schutzmechanismen nicht funktionieren: `text_hash`/`input_hash`, Eingabe-Schnappschuss und -Hash, `extraction.status`, `continuation`, `command.posted`, `system_answer`, `own_phase_refused`, `action_error`, `interp.failed`, die Revisionsfelder und `avereth_edits`. Prompt-wirksam abgeleitet sind `corrections`/`rejected` – nur die vorige Antwort bzw. das Historienfenster (Standard `historyTurns: 4`, `index.js:41,523`) wird gelesen. *Schluss:* Mindestbestand = Events + Prosa + Klasse 3 (+ für den letzten Zug die Retry-Caches `plan`/`interp`/`board`/`forge`, + `corrections`/`rejected` im Prompt-Fenster); Klasse 4 ist bis auf Renderer-/Content-Versionsdrift vollständig rekonstruierbar (Ausnahmen `system`/`opened`, s. o.), Klasse 5 ist für ältere Züge entbehrlich.

---

## (c) SillyTavern 1.19.1

### c1. Wie ST `extra` in Swipes kopiert

| Stelle | Was passiert |
|---|---|
| `saveReply` (nicht streamend) `ST script.js:6786–6809` | **nach** MESSAGE_RECEIVED (`:6781`): `swipe_info[swipe_id] = {send_date, gen_started, gen_finished, extra: structuredClone(item.extra)}`; bei Mehrfach-Antworten weitere Kopien ohne `token_count`/`reasoning*` (`:6811–6826`). *Schluss* (sofern ST asynchrone Listener abwartet; `eventSource` liegt nicht im Auszug, die Erweiterung setzt es voraus, `index.js:1050–1052`): die Kopie entsteht im Speicher nach dem Erweiterungs-Save `index.js:664`; der native Endsave `:5573` trägt sie |
| Streaming `ST script.js:3705–3713` | bei **jedem** Fortschritt für `swipe`/`continue`: `swipe_info[swipe_id] = {…, extra: structuredClone(extra)}`; `setFirstSwipe` für andere Typen (`:3833–3845`). Die Erweiterung ersetzt den Record beim ersten Token durch einen kleinen `incomplete`-Record (`index.js:114–126`) |
| `finalizeIntermediaryMessage` `ST script.js:3780` | `syncMesToSwipe` vor MESSAGE_RECEIVED (`:3799`) |
| `syncMesToSwipe` `ST script.js:6896–6942` | `swipes[swipe_id] = mes` (nur wenn `tainted` oder mehr als eine Nachricht), gen-Zeiten, `extra = structuredClone(extra)`; aufgerufen vor jedem Swipe (`:10340`) und nach `ensureSwipes` (`:9134–9135,9187–9188`) |
| `syncSwipeToMes` `ST script.js:6954–7018` | beim Swipe `extra = structuredClone(swipe_info[n].extra) ?? {}` → **neues Objekt**; davor löscht `clearMessageData` `memory, display_text, media, inline_image, files, fileLength, generationType, negative, title, append_title` und gen-Zeiten (`:10119–10134`), **nicht** `extra.avereth` |
| Overswipe/Neugenerierung `ST script.js:10396–10416` | `swipe_id = swipes.length`, `clearMessageData`, MESSAGE_SWIPED (`:10315`), `Generate('swipe')` (`:10317–10320`) → bis zum ersten Token trägt der neue Swipe das alte `extra.avereth` (deshalb `text_hash`, `host.js:7–9`) |
| erster Swipe eines Altchats `ST script.js:10342–10353` | `swipe_info[0] = {…, extra: structuredClone(extra)}` |
| `ensureSwipes` `ST script.js:6837–6887` | keine Swipes für User und `isSmallSys`; fehlende/ungültige `swipe_info[i]` mit `extra: {}` aufgefüllt (`:6879–6883`) |
| Edit `updateMessage` `ST script.js:8178–8182` | ändert `mes` und `swipes[swipe_id]`, **nicht** `swipe_info[swipe_id].extra`; die Erweiterung gleicht über `setRec`→`syncSwipe` an (`host.js:30–44`) |
| `deleteSwipe` `ST script.js:9369–9370` | `swipe_info.splice` |
| Erweiterung `syncSwipe` `host.js:38–44` | bei jedem `setRec`: `swipes[swipe_id] = mes`, `swipe_info[swipe_id].extra = clone(extra)` |

### c2. Was `saveChat` sendet

`ST script.js:7395–7447`: Kopf `{chat_metadata: {...chat_metadata, ...withMetadata}, user_name:'unused', character_name:'unused'}` + ganze (bei `mesId` gekürzte) Nachrichtenliste; ein `JSON.stringify` des gesamten Bodys; `compressRequest` (gzip; Modul nicht im Auszug, Import `:289`); `fetch('/api/chats/save')` – von der Erweiterung abgefangen (`index.js:571–583`), die selbst unkomprimiert schreibt (`action_persistence.js:77`). Auslöser: `saveChatConditional` (`:9412–9439`, setzt `isChatSaving`) und `saveChatDebounced` (`:7361–7382`). Fehler: `integrity` → Popup/Reload (`:7454–7475`), sonst Toast „Chat could not be saved“ (`:7476–7479`). Je erzähltem Zug zwei nicht entprellte Aufrufe: `:5915` (Spielernachricht, vor MESSAGE_SENT) und `:5573` (Ende Generate; streamend `:3815`); Interceptor-Abbruch überspringt den Endsave (`:4566–4570`).

### c3. Was der Server schreibt

- `/save` (`ST chats.js:545–570`) → `trySaveChat` (`:532–543`): JSONL = `chatData.map(JSON.stringify).join('\n')`, **vollständige Neuschreibung**; Integrity-Prüfung gegen die erste Dateizeile (`:535–540`, `checkChatIntegrity` `:337–369`); `tryWriteFileSync` (Modul nicht im Auszug).
- Backup: `_.throttle(backupChat, 10 000 ms, {leading, trailing})` je Nutzer und Chat (`:27–30,59–99`); jede Backupdatei ist der ganze Chat; Altbestände per `removeOldBackups`. *Schluss:* bei ≥ 5 Saves je Zug entstehen typischerweise 1–2 Vollbackups je Zug.
- `/get` (`:592–619`): ganze Datei, `split('\n')`, `tryParse` je Zeile, **unlesbare Zeilen werden still verworfen** (`:577–590`).
- Antwortkompression `compression()` (`ST server-main.js:107`), Body-Limit 500 MB (`:110`).
- Kein Endpunkt liefert nur den Kopf **einer** Datei; `/recent` mit `metadata` liest Kopfzeilen aller jüngsten Chats (`:1054–1145`, `getChatInfo` `:393–462`). *Schluss:* für eine gezielte Revisionsabfrage ungeeignet.

### c4. Rendering und Prompt

ST rendert `extra.display_text || mes` (`ST script.js:2523–2537`; `updateMessageBlock` `:2033–2038`). Die Begrüßung (Nachricht 0) wird beim Rendern aufgelöst und nach `mes` zurückgeschrieben, nur wenn kein abweichendes `display_text` gerendert wird (`:1805–1812`). Prompt: `coreChat = chat.filter(!is_system …)`, flache Kopien mit `mes` (+ reasoning) (`:4496–4551`), an den Interceptor übergeben (`:4564`; `ST extensions.js:2024–2049`). `display_text` kommt im Prompt nie vor (grep: nur `:1809,2036,2529,10122`).

### c5. Was bräche, wenn die Erweiterung in alten Nachrichten weniger speichert

| Weglassen | Folge in ST | Folge in der Erweiterung | Gegenmaßnahme |
|---|---|---|---|
| `display_text` alter Antworten | nur Prosa sichtbar (`:2529`); Swipe stellt die eigene Kopie aus `swipe_info` her (`:7015`) – fehlt sie auch dort, nur Prosa | keine Spielwirkung (Prompt nutzt `mes`, Faltung `events`) | Neurendern bei CHAT_CHANGED/Render-Ereignissen (wie Zugkarten `index.js:1068–1094`) |
| `hud`/`panel` | – | Neuanzeige-Pfade lesen sie (`runtime.js:1386,1409,1421,1450,1460`) → leere Anzeige; Composer braucht das **letzte** Kampf-HUD im DOM (`action_composer.js:329`) | Renderer aus fold(≤id) + Record; letzte Antwort immer gerendert halten |
| Records in `swipe_info` inaktiver Swipes | Swipe zurück lädt `extra` ohne Record (`:7015`) | Ereignisse dieser Alternative verloren, Faltung anders | nicht weglassen (einzige Quelle) |
| `swipe_info`-Einträge selbst | `ensureSwipes` füllt mit `extra:{}` auf (`:6879–6883`) | Record weg | nicht zulässig |
| Record ganz aus `extra` auslagern (eigene Ablage) | ST ersetzt `extra` beim Swipe wholesale und trägt bei Neugenerierung den alten Record weiter (`:10119–10134,10396–10416`) | Zuordnung über (Nachrichtenidentität, Swipe-Index, `text_hash`) nötig; MESSAGE_SWIPED kommt **nach** dem Rendern (`:10293` vor `:10315`) | Re-Attach vor jeder Faltung und jedem Render |
| Telemetrie alter Züge (`perf`, `narration`, `llm`, `extraction.raw`, `plan.raw`) | – | `perfSummary` liest nur den letzten Zug; Retry nur den letzten Spieler-Record (`runtime.js:395–396,628–633,879`) | für ältere Züge entbehrlich |
| `corrections`/`rejected` alter Antworten | – | Prompt liest nur vorige Antwort bzw. Historienfenster (`host.js:260,262,597–647`) | Fenster + 1 behalten oder aus Events ableiten (`rejected`) |
| `chat_metadata.integrity` | HTTP 400 `integrity` (`ST chats.js:563–565`) | – | nie anfassen |

---

## (d) Reduktionskandidaten (Sicherheitsprüfung bleibt erhalten)

| # | Kandidat | heute | Vorschlag | zu erhaltende Sicherheitseigenschaft | Voraussetzung / Risiko |
|---|---|---|---|---|---|
| R1 | zweiter `structuredClone` je Speicherung | `action_persistence.js:88` + `:43`; native Payload ist nach `decodeSave` (`:19`) schon privat | `write` klont nur ohne Privatheitszusage des Aufrufers | Snapshot privat und unveränderlich während des Schreibens | beide Aufrufer liefern frische Objekte: `save` (`:88`) und der einzige externe Aufrufer `index.js:576` (Ergebnis von `decodeSave`, `:19`) |
| R2 | `recordSignature(active)` vor dem Prior-GET | `:68` | entfällt; `:74` prüft vor jedem POST | kein POST eines vom Speicher abweichenden Snapshots | im Ablehnungsfall ein überflüssiges GET |
| R3 | Status-Signatur nach Verify | `:80–82` | nur rechnen, wenn kein weiterer Save derselben Origin wartet | „Gespeichert“ nur bei Speicher = Platte | Status bleibt etwas länger „Speichern“ |
| R4 | Signatur als Voll-String | `frozenSignature` hält eine chatgroße Zeichenkette über die Queue-Wartezeit (`:48,79`) | kollisionsfester Digest des canonical-Strings | kollisionsfester Vergleich (hash32 mit 32 bit ist dafür zu schwach – *Schluss*) | spart nur Speicher, nicht CPU; `crypto.subtle` gibt es nur im sicheren Kontext → JS-Implementierung nötig |
| R5 | Prior-GET liest ganzen Chat für eine Zahl | `:69–73` | Kopfzeilen-Endpunkt (ST-Server-Plugin) | Lost-Update-Erkennung vor jedem Überschreiben | Host-Änderung; ein Verzicht auf das GET (nur Web Lock) schwächte den Schutz gegen andere Geräte |
| R6 | unkomprimierter Upload | `:77` vs. ST gzip (`ST script.js:7435`) | gzip per `CompressionStream` + `Content-Encoding` | unverändert (Read-back) | body-parser entpackt standardmäßig (nicht im Auszug, *Schluss*); gzip-CPU im Browser |
| R7 | doppeltes Read-back | `index.js:370–371`, `:488–489` | Read-back aus F1 M18 an `savedPrefixMatches` durchreichen | Records bis `end` auf Platte **und** noch im Speicher (`continuation.js:25–27`) | Nicht-Modern-Host behält eigenes GET (`index.js:155`) |
| R8 | aufeinanderfolgende Saves gleichen Inhalts (≥ 5 je Zug, F1 d2) | `ST script.js:5915` direkt vor `index.js:525` (HUD: + `action_composer.js:629`); `index.js:664` direkt vor `ST script.js:5573` | (a) identischen nativen Snapshot quittieren, wenn bewiesen ist: Signatur = zuletzt verifizierte Plattensignatur **und** Plattenrevision unverändert (Prior-GET); (b) Save `index.js:664` durch den ST-Endsave ersetzen und den Weltjob-Start daran koppeln | nie eine Quittung ohne Nachweis Platte = Payload; der `pending`-Record ist vor dem Weltjob persistiert (Reload-Wiederaufnahme `runtime.js:1363–1368`, `index.js:715–722`) | (a) widerspricht der heutigen Regel „never merely acknowledged“ (`action_persistence.js:53–55`; Test `tests/v4/action_persistence.test.js:82–91`) → Architekturentscheidung; (b) Reihenfolge ST-Endsave vs. MESSAGE_RECEIVED (`:6781` → `:5573`; streamend `:3799` → `:3815`) |
| R9 | `historyKey` 7× je Zug | `runtime.js:882,1192` | Stempelkette inkrementell, eine Vollberechnung beim Commit | jede faltungsrelevante Änderung in [0,u) während Async erkannt, auch Payload-Änderungen (`runtime.js:1048`) | jeder faltungsrelevante Schreiber erzeugt neue Objekte (heute erfüllt; Ausnahme `runtime.js:1020` ist nicht faltungsrelevant) |
| R10 | Texthash je Faltung und Render | `host.js:50`; `index.js:809` | Memo je (Nachricht, `mes`-String) | Neuberechnung bei jedem neuen `mes` | keins bei Stringvergleich |
| R11 | `actionPrefix` über ganze Records (HUD-HTML, Telemetrie) | `action_input.js:28–30` | semantische Projektion (Events, Status, Eingabe-Hashes, Text, `swipe_id`) | HUD-Entwurf bleibt an den Weltstand gebunden; IDs bleiben reproduzierbar | nur für neue Kampagnen bzw. an einer Build-Grenze: `base_revision` ist persistiert, Party-/Taktik-IDs hängen daran (`party_actions.js:108,163`); offene `pending_action_input` würden beim Update ungültig |
| R12 | Anzeigen alter Antworten (`display_text`, `hud`, `panel` + ST-Kopien) – **Messung: 49–51 % der Datei** | `runtime.js:1054–1059`; `host.js:539–547` | nur für die letzten K Antworten speichern (mindestens die letzte; Kampf-HUD ist Eingabefläche), ältere bei Bedarf aus fold(≤id) neu rendern | Anzeigen speisen weder Faltung noch Prompt (Prompt nutzt `mes`, `ST script.js:4496–4551`; Faltung `events`) | Historische Anzeige kann vom damals Gesehenen abweichen (Renderer-/Content-Version) – Nutzerentscheidung (Vorbericht §6.3); ohne Nachrendern zeigt ST nur Prosa; Translate kann `display_text` leeren (`runtime.js:1398`) |
| R13 | Telemetrie alter Züge (`narration.context` 2,0–2,2 %, `extraction.raw` 1,7–1,9 %, `plan.raw`, `llm`, `perf`) | a2/a3 | nach N Zügen entfernen oder in einen Export verschieben | Retry/Regenerate des letzten Zugs nutzt identische Entscheidungen (`runtime.js:395–396,628–633,879`) | `extraction.raw` ist die einzige Quelle für eine Neuableitung der Events → behalten, falls Re-Derivation gewünscht |
| R14 | `rejected` doppelt zu `delta.rejected` | `runtime.js:1327`; `world.js:366–371` | aus Events ableiten | Prompt-Hinweise unverändert (`host.js:262,640–647`) | Ableitung von `to` (`world.js:368`) muss identisch sein |
| R15 | `avereth_edits` archiviert ganze alte Records inkl. HUD/Panel | `runtime.js:1442–1444` | nur faltungsrelevante Teile + Identität archivieren, Anzeige beim Wiederherstellen neu rendern | exakte Wiederherstellung der gebuchten Fakten (`:1446,1451–1460`) | `continuation.js:5` serialisiert das Archiv mit – Signatur passt sich an |
| R16 | ST-Kopien in `swipe_info` (**Messung: 37 %**) | c1 | nicht verhinderbar (ST klont `extra` vollständig); Reduktion nur über ein kleineres `extra` (R12, R13) | jede Alternative behält ihren Record | – |
| R17 | Statuszeile je Render | `validateState` + Ereigniszählung mit Texthash über alle Antworten (`index.js:806–809`) | je Projektionsstand cachen | Integritätsanzeige aus der aktuellen Faltung | – |
| R18 | Server-Backups | je Save volle Datei, gedrosselt 10 s (`ST chats.js:93–99`) | indirekt über R8 (weniger Saves) | ST-Backups bleiben vollständig | Drosselung `backups.chat.throttleInterval` ist Host-Konfiguration |

*Schluss zur Reihenfolge:* R1–R3, R7, R10 und R17 sind reine Implementierungsreduktionen ohne Verhaltensänderung. R8 (Save-Anzahl) und R12 (Anzeigedaten) haben die größte Wirkung, brauchen aber eine Architektur- bzw. Nutzerentscheidung. R11 nur an einer Kampagnen-/Build-Grenze.
