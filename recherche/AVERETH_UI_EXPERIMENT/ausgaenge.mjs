// Run from avereth-engine. All browser requests are intercepted. No server, ST or model.
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
const src = p => import(pathToFileURL(process.cwd()+'/'+p+'.js'));
const {foldChat,rec,setRec,messageEvents}=await src('src/host');
const {playerTurn}=await src('src/engine');
const {actionPrefix}=await src("src/action_input");
const {loadProductContent}=await src('tests/helpers');
const {combatResult}=await src('src/ui/stage/combat-motion');
const {combatView}=await src('src/ui/model/combat_view');
const {applyWorld}=await src('src/v4/world');
const {hash32,ENGINE_VERSION}=await src('src/util');
const {humanSheet}=await src('src/npcgen'), {npcTemplate}=await src('src/content');
const content=await loadProductContent();
const {chat}=JSON.parse(gunzipSync(fs.readFileSync('tests/v4/fixtures/user29_287.json.gz')));
function fold(c){const f=foldChat(c);assert.deepEqual(f.errors,[]);return f.state}
function append(c,mes,events,is_user=false){
 const m={is_user,mes};setRec(m,{v:2,[is_user?'input_hash':'text_hash']:hash32(mes),events});c.push(m);
}
function action(c,intent){
 const mes=intent.kind==='hold'?'I hold.':intent.kind==='flee'?'I run.':'I close in on the lookout and strike.';
 const before=fold(c), reply=playerTurn(before,content,mes,{msg:c.length,c:true,intent});
 append(c,mes,reply.events,true);
 const state=fold(c),events=messageEvents(c.at(-1)),revision=actionPrefix(c);
 assert.equal(rec(c.at(-1)).build,ENGINE_VERSION);
 assert.deepEqual(state.entities.pc,reply.state.entities.pc);
 assert.deepEqual(state.encounter,reply.state.encounter);
 const api={state,revision,receipt:{before,events,previousRevision:actionPrefix(c,c.length-1)}};
 const result=combatResult({...api,content});
 return {api,result};
}
// Hild setup and volunteered assistance follow tests/v4/user29_ap1_helpers.test.js.
const h='npc.hild', l='mon.mossback_warrens_c1_l1_e1_1', b='mon.mossback_warrens_c1_l1_e1_2';
function world(c,prose,delta){
 const {events}=applyWorld(fold(c),content,{expected:{},deltas:[{seq:1,...delta}]},{msg:c.length,prose});
 assert.ok(events.some(e=>e.t==="helper.agreement"));append(c,prose,events);
}
const help=chat.slice(0,97),s=fold(help);
const entity={id:h,kind:'npc',name:'Hild',descriptors:['town warden with a short sword'],status:'alive',location:s.scene.location,at:s.scene.at,template:'guard',sheet:humanSheet(npcTemplate(content,2,'guard'),{class:'warrior'},content)};
append(help,'Hild appears.',[{t:'entity.created',d:{entity}},{t:'scene.entered',d:{id:h,band:'SHORT',cover:'none'}},{t:'scene.awareness',d:{id:h,level:'aware'}}]);
world(help,'Hild draws her short sword and lunges at the goblin lookout. "Not while I stand," she says.',{type:'attitude',who:h,kind:'ally',why:'she will not let the goblins have him',evidence:'Hild draws her short sword and lunges at the goblin lookout'});
const helper=action(help,{kind:'attack',skill:'warrior.basic_attack',target:l,move:'closer'});
assert.equal(combatView(helper.api.state,helper.api.revision,content).figures.find(x=>x.id===h).role,"helper");
const change=help.slice();
world(change,'Hild turns on Alaric and swings her short sword at him.',{type:'attitude',who:h,kind:'hostile',why:'she was paid to',evidence:'Hild turns on Alaric and swings her short sword at him'});
const turn=action(change,{kind:'hold'});
assert.ok(turn.api.state.encounter.helpers[h].turned&&turn.result.timeline[0].kind==='turn_hostile');
world(help,'Hild lowers her sword. "I have no quarrel left with them," she says, and steps back from the fight.',{type:'attitude',who:h,kind:'stand_down',why:'she has had enough',evidence:'I have no quarrel left with them'});
const away=action(help,{kind:'hold'});
// Alternate endings from the same historical prefix. Only surrender needs narrated intents.
const give=chat.slice(0,101);
const prose='Both goblin lookouts drop their weapons and surrender.';
const cap=applyWorld(fold(give),content,{expected:{},deltas:[l,b].map((who,i)=>({seq:i+1,type:'intent',who,intent:'surrender',evidence:prose}))},{msg:give.length,prose});
append(give,prose,cap.events);
const capit=action(give,{kind:'hold'});
const died=chat.slice(0,101);
let death;for(let i=0;i<9;i++)death=action(died,{kind:'hold'});
const flee=action(chat.slice(0,101),{kind:'flee'});
assert.ok(helper.api.state.encounter.helpers[h] && !helper.api.state.party?.members?.[h]);
assert.ok(helper.result.timeline.some(e=>e.kind==='path'&&e.actor===h&&e.from===-1&&e.via===0&&e.to===1));
assert.ok(away.api.state.encounter.helpers[h].stood_down&&away.result.timeline[0].kind==='withdraw');
assert.ok(death.api.state.entities.pc.status==='dead'&&death.result.timeline.at(-1).pcDead);
assert.ok(flee.result.timeline.at(-1).pcEscaped);
assert.equal(capit.result.timeline.filter(e=>e.kind==='surrender').length,2);
assert.ok([l,b].every(id=>capit.api.state.entities[id].surrendered_to==='pc'));
assert.equal(capit.result.timeline.at(-1).xp,0);
console.log(ENGINE_VERSION,'Wurf',flee.api.receipt.events.findLast(e=>e.t==='outcome.recorded').d.outcome.records[0].escape);
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium'});
try{
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',r=>{
  const u=new URL(r.request().url());
  if(u.origin!=='http://localhost')return r.abort();
  if(u.pathname==='/')return r.fulfill({contentType:'text/html',body:'<link rel="stylesheet" href="/src/ui/stage/combat.css"><main></main>'});
  if(u.pathname.startsWith('/src/'))return r.fulfill({path:'.'+u.pathname});
  return r.abort();
 });
 await page.goto('http://localhost/');
 const cases={flee,death,capit,helper,away,turn};
 const results=await page.evaluate(async raw=>{
  const {cases,content}=JSON.parse(raw,(k,v)=>v?.__map?new Map(v.__map):v?.__set?new Set(v.__set):v);
  const {playResult}=await import('/src/ui/stage/combat-motion.js'),{art}=await import('/src/ui/stage/figures.js');
  const box=()=>document.querySelector('main').appendChild(document.createElement('div'));
  return Promise.all(Object.entries(cases).map(async([name,{api}])=>{
   const full=box(),off=box(),beats=[],mini=[],animated=[];
   playResult(off,{...api,content,art,motion:'off'});
   playResult(full,{...api,content,art,motion:'full'});
   const list=el=>Array.from(el.querySelectorAll('li'),li=>li.textContent);
   const summary=el=>el.querySelector('summary').textContent;
   const read=()=>{const el=full.querySelector('[role=status]');if(el){
    beats.push(el.textContent);if(el.getAnimations().length)animated.push(el.textContent);
    if(el.querySelector('.ac-mini')?.getAnimations().length)mini.push(el.textContent);
   }};
   read();
   await new Promise(resolve=>{
    const observer=new MutationObserver(()=>{if(full.querySelector('.ac-done')){observer.disconnect();resolve()}else read()});
    observer.observe(full,{childList:true,subtree:true});
    setTimeout(resolve,20000);
   });
   return {name,beats,mini,animated,immediate:!off.querySelector('[role=status]')&&!off.getAnimations({subtree:true}).length,full:list(full),off:list(off),summary:summary(full),plain:summary(off),done:!!full.querySelector('.ac-done')&&!!off.querySelector('.ac-done')};
  }));
 },JSON.stringify({cases,content},(k,v)=>v instanceof Map?{__map:[...v]}:v instanceof Set?{__set:[...v]}:v));
 for(const r of results){
  const events=cases[r.name].result.timeline;
  assert.ok(r.done&&r.immediate);
  assert.deepEqual(r.animated,r.beats);
  assert.deepEqual(r.full,r.off);
  assert.deepEqual(r.full,events.map(e=>(e.round!=null?'R'+e.round+' · ':'')+e.text));
  assert.deepEqual(r.beats,events.map(e=>e.text));
  assert.deepEqual(r.mini,events.filter(e=>['hit','path'].includes(e.kind)).map(e=>e.text));
  assert.equal(r.summary,r.plain);
  assert.equal(r.summary,events.at(-1).kind==='end'?'Zugbilanz · '+events.at(-1).text:'Zugbilanz');
  console.log(r.name,r.summary,JSON.stringify(r.beats),'animierte Treffer/Wege',r.mini.length);
 }
 assert.deepEqual(errors,[]);
 console.log('OK',browser.version());
}finally{await browser.close()}
