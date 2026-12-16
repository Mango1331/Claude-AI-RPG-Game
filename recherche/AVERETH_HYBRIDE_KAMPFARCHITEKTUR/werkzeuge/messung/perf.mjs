import fs from 'node:fs';
import { SOURCES, loadSource, host } from './lib.mjs';
import { stats } from './lib-stats.mjs';
const { rec } = host;
const comb=[], story=[]; const fold=[];
for (const s of SOURCES.filter(s=>s.kind==='fix')) {
  const { chat } = loadSource(s);
  const d = JSON.parse(fs.readFileSync('turns.'+s.name+'.json'));
  const cat = new Map(d.turns.map(t=>[t.u,t.cat]));
  for (const [u,c] of cat) { const r=rec(chat[u]); const p=r?.perf; if(!p) continue; (c!=='none'?comb:story).push(p.engine_ms); if(c!=='none') fold.push(p.fold_ms); }
}
const res={engine_ms_combat:stats(comb),engine_ms_story:stats(story),fold_ms_combat:stats(fold)};
console.log(JSON.stringify(res)); fs.writeFileSync('perf.json',JSON.stringify(res));
