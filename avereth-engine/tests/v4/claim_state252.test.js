// Original excerpts and planner outputs from the named 27 November archives on main.
// Presence is tested with a known, initially absent NPC and the original narrator text.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {loadProductContent} from '../helpers.js';
import {emptyState, applyEvent} from '../../src/state.js';
import {startCampaign} from '../../src/engine.js';
import {applyWorld} from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import {playerTurnV4} from '../../src/v4/turn.js';
import {parseExtraction} from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import {asParsed} from './adapted/answer.js'; // ADAPTED MOCK (Arch-P3/4): an answer the test parsed itself is not converted again
import {findQuote,priceEvidence} from '../../src/v4/finance_evidence.js';

const fixture=JSON.parse(gunzipSync(fs.readFileSync(new URL('./claim_state252.json.gz',import.meta.url))));
const content=await loadProductContent();
function campaign(){
    const s=emptyState();
    for(const e of startCampaign(content,{runtime:'v4',ruleset:2,planner:true,seed:7}))applyEvent(s,e);
    s.mode='story';
    s.last.outcome={kind:'v4',c:true,auth:{c:true,gos:[]},expected_keys:{}};
    return s;
}
function encounter(s,row,type='enter'){
    const d={seq:1,type,who:row.who,...(type==='enter'?{evidence:row.quote}:type==='position'?{band:'SHORT'}:{level:'aware'})};
    return applyWorld(s,content,{scene:'here',expected:{},deltas:[d]},{prose:row.prose});
}
for(const row of fixture.presence){
    test('archived presence claim '+[row.arm,row.i,row.who,row.label].join(' '),()=>{
        const s=campaign();
        s.entities[row.who]={...row.entity,at:'loc.elsewhere'};
        const r=encounter(s,row,'enter');
        assert.ok(r.state.scene.present.includes(row.who),'enter '+JSON.stringify(r.rejected));
        assert.equal(r.state.entities[row.who].at,r.state.scene.at);
        // Arch-Paket 2 (§13.4.6, contract revision): position and aware describe someone present; they bring nobody in and
        // move nobody (since .252 they admitted the known person; Codex-Gegenprobe 3: a glance through a door moved him)
        for(const type of ['position','aware']){
            const x=encounter(s,row,type);
            assert.ok(!x.state.scene.present.includes(row.who),type);
            assert.equal(x.state.entities[row.who].at,'loc.elsewhere',type);
            assert.deepEqual(x.rejected.map(d=>d.rule),[],type+': no refusal of its own (§13.8)');
        }
    });
}
for(const variant of ['dead','waiting','elsewhere in combat','unknown']){
    test('presence excludes '+variant,()=>{
        const s=campaign(),row=fixture.presence[0],id=row.who;
        if(variant!=='unknown')s.entities[id]={...row.entity,at:'loc.elsewhere',status:variant==='dead'?'dead':'alive'};
        if(variant==='waiting')s.party={members:{[id]:{who:id,mode:'wait',at:'loc.elsewhere'}},agreements:{},claims:{}};
        if(variant==='elsewhere in combat')s.encounter={at:'loc.elsewhere',combatants:{[id]:{id,current:{}}},order:[id]};
        for(const type of ['enter','position','aware'])assert.ok(!encounter(s,row,type).state.scene.present.includes(id),type);
    });
}
for(const row of fixture.routes){
    test('Lantern M'+row.i+' books the known inn',()=>{
        const s=Object.assign(campaign(),{places:row.places,scene:row.scene});
        const r=playerTurnV4(s,content,row.input,{commands:row.commands,c:true});
        assert.equal(r.outcome?.auth.gos[0]?.to,'loc.alderwatch.the_slaked_lime');
    });
}
test('Martin M11 currency ellipse and ambiguity',()=>{
    const {prose,line}=fixture.price;
    // Paket 1C: the bare "twelve" of the second pair takes the coin of her offer, gold ("the soft-soled pair runs 80 gold.
    // Traveler's kind …, twelve."). Until A0 it took "eight silver" and was 120 cp; an ellipsis is not adapted value-equally
    const run=(text)=>priceEvidence(line.pricing,{source:text,content,within:findQuote(text,line.said),reported:12,ownCurrency:true});
    assert.equal(run(prose).gold,12);
    // one coin: amounts before it never make its coin ambiguous (until A0 "One copper or eight silver." did); her offer
    // in silver (the recorded "eight silver") gives the bare number no gold and is never converted (GPT-W-03)
    assert.equal(run('1 gold or 80 gold. '+prose).gold,12);
    const silver=run(prose.replace('runs 80 gold','runs eight silver'));
    assert.deepEqual([silver.state,silver.gold],['missing',null]);
});
test('valid independent information survives an invalid fact',()=>{
    const p=parseExtraction(JSON.stringify({scene:'here',expected:{},deltas:[
        {seq:1,type:'fact',s:'pc',o:'incomplete'},
        {seq:2,type:'memory',text:'The held lantern is blue.',imp:6,who:['pc']},
    ]}),content.deltaVocab,{},{});
    assert.ok(p.valid);
    assert.deepEqual(p.value.deltas.map(d=>d.seq),[2]);
});
for(const [input,target] of [
    ['Back down to The Slaked Lime.','The Slaked Lime'],
    ['Ossen and I head back to the market square.','market square'],
    ['I make my way back to the market square.','market square'],
    ['I walk over to the market square.','market square'],
]){
    for(const key of ['scene','new']){
        test('planner destination '+key+' in '+input,()=>{
            const s=campaign(), row=fixture.routes[0];
            Object.assign(s,{places:row.places,scene:row.scene});
            const r=playerTurnV4(s,content,input,{commands:[{seq:1,type:'go',to:{[key]:target},quote:input}],c:true});
            const id=Object.values(s.places).find(p=>p.name.toLowerCase().includes(target.toLowerCase()) && row.scene.history.includes(p.id) && p.id!==s.scene.at)?.id;
            assert.ok(id);
            assert.equal(r.outcome?.auth.gos[0]?.to,id);
        });
    }
}

test('rejected declarations retain their dependencies and audit at commit',()=>{
    const s=campaign(), ids={places:Object.keys(s.places)};
    s.objects.old={id:'old',name:'Bronze cup',qty:1,holder:{loc:s.scene.at}};
    const p=parseExtraction(JSON.stringify({expected:{},deltas:[
        {seq:1,type:'object.new',name:'Bronze cup',kind:'unsupported',holder:'here'},
        {seq:2,type:'object.move',object:{new:'Bronze cup'},to:'pc'},
        {seq:3,type:'fact',s:'pc',p:'observation',o:'A faded red sign hangs here.'},
    ]}),content.deltaVocab,ids,{});
    assert.equal(p.valid,true);
    // Arch-P3/4 (§13.7.1, §13.7.3): the parser's own value went through the adapted applyWorld a second time (lines
    // renumbered, the move refused as line 1) → it is handed over as parsed (asParsed, ADAPTED MOCK helper). No dependent
    // cascade any more: the move is refused by its own custody rule (what lies here is his only by his own take)
    const r=applyWorld(s,content,asParsed(p.value),{invalid:p.rejected});
    assert.equal(r.rejected.find(x=>x.seq===1)?.rule,'schema');
    assert.ok(r.rejected.find(x=>x.seq===2));
    assert.ok(r.events.some(e=>e.t==='fact.asserted'));
    assert.deepEqual(r.state.objects.old.holder,{loc:s.scene.at});
});

test('a malformed purchase receipt leaves that action open and preserves independent facts',()=>{
    const p=parseExtraction(JSON.stringify({expected:{1:{priced:'yes',taken_anyway:false}},deltas:[
        {seq:1,type:'fact',s:'pc',p:'observation',o:'The shop has a red door.'}
    ]}),content.deltaVocab,{}, {1:'buy'});
    assert.equal(p.valid,true);
    assert.equal(p.complete,false);
    assert.deepEqual(p.missing,['1']);
    assert.equal(p.value.deltas.length,1);
    assert.deepEqual(p.value.expected,{});
});

// Arch-P3/4 (§13.4.3, §13.8): was 'the reserved sighting can leave a booked stealth approach open, ordinary observation cannot
// request repair' (the approach step's standpoint answer, a stealth sighting without across asked one repair) → the approach
// step, its answer and the observer check are removed: the same sighting asks no repair, stealthy or not, and a sighting
// through the entrance (across) still takes the reserved encounter's body plan; population/life_stage are no line fields
test('the reserved sighting at a stealthy or ordinary approach is read as it is and asks no repair; through the entrance it takes the reserved body plan',()=>{
    const s=campaign();
    s.scene.approaching='loc.test_threshold';
    const slot={role:'minion',ref:'threshold_minions',count:2,anchor:'goblin',entities:[]};
    s.dungeons={[s.scene.approaching]:{run:{floors:{1:{slots:[slot]}}}}};
    const approach={seq:1,at:s.scene.at,focus:'the lookouts',stealth:true};
    s.last.outcome.auth.approach=approach;
    const prose='Alaric leans around the jamb. Two lookouts wait on a crate. The tall one chews. The smaller one listens.';
    const sight={seq:1,type:'creature.new',ref:slot.ref,count:2,anchor:slot.anchor,species:'goblin',
        desc:['The tall one chews','The smaller one listens'],present:true,band:'SHORT',population:'independent',life_stage:'adult'};
    const report=(delta)=>parseExtraction(JSON.stringify({expected:{},deltas:[delta]}),
        content.deltaVocab,{places:Object.keys(s.places)},{},{sceneRequired:true,state:s,content,reply:prose,startScene:s.scene.at});
    const seen=(r)=>r.value.deltas.find(d=>d.type==='creature.new');
    const stealthy=report(sight);
    assert.deepEqual([stealthy.rejected,stealthy.issues,stealthy.complete],[[],[],true]);
    assert.deepEqual([seen(stealthy).ref,seen(stealthy).count,seen(stealthy).anchor],[slot.ref,2,'goblin']);
    const across=report({...sight,anchor:undefined,across:'Two lookouts wait on a crate'});
    assert.deepEqual(across.issues,[]);
    assert.equal(seen(across).anchor,slot.anchor,'seen through the entrance: the reserved body plan');
    approach.stealth=false;
    assert.deepEqual(report(sight).issues,[]);
});
