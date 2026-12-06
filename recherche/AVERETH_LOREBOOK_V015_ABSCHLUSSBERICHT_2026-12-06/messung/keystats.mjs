import { readFileSync } from 'node:fs';
import { lorebookEntries, activate } from '/home/user/dev/avereth-engine/tools/wi_sim.mjs';
const [corpusPath, bookPath] = process.argv.slice(2);
const entries = lorebookEntries(JSON.parse(readFileSync(bookPath, 'utf8')));
const corpus = readFileSync(corpusPath, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const stat = {}; const where = {};
for (const g of corpus) {
  const r = activate(entries, g.messages, { depth: 2, budget: 1e9, inject: [(g.bridgeKeys || []).join('\n')], overhead: 0 });
  const bridge = (g.bridgeKeys || []).join('\n');
  for (const x of r.kept) {
    if (x.how === 'constant') continue;
    const viaBridge = entries.find(e=>e===x.e).key.some(k => { const re = k.split(/\s+/).length>1 ? null : new RegExp(`(?:^|\\W)(${k.toLowerCase().replace(/[/\-\\^$*+?.()|[\]{}]/g,'\\$&')})(?:$|\\W)`); return re ? re.test(bridge.toLowerCase()) : bridge.toLowerCase().includes(k.toLowerCase()); });
    const id = `${x.e.uid} ${x.e.comment}`;
    stat[id] ||= {}; const k = `${x.key}${viaBridge ? ' (bridge)' : ''}`; stat[id][k] = (stat[id][k] || 0) + 1;
    (where[id] ||= {})[g.sceneClass] = ((where[id] ||= {})[g.sceneClass] || 0) + 1;
  }
}
for (const [id, ks] of Object.entries(stat).sort((a,b)=>Object.values(b[1]).reduce((x,y)=>x+y)-Object.values(a[1]).reduce((x,y)=>x+y)))
  console.log(id, JSON.stringify(ks), JSON.stringify(where[id]));
