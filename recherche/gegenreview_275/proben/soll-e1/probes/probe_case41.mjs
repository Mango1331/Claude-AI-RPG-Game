// Case 41 (party on the combined way out): a follower travels along, a waiting member stays; the click changes no party
// mode and asks nobody. Archived state: s07_kampf, a story prefix inside the Dungeon with Ossen following.
import { content, SC, foldChat, rec, typed, hashGo, reply, outcomeOf, evs, scripted, prepareGenerationAsync } from './lib.mjs';
import { travelOptions } from '../engine/src/v4/travel_options.js';
let base = null;
for (let n = SC.s07_kampf.chat.length; n > 0 && !base; n--) {
    if (SC.s07_kampf.chat[n - 1].is_user) continue;
    const s = foldChat(SC.s07_kampf.chat, n).state;
    const t = s.mode === 'story' && !s.encounter ? travelOptions(s, content) : null;
    if (t?.situation?.kind === 'inside' && t.party.follow.length && t.options.some((o) => o.group === 'out' && !o.disabled)) base = structuredClone(SC.s07_kampf.chat.slice(0, n));
}
const s0 = foldChat(base).state, t0 = travelOptions(s0, content), o = t0.options.find((x) => x.group === 'out' && !x.disabled);
console.log(`state s07_kampf#${base.length - 1}: at=${s0.scene.at} follow=${t0.party.follow.map((f) => f.label)} wait=${t0.party.wait.map((f) => f.label)} | option: ${o.label} party=${JSON.stringify(o.party)}`);
const modes = (c) => JSON.stringify(Object.values(foldChat(c).state.party?.members || {}).map((m) => [m.who, m.mode]));
const mech = (c) => (rec(c.at(-1))?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted', 'outcome.recorded'].includes(e.t)).map((e) => JSON.parse(JSON.stringify(e, (k, v) => (['quote', 'input', 'input_hash', 'why'].includes(k) ? undefined : v))));
const withOf = (c) => JSON.stringify(outcomeOf(c, c.length - 1)?.auth?.gos?.map((g) => g.with || null));
async function ways(chat0) {
    const a = structuredClone(chat0); const ca = []; await hashGo(a, o.to, { calls: ca });
    const b = structuredClone(chat0); const cb = []; await typed(b, { id: 'sel', kind: 'go', move: 'go', to: o.to, label: o.label }, { calls: cb });
    const c = structuredClone(chat0); const cc = []; c.push({ mes: 'We leave the catacombs and walk back to town.', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(c, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: o.to, quote: 'We leave the catacombs and walk back to town' }] }) }], cc) });
    return { a, b, c, calls: [ca, cb, cc] };
}
{
    const w = await ways(base);
    console.log(`  follower: three ways book the same events: ${JSON.stringify(mech(w.a)) === JSON.stringify(mech(w.b)) && JSON.stringify(mech(w.a)) === JSON.stringify(mech(w.c))} | with: ${withOf(w.a)} ${withOf(w.b)} ${withOf(w.c)} | pulse ${outcomeOf(w.b, w.b.length - 1).auth.pulse?.reason} | calls ${JSON.stringify(w.calls)} | modes before ${modes(base)} after the choice ${modes(w.b)}`);
    await reply(w.b, 'They climb out of the catacombs together and walk the road back to Alderwatch.', { scene: 'here', expected: { 1: { arrived: true, at: o.to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: o.to, with: null, forced_by: null }], memory: null });
    const z = foldChat(w.b).state;
    console.log(`  Z: at ${z.scene.at}; present ${JSON.stringify(z.scene.present)}; modes ${modes(w.b)}`);
}
// a waiting member: the system command "#party wait" (no model call), then the same way out
{
    const chat = structuredClone(base); const calls = [];
    const who = t0.party.follow[0].id;
    chat.push({ mes: `#party wait ${who}`, is_user: true, is_system: false, extra: {} });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    const s1 = foldChat(chat).state, t1 = travelOptions(s1, content);
    console.log(`  after "#party wait": action=${r?.action} calls=${JSON.stringify(calls)} follow=${t1.party.follow.map((f) => f.label)} wait=${t1.party.wait.map((f) => `${f.label}@${f.at}`)} modes ${modes(chat)}`);
    if (t1.party.wait.length) {
        const b = structuredClone(chat); const cb = []; await typed(b, { id: 'sel', kind: 'go', move: 'go', to: o.to, label: o.label }, { calls: cb });
        console.log(`  waiting member: go.with=${withOf(b)} calls=${JSON.stringify(cb)} modes after the choice ${modes(b)}`);
        await reply(b, 'He climbs out of the catacombs alone and walks the road back to Alderwatch.', { scene: 'here', expected: { 1: { arrived: true, at: o.to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: o.to, with: null, forced_by: null }], memory: null });
        const z = foldChat(b).state;
        console.log(`  Z: at ${z.scene.at}; present ${JSON.stringify(z.scene.present)}; the waiting member: mode ${z.party.members[who].mode} at ${z.party.members[who].at} (entity.at ${z.entities[who].at})`);
    }
}
