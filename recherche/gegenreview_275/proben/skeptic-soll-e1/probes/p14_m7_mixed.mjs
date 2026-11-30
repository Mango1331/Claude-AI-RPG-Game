// Masterplan §5.7 M7 / UI-R1: in the mixed mode the planner cannot change destination, gate, entry or stealth of a
// travel choice. Own attempts through prepareGenerationAsync (scripted planner answers), from the town with the Dungeon known.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, content, FX, typed, outcomeOf, rec, CATA, HALL, ENGINE } from './lib.mjs';
const TO = await import(pathToFileURL(path.join(ENGINE, 'src/v4/travel_options.js')).href);
let n0 = null;
for (let n = 1; n < FX.chat.length; n++) { if (FX.chat[n].is_user) continue; const s = foldChat(FX.chat.slice(0, n + 1)).state; if (TO.travelSituation(s).kind === 'town' && TO.travelById(s, content, CATA)?.gate && !s.encounter) { n0 = n; break; } }
const base = () => structuredClone(FX.chat.slice(0, n0 + 1));
const s0 = foldChat(base()).state;
const gate = TO.travelById(s0, content, CATA);
console.log(`state user20#${n0} at ${s0.scene.at}; option "${gate.label}" gate=${gate.gate}`);
const sel = (extra = {}) => ({ id: 'sel', kind: 'go', move: 'go', to: CATA, gate: true, label: gate.label, ...extra });
const attempts = {
    '1 planner words the bound step as entering ("I enter ...")': [sel(), { commands: [{ seq: 1, type: 'go', to: CATA, quote: 'I enter the Old Crown Catacombs' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }],
    '2 planner adds its own manner (stealth) and within to the bound step': [sel(), { commands: [{ seq: 1, type: 'go', to: CATA, quote: 'I sneak there', manner: { kind: 'stealth', scope: 'action' }, within: null }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }],
    '3 planner binds another destination': [sel(), { commands: [{ seq: 1, type: 'go', to: HALL, quote: 'I go to the hall' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }],
    '4 planner binds the same place by words ({new})': [sel(), { commands: [{ seq: 1, type: 'go', to: { new: 'Old Crown Catacombs' }, quote: 'I go into the catacombs' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }],
    '5 planner drops the travel, keeps another act': [sel(), { commands: [{ seq: 1, type: 'activity', kind: 'wait', what: 'a moment', minutes: 5, until: null, quote: 'I wait a moment' }], hud_binding: { id: 'sel', decision: 'use', seqs: [] } }],
    '6 player chose stealth; planner binds without it': [sel({ stealth: true }), { commands: [{ seq: 1, type: 'go', to: CATA, quote: 'I walk there openly' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }],
    '7 planner adds a second leg INTO the Dungeon after the bound gate step': [sel(), { commands: [{ seq: 1, type: 'go', to: CATA }, { seq: 2, type: 'go', to: { new: 'the way into the Old Crown Catacombs' }, quote: 'and go inside', needs: 1 }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }],
};
for (const [name, [selection, plan]] of Object.entries(attempts)) {
    const chat = base(); const calls = [];
    const r = await typed(chat, selection, { text: 'I go into the catacombs and straight inside.', mode: 'hud_free', answers: [{ purpose: 'plan', content: JSON.stringify(plan) }], calls });
    const record = rec(chat.at(-1)); const o = outcomeOf(chat, chat.length - 1);
    if (!o) { console.log(`${name}\n   REFUSED: ${JSON.stringify(record?.action_error || r?.notice)} events=${record?.events?.length || 0}`); continue; }
    console.log(`${name}\n   gos=${JSON.stringify(o.auth.gos.map((g) => ({ to: g.to, gate: g.enter?.gate, way_in: g.way_in || false, manner: g.manner || null, section: !!g.section })))} resolutions=${JSON.stringify(o.resolutions.map((x) => [x.seq, x.type, x.status, x.reason || '']))}`);
}
