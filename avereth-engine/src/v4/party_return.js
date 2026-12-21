// A failed shared retreat leaves a living member at the fight. The original
// encounter and its people are the record, even when the scene id did not change.
import {placeTrail} from './domain.js';

export const leftBehind = m => m?.mode==='wait' && m.lastContact?.escaped===false && m.lastContact.at===m.at;

export function separatedThisTurn(s) {
    return Object.values(s.party?.members || {}).filter(m=>leftBehind(m) &&
        m.lastContact.turn===s.turn && !s.scene.present.includes(m.who)).map(m=>m.who);
}

export function remainingDanger(s,m) {
    if (!leftBehind(m)) return [];
    return (m.lastContact.danger || []).filter(id=>{
        const foe=s.entities[id];
        return foe?.status==='alive' && !foe.expired && !foe.surrendered_to && !foe.custody &&
            !foe.away && !(foe.fled?.turn>=m.lastContact.turn) &&
            (foe.left?.at || foe.at || m.at)===m.at;
    });
}

// Never announce the outcome of an unseen fight. The player knows only
// the last rendezvous and the danger witnessed there.
export function separationNote(s,m) {
    if (!leftBehind(m) || s.scene.present.includes(m.who)) return null;
    const where=placeTrail(s,m.at).join(' › ') || 'the last fight';
    return 'Left behind at '+where+(m.lastContact.danger?.length?' · clear the danger there to regroup':' · return to regroup');
}

// Only after the last blocking opponent has been dealt with here. Joining
// the scene grants no participation, reward or automatic change to Follow.
export function reunitedHere(s,enc) {
    const pc=enc.combatants.pc.current;
    if (pc.escaped || pc.defeated) return [];
    return Object.values(s.party?.members || {}).filter(m=>leftBehind(m) && m.at===s.scene.at &&
        s.entities[m.who]?.status==='alive' && !s.scene.present.includes(m.who) &&
        m.lastContact.danger?.some(id=>enc.combatants[id]) && !remainingDanger(s,m).length)
        .map(m=>({t:'scene.entered',d:{id:m.who,band:'SHORT'}}));
}
