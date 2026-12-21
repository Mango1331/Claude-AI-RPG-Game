import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
const load=p=>import(resolve(p));
const {foldChat}=await load('src/host.js');
const {loadProductContent}=await load('tests/helpers.js');
const {applyEvent}=await load('src/state.js');
const {playerTurn}=await load('src/engine.js');
const {applyWorld,assertOwnership}=await load('src/v4/world.js');
assertOwnership(true);
const {parseExtraction}=await load('src/v4/extract.js');
const {validateState}=await load('src/validate.js');
const {partyControl,partyControls}=await load('src/v4/party_actions.js');
const {buildContext}=await load('src/context.js');
const {turnPanel}=await load('src/display.js');
const {peopleOf}=await load('src/v4/catalog.js');
const {momentsWith}=await load('src/knowledge.js');
const c=await loadProductContent(),base=process.argv.includes('--base');
const path=name=>resolve(process.argv[2]||'/workspace/explorer/testrun_10b','openrouter-20261221-'+name);
const get=(d,n)=>gunzipSync(readFileSync(path(d)+'/kampagnen/'+n+'/tape.jsonl.gz.raw.jsonl.gz')).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const fold=(chat,i)=>foldChat(chat.slice(0,i+1)).state;
const reload=s=>JSON.parse(JSON.stringify(s));
function book(s,events){for(const e of reload(events))applyEvent(s,e);return s}
const valid=s=>assert.deepEqual(validateState(s,c),[]);
const log=x=>console.log(JSON.stringify(x));
const refold=(before,r)=>{
    const after=book(reload(before),r.events);
    assert.deepEqual(after,reload(r.state));
    valid(after);
    return after;
};
const ford=get('narrator-lore','Ford'),d2='d2-extractor';
const run=(name,chat,m,parse=false)=>{
 const pre=fold(chat,m-1),prose=chat[m].mes;
 let raw=chat[m].extra.avereth.extraction.raw,invalid=[];
 if(parse) {
  const x=JSON.parse(readFileSync(path(d2)+'/labor/'+name+'/Ford26.json','utf-8'));
  const ids={places:Object.keys(pre.places), quests:Object.keys(pre.quests), objects:Object.keys(pre.objects)};
  const parsed=parseExtraction(x.response.choices[0].message.content,c.deltaVocab,ids,pre.last.outcome.expected_keys||{},{state:pre});
  raw=parsed.value;invalid=parsed.rejected;
 }
 const r=applyWorld(pre,c,raw,{msg:m,prose,invalid});
 const s=refold(pre,r);
 const moves=raw.deltas.filter(d=>d.type==='object.move');
 const memories=s.memories.slice(pre.memories.length).filter(m=>m.kind==='narrated');
 const facts=r.events.filter(e=>e.t==='fact.asserted'&&moves.some(d=>e.d.fact.o===d.object)).map(e=>[e.d.fact.p,e.d.fact.o]);
 const party=moves.map(d=>[d.object,d.to,s.objects[d.object]?.holder.entity]);
 log({name,m,refoldOK:true,party,memories:memories.map(m=>m.text),facts,regards:memories.filter(m=>m.regard).map(m=>m.regard.note),rejected:r.rejected.map(t=>[t.type,t.rule]),corrections:r.corrections});
 for(const d of moves)assert.deepEqual(s.objects[d.object].holder,pre.objects[d.object].holder);
 assert.equal(s.entities.pc.sheet.gold,pre.entities.pc.sheet.gold);
 if(base)return;
 assert.ok(r.corrections.some(l=>l.includes('NO HANDOVER')));
 if(m===50)assert.equal(memories[0].text,'Counts him as an equal after the thorn runner kill');
 else {
  assert.deepEqual(memories,[]);
  assert.deepEqual(facts,[]);
 }
};
for (const n of ['H','MIN','X','L8'])run(n,ford,26,true);
run('Iris',get(d2,'Iris'),28);
run('Wren',get(d2,'WrenRR'),50);
const f=get('open-world-gameplay','Flint'),friend='npc.foray.22';
const b=fold(f,102);
const retreat=playerTurn(b,c,f[103].mes,{intent:{kind:'flee',together:true},c:true});
let s=refold(b,retreat);
const foe=s.party.members[friend].lastContact.danger[0];
assert.deepEqual(retreat.outcome.ended.escaped,['pc']);
assert.equal(retreat.outcome.records.at(-1).escape.roll,65);
log({Flint:103,lastContact:s.party.members[friend].lastContact,panel:turnPanel(s,c),memory:momentsWith(s,friend).at(-1),arrival:peopleOf(s,c,s.scene.at).find(p=>p.id===friend)?.line});
for(let i=104;i<=118;i++){
    const m=f[i],rec=m.extra.avereth,raw=rec?.extraction?.raw;
    if(m.is_user||!raw) {
        s=book(reload(s),rec?.events||[]);
        valid(s);
    } else {
        const x=applyWorld(s,c,raw,{msg:i,prose:m.mes});
        s=refold(s,x);
        if(i===108 && !base)assert.ok(x.rejected.some(r=>r.rule==='engine_owned_combat'));
        log({Flint:i,reapplied:true,at:s.scene.at,present:s.scene.present,rejected:x.rejected.map(t=>t.rule),snaps:x.snaps,corrections:x.corrections});
    }
    assert.ok(!s.scene.present.includes(friend));
    assert.equal(s.party.members[friend].mode,'wait');
}
assert.ok(s.scene.present.includes(foe));
assert.equal(s.entities[foe].profile.hp,360);
const late=applyWorld(s,c,{expected:{},deltas:[{type:'memory',seq:1,text:'They fled together.',who:['pc',friend],imp:8},{type:'learn',seq:2,who:friend,how:'rumor',s:'pc',p:'fled_with',o:friend}]},{msg:119,prose:'They fled together.'});
const after=refold(s,late);
log({Flint:'Kontrolle in Folgezug',shared:momentsWith(after,friend).slice(momentsWith(s,friend).length),facts:late.events.filter(e=>e.t==='knowledge.gained'&&e.d.who===friend).length,unit:'Originalstand M118, künstlicher Gegenfall',rejected:late.rejected.map(t=>t.rule)});
if(!base){
 assert.deepEqual(momentsWith(after,friend),momentsWith(s,friend));
 assert.deepEqual(after.knowledge[friend],s.knowledge[friend]);
}
const hit={kind:'attack',skill:'mage.flame_lance',target:foe};
const step=(s,intent)=>refold(s,playerTurn(s,c,'',{intent,c:true}));
let a=reload(s);
for(let i=0;i<8;i++){
    a=step(a,hit);
    if(!a.encounter)break;
}
assert.equal(a.entities.pc.status,'dead');
assert.ok(!a.scene.present.includes(friend));
const again=step(step(s,hit),{kind:'flee'});
log({Flint:'unveränderte Kampfwerte',wiederholteAngriffe:a.entities.pc.status,alternativErneuteFlucht:again.last.outcome.ended?.pc_escaped,pcHP:again.entities.pc.sheet.hp,osric:again.scene.present.includes(friend)});
assert.ok(!again.scene.present.includes(friend));
const branch=reload(s);
branch.entities[foe].profile.hp=1;
const won=step(branch,hit);
assert.equal(won.entities[foe].status,'dead');
assert.ok(won.scene.present.includes(friend));
assert.equal(won.party.members[friend].mode,'wait');
if(!base){
 assert.equal(won.party.members[friend].lastContact,null);
 assert.equal(won.memories.filter(m=>m.kind==='reunion').length,1);
 assert.match(turnPanel(won,c),/Osric reunited/);
 const context=buildContext(won,c,{outcome:won.last.outcome}).text;
 assert.match(context,/Osric reunited after this fight/);
 assert.doesNotMatch(context,/Osric.*not with Alaric/i);
}
const follow=partyControls(won,c).find(x=>x.act==='follow' && x.ref===friend);
assert.ok(follow);
const result=await partyControl(won,c,{...follow,source:'#party follow '+friend});
const together=book(reload(won),result.events);
valid(together);
assert.equal(together.party.members[friend].mode,'follow');
assert.equal(together.party.members[friend].lastContact,null);
assert.equal(s.entities[friend].sheet.xp,together.entities[friend].sheet.xp);
log({Flint:'Kontrollzweig mit 1 Boss-HP vor dem Angriff',present:won.scene.present,mode:won.party.members[friend].mode,action:follow,after:together.party.members[friend].mode,osricXP:together.entities[friend].sheet.xp,panel:turnPanel(won,c),context:buildContext(won,c,{outcome:won.last.outcome}).text.split('\n').filter(l=>l.includes('Osric')).map(l=>l.slice(0,320)),last:momentsWith(won,friend).at(-1)});
