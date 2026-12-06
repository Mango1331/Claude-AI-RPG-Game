# Datenmodell

## Übersicht

| Ebene | Wo | Format | Änderbar durch |
|---|---|---|---|
| Content (statisch) | `content/*.json` | JSON, geprüft gegen `schemas/*.schema.json` | Autor (Migration: `tools/migrate_content.py`) |
| Kampagne (Events) | jede Chatnachricht: `message.extra.avereth` | Event-Liste | Engine (Spielerzug) und validierter Report (Erzählerzug) |
| Zustand | im Speicher: `fold(events)` | Objekt (siehe unten) | wird nie direkt geändert, nur durch Events |
| Prompt | `setExtensionPrompt('avereth_engine', …)` | Text | Context Builder |

## Speicherung pro Nachricht

```jsonc
// Spielernachricht
"extra": { "avereth": {
  "v": 2,
  "input_hash": "1f3a9c20",          // FNV-1a des Eingabetexts; gleicher Text -> gespeicherte Events wiederverwenden
  "events": [ /* turn.begun, Kampf-/Creation-/Stealth-Events, outcome.recorded */ ],
  "command": null                     // bei '#'-Befehlen: { panels: [...], llm: null | {kind:'system', question}, posted }
}}
// Erzählerantwort (pro Swipe eigenes extra)
"extra": { "avereth": {
  "v": 2,
  "text_hash": "9b0e11d4",            // Hash des sichtbaren Texts; stimmt er nicht (veraltete Swipe-Kopie), wird der Eintrag ignoriert
  "events": [ /* aus dem Report + Wahrnehmung + Episode */ ],
  "corrections": [ "Tracker drift: Initiative shown as 8, engine value is 9 ..." ],
  "accepted": [ "new npc the trapper (npc.trapper)" ],
  "rejected": [ { "item": {"hp": 5}, "reason": "\"hp\" is engine-owned ..." } ],
  "report_error": null,
  "panel": "`COMBAT START`\n`Initiative: Alaric 9 · Bram Fenn 8 → Turn order: …`\n…",  // System-Block, nur bei Kampf/Check
  "hud": "<details class=\"avereth-hud\">…</details>"   // Runtime V3: Charakter- und Welt-HUD, aus dem Zustand gerendert (nur Anzeige)
},
  "display_text": "<panel>\n\n<mes>\n\n<hud>"  // SillyTavern zeigt diesen Text statt mes an; der Prompt nutzt weiter mes
}
// Begrüßung (Nachricht 0): { v, events: [campaign.started], text_hash }
```

## Zustand (`src/state.js`, `emptyState()`)

| Feld | Inhalt |
|---|---|
| `meta` | `{started, campaign, content_version}` |
| `rng` | `{seed, n}`: zählerbasierter Zufall; `n` steigt mit jedem Wurf (Events tragen `rng_to`) |
| `clock.minute` | Spielzeit in Minuten ab Tag 1, 00:00 |
| `turn`, `seq`, `mode` | Zugzähler; Modus `setup` \| `creation` \| `story` \| `combat` |
| `creation` | `{step, class, skills}` |
| `entities` | PC, NPCs, Kreaturen, neue Orte: `{id, kind, name, descriptors, traits, status, location, template/anchor, sheet \| profile}` |
| `scene` | `{location, place, present[], positions{id:{band, cover}}, awareness{id: unaware\|suspicious\|aware}, concealed[]}` |
| `encounter` | Kampf-Snapshot: `combatants{id:{fixed, current}}`, `order`, `round`, `current`, `pending_xp`, `defeated`, `escaped`, `intents`, `log` (letzte 20) |
| `facts` | Weltwahrheit `{id, s, p, o, since, until, visibility, importance, hard, source}` |
| `claims` | Behauptungen `{id, s, p, o, truth: true\|false\|unknown}` |
| `knowledge` | `knowledge[who][factOrClaimId] = {stance: knows\|suspects\|believes, source, turn, minute, previous}` |
| `memories` | `{id, turn, minute, text (mit {pc}), who[], about[], witnesses[], seen[], location, place, importance 1–10, kind}` |
| `relations` | `rel.<a>.attitude.<b> = {value −100..100, history[{turn, minute, delta, why}]}` |
| `quests`, `threads` | `{id, title, status, giver, rec_level, qtype, rank, notes, history}` bzw. `{id, text, kind, status, since, updated, source, at, resolution?}` (seit c.6.6.10: `id` = `thread.t<Zug>.<n>`, von der Engine vergeben; `at` = Ort, an dem der Thread entstand; `kind` zusätzlich `sign`; `resolution` beim Abschluss). `rec_level` ist die versteckte XP-Basis (Core #25), `rank` der Quest Rank eines Gilden-Auftrags (Novice … Legend, sonst `null`). |
| `intents` (V4, seit c.6.6.10) | Alarics Ziele `{id: intent.<n>, goal, place\|null, status: active\|paused\|done\|dropped, since, updated, quote, why, seek?}` (`seek` seit c.6.6.13: was er ohne bekannten Ort zu finden aufbrach; fortsetzbar, `done` mit `place` bei der Ankunft dieses GO). Nur Spielerbefehle schreiben sie (`go` zu einem Berichtsort oder in eine andere Siedlung, `intent.set`, `intent.drop`, `journey.continue`); `done` setzt die Ankunft (Gate `player.goal`). Event `intent.set`. |
| `places[id].known`, `places[id].reports` (V4, seit c.6.6.10) | `reported` (nur aus Bericht bekannt), `visited` (er war dort), `false` (Bericht widerlegt); `reports[{by, how: told\|map\|rumor\|written\|disproved, where, turn, minute}]`. Orte aus Lore oder Erzählung haben kein `known`. Event `place.updated`. |
| `objects[id].use`, `objects[id].fresh_until` (V4, seit c.6.6.11) | Verhalten beim Benutzen: `tool` (bleibt), `consumable` (wird verbraucht), `food` (Portionen, `unit` „portion“, verdirbt nach `fresh_until`), `equipment` (Gear mit Slot). Beim Erzeugen aus dem Namen bestimmt (`content/rules.json` `items`, `src/v4/items.js`). |
| `facts[id].scope.hurt` (seit c.6.6.11) | Eine Wunde Alarics lebt, solange seine HP unter diesem Maximum liegen. Sobald `resource.changed` seine HP auf dieses Maximum bringt, setzt der Reducer `until`: Die Wunde bleibt geheilt, auch bei späterem HP-Verlust. Narben bleiben unbeschränkt. |
| `entities[id].group` (V4, seit c.6.6.12) | Der Gruppenname (normalisierte Ref) einer Kreatur aus einer `creature.new`-Gruppe (`count > 1`); Neuzugänge zu einer anwesenden Gruppe (`more: false`) erhalten deren Namen, eine eigenständige Gruppe (`more: true`) nie den Namen einer vorhandenen. Eine spätere Gruppenreferenz („the quarry pack“) meint die lebenden Mitglieder hier. Der Katalog zeigt ihn („group …“). |
| `features` (V4, seit c.6.6.14) | Hindernisse und Gefahren eines Ortes `{id: feat.<n>, at, name, kind: obstacle\|hazard, hidden, status: active\|passed\|disabled\|destroyed, trigger: enter\|touch\|cross\|null, on: Merkmal, zu dem eine verborgene Gefahr gehört\|null, stat, difficulty: trivial…impossible, harm: hp\|sta\|null, since, found, history[≤6]}`. Event `feature.set` (ganz). Die Erzählung etabliert (Delta `feature`); `passed`/`disabled`/gefunden setzt nur die Engine (`attempt`, Suche, Auslösen). |
| `links` (V4, seit c.6.6.15) | Wege zwischen Räumen eines Dungeons `{id: link.<n>, a, b, name, both, hidden, feature: Merkmal im Weg\|null, dir: up\|down\|null (von a nach b), since, found: {turn, minute, how: seen\|search\|walked}\|null, by: reply\|walked}`. Event `link.set` (ganz; Ownership-Art `places`). Offen ist ein Weg, solange `feature` nicht `active` ist; `both: false` nur von `a` aus. |
| `places[id].rooms`, `.level`, `.visited` (V4, seit c.6.6.15; `rooms` hieß in c.6.6.15 `dungeon: true`) | `rooms: true` am äußersten Ort eines in Räumen erkundbaren Komplexes (seine Räume sind die Orte darunter); `level` eines Raums (1 die Eingangsebene, jede Treppe hinab +1); `visited {turn, minute}` beim ersten Betreten eines seiner Räume. Event `place.updated`. |
| `places[id].dungeon` (V4, seit c.6.6.16) | Ein echter Dungeon: `{real, theme, rank: {min, max}\|null, levels: {n: {min, max}}, control, hidden: [Felder, die er nicht kennt: theme, rank, control, level:n], guild: [Felder in der Gildenakte; seit c.6.6.17: beim Content-Seed alle, im Spiel durch `how: guild`], heard: [Gerüchte {theme, rank, level, control, turn}]}`. Aus dem Delta `dungeon` oder dem Content (`lore.json` `dungeons`, dazu `near`, `where`). Etablierte Werte ändern sich nicht. Board und „KNOWN DUNGEONS“ zeigen nur `guild`. Event `place.updated`. |
| `objects[id].profile` (V4, seit c.6.6.19) | Die eigenen Werte eines Gegenstands, einmal beim Etablieren festgelegt (Angebotszeile → Kauf, Loot, Story) und danach unveränderlich: `{kind: attack, base, title, rank, quality, power, damage_type, range, area: {shape, size}, uses, requires_rank?, value_cp}` oder `{kind: gear, base, rank, quality, slot, family, atk, matk, def, mdef, value_cp}`. Offer-Zeilen tragen dasselbe `profile` und optional `audit` (Preis weit vom Richtwert). Ausgerüstete Stücke liegen als Inline-Item mit `object` im Slot. |
| `scene.positions[id].cluster` (V4, seit c.6.6.19) | Der enge Knoten, in dem jemand steht (`cluster` im Position-Delta oder in `creature.new`, seit c.6.6.20; `null` oder kein Eintrag = allein). Die Gruppe (`entities[id].group`) ist Identität, nicht Nähe, und bildet keinen Knoten. Ein `burst` trifft alle desselben Knotens in derselben Distanz. |
| `objects[id].effect` (V4, seit c.6.6.18, optional) | Id eines Wirkungsprofils aus `content/gear.json` `item_effects` (z. B. `item.scorchburst`). Fehlt es, wird das Profil über die `match`-Wörter im Namen erkannt (`itemEffectOf`; so auch ältere Objekte). Kampf-Records eines solchen Wurfs tragen `item`, `item_name` und `used_up`. |
| `campaign.started.d.path` (V4, seit c.6.6.21) | Der Pfad einer V4-Kampagne: `c` (semantischer Planner, Produktpfad) oder `a` (Interpreter von V4-A), beim Start fest gespeichert. Ältere Kampagnen haben keinen Eintrag und folgen `legacyPlanner` der Einstellungen (`src/v4/runtime.js` `campaignPath`, `src/settings.js`). |
| `objects[id].profile` `kind: restore` (V4, seit c.6.6.21) | Ein Heil- oder Ressourcen-Verbrauchsgut: `{kind: restore, base, title, rank, quality, effect (heal\|restore_mp\|restore_sta), resource (hp\|mp\|sta), amount, uses, requires_rank?, value_cp}`. Betrag = Standard der Art × Qualität × Rank-Faktor, beim Etablieren fest. Kampf-Records einer solchen Hauptaktion: `kind: item`, `item`, `item_name`, `restore: {resource, amount, of, before, after, max}`, `step?`, `used_up`. |
| `objects[id].in`, `.in_name` (V4, seit c.6.6.15) | Das Behälter-Merkmal, in dem ein Gegenstand liegt (`in_name`, wenn der Behälter erst später im selben Bericht etabliert wurde: beim Nehmen nach Namen aufgelöst). Ein aktives Hindernis als Behälter verhindert das Nehmen. |
| `searches` (seit c.6.6.14) | Die letzten 40 Suchen `{at, focus[], tool, success, turn, minute, found, sig}` aus `check.recorded` mit `search: true`: dieselbe Suche am selben Ort wird nicht neu gewürfelt, solange der Ortszustand `sig` (id, Status, verborgen aller Merkmale und Wege dort) gleich ist. |
| `entities[id].met_at` (V4, seit c.6.6.17) | Der Dungeon-Raum, in dem eine Kreatur ihr Profil bekam (einmal gesetzt). Ihre Stufe stammt dann aus dem Rang-Band dieser Ebene (`rankAt`), sonst des Dungeons. Event `entity.updated`. |
| `entities[id].left` (V4, seit c.6.6.13) | `{at, minute, turn, leg}`: Wo und wann Alaric die lebende Kreatur zurückließ (Ortswechsel, weitere Straßenetappe `leg: true`, oder `leave`). Dieselbe Art an diesem Ort ist sie wieder: an einem festen Ort innerhalb `rules.combat.wary_min`, auf der Straße nur in derselben Antwort. |
| `entities[id].wary` (V4, seit c.6.6.12) | `{turn, minute, encounter}`: Die Kreatur oder Person hat gegen Alaric gekämpft oder seinen Kampf aus der Szene beobachtet. Innerhalb von `rules.combat.wary_min` Minuten macht ein erzähltes `aware: unaware` sie nicht unaufmerksam (kein Hinterhalt). Gesetzt beim Kampfende (`persistCombat`). |
| `pending_combat`, `pending_intents` | Liste der NPC-Angriffsfestlegungen `[{by, target, turn, minute}]` (Core #23 PENDING) und angekündigte NPC-Aktionen. Die Engine legt den Kampf noch in derselben Antwort fest und leert die Liste (`encounter.started` mit Runde 0; die Runden laufen mit der nächsten Spielernachricht). |
| `last` | Audit des letzten Zuges: `{outcome, situations, rejected, check, input, carry, report_missing}`. `carry` enthält die Spielernachrichten, deren Antwort keinen Report hatte (höchstens 3); der nächste Report darf deren Entscheidungen nachtragen. |
| `inputs` | die letzten 12 Spielernachrichten `{turn, input}`: Eine Quest, die eine davon beim Namen genommen hat, darf ein späterer Report aktiv setzen (Testrun 4) |
| `item_names` | Anzeigenamen der Items, die der Content nicht kennt (`guild_registration_tag` → „Guild registration tag“; aus `item.changed.name`) |

**Charakterbogen** (`entities[id].sheet`, PC und menschliche NPCs):

```
{level, class, stats{STR..WIL}, skills{id:{prof, pp}}, equipment{slot: itemId|inline}, inventory{itemId: qty}, coin_cp, xp, free_points, hp, mp, sta}
```

Abgeleitete Werte (MaxHP, Init, DEF …) werden **nie gespeichert**, sondern mit `deriveCharacter()` berechnet.

**Kreaturprofil** (`entities[id].profile`):

```
{model:'creature', anchor, level, rank, type, max_hp, hp?, atk, def, mdef, hit, init, attack{name, damage_type, range}, crit:'none', temperament}
```

## Event-Katalog (42 Typen; `schemas/event.schema.json`)

| Gruppe | Events | Erzeugt von |
|---|---|---|
| Kampagne/Creation | `campaign.started`, `creation.class_selected`, `creation.completed` | Engine |
| Entitäten | `entity.created`, `entity.updated`, `entity.sheet_set`, `entity.status` | Report (neu) / Engine (Profile, Tod) |
| Szene/Zeit | `scene.moved`, `scene.entered`, `scene.left`, `scene.position`, `scene.awareness`, `scene.concealed`, `time.advanced`, `turn.begun` | Report / Engine (Stealth, Kampf) |
| Charakterbogen | `resource.changed`, `item.changed`, `item.equipped`, `coin.changed`, `stat.assigned`, `xp.changed`, `level.up`, `skill.learned` | Engine (Kampf, XP, #assign) / Report (Items, Coin, recover) |
| Kampf | `encounter.started`, `encounter.updated`, `encounter.ended`, `combat.pending`, `combat.pending_cleared`, `combat.intent` | Engine / Report (Festlegung, Absicht) |
| Epistemik | `fact.asserted`, `fact.ended`, `claim.created`, `knowledge.gained`, `memory.recorded`, `relation.set`, `relation.changed` | Report / Engine (Wahrnehmung, Tod, Kampf-Erinnerung) |
| Quests | `quest.set`, `thread.set` | Report |
| Audit | `outcome.recorded`, `delta.rejected`, `check.recorded`, `report.missing`, `note` | Engine |

## IDs

| Objekt | ID-Schema |
|---|---|
| Content | `ranger.power_shot`, `loc.tidecross`, `realm.solmere`, `core.11` |
| NPCs, Kreaturen | `npc.<name>`, `mon.<art>` (eindeutig, Suffix `_2` …) |
| Neue Orte | `loc.<name>` |
| Fakten | `f.<s>.<p>.t<Zug>` bzw. `f.t<Zug>.m<Nachricht>.<n>` |
| Erinnerungen | `m.…` |
| Relationen | `rel.<a>.attitude.<b>` |
| Quests | `quest.<titel>` |
| Encounter | `enc.t<Zug>` |
| Identitätsfakten | `f.pc.name`, `f.pc.appearance`: Wer sie kennt, kennt Alarics Namen bzw. hat ihn gesehen |

## Fakten-Report (`<avereth>{…}</avereth>`)

**Einzige Quelle für das Format:** `content/narrator.json → report.keys`. Das Format steht in jedem Engine-Block, und `REPORT_KEYS` in `src/delta.js` muss dieselben Schlüssel haben (Test). Das Schema zur Doku ist `schemas/report.schema.json`.

Beispiel (Trapper-Szene aus Testrun-v1):

```json
{"time":25,"place":"pine clearing on the forested slope",
 "new":[{"ref":"trapper","kind":"npc","desc":["trapper","old man"],"traits":"thin, grey stubble, leather apron","band":"MEDIUM"}],
 "aware":[{"who":"trapper","level":"suspicious"}],"concealed":["pc"]}
```

| Schlüssel | Validierung (Auszug) |
|---|---|
| `time` | 0–10.080 Minuten; nicht während der Charaktererstellung |
| `location` / `place` / `forced_by` | bekannter Ort oder neuer Orts-Eintrag; `location` nicht im Kampf; Szenenwechsel leert die Anwesenden; die eigene Stadt noch einmal genannt ist keine Reise, nur ihr `place` zählt (Testrun 4); Alaric bewegt sich nur mit Reise-/Bewegungsabsicht in der Nachricht oder `forced_by` (anwesender NPC) |
| `new` | `npc` erhält eine Vorlage (Deskriptoren → `npc_templates.json`); `creature` braucht einen Körperbau-Anker; bekannte Figuren werden nicht verdoppelt (Name global, Deskriptor nur am aktuellen Ort); ohne `name` wird ein Ref-Wort zum Namen, das die Antwort nur großgeschrieben verwendet und das kein Deskriptor ist („hesta“ → Hesta). Ein Vollname, dessen erster Teil der bekannte Name einer anwesenden Person ist, findet sie und wird ihr Name („Hesta Gault“); ein Namensteil findet eine Person mit mehrteiligem Namen. |
| `enter` / `leave` / `position` / `aware` / `concealed` | nur bekannte Personen (sonst Hinweis auf `new`); eine bekannte, abwesende Person, die der Report platziert, kommt zurück in die Szene; Tote kommen nicht zurück; Kämpfer-Positionen gehören der Engine; ein NPC, der Alaric bemerkt hat, wird nur durch erklärte Heimlichkeit wieder `unaware`; `enter` für eine im selben Report per `new` eingeführte Figur ist kein Fehler; `position`/`aware` für jemanden, der im selben Report geht, wird still übergangen; **nach einem `place`-Wechsel bleibt nur, wen der Report am neuen Ort platziert** (`new`, `enter`, `position`, `aware`, Angriff; Testrun 3), ein genauerer Name für denselben Ort ist kein Wechsel; **ein Ref, den die Antwort nur als großgeschriebenen Namen schreibt, wird zu dieser Person** (`named in the story: Fennick`, auch in `memory`/`learn`; Testrun 4) |
| `facts` | funktionale Prädikate ersetzen den alten Wert (Historie bleibt); Runtime V3: der NPC-Record nutzt `occupation`, `appearance`, `voice`, `agenda` (`none` beendet sie), dazu `pc guild_rank` (Novice … Legend, nie über dem Mindest-Power-Rank) und `weather` am Ort, alle funktional; Synonyme wie `role`, `looks`, `goal` werden normalisiert; harte Fakten nur mit `because`; keine Wiederbelebung; Geheimnisse kennt das Subjekt selbst; `status` setzt den Entity-Status einer Person oder Kreatur nur auf `alive`/`dead` (andere Werte bleiben Fakten), Alarics Leben gehört der Engine |
| `learn` / `believe` | Lernen widerspricht der Wahrheit nie; neuer Fakt nur durch `witnessed` eines Anwesenden; Gehörtes ohne Fakt wird ein Claim (Wahrheit `unknown`/`false`); Geheimnisse nur durch `told`/`witnessed`; falsche Ideen als `believe`; wem Alaric etwas erzählt (`told`, `from: pc`), der ist bei ihm und kommt in die Szene; beim Namen zählt „no family name“ nicht mit |
| `attitude` | ±50 pro Änderung, gesamt −100..100, mit Grund; mehrere Änderungen in einem Report addieren sich; `delta: 0` erzeugt kein Event (keine Drift, Runtime V3) |
| `memory` | `imp` 1–10, Standard 5; **bedeutsam** (NPC-Karte „last meaningful“) ab 6 (`MEANINGFUL_IMPORTANCE` in `knowledge.js`); Zeugen = Beteiligte (`who`) + genannte `witnesses` + bei `public` alle Anwesenden, die nicht `unaware` sind; wer Alaric dabei sah, hängt von der Tarnung ab; sein Name wird zu `{pc}` |
| `items` / `coin` / `recover` | in der Antwort auf einen Erstellungszug abgelehnt (System-only, ebenso `time`, `location`, `place`, `quests`); Item-Namen auch im Plural auf die Content-ID aufgelöst; Besitz geprüft; Abgabe durch Alaric nur mit Geben-/Zahlabsicht (auch aus einer Nachricht, deren Antwort keinen Report hatte) oder `taken_by` (anwesender NPC); Kupfer ganzzahlig und nie negativ; geführt wird nur Alarics Beutel (eine Zahlung auf NPC-Seite wird mit der konkreten Korrektur abgelehnt); Geld ist nie ein Item (copper/silver/gold/coins → „report it once in coin“); unbekannte Items behalten ihren Namen ohne Klammerzusatz; Erholung nie im Kampf, nie über Maximum |
| `quests` / `threads` | Statusübergänge; `active` nur mit Annahme durch den Spieler (nimmt die Nachricht Quests beim Namen, nur diese; eine beim Namen genommene Quest auch später, siehe `inputs`); eine neue Quest braucht `level` (versteckte XP-Basis, nie in der Erzählung) und `type`, sonst wird sie nicht angelegt und die Korrektur fordert den vollständigen Eintrag an; optional `rank` (Quest Rank eines Gilden-Auftrags): das Level muss im Band des Rangs liegen (Novice = Power Rank F = 1–14 … Legend = S = 90+, aus `rules.json` `ranks.bands`), sonst Ablehnung mit Korrektur; Level, Typ und Rang sind ab dem Angebot gesperrt; Quest-XP einmalig beim Abschluss |
| `combat` / `intent` | `combat` als Objekt, Name oder Liste (auch `by` als Liste): jede NPC-Festlegung auf einen Angriff auf Alaric legt den Kampf noch mit dieser Antwort fest (Profile, Initiative, Reihenfolge; Runde 0) oder fügt die NPC einem laufenden Kampf hinzu; die Züge laufen mit der nächsten Spielernachricht; nur Festgelegte kämpfen (keine automatische Teilnahme per Haltung/Spezies); ein anderes Ziel wird abgelehnt (NPC gegen NPC wird erzählt); leere Einträge und Kämpfer, die erneut gemeldet werden, sind kein Fehler; `intent` `hold`/`parley`/`take_cover` verfällt, sobald die NPC angegriffen wird |
| `check` | nur mit dem CHECK DIE des Zuges; die Engine rechnet nach und behält ihr Ergebnis |
| engine-owned | `hp`, `mp`, `sta`, `xp`, `level`, `stats`, `skills`, `damage`, `roll(s)`, `init`, `atk`, `def`, `mdef`, `rank`, `defeat_xp` als Report-Schlüssel: immer abgelehnt (`level` und `rank` **in** einem Quest-Eintrag sind Quest-Felder, siehe oben) |

## Content-Dateien

| Datei | Inhalt | Quelle |
|---|---|---|
| `rules.json` | Zahlkonstanten der Regeln mit `src`; Combat V3: kein `hit`, `crit` nur Hinterhalt ×1,5, `cover.partial_damage_reduction_pct` 25, `derived.init.agi_factor` 1,5 | Core v1.21 (Test: jede Konstante steht wörtlich im Core-Satz), angepasst durch `tools/v3_combat.mjs` |
| `rules_text.json` | Core #0–#29, System #0–#14, Content #6/#10 **wörtlich** | Paket v1.24 |
| `classes.json` | 5 Basisklassen, 35 Skills (strukturiert plus `source_text` wörtlich), Affinität; Combat V3: kein `hit_mod`, `ignores_partial_cover`, `incoming_damage_reduction`, Ranger-Skalierung nur AGI | Content v1.13 #0–#5, `tools/v3_combat.mjs` |
| `monsters.json` | 15 F1-Anker, Skalierung, Stufenwahl, Elite/Boss (Combat V3: ohne Hit) | Content #7/#8 |
| `gear.json` | Items, Starter-Kits, Referenzbereiche, Startbesitz; `item_effects` (seit c.6.6.18): Standardprofile offensiver Verbrauchsgüter (skill-förmig, `item: true`, `match`, Fläche `burst`); `instances` (seit c.6.6.19): Qualitätsstufen, Ausrüstungsarten, Preisrichtwerte | Content #9/#11, First Message; Hotfix c.6.6.18; Patch 7.1 |
| `lore.json` | struktureller Welt-Index, den der Code braucht (14 Orte, 9 Fraktionen/Realms: ID, Name, Art, Realm); 20 Lore-Texte als Rückfall, wenn an der Erzähler-Karte kein Lorebook verknüpft ist (19 wörtlich aus Lore v0.8, dazu „Guild contracts“ seit 3.1.5) | Lore v0.8, First Message, Lorebook v0.12 |
| `../lorebook/Avereth_World_Lore_v0.15.json` | beschreibende Welt-Lore als SillyTavern-Lorebook (75 Einträge, Character Lore; seit v0.14 fünf Großmächte, drei Startstädte, Dungeon-Kanon; v0.15: Reichsbräuche, Teilkulturen, Artkarten, zwei frühe Legenden); kein Engine-Content, die Engine liest es nicht, sondern liefert nur die Lore-Bridge ([LOREBOOK.md](LOREBOOK.md)) | ChatGPT-Vorschlag v0.10b, geprüft und korrigiert |
| `npc_templates.json` | **PROPOSED**: menschliche NPC-Vorlagen | neu (Testrun-Lücke) |
| `narrator.json` + `narrator/Avereth_Narrator_Contract_v3.txt` | Erzählervertrag (3.3), Report-Format, kurze situative Regeln (`situational_rules`: Schleichen, Beute, Handel) | CD v2.3 + ENGINE AUTHORITY + NPC CONTINUITY |
| `campaign_start.json` | PC-Start, Startorte, Creation-Labels, Anfangsfakten | First Message v0.4, System #12 |
