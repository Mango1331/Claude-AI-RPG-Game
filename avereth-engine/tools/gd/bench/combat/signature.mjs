// Laboratory overlay for solo .326 encounters on the engine line. At a real PC
// stop read signal(ctx); then arm(ctx, phase), runCombat(ctx, {phase}) and
// disarm(ctx, ticket) in finally. Persist only after disarm. The previous
// strike in enc.log is the entire trigger state, including on save/reload.
import {activeHostiles,orderedPhase,terminal} from '../../../../src/combat.js';
import {skillOf} from '../../../../src/content.js';
import {Dice} from '../../../../src/rng.js';

export function signal(ctx, variant='v2') {
    if (!['off','v1','v2'].includes(variant)) throw Error('Unknown variant');
    const {enc,state} = ctx;
    if (variant==='off' || !enc.line || enc.current!=='pc' || terminal(enc) || enc.participation) return null;
    const hosts = activeHostiles(enc);
    if (hosts.length!==1 || Object.keys(enc.combatants).length!==2) return null;
    const [foe] = hosts;
    const {id,fixed} = foe;
    if (foe.model!=='creature' || !['elite','boss'].includes(fixed.type)) return null;
    const entity = state.entities[id], anchor = entity.profile?.anchor || entity.anchor;
    if (!['bear','boar'].includes(anchor)) return null;
    const crossing = enc.log.find(r=>r.actor==='pc' && r.strikes?.some(s=>
        s.target===id && 3*s.hp_before>2*fixed.max_hp && 3*s.hp_after<=2*fixed.max_hp));
    if (!crossing || crossing.round!==enc.round-1) return null;
    const bear = anchor==='bear';
    const cue = bear ? 'Rears up · heavy blow at contact' : 'Lowers tusks · rush from one step away';
    const text = cue + (variant==='v1' ? ' (×2 ATK)' : ' (×1.2 ATK). Strike and stay there for +25% prepared power.');
    return {variant,id,kind:bear?'sweep':'rush',text,range:bear?0:1,round:enc.round};
}

// Project only the declared PC phase, without damage rolls. A movement after
// a lethal blow may be cancelled. It can never create a free counter bonus:
// both the attack position and the committed final position must be exposed.
export function inspect(ctx,phase,cue) {
    if (!cue) return null;
    const {enc,content,state} = ctx;
    const check = orderedPhase({...ctx,dice:new Dice(0)},phase,{preview:true});
    if (check.illegal) return null;
    let x = enc.line.x.pc, attackAt = null;
    const gap = ()=>Math.abs(x-enc.line.x[cue.id]);
    for (const r of check.records) {
        x = r.move?.to ?? r.to ?? x;
        if (r.kind==='attack' && r.target===cue.id) attackAt = gap();
    }
    const attack = phase.find(a=>a.kind==='attack');
    const danger = gap()===cue.range;
    const counter = Boolean(cue.variant==='v2' && danger && attackAt===cue.range && attack &&
        !attack.item && !skillOf(content,attack.skill,state)?.range?.area);
    return {...cue,gap:gap(),danger,counter};
}

const WINDOW = 'GD3 Counter';
export function arm(ctx,phase,variant='v2') {
    const plan = inspect(ctx,phase,signal(ctx,variant));
    if (!plan) return null;
    const {enc} = ctx, foe = enc.combatants[plan.id];
    const atk = foe.fixed.atk;
    if (plan.danger) foe.fixed.atk = Math.round(atk*(variant==='v1'?2:1.2));
    if (plan.counter) enc.combatants.pc.current.effects.push({
        kind:'next_attack_buff',power_pct:25,scope:'attack',name:WINDOW,
        source:'pc',expires:'end_of_source_next_turn',round:enc.round,
    });
    return {...plan,atk};
}
export function disarm(ctx,ticket) {
    if (!ticket) return;
    // orderedPhase replaces the combatants. Never retain the old references.
    const all = ctx.enc.combatants;
    all[ticket.id].fixed.atk = ticket.atk;
    if (ticket.counter) all.pc.current.effects = all.pc.current.effects.filter(e=>e.name!==WINDOW);
}
