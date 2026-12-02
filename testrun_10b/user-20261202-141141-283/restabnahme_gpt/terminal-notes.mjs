// Independent review probes; no provider requests or product changes.
// node probes.mjs <engine> <runRoot> <calls.json>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import assert from 'node:assert/strict'; import { pathToFileURL } from 'node:url';
const engine=path.resolve(process.argv[2]), run=path.resolve(process.argv[3]);
const mod=f=>import(pathToFileURL(path.join(engine,f)).href);
const {loadProductContent}=await mod('tests/helpers.js');
const {campaign,say,inject,GO}=await mod('tests/v4/patch8_lib.js');
const {foldChat,rec}=await mod('src/host.js');
const {buildContext}=await mod('src/context.js');
const {contractReady}=await mod('src/v4/guild.js');
const {applyWorld}=await mod('src/v4/world.js');
const {worldPanel}=await mod('src/display.js');
const {boardFor,generateBoard}=await mod('src/v4/runtime.js');
const {runCommands}=await mod('src/commands.js');
const {validateState,scanChat}=await mod('src/validate.js');
const content=await loadProductContent();
const chat=fs.readFileSync(path.join(run,'originals/chat.jsonl'),'utf8').trim().split(/\r?\n/).map(x=>JSON.parse(x)).slice(1);
const calls=JSON.parse(fs.readFileSync(path.resolve(process.argv[4]),'utf8'));
const out={};const Q='quest.check_the_verge_boundary_stone';
for(const i of [16,22]){
 const s=foldChat(chat,i).state,raw=structuredClone(rec(chat[i]).extraction.raw);
 if(i===22)raw.deltas=raw.deltas.filter(d=>d.type!=='quest.ready');
 const w=applyWorld(structuredClone(s),content,raw,{msg:i,prose:chat[i].mes});
 const panel=String(worldPanel(s,content,{state:w.state,events:w.events,system:w.system,corrections:w.corrections})||'');
 out['originalM'+i]={at:w.state.scene.at,formal:contractReady(w.state,content,w.state.quests[Q],{c:true}).ok,readyLines:panel.split('\n').filter(l=>l.includes('QUEST READY FOR TURN-IN')),notes:w.state.quests[Q].notes,corrections:w.corrections};
}
{
 const s=foldChat(chat,11).state,need=boardFor(s,content,rec(chat[11]).interp?.commands||[{seq:1,type:'board.read'}],{c:true});
 let n=0;const b=await generateBoard(async()=>calls[11+Math.min(n++,1)].resp.choices[0].message.content,s,content,need);
 out.originalBoard={calls:n,listings:b.listings.map(l=>l.title),failed:b.failed||null};
}
assert.equal(out.originalM16.formal,false);assert.equal(out.originalM16.readyLines.length,0);assert.ok(out.originalM16.corrections.length);
assert.equal(out.originalM22.formal,true);assert.equal(out.originalM22.readyLines.length,1);assert.equal(out.originalBoard.calls,1);
const fixture=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(engine,'tests/v4/fixtures/user23_originals.json.gz'))));
out.fixture={};
for(const i of [11,16,22]){const r=fixture.records['m'+i];assert.deepEqual(r.state,foldChat(chat,i).state);if(i!==11)assert.deepEqual(r.raw,rec(chat[i]).extraction.raw);out.fixture['m'+i]=true;}
assert.deepEqual(fixture.records.m11.answers,calls.slice(11,13).map(c=>c.resp.choices[0].message.content));out.fixture.boardAnswers=true;
const hunt=i=>({title:`Cull the wolf at Farm ${i}`,client:`Farmer ${i}`,rank:'Novice',level:1,qtype:'minor',payout_cp:30,task:`Cull one wolf at Farm ${i}.`,desired_end_state:`The wolf at Farm ${i} is defeated.`,objectives:[{verb:'DEFEAT',what:'wolf',qty:1,unit:null,where:`Farm ${i}`}],proof:[],habitat:{species:'wolf',anchor:'wolf',min_level:1,max_level:1}});
const clear={title:'Skeletons in the Upper Galleries',client:'Temple Wardens of Alderwatch',rank:'Novice',level:1,qtype:'minor',payout_cp:60,task:'Clear level 1 of the Old Crown Catacombs.',desired_end_state:'Level 1 of the Old Crown Catacombs is clear.',objectives:[{verb:'DEFEAT',what:'restless skeletons',qty:null,unit:null,where:'Old Crown Catacombs, level 1'}],proof:[]};
const seal={family:'recover',title:'The Lost Survey Seal',client:'The Miller of Alderwatch',rank:'Novice',level:3,qtype:'standard',payout_cp:90,task:'Recover brass survey seal from the collapsed tally hut.',desired_end_state:'brass survey seal is back with its owner.',anchors:[{key:'a1',kind:'site',name:'the collapsed tally hut',parent:null,desc:null,scope:null},{key:'a2',kind:'object',name:'brass survey seal',desc:'an heirloom of the family',parent:null,scope:['a1']}],objectives:[{id:'o1',block:'REACH',anchor:'a1'},{id:'o2',block:'RECOVER',anchor:'a2'}],partial:{name:'the hut reached',needs:['o1']}};
content.rules.pulse.force={open:false};
const g=await campaign(content);inject(g,[{t:'guild.registered',d:{rank:'Novice',branch:'loc.alderwatch',power_rank:'F'}}]);const ask=g.llm;g.llm=async req=>req.purpose==='board'?JSON.stringify({listings:[hunt(1),hunt(2),hunt(3),clear],variable:seal,fallback_hunt:hunt(4)}):ask(req);
const hall='loc.alderwatch.guild_hall';
await say(g,'I go to the Guild hall and read the board',GO(hall,'I go to the Guild hall'),{type:'board.read',rank:null,quote:'read the board'});
await g.reply('He reads the board.',{expected:{1:{arrived:true,at:hall,with:null}},deltas:[]});
const q=Object.values(g.state().quests).find(q=>q.terms_v===2);
await say(g,'I take that contract',{type:'quest.accept',quest:q.id,quote:'I take that contract'});await g.reply('The clerk logs it.');
const hut=g.state().anchors[q.anchors.a1].place,ref=g.state().anchors[q.anchors.a2].reserved;
await say(g,'I go to the hut',GO(hut,'I go to the hut'));
await g.reply('He reaches the hut. Under a beam lies the brass survey seal.',{expected:{1:{arrived:true,at:hut,with:null}},deltas:[{seq:1,type:'object.new',name:'brass survey seal',kind:'item',qty:1,unit:null,holder:'here',for_quest:null,in:null,effect:null,equipment:null,teaches:null,anchor:ref}]});
await say(g,'I pick up the seal',{type:'take',object:ref,quote:'I pick up the seal'});
await g.reply('He pockets the survey seal. He has recovered it.',{expected:{1:{taken:true}},deltas:[{scene:null,seq:1,type:'quest.progress',quest:q.id,objective:'RECOVER brass survey seal',status:'done',depends_on:null},{scene:null,seq:2,type:'quest.ready',quest:q.id,note:'the survey seal is in his pocket',alternative:null,depends_on:['1']}]});
const mem=(s,extra={})=>{const x=buildContext(s,content,{c:true,input:'survey seal contract',...extra});return typeof x==='string'?x:x.text;};
const pickLines=s=>s.split('\n').filter(l=>/CONTRACT.*Survey Seal|Quest \(active.*Survey Seal|Outcome achieved|RECOVER brass survey seal: done/.test(l));
const met=g.state();assert.equal(contractReady(met,content,met.quests[q.id],{c:true}).ok,true);
out.recoverMet={notes:met.quests[q.id].notes,progress:met.quests[q.id].progress,context:pickLines(mem(met)),quests:runCommands(met,content,'#quests').panels};
// Only the item's holder is changed as a mechanical precondition (selling/handing over); no migration or text mutation.
inject(g,[{t:'object.moved',d:{id:ref,to:{loc:hut}}}]);
await say(g,'I look at the empty pocket');await g.reply('The seal is lying on the floor, no longer in his pocket.',{expected:{},deltas:[]});
const open=g.state();assert.equal(contractReady(open,content,open.quests[q.id],{c:true}).ok,false);
const errors=validateState(open,content);assert.deepEqual(errors,[]);
const folded=foldChat(JSON.parse(JSON.stringify(g.chat)));assert.deepEqual(folded.errors,[]);assert.deepEqual(folded.failures,[]);
const m=mem(open);out.recoverOpen={formal:contractReady(open,content,open.quests[q.id],{c:true}),validationErrors:errors,reloadedStateIdentical:JSON.stringify(folded.state)===JSON.stringify(open),notes:open.quests[q.id].notes,progress:open.quests[q.id].progress,context:pickLines(m),staleDoneInContext:m.includes('RECOVER brass survey seal: done'),staleOutcomeInContext:m.includes('Outcome achieved'),quests:runCommands(open,content,'#quests').panels,legacyContext:pickLines(mem(open,{contextPlan:false}))};

// Complete this same newly begun campaign normally; inspect the history view after the Guild takes the recovered item.
await say(g,'I take the seal back',{type:'take',object:ref,quote:'I take the seal back'});
await g.reply('He picks the brass seal up again.',{expected:{1:{taken:true}},deltas:[]});
const coinBefore=g.state().entities.pc.sheet.coin_cp;
await say(g,'I return to the Guild hall and turn in the contract',GO(hall,'I return to the Guild hall'),{type:'quest.turn_in',quest:q.id,quote:'turn in the contract'});
await g.reply('He returns to the Guild hall and hands in the seal; the clerk settles the contract.',{expected:{1:{arrived:true,at:hall,with:null}},deltas:[]});
const done=g.state();assert.equal(done.quests[q.id].status,'completed');
const paid=g.chat.flatMap(m=>rec(m)?.events||[]).filter(e=>e.t==='transaction.completed'&&e.d.quest===q.id);
assert.equal(paid.length,1);assert.equal(done.entities.pc.sheet.coin_cp-coinBefore,90);
out.completed={status:done.quests[q.id].status,holder:done.objects[ref].holder,payouts:paid.map(e=>e.d.cp),coinDelta:done.entities.pc.sheet.coin_cp-coinBefore,quests:runCommands(done,content,'#quests').panels,validationErrors:validateState(done,content)};

fs.writeFileSync(path.join(path.dirname(new URL(import.meta.url).pathname),'terminal-probe-results.json'),JSON.stringify(out,null,2)+'\n');
console.log(JSON.stringify(out,null,2));
assert.equal(out.recoverOpen.staleDoneInContext,false,'R1 remaining: formally open RECOVER objective still presented as done in narrator memory');
