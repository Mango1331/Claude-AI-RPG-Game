import { content, chatOf, foldChat, travel, runTyped, reply, selectionOf, rec } from './lib.mjs';
const c = chatOf('s02_gildenbrett');
const s0 = foldChat(c).state;
let x = s0.scene.at; const chain = []; while (x && s0.places[x]) { chain.push(`${x}:${s0.places[x].kind}`); x = s0.places[x].parent; }
console.log('chain', chain.join(' <- '));
const o = travel.travelOptions(s0, content).options.find((x) => x.to === 'loc.crownheart');
await runTyped(c, selectionOf(o));
const realm = chain.find((z) => z.endsWith(':realm'))?.split(':')[0];
for (const scene of ['moved', 'here', 'new', undefined]) {
  const cc = structuredClone(c);
  await reply(cc, 'He takes the road; by dusk he reaches a milestone on the high road and makes camp there.', { ...(scene ? { scene } : {}), expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'a milestone on the high road', kind: 'wilderness', parent: realm } }, forced_by: null, with: null }, { seq: 2, type: 'time', minutes: 180 }], memory: null });
  const r = rec(cc.at(-1));
  console.log('scene=', scene, 'at', foldChat(cc).state.scene.at, 'events', r?.events?.map((e) => e.t).join(','));
  for (const e of r?.events || []) if (e.t === 'delta.rejected' || e.t === 'report.missing' || e.t === 'extract.failed') console.log('   ', JSON.stringify(e.d).slice(0, 300));
}
