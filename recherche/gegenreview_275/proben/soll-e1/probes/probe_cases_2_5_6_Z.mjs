// Cases 2, 5, 6 at level Z for the TYPED choice (the suite checks them at level P only): overland to Crownheart from
// s02_gildenbrett; window closed (arrival only when confirmed) and open (the stop where the reply puts it), then the
// continuation the panel offers at the stop.
import { content, SC, foldChat, rec, typed, hashGo, reply, outcomeOf, evs, scripted, prepareGenerationAsync } from './lib.mjs';
import { travelOptions } from '../engine/src/v4/travel_options.js';
const base = () => structuredClone(SC.s02_gildenbrett.chat);
const s0 = foldChat(base()).state, o = travelOptions(s0, content).options.find((x) => x.label === 'Crownheart');
const sel = { id: 'sel', kind: 'go', move: 'go', to: o.to, label: o.label };
const pv = (c) => { const p = outcomeOf(c, c.length - 1)?.auth?.pulse; return JSON.stringify({ rolled: p.rolled, open: p.open ?? null, kind: p.kind ?? null, exposure: p.exposure ?? null }); };
// closed window
{
    const a = base(); await typed(a, sel);
    console.log('closed window, typed: pulse', pv(a));
    const no = structuredClone(a); await reply(no, 'He shoulders his pack and is barely out of the hall when the rain starts.', { scene: 'here', expected: { 1: { arrived: false, at: null, with: null } }, deltas: [], memory: null });
    console.log('   reply without arrival -> at', foldChat(no).state.scene.at, '| place', JSON.stringify(foldChat(no).state.scene.place));
    const yes = structuredClone(a); await reply(yes, 'He walks the road to Crownheart and comes in by its south gate.', { scene: 'here', expected: { 1: { arrived: true, at: o.to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: o.to, with: null, forced_by: null }], memory: null });
    const z = foldChat(yes).state;
    console.log('   reply with arrival -> at', z.scene.at, '| minutes', evs(yes, yes.length - 1, 'time.advanced').reduce((n, e) => n + e.d.minutes, 0), '| reload folds the same', JSON.stringify(z) === JSON.stringify(foldChat(JSON.parse(JSON.stringify(yes))).state));
}
// open window (forced), the reply stops him on the road
{
    const was = content.rules.pulse.force; content.rules.pulse.force = { open: true, kind: 'trouble' };
    try {
        const a = base(); await typed(a, sel);
        const b = base(); await hashGo(b, o.to);
        console.log('open window: typed', pv(a), '| #go', pv(b), '| same roll and frame:', pv(a) === pv(b));
        await reply(a, 'Two miles out a toll-rider blocks the road and holds up a hand.', { scene: 'here', expected: { 1: { arrived: false, at: null, with: null } }, deltas: [], memory: null });
        const z = foldChat(a).state;
        console.log('   reply without arrival -> at', z.scene.at, '| place', JSON.stringify(z.scene.place), '| intents', JSON.stringify(Object.values(z.intents || {}).filter((i) => i.status === 'active').map((i) => i.goal)));
        const t = travelOptions(z, content);
        console.log('   panel at the stop: situation', t.situation.kind, '| Unterwegs:', t.options.filter((x) => x.group === 'underway').map((x) => `${x.label} [${x.kind}] scope=${x.scope}`).join(' | ') || '(none)');
        const on = t.options.find((x) => x.group === 'underway');
        if (on) {
            content.rules.pulse.force = was;
            const c1 = structuredClone(a); await typed(c1, { id: 'sel2', kind: 'go', move: on.kind, ...(on.kind === 'go' ? { to: on.to } : {}), label: on.label });
            const c2 = structuredClone(a); await hashGo(c2, on.to);
            const mech = (c) => JSON.stringify((rec(c.at(-1))?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted', 'outcome.recorded'].includes(e.t)).map((e) => JSON.parse(JSON.stringify(e, (k, v) => (['quote', 'input', 'input_hash', 'why'].includes(k) ? undefined : v)))));
            console.log('   continuation: typed = #go:', mech(c1) === mech(c2), '| pulse', pv(c1), rec(c1.at(-1)).action_error || '');
        }
    } finally { content.rules.pulse.force = was; }
}
