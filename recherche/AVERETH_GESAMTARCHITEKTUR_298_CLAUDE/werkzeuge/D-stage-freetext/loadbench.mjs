import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E='/home/user/a0/avereth-engine';
const { loadProductContent } = await import(E+'/tests/helpers.js');
const content = await loadProductContent();
const host = await import(E+'/src/host.js');
const { createProjection } = await import(E+'/src/ui/projection.js');
const { createSceneHistory } = await import(E+'/src/ui/model/atmosphere.js');
const { persistView } = await import(E+'/src/v4/persist_view.js');
const { turnPairs } = await import(E+'/src/ui/view/turncard.js');
const read=(f)=>{let b=fs.readFileSync(f);if(f.endsWith('.gz'))b=gunzipSync(b);const j=JSON.parse(b.toString());return Array.isArray(j)?j:j.chat;};
const med=a=>{a=[...a].sort((x,y)=>x-y);return a[Math.floor(a.length/2)];};
for(const f of ['user30_288.json.gz','user29_287.json.gz']){
const orig=read(E+'/tests/v4/fixtures/'+f);
const r={hist:[],fold:[]};
for(let k=0;k<5;k++){
 const chat=structuredClone([orig[0],...persistView(orig.slice(1))]);
 const p=createProjection();let t=performance.now();const head=p.current(chat);r.fold.push(performance.now()-t);
 const h=createSceneHistory();t=performance.now();const hist=h.update(chat,head,content,{before:(c,i)=>p.before(c,i)});r.hist.push(performance.now()-t);
 if(k==0)console.log('arrivals',hist.arrivals?.length);
}
console.log(JSON.stringify({f,head_fold_ms:+med(r.fold).toFixed(1),scene_history_ms:+med(r.hist).toFixed(1)}));
}
