// K4. Positive opt-in and exact profile: an evolved mixed technique does not
// pick up the right to move its counterattack, healing or movement to a friend.
import { activePartner } from '../combat_roles.js';
import { lineBand,visibleToPc } from '../party_line.js';
import { hash32 } from '../util.js';

const profiles = {guard:'temp_def',ward:'barrier'};
const pilots = {'warrior.guard':'guard','mage.arcane_ward':'ward'};
export function protectionFamily(skill) {
    const family=skill?.protectionFamily ?? pilots[skill?.base_skill || skill?.id];
    return family && Object.hasOwn(profiles,family) && !skill.attack && !skill.ammo &&
        skill.effects?.length===1 && skill.effects[0].kind===profiles[family] ? family : null;
}

function present(enc,id) {
    const c=enc.combatants[id];
    return c && c.current.hp>0 && !c.current.escaped && !c.current.defeated && !c.current.surrendered && !c.current.peace;
}
function involved(enc,id) {
    const h=enc.helpers?.[id];
    return present(enc,id) && (id==='pc' || activePartner(enc,id) ||
        (h && h.to==null && !h.turned && !h.stood_down && enc.combatants[id].side==='ally'));
}
export function reachProtection(state,enc,source,id,line=enc.line) {
    if(source===id)return present(enc,id);
    return [source,id].every(who=>involved(enc,who) && Number.isSafeInteger(line?.x[who]) &&
        (who==='pc' || (state.scene.present.includes(who) && visibleToPc(state,who) &&
            !['dead','unconscious','expired'].includes(state.entities[who]?.status) &&
            !['withdrawn','declined','ended','stand_down','hostile'].includes(state.helpers?.[who]?.phase))) &&
        enc.combatants[who].current.cover!=='full') && ['ENGAGED','SHORT'].includes(lineBand(line,source,id));
}

// Called at application, never by a read-only menu. Ordinals live only in
// the encounter. An ordered phase stages these on the same clone as its cost.
export function protectiveEffect(enc,source,recipient,skill,eff,family) {
    const n=enc.protectionSeq=(enc.protectionSeq||0)+1;
    const actionId=[enc.id,enc.round,source,skill.id,enc.log.length].join('/');
    return {...eff,source,recipient,skillRef:skill.id,actionId,effectId:actionId+'/'+n,
        revision:skill.revision ?? hash32(JSON.stringify(skill)),...(family?{family}:{})};
}

// Earlier drafts wrote a separate tag for the linked version of Ward.
// Compare old effects without mutating the saved encounter on inspection.
export const effectFamily=e=>e.family==='linked_ward'?'ward':e.family;

// A refresh replaces the *whole* package. We never keep someone else's
// magnitude on the new clock. Equal or weaker protection may buy more time:
// the later source turn in the cyclic order is the later expiry. Identical
// remaining duration and strength do not justify charging for another cast.
export function renewProtection(enc,source,recipient,family,value) {
    const old=enc.combatants[recipient].current.effects.find(e=>effectFamily(e)===family);
    if(!old)return {};
    const rest=old.hp ?? old.value;
    const after=id=>{
        const i=enc.order.indexOf(id);
        return i<0 ? 0 : i>enc.turn_index ? i : i+enc.order.length;
    };
    const longer=after(source)>after(old.source);
    if(value<=rest && !longer)return {illegal:'Already protected. The new effect adds neither strength nor duration.'};
    return {replaces:{source:old.source,rest,longer}};
}

export function pruneProtection(enc,ended=false) {
    for(const c of Object.values(enc.combatants)) {
        c.current.effects=c.current.effects.filter(e=> !e.recipient ||
            !ended && (e.source===e.recipient ? present(enc,e.source) : involved(enc,e.source) && involved(enc,e.recipient)));
    }
}
