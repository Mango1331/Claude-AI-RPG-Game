import fs from 'node:fs';
const files=process.argv.slice(2); const pts={plan:[],extract:[]};
for(const f of files){ for(const l of fs.readFileSync(f,'utf8').split('\n').filter(Boolean).slice(1)){ const m=JSON.parse(l); const r=m.extra?.avereth; if(!r) continue;
  for(const c of [...(r.plan?.llm||[]),...(r.extraction?.llm||[])]) { const k=/^plan/.test(c.purpose)?'plan':/^extract/.test(c.purpose)?'extract':null; if(k&&c.ms&&c.prompt) pts[k].push([c.prompt,c.completion||0,c.ms]); } } }
// OLS ms ~ a + b*prompt + c*completion (normal equations, 3x3)
function ols(P){ const X=P.map(([p,c])=>[1,p/1000,c]), y=P.map(x=>x[2]/1000); const n=3; const A=Array.from({length:n},()=>Array(n).fill(0)), b=Array(n).fill(0);
  for(let i=0;i<X.length;i++){ for(let r=0;r<n;r++){ b[r]+=X[i][r]*y[i]; for(let c=0;c<n;c++) A[r][c]+=X[i][r]*X[i][c]; } }
  for(let i=0;i<n;i++){ let mx=i; for(let r=i+1;r<n;r++) if(Math.abs(A[r][i])>Math.abs(A[mx][i])) mx=r; [A[i],A[mx]]=[A[mx],A[i]]; [b[i],b[mx]]=[b[mx],b[i]]; for(let r=0;r<n;r++){ if(r===i) continue; const f=A[r][i]/A[i][i]; for(let c=i;c<n;c++) A[r][c]-=f*A[i][c]; b[r]-=f*b[i]; } }
  const beta=b.map((v,i)=>v/A[i][i]); const yh=X.map(x=>x.reduce((s,v,i)=>s+v*beta[i],0)); const my=y.reduce((a,c)=>a+c,0)/y.length;
  const r2=1-y.reduce((s,v,i)=>s+(v-yh[i])**2,0)/y.reduce((s,v)=>s+(v-my)**2,0); return {n:P.length,intercept_s:+beta[0].toFixed(2),s_per_1k_prompt:+beta[1].toFixed(3),s_per_completion_token:+beta[2].toFixed(4),r2:+r2.toFixed(2)}; }
const corr=(a,b)=>{const ma=a.reduce((x,y)=>x+y)/a.length,mb=b.reduce((x,y)=>x+y)/b.length;let s=0,sa=0,sb=0;for(let i=0;i<a.length;i++){s+=(a[i]-ma)*(b[i]-mb);sa+=(a[i]-ma)**2;sb+=(b[i]-mb)**2;}return +(s/Math.sqrt(sa*sb)).toFixed(2);};
for(const k of Object.keys(pts)){ const P=pts[k]; console.log(k,JSON.stringify(ols(P)),'corr(prompt,ms)',corr(P.map(x=>x[0]),P.map(x=>x[2])),'corr(completion,ms)',corr(P.map(x=>x[1]),P.map(x=>x[2])),'prompt range',Math.min(...P.map(x=>x[0])),Math.max(...P.map(x=>x[0]))); }
