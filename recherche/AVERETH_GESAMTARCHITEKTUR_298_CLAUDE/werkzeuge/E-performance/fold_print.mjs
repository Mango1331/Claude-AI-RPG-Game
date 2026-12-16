import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
console.log(d.file,'N=',d.N);
console.log('end events med_ms min_ms state_B fail facts mem ent obj quests | top3');
for(const o of d.out) console.log(o.end,o.events,o.median_ms,o.min_ms,o.state_bytes,o.failures,o.facts,o.memories,o.entities,o.objects,o.quests,'|',o.top.slice(0,4).map(([k,v])=>k+':'+v).join(' '));
