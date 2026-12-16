// Share of narration.context diagnostics in the saved chat (in extra and in swipe_info copies); what a "keep only last 20" rule would save
import fs from 'node:fs';
const ROOT='/home/user/a0/avereth-engine/';
const {persistView}=await import(ROOT+'src/v4/persist_view.js');
const chat=fs.readFileSync(process.argv[2],'utf8').split('\n').filter(Boolean).slice(1).map(JSON.parse);
const view=persistView(chat);
const size=c=>c.reduce((n,m)=>n+Buffer.byteLength(JSON.stringify(m))+1,0);
const base=size(view);
let kept=0; const replies=view.map((m,i)=>[m,i]).filter(([m])=>!m.is_user&&!m.is_system).map(([,i])=>i);
const last20=new Set(replies.slice(-20));
const strip=(e)=>{ if(!e?.avereth?.narration?.context) return e; const {context,...n}=e.avereth.narration; return {...e,avereth:{...e.avereth,narration:n}}; };
const stripped=view.map((m,i)=>{ if(m.is_user||last20.has(i)) return m; return {...m,extra:strip(m.extra),...(Array.isArray(m.swipe_info)?{swipe_info:m.swipe_info.map(s=>s&&s.extra?{...s,extra:strip(s.extra)}:s)}:{})}; });
const all=view.map(m=>m.is_user?m:{...m,extra:strip(m.extra),...(Array.isArray(m.swipe_info)?{swipe_info:m.swipe_info.map(s=>s&&s.extra?{...s,extra:strip(s.extra)}:s)}:{})});
console.log(JSON.stringify({file:process.argv[2],messages:chat.length,persisted_bytes:base,without_diag_except_last20:size(stripped),saving_pct:+(100*(1-size(stripped)/base)).toFixed(1),without_any_diag:size(all),saving_all_pct:+(100*(1-size(all)/base)).toFixed(1)}));
