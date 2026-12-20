import assert from 'node:assert/strict';
import {attackAction,combatTargets,orderedPhase,runCombat,terminal} from '../../../../src/combat.js';
import {placeActor} from '../../../../src/party_line.js';
import {swarmAttack} from './trait.mjs';
import {fixture} from '../../profiles.mjs';

export const builds = {
    book:['mage.flame_lance','mage.arcane_wave','mage.basic_attack'],
    fan:['rogue.guarded_cut','rogue.fan_of_blades','rogue.basic_attack'],
    wall:['warrior.basic_attack','warrior.cleave','warrior.basic_attack']
};
export const rules = ['gd5','double','half','fray'];
export const policies = ['focus','spread','area','step','save'];
export const layouts = {
    knot:['SHORT','SHORT'],
    road:['ENGAGED','LONG'],
    jaws:['SHORT','SHORT'],
    brood:['MEDIUM','MEDIUM','MEDIUM'],
    train:['ENGAGED','SHORT','LONG'],
    caster:['SHORT','MEDIUM']
};

export function specimen(c,build,level,layout) {
    const foes=layouts[layout].map((band,i)=>{
        if(layout==='caster' && i===1) return ['goblin_shaman',level,'normal',band];
        return ['arthropod',level,layouts[layout].length===3?'normal':'elite',band];
    });
    const create=fixture(c,{scene:'swarm-'+layout,build,quality:'common',level,band:'SHORT',foes});
    return (seed,rule)=>{
        assert.ok(rules.includes(rule));
        const ctx=create(seed);
        if(layout==='jaws') placeActor(ctx.enc,'foe1',-1);
        // The trait belongs to these specimens only. No global anchor or name check in combat.
        for (const [i,[anchor]] of foes.entries()) {
            if(anchor==='arthropod' && rule!=='gd5') ctx.enc.combatants['foe'+i].fixed.swarm=rule;
        }
        if(rule!=='gd5') ctx.committedAttack=swarmAttack;
        return ctx;
    };
}

function attack(ctx,skill,target) {
    const v=attackAction(ctx,'pc',target,skill,{validateOnly:true,autoNormalMove:true});
    if(!v.legal) return;
    return {act:{kind:'attack',target,skill,...v.move?{move:'closer'}:{}},count:v.targets.length};
}

export function choose(ctx,build,policy) {
    const [main,sweep,basic]=builds[build];
    // All targets visible. The same policy runs unchanged under every rule.
    const targets=combatTargets(ctx.enc).map(({id})=>ctx.enc.combatants[id]);
    targets.sort((a,b)=>a.current.hp-b.current.hp);
    if(policy==='spread' || policy==='finish') targets.sort((a,b)=>Number(b.current.hp===b.fixed.max_hp)-Number(a.current.hp===a.fixed.max_hp));
    let act;
    if(['area','step'].includes(policy) || (policy==='finish' && targets.every(t=>t.current.hp<t.fixed.max_hp))) {
        act=targets.map(t=>attack(ctx,sweep,t.id)).filter(v=>v?.count>=2)
            .sort((a,b)=>b.count-a.count)[0]?.act;
    }
    for(const t of targets) {
        if(act) break;
        act=(policy!=='save' && attack(ctx,main,t.id)?.act) || attack(ctx,basic,t.id)?.act;
    }
    if(!act) return {kind:'move',dir:'closer',target:targets[0].id};
    if(act.move) return act;
    if(policy==='step' && attackAction(ctx,'pc',act.target,act.skill,{validateOnly:true,move:'away'}).legal)
        return {...act,move:'away'};
    if(build==='wall' && policy!=='save') {
        const phase=[act,{kind:'skill',skill:'warrior.guard'}];
        if(!orderedPhase(ctx,phase,{preview:true}).illegal) return {phase};
    }
    return act;
}

function step(ctx,act) {
    const r=runCombat(ctx,act);
    assert.ok(!r.illegal && r.records.every(x=>!x.illegal));
    assert.ok(r.stopped==='terminal' || r.stopped==='pc_turn' && ctx.enc.current==='pc');
}
export function duel(ctx,build,policy,detail=false) {
    assert.ok(policies.includes(policy) || policy==='finish');
    const {enc}=ctx;
    let turns=0;
    step(ctx,null);
    while(!terminal(enc)) {
        assert.ok(++turns<=40,'stalled');
        step(ctx,choose(ctx,build,policy));
    }
    const pc=enc.combatants.pc;
    const foes=Object.values(enc.combatants).filter(t=>t.side==='hostile');
    assert.ok(!pc.current.escaped && foes.every(t=>!t.current.escaped && !t.current.surrendered));
    const win=foes.every(t=>t.current.defeated);
    assert.notEqual(win,pc.current.defeated);
    const own=enc.log.filter(r=>r.actor==='pc');
    const cost=pool=>own.reduce((n,r)=>n+(r.cost?.resource===pool?r.cost.amount:0),0);
    const result={win:+win,hp:pc.current.hp,turns,round:enc.log.at(-1).round,mp:cost('mp'),sta:cost('sta'),
        second:enc.log.filter(r=>r.density===2 && r.strikes.length===2).length,
        thin:enc.log.filter(r=>r.density===1).length,
        multi:own.filter(r=>r.strikes?.length>1).length,
        steps:own.filter(r=>r.after_move).length};
    if(detail) result.log=enc.log.map(r=>[r.round,r.actor,r.skill||r.kind,r.after_move?.change||r.move?.to||r.change||'',
        ...r.strikes?.map(s=>s.target+' '+s.hp_before+'→'+s.hp_after) || []]);
    return result;
}
