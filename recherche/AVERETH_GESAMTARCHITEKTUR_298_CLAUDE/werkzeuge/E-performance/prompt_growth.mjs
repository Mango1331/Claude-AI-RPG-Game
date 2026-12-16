import fs from 'node:fs';
const rows=JSON.parse(fs.readFileSync(process.argv[2]));
const N=Math.max(...rows.map(r=>r.i)); const bins=5;
const med=a=>{const s=a.filter(Number.isFinite).sort((x,y)=>x-y);return s.length?s[Math.floor(s.length/2)]:null;};
console.log('bin(i) | prep_engine_ms | reply_engine_ms | reply_folds_ms | narrator_block_chars | plan_sys | plan_user | extract_sys | extract_user (medians)');
for(let b=0;b<bins;b++){
  const lo=Math.floor(N*b/bins), hi=Math.floor(N*(b+1)/bins);
  const R=rows.filter(r=>r.i>lo && r.i<=hi);
  const P=R.filter(r=>r.phase==='prepare'), X=R.filter(r=>r.phase==='reply');
  const q=(rs,p,k)=>rs.flatMap(r=>r.reqs.filter(x=>x.purpose===p).map(x=>x[k]));
  console.log(`${lo+1}-${hi}`,'|',med(P.map(r=>r.engine_ms)),'|',med(X.map(r=>r.engine_ms)),'|',med(X.map(r=>r.fold_ms)),'|',med(P.map(r=>r.ctx_chars)),'|',med(q(P,'plan','sys')),'|',med(q(P,'plan','user')),'|',med(q(X,'extract','sys')),'|',med(q(X,'extract','user')));
}
