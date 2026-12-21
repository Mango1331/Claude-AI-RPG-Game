// Offline integration diagnostics, not playthroughs. Run from avereth-engine in
// the experiment branch. No service access or local changes. Node >= 20.
// node /path/to/contacts.mjs > contacts.jsonl 2>contacts-summary.json
// Every case restarts from the same seed. Bypass the journey once (fixture)
// then use the action validator, turn, reply, group combat and state validator.
// Re-run each observed contact through a synthetic matching extractor report
// (present, or offscreen at the freshly scouted camp). Keep combat separate
// from this destructive echo probe, so one failure cannot hide another.
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const moduleAt=file=>import(pathToFileURL(resolve(process.env.ENGINE||process.cwd(),file)));
const {campaign}=await moduleAt('tests/v4/patch8_lib.js');
const {loadProductContent}=await moduleAt('tests/helpers.js');
const {applyEvent}=await moduleAt('src/state.js');
const {arrivalEvents}=await moduleAt('src/v4/arrival.js');
const {chartedTrip}=await moduleAt('src/v4/atlas_access.js');
const {playerTurnV4,replyTurnV4}=await moduleAt('src/v4/turn.js');
const {campGuards}=await moduleAt('src/v4/wild_arrival.js');
const {wildCampId}=await moduleAt('src/v4/wild_encounters.js');
const {wildChoices}=await moduleAt('src/v4/wild_search.js');
const {rangeAt,rangePreview}=await moduleAt('src/v4/ranges.js');
const {validateState}=await moduleAt('src/validate.js');
const {validateActionSelection}=await moduleAt('src/action_input.js');
const {atlasPlaces}=await moduleAt('src/v4/geography.js');
const {playerTurn}=await moduleAt('src/engine.js');
const c=await loadProductContent(), seen=new Set(), seed=31;
const stats={seed,areas:0,unavailable:[],modes:{},failures:0};

function probe(r,actors,site=null,forcePresent=false) {
    const s=r.state, present=forcePresent||!site;
    const deltas=[];
    for(const a of actors) {
        const seq=deltas.length+1, ref='sighted'+seq;
        if(a.kind==='creature') {
            const grouped=deltas.find(d=>d.species===a.species);
            if(grouped){grouped.count++;continue;}
            deltas.push({seq,ref,type:'creature.new',life:'alive',species:a.species,anchor:a.anchor,
                desc:[a.species],count:1,present,band:'MEDIUM',cluster:null,stronger:null,
                threat:a.threat!==false,more:false,population:'independent',life_stage:'adult',
                ...(site&&!forcePresent?{scene:site}:{})});
        } else {
            deltas.push({seq,ref,type:'person',name:a.name,role:a.role,desc:[a.role],
                here:present,relevant:true,threat:a.source.why!=='skirmish',away:site&&!forcePresent?{where:site}:null,band:'MEDIUM'});
        }
    }
    const prose=(site?'In the distance, at '+s.places[site].name+': ':'Here: ')+
        actors.map(a=>[a.name,a.species||a.role].filter(Boolean).join(' ')).join(', ')+'.';
    const reply=replyTurnV4(s,c,{expected:{},deltas},{prose});
    const created=Object.keys(reply.state.entities).filter(id=>!s.entities[id]);
    const leaked=site?reply.state.scene.present.filter(id=>!s.scene.present.includes(id)):[];
    const issues=validateState(reply.state,c);
    if(site&&campGuards(reply.state,reply.state.places[site]).length!==actors.length)
        issues.push("original camp roster changed");
    return {rows:deltas.length,created,leaked,...(issues.length?{issues}:{})};
}

function exercise(s,profile,choice,item) {
    const {mode}=item;
    const action=validateActionSelection({id:'s',kind:'wild.search',at:s.scene.at,...choice},s,c);
    assert.ok(action.ok,action.reason||'unavailable search');
    function act(text,commands,site) {
        const r=playerTurnV4(s,c,text,{c:true,msg:s.turn+20,commands});
        const resp=replyTurnV4(r.state,c,{expected:{},deltas:[]},{prose:'There is movement ahead.'});
        s=resp.state;
        assert.deepEqual(validateState(s,c),[]);
        const actors=Object.values(s.entities).filter(a=>a.source?.kind==='engine'&&
            (site?a.source.site===site:s.scene.present.includes(a.id)));
        assert.ok(actors.length,'no assigned roster');
        item[site?'scout':'echo']=probe(r,actors,site);
        if(site)item.sight=probe(r,actors,site,true);
    }
    const to=mode==='camp'?wildCampId(profile):null;
    act(choice.label,action.mapped.commands,to);
    if(to){
        const command='I head for '+s.places[to].name;
        act(command,[{seq:1,type:'go',to,quote:command}]);
        assert.equal(s.scene.at,to);
    }
    const ids=s.scene.present.filter(id=>id!=='pc' && s.entities[id].source?.why!=='skirmish');
    item.foes=ids.length;
    item.elite=ids.filter(id=>s.entities[id].type==='elite').length;
    assert.ok(ids.length,'empty fight');
    if(mode==='pack')assert.ok(ids.length>1,'pack track led to a singleton');
    const shot={id:'s',kind:'attack',skill:'mage.flame_lance',target:ids.at(-1)};
    const request=validateActionSelection(shot,s,c);
    assert.ok(request.ok,request.reason||'not attackable');
    const r=playerTurn(s,c,shot.kind,{msg:s.turn+20,c:true,intent:request.mapped.intent});
    const enc=r.events.find(e=>e.t==='encounter.started')?.d?.encounter;
    assert.ok(enc,'combat missing');
    const targets=ids.filter(id=>id===shot.target||s.entities[id].threat!==false);
    item.expectedHostiles=targets.length;
    assert.ok(targets.every(id=>enc.combatants[id]?.side==='hostile'),'partial group');
    item.allies=Object.values(enc.combatants).filter(f=>f.side==='ally').length;
    assert.equal(item.allies,mode==='voices'?1:0);
    item.helperOnly=r.state.encounter?.helperOnly?.length||0;
    assert.deepEqual(validateState(r.state,c),[]);
    item.valid=true;
}

for(const id of c.start.start_locations) {
    const city=c.locations.get(id);
    if(seen.has(city.realm))continue;
    seen.add(city.realm);
    const realm=city.realm;
    const greeting='SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside '+city.name+', '+realm+'`';
    const base=(await campaign(c,{seed,greeting})).state();
    for(const row of atlasPlaces.values()){
        const preview=rangePreview(row.id);
        if(!preview || row.realm!==city.realm)continue;
        if(process.env.ONLY&&!row.name.match(process.env.ONLY))continue;
        const s=structuredClone(base);
        const trip=chartedTrip(s,c,row.name);
        const old=Object.values(s.places).find(p=>p.atlas===row.id);
        const at=trip?.id||old?.id;
        if(!at){stats.unavailable.push(row.name);continue;}
        const fold=events=>events.forEach(e=>applyEvent(s,e));
        if(trip)fold(trip.events);
        fold(arrivalEvents(s,c,{to:at}));
        const profile=rangeAt(s,c);
        if(!profile){stats.unavailable.push(row.name);continue;}
        stats.areas++;
        for(const {key,label} of wildChoices(s,c)){
            const mode=key.split('.')[0];
            if(mode==='ruin')continue;
            const item={realm,area:row.name,mode,label};
            const t=stats.modes[mode]??={cases:0,valid:0,foes:0,elite:0,helperOnly:0,
                echoCreates:0,echoLeaks:0,scoutCreates:0,scoutLeaks:0,sightCreates:0,sightLeaks:0,echoInvalid:0};
            t.cases++;
            try{ exercise(structuredClone(s),profile,{key,label},item); }
            catch(err){item.error=err.message;stats.failures++;}
            if(item.valid)t.valid++;
            for(const k of ['foes','elite','helperOnly'])t[k]+=item[k]||0;
            for(const k of ['echo','scout','sight'])if(item[k]){
                if(item[k].created.length)t[k+'Creates']++;
                if(item[k].leaked.length)t[k+'Leaks']++;
                if(item[k].issues?.length)t.echoInvalid++;
            }
            console.log(JSON.stringify(item));
        }
    }
}
console.error(JSON.stringify(stats,null,2));
if(stats.failures||Object.values(stats.modes).some(t=>
    t.echoCreates||t.echoLeaks||t.scoutCreates||t.scoutLeaks||t.sightCreates||t.sightLeaks||t.echoInvalid))process.exitCode=1;
