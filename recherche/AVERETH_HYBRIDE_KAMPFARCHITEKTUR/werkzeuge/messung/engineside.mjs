import fs from 'node:fs';
const sets={IIB:['iib.mara','iib.linn','iib.ivo'],FIX:['u20_270','u21_276','u22_277','u24_283','u26_286','u28_287','u29_287','u30_288']};
const out={};
for(const [k,srcs] of Object.entries(sets)){
  const byCat={};
  for(const s of srcs){const d=JSON.parse(fs.readFileSync('turns.'+s+'.json'));
    for(const t of d.turns.filter(t=>t.cat!=='none')){
      const b=byCat[t.cat]??={n:0,user:{},replyEngine:{}};
      b.n++;
      for(const e of t.userEvents) b.user[e]=(b.user[e]||0)+1;
      const added={}; for(const e of (t.xcf?.added||[])) added[e.t]=(added[e.t]||0)+1;
      for(const e of t.replyEvents){ if(['extract.applied','delta.rejected'].includes(e)) continue; if(added[e]>0){added[e]--;continue;} b.replyEngine[e]=(b.replyEngine[e]||0)+1; }
    }}
  out[k]=byCat;
}
fs.writeFileSync('engineside.json',JSON.stringify(out,null,1));
for(const [k,v] of Object.entries(out)) for(const [c,b] of Object.entries(v)) console.log(k,c,b.n,'USER',JSON.stringify(b.user),'\n    REPLY-ENGINE',JSON.stringify(b.replyEngine));
