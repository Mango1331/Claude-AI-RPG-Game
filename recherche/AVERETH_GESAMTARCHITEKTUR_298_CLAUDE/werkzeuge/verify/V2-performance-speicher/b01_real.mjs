// V2: Katalogkosten auf echten bzw. synthetisch gefalteten Zuständen (keine Kopien) + Zählung currentFacts-Aufrufe
import fs from 'node:fs';
const ENG='/home/user/a0/avereth-engine/';
const host=await import(ENG+'src/host.js');
const { loadProductContent } = await import(ENG+'tests/helpers.js');
const { buildCatalog, extractorCatalog } = await import(ENG+'src/v4/catalog.js');
const content = await loadProductContent();
const med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const files = process.argv.slice(2);
for (const file of files) {
  const lines=fs.readFileSync(file,'utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
  const chat=lines.slice(1);
  const st=host.foldChat(chat,chat.length).state;
  const T=[],U=[];
  for(let r=0;r<7;r++){let t0=performance.now();buildCatalog(st,content,{c:true,known:true});T.push(performance.now()-t0);t0=performance.now();try{extractorCatalog(st,content,{c:true});}catch(e){}U.push(performance.now()-t0);}
  console.log(`${file.split('/').pop()}: msgs ${chat.length} entities ${Object.keys(st.entities).length} facts ${Object.keys(st.facts).length} | buildCatalog ${med(T).toFixed(1)} ms | extractorCatalog ${med(U).toFixed(1)} ms`);
}
