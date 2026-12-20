// Independent GD1 spot checks against A0 .326. No narrator, remote calls or writes.
// Optional argument: root of the documentation worktree for the original M208.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {campaign} from '../../../../tests/v4/patch8_lib.js';
import {loadProductContent} from '../../../../tests/helpers.js';
import {applyEvent,fold} from '../../../../src/state.js';
import {playerTurn} from '../../../../src/engine.js';
import {Dice} from '../../../../src/rng.js';
import {ENGINE_VERSION} from '../../../../src/util.js';
import {checkChance} from '../../../../src/checks.js';
import {validateActionSelection} from '../../../../src/action_input.js';
import {resolveCommands,recoveryEvents} from '../../../../src/v4/commands.js';
import {interceptors} from '../../../../src/v4/scene_handles.js';
import {chartedTrip} from '../../../../src/v4/atlas_access.js';
import {arrivalEvents,travelTimeEvents} from '../../../../src/v4/arrival.js';
import {validPopulationLevels} from '../../../../src/v4/domain.js';
import {regionalProfiles} from '../../../../src/v4/habitats.js';
import {designs} from '../../../../src/v4/regional_dungeons.js';
import {atlasPlaces} from '../../../../src/v4/geography.js';
import {populationsOf} from '../../../../src/v4/population.js';
import {worldView,familiesOf} from '../../../../src/v4/quests/index.js';
import {itemTraits,goodsWhy} from '../../../../src/v4/items.js';
import {tradeOpenNow} from '../../../../src/v4/settlement.js';
import {pulseBegin,pulseClaimPause,pulseClaimLeg,pulseFinish,searchSought} from '../../../../src/v4/pulse.js';
import {simulate} from '../../../sim/combat.mjs';

const c=await loadProductContent(), start=(await campaign(c,{seed:1})).state();
const results={engine:ENGINE_VERSION};
const archive=name=>JSON.parse(readFileSync(new URL('../../probes/gd1/welt/'+name,import.meta.url)));
const avg=a=>+(a.reduce((t,v)=>t+v,0)/a.length).toFixed(3);
const hist=values=>Object.fromEntries(Object.entries(Object.groupBy(values,String)).map(([k,v])=>[k,v.length]));
function seedAt(s,seed,minute,at) {
    s.rng.seed=s.meta.seed=seed;
    s.clock.minute=minute;
    s.scene.at=at;
    s.pulse={counts:{},recent:[]};
}
// P1, P5. Intentionally match the old fully-known terrain fixture for this comparison only.
{
    const s=structuredClone(start), previous=archive('probe_travel.json');
    for(const [id,a] of atlasPlaces) if(a.kind==='settlement'||a.type==='wild')
        s.places[id]={id,name:a.name,atlas:id,parent:a.realm,realm:a.realm,kind:a.kind,known:a.type==='wild'?'visited':'reported',tags:[]};
    const run=(seed,minute)=>{
        seedAt(s,seed,minute,'town.alderwatch');
        const go={to:'town.matwick',seq:1,mode:'travel'},cmd={type:'go',to:go.to,seq:1};
        const ctx={pulse:pulseBegin(s,c,[cmd],{c:true}),extra:[],auth:{gos:[go]},resolutions:[{seq:1,status:'ok'}]};
        const log=[], emit=e=>log.push(e);
        pulseClaimLeg(s,c,ctx,emit,cmd,go,[cmd]);
        pulseFinish(s,c,ctx,emit,[cmd]);
        const d=log.find(e=>e.t==='pulse.rolled')?.d;
        return {danger:d?.kind==='danger',passing:d?.passing,trace:d?.road?.checks.some(([,k])=>k==='trace'),thread:log.some(e=>e.t==='thread.set')};
    };
    const pairs=Array.from({length:200},(_,i)=>[run(i+1,540),run(i+1,1380)]);
    results.road={};
    for(const [column,time] of ['day','night'].entries()){
        const old=previous['alderwatch->matwick 175min '+time], n=k=>pairs.filter(p=>p[column][k]).length;
        assert.equal(n('danger'),old.dangerHalt*200);
        assert.equal(n('passing'),old.passingOnly*200);
        results.road[time]={n:pairs.length,danger:n('danger'),passing:n('passing'),traceOnTrip:n('trace'),newThreadAtAuthorization:n('thread')};
    }
    results.road.dangerDayNight=hist(pairs.map(([a,b])=>Number(a.danger)+'/'+Number(b.danger)));
}
// P4. Same clock and actor for short and long pauses. These are isolated exposures.
{
    const s=structuredClone(start), wild='vale-01c', area=atlasPlaces.get(wild);
    s.turn=10;
    for(const id of [area.up,wild]){
        const a=atlasPlaces.get(id);
        s.places[id]={id,name:a.name,atlas:id,parent:a.type==='wild'?a.up:a.realm,realm:a.realm,kind:a.kind,known:'visited',tags:[]};
    }
    const test=(label,name,minutes,watch)=>{
        const at='loc.'+label;
        s.places[at]={id:at,name,kind:'site',parent:wild,realm:area.realm,known:'visited',tags:[]};
        const events=[];
        for(let seed=1;seed<=400;seed++){
            seedAt(s,seed,1320,at);
            const cmd={type:'activity',kind:watch?'wait':'sleep',minutes,seq:1,watch};
            const ctx={pulse:pulseBegin(s,c,[cmd],{c:true}),extra:[],auth:{gos:[]},resolutions:[]};
            let d;
            const cut=pulseClaimPause(s,c,ctx,e=>{if(e.t==='pulse.rolled')d=e.d;},cmd,minutes,[cmd],new Dice(seed));
            events.push({open:d?.open,danger:d?.kind==='danger',seen:cut?.watch?.seen,cut:!!cut&&!cut.at_end});
        }
        return events;
    };
    const long=test('clearing','Fern clearing',480,false),short=test('clearing','Fern clearing',60,false);
    const roof=test('overhang','Rock overhang',480,false),guard=test('clearing','Fern clearing',480,true);
    assert.deepEqual(short,long);
    assert.deepEqual(guard.map(x=>x.danger),long.map(x=>x.danger));
    const n=(xs,k)=>xs.filter(x=>x[k]).length;
    assert.equal(n(long,'cut'),archive('probe_rest.json')['loc.clearing sleep 22:00 8h  safety=exposed'].cutShort*400);
    Object.assign(s.entities.pc.sheet,{hp:1,sta:0,mp:0});
    results.pause={n:long.length,open:n(long,'open'),cut60:n(short,'cut'),cut480:n(long,'cut'),cutSheltered480:n(roof,'cut'),
        danger:n(long,'danger'),seen:n(guard,'seen'),recovery60:recoveryEvents(s,c,60,'rest').text,
        recovery480:recoveryEvents(s,c,480,'sleep').text,travel60:travelTimeEvents(s,c,60).slice(1).map(e=>[e.d.resource,e.d.value])};
}
// P3, P6–P10. Distinguish regional templates from seedPlaces bookings and family candidates from published work.
{
    const atlas=[...atlasPlaces.values()], places=Object.values(start.places);
    const booked=places.flatMap(p=>populationsOf(start,p.id).filter(x=>!x.regional)
        .map(x=>({atlas:p.atlas,species:x.species,levels:x.levels,group:x.group})));
    const w=worldView(start,c,{branch:'loc.alderwatch',rank:'Novice'});
    const offers=id=>familiesOf(c).find(f=>f.id===id).offers(w);
    results.atlas={landmarks:hist(atlas.filter(r=>['R','H','F','site'].includes(r.type)).map(r=>r.type)),
        regional:hist(atlas.flatMap(r=>regionalProfiles(r.id)).map(p=>p.levels.join('-'))),
        bookedUpper:booked.filter(x=>x.levels[1]>=26),regionalFloors:hist(Object.values(designs).flatMap(d=>Object.values(d.floors).map(f=>f.rank))),
        dungeons:[...c.dungeons.values()].map(d=>[d.id,d.rank]),validD:validPopulationLevels(c,[30,33]),
        alderwatchSites:w.sites().length,recoveryCandidates:offers('recover').length};
    const rations={name:'Travel Rations',kind:'item',...itemTraits(c,{name:'Travel Rations'},0)};
    const names=['Travel Rations','Lamp Oil','Bedroll','Waterskin'];
    results.time={openGoods:[359,360,1139,1140].map(minute=>[minute,tradeOpenNow({clock:{minute}},'goods')]),
        windows:Object.fromEntries(['guard','rescue','interrupt','drive','capture'].map(id=>[id,offers(id)[0].parts.map(p=>p.window??null)])),
        items:names.map(name=>[name,itemTraits(c,{name},0)]),
        supply:[rations.fresh_until,rations.fresh_until+1].map(minute=>[minute,goodsWhy({clock:{minute}},c,rations,'provisions')])};
    const {difficulty_scores,creature_detection}=c.rules.checks;
    const scores=[creature_detection.value,difficulty_scores[c.rules.pulse.pause.watch.opposition],difficulty_scores.hard];
    results.odds={scores,d100:[30,45,90].map(level=>{
        const focus=Math.round(5+(level-1)*2.5);
        return {level,focus,focused:scores.map(score=>Math.floor(checkChance(focus,score).chance)),base:scores.map(score=>Math.floor(checkChance(5,score).chance))};
    })};
    // Search from a confirmed arrival. Isolate the location by booking a quiet arrival directly, not a full journey.
    const dest=chartedTrip(start,c,'Crownless Horns');
    assert.ok(dest);
    const s=fold(dest.events,structuredClone(start));
    const standing=fold(arrivalEvents(s,c,{to:dest.id}),s);
    const populations=populationsOf(standing,dest.id);
    assert.equal(Object.keys(standing.quests).length,0);
    const searches=[];
    for(const tracks of [false,true,null]){
        const x=structuredClone(standing);
        const choice=tracks===null?null:validateActionSelection({kind:'area.explore',id:'probe',at:dest.id,tracks},x,c);
        if(choice)assert.ok(choice.ok);
        const cmd=choice?.mapped.commands[0]??{seq:1,type:'activity',kind:'search',what:'something stronger',quote:'I search for something stronger'};
        const log=[];
        const ctx=resolveCommands(x,c,[cmd],e=>{applyEvent(x,e);log.push(e);},{c:true,text:cmd.quote,dice:Dice.from(x)});
        const check=log.find(e=>e.t==='check.recorded')?.d;
        assert.ok(check);
        searches.push({focus:cmd.what,status:ctx.resolutions[0].status,sought:searchSought(x,c,cmd.what),
            hunt:!!check.hunt,engineQuarry:!!check.quarry,found:check.found,roll:check.roll,events:log.map(e=>e.t)});
    }
    assert.ok(searches[2].hunt&&searches[2].sought.some(t=>t.strongest));
    results.search={dest:dest.id,populations:populations.map(p=>[p.species,p.levels]),searches};
}
// P2. The old sim is only used to verify two specific claims. Abort on any error or incomplete encounter.
{
    const old=archive('sim_out/metadata.json');
    results.startBand=old.scenarios.slice(0,2).map(scenario=>{
        const rows=Array.from({length:old.runs},(_,i)=>simulate(c,scenario,old.seed+i));
        assert.ok(rows.every(r=>r.complete&&!r.errors.length&&r.outcome==='pc'));
        return {id:scenario.id,n:rows.length,hpLossPercent:avg(rows.map(({combatants:{pc}})=>100*(1-pc.hp/pc.fixed.max_hp)))};
    });
}
// Archival diagnostic, not cross-version save support. Raw data stays on main.
if(process.argv[2]){
    const path=join(process.argv[2],'testrun_10b/user-20261218-221805-315/continuation-01/events.original.json.gz');
    const records=JSON.parse(gunzipSync(readFileSync(path)));
    const s=fold(records.filter(r=>r.i<=208).flatMap(r=>r.events));
    const target=s.scene.present.find(id=>s.entities[id].kind==='creature');
    const intent={kind:'move',dir:'closer',target};
    const foes=interceptors(s,intent);
    assert.equal(foes.length,5);
    const turn=playerTurn(s,c,'I walk closer.',{intent,c:true});
    const old=records.find(r=>r.i===209);
    assert.equal(turn.outcome.kind,'combat');
    results.m208={originalBuild:old.build,originalM209:old.events.map(e=>e.t),bands:hist(foes.map(id=>s.scene.positions[id].band)),
        awareness:hist(foes.map(id=>s.scene.awareness[id])),now:turn.events.map(e=>e.t),actions:hist(turn.outcome.records.map(r=>r.kind))};
}
console.log(JSON.stringify(results,null,2));
