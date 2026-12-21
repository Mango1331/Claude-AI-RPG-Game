// Public terrain of a country the traveller has entered, as in world/projection.
// Looking at a plate is read-only. Only a chosen GO can consult the chart as a source.
import {roads} from './routes_data.js';
import { atlasPlaces, fixedAddress } from './geography.js';
import { normText, slug } from '../util.js';
import { knownPlace } from './place_book.js';
import { dungeonOf } from './dungeon.js';
import { travelPlan } from './routes.js';
import { placeSide } from './movement.js';

function entered(s,realm) {
    return knownPlace(s,realm) && Object.values(s.places).some(p=>p.realm===realm && knownPlace(s,p.id) &&
        (p.visited || p.known==='visited' || p.kind==='settlement' && p.known!=='reported' ||
        p.id===s.scene.at && (p.kind!=='realm' || !s.scene.passage)));
}

// Only shared printed junctions open a first approach. The destination is the
// region on the far side, never a town, Dungeon or the junction itself.
const borders=new Map();
for(const [a,b,land,,,spans] of roads) {
    for(const node of [a,b])if(node.startsWith('@')){
        if(!borders.has(node))borders.set(node,new Map());
        const tile=atlasPlaces.get(spans.at(node===a?0:-1)?.[1]);
        if(tile?.type==='wild')borders.get(node).set(land,atlasPlaces.get(tile.up));
    }
}

export function borderTrip(s,content,realm) {
    const from=fixedAddress(s,s.places[s.scene.at]?.realm),to=fixedAddress(s,realm);
    if(!from || !to || from===to || s.scene.passage || s.encounter || s.pending_combat?.length ||
        dungeonOf(s,s.scene.at) || s.mode==='creation' || s.entities.pc?.status==='dead')return null;
    let best=null;
    for(const sides of borders.values()) {
        const row=sides.has(from.id) && sides.get(to.id);
        if(!row || row.realm!==realm || row.type!=='scene')continue;
        const trip=terrainTrip(s,content,row,true);
        if(!trip || trip.option.minutes>=(best?.option.minutes??Infinity))continue;
        best={...trip,option:{...trip.option,key:'border:'+realm,to:{new:to.name},label:to.name,
            say:'travel to the border of '+to.name,sub:'Border region · '+trip.option.minutes+' Min.',group:'far'}};
    }
    return best;
}

export function chartedTrip(s,content,name) {
    if (!name || typeof name!=='string' || s.encounter || s.pending_combat?.length || s.scene.passage ||
        dungeonOf(s,s.scene.at) || s.mode==='creation' || s.entities.pc?.status==='dead') return null;
    const label=normText(name);
    const rows=[...atlasPlaces.values()].filter(r=>['scene','wild'].includes(r.type) &&
        normText(r.name)===label && entered(s,r.realm));
    if (rows.length!==1) return null;
    return terrainTrip(s,content,rows[0],false);
}

function terrainTrip(s,content,row,border) {
    const places={...s.places},events=[];
    let parent=row.realm;
    for (const tile of row.type==='scene'?[row]:[atlasPlaces.get(row.up),row]) {
        if (!tile || tile.realm!==row.realm) return null;
        const matches=Object.values(places).filter(p=>p.atlas===tile.id ||
            (!p.atlas && p.realm===row.realm && p.kind===tile.kind && normText(p.name)===normText(tile.name)));
        if(matches.length>1 || matches[0]?.known==='false') return null;
        const old=matches[0];
        const stamp={turn:s.turn,minute:s.clock.minute};
        const report={...stamp,how:'map',by:null,where:'Regional atlas'};
        if(old) {
            if(!knownPlace(s,old.id)) {
                events.push({t:'place.updated',d:{id:old.id,set:{known:'reported'},report}});
                places[old.id]={...old,known:'reported'};
            }
            parent=old.id;
        } else {
            const base=(parent===row.realm?'loc':parent)+'.'+slug(tile.name);
            let id=base;
            for(let i=2;places[id];i++)id=base+'_'+i;
            const place={id,name:tile.name,kind:tile.kind,parent,realm:row.realm,tags:[],atlas:tile.id,by:'engine',
                created:stamp,known:'reported',reports:[report]};
            events.push({t:'place.created',d:{place}});
            places[id]=place;
            parent=id;
        }
    }
    if ((!border && knownPlace(s,parent)) || parent===s.scene.at) return null;
    const plan=travelPlan({...s,places},content,s.scene.at,parent);
    if(!plan?.minutes || (border && plan.legs[0]?.kind==='estimate')) return null;
    return {events,id:parent,option:{kind:'go',to:{new:row.name},label:row.name,say:'head for '+row.name,
        scope:'destination',minutes:plan.minutes}};
}

export function canExplore(s,content,at) {
    return !!at && s.scene.at===at && !s.scene.passage && !s.encounter && !s.pending_combat?.length &&
        !s.scene.approaching && !s.scene.threats?.length && !dungeonOf(s,at) &&
        ['region','wilderness','site'].includes(s.places[at]?.kind) && placeSide(s,content,at)==='outside';
}
