import { statusOf, truth } from '/home/user/a0/avereth-engine/src/knowledge.js';
const med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
for (const [E, F] of [[50, 100], [250, 500], [500, 1000], [1000, 2000]]) {
  const s = { entities: {}, facts: {}, encounter: null, scene: { at: 'x' }, clock: { minute: 0 } };
  for (let i = 0; i < E; i++) s.entities['npc.' + i] = { id: 'npc.' + i, kind: i % 2 ? 'npc' : 'creature', status: 'alive', descriptors: ['guard'] };
  for (let i = 0; i < F; i++) s.facts['f' + i] = { id: 'f' + i, s: 'npc.' + (i % E), p: i % 3 ? 'occupation' : 'status', o: i % 3 ? 'guard' : 'alive', until: null };
  const T = [];
  for (let r = 0; r < 7; r++) { const t0 = performance.now(); Object.values(s.entities).filter(e => e.kind === 'npc' && statusOf(s, e.id) !== 'dead' && [truth(s, e.id, 'occupation')[0]?.o, ...e.descriptors].some(x => x === 'guard')); T.push(performance.now() - t0); }
  console.log(`entities ${E} facts ${F}: one roleBound-style scan median ${med(T).toFixed(2)} ms`);
}
