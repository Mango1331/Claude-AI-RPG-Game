```text
# Codebelege Forschung H
Produktcommit: d2a4ba580d5c4f5113994746bf5f48b801e61443 · Version: "version":"4.3.0-c.6.6.276"
Ausgeführt: 2026-11-30T14:09Z

### C01 Startklassen neuer Kampagnen Warrior/Mage/Rogue (#71 ersetzt durch Patch 9A)
avereth-engine/src/commands.js:96:        // Patch 9A: the starting classes of this campaign's ruleset (a new campaign: Warrior, Mage, Rogue)
avereth-engine/src/creation.js:12:    // Patch 9A: only a starting class of this campaign's ruleset (a new campaign: Warrior, Mage, Rogue); the classes

### C02 Altklassen Guardian/Duelist/Ranger weiter im Content (Ruleset 1, T3-Fläche)
avereth-engine/content/classes.json:45:      "name": "Guardian",
avereth-engine/content/classes.json:64:      "name": "Duelist",
avereth-engine/content/classes.json:83:      "name": "Ranger",

### C03 Ruleset-Weichen im Engine-Code (Anzahl rulesetOf-Aufrufe; < 2 = Altpfad)
rulesetOf(: 181 · davon '< 2': 41

### C04 Patch-5-Reisewurf roadLine nur noch für ältere Kampagnen (W6 ersetzt, T3)
avereth-engine/src/v4/commands.js:345: * window (decided after all handlers, never per leg); older campaigns keep Patch 5's own roll (roadLine).

### C05 Neue Delivery-/Escort-Angebote ausgesetzt (Q7 ruhend)
avereth-engine/src/v4/guild.js:736:        if (profile.noDelivery) return 'new delivery generation is suspended; retain published contracts only';

### C06 Systembefehle #journal/#map/#npc/#log vorhanden (K11/Q5 teilweise)
avereth-engine/src/commands.js:38:    ['#assign <STAT> <n>', 'spend free Stat Points (state-changing)'], ['#pay <card id>', 'pay exactly that payment card (alone in the message)'], ['#npc <name>', 'what Alaric knows about someone'],
avereth-engine/src/commands.js:39:    ['#log [n]', "Alaric's recent memories"], ['#journal', 'goals, places known by report, open and settled threads'], ['#map', 'the rooms and ways of the dungeon you are in, as far as you know them'], ['#audit', 'rolls, rejected reports and corrections of the last turn'], ['#help', 'this list'],

### C07 Kein #wait-, #npc pin- oder Fast-Travel-Befehl (Q3/E4 offen)
case 'wait': 0 · 'pin': 0 · fast.travel: 0

### C08 Rast als Systembefehl mit 'until dawn/morning' (Q3 teilweise)
avereth-engine/src/commands.js:37:    ['#use <inventory id>', 'a healing item or food, outside a fight'], ['#rest <minutes>', 'choose a duration, e.g. #rest 30 or #rest 2h, or #rest until dawn / #rest until morning'],

### C09 Summons nur als Kommentar (K6 offen)
avereth-engine/src/combat.js:75:/** Opponents are on different sides of the hostile line (future allies/summons stay on Alaric's side). */

### C10 Monsteranker ohne Resistenz/Immunität/Phase (K4 offen)
Treffer resist|immun|phase|weakness in monsters.json: 1 (nur Fließtext fauna_text, kein Feld)
Felder je Anker: 112 verschiedene Schlüssel, darunter kein resist/immune/phase

### C11 Flucht/Verfolgung im Kampf vorhanden (Q4 Mechanik)
avereth-engine/src/combat.js:1348:function escapeRoll(ctx, runner, from) {
avereth-engine/src/combat.js:1370:function pcFlee(ctx) {
avereth-engine/src/combat.js:1398:function chase(ctx, id) {

### C12 Haupt-/Nebenaktion je Zug (K1 umgesetzt .208)
avereth-engine/src/combat.js:1422:export function combatSlot(act, content, state) {

### C13 Cull-Credit mit q.dungeon (K03 umgesetzt)
avereth-engine/src/v4/guild.js:280:    // Patch 8.3: a cull booked for a Dungeon (Patch 8.1: q.dungeon, q.floor) counts in it, on its level where it names

### C14 Gerüchte nur als Thread-/Ortswissen, keine Weitergabe zwischen NPCs (W9 teilweise)
avereth-engine/src/delta.js:610:        const stance = how === 'inferred' || how === 'rumor' ? 'suspects' : 'knows';
avereth-engine/src/v4/dungeon.js:112:    if (d.how === 'rumor') return { next: { ...c, heard: [...c.heard, { theme: d.theme || null, rank: d.rank || null, level: d.level ?? null, control: d.control || null, turn }].slice(-6) }, conflicts: [] };

### C15 Story-Sifting/Fraktionsuhren ohne Code (W8/W10 offen)
sifting: 0 · faction clock: 0

### C16 Vorschlag 'So übernehmen/Bearbeiten' (Zielbild 08) ohne Code
übernehmen: 0

### C17 Weltabgleich-Status (Zielbild 08) vorhanden
avereth-engine/src/action_status.js:5:    if(worldRunning)return {text:'Weltabgleich läuft; Text bleibt als Entwurf erhalten',blocked:true,retry:false};

### C18 PULSE-Module und Paket-A-Eskalation (W5/W7 umgesetzt)
src/v4/pulse.js: vorhanden

### C19 Party, Kapitulation, Bossloot, Dungeonkarte, Zugkarte (spätere Besitzstände)
src/party.js: vorhanden
src/v4/surrender.js: vorhanden
src/v4/special_rewards.js: vorhanden
src/ui/model/dungeon_map.js: vorhanden
src/ui/view/turncard.js: vorhanden
src/v4/native_actions.js: vorhanden

### C20 Traglast/Hunger/Durst/Haltbarkeit ohne Mechanik (Kanon §10)
hunger|thirst|encumbr|carry weight|item durability: 0

### C21 Skill auf Hindernis/Gefahr am Ort (Patch 6 ability_world, K5 teilweise)
avereth-engine/src/engine.js:232:    if (pcAction?.kind === 'ability_world') return worldUse(s, content, pcAction, dice, emit);
avereth-engine/src/engine.js:288:function worldUse(s, content, act, dice, emit) {

### C22 PULSE außerhalb von Dungeons additiv mit Kappe seit .269 (Kanon §8 nennt Paket-A-Formel)
avereth-engine/src/v4/pulse.js:32:export const PULSE_VERSION = 2; // 2 (.269): additive chance with region counts (rules.pulse.additive); 1: one shared multiplied streak
rules.pulse.additive: {'base': 3, 'env': {'inside': 0, 'street': 2, 'travel': 7, 'wild': 12}, 'phase': {'evening': 2, 'night': 5}, 'step': 1, 'count_cap': 10, 'cap': 40}
```
