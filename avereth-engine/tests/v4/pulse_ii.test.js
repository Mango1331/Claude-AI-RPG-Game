import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {loadProductContent} from '../helpers.js';
import {campaign} from './patch8_lib.js';
import {atlasPlaces,parentOf} from '../../src/v4/geography.js';
import {travelPlan} from '../../src/v4/routes.js';
import {roadPulse,eventCue} from '../../src/v4/pulse.js';
import {applyEvent} from '../../src/state.js';
import {resolveCommands} from '../../src/v4/commands.js';
import {Dice} from '../../src/rng.js';
import {applyWorld} from '../../src/v4/world.js';
import {parseExtraction} from '../../src/v4/extract.js';
import {families,lands,cultures} from '../../src/v4/pulse_families.js';
import {regionalEncounter,visibleEncounter} from '../../src/v4/pulse_encounter.js';
import {populationByKey} from '../../src/v4/population.js';
import {roadWindows} from '../../src/v4/road_exposure.js';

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

function look(initial,seed,input='I look around') {
    const s=structuredClone(initial);
    s.rng.seed=seed;
    const emit=e=>applyEvent(s,e);
    emit({t:'turn.begun',d:{turn:s.turn+1,input_hash:'look',input}});
    const ctx=resolveCommands(s,c,[{type:'other',seq:1,what:'look around',quote:input}],emit,{c:true,msg:1,dice:Dice.from(s)});
    s.last.outcome={c:true,kind:'v4',actions:ctx.actions,extra:ctx.extra,resolutions:ctx.resolutions,auth:ctx.auth,expected_keys:ctx.expectedKeys};
    return s;
}
function answer(s,lines,prose) {
    const ids={places:Object.keys(s.places),quests:Object.keys(s.quests),objects:Object.keys(s.objects)};
    const parsed=parseExtraction(lines.map(x=>JSON.stringify(x)).join('\n'),c.deltaVocab,ids,s.last.outcome.expected_keys,{state:s});
    assert.deepEqual(parsed.rejected,[]);
    const r=applyWorld(s,c,parsed.value,{msg:s.turn*2+1,prose});
    const after=structuredClone(s);
    for(const e of r.events)applyEvent(after,e);
    return {after,rejected:r.rejected};
}
function rush(s,species,anchor,count) {
    return answer(s,[
        {type:'creature',ref:'intruders',species,anchor,desc:[species],count,here:true,threat:true},
        {type:'position',who:'intruders',band:'SHORT'},
        {type:'hostile',by:['intruders']},
    ],'The intruders rush the camp.');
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

// Condition on an open kind to probe weights independently of exposure.
// Use keyed road draws, never a statistical threshold based on Math.random.
function sample(s,at,kind,seed,{frame='wild',phase='day',road,recent=[]}={}) {
    const {draw,roll}=roadWindows(seed,539,46).next().value;
    const d={frame,phase,at,kind,roll,open:true,exposure:road?'travel':'scene'};
    d.encounter=regionalEncounter(s,c,d,{draw,recent,road});
    return d;
}
test('PULSE II · every atlas district uses its own land, habitats, group bounds and legal cues',async()=>{
    const s=await atlas(), kinds=new Set(), zones=new Set();
    assert.equal(new Set(families.map(f=>f.id)).size,families.length);
    assert.equal(new Set(Object.values(lands).map(l=>l.culture)).size,4);
    for(const l of Object.values(lands)) assert.ok(cultures[l.culture]);
    let wild=0,settled=0,sightings=0;
    for (const [at,row] of atlasPlaces) {
        const outdoor=row.type==='wild';
        if (!outdoor && row.kind!=='settlement') continue;
        if (outdoor) {wild++; zones.add(row.biome);} else settled++;
        const frame=outdoor?'wild':'street';
        for(const kind of Object.keys(c.rules.pulse.kinds[frame])) for(const seed of [18,5,1,23,29,6,9,3]) {
            const d=sample(s,at,kind,seed,{frame});
            const e=d.encounter;
            assert.equal(e.land,parentOf(row,'realm').id);
            assert.ok(lands[e.land]);
            kinds.add(e.family);
            assert.equal(e.tone==='hostile',kind==='danger');
            const line=eventCue({...d,encounter:visibleEncounter(e)});
            assert.doesNotMatch(line,/undefined|NaN|\[object|#|levels|HP/);
            if(!outdoor) assert.ok(!e.group && e.tone!=='hostile');
            if(!e.group?.population)continue;
            const p=populationByKey(s,e.group.population);
            assert.equal(p.area,at);
            assert.equal(p.species,e.group.species);
            if(kind==='trace') {assert.ok(!e.group.count);continue;}
            sightings++;
            assert.equal(p.anchor,e.group.anchor);
            assert.deepEqual(p.levels,e.group.levels);
            assert.ok(e.group.count>=p.group[0] && e.group.count<=p.group[1]);
            if (e.family==='migration') assert.ok(e.group.count>=2);
        }
    }
    assert.deepEqual([wild,settled,zones.size],[392,107,15]);
    assert.ok(sightings>100);
    for(const key of ['sign','hunt','migration','standoff','parley','claim','custom','landmark']) assert.ok(kinds.has(key),key);
});
test('PULSE II · trade, solitude, night, habitat density and short memory alter composition only',async()=>{
    const s=await atlas(), at='vale-09c';
    const tags=new Map(families.map(f=>[f.id,f.tag]));
    function count(type,phase='day',recent=[],risk=1) {
        const row={...atlasPlaces.get(at),risk}, profiles=[populationByKey(s,'vale-09c#leaf wolf')];
        const road={type,at,row,land:'vale',profiles};
        const out={trade:0,fauna:0,salvage:0};
        for(let i=1;i<=200;i++) {
            const {family}=sample(s,at,'meeting',i,{road,frame:'travel',phase,recent}).encounter;
            if(family==='salvage')out.salvage++;
            if(tags.get(family) in out)out[tags.get(family)]++;
        }
        return out;
    }
    const highway=count('highway'), trail=count('trail');
    assert.ok(highway.trade>2*trail.trade);
    assert.ok(trail.fauna>highway.fauna);
    assert.ok(highway.trade>count('highway','night').trade);
    assert.ok(count('highway','day',[],4).fauna>highway.fauna);
    assert.ok(count('highway','day',[{family:'salvage'}]).salvage < highway.salvage/2);
});

test('PULSE II · unvisited spans give no names, hidden levels or habitat keys to the story',async()=>{
    const s=await atlas();
    for(const place of Object.values(s.places)) if(place.kind==='wilderness') place.known='unknown';
    s.scene.at='town.thornheart';
    const plan=travelPlan(s,c,s.scene.at,'town.peltwater');
    let anonymous=0;
    for(let i=1;i<=128;i++) {
        s.rng.seed=i;
        const d=decide(s,plan);
        if(!d?.encounter?.group?.anonymous)continue;
        anonymous++;
        const e=visibleEncounter(d.encounter);
        assert.deepEqual(Object.keys(e.group).sort(),['anonymous','count']);
        assert.doesNotMatch(JSON.stringify([d.road.site,d.road.before,e,eventCue({...d,encounter:e})]),/fang-\d|#|population|levels|risk|bough spirit/);
    }
    assert.ok(anonymous>0);
});

test('PULSE II · a familiar merchant can reappear once, with no free trade, movement or aggression',async()=>{
    const s=(await campaign(c)).state();
    const meet={type:'person',ref:'mender',name:'Mera',role:'merchant',desc:['travelling merchant'],here:true,relevant:true};
    const first=answer(look(s,12),[meet],'Mera, a travelling merchant, shows her repairs.').after;
    const mera=Object.values(first.entities).find(x=>x.name==='Mera');
    assert.ok(mera);
    const gone=answer(look(first,14,'I watch the road'),[{type:'gone',who:mera.id}],'Mera moves out of sight.').after;
    assert.ok(!gone.scene.present.includes(mera.id));
    let t;
    for(let seed=1;seed<=500;seed++){
        const turn=look(gone,seed);
        if(turn.last.outcome.auth.pulse.kind==='meeting') {t=turn;break;}
    }
    assert.ok(t);
    const r=answer(t,[{...meet,id:mera.id},{type:'hostile',by:[mera.id]}],'Mera comes back with a repair sample.');
    assert.equal(Object.values(r.after.entities).filter(x=>x.name==='Mera').length,1);
    assert.ok(r.after.scene.present.includes(mera.id));
    assert.ok(!r.after.encounter);
    assert.equal(r.after.scene.at,t.scene.at);
    assert.deepEqual(r.after.objects,t.objects);
    assert.deepEqual(r.after.entities.pc.sheet,t.entities.pc.sheet);
});

test('PULSE II · the road gang admits a real bandit but cannot recruit a bystander',async()=>{
    const s=(await campaign(c)).state();
    s.scene.at='realm.valedorn_crown';
    s.scene.present=['pc'];
    let turn;
    for(let i=1;i<=200;i++) {
        const t=look(s,i), d=t.last.outcome.auth.pulse;
        if(d.kind==='danger' && d.encounter.group.npc==='bandit' && d.encounter.group.count===1) {turn=t;break;}
    }
    assert.ok(turn);
    const person=(ref,role)=>({type:'person',ref,role,desc:[role],here:true,relevant:true,threat:true});
    const result=answer(turn,[person('porter','porter'),person('thief','bandit'),
        {type:'hostile',by:['porter','thief']}],'A porter and a bandit rush forward to attack.');
    assert.ok(result.rejected.some(r=>r.rule==='pulse'),JSON.stringify(result.rejected));
    assert.ok(result.after.encounter,JSON.stringify(result.rejected));
    const hostile=Object.entries(result.after.encounter.combatants).filter(([,x])=>x.side==='hostile');
    assert.deepEqual(hostile.map(([id])=>result.after.entities[id].template),['bandit']);
    const gang=answer(turn,[{...person('gang','bandits'),count:3},{type:'hostile',by:['gang']}],
        'The gang attacks Alaric. Three bandits rush forward with knives.');
    assert.ok(gang.after.encounter,JSON.stringify(gang.rejected));
    assert.equal(Object.values(gang.after.encounter.combatants).filter(x=>x.side==='hostile').length,1);
});
