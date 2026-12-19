import monsters from '../../content/monsters.json' with {type:'json'};
import lore from '../../content/lore.json' with {type:'json'};
import {designs} from '../../src/v4/regional_dungeons.js';
import {regionalProfiles} from '../../src/v4/habitats.js';
import {atlasPlaces} from '../../src/v4/geography.js';
import {anatomy,creatureType} from '../../src/ui/stage/cast-types.js';

// Test inventory only. None of the hidden catalogue is shipped to the view.
export function catalogue(){
    const rows=new Map();
    function add(species,anchor,source,name='',role=''){
        if(!species) throw Error(source+' / '+anchor);
        const type=creatureType(species);
        const key=species+'|'+name;
        if(!rows.has(key))rows.set(key,{species,name,type,family:anatomy(type),anchors:[],sources:[],roles:[]});
        const row=rows.get(key);
        for(const [col,s] of [[row.anchors,anchor],[row.sources,source],[row.roles,role]])
            if(s&&!col.includes(s))col.push(s);
    }
    for(const a of monsters.anchors)
        for(const s of [a.id,...a.aliases,...a.kinds||[]])add(s,a.id,'Anker');
    for(const k of ['fe_habitats','f2_starters','f2_habitats'])
        for(const m of Object.values(monsters[k]))add(m.species,m.anchor,k);
    for(const id of atlasPlaces.keys())
        for(const m of regionalProfiles(id)||[])add(m.species,m.anchor,'Regional');
    for(const [id,d] of [...lore.dungeons.filter(x=>x.living).map(x=>[x.id,x.living]),...Object.entries(designs)]){
        for(const floor of Object.values(d.floors))for(const slot of floor.slots){
            if(slot.formations){
                for(const line of slot.formations)line.forEach((m,i)=>add(m.species,m.anchor,id,i?'':slot.name,i?'minion':slot.role));
            }else for(const s of [slot.species].flat())add(s,slot.anchor,id,slot.name,slot.role);
        }
    }
    for(const s of ['ewe','slate crow','wolf','dragon','summoned elemental','ram','rat','sheep','hound','golem','goblin caster','black panther','hare','goat','owl','fox','crocodile','raven','tortoise'])
        add(s,null,'Freie Begegnung');
    return [...rows.values()].sort((a,b)=>a.family.localeCompare(b.family)||a.species.localeCompare(b.species));
}
