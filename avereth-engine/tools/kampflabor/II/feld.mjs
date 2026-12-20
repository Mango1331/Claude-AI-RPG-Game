// Laboratory rules shared by the batch and the freely playable demo. No DOM, no I/O.
import {attackAction, distance, runCombat, terminal} from '../../../src/combat.js';
import {canFight, visibleToPc} from '../../../src/party_line.js';
import {committedAttack as oldAttack, signal} from '../signal.mjs';

export const variants = {
    plain: ['Freies Ufer',0],
    stone: ['Steinbrüstung',-1],
    load: ['Heilkräuter',3],
    trap: ['Zange · Ausfall',3,'stop'],
    echo: ['Zange · Restschlag',3,'weak'],
    pair: ['Zange + Hieb',3,'weak',true],
    narrow: ['Nur Zange',0,'weak'],
    crate: ['Ein Fass',1]
};

export const bossRule=['Kräuterdieb',3];
export function install(ctx, variant, edge, caller='foe0', hunter='foe1') {
    const [,stock,trap,sweep]=variant==='theft'?bossRule:variants[variant];
    ctx.enc.field={variant,edge,stock,trap,sweep,caller,hunter};
}

// A crossed shot consumes one dose even if Sidestep also applies, never two reductions.
// Pass-through attacks leave the cargo intact. ENGAGED cannot cross a half-step.
export function crosses(field, from, to) {
    return !!field.stock && (from-field.edge)*(to-field.edge)<0;
}
export function fieldCover({enc},attacker,target,attack,rec) {
    const {field,line:{x}}=enc;
    if (!crosses(field,x[attacker.id],x[target.id])) return false;
    if (attack.ignores_partial_cover) { rec.bypass=true; return false; }
    if (field.stock>0) field.stock--;
    rec.obstacle=field.stock;
    return true;
}

function prepare(ctx) {
    const {enc,state}=ctx, f=enc.field;
    const ready=id=>canFight(enc,id,'pc') && visibleToPc(state,id);
    const boss=enc.combatants[f.caller];
    if (f.variant==='theft' && !f.warned && f.stock>0 && ready(f.caller)
        && boss.fixed.type==='boss' && boss.current.hp<boss.fixed.max_hp
        && Math.abs(enc.line.x[f.caller]-f.edge)<2) {
        f.warned=enc.round;
        f.steal={actor:f.caller, target:'pc', round:enc.round};
    }
    if (!f.called && f.trap && ready(f.caller) && ready(f.hunter) &&
        attackAction(ctx,f.caller,'pc',null,{validateOnly:true}).legal) {
        f.called=enc.round;
        f.mark={actor:f.caller, target:'pc', hunter:f.hunter, round:enc.round};
    } else if (f.sweep) signal(ctx,'tell','sweep');
}

// One stationary cast. Tests contact at the actual initiative slot, not the end of the PC's move.
function respond(ctx,id,decision,target) {
    const {enc}=ctx, f=enc.field, mark=f.mark;
    // A boss can spend exactly one ordinary action on the visible wagon. Contact
    // or an empty wagon restores the normal attack, never a second turn.
    if (f.steal?.actor===id && target===f.steal.target && canFight(enc,id,target)
        && ['attack','close_and_attack'].includes(decision.kind)
        && f.stock>0 && Math.abs(enc.line.x[id]-f.edge)<2 && distance(enc,id,target)!=='ENGAGED') {
        const {fixed,current}=enc.combatants[id];
        const stolen=f.stock, hp=current.hp;
        current.hp=Math.min(fixed.max_hp,hp+stolen*Math.floor(fixed.max_hp/10));
        f.stock=0;
        return {round:enc.round,actor:id,kind:'hold',skill_name:'Kräuterraub',
            stolen,heal:current.hp-hp,why:'Die Fracht wird verbraucht'};
    }
    if (!mark || id!==mark.actor) return oldAttack(ctx,id,decision,target);
    if (target!==mark.target || !canFight(enc,id,target) || !['attack','close_and_attack'].includes(decision.kind)) return;
    const caught=canFight(enc,mark.hunter,target) && distance(enc,mark.hunter,target)==='ENGAGED';
    const factor=caught ? 1.4 : f.trap==='weak' ? 0.7 : 0;
    const miss={round:enc.round,actor:id,kind:'hold',trap:true,why:'kein Kontakt',factor:0};
    if (!factor) return miss;
    if (!attackAction(ctx,id,target,null,{validateOnly:true}).legal) return {...miss,why:'außer Reichweite'};
    const actor=enc.combatants[id], fixed=actor.fixed;
    actor.fixed={...fixed,atk:Math.round(fixed.atk*factor)};
    try { return {...attackAction(ctx,id,target,null),trap:true,factor}; }
    finally { actor.fixed=fixed; }
}
export function turn(ctx,action) {
    Object.assign(ctx,{fieldCover, committedAttack:respond});
    const result=runCombat(ctx,action);
    if (result.illegal || result.records.some(r=>r.illegal) || !['pc_turn','terminal'].includes(result.stopped))
        throw Error(JSON.stringify({action,reason:result.illegal,stopped:result.stopped,records:result.records}));
    if (action) {
        delete ctx.enc.signal;
        delete ctx.enc.field.mark;
        delete ctx.enc.field.steal;
    }
    if (!terminal(ctx.enc)) prepare(ctx);
    return result.records;
}

export function outcome(enc) {
    if (!terminal(enc)) return null;
    const pc=enc.combatants.pc.current;
    const foes=Object.values(enc.combatants).filter(c=>c.side==='hostile');
    if (pc.escaped) return 'flight';
    if (pc.defeated) return 'death';
    if (foes.length && foes.every(c=>c.current.defeated && !c.current.surrendered)) return 'win';
    return foes.some(c=>c.current.surrendered) ? 'surrender' : 'escape';
}
