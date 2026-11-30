// Probe 7 (E10, F9): the cards against #npc and the HUD; the invitation as a request (one party_decision call, none
// for one who already declined, none for organisation); what a card adds beyond F9's list.
import { content, SC, foldChat, rec, system, events, types, out, prepareGenerationAsync } from './lib.mjs';
import { peopleModel } from '../engine/src/ui/model/people.js';
import { runCommands } from '../engine/src/commands.js';
import { partyControls } from '../engine/src/v4/party_actions.js';
import { renderHud } from '../engine/src/hud.js';

const chat0 = SC.s07_kampf.chat.slice(0, 25), s = foldChat(chat0).state;
const cards = peopleModel(s, content);
out('cards', cards.map((c) => ({ id: c.id, label: c.label, role: c.role, band: c.band, aware: c.awareness, party: c.party, hostile: c.hostile, agr: c.agreements.length, mom: c.moments.length, act: Object.entries(c.actions).filter(([, v]) => v).map(([k]) => k) })));
for (const c of cards.filter((x) => x.kind === 'npc')) {
    const panel = runCommands(s, content, `#npc ${c.label}`).panels.join('\n');
    const inNpc = c.agreements.every((t) => panel.includes(t)) && c.moments.every((m) => panel.includes(m.text));
    out(`  #npc ${c.label}: agreements and moments of the card are in #npc`, inNpc);
}
out('HUD Present text', (String(renderHud(s, content)).match(/Present[^\n]{0,400}/) || [''])[0].replace(/<[^>]+>/g, ' ').slice(0, 400));

// the invitation: exactly one party_decision call; a decline is remembered; organisation calls nothing
const invitee = partyControls(s, content).find((a) => a.act === 'invite')?.ref;
out('\ninvitee', invitee);
async function send(chat, text, answer) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: async (q) => { calls.push(q.purpose); const ask = JSON.parse(q.messages[1].content); return JSON.stringify(answer(ask)); } });
    return { r, calls };
}
const a = structuredClone(chat0);
const before = JSON.stringify(foldChat(a).state.relations);
const r1 = await send(a, `#party invite ${invitee}`, (q) => ({ invitation: q.invitation, who: q.who, decision: 'decline' }));
out('1st invite: calls / panel / events', [r1.calls, (r1.r.panels || []).join(' | ').slice(0, 120), types(a)]);
out('  relations changed by the request', JSON.stringify(foldChat(a).state.relations) !== before);
const r2 = await send(a, `#party invite ${invitee}`, () => { throw new Error('no second call'); });
out('2nd invite (same situation): calls / panel', [r2.calls, (r2.r.panels || []).join(' | ').slice(0, 120)]);
out('  card still offers Einladen after the decline', peopleModel(foldChat(a).state, content).find((c) => c.id === invitee)?.actions.invite);
const follower = Object.keys(s.party?.members || {}).find((id) => s.party.members[id].mode === 'follow');
const b = structuredClone(chat0);
const r3 = await send(b, `#party wait ${follower}`, () => { throw new Error('no call for organisation'); });
out('#party wait: calls / panel', [r3.calls, (r3.r.panels || []).join(' | ').slice(0, 120)]);
