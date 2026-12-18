// Travel inputs to PULSE. No new place, encounter or knowledge is created
// here. In particular a span on the map is not an address in a campaign.
import {hash32} from '../util.js';
import {roads} from './routes_data.js';
import {ways} from './routes.js';
import {atlasChildren,atlasPlaces,navigationAddress,parentOf,surroundings} from './geography.js';
import {knownPlace} from './place_book.js';
import {habitatOf,isArea,populationsOf} from './population.js';
import {sameSpecies} from './domain.js';
import {regionalProfiles} from './habitats.js';

const windowMinutes=45;

// A candidate in (start, end] belongs to exactly one action, including
// when the player splits a trip at that minute. The game clock travels
// with the save. No per-command counter, ticking timer or second RNG.
export function* roadWindows(seed,start,minutes){
    const width=windowMinutes;
    for(let i=Math.floor(start/width);i<=Math.floor((start+minutes)/width);i++){
        const draw=(tag,n)=>parseInt(hash32(`${seed}|road|${i}|${tag}`),16)%n;
        const after=i*width+draw('offset',width)-start;
        if(after>0 && after<=minutes)yield {after,roll:draw('pulse',10000)/100,draw};
    }
}

export function roadSection(plan,after){
    let elapsed=plan.paid+after;
    for(const leg of plan.legs){
        if(elapsed>leg.minutes){elapsed-=leg.minutes;continue;}
        const type=leg.type||leg.kind;
        if(leg.kind!=='road')return {type};
        const lo=leg.lo??0,hi=leg.hi??1;
        const t=lo+(hi-lo)*elapsed/leg.minutes;
        const arc=Math.round((leg.reverse?1-t:t)*10000);
        const area=roads[leg.index][5].findLast(([start])=>start<=arc)?.[1];
        return {type,area,land:leg.land};
    }
    return {};
}

// The printed leg owns the border crossing. A neighbouring polygon
// sampled near the pass may already be on the other side.
export function roadRealm(s,plan,after){
    if(!plan || !(after>0))return;
    const {land}=roadSection(plan,after);
    const id=atlasPlaces.get(land)?.realm;
    if(s.places[id]?.kind==='realm' && knownPlace(s,id))return id;
}

// Keep the atlas span even if the campaign only has an umbrella area
// (a surrounding countryside or a wider landscape). Only actual campaign
// populations have keys. A book entry may override an atlas population.
function fauna(s,id,row){
    const local=regionalProfiles(row?.id);
    if(!id)return local;
    // A fixed population at a single work site does not raise the risk of every
    // road crossing the surrounding district. Its local hunts stay available.
    const profiles=populationsOf(s,id).filter(p=>!p.site_only);
    if(s.places[id]?.atlas===row?.id)return profiles;
    return [...profiles.filter(p=>!p.regional),
        ...local.filter(p=>!profiles.some(q=>!q.regional && sameSpecies(q.species,p.species)))
            .map(p=>profiles.find(q=>sameSpecies(q.species,p.species)) || p)];
}

// No arc on wild/overland estimates. An endpoint supports local silhouettes
// for at most one window. Farther away only use body plans recurring across
// landscapes of the same realm, without asserting a waterway or border.
function estimatedFauna(s,plan){
    function end(id){
        const address=navigationAddress(s,id) || surroundings(s,id);
        const town=parentOf(address,'settlement');
        const row=town ? atlasPlaces.get(town.detail) : parentOf(address,'wilderness') || parentOf(address,'region');
        return {land:parentOf(row || address,'realm')?.id,row,profiles:fauna(s,habitatOf(s,id),row)};
    }
    const a=end(plan.from),b=end(plan.to);
    const land=a.land && a.land===b.land ? a.land : 'other';
    const regional=(atlasChildren.get(land) || []).filter(r=>r.type==='scene').flatMap(r=>regionalProfiles(r.id));
    const profiles=regional.filter(p=>p.anchor!=='aquatic' && regional.some(q=>q!==p && q.anchor===p.anchor));
    return after=>{
        const from=(plan.tail??0)+plan.paid+after, to=plan.minutes-after;
        if(Math.min(from,to)<=windowMinutes)return from<to ? a : b;
        return {land,profiles,broad:true};
    };
}

// Site disclosure is separate from the mechanical evidence. A reported
// or unknown area contributes its real fauna without granting a visit.
export function roadEvidence(s,plan){
    const areas=new Map();
    for(const p of Object.values(s.places)){
        if(!isArea(s,p.id) || p.known==='false')continue;
        if(p.umland_of){
            const field=navigationAddress(s,p.id)?.id;
            if(field && !areas.has(field))areas.set(field,p.id);
        }else if(p.atlas)areas.set(p.atlas,p.id);
    }
    const estimate=plan.legs.some(l=>l.kind==='wild'||l.kind==='overland') && estimatedFauna(s,plan);
    return after=>{
        const {type,area,land}=roadSection(plan,after);
        const row=atlasPlaces.get(area);
        const same=row && row.realm===atlasPlaces.get(land)?.realm;
        const id=same && (areas.get(area)||areas.get(row.up));
        const place=s.places[id];
        const at=place && id!==plan.to && knownPlace(s,id) && (place.visited || place.known==='visited')
            && (!place.umland_of || knownPlace(s,place.umland_of)) ? id : undefined;
        const profiles=fauna(s,id,row);
        const native=profiles.find(p=>!p.regional)||profiles[0];
        const risk=row?.risk??2;
        const exposure=ways[type]?.exposure??1;
        const danger=exposure*(.55+.25*risk)*(native?.regional?1:native?1.25:.75);
        // Estimates supply cast only, never exposure, time, a named stop or
        // a visit. Keep the existing risk and roll on every estimated leg.
        const evidence=type==='wild'||type==='overland' ? estimate(after)
            : {land,row:same ? row : null,profiles:same ? profiles : []};
        return {type,at,danger,...evidence,modifier:Math.round(3*(exposure-1)+1.5*(risk-2)),
            species:at && native?.key ? native.species : undefined};
    };
}
