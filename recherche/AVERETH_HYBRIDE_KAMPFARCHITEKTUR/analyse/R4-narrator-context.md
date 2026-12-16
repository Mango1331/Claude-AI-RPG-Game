# R4 – Was der Narrator in Kampfzügen bekommt, und wie Kämpfe später erinnert werden (A0 .302, 8a79798b)

Quelle: `/home/user/a0/avereth-engine` (read-only). Zeilen = Stand 8a79798b.
Markierung: **[V]** im Code/den Daten verifiziert · **[M]** gemessen (Skripte unten, offline, ohne Modellaufruf) · **[I]** Schlussfolgerung.

Messskripte (eigene, im Scratch): `analysis/r4/replies.mjs` (Antwortlängen + aufgezeichnete Narrator-Zeiten aller Fixtures),
`analysis/r4/ctx.mjs` (baut mit `host.js turnBlock` den .302-Engine-Block für 74 aufgezeichnete Kampfzüge neu),
`analysis/r4/fights.mjs` (Züge/Wörter/Zeit je Kampf), `analysis/r4/summary_proto.mjs` und `analysis/r4/since_format.mjs`
(Prototyp eines kompakten „seit der letzten Antwort“-Blocks aus echten Kampf-Records). Rohdaten: `r4/replies.json`,
`r4/ctx_rows_nolore.json`, Beispielblöcke `r4/ctx_samples_nolore.txt`.

---

## 1. Aufbau des Narrator-Prompts in einem Kampfzug

### 1.1 Reihenfolge und Herkunft [V, ST-Interna I]
- Preset `presets/Avereth Narrator V4.json`, `prompt_order`: `main` (Stil, 2 235 Zeichen ≈ 520 Tok) → World Info before → Char
  Description (= Narrator-Vertrag `content/narrator/Avereth_Narrator_Contract_v4.txt`, 39 315 Zeichen ≈ 9 100 Tok; laut
  `docs/BUILD_302_STREAMING_ERINNERUNG.md` „Description = …Contract_v4.txt“) → … → `chatHistory` → `jailbreak`
  („Output Contract (Post-History, V4)“, 599 Zeichen ≈ 140 Tok).
- Lorebook `lorebook/Avereth_World_Lore_v0.15.json`: 75 Einträge, nur 2 konstant (CORE, 1 273 Zeichen ≈ 300 Tok); der Rest
  per Schlüsselwort (z. B. „skeleton“ → „The restless dead“, 595 Zeichen; „wolf“ 481; „goblin“ 618). Keine Kampfregel im
  Lorebook, nur Spezies/Welt. Die Engine liefert per `setLoreKeys` (index.js:239-242) Ort/Reich als WI-Scan-Text.
- Engine-Block: `setPrompt` → `setExtensionPrompt(PROMPT_KEY, text, 1 /*IN_CHAT*/, settings().depth, false, 0 /*SYSTEM*/)`
  (index.js:233-236); `depth` Default 0 (index.js:49) → System-Nachricht direkt hinter der letzten Chatnachricht, vor dem
  Post-History-Prompt [I: ST-Semantik von IN_CHAT/depth 0].
- Chat-Historie: `projectPromptHistory(chat, {keepTurns: historyTurns=4})` (index.js:548; host.js:772-809): behält die letzten
  4 **Spielernachrichten** (die aktuelle zählt mit) samt Antworten; entfernt inaktive/ungespielte/abgelehnte Nachrichten,
  streicht alte Tracker-Blöcke, hängt ggf. `historyMark` an. Ältere Züge erreichen N nur über den Engine-Block.
- Preset-Parameter: `openai_max_tokens 4096`, `reasoning_effort low`, `show_thoughts true`, `stream_openai true` (.302),
  `temperature 0.9`. `context_sources.js:35` `PROVIDER = {assumedWindow 32768, narratorOutputCap 4096, verified:false}`.

### 1.2 Größenordnung eines Narrator-Aufrufs im Kampf [M]
(74 Kampfzüge aus user20/21/22/24/26/29/30, batch186/188; Engine-Block mit .302-Code neu gebaut, `engineLore:false` wie live
bei Karten-Lorebook; Tokens = `estimateTokens` = Zeichen/4.3, util.js:114-116)

| Teil | Mitte des Kampfs (n=40) | Kampfende (n=34) |
|---|---|---|
| Engine-Block gesamt p10/p50/p90 | 1 732 / **2 412** / 2 549 | 2 175 / **2 760** / 3 157 |
| davon `resolved` (RESOLVED THIS TURN) p50/p90 | 294 / 397 | 309 / 465 |
| `combat` (COMBAT ACTIVE) p50 | 119 | 0 (Kampf schon vorbei) |
| `chronicle` p50 | 66 | 66 |
| `relevant` (Abruf) p50 | 340 | 509 |
| `present` (Karten mit HP) p50 | 155 | 122 |
| `dungeon` p50 (wenn im Dungeon) | 388 | 366 |
| Chat-Historie (keepTurns 4) p50 / p90 | 934 / 1 201 | 930 |

Gesamter N-Input je Kampfzug ≈ 9 100 (Vertrag) + 520 (Stil) + 300–1 000 (Lore) + ~930 (Historie) + 2 400–2 800
(Engine-Block) + 140 ≈ **13,5–14,5 k Token**; Output ≈ 215–265 Wörter ≈ 290–350 Token (+ Reasoning „low“, nicht
aufgezeichnet). Der kampfspezifische Anteil des Engine-Blocks (resolved+combat+chronicle+Karten+pc) ≈ 750 Token (p50);
der Rest ist allgemein (header, where, dungeon, quests, quest_rules ≈ 296, help ≈ 98, relevant, report ≈ 158, corrections).

Profil (context_sources.js:60-70, context.js:1514-1525): `combat: !!state.encounter` **nach** der Auflösung. Nur 33/74
Kampfzüge laufen im Profil `combat` (minS 0.6, maxK 0.15 → Kontinuität ≤ 360 Tok); Züge, in denen der Kampf endet, laufen als
`explore`/`scene` mit voller Kontinuität (relevant p50 509) [M]. In `combat` haben `private_recall`, `npc_continuity`,
`new_names`, `occasions`, `settlement_character`, `contract_scene` Gewicht 0 (context_sources.js:162-213).

---

## 2. Die kampfspezifischen Blöcke im Einzelnen

Register-Reihenfolge = Ausgabe-Reihenfolge (context_sources.js:139-215; packV2 sortiert nach Register-Index,
context.js:1595-1596): … `pc` … `present` … `combat` … `dungeon` … `quests` … `relevant` … `envelope` · `corrections` ·
**`chronicle` · `resolved`** · `occasions` · `report` (RESOLVED steht zuletzt, „closest to generation“, context.js:12-14).
Pflicht (Klasse P) im Kampf: `combat`, `chronicle` (MANDATORY_FIELDS.combat, context_sources.js:86), plus `resolved`, `pc`,
`header`, `where`, `report`, `corrections`, `facts`, `companions`, `quests`… (MANDATORY_FIELDS.all, :79-85).
Kappen: `combat` 520, `chronicle` 160, `resolved` 1000 Tok (Richtwert/Diagnose bei P, :178, :206, :207).

### 2.1 Header (context.js:1133)
„[AVERETH ENGINE — authoritative game state, turn N. Numbers, rolls, positions and knowledge below are binding; narrate,
never recalculate.]“ + Uhrzeit | Ort | `mode: combat`.

### 2.2 `pc` – Alarics Zeile (pcLine, context.js:139-176)
Im Kampf (`combat: !!state.encounter || outcome.kind==='combat'`, context.js:1138-1140) zusätzlich `ATK/MATK/DEF/MDEF/Init`
und `Skills: …`; HP mit Zustandswort (`conditionLabel`, context.js:103-111: unhurt / lightly wounded / wounded / badly wounded /
near death / dead). Gegenstände nur bei Handel/Loot/Item-Worten.

### 2.3 ACTIVE SCENE-Karten (`present`)
Je Kreatur/NPC eine Karte mit Handle, Aussehen, `wounded (HP 24/48)`, Band, Awareness (Beispiel in
`r4/ctx_samples_nolore.txt`). Im Kampf bleiben Karten aktiv (Gewicht 2).

### 2.4 `combat` – combatBlock (context.js:426-465), Zustand **nach** der Auflösung
- Kopfzeile: `COMBAT STARTING — Turn order fixed …` (Runde 0) oder `COMBAT ACTIVE — Round r; current actor; Turn order`.
- Je Kämpfer: `fightName` (Label + „(the restless skeleton; the story has not said this name yet)“), sichtbare Waffe/Merkmal,
  `L4 F Skeleton / animated bones`, Status (`DEFEATED`/`ESCAPED`/`SURRENDERED` oder `HP x/y, BAND, cover`), Seite (`ON
  ALARIC'S SIDE`, `NEUTRAL`), `locked DefeatXP`, Effekte.
- `Here but NOT in the fight: … no attack and no damage from them this turn` (:446-449).
- `Positions (one shared line)` bei Gruppenkampf (enc.line, :450-454) inkl. offener Bitten an Gefährten und Prioritäten.
- `Alaric effects`, `Pending Combat XP: n (awarded only when the fight ends)` (:455-457).
- Rede: `negotiationPrompt` bei offener Kapitulation (surrender.js:189-196: „Allow their dialogue now … definite acceptance,
  refusal or ONE concrete final counteroffer“), sonst HUD-Eingabe (`hudSpeech = !!r.action_input`, host.js:412):
  „Combat roleplay: preserve the player-supplied words and allow brief, plausible NPC reactions. Speech grants no extra
  actions …“, sonst „Combat silence: nobody talks … only a combatant whose intent is surrender or parley may say one short
  line“ (:462-463).

### 2.5 `chronicle` – COMBAT CHRONICLE (combat_truth.js:202-239; host.js:418; context.js:1473)
- `combatChronicle(chat.slice(0,u+1), messageEvents)` läuft **rückwärts über alle Nachrichten bis `encounter.started`**,
  sammelt `encounter.*`-Logs und `outcome.recorded`-Records, dedupliziert per JSON (Records tragen `round`, combat.js:601/830).
  Damit enthält es auch Runden aus Nachrichten **ohne** Narrator-Antwort [V].
- `chronicleLine` rendert davon **nur Zauberzahlen je Skill**: „COMBAT CHRONICLE (this encounter, cumulative; each use is one
  action, not one per target or visual projectile): Arcane Wave: 1. These actions and the engine's living/dead state bind
  narration and lasting memory. Add no casts, damage or deaths; scenery and sensory detail remain free.“ (≈ 66 Tok).
- X bekommt dieselbe Zeile (runtime.js:1285) und `replyTurnV4` die Chronik für `combatTruth` (runtime.js:1442;
  world.js:887: `stripFalseDeaths` – falsche Tode/Zauberzahlen/Einschläge werden aus Memories/Fakten/Fäden gestrichen).

### 2.6 `resolved` – RESOLVED THIS TURN (binding) (context.js:1499 → outcomeBlock 580-605 → outcomeLines 607-655)
Für V4-Kampfzüge ist das Outcome `kind:'combat'` (V3-Engine, `playerTurn(..., {c:true})`, runtime.js:587) und wird als
`RESOLVED THIS TURN (binding):\n…` geliefert. Inhalt in dieser Reihenfolge:
1. `party_answer` (Antwort eines Gefährten auf Hilfebitte, runtime.js:1010), Ansatz/„not started“/„illegal“-Sätze
   (:613-625), `Combat starts — ENTRY … Turn order …` (:626).
2. **Je Record eine Zeile `recordLine`** (context.js:468-509):
   - `attack`: `Akteur[ (Waffe)]: [first moves A -> B (now B), then] Skillname[ (AMBUSH Opening Action)| (FIRST STRIKE …)] ->
     Ziel [Magical / Ranged / Projectile: from where he stands, no step and no melee blow; MP 72->58; 2 arrows fired; item
     used up …; then steps back]: [strike i: ]lands[ (AMBUSH CRITICAL HIT)][, through cover|, cover softened it]: N damage
     [(k absorbed)] -> Ziel HP a->b[ DEFEATED (dead)][ (Pending XP +n)]`. Kein Fehlschlag in Combat V3 (`MISS` nur für
     Alt-Records, :490).
   - `skill` (Effekte), `item` (Heiltrank: „his main action … HP a->b (+n) ; no other effect“), `move`/`flee` („— ESCAPED“,
     „— why“), `sprint`, `cover`, `surrender_offer`, `surrender`, `hold`, `ability_world` („an attempt on a thing … CHECK DIE
     d100 = x … The engine resolves NO damage and no effect on any combatant from it: narrate none“).
   - Lücke: `sidestep` (combat.js) hat keinen Zweig → Rückfall „Alaric: sidestep“ (:508) [V].
3. `Where everyone stands after these steps (end the narration with them there …)` (:636-637).
4. Verhandlung akzeptiert, `note`, `attack_not_made`, `illegal` (:638-642).
5. Kampfende (:643-650): „Combat is over. Alaric gains X XP. LEVEL UP -> … Skill Proficiency (… mention it at most in passing)
   … Learning Progress …“, `SPECIAL REWARD (engine-booked, already in his pack) …`, Party-XP-Anteile/-Beute,
   `LOOT (the engine's automatic loot …, already in Alaric's pack) … mention it in a few words or leave it to the HUD; do not
   show him skinning, carving or searching …`.
6. Sonst `Next: Alaric's Turn (Round r). Stop the narration at Alaric's decision.` (:651).
7. **Erzählregel** (:652): „Narrate exactly these resolved steps in order: the same number of attacks/projectiles, every one
   landing with the damage given (no misses, grazes or dodges), no extra movement, attacks or combatants[, with player-supplied
   speech and brief NPC reactions but no extra mechanical actions | , and no dialogue (combat silence …)].“
8. **STATE NOW — BINDING** (stateNow, :548-563): „(end the reply so; no other foe): Skeleton B alive 15/42 HP; aware of Alaric
   · … · Restless Skeleton X DEAD (earlier) · Alaric 48/80 HP · fight goes on, Alaric's Turn | fight OVER | awaiting
   negotiation result.“
9. Danach Wachstum (NEW SKILL, POSSIBLE PASSIVE …, :584-604).

Beispiel (user20, Runde 1 mit Arcane Wave, 3 Skelette, 11 Zeilen): 554 Tok für RESOLVED; typische Folgerunde 300 Tok [M].

### 2.7 Weitere Pflichtzeilen, die im Kampf mitlaufen
- `CORRECTIONS` (context.js:1478-1484): `INPUT MODE: HUD + ROLEPLAY …` (host.js:413), `pCorrections(prev)` (reply_hints.js:28-42:
  nur P-Korrekturen der Vorantwort, z. B. „The attack of … in the last reply was not booked …“), `BOOKED SINCE THE LAST REPLY`
  (siehe §4), Outfit, Bezahlkarten, Rastschnitt. ≤ 8 Zeilen × 600 Zeichen.
- `dungeon` im Dungeon: `CURRENT DUNGEON ACTORS … Use only the current engine encounter … no extra combat creatures or
  unbooked reinforcements` (context.js:1410) + `LEVEL …: Only the engine adds foes … no newcomer joins the fight` (living.js).
- `OUTPUT` (V4_OUTPUT_LINE, context.js:514): „… Real NPC attacks and ambushes remain possible: stop at their immediate
  commitment, without inventing damage … no mechanical result this block does not give or one against it.“

### 2.8 Was N ausdrücklich nicht ändern darf (Zusammenfassung) [V]
Engine-Block: Header „binding; never recalculate“; RESOLVED-Regel (Anzahl, Schaden, Reihenfolge, keine Misses/Dodges, keine
zusätzlichen Bewegungen/Angriffe/Kämpfer); STATE NOW (Ende der Antwort, kein weiterer Gegner); „Where everyone stands“;
„Next … stop at Alaric's decision“; „NOT possible / NOT made“-Sätze; LOOT/SPECIAL REWARD exakt; „Here but NOT in the fight“;
Kampfstille bzw. nur kurze Reaktionen; Dungeon: keine Verstärkung; CHRONICLE: keine zusätzlichen Zauber/Schaden/Tode.
Vertrag (Avereth_Narrator_Contract_v4.txt): ENGINE AUTHORITY Z. 16-17 (resolved exakt, nicht würfeln, unaufgelöste neue
Angreifer: an der Verpflichtung anhalten), AUTOMATIC LOOT Z. 132, ATTACK FORM Z. 134, DISTANCE AND AREA Z. 145, COMBAT
NARRATIVE FOCUS Z. 302-313 (nur Kämpfer/Gelände; keine Zuschauerkommentare; „A legal attack connects: show where it strikes
and what it does“; Range-Rückzug ist keine Flucht), FINAL CHECK Z. 345-358 (Punkte 9-11, 14). Preset-Post-History:
„HUD roleplay text adds no second mechanical action. Stop at every OPEN DECISION.“
**Frei**: Szenerie, Sinneseindrücke, wortlose Laute/Bewegung/Gesichter, *wo und wie* ein Treffer sitzt, Spielerrede aus dem
HUD und kurze NPC-Reaktionen; bei Kapitulation die Entscheidung der Gegner (surrender.js:194-195 + eigene Extraktion
`negotiationExtraction` :209-214).

---

## 3. Historie und spätere Erinnerung an Kämpfe

### 3.1 Im Prompt-Fenster (kurzfristig) [V/M]
- Die Kampf-Antworten bleiben **als Prosa** in der Historie: die letzten 4 Spielernachrichten (inkl. aktueller) + Antworten
  (host.js:772-809). Gemessen p50 ≈ 930 Tok (≈ 7 % des N-Inputs). HUD-Kampfeingaben stehen als HUD-Text in der Historie
  („Arcane Wave → SHORT · trifft: … · 14 MP“).
- `keepTurns` zählt **Spielernachrichten**: N stille (nicht erzählte) Runden als normale Spielernachrichten würden das Fenster
  mit HUD-Zeilen ohne Antworten füllen und erzählte Antworten verdrängen [I aus host.js:802-806]. Präzedenz für das
  Gegenteil: der `panels`-Pfad setzt die Spielernachricht `is_system = true` („hide it from future prompts (like /hide)“,
  index.js:527-540) und postet ein System-Panel (ebenfalls `is_system`), beides nicht in der N-Historie [V Code; ST-Filter I].
- `lastReply` (letzte erzählte Antwort, Prosa, letzte 1 500 Zeichen) speist Fokuswörter/Namen/Interlocutor-Score
  (context.js:1097, 873-887); `lastReplyIndex` überspringt Spieler- und Systemnachrichten.

### 3.2 Gespeicherte Spuren eines Kampfes [V]
1. **Engine-Kampferinnerung** bei Kampfende: `fightMemory` (engine.js:1234-1248, emittiert :1164):
   `"Fight at <place>: {pc}[ with Dole (survived)] (Arcane Wave, Basic Attack) vs Restless Skeleton A — killed; … ."`,
   `importance 7`, `kind 'combat'`, `witnesses`/`seen`, und `fight: fightRecord(...)` (:1211-1232: allies, foes, bosses,
   fates, near_death, fate_at, when). Nur Ergebnis/Skills – **kein Verlauf, kein Schaden, kein Zustand Alarics**.
2. **Keine Episode** für Kampfzüge: `episode()` gibt `null`, wenn `s.encounter || s.last.outcome.kind==='combat'`
   (engine.js:1416-1419) → die Worte des Spielers im Kampf werden nicht als Erinnerung gespeichert.
3. **X-Deltas aus der Erzählung**: Memory-Zeilen (überwiegend am Kampfende, Zeugenperspektive: „Dole saw Alaric's widening
   ring of arcane force fell two goblins …“, „Awed that the young Guild man felled the boar …“), Wunden-Fakten
   (`injury`/`wound`; Alarics leben mit `scope.hurt`, bis er wieder volle HP hat, knowledge.js:118-120; NPC-Beschreibungen
   mit `scope.fight` enden mit dem Kampf, :117), Positionen, Objekte. Im Sibling-Replay (tools/xcombat_samples.json) nur
   7 Memory-Zeilen über alle Kampfantworten, 6 davon am Kampfende [M, Stichprobe].
4. Weltzustand: Entitäten `status dead`, `fled`/`left`/`wary` (engine.js:1140-1163), `defeatTally` für Aufträge
   (context.js:1359 „defeated (engine count)“), Dungeon-Level „0 of 3 threats dealt with“ (living.js), Beute, XP/Level.
5. Gefährten: `sharedHistory`/`historyText` (knowledge.js:847-935) → „2 fights at his side (catacombs), the boss among
   them; X fell; came near death once“ auf Karte (≤ 200 Zeichen) / Begleiterblock (≤ 80).

### 3.3 Wie die Spuren in spätere Prompts kommen [V]
- `RELEVANT` (context.js:893-914; retrievalItems :730-774; rank retrieval.js:47-77): Memories, die **älter als
  `recentTurns`=4 Züge** sind (:734 „still visible in the recent chat: do not duplicate“), gewichtet nach Entität/Ort/
  Auftrag/Recency 0.99^Alter/Importance/BM25; Episoden max. 3; Paket 25 % des Budgets (≤ ~600 Tok), Profil combat ≤ 15 %
  Kontinuität. Die Kampferinnerung (importance 0.7) hat damit gute Chancen, wenn Ort oder Beteiligte passen.
- `WITNESSED FIGHT` (context.js:1431-1440): nur außerhalb eines Kampfes, nur wenn die Eingabe nach einem Tod fragt
  (Regex inkl. deutscher Wörter), nur Kampf-Memory aus den letzten `recentTurns` Zügen mit Alaric als Zeuge. Kommentar:
  „The last fight may be outside the actual chat window even when its turn is recent.“
- NPC-Karten/Begleiterblock: sharedHistory (s. o.). `X`-Katalog: `RECENT DEAD` (Tote hier aus den letzten 3 Zügen).
- `STATE NOW`: frühere Tote derselben Gruppe „DEAD (earlier)“ (context.js:554-558).

---

## 4. Lokal aufgelöste Runden ohne Erzählung: was der nächste N-Aufruf braucht

### 4.1 Was heute ankäme, wenn Runden ohne N-Antwort gebucht würden [V]
- `COMBAT ACTIVE`/`STATE NOW`/ACTIVE-SCENE-Karten: aktueller Stand (HP, Band, tot/geflohen) – ja.
- `COMBAT CHRONICLE`: umfasst alle Runden seit `encounter.started` (auch stille), aber rendert nur Zauberzahlen.
- `RESOLVED THIS TURN`: nur die Records des aktuellen Zugs.
- `BOOKED SINCE THE LAST REPLY` (host.js:353-392, .300 AP-04): genau für „seine Schritte, die die Engine zwischen letzter
  Antwort und dieser Eingabe gebucht hat, die noch keine Antwort erzählt hat“ – aber: Zeilen kommen nur aus
  `outcome.actions` (V4-Story-Outcome) oder `nativeReceipt` (stat.assigned, Feldarbeit, party.member). Ein Kampf-Outcome
  (`kind:'combat'`) hat keine `actions` → **es entsteht keine Zeile**. Zudem: max. die letzten 4 Zeilen, je erster Satz
  ≤ 200 Zeichen, landet im Abschnitt CORRECTIONS („the previous reply conflicted with the engine“ – semantisch unpassend).
- Folge: N wüsste den Endzustand, aber nicht wer wen wann getroffen/getötet hat, ob Alaric getroffen wurde, ob ein Gefährte
  handelte, und – falls der Kampf in einer stillen Runde endete – nicht XP/LEVEL UP/LOOT/SPECIAL REWARD (die stehen im
  `ended`-Teil des Outcomes dieser stillen Runde, outcomeLines :643-650).
- Präzedenz für „lokal statt erzählt“: `localGuildPanel` (guild_routine.js:57-80, runtime.js:630): „The choice of response
  happens only after those [handlers] have run“; lokal nur, wenn das gebuchte Ergebnis keine Weltantwort verlangt (PULSE
  nicht offen, genau eine aufgelöste Resolution, `expected_keys` nur `desk`). Lokale Gildenzüge erscheinen danach über
  BOOKED SINCE im nächsten N-Kontext. Das ist ein allgemeines, wortlistenfreies Entscheidungsmuster (Daten statt Text).

### 4.2 Informationsbedarf des nächsten N-Aufrufs [I]
1. Dass Runden a–b bereits gebucht **und auf der Bühne gezeigt** wurden (→ verdichten, nicht Schlag für Schlag nacherzählen).
2. Je Runde, in Reihenfolge: Akteur, Aktion (Skillname; Art/Reichweite wegen ATTACK FORM), Ziel(e), Schaden, Niederlage (†),
   Bewegung (Band alt→neu), Flucht/Kapitulation, Item/Heiltrank, Alarics Kosten (MP/STA/Pfeile). Gefährten-Aktionen sind
   normale Records derselben Liste.
3. Netto-Zustand je Kämpfer (STATE NOW existiert) + Alarics Zustand als Wort (`conditionLabel`), damit Verletzungen erzählbar
   sind, ohne Zahlen zu erfinden.
4. Falls Ende in stiller Runde: dieselben `ended`-Zeilen (XP, LEVEL UP, PP/LP, LOOT, SPECIAL REWARD, Party-Anteile).
5. HUD-Rollenspielworte der stillen Runden (sonst gehen Spielerworte verloren, da es keine Episoden-Memory gibt).
6. Labels aus `outcome.board.labels` (nach Kampfende gibt es `state.encounter` nicht mehr; `fightLabel` fällt sonst auf
   Entity-IDs zurück – im Prototyp beobachtet: „mon.old_crown_catacombs_c1_l1_e1_1“) [M].

### 4.3 Vorschlag: kompakter Block aus vorhandenen Renderern [M Prototyp `r4/since_format.mjs`]
Datenquelle: `combatChronicle` (alle Records seit Kampfbeginn) aufgeteilt an `lastReplyIndex`: Records aus Nachrichten nach
der letzten erzählten Antwort = „untold“. Darstellung aus denselben Record-Feldern wie `recordLine`, End-Zeile wie
`stateNow`, Zustandswort wie `conditionLabel`. Beispiel (echter Kampf user30, 3 Runden, 4 Goblins, 12 Records):

```
COMBAT SINCE THE LAST REPLY — rounds 1–3, resolved and shown on the stage, not yet told (binding: these blows, damage (†: defeated) and no others; tell them as one short passage):
- R1: Goblins D sprint MEDIUM -> SHORT -> ENGAGED · … · Alaric Arcane Wave -> Goblins A 32, Goblins B 30, Goblins C 28, Goblins D 27 (MP 109->95)
- R2: Goblins D Crude spear -> Alaric 13 · Goblins A Crude spear -> Alaric 11 · … · Alaric Arcane Wave -> Goblins A 33 †, Goblins B 29 †, Goblins C 31 †, Goblins D 33 (MP 95->81)
- R3: Goblins D Crude spear -> Alaric 12 · Alaric Basic Attack -> Goblins D 24 †
- Now: Goblins D DEAD · Goblins A DEAD · Goblins C DEAD · Goblins B DEAD · Alaric 23/85 (badly wounded)
```
Größen [M]: ganzer Kampf als Block 93–247 Tok (5 Kämpfe), gegenüber Summe der RESOLVED-Blöcke derselben Kämpfe 420–1 159 Tok
(und je erzähltem Zug ~13,5–14,5 k Input). Pro Runde ≈ 35–70 Tok statt ≈ 300. Per-Akteur-Aggregat (summary_proto.mjs) noch
kürzer (≈ 70–80 Tok für 2 Runden), verliert aber Reihenfolge und „wer fiel wann“.
Ort im Block: neue registrierte Quelle (z. B. `combat_since`, Klasse P, Kappe ~300, Register zwischen `chronicle` und
`resolved`; Registrierungspflicht: tests/v4/r281_context_register.test.js) oder `chronicleLine` erweitern (Kappe 160 zu klein).
Nicht in CORRECTIONS/BOOKED SINCE (4-Zeilen-/200-Zeichen-Schnitt, falsche Überschrift). Bei vielen Runden: ältere Runden
zum Akteur-Aggregat falten, letzte 1–2 Runden je Zeile. Falls Ende in stiller Runde: die `ended`-Zeilen aus outcomeLines
(:643-650) unverändert anhängen.
Folgerungen fürs Erinnern: Da stille Runden keine X-Lesung haben, kommen Zeugen-/Wunden-Memories nur aus der nächsten
erzählten Antwort (meist dem Kampfende – dort entstanden sie auch heute überwiegend). Optional deterministisch anreichern:
`fightMemory` um Rundenzahl, Alarics Endzustand (conditionLabel) und „final blow by“ erweitern (Daten liegen in enc.log).

---

## 5. Länge der Kampfantworten und Latenz

### 5.1 Längenvorgaben [V]
- Preset `main`: „Let length follow the moment: a short exchange stays short; a new place or a turning point may run to about
  350 words.“ Keine kampfspezifische Längenregel; Vertrag: „Narrate only the resolved Round“ (Z. 311). Max-Tokens 4096.
### 5.2 Gemessene Längen (alle Fixtures, 663 Antworten) [M]
| Gruppe | n | Wörter p10/p50/p90 |
|---|---|---|
| Kampfbeginn | 40 | 194 / 242 / 276 |
| Kampfmitte | 33 | 162 / **216** / 262 |
| Kampfende | 63 | 182 / **262** / 325 |
| übrige Züge | 527 | 185 / 273 / 345 |
| Kampf, HUD-Eingabe | 92 | 182 / 243 / 315 |
Ein Kampf wird in 1–3 erzählten Zügen erzählt (63 Kämpfe: 1×24, 2×25, 3×10, 4+×4), p50 473 Wörter je Kampf, Narrator-Zeit
je Kampf p50 52 s / p90 82 s (Summe `narration.ms`, ohne P und X).
### 5.3 Latenz vs. Länge [M]
- `narration.ms` = Zeit von der Übergabe des Engine-Blocks (index.js:546) bis MESSAGE_RECEIVED (index.js:684), also inkl.
  ST-Aufbau, Warteschlange, Reasoning, ganzer Ausgabe (Aufzeichnungen vor .302, nicht gestreamt).
- Kampfmitte p50 18,8 s / p90 49 s; Kampf-HUD p50 23 s / p90 58 s; übrige p50 22,5 s.
- Median nach Länge: 100–199 Wörter 16,4 s · 200–299 → 21,9 s · 300–399 → 25,0 s · 400–499 → 29,7 s.
- Gesamt-Korrelation schwach (r=0,11; Provider/Builds gemischt). In den jüngeren Einzelsitzungen deutlich: user30_288
  r=0,46, 110 ms/Wort, Achsenabschnitt ≈ 0 s; user29 127 ms/Wort; user24 r=0,63 116 ms/Wort; user12 r=0,61 → bei der
  aktuellen Konfiguration (GLM, Reasoning low) skaliert die Gesamtzeit etwa linear mit der Ausgabe (~9 Wörter/s inkl.
  Reasoning). Eine 100-Wort-Kampfbeat-Antwort statt 220 Wörtern spart grob 10–13 s je Zug [I aus Steigung].
### 5.4 Streaming (.302) [V]
- Presets `stream_openai: true` (docs/BUILD_302_STREAMING_ERINNERUNG.md); P/X/Forge/Board/party_decision `stream:false`.
- `readNarratorFrames` (narrator_stream.js:3-46) prüft den SSE-Strom (erste Wahl `finish_reason:'stop'`, `[DONE]`, Fehlerframes,
  Wafer-Usage-Receipt); `streamReply` (:49-60) bindet die Antwort an genau diese Generierung/Eingabe/Revision. Unvollständig →
  Hinweis „Erzählung unvollständig – per Swipe oder Regenerate neu erzählen“, Record `extraction:'incomplete'`, keine Welt
  (index.js:653-667). Senden ist gesperrt, solange die letzte Antwort unvollständig ist (index.js:424-426).
- Wirkung: erstes Wort früher (Doku-Hochrechnung ≈ 4–6 s ohne Planner, ≈ 10–12 s mit, statt ≈ 26 s; nicht von mir gemessen).
  Die Zeit bis zur **nächsten möglichen Aktion** bleibt N-vollständig + X (X startet erst nach MESSAGE_RECEIVED,
  index.js:711; Senden bis dahin gesperrt laut Doku). Kürzere Ausgabe wirkt also weiter voll auf die Taktzeit.
- `narrator_recovery.js`: ein Wiederholversuch bei transientem Providerfehler (:27-37) bzw. leerer Antwort (:38-76); kein
  Kampfbezug.

---

## 6. Offene Fragen
1. Filtert ST 1.19 `is_system`-Spielernachrichten aus dem an den Interceptor übergebenen `chat` (Annahme des panels-Pfads)?
   Für stille Runden entscheidend (History-Fenster zählt Spielernachrichten).
2. Soll eine lokal gebuchte Runde `state.turn` erhöhen (heute: jede Spielernachricht `turn.begun`, engine.js:136)? Das
   verschiebt `recentTurns`-Fenster (Abruf) und WITNESSED-FIGHT-Fenster.
3. Kampfrunden rücken die Uhr nicht vor (kein `time.advanced` in combat.js/engine.js-Kampfpfad); Zeit entsteht nur durch X
   aus der Erzählung – bei stillen Runden ggf. gar nicht. Gewollt?
4. Kampfende in stiller Runde: Wer erzählt XP/LOOT/LEVEL UP – Pflicht-N-Aufruf am Ende (Variante B) oder Panel?
5. Prompt-Caching beim Provider (9 k Token Vertrag konstant) – unbekannt; bestimmt, ob ein kurzer „Beat“-Aufruf billig ist.
6. Reasoning-Anteil an der Latenz (Reasoning-Text wird nicht gespeichert; `show_thoughts` true).
7. `sidestep`-Records haben keine recordLine-Darstellung (context.js:508 Rückfall) – für eine Zusammenfassung nachziehen.
