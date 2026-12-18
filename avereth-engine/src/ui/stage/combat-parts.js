// A closed vocabulary of interchangeable *visual* parts. A shape comes
// from a visible, booked action. No part selects targets or owns a clock.
export const slots = Object.freeze({
    sigil:['seal','compass','knot','dial','astrolabe'],
    charge:['gather','orbit','forge'],
    core:['lance','spark','bolt','shard','orb','firebird','eclipse'],
    trail:['flame','braid','smoke','lightning','frost'],
    path:['arc','straight','high','weave'],
    wave:['pressure','wall','rift'],
    barrier:['shell','lens'],
    impact:['flare','nova','fracture','vortex','pin','jet','vent'],
    echo:['ring','embers','aurora','frost','petals','prisms','unwind'],
    particles:['sparks','cinders','shards','stars'],
    steel:['steel','quill','prism'],
    blade:['blade','shard','crescent']
});
for (const values of Object.values(slots)) Object.freeze(values);
const empty = Object.fromEntries(Object.keys(slots).map(key=>[key,'off']));
const flash = {impact:'flare',echo:'ring',particles:'sparks'};
const fire = {impact:'flare',echo:'embers',particles:'cinders'};
const cast = {sigil:'seal',charge:'gather'};
const shot = {...cast,...flash,core:'bolt',trail:'braid',path:'arc'};
const thread = {sigil:'knot',charge:'orbit',impact:'pin',echo:'unwind',particles:'off'};
const heads = {
    arcane:thread,
    nature:{sigil:'knot',core:'orb',echo:'petals',particles:'off'},
    earth:{core:'shard',path:'high',impact:'fracture',echo:'prisms',particles:'shards'},
    water:{core:'orb',path:'high',impact:'pin',echo:'ring',particles:'off'},
    wind:{core:'spark',path:'weave',impact:'vortex',echo:'ring',particles:'off'},
    ice: {sigil:'compass',charge:'orbit',core:'shard',trail:'frost',path:'straight',impact:'fracture',echo:'frost',particles:'shards'},
    fire: {...fire,charge:'forge',core:'orb',trail:'flame',path:'high'},
    lightning:{sigil:'knot',charge:'orbit',core:'spark',trail:'lightning',path:'weave',impact:'nova',echo:'aurora',particles:'stars'},
    shadow:{sigil:'knot',core:'orb',trail:'smoke',path:'weave',impact:'vortex',echo:'aurora',particles:'stars'},
    light:{sigil:'compass',charge:'orbit',core:'lance',trail:'braid',path:'straight',impact:'nova',echo:'aurora',particles:'stars'}
};

// All slots have an explicit value, including intentional absences. A known
// starter keeps its signature. Composed spells follow the already projected
// shape, aspect and scale rather than names, hidden stats or random seeds.
export function partsFor(fx,element,scale=1) {
    const parts = {...empty};
    const material = Object.hasOwn(heads,element) ? heads[element] : {};
    switch(fx){
        case 'flame':return {...parts,...shot,...fire,charge:'forge',core:'lance',trail:'flame',path:'straight',impact:'jet'};
        case 'spark':return {...parts,charge:'gather',core:'spark',trail:'braid',path:'straight',impact:'pin',particles:'sparks'};
        case 'stone':return {...parts,...shot,...heads.earth,trail:'smoke'};
        case 'storm':return {...parts,...flash,steel:'prism',echo:'prisms'};
        case 'fang':return {...parts,...flash,steel:'quill'};
        case 'bolt':return {...parts,...shot,...material};
        case 'wave': {
            // One fading seam across the band, with a brief upstroke per hit.
            if(element==='arcane')return {...parts,...cast,wave:'pressure',impact:'vent'};
            const wave=element==='ice'?'wall':element==='shadow'||element==='lightning'?'rift':'pressure';
            const {sigil,charge,impact,echo,particles}={...cast,...flash,...material};
            return {...parts,sigil,charge,impact,echo,particles,wave};
        }
        case 'focus':return {...parts,sigil:'compass',charge:'orbit',barrier:'lens'};
        case 'ward':
            return {...parts,...cast,barrier:element==='lightning'||scale>1.1?'lens':'shell'};
        case 'fan':return {...parts,...flash,blade:'blade'};
        case 'cleave':return {...parts,...flash,steel:'prism'};
        case 'cut':case 'quick':case 'razor':case 'guarded':return {...parts,...flash,steel:'quill'};
        case 'slash':case 'heavy':case 'charge':return {...parts,...flash,steel:'steel'};
        case 'bow':case 'thrust':case 'lunge':case 'strike':case 'fist':return {...parts,...flash};
        default:return parts;
    }
}

// Ornament only. Never open a disabled slot, replace a wave with a shot,
// or choose a colour by inspecting narration or the recipient.
export function illuminate(parts,element,scale=1) {
    if(scale<=1||parts.sigil==='off')return;
    const grand=scale>=1.2;
    if(grand)parts.sigil='astrolabe';
    else if(parts.sigil==='seal')parts.sigil='dial';
    // Rank can ornament the source and projectile. It must not change
    // the material left behind or turn a focused lance into another shape.
    if(grand&&parts.core==='orb'){
        if(element==='fire')parts.core='firebird';
        if(element==='shadow')parts.core='eclipse';
    }
}

// Gallery choices may replace compatible slots only. A ribbon cannot turn
// into an area attack. Disabled layers are useful for single-part studies.
export function composeParts(base,choices={},solo=null) {
    const parts={...empty};
    for(const key of Object.keys(slots)){
        if(base[key]==='off'||!slots[key].includes(base[key]))continue;
        if(solo && key!==solo && !(solo==='path'&&key==='core'))continue;
        const id=choices[key];
        parts[key]=id==='off'||slots[key].includes(id)?id:base[key];
    }
    if(solo==='path')parts.core='spark';
    return parts;
}
