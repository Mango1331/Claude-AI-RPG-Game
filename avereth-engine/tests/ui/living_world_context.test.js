import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {loadProductContent} from '../helpers.js';
import {turnBlock,foldChat} from '../../src/host.js';
import {turnContext} from '../../src/engine.js';
import {atelierModel} from '../../src/ui/stage/atelier/model.js';
import {prepareGenerationAsync} from '../../src/v4/runtime.js';

const content=await loadProductContent();
const chat=JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz',import.meta.url)))).scenarios.s10_charakter.chat;
const state=foldChat(chat).state;
const model=atelierModel({content,chat,state,profile:'mage'});
const settings={contextBudget:2400,rulesBudget:800,recentTurns:4,engineLore:false};
const block=(a,i=a.length-1)=>turnBlock(a,i,content,settings).context.text;

test('Current rank and historical companion memory use the same active branch as the atelier',()=>{
 assert.equal(model.pc.guild,'Proven');
 assert.match(block(chat,87),/Guild Proven/);
 const early=foldChat(chat,26).state;
 assert.equal(early.guild.membership.rank,'Novice');
 const recall=turnContext(state,content,{input:'How did Ossen die?',lore:false,contextPlan:true,flexBudget:2400,outcome:null,situations:[]}).text;
 assert.match(recall,/Ossen \(killed\)/);
 assert.doesNotMatch(recall,/Open thread .*Ossen wants/);
 assert.match(recall,/Historical.*Ossen wants/);
 assert.equal(block(chat,85).match(/CLASS EVOLVED/g)?.length,1);
 assert.match(block(chat,83),/Ascendant Flame Lance P5/);
 assert.doesNotMatch(block(chat,83),/EVOLVED SKILL — booked/);
});

test('Panel receipts are transient and replayable, preview and reverted messages have no effect',async()=>{
 const candidate=model.pack.find(x=>x.id==='item.starter_arcane_staff_r2');
 const plan=model.project({weapon:candidate.anchor,armor:null});
 const probe=a=>block([...a,{is_user:true,mes:'I examine my staff.',extra:{}}]);
 assert.doesNotMatch(probe(chat),/OUTFIT CHANGE/);
 const msgs=structuredClone(chat);
 msgs.push({is_user:true,mes:plan.command,extra:{}});
 const r=await prepareGenerationAsync(msgs,content,{type:'normal',settings,llm:()=>assert.fail()});
 assert.equal(r.action,'panels');
 const t=probe(msgs);
 assert.match(t,/OUTFIT CHANGE.*Starter Arcane Staff/);
 assert.equal(probe(JSON.parse(JSON.stringify(msgs))),t);
 assert.doesNotMatch(probe(msgs.slice(0,-1)),/OUTFIT CHANGE/);
});
