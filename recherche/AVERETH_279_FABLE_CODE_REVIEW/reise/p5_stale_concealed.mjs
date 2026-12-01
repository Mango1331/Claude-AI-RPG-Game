// Probe 5: wolves "unseen" in a danger window that cut his sleep short (no watch), but the reply does not have them
// attack yet. How long do they stay concealed, and is a much later attack still an Ambush?
import { content, P, lib, withForce } from './lib.mjs';
const { resolveCommands } = await import(`${P}/src/v4/commands.js`);
const { applyEvent } = await import(`${P}/src/state.js`);
const { applyWorld } = await import(`${P}/src/v4/world.js`);
const { clone } = await import(`${P}/src/util.js`);
const { Dice } = await import(`${P}/src/rng.js`);
const { displayModel } = await import(`${P}/src/display.js`).catch(() => ({}));
const REALM = 'realm.valedorn_crown';
const ACT = (kind, minutes, quote = `I ${kind}`) => ({ type: 'activity', kind, what: null, minutes, until: null, quote });
function turn(s, commands, input) {
    const events = [];
    const emit = (e) => { applyEvent(s, e); events.push(e); };
    emit({ t: 'turn.begun', d: { turn: s.turn + 1, input_hash: `p5.${s.turn}`, input } });
    const ctx = resolveCommands(s, content, commands.map((c, i) => ({ seq: i + 1, ...c })), emit, { c: true, msg: 1, dice: Dice.from(s) });
    s.last.outcome = { c: true, kind: 'v4', actions: ctx.actions, extra: ctx.extra, resolutions: ctx.resolutions, auth: ctx.auth, expected_keys: ctx.expectedKeys };
    return { ctx, events };
}
function reply(s, deltas, prose, expected = {}) {
    const r = applyWorld(s, content, { scene: 'here', expected, deltas: deltas.map((d, i) => ({ seq: i + 1, ...d })) }, { msg: s.turn * 2 + 1, prose });
    for (const e of r.events) applyEvent(s, e);
    return r;
}
const s = clone((await lib.campaign(content)).state());
s.places['loc.camp'] = { id: 'loc.camp', name: 'Birch clearing by the stream', kind: 'wilderness', parent: REALM, realm: REALM, tags: [], by: 'reply' };
s.scene.at = 'loc.camp'; s.scene.present = ['pc'];
s.clock.minute = Math.floor(s.clock.minute / 1440) * 1440 + 22 * 60;
const WOLVES = { type: 'creature.new', ref: 'wolves', species: 'grey wolf', anchor: 'wolf', desc: ['lean grey wolf'], count: 2, present: true, band: 'MEDIUM', cluster: null, stronger: null, threat: true, more: true, population: 'independent', life_stage: 'adult', unseen: true };
const t1 = await withForce({ open: true, kind: 'danger' }, () => turn(s, [ACT('sleep', 120)], 'I sleep'));
console.log('T1 interrupt', JSON.stringify(t1.ctx.auth.pulse.interrupt));
const r1 = reply(s, [WOLVES], 'A twig snaps. Alaric wakes: two grey wolves are creeping in among the birches.', { 1: { done: false, minutes: t1.ctx.auth.pulse.interrupt.after_min } });
const ids = r1.events.filter((e) => e.t === 'entity.created').map((e) => e.d.entity.id);
console.log('T1 after reply: wolves', ids, 'concealed', JSON.stringify(s.scene.concealed), 'rejected', r1.rejected?.map((x) => x.rule));
// three further turns in which he is awake, looks at them, talks; nothing moves the scene
for (let i = 2; i <= 4; i++) {
    await withForce({ open: false }, () => turn(s, [{ type: 'other', what: 'stand up, torch raised, facing the wolves', quote: `I stand up and face the wolves (${i})` }], `I stand up and face the wolves (${i})`));
    reply(s, [], 'He stands with the torch raised; the wolves circle in the firelight, in plain view.', {});
    console.log(`T${i}: concealed`, JSON.stringify(s.scene.concealed), 'encounter', !!s.encounter);
}
await withForce({ open: false }, () => turn(s, [{ type: 'other', what: 'shout at the wolves', quote: 'I shout at the wolves' }], 'I shout at the wolves'));
const r5 = reply(s, [{ type: 'hostile', by: ids, scope: 'all', evidence: 'rush the camp' }], 'Two grey wolves rush the camp.', {});
console.log('T5 attack: encounter', !!s.encounter, 'ambush =', s.encounter?.ambush, 'rejected', JSON.stringify(r5.rejected?.map((x) => [x.rule, x.why])));
