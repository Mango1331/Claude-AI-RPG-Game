import { englishPlate, mapLabel } from './labels.js';
// Read-only join of the published sheets with the existing place/quest book.
// Nothing here is an engine destination. Never write these ids into the fold.
import { citySheets } from './city.js';
import { atlasModel, activeAtlasQuests } from '../atlas-model.js';
import { settlementVisited } from '../../../v4/settlement.js';

const name = text => String(text ?? '').normalize('NFKC').toLowerCase()
    .replace(/^the\s+/, '').replace(/[’']/g, '').trim();
const unique = items => items.length === 1 ? items[0] : undefined;
const towns = ['city', 'village'];
const areas = ['scene', 'wild'];
const maps = ['world', 'realm', ...towns, ...areas, 'ward'];

// Static only. No chat, discoveries, flags or choices in the shared index.
export function indexSheets(world, blocks) {
    const all = citySheets([...world, ...blocks.flatMap(b => b.items)].map(englishPlate));
    const db = Object.fromEntries(all.map(o => [o.id, o]));
    const paths = new Map(), children = {}, names = new Map();
    function chain(id) {
        if (!id) return [];
        if (!paths.has(id)) paths.set(id, [...chain(db[id].up), id]);
        return paths.get(id);
    }
    for (const o of all) {
        if (o.up) (children[o.up] ??= []).push(o.id);
        const key = name(o.n);
        if (!names.has(key)) names.set(key, []);
        names.get(key).push(o);
        if (o.alias && name(o.alias)!==key) {
            if (!names.has(name(o.alias))) names.set(name(o.alias),[]);
            names.get(name(o.alias)).push(o);
        }
        chain(o.id);
    }
    const countries = world.filter(o => o.realm);
    const roads = countries.flatMap((o,i) => blocks[i].roads.map(r => ({...r, land:o.id})));
    const lands = new Map(countries.map(o => [o.realm, o.id]));
    return {db, children, names, roads, lands, chain, all};
}

// A named, actually agreed stretch of a surveyed road. Never calculate a route
// from two places or attach a marker to an unknown intermediate stop.
function escort(where, origin, resolve, index, seen) {
    const match = /^(?:(?:from |von )?(.+?)\s+(?:→|->|to|nach)\s+)?(.+?)\s+(?:via|über|along|on)\s+(.+)$/i.exec(where);
    if (!match) return null;
    const start = match[1] ? resolve(match[1]) : origin, end = resolve(match[2]);
    if (!start || !end || start === end) return null;
    const road = unique(index.roads.filter(r => (name(r.name) === name(match[3]) || name(mapLabel(r.name)) === name(match[3])) &&
        index.db[start]?.up === r.land && index.db[end]?.up === r.land));
    if (!road) return null;
    const a = road.stops.indexOf(index.db[start].n), b = road.stops.indexOf(index.db[end].n);
    if (a < 0 || b < 0) return null;
    const lo = Math.min(a,b), hi = Math.max(a,b)+1;
    const known = road.stops.slice(lo,hi).every(stop => {
        if (!stop) return true;
        const id = resolve(stop);
        return seen.has(id) && index.db[id]?.up === road.land;
    });
    if (!known) return null;
    const points = road.points.slice(lo,hi);
    return {land:road.land, points:a < b ? points : points.reverse(), target:end,
        text:index.db[start].n + ' → ' + index.db[end].n + ' · ' + mapLabel(road.name)};
}

import {atlasChildren,atlasPlaces,riskLabels,navigationAddress} from '../../../v4/geography.js';
import {regionalProfiles} from '../../../v4/habitats.js';

// U40: public planning guidance only. Never project creatures, rare profiles or discovery state.
// Regions have no individual risk rating. Use the upper median of their public districts.
export function terrainEstimate(id) {
    const row=atlasPlaces.get(id);
    if(!['scene','wild'].includes(row?.type))return null;
    const ratings=(atlasChildren.get(id)||[]).filter(r=>r.type==='wild' && r.risk).map(r=>r.risk).sort((a,b)=>a-b);
    const risk=row.risk || ratings[Math.floor(ratings.length/2)];
    const danger=riskLabels[risk];
    const bands=[];
    for(const [lo,hi] of regionalProfiles(id).map(p=>p.levels).sort(([a],[b])=>a-b)){
        const prior=bands.at(-1);
        if(prior && lo<=prior[1]+1)prior[1]=Math.max(prior[1],hi);
        else bands.push([lo,hi]);
    }
    const levels=bands.map(([a,b])=>a===b?a:a+'–'+b).join(' / ');
    return danger && levels ? {risk,danger,bands,levels} : null;
}
export function terrainGuide(id) {
    const estimate=terrainEstimate(id);
    return estimate ? `Danger ${estimate.danger} · Recommended Lv ${estimate.levels} (estimate)` : '';
}

export function projectAtlas(state, content, index) {
    const active = activeAtlasQuests(state, content);
    const book = atlasModel(state, content, active);
    const {entries, here, blocked} = book;
    const {lands, names, chain:fixed} = index;
    const db = Object.create(null), children = {}, links = new Map(), reverse = new Map();
    const seen = new Set(), visited = new Set(), entered = new Set(), resolving = new Set();
    function attach(o) {
        if (!o || db[o.id]) return;
        attach(index.db[o.up]);
        db[o.id] = o;
        if (o.up) (children[o.up] ??= []).push(o.id);
    }
    for (const o of index.all) if (['world','realm'].includes(o.t)) attach(o);
    // A bare realm can be the anonymous host of a road stop. Presence
    // and recent scene history alone must not unlock that country's plate.
    const onRoad=state.scene.passage && state.places[here]?.kind==='realm';
    function bind(p, id) {
        if (!id) return;
        links.set(p.id, id);
        seen.add(id);
        if (!reverse.has(id) || p.here) reverse.set(id, p.id);
        const visit=p.kind==='realm' ? (p.here && !onRoad) || state.places[p.id]?.known==='visited' || state.places[p.id]?.visited
            : p.here || p.visited || (p.kind === 'settlement' && settlementVisited(state,p.id));
        if (visit) {
            for (const k of fixed(id)) {
                visited.add(k);
                // The seed lists important cities without a knowledge flag.
                // Only an actual visit unlocks their full street plan.
                if ((p.here || p.visited) && towns.includes(index.db[k].t)) entered.add(k);
            }
        }
        return id;
    }
    function landOf(p) {
        return lands.get(state.places[p.id].realm) || lands.get(p.parent) || lands.get(p.id);
    }
    function named(p, types, under) {
        const key = name(p.name);
        const candidates = names.get(key) || [];
        return unique(candidates.filter(o => types.includes(o.t) && (!under || fixed(o.id).includes(under))));
    }
    for (const p of entries.values()) {
        const canonical=navigationAddress(state,p.id);
        if(canonical && index.db[canonical.id]){bind(p,canonical.id);continue;}
        if (p.kind === 'realm') bind(p, lands.get(p.id));
        if (p.kind === 'settlement') bind(p, named(p, towns, landOf(p))?.id);
    }
    function locate(p) {
        if (!p || links.has(p.id)) return links.get(p?.id);
        if (resolving.has(p.id)) return;
        resolving.add(p.id);
        const address=state.places[p.id]?.atlas;
        if (address && index.db[address]) return bind(p,address);
        const region = landOf(p);
        const room = p.room?.vault;
        if (room && room !== p.id) return bind(p, locate(entries.get(room)));
        const parent = locate(entries.get(p.parent));
        const town = links.get(p.umlandFor) || (p.id.endsWith('.verge') ? parent : null);
        const field = index.db[town]?.landscape;
        if (field) return bind(p, index.db[field].up);
        const city = fixed(parent).find(k => towns.includes(index.db[k].t));
        let match;
        if (city) {
            const scope = index.db[parent].t === 'ward' ? parent : city;
            if (p.art === 'guild') match = unique(index.all.filter(o => o.t === 'service' &&
                (o.sym === 'guild' || o.tag === 'Guild') && fixed(o.id).includes(scope)));
            match ??= named(p, p.kind === 'district' ? ['ward'] : ['service'], scope);
        } else if (region || parent) {
            const under = areas.includes(index.db[parent]?.t) ? parent : region || parent;
            match = named(p, ['D','R','H','F','site',...areas], under);
        }
        return bind(p, match?.id);
    }
    for (const p of entries.values()) locate(p);
    // Older campaigns can have a place attached only to a realm. Show
    // its actual country, and keep the exact saved name at the edge.
    const currentLand = here && landOf(entries.get(here));
    if (currentLand && !onRoad) visited.add(currentLand);
    for (const o of index.all) {
        const land = fixed(o.id)[1];
        if (!visited.has(land)) continue;
        // Public terrain of a visited country and street plans of visited towns.
        // Individually named addresses and discoveries require actual knowledge.
        if (seen.has(o.id) || areas.includes(o.t) || (o.t === 'ward' && entered.has(o.up))) attach(o);
    }
    for (const o of Object.values(db)) {
        if (!['scene','wild'].includes(o.t) || !visited.has(fixed(o.id)[1])) continue;
        const guide=terrainGuide(o.id);
        if (guide) db[o.id]={...o,guide};
    }
    let serial = 0;
    const loose = new Set();
    function local(p) {
        if (!p || loose.has(p.id)) return;
        if (links.has(p.id)) return links.get(p.id);
        loose.add(p.id);
        const base = local(entries.get(p.parent)) || links.get(p.near);
        const parent = db[base];
        if (!parent || ['realm','settlement'].includes(p.kind)) return;
        const up = maps.includes(parent.t) ? base : parent.up;
        // An address with no known quarter stays at the edge of the city
        // sheet. No synthetic town, district, coordinate or travel connection.
        if (!db[up] || ['realm','world'].includes(db[up].t)) return;
        const id = 'local-' + (++serial);
        const note = p.reported ? 'Reported' : p.type;
        const sym = ({'Smithy':'forge','Inn':'inn','Guild hall':'town','Market':'store',
            'Dungeon':'cave','Camp':'tent','Wilderness':'tree'})[p.type] || 'star';
        attach({id, n:p.name, t:'guest', up, sym, loose:true,
            sub:[note, parent.n, 'Unmapped'].join(' · ')});
        links.set(p.id,id);
        reverse.set(id,p.id);
        return id;
    }
    for (const p of entries.values()) local(p);
    const chain = id => db[id]?.loose ? [...fixed(db[id].up), id] : fixed(id);
    const isMap = id => !!db[id] && maps.includes(db[id].t);
    const townsByArea = {};
    for (const o of Object.values(db)) {
        if (o.landscape) for (const k of fixed(o.landscape)) (townsByArea[k] ??= []).push(o.id);
    }
    const features = Object.keys(db).filter(k => ['D','H','R','F'].includes(db[k].t));
    function targets(id) {
        const kids = children[id] || [], t = db[id].t;
        if (t === 'realm') return [...kids, ...features.filter(k => fixed(k)[1] === id)];
        if (!areas.includes(t)) return kids;
        const extra = t === 'scene' ? kids.flatMap(i => (children[i] || [])
            .filter(k => ['F','H','D','R'].includes(db[k].t))) : [];
        return [...kids, ...extra, ...(townsByArea[id] || [])];
    }
    function project(goal, page) {
        if (!db[goal]) return null;
        if (goal === page) return page;
        const path = chain(goal), city = path.find(k => db[k].landscape);
        if (areas.includes(db[page].t) && city && fixed(db[city].landscape).includes(page)) return city;
        if (['realm','scene'].includes(db[page].t) && features.includes(goal) && path.includes(page)) return goal;
        const i = path.indexOf(page);
        return i < 0 ? null : path[i+1];
    }
    function resolve(text) {
        if (!text) return;
        if (links.has(text)) return links.get(text);
        return unique([...entries.values()].filter(p => name(p.name) === name(text)).map(p => links.get(p.id)));
    }
    const jobs = [];
    for (const q of active) {
        const saved = state.quests[q.id], used = new Set();
        function add(id, type, route, place) {
            if (!db[id] || used.has(id)) return;
            used.add(id);
            jobs.push({quest:q.id,place:place||reverse.get(id),n:q.title, type, symbol:route?'route':'quest', target:id, route, text:route?.text || db[id].sub || ''});
        }
        if (q.hall) add(links.get(q.hall), 'Turn-in',null,q.hall);
        if (q.turnIn?.ok || q.hall) continue;
        for (const o of saved.objectives || []) {
            if (o.status && o.status !== 'open') continue;
            const source = links.get(saved.journey?.from);
            const town = source && db[source] && chain(source).find(k => towns.includes(db[k].t));
            // Accept only a complete itinerary in known objective text or
            // an explicit route note. A job title or a bare road is not one.
            const notes = [...(saved.details || []), ...(saved.notes || [])]
                .map(e => typeof e === 'string' ? e : e?.note)
                .filter(e => /^(route|strecke): /i.test(e)).map(e => e.slice(e.indexOf(':')+1).trim());
            const route = o.verb === 'ESCORT' && [o.where, ...notes].filter(Boolean)
                .map(text => escort(text, town, resolve, index, seen))
                .find(r => r && (!resolve(o.where) || resolve(o.where) === r.target));
            if (route) add(route.target, 'Escort', route);
            else if (!q.target) add(resolve(o.delivery?.place || o.where), o.verb === 'ESCORT' ? 'Escort' : 'Quest objective');
        }
        add(links.get(q.target), 'Quest objective',null,q.target);
    }
    const current = links.get(here) || currentLand;
    const start=state.places[here];
    const verge=start?.by==='content' && here===start.parent+'.verge' && links.get(start.parent);
    // Keep the outside area for the page hierarchy. On the sheet itself,
    // the town marker is a better gate anchor than the area's centroid.
    const pin=verge && db[verge]?.landscape===current?verge:current;
    return {...book, db, entries, children, jobs, links, reverse, blocked, pin, chain, isMap, targets, project, visited,
        at:db[current] ? current : null, coarse:!!here && !links.has(here), here, location:entries.get(here)?.name};
}

// Compare shared segments and explicitly printed river crossings. Touching a
// corner, overlapping bounding rectangles and approximate distances do not count.
const outlines=new WeakMap();
export function bordering({db},page) {
    const o=db[page];
    if(!o?.d || !['scene','wild','ward'].includes(o.t))return [];
    function edges(area){
        if(outlines.has(area))return outlines.get(area);
        const points=area.d.match(/-?[\d.]+,-?[\d.]+/g)||[];
        const segments=points.flatMap((p,i)=>{
            const q=points[(i+1)%points.length];
            return p===q?[]:[p<q?p+' '+q:q+' '+p];
        });
        outlines.set(area,segments);
        return segments;
    }
    const here=new Set(edges(o));
    // All landscapes and wilderness areas share continental coordinates.
    // City plans, on the other hand, reuse the same local coordinate space.
    return Object.keys(db).filter(k=>{
        const other=db[k];
        return k!==page && other.t===o.t && other.d && (o.t!=='ward'||other.up===o.up) &&
            (edges(other).some(edge=>here.has(edge)) ||
                (o.t==='ward' && (o.across===k || other.across===page)));
    });
}
