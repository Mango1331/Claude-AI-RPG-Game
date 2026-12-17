// Read-only address book. No campaign, knowledge, travel, shop or spawn state.
import {normText} from '../util.js';
import {planTowns, facilities} from './towns.js';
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
}
planTowns(atlasPlaces);
for (const row of atlasPlaces.values()) {
    index(names,key(row.name),row);
    if(row.alias) index(names,key(row.alias),row);
    index(atlasChildren,row.up,row);
    if (row.type === 'realm') countries.set(row.detail,row);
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
// The one vocabulary of public town services (shared with local_context.js): the words a story uses for a kind of service
// and the atlas service types that kind covers.
export const serviceWords = [
    [/\b(smith|smithy|forge|blacksmith|schmied\w*)\b/,'forge'],
    [/\b(inn|lodging|tavern|taverne|gasthaus|unterkunft)\b/,'inn'],
    [/\b(guild|gilde)\b/,'guild'],[/\b(market|markt)\b/,'market'],
    [/\b(temple|chapel|tempel)\b/,'chapel']
];
const serviceTypes = {forge:['forge'],inn:['inn'],guild:['guild'],market:['market'],chapel:['chapel','temple']};
// Words that only say "the part of town" or "the building" around a service word: "the market district", "the smith's shop".
const placeWords = /^(?:district|quarter|ward|square|street|streets|row|lane|place|area|stalls?|shop|hall|house|yard)$/;
const wardWords = /\b(?:district|quarter|ward)\b/;
/**
 * AP-01: a generic town word the story uses for a place ("the market district", "the smith's shop") is the one atlas place of
 * that kind in his town: a service by its type, a ward ("district") as the one ward holding every such service. Nothing for a
 * name with any word of its own ("the old market", "the merchants' quarter"), outside a town, or where two places would fit.
 * Never a new canonical ward.
 */
export function genericAddress(s,n,parent) {
    const town=parentOf(surroundings(s,parent),'settlement');
    if (!town || !n?.name) return;
    const words=normText(n.name).replace(/[’']s\b|s[’']/g,'').replace(/[’'.,]/g,' ').split(/\s+/).filter(w=>w && !/^(?:the|a|an|local|town|towns|city)$/.test(w));
    const streets=atlasChildren.get(town.id)||[];
    const all=streets.concat(streets.flatMap(r=>atlasChildren.get(r.id)||[]));
    const phrase=words.join(' ');
    if (n.kind==='district' || n.kind==='region') {
        if (phrase==='adelsviertel' && town.noble) return atlasPlaces.get(town.noble);
        const f=phrase.replace(/ (?:district|quarter|ward)$/, '');
        const hit=only(streets.filter(r=>r.functions?.some(k=>key(k)===f)));
        if (hit && f!==phrase) return hit;
    } else if (['site','interior'].includes(n.kind)) {
        const door=only(all.filter(r=>r.primary && key(facilities[r.role][0])===phrase));
        if (door) return door;
    }
    const core=words.filter(w=>!placeWords.test(w));
    if (core.length!==1) return;
    const kind=serviceWords.find(([re])=>re.test(core[0]))?.[1];
    if (!kind) return;
    const services=all.filter(r=>r.type==='service' && serviceTypes[kind].includes(r.detail));
    if (n.kind==='district' || wardWords.test(normText(n.name))) {
        const wards=[...new Set(services.map(r=>r.up))].map(id=>atlasPlaces.get(id)).filter(r=>r?.type==='ward');
        return n.kind==='district' || n.kind==='region' ? only(wards) : undefined;
    }
    return ['site','interior'].includes(n.kind) ? only(services) : undefined;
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
