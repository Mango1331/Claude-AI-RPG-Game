import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {emptyState,applyEvent} from '../../src/state.js';
import {startCampaign} from '../../src/engine.js';
import { resolveCommandsLegacy as resolveCommands } from './finance_legacy.js'; // Build .142: pre-cmd-1.8 scripted commands
const c=await loadProductContent();
const offer={id:'offer.test',seller:'npc.smith',at:'loc.shop',status:'open',canon:false,lines:[{id:'sword',what:'fine F-Rank sword',kind:'goods',qty:1,price_gold:140},{id:'armor',what:'fine F-Rank plate armor',kind:'goods',qty:1,price_gold:72}]};
// Handel Stufe 3: die Wortprüfung der Auswahl (trade.js acceptanceWhy/selectionWhy) und die Vorab-Einwilligung (buy any_price/max_gold, R5)
// sind entfernt; ihre Tests mit ihnen. Die Zeilenwahl ist Planner-Vertrag (BOOK-Zeile); geprüft bleibt die Buchung der gewählten Zeile.
const accept=(quote,lines)=>({seq:1,type:'offer.accept',offer:offer.id,quote,lines,qty:null});
function state(){const s=emptyState();startCampaign(c,{runtime:'v4',ruleset:2,seed:11}).forEach(e=>applyEvent(s,e));s.scene.at='loc.shop';s.places['loc.shop']={id:'loc.shop',name:'shop',kind:'interior'};s.entities['npc.smith']={id:'npc.smith',kind:'npc',name:'Alda',at:s.scene.at,status:'alive'};s.scene.present=['npc.smith'];s.entities.pc.sheet.gold=1000;return s;}
function run(s,command){const events=[];const ctx=resolveCommands(s,c,[command],e=>{events.push(e);applyEvent(s,e);},{c:true,msg:20});return {ctx,events,s};}
// .135: a separate comment about another article is not an order for it.
const singleWithComment = "I'll buy the sword. The armor is too expensive.";
test('single order plus comment buys exactly the selected sword',()=>{const s=state();s.offers[offer.id]=structuredClone(offer);const r=run(s,accept(singleWithComment,['sword']));assert.equal(s.entities.pc.sheet.gold,860);assert.equal(r.events.filter(e=>e.t==='object.created').length,1);assert.match(r.events.find(e=>e.t==='object.created').d.object.name,/sword/);});
// .136: an explicit imperative adds an article, unlike a comment about it.
