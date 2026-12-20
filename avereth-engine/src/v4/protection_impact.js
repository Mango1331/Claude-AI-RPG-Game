// FP-03. Resolve one numeric expression in parallel at each prefix of the actual
// protection stack. Rolls, conditions, one-shot effects and resource use all stay in resolveStrike.
import {num, roundHalfUp} from '../util.js';
import {dangerRef, qualifiedHit} from './danger.js';

export function strikePressure(ctx, attacker, target, opts, power, signedDefense, magical) {
    const {content, enc, state} = ctx;
    const {effects, hp} = target.current;
    const measure = !opts.preview && attacker.side === 'hostile' && target.side !== 'hostile';
    const rows = [];
    const key = magical ? 'mdef' : 'def';
    const armor = target.fixed.armor_direct;
    if (measure && armor?.[key] > 0) rows.push({
        kind:'armor', value:armor[key], source:target.id, recipient:target.id, effectId:'armor:'+target.id,
        name:armor.name, family:target.fixed.armor_class, skillRef:null, revision:armor.id
    });
    if (measure) for (const e of effects) if (e.kind === 'temp_'+key && e.value > 0) rows.push(e);

    // Keep signed defense until *after* pierce, debuffs and each prefix have been combined.
    const afterDefense = d => num(Math.max(power - Math.max(0,d), power * content.rules.damage.defense_floor_share));
    let dmg = afterDefense(signedDefense);
    const before = [];
    for (let i=rows.length-1; i>=0; i--) {
        signedDefense -= rows[i].value;
        before[i] = afterDefense(signedDefense);
    }
    function times(factor, e) {
        for (let i=0; i<before.length; i++) before[i] = num(before[i] * (e && measure && factor < 1 ? 1 : factor));
        // A later attributable reduction is absent from every earlier prefix.
        // Wounds, cover from terrain, crit, resistance and gap are fixed for every prefix.
        if (measure && e && factor < 1) {
            rows.push(e);
            before.push(dmg);
        }
        dmg = num(dmg * factor);
        return dmg;
    }

    const impacts = [];
    const finish = value => Math.max(1, roundHalfUp(value));
    function record(e, statSaved, absorbed, hpSaved, substantial=false) {
        const provider = enc.combatants[e.source];
        const ref = dangerRef(state,enc,attacker.id);
        const reason = !provider || !e.effectId || e.recipient !== target.id ||
                (e.kind !== 'armor' && (!e.actionId || e.revision == null || (!e.skillRef && e.kind !== 'sidestep')))
            ? 'unattributed'
            : !ref ? 'unknown-origin'
            : !qualifiedHit(content,provider,attacker) ? 'weak-attacker'
            : !(statSaved > 0 || hpSaved > 0) ? 'no-relief'
            : 'effective';
        impacts.push({
            actionId:strikeId(enc,attacker), strikeIndex:opts.strikeIndex ?? 0,
            effectId:e.effectId ?? null, originActionId:e.actionId ?? null, revision:e.revision ?? null,
            provider:e.source ?? null, recipient:target.id, foe:attacker.id, dangerRef:ref,
            kind:e.kind, family:e.family ?? null, skillRef:e.skillRef ?? null, skill:e.name ?? null,
            statSaved, absorbed, hpSaved, substantial, eligible:reason==='effective', reason
        });
    }

    function finalDamage() {
        const final = finish(dmg);
        if (before.length) {
            const cap = hp + effects.reduce((n,e)=>n+(e.kind === 'barrier' ? e.hp : 0),0);
            for (let i=0; i<before.length; i++) {
                const earlier = Math.min(cap, finish(before[i]));
                const later = Math.min(cap, i+1 < before.length ? finish(before[i+1]) : final);
                // The substantial-armour shadow compares a single marginal contribution to
                // the existing partial-cover benchmark. Crossing the lethal boundary always matters.
                const saved = Math.max(0,earlier-later);
                const substantial = saved>0 && (earlier===cap || saved*100 >= earlier*content.rules.cover.partial_damage_reduction_pct);
                record(rows[i], saved, 0, 0, substantial);
            }
        }
        return final;
    }
    function absorb(e, remaining, taken) {
        // This marginal HP measure is NOT additive with statSaved (pressure on HP + barriers).
        if (measure && taken > 0) record(e, 0, taken, Math.min(hp,remaining)-Math.min(hp,Math.max(0,remaining-taken)));
    }
    function pierce(link) {
        const boost = value => num(value+num(Math.min(link.cap,value*link.pct/100)));
        for (let i=0; i<before.length; i++) before[i] = boost(before[i]);
        return dmg = boost(dmg);
    }
    return {postDef:dmg, times, pierce, finalDamage, absorb, impacts};
}

export function strikeId(enc, actor) {
    return JSON.stringify([enc.id,enc.round,actor.id,enc.log?.length ?? 0]);
}
