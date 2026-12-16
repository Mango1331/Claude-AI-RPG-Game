# R1 – Zugpipeline und Host-Koordination für KAMPFZÜGE (A0 .302, 8a79798b)

Quelle: `/home/user/a0/avereth-engine` (read-only). Zeilenangaben = Stand 8a79798b.
Markierung: **[V]** im Code verifiziert · **[I]** Schlussfolgerung (v. a. SillyTavern-Interna, die nicht im Repo liegen).

---

## 0. Bausteine und Rollen im Host

| Baustein | Ort | Aufgabe |
|---|---|---|
| `globalThis.averethInterceptor` | index.js:411-559 | ST-Generate-Interceptor. Barriere, Auflösung (`prepareGenerationAsync`), Prompt setzen oder ST-Generierung abbrechen (`abort(true)`) |
| `prepareGenerationAsync` | src/v4/runtime.js:909-1102 | löst die letzte Spielernachricht **einmal** auf, schreibt den Record auf die Spielernachricht, liefert `action` ∈ {clear, none, abort, fold_blocked, not_executed, panels, context} |
| `plannedTurn` | runtime.js:358-549 | Planner P (`planMessage`, runtime.js:230) + Agency-Guard + HUD-Abgleich + Party-Entscheidungen, dann `executeMappedTurn` |
| `executeMappedTurn` | runtime.js:567-644 | route `v3` (Kampf, `playerTurn`, engine.js:106) oder route `v4` (Story-Kommandos, `storySequence`) + `withGrowth` (Forge) + lokale Routine-Panels |
| `onMessageReceived` | index.js:645-718 | Antwort von N: `processReplyAny` (runtime.js:1172) → Record `extraction.status:'pending'` → speichern → `startWorld(id)` |
| `worldJobs` (`createWorldJobs`) | src/v4/world_jobs.js; index.js:365-408 | genau ein laufender X-Job; `run` → `runExtraction` (runtime.js:1339); `applied` → rerender, `stage.settle`, Turn-Cards, Save |
| `requestControl` | src/v4/request_control.js; index.js:158 | physische Provider-Leases: **ein** Request pro Provider-Key zugleich (Web Lock `avereth.request:<key>`, weight 4 = capacity 4), `unknown`-Lease sperrt alles |
| `persistence` | src/v4/action_persistence.js:31-97; index.js:590 | eigene Save-Queue mit Read-back (get → save → get), Revisionszähler `avereth_save_revision` |
| `actionComposer` | src/action_composer.js | Entwurf (Draft), Senden, HUD-Eingabe reservieren (`reserve`) und binden (`bind`), `guard()` |
| `stage` | src/ui/stage/frame.js:25ff | Bühne; `start/book/settle/reset`; Kampfbühne src/ui/stage/combat.js |
| `actionStatusView` | src/action_status.js | abgeleiteter Sperrstatus (worldRunning, saving, incomplete, worldPending …) |

LLM-Aufrufe laufen alle über `v4Llm` (index.js:299-357) mit `purpose` (`plan`, `plan_repair`, `plan_recovery`, `extract`, `extract_emergency`, `forge`, `forge_repair`, `party_decision`, `interpret`) und über `requestControl.fetchRequest` (Fetch-Hook index.js:598-643, `meta.phase = options.averethPhase || 'narrator'`). Der Narrator N ist die ST-eigene Generierung (Chat-Completion, ab .302 gestreamt). [V]

---

## 1. Sequenz (a): HUD-Kampfaktion (Angriff/Skill/Bewegung von Bühne oder Composer)

### 1.1 Auswahl → Entwurf (keine Modellaufrufe)
1. Bühne: Klick in `renderCombat` (combat.js:242-273) → `composer.stageChoice(command, revision)` (action_composer.js:792) → `chooseAction` → `selectChoice` (action_composer.js:545-628) → `validateActionSelection` → `drafts.set(key, {selection, label, mode: settings().actionTextMode || 'hud_free', base_revision: stampNow(), area})` (action_composer.js:627). Die Bühne selbst sendet nie (combat.js:3-4 Kommentar). [V]
2. Senden: „Aktion senden“ (action_composer.js:672) oder ST-Send → `intercept` (capture-phase, action_composer.js:709-737): `refusal()` (696) prüft `blocked()`, `base_revision===stampNow()`, `validateActionSelection`; leeres Textfeld wird mit `naturalText(selection)` gefüllt → `armedUI.generatedLabel`. [V]
3. ST `Generate('normal')` [I zur ST-Reihenfolge, durch Kommentare in index.js:1213-1217 und action_composer.js gestützt]:
   - `GENERATION_STARTED` → `started` (809): `generating=true`, `capture=armedUI`.
   - `GENERATION_AFTER_COMMANDS` → index.js:1211-1220 (ST-Debounced-Save abbrechen, laufenden ST-Save abwarten) und `reserve` (813-830): baut `input={v:1,id,revision:1,origin,base_revision,encounter,mode,selection,text,label,generated?}`; **mode wird `hud_roleplay`, wenn der Text der automatisch erzeugte Satz ist** (826), sonst `d.mode` (Default `hud_free`). Ablage in `chatMetadata.pending_action_input`.
   - ST fügt die Spielernachricht ein → `MESSAGE_SENT` → `bind` (831-844): prüft Index/Text/Origin/`actionPrefix`, schreibt `chat[i].extra.avereth_action_input`, `displayInput` (Label + „Auswahl + Rollenspiel“), **`await save(c)`** (= `saveAtOrigin`, 3 HTTP-Roundtrips mit Read-back).
   - ST ruft den Interceptor.

### 1.2 Interceptor (index.js:411-559)
1. `generationRequest++`; `actionComposer.guard()` (wartet auf Bind-Save; Abbruch bei `capture.blocked`) (423); Abbruch bei unvollständigem Stream (424-426) oder `requestControl.blocked` (427-429). [V]
2. `unsupported`, `ensureCampaign` (434-445). [V]
3. **Barriere** nur für `type` normal (455-475): `pendingExtraction` → `startWorld(id)`; läuft ein X-Job für eine frühere Antwort → `await job` (`waited` = Wartezeit, Telemetrie). [V]
4. `persistenceBlocked` → `verifySavedChat` (476-480). [V]
5. `stage.start(chat, lastPlayerIndex)` (481), Status „Aktion wird aufgelöst“ (482). [V]
6. `prepareGenerationAsync(...)` (483), siehe 1.3.
7. Ergebnis `context` (Normalfall Kampf): `setPrompt(r.context.text)` (Engine-Block als Extension-Prompt, IN_CHAT, Tiefe `settings.depth`) (542), Status „Erzählung läuft“ (543), **`stage.book(chat, user, true)`** (545) → Bühne spielt die Kampfrunde (playResult) aus den Events des Spieler-Records, *bevor* N schreibt; `narrationStart` (546) für Telemetrie; `projectPromptHistory` (548); **`if (r.dirty) await saveAtOrigin(c)`** (550) → Spieler-Record ist vor N-Start gespeichert. [V]

### 1.3 prepareGenerationAsync für die HUD-Kampfaktion (runtime.js:909-1102)
- Schutz: `r.events.length && r.action_input_hash!=null && (hash ≠ || input_hash ≠)` → `abort` „Diese HUD-Aktion wurde bereits gebucht. Eine Text- oder Auswahledition würfelt sie nicht erneut.“ (925-927). [V]
- Neuauflösung nur wenn `!r || input_hash ≠ || action_input_hash ≠ || r.interp?.failed` und `type !== 'continue'` (935). Sonst Wiederverwendung (Swipe/Regenerate: gleicher Record, keine neuen Würfel). [V]
- `closeLatePending` auf einer Kopie (`staged`) (938-942, Funktion 881-886): eine noch `pending` Antwort wird bei Commit `late` + `extract.failed`. [V]
- `foldChat(staged, u)` + `foldBlock` (950-953). [V]
- HUD-Prüfungen (966-986): Text = gespeicherter Text, keine Systemeingabe, `base_revision === actionPrefix(chat,u)`, Modus bekannt, `validateActionSelection` ok – sonst `not_executed` mit Hinweis-Panel. [V]
- **`hud_roleplay`** (1014-1017): `executeMappedTurn(... m = validateActionSelection(...).mapped, typed:true, routine ...)` – **kein P**. [V]
- **`hud_free`** (Spieler hat Begleittext getippt und den Default-Modus belassen): Zweig `isC && !control` (1019) → `plannedTurn` → **P-Aufruf(e)** (`planMessage`, 1–3 Calls: `plan`, `plan_repair`, `plan_recovery`) → `reconcileHudPlan` → bei Phasenwahl `combatChoice` (416-428) mit `guardCommands` für Zusatzschritte → `executeMappedTurn`. [V]
- `executeMappedTurn` route `v3` (574-602): `playerTurn(at, content, msg.mes, {msg:u, intent, c:true})` (engine.js:106-162; synchron, deterministisch; ganze Runde inkl. Gegner/Gefährten bis zum nächsten PC-Zug, `outcome.recorded` kind `combat`) → `withGrowth` (646-724) → ggf. **Forge-Aufrufe** (`generateForge`, 727-757; bei fertigem Lernziel, und an sicheren Zügen – z. B. nach Kampfende – Passive/Skill/Class-Angebote mit eigenen Forge-Requests). [V]
- `commit()` (943-949): `setRec(msg, r)` inkl. `action_input`, `action_input_hash`, `perf` (turnPerf 894-907). [V]
- Kein `command` → `turnBlock(chat, u, content, settings)` (host.js:394-436) → `action:'context'` (1097-1101). [V]

### 1.4 Narrator N und danach
1. ST sendet die Chat-Completion; Fetch-Hook (index.js:598-643) → `requestControl.fetchRequest` (Lease, serialisiert); bei Streaming `streamOwners` + `readNarratorFrames`. `STREAM_TOKEN_RECEIVED` → `bindStreamReply` (122-134): Antwort bekommt sofort Record `{extraction:{status:'incomplete'}}`. [V]
2. `MESSAGE_RECEIVED` → `onMessageReceived` (645-718): Vollständigkeitsprüfung (Stream), `processReplyAny` (runtime.js:1172-1234): Bereinigung, `rememberRevision`; **Record `{events:[], extraction:{status:'pending'}, narration:{ms, context}, panel, hud, reply_view}`** (1232) mit Anzeige aus dem gefalteten Zustand **nach** dem Spieler-Record (also Kampf-HUD mit neuen HP schon sichtbar). `rerender` → **`await saveAtOrigin`** (692) → `startWorld(id)` (711). [V]
3. X: `worldJobs.start` → `runExtraction` (runtime.js:1339-1410): `extractionRequest` (1237-1297) → 1 Call `extract` (max 4000 Tokens), bei unbrauchbarer Antwort genau 1 `extract_emergency`; `commit` via `afterHostSaves` (index.js:356-363, wartet auf laufende Saves) → `applyExtraction` (1489-1559) → `replyWorld` → `replyTurnV4` (turn.js:172) → `applyWorld` (world.js:424) → Record mit Events, `extraction.status:'applied'|'failed'`. [V]
4. `worldJobs.applied` (index.js:384-404): `rerender`, `stage.settle(chat,id)`, ggf. `stage.book` (wenn X einen Kampf eröffnet hat: `reply_view.opened`), Turn-Cards, Hintergrund, **`await saveAtOrigin`**. Konsole `[Avereth] world completion` mit Metriken (index.js:367). [V]

### 1.5 Was ist während welcher Phase gesperrt?
- **Composer**: `generating` (GENERATION_STARTED…GENERATION_ENDED, action_composer.js:809/854), `binding`, `blocked()` = `actionView()` (index.js:136-142) → `actionStatusView` (action_status.js): `unknown` (Remote-Lease unbekannt), `saveFailed`, **`worldRunning`** („Weltabgleich läuft; Text bleibt als Entwurf erhalten“), `saving`, `invalidInput`, `incomplete` (Stream), `worldPending`. Alle `blocked:true` außer `worldIncomplete`. [V]
- **Bühne**: `busy` → Szene `inert` (frame.js:265-266), außer **Planungsmodus**: `api.planning = encounter && busy && !draft && planning()` mit `planning = worldJobs.currentJob() && !requestControl.blocked` (frame.js:244; index.js:1226). Dann „Vormerkung“: Skill+Ziel als `pencil.note` (combat.js:73-85, 255-267), kein Entwurf; nach X „Als Entwurf prüfen“ → `stageChoice`. Die Vormerkung verfällt, sobald die Bühne aus anderem Grund busy ist (frame.js:245-246). [V]
- **Interceptor-Barriere**: nächster normaler Zug wartet auf den X-Job (index.js:455-475). [V]
- **Transport**: alle P/N/X/Forge/party_decision-Requests eines Providers strikt nacheinander (request_control.js:23-31, 36-49). [V]
- **ST** selbst: `is_send_press` während Generate [I].

### 1.6 Was sieht der Spieler wann (HUD-Klick, `hud_roleplay`)
1. Klick: Spielernachricht erscheint (natürlicher Satz + Label „Auswahl + Rollenspiel“); Bühne „Aktion wird aufgelöst“/„Zug wird vorbereitet“ (index.js:1227-1233).
2. Nach Engine (+ ggf. Forge) + Save: **Rundenanimation auf der Bühne** (stage.book narrated=true), Status „Erzählung läuft“, N-Prosa streamt.
3. Nach N + Save: Antwort mit System-Panel + Kampf-HUD sofort lesbar (`pending`-Anzeige, runtime.js:1229-1231); Composer gesperrt „Weltabgleich läuft“; Bühne erlaubt Vormerkung.
4. Nach X + Save: Antwort neu gerendert, Turn-Card „Was hat sich geändert?“, Status frei → nächste Aktion.
Modellaufrufe typischerweise: **N + X = 2 serielle Calls** (+1 X-Notfall, + Forge bei Lernzielen/Kampfende); mit getipptem Begleittext im Default-Modus **+1–3 P**. Saves: Bind-Save, Save vor N, Save nach N, Save nach X (je get/save/get gegen `/api/chats/*`, action_persistence.js:59-85) [V]; zusätzlich ST-eigene Saves über den Fetch-Hook [I].

---

## 2. Sequenz (b): Freitext-Kampfnachricht
1. Composer: kein Draft → `refusal()` = null (außer `choice.hint`), `reserve` tut nichts, `bind` tut nichts. [V]
2. Interceptor wie 1.2.
3. `prepareGenerationAsync`: kein `actionInput`; `readTurn` (IR); `control` (#-Befehle, Erstellung, toter PC) → deterministischer Kanal (1035-1037, `playerTurn` → `runCommands`); sonst **`plannedTurn` → P** (1019-1033). In `plannedTurn`:
   - `planMessage` (230-334): `plan`, ggf. `plan_repair` (Schemafehler, Preis-/Bewegungshinweise), ggf. `plan_recovery` (Transport oder 2× leer, max 4000 Tokens). P scheitert → `not_executed` (Hinweis-Panel „NOT EXECUTED — planner failed…“) oder `abort` bei harten Fehlern (1024-1032). [V]
   - offene Verhandlung: P ohne `negotiation_answer` → Ablehnung bzw. Gegenangebot abgelehnt (397-403). [V]
   - Hilferuf an Gefährten im Kampf (`pc.type==='party' && act==='help'`): **`party_decision`-Call** (`partyControl`, max 200 Tokens) → Hold-Zug (433-445). [V]
   - `guardCommands`, `mapPlan` → route `v3` → `executeMappedTurn` mit `typed:false` → `crowdIntent`/`unlistedIntent` (Ziele aus der Menge/letzter Antwort) → `playerTurn` → `withGrowth` (Forge). [V]
   - Unklares Ziel → `playerTurn` liefert `command` mit `targetQuestion` (engine.js:133-135) → **panels-Pfad mit Zielauswahl** (runtime.js:1094), kein N/X. [V]
4. N, X wie 1.4. Calls: **1–3 P + N + X (+Notfall) (+party_decision) (+Forge)**, alle seriell.
5. `#party tactic …` im Kampf (Tactic-Ask der Bühne/Composer → `sendSystem`, action_composer.js:655-671): `nativePartyControl` → `partyControl` (party_actions.js:160-189): innerhalb eines vereinbarten „lead“ **kein Call, kein Zug → panels** (runtime.js:1012-1013); sonst `party_decision`-Call + Hold-Zug (PC-Zug verbraucht) → N + X (1004-1011). [V]

---

## 3. Der `panels`-Pfad (lokale Routine) Ende-zu-Ende

### 3.1 Entstehung
- Ein Record mit `command` und `command.llm == null` (runtime.js:1088-1095): erstes Mal → `command.posted=true`, `setRec`, Rückgabe `{action:'panels', panels, index:u, dirty:true, hud?}`; `hud` nur bei `target_question` (targetChoices) oder wenn Events eines aus `['stat.assigned','growth.closed','item.equipped','resource.changed','time.advanced','party.member','party.agreement']` enthalten (1093). Zweites Mal (Swipe/Regenerate/Continue) → `{action:'abort'}` (1089). [V]
- Quellen für `command.llm:null` heute: #-Befehle (`runCommands`), Zielfrage, Charaktererstellung, `nativeAction` (#equip/#take/#rest… nur ohne Gegner, native_actions.js:72-80), `#party` außerhalb Kampf / tactic im lead, **lokale Gildenroutine** `localGuildPanel` (guild_routine.js:56-75) und **lokaler Handel** `localTradePanel` (counter.js:226-246), beide über `executeMappedTurn(..., routine)` route v4 (runtime.js:629-630) mit `storySequence(..., panelUnlessOpen: !!routine)` (runtime.js:606-610; commands.js:3705-3707: kein Hint-Slot, wenn kein PULSE-Fenster offen). [V]
- Routine-Bedingungen (Muster!): `guildRoutine` (guild_routine.js:14-20): `input.guildRoutine===true && generated===true && mode==='hud_roleplay' && kind ∈ ROUTINES && text===naturalText(selection)`; `localGuildPanel`: kein `command`, kein `growth.forge`, PULSE gerollt und nicht offen, kein `encounter`, kein `pending_combat`, genau 1 Resolution `resolved`, keine Konditionalen, `expected_keys` nur `desk`; sonst `null` → **Fallback: normaler erzählter Zug**. `localTradePanel` analog (`expected_keys` leer, Transaktions-Belege passen exakt). [V]

### 3.2 Was index.js tut (index.js:527-540)
1. `abort(true)` → ST erzeugt keine Assistant-Nachricht, kein N. [V]
2. `setPrompt('')`. [V]
3. **Spielernachricht wird `is_system = true`** (531, + DOM-Attribut 532) → aus künftigen Prompts ausgeblendet „wie /hide“. Der Record bleibt auf ihr; `messageEvents` ignoriert `is_system` (host.js:52-57) → Events werden gefaltet; `lastPlayerIndex` findet sie weiter (host.js:265-268, `rec(m)?.command`), `lastUserIndex` nicht (259-263), `lastReplyIndex` überspringt System-Nachrichten (270-273). [V]
4. `stage.book(chat, r.index)` (nur `type` normal) mit `narrated=false` → `waits.commit` bricht die Warte-Präsentation ab (presentation.js:22-25); bei Kampf-/Belohnungsevents `pending=receipt` → Animation/Rewards (frame.js:446-468). [V]
5. **`postPanel(text, hud)`** (280-291): neue Nachricht `{name:'Avereth System', is_user:false, is_system:true, mes:'```\n…\n```', extra:{type:'comment', isSmallSys:false, avereth_panel:true}}`, ggf. `showPanel(... hud)` → `extra.display_text`; `c.chat.push` + `c.addOneMessage`. **Kein Record auf der Panel-Nachricht**, kein `MESSAGE_RECEIVED` → **kein X-Job**. [V]
6. `await saveAtOrigin(c)`; `renderDebug()` (→ `actionComposer.refresh()`); `scheduleBackground(false)`. Kein `setActionStatus` (Status kommt über Persistence-Callback „Gespeichert“, index.js:591-596). [V]

### 3.3 Swipe/Regenerate/Edit/Reload beim Panel
- **Regenerate/Swipe/Continue**: `prepareGenerationAsync` → `command.posted` → `abort` ohne Hinweis (runtime.js:1089); Test `tests/v4/stage_trade_routine.test.js:52-56` prüft: nach Panel ändern `normal/swipe/regenerate` nichts. Wiederholung derselben HUD-Eingabe → `not_executed` (base_revision veraltet) (ebd. 57-59). [V] Was ST beim Regenerate mit der System-Panel-Nachricht macht (löschen?), ist offen [I/offen].
- **Edit der Spielernachricht**: HUD-Eingabe → `inputRecordError` (host.js:89-98) → geschützte Edition, Fold blockiert bis Wiederherstellung; Freitext/#-Befehl → `onEditedV4` (runtime.js:1662ff) archiviert Record in `avereth_edits`, `avereth_unplayed` → Events zählen nicht mehr. [V]
- **Reload**: Record auf Spielernachricht, Panel-Nachricht ist normaler gespeicherter Chatinhalt; `persistView` lässt System-Nachrichten unverändert (persist_view.js:31). Kein Pending-X → `resumeReport` tut nichts. [V]
- **Turn-Card**: `turnPairs` paart Spielernachricht mit der nächsten Nicht-User-Nachricht = Panel (turncard.js:20-34) → Karte erscheint. [V]
- **Nächster erzählter Zug**: Panel-Züge kennt N nur über den Engine-Block: `bookedSince` (host.js:376-392) → Zeile „BOOKED SINCE THE LAST REPLY …“ (max. 4 Einträge) aus `outcome.actions` mit `cmd.resolved` oder `nativeReceipt` (stat.assigned, field, party.member). **Kampf-Records (route v3) haben weder `cmd.resolved` noch passen sie in `nativeReceipt` → keine Zeile.** Zusätzlich `combatChronicle` über alle Nachrichten (combat_truth.js:202-222) → nur Zähllinie der PC-Skill-Einsätze (`chronicleLine` 233-239) und `state.last.outcome` (nur die **letzte** Runde, context.js:612-660). [V]

### 3.4 Könnte eine Kampfrunde heute den panels-Pfad nehmen? Was blockiert?
Heute: **nein**. route `v3` in `executeMappedTurn` gibt `command` nur aus `t.command` zurück (runtime.js:601) und `playerTurn` erzeugt für eine Kampfrunde kein `command` (engine.js:159); der `routine`-Parameter wird nur im v4-Zweig genutzt (runtime.js:630). Präzedenzfälle für Panels **im Kampf** gibt es aber: Zielfrage (engine.js:133-135, `targetChoices`-HUD) und `#party tactic` im lead.
Mechanisch wäre ein lokales Kampf-Panel mit wenig Code machbar. Blockierer/Lücken:
1. **Narrativer Anschluss**: `bookedSince` liefert für Kampfrunden nichts; `outcomeLines` erzählt nur `state.last.outcome` → nach mehreren lokalen Runden wüsste N beim nächsten erzählten Zug nur Endzustand (STATE NOW/Combat-Block) + Skill-Zählung. [V für Code, I für Wirkung]
2. **Zeit**: Die Engine bucht für Kampfrunden **keine Zeit** (kein `time.advanced` in combat.js/engine.js); Kampfzeit kommt nur aus X (`time`-Delta, Deckel `combat_cap_min` = 10, world.js:729, content/rules.json:553). Lokale Runden → Uhr steht. [V]
3. **X-only-Weltfolgen im Kampf** entfallen: neue Angreifer/Verstärkung (`combat`-Key, world.js:1430-1432, 2423-2425), Helfer wenden sich (world.js:2552-2560), Haltungen/Fakten/Erinnerungen aus Prosa, Firewall `combatTruth` (world.js:887). Engine-eigene Kampffolgen (Tod, XP, Loot, Level, PP/LP, `memory.recorded` fightMemory engine.js:1164) bleiben. [V]
4. **Klassische UI**: Composer bindet Kampfknöpfe an das **letzte** `.avereth-combat-hud` im Chat (action_composer.js:386-392); `postPanel` bekommt das Kampf-HUD nur, wenn `updateHud` greift (runtime.js:1093) – Kampfrunden emittieren vor allem `encounter.updated`; ohne HUD wäre das aktive Panel ein historisches. (Bühnenmodus nicht betroffen.) [V]
5. **Swipe/Regenerate** auf eine lokale Runde: stiller `abort`; die Bühnen-Taste „↻ Neu“ (frame.js:406) bewirkt nichts. Kein Weg „diese Runde nachträglich erzählen“. [V]
6. **Forge**: `withGrowth` kann im Kampf Forge-Calls auslösen; Gilden-/Handelsroutine fallen dann auf Erzählung zurück (`growth.forge` → null). Für Kampf gleiche Entscheidung nötig. [V]
7. **Kanon**: 02_DESIGN_KANON.md:354 – mit Gegnern am Ort laufen Verwaltungsaktionen „nicht still als Systemaktion, sondern über die Erzählung … oder die Kampfsteuerung“; ENT-471 (Kanon :340) erlaubt lokale Gildenroutine. Ein unerzählter Kampfzug braucht eine eigene ENT-Entscheidung. [V]
8. Nicht blockierend: Bühnenanimation (läuft ohnehin aus dem Spieler-Record), Turn-Cards, Persistenz, Revisionen, Barriere (kein X → nichts zu warten), Würfel (deterministisch aus `state.rng`).

---

## 4. Extraktion bei Kampfantworten
- **Immer `pending`** für jede nichtleere, neue N-Antwort (runtime.js:1232). Ausnahmen: Antwort auf `command.llm` (#system) → `system_answer`, keine Extraktion (1212-1215); leere Antwort → `skipped` (1220-1227); unveränderter Text (gleicher `text_hash`) → kein neuer X (1188-1197); gebrochener Fold → nichts (1203-1205). **Kein kampfspezifischer Skip.** [V]
- `extractionRequest` (1237-1297): Kampf → Aktionszeile „COMBAT — the engine resolved this round (attacks, damage, movement); report only what else the reply established.“ (1259) + `chronicleLine` (1285) + „ENGINE GRANTED THIS TURN“ für Loot (1288-1289); Delta-Vokabular via `worldVocab`. [V]
- **Verhandlung** (einziger kampfspezifischer Zweig): `state.encounter.negotiation.stage==='offered'` → eigener Prompt `negotiationExtraction` (surrender.js:209-215, liest Annahme/Ablehnung/Gegenangebot aus N-Prosa) → `parseNegotiation` (runtime.js:1418-1422) → `applyExtraction` Zweig (1503-1521) → `negotiationReaction` (engine.js:965) bucht Rundenergebnis/Kampfende. **Hier bestimmt N-Prosa eine Mechanik**, X ist Pflicht. Kein Standardergebnis bei Fehlschlag: das Angebot bleibt stehen (failedExtraction, 1451-1487). [V]
- Fehlschlag allgemein: genau 1 Notfall-Retry, dann `failed` mit Standardergebnissen (`failedExtraction`), Zug geht weiter, „Erneut übernehmen“ (`reopenExtraction` 1561-1571). [V]
- X verbraucht Würfel (world.js:440, 484 `rng_to`) → der Würfelstand der **nächsten** Runde hängt vom X-Ergebnis der vorigen Antwort ab. [V]

---

## 5. Swipe/Regenerate/Edit bei Kampfzügen
- **Regenerate/Swipe auf N-Antwort**: Interceptor `type` swipe/regenerate → keine Barriere, kein `stage.start` → `prepareGenerationAsync` verwendet den Spieler-Record wieder (Bedingung 935 nicht erfüllt) → **dieselben Würfel/Events**, nur N erzählt neu; neue Antwort → neues X (alte Swipe-Events gehören zur alten Swipe-`extra`). `MESSAGE_SWIPED` → `generationRequest++`, `worldJobs.invalidate()`, `onSwipedV4` → `refreshRevisionDisplay`; Auswahl eines vorhandenen Swipes speichert sofort (index.js:1177-1205). [V]
- Swipe einer **früheren** Antwort mitten im Kampf → Revisions-Fork: spätere Nachrichten `avereth_inactive` (revisions.js:56-84), Runden danach archiviert, nicht neu gewürfelt. [V]
- **HUD-Eingabe editiert** → `inputRecordError` „Booked HUD input changed…“ (host.js:89-98) → geschützte Edition + Fold-Block; Regenerate → `abort` „Diese HUD-Aktion wurde bereits gebucht…“ (runtime.js:926-927); Composer „Gebuchte Eingabe geändert…“. Revise-Knopf nur für ungebuchte, abgelehnte Auswahl (action_composer.js:674-688). [V]
- **Freitext editiert** → `avereth_unplayed`, Regenerate → neue P-Planung, `playerTurn` vom selben `state.rng.n` → gleiche Aktion = gleiche Würfel (rng.js Kopf: counter-based). Verhandlungs-/Party-Events schützen die Eingabe ebenfalls (host.js:93-94). [V]
- Indirekter Re-Roll-Vektor: Swipe der *vorigen* Antwort → anderes X → anderes `rng.n` → andere Würfel der nächsten Runde (dann ist die alte nächste Runde ohnehin inaktiv). [I]

---

## 6. Wo würde „lokale Kampfrunde ohne N und X“ andocken? (alle Stellen)
Minimaler Weg = bestehender panels-Pfad, analog `routine` bei Gilde/Handel:
1. **Auswahl**: runtime.js:965 – neben `guildRoutine` ein `combatRoutine(actionInput, before, content)` (Muster guild_routine.js:14-20: `hud_roleplay`, `generated`, Kind ∈ Kampfaktionen, `encounter` läuft, keine `negotiation`). Composer müsste ein Flag analog `guildRoutine`/`tradeRoutine` in `input` setzen (action_composer.js:824-828) – oder die Regel greift für jeden `hud_roleplay`-Kampfzug.
2. **Panel bauen**: runtime.js:600-601 (v3-Zweig von `executeMappedTurn`) – nach `withGrowth`: `command ||= localCombatPanel(routine, t, growth)`; Eskalationsregeln (→ erzählter Zug): Kampfbeginn (`encounter.started`), Kampfende (`encounter.ended`: XP/Loot/Level), Verhandlung, `growth.forge`, `party_answer`, `own_phase_refused`, `illegal`, neue Kombattanten, PC down/tot, Flucht, Freitext.
3. **HUD**: runtime.js:1093-1095 – Kampf-HUD immer anhängen (`renderHud` liefert `combatHud` bei `encounter`, hud.js:396).
4. **index.js:527-540** – läuft unverändert; optional Status zurücksetzen; entscheiden, ob die Spielernachricht `is_system` werden soll (Rollenspiel-Satz verschwindet sonst aus N-History).
5. **Kontext des nächsten erzählten Zuges**: host.js:376-392 `bookedSince` um Kampf-Records erweitern (z. B. `recordLine` je Runde, kompakt) oder eigene „ROUNDS SINCE LAST NARRATION“-Zeile; context.js:612-660 erzählt sonst nur die letzte Runde.
6. **Zeit**: Engine-Zeitbuchung je lokaler Runde (heute nur via X, world.js:729) – sonst steht die Uhr; betrifft PULSE/Effektdauern [I].
7. **Extraktion**: nichts zu tun (keine Antwort); aber der nächste erzählte Zug darf X-Kampfregeln (Verstärkung etc.) wieder öffnen.
8. **Composer (klassisch)**: action_composer.js:386-392 aktives Kampf-HUD = letzte Panel-Nachricht → setzt Punkt 3 voraus.
9. **Bühne**: frame.js `book` (446-468) funktioniert (narrated=false); `settle` wird nie gerufen (nur nach X) – unkritisch, `turn` wird beim nächsten Input verworfen (frame.js:67-72) [I]; Planungs-/Vormerkmodus entfällt (kein X-Fenster).
10. **Swipe/Regenerate**: runtime.js:1089 stiller Abort → ggf. explizite Aktion „Runde(n) erzählen“ nötig; Bühnen-„↻ Neu“ (frame.js:406) ist sonst wirkungslos.
11. **Telemetrie**: `r.perf` bleibt; `perfSummary` (runtime.js:1584-1608) zeigt nur Engine; keine world-completion-Metrik.
12. **Kanon/ENT**: 02_DESIGN_KANON.md:354 anpassen (Kampfsteuerung ohne Erzählung).
Alternative Andockstelle (nicht im Code vorhanden, Idee): statt System-Panel eine synthetische Assistant-Nachricht mit Record `extraction:{status:'skipped', reason:'local'}` – dann wäre ein späterer Swipe darauf ein „jetzt erzählen“ (prepareGenerationAsync verwendet den Record wieder, N erzählt, X liest). Braucht Änderungen an processReplyAny/projectPromptHistory/lastReplyIndex-Semantik [I].
Vorhandene Teil-Präzedenz „N ohne X“: `system_answer` nach `command.llm` (runtime.js:1212-1215). [V]

---

## 7. Telemetrie (vorhanden)
- Spieler-Record `perf` {wait_ms, engine_ms, folds, fold_ms} (runtime.js:894-907); `plan.llm[]`/`interp.llm[]`/`forge.llm[]`/`party_call(s)` mit `callMeta` {purpose, ms, finish, prompt, cached, completion, reasoning} (runtime.js:157-169). [V]
- Antwort-Record `narration` {ms, context(diagnostics), empty} (index.js:546, 678-686), `extraction` {ms, llm[], emergency, recovery, partial, dropped, cut}. [V]
- Konsole `[Avereth] world completion` {committed_at_ms, persisted_at_ms, extraction_validation_wait_ms, save_readback_ms, total_ms, extraction_status} (world_jobs.js:85-95). [V]
- Statuszeile `perfSummary` (runtime.js:1584). Lease-Historie `localStorage avereth.requests.v1:<provider>` mit `phase`, `input_id`, `revision`, `attempt` (request_control.js:43-46). `globalThis.averethTurnCardMs`. [V]

## 8. Offene Fragen
1. ST 1.19: Emittiert ein Interceptor-`abort` zuverlässig `GENERATION_ENDED` (Composer `generating=false`)? (Existierende Panels funktionieren, also vermutlich ja.)
2. ST 1.19: Was macht `Generate('regenerate')`, wenn die letzte Nachricht das System-Panel ist (löscht ST es, bevor der Interceptor abbricht)?
3. Wie viele ST-eigene Saves laufen je Zug zusätzlich zu den 3–4 Engine-Saves (Kosten bei langen Chats; lokale Runden würden 2 Full-Chat-Saves je Runde behalten)?
4. Soll die Rollenspiel-Zeile einer lokalen Runde für N sichtbar bleiben (heute `is_system` → aus der History)?
5. Welche Uhrzeitbuchung soll eine lokale Runde haben (heute nur aus X, max 10 min/Antwort)?
6. Gilt `withGrowth`-Forge im Kampf praktisch nur bei Kampfende (dann ohnehin Eskalation)?
