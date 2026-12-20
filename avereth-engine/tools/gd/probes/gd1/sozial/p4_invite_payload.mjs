// Probe 4: what does an NPC "know" when deciding to join? Capture the one invitation call (User22 fixture, Dole).
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E = '/home/user/Claude-AI-RPG-Game/avereth-engine';
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { foldChat } = await import(E + '/src/host.js');
const { partyControl } = await import(E + '/src/v4/party_actions.js');
const content = await loadProductContent();
const u22 = gunzipSync(fs.readFileSync(E + '/tests/v4/fixtures/user22_277.jsonl.gz')).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
let s = null;
for (let i = 10; i < 40; i++) { const st = foldChat(u22, i).state; if (st.scene.present.includes('npc.dole') && !st.party?.members?.['npc.dole']) { s = st; console.log('state at msg', i, 'turn', st.turn); break; } }
let captured = null;
const ask = async (messages) => { captured = messages; const { invitation, who } = JSON.parse(messages.at(-1).content); return { content: JSON.stringify({ invitation, who, decision: 'decline' }), call: null }; };
const r = await partyControl(s, content, { act: 'invite', ref: 'npc.dole', source: 'Come with me, Dole.', revision: 'r1' }, ask);
console.log('SYSTEM:', captured[0].content);
console.log('USER PAYLOAD:', JSON.stringify(JSON.parse(captured[1].content), null, 1));
console.log('PC level', s.entities.pc.sheet.level, '· Dole level', s.entities['npc.dole']?.sheet?.level, '· PC guild rank facts', Object.values(s.facts).filter((f) => f.p === 'guild_rank' && !f.until).map((f) => f.s + ':' + f.o));
console.log('result panel:', r.command.panels[0]);
// second identical invitation after a decline: is it blocked?
const after = structuredClone(s); for (const e of r.events) (await import(E + '/src/state.js')).applyEvent(after, e);
const r2 = await partyControl(after, content, { act: 'invite', ref: 'npc.dole', source: 'Come with me, Dole. Please.', revision: 'r2' }, ask);
console.log('re-invite:', r2.command.panels[0]);
