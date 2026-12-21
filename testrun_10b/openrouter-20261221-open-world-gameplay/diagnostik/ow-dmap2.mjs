import assert from 'node:assert/strict'; import {parseExtraction} from './src/v4/extract.js'; import {applyWorld} from './src/v4/world.js';
function apply(s,...rows) {
    const ids={places:Object.keys(s.places),quests:Object.keys(s.quests),objects:Object.keys(s.objects)};
    const p=parseExtraction(rows.map(r=>JSON.stringify(r)).join('\n'),c.deltaVocab,ids,{}, {state:s});
    assert.deepEqual(p.rejected,[]);
    return applyWorld(structuredClone(s),c,p.value,{msg:50});
}
function report(s,name,kind='site',extra={}) {
    const r=apply(s,{type:'place',name,kind,known:'told',how:'map',...extra});
    assert.deepEqual(r.rejected,[]);
    const p=Object.values(r.state.places).find(p=>p.name===name);
    assert.ok(p,name);
    return [r.state,p];
}
import {loadProductContent} from './tests/helpers.js';
import {campaign} from './tests/v4/patch8_lib.js';
import {applyEvent} from './src/state.js';
import {validateState} from './src/validate.js';
import {chartedTrip} from './src/v4/atlas_access.js';
import {arrivalEvents} from './src/v4/arrival.js';
import {wildChoices} from './src/v4/wild_search.js';
import {atlasPlaces} from './src/v4/geography.js';
import {rangeAt,rangePreview} from './src/v4/ranges.js';
import {discoverDungeon} from './src/v4/wild_dungeons.js';
import {establishEvents} from './src/v4/living.js';
import {travelOptions} from './src/v4/travel_options.js';
const c=await loadProductContent();
const local=(s,events)=>{for(const e of events)applyEvent(s,e);return s;};
const base=(await campaign(c,{seed:7})).state();
base.last={outcome:{auth:{c:true},c:true}};
const cities=[...atlasPlaces.values()].filter(r=>r.kind==='settlement'&&r.type==='city');
const start=new Map();
for(const town of cities) if(!start.has(town.realm)) {
const name=base.places[town.realm]?.name;
const s=(await campaign(c,{seed:7,greeting:'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside '+town.name+', '+name+'`'})).state();
if(!name){ const t=report(base,town.name,'settlement');local(t[0],arrivalEvents(t[0],c,{to:t[1].id})); start.set(town.realm,t[0]); continue; }
start.set(town.realm,s);
}
let n=0,f=0,e=0,d=0;
const motifs={};
for(const row of atlasPlaces.values()) {
if(!rangePreview(row.id)?.ruin) continue;
const s=structuredClone(start.get(row.realm));
const trip=chartedTrip(s,c,row.name);
const alt=Object.values(s.places).find(p=>p.atlas===row.id);
if(!trip&&!alt) {console.log('no access',row.name,s.scene.at); continue;}
local(s,trip?.events||[]); local(s,arrivalEvents(s,c,{to:trip?.id||alt.id}));
const r=rangeAt(s,c), disc=discoverDungeon(s,c,r);
if(!wildChoices(s,c).some(o=>o.key==='ruin') || !disc){ console.log('no wild option',row.name,s.scene.at,s.scene.threats,s.pending_combat);continue;}
local(s,disc.events);
const gate=travelOptions(s,c).options.find(o=>o.gate&&o.to===disc.id);
if(!gate){console.log('no gate',row.name);continue;}
local(s,establishEvents(s,c,disc.id));
const errors=validateState(s,c);
if(errors.length){console.log('errors',row.id,errors.slice(0,1));continue;}
const p=s.places[disc.id], m=p.ruin.type;
if(disc.rank==='F') f++; else e++;
if(p.dungeon.levels[2]) d++;
motifs[m]=(motifs[m]||0)+1;
n++;
}
console.log({n,f,e,d,motifs});
