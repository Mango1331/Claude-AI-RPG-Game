// Who opens violence against Alaric of their own accord (Core #27 NPC DECISION LOCK): one policy for the fight and for
// the story (docs/ARCHITECTURE_GEN35.md §2.3). npcDecide (src/combat.js) asks it for a combatant at its Turn; the World
// Envelope (src/v4/envelope.js) asks it before the narrator writes, and the world applier asks it again when the
// extractor reports that someone turned on him. Pure: the caller reads the inputs from its own state.

/**
 * @param {{sapient: boolean, temperament?: string|null, attitude?: number, harmed?: boolean, band?: string|null, hostileRole?: boolean}} a
 *   attitude: toward Alaric (-100..100); harmed: hurt or attacked by Alaric; band: distance to Alaric; temperament: the
 *   legacy paths only (V3, V4-A); the planner path (4.3.0-c.6.6.24) passes none and hostileRole instead
 * @returns {{ok: boolean, rule?: string, why: string}}
 */
// .281 Etappe 11 (C-1, Fachplan C §4.1; ENT-143): the one threshold of the engine's fight stance (relations
// rel.<id>.attitude.pc): from -STANCE a person may open violence against Alaric (below), from +STANCE they stand on his
// side in a fight (scene_handles.js sideOf). A stance booking (delta.js, kind hostile/ally) sets exactly this value and
// no more: no consumer reads -20 and -40 alike (the retrieval weight reads the size, context.js relStrength), so the
// proposed ±40 of the plan would have been a second, stronger change (GPT-C-02).
export const STANCE = 20;

export function opensViolence({ sapient, temperament = null, attitude = 0, harmed = false, band = null, hostileRole = false }) {
    const temper = temperament || (sapient ? 'cautious' : 'aggressive');
    if (sapient) {
        // a sapient NPC that is not hostile toward Alaric and has been neither hurt nor attacked does not open with
        // violence unless it is aggressive by temperament (npcDecide: it seeks cover or stays put instead)
        if (temper === 'aggressive') return { ok: true, why: 'aggressive by temperament' };
        if (harmed) return { ok: true, why: 'hurt or attacked by Alaric' };
        if (attitude <= -STANCE) return { ok: true, why: 'hostile toward Alaric' };
        // 4.3.0-c.6.6.24 (planner path, no temperament): an outlaw by trade (a bandit, a robber) is hostile by role
        if (hostileRole) return { ok: true, why: 'an outlaw who preys on travellers by trade' };
        return { ok: false, rule: 'provoked_only', why: 'not hostile toward Alaric and not harmed by him' };
    }
    // animals by their body plan's temperament (npcDecide): a skittish one flees from threats and fights only when
    // cornered (ENGAGED, unhurt); a defensive one fights what comes into reach (ENGAGED); the others attack
    if (temper === 'skittish') return band === 'ENGAGED' && !harmed ? { ok: true, why: 'cornered' } : { ok: false, rule: 'cornered_only', why: 'skittish: it flees from threats and fights only when cornered' };
    if (temper === 'defensive') return band === 'ENGAGED' ? { ok: true, why: 'defends itself at arm\'s length' } : { ok: false, rule: 'reach_only', why: 'defensive: it fights only what comes within reach (ENGAGED)' };
    return { ok: true, why: temper };
}
