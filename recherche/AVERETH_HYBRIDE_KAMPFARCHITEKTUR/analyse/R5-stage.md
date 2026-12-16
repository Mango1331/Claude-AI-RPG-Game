# R5 · Spielbühne und Kampf-UI (A0 .302, 8a79798b)

Pfade relativ zu `/home/user/a0/avereth-engine` (nur gelesen). Legende: **[V]** im Code/durch Probe verifiziert, **[I]** Schlussfolgerung.

Eigene Proben (nur lesend, Ausgaben nur im Scratch):
- `scripts/score.mjs` – berechnet `battleScore` für synthetische Duelle (`tools/stage_gallery/duels.mjs`) und alle Kampfnachrichten der archivierten Fixture `tests/ui/fixtures/scenarios.json.gz`.
- `scripts/rounds.mjs` – Timeline je Nachricht (Runden, Akteure) für drei archivierte Gruppenkämpfe.
- `scripts/labprobe.mjs`, `scripts/labhotkey.mjs` – Produkt-Prüfstand `tools/living_stage/lab.mjs` (nur 127.0.0.1) + Playwright/Chromium (`/opt/pw-browsers`), Screenshots in `shots/`.

---

## 1. Was treibt die Kampfanimation? Wann spielt sie?

### 1.1 Quelle: ausschließlich gebuchte Engine-Ereignisse, nie Erzähltext [V]
- `src/ui/stage/combat-timeline.js:2-3` (Kommentar): „A score is a view of already committed records. Keep its timebase independent of recording, the ST reply, the active draft …“.
- Kette: `frame.js:312` `modules.combat.playResult(by('avs-motion'),{...view,onBattleEnd})` → `combat-motion.js:20-22` `playResult` → `combatResult(api)` (`combat-timeline.js:41-70`) → `resultView(state,revision,{events,before})` (`src/ui/model/combat_view.js:109-191`) → `battleScore(result)` (`combat-timeline.js:74-120`) → `createScene` (`combat-scene.js:239-491`).
- `resultView` liest nur: letztes `outcome.recorded` mit `outcome.kind==='combat'` (bzw. `opened` aus `reply_view`), `encounter.started|updated` (Snapshot, Cast), `encounter.ended`, `entity.status: dead`, `outcome.records[]` (`r.move`, `r.strikes[]`, `r.displacement`, `r.after_move`, `r.cost/restore/ammo/item/escaped`), `outcome.started.joined/joined_after`, `outcome.ended`, `outcome.approach`, `outcome.board.order`. Sichtbarkeit über `visibleToPc` (`combat_view.js:115`).
- Der Text jeder Zeile (`describe`, `combat-timeline.js:20-39`) ist deterministisch aus Records erzeugt, z. B. „Alaric · Flame Lance · Wolf A · LONG · −16 MP“, „Wolf A · 37 Schaden · HP 28 → 0 · besiegt“, Endzeile `summary()` (`:17-18`) „Sieg · +525 EP“.
- Gesten-/FX-Wahl (`combat-recipes.js`): feste Tabelle je Skill-ID (`fixed`, `:218-226`), sonst `motionOf(skill)` (`:234-259`) aus öffentlichen Skill-Feldern (attack.damage_type, effects kinds area/reposition/barrier/…, aspects, tags Precision, ammo, range.extra_band, complexity). Allgemein/erweiterbar, keine Wortlisten auf Prosa. Einzige Namensmatches: zwei Monster-Entladungen per `skillName` (`:289-292`).

### 1.2 Zeitpunkt [V]
Reihenfolge in `index.js` (Interceptor `globalThis.averethInterceptor`):
1. `index.js:481` `stage.start(chat,lastPlayerIndex)` – vor Planner/Engine. → `frame.js:426-432`: `stopFx()`, Pencil leeren, `waits.start` (Zwischenszene). 
2. `index.js:483` `prepareGenerationAsync(...)` – P (entfällt bei `action_input.mode==='hud_roleplay'`, `src/v4/runtime.js:1014-1017`) + Engine. Record mit Events landet auf der Spielernachricht.
3a. **Erzählter Zug**: `index.js:545` `stage.book(c.chat,user,true)` direkt nach `setPrompt`, **bevor** ST den Narrator-Request sendet. → `frame.js:447-468` baut `receipt={events,before,after,selection,narrated:true,…}`, `pending=receipt`, `framing=camera(scene)`; nächster rAF in `render()` startet `playResult` (`frame.js:291-315`).
3b. **Systemaktion ohne Modell** (`r.action==='panels'`): `index.js:528-540`: ST-Generierung abbrechen, Spielernachricht `is_system=true`, `stage.book(c.chat,r.index)` (narrated=false, `:533`), `postPanel(panels,hud)` (`:534`, Systempanel als „Antwort“).
4. N streamt parallel zum Film. 
5. X: `onMessageReceived` → Weltjob → `applied` → `stage.settle(chat,id)` (`index.js:389`) und **nur falls** `reply_view.opened` (X hat aus der Erzählung einen Kampf eröffnet) erneut `stage.book(chat,id)` (`index.js:390`). Fehlgeschlagen → `settle` (`:381`).
- Swipe/Regenerate/Stopp/Chatwechsel → `stage.reset()` (`index.js:1145,1158,1164,1178`) → Film wird verworfen; Regenerate spielt ihn **nicht** erneut (`book` nur bei `type` normal).

**Ergebnis:** Der Film hängt nicht von der Antwort ab; er spielt nach Engine-Auflösung und vor/parallel zu N. X beeinflusst ihn nur (a) beim `opened`-Fall, (b) indirekt: wenn X den Ort/Sichtbarkeit ändert, räumt `render()` Film/Belohnung ab (`frame.js:231-232`).
Messung im Prüfstand (narrated=false): `.ac-cinema` erscheint 64–80 ms nach `book`; Film endet nach 2,66 s (Basic Attack, 1 Beat) bzw. 5,78 s (Flame Lance) bei 1× [V, labprobe].

`settlingReply(c)` (`index.js:1081-1084`) betrifft **nicht** die Kampfbühne: es hält nur ST-Hintergrund und Atmosphäre/Musik (`runBackground`, `:1094-1108`) still, solange die letzte Antwort `extraction.status` `incomplete|pending` hat. Die Bühnen-Kulisse (`setScenery(by('avs-land'),state,…)`, `frame.js:258`) folgt sofort dem projizierten Zustand [V].

---

## 2. Timeline-Struktur

### 2.1 Beats [V]
- `resultView` erzeugt eine flache Liste: `enter` (Beitritte), je Record: `path(before)` → Aktion (`attack|skill|move|sprint|sidestep|flee|surrender|hold|item|negotiation…`) → `hit` je Strike → `path(chase)` → `path(after)`; zuletzt `approach` / `end` (`combat_view.js:119-163`).
- `battleScore` (`combat-timeline.js:74-120`) faltet zu Beats: aufeinanderfolgende `enter` = 1 Beat; `path`+eigener Bewegungs-Record = 1 Beat; `attack` + nachfolgende `hit`s desselben Akteurs = 1 Beat (Flächenangriff: ein Beat mit mehreren Zielen, „single release“); mehrere Treffer auf **dasselbe** Ziel → je Treffer ein Beat („Treffer 2/3“).
- **Streng sequenziell**, ein Beat nach dem anderen, Reihenfolge = Record-Reihenfolge der Engine (Initiative/Phase). Keine Parallelität, keine Gleichzeitigkeit von Gruppenaktionen [V].
- Eine Spielernachricht kann **mehrere Engine-Runden** enthalten (alles bis zur nächsten PC-Entscheidung; Gefährten-/Gegnerzüge). Beispiel `s09_party#31`: R0 Arcane Wave (4 Treffer) → R1 Sera, Dann, 2 Gegner → R2 Sera, Dann → Sieg; 9 Beats, 30,6 s bei 1× [V, rounds.mjs].
- `outcome.shown` wird von `resultView` respektiert (`combat_view.js:138`, Records ab Index `shown`), aber kein Produzent im Engine-Code gefunden [V grep] → vorhandener Haken für Teil-Anzeigen.

### 2.2 Dauern (`combat-recipes.js:182-214`, `recipeFor :302-343`) [V]
- Jede Geste: `windup`, `contact`, `release`; Beat-Dauer = `contact + recovery`; Projektile + Distanzzuschlag (SHORT +90, MEDIUM +210, LONG +360 ms); Folgetreffer windup ×0,55; Recovery 780 ms zwischen Mehrfachtreffern; **bei Besiegt ≥ 2560 ms** (`:317-318`).
- Gemessen (score.mjs): Basic Attack Schwert 2,59 s; Gegner-Biss 2,54 s; Spark (Mage-Basis) 3,97 s; Bow 4,42 s; Long Lunge 3,86 s; Flame Lance 4,59–5,82 s; Arcane Wave 4,95–5,82 s; Ward 3,09 s; Schritt/Weg 1,63 s; Eintritt 1,67 s; Sieg-Endbeat 2,30 s.
- Archivierte Kampfnachrichten (Fixture, 30 Nachrichten): 5,3–19 s, Party-Kampf 30,6 s je Spielerzug bei 1×.
- Tempo: Auswahl 1×/2×/3× im Film (`combat-motion.js:52,132`) bzw. Voreinstellung „Tempo“ (`frame.js:128,147`); „Reduziert“ kappt jeden Beat auf 1250 ms (`:135`); „Ohne Bewegung“ → sofort `finish()` (`:106`). „Überspringen“ (`:103-105`, auch Öffnen der „Zugbilanz“).
- Duell-Zeitlupe nur bei genau 2 Figuren, Variante „Figuren“, volle Bewegung (`combat-motion.js:47,27-34`).
- Altlast: Records ohne Linienkoordinaten (`move` ohne from/to) werden als 1,35-s-„idle“-Beats „Schritt“ gespielt; `s01_stadt#19` hat 6 solche Beats (8,1 s Leerlauf) [V].

### 2.3 Darstellung von Treffer/Krit/Besiegt/Flucht/Status [V]
- Treffer bei `contact` (`combat-scene.js:333-361`): Schadenszahl „−27“ steigt/verblasst (`:443-448`), „0“ + „N absorbiert“ bei Barriere, Krit (`crit.ambush`) → `data-critical` + „Kritisch · Hinterhalt“; Rückstoß abgestuft (blocked .027, normal .079, Krit .115; `:421-423`); Rig-Pose `hit|stagger|block`; SFX.
- **Fehlschläge gibt es im Kampfmodell nicht**: `resolveStrike` (`src/combat.js:432ff`) trifft immer (Varianz, Deckung −%, Reduktionen); Krit nur Hinterhalt. „Ausweichen“ ist `sidestep` (Distanzschutz) mit Pose `duck` [V].
- Besiegt bei `contact+430` (`down`, `:362-374`): `ac-fallen`, Badge „Tot“/„Besiegt“, Rig `death` 1410 ms; Bodenpartikel nach Kreaturtyp (`combat-effects.js:39-60` `landing`).
- Flucht: `e.escaped` → Figur blendet im Beat aus (`:442`). Kapitulation/Verhandlung/Warten/Rückzug/Seitenwechsel: generischer `idle`-Beat mit Textzeile; `turn_hostile` färbt Team um (`:328`).
- HP/MP/STA: pro Figur `.ac-heads` mit Name, „v / max HP“ + Balken (`--ac-life`, `combat-scene.js:223-231`, CSS `combat.css:263-266`), Reserven „MP/STA“ nur PC und Gefährten (`combat_view.js:177-178`). Startwerte werden auf den ersten `before`-Wert der Nachricht zurückgespult (`:168-184`); Kosten/Restore bei Kontakt (`combat-scene.js:338-342`). Balken springen (keine Interpolation).
- Status: nur PC-Barriere-Schimmer (`combat-aegis.js`), auf dem Auswahlbrett Tags Teildeckung/Volle Deckung/Ausweichen und Wahrnehmungsauge. Deckungsabzug (`strike.cover`), Reduktionen (`strike.reduced`), temp DEF, DoT/Buffs **werden im Film nicht gezeigt** (`resultView` reicht sie nicht durch) [V].
- Nach dem Film bleibt `<details>` „Zugbilanz · <Ende>“ mit allen Zeilen (`combat-motion.js:49,62-66,93-94`), danach Belohnungsplakette `playRewards` (`frame.js:300-303`, `rewards.js`, `rewards-model.js:54-115`: XP, Gold, Beute, Stufe, Sieg/Elite/Boss, Dungeon, Quest).
- Kamera-Kontinuität: `camera()`/`bridge()` (`continuity.js:216-248`) Brett→Film→Brett.

---

## 3. Auswahlbrett und Vormerkung

### 3.1 Brett (`src/ui/stage/combat.js:201-277`) [V]
- Reine zweite Eingabefläche für den einen Composer (`:3-4`). Kopf mit Runde, Initiative (`header`), PC-Leiste HP/MP/STA/XP (`combatStrip`), Feld nach Linienpositionen `x` mit Abständen, Reichweitenmarkierung, Figurenkarten (Rolle/Status/Deckung/HP/Wahrnehmung, Flags Ziel/Anker/Schritt/Wirkung), Entwurfszeile `plan()` aus `preview()` (Engine-Validierung, Kosten, Wege, „Eventuell früher am Zug“), Tabs Fähigkeiten/Bewegung/Gegenstände/Rückzug & Verhandlung, Hotkeys 1–9 (`frame.js:418-423`).
- Klick → `composer.stageChoice(command,revision)` (`action_composer.js:792-807`) → `chooseAction` → `selectChoice` → Entwurf (`drafts`). Senden extra: „Aktion senden“/Enter (`#send_but`). Leeres Feld → `naturalText` → `mode:'hud_roleplay'` (`action_composer.js:735,823-826`) → Planner entfällt. Minimal 2–3 Klicks pro Zug (Skill, ggf. Ziel – bei genau einem Gegner automatisch `:588` –, Senden).

### 3.2 Sperren [V]
- `api.blocked = composer.stageState().busy` = `generating || binding || blocked()` (`action_composer.js:786-790`). `blocked()` = `actionBlocked` (`index.js:173-180`) → `actionStatusView` (`src/action_status.js`): gesperrt bei Weltjob läuft, Speichern, Erzählung unbestätigt, Weltabgleich offen, Remote unbekannt.
- Während P/Engine: Brett wird nicht neu gezeichnet und ist `inert` (`hold`, `frame.js:265-266`).
- Während N: alle Aktionsknöpfe disabled; keine Vormerkung.
- Während X: **Vormerkung** (`api.planning = !!state.encounter && d.busy && !d.draft && planning()`, `frame.js:244`; `planning=()=>!!worldJobs.currentJob() && !requestControl.blocked(...)`, `index.js:1226`).

### 3.3 Vormerkung („Kampf-Vormerkung“) [V]
- Nur Fähigkeit (`usable`: Skill vorhanden, Kosten bezahlbar, Munition; `combat.js:67-72`) und optional ein direktes Ziel; keine Bewegung, Gegenstände, Band/Anker, Nebenaktion (`combat.js:99,169,210`). Speicherort `api.pencil.note` (nur im Speicher, `frame.js:245-247` zurückgesetzt bei Chat-/Begegnungswechsel, Entwurf, oder busy ohne planning, also auch beim nächsten N).
- Nach X: Revalidierung in `planningBar` (`combat.js:73-85`; Skill noch nutzbar, Ziel noch aktiv/zielbar/nicht volle Deckung, gleiches Label+Rolle) → „Als Entwurf prüfen“ → `stageChoice` → Entwurf → regulär senden. Kein Auto-Senden.
- Prüfstand verifiziert: im „company“-Szenario sind während „Weltabgleich läuft“ nur die 4 Fähigkeiten aktiv, Leiste „Weltabgleich · Fähigkeit und ggf. Ziel vormerken“ [V, labhotkey].
- Freischaltung für N wäre eine Zeile: das Prädikat `planning` in `index.js:1226` (heute nur Weltjob).

---

## 4. Was sieht man während Modellwartezeiten?
- Vor Engine-Ergebnis (P/Engine): eingefrorenes Brett + Tintenfeder mit Phasenlabel („Aktion wird aufgelöst“/„Zug wird vorbereitet“, `index.js:1227-1233`) in `#avs-transit` (`presentation.js`, `interlude.js:45-103`). **Keine Gesten im Kampf**: `api.gesture` verlangt `!state.encounter` (`frame.js:248`), außerdem liefert `intention()` für jede HUD-Auswahl außer go/trade/learn `''` (`living.js:5-12`).
- Während N: der Kampffilm (5–30 s) mit Phasenlabel in `.ac-working` („Erzählung läuft“, `frame.js:329-330`); Feder ausgeblendet (`combat.css:358`); danach Zugbilanz + Belohnung + (gesperrtes) Brett + Feder „Erzählung läuft“; Prosa streamt in der ST-Spalte („Lesen“-Modi `frame.js:349-354`).
- Während X: „Weltabgleich läuft“, Vormerkung möglich.
- Reisefilm (`voyage.js`) nur bei `selection.kind==='go'`-Plan, Tresen-Zwischenszene (`interlude-model.js tradeScene`) nur bei genau einem Handelsbeleg – nicht im Kampf. `presentation.commit` bricht die Zwischenszene ab, wenn `!receipt.narrated` (`presentation.js:22-26`).

### Wenn eine Runde keinen Modellaufruf bräuchte [V im Prüfstand + I]
- Der Bühnenpfad existiert schon: `stage.book(chat,index,false)` (wie `index.js:533`) spielt den Film sofort, Zwischenszene wird abgebaut, Belohnung folgt, danach ist das Brett **sofort wieder aktiv**, sobald `busy` false ist. Prüfstand (`blocked:()=>phase||null`, phase ''): nach Filmende 3 Fähigkeitsknöpfe aktiv [V].
- Während der Film läuft, ist `#avs-body` nur `visibility:hidden` (`combat.css:197`); Hotkeys klicken die versteckten Knöpfe trotzdem: Taste „1“ im Film setzte im Prüfstand `choice.action='skill:mage.basic_attack'` (ohne Entwurf, da kein Ziel) [V]. → Vorbereiten während des Films ist bei entsperrtem Composer schon möglich; ein Senden ruft `stage.start` → `stopFx()` und bricht den Film ab („Überspringen durch Handeln“) [I].
- Heutiger Engpass in Variante C: nicht der Film, sondern N+X-Sperre bis `extraction.status==='applied'`.
- Offene Host-Frage [I]: ob ST bei `abort(true)` im Interceptor `GENERATION_ENDED` feuert (Composer setzt `generating=false` nur dort, `action_composer.js:854`). Systemaktionen (#equip, #party) nutzen diesen Pfad heute bereits produktiv, daher vermutlich ja.

---

## 5. Haken/APIs für lokal aufgelöste Runden und kompakte Ergebniszeilen
1. **Engine → Bühne**: Events `encounter.started|updated` (Snapshot), optional `entity.status dead`, `encounter.ended`, `outcome.recorded{outcome:{kind:'combat',records,started,ended,board}}` auf einer Spielernachricht; dann `stage.book(chat,index,narrated)` (`frame.js:447`). `display`-Liste für Belohnungen ohne Kampf `frame.js:453-455`.
2. **Ohne Host**: `combatResult(api)` (`combat-timeline.js:41`, Eingabe `{receipt:{events,before,after},state,revision,content,chat}`) und `playSequence(overlay,api,result,arrange)` (`combat-motion.js:36`; `api`: motion, battle, pace, framing, sfx, silence, onBattleEnd). Vorlage `duel()` in `tools/stage_gallery/duels.mjs:18-77` baut mit `initEncounter`/`orderedPhase`/`attackAction` (`src/combat.js`) echte Records und ruft `combatResult` – genau ein „lokal aufgelöster Zug“.
3. **Kein-Narrator-Pfad im Runtime**: `prepareGenerationAsync` gibt `action:'panels'` zurück, wenn `r.command && !r.command.llm` (`src/v4/runtime.js:1088-1096`; `executeMappedTurn :573,581,601`). Kampf liefert heute `command:null` → erzählt (`src/engine.js:159`). Ein Kampfzug mit `command:{panels:[...],llm:null}` würde automatisch: N/X überspringen, Spielernachricht `is_system`, `stage.book(…,false)`, Systempanel mit optionalem HUD (`postPanel(text,hud)`, `index.js:280-290`).
4. **Kompakte Ergebniszeile**: `combatResult(...).timeline[].text` (jede Zeile deterministisch) + Endzeile `summary` → bereits sichtbar als „Zugbilanz“ (`combat-motion.js:49,62-66`). Für Chat: Systempanel-Text oder Turn-Card.
5. **Ergebniskarte**: Turn-Card „Was hat sich geändert?“ (`src/ui/view/turncard.js`, Modell `src/ui/model/turn_changes.js:136-308`) für jedes Paar [Spielernachricht, Antwort] – auch Systempanel als Antwort (`turnPairs :20-33`). Zeigt PC-HP/MP/STA-Deltas, XP, Stufe, Münzen, Gegenstände, Quests, Neu/Weg hier, Weltabgleich-Status. **Nicht**: Schaden an Gegnern, Besiegte, Gefährten-HP. Belohnungsplakette (`rewards.js playRewards/playPlate`) zeigt Sieg/Elite/Boss, XP, Gold, Beute.
6. Kampf-HUD im Chat: `renderHud` → `.avereth-combat-hud` (`src/hud.js:363`), Composer bindet Skill/Ziel-Knöpfe an das letzte Panel (`action_composer.js:387-391`).

---

## 6. Offline-Sichtung/Prototyp der Bühne
- **`tools/living_stage/lab.mjs`** (keine Abhängigkeiten): `node tools/living_stage/lab.mjs` → `http://127.0.0.1:39299/`; Szenen `?scene=duel|steel|company|guild|gate|…`. Liefert `src/`, `content/`, `tools/living_stage/`, `style.css`; Samples aus `tests/ui/fixtures/scenarios.json.gz` bzw. `duel()`. `preview.js` installiert **echte** `installActionComposer` + `installStage` mit Fake-ST-Kontext, Fake-Projektion; `window.probe={play,stop,change,stage,composer,chat,state,unchanged}`; `play()` schiebt eine Spielernachricht mit `extra.avereth.events` und ruft `stage.start` + `stage.book(chat,index,false|true)` (`preview.js:56-80`). Das ist bereits der „Runde ohne Modell“-Fluss. In dieser Umgebung lauffähig (Playwright unter `/opt/node-tools/node_modules/playwright`, Chromium `/opt/pw-browsers`) [V].
- `node tools/living_stage/capture.mjs <leerer Ordner> [szene]` – Screencast/JPEG (Playwright+FFmpeg); `node tools/living_stage/sample.mjs` – Frame-Timing.
- **`tools/stage_gallery/build.mjs DEST USER33.jsonl USER32.jsonl ESBUILD`** – Standalone-Bundle (esbuild 0.25.12, IIFE `player.js` + `samples.js` + CSS/Bilder), ruft `playSequence` auf vorprojizierte Ergebnisse; benötigt die SHA-geprüften Archiv-JSONL. Fertige Bundles (älterer Stand .290) liegen in `recherche/AVERETH_UI_EXPERIMENT_IV/pruefstand/` (index.html, player.js 821 KB, samples.js 3,6 MB).
- `recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/Sichtung.html` ist nur eine statische Film/Bild-Galerie (mp4/jpg), kein lebender Renderer.
- `tools/st_live/stage_replay.mjs`, `stage_combat.mjs` usw. brauchen eine markierte ST-Testinstallation (`AVERETH_ST_DIR`).
- Prototyp-Empfehlung [I]: eigener Scratch-Server analog `lab.mjs` (Produktdateien read-only + Prototypdateien), Seite analog `preview.js`; pro Klick die Engine im Browser lokal rechnen (Engine ist ESM ohne Abhängigkeiten) und `stage.book(chat,i,false)` aufrufen; alternativ Low-Level `combatResult` + `playSequence` + `playPlate`.

---

## 7. Sonstige Beobachtungen
- Lab-Artefakt: Duell-Sample zeigt nach dem Film PC-MP 72/72, weil das Sample-`state` die Kosten nicht faltet (nur Prüfstand) [V Screenshot `shots/duel-after.jpg`].
- `presentation.start` beginnt nur für echte Spielereingaben; Lesen/Tab-Wiederherstellung starten keinen Film (`presentation.js:3-4`); Regenerate/Swipe spielen nichts erneut.
- Kampf-Sound: `sfx` an Windup/Kontakt/Fall (`combat-scene.js:323,335,364,380`).
- `stopFx` räumt bei neuer Eingabe, Ortswechsel, Sichtbarkeitswechsel, späterer Spielerzeile (`frame.js:197-204,231-233`).
