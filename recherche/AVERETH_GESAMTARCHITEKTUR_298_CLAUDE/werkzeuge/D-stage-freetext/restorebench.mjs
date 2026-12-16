import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E='/home/user/a0/avereth-engine';
const { loadProductContent } = await import(E+'/tests/helpers.js');
const content = await loadProductContent();
const { foldChat, rec } = await import(E+'/src/host.js');
const { createProjection } = await import(E+'/src/ui/projection.js');
const { restoreStoredReply } = await import(E+'/src/v4/runtime.js');
const { persistView } = await import(E+'/src/v4/persist_view.js');
const read=(f)=>{let b=fs.readFileSync(f);if(f.endsWith('.gz'))b=gunzipSync(b);const j=JSON.parse(b.toString());return Array.isArray(j)?j:j.chat;};
const med=a=>{a=[...a].sort((x,y)=>x-y);return a[Math.floor(a.length/2)];};
for (const f of ['user30_288.json.gz','user29_287.json.gz','user28_287_trade.json.gz']){
  const orig=read(E+'/tests/v4/fixtures/'+f);
  const withRecipe=orig.filter(m=>rec(m)?.reply_view).length;
  const times=[];let restored=0, folds=0;
  for(let k=0;k<5;k++){
    const chat=structuredClone([orig[0],...persistView(orig.slice(1))]);
    const p=createProjection();p.current(chat);
    const before=p.stats().folds;
    const t=performance.now();restored=0;
    for(let i=0;i<chat.length;i++) if(restoreStoredReply(chat,i,content,p)) restored++;
    times.push(performance.now()-t); folds=p.stats().folds-before;
  }
  console.log(JSON.stringify({f,msgs:orig.length,withRecipe,restored,restore_all_ms_median:+med(times).toFixed(1),note:'before() folds not counted in stats.folds'}));
}
