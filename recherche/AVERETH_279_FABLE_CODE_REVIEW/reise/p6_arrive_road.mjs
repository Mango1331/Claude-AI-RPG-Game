// Probe 6: a HALT, and the (compliant) reply reports that he is on the road: arrive at the realm road itself.
import { lib, content, ASH, AHALL, WARRENS, DUSK, withForce, OPEN, rejected, moves } from './lib.mjs';
const { campaign, say, walk } = lib;
const LEADER = { type: 'person.new', ref: 'leader', name: null, role: 'bandit leader', desc: ['armed man with a notched axe'], present: true, relevant: true, threat: true, at: null, band: 'SHORT' };
for (const order of ['arrive-first', 'person-first']) {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce(OPEN('danger'), () => say(g, '*I set out for the Mossback Warrens*', { type: 'go', to: WARRENS, quote: 'I set out for the Mossback Warrens' }));
    const A = { type: 'arrive', at: DUSK, with: null, forced_by: null };
    const deltas = order === 'arrive-first' ? [{ seq: 1, ...A }, { seq: 2, ...LEADER }] : [{ seq: 1, ...LEADER }, { seq: 2, ...A }];
    const r = await g.reply('A mile out on the Duskreach road five armed men bar his way.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas });
    console.log(`\n== ${order}: scene.at=${g.state().scene.at} moves=${moves(r.record.events).join(' -> ')}`);
    console.log('rejected', rejected(r.record.events));
    console.log('corrections', r.record.corrections);
}
{
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce(OPEN('danger'), () => say(g, '*I set out for the Mossback Warrens*', { type: 'go', to: WARRENS, quote: 'I set out for the Mossback Warrens' }));
    const r = await g.reply('A mile out on the Duskreach road five armed men bar his way.', { expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: DUSK, with: null, forced_by: null }, { seq: 2, ...LEADER }] });
    console.log('\n== detail arrive-first');
    for (const e of r.record.events.filter((e) => e.t === 'delta.rejected')) console.log(JSON.stringify(e.d).slice(0, 400));
    const s = g.state();
    console.log('npcs present:', s.scene.present, 'created:', r.record.events.filter((e) => e.t === 'entity.created').map((e) => e.d.entity.id));
    console.log('answer sent (wire):', JSON.stringify(g.answer.deltas.map((d) => [d.type, d.scene])));
}
