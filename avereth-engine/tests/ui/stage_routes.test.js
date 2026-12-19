import test from 'node:test';
import assert from 'node:assert/strict';
import {itineraries} from '../../src/ui/stage/world/itinerary.js';
import {printedRoad,travelCamera} from '../../src/ui/stage/world/navigator.js';
import {projectAtlas,indexSheets} from '../../src/ui/stage/world/projection.js';
import {readFileSync} from 'node:fs';
import {loadProductContent} from '../helpers.js';
import {campaign,say,inject,outcomeOf} from '../v4/patch8_lib.js';
import {foldChat} from '../../src/host.js';
import {tradePartners,counterOffers} from '../../src/trade_input.js';
import {tradeOf} from '../../src/v4/counter.js';
import {atlasPlaces,fixedAddress,genericAddress,matchAddress} from '../../src/v4/geography.js';
import {cityDirectory} from '../../src/v4/city_directory.js';
import {applyEvent} from '../../src/state.js';
import {arrivalFloor,arrivalEvents} from '../../src/v4/arrival.js';
import {travelOptions} from '../../src/v4/travel_options.js';
import {travelPlan,geometry,baseMinutes,ways,routePlanner} from '../../src/v4/routes.js';

const c=await loadProductContent(),to='loc.crownheart',from='loc.alderwatch.verge';
async function sample(){
    const g=await campaign(c,{seed:2});
    inject(g,[{t:'place.updated',d:{id:to,set:{known:'reported'}}}]);
    return g;
}
function address(id){
    const row=atlasPlaces.get(id);
    return {t:'place.created',d:{place:{id,name:row.name,atlas:id,kind:row.kind,parent:row.realm,realm:row.realm,tags:[],known:'reported'}}};
}
const sheet=id=>JSON.parse(readFileSync(new URL('../../src/ui/stage/world/plates/'+id+'.json',import.meta.url)));
const world=sheet('world'),index=indexSheets(world,world.filter(o=>o.realm).map(o=>sheet(o.id)));
const ride=(s,to)=>printedRoad(index,projectAtlas(s,c,index),{from:s.scene.at,to,route:travelPlan(s,c,s.scene.at,to)});
const option=(s,id)=>travelOptions(s,c).options.find(o=>o.to===id);
test('Atlas II · known road bends, hidden junction, reverse pricing, crossing and terrain without a fake line',async()=>{
    const s=(await sample()).state();
    for(const id of ['town.raft-end','town.matwick','town.pippin','town.roofmarket','vale-09a','vale-01b'])applyEvent(s,address(id));
    const doors=cityDirectory(s,'town.matwick').filter(e=>e.t==='place.created').map(e=>e.d.place.name);
    for(const n of ['Reed Walk','The Silver Gill','Green Creel','Soft Step','Seven Oars'])assert.ok(doors.includes(n));
    assert.ok(!doors.includes('Reed Loft'));
    const prices=new Map();
    for(const id of ['town.matwick','town.pippin','vale-09a','vale-01b','loc.glassmere']){
        s.places[id].known='reported';
        const plan=travelPlan(s,c,from,id);
        prices.set(id,plan);
        assert.equal(option(s,id).minutes,plan.minutes);
        assert.equal(arrivalFloor(s,c,from,id),plan.minutes);
        assert.equal(travelPlan(s,c,id,from).minutes,plan.minutes);
    }
    const multi=prices.get('town.matwick');
    assert.deepEqual(multi.legs.map(l=>l.minutes),[60,55,60]);
    assert.equal(multi.total,175);
    assert.deepEqual(geometry(multi.legs[2])[1],[975,696]);
    assert.equal(prices.get('town.pippin').total,35);
    const across=prices.get('loc.glassmere');
    assert.equal(new Set(across.legs.map(l=>l.land)).size,2);
    for(const [i,l] of across.legs.entries())if(i)assert.deepEqual(geometry(across.legs[i-1]).at(-1),geometry(l)[0]);
    assert.equal(prices.get('vale-01b').legs[0].kind,'wild');
    assert.ok(prices.get('vale-01b').minutes>prices.get('vale-09a').minutes);
    s.places['town.raft-end'].known='unknown';
    assert.equal(travelPlan(s,c,from,'town.raft-end'),null);
    const hidden=travelPlan(s,c,from,'town.matwick');
    assert.equal(geometry(hidden.legs[0]),null);
    assert.ok(hidden.minutes>multi.minutes);
    assert.equal(travelPlan(s,c,from,'town.matwick',{mode:'coach'}),null);
    assert.doesNotMatch(JSON.stringify(hidden),/raft|Kronstraße/i);
    assert.equal(across.total,215);
    assert.equal(ride(s,'loc.glassmere').land.id,'world');
    assert.equal(ride(s,'town.matwick'),null);
});
test('City, wilderness, unknown address and dungeon use separate scales',async()=>{
    const s=(await sample()).state();
    for(const e of cityDirectory(s,'loc.alderwatch'))applyEvent(s,e);
    const hall='loc.alderwatch.guild_hall',inn='loc.town.alderwatch.at12';
    const local=travelPlan(s,c,hall,inn);
    assert.equal(local.minutes,5);
    assert.equal(local.legs[0].kind,'town');
    assert.deepEqual(travelPlan(s,c,hall,to).legs.map(l=>l.kind),['town','road']);
    const dungeon='loc.old_crown_catacombs';
    s.places[dungeon].known='reported';
    assert.equal(travelPlan(s,c,from,dungeon).legs[0].name,'Kapellenritt');
    assert.equal(arrivalFloor(s,c,from,dungeon),10);
    assert.equal(option(s,dungeon).minutes,10);
    assert.ok(option(s,dungeon).tags.includes('10 Min.'));
    assert.doesNotMatch(option(s,dungeon).sub,/Min\./);
    const room='test-room';
    s.places[room]={id:room,kind:'interior',parent:dungeon,known:'visited'};
    assert.equal(travelPlan(s,c,dungeon,room).legs[0].kind,'dungeon');
    assert.equal(arrivalFloor(s,c,dungeon,room),baseMinutes(s,c,dungeon,room));
    s.places.any={id:'any',kind:'site',name:'A yard',parent:'loc.alderwatch'};
    assert.equal(travelPlan(s,c,hall,'any').minutes,15);
});
for(const pulse of [true,false])test('Interrupted free-text GO, reload and continue once · '+(pulse?'PULSE':'reported minutes'),async()=>{
    const g=await sample(),start=g.state().clock.minute;
    const dest='town.matwick';
    inject(g,[address('town.raft-end'),address(dest)]);
    const total=option(g.state(),dest).minutes;
    assert.equal(total,175);
    c.rules.pulse.force={open:pulse,kind:'danger'};
    await say(g,'I walk to Matwick.',{type:'go',to:dest});
    assert.equal(outcomeOf(g).auth.go?.halt==='road',pulse);
    const first=await g.reply('A collapsed footbridge halts you short of Matwick.',{
        expected:{1:{arrived:false,at:null,with:null}},deltas:[{type:'time',during:'travel',minutes:pulse?999:17,seq:1}]});
    assert.equal(first.record.extraction.status,'applied');
    const paid=pulse?87:17;
    g.chat=JSON.parse(JSON.stringify(g.chat));
    const s=foldChat(g.chat).state;
    assert.equal(s.clock.minute-start,paid);
    assert.equal(s.scene.passage.paid,paid);
    assert.equal(option(s,dest).minutes,total-paid);
    assert.equal(option(s,'town.raft-end').minutes,115-paid);
    assert.equal(option(s,dest).group,'underway');
    assert.equal(travelPlan(s,c,s.scene.at,dest).legs.length,3);
    const path=ride(s,dest);
    assert.deepEqual(path.points,[[890,596],[957,630],[1012,669],[975,696],[984,721]]);
    const resume=travelCamera(path.points,path.start),held=travelCamera(path.points,path.start,true);
    assert.ok(path.start>0 && path.start<1);
    assert.deepEqual(held(0),held(90));
    assert.equal(held(0).t,resume(0).t);
    assert.ok(resume(10).t>path.start && resume(1000).t<1);
    assert.equal(held(0).i,pulse?2:1);
    const detour=structuredClone(s);
    applyEvent(detour,{t:'scene.moved',d:{at:to,reset_present:true}});
    assert.equal(detour.scene.passage,undefined);
    c.rules.pulse.force={open:false};
    await say(g,'I continue on my way to Matwick.',{type:'journey.continue'});
    assert.equal(outcomeOf(g).auth.go.to,dest);
    const end=await g.reply('You enter Matwick.',{
        expected:{1:{arrived:true,at:dest,with:null}},deltas:[{type:'time',during:'travel',minutes:total,seq:1}]});
    assert.equal(end.record.extraction.status,'applied');
    assert.equal(g.state().scene.at,dest);
    assert.equal(g.state().scene.passage,undefined);
    assert.equal(g.state().clock.minute-start,total);
    c.rules.pulse.force=null;
});

test('Atlas III · reverse from a saved bend, turn again, book only the remaining arc',async()=>{
    const g=await sample(),start=g.state().clock.minute;
    const dest='town.matwick',home='loc.alderwatch';
    inject(g,[address('town.raft-end'),address(dest)]);
    try{
        c.rules.pulse.force={open:true,kind:'danger'};
        const halt=async id=>{
            await say(g,'I head for '+id,{type:'go',to:id});
            assert.equal(outcomeOf(g).auth.go.halt,'road');
            await g.reply('The road is cut.',{expected:{1:{arrived:false,at:null,with:null}},deltas:[]});
            g.chat=JSON.parse(JSON.stringify(g.chat));
            return foldChat(g.chat).state;
        };
        let s=await halt(dest);
        assert.equal(option(s,home).minutes,87);
        const preview=itineraries(s,c);
        assert.equal(preview(home).heading,'From stop');
        assert.equal(preview(to).rows[0].minutes,27);
        assert.equal(preview(dest).paid,87);
        assert.equal(preview(dest).rows[0].minutes,88);
        assert.equal(option(s,to).minutes,27);
        assert.equal(option(s,'town.raft-end').minutes,28);
        const reverse=ride(s,home);
        assert.deepEqual(reverse.points.slice(1),[[957,630],[890,596]]);
        assert.ok(Math.abs(reverse.points[0][0]-(957+27))<1e-6);
        delete s.scene.passage.steps; // prior save format
        assert.equal(option(s,to).minutes,27);
        s=await halt(home);
        assert.equal(s.clock.minute-start,130);
        assert.equal(option(s,home).minutes,44);
        assert.equal(option(s,to).minutes,16);
        assert.equal(option(s,dest).minutes,131);
        c.rules.pulse.force={open:false};
        await say(g,'I return to Alderwatch.',{type:'go',to:home});
        await g.reply('You enter Alderwatch.',{expected:{1:{arrived:true,at:home,with:null}},deltas:[]});
        assert.equal(g.state().scene.at,home);
        assert.equal(g.state().clock.minute-start,174);
        assert.equal(g.state().scene.passage,undefined);
    }finally{c.rules.pulse.force=null;}
});

test('Atlas III · interrupted gate approach and continuation do not enter a room',async()=>{
    const g=await sample(),id='loc.old_crown_catacombs',start=g.state().clock.minute;
    inject(g,[{t:'place.updated',d:{id,set:{known:'reported'}}}]);
    try{
        for(const arrived of [false,true]){
            c.rules.pulse.force={open:!arrived,kind:'danger'};
            await say(g,arrived?'Continue to the gate.':'I walk to the gate of Old Crown Catacombs.',{type:'go',to:id,relation:'approach'});
            await g.reply(arrived?'You reach the gate.':'The road is cut.',{
                expected:{1:{arrived,at:arrived?id:null,with:null}},deltas:[]});
            assert.equal(g.state().clock.minute-start,arrived?10:5);
            if(!arrived)assert.equal(option(g.state(),id).minutes,5);
        }
        assert.equal(g.state().scene.at,id);
        assert.equal(g.state().scene.passage,undefined);
    }finally{c.rules.pulse.force=null;}
});
test('Atlas III · alternative paths and vehicles use only legal links',async()=>{
    const s=(await sample()).state();
    for(const [id,row] of atlasPlaces)if(row.kind==='settlement')applyEvent(s,address(id));
    const leg=(mode,prefer)=>travelPlan(s,c,from,'town.chalkhill',{mode,prefer});
    const foot=leg('foot'),quiet=leg('foot','sheltered'),coach=leg('coach');
    assert.ok(quiet.minutes>foot.minutes);
    const preview=itineraries(s,c)('town.chalkhill');
    assert.equal(preview.comparison.minutes,quiet.minutes);
    assert.equal(preview.rows.reduce((n,r)=>n+r.minutes,0),foot.total);
    assert.ok(foot.legs.some(l=>l.type==='trail'));
    assert.ok(!quiet.legs.some(l=>l.type==='trail'));
    assert.ok(coach.legs.every(l=>ways[l.type].coach));
    assert.ok(leg('horse').minutes<foot.minutes);
    assert.equal(ways.pass.coach,undefined);
    const plan=routePlanner(s,c,{mode:'coach'});
    for(const [id,row] of atlasPlaces)if(row.kind==='settlement' && id!=='town.alderwatch'){
        const journey=plan(from,id);
        if(journey)assert.ok(journey.legs.every(l=>ways[l.type]?.coach));
    }
});

test('Atlas III · estimated way back preserves paid minutes, including a second reversal and reload',async()=>{
    const g=await sample(),start=g.state().clock.minute;
    const dest='town.matwick',home='loc.alderwatch';
    inject(g,[address(dest)]);
    assert.equal(option(g.state(),dest).minutes,300);
    try{
        const halt=async(id,minutes)=>{
            c.rules.pulse.force={open:false};
            await say(g,'I set out for '+id+'.',{type:'go',to:id});
            await g.reply('A collapsed footbridge halts you.',{
                expected:{1:{arrived:false,at:null,with:null}},deltas:[{type:'time',during:'travel',minutes,seq:1}]});
            g.chat=JSON.parse(JSON.stringify(g.chat));
            return foldChat(g.chat).state;
        };
        let s=await halt(dest,93);
        assert.equal(option(s,home).minutes,93);
        assert.equal(travelPlan(s,c,s.scene.at,from).minutes,93);
        assert.equal(option(s,dest).minutes,207);
        assert.equal(ride(s,home),null);
        s=await halt(home,22);
        assert.equal(option(s,home).minutes,71);
        assert.equal(option(s,dest).minutes,229);
        assert.equal(ride(s,dest),null);
        await say(g,'I head to Matwick after all.',{type:'go',to:dest});
        await g.reply('You enter Matwick.',{expected:{1:{arrived:true,at:dest,with:null}},deltas:[]});
        assert.equal(g.state().clock.minute-start,344);
        assert.equal(g.state().scene.at,dest);
    }finally{c.rules.pulse.force=null;}
});
for(const pulse of [true,false])test('Atlas III · crossing the pass assigns only the realm of the stop · '+(pulse?'PULSE':'report'),async()=>{
    const g=await sample(),dest='loc.glassmere',land='realm.caelreth';
    const report=id=>({t:'place.updated',d:{id,set:{known:'reported'}}});
    inject(g,[address('town.pippin'),address('town.roofmarket'),report(land),
        ...Object.values(g.state().places).filter(p=>p.realm===land && p.kind==='settlement').map(p=>report(p.id))]);
    assert.ok(!projectAtlas(g.state(),c,index).visited.has('cael'));
    try{
        if(!pulse)c.rules.pulse.force={open:false};
        await say(g,'I walk to Glassmere.',{type:'go',to:dest});
        if(pulse)assert.equal(outcomeOf(g).auth.pulse.road.site.after,172);
        await g.reply('The road is blocked.',{expected:{1:{arrived:false,at:null,with:null}},
            deltas:[{type:'time',during:'travel',minutes:172,seq:1}]});
        const s=foldChat(JSON.parse(JSON.stringify(g.chat))).state;
        assert.equal(s.scene.at,land);
        assert.equal(s.scene.location,land);
        assert.equal(s.scene.passage.paid,172);
        assert.equal(option(s,dest).minutes,43);
        assert.equal(option(s,'loc.alderwatch').minutes,172);
        for(const id of [land,'town.roofmarket',dest])assert.equal(s.places[id].known,'reported');
        const m=projectAtlas(s,c,index);
        assert.ok(!m.visited.has('cael'));
        assert.ok(!m.db['cael-06c']);
        assert.doesNotMatch(JSON.stringify(outcomeOf(g).auth.pulse),/cael-/);
    }finally{c.rules.pulse.force=null;}
});

// A map label never supplies a person or a price. Exercise the same
// arrival and counter path as a player's named travel request.
test('Atlas IV · every city has five distinct public market doors, one hall and civic services', async()=>{
    const s=(await sample()).state();
    for(const town of atlasPlaces.values()){
        if(!['city','village'].includes(town.type))continue;
        const id=Object.values(s.places).find(p=>fixedAddress(s,p.id)===town)?.id||town.id;
        const state=structuredClone(s);
        if(!state.places[id])applyEvent(state,address(id));
        const events=cityDirectory(state,id);
        assert.ok(events.every(e=>e.t==='place.created'||e.t==='place.updated'));
        for(const e of events)applyEvent(state,e);
        const places=Object.values(state.places).filter(p=>p.directoryEntry && p.atlas?.startsWith(town.id+'.'));
        assert.equal(new Set(places.map(p=>p.atlas)).size,places.length);
        const roles=places.map(p=>fixedAddress(state,p.id)).filter(r=>r.primary);
        const has=k=>roles.find(r=>r.role===k);
        for(const k of ['goods','inn'])assert.ok(has(k),town.name+' '+k);
        if(town.type==='village')continue;
        for(const k of ['academy','library','healer','temple','guild','civic','guard'])assert.ok(has(k),town.name+' '+k);
        assert.equal(places.filter(p=>p.tags.includes('guild_hall')).length,1);
        for(const k of ['smith','herbs','arcane','game','goods']){
            const door=has(k);
            assert.equal(door.up,has('market').up);
            assert.ok(atlasPlaces.get(door.up).functions.includes('Market'));
            assert.ok(index.db[door.id].p.every(Number.isFinite));
            assert.equal(index.db[door.id].up,door.up);
        }
        const wards=places.filter(p=>p.kind==='district');
        const noble=wards.filter(p=>fixedAddress(state,p.id).functions.includes('Noble'));
        const major=['city','capital','seat'].includes(state.places[id].sub);
        assert.equal(noble.length,major?1:0,town.name);
        for(const ward of wards){
            if(ward!==noble[0])assert.ok(places.some(p=>p.parent===ward.id),ward.name);
        }
        assert.deepEqual(cityDirectory(state,id),[]);
    }
});

test('Atlas IV · visiting each shop opens its existing specialist counter, reload and return reuse staff',async()=>{
    const g=await sample();
    async function enter(to){
        const way=option(g.state(),to);
        assert.ok(way && !way.disabled,to);
        const before=g.state().clock.minute;
        await say(g,'I '+way.say+'.',{type:'go',to});
        await g.reply('You enter '+g.state().places[to].name+'.',{expected:{1:{arrived:true,at:to,with:null}},deltas:[]});
        const s=foldChat(JSON.parse(JSON.stringify(g.chat))).state;
        assert.equal(s.scene.at,to);
        assert.equal(s.clock.minute-before,way.minutes);
        return s;
    }
    const town=await enter('loc.alderwatch');
    assert.deepEqual(tradePartners(town),[]);
    const id=k=>Object.values(town.places).find(p=>p.directoryEntry && fixedAddress(town,p.id)?.role===k && fixedAddress(town,p.id).primary)?.id;
    const sellers=[];
    for(const [role,trade] of Object.entries({smith:'smith',herbs:'herbs',game:'smith',arcane:'arcane',goods:'goods'})){
        const s=await enter(id(role));
        const people=tradePartners(s);
        const seller=people.find(who=>tradeOf(s,who,c)===trade);
        assert.ok(seller,role);
        assert.ok(counterOffers(s,c,seller).some(o=>!o.bid && o.lines.length),role);
        if(role==='game')assert.ok(people.some(who=>tradeOf(s,who,c)==='loot'));
        sellers.push(seller);
    }
    assert.equal(new Set(sellers).size,5);
    assert.deepEqual(tradePartners(await enter(id('smith'))),[sellers[0]]);
    // A staffed shop is not an empty room for arrival stealth.
    const dest=id('herbs');
    await say(g,'I sneak into the alchemist’s.',{type:'go',to:dest,manner:{kind:'stealth',scope:'action'}});
    const reply=await g.reply('You enter quietly.',{expected:{1:{arrived:true,at:dest,with:null}},deltas:[]});
    const check=reply.record.events.find(e=>e.t==='check.recorded' && e.d.what==='arrival stealth');
    assert.match(check?.d.label,/Detection/);
    assert.ok(g.state().scene.present.includes(sellers[1]));
});

test('Atlas IV · upgrade a .305 public directory on arrival without duplicating visited or hidden addresses',async()=>{
    const s=(await sample()).state();
    const town='loc.ashbridge';
    s.places[town].directory=true;
    const ward='loc.town.stadt_bild.2', alchemy='loc.town.stadt_bild.at7.blue-bottle';
    const old=(id,name,parent,kind,known)=>s.places[id]={id,atlas:id.slice(4),name,parent,realm:s.places[town].realm,
        by:'content',directoryEntry:true,kind,known,tags:[],reports:[]};
    old(ward,'Marktviertel',town,'district','reported');
    old(alchemy,'Blue Bottle','loc.town.stadt_bild.0','site','visited');
    old('loc.town.stadt_bild.at10','Hide Yards','loc.town.stadt_bild.6','site','unknown');
    const before=structuredClone(s);
    projectAtlas(s,c,index);
    assert.deepEqual(s,before);
    for(const ev of cityDirectory(s,town))applyEvent(s,ev);
    assert.match(s.places[ward].name,/Market District/);
    assert.equal(s.places[alchemy].parent,ward);
    assert.equal(s.places[alchemy].known,'visited');
    assert.equal(s.places['loc.town.stadt_bild.at10'].known,'unknown');
    assert.equal(s.places['loc.town.stadt_bild.public.arcane'].known,'reported');
    assert.equal(Object.values(s.places).filter(p=>p.name==='Blue Bottle').length,1);
    assert.deepEqual(cityDirectory(s,town),[]);
});

test('Atlas IV · each capital, seat and starting city has a reachable Noble District, even without public doors', async()=>{
    const s=(await sample()).state();
    const major=Object.values(s.places).filter(p=>p.kind==='settlement' && ['city','capital','seat'].includes(p.sub));
    assert.equal(major.length,8);
    for(const town of major){
        const state=structuredClone(s);
        const arrive=to=>arrivalEvents(state,c,{to}).forEach(e=>applyEvent(state,e));
        assert.ok(!projectAtlas(state,c,index).db[fixedAddress(state,town.id).noble]);
        arrive(town.id);
        const row=genericAddress(state,{kind:'district',name:'the noble district'},town.id);
        assert.equal(row?.district,'Noble District',town.name);
        assert.equal(genericAddress(state,{kind:'district',name:'Noble quarter'},town.id),row);
        assert.equal(matchAddress(state,{kind:'district',name:row.alias},town.id),row);
        const m=projectAtlas(state,c,index),id=m.reverse.get(row.id);
        assert.equal(m.db[row.id].n,'Noble District');
        assert.equal(m.entries.get(id).reported,true);
        assert.ok(!m.entries.get(id).visited);
        assert.ok(m.entries.get(id).travel.some(o=>!o.disabled),town.name);
        if(town.sub==='seat')assert.deepEqual(m.targets(row.id),[]);
        arrive(id);
        const here=projectAtlas(state,c,index);
        assert.equal(here.at,row.id);
        assert.equal(here.entries.get(id).visited,true);
        assert.equal(Object.values(state.places).filter(p=>p.atlas===row.id).length,1);
    }
});

test('Atlas IV · old Kingsyard visits and individual discoveries survive the directory correction',async()=>{
    const s=(await sample()).state(),town='loc.ashbridge';
    for(const e of cityDirectory(s,town))applyEvent(s,e);
    const ward='loc.town.stadt_bild.5',office='loc.town.stadt_bild.public.civic';
    s.places[town].directoryVersion=4;
    Object.assign(s.places[ward],{name:'Residential District · Kingsyard',known:'visited',visited:{turn:2,minute:420}});
    s.places[office].parent='loc.town.stadt_bild.4';
    const privateHouse={id:'loc.house',name:'The Quiet House',parent:ward,kind:'site',known:'unknown',by:'reply'};
    s.places[privateHouse.id]=structuredClone(privateHouse);
    const edits=cityDirectory(s,town);
    assert.ok(edits.every(e=>e.t==='place.updated'));
    edits.forEach(e=>applyEvent(s,e));
    assert.equal(s.places[ward].name,'Noble District · Kingsyard');
    assert.deepEqual(s.places[ward].visited,{turn:2,minute:420});
    assert.equal(s.places[office].parent,ward);
    assert.deepEqual(s.places[privateHouse.id],privateHouse);
    assert.deepEqual(cityDirectory(s,town),[]);
});

import {staffCounter} from '../../src/v4/shop_staff.js';
import {tradeOpenNow} from '../../src/v4/settlement.js';
import {offerAvailability} from '../../src/v4/trade.js';
import {playerTurnV4,replyTurnV4} from '../../src/v4/turn.js';

test('U37 · public shop, wait through opening, close a stale order and reopen without a duplicate seller',async()=>{
    const s=(await sample()).state();
    const arrive=to=>arrivalEvents(s,c,{to}).forEach(e=>applyEvent(s,e));
    arrive('loc.ashbridge');
    const shop='loc.town.stadt_bild.public.arcane';
    arrive(shop);
    s.clock.minute=359;
    staffCounter(s,c,e=>applyEvent(s,e));
    assert.deepEqual(tradePartners(s),[]);
    assert.equal(tradeOpenNow(s,'inn'),true);
    const quote='I wait for one minute.';
    const player=playerTurnV4(s,c,quote,{c:true,commands:[{seq:1,type:'activity',kind:'wait',quote,minutes:1}]});
    const reply=replyTurnV4(player.state,c,{expected:{},deltas:[]},{prose:'A minute passes.'});
    const next=reply.state;
    assert.equal(next.clock.minute,360);
    assert.equal(tradePartners(next).length,1);
    const [seller]=tradePartners(next),[offer]=counterOffers(next,c,seller);
    assert.ok(offer?.lines.length);
    for(const [minute,open] of [[1139,true],[1140,false],[1440+359,false],[1440+360,true]]){
        next.clock.minute=minute;
        staffCounter(next,c,e=>applyEvent(next,e));
        assert.deepEqual(tradePartners(next),[seller]);
        assert.equal(counterOffers(next,c,seller).length>0,open,String(minute));
        assert.equal(offerAvailability(next,offer),open?null:'the shop is closed');
        assert.equal(offerAvailability(next,{...offer,stock:null}),open?null:'the shop is closed');
        assert.equal(offerAvailability(next,{...offer,canon:true,stock:null}),'not at a Guild hall');
    }
});
