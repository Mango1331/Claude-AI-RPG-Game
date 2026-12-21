// An active field search reads the same populations as ordinary world encounters.
// No registry, random draws, knowledge or occupants are added by looking at a map.
import {hash32} from '../util.js';
import {atlasChildren,atlasPlaces} from './geography.js';
import {regionalProfiles} from './habitats.js';
import {rangePost} from './range_sites.js';
import {canExplore} from './atlas_access.js';
import {settlementOf,validPopulationLevels} from './domain.js';
import {onTheWay} from './arrival.js';
import {habitatOf,populationsOf} from './population.js';
import {huntGroupSize} from './quarry.js';

const draw=(key,n)=>parseInt(hash32(key),16)%n;
const settled=new Set([...atlasPlaces.values()].filter(p=>p.kind==='settlement').map(p=>p.detail));
// Old works distinctive to each country. The discovery still chooses a
// terrain-appropriate interior and layout from the campaign seed.
const ancient=new Map([
    ['vale-12d','a headless stone lord guards a flight of chalk steps'],
    ['cael-07c','a crow drops a tiny glass key down a vent in the slabs'],
    ['dusk-11d','a cloud of moths streams out of a sunken arch'],
    ['ash-04e','the steam cuts out at regular intervals above a brass grating'],
    ['fang-13b','roots have prised a row of paving stones loose'],
    ['nord-04a','a bell rope hangs frozen into a split in the ice'],
    ['sued-04a','waves boom below a chalk stair worn down by salt carts'],
]);
const clues={
    stone:['a cut lintel in the scree','a stair exposed by a rockfall','a boarded shaft'],
    water:['a broken arch above the flood mark','carved slabs in the silt','a channel lined with dressed stone'],
    wood:['an iron ring under the roots','a door frame swallowed by ivy','mortar in an uprooted stump'],
    plain:['a grassed-over staircase','a line of sunken pillars','a buried flagstone path'],
};

// Potential entrances, not revealed rooms. Keep established dungeon districts
// separate. Rank follows an actual local window, including mixed F/E country.
function ruinAt(row,pops) {
    if (row.risk<2 || (atlasChildren.get(row.id)||[]).some(x=>x.type==='D')) return null;
    if (ancient.has(row.id)) return {rank:'E',sign:ancient.get(row.id)};
    const biome=row.biome;
    const set='hrvi'.includes(biome)?clues.stone:'bmlosc'.includes(biome)?clues.water:
        'wp'.includes(biome)?clues.wood:clues.plain;
    if (draw(row.id+'|masonry',100)>=(set===clues.stone?32:22)) return null;
    const window=pops[draw(row.id+'|depth',pops.length)].levels;
    return {rank:window[0]>=15?'E':'F',sign:set[draw(row.id+'|clue',set.length)]};
}

export function rangePreview(atlas) {
    const row=atlasPlaces.get(atlas);
    if (!row || !['scene','wild'].includes(row.type)) return null;
    const populations=regionalProfiles(atlas);
    const remote=row.type==='wild' && !settled.has(atlas);
    const camp=remote ? rangePost(atlas) : null;
    const ruin=remote && !camp ? ruinAt(row,populations) : null;
    // Other hunters tend to follow rivers and work the approaches to delves.
    const adventurers=remote && (!!ruin || draw(atlas+'|hunters',100)<(row.biome==='b'?65:32));
    return {atlas,name:row.name,populations,camp,ruin,adventurers};
}

export function rangeAt(s,content,at=s.scene.at) {
    if (s.mode==='creation' || s.entities.pc?.status==='dead' || !canExplore(s,content,at) ||
        settlementOf(s,at) || onTheWay(s)) return null;
    const area=habitatOf(s,at);
    if (!area) return null;
    const source=s.places[area];
    // Older booked populations can predate explicit group bounds. Keep their
    // own species and window and use the same body-plan fallback as quarry.
    const populations=populationsOf(s,area)
        .filter(p=>validPopulationLevels(content,p.levels) && content.anchors.has(p.anchor))
        .map(p=>p.group ? p : {...p,group:content.monsters.hunt_groups[p.anchor] || [1,1]});
    if (!populations.length) return null;
    // A town's countryside can have a starter animal. It never inherits a
    // hostile site from a nearby map reference.
    const terrain=!source.umland_of && rangePreview(source.atlas);
    return {area,atlas:source.atlas||null,name:source.name,populations,camp:terrain?.camp||null,
        ruin:terrain?.ruin||null,adventurers:!!terrain?.adventurers};
}

const leaders=new Set(['wolf','bear','feline','boar','armored_beast','skeleton','spirit','goblin','arthropod']);

// Called only when no surviving group is being re-encountered. A rare leader
// belongs to its pack and never consumes or impersonates a named trail.
export function huntPack(s,pop,nonce=s.turn) {
    const key=pop.key+'|field|'+nonce;
    const size=huntGroupSize(s,null,pop,key);
    const {species,anchor,levels:[low,high]}=pop;
    const roll=(tag,n)=>draw(s.rng?.seed+'|'+key+'|'+tag,n);
    const leader=low>=4 && leaders.has(anchor) && roll('leader',100)<(low>=15?9:6);
    return Array.from({length:size},(_,i)=>({
        species,anchor,level:leader && i===0 ? high : low+roll('member-'+i,high-low+1),
        special:leader && i===0 ? 'elite' : null,
    }));
}
