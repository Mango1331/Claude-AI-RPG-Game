// Visits use only established occupants. Reading a route has no effect on
// profiles, gear, awareness or combat. A roster never implies a live fight.
import {dungeonOf,trueDungeonOf} from './dungeon.js';
import {settlementOf} from './domain.js';
import {normText} from '../util.js';

export const standing = (s,e) => e && e.status==='alive' && !e.expired && !e.fled && !e.surrendered_to &&
    !e.custody && !e.away && !s.party?.members?.[e.id];

export function approachGroup(s,actors,at,kind) {
    const events=[],ids=[];
    for (const actor of actors) {
        const {id}=actor;
        const old=s.entities[id];
        ids.push(id);
        if (old && at===s.scene.at && s.scene.present.includes(id)) continue;
        events.push({t:'scene.entered',d:{id,band:'MEDIUM'}});
        if (actor.kind==='npc') events.push({t:'scene.tactical',d:{id,relevant:true,threat:true}});
    }
    return {events,ids,kind,at};
}

// Also protects stock when the player escaped, leaving an occupied site.
export function campGuards(s,place) {
    if (!place?.wildCamp) return [];
    return Object.values(s.entities)
        .filter(e=>e.source?.why==='encampment' && e.source.site===place.id && standing(s,e) && (e.left?.at || e.at)===place.id);
}

// Scouting reveals a fixed garrison from outside. Both a remote report and a
// mistaken "here" can otherwise duplicate it, or send its named leader away.
// Check the original person line before identity expands it into enter/leave.
export function scoutingEcho(s,site,d) {
    const atCamp=s.scene.at===site?.id;
    if (!site?.wildCamp || (!atCamp && s.scene.at!==site.parent) ||
        !['person','person.new','creature.new','enter','leave'].includes(d.type)) return false;
    const known=s.entities[d.id] || s.entities[d.who] || s.entities[d.ref];
    if (known) return !atCamp && known.source?.site===site.id;
    // On the arrival turn extra descriptions, even labelled 'more', cannot
    // expand the established garrison. Other visitors retain their own lines.
    if (atCamp && (d.present===false || !['creature.new','person','person.new'].includes(d.type))) return false;
    if (!atCamp && (d.more || d.namesake_of)) return false;
    const where=d.away?.where ?? d.scene ?? d.at;
    if (where && where!=='here' && where!==site.id &&
        normText(where?.new?.name || where)!==normText(site.name)) return false;
    const {leader,kind}=site.wildCamp;
    if ((d.name || d.who) && (!atCamp || !d.role)) return normText(d.name || d.who)===normText(leader);
    if (normText(d.ref)===normText(leader)) return true;
    const words=normText(d.species || d.role || d.ref).split(/[^a-z]+/);
    return words.includes(kind) || words.includes(kind+'s');
}

// Pure projection against the state before a booked arrival. Same survivor,
// same gear and wounds. A dead, fled, surrendered or absent leader stays gone.
export function wildArrival(s,content,to,party=[]) {
    const place=s.places?.[to];
    if (!place || s.encounter || s.pending_combat?.length || dungeonOf(s,to) ||
        trueDungeonOf(s,to) || settlementOf(s,to)) return null;
    if (place.wildCamp) {
        const actors=campGuards(s,place).filter(e=>!party.includes(e.id));
        const roster=actors.map(e=>[e.name,e.species || e.role,e.type==='elite'?'elite':''].filter(Boolean).join(' '));
        return {...approachGroup(s,actors,to,'camp'),
            note:place.name+(actors.length?' · exactly '+actors.length+' in sight at medium range, leader included: '+roster.join(', '):' · the garrison is gone.')};
    }
    const actors=Object.values(s.entities).filter(e=>e.source?.why==='wild hunt' && standing(s,e) &&
        e.left?.at===to && !s.scene.present.includes(e.id) && !party.includes(e.id));
    if (!actors.length) return null;
    return {...approachGroup(s,actors,to,'hunt'),
        note:'The same quarry is here: '+actors.map(e=>e.species).join(', ')+'.'};
}
