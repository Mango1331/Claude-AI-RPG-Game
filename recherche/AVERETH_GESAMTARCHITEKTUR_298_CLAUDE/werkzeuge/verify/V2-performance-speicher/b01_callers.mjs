// V2: Welche Aufrufer erzeugen die Fakten-Scans? (Stack-Stichprobe je Scan)
import fs from 'node:fs';
const ENG='/home/user/a0/avereth-engine/';
const host=await import(ENG+'src/host.js');
const { loadProductContent } = await import(ENG+'tests/helpers.js');
const { buildCatalog, extractorCatalog } = await import(ENG+'src/v4/catalog.js');
const content = await loadProductContent();
const file=process.argv[2];
const chat=fs.readFileSync(file,'utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l)).slice(1);
const st=host.foldChat(chat,chat.length).state;
const facts=st.facts, ov=Object.values; const by={};
Error.stackTraceLimit=12;
Object.values=function(o){ if(o===facts){ const fr=new Error().stack.split('\n').slice(2).map(l=>l.trim().replace(/^at /,'').replace(/\(file:\/\/\/home\/user\/a0\/avereth-engine\//,'(')).filter(l=>!/knowledge\.js/.test(l)).slice(0,3).join(' <- '); by[fr]=(by[fr]||0)+1;} return ov(o); };
buildCatalog(st,content,{c:true,known:true});
try{extractorCatalog(st,content,{c:true});}catch(e){}
Object.values=ov;
for(const [k,v] of Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,12)) console.log(v,k);
