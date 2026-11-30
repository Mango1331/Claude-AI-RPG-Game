// Case 8 (detour and return to the way): find an archived state with scene.approaching, make a nearby detour the way
// the engine keeps one (state.js scene.moved: a nearby place, a GO without a known target), then look at the options
// and play "Zurück zum Weg" as #go, typed and planned.
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { content, FX, SC, foldChat, rec, hashGo, typed, reply, outcomeOf, evs, scripted, prepareGenerationAsync } from './lib.mjs';
import { travelOptions, travelById } from '../engine/src/v4/travel_options.js';
const chats = { user20: FX.chat, ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])) };
for (const f of ['archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz', 'archiv/batch-20261103-103117Z/originals/002-guild-mage.chat.jsonl.gz']) {
    const raw = gunzipSync(fs.readFileSync('/home/user/Claude-AI-RPG-Game/testrun_10b/' + f)).toString('utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l)); chats[f.split('/').at(-1).slice(0, 18)] = raw;
}
let found = null;
for (const [name, chat] of Object.entries(chats)) {
    for (let n = 1; n <= chat.length && !found; n++) {
        if (chat[n - 1].is_user) continue;
        let s; try { s = foldChat(chat, n).state; } catch { continue; }
        if (s?.scene?.approaching && s.mode === 'story' && !s.encounter) found = { name, n, chat: structuredClone(chat.slice(0, n)) };
    }
}
if (!found) { console.log('no archived state with scene.approaching'); process.exit(0); }
const s0 = foldChat(found.chat).state;
console.log(`state ${found.name}#${found.n - 1}: at=${s0.scene.at} approaching=${s0.scene.approaching} approaching_at=${s0.scene.approaching_at} ruleset=${s0.meta?.ruleset} place="${s0.scene.place}"`);
const under = (s) => travelOptions(s, content).options.filter((o) => o.group === 'underway').map((o) => `${o.label} (to=${o.to}${o.gate ? ', gate' : ''}; ${o.sub})`).join(' | ') || '(none)';
console.log('  Unterwegs at the stop:', under(s0));
// a nearby detour: a new place below the stop, reached by a GO to a place not known yet
const chat = structuredClone(found.chat);
chat.push({ mes: 'I step off the road to the old well below it.', is_user: true, is_system: false, extra: {} });
await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: { new: 'the old well below the road' }, quote: 'I step off the road to the old well below it' }] }) }]) });
console.log('  detour GO:', JSON.stringify((outcomeOf(chat, chat.length - 1)?.auth?.gos || []).map((g) => ({ to: g.to, newName: g.newName, mode: g.mode }))), rec(chat.at(-1)).action_error || '');
await reply(chat, 'He steps off the road and climbs down to the old well below it.', { scene: 'here', expected: { 1: { arrived: true, at: { new: { name: 'old well below the road', kind: 'site', parent: s0.scene.at } }, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'old well below the road', kind: 'site', parent: s0.scene.at } }, with: null, forced_by: null }], memory: null });
const s1 = foldChat(chat).state;
console.log(`  after the detour: at=${s1.scene.at} approaching=${s1.scene.approaching} approaching_at=${s1.scene.approaching_at} | rejected: ${evs(chat, chat.length - 1, 'delta.rejected').map((e) => e.d.rule + ':' + (e.d.why || '').slice(0, 60)).join(' ; ') || '-'}`);
console.log('  Unterwegs at the detour:', under(s1));
if (s1.scene.approaching_at && s1.scene.approaching_at !== s1.scene.at) {
    const back = s1.scene.approaching_at;
    const mech = (c) => (rec(c.at(-1))?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted', 'outcome.recorded'].includes(e.t)).map((e) => JSON.parse(JSON.stringify(e, (k, v) => (['quote', 'input', 'input_hash', 'why'].includes(k) ? undefined : v))));
    const a = structuredClone(chat); await hashGo(a, back);
    const b = structuredClone(chat); const opt = travelOptions(s1, content).options.find((o) => o.to === back);
    await typed(b, { id: 'sel', kind: 'go', move: 'go', to: back, label: opt.label });
    const c = structuredClone(chat); c.push({ mes: 'I climb back up to the road.', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(c, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: back, quote: 'I climb back up to the road' }] }) }]) });
    console.log('  "Zurück zum Weg": #go/typed/planned book the same events:', JSON.stringify(mech(a)) === JSON.stringify(mech(b)), JSON.stringify(mech(a)) === JSON.stringify(mech(c)), '| pulse', JSON.stringify(outcomeOf(a, a.length - 1).auth.pulse?.reason ?? outcomeOf(a, a.length - 1).auth.pulse), JSON.stringify(outcomeOf(b, b.length - 1).auth.pulse?.reason ?? null), JSON.stringify(outcomeOf(c, c.length - 1).auth.pulse?.reason ?? null));
    await reply(b, 'He climbs back up to the road.', { scene: 'here', expected: { 1: { arrived: true, at: back, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: back, with: null, forced_by: null }], memory: null });
    const s2 = foldChat(b).state;
    console.log(`  back on the way (typed): at=${s2.scene.at} approaching=${s2.scene.approaching} approaching_at=${s2.scene.approaching_at}`);
    console.log('  Unterwegs back on the way:', under(s2));
    await reply(c, 'He climbs back up to the road.', { scene: 'here', expected: { 1: { arrived: true, at: back, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: back, with: null, forced_by: null }], memory: null });
    const s3 = foldChat(c).state;
    console.log(`  back on the way (planned free text): approaching=${s3.scene.approaching} approaching_at=${s3.scene.approaching_at}`);
}
