// Regressionen am tatsächlich ausgelieferten Browser-Bündel.
const assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm');
const p=__dirname+'/../prototypen/';
global.window=global;
require(p+'js/replay.js');
require(p+'engine/chats.js');
vm.runInThisContext(fs.readFileSync(p+'engine/avereth_engine_289.js','utf8'));
(async()=>{
  const {E,V}=await AverethEngine.boot(), c=AVERETH_CHATS.user30;
  const s=i=>E.foldChat(c,i).state, input=i=>c[i].extra.avereth_action_input;
  const test=(i,selection,chat=c.slice(0,i))=>Replay.matches(chat,c,selection,c[i].mes,E.actionPrefix(chat));
  const attack=input(43).selection;
  assert.ok(test(43,{...attack,id:'neue UUID'}));
  for (const change of [{approach:true},{move_target:'x'},{target:'x'},{aim:'target'},{band:'SHORT'},{object:'x'},{future:true}])
    assert.equal(test(43,{...attack,...change}),false);
  assert.equal(test(43,null),false);
  const chat=structuredClone(c.slice(0,43));chat[1].mes='Rogue';assert.equal(test(43,attack,chat),false);
  for(const kind of ['use','phase']){
    const selection=kind==='phase'?{kind,steps:[attack,{kind:'move',dir:'away'}]}:{kind,object:'a'};
    const original=structuredClone(c.slice(0,45));original[43].extra.avereth_action_input.selection=selection;
    const matches=sel=>Replay.matches(c.slice(0,43),original,sel,null,E.actionPrefix(c.slice(0,43)));
    assert.ok(matches(selection));
    if(kind==='use')assert.ok(!matches({...selection,object:'b'}));
    else for(const steps of [[...selection.steps].reverse(),[attack],[attack,{kind:'sidestep'}],[attack,{kind:'move',dir:'closer'}]])
      assert.ok(!matches({kind,steps}));
  }
  const phase=input(181).selection;
  assert.ok(test(181,phase));
  assert.ok(!test(181,{...phase,steps:[...phase.steps].reverse()}));
  assert.ok(!test(181,{...phase,steps:[{...phase.steps[0],dir:'away'},phase.steps[1]]}));
  const offer=input(59).selection;
  assert.ok(test(59,offer));
  for(const change of [{party:'x'},{total_gold:0},{terms:[]},{rows:[{id:'xx',units:1},offer.rows[1]]}])
    assert.ok(!test(59,{...offer,...change}));
  console.log('✓ Präfix, Freitext, Nebenaktionen, Bewegung, Gegenstände und Handel');
  const fight=s(43), id='mon.cregoblin_band_ford_4';
  fight.scene.concealed=[id];
  const events=structuredClone(E.rec(c[41]).events);
  const out=events.find(e=>e.t==='outcome.recorded').d.outcome;
  const show=()=>[V.situation(c,43,fight),V.checkSelection(fight,attack),V.outcomeOf(events,fight)];
  const before=show();
  assert.ok(!JSON.stringify([before[0].combat,before[0].people,before[1],before[2]]).includes(id));
  assert.equal(before[1].targets.length,3);
  assert.ok(!V.checkSelection(fight,{...attack,target:id}).ok);
  assert.ok(!/raw_text|Raw =|ATK|steps|defense|init"/.test(JSON.stringify(before[2])));
  fight.entities[id].name='SECRET';fight.encounter.combatants[id].label='SECRET';
  fight.encounter.combatants[id].current.hp=999;
  fight.encounter.combatants[id].fixed.max_hp=1000;
  fight.encounter.order=[...fight.encounter.order.filter(x=>x!==id),id];
  out.started.order='SECRET';out.board.labels[id]='SECRET';out.next='SECRET';
  out.records.find(x=>x.actor===id).skill_name='SECRET';
  out.records.find(x=>x.actor==='pc').strikes.find(x=>x.target===id).final=999;
  assert.deepEqual(show(),before);
  fight.scene.concealed=[];
  assert.ok(V.combatView(fight).figures.some(f=>f.id===id));
  assert.equal(V.checkSelection(fight,attack).targets.length,4);
  assert.ok(V.combatView(s(95)).pc.hp>0);
  console.log('✓ Verborgene Figur, Initiative, Vorschau, Log, Film, Enthüllung, eigener Schleichstatus');
  const inn=s(59), party=offer.party, e=inn.entities[party], role=Object.values(inn.facts).find(f=>f.s===party&&f.p==='occupation');
  e.known_name='';role.visibility='private';delete inn.knowledge.pc[role.id];
  const labels=()=>[V.situation(c,59,inn),V.peopleBook(inn),V.tradeDraft(inn,offer),V.tradeDraft(inn,{kind:'trade.ask',party})];
  const a=labels();assert.ok(a[2].ok && a[3].ok);
  e.name='SECRET';role.o='SECRET';e.role='SECRET';e.namesake_of='other';
  assert.deepEqual(labels(),a);
  assert.ok(!JSON.stringify(labels()).includes('SECRET'));
  inn.scene.concealed=[party];
  assert.ok(!V.tradeDraft(inn,offer).ok && !V.tradeView(inn).partners.some(p=>p.id===party));
  assert.equal(V.peopleBook(inn).find(p=>p.id===party).present,false);
  inn.scene.concealed=[];role.visibility='public';assert.equal(V.peopleBook(inn).find(p=>p.id===party).role,'SECRET');
  assert.equal(V.chronicle(c,14).at(-1).reply,null);
  console.log('✓ Personenbuch, Handelstexte, Chronik und positive Kontrollfälle');
})().catch(err=>{console.error(err.message.slice(0,900),err.stack.split('\n').at(-1));process.exitCode=1});
