// Q5: gate, entry, fee with a gate whose fee is due (Glimmerdeep Grotto, content fee 10 cp, Guild only).
import { content, u20, foldChat, rec, runGo, runTyped, runPlanned, reply, selectionOf, outcome, last } from './lib.mjs';
import { travelOptions, travelById } from '../src/v4/travel_options.js';
import { gateState, livingOf } from '../src/v4/living.js';
import { firstSection } from '../src/v4/movement.js';
const G = 'loc.glimmerdeep_grotto';
const coin = (chat) => foldChat(chat).state.entities.pc.sheet.coin_cp;
const rejected = (chat) => (rec(chat.at(-1)).events || []).filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}: ${String(e.d.reason || '').slice(0, 130)}`);
// 1. get to its gate: a planned journey and a reply that arrives at the gate
const chat = u20(12);
console.log('start at', foldChat(chat).state.scene.at, 'coin', coin(chat));
await runPlanned(chat, 'I travel to the Glimmerdeep Grotto.', [{ seq: 1, type: 'go', to: G, quote: 'I travel to the Glimmerdeep Grotto' }]);
console.log('planned GO:', JSON.stringify(outcome(chat)?.auth.gos.map((g) => ({ to: g.to, enter: g.enter }))), last(chat)?.action_error || '');
await reply(chat, 'After long days on the road Alaric stands before the cleft where the stream runs out of the rock.', { scene: 'here', expected: { 1: { arrived: true, at: G, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: G, with: null, forced_by: null }], memory: null });
let s = foldChat(chat).state;
console.log('now at', s.scene.at, 'living', !!livingOf(s, G), 'gateState', JSON.stringify(gateState(s, content, G, { group: 1 })), 'coin', coin(chat), 'rejected', rejected(chat));
const t = travelOptions(s, content);
console.log('situation', t.situation.kind, 'options:', t.options.filter((o) => o.group === 'exits' || o.group === 'here').map((o) => ({ key: o.key, label: o.label, sub: o.sub, disabled: o.disabled, scope: o.scope })));
const enter = t.options.find((o) => o.enter);
const openOffers = (st) => Object.values(st.offers || {}).filter((o) => o.status === 'open').map((o) => o.id);
const decisions = (st) => (st.decisions || []).map((d) => `${d.id}:${d.kind}:${d.state || ''}`);
// 2. "Eintreten" typed (and #go, and with stealth) while the fee is due
for (const [name, run] of [['typed Eintreten', (c) => runTyped(c, selectionOf(enter))], ['#go <gate>', (c) => runGo(c, G)], ['typed Eintreten + leise', (c) => runTyped(c, selectionOf(enter, { stealth: true }))]]) {
    const c = structuredClone(chat);
    const before = coin(c);
    await run(c);
    const o = outcome(c);
    const evs = (rec(c.at(-1)).events || []).map((e) => e.t);
    console.log(`\n${name}: resolutions=${JSON.stringify(o?.resolutions.map((r) => [r.type, r.status, r.reason]))} gos=${o?.auth.gos.length} events=${evs.filter((x) => !['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded'].includes(x))}`);
    console.log('  line:', (o?.actions || []).join(' | ').slice(0, 260));
    // the story walks him in anyway
    const sec = firstSection(foldChat(c).state, G);
    await reply(c, 'He nods to the warden and walks in through the cleft into the first cave.', { scene: 'here', expected: { 1: { arrived: true, at: sec, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: sec, with: null, forced_by: null }], memory: null });
    const st = foldChat(c).state;
    console.log(`  after a reply that walks him in: at=${st.scene.at} coin ${before} -> ${coin(c)} open offers=${openOffers(st)} decisions=${decisions(st)} rejected=${JSON.stringify(rejected(c))}`);
}
