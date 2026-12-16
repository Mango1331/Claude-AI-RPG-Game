import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E='/home/user/a0/avereth-engine';
const { foldChat, rec } = await import(E+'/src/host.js');
const read=(f)=>{let b=fs.readFileSync(f);if(f.endsWith('.gz'))b=gunzipSync(b);const t=b.toString();
  if(f.includes('.jsonl'))return t.trim().split('\n').map(l=>JSON.parse(l)).filter(x=>x.mes!==undefined);
  const j=JSON.parse(t);return Array.isArray(j)?j:j.chat||null;};
for(const f of fs.readdirSync(E+'/tests/v4/fixtures').filter(f=>/^user/.test(f))){
  try{const chat=read(E+'/tests/v4/fixtures/'+f);if(!Array.isArray(chat))continue;
   const ev=chat.reduce((n,m)=>n+(rec(m)?.events?.length||0),0);
   const sys=chat.filter(m=>m.is_system).length, panels=chat.filter(m=>m.extra?.avereth_panel).length, users=chat.filter(m=>m.is_user).length;
   console.log(f, 'msgs',chat.length,'users',users,'is_system',sys,'panels',panels,'events',ev, 'bytes', JSON.stringify(chat).length);
  }catch(e){console.log(f,'ERR',e.message.slice(0,80));}
}
