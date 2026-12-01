// Probe 7: passing event (meeting); where is the peddler booked for three ordinary phrasings of the same story?
import { lib, content, ASH, AHALL, WARRENS, DUSK, withForce, OPEN, rejected, moves } from './lib.mjs';
const { campaign, say, walk } = lib;
const PEDDLER = { type: 'person.new', ref: 'peddler', name: null, role: 'peddler', desc: ['peddler with a handcart'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
const proses = [
    'On the road a peddler with a handcart falls in beside him for a mile; then Alaric walks on and reaches the mouth of the Warrens.',
    'Alaric sets out. Before the first mile is done he reaches for his waterskin. A peddler with a handcart hails him and tells of the washed-out ford. By evening he stands at the mouth of the Warrens.',
    'The morning is cold and bright. Halfway there, a peddler with a handcart hails him and tells of the washed-out ford. By evening he stands at the mouth of the Warrens.',
];
for (const prose of proses) {
    const g = await campaign(content, { greeting: ASH });
    await walk(g, AHALL, { text: '*I go into the Guild hall*' });
    await withForce(OPEN('meeting'), () => say(g, '*I set out for the Mossback Warrens*', { type: 'go', to: WARRENS, quote: 'I set out for the Mossback Warrens' }));
    const r = await g.reply(prose, { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas: [{ seq: 1, ...PEDDLER }, { seq: 2, type: 'arrive', at: WARRENS, with: null, forced_by: null }] });
    const s = g.state();
    const id = r.record.events.filter((e) => e.t === 'entity.created').map((e) => e.d.entity.id)[0];
    console.log(`peddler.at=${s.entities[id]?.at} moves=${moves(r.record.events).join(' -> ')} rejected=${JSON.stringify(rejected(r.record.events))}\n   "${prose.slice(0, 90)}..."`);
}
