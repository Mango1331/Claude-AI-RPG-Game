import {attackAction, distance} from '../../../../src/combat.js';
import {canFight} from '../../../../src/party_line.js';

const limits = {double:0, half:5, fray:7};
export function intensity(c) {
    if (c.current.defeated || c.current.hp<=0) return 0;
    const threshold=limits[c.fixed.swarm];
    return 10*c.current.hp > threshold*c.fixed.max_hp ? 2 : 1;
}

// A description of the current rule. This is not a forecast of the next NPC decision.
export function swarmCue(c) {
    if(!Object.hasOwn(limits,c.fixed.swarm) || intensity(c)===0) return '';
    if(c.fixed.swarm==='double') return 'Dichter Schwarm · zwei Stiche';
    const edge=Math.floor(c.fixed.max_hp*limits[c.fixed.swarm]/10);
    return intensity(c)===2 ? 'Zwei Stiche · bei '+edge+' HP oder weniger nur einer'
        : 'Ausgedünnt · nur ein Stich';
}

// A two-part natural attack in one initiative slot. Only the first sting can carry motion.
// An unreachable target goes through the normal chase / sprint code without a second try.
export function swarmAttack(ctx,id,decision,target) {
    const {enc}=ctx, actor=enc.combatants[id];
    if(!Object.hasOwn(limits,actor.fixed.swarm) || actor.model!=='creature' || actor.fixed.attack.range!=='ENGAGED'
        || !canFight(enc,id,target) || !['attack','close_and_attack'].includes(decision.kind)) return;
    const move=decision.kind==='close_and_attack'?'closer':null;
    const first=attackAction(ctx,id,target,null,{move});
    if(first.illegal) return;
    first.density=intensity(actor);
    if(first.density===2 && canFight(enc,id,target)) {
        if(distance(enc,id,target)!=='ENGAGED') throw Error('Swarm outside contact');
        const next=attackAction(ctx,id,target,null);
        if(next.illegal || next.move) throw Error(next.illegal || 'Unexpected movement');
        first.strikes.push(...next.strikes);
    }
    return first;
}
