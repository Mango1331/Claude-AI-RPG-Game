// Laboratory only. No campaign definitions, skill costs or stats are patched.
import {skillOf} from '../../../../src/content.js';
import {alive, orderedPhase, runCombat, terminal} from '../../../../src/combat.js';
import {growthOf} from '../../../../src/v4/growth.js';
import {Dice} from '../../../../src/rng.js';

export const fee=4;
const markName='Crosscut';
const family=k=>{
    if (!k?.attack || k.basic || k.item || k.weapon_attack || k.range?.area ||
        (k.strikes ?? 1)!==1 || !(k.cost?.amount>0)) return null;
    if (k.attack.uses==='MATK' && k.cost.resource==='mp' && k.tags.includes('Arcane')) return 'mp';
    if (k.attack.uses==='ATK' && k.cost.resource==='sta' &&
        k.tags.some(t=>t==='Martial' || t==='Precision')) return 'sta';
    return null;
};

// A deliberately narrow hypothesis: the player has selected this earned pair.
// Existing records show consecutive uses; class choice remains independent.
export function earned(s,c,ids) {
    if (ids.length!==2 || ids.some(id=>!s.entities.pc.sheet.skills[id])) return null;
    const pair=[...ids].sort().join('+');
    const notes=growthOf(s).pairs?.[pair] || [];
    if (new Set(notes.map(note=>note.fight)).size<c.rules.growth.development.breakthrough_fights) return null;
    const resources=ids.map(id=>family(skillOf(c,id,s)));
    if (!resources.includes('mp') || !resources.includes('sta')) return null;
    return Object.fromEntries(ids.map((id,i)=>[id,{resource:resources[i],next:ids[1-i]}]));
}

export function preview(x,phase,choice) {
    const {enc,state,content}=x, player=enc.combatants.pc;
    const open=enc.link;
    if (!open || !['free','loop','stop','cut','ward','light'].includes(choice) || phase.length!==1 ||
        enc.current!=='pc' || terminal(enc) || enc.round!==open.round+1) return null;
    const act=phase[0], foe=enc.combatants[open.target];
    const pair=earned(state,content,[open.source,act.skill]);
    if (act.kind!=='attack' || !pair || act.target!==open.target || foe?.side!=='hostile' ||
        !alive(foe) || foe.current.surrendered || foe.current.peace || state.scene.concealed?.includes(open.target)) return null;
    const resource=pair[open.source].resource, cost=['free','stop'].includes(choice)?0:fee;
    if (player.current[resource]<cost || orderedPhase(x,phase,{preview:true}).illegal) return null;
    return {choice,target:act.target,source:open.source,skill:act.skill,resource,cost,
        ...(choice==='light' ? {barrier:Math.min(16,open.paid)} :
            choice==='ward' ? {barrier:Math.min(24,Math.ceil(player.fixed.max_hp*0.08))} : {vulnerability:25})};
}

function record(x,rows,ids,extra) {
    const {enc}=x;
    delete enc.link;
    const hit=rows.find(r=>r.kind==='attack' && r.actor==='pc');
    if (extra) {
        hit.link=extra;
        // Only now is the current actor past startTurn (also if acting second).
        if (extra.barrier) enc.combatants.pc.current.effects.push({
            source:'pc',name:markName,round:enc.round,labLink:true,
            kind:'barrier',value:extra.barrier,hp:extra.barrier,expires:'start_of_source_next_turn'
        });
        // A vulnerability applies to exactly this hit. Remove before the next initiative slot.
        const foe=enc.combatants[extra.target].current;
        foe.effects=foe.effects.filter(e=>!e.labLink);
        if (!['free','loop'].includes(extra.choice)) return;
    }
    const pair=ids && earned(x.state,x.content,ids);
    if (!pair?.[hit?.skill] || hit.strikes.length!==1 || !(hit.cost?.amount>0)) return;
    const h=hit.strikes[0], enemy=enc.combatants[h.target];
    if (h.hp_before>h.hp_after && enemy.side==='hostile' && alive(enemy) && !enemy.current.surrendered && !enemy.current.peace) {
        enc.link={round:enc.round,source:hit.skill,target:h.target,paid:hit.cost.amount};
    }
}

// One linked attack uses the whole action budget. Reject an invalid extra without
// moving the live cursor or paying the fee. Only the engine resolves both effects.
export function play(x,phase,ids,choice=null) {
    const extra=choice && preview(x,phase,choice);
    if (choice && (!extra || !ids?.includes(extra.source) || !ids.includes(extra.skill))) return {illegal:'No link'};
    const stage=extra ? {...x,enc:structuredClone(x.enc),dice:new Dice(x.dice.seed,x.dice.n)} : {...x};
    if (extra) {
        const {enc}=stage, hero=enc.combatants.pc.current;
        hero[extra.resource]-=extra.cost;
        const effect={source:'pc',name:markName,round:enc.round,labLink:true};
        if (extra.vulnerability) enc.combatants[extra.target].current.effects.push({
            ...effect,kind:'incoming_damage_reduction',pct:-extra.vulnerability
        });
    }
    stage.afterPcAction=(ctx,rows)=>record(ctx,rows,ids,extra);
    const result=runCombat(stage,{phase});
    if (result.illegal) return result;
    if (extra) {
        x.enc=stage.enc;
        x.dice.n=stage.dice.n;
        x.dice.log.push(...stage.dice.log);
    }
    if (terminal(x.enc)) delete x.enc.link;
    return result;
}
