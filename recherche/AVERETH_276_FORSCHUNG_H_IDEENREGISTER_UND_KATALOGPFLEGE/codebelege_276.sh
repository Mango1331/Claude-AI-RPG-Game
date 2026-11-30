#!/usr/bin/env bash
# Forschung H – Codebelege für die Statuseinstufung historischer Ideen (nur lesend).
# Aufruf: bash codebelege_276.sh <pfad-zu-avereth-engine eines Checkouts von d2a4ba58>
# Jede Zeile: Kennung | Prüfung | Treffer (Anzahl) | erste Fundstelle
set -u
E="${1:?Pfad zu avereth-engine}"
cd "$E" || exit 1
printf 'Version: %s\n' "$(grep -o '"version": *"[^"]*"' manifest.json)"
chk() { # id beschreibung regex [pfade...]
  local id="$1" what="$2" rx="$3"; shift 3
  local paths=("${@:-src}")
  local n first
  n=$(grep -rnE "$rx" "${paths[@]}" 2>/dev/null | wc -l)
  first=$(grep -rnE "$rx" "${paths[@]}" 2>/dev/null | head -1 | cut -c1-110)
  printf '%s | %s | %s | %s\n' "$id" "$what" "$n" "${first:-–}"
}
chk WELT-01 'PULSE-Fenster, additive Formel seit .269' 'PULSE_VERSION = 2|rules.pulse.additive' src/v4/pulse.js
chk WELT-01 'PULSE additive Kappe in rules.json' '"additive"' content/rules.json
chk WELT-03 'Rastunterbrechung vor Zeitbuchung (Paket C)' 'Paket C|package C|PULSE164|rest.*interrupt' src/v4
chk WELT-04 'Fraktions-/NPC-Uhren' 'faction_?clock|progress_?clock|clocks?\[' src
chk WELT-06 'Story Sifting' 'sift' src
chk WELT-05 'Orte per Bericht' "known === 'reported'" src/commands.js
chk WELT-05 'Quellenarten told/rumor/inferred' "'told', 'rumor', 'inferred'" src/delta.js
chk NPC-04 'NPC-Pins (E4); salience-Treffer = nur Retrieval-Gewichtung' "pinNpc|npc.*pin|salience" src
chk NPC-06 'NPC-Agenda als Fakt (passiv)' "'agenda'" src/knowledge.js src/context.js
chk UI-I3 'Personenkarten nur Anwesende (E10)' 'scene\?\.present' src/ui/model/people.js
chk KAMPF-01 'Haupt-/Nebenaktion (.208)' 'minor|Minor' src/combat.js
chk KAMPF-02 'Flucht/Verfolgung' 'function (pcFlee|escapeRoll|fleeing)' src/combat.js
chk KAMPF-04 'Statuseffekte Gift/Blutung/Betäubung' "poison|bleed|stun" src/combat.js src/skills.js
chk KAMPF-04 'Telegraphierte Angriffe/Bossphasen' 'telegraph|boss_?phase' src
chk KAMPF-04 'Resistenz (nur Passive phys./mag.)' 'guard\.resist' src/combat.js
chk KAMPF-05 'Summons' 'summon' src/combat.js src/skills.js src/v4/commands.js
chk KAMPF-06 'AoE-Formen' "shape: \[" src/skills.js
chk KAMPF-08 'Stealth-Manner nur bei Bewegung (S2 offen)' 'manner supports only' src/v4/planner.js
chk PROG-05 'Skill auf Hindernis/Gefahr (ability_world)' 'function worldUse' src/engine.js
chk PROG-05 'Effektarten der Skills' '^    [a-z_]+: \{ on:' src/skills.js
chk QUEST-01 'Questverben im Generator' "const VERBS" src/v4/guild.js
chk QUEST-02 'Neue Lieferungen ausgesetzt' 'new delivery generation is suspended' src/v4/guild.js
chk QUEST-07 'Dungeon-Cull-Credit q.dungeon' 'q\.dungeon' src/v4/guild.js
chk HANDEL-01 'Engine-Shop-Katalog (Fachplan Q1)' 'shopCatalog|engine_shop|ShopCatalog' src
chk HANDEL-02 'Brett lesen als typisierter Zug' "'board.read'" src/action_input.js
chk HANDEL-03 'Freie Zahlung nur #pay' "case 'pay'" src/commands.js
chk UI-02 'Weltabgleich-Status' 'Weltabgleich' src/action_status.js
chk UI-04 'Ziele im HUD (Fokus)' 'goalLines' src/hud.js
chk UI-05 '#journal' 'function journal' src/commands.js
chk UI-06 'Dungeonkarte' 'export function dungeonMapModel' src/ui/model/dungeon_map.js
chk UI-I1 'Weltkarte' 'worldMap|world_map|travelMap' src
chk UI-08 '#rest als Systemweg mit PULSE' "'rest'" src/commands.js
chk UI-I4 'Bestiarium (UI-I4)' 'bestiar' src
chk UI-I8 'Inventarsuche/-filter (UI-I8)' 'inventoryFilter|filterInventory|invFilter' src
chk UI-I7 'Audio/Musik (UI-I7)' 'Audio\(|<audio|dynamic.?audio' src index.js
chk TECH-02 'Lebenszyklus-Kompression toter Gegner' 'pruneDead|compactEntities|retireDead' src
chk TECH-03 'Legacy-/Altstand-Verweise' 'rulesetOf\([a-z]+\) ?< ?2|legacy|Legacy|older saves?|old saves?' src index.js
chk TECH-03 'Stillgelegter Interpreter-Pfad A' 'retired path A' src/v4/runtime.js
