// Bytes per message in the saved chat: text, extra.avereth (by field), swipe copies, other fields
import fs from 'node:fs';
const file=process.argv[2];
const L=fs.readFileSync(file,'utf8').split('\n').filter(Boolean); const chat=L.slice(1).map(JSON.parse);
const B=s=>Buffer.byteLength(typeof s==='string'?s:JSON.stringify(s??null));
const agg={user:{n:0,line:0,mes:0,avereth:0,swipe_info:0,swipes:0,other:0,fields:{}},reply:{n:0,line:0,mes:0,avereth:0,swipe_info:0,swipes:0,other:0,fields:{}}};
const cum=[];
let total=B(L[0]);
for(const [i,m] of chat.entries()){
  const k=m.is_user?'user':'reply'; const A=agg[k]; A.n++;
  const line=Buffer.byteLength(L[i+1]); A.line+=line; total+=line+1; cum.push([i+1,total]);
  A.mes+=B(m.mes); const r=m.extra?.avereth; A.avereth+=r?B(r):0;
  if(r) for(const [f,v] of Object.entries(r)) A.fields[f]=(A.fields[f]||0)+B(v);
  A.swipe_info+=m.swipe_info?B(m.swipe_info):0; A.swipes+=m.swipes?B(m.swipes):0;
  const {mes,extra,swipe_info,swipes,...rest}=m; const {avereth,...extraRest}=extra||{}; A.other+=B(rest)+B(extraRest);
}
const out={file,messages:chat.length,file_bytes:total};
for(const [k,A] of Object.entries(agg)) out[k]={n:A.n,bytes_per_msg:Math.round(A.line/A.n),mes:Math.round(A.mes/A.n),avereth:Math.round(A.avereth/A.n),swipe_info:Math.round(A.swipe_info/A.n),swipes:Math.round(A.swipes/A.n),other:Math.round(A.other/A.n),top_fields:Object.entries(A.fields).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([f,v])=>f+':'+Math.round(v/A.n))};
out.growth=cum.filter((x,j)=>j%Math.ceil(chat.length/8)===0||j===chat.length-1).map(([n,b])=>n+':'+Math.round(b/1024)+'KB');
console.log(JSON.stringify(out,null,1));
