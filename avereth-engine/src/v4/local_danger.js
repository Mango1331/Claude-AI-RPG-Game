// The destination and its residents are separate from an incident on the
// way. A local opening never rolls dice, adds bodies or starts a fight.
// Store it with the resolved step so host, extractor and reload agree.
import {rankIndex,rankOf} from '../derived.js';
import {atlasPlaces} from './geography.js';
import {knownPlace} from './place_book.js';
import {habitatOf,populationsOf,populationOf} from './population.js';
import {standing} from './wild_arrival.js';

export const preyOnly = anchor => ['deer','horse','rat'].includes(anchor);

// A lodge and its surroundings point to the same clash. Keep that
// identity even when the hunter leaves or is invited along.
export function skirmishSite(s,range,area) {
    return range.adventurers && range.populations.some(p=>!preyOnly(p.anchor)) &&
        !Object.values(s.entities).some(e=>e.source?.why==='skirmish' &&
            (e.source.area || habitatOf(s,e.met_at || e.at))===area);
}

export function localInitiative(s,content,ctx,ordered) {
    const {auth,resolutions}=ctx;
    const pulse=auth.pulse;
    // A competing incident, interruption or explicitly selected encounter
    // has its own cast. A quiet leg guarantees passage, not a safe destination.
    if (!pulse?.governs || pulse.open || pulse.halt || pulse.sought?.length || pulse.hunts?.length ||
        pulse.exposure==='pause' || (pulse.reason && !['between_windows','repeat','narrator'].includes(pulse.reason)) ||
        s.encounter || s.pending_combat?.length || s.scene.passage || s.scene.approaching ||
        s.scene.concealed?.includes('pc') || s.scene.threats?.length || auth.sneak || auth.rest ||
        ordered.length!==1 || resolutions.length!==1 || !['resolved','authorized'].includes(resolutions[0].status)) return;
    const go=auth.gos?.[0], step=ordered[0];
    if (go) {
        if (auth.gos.length!==1 || go.to===s.scene.at || go.after || go.guide || go.halt || go.stop ||
            go.nearby || go.front || go.sneak || go.manner?.kind==='stealth' || !knownPlace(s,go.to)) return;
    } else {
        const search=step.type==='activity' && step.kind==='search';
        if (!search && step.type!=='other' && step.type!=='move' &&
            !(step.type==='go' && resolutions[0].reason==='within the place')) return;
        if (ctx.searchChecks?.some(k=>!k.search || k.at!==s.scene.at || !k.success || k.stat!==null ||
            k.quarry || k.found || k.expedition || k.result)) return;
    }
    const at=go?.to || s.scene.at, place=s.places[at];
    // Never repopulate a cleared camp. A scouted garrison is already known,
    // including the named leader and surviving members of a previous fight.
    const row=atlasPlaces.get(place?.atlas);
    const dangerous=place?.kind==='wilderness' && !place.umland_of && row?.type==='wild' && row.risk>=3;
    if (ctx.arrivalRoster?.at===at && (place?.wildCamp || dangerous)) {
        const ids=ctx.arrivalRoster.ids.filter(id=>s.entities[id].threat!==false);
        if (ids.length) return {at,ids};
        return;
    }
    if (!dangerous || place.wildCamp) return;
    const level=s.entities.pc.sheet?.level;
    if (!level) return;
    const rank=rankIndex(rankOf(level,content),content);
    // Filter the whole habitat. Stronger groups can appear and be avoided
    // before contact. Never scale their stats or substitute a different body.
    const groups=populationsOf(s,at).filter(p=>p.regional && p.group?.[1] && p.levels?.[1]<=level+2 &&
        rankIndex(rankOf(p.levels[1],content),content)<=rank && !preyOnly(p.anchor) &&
        content.anchors.has(p.anchor) && content.anchors.get(p.anchor).temperament!=='skittish' &&
        (p.anchor!=='aquatic' || 'bmlocsi'.includes(row.biome)))
        .map(p=>({population:p.key,species:p.species,anchor:p.anchor,count:p.group[1]}));
    if (groups.length) return {at,groups};
}

// Recheck identities and the place after all arrival and positioning lines.
// A larger pack cannot bypass its habitat limit by reporting one attacker.
export function localAttacker(s,local,actor) {
    if (!local || s.scene.at!==local.at || s.scene.passage || s.encounter ||
        !standing(s,actor) || actor.threat===false || s.scene.concealed?.includes(actor.id)) return false;
    if (local.ids) return local.ids.includes(actor.id);
    if (actor.kind!=='creature' || actor.profile?.type!=='normal' || actor.variation ||
        actor.slot || actor.special || actor.habitat!==local.at) return false;
    // Take-over may legitimately preserve a local name (for instance
    // different colours). Use the same habitat key for identity and size.
    const key=populationOf(s,actor)?.key;
    const group=local.groups.find(g=>g.population===key && g.anchor===(actor.profile?.anchor || actor.anchor));
    if (!group) return false;
    let count=0;
    for (const id of s.scene.present) {
        const e=s.entities[id];
        if (!standing(s,e) || e.habitat!==local.at || populationOf(s,e)?.key!==key) continue;
        if (++count>group.count) return false;
    }
    return count>0;
}

// Do not replace a live adversary's reaction by a movement-only panel.
// Being perceived is a precondition, never an order to attack.
export function canReact(s,id) {
    const e=s.entities[id];
    return !!standing(s,e) && !s.scene.concealed?.includes('pc') && !s.scene.concealed?.includes(id) &&
        !['unaware','suspicious'].includes(s.scene.awareness?.[id]) && s.scene.positions?.[id]?.cover!=='full';
}
export function localPressure(s) {
    return s.scene.present.some(id=>id!=='pc' && canReact(s,id) &&
        (s.scene.threats?.includes(id) || (s.entities[id]?.kind==='creature' && s.entities[id].threat!==false)));
}
