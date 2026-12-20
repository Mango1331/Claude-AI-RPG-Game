import fs from 'node:fs';
const {atlasPlaces}=await import((process.env.ENGINE||'/workspace/game/avereth-engine')+'/src/v4/geography.js');
const norm=v=>(v||'').toLowerCase().replace(/^(the|a|an) /,'').replace(/[^a-z0-9]/g,'');
for(const f of process.argv.slice(2)){
let rows=fs.readFileSync(f,'utf8').trimEnd().split('\n').slice(1).map(l=>l.split('\t'));
for(let [M,S,id,name,kind,parent,by,source,atlas,atlasName,visits]of rows){
 if(source!=='reply')continue;
 for(let a of atlasPlaces.values())if([norm(a.name),norm(a.alias)].includes(norm(name)))console.log([f,M,S,id,name,visits,a.id,a.name].join('\t'))
}}
