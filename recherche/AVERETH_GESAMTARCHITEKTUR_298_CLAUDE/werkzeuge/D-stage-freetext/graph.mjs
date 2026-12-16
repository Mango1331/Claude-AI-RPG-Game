import fs from 'node:fs'; import path from 'node:path';
const E='/home/user/a0/avereth-engine';
function deps(file){const t=fs.readFileSync(file,'utf8');const out={stat:[],dyn:[]};
  for(const m of t.matchAll(/^\s*(?:import|export)\s[^;'"]*?from\s*['"](\.[^'"]+)['"]/gm))out.stat.push(path.resolve(path.dirname(file),m[1]));
  for(const m of t.matchAll(/^\s*import\s*['"](\.[^'"]+)['"]/gm))out.stat.push(path.resolve(path.dirname(file),m[1]));
  for(const m of t.matchAll(/import\(\s*['"](\.[^'"]+)['"]\s*\)/g))out.dyn.push(path.resolve(path.dirname(file),m[1]));
  return out;}
function closure(roots){const seen=new Set();const st=[...roots];const dyn=new Set();
  while(st.length){const f=st.pop();if(seen.has(f)||!fs.existsSync(f)||!f.endsWith('.js'))continue;seen.add(f);const d=deps(f);st.push(...d.stat);d.dyn.forEach(x=>dyn.add(x));}
  return {seen,dyn};}
const kb=fs=>Math.round([...fs].reduce((n,f)=>n+fs_size(f),0)/1024);
function fs_size(f){return fs.statSync(f).size;}
const {seen,dyn}=closure([E+'/index.js']);
const sum=(set)=>Math.round([...set].reduce((n,f)=>n+fs.statSync(f).size,0)/1024);
const by=(set,re)=>[...set].filter(f=>re.test(f));
console.log('static from index.js: files',seen.size,'KB',sum(seen));
console.log('  of which src/ui/stage',by(seen,/src\/ui\/stage\//).length,'KB',sum(by(seen,/src\/ui\/stage\//)));
console.log('  of which src/v4',by(seen,/src\/v4\//).length,'KB',sum(by(seen,/src\/v4\//)));
console.log('  of which src/ui (non-stage)',by(seen,/src\/ui\/(?!stage)/).length,'KB',sum(by(seen,/src\/ui\/(?!stage)/)));
console.log('  v4 world.js, commands.js in static set:',seen.has(E+'/src/v4/world.js'),seen.has(E+'/src/v4/commands.js'));
const lazy=closure([...dyn].filter(f=>f.includes('/stage/')));
const onlyLazy=new Set([...lazy.seen].filter(f=>!seen.has(f)));
console.log('lazy stage modules (beyond static): files',onlyLazy.size,'KB',sum(onlyLazy));
console.log('dynamic import targets:',[...dyn].map(f=>path.relative(E,f)).join(', '));
