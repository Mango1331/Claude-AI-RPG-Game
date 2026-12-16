// UI projection (src/ui/projection.js) on a large chat: cold full build, cached read, append of one turn, revision stamp; validateState per render
import fs from 'node:fs';
const ROOT='/home/user/a0/avereth-engine/';
const {createProjection}=await import(ROOT+'src/ui/projection.js');
const {validateState}=await import(ROOT+'src/validate.js');
const {messageEvents}=await import(ROOT+'src/host.js');
const contentMod=await import(ROOT+'src/content.js');
const content=await contentMod.loadContentPack(async n=>JSON.parse(fs.readFileSync(ROOT+'content/'+n,'utf8')));
const chat=fs.readFileSync(process.argv[2],'utf8').split('\n').filter(Boolean).slice(1).map(JSON.parse);
const med=a=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)];
const R={cold:[],cached:[],append:[],revision:[],validate:[],eventsCount:[]};
for(let k=0;k<5;k++){
  const p=createProjection(); const a=chat.slice(0,chat.length-2);
  let t=performance.now(); p.current(a); R.cold.push(performance.now()-t);
  t=performance.now(); p.current(a); R.cached.push(performance.now()-t);
  a.push(chat.at(-2),chat.at(-1));
  t=performance.now(); const h=p.current(a); R.append.push(performance.now()-t);
  t=performance.now(); p.revision(a); R.revision.push(performance.now()-t);
  t=performance.now(); validateState(h.state,content); R.validate.push(performance.now()-t);
  t=performance.now(); a.reduce((n,m)=>n+messageEvents(m).length,0); R.eventsCount.push(performance.now()-t);
}
console.log(JSON.stringify({file:process.argv[2],messages:chat.length,...Object.fromEntries(Object.entries(R).map(([k,v])=>[k+'_ms',+med(v).toFixed(1)]))}));
