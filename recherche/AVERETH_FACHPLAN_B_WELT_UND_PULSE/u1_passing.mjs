// Fachplan B (.276 basis): what happens TODAY when an open harmless travel window is narrated "in passing" and the reply
// goes on to the destination (the U1 target). Read-only, scripted planner/extractor, forced window via rules.pulse.force.
// ENG=<worktree>/avereth-engine node u1_passing.mjs
const ENG = process.env.ENG; const imp = (p) => import(`${ENG}/${p}`);
const { loadProductContent } = await imp('tests/helpers.js');
const L = await imp('tests/v4/patch8_lib.js');
const content = await loadProductContent();
const ASH = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const AHALL = 'loc.ashbridge.guild_hall', WARRENS = 'loc.mossback_warrens', DUSK = 'realm.duskreach';
const PEDDLER = { type: 'person.new', ref: 'peddler', name: null, role: 'peddler', desc: ['peddler with a handcart'], present: true, relevant: true, threat: false, at: null, band: 'SHORT' };
const THREAD = { type: 'thread', text: 'The peddler says the ford below Bricklane washed out two nights ago', kind: 'rumor', status: 'open' };
const ROADSITE = { new: { name: 'Bricklane crossroads', kind: 'site', parent: DUSK } };
const ARRIVE = { type: 'arrive', at: WARRENS, with: null, forced_by: null };
const variants = {
  'A person (no scene) then arrive': [{ seq: 1, ...PEDDLER }, { seq: 2, ...THREAD }, { seq: 3, ...ARRIVE }],
  'B person at a road site (scene) then arrive': [{ seq: 1, ...PEDDLER, scene: ROADSITE }, { seq: 2, ...THREAD, scene: ROADSITE }, { seq: 3, ...ARRIVE }],
  'C arrive at road site, person, arrive at Warrens': [{ seq: 1, type: 'arrive', at: ROADSITE, with: null, forced_by: null }, { seq: 2, ...PEDDLER }, { seq: 3, ...THREAD }, { seq: 4, ...ARRIVE }],
  'D person remote (present:false) then arrive': [{ seq: 1, ...PEDDLER, present: false }, { seq: 2, ...THREAD }, { seq: 3, ...ARRIVE }],
};
const out = {};
for (const [name, deltas] of Object.entries(variants)) {
  const g = await L.campaign(content, { greeting: ASH });
  await L.walk(g, AHALL, { text: '*I go into the Guild hall*' });
  content.rules.pulse.force = { open: true, kind: 'meeting' };
  await L.say(g, '*I set out for the Mossback Warrens*', { type: 'go', to: WARRENS, quote: 'I set out for the Mossback Warrens' });
  content.rules.pulse.force = null;
  const line = (L.outcomeOf(g).extra || []).find((l) => /^THE ROAD/.test(l));
  const r = await g.reply('On the road a peddler with a handcart falls in beside him for a mile and tells of the washed-out ford below Bricklane; then they part and Alaric walks on and reaches the mouth of the Warrens.', { expected: { 1: { arrived: true, at: WARRENS, with: null } }, deltas });
  const s = g.state(); const ev = r.record.events;
  const npc = ev.filter((e) => e.t === 'entity.created' && e.d.entity.kind === 'npc').map((e) => e.d.entity.id);
  out[name] = { roadLine: line?.slice(0, 120), endAt: s.scene.at, moves: ev.filter((e) => e.t === 'scene.moved').map((e) => e.d.at ?? `label:${e.d.place}`),
    npcCreated: npc.map((id) => ({ id, at: s.entities[id]?.at, present: s.scene.present.includes(id) })),
    threads: ev.filter((e) => e.t === 'thread.set').map((e) => ({ at: (e.d.thread || e.d).at, kind: (e.d.thread || e.d).kind })),
    rejected: ev.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.item?.type}:${e.d.rule}:${String(e.d.reason).slice(0,70)}`) };
}
console.log(JSON.stringify(out, null, 1));
