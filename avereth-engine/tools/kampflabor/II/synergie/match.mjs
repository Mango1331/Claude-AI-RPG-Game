import assert from 'node:assert/strict';
import {attackAction,combatTargets,orderedPhase,terminal} from '../../../../src/combat.js';
import {skillOf} from '../../../../src/content.js';
import {play,preview} from './link.mjs';

export const policies=['weapon','spell','mix','weapon+','spell+','mix+','free','loop','stop','cut','ward','read'];
const paid=new Set([...policies.slice(6),'light']);

function choose(x,ids,policy,previous) {
    const {state,content,enc}=x, hero=enc.combatants.pc;
    const target=combatTargets(enc)[0].id;
    const next=policy.startsWith('weapon') ? 0 : policy.startsWith('spell') ? 1 : Number(previous===ids[0]);
    const basics=Object.keys(hero.fixed.actions).filter(id=>{
        const k=skillOf(content,id,state);
        return k?.attack && (k.basic || k.weapon_attack);
    });
    let phase;
    for (const skill of [ids[next],ids[1-next],...basics]) {
        const check=attackAction(x,'pc',target,skill,{validateOnly:true,autoNormalMove:true});
        if (!check.legal || check.approach_only) continue;
        phase=[{kind:'attack',skill,target}];
        if (check.move) phase.unshift({kind:'move',dir:'closer',target});
        break;
    }
    if (!phase) return {phase:[{kind:'move',target,dir:'closer'}]};
    if (phase.length===1 && policy.endsWith('+')) {
        const extra=hero.fixed.actions['warrior.guard'] ? {kind:'skill',skill:'warrior.guard'} : {kind:'move',dir:'away',target};
        if (!orderedPhase(x,[...phase,extra],{preview:true}).illegal) phase.push(extra);
    }
    const choice=policy==='read' ? (hero.current.hp*2<=hero.fixed.max_hp ? 'ward':'cut') : policy;
    return {phase,choice:paid.has(policy) && preview(x,phase,choice) ? choice : null};
}

export function match(x,ids,policy,trace=null) {
    assert.ok(policies.includes(policy) || policy==='light');
    const pool=x.enc.combatants.pc.current;
    const start={mp:pool.mp,sta:pool.sta};
    let previous=null, turns=0, links=0, shifts=0, wards=0, health=0, shots=0;
    while (!terminal(x.enc)) {
        assert.ok(++turns<=40,'stalemate');
        const {phase,choice}=choose(x,ids,policy,previous);
        const result=play(x,phase,paid.has(policy)?ids:null,choice);
        assert.ok(!result.illegal,result.illegal);
        const hit=result.records.find(r=>r.actor==='pc' && r.kind==='attack');
        if (hit?.link) links++;
        if (hit?.link?.barrier) wards++;
        if (hit?.siphon) health+=hit.siphon;
        shots+=hit?.ammo?.used || 0;
        if (ids.includes(previous) && ids.includes(hit?.skill) && hit.skill!==previous) shifts++;
        previous=hit?.skill;
        if (trace) trace.push({turn:turns,action:phase,extra:hit?.link,
            hits:result.records.flatMap(r=>(r.strikes||[]).map(h=>[r.actor,h.target,h.hp_before,h.hp_after,h.absorbed])),
            remaining:['hp','sta','mp'].map(k=>x.enc.combatants.pc.current[k])});
    }
    const hero=x.enc.combatants.pc.current;
    const win=!hero.defeated && !hero.escaped && !x.enc.negotiatedEnd &&
        Object.values(x.enc.combatants).filter(f=>f.side==='hostile').every(f=>f.current.defeated && !f.current.surrendered && !f.current.escaped);
    return {win:Number(win),other:Number(!win && !hero.defeated),hp:hero.hp,sta:start.sta-hero.sta,mp:start.mp-hero.mp,
        shots,turns,links,wards,health,shifts};
}
