import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,loadProductContent} from '../helpers.js';
import {startClasses,startStyles} from '../../src/content.js';
import {weaponAttackOf} from '../../src/derived.js';
import {duel,duels,galleryMoves} from '../../tools/stage_gallery/duels.mjs';
import {battleScore,combatResult,stageSlots} from '../../src/ui/stage/combat-timeline.js';
import {motionOf,recipeFor,phaseAt} from '../../src/ui/stage/combat-recipes.js';
import {bank} from '../../src/ui/stage/sfx-bank.js';
import {demoDefinitions} from './stage_recipes_fixtures.js';

import {evolution} from '../../tools/figures/scores.mjs';
import {atelierModel} from '../../src/ui/stage/atelier/model.js';
import {practiceScore} from '../../src/ui/stage/atelier/vorschau.js';
import {developSkill,STEP_ORDER} from '../../src/skill_composer.js';

const content=await loadProductContent();
const ruleset=content.start.ruleset;
const classes=startClasses(content,ruleset);
const arsenal=content.rules.fe?.arsenal;
const expected=arsenal ? 24 : 21;
const starters=classes.flatMap(c=>galleryMoves(content,c.id));

function fixture(id,definition=null) {
    const {api,record,skill,result}=duel(content,id,{definition});
    const score=battleScore(result);
    const slots=stageSlots(result.cast,score);
    assert.deepEqual(score,battleScore(combatResult(api)));
    assert.deepEqual(score.flatMap(b=>b.hits.map(h=>[h.target,h.before,h.after])),
        (record.strikes || []).map(h=>[h.target,h.hp_before,h.hp_after]));
    assert.deepEqual(score.flatMap(b=>b.e.cost?[b.e.cost]:[]),record.cost?[record.cost]:[]);
    return {api,record,skill,score,result,slots,actions:score.filter(b=>b.e.skill===id)};
}

function checkBeat(b) {
    const {recipe:r,duration,contact}=b;
    assert.equal(r.contact,contact);
    assert.equal(r.duration,duration);
    assert.ok(0<r.windup && r.windup<contact && contact<duration);
    assert.equal(phaseAt(b,0),'windup');
    assert.equal(phaseAt(b,r.windup),'flight');
    assert.equal(phaseAt(b,contact),'impact');
    assert.equal(phaseAt(b,duration-1),'fall');
    assert.equal(r.peak,(r.projectile?r.windup:contact)/duration);
    for(const key of [r.charge,r.sound,r.impact]) if (key) assert.ok(Object.hasOwn(bank,key),key);
    assert.equal(!!r.impact,b.hits.length>0);
}

test('B4 | every classic gallery action has its own gesture, clock and real receipt',()=>{
    assert.deepEqual(classes.map(c=>c.id),['warrior','mage','rogue']);
    assert.equal(starters.length,expected);
    if(arsenal) for(const id of ['warrior.stormstep','mage.thunderstone','rogue.twin_fang'])
        assert.ok(starters.includes(id),id);
    const shapes=new Set(),clocks=new Set();
    for(const id of starters) {
        const {actions,score,record,slots,skill}=fixture(id);
        if(id==='rogue.twin_fang') {
            assert.equal(skill.strikes,2);
            assert.equal(actions.length,record.strikes[0].defeated ? 1 : 2);
            assert.equal(actions.length,record.strikes.length);
            assert.deepEqual(actions.map(a=>a.recipe.variant),['falling','rising'].slice(0,actions.length));
            assert.ok(actions.every(a=>a.recipe.pose==='fang' && a.hits.length===1 && a.recipe.count===actions.length));
            if(actions.length===2){
                assert.equal(actions[1].e.cost,null);
                assert.equal(actions[1].hits[0].before,actions[0].hits[0].after);
                assert.ok(actions[1].recipe.windup<actions[0].recipe.windup);
            }
        } else assert.equal(actions.length,1,id);
        const [b]=actions;
        if(id==='mage.thunderstone'){
            assert.equal(skill.attack.damage_type,'physical');
            assert.equal(skill.attack.uses,'MATK');
            assert.equal(b.recipe.fx,'stone');
            assert.equal(b.recipe.parts.core,'shard');
            assert.equal(b.recipe.parts.path,'high');
            assert.equal(b.recipe.projectile,true);
        }
        if(id==='warrior.stormstep')assert.equal(b.recipe.fx,'storm');
        assert.equal(b.recipe.source,'fixed',id);
        assert.equal(b.recipe.id,id);
        assert.equal(b.recipe.pose,b.recipe.fx);
        shapes.add(b.recipe.fx);
        clocks.add([b.recipe.windup,b.contact,b.duration].join('/'));
        score.forEach(checkBeat);
        const mobility=skill.effects?.some(e=>e.kind==='reposition');
        const area=skill.effects?.some(e=>e.kind==='area');
        assert.equal(b.recipe.area,!!area,id);
        assert.equal(b.hits.length,area?2:skill.attack?1:0,id);
        if (mobility || skill.range?.extra_band) {
            assert.equal(slots.trips.size,1,id);
            const [trip]=slots.trips.values();
            const p=record.move || record;
            assert.deepEqual(trip.map(q=>q.x),[p.from,p.to]);
            assert.equal(b.e.kind,mobility?'path':'attack');
            assert.equal(score.length,mobility?1:2);
        } else assert.equal(slots.trips.size,0,id);
    }
    assert.equal(shapes.size,expected);
    assert.equal(clocks.size,expected);
});

test('B4 | all ruleset weapon attacks and visible prop variations resolve explicitly',()=>{
    const families={bow:'bow',melee:'slash',heavy_melee:'heavy',precision:'cut',focus:'thrust'};
    const props={bow:'bow',melee:'sword',heavy_melee:'axe',precision:'knife',focus:'staff'};
    for (const [family,fx] of Object.entries(families)) {
        const equipment={weapon:{slot:'weapon',family}};
        const w=classes.map(c=>weaponAttackOf({class:c.id,equipment},content,ruleset)).find(Boolean);
        assert.equal(w.skill.id,content.weaponAttacks[family]);
        const [b]=battleScore({cast:[{id:'pc',weapon:props[family]}],timeline:[
            {kind:'attack',actor:'pc',skill:w.skill.id},{kind:'hit',actor:'pc',target:'a'}]});
        assert.equal(b.recipe.source,'fixed');
        assert.equal(b.recipe.fx,fx);
        checkBeat(b);
    }
    // All three class basics already allow unarmed. The dedicated blow
    // remains renderable for other encounters but is not a fourth PC option.
    const equipment={weapon:{slot:'weapon',family:'unarmed'}};
    for (const c of classes) assert.equal(weaponAttackOf({class:c.id,equipment},content,ruleset),null);
    assert.equal(recipeFor({kind:'attack',skill:content.weaponAttacks.unarmed}).fx,'fist');
    assert.equal(recipeFor({kind:'attack',skill:'weapon.strike'},{weapon:'spear'}).fx,'thrust');
});

test('B5 | synthetic definitions pass validation, learning and combat before composition',()=>{
    const expected=[['bolt','fire'],['wave','ice'],['thrust','wind'],['ward','lightning']];
    for (const [i,d] of demoDefinitions.entries()) {
        const {actions,skill}=fixture(d.id,d);
        const [first,second]=actions;
        assert.equal(first.recipe.source,'composed');
        assert.deepEqual([first.recipe.fx,first.recipe.element],expected[i]);
        assert.deepEqual(first.e.motion,motionOf(skill));
        assert.deepEqual(Object.keys(first.e.motion).sort(),['area','element','scale','shape']);
        assert.equal(first.recipe.area,i===1);
        assert.equal(first.hits.length,[1,2,1,0][i]);
        assert.equal(actions.length,i===2?2:1);
        if (second) {
            assert.deepEqual(actions.map(b=>b.recipe.strike),[0,1]);
            assert.equal(first.recipe.count,2);
            assert.ok(second.recipe.windup<first.recipe.windup);
            assert.equal(first.hits[0].after,second.hits[0].before);
            assert.equal(second.e.cost,null);
        }
        actions.forEach(checkBeat);
        assert.ok(!content.skills.has(d.id));
    }
});

test('B5 | no concealed actors, undisclosed NPC definitions or inferred hits',()=>{
    const d=demoDefinitions[0];
    const {api,record}=fixture(d.id,d);
    Object.assign(record,{actor:'mon.a',target:'pc',strikes:[],opening:true});
    const [b]=battleScore(combatResult(api));
    assert.equal(b.e.motion,undefined);
    assert.equal(b.recipe.source,'fallback');
    assert.equal(b.recipe.impact,null);
    assert.deepEqual(b.hits,[]);
    api.state.scene.concealed=['mon.a'];
    assert.equal(combatResult(api),null);
    assert.equal(motionOf({name:'Arcane Bolt',description:'fire',effects:[{kind:'unknown'}]}),null);
    assert.equal(recipeFor({kind:'skill',skill:'constructor'}).fx,'idle');
});

test('B4/B5 | gallery exposes only projected scenes, including actual ammo, movement and absorption',()=>{
    const examples=duels(content);
    assert.equal(examples.length,expected+11);
    for(const entry of examples) {
        assert.deepEqual(Object.keys(entry).sort(),['group','name','result','scene']);
        assert.ok(entry.group && entry.name && entry.scene);
        assert.ok(entry.result.cast.length>1);
        battleScore(entry.result).forEach(checkBeat);
    }
    const group=name=>examples.filter(e=>e.group===name).flatMap(e=>battleScore(e.result));
    const weapons=group('Waffen');
    assert.deepEqual(weapons.map(b=>b.recipe.fx),['bow','heavy','thrust']);
    assert.equal(weapons[0].e.ammo.used,1);
    const actions=group('Aktionen');
    assert.deepEqual(actions.map(b=>b.recipe.fx),['walk','run','sidestep','ward','strike']);
    const hit=actions.at(-1);
    assert.ok(hit.hits[0].absorbed>0);
    assert.equal(hit.hits[0].before,hit.hits[0].after);
    assert.equal(hit.recipe.impact,'absorb');
});

test('B5 | only exact, observed catalogue discharges identify natural magic',()=>{
    for (const [id,fx] of [['goblin_shaman','bolt'],['spirit','spark']]) {
        const {attack,damage_type}=content.anchors.get(id);
        assert.equal(damage_type,'magical');
        const action={kind:'attack',skillName:attack};
        assert.equal(recipeFor(action,{kind:'monster'}).fx,fx);
        assert.equal(recipeFor({...action,skill:'dyn.unknown'},{kind:'monster'}).fx,'strike');
        assert.equal(recipeFor({...action,item:'a'},{kind:'monster'}).fx,'strike');
        assert.equal(recipeFor(action,{kind:'npc'}).fx,'strike');
    }
});

test('B5 | contact, recovery and ambush use the observed band and individual strike',()=>{
    const attack={kind:'attack',skill:'mage.flame_lance',opening:true};
    const shot=(band,h)=>recipeFor({...attack,band},null,[h]);
    const near=shot('ENGAGED',{}),far=shot('LONG',{}),kill=shot('LONG',{critical:true,defeated:true});
    assert.equal(near.windup,far.windup);
    assert.ok(near.contact<far.contact);
    assert.equal(far.impact,'burn');
    assert.equal(kill.impact,'critical');
    assert.equal(kill.contact,far.contact);
    assert.ok(kill.duration>far.duration);
    const {api,record}=fixture('mage.flame_lance');
    record.strikes[0].crit={ambush:true,multiplier:1.5};
    const [b]=battleScore(combatResult(api));
    assert.equal(b.recipe.impact,'critical');
    assert.ok(b.hits[0].critical);
    assert.equal(b.hits[0].crit,undefined);
});

test('All six U38 kits animate the booked actions and hits of their real pools',()=>{
    const expected={'rogue.blind_angle':'dodge','rogue.reedline_shot':'bow','warrior.bell_catch':'guard',
        'warrior.wake_cut':'guarded','mage.folded_road':'blink','mage.forked_ember':'bolt'};
    const checked=new Set();
    for(const cls of classes) for(const st of startStyles(content,cls.id)) for(const id of st.pool) {
        const {actions,record,skill,result}=fixture(id);
        const first=actions[0];
        assert.ok(first,id);
        assert.notEqual(first.recipe.source,'fallback',id);
        if(expected[id]){
            assert.equal(first.recipe.fx,expected[id],id);
            checked.add(id);
        }
        if (skill.attack) assert.equal(actions.flatMap(a=>a.hits).length,record.strikes.length,id);
        if (id==='mage.folded_road') assert.ok(result.timeline.some(e=>e.shimmer));
        if (id==='mage.forked_ember') {
            assert.equal(actions.length,2);
            assert.equal(actions[1].e.cost,null);
        }
    }
    assert.equal(checked.size,6);
});

test('The review bench covers every catalogue skill and replays materials without adding contacts',async()=>{
    const {scores}=await import('../../tools/figures/scores.mjs');
    const {cases,kits}=scores(content);
    assert.deepEqual(new Set(cases.filter(x=>content.skills.has(x.id)).map(x=>x.id)),new Set(content.skills.keys()));
    assert.ok(kits.some(k=>k.weapon==='focus'&&k.book));
    assert.ok(kits.some(k=>k.weapon==='staff'&&!k.book));
    const heads=new Set(),takes=new Set();
    for(const {result,group} of cases){
        const prior=structuredClone(result);
        const score=battleScore(result);
        assert.deepEqual(result,prior);
        assert.deepEqual(score.flatMap(b=>b.hits),result.timeline.filter(e=>e.kind==='hit'));
        for(const b of score)if(b.recipe.fx==='bow')takes.add(b.recipe.variant);
        if(group==='munition'){
            assert.equal(score.length,2);
            assert.equal(score[1].e.ammo,null);
            assert.equal(score[1].recipe.parts.fletching,score[0].e.ammo.info.effect.id);
            heads.add(score[1].recipe.parts.fletching);
        }
    }
    assert.deepEqual([...heads].sort(),['barbed','frost','piercing']);
    for(const v of ['return','snap','aim','reed','power'])assert.ok(takes.has(v),v);
});

function rehearsal(api,id){
    const model=atelierModel({...api,chat:[]});
    return practiceScore(model.avatar,model.skills.find(s=>s.id===id));
}
function identity({recipe:r}){
    const {sigil,fletching,...material}=r.parts; // the outer ornament can grow
    return [r.pose,r.fx,r.variant,r.element,r.sound,r.charge,r.projectile,r.area,material];
}

test('FO-01 | every calibrated catalogue evolution retains its signature in combat and rehearsal',()=>{
    const checked=new Set();
    for(const [id,base] of content.skills){
        if(!base.complexity||base.basic||base.item||base.weapon_attack||base.rank!=='F')continue;
        const {definition,...setup}=evolution(content,id,'rank');
        const original=duel(content,id,{...setup,study:true});
        const next=duel(content,definition.id,{...setup,definition});
        const actions=(x,key)=>battleScore(x.result).filter(b=>b.e.skill===key);
        const first=actions(original,id),second=actions(next,definition.id);
        assert.ok(first.length,id);
        assert.deepEqual(second.map(identity),first.map(identity),id);
        const preview=rehearsal(next.api,definition.id);
        assert.deepEqual(preview.map(identity),rehearsal(original.api,id).map(identity),id);
        // Long Lunge springs only with a real approach, never against a stationary mark.
        if(id!=='rogue.long_lunge')assert.deepEqual(preview.map(identity),second.map(identity),id);
        for(const [i,b] of second.entries()){
            checkBeat(b);
            assert.equal(b.recipe.id,definition.id);
            assert.equal(b.e.motion.signature,id);
            assert.ok(b.recipe.scale>first[i].recipe.scale,id);
            assert.equal(preview[i].recipe.scale,b.recipe.scale,id);
        }
        checked.add(id);
    }
    for(const id of ['warrior.bell_catch','warrior.wake_cut','rogue.blind_angle','rogue.reedline_shot',
        'mage.folded_road','mage.forked_ember','ranger.aimed_shot','ranger.power_shot',
        'warrior.quick_slash','mage.flame_lance'])assert.ok(checked.has(id),id);
    assert.ok(checked.size>=35);
});

test('FO-01 | a chain combines delivery, protection and rank without inventing contacts',()=>{
    const study=(id,step,extra={})=>{
        const opts=evolution(content,id,step);
        const {api,result,skill,record}=duel(content,opts.definition.id,{...opts,...extra});
        const score=battleScore(result),action=score.find(b=>b.e.skill===skill.id);
        assert.deepEqual(score.flatMap(b=>b.hits.map(h=>h.target)),(record.strikes||[]).map(h=>h.target));
        assert.deepEqual(identity(action),identity(rehearsal(api,skill.id)[0]));
        return {score,action,api,skill};
    };
    const crowd=study('warrior.quick_slash','crowd',{bystander:true});
    const {recipe:r,hits}=crowd.action;
    assert.deepEqual([r.pose,r.fx,r.sound,r.area,hits.length],['quick','cleave','quick',true,2]);
    assert.ok(r.scale>fixture('warrior.quick_slash').actions[0].recipe.scale);
    const {def,errors}=developSkill(crowd.api.state,content,crowd.skill,'rank');
    assert.deepEqual(errors,[]);
    const up=battleScore(duel(content,def.id,{hero:'warrior',definition:def}).result)[0];
    assert.deepEqual(identity(up),identity(crowd.action));
    assert.ok(up.recipe.scale>r.scale);
    const close=study('warrior.quick_slash','closing');
    assert.deepEqual(close.score.map(b=>b.e.kind),['path','attack']);
    assert.equal(close.action.recipe.pose,'quick');
    const guard=study('ranger.aimed_shot','riposte',{arrow:'frost'}).action.recipe;
    assert.deepEqual([guard.variant,guard.recoverGuard,guard.parts.fletching],['aim',true,'frost']);
    const parry=study('warrior.deflect','layered').action.recipe;
    assert.deepEqual([parry.pose,parry.sound,parry.layered],['deflect','deflect','guard']);
    const ward=study('mage.arcane_ward','layered').action.recipe;
    assert.deepEqual([ward.fx,ward.layered,ward.parts.barrier],['ward','guard','shell']);
});

test('FO-01 | generated skills keep material without trusting names, unsupported keys or incompatible roots',()=>{
    for(const d of demoDefinitions){
        const {api,skill,actions}=fixture(d.id,d);
        const {def,errors}=developSkill(api.state,content,skill,'rank');
        assert.deepEqual(errors,[]);
        const next=fixture(def.id,def);
        assert.deepEqual(next.actions.map(identity),actions.map(identity));
        assert.deepEqual(rehearsal(next.api,def.id).map(identity),actions.map(identity));
        assert.ok(next.actions[0].recipe.scale>actions[0].recipe.scale);
    }
    const custom={...demoDefinitions[3],effects:[{kind:'damage_reduction_next',pct:15,until:'own_next_turn'}]};
    const {api,skill}=fixture(custom.id,custom);
    const {def}=developSkill(api.state,content,skill,'layered',{origin:{kind:'evolution'}});
    const parry=fixture(def.id,def).actions[0].recipe;
    assert.deepEqual([parry.pose,parry.sound,parry.layered],['deflect','deflect','ward']);
    for(const base_skill of ['private NPC','__proto__','weapon.strike','mage.folded_road','mage.arcane_wave','warrior.quick_slash']){
        const m=motionOf({...demoDefinitions[0],name:'Forked Ember',base_skill});
        assert.deepEqual(m,motionOf(demoDefinitions[0]));
    }
});

test('FO-01 | every applicable step on a calibrated technique uses the executed shape and receipt',()=>{
    const game=new Game(content);
    game.input('Mage');
    let checked=0;
    for(const [id,base] of content.skills){
        if(!base.complexity||base.basic||base.item||base.weapon_attack)continue;
        for(const step of STEP_ORDER){
            if(!developSkill(game.state,content,base,step,{origin:{kind:'evolution'}}).def)continue;
            const opts=evolution(content,id,step);
            const {result,record,skill,api}=duel(content,opts.definition.id,opts);
            const actions=battleScore(result).filter(b=>b.e.skill===skill.id);
            assert.ok(actions.length,id);
            for(const b of actions){
                assert.equal(b.e.motion.signature,id,step);
                assert.equal(b.recipe.area,skill.effects.some(e=>e.kind==='area'),id);
            }
            assert.deepEqual(actions.flatMap(b=>b.hits.map(h=>h.target)),(record.strikes||[]).map(h=>h.target));
            if(id!=='rogue.long_lunge')assert.deepEqual(actions.map(identity),rehearsal(api,skill.id).map(identity),id);
            checked++;
        }
    }
    assert.ok(checked>=60);
});
