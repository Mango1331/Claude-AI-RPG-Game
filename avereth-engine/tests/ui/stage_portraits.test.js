import test from 'node:test';
import assert from 'node:assert/strict';
import { hash32 } from '../../src/util.js';
import { portrait } from '../../src/ui/stage/portraits.js';
import { rigType } from '../../src/ui/stage/rig.js';
import { art } from '../../src/ui/stage/figures.js';
import { remember, preference } from '../../src/ui/stage/preferences.js';

const id='npc.probe';
const clerk={id, label:'Clerk',kind:'npc'};
function actor(kind='npc') {
    const entity={kind,id,source:{kind:'narration',msg:0}};
    return {scene:{present:[id]},entities:{[id]:entity}};
}
function narration(mes,create=false) {
    const d={memory:{kind:'episode',about:[id],seen:['pc']}};
    const events=[{t:'memory.recorded',d}];
    if(create)events.push({t:'entity.created',d:{entity:{id}}});
    return {mes,extra:{avereth:{text_hash:hash32(mes),narration:{},events}}};
}
test('Only public, identity-bound episodes affect desk art. Active history is reversible.',()=>{
    const s=actor(), chat=[narration('A clerk files papers.',true)];
    const frame=()=>(portrait(s,chat,clerk).dress||'');
    Object.assign(s.entities[id], {name:'ZZWoman',known_name:'',role:'merchant',sheet:{gender:'male'}});
    assert.equal(frame(),'');
    assert.equal((portrait(s,[narration('The clerk set down her pen and looked his way.',true)],clerk).dress),'woman');
    chat.push(narration('The clerk brings her ledger. She points.'));
    assert.equal(frame(),'woman');
    chat.push(narration('A clerk lifts his head. He speaks.'));
    assert.equal(frame(),'woman');
    chat.pop();
    s.scene.concealed=[id];
    assert.equal(frame(),'');
    s.scene.concealed=[];
    chat[1].avereth_inactive=true;
    assert.equal(frame(),'');
    chat[1].avereth_inactive=false;
    chat[1].extra.avereth.events[0].d.memory.about.push('another');
    assert.equal(frame(),'');
    chat[1].extra.avereth.events[0].d.memory.about=[id];
    chat[1].mes='The clerk brings her scroll. She points.';
    assert.equal(frame(),'');
});
test('Visible species precedes captions. A domestic dog never borrows its wolf anchor.',()=>{
    const s=actor('creature'), f={id,kind:'creature',label:'Companion'};
    const chat=[narration('A dog barked.',true)];
    const animal=s.entities[id];
    animal.anchor='wolf';
    assert.equal(rigType(portrait(s,chat,f)),'unknown');
    animal.species='shaggy herding dog';
    assert.equal(rigType(portrait(s,chat,f)),'dog');
    s.scene.present=[];
    assert.equal(rigType(portrait(s,chat,f)),'unknown');
    s.scene.present=[id];
    animal.species='armoured skeleton';
    assert.equal(rigType(portrait(s,chat,{...f,label:'Gallery Warden'})),'warden');
    assert.equal(rigType({kind:'monster',label:'Ewe A'}),'ram');
    assert.doesNotMatch(art({...f,label:'<script>ZZ'}), /script|ZZ|npc\.probe/);
});
test('A narrated shepherd keeps his occupation when other animals occur in the description',()=>{
    const s=actor(),chat=[narration('A shepherd and his dog.',true)];
    s.entities[id].traits='countryman on the ridge, shaggy dog at his feet';
    assert.equal(portrait(s,chat,{...clerk,label:'Shepherd'}).dress,'man');
});
test('Preferences survive views, validate shape and tolerate storage denial',()=>{
    const mem=new Map();
    const previous=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
    try {
        Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{setItem:(k,v)=>mem.set(k,v),getItem:k=>mem.get(k)}});
        remember('pace',2);
        assert.equal(preference('pace',1,[1,2,3]),2);
        remember('pace',-1);
        assert.equal(preference('pace',1,[1,2,3]),1);
        remember('pace','3');
        assert.equal(preference('pace',1),1);
        Object.defineProperty(globalThis,'localStorage',{configurable:true,get(){throw Error('disabled');}});
        remember('pace',2);
        assert.equal(preference('pace',1),1);
    } finally { if(previous)Object.defineProperty(globalThis,'localStorage',previous);else delete globalThis.localStorage; }
});
test('A visible guard uses a closed helm until the public description identifies a better costume',()=>{
    const s=actor(),f={...clerk,label:'Temple Warden'};
    s.entities[id].traits='older woman, silver hair';
    const chat=[narration('An older woman keeps the gate.',true)];
    assert.equal(portrait(s,[],f).resident.helm,true);
    assert.equal(portrait(s,chat,f).resident.hairColor,'silver');
    const bones=actor('creature');
    bones.entities[id].species='armoured skeleton';
    const later=[narration('A skeletal warden lurks in the armour.',true)];
    assert.equal(rigType(portrait(bones,later,{...f,kind:'creature'})),'warden');
});

test('Rank is a present creature’s own engine designation, never the name or a pack leader',()=>{
    const s=actor('creature'), f={id,kind:'creature',label:'Boss wolf'};
    const see=()=>portrait(s,[],f);
    assert.equal(see().grade,undefined);
    s.entities[id].profile={type:'elite'};
    assert.equal(see().grade,'elite');
    s.encounter={combatants:{[id]:{fixed:{type:'normal'}}}};
    assert.equal(see().grade,undefined);
    s.encounter.combatants[id].fixed.type='boss';
    assert.equal(see().grade,'boss');
    s.scene.concealed=[id];
    assert.deepEqual(see(),f);
});

test('Visible gear uses public, current evidence or the witnessed skirmish, never a private loadout',()=>{
    const s=actor(), e=s.entities[id];
    const see=()=>art(portrait(s,[],{id,kind:'npc',label:'Visitor'}));
    const fact={id:'f',s:id,p:'armed',o:'knife',visibility:'secret'};
    s.facts={f:fact};
    e.sheet={equipment:{weapon:'secret sword'}};
    assert.match(see(),/data-weapon=""/);
    fact.visibility='public';
    assert.match(see(),/data-weapon="knife".*data-resident/s);
    fact.until={minute:2};
    assert.match(see(),/data-weapon=""/);
    e.source={kind:'engine',why:'skirmish'};
    for (const [traits,weapon] of [['archer','bow'],['swordswoman','sword'],['mage','focus']]){
        e.traits=traits;
        const svg=see();
        assert.ok(svg.includes('data-weapon="'+weapon+'"'));
        if (traits==='archer')assert.match(svg,/data-joint="fetch"/);
        if (traits==='mage')assert.match(svg,/data-runebook="open"/);
    }
    s.scene.concealed=[id];
    assert.match(see(),/data-weapon=""/);
});
