// P11 (Q6): a native rest whose PULSE window opens (not cutting: the market stall is safe) is narrated; the reply reports
// the rest's minutes again plus 30 more. Is anything booked twice, and does the system path book the same as the plan?
import { content, SC, clone, system, planned, foldChat, rec, processReplyAny, runExtraction, minutes, clock } from './lib2.mjs';
const ANSWER = (m) => ({ scene: 'here', expected: { 1: { done: true, minutes: m } }, deltas: [{ seq: 1, type: 'time', minutes: m }, { seq: 2, type: 'time', minutes: 30, evidence: 'Afterwards he sat another half hour with the stall-keeper.' }], memory: null });
async function run(path) {
    const c = clone(SC.s07_kampf.chat.slice(0, 25));
    const s0 = foldChat(c).state;
    const r = path === 'system' ? await system(c, '#rest 240') : await planned(c, { type: 'activity', kind: 'rest', minutes: 240, until: null }, 'I rest for four hours.');
    const turnMin = minutes(r.events);
    c.push({ mes: 'Alaric rests for four hours at the back of the stall while the market bustles. Afterwards he sat another half hour with the stall-keeper.', is_user: false, is_system: false, extra: {} });
    const id = c.length - 1;
    processReplyAny(c, id, content, {});
    const x = await runExtraction(c, id, content, async ({ purpose }) => JSON.stringify(ANSWER(240)));
    const ev = rec(c[id])?.events || [];
    const s1 = foldChat(c).state;
    const rej = (rec(c[id])?.rejected || []).map((z) => `${z.rule || ''}:${String(z.reason || z.why || '').slice(0, 80)}`);
    console.log(`${path.padEnd(7)} turn: ${r.action}, +${turnMin} min | reply booked +${minutes(ev)} min [${ev.filter((e) => e.t === 'time.advanced').map((e) => `${e.d.minutes} ${e.d.why}`).join(', ')}] | rejected ${JSON.stringify(rej)} | clock ${clock(s0.clock.minute)} -> ${clock(s1.clock.minute)} = +${s1.clock.minute - s0.clock.minute}`);
    return s1.clock.minute - s0.clock.minute;
}
const a = await run('system'), b = await run('planned');
console.log(`equal: ${a === b}`);
