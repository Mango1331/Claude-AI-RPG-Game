// Q5 part 2: (1) the stealth switch against the planner's manner; (2) the new PULSE reason 'halt'; (3) 'repeat' with typed labels.
import { SC, U20, foldChat, content, clone, system, planned, typed, reply, facts, rec, ROOT, ENGINE, evs, outcomeOf, clockStr } from './lib.mjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const T = await import(pathToFileURL(path.join(ROOT, 'src/v4/travel_options.js')).href);
const IGNORE = ['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded'];
const strip = (x) => JSON.parse(JSON.stringify(x, (k, v) => (k === 'quote' || k === 'input' || k === 'input_hash' ? undefined : v)));
const booked = (chat) => strip((rec(chat.at(-1))?.events || []).filter((e) => !IGNORE.includes(e.t)));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const pulseStr = (p) => !p ? 'none' : p.rolled ? `rolled p=${p.p} roll=${p.roll} open=${p.open}${p.kind ? ' ' + p.kind : ''} (${p.exposure}/${p.frame})` : `no draw: ${p.reason} (${p.exposure})`;
function inject(chat, events) { const i = chat.findLastIndex((m) => m.extra?.avereth?.events?.length); chat[i].extra.avereth.events.splice(-1, 0, ...events); return chat; }
async function scores(set, fn) { const was = { ...content.rules.checks.difficulty_scores }; Object.assign(content.rules.checks.difficulty_scores, set); try { return await fn(); } finally { Object.assign(content.rules.checks.difficulty_scores, was); } }

console.log('=== (1) stealth switch');
for (const [name, mk, pick] of [
    ['dungeon room (s01@45 → l1_s2)', () => clone(SC.s01_stadt.chat.slice(0, 45)), (o) => o.key === 'go:loc.mossback_warrens.l1_s2:'],
    ['overland (s01@83 → eel-weirs)', () => clone(SC.s01_stadt.chat.slice(0, 83)), (o) => /eel_weirs/.test(o.key)],
    ['local in town (s01@83 → Copper Kettle)', () => clone(SC.s01_stadt.chat.slice(0, 83)), (o) => /copper_kettle/.test(o.key)],
    ['way out (s01@63 → Ashbridge hall)', () => clone(SC.s01_stadt.chat.slice(0, 63)), (o) => o.group === 'out' && /guild_hall/.test(o.key)],
]) {
    const s0 = foldChat(mk()).state, o = T.travelOptions(s0, content).options.find(pick);
    const sel = { kind: 'go', move: 'go', to: o.to, label: o.label };
    const plain = mk(), quiet = mk(), plan = mk(), mixed = mk();
    await typed(plain, sel, { text: 'Reise' });
    await typed(quiet, { ...sel, stealth: true }, { text: 'Reise' });
    const scope = T.stealthOf(o).scope;
    await planned(plan, { type: 'go', to: o.to, manner: { kind: 'stealth', scope } }, 'Reise');
    // mixed mode: the planner tries another scope and a sneak of its own; the host's manner must win
    await typed(mixed, { ...sel, stealth: true }, { text: 'I creep along.', mode: 'hud_free', plan: { commands: [{ seq: 1, type: 'go', to: o.to, manner: { kind: 'stealth', scope: scope === 'action' ? 'destination' : 'action' }, quote: 'I creep along.' }], hud_binding: { id: 'sel-1', decision: 'use', seqs: [1] } } });
    const A = (c) => strip(outcomeOf(c)?.auth), L = (c) => [...(outcomeOf(c)?.actions || []), ...(outcomeOf(c)?.extra || [])];
    const extraLines = L(quiet).filter((x) => !L(plain).includes(x)).map((x) => x.slice(0, 90));
    const goDiff = Object.keys(A(quiet).gos[0]).filter((k) => !same(A(quiet).gos[0][k], A(plain).gos[0][k]));
    console.log(`- ${name}: switch label "${T.stealthOf(o).label}" scope ${scope}`);
    console.log(`    typed+stealth vs planned manner: events equal ${same(booked(quiet), booked(plan))}, auth equal ${same(A(quiet), A(plan))}`);
    console.log(`    mixed (planner says the other scope): error ${rec(mixed.at(-1))?.action_error || '-'}; manner run ${JSON.stringify(A(mixed)?.gos?.[0]?.manner)}; auth equal to typed+stealth ${same(A(mixed), A(quiet))}`);
    console.log(`    stealth vs none: PULSE ${pulseStr(A(quiet).pulse)} | ${pulseStr(A(plain).pulse)} (equal ${same(A(quiet).pulse, A(plain).pulse)}); timeCap ${A(quiet).timeCap}/${A(plain).timeCap}; go fields changed [${goDiff}]; events equal ${same(booked(quiet), booked(plain))}; lines added: ${JSON.stringify(extraLines)}`);
}

console.log('\n=== (2) PULSE reason of a walk a hidden trap stops');
await scores({ moderate: 1e9 }, async () => {
    // (a) the Living Dungeon of User20 (M49): the combined way out, the trap of l1_s2 catches him
    const a = clone(U20.chat.slice(0, 49));
    await system(a, '#go loc.alderwatch.guild_hall');
    const oa = outcomeOf(a);
    console.log(`(a) living dungeon: stop ${oa.auth.gos[0].stop}, PULSE ${pulseStr(oa.auth.pulse)}, road ${oa.auth.road}, pulse.rolled events ${evs(a, -1, 'pulse.rolled').length}, THE ROAD lines ${[...oa.actions, ...oa.extra].filter((x) => /THE ROAD/.test(x)).length}`);
    // (b) the same rooms as a story-made complex (dungeon: true, no true Dungeon): PULSE governs the leg, the stop gives 'halt'
    const b = inject(clone(U20.chat.slice(0, 49)), [{ t: 'place.updated', d: { id: 'loc.old_crown_catacombs', set: { dungeon: true } } }]);
    await system(b, '#go loc.alderwatch.guild_hall');
    const ob = outcomeOf(b);
    console.log(`(b) story-made complex: error ${rec(b.at(-1))?.action_error || '-'}; stop ${ob?.auth?.gos?.[0]?.stop}, PULSE ${pulseStr(ob?.auth?.pulse)}, road ${ob?.auth?.road}, pulse.rolled events ${evs(b, -1, 'pulse.rolled').length}, THE ROAD lines ${ob ? [...ob.actions, ...ob.extra].filter((x) => /THE ROAD/.test(x)).length : '-'}`);
    if (ob) console.log('    lines: ' + [...ob.actions, ...ob.extra].map((x) => x.slice(0, 150)).join('\n           '));
});
// the same complex without a catching trap (D9: avoided → the walk goes on): the leg draws as usual
await scores({ moderate: -1e9 }, async () => {
    const b = inject(clone(U20.chat.slice(0, 49)), [{ t: 'place.updated', d: { id: 'loc.old_crown_catacombs', set: { dungeon: true } } }]);
    await system(b, '#go loc.alderwatch.guild_hall');
    const ob = outcomeOf(b);
    console.log(`(c) story-made complex, trap avoided: stop ${ob?.auth?.gos?.[0]?.stop}, PULSE ${pulseStr(ob?.auth?.pulse)}, road ${ob?.auth?.road}, pulse.rolled events ${evs(b, -1, 'pulse.rolled').length}`);
});

console.log('\n=== (3) "repeat": the same input text twice in a row draws no window');
{
    // overland from the gate: #go twice (the first reply does not arrive: a stop on the road told by the story)
    for (const [label, send] of [['#go loc.ashbridge', (c) => system(c, '#go loc.ashbridge')], ['typed "Reise: Ashbridge"', (c) => typed(c, { kind: 'go', move: 'go', to: 'loc.ashbridge', label: 'Ashbridge' }, { text: 'Reise: Ashbridge' })]]) {
        const c = clone(SC.s01_stadt.chat.slice(0, 17));
        await send(c); const p1 = outcomeOf(c).auth;
        await reply(c, 'He sets off down the track, then stops to retie a boot strap by a milestone, still within sight of the Warrens.', { scene: 'here', expected: { 1: { arrived: false, at: null, with: null } }, deltas: [], memory: null });
        await send(c); const p2 = outcomeOf(c)?.auth;
        console.log(`- ${label}: 1st ${pulseStr(p1.pulse)} road ${p1.road} | 2nd ${pulseStr(p2?.pulse)} road ${p2?.road} | error ${rec(c.at(-1))?.action_error || '-'}`);
    }
}
