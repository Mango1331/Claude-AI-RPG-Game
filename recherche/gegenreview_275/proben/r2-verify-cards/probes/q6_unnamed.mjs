// Q6: the labels of a person he has no name for, through the invitation and the Party pane. Usage: node q6_unnamed.mjs <root>
import { load, scenarios, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
import { El, installDom } from './dom.mjs';
installDom();
const rootName = process.argv[2] || 'p275';
const E = await load(rootName); const T = makeTurns(E); const SC = scenarios();
const pa = await import(`${root(rootName)}/src/v4/party_actions.js`);
const party = await import(`${root(rootName)}/src/party.js`);
const { installPartyPanel } = await import(`${root(rootName)}/src/ui_party.js`);
const sys = (chat) => (T.record(chat)?.command?.panels || []).join(' / ').replace(/\n/g, ' ⏎ ');
const accept = async (req) => { const u = JSON.parse(req.messages.find((x) => x.role === 'user').content); return JSON.stringify({ invitation: u.invitation, who: u.who, decision: 'accept' }); };
const WHO = 'npc.npcguild_counter_woman';
const chat = structuredClone(SC.s09_party.chat.slice(0, 14));
let s = T.state(chat);
console.log('person:', JSON.stringify({ name: s.entities[WHO].name, descriptors: s.entities[WHO].descriptors }));
console.log('invite labels:', pa.partyControls(s, rootName === 'p270' ? undefined : E.content).filter((a) => a.act === 'invite').map((a) => a.label));
let seen = null;
await T.system(chat, `#party invite ${WHO}`, async (req) => { seen = JSON.parse(req.messages.find((x) => x.role === 'user').content); return accept(req); });
console.log('decision request names the person as:', JSON.stringify(seen.name));
console.log('system line:', sys(chat));
chat.push({ mes: sys(chat), is_user: false, is_system: true, extra: {} });
s = T.state(chat);
console.log('partyView:', party.partyView(s, E.content, false, WHO).slice(0, 2));
console.log('controls:', pa.partyControls(s, rootName === 'p270' ? undefined : E.content).map((a) => a.label));
// the pane as drawn
const box = new El('div');
const api = installPartyPanel(box, { state: () => s, content: () => E.content, revision: () => 'r1', blocked: () => '', send: () => {}, tell: () => {} });
api.open();
const summaries = [...box.all()].filter((n) => n.tagName === 'SUMMARY').map((n) => n.textContent);
console.log('pane summaries:', summaries);
for (const cmd of [`#party wait ${WHO}`, `#party follow ${WHO}`, `#party remove ${WHO}`]) {
    await T.system(chat, cmd);
    console.log(cmd.replace(WHO, '<id>'), '->', sys(chat));
    chat.push({ mes: sys(chat), is_user: false, is_system: true, extra: {} });
}
