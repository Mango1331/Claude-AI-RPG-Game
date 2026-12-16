import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E='/home/user/a0/avereth-engine';
const { loadProductContent } = await import(E+'/tests/helpers.js');
const content = await loadProductContent();
const host = await import(E+'/src/host.js');
const { createProjection } = await import(E+'/src/ui/projection.js');
const { persistView } = await import(E+'/src/v4/persist_view.js');
const { renderHud, boardView } = await import(E+'/src/hud.js');
const { worldPanel } = await import(E+'/src/display.js');
const read=(f)=>{let b=fs.readFileSync(f);if(f.endsWith('.gz'))b=gunzipSync(b);const j=JSON.parse(b.toString());return Array.isArray(j)?j:j.chat;};
const med=a=>{a=[...a].sort((x,y)=>x-y);return a[Math.floor(a.length/2)];};
const orig=read(E+'/tests/v4/fixtures/user30_288.json.gz');
const chat=structuredClone([orig[0],...persistView(orig.slice(1))]);
const p=createProjection();p.current(chat);
const ids=chat.map((m,i)=>i).filter(i=>host.rec(chat[i])?.reply_view && !host.rec(chat[i]).panel && !host.rec(chat[i]).hud);
let tf=[],tr=[];
for(let k=0;k<5;k++){let f=0,r=0;
 for(const id of ids){let t=performance.now();const b=p.before(chat,id);const a=p.before(chat,id+1);f+=performance.now()-t;
   t=performance.now();const rv=host.rec(chat[id]).reply_view;worldPanel(b.state,content,{state:a.state,events:host.rec(chat[id]).events});boardView(a.state,content,b.state.last?.outcome?.board);renderHud(a.state,content,rv.mode);r+=performance.now()-t;}
 tf.push(f);tr.push(r);}
const hudLen=renderHud(p.current(chat).state,content,'closed').length;
console.log(JSON.stringify({ids:ids.length,fold_ms_median:+med(tf).toFixed(1),render_ms_median:+med(tr).toFixed(1),hud_html_chars_one_reply:hudLen}));
// HUD html size in current non-compacted messages
const dt=orig.filter(m=>typeof m.extra?.display_text==='string').map(m=>m.extra.display_text.length-(m.mes||'').length);
console.log(JSON.stringify({replies_with_display_text:dt.length,display_overhead_chars_median:med(dt),sum_kb:Math.round(dt.reduce((a,b)=>a+b,0)/1024)}));
