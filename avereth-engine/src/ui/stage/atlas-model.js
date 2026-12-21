import {settlementOf} from '../../v4/domain.js';
import {wildChoices} from '../../v4/wild_search.js';
import {cargoNote,cargoStatus} from '../../v4/battlefield.js';
// UI-3. One projection for all the plates, search and journal. No roads or distances
// inferred from layout, no mutation and no history reconstructed from narrator prose.
import { knownRisk, atlasPlaces } from '../../v4/geography.js';
import { truth } from '../../knowledge.js';
import { visibleFact } from '../model/visibility.js';
import {trailAt} from '../../v4/trails.js';
import { canExplore } from '../../v4/atlas_access.js';
import { knownPlace } from '../../v4/place_book.js';
import { travelOptions } from '../../v4/travel_options.js';
import { dungeonMapModel } from '../model/dungeon_map.js';
import { placeClass } from '../model/atmosphere.js';
import { questsModel } from '../model/panes.js';

const kinds = { realm: 'Realm', settlement: 'Settlement', region: 'Region', district: 'District',
    wilderness: 'Wilderness', site: 'Location', interior: 'Interior' };
const settlements = { city: 'City', capital: 'Capital', seat: 'Seat of power', town: 'Town', village: 'Village', hamlet: 'Hamlet' };
const trades = { smith: 'Smithy', inn: 'Inn', market: 'Market', apothecary: 'Apothecary',
    arcane: 'Magic shop', general: 'General store', library: 'Library', temple: 'Temple',
    guest_room: 'Guest room', cottage: 'Hut', bookshop: 'Bookshop', guild_hall: 'Guild hall' };

function description(p, view, content) {
    if (p.dungeon?.real) return ['Dungeon', 'gate'];
    if (p.wildCamp) return ['Camp', 'tent'];
    if (p.kind === 'realm') return ['Realm', 'realm'];
    if (p.kind === 'settlement') return [settlements[p.sub] || 'Settlement', 'city'];
    if (p.umland_of) return ['Outskirts', 'forest'];
    if (p.tags?.includes('guild_hall')) return [trades.guild_hall, 'guild'];
    // Look only at the place itself. Private professions, presence, a temporary
    // scene description and a night's lodging must not turn a building into a room.
    const fn = placeClass(view, content, p.id)?.fn;
    if (fn && fn !== 'guild_hall' && trades[fn]) return [trades[fn], fn === 'market' ? 'stall' : 'house'];
    if (view.booked === p.id) return ['Lodging', 'house'];
    return [kinds[p.kind] || 'Location', ['wilderness', 'region'].includes(p.kind) ? 'forest' : p.kind === 'district' ? 'city' : 'stone'];
}

// Use the confirmed place name only. An explicit trading role and a recorded
// locative clause may be typeset separately without changing the saved name.
export function placeCaption(raw) {
    const [caption, where] = String(raw ?? '').split(/,\s+(?=(?:an?|half|one|two|three|\d+)\b.*\b(?:hour|mile|day|minute)s?\b)/i, 2);
    const [name, subtitle] = caption.split(/\s+—\s+(?=(?:buyer|seller|trader|merchant|dealer)\b)/i, 2);
    return { name, subtitle, where };
}

export function activeAtlasQuests(s, content) {
    return questsModel(s, content).filter(q => q.status === 'active' && (!s.quests[q.id].taker || s.quests[q.id].taker === 'pc'));
}

// A report or a previous fight can tell the player about wildlife. Never dump a spawn table.
function fieldNotes(s) {
    const notes=new Map(),level=s.entities.pc.sheet?.level;
    function add(id,source,species,levels,group) {
        if (!knownPlace(s,id) || !species || !levels?.every(Number.isInteger) || levels.length!==2) return;
        const [low,high]=levels;
        const range=low===high?low:levels.join('–');
        const relative=level<low?'above':level>high?'below':'near';
        const size=group?.length===2 && group.every(Number.isInteger) ? ' · group '+(group[0]===group[1]?group[0]:group.join('–')) : '';
        const row=source+' · '+species+' · Lv '+range+size+(level?' · '+relative+' your level ('+level+')':'');
        if(!notes.has(id))notes.set(id,new Set());
        notes.get(id).add(row);
    }
    for(const q of Object.values(s.quests||{})) {
        const h=q.hunt;
        if(h && q.shown) add(h.at || h.area,'Scout report',h.species,h.levels,h.group);
    }
    // GV-11/MV-15: the creatures he met himself, by the group he saw together (a pack of five, a lone boar), so a
    // danger can be avoided without killing it first. Their level only where a fight showed it; never a population,
    // a spawn or anything he did not meet. Day of the meeting as its source.
    const groups=new Map();
    for(const e of Object.values(s.entities)) {
        if(e.kind!=='creature' || !e.habitat || e.slot || !e.species || !['narration','engine'].includes(e.source?.kind))continue;
        // A watchfire survey identifies a band, not the jobs of all its guards.
        if (e.source.why==='encampment' && !s.places[e.source.site]?.visited &&
            s.places[e.source.site]?.known!=='visited' && s.scene.at!==e.source.site) continue;
        const key=e.habitat+'|'+(e.group || e.id)+'|'+e.species;
        if(!groups.has(key))groups.set(key,[]);
        groups.get(key).push(e);
    }
    for(const members of groups.values()) {
        const [first]=members,n=members.length;
        const fought=members.filter(e=>e.profile?.level && truth(s,e.id,'status').some(f=>f.o==='dead' && f.source?.encounter && visibleFact(s,f)));
        for(const e of fought) add(e.habitat,'Past encounter',e.species,[e.profile.level,e.profile.level],n>1?[n,n]:null);
        if(fought.length || !knownPlace(s,first.habitat)) continue;
        const day=Number.isInteger(first.created?.minute)?' · day '+(Math.floor(first.created.minute/1440)+1):'';
        if(!notes.has(first.habitat))notes.set(first.habitat,new Set());
        notes.get(first.habitat).add('Seen · '+first.species+(n>1?' · group '+n:' · alone')+day);
    }
    return notes;
}

export function atlasModel(s, content, active = activeAtlasQuests(s, content)) {
    const { blocked, options, groups, party } = travelOptions(s, content);
    const known = Object.values(s.places || {}).filter(p => knownPlace(s, p.id));
    const places = Object.fromEntries(known.map(p => [p.id, p]));
    const view = { places, scene: {}, entities: {}, booked: s.lodging?.at };
    const recent = [...(s.scene.history || []), s.scene.at].filter(id => Object.hasOwn(places, id));
    const current = dungeonMapModel(s, content);
    const charts = new Map(), rooms = new Map();
    function include(chart) {
        if (!chart || !Object.hasOwn(places,chart.id)) return;
        const ids = new Set(chart.nodes.filter(n => Object.hasOwn(places,n.id)).map(n=>n.id));
        if (chart.here && !ids.has(chart.here)) return;
        for (const n of chart.nodes) if (ids.has(n.id)) rooms.set(n.id,{ ...n, vault:chart.id });
        charts.set(chart.id,{
            id: chart.id,
            edges: chart.edges.filter(e => ids.has(e.from) && ids.has(e.to)),
            back: chart.back.filter(id => ids.has(id)),
            stubs: chart.stubs,
        });
    }
    include(current);
    for (const p of known) {
        if (p.dungeon?.real && p.id!==current?.id) include(dungeonMapModel(s,content,p.id));
    }
    const dungeon = charts.get(current?.id) || null;
    // Only loose, personally dropped pieces in a visited room of the
    // active dungeon. An archived chart is no live inventory.
    const left=new Map();
    if(dungeon)for(const obj of Object.values(s.objects || {})){
        const id=obj.holder?.loc, room=rooms.get(id);
        if(!obj.laid_by_pc || obj.hidden || obj.in || obj.in_name || obj.holder?.entity ||
            !room?.visited || room.vault!==dungeon.id || room.gate || !obj.name ||
            !obj.id || s.objects[obj.id]!==obj || !((obj.qty??1)>0))continue;
        if(!left.has(id))left.set(id,[]);
        left.get(id).push({name:obj.name,qty:obj.qty??1});
    }
    const entries = new Map(), notes=fieldNotes(s), cargo=cargoStatus(s);
    for (const p of known) {
        const node = rooms.get(p.id);
        const [type, art] = node && !node.gate ? ['Room', 'chamber'] : description(p, view, content);
        const { name, subtitle, where } = placeCaption(p.name);
        const here = p.id === s.scene.at;
        const hints = [where, ...(p.reports || []).map(r => r.where)].filter(t => typeof t === 'string' && t.trim());
        if (p.wildCamp) {
            const {count,kind,leader}=p.wildCamp;
            hints.push('First sighting · '+count+' '+kind+' raiders led by '+leader);
        }
        if (p.ruin && p.dungeon?.real) hints.push('Entrance · Rank '+p.dungeon.rank.min);
        const risk=knownRisk(p,here);
        if(risk) hints.push('Confirmed danger · '+risk);
        const row=atlasPlaces.get(p.atlas);
        if ((here || p.visited || p.known==='visited') && row?.type==='wild' && row.description) hints.push(row.description);
        hints.push(...(notes.get(p.id)||[]));
        if (cargo && (cargo.at===p.id || (cargo.destination===p.id && ['carried','received'].includes(cargo.phase)))) hints.push(cargoNote(s));
        if (here && settlementOf(s,p.id)) hints.push('Hunt & scout in open country. Select a region to see travel times and signs.');
        const trail = trailAt(s,p.id);
        entries.set(p.id, {
            trail: trail && {id:trail.id, text:trail.text, label:trail.label, active:trail.active},
            searches:here ? wildChoices(s,content) : [],
            explore:here && canExplore(s,content,p.id),
            id: p.id, name, kind: p.kind,
            umlandFor: Object.hasOwn(places,p.umland_of) ? p.umland_of : null,
            near: Object.hasOwn(places,p.near) ? p.near : null,
            type: subtitle || type, art: subtitle ? 'stall' : art, here, hints: [...new Set(hints)],
            parent: p.parent !== p.id && Object.hasOwn(places, p.parent) ? p.parent : null,
            children: [], quests: [], travel: [],
            visited: p.visited === true || recent.includes(p.id) || p.known === 'visited' || !!node?.visited, reported: p.known === 'reported',
            room: node && { vault: node.vault, gate: node.gate, level: node.level, section: node.section, notes: node.notes, danger: node.danger, dropped:left.get(p.id) || [] },
        });
    }
    const roots = [];
    for (const p of entries.values()) (entries.get(p.parent)?.children || roots).push(p.id);
    for (const q of active) {
        for (const [id, label] of [[q.target, 'Quest objective'], [q.hall, 'Turn-in']])
            entries.get(id)?.quests.push({ id: q.id, title: q.title, label });
    }
    const ongoing = [];
    for (const { key, kind, to, label, sub, disabled, minutes, group, intent, border } of options) {
        const choice = { key, label, minutes, sub: /^Ziel: /.test(sub) ? '' : sub, disabled, ...(intent ? { intent } : {}) };
        // MV-05: the journey under way (a halt on the road, a goal he left) is offered where he stands, too
        // A public crossing is offered at the origin like a continuation.
        // Never create a destination entry before a traveller has learned it.
        if (kind === 'continue' || group === 'underway' || border) ongoing.push(choice);
        if (kind !== 'continue' && typeof to === 'string') entries.get(to)?.travel.push(choice);
    }
    const here = entries.has(s.scene.at) ? s.scene.at : null;
    // MV-05: a valid passage from this very halt names the destination before an older approach
    const passage = s.scene.passage?.at === s.scene.at && entries.has(s.scene.passage.to) ? s.scene.passage.to : null;
    const goal = passage || (entries.has(s.scene.approaching) ? s.scene.approaching : null);
    return { entries, roots, dungeon, charts, blocked, groups, party, ongoing, recent, here, goal };
}

// Fast links are bookmarks, never assertions of accessibility. The nearest
// city is not inferred from a map distance. Only an explicit anchor or the
// last known town may identify a city's Guild in the countryside.
export function atlasShortcuts(model, id = model.here) {
    const { entries, recent } = model;
    const places = [...entries.values()];
    const city = x => ancestry(model, x).map(k => entries.get(k)).reverse()
        .map(p => p.kind === 'settlement' ? p : entries.get(p.umlandFor || p.near))
        .find(p => p?.kind === 'settlement');
    const town = city(id) || [...recent].reverse().map(city).find(Boolean);
    const region = town && places.find(p => p.umlandFor === town.id);
    const halls = places.filter(p => p.art === 'guild');
    const guild = halls.find(p => p.quests.some(q => q.label === 'Turn-in')) ||
        halls.find(p => town && ancestry(model,p.id).includes(town.id)) || (halls.length === 1 ? halls[0] : null);
    // The quest model supplies a hall only for a contract that can be settled.
    // Keep both locations in the index, but lead the player to the next stop.
    const ready = new Set(places.flatMap(p => p.quests.filter(q => q.label==='Turn-in').map(q => q.id)));
    const targets = places.filter(p => p.quests.some(q => q.label==='Turn-in' || !ready.has(q.id)));
    return { town: town?.id, region: region?.id, guild: guild?.id, targets: targets.map(p => p.id) };
}

export function ancestry(model, id) {
    const path = [];
    while (model.entries.has(id) && !path.includes(id)) {
        path.unshift(id);
        id = model.entries.get(id).parent;
    }
    return path;
}

// A trail is simply two successive entries in the player's journal on this
// sheet. Off-sheet stops break it. These are never inferred roads or exits.
export function atlasTrail(model, positions) {
    const trails = [];
    let last;
    for (const id of model.recent) {
        const stop = ancestry(model,id).find(k=>positions.has(k));
        if (last && stop && last!==stop && !trails.some(([a,b])=>
            (a===last && b===stop) || (a===stop && b===last))) trails.push([last,stop]);
        last = stop;
    }
    return trails;
}
