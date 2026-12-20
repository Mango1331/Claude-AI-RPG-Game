// Laboratory-only. Signal at a free PC stop, settle it on the actor's next ordinary strike.
// Neither combat model nor RNG is copied. A separate ruleset can supply a different schedule.
import {attackAction, distance, runCombat, terminal} from '../../src/combat.js';
import {canFight, visibleToPc} from '../../src/party_line.js';
import {skillOf} from '../../src/content.js';

export function warning(mark) {
    if (!mark) return '';
    const action = mark.kind === 'sweep' && mark.graze
        ? 'holt aus. Im Kontakt 140 % Angriffskraft, auf SHORT streift dich der Hieb mit 65 %. Weiter reicht er nicht.'
        : mark.kind === 'sweep'
        ? 'holt aus. Bleibst du im Kontakt, hat der Hieb 140 % Angriffskraft vor Abwehr. Sonst geht er vorbei.'
        : 'duckt sich zum Sprung. Auf SHORT hat der Angriff 140 % Angriffskraft vor Abwehr, im Kontakt 100 %. Weiter reicht er nicht.';
    return (mark.label || mark.id) + ' ' + action + (mark.bind ? ' Ein Grundtreffer gegen diesen Gegner schwächt den Schlag auf 55 % der angekündigten Stärke.' : '');
}

export function signal(ctx, mode, first) {
    const {enc, state} = ctx;
    if (mode === 'gd5' || enc.current !== 'pc' || terminal(enc) || !enc.line || enc.signal) return;
    // One visible lead creature in a solo or mixed hostile pack. At most two calls per boss.
    const lead = Object.values(enc.combatants).find(c => c.model === 'creature'
        && c.side === 'hostile' && ['elite','boss'].includes(c.fixed.type)
        && !c.fixed.tactic && !c.fixed.sapient && c.fixed.attack.range === 'ENGAGED'
        && canFight(enc,'pc',c.id) && visibleToPc(state,c.id));
    if (!lead || distance(enc,lead.id,'pc') !== 'ENGAGED') return;
    const count = enc.calls?.length || 0;
    if (count && (count >= 2 || lead.fixed.type !== 'boss' || enc.round < enc.calls[0].round + 2)) return;
    const kind = !count ? first : first === 'sweep' ? 'spring' : 'sweep';
    enc.signal = {id:lead.id, label:lead.label || lead.name, target:'pc', kind, round:enc.round, bind:mode === 'bind'};
    if (mode === 'graze') enc.signal.graze=true;
    (enc.calls ||= []).push({...enc.signal});
}

export function afterPcAction({enc,content,state}, records) {
    const mark = enc.signal;
    if (!mark?.bind) return;
    mark.bound = records.some(r => {
        const k = r.kind === 'attack' && skillOf(content,r.skill,state);
        return (k?.basic || k?.weapon_attack) && r.strikes.some(s => s.target === mark.id && s.hp_after < s.hp_before);
    });
}

export function committedAttack(ctx, id, decision, target) {
    const {enc} = ctx, mark = enc.signal;
    if (!mark || id !== mark.id || target !== mark.target || !canFight(enc,id,target)
        || !['attack','close_and_attack'].includes(decision.kind)) return;
    const band = distance(enc,id,target);
    const graze = mark.graze && mark.kind === 'sweep' && band === 'SHORT';
    const hit = graze || band === 'ENGAGED' || (mark.kind === 'spring' && band === 'SHORT');
    const move = band === 'SHORT' ? 'closer' : null;
    const missed = {round:enc.round, actor:id, kind:'hold', why:'Committed strike out of reach', intent:mark.kind};
    if (!hit) return missed;
    const factor = graze ? 0.65 : (mark.kind === 'sweep' || move ? 1.4 : 1) * (mark.bound ? 0.55 : 1);
    // Only the attacking creature sees a changed ATK for this action. Same movement, defense,
    // passives, barrier, variance, defeat and career bookkeeping as any other natural attack.
    const actor = enc.combatants[id], fixed = actor.fixed;
    actor.fixed = {...fixed, atk:Math.round(fixed.atk * factor)};
    try {
        const r = attackAction(ctx,id,target,null,{move});
        if (r.illegal) return {...missed, why:r.illegal};
        return {...r, intent:mark.kind, bound:!!mark.bound, factor};
    } finally {
        actor.fixed = fixed;
    }
}

export function advance(ctx, act, mode, first) {
    if (mode !== 'gd5') Object.assign(ctx,{committedAttack,afterPcAction});
    const r = runCombat(ctx,act);
    if (r.illegal || r.records.some(x=>x.illegal)) throw Error(JSON.stringify({act,r:r.illegal,records:r.records}));
    if (r.stopped !== 'pc_turn' && r.stopped !== 'terminal') throw Error(r.stopped);
    // Includes death, retreat, change of target and terminal victory without a retaliation.
    if (act && ctx.enc.signal) delete ctx.enc.signal;
    if (r.stopped === 'pc_turn') signal(ctx,mode,first);
    return r;
}
