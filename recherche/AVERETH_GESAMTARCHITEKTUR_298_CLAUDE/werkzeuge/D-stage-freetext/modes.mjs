import fs from 'node:fs';import { gunzipSync } from 'node:zlib';
const E='/home/user/a0/avereth-engine';
const read=(f)=>{let b=fs.readFileSync(f);if(f.endsWith('.gz'))b=gunzipSync(b);const t=b.toString();
  if(f.includes('.jsonl'))return t.trim().split('\n').map(l=>JSON.parse(l)).filter(x=>x.mes!==undefined);
  const j=JSON.parse(t);return Array.isArray(j)?j:j.chat;};
const files=['user20_270.json.gz','user21_276_full.jsonl.gz','user22_277.jsonl.gz','user24_originals.json.gz','user26_286_originals.json.gz','user28_287_trade.json.gz','user29_287.json.gz','user30_288.json.gz'];
const c={};let users=0,hash=0,free=0;
for(const f of files){for(const m of read(E+'/tests/v4/fixtures/'+f)){if(!m.is_user||m.avereth_inactive)continue;users++;const ai=m.extra?.avereth_action_input;
 if(ai){const k=ai.mode+(ai.generated?':generated':':own_text');c[k]=(c[k]||0)+1;} else if(/^\s*#/.test(m.mes))hash++; else free++;}}
console.log(JSON.stringify({users,free,hash,hud:c}));
// also scenarios fixture + live runner?
