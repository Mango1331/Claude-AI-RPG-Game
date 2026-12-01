// Probe 1: a local step first (verge -> Guild hall), then the leg (-> Mossback Warrens) with a forced HALT (danger).
// Expected (B1 1A): he ends on the Duskreach road with the bandit. Observed: ?
import { lib, content, ASH, AHALL, WARRENS, DUSK, withForce, OPEN, rejected, moves } from './lib.mjs';
const { campaign, say, outcomeOf } = lib;
const LEADER = { type: 'person.new', ref: 'leader', name: null, role: 'bandit leader', desc: ['armed man with a notched axe'], present: true, relevant: true, threat: true, at: null, band: 'SHORT' };
for (const variant of ['halt-no-arrive-at-target', 'halt-arrive-target-too', 'passing']) {
    const g = await campaign(content, { greeting: ASH });
    const force = variant === 'passing' ? OPEN('meeting') : OPEN('danger');
    await withForce(force, () => say(g, '*I step into the Guild hall, then set out for the Mossback Warrens*',
        { type: 'go', to: AHALL, quote: 'I step into the Guild hall' }, { type: 'go', to: WARRENS, quote: 'set out for the Mossback Warrens' }));
    const o = outcomeOf(g);
    console.log(`\n== ${variant}`);
    console.log('resolutions', o.resolutions.map((r) => `${r.seq}:${r.status}${r.reason ? '/' + r.reason : ''}`).join(' '));
    console.log('pulse', JSON.stringify({ exposure: o.auth.pulse.exposure, open: o.auth.pulse.open, kind: o.auth.pulse.kind, halt: o.auth.pulse.halt, passing: o.auth.pulse.passing }));
    console.log('gos', o.auth.gos.map((x) => `${x.seq}:${x.to}:${x.mode}:${x.halt || ''}`).join(' '));
    const deltas = [{ seq: 1, type: 'arrive', at: AHALL, with: null, forced_by: null }, { seq: 2, ...LEADER },
        ...(variant === 'halt-no-arrive-at-target' ? [] : [{ seq: 3, type: 'arrive', at: WARRENS, with: null, forced_by: null }])];
    const r = await g.reply('He looks into the hall, then sets out. On the road an armed man with a notched axe bars his way.',
        { expected: { 1: { arrived: true, at: AHALL, with: null }, 2: { arrived: variant !== 'halt-no-arrive-at-target', at: variant === 'halt-no-arrive-at-target' ? null : WARRENS, with: null } }, deltas });
    const s = g.state();
    const ev = r.record.events;
    const npc = ev.filter((e) => e.t === 'entity.created').map((e) => e.d.entity.id)[0];
    console.log('scene.at =', s.scene.at, '| moves', moves(ev).join(' -> '));
    console.log('bandit', npc, 'at', s.entities[npc]?.at, 'present', s.scene.present.includes(npc));
    console.log('rejected', rejected(ev));
    console.log('corrections', r.record.corrections);
    console.log('pulse.outcome', JSON.stringify(ev.find((e) => e.t === 'pulse.outcome')?.d));
}
