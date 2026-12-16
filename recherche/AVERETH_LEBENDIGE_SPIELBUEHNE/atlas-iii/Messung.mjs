import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {foldChat} from './src/host.js';
import {projectAtlas,indexSheets,bordering} from './src/ui/stage/world/projection.js';
import {campaign,inject} from './tests/v4/patch8_lib.js';
import {loadProductContent} from './tests/helpers.js';
import {travelPlan} from './src/v4/routes.js';
import {travelOptions} from './src/v4/travel_options.js';
import {atlasPlaces} from './src/v4/geography.js';
import {routePlanner,geometry,passageAt} from './src/v4/routes.js';
import {cityDirectory} from './src/v4/city_directory.js';
import {applyEvent} from './src/state.js';
import assert from 'node:assert/strict';
import {roadPulse} from './src/v4/pulse.js';
import {roads} from './src/v4/routes_data.js';
import {roadSection} from './src/v4/road_exposure.js';
// Aus dem Engine-Verzeichnis mit node --input-type=module < Messung.mjs
const c=await loadProductContent(),to='loc.crownheart';
async function sample(seed){
 const g=await campaign(c,{seed});
 inject(g,[{t:'place.updated',d:{id:to,set:{known:'reported'}}}]);
 return g;
}
{
const s=(await sample(2)).state();
const towns=[...atlasPlaces.values()].filter(r=>r.kind==='settlement');
for(const row of towns)s.places[row.id]={id:row.id,kind:'settlement',parent:row.realm,realm:row.realm,name:row.name,atlas:row.id,known:'reported',tags:[]};
let doors=0,wards=0,city=0;
for(const t of towns.filter(r=>r.type==='city')){
 city++;
 const events=cityDirectory(s,t.id);
 for(const e of events){
   if(e.t==='place.created'){
    const p=e.d.place;
    assert.ok(s.places[p.parent] && !p.visited);
    if(p.kind==='district')wards++;else doors++;
   }
   applyEvent(s,e);
 }
 assert.equal(cityDirectory(s,t.id).length,0);
}
const planner=routePlanner(s,c);let longest,links=0,over=0,cross=0,high=0,zero=0;
for(const [i,t] of towns.entries())for(const other of towns.slice(i+1)){
 const plan=planner(t.id,other.id),back=planner(other.id,t.id);
 assert.equal(plan.total,back.total);
 assert.ok(plan.total>0);
 if(plan.total>high)longest=[t.id,other.id];
 high=Math.max(high,plan.total);
 if(plan.legs[0]?.kind==='road'){
  links++;if(t.realm!==other.realm)cross++;
  for(const [j,l] of plan.legs.entries()){
   const p=geometry(l);if(j)assert.deepEqual(p[0],geometry(plan.legs[j-1]).at(-1));
   if(!l.km)zero++;
  }
 }else over++;
}
console.log({longest,towns:towns.length,links,over,cross,high,zero,doors,wards,city});
}

const g=await sample(2),s=g.state(),ids=[];
for(const [id,r] of atlasPlaces)if(r.kind==='settlement'){
 s.places[id]={id,name:r.name,atlas:id,kind:'settlement',parent:r.realm,realm:r.realm,tags:[],known:'reported'};ids.push(id)
}
const from=s.scene.at,plan=travelPlan(s,c,from,'town.matwick');
// Kosten und erreichbare Ziele bei vollständiger Testkenntnis.
const x=routePlanner(s,c),y=routePlanner(s,c,{prefer:'sheltered'}),z=routePlanner(s,c,{mode:'coach'});
let alternate=0,coach=0;
for(const id of ids){
 const a=x(from,id),b=y(from,id);if(b.total>a.total)alternate++;
 if(z(from,id))coach++;
}
console.log('links',roads.length,'spans',roads.reduce((n,r)=>n+r[5].length,0));
console.log('slower alternatives',alternate,'coach w home',coach,'sections',new Set(Array.from({length:175},(_,i)=>roadSection(plan,i+1).area)));
// Gleich lange Kopfstücke auf derselben Geometrie, frischer Start je Seed.
for(const minute of [540,1320])for(const minutes of [10,60,175]){
 let opened=0,halt=0,multiple=0; s.clock.minute=minute;
 const expo={type:'travel',leg:{seq:1,minute}};
 for(let i=1;i<=1000;i++){
  s.rng.seed=i;
  const d=roadPulse(s,c,expo,{...plan,minutes});
  if(d?.open)opened++;
  if(d?.halt)halt++;
  if(d?.road.before.length)multiple++;
 }
 console.log({minute,minutes,opened,halt,multiple})
}

{
    const home='town.alderwatch',at='realm.valedorn_crown';
    const routes=routePlanner(s,c);
    const turnState={...s,scene:{...s.scene,at}};
    const changes=routePlanner(turnState,c);
    let cases=0,stops=0;
    for(const to of ids){
        if(to===home)continue;
        const plan=routes(home,to);
        const cuts=new Set();
        let minutes=0;
        for(const leg of plan.legs){
            cuts.add(minutes+1);
            cuts.add(minutes+Math.floor(leg.minutes/2));
            minutes+=leg.minutes;
            if(minutes<plan.minutes)cuts.add(minutes);
        }
        for(const m of cuts){
            turnState.scene.passage=JSON.parse(JSON.stringify(passageAt(plan,at,m)));
            const back=changes(at,home);
            assert.equal(back.minutes,m);
            assert.equal(changes(at,to).minutes,plan.minutes-m);
            cases++;
            if(m>1){
                const paid=Math.floor(m/2);
                turnState.scene.passage=JSON.parse(JSON.stringify(passageAt(back,at,paid)));
                assert.equal(changes(at,home).minutes,m-paid);
                assert.equal(changes(at,to).minutes,plan.minutes-m+paid);
                stops++;
            }
        }
    }
    console.log({cases,stops});
}
// 20 Warmläufe, dann 150 Einzelmessungen in ms pro Funktion.
s.rng.seed=42;s.clock.minute=540;
const decide=()=>roadPulse(s,c,{type:'travel',leg:{seq:1,minute:540}},plan);
{
const sheet=id=>JSON.parse(fs.readFileSync('src/ui/stage/world/plates/'+id+'.json'));
const world=sheet('world'),index=indexSheets(world,world.filter(o=>o.realm).map(o=>sheet(o.id)));
const chat=JSON.parse(gunzipSync(fs.readFileSync('tests/ui/fixtures/scenarios.json.gz'))).scenarios.s09_party.chat;
const s=foldChat(chat).state,m=projectAtlas(s,c,index);
console.log('s09_party',Object.keys(s.places).length,'places',travelOptions(s,c).options.length,'options');
for(let [n,fn] of Object.entries({pulse:()=>decide(),route:()=>travelPlan(s,c,s.scene.at,'loc.crownheart'),menu:()=>travelOptions(s,c),atlas:()=>projectAtlas(s,c,index),neighbors:()=>bordering(m,'vale-09c')})){
for(let i=0;i<20;i++)fn();
let list=[];for(let i=0;i<150;i++){let t=performance.now();fn();list.push(performance.now()-t)}list.sort((a,b)=>a-b);console.log(n,list[74].toFixed(3),list[142].toFixed(3))
}
}
