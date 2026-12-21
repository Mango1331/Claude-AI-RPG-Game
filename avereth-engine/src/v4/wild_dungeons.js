// A successful survey can reveal an actual Dungeon, separately from any places
// the narrator invents. Only its gate becomes known. Sections, admission,
// encounters, occupants, resets and first-clear rewards belong to living.js.
import {hash32} from '../util.js';
import {canExplore} from './atlas_access.js';
import {habitatOf} from './population.js';
import {settlementOf} from './domain.js';
import {atlasPlaces} from './geography.js';
import {placeLabel} from './place_book.js';
import {adminBlocked} from './scene_handles.js';
import {resolved, spansFor} from './living.js';

const draw = (key,n) => parseInt(hash32(key),16) % n;
const body = (species,anchor,band='SHORT') => ({species,anchor,band});
const signs = {
    aqueduct: {
        title:'Weeping Arcade', terrain:'blmosci', theme:'an aqueduct still delivering water to the dead',
        sign:'water rises one step at a time against the slope', end:'the stone mouths fall dry',
        scouts:body('mortar crab','arthropod'), rear:body('cistern spirit','spirit','MEDIUM'),
        sovereign:body('sluice keeper','skeleton'), name:'Nine Keys', stone:'Rainstone',
    },
    kiln: {
        title:'Lost Kilns', terrain:'aruv', theme:'buried kilns with living ash and glass that sheds its skin',
        sign:'the blue hearths breathe in sequence', end:'the kiln mouths cool to amber',
        scouts:body('ash beetle','arthropod'), rear:body('glass goblin','goblin','MEDIUM'),
        sovereign:body('glassblower shaman','goblin_shaman'), name:'Breath of Flint', stone:'Kiln Opal',
    },
    belfry: {
        title:'Buried Belfry', terrain:'hruip', theme:'a bell foundry sealed after its mountain fell in',
        sign:'the paving rings with a bell too deep to hear', end:'the echo stops following every step',
        scouts:body('clapper skeleton','skeleton'), rear:body('chime bat','raptor','MEDIUM'),
        sovereign:body('brass shade','spirit'), name:'The Sexton', stone:'Singing Quartz',
    },
    press: {
        title:'Blackroot Press', terrain:'wpemba', theme:'the buried works of a vanished order of poisoners',
        sign:'black sap runs up the worn stone gutters', end:'the presses give up their last drop of sap',
        scouts:body('blackroot viper','serpent'), rear:body('press ghoul','ghoul','MEDIUM'),
        sovereign:body('thorn shell','armored_beast'), name:'Old Bristle', stone:'Blackroot Amber',
    },
    vault: {
        title:'Hollow Mint', terrain:'ecalvs', theme:'a coin vault where half-struck faces call out from the walls',
        sign:'hoofprints glitter with fragments of counterfeit coin', end:'the faces on the coins close their eyes',
        scouts:body('till rat','rat'), rear:body('mint goblin','goblin','MEDIUM'),
        sovereign:body('assayer ghoul','ghoul'), name:'The False Regent', stone:'Crown Zircon',
    },
};

// One survey site per atlas range in this campaign. No scaling, dice burn,
// travel shortcut or reward. Do not convert an ordinary cave a player names.
export function discoverDungeon(s, content, range) {
    if (!range?.ruin || !canExplore(s,content,s.scene.at) || settlementOf(s,s.scene.at)) return null;
    const {area,atlas,ruin:{rank}} = range;
    const parent = s.places[area], row = atlasPlaces.get(atlas);
    if (!parent || parent.umland_of || parent.atlas!==atlas || habitatOf(s,s.scene.at)!==area || !row ||
        row.type!=='wild' || row.realm!==parent.realm || !['F','E'].includes(rank)) return null;
    const places=Object.values(s.places);
    if (places.some(p=>p.ruin?.range===atlas)) return null;
    const key = s.rng.seed+'|ruin|'+atlas;
    const types = Object.keys(signs).filter(t=>!row.biome || signs[t].terrain.includes(row.biome));
    if (!types.length) return null;
    const type = types[draw(key,types.length)], motif=signs[type];
    const deep = draw(key+'|stair',4)===0;
    const id = 'loc.ruin_'+hash32(key);
    const name = motif.title+' of '+row.name;
    if (s.places[id] || places.some(p=>p.realm===row.realm && placeLabel(p.name)===placeLabel(name))) return null;
    const grade={min:rank,max:rank};
    const levels = deep ? {1:grade,2:grade} : {1:grade};
    const created={turn:s.turn,minute:s.clock.minute};
    const place = {id,name,parent:area,realm:row.realm,kind:'site',rooms:true,tags:[],by:'engine',created,
        known:'reported',reports:[{...created,how:'seen',where:parent.name,by:null}],
        ruin:{type,range:atlas,extra:draw(key+'|watch',3)===0},
        dungeon:{real:true,rank:grade,levels,theme:motif.theme,control:null,hidden:[],heard:[],guild:[]}};
    const boss = spansFor(content,grade).boss;
    return {events:[{t:'place.created',d:{place}}],id,name,rank,
        detail:motif.sign+'. Rank '+rank+' Dungeon · packs and a master (Lv '+boss.join('–')+'). Gate marked on map. Still outside.'};
}

// Living Dungeon design contract. Reserve a quiet section after the first
// encounter for a sealed mineral cache. The way onward never requires a guess.
export function ruinDesign(p) {
    const m=signs[p.ruin?.type];
    if (!m) return null;
    const deep=!!p.dungeon.levels[2];
    const slot=(id,role,name,...formations)=>({id,role,name,formations,
        species:formations[0][0].species,anchor:formations[0][0].anchor});
    const {scouts:a,rear:b,sovereign:c}=m;
    const scouts=slot('scouts','minion',null,[a,a],[a,b]);
    const watch=slot('watch','minion',null,[b,b],[a,a,b]);
    const guard=slot('guard','guard','The Lockwarden',[a,b]);
    const boss=slot('master','boss',m.name,[c]);
    const floors={1:{pace:[1],slots:[scouts,...(p.ruin.extra?[watch]:[]),deep?guard:boss],
        sealed:deep,manifest:deep?'the seal breaks across a narrow stone stair':m.end}};
    if (deep) floors[2]={pace:[0,1],slots:[watch,boss],manifest:m.end};
    return {gate:{text:m.sign,requires:null},floors,
        resources:[{id:'seal',floor:1,section:2,riddle:true,name:'sealed coffer',item:m.stone,
            material:'crystal',qty:2,value_gold:p.dungeon.rank.min==='E'?15:5}]};
}

const riddles=[
    ['Two banks, no coins. I am always running.', 'River', 'Reed', 'Bridge'],
    ['I count the hours by growing shorter in the dark.', 'Candle', 'Shadow', 'Sun'],
    ['One mouth, no tongue. I always speak second.', 'Echo', 'Drum', 'Thunder'],
    ['I lose my horns and grow them back in a month.', 'Moon', 'Ram', 'Stag'],
    ['A thousand teeth of water bite from the eaves in winter.', 'Ice', 'Rain', 'Gale'],
    ['I turn whole forests into a handful of grey dust.', 'Fire', 'Frost', 'Dew'],
    ['I eat the sword but spare the wooden hilt.', 'Rust', 'Salt', 'Moth'],
    ['Break my neck and still I hold my wine.', 'Bottle', 'Swan', 'Saddle'],
];

function riddleFor(x) {
    const key=x.seed+'|riddle|'+x.run.floors[1].instance;
    return riddles[draw(key,riddles.length)];
}
export const ruinAnswer = x => riddleFor(x)[1];

// A deferred floor still belongs to the old generation, even if the global
// cycle has already restocked the resource nodes. Never grant two attempts.
export function cofferAt(s,x,level,section) {
    const node=x.resources_spec?.find(r=>r.riddle && r.floor===level && r.section===section);
    const run=x.run.floors[level];
    if (!node || !x.run.resources[node.id] || run.cycle!==x.cycle || !resolved(s,run.slots[0])) return null;
    const [question,...answers]=riddleFor(x);
    const options=answers.sort().map(label=>({act:'rune',label,
        command:'#field rune '+label+' at '+x.name+' (cycle '+x.cycle+')'}));
    return {clue:'Coffer · One try, 5 min. '+question,options};
}

// The field command re-reads both the current place and generation.
// No marker on an option or in the story prompt reveals the solution.
export function ruinPuzzle(s) {
    const room=s.places?.[s.scene?.at], x=s.dungeons?.[room?.parent];
    if (!x || s.encounter || s.pending_combat?.length || s.scene.passage || s.scene.approaching ||
        s.entities.pc.status==='dead' || adminBlocked(s)) return null;
    return cofferAt(s,x,room.level,room.section);
}
