// Gebuchte Zustände aus dem Produktkorpus und neue lokale Panels auf Kopien.
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
const root=path.resolve(process.argv[2]),mod=p=>import(pathToFileURL(path.join(root,p)).href);
const {load}=await mod('tools/sim/combat.mjs'),content=await load();
const {atelierModel,allocation}=await mod('src/ui/stage/atelier/model.js');
const {prepareGenerationAsync}=await mod('src/v4/runtime.js');
const {foldChat,turnBlock,messageEvents}=await mod('src/host.js');
const {turnContext}=await mod('src/engine.js');
const {retrieveRelevant}=await mod('src/context.js');
const chat=JSON.parse(gunzipSync(readFileSync(path.join(root,'tests/ui/fixtures/scenarios.json.gz')))).scenarios.s10_charakter.chat;
const settings={engineLore:false,contextBudget:2400,rulesBudget:800,budget:1400,recentTurns:4,contextPlan:true};
const replay=a=>{
 const r=foldChat(JSON.parse(JSON.stringify(a)));
 assert(!r.errors.length&&!r.failures.length);
 return r.state;
};
const lines=(text,re)=>text.split('\n').filter(l=>re.test(l)).map(t=>t.slice(0,171)).join('\n');
for(const u of [45,47,83,85,87]){
 const r=turnBlock(chat,u,content,settings);
 assert(!r.errors.length&&!r.failures.length);
 const changes=messageEvents(chat[u]).filter(x=>/^(skill|class|item\.equipped)/.test(x.t));
 console.log('u',u,changes.map(x=>x.t).join(',')||'-');
 console.log(lines(r.context.text,/^(Alaric —|Skills:|STR |Active class trait|NEW SKILL|CLASS EVOLVED|EVOLVED SKILL|1\. (ACTIVATES|EQUIPS|EVOLVED|CLASS EVOLVED))/));
}
const state=replay(chat),api={state,content,chat,profile:'mage'};
const model=atelierModel(api),initial=structuredClone(state);
const candidate=model.pack.find(x=>x.id==='item.starter_arcane_staff_r2');
const plan=model.project({weapon:candidate.anchor,armor:null});
const assign=allocation(api,{INT:2,VIT:1});
assert.deepEqual(state,initial);
assert(assign.command&&plan.command);
const persist=[...chat];
for(const command of [plan.command,assign.command]){
 const own={is_user:true,mes:command,extra:{}};
 persist.push(own);
 let calls=0;
 const r=await prepareGenerationAsync(persist,content,{type:'normal',settings,llm:()=>{calls++;throw Error('kein Modell erlaubt');}});
 assert.equal(calls,0);
 assert.equal(r.action,'panels');
 const folded=replay(persist);
 assert.equal(folded.turn,initial.turn);
 assert.deepEqual(folded.clock,initial.clock);
 console.log(command.split(' ')[0],messageEvents(own).map(e=>e.t).join(','));
 console.log(lines(turnBlock(persist,persist.length-1,content,settings).context.text,/^(Alaric —|STR )/));
}
const after=replay(persist),sheet=after.entities.pc.sheet;
assert.deepEqual(sheet.equipment,plan.sheet.equipment);
assert.equal(sheet.stats.INT,initial.entities.pc.sheet.stats.INT+2);
assert.equal(sheet.stats.VIT,initial.entities.pc.sheet.stats.VIT+1);
assert.deepEqual(replay(persist.slice(0,-2)),initial);
const probe=(s,input)=>turnContext(s,content,{...settings,input,flexBudget:2400,lore:false,outcome:null,situations:[]}).text;
const calm=probe(after,'I wait.');
assert(calm.includes('Starter Arcane Staff')&&!calm.includes('Skills: Basic Attack'));
console.log('Neutraler Folgeblock',lines(calm,/^(STR |Active class trait|Skills:|Alaric —)/));
const named=probe(after,'I examine Ascendant Flame Lance.');
assert(named.includes('Ascendant Flame Lance P5'));
console.log('Namensbezug',lines(named,/^Skills:/));
console.log('Erinnerungen',state.memories.length,'Zug',state.turn);
for(const input of ['I wait.','Ossen, what supplies should we bring into the Old Crown Catacombs?',
 'I remember the 20 gold registration at Alderwatch.','How did Ossen die?']){
 const t=probe(state,input);
 const rel=retrieveRelevant(state,content,{input,budget:2400,recentTurns:4});
 console.log(input,t.length,rel.items.filter(x=>['episode','memory'].includes(x.item.kind)).map(x=>x.item.kind+x.item.turn).join(','));
 console.log(lines(t,/bring into the Old Crown|20 gold|status: dead|Ossen.*(?:dead|died|NOT PRESENT)|Ossuary Lord/i)||'–');
}
console.log('Gildenrang Atelier / Mitgliedschaft / Kontext',model.pc.guild,state.guild.membership.rank,probe(state,'I wait.').match(/Guild (\w+) \| HP/)?.[1]);
for(const gap of [0,5,50,500]){
 const s=structuredClone(state);
 s.turn+=gap; // Nur die Rückholschwelle isolieren. Keine simulierte Lebensgeschichte.
 const t=probe(s,'How did Ossen die?');
 console.log('Abstand +',gap,'Status / Kampferinnerung / alter Faden',t.includes('Ossen status dead'),t.includes('Ossen (killed)'),t.includes('Ossen wants to split'));
}
