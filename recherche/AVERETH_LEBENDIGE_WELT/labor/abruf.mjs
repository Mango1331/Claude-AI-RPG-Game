// Belastungstest an Kopien. Die ergänzten Episoden sind synthetisch und keine Buchungen.
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {performance} from 'node:perf_hooks';
const base=path.resolve(process.argv[2]),mod=p=>import(pathToFileURL(path.join(base,p)).href);
const {load}=await mod('tools/sim/combat.mjs'),content=await load();
const {foldChat}=await mod('src/host.js');
const {turnContext}=await mod('src/engine.js');
const chat=JSON.parse(gunzipSync(readFileSync(path.join(base,'tests/ui/fixtures/scenarios.json.gz')))).scenarios.s10_charakter.chat;
const initial=foldChat(chat).state;
const episode=initial.memories.find(m=>m.kind==='episode');
const opts={input:'How did Ossen die?',lore:false,contextPlan:true,flexBudget:2400,rulesBudget:800,recentTurns:4,outcome:null,situations:[]};
console.log('zusatz,art,bytes_mehr_memories,zeichen,status,kampf,median_ms,p95_ms');
for(const [n,kind] of [[0,'Kontrolle'],[100,'Alltag'],[1000,'Alltag'],[1000,'Ossen'],[3000,'Alltag']]){
 const s=structuredClone(initial);
 // Zugnummer und hier nicht ausgewertete Weltuhr sind kein gespielter Zeitverlauf.
 s.turn=initial.turn+3010;
 for(let i=0;i<n;i++){
  const named=kind==='Ossen';
  s.memories.push({...episode,id:'lab'+i,turn:s.turn-5-i,who:named?['pc','npc.ossen']:['pc'],witnesses:['pc'],seen:['pc'],
   text:named?'Alderwatch: {pc} asks about the old shield of Ossen, entry '+i:'Alderwatch: {pc} checks the price of a sack of barley, entry '+i});
 }
 const data=x=>Buffer.byteLength(JSON.stringify(x.memories));
 const samples=[];
 let text;
 for(let i=0;i<36;i++){
  const t=performance.now();
  text=turnContext(s,content,opts).text;
  if(i>=6)samples.push(performance.now()-t);
 }
 samples.sort((a,b)=>a-b);
 console.log([n,kind,data(s)-data(initial),text.length,+text.includes('Ossen status dead'),+text.includes('Ossen (killed)'),
  ((samples[14]+samples[15])/2).toFixed(2),samples[28].toFixed(2)].join(','));
}
