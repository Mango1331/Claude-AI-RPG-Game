// Static ES-module import graph from index.js: number of modules and bytes loaded at extension start
import fs from 'node:fs'; import path from 'node:path';
const root='/home/user/a0/avereth-engine/'; const seen=new Map(); const dyn=new Set();
function walk(f){ if(seen.has(f)) return; const src=fs.readFileSync(f,'utf8'); seen.set(f,src.length);
  for(const m of src.matchAll(/(?:^|\n)\s*(?:import|export)\s[^;'"]*?from\s*['"](\.{1,2}\/[^'"]+)['"]/g)) walk(path.resolve(path.dirname(f),m[1]));
  for(const m of src.matchAll(/(?:^|\n)\s*import\s*['"](\.{1,2}\/[^'"]+)['"]/g)) walk(path.resolve(path.dirname(f),m[1]));
  for(const m of src.matchAll(/import\(\s*['"](\.{1,2}\/[^'"]+)['"]\s*\)/g)) dyn.add(path.resolve(path.dirname(f),m[1]));
}
walk(root+'index.js');
const by={}; for(const [f,n] of seen){ const k=path.relative(root,f).split('/').slice(0,f.includes('/src/v4/')?2:f.includes('/src/ui/')?3:2).join('/'); by[k]=(by[k]||0)+n; }
console.log('static modules',seen.size,'bytes',[...seen.values()].reduce((a,b)=>a+b,0),'dynamic imports',dyn.size);
console.log(Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,12).map(([k,v])=>k+' '+(v/1024).toFixed(0)+'KB').join('\n'));
const all=fs.readdirSync(root+'src',{recursive:true}).filter(f=>f.endsWith('.js')).map(f=>root+'src/'+f); const unused=all.filter(f=>!seen.has(f));
console.log('src .js files total',all.length,'not reachable statically from index.js',unused.length, unused.slice(0,15).map(f=>path.relative(root,f)+':'+fs.statSync(f).size).join(' '));
