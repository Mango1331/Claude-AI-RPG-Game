// F4 (trade-consent): the complete party_decision request for an ambusher invited from his card, and the card itself.
import { load, scenarios, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName); const T = makeTurns(E); const SC = scenarios();
const handles = await import(`${root(rootName)}/src/v4/scene_handles.js`);
const chat = structuredClone(SC.s09_party.chat.slice(0, 37)), WHO = 'npc.npcambush_leader';
let s = T.state(chat);
if (rootName !== 'p270') {
  const { peopleModel } = await import(`${root(rootName)}/src/ui/model/people.js`);
  for (const p of peopleModel(s, E.content)) console.log('card', p.label, 'hostile', p.hostile, 'actions', JSON.stringify(p.actions));
}
console.log('encounter', !!s.encounter, 'pending_combat', JSON.stringify(s.pending_combat || []));
let req;
const r = await T.system(chat, `#party invite ${WHO}`, async (q) => { req = q; const u = JSON.parse(q.messages.find((x) => x.role === 'user').content); return JSON.stringify({ invitation: u.invitation, who: u.who, decision: 'accept' }); });
console.log('purpose', req.purpose);
for (const m of req.messages) console.log(`--- ${m.role} (${m.content.length} chars)`), console.log(m.role === 'system' ? m.content.slice(0, 1500) : m.content);
s = T.state(chat);
console.log('->', r.action, (T.record(chat)?.command?.panels || []).join(' ').replace(/\n/g, ' ⏎ '), '| member', JSON.stringify(s.party.members[WHO]?.mode), '| side now', handles.sideOf(s, WHO), '| threats now', JSON.stringify(s.scene.threats || []));
