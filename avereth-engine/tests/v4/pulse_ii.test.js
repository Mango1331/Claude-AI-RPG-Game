import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {loadProductContent} from '../helpers.js';
import {campaign} from './patch8_lib.js';
import {atlasPlaces} from '../../src/v4/geography.js';
import {travelPlan} from '../../src/v4/routes.js';
import {roadPulse} from '../../src/v4/pulse.js';

const c = await loadProductContent();
const routes = [
    ['alderwatch','matwick'], ['mast-end','asterhall'], ['redhurdle','blackgate'],
    ['second-bowl','black-mirror'], ['thornheart','peltwater'],
    ['tine','high-wool'], ['highfair','shellbank'],
];
async function atlas() {
    const s = (await campaign(c, {seed:1})).state();
    for (const [id,a] of atlasPlaces) if (a.kind === 'settlement' || a.type === 'wild') {
        s.places[id] = {id, name:a.name, atlas:id, parent:a.realm, realm:a.realm, kind:a.kind,
            known:a.type === 'wild' ? 'visited' : 'reported', tags:[]};
    }
    return s;
}
function decide(s, plan) {
    return roadPulse(s,c,{type:'travel',leg:{seq:1,go:{to:plan.to},minute:s.clock.minute}},plan);
}

// Frozen on .313 before adding families. Only mechanical fields, never prose,
// family IDs or whole saves. Keep the denominator (including quiet journeys).
test('PULSE II · .313 timing, opening, coarse kinds and first stops on seven atlas routes', async () => {
    const s = await atlas();
    const samples = [];
    for (const [start,end] of routes) {
        s.scene.at = 'town.'+start;
        const plan = travelPlan(s,c,s.scene.at,'town.'+end);
        assert.ok(plan.legs.some(l=>l.kind==='road'));
        for (const minute of [540,1180,1380]) for (let seed=1;seed<=24;seed++) {
            s.rng.seed = seed;
            s.clock.minute = minute;
            const d = decide(s,plan);
            samples.push([plan.minutes,d?.road.checks,d?.p,d?.roll,d?.phase,d?.halt,d?.passing]);
        }
    }
    assert.equal(createHash('sha256').update(JSON.stringify(samples)).digest('hex'), '84a6a829762540ac68f96ff8fbb0f7266f4520c9754fd648cfe1733514005a42');
});

import {applyEvent} from '../../src/state.js';
import {eventCue} from '../../src/v4/pulse.js';
import {resolveCommands} from '../../src/v4/commands.js';
import {Dice} from '../../src/rng.js';
import {applyWorld} from './adapted/world.js';

test('PULSE II · only paid windows enter family memory, even across a JSON fold',async()=>{
    const s = await atlas();
    s.scene.at='town.alderwatch';
    const plan=travelPlan(s,c,s.scene.at,'town.matwick');
    s.rng.seed=667;
    const d=decide(s,plan);
    assert.deepEqual(decide(s,plan),d);
    assert.deepEqual(d.road.checks,[[12,'meeting'],[75,'danger']]);
    assert.equal(d.road.encounters[12].tone,'peaceful');
    assert.equal(d.encounter.tone,'hostile');
    for (const cut of [11,12,74,75]) {
        const part=structuredClone(s);
        applyEvent(part,JSON.parse(JSON.stringify({t:'pulse.rolled',d})));
        applyEvent(part,{t:'time.advanced',d:{why:'travel',minutes:cut}});
        assert.deepEqual(part.pulse.recent.map(r=>r.family),
            d.road.checks.filter(([m])=>m<=cut).map(([m])=>d.road.encounters[m].family));
        if (cut<75) {
            const tail=decide(part,{...plan,paid:cut,minutes:plan.total-cut});
            assert.deepEqual(tail.encounter,d.encounter);
        }
    }
});

function look(initial,seed) {
    const s=structuredClone(initial);
    s.rng.seed=seed;
    const emit=e=>applyEvent(s,e);
    const input='I look around';
    emit({t:'turn.begun',d:{turn:s.turn+1,input_hash:'look',input}});
    const ctx=resolveCommands(s,c,[{type:'other',seq:1,what:'look around',quote:input}],emit,{c:true,msg:1,dice:Dice.from(s)});
    s.last.outcome={c:true,kind:'v4',actions:ctx.actions,extra:ctx.extra,resolutions:ctx.resolutions,auth:ctx.auth,expected_keys:ctx.expectedKeys};
    return s;
}
function rush(s,species,anchor,count) {
    const deltas=[
        {seq:1,type:'creature.new',ref:'intruders',species,anchor,desc:[species],count,present:true,band:'SHORT',
            cluster:null,stronger:null,threat:true,more:true,population:'independent',life_stage:'adult'},
        {seq:2,type:'hostile',by:['intruders'],scope:'all',evidence:'rush the camp'},
    ];
    const r=applyWorld(s,c,{scene:'here',expected:{},deltas},{msg:s.turn*2+1,prose:'The intruders rush the camp.'});
    const after=structuredClone(s);
    for(const e of r.events)applyEvent(after,e);
    return {after,rejected:r.rejected};
}
test('PULSE II · a natural opening authorizes at most the selected local group, never an attack by the player',async()=>{
    const s=(await campaign(c)).state();
    s.scene.at='meadow';
    s.scene.present=['pc'];
    s.places.meadow={id:'meadow',name:'Meadow',kind:'wilderness',parent:'realm.valedorn_crown',tags:[],
        populations:[{species:'grey wolf',anchor:'wolf',levels:[1,3],group:[1,1]}]};
    let turn;
    for(let i=1;i<=200;i++) {
        const t=look(s,i), d=t.last.outcome.auth.pulse;
        if(d.kind==='danger' && d.encounter.group.population) {turn=t;break;}
    }
    assert.ok(turn);
    const d=turn.last.outcome.auth.pulse;
    assert.equal(d.encounter.group.population,'meadow#grey wolf');
    assert.equal(d.encounter.group.count,1);
    assert.match(eventCue(d),/grey wolf/);
    assert.equal(turn.encounter??null,null);
    assert.deepEqual(turn.entities,s.entities);
    const wrong=rush(turn,'bear','bear',1);
    assert.ok(wrong.rejected.some(r=>r.rule==='pulse'),JSON.stringify(wrong.rejected));
    assert.ok(!wrong.after.encounter);
    const right=rush(turn,'grey wolf','wolf',1);
    assert.ok(right.after.encounter,JSON.stringify(right.rejected));
    const extra=rush(turn,'grey wolf','wolf',2);
    assert.ok(extra.rejected.some(r=>r.rule==='pulse'));
    assert.equal(Object.values(extra.after.encounter.combatants).filter(x=>x.side==='hostile').length,1);
});
