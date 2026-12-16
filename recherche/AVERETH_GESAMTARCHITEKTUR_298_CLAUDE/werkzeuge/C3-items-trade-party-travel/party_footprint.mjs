import { analyse } from './fnmap.mjs';
const re = /party|companion|member|invit|share|claim|vest|helper|follow|tactic/i;
for (const file of ['src/v4/world.js','src/v4/commands.js','src/v4/runtime.js','src/v4/turn.js','src/context.js','src/combat.js','src/engine.js','src/v4/travel_options.js','src/v4/living.js','src/v4/pulse.js','src/v4/catalog.js']) {
  const a = analyse(file);
  const top = a.fns.filter(f => re.test(f.name));
  const outer = top.filter(f => !top.some(g => g !== f && g.start <= f.start && g.end >= f.end && (g.end-g.start) > (f.end-f.start)));
  const total = outer.reduce((n, f) => n + f.end - f.start + 1, 0);
  const refs = a.src.split('\n').filter(l => /s\.party\b|\.party\?\.|party\.members|partyDecision|membersOf|following\(/.test(l)).length;
  console.log(`${file}: ${outer.length} Partyfunktionen/${total} Z.; Zeilen mit Partyzustandszugriff: ${refs}; ` + outer.map(f => `${f.name}(${f.end-f.start+1})`).join(', ').slice(0, 600));
}
for (const f of ['src/party.js','src/v4/party_actions.js','src/party_rewards.js','src/party_line.js','src/ui_party.js','src/v4/fight_help.js','src/v4/surrender.js','src/v4/group_combat.js','src/combat_roles.js']) {
  const a = analyse(f); console.log(`${f}: ${a.lines} Z., ${a.regexes.length} Regex, ${a.tagged}/${a.comments} Kommentare mit Herkunftsmarke`);
}
