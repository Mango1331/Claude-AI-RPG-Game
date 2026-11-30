// Q6/Q7: a #rest whose window opens is narrated and read as the planned rest; re-sending books nothing twice;
// pause block against 'repeat' and system actions in between.
import { SC, U20, foldChat, content, clone, prepareGenerationAsync, byPurpose, scripted, system, planned, typed, reply, rec, evs, outcomeOf, ENGINE, clockStr } from './lib.mjs';
const strip = (x) => JSON.parse(JSON.stringify(x, (k, v) => (['quote', 'input', 'input_hash', 'ms'].includes(k) ? undefined : v)));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const forced = async (force, fn) => { content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = null; } };
const pulseStr = (p) => !p ? 'none' : p.rolled ? `rolled p=${p.p} open=${p.open}${p.kind ? ' ' + p.kind : ''} (${p.exposure}/${p.frame})` : `no draw: ${p.reason} (${p.exposure})`;
console.log('ENGINE', ENGINE);
const gate = () => clone(SC.s10_charakter.chat);            // catacombs gate, out in the open, Ossen follows
console.log('=== (1) #rest 120 with an open window, narrated, against the planned rest: the reply read the same');
for (const [kind, prose, answer] of [
    ['meeting', 'Alaric and Ossen rest for two hours by the chapel wall. As they rise, a tinker with a handcart greets them from the road.', { scene: 'here', expected: { 1: { done: true, minutes: 120 } }, deltas: [{ seq: 1, type: 'time', minutes: 120 }, { seq: 2, type: 'time', minutes: 45 }], memory: null }],
    ['strange', 'Alaric settles by the wall. A pale light drifts over the graves and he is on his feet at once. He watches it for three hours.', { scene: 'here', expected: { 1: { done: true, minutes: 180 } }, deltas: [{ seq: 1, type: 'time', minutes: 180 }], memory: null }],
]) {
    const a = gate(), b = gate(), base = foldChat(gate()).state.clock.minute;
    const ra = await forced({ open: true, kind }, () => system(a, '#rest 120'));
    const rb = await forced({ open: true, kind }, () => planned(b, { type: 'activity', kind: 'rest', minutes: 120, until: null }, '#rest 120'));
    const oa = outcomeOf(a), cut = oa.auth.pulse.interrupt;
    const playerEq = same(strip(evs(a, -1).filter((e) => !['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded'].includes(e.t))), strip(evs(b, -1).filter((e) => !['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded'].includes(e.t))));
    const booked = foldChat(a).state.clock.minute - base;
    await reply(a, prose, answer); await reply(b, prose, answer);
    const sa = foldChat(a).state, sb = foldChat(b).state;
    console.log(`- window ${kind}: native ${ra.action}, planned ${rb.action}; PULSE ${pulseStr(oa.auth.pulse)}${cut ? ` cut after ${cut.after_min}/${cut.of_min}` : ''}; booked by the player turn ${booked} (equal events ${playerEq}); auth booked_min ${oa.auth.booked_min} timeCap ${oa.auth.timeCap}`);
    console.log(`    reply: minutes added ${evs(a, -1, 'time.advanced').reduce((n, e) => n + e.d.minutes, 0)}, rejected [${(rec(a.at(-1))?.rejected || []).map((x) => `${x.type}:${x.rule}`)}]; reply events equal native/planned ${same(strip(evs(a, -1)), strip(evs(b, -1)))}; total since start ${sa.clock.minute - base} / ${sb.clock.minute - base}`);
}
console.log('=== (2) the same system message resolved again (regenerate): nothing booked twice');
for (const cmd of ['#rest 60', '#use obj.t23.trail_ration', '#rest until dawn']) {
    const c = clone(SC.s07_kampf.chat.slice(0, 25)), base = foldChat(c).state;
    const r1 = await forced({ open: false }, () => system(c, cmd));
    const m1 = foldChat(c).state.clock.minute, n1 = evs(c, -1).length;
    const r2 = await prepareGenerationAsync(c, content, { type: 'regenerate', llm: scripted([]) });
    const r3 = await prepareGenerationAsync(c, content, { type: 'normal', llm: scripted([]) });
    console.log(`- ${cmd}: first ${r1.action} (+${m1 - base.clock.minute} min), again as regenerate ${r2.action}, again as normal ${r3.action}; clock unchanged ${foldChat(c).state.clock.minute === m1}, events unchanged ${evs(c, -1).length === n1}`);
}
console.log('=== (3) rests in a row at one place: the pause block, "repeat", and a system action in between (catacombs gate, natural draws)');
for (const seq of [['#rest 60', '#rest 61', '#rest 62'], ['#rest 60', '#rest 60', '#rest 61'], ['#rest 60', '#use obj.t23.trail_ration', '#rest 61'], ['#rest 60', '#status', '#rest 61'], ['#rest 1', '#rest until morning']]) {
    const c = gate(), out = [];
    for (const cmd of seq) {
        let r; try { r = await system(c, cmd); } catch (e) { out.push(`${cmd}: ERROR ${e.message}`); break; }
        const o = outcomeOf(c);
        out.push(`${cmd} → ${r.action}${o?.auth?.pulse ? ' | ' + pulseStr(o.auth.pulse) : ''}`);
        if (r.action === 'context') { await reply(c, 'The rest passes; something stirs and settles again.', { scene: 'here', expected: { 1: { done: true } }, deltas: [], memory: null }); }
    }
    console.log('- ' + out.join('\n    '));
}
