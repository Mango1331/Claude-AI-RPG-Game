#!/usr/bin/env bash
# Forschung H – reproduzierbare Codebelege am abgenommenen Produktstand .276.
# Liest ausschließlich Git-Objekte (git grep / git show) des festen Commits; kein Checkout, keine Änderung.
# Aufruf aus dem Repository-Wurzelverzeichnis:  bash recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege.sh
set -u
C=${1:-d2a4ba580d5c4f5113994746bf5f48b801e61443}
E=avereth-engine
git cat-file -e "$C^{commit}" 2>/dev/null || { echo "Commit $C fehlt lokal: git fetch origin experiment/211-openrouter-helper-single-runner"; exit 2; }
n() { git grep -c -E "$1" "$C" -- "${@:2}" 2>/dev/null | awk -F: '{s+=$NF} END {print s+0}'; }
g() { git grep -n -E "$1" "$C" -- "${@:2}" 2>/dev/null | sed "s|^$C:||" | head -${MAX:-3}; }
b() { printf '\n### %s\n' "$1"; }
echo "# Codebelege Forschung H"
echo "Produktcommit: $C · Version: $(git show "$C:$E/package.json" | grep -m1 '"version"' | tr -d ' ,')"
echo "Ausgeführt: $(date -u +%Y-%m-%dT%H:%MZ)"

b "C01 Startklassen neuer Kampagnen Warrior/Mage/Rogue (#71 ersetzt durch Patch 9A)"; g "a new campaign: Warrior, Mage, Rogue" $E/src
b "C02 Altklassen Guardian/Duelist/Ranger weiter im Content (Ruleset 1, T3-Fläche)"; MAX=5 g '"name": "(Guardian|Duelist|Ranger)"' $E/content/classes.json
b "C03 Ruleset-Weichen im Engine-Code (Anzahl rulesetOf-Aufrufe; < 2 = Altpfad)"; echo "rulesetOf(: $(n 'rulesetOf\(' $E/src) · davon '< 2': $(n 'rulesetOf\([^)]*\) *< *2' $E/src)"
b "C04 Patch-5-Reisewurf roadLine nur noch für ältere Kampagnen (W6 ersetzt, T3)"; g "older campaigns keep Patch 5's own roll" $E/src
b "C05 Neue Delivery-/Escort-Angebote ausgesetzt (Q7 ruhend)"; g "new delivery generation is suspended" $E/src
b "C06 Systembefehle #journal/#map/#npc/#log vorhanden (K11/Q5 teilweise)"; MAX=4 g "\['#(journal|map|npc <name>|log \[n\])'" $E/src/commands.js
b "C07 Kein #wait-, #npc pin- oder Fast-Travel-Befehl (Q3/E4 offen)"; echo "case 'wait': $(n "case 'wait'" $E/src) · 'pin': $(n "case 'pin'|npc pin" $E/src) · fast.travel: $(n 'fast.?travel' $E/src)"
b "C08 Rast als Systembefehl mit 'until dawn/morning' (Q3 teilweise)"; g "#rest until dawn" $E/src/commands.js
b "C09 Summons nur als Kommentar (K6 offen)"; g "summons" $E/src/combat.js
b "C10 Monsteranker ohne Resistenz/Immunität/Phase (K4 offen)"; echo "Treffer resist|immun|phase|weakness in monsters.json: $(n 'resist|immun|phase|weakness' $E/content/monsters.json) (nur Fließtext fauna_text, kein Feld)"; echo "Felder je Anker: $(git show "$C:$E/content/monsters.json" | grep -o '"[a-z_]*":' | sort -u | grep -c .) verschiedene Schlüssel, darunter kein resist/immune/phase"
b "C11 Flucht/Verfolgung im Kampf vorhanden (Q4 Mechanik)"; MAX=4 g "^function (escapeRoll|pcFlee|chase)\(" $E/src/combat.js
b "C12 Haupt-/Nebenaktion je Zug (K1 umgesetzt .208)"; g "^export function combatSlot" $E/src/combat.js
b "C13 Cull-Credit mit q.dungeon (K03 umgesetzt)"; g "a cull booked for a Dungeon" $E/src/v4/guild.js
b "C14 Gerüchte nur als Thread-/Ortswissen, keine Weitergabe zwischen NPCs (W9 teilweise)"; MAX=2 g "d.kind === 'rumor'|how === 'rumor'" $E/src
b "C15 Story-Sifting/Fraktionsuhren ohne Code (W8/W10 offen)"; echo "sifting: $(n 'sifting|story.?sift' $E/src) · faction clock: $(n 'faction.?clock|clock.*faction' $E/src)"
b "C16 Vorschlag 'So übernehmen/Bearbeiten' (Zielbild 08) ohne Code"; echo "übernehmen: $(n 'übernehmen|Übernehmen' $E/src)"
b "C17 Weltabgleich-Status (Zielbild 08) vorhanden"; g "Weltabgleich läuft" $E/src/action_status.js
b "C18 PULSE-Module und Paket-A-Eskalation (W5/W7 umgesetzt)"; echo "src/v4/pulse.js: $(git cat-file -e "$C:$E/src/v4/pulse.js" && echo vorhanden)"
b "C19 Party, Kapitulation, Bossloot, Dungeonkarte, Zugkarte (spätere Besitzstände)"; for f in src/party.js src/v4/surrender.js src/v4/special_rewards.js src/ui/model/dungeon_map.js src/ui/view/turncard.js src/v4/native_actions.js; do echo "$f: $(git cat-file -e "$C:$E/$f" 2>/dev/null && echo vorhanden || echo fehlt)"; done
b "C20 Traglast/Hunger/Durst/Haltbarkeit ohne Mechanik (Kanon §10)"; echo "hunger|thirst|encumbr|carry weight|item durability: $(n 'hunger|thirst|encumbr|carry weight|item durability' $E/src)"
b "C21 Skill auf Hindernis/Gefahr am Ort (Patch 6 ability_world, K5 teilweise)"; MAX=2 g "kind === 'ability_world'\\) return worldUse|^function worldUse" $E/src/engine.js
b "C22 PULSE außerhalb von Dungeons additiv mit Kappe seit .269 (Kanon §8 nennt Paket-A-Formel)"; g "export const PULSE_VERSION" $E/src/v4/pulse.js; echo "rules.pulse.additive: $(git show "$C:$E/content/rules.json" | python3 -c 'import json,sys;a=json.load(sys.stdin)["pulse"]["additive"];print({k:a[k] for k in ("base","env","phase","step","count_cap","cap")})')"
