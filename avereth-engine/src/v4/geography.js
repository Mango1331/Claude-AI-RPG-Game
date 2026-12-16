// Read-only address book. No campaign, knowledge, travel, shop or spawn state.
import {normText} from '../util.js';
import {geography} from './geography_data.js';

export const atlasPlaces = new Map(), atlasChildren = new Map();
const names = new Map(), countries = new Map();
const key = s => normText(s).replace(/[’']/g,'').trim();
const kinds = {realm:'realm',city:'settlement',village:'settlement',scene:'region',wild:'wilderness',ward:'district'};
function index(map,k,value) {
    if (!map.has(k)) map.set(k,[]);
    map.get(k).push(value);
}
for (const [id,name,type,up,detail,description,animals,family,risk,biome,direction] of geography) {
    const row = {id,name,type,up,detail,description,animals,family,risk,biome,direction,kind:kinds[type] || 'site'};
    atlasPlaces.set(id,row);
    index(names,key(name),row);
    index(atlasChildren,up,row);
    if (type === 'realm') countries.set(detail,row);
}
export function parentOf(row,kind) {
    for (;row;row=atlasPlaces.get(row.up)) if (row.kind===kind) return row;
}
for (const row of atlasPlaces.values()) row.realm=parentOf(row,'realm').detail;
const only = rows => rows.length===1 ? rows[0] : null;
export function fixedAddress(s,id) {
    const p=s.places?.[id];
    if (!p) return;
    if (p.atlas) return atlasPlaces.get(p.atlas);
    if (p.kind==='realm') return countries.get(id);
    // Fallback for seeded addresses only. Never silently migrate an organically named shop or dungeon.
    if (p.by==='content' && (p.kind==='settlement' || p.dungeon?.real))
        return only((names.get(key(p.name))||[]).filter(r=>r.realm===p.realm && r.kind===p.kind));
}
// One navigation anchor for both a new and a replayed campaign. An
// outside start lies in the actual local area containing the settlement.
export function navigationAddress(s,id){
    const p=s.places?.[id];
    if(!p)return;
    const direct=fixedAddress(s,id);
    if(direct)return direct;
    if(p.umland_of || (p.by==='content' && id===p.parent+'.verge')){
        const town=fixedAddress(s,p.umland_of || p.parent);
        return town && atlasPlaces.get(town.detail);
    }
    if(p.tags?.includes('guild_hall')){
        const town=parentOf(surroundings(s,p.parent),'settlement');
        if(town)return only((atlasChildren.get(town.id)||[]).flatMap(r=>r.type==='ward'?
            atlasChildren.get(r.id)||[]:[r]).filter(r=>r.detail==='guild'));
    }
}
export function surroundings(s,id) {
    for (let n=0;id && n<10;n++,id=s.places[id]?.parent) {
        const p=s.places[id];
        const row=fixedAddress(s,p?.umland_of || id);
        if (row) return row;
    }
}
// The plate parent need not be a campaign parent. A direct trip never creates intermediate stops.
export function matchAddress(s,n,parent) {
    const context=surroundings(s,parent), town=parentOf(context,'settlement');
    const hits=(names.get(key(n.name))||[]).filter(r=>{
        if (r.type==='realm' || n.kind==='interior') return false;
        // Generic local names such as Old Quarry occur in many campaigns.
        // Match a map landmark only inside its specific named subarea.
        if (r.type==='site') return n.kind==='site' && parentOf(context,'wilderness')?.id===r.up;
        if (['ward','service'].includes(r.type)) return town && parentOf(r,'settlement')===town
            && (context.kind!=='district' || r.up===context.id || r===context);
        return r.kind===n.kind || n.kind==='site' || (r.type==='scene' && n.kind==='wilderness');
    });
    const local=hits.filter(r=>r.realm===s.places[parent]?.realm);
    const scoped=local.length ? local : hits;
    // Some wards are named after their landmark. Preserve both identities.
    const typed=scoped.filter(r=>r.kind===n.kind);
    return only(typed.length ? typed : scoped);
}
export const riskWords = [null,'low','guarded','dangerous','severe'];
export const riskLabels = [null,'gering','erhöht','hoch','sehr hoch'];
// No inference from mere membership in a visited realm or a pin on a map.
export function knownRisk(p,here=false) {
    const row=atlasPlaces.get(p?.atlas);
    if (!row?.risk || ['unknown','false'].includes(p.known)) return null;
    return here || p.visited || p.known==='visited' || p.reports?.some(r=>
        r.danger===riskWords[row.risk] && (['map','written'].includes(r.how) || (r.how==='told' && r.by)))
        ? riskLabels[row.risk] : null;
}
