// A confirmed visit can staff a public counter. The directory, journey
// preview and intermediate steps never materialise people or stock.
import {hash32} from '../util.js';
import {setFactEvents, truth, statusOf} from '../knowledge.js';
import {tradeOf} from './counter.js';
import {fixedAddress} from './geography.js';
import {shopJobs, tradeOpenNow} from './settlement.js';
import {hallOf, membership} from './domain.js';
import {DESK_ROLE, deskStaff} from './guild.js';

function postStaff(s, emit, id, occupation, why, trade) {
    const at=s.scene.at;
    if (!s.entities[id]) {
        const source={kind:'engine',why};
        const entity={id, kind:'npc', name:null, descriptors:[occupation], traits:'', ...(trade?{trade}:{}),
            status:'alive', at, home:at, location:s.scene.location, template:'commoner', card:{},
            created:{turn:s.turn,minute:s.clock.minute}, source};
        emit({t:'entity.created',d:{entity}});
        for (const e of setFactEvents(s,{s:id,p:'occupation',o:occupation,source})) emit(e);
    }
    emit({t:'scene.entered',d:{id,band:'SHORT'}});
    emit({t:'scene.awareness',d:{id,level:'aware'}});
}

function quiet(s) {
    return s.mode==='story' && !s.encounter && !s.scene.threats?.length && !s.pending_combat?.length && !s.scene.passage;
}

export function staffCounter(s, content, emit) {
    const at = s.scene.at;
    const jobs = shopJobs(fixedAddress(s,at)?.role);
    if (!jobs || !quiet(s) || !tradeOpenNow(s,fixedAddress(s,at)?.role)) return;
    for (const [trade, occupation] of jobs) {
        // Respect established staff, including an absence or death. The
        // normal seller/visibility checks still govern every interaction.
        const id = 'npc.shop_'+hash32(at)+'_'+trade;
        const known = s.entities[id];
        const atWork = Object.values(s.entities).filter(e=>e.kind==='npc' &&
            (e.at===at || e.home===at || s.scene.present.includes(e.id)) && !s.party?.members?.[e.id]);
        if (atWork.some(e=>e.id!==id && (e.trade===trade || tradeOf(s,e.id,content)===trade))) continue;
        if (known) {
            if (known.source?.why!=='shop' || known.status!=='alive' || known.at!==at ||
                known.away || s.party?.members?.[id] || s.scene.present.includes(id)) continue;
        }
        postStaff(s,emit,id,occupation,'shop',trade);
    }
}

const deskId=hall=>'npc.guild_desk_'+hash32(hall);
function hallStaff(s,hall) {
    return Object.values(s.entities).filter(e=>e.kind==='npc' &&
        (e.home===hall || e.at===hall || s.scene.present.includes(e.id)) &&
        (e.id===deskId(hall) || DESK_ROLE.test([truth(s,e.id,'occupation')[0]?.o,e.traits,...(e.descriptors||[])].join(' '))));
}

function onDuty(s,e) {
    const role=truth(s,e.id,'occupation')[0];
    // Older narrated visits can lack at/home. Presence supplies missing
    // location data only here, never a conflicting location or an absence.
    const here=s.scene.present.includes(e.id);
    const matches=place=>place===s.scene.at || (here && place==null);
    return matches(e.at) && matches(e.home) && !e.away && !e.left && e.met!==false &&
        statusOf(s,e.id)==='alive' && !s.party?.members?.[e.id] && !s.scene.concealed?.includes(e.id) &&
        s.scene.awareness[e.id]!=='unaware' && role && (!role.visibility || role.visibility==='public') && DESK_ROLE.test(role.o);
}

// A named handover can disambiguate colleagues. It grants no automatic
// staff binding and no right to enter after hours.
export function deskRecipients(s) {
    const seen=new Set(deskStaff(s));
    return hallStaff(s,s.scene.at).filter(e=>seen.has(e.id) && onDuty(s,e)).map(e=>e.id);
}

// The player and the scene must agree on one available public attendant.
export function staffedDesk(s, {postedSince} = {}) {
    const staff=hallStaff(s,s.scene.at);
    if (staff.length!==1 || !onDuty(s,staff[0]) || !deskStaff(s).includes(staff[0].id)) return false;
    // Counter interactions only need the attendant. Overnight access also needs
    // a posting in this night, recorded by the existing occupation fact.
    if (postedSince == null) return true;
    const posted=truth(s,staff[0].id,'occupation')[0]?.since?.minute;
    return Number.isInteger(posted) && postedSince <= posted && posted <= s.clock.minute;
}

// "Registrar" and "clerk" can refer to the same person. Only a sole public
// attendant can bind, and only the anonymous routine may gain a new name.
export function guildAttendant(s, line) {
    if (!line.here || line.more || line.unseen || line.away || !DESK_ROLE.test(line.role||'') ||
        hallOf(s,s.scene.at)!==s.scene.at) return null;
    const staff=hallStaff(s,s.scene.at);
    if (staff.length!==1 || !onDuty(s,staff[0])) return null;
    const [e]=staff;
    if (line.name && (e.name || e.source?.why!=='guild_desk')) return null;
    return e.id;
}

// The Guild is an institution, independent of shop hours. Resolve its public
// desk only after the report's people, absences and final location are known.
// A saved visit with no clerk can recover on the next ordinary reply.
export function staffGuildDesk(s, emit, arrival) {
    const hall=s.scene.at;
    if (!hall || hallOf(s,hall)!==hall || !quiet(s) ||
        (!arrival && !s.places[hall].visited)) return;
    const id=deskId(hall);
    const staff=hallStaff(s,hall);
    if (!staff.length) {
        if (!membership(s) && !s.entities[id]) postStaff(s,emit,id,'Guild clerk','guild_desk');
        return;
    }
    // Never fill a hidden, ambiguous or explicitly vacant post with a second
    // person. Only a fresh arrival can restore an on-site public employee.
    if (!arrival || staff.length!==1) return;
    const [e]=staff;
    if (!onDuty(s,e) || s.scene.present.includes(e.id)) return;
    postStaff(s,emit,e.id,'Guild clerk','guild_desk');
}
