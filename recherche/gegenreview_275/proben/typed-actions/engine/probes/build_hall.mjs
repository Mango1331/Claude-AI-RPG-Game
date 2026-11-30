// builds: s08_handel walked back to the Alderwatch Guild hall with the dock bear contract READY and Ossen following
import fs from 'node:fs';
import { load, scenarios, scripted } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, processReplyAny, runExtraction } = await load(root);
const { hallOf } = await import(`${root}/src/v4/domain.js`);
const { contractReady } = await import(`${root}/src/v4/guild.js`);
const SC = scenarios(root);
const chat = structuredClone(SC.s08_handel.chat.slice(0, 45));
const quote = 'Ossen and I walk back to the Alderwatch Guild hall.';
chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
const calls = [];
const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: 'loc.alderwatch.guild_hall', quote }] }) }], calls, { strict: false }) });
console.log('turn', r.action, calls, (rec(chat.at(-1)).events || []).filter((e) => e.t === 'cmd.resolved').map((e) => JSON.stringify(e.d)).join(' '));
const prose = 'The road south ran through wet meadow, an hour of easy walking. They came through the north gate and Alaric pushed open the door of the Guild hall; Ossen followed him in. The clerk looked up from her ledger.';
chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
const i = chat.length - 1;
const pr = processReplyAny(chat, i, content, {});
const ex = { scene: 'loc.alderwatch.guild_hall', expected: { 1: { arrived: true } }, deltas: [
    { seq: 1, type: 'time', during: 'travel', evidence: 'an hour of easy walking', minutes: 60 },
    { seq: 2, type: 'arrive', at: 'loc.alderwatch.guild_hall', evidence: 'Alaric pushed open the door of the Guild hall' },
    { seq: 3, type: 'enter', who: 'npc.npcguild_clerk_a', evidence: 'The clerk looked up from her ledger' },
] };
if (pr?.extract) await runExtraction(chat, i, content, scripted([{ purpose: 'extract', content: JSON.stringify(ex) }], calls, { strict: false }));
const f = foldChat(chat), s = f.state;
console.log('calls', calls, 'reply events', (rec(chat[i]).events || []).map((e) => e.t + (e.t === 'delta.rejected' ? ':' + JSON.stringify(e.d).slice(0, 160) : '')).join(','));
console.log('at', s.scene.at, 'hall', !!hallOf(s, s.scene.at), 'present', s.scene.present.join(','), 'failures', f.failures?.length, 'coin', s.entities.pc.sheet.coin_cp, 'clock', s.clock.minute % 1440);
for (const q of Object.values(s.quests).filter((x) => x.status === 'active')) console.log(q.id, JSON.stringify(contractReady(s, content, q, { c: true })), JSON.stringify(q.party_work));
console.log('party', JSON.stringify(Object.values(s.party.members).map((m) => [m.who, m.mode, m.at])), 'claims', JSON.stringify(s.party.claims), 'agreement', JSON.stringify(s.party.agreements || s.party.terms || null)?.slice(0, 400));
fs.writeFileSync('probes/hall_ready.json', JSON.stringify(chat));
