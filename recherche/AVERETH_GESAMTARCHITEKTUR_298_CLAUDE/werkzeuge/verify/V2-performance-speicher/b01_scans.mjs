// V2: Fakten-Scans je Katalogaufbau auf echten/synthetisch gefalteten Zuständen; Entitätsarten
import fs from 'node:fs';
const ENG='/home/user/a0/avereth-engine/';
const host=await import(ENG+'src/host.js');
const { loadProductContent } = await import(ENG+'tests/helpers.js');
const { buildCatalog, extractorCatalog } = await import(ENG+'src/v4/catalog.js');
const content = await loadProductContent();
for (const file of process.argv.slice(2)) {
  const chat=fs.readFileSync(file,'utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l)).slice(1);
  const st=host.foldChat(chat,chat.length).state;
  let scans=0; const facts=st.facts, ov=Object.values;
  Object.values=function(o){ if(o===facts) scans++; return ov(o); };
  buildCatalog(st,content,{c:true,known:true}); const b=scans; scans=0;
  try{extractorCatalog(st,content,{c:true});}catch(e){} const x=scans;
  Object.values=ov;
  const kinds={}; for(const e of ov(st.entities)){const k=e.kind+':'+e.status; kinds[k]=(kinds[k]||0)+1;}
  console.log(file.split('/').pop(), 'mode',st.mode,'E',Object.keys(st.entities).length,'F',Object.keys(facts).length,'scans build',b,'extr',x, JSON.stringify(kinds));
}
