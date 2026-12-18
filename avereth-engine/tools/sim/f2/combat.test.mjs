import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { spawn } from '../tactics/situation.mjs';
import { Dice } from '../../../src/rng.js';
import { attackAction, combatSlot, damagePreview, initEncounter, orderedPhase } from '../../../src/combat.js';
import { validateActionSelection } from '../../../src/action_input.js';
import { playerTurn } from '../../../src/engine.js';
import { combatSkillInfo } from '../../../src/ui/model/combat_view.js';
import { viewOf, newMemory } from '../tactics/view.mjs';

async function setup(combat={}, {cls='warrior',kit='single',band='ENGAGED',seed=13}={}) {
    const fe={belt:true,arsenal:{},combat:{gap:2,resolve:1,...combat}};
    const {c}=await loadEngine({id:'f2-combat',patches:[{target:'rules.json:fe',set:fe}]});
    const adv=createAdventurer(c,{cls,level:6,kit,potions:{hp:1}},{seed});
    const {ids:[id]}=spawn(adv,{tag:'trial',band,foes:[{anchor:'goblin',level:12}]});
    const state=adv.s, dice=Dice.from(state);
    const enc=state.encounter=initEncounter(state,c,dice,{actor:'pc',target:id,engage:true},[{id}],'trial',{c:true});
    enc.current='pc';
    enc.round=1;
    enc.turn_index=enc.order.indexOf('pc');
    const ctx={enc,state,dice,content:c,c:true};
    return {ctx,state,c,id,dice,pc:enc.combatants.pc,
        preview:(skill,opening=false)=>damagePreview(enc,c,id,state,{opening}).find(x=>x.skill===skill),
        hit:(skill,extra)=>attackAction(ctx,'pc',id,skill,extra)};
}

test('F2 physical base cost and power are indexed once for the card, HUD, policy and actual hit',async()=>{
    const s='warrior.basic_attack', old=await setup(), active=await setup({basicCost:0,basicBase:8});
    const {c,pc,hit,state}=active;
    assert.equal(combatSkillInfo(state,c,s).amount,0);
    assert.equal(c.skills.get('weapon.strike').cost.amount,0);
    assert.equal(c.skills.get('weapon.unarmed_blow').attack.base,7);
    assert.equal(c.skills.get('mage.basic_attack').attack.base,4);
    assert.match(c.skills.get(s).source_text,/Cost: 0 STA/);
    const v=viewOf(state,c,{memory:newMemory()});
    assert.equal(v.skills.find(k=>k.id===s).cost.amount,0);
    pc.current.sta=0;
    assert.ok(active.preview(s).min>old.preview(s).min);
    const r=hit(s);
    assert.equal(r.cost,undefined);
    assert.equal(r.raw,old.hit(s).raw+4);
    assert.equal(old.c.skills.get(s).cost.amount,5);
    assert.equal(old.c.skills.get(s).attack.base,4);
});

test('F2 Guard competes with a drink or a step, consumes real STA and never moves the hero',async()=>{
    const config={guardMinor:true,guardCost:8,guardScale:0.25};
    const {ctx,state,c,id,pc}=await setup(config);
    const guard={kind:'skill',skill:'warrior.guard'};
    const attack={kind:'attack',skill:'warrior.basic_attack',target:id};
    assert.equal(combatSlot(guard,c,state),'minor');
    assert.equal(combatSlot(guard,(await setup()).c,state),'major');
    assert.equal(combatSlot({kind:'skill',skill:'mage.arcane_ward'},c,state),'major');
    assert.ok(orderedPhase(ctx,[guard,{kind:'item',item:'obj.sim.hp.pc'}]).illegal);
    assert.ok(orderedPhase(ctx,[guard,{kind:'move',dir:'away'}]).illegal);
    const selection={id:'both',kind:'phase',steps:[{id:'a',...guard},{id:'b',...attack}]};
    const check=validateActionSelection(selection,state,c);
    assert.ok(check.ok,check.reason);
    const turn=playerTurn(state,c,'test',{intent:check.mapped.intent,c:true});
    const [g,a]=turn.outcome.records.filter(r=>r.actor==='pc');
    assert.equal(g.phase_slot,'minor');
    assert.equal(g.cost.amount,8);
    assert.equal(g.move,undefined);
    assert.equal(a.phase_slot,'major');
    assert.equal(a.cost.before,pc.current.sta-8);
    assert.match(g.effects[0],/DEF \+7 /);
    pc.current.sta=8;
    const before=JSON.stringify(ctx.enc);
    assert.ok(orderedPhase(ctx,[guard,attack]).illegal);
    assert.equal(JSON.stringify(ctx.enc),before);
});

test('F2 attack distance and Evasive Step use the indexed skill in the movement and defence pipeline',async()=>{
    const s='warrior.stormstep', opt={kit:[s,'warrior.guard'],band:'MEDIUM'};
    const active=await setup({approach:false},opt), old=await setup({},opt);
    assert.ok(active.hit(s,{move:'closer'}).illegal);
    assert.ok(old.hit(s,{move:'closer'}).strikes.length);
    const rogue=await setup({stepPct:35},{cls:'rogue'});
    const r=orderedPhase(rogue.ctx,[{kind:'attack',skill:'rogue.basic_attack',target:rogue.id},{kind:'skill',skill:'rogue.evasive_step',dir:'away'}]);
    assert.match(r.records.at(-1).effects.join(' '),/-35%/);
    assert.match(rogue.c.skills.get('rogue.evasive_step').source_text,/35%/);
});

test('F2 crit tuning preserves the original, separates technique, PER and ambush, and uses the same preview',async()=>{
    const skill='rogue.twin_fang', opt={cls:'rogue',kit:[skill,'rogue.evasive_step']};
    const old=await setup({},opt), active=await setup({critScale:125,twinScale:65,ambushRoll:false},opt);
    assert.equal(old.preview(skill).crit_chance,0.19);
    assert.equal(active.preview(skill).crit_chance,0.16); // 18 × 1.25 × .65 + 1 PER
    const n=active.dice.n;
    assert.equal(active.preview(skill,true).crit_chance,undefined);
    const shots=active.hit(skill,{opening:true}).strikes;
    assert.equal(shots.length,2);
    assert.ok(shots.every(s=>s.crit.multiplier===1.5 && !s.crit_roll));
    assert.equal(active.dice.n,n+2);
});

test('F2 the skill card and the normal attack preview agree about a regular critical roll',async()=>{
    const { skillDetails }=await import('../../../src/commands.js');
    const {state,c,preview}=await setup({critScale:125});
    const card=skillDetails(state,c,'Heavy Slash');
    assert.doesNotMatch(card,/no Hit or Crit roll/);
    const p=preview('warrior.heavy_slash');
    assert.ok(card.includes(Math.round(100*p.crit_chance)+'% crit ×'+p.crit_multiplier));
});

test('F2 tactical mobile supplies a real direction for Evasive Step only after the observed hit',async()=>{
    const { policyOf }=await import('../tactics/policies.mjs');
    const risk={fleeAt:0.1,potionAt:0.2};
    const foe={id:'foe',band:'ENGAGED',hp:100,meanHit:20,maxHit:20,dealt:20,struckLastRound:true};
    const v={me:{hp:180,maxHp:180,sta:90},foes:[foe],skills:[
        {id:'rogue.basic_attack',attack:true,range:'ENGAGED'},
        {id:'rogue.evasive_step',defensive:true,slot:'minor',reposition:true,cost:{resource:'sta',amount:5},guard:{pct:35}}
    ],potions:{},potionIds:{},rejected:[]};
    const api={legal:()=>({ok:true}),preview:()=>[{skill:'rogue.basic_attack',min:27,max:31,strikes:1}]};
    const choose=mobile=>policyOf({risk,tactics:{policy:'tactical',mobile}})(v,api);
    assert.equal(choose(false).phase,undefined);
    assert.equal(choose(true).phase[1].dir,'away');
    foe.struckLastRound=false;
    assert.equal(choose(true).phase,undefined);
});

test('F2 Guard as a secondary defence requires an actual enemy attack, in either order',async()=>{
    const {noteUse}=await import('../../../src/skills.js');
    for(const first of [true,false]){
        const {ctx,id}=await setup({guardMinor:true});
        const g={kind:'skill',skill:'warrior.guard'};
        const a={kind:'attack',skill:'warrior.basic_attack',target:id};
        const t=orderedPhase(ctx,first?[g,a]:[a,g]);
        assert.equal(t.records.length,2);
        const pp=ctx.enc.pp;
        assert.ok(!pp.used[g.skill]);
        noteUse(ctx,{actor:id,kind:'attack',strikes:[{target:'pc',final:2}]});
        assert.equal(pp.used[g.skill],'a defense under attack');
        assert.ok(pp.marks[g.skill].includes('layered'));
        assert.ok(pp.used[a.skill]);
    }
});
