// R1 "Kampf beginnen", the model side the composer reads (availableActions): the composer shows the section iff
// !encounter && targets.length && attack actions exist (action_composer.js:330-334), open iff tactical or a mark.
// Counted over the archived story states; choosing (validateActionSelection) books nothing.
import { content, FX, SC, foldChat } from './lib.mjs';
import { availableActions, validateActionSelection } from '../engine/src/action_input.js';
const chats = { user20: FX.chat, ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])) };
const n = { states: 0, fight: 0, none: 0, folded: 0, open: 0 }; let sample = null;
for (const [name, chat] of Object.entries(chats)) for (let i = 1; i <= chat.length; i++) {
    if (chat[i - 1].is_user) continue;
    let s; try { s = foldChat(chat, i).state; } catch { continue; }
    if (!s?.entities?.pc?.sheet || s.mode === 'creation') continue;
    n.states++;
    const p = availableActions(s, content);
    if (s.encounter) { n.fight++; continue; }
    const attacks = p.actions.filter((a) => a.kind === 'attack');
    const shown = p.targets.length && attacks.length;
    if (!shown) n.none++; else if (p.tactical) n.open++; else { n.folded++; sample ||= { name, i, s, p, attacks }; }
}
console.log(JSON.stringify(n), '(none: no attackable target -> no section; folded: someone attackable, no foe; open: foes present)');
if (sample) {
    const { s, p, attacks } = sample, before = JSON.stringify(s);
    const sel = { id: 'x', kind: 'attack', skill: attacks[0].skill, target: p.targets[0].id, approach: false };
    const v = validateActionSelection(sel, s, content);
    console.log(`sample ${sample.name}#${sample.i - 1}: targets ${p.targets.map((t) => `${t.label}${t.hostile ? '(hostile)' : ''}`).join(', ')} | attack ${attacks[0].label} -> validate ok=${v.ok} ${v.reason || ''} route=${v.mapped?.route} | state unchanged by choosing: ${JSON.stringify(s) === before}`);
}
