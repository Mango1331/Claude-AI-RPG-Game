// A failed shared retreat leaves a living member at the fight. The original
// encounter and its people are the record, even when the scene id did not change.
import {placeTrail} from './domain.js';
import {playerLabel} from '../knowledge.js';

export const leftBehind = m => m?.mode==='wait' && m.lastContact?.escaped===false && m.lastContact.at===m.at;

// A report cannot put this person here, pass them news or write their part
// of the story while their movement is still owned by the engine.
export function unavailableHere(s,id) {
    if (s.scene.present.includes(id)) return false;
    const m=s.party?.members?.[id];
    return s.rescues?.[id]?.phase==='travelling' ||
        (m?.mode==='wait' && (leftBehind(m) || (!!m.at && m.at!==s.scene.at)));
}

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

// The same reunion on arrival or after clearing the room. End the separation
// once, even if Alaric leaves again before choosing Follow. The companion
// shares the meeting, never the intervening fight or its rewards.
export function reunionEvents(s,m,location=s.scene.location) {
    const who=m.who, where=placeTrail(s,m.at).join(' › ') || 'the last fight';
    const both=['pc',who];
    return [
        {t:'scene.entered',d:{id:who,band:'SHORT'}},
        {t:'party.member',d:{...m,previous:m.revision ?? 0,lastContact:null}},
        {t:'memory.recorded',d:{memory:{
            id:'m.reunion.'+m.lastContact.encounter+'.'+who, kind:'reunion', importance:7,
            turn:s.turn, minute:s.clock.minute, location, place:where,
            who:both, witnesses:both, seen:both,
            text:'{pc} and '+playerLabel(s,who)+' reunited at '+where+' after their retreat separated them.'
        }}}
    ];
}

export function reunitedHere(s,enc) {
    const pc=enc.combatants.pc.current;
    if (pc.escaped || pc.defeated) return [];
    return Object.values(s.party?.members || {}).filter(m=>leftBehind(m) && m.at===s.scene.at &&
        s.entities[m.who]?.status==='alive' && !s.scene.present.includes(m.who) &&
        m.lastContact.danger?.some(id=>enc.combatants[id]) && !remainingDanger(s,m).length)
        .flatMap(m=>reunionEvents(s,m));
}
