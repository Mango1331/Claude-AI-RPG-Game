// Travel inputs to PULSE. No new place, encounter or knowledge is created
// here. In particular a span on the map is not an address in a campaign.
import {hash32} from '../util.js';
import {roads} from './routes_data.js';
import {ways} from './routes.js';
import {atlasPlaces,navigationAddress} from './geography.js';
import {knownPlace} from './place_book.js';
import {isArea,populationsOf} from './population.js';
import {regionalProfiles} from './habitats.js';

// A candidate in (start, end] belongs to exactly one action, including
// when the player splits a trip at that minute. The game clock travels
// with the save. No per-command counter, ticking timer or second RNG.
export function* roadWindows(seed,start,minutes){
    const width=45;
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

// Risk and wild species inform weights privately. Only an already visited,
// known, open habitat can supply a scene or a named population. An area
// learned by report is not promoted by walking through it.
export function roadEvidence(s,plan){
    const visited=new Map();
    for(const p of Object.values(s.places)){
        if(!isArea(s,p.id) || !knownPlace(s,p.id) || p.id===plan.to || !(p.visited || p.known==='visited'))continue;
        // A known countryside can hold a local halt even without an atlas
        // key on its place. Prefer a directly visited landscape over it.
        if(p.umland_of && knownPlace(s,p.umland_of)){
            const field=navigationAddress(s,p.id)?.id;
            if(field && !visited.has(field))visited.set(field,p.id);
        }else if(p.atlas)visited.set(p.atlas,p.id);
    }
    return after=>{
        const {type,area,land}=roadSection(plan,after);
        const row=atlasPlaces.get(area);
        const at=row?.realm===atlasPlaces.get(land)?.realm && (visited.get(area)||visited.get(row?.up));
        const profiles=at?populationsOf(s,at):regionalProfiles(area);
        const native=profiles.find(p=>!p.regional)||profiles[0];
        const risk=row?.risk??2;
        const exposure=ways[type]?.exposure??1;
        const danger=exposure*(.55+.25*risk)*(native?.regional?1:native?1.25:.75);
        // Private inputs for family selection. Never spread these into auth.
        const same = row && row.realm===atlasPlaces.get(land)?.realm;
        return {type,at,danger,row:same ? row : null,land,profiles:same ? profiles : [],modifier:Math.round(3*(exposure-1)+1.5*(risk-2)),
            species:at && native?.species};
    };
}
