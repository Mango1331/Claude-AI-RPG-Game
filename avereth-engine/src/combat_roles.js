// A shared resolution lasts to settlement even after the last companion or helper leaves.
// Positions, spectators and the number of enemies carry no such information.
export const sharedFight = enc => Object.keys(enc?.participation || {}).some(id => id !== 'pc')
    || Object.keys(enc?.helpers || {}).length > 0;

export function beginParticipation(enc) {
    enc.participation ??= {pc:{from:0, ...(enc.log.some(r=>r.actor==='pc') ? {qualified:true} : {})}};
}

// A closed interval still matters for XP, never for a new instruction.
export function activePartner(enc, who) {
    const entry = enc?.participation?.[who], c = enc?.combatants?.[who];
    return who !== 'pc' && !!entry && entry.to == null && c?.side === 'ally'
        && !c.current.escaped && !c.current.surrendered && !c.current.defeated;
}

export const hasPartner = enc => Object.keys(enc?.participation || {}).some(id=>activePartner(enc,id));
