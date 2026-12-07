import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
const [base, docs] = process.argv.slice(2);
const mod = file => import(pathToFileURL(path.resolve(base, file)));
const { content, playTurn, archivedAnswers, archivedReport, proseOf } = await mod('tests/helpers/movement_chain.js');
const { foldChat } = await mod('src/host.js');
const { tradeDraft, saleStock } = await mod('src/trade_input.js');
const { validateActionSelection, actionPrefix } = await mod('src/action_input.js');
const { prepareGenerationAsync } = await mod('src/v4/runtime.js');
const load = d => fs.readFileSync(path.resolve(docs,'testrun_10b',d,'originals/chat.jsonl'),'utf8').trim().split('\n').map(l=>JSON.parse(l)).filter(x=>'mes' in x);
const u25=load('user-20261203-033638-284'),u24=load('user-20261202-204327-283'),u22=load('user-20261130-195255-277');
const step=(c,i,prefix=c.slice(0,i),swipe=null)=>playTurn(prefix,c[i],proseOf(c[i+1],swipe),{extract:archivedAnswers(c[i+1],swipe)});
function details(t) {
 const after=foldChat(t.chat),saved=foldChat(JSON.parse(JSON.stringify(t.chat))),before=foldChat(t.chat,t.u);
 assert.deepEqual(after.errors,[]);assert.equal(JSON.stringify(saved.state),JSON.stringify(after.state));assert.deepEqual(foldChat(t.chat.slice(0,t.u)).state,before.state);
 const s=after.state,r=t.chat[t.x].extra.avereth,p=t.chat[t.u].extra.avereth;
 return {at:s.scene.at,focus:s.scene.focus,who:s.scene.present,actors:Object.keys(s.encounter?.combatants||{}),cp:s.entities.pc.sheet.coin_cp,x:r?.extraction?.status,calls:t.asked,denied:r?.rejected?.map(d=>[d.type,d.rule]),out:p.events?.find(e=>e.t==='outcome.recorded')?.d.outcome?.resolutions?.map(q=>[q.type,q.status,q.reason]),actions:p.events?.filter(e=>['encounter.started','encounter.ended','guild.registered','coin.changed','damage.applied','xp.awarded'].includes(e.t)).map(e=>e.t)};
}
const log=(k,v)=>console.log(k,JSON.stringify(v));
for (const [k,c,i,sw] of [['u25 first',u25,17,0],['u25 active',u25,17,1],['u25 mouth',u25,21,1],['u24 shop',u24,61,null],['u22 desk',u22,7,null],['u22 part3',u22,39,null],['u22 part4',u22,41,null]]) {
 try{
  const t=await step(c,i,undefined,sw);log(k,details(t));let s=foldChat(t.chat).state;
  if(k==='u25 active') { const next=await step(u25,19,t.chat);log('active next original',details(next)); }
  if(k==='u25 mouth') { const wolf=Object.values(s.entities).find(x=>x.kind==='creature' && /wolf/i.test(x.species));log('mouth wolf selection',validateActionSelection({id:'matrix',kind:'attack',skill:'warrior.quick_slash',approach:false,target:wolf?.id},s,content)); }
  if(k==='u22 desk') {const next=await step(u22,9,t.chat);log('registration original',details(next));}
  if(k==='u22 part3') {const next=await step(u22,41,t.chat);log('next part original',details(next));}
  if(k==='u22 part4') {log('dungeon denied nonexistent',validateActionSelection({id:'matrix',kind:'attack',skill:'mage.basic_attack',approach:false,target:'mon.invented_decoy'},s,content));const next=await step(u22,43,t.chat);log('next enemy original',details(next));}
  if(k==='u24 shop') {const shop='npc.physiker_tanners_row';const stock=saleStock(s,content);const item=stock.find(x=>x.kind==='resource') || stock[0];const draft=tradeDraft(s,content,{kind:'trade.ask',party:shop,rows:[{id:item.id,units:1}]});const chat=structuredClone(t.chat),text='What will you pay for this?';const sel={id:'matrix',...draft.selection};const input={v:1,id:'matrix-input',revision:1,base_revision:actionPrefix(chat),mode:'hud_roleplay',selection:sel,text,label:draft.label};chat.push({is_user:true,mes:text,extra:{avereth_action_input:input}});await prepareGenerationAsync(chat,content,{llm:async q=>{throw Error('unexpected '+q.purpose)}});const latter=foldChat(chat).state;log('shop follow HUD applied',{decision:latter.decisions.at(-1),coins:latter.entities.pc.sheet.coin_cp,stillHeld:!!saleStock(latter,content).find(x=>x.id===item.id),events:chat.at(-1).extra.avereth.events.map(e=>e.t)});const choices=[{kind:'trade.ask',party:shop,rows:[{id:item.id,units:1}]},{kind:'trade.ask',party:shop,rows:[{id:item.id,units:100001}]},{kind:'trade.ask',party:'npc.unknown',rows:[]}];for(const choice of choices){const r=tradeDraft(s,content,choice);log('trade HUD', {party:choice.party,rows:choice.rows,ok:r.ok,message:r.reason||r.label});} }
 } catch(e) {log(k+' failed',e.message);}
}
