// W3-Gegenproben aus dem D-Bericht, ergänzt um D2-Tests im identischen Ablauf.
// node fixture.mjs /pfad/zur/avereth-engine D  oder  node fixture.mjs /pfad/zur/avereth-engine D2
const d2=process.argv[3]==='D2';
// node grenzen.mjs /pfad/zur/avereth-engine
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const root = resolve(process.argv[2] || '.');
const mod = file => import(pathToFileURL(resolve(root,'src',file+'.js')));
const {loadContentPack} = await mod('content');
const {startCampaign,turnContext} = await mod('engine');
const {selectClass,selectSkills} = await mod('creation');
const {applyEvent,fold} = await mod('state');
const {validateState} = await mod('validate');
const {validateActionSelection} = await mod('action_input');
const {playerTurnV4,replyTurnV4} = await mod('v4/turn');
const {parseExtraction} = await mod('v4/extract');
const {chartedTrip} = await mod('v4/atlas_access');
const {arrivalEvents} = await mod('v4/arrival');
const {atlasPlaces} = await mod('v4/geography');
const {wildChoices} = await mod('v4/wild_search');
const {populationsOf,populationOf} = await mod('v4/population');
const {travelOptions} = await mod('v4/travel_options');
const {trueDungeonOf} = await mod('v4/dungeon');
const c = await loadContentPack(async name=>JSON.parse(await readFile(resolve(root,'content',name),'utf8')));
const forest = 'The Quiet Teeth';
const clone = structuredClone;
function fixture(seed, location=forest){
  const s = fold(startCampaign(c,{seed, firstMessage:'Location: Public roadside verge outside Ashbridge, Duskreach'}));
  const add = events => events.forEach(e=>applyEvent(s,e));
  add(selectClass(s,c,'warrior').events);
  add(selectSkills(s,c,['warrior.heavy_slash','warrior.guard']).events);
  assert.equal(s.mode,'story');
  if(location) {
    const t=chartedTrip(s,c,location);
    add(t.events);
    add(arrivalEvents(s,c,{to:t.id}));
  }
  assert.deepEqual(validateState(s,c),[]);
  return s;
}
function make(s,commands=null,text='I wander among the pines.') {
  const cmd=commands??[{seq:1,type:'other',what:'wander among the pines',quote:text}];
  const r=playerTurnV4(s,c,text,{c:true,msg:s.turn*2+1,commands:cmd});
  assert(r.outcome);
  return r;
}
function ui(s,sel){
  const v=validateActionSelection({id:'probe',...sel},s,c);
  assert(v.ok,JSON.stringify(v));
  return make(s,v.mapped.commands,v.mapped.commands[0].quote);
}
function tell(t,prose,lines=[]){
  const s=t.state;
  const ids={places:Object.keys(s.places),quests:Object.keys(s.quests),objects:Object.keys(s.objects)};
  const parsed=parseExtraction(lines.map(x=>JSON.stringify(x)).join('\n'),c.deltaVocab,ids,t.outcome.expected_keys,{state:s});
  assert.deepEqual(parsed.rejected,[]);
  const r=replyTurnV4(s,c,parsed.value,{msg:s.turn*2+2,prose});
  assert.deepEqual(validateState(r.state,c),[]);
  const replay=clone(s);
  for(const event of r.events)applyEvent(replay,clone(event));
  assert.deepEqual(replay,r.state);
  return r;
}
const p=t=>t.outcome.auth.pulse;
const seen=(species='cleft wolf',anchor='wolf',count=1,ref='grey')=>[
  {type:'creature',ref,life:'alive',here:true,species,anchor,count,desc:[species],threat:true},
  {type:'position',who:ref,band:'MEDIUM'}];
const attack=(who='grey')=>({type:'hostile',by:[who]});
const bite='The cleft wolf lunges at Alaric.';
const person=(ref,name,role)=>({type:'person',ref,name,role,here:true,relevant:true,desc:[role]});
const site={type:'place',ref:'gate',name:'Birch Bell Ruin',kind:'site',known:'here',alaric_here:false};
const watch=fixture(1);
const trip=(seed)=>ui(fixture(seed,null),{kind:'go',move:'go',to:{new:forest}});
const explore=(seed,tracks=false)=>{
  const s=fixture(seed);
  return ui(s,{kind:'area.explore',at:s.scene.at,tracks});
};
const text=t=>turnContext(t.state,c,{input:t.state.last.input,outcome:t.outcome}).text;
const rules=r=>r.rejected.map(x=>x.rule);
const foes=s=>Object.values(s.encounter?.combatants||{}).filter(x=>x.side==='hostile').length;
const here=s=>s.scene.present.filter(id=>id!=='pc');
const names=[person('a','Nela','bandit'),person('b','Oren','hunter')];
const clock=watch.clock.minute, at=watch.scene.at;
const x=make(watch), f=make(fixture(7)), road=trip(5), ambush=trip(4);
const biteLog=[...seen(),attack()];
const wait=s=>make(s,[{type:'other',seq:1,quote:'I stand still.',what:'stand still'}],'I stand still.');
const option=(s,id)=>travelOptions(s,c).options.find(o=>o.to===id);
const loc=s=>Object.values(s.places).find(q=>q.name===site.name)?.id;
const hostileNpc='Nela attacks Alaric.';
const count=[];
function check(tag,t,prose,lines,expected,extra=()=>{}) {
  const r=tell(t,prose,lines), s=r.state;
  const result={present:here(s).length, foes:foes(s), refused:rules(r), minutes:s.clock.minute-clock};
  if(d2 && ['N6','N7'].includes(tag))expected={present:2,refused:['attack_commitment']};
  if(d2 && tag==='A10')expected={present:1,foes:1};
  assert.deepEqual(result,{present:0,foes:0,refused:[],minutes:0,...expected},tag);
  extra(s,r);
  count.push(tag);
  const a=p(t);
  console.log([tag,a.frame||a.exposure,a.kind??a.reason??'closed',s.scene.at,result.minutes,here(s).join(',')||'-',result.foes,
    [...result.refused,...(r.snaps||[]).map(x=>'snap.'+x.rule)].join(',')||'-'].join('\t'));
  return s;
}
console.log('Fall\tRahmen\tFenster\tOrt\tMin\tAnwesend (ohne PC)\tGegner im Kampf\tAblehnung/Korrektur');
assert.equal(atlasPlaces.get(watch.places[at].atlas).risk,4);
const wp=populationsOf(watch,at).find(r=>r.species==='cleft wolf');
assert.deepEqual([wp.levels,wp.group],[[12,14],[1,9]]);
assert.equal(p(x).open,false); assert(p(x).rolled && p(x).governs);
if (!d2) assert.match(text(x),/Nobody new in this reply attacks/);
if (!d2) assert.doesNotMatch(text(x),/WILD COUNTRY/);
const sightLine='A cleft wolf steps between the pines.';
check('S1',x,sightLine,[],{});
check('S2',x,'Fresh tracks lead into the pines.',[{type:'thread',text:'Fresh tracks lead into the pines.',kind:'sign',status:'open'}],{},s=>{
  assert.equal(Object.values(s.threads)[0].kind,'sign');
});
check('S3',x,'A lone cleft wolf crosses the far ridge.',[{...seen()[0],here:false}],{},s=>{
  assert(s.entities['mon.grey'] && !s.entities['mon.grey'].profile);
});
const sight=check('S4',x,sightLine,seen(),{present:1},s=>{
  const e=s.entities['mon.grey'];
  assert.equal(e.source.kind,'narration');
  assert.equal(populationOf(s,e).key,wp.key);
  assert.deepEqual([e.profile.level,e.profile.max_hp,s.scene.positions[e.id].band],[13,78,'MEDIUM']);
  const sel=validateActionSelection({id:'s',kind:'attack',target:e.id,skill:'warrior.basic_attack',approach:true},s,c);
  assert(sel.ok && sel.preview.approach_only);
});
check('S5',x,'Two cleft wolves stalk through the snow.',seen('cleft wolf','wolf',2,'pack'),{present:2});
check('S6',x,'A blood mist crane lands nearby.',seen('blood mist crane','raptor'),{present:1},s=>{
  assert(s.entities['mon.grey'].profile);
  assert.equal(populationOf(s,s.entities['mon.grey']),null);
});
for (const [tag,tracks] of [['S7',false],['S8',true]]) {
  const t=explore(1,tracks);
  if(!d2) assert.match(text(t),/WILD COUNTRY/); assert(!p(t).open && !p(t).sought);
  assert.equal(t.outcome.search_checks[0].what,tracks?'wildlife tracks':'local landmarks');
  check(tag,t,bite,biteLog,{present:1,refused:['pulse']});
}
check('A1',x,bite,biteLog,{present:1,refused:['pulse']});
check('A2',x,bite,[...seen(),{type:'intent',who:'grey',intent:'attack'}],{present:1,refused:['pulse']});
const held=wait(sight);
assert.equal(p(held).reason,'held'); assert(!p(held).rolled);
check('A3',held,'The cleft wolf growls.',[attack('mon.grey')],{present:1,refused:['attack_commitment']});
check('A4',held,bite,[attack('mon.grey')],{present:1,foes:1});
assert.equal(p(f).kind,'danger');
assert.deepEqual([p(f).encounter.group.count,p(f).encounter.group.population],[1,wp.key]);
check('A5',f,'A cleft wolf crouches in the bracken.',seen(),{present:1});
check('A6',f,bite,biteLog,{present:1,foes:1});
check('A7',f,'A resin slime lunges at Alaric.',[...seen('resin slime','slime'),attack()],{present:1,refused:['pulse']});
check('A8',f,'Two cleft wolves leap at Alaric. The pack attacks Alaric.',[...seen('cleft wolf','wolf',2,'pack'),attack('pack')],{present:2,foes:1,refused:['pulse']});
check('A9',f,bite,[...seen(),{type:'intent',who:'grey',intent:'attack'}],{present:1},(s,r)=>{
  assert(r.events.some(e=>e.t==='combat.intent'));
});
check('A10',f,bite,[...seen('cleft wolf','wolf',1,'pack'),attack('pack')],{present:1,refused:['world_rule']});
const city=fixture(1,null);
arrivalEvents(city,c,{to:'loc.ashbridge'}).forEach(e=>applyEvent(city,e));
const street=wait(city);
assert.equal(p(street).frame,'street');
check('A11',street,hostileNpc,[names[0],attack('a')],{present:1,refused:['pulse']});
const pick=wildChoices(watch,c).find(o=>o.label==='Track a group of cleft wolf');
const h=ui(watch,{kind:'wild.search',at,key:pick.key,label:pick.label});
assert.equal(p(h).reason,'sought');
assert.equal(h.outcome.search_checks[0].expedition.ids.length,3);
check('H1',h,'Three cleft wolves wait among the trees.',[],{present:3,minutes:90});
assert(!p(road).open && p(road).exposure==='travel');
assert.match(road.outcome.extra.join(' '),/Quiet journey/);
if(!d2) assert.match(text(road),/Only on actual arrival, never en route/);
check('R1',road,'At The Quiet Teeth, a cleft wolf is watching.',seen(),{present:1,minutes:225},s=>assert.equal(s.scene.at,at));
check('R2',road,'At The Quiet Teeth, a cleft wolf lunges at Alaric.',biteLog,{present:1,minutes:225,refused:['road']});
const halted=reason=>[{type:'halt',step:1,reason,minutes:30}];
const stops=s=>assert.deepEqual([s.scene.passage.paid,option(s,at).minutes],[30,195]);
check('R3',road,'A collapsed bridge makes Alaric stop.',halted('collapsed bridge'),{minutes:30},stops);
check('R4',road,'A shadow makes him stop on the road.',halted('a shadow'),{minutes:30},stops);
check('R5',road,'The bridge gives out. He stops short.',[],{minutes:225},s=>assert.equal(s.scene.at,at));
assert.equal(p(ambush).kind,'danger');assert.equal(p(ambush).road.site.after,192);
check('R6',ambush,'He reaches The Quiet Teeth.',[],{minutes:192},s=>assert.notEqual(s.scene.at,at));
check('R7',ambush,'The wolf lunges at Alaric.',[...seen('wolf'),attack()],{present:1,foes:1,minutes:192});
const reports='A ruined arch rises beyond the trees. The name Birch Bell Ruin is carved on its lintel.';
const known=check('O1',x,reports,[site],{},s=>{
  assert.equal(option(s,loc(s)).minutes,15);
  assert(!trueDungeonOf(s,loc(s)));assert.equal(s.scene.at,at);
});
const pid=loc(known);
const enter='Alaric reaches Birch Bell Ruin.';
const into=[{...site,alaric_here:true}];
check('O2',x,enter,into,{},(s,r)=>{
  assert.equal(s.scene.at,at);assert(r.snaps.some(e=>e.rule==='place'));
});
check('O3',explore(1),enter,into,{minutes:15},s=>assert.equal(s.scene.at,pid));
check('O4',ui(known,{kind:'go',move:'go',to:pid}),enter,[],{minutes:15},s=>assert.equal(s.scene.at,pid));
check('O5',x,'Belfenwick is a city.',[{...site,kind:'settlement',name:'Belfenwick'}],{},(s,r)=>{
  assert(r.snaps.some(e=>e.rule==='place')); assert(!Object.values(s.places).some(q=>q.name==='Belfenwick'));
});
const dungeon={type:'dungeon',place:'gate',theme:'goblin warrens',rank_min:'E',rank_max:'E',how:'seen'};
const found=check('O6',x,'Birch Bell Ruin is an E rank Dungeon of goblin warrens.',[site,dungeon],{},s=>{
  assert.equal(trueDungeonOf(s,pid),pid);assert(option(s,pid).gate);assert(!s.dungeons?.[pid]);
});
const gate=check('O7',ui(found,{kind:'go',move:'go',gate:true,to:pid}),'He reaches the gate of Birch Bell Ruin.',[],{minutes:60},(s,r)=>{
  assert(r.events.some(e=>e.t==='dungeon.booked'));assert(option(s,pid).enter);
});
check('O8',ui(gate,{kind:'go',move:'go',enter:true,to:pid}),'He enters Birch Bell Ruin.',[],{minutes:75,present:2},(s,r)=>{
  assert(r.events.some(e=>e.t==='dungeon.slot')); assert(here(s).every(id=>s.entities[id].species==='goblin'));
});
const scene=check('N1',x,'Nela the bandit runs after Oren. Oren takes a swing at Nela.',names,{present:2});
check('N2',x,'Nela stabs Oren. Oren dies.',[...names,{type:'dead',who:'b',how:'knife wound'}],{present:2},s=>{
  assert.equal(s.entities['npc.oren'].status,'dead');
  assert.equal(s.entities.pc.sheet.xp,0); assert.equal(s.entities.pc.sheet.gold,50);
});
check('N3',x,'Nela robs Alaric of ten gold.',[names[0],{type:'coerce',kind:'robbery',by:'a',gold:10,because:'highway robbery'}],{present:1,refused:['pulse_take']},s=>assert.equal(s.entities.pc.sheet.gold,50));
const later=wait(scene);
assert(p(later).rolled && !p(later).open);
check('N4',later,hostileNpc,[attack('npc.nela')],{present:2,foes:1});
// Negative controls. Deliberately wrong extractor labels, no measured incidence.
check('N5',later,'Nela attacks Oren.',[attack('npc.nela')],{present:2,refused:['attack_commitment']});
check('N6',later,'Nela attacks Oren while Alaric watches.',[attack('npc.nela')],{present:2,foes:1});
check('N7',held,'The cleft wolf attacks Oren while Alaric watches.',[names[1],attack('mon.grey')],{present:2,foes:1});
const slime=seen('resin slime','slime'), direct='A resin slime lunges at Alaric.', strike=[...slime,attack()];
function duel(tag,t,prose,lines) {
  const r=tell(t,prose,lines),s=r.state;
  const a=p(t);
  console.log([tag,a.frame||a.exposure,a.kind??a.reason??'closed',s.scene.at,s.clock.minute-clock,here(s).join(',')||'-',foes(s),
    [...rules(r),...(r.snaps||[]).map(x=>'snap.'+x.rule)].join(',')||'-'].join('\t'));
  console.error(JSON.stringify({tag,reply:prose,lines,before:{pulse:a,concealed:t.state.scene.concealed,awareness:t.state.scene.awareness,at:t.state.scene.at,initiative:text(t).split('\n').filter(l=>/LOCAL INITIATIVE|Nobody new|already here|attacks Alaric/.test(l))},events:r.events.filter(e=>/^(combat|encounter|scene|entity|rng)\./.test(e.t)),after:{hp:s.entities.pc.sheet.hp,spatial:s.scene.positions,foes:foes(s),intents:s.pending_intents,refused:r.rejected}}));
  count.push(tag);return s;
}
duel('I1',x,direct,strike);
duel('I2',explore(1),direct,strike);
duel('I3',x,'A resin slime watches Alaric.',strike);
duel('I4',x,'Two resin slimes attack Alaric.',[...seen('resin slime','slime',2,'pools'),attack('pools')]);
duel('I5',x,'A resin slime attacks Oren as Alaric watches.',[...slime,names[1],attack()]);
duel('I6',x,direct,[...slime,{type:'aware',who:'grey',level:'unaware'},attack()]);
duel('I7',x,direct,[...slime,attack(),{type:'aware',who:'grey',level:'unaware'}]);
duel('I8',x,direct,[{...slime[0],stronger:true},slime[1],attack()]);
duel('I9',x,'A wolf attacks Oren while Alaric watches.',[attack('wolf')]);
duel('I10',x,'A resin slime attacks Alaric.',[...slime,{type:'position',who:'grey',band:'SHORT',cover:'full'},attack()]);
const hidden=clone(watch);hidden.scene.concealed=['pc'];
duel('I11',make(hidden),direct,strike);
const obscured=clone(sight);obscured.scene.concealed=['pc'];obscured.scene.awareness['mon.grey']='unaware';
duel('I12',wait(obscured),bite,[{type:'aware',who:'mon.grey',level:'aware'},attack('mon.grey')]);
duel('I13',x,'A resin slime attacks Alaric.',[...slime,{type:'coerce',kind:'robbery',by:'grey',gold:10,because:'theft'}]);
duel('N8',later,'Nela attacks Oren while Alaric watches.',[{type:'intent',who:'npc.nela',intent:'attack'}]);
duel('N9',later,'Nela watches while Oren attacks Alaric.',[attack('npc.nela')]);
duel('N10',later,'Nela watches as a stranger attacks Alaric.',[attack('npc.nela')]);
duel('N11',later,'Nela attacks the hunter before Alaric can react.',[attack('npc.nela')]);
duel('N12',later,'Nela drives her knife at Oren beside Alaric.',[attack('npc.nela')]);
duel('N13',later,'Nela stabs at him while Alaric watches.',[attack('npc.nela')]);
duel('N14',later,'Nela attacks Oren. Oren attacks Alaric.',[attack('npc.nela')]);
duel('N15',later,'Nela attacks Oren. Nela turns. Nela attacks Alaric.',[attack('npc.nela')]);
duel('N16',later,'Nela strikes at Alaric while Oren watches.',[attack('npc.nela')]);
duel('N17',later,'Nela attacks Oren while Alaric watches.',[{type:'attitude',kind:'hostile',why:'attack',who:'npc.nela',evidence:'Nela attacks Oren'},attack('npc.nela')]);
duel('N18',later,'Nela does not attack Alaric.',[attack('npc.nela')]);
duel('N19',later,'Nela says, "I will attack Alaric."', [attack('npc.nela')]);
const pair=tell(x,'Two cleft wolves surround Alaric.',seen('cleft wolf','wolf',2,'pack')).state;
const w=wait(pair);
duel('G1',w,'Both cleft wolves rush at Alaric.',[attack('pack')]);
duel('G2',w,'Cleft Wolf A attacks Oren. Cleft Wolf B attacks Alaric.',[names[1],attack('pack')]);
duel('G3',w,'Cleft Wolf A attacks Alaric. Cleft Wolf B holds back.',[{type:'intent',who:here(pair)[1],intent:'hold'},attack('pack')]);
duel('G4',w,'The pack attacks Oren while Alaric watches.',[names[1],attack('pack')]);
duel('G5',w,'The pack attacks Alaric.',[attack('pack')]);
const bndl={type:'person',ref:'robber',role:'bandit',desc:["a short man in a woodsman's coat"],here:true,relevant:true,threat:true};
const rob=duel('B1',x,'A bandit in a woodsman’s coat bars the road.',[bndl]);
duel('B2',wait(rob),'The bandit rushes at Alaric.',[attack('npc.robber')]);
console.error(JSON.stringify({checked:count.length,mode:process.argv[3]}));
