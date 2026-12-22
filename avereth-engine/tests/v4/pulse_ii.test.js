import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {loadProductContent} from '../helpers.js';
import {campaign,inject,say,lastUser,outcomeOf} from './patch8_lib.js';
import {atlasPlaces,parentOf} from '../../src/v4/geography.js';
import {travelPlan} from '../../src/v4/routes.js';
import {roadPulse,eventCue} from '../../src/v4/pulse.js';
import {applyEvent} from '../../src/state.js';
import {resolveCommands} from '../../src/v4/commands.js';
import {playerTurnV4} from '../../src/v4/turn.js';
import {Dice} from '../../src/rng.js';
import {playerActionsBlock} from '../../src/context.js';
import {applyWorld} from '../../src/v4/world.js';
import {parseExtraction} from '../../src/v4/extract.js';
import {families,lands,cultures} from '../../src/v4/pulse_families.js';
import {regionalEncounter,authorizedEncounter} from '../../src/v4/pulse_encounter.js';
import {populationByKey} from '../../src/v4/population.js';
import {roadEvidence,roadWindows} from '../../src/v4/road_exposure.js';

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

function rest(initial,seed) {
    const s=structuredClone(initial);
    s.rng.seed=s.meta.seed=seed;
    return playerTurnV4(s,c,'I rest.',{msg:11,c:true,commands:[
        {seq:1,type:'activity',kind:'rest',minutes:90,quote:'I rest.'}
    ]}).state;
}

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
        {type:'creature',life:'alive',ref:'intruders',species,anchor,desc:[species],count,here:true,threat:true},
        {type:'position',who:'intruders',band:'SHORT'},
        {type:'hostile',by:['intruders']},
    ],'The intruders rush the camp.');
}
test('PULSE II · a real rest interruption authorizes at most the selected local group, never an attack by the player',async()=>{
    const s=(await campaign(c)).state();
    s.scene.at='meadow';
    s.scene.present=['pc'];
    s.places.meadow={id:'meadow',name:'Meadow',kind:'wilderness',parent:'realm.valedorn_crown',tags:[],
        populations:[{species:'grey wolf',anchor:'wolf',levels:[1,3],group:[1,1]}]};
    const turn=rest(s,37);
    assert.equal(turn.last.outcome.auth.pulse.interrupt.cause,'danger');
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
            const line=eventCue({...d,encounter:authorizedEncounter(e)});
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
        const e=authorizedEncounter(d.encounter);
        assert.deepEqual(Object.keys(e.group).sort(),['anchor','anonymous','count']);
        assert.equal(e.group.anchor,d.encounter.group.anchor);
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
    const t=look(gone,1);
    assert.equal(t.last.outcome.auth.pulse.reason,'narrator');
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
    const turn=rest(s,55);
    assert.equal(turn.last.outcome.auth.pulse.interrupt.cause,'danger');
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

// GPT-P2-01. Run through the actual trip, serialized permission, extraction,
// campaign fold and combat opener. A shared 'creep' behaviour is insufficient.
test('PULSE II · a road attacker must match the predicted body plan even with no visible habitat',async()=>{
    for(const [seed,known,species,anchor,count,allowed] of [
        [23,'unknown','giant beetle','arthropod',2,false],
        [23,'unknown','snake','serpent',2,true],
        [667,'unknown','giant beetle','arthropod',1,false],
        [667,'unknown','ooze','slime',1,true],
        [667,'visited','giant beetle','arthropod',1,false],
        [667,'visited','river slime','slime',1,true],
    ]){
        const g=await campaign(c,{seed});
        const to='town.matwick';
        for(const id of ['town.raft-end',to,'vale-10a']){
            const a=atlasPlaces.get(id);
            inject(g,[{t:'place.created',d:{place:{id,name:a.name,atlas:id,kind:a.kind,parent:a.realm,
                realm:a.realm,tags:[],known:id===to || id==='town.raft-end'?'reported':known}}}]);
        }
        await say(g,'I walk to Matwick.',{type:'go',to});
        g.chat=JSON.parse(JSON.stringify(g.chat));
        const outcome=outcomeOf(g), pulse=outcome.auth.pulse;
        const roll=lastUser(g).events.find(e=>e.t==='pulse.rolled').d;
        const group=roll.encounter.group;
        assert.equal(group.anchor,seed===23?'serpent':'slime');
        assert.equal(pulse.encounter.group.anchor,group.anchor);
        assert.equal(group.count,count);
        assert.ok(!g.state().encounter);
        if(known==='unknown'){
            assert.equal(group.anonymous,true);
            assert.doesNotMatch(playerActionsBlock(outcome,{content:c}),/vale-\d|river slime|reed serpent|levels?\s*[:=\d]|population[=:]|anchor[=:]/i);
            assert.match(eventCue(pulse),seed===23?/coiled snake/:/ooze/);
        }
        const {record}=await g.reply('The attackers rush at you from a few strides away.',{
            expected:{1:{arrived:false,at:null,with:null}},deltas:[
                {seq:1,type:'creature.new',life:'alive',ref:'attackers',species,anchor,desc:[species],count,present:true,band:'SHORT',threat:true},
                {seq:2,type:'hostile',by:['attackers']}]});
        const s=g.state();
        assert.equal(s.scene.passage.paid,seed===23?140:75);
        assert.equal(s.places['vale-10a'].known,known);
        assert.equal(s.scene.at,known==='unknown'?'realm.valedorn_crown':'vale-10a');
        if(!allowed){
            assert.ok(record.rejected.some(r=>r.rule==='road'));
            assert.ok(!s.encounter);
        }else{
            const ids=Object.keys(s.encounter.combatants).filter(id=>s.encounter.combatants[id].side==='hostile');
            assert.deepEqual(ids.map(id=>s.entities[id].profile.anchor),Array(count).fill(group.anchor));
        }
    }
});

// GPT-P2-02. A resumed estimate uses distance already paid, never a new
// position at the destination. The middle of a border crossing is unknown.
test('PULSE II · wild estimates draw on reachable fauna without inventing a stop or importing a distant biome',async()=>{
    const s=await atlas();
    s.scene.at='town.alderwatch';
    for(const [to,paid,seed,anchor] of [
        ['vale-10a',0,30,'slime'], ['vale-09c',0,49,'wolf'],
        ['vale-15a',340,26,'goblin'], ['vale-03b',670,3,'raptor'],
        ['vale-03b',0,3,'wolf'],
    ]){
        const plan=travelPlan(s,c,s.scene.at,to);
        assert.equal(plan.legs[0].kind,'wild');
        s.clock.minute=540+paid;
        s.rng.seed=seed;
        const r=decide(s,{...plan,paid,minutes:plan.total-paid});
        assert.ok(r.halt && r.kind==='danger');
        assert.equal(r.encounter.group.anchor,anchor);
        assert.equal(r.encounter.group.anonymous,true);
        assert.equal(r.road.site.at,undefined);
        assert.equal(r.road.site.species,undefined);
        assert.equal(r.at,s.scene.at);
        assert.doesNotMatch(eventCue(r),/vale-|griffin|river slime|grain imp|leaf wolf/i);
    }
    const plan=travelPlan(s,c,s.scene.at,'fang-01a');
    const evidence=roadEvidence(s,plan);
    assert.equal(evidence(10).land,'vale');
    assert.equal(evidence(plan.minutes-10).land,'fang');
    const middle=evidence(Math.floor(plan.minutes/2));
    assert.deepEqual(middle.profiles,[]);
    assert.equal(middle.land,'other');
    assert.equal(middle.at,undefined);
});

// GPT-P2-03. No rate target. Compare the same physical spans one by one.
test('PULSE II · changing only visits preserves family, body plan and size on the same roads',async()=>{
    const s=await atlas();
    const hidden=structuredClone(s);
    for(const p of Object.values(hidden.places))if(p.kind==='wilderness')p.known='unknown';
    for(const seed of [2,10,23,56,667]){
        const forecasts=[s,hidden].map(x=>{
            x.scene.at='town.alderwatch';
            x.rng.seed=seed;
            return decide(x,travelPlan(x,c,x.scene.at,'town.matwick'));
        });
        const [seen,unseen]=forecasts;
        assert.equal(seen.kind,'danger');
        assert.deepEqual(unseen.road.checks,seen.road.checks);
        const mechanics=({encounter:{family,group}})=>[family,group.anchor,group.npc,group.count];
        assert.deepEqual(mechanics(unseen),mechanics(seen));
        assert.equal(unseen.encounter.group.population,undefined);
        assert.equal(unseen.road.site.at,undefined);
        if(seen.encounter.group.anchor)assert.ok(seen.encounter.group.population);
    }
});

// GPT-P2-04. Only the warning depends on the viewer. Bind the exact same
// encounter for an F and a higher-ranked hero. Never print the band.
test('PULSE II · superior opponents are telegraphed with observable cues, never scaled',async()=>{
    const s=await atlas();
    const at='vale-03b';
    const danger=()=>sample(s,at,'danger',3);
    const low=danger();
    assert.ok(low.encounter.group.levels[0]>=15);
    assert.ok(low.encounter.superior);
    s.entities.pc.sheet.level=40;
    const high=danger();
    assert.deepEqual(high.encounter.group,low.encounter.group);
    assert.equal(high.encounter.family,low.encounter.family);
    assert.ok(!high.encounter.superior);
    const cue=d=>eventCue({...d,encounter:authorizedEncounter(d.encounter)});
    assert.match(cue(low),/clear edge.*speed, reach or tactics/);
    assert.match(cue(high),/visible advantage/);
    assert.doesNotMatch(cue(low),/\b(?:rank|levels?|HP|15|17|18|21|40)\b/i);
    assert.match(cue(low),/retreat, negotiate or fight/);
});

// Same closed window, two inhabitants with different strength. No roll
// substitutes for an actual decision in the reply.
async function quietTeeth() {
    const s = await atlas();
    s.scene.at = 'dusk-02b';
    s.scene.present = ['pc'];
    const t = look(s, 1);
    assert.equal(t.last.outcome.auth.pulse.reason,'narrator');
    assert.equal(t.last.outcome.auth.pulse.rolled,false);
    assert.equal(t.last.outcome.auth.pulse.open,undefined);
    return t;
}
const creature = (ref, species, anchor, count=1) =>
    ({type:'creature', life:'alive', ref, species, anchor, count, here:true, threat:true, desc:[species]});
const hostility = (...by) => ({type:'hostile', by});
const attackIntent = who => ({type:'intent', who, intent:'attack'});
const hunter = {type:'person',ref:'hunter',name:'Oren',role:'hunter',here:true,relevant:true};
const slime = creature('amber','resin slime','slime');
const wolf = creature('grey','cleft wolf','wolf');
const foes = s => Object.keys(s.encounter?.combatants || {}).filter(id=>s.encounter.combatants[id].side==='hostile');

test('Free exploration · permission survives reload, never creates a creature or attacks on its own',async()=>{
    const s = JSON.parse(JSON.stringify(await quietTeeth()));
    const pulse = s.last.outcome.auth.pulse;
    const auth=s.last.outcome.auth;
    assert.equal(pulse.localInitiative,undefined);
    assert.equal(auth.localInitiative.at,'dusk-02b');
    const [group]=auth.localInitiative.groups;
    assert.equal(group.population,'dusk-02b#resin slime');
    assert.equal(group.anchor,'slime');
    assert.equal(group.count,populationByKey(s,group.population).group[1]);
    assert.deepEqual(s.scene.present,['pc']);
    assert.ok(!s.encounter);
    const {envelopeLines} = await import('../../src/v4/envelope.js');
    assert.match(envelopeLines(s,c,{c:true,pulse,auth}).join(' '),/LOCAL INITIATIVE.*resin slime/);
    const direct = 'A resin slime lunges at Alaric.';
    assert.deepEqual(foes(answer(s,[slime,hostility('amber')],direct).after),['mon.amber']);
    assert.deepEqual(foes(answer(s,[slime],direct).after),[]);
    assert.deepEqual(foes(answer(s,[slime,hostility('amber')],'A resin slime shivers.').after),[]);
    for (const patch of [{stronger:true},{threat:false},{count:group.count+1}]) {
        assert.deepEqual(foes(answer(s,[{...slime,...patch},hostility('amber')],direct).after),[]);
    }
    const blocked = answer(s,[wolf,hostility('grey')],'The cleft wolf attacks Alaric.').after;
    assert.deepEqual(foes(blocked),[]);
    assert.ok(blocked.entities['mon.grey'].profile.level>=12);
    const held = look(blocked,1,'I stay still.');
    const next = held.last.outcome.auth.pulse;
    assert.equal(next.reason,'held');
    assert.equal(next.rolled,false);
    assert.match(envelopeLines(held,c,{c:true,pulse:next}).join(' '),/attack Alaric first/);
    assert.deepEqual(foes(answer(held,[hostility('mon.grey')],'The cleft wolf attacks Alaric.').after),['mon.grey']);
});

test('Local initiative · no concealed PC, third-party target, late cover, absent or unaware attacker',async()=>{
    const s = await quietTeeth();
    const direct = 'A resin slime attacks Alaric.';
    for (const guard of [
        {type:'position',who:'amber',band:'SHORT',cover:'full'},
        {type:'aware',who:'amber',level:'unaware'},
        {type:'aware',who:'amber',level:'suspicious'},
    ]) {
        for (const action of [hostility('amber'),attackIntent('amber')]) {
            const after = answer(s,[slime,action,guard],direct).after;
            assert.deepEqual(foes(after),[]);
            assert.ok(!after.pending_intents?.['mon.amber']);
        }
    }
    const unknown = answer(s,[hostility('wolf')],'A wolf attacks Oren while Alaric watches.').after;
    assert.deepEqual(unknown.scene.present,['pc']);
    const hidden = answer(s,[wolf],'A cleft wolf looks inland.').after;
    hidden.scene.concealed=['pc'];
    hidden.scene.awareness['mon.grey']='unaware';
    const turn = look(hidden,1,'I listen.');
    const after = answer(turn,[{type:'aware',who:'mon.grey',level:'aware'},hostility('mon.grey')],
        'The cleft wolf attacks Alaric.').after;
    assert.deepEqual(foes(after),[]);
    assert.equal(after.scene.awareness['mon.grey'],'unaware');
    assert.deepEqual(after.scene.concealed,['pc']);
});

test('Third parties · no implicit target change in a stance, attack intent, commitment or grouped reinforcement',async()=>{
    const s = await quietTeeth();
    const bandit = name => ({type:'person',ref:name,name,role:'bandit',desc:["a woodsman's coat"],here:true,relevant:true,threat:true});
    const visible = answer(s,[hunter,bandit('Nela'),bandit('Vera')],'Two bandits corner Oren.').after;
    assert.equal(visible.entities['npc.nela'].template,'bandit');
    assert.equal(visible.entities['npc.nela'].group,visible.entities['npc.vera'].group);
    const turn = look(visible,1,'I watch.');
    const brief=answer(turn,[attackIntent('npc.nela')],'Nela attacks Alaric. Vera is fighting Oren.').after;
    assert.equal(brief.entities['npc.vera'].known_name,null);
    assert.ok(!brief.pending_intents?.['npc.vera']);
    const wrong = 'Nela attacks Oren while Alaric watches.';
    for (const prose of [wrong,'Nela attacks the hunter before Alaric reacts.', "Nela slashes at Alaric's companion.",
        'Oren attacks Alaric while Nela watches.', 'Nela watches as someone else attacks Alaric.',
        'Nela strikes at him as Alaric approaches.', 'Nela drives her knife at Oren beside Alaric.']) {
        const {after} = answer(turn,[hostility('npc.nela'),attackIntent('npc.nela')],prose);
        assert.deepEqual(foes(after),[],prose);
        assert.ok(!after.pending_intents?.['npc.nela']);
    }
    for (const report of [hostility('npc.nela','npc.vera'),hostility('npc.vera')]) {
        const mixed = answer(turn,[report],wrong+' Vera attacks Alaric.').after;
        assert.deepEqual(foes(mixed),['npc.vera']);
    }
    for (const clash of ['Nela attacks the hunter.', 'Nela is fighting Oren.', 'Nela grapples with the hunter.']) {
        const mixed = answer(turn,[hostility('npc.vera')],clash+' Vera attacks Alaric.').after;
        assert.deepEqual(foes(mixed),['npc.vera'],clash);
    }
    const third = answer(turn,[{type:'attitude',kind:'hostile',who:'npc.nela',why:'attack',evidence:'Nela attacks Oren'}],wrong).after;
    assert.deepEqual(third.relations,turn.relations);
    const fresh = answer(s,[slime,hostility('amber')],'The resin slime strikes at Alaric.').after;
    const ongoing = look(fresh,1,'I keep my guard up.');
    const clash = [hunter,wolf,hostility('grey')];
    const off = answer(ongoing,clash,'The cleft wolf attacks Oren while Alaric watches.').after;
    assert.deepEqual(foes(off),['mon.amber']);
    const on = answer(ongoing,clash,'The cleft wolf attacks Alaric while Oren watches.').after;
    assert.deepEqual(foes(on),['mon.amber','mon.grey']);
});

test('An explicit inconsistent target survives normalization as a refusal, with unrelated lines kept',()=>{
    for (const line of [hostility('grey'),attackIntent('grey'),{type:'attitude',kind:'hostile',why:'attack',who:'Nela'}]) {
        for (const target of ['Oren',null,['pc','Oren']]) {
            const p = parseExtraction([hunter,{...line,target}].map(x=>JSON.stringify(x)).join('\n'),c.deltaVocab);
            assert.equal(p.rejected.length,1);
            assert.deepEqual(p.value.deltas.map(d=>d.type),['person']);
        }
        const ok = parseExtraction(JSON.stringify({...line,target:'pc'}),c.deltaVocab);
        assert.deepEqual(ok.rejected,[]);
    }
});

test('Directed danger · a lone PC and a single attacking pack, with and without a third party', async () => {
    const {Chat4} = await import('./harness.js');
    const {burrowTurn} = await import('../../tools/st_live/burrow.mjs');
    const turn = burrowTurn(x => x);
    const content = await loadProductContent();
    const rules = {...content.rules, pulse:{...content.rules.pulse, force:[{open:true,kind:'danger',when:turn.player}]}};
    for (const bystander of [true,false]) {
        const g = new Chat4({...content,rules});
        await g.player('Mage');
        await g.player('Flame Lance and Arcane Wave');
        await g.player(turn.player,[{...turn.plan,seq:1}]);
        const data = structuredClone(turn.answer);
        if (bystander) data.deltas.splice(2,0,{...hunter,seq:3});
        data.deltas.forEach((d,i)=>d.seq=i+1);
        const {record}=await g.reply((bystander?'Oren hurries in. ':'')+turn.reply,data);
        assert.equal(foes(g.state()).length,bystander?0:3,JSON.stringify(record.rejected));
    }
});

test('Between PULSE windows · an established habitat permits a pack without another roll',async()=>{
    const first=await quietTeeth();
    const s=look(answer(first,[],'The woods are quiet.').after,1);
    assert.equal(s.last.outcome.auth.pulse.rolled,false);
    const pack={...slime,ref:'pack',count:2};
    assert.equal(foes(answer(s,[pack,hostility('pack')],'The pack attacks Alaric.').after).length,2);
    assert.deepEqual(foes(answer(s,[pack,hunter,hostility('pack')],'The pack attacks Oren.').after),[]);
});

test('Local initiative · the habitat key binds variant names and caps their combined count',async()=>{
    const s=await quietTeeth();
    const amber=creature('lead','amber slime','slime');
    const text='The amber slime attacks Alaric.';
    const result=answer(s,[amber,hostility('lead')],text).after;
    assert.equal(result.entities['mon.lead'].population,'dusk-02b#resin slime');
    assert.deepEqual(foes(result),['mon.lead']);
    const other=creature('back','resin slime','slime',3);
    const crowded=answer(s,[amber,other,hostility('lead')],text).after;
    assert.equal(crowded.scene.present.length,5);
    assert.deepEqual(foes(crowded),[]);
    assert.deepEqual(foes(answer(s,[amber,hunter,hostility('lead')],'The amber slime attacks Oren.').after),[]);
});
