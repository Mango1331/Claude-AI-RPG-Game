import {validateState} from '../../src/validate.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadProductContent} from '../helpers.js';
import {campaign} from './patch8_lib.js';
import {parseExtraction} from '../../src/v4/extract.js';
import {applyWorld} from '../../src/v4/world.js';
import {atlasPlaces,knownRisk,matchAddress} from '../../src/v4/geography.js';
import {regionalProfiles} from '../../src/v4/habitats.js';
import {localPops} from '../../src/v4/local_context.js';
import {populationsOf,populationsAround} from '../../src/v4/population.js';
import {kindOf} from '../../src/v4/pulse.js';
import {huntGroupSize} from '../../src/v4/quarry.js';
import {attackTargetHere} from '../../src/v4/scene_handles.js';
import {indexSheets,projectAtlas,terrainGuide} from '../../src/ui/stage/world/projection.js';
import {turnContext} from '../../src/engine.js';
import {applyEvent} from '../../src/state.js';
import {travelOptions,travelChoice,travelCommands} from '../../src/v4/travel_options.js';
import {playerTurnV4,replyTurnV4} from '../../src/v4/turn.js';
import {visitEvents} from '../../src/v4/known.js';

const c=await loadProductContent();
const ashbridge='SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const g=await campaign(c,{greeting:ashbridge});
const base=structuredClone(g.state());
base.last={outcome:{auth:{c:true},c:true}};
const read=k=>JSON.parse(readFileSync(new URL('../../src/ui/stage/world/plates/'+k+'.json',import.meta.url)));
const world=read('world'), blocks=world.filter(o=>o.realm).map(o=>read(o.id));
const stock=indexSheets(world,blocks), printed=new Map(blocks.flatMap(b=>b.items).map(o=>[o.id,o.n]));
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
test('World | plate identity, scope, supported families and approved windows',()=>{
    assert.equal(atlasPlaces.size,stock.all.length-1);
    let lands=0, wilds=0;
    for(const row of atlasPlaces.values()) {
        assertPlateIdentity(row,stock.db[row.id]);
        if(row.type!=='realm') {
            const parent=atlasPlaces.get(row.up);
            const scoped={places:{from:{atlas:parent.id,realm:parent.realm}}};
            assert.equal(matchAddress(scoped,{name:row.name,kind:row.kind},'from'),row,row.id);
        }
        if(row.type==='scene') lands++;
        else if(row.type==='wild') wilds++;
        else continue;
        const profiles=regionalProfiles(row.id);
        assert.ok(profiles.length>0);
        for (const p of profiles) {
            assert.ok(c.anchors.has(p.anchor));
            assert.ok(['F','E'].some(r=>c.monsters.outdoor[r].windows.some(w=>String(w)===String(p.levels))));
            assert.ok(p.sign && p.group[1]>=1);
        }
    }
    assert.deepEqual([lands,wilds],[98,392]);
    assert.ok(!matchAddress(base,{kind:'site',name:'Copper Kettle'},'realm.duskreach'));
});
test('World | real line contract, local places, fixed margins and no invented town, merchant or visit',()=>{
    const [s,inn]=report(base,'Copper Kettle');
    assert.equal(inn.atlas,'town.stadt_bild.at5');
    assert.equal(inn.known,'reported');
    assert.deepEqual(s.entities,base.entities);
    const [s2,other]=report(s,'Gilda’s pantry');
    assert.ok(!other.atlas);
    assert.equal(report(s2,'Copper Kettle')[1].id,inn.id);
    const [s3,t]=report(s2,'Tine','settlement');
    assert.equal(t.realm,'margin.north');
    assert.equal(s3.places[t.parent].name,'Rimewall Wilds');
    assert.ok(!Object.values(apply(s3,{type:'place',name:'New Realm Town',kind:'settlement',known:'told'}).state.places).some(p=>p.name==='New Realm Town'));
});
test('World | the district and its eponymous landmark have distinct identities',()=>{
    const [s,town]=report(base,'Open Palm','settlement');
    assert.equal(town.atlas,'town.palm');
    const [x,ward]=reportColdTable(s,town,'district','town.palm.0');
    const [y,site]=reportColdTable(x,ward,'site','town.palm.at1');
    const [z,again]=reportColdTable(y,town,'site','town.palm.at1');
    assert.notEqual(ward.id,site.id);
    assert.equal(again.id,site.id);
    assert.deepEqual([z.places[ward.id].parent,again.parent],[town.id,town.id]);
});
test('World | public estimates and confirmed reports stay distinct. Projecting another revision never pollutes the shared plates',()=>{
    const draw=s=>projectAtlas(s,c,stock).db['dusk-02d']?.guide;
    const [s,p]=report(base,'Wolf Steam','wilderness');
    assert.equal(p.atlas,'dusk-02d');
    assert.deepEqual(populationsAround(s,p.id),[]);
    assert.equal(knownRisk(p),null);
    const before=draw(s);
    assert.ok(before);
    for(const [how,danger,known] of [['map','severe',true],['written','severe',true],['rumor','severe',false],['map','low',false],['told','severe',false]]) {
        const [seen]=report(base,'Wolf Steam','wilderness',{how,danger});
        assert.match(draw(seen),/Danger very high · Recommended Lv/);
        assert.equal(!!knownRisk(seen.places[p.id]),known);
        assert.equal(draw(s),before);
    }
    for (const e of visitEvents(s,p.id)) applyEvent(s,e);
    assert.match(draw(s),/Danger very high/);
    assert.doesNotMatch(draw(s),/sentinel|wolf/i);
});
test('World | E2 paired draws and E3 groups ignore level, preserve a lone animal and a booked window',()=>{
    const [s,p]=report(base,'Wolf Steam','wilderness');
    s.scene.at=p.id;
    const wolf=populationsOf(s,p.id).find(x=>x.anchor==='wolf');
    const control=structuredClone(s), booked=structuredClone(s);
    delete control.places[p.id].atlas;
    booked.places[p.id].populations=[{species:wolf.species,anchor:'wolf',levels:[1,3]}];
    assert.deepEqual(populationsOf(booked,p.id).find(x=>x.anchor==='wolf').levels,[1,3]);
    const sizes=new Set();
    let extra=0;
    for(let i=0;i<2000;i++){
        const draw=x=>{x.turn=i;return kindOf(x,c,'travel','day',{},[]);};
        const a=draw(s);
        assert.equal(a,draw(control));
        extra+=Number(draw(booked)==='danger')-Number(a==='danger');
        const size=huntGroupSize(s,c,wolf,String(i));
        sizes.add(size);
        assert.equal(size,huntGroupSize({...s,pc:{level:80}},c,wolf,String(i)));
        assert.equal(huntGroupSize(s,c,{anchor:'bear'},String(i)),1);
    }
    assert.ok(extra>0 && sizes.has(9) && sizes.has(1));
});
test('World | named quarry and destination survive a crowded area, no unknown destination or extra context dump',()=>{
    const [s,p]=report(base,'Wolf Steam','wilderness');
    const [x,t]=report(s,'Scarp Steps','wilderness');
    x.scene.at=p.id;
    x.places[p.id].populations=Array.from({length:10},(_,i)=>({species:'mouse '+i,anchor:'rat',levels:[1,1]}));
    const input='I track the cleft wolf';
    assert.equal(localPops(x,[t.id],input)[0].species,'cleft wolf');
    const context=()=>turnContext(x,c,{input,lore:false,flexBudget:2400,outcome:{auth:{c:true,gos:[{to:t.id}]}},situations:[]}).text;
    assert.match(context(),/cleft wolf/);
    assert.match(context(),/scree adder/);
    x.places[t.id].known='unknown';
    assert.doesNotMatch(context(),/scree adder|crystal beetle/);
});
import {designs} from '../../src/v4/regional_dungeons.js';
import {establishEvents,cullPopulation,slotSay,syncEvents} from '../../src/v4/living.js';
import {dungeonText} from '../../src/v4/dungeon.js';
import {walk,delve,inject,hero,fightAll,living} from './patch8_lib.js';
import {foldChat} from '../../src/host.js';

test('World | every additional Dungeon is discoverable, lazy, classified privately and redraws only on reset',()=>{
    for (const id of Object.keys(designs)) {
        const [s,p]=report(base,atlasPlaces.get(id).name);
        assert.equal(p.atlas,id);
        assert.ok(!s.dungeons?.[p.id]);
        assert.equal(dungeonText(s,p.id),null);
        for (const e of establishEvents(s,c,p.id)) applyEvent(s,e);
        const x=s.dungeons[p.id], first=x.run.floors[1].slots[0];
        assert.equal(establishEvents(s,c,p.id).length,0);
        for (const f of Object.values(x.run.floors)) assert.equal(f.slots.filter(sl=>sl.role!=='minion').length,1);
        const members=Object.values(x.run.floors).flatMap(f=>f.slots.flatMap(sl=>sl.roster));
        for (const m of members) assert.ok(c.anchors.has(m.anchor));
        for (const kind of new Set(members.map(m=>m.anchor))) assert.equal(
            cullPopulation(s,c,p.id,sl=>sl.anchor===kind),members.filter(m=>m.anchor===kind).length);
        s.clock.minute=x.cycle_start+x.reset_min+1;
        syncEvents(s,c,e=>applyEvent(s,e));
        assert.equal(s.dungeons[p.id].cycle,2);
        assert.notDeepEqual(s.dungeons[p.id].run.floors[1].slots[0].roster,first.roster,id);
    }
});
async function reachScarpHold(greeting) {
    const game=await campaign(c,{greeting});
    const [,place]=report(base,'Scarp Hold');
    const root=place.id;
    inject(game,[{t:'place.created',d:{place}}]);
    hero(game);
    await walk(game,root,{text:'*I go to Scarp Hold*',prose:'A signal cord hangs over a stair.'});
    assert.equal(game.state().scene.at,root);
    return {game,root};
}

test('World | on the long trip from Alderwatch another company can take the first Scarp Hold encounter',async()=>{
    const {game,root}=await reachScarpHold();
    const first=living(game,root).run.floors[1].slots[0];
    assert.ok(first.taken?.party && first.taken.minute < game.state().clock.minute);
    await delve(game,'Outer relay',{root});
    const seen=living(game,root).run.floors[1].slots[0];
    assert.deepEqual(seen.taken,first.taken);
    assert.deepEqual(seen.entities,[]);
    assert.deepEqual(foldChat(structuredClone(game.chat)).state.dungeons[root].run.floors[1].slots[0],seen);
});

test('World | Scarp Hold through the host, mixed encounter, player targets, saved roles, clear',async()=>{
    // Approach from nearby Ashbridge while the mixed encounter is still available.
    const {game,root}=await reachScarpHold(ashbridge);
    const first=living(game,root).run.floors[1].slots[0];
    assert.equal(first.taken,null);
    assert.match(slotSay(first),/ranged/);
    await delve(game,'Outer relay',{root});
    const snapshot=structuredClone(game.chat);
    const state=game.state();
    const seen=living(game,root).run.floors[1].slots[0];
    assert.equal(seen.entities.length,3);
    const foes=seen.entities.map(id=>state.entities[id]);
    assert.deepEqual(foes.map(e=>e.species),first.roster.map(m=>m.species));
    assert.deepEqual(foes.map(e=>e.profile.attack.range),first.roster.map(m=>m.range||'ENGAGED'));
    assert.equal(new Set(foes.map(e=>e.id)).size,3);
    for(let i=0;i<8;i++){
        await fightAll(game);
        if(living(game,root).run.floors[1].cleared) break;
        await delve(game,'Signal gallery '+i,{root});
    }
    const floor=living(game,root).run.floors[1];
    assert.ok(floor.cleared);
    const group=floor.slots.flatMap(sl=>sl.entities.map(id=>game.state().entities[id]));
    assert.equal(group.filter(e=>e.slot.role==='boss').length,1);
    assert.equal(group.filter(e=>e.type!=='normal').length,1);
    assert.ok(group.every(e=>e.looted && e.status==='dead'));
    assert.equal(group.filter(e=>e.anchor==='goblin_shaman').at(-1).profile.attack.range,'MEDIUM');
    assert.deepEqual(foldChat(snapshot).state.dungeons[root].run.floors[1].slots[0],seen);
});

function assertPlateIdentity(row,pin) {
    assert.deepEqual([pin.id,pin.t,pin.up],[row.id,row.type,row.up],row.id);
    if(row.type!=='ward') return assert.equal(pin.n,row.name,row.id);
    // Atlas IV keeps the printed name as an alias even when the map shows only the function.
    const alias=printed.get(row.id);
    assert.ok(alias,row.id);
    assert.deepEqual([pin.alias,row.alias],[alias,alias],row.id);
    assert.equal(pin.n,row.district,row.id);
    assert.equal(row.name,row.functions.join(' & ')+' District · '+alias,row.id);
    const town=atlasPlaces.get(row.up);
    const scoped={places:{from:{atlas:town.id,realm:town.realm}}};
    assert.equal(matchAddress(scoped,{name:alias,kind:'district'},'from'),row,row.id);
}

function reportColdTable(s,parent,kind,atlas) {
    const {state,events,rejected}=apply(s,{type:'place',name:'Cold Table',kind,parent:parent.id,known:'told',how:'map'});
    assert.deepEqual(rejected,[]);
    const hits=Object.values(state.places).filter(p=>p.atlas===atlas);
    assert.equal(hits.length,1,atlas);
    const [place]=hits;
    assert.deepEqual(events.filter(e=>e.t==='place.updated' && e.d.report).map(e=>e.d.id),[place.id]);
    // The plate nests the landmark under the ward. Both reports belong to the same settlement in the place book.
    const pin=stock.db[atlas];
    if(kind==='district') {
        assert.deepEqual([pin.up,pin.n,pin.alias],['town.palm','Market District','Cold Table']);
        assert.equal(place.name,'Market District · Cold Table');
    } else {
        assert.deepEqual([pin.up,pin.n],['town.palm.0','Cold Table']);
        assert.equal(place.name,'Cold Table');
    }
    assert.equal(place.kind,kind);
    return [state,place];
}

test('U40 | only living sightings produce actors, independent of names, hostility and language',()=>{
    const line={type:'creature',ref:'sighting',species:'red deer',anchor:'deer',threat:false,here:true};
    const actors=s=>Object.keys(s.entities).filter(id=>!base.entities[id] && s.entities[id].kind==='creature');
    for(const life of ['remains','unknown']){
        const {state,events}=apply(base,{...line,life,count:3});
        assert.deepEqual(actors(state),[]);
        assert.ok(!events.some(e=>['xp.changed','item.changed','quest.status','encounter.started'].includes(e.t)));
    }
    for(const life of [undefined,null,'maybe']){
        const response=parseExtraction(JSON.stringify({...line,life}),c.deltaVocab);
        assert.equal(response.value?.deltas?.length||0,0);
    }
    const living=apply(base,{...line,life:'alive'}).state;
    const [id]=actors(living);
    assert.equal(living.entities[id].threat,false);
    assert.ok(attackTargetHere(living,id));
    const far=apply(base,{...line,life:'alive',here:false}).state;
    assert.ok(!actors(far).some(id=>attackTargetHere(far,id)));
});

test('U40 | every public terrain guide is only a risk and normal level bands',()=>{
    for(const row of atlasPlaces.values()){
        const hint=terrainGuide(row.id);
        if(['scene','wild'].includes(row.type))
            assert.match(hint,/^Danger (low|elevated|high|very high) · Recommended Lv [0-9– /]+ \(estimate\)$/,row.id);
        else assert.equal(hint,'');
    }
});

test('First border crossing uses a public regional approach and books only that region',()=>{
    const s=structuredClone(base), realm='realm.valedorn_crown';
    for(const p of Object.values(s.places))if(p.realm===realm)p.known='unknown';
    const before=structuredClone(s);
    const option=travelOptions(s,c).options.find(o=>o.label==='Valedorn Crown');
    assert.ok(option?.minutes>60);
    assert.deepEqual(travelChoice(s,c,option).to,option.to);
    assert.deepEqual(s,before);
    for(const commands of [travelCommands(option),[{type:'go',seq:1,to:{new:option.label},quote:'Cross the bridge'}]]){
        const t=playerTurnV4(s,c,'Cross the bridge',{commands,c:true,skipPulse:true});
        assert.equal(t.state.places[realm].known,'unknown');
        const r=replyTurnV4(t.state,c,{deltas:[]}).state;
        assert.equal(r.scene.location,realm);
        assert.equal(r.places[r.scene.at].kind,'region');
        assert.equal(r.clock.minute-s.clock.minute,option.minutes);
        assert.equal(r.places['loc.crownheart'].known,'unknown');
    }
});
test('Unplaced written directions are leads until the site is located',()=>{
    const row={type:'place',name:'Banner Tor',kind:'site',how:'written',known:'told',where:'above a distant ford'};
    const {state:s}=apply(base,row);
    assert.ok(!Object.values(s.places).some(p=>p.name===row.name));
    assert.ok(Object.values(s.threads).some(t=>t.text.includes('Banner Tor') && t.text.includes(row.where)));
    const turn=playerTurnV4(s,c,'Travel there',{c:true,commands:[{seq:1,type:'go',to:{new:row.name}}]});
    assert.deepEqual(turn.events,[]);
    assert.match(turn.command.panels[0],/only a lead/);
    const next=apply(s,{...row,parent:'loc.ashbridge'}).state;
    assert.ok(Object.values(next.places).some(p=>p.name===row.name && p.known==='reported'));
});

test('U41 | renaming a defeated member and marking it peaceful does not recreate a target',async()=>{
    const {game,root}=await reachScarpHold(ashbridge);
    await delve(game,'Outer relay',{root});
    await fightAll(game);
    const s=structuredClone(game.state());
    const slot=s.dungeons[root].run.floors[1].slots[0];
    const fallen=slot.entities.map(id=>s.entities[id]).find(e=>e.status==='dead');
    assert.ok(fallen);
    s.last={rejected:[],outcome:{auth:{c:true},c:true}};
    const line={type:'creature',life:'alive',here:true,ref:'stray',species:fallen.species,
        anchor:slot.roster.find(m=>m.species===fallen.species).anchor,count:1,threat:false};
    const denied=apply(s,line);
    assert.ok(denied.events.some(e=>e.t==='delta.rejected' && e.d.rule==='dungeon_foe'));
    assert.equal(denied.state.entities[fallen.id].status,'dead');
    assert.deepEqual(Object.keys(denied.state.entities),Object.keys(s.entities));
    const ok=apply(s,{...line,species:'bat',anchor:'bird'});
    assert.ok(ok.events.some(e=>e.t==='entity.created' && e.d.entity.species==='bat'));
});

test('U42 · only a reported company reacts, never species alone',async()=>{
    const {groupJoiners}=await import('../../src/v4/group_combat.js');
    const line={type:'creature',ref:'scout',life:'alive',species:'grain imp',anchor:'goblin',threat:false,here:true};
    for (const [extra,linked] of [[{},false],[{together:'scout'},true],[{ref:'scout_others'},true],[{ref:'scout_others',more:true},false]]) {
        const {state:s,rejected}=apply(base,line,{...line,ref:'strangers',count:2,...extra});
        assert.deepEqual(rejected,[]);
        const [lead,a,b]=s.scene.present.filter(id=>s.entities[id].kind==='creature');
        assert.ok(b);
        const react=()=>groupJoiners(s,c,[lead],{c:true,pcAttacks:true});
        assert.deepEqual(groupJoiners(s,c,[lead],{c:true}).now,[]);
        assert.deepEqual(react().now,linked?[a,b]:[]);
        s.scene.positions={[lead]:{cluster:'west'},[a]:{cluster:'east'},[b]:{cover:'full'}};
        assert.deepEqual(react().now,[]);
        s.scene.positions={};s.scene.concealed=['pc'];s.scene.awareness={[a]:'unaware'};
        assert.deepEqual(react().later,linked?[a]:[]);
    }
});

test('U42 live · missing relation still resolves a named public region like reach',()=>{
    const quote='I take the road toward Wheelgrass.';
    const run=relation=>playerTurnV4(base,c,quote,{c:true,msg:5,commands:[{seq:1,type:'go',to:{new:'Wheelgrass'},relation,quote}]});
    const r=run(null);
    assert.equal(r.outcome.auth.pulse.exposure,'travel');
    assert.equal(r.state.places[r.outcome.auth.gos[0].to].kind,'wilderness');
    assert.deepEqual(r.outcome.auth.gos,run('reach').outcome.auth.gos);
    assert.deepEqual(validateState(r.state,c),[]);
});

test('U42 live · a new companion can reference a local singleton from the previous reply',()=>{
    const first={type:'creature',ref:'worker',life:'alive',species:'grain imp',anchor:'goblin',threat:false,here:true};
    const s=apply(base,first).state;
    const id=s.scene.present.find(x=>s.entities[x].kind==='creature');
    const next={...first,ref:'elder',together:id,anchor:'imp'};
    const r=apply(s,next);
    const actors=r.state.scene.present.map(x=>r.state.entities[x]).filter(x=>x.kind==='creature');
    assert.equal(actors.length,2);
    assert.ok(actors.every(e=>e.group && e.group===actors[0].group && e.anchor==='goblin'));
    assert.deepEqual(validateState(r.state,c),[]);
    for (const patch of [{species:'a different beast'},{together:'absent'},{together:null}])
        assert.ok(parseExtraction(JSON.stringify({...next,...patch}),c.deltaVocab,{}, {},{state:s}).rejected.length);
});
