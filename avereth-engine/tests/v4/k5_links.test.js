import test from 'node:test';
import assert from 'node:assert/strict';
import { Game, FIRST_MESSAGE, loadProductContent } from '../helpers.js';
import { book, recruit, train, trained, fight } from '../../tools/sim/k5/fixtures.mjs';
import { availableActions, validateActionSelection } from '../../src/action_input.js';
import { playerTurn } from '../../src/engine.js';
import { definePassive, gainPassive } from '../../src/passives.js';
import { character } from '../../tools/sim/combat.mjs';
import { Dice } from '../../src/rng.js';
import { deriveCharacter } from '../../src/derived.js';
import { learnSkill } from '../../src/skills.js';
import { scaleCreature } from '../../src/npcgen.js';
import { history } from '../../src/ui/stage/atelier/history.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { ensureCampaign, foldChat, rec } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { validateState } from '../../src/validate.js';
import { damagePreview, runCombat, orderedPhase, endEncounterEvents, joinHelper, skillAction } from '../../src/combat.js';
import { skillOf } from '../../src/content.js';
import { linkBook, linkOptions, linkRole, linkText, selectLink, linkNotes, linkReceipt } from '../../src/v4/links.js';
import { acceptSkill, skillEvidence, skillDrafts, offerSkills } from '../../src/v4/skill_growth.js';
import { classPaths } from '../../src/v4/class_growth.js';
import { preview, resultView } from '../../src/ui/model/combat_view.js';

const c=await loadProductContent(), reload=x=>JSON.parse(JSON.stringify(x));
const beast=['armored_beast',15,'ENGAGED','elite'];
const attack=(skill,target='foe0')=>({kind:'attack',skill,target});
const linkFor=(s,mode)=>linkText(s,c,'I use linked '+mode+'.');

test('K5.3 independent danger and fight, real growth, book, choice and replay',()=>{
    const setup=recruit(c),{s}=setup, initial=reload(s), log=[];
    for (const [i,name] of ['one','two','one','three','four'].entries()) {
        const {ctx,progress}=train(c,setup,i+1,name);
        log.push(...progress);
        const key=linkBook(s,c)[0];
        assert.equal(!!key.key,i>=3);
        assert.equal(key.active,false);
        const ledger=s.growth.links[key.origin];
        assert.equal(ledger.proofs.length,[1,2,2,3,3][i]);
        assert.equal(ledger.proofs[0].targetRef,'one0');
        assert.equal(ledger.proofs[0].actions.length,2);
        assert.ok(ledger.proofs[0].actions.every(a=>a.paid>0 && a.base>0));
        assert.equal(classPaths(s).find(x=>x.id==='hybrid').earned,i>=1);
        assert.deepEqual(linkNotes(s,c,ctx.enc,()=>null),[]);
        if (!key.key) assert.ok(!selectLink(s,c,key.origin).event);
    }
    const key=linkBook(s,c)[0].key;
    assert.ok(playerTurn(s,c,'#skills').command.panels.join().includes('#skills link '+key));
    const a=playerTurn(s,c,'#skills link '+key);
    assert.deepEqual(a.events.map(e=>e.t),['growth.linked']);
    assert.equal(a.state.turn,s.turn);
    assert.deepEqual(a.state.clock,s.clock);
    assert.equal(linkBook(a.state,c)[0].active,true);
    const off=playerTurn(reload(a.state),c,'#skills link off');
    assert.equal(linkBook(off.state,c)[0].active,false);
    assert.deepEqual(s.entities.pc.sheet,off.state.entities.pc.sheet);
    book(initial,{events:reload([...log,...a.events,...off.events])});
    assert.deepEqual(reload(initial),reload(off.state));
    assert.deepEqual(validateState(off.state,c),[]);
});

test('FP-06 · a repeated pack cannot hide a new danger in the same fight, in either order',()=>{
    const {s,ids}=recruit(c), wolf=['wolf',13,'MEDIUM'];
    const battle=(seed,name,order,pack)=>{
        const x=fight(c,s,seed,order.map(()=>wolf),name);
        for (const i of pack) Object.assign(x.state.entities[name+i],{group:'pack',dangerBirth:'first0'});
        for (const i of order) for (const skill of ids) {
            const r=runCombat(x,{phase:[attack(skill,name+i)]});
            assert.ok(!r.illegal,r.illegal);
            assert.ok(r.records[0].strikes[0].final>0);
        }
        assert.equal(x.enc.defeated.length,order.length);
        return endEncounterEvents(x.state,c,x.enc).events.find(e=>e.t==='growth.noted');
    };
    const first=battle(701,'first',[0],[0]);
    assert.equal(first.d.links[0].sourceRef.sourceId,'first0');
    applyEvent(s,first);
    for (const order of [[0,1],[1,0]]) {
        const second=battle(100,'t',order,[0]);
        assert.deepEqual(second.d.links?.map(n=>n.targetRef),['t1']);
        const saved=reload(s);
        applyEvent(saved,reload(second));
        assert.deepEqual(saved.growth.links[first.d.links[0].pairKey].proofs.map(p=>p.targetRef),['first0','t1']);
    }
    assert.ok(!battle(100,'t',[0,1],[0,1]).d.links);
    assert.equal(battle(100,'t',[0,1],[]).d.links.length,1);
});

test('K5.3 no pair across targets, empty HP damage, major interruption or combination',()=>{
    const {s,ids}=recruit(c);
    for (const key of ['target','barrier','interruption','combo']) {
        const x=fight(c,s,123,[beast,beast]);
        if (key==='barrier') x.enc.combatants.foe0.current.effects.push({kind:'barrier',hp:200});
        const r=runCombat(x,attack(ids[0]));
        if (key==='barrier') assert.ok(r.records[0].strikes[0].absorbed);
        if (key==='interruption') runCombat(x,{kind:'hold'});
        const next=runCombat(x,attack(ids[1],key==='target'?'foe1':'foe0'));
        assert.ok(!next.illegal,next.illegal);
        if (key==='combo') {
            assert.equal(Object.keys(x.enc.pp.linkNotes).length,1);
            assert.deepEqual(linkNotes(s,c,x.enc,()=>({base:ids[0]})),[]);
        } else assert.ok(!x.enc.pp.linkNotes);
    }
    const weapon=skillOf(c,ids[0],s);
    for (const invalid of [{weapon_attack:true},{basic:true},{item:true},{strikes:2},
        {effects:[{kind:'area'}]},{cost:{amount:0,resource:'sta'}},{cost:{amount:3,resource:'mp'}}])
        assert.equal(linkRole({...weapon,...invalid}),null);
    assert.equal(linkRole(c.skills.get('mage.thunderstone')),'spell');
    assert.equal(c.skills.get('mage.thunderstone').attack.damage_type,'physical');
});

function opening(setup,index=0) {
    const {s,ids}=setup;
    const x=fight(c,s,123,[beast]);
    const began=playerTurn(x.state,c,'Open',{intent:attack(ids[index]),c:true});
    const saved=reload(began.state);
    assert.equal(saved.encounter?.link?.nextSkill,ids[1-index]);
    assert.deepEqual(validateState(saved,c),[]);
    return saved;
}
for (const bow of [false,true]) test('K5.4 full linked phase, save, HUD, text, replay · '+(bow?'bow':'blade'),()=>{
    const setup=trained(c,bow,bow?'hybrid':'offense');
    for (const i of [0,1]) {
        const s=opening(setup,i), enc=s.encounter;
        assert.equal(availableActions(s,c).actions.filter(x=>x.link).length,2);
        assert.equal(selectLink(s,c,'off').event,undefined);
        const normal=playerTurn(reload(s),c,'normal',{intent:attack(setup.ids[1-i]),c:true});
        assert.ok(!normal.state.encounter.link);
        const ordinary=normal.outcome.records[0];
        for (const mode of ['pierce','ward']) {
            const sel=linkFor(s,mode);
            const view=validateActionSelection(sel,s,c);
            assert.ok(view.ok,view.reason);
            const p=orderedPhase({state:s,content:c,enc,c:true},view.mapped.intent.phase,{preview:true});
            assert.equal(p.records.length,1);
            assert.deepEqual(view.preview.costs,[p.records[0].cost,p.records[0].bonusCost]);
            assert.equal(p.records[0].phase_slot,'whole');
            assert.equal(damagePreview(enc,c,sel.target,s,{link:sel.link}).length,1);
            const spoken=mode==='ward'?'Ich nutze verknüpften Schutz.':'I use linked pierce.';
            const r=playerTurn(reload(s),c,spoken,{c:true});
            const hud=playerTurn(reload(s),c,spoken,{c:true,intent:view.mapped.intent});
            assert.deepEqual(r.events,hud.events);
            const hits=r.outcome.records.filter(a=>a.actor==='pc');
            assert.equal(hits.length,1);
            const hit=hits[0], strike=hit.strikes[0];
            assert.equal(hit.strikes.length,1);
            assert.deepEqual(hit.cost,ordinary.cost);
            assert.equal(hit.bonusCost.resource,i?'mp':'sta');
            assert.equal(hit.bonusCost.before-hit.bonusCost.after,2);
            assert.equal(hit.link.mode,mode);
            if (mode==='pierce') {
                assert.ok(strike.link_bonus>0 && strike.link_bonus<=6);
                assert.ok(strike.final>ordinary.strikes[0].final && strike.final<=ordinary.strikes[0].final+6);
            } else {
                assert.equal(strike.final,ordinary.strikes[0].final);
                assert.equal(hit.link.cap,6);
                assert.equal(r.outcome.records.flatMap(a=>a.strikes||[]).filter(h=>h.target==='pc').reduce((n,h)=>n+h.absorbed,0),6);
            }
            assert.ok(!r.state.encounter.link);
            assert.deepEqual(validateState(r.state,c),[]);
            const folded=reload(s);
            book(folded,{events:reload(r.events)});
            assert.deepEqual(reload(folded),reload(r.state));
            const timeline=resultView(r.state,1,{events:r.events,before:s}).timeline;
            assert.equal(timeline.filter(e=>e.kind==='hit' && e.actor==='pc').length,1);
            assert.equal(timeline.find(e=>e.link).link.mode,mode);
            assert.ok(!validateActionSelection(sel,folded,c).ok);
        }
    }
});

test('FP-03/06 · linked and transferred wards share one clock, value and source after renewal',()=>{
    const s=opening(trained(c)), enc=s.encounter, helper='npc.ise';
    const mage=character(c,{class:'mage',level:15,skills:['mage.arcane_ward','mage.arcane_bolt']});
    s.entities[helper]={id:helper,kind:'npc',name:'Ise',status:'alive',sheet:mage.entities.pc.sheet,at:s.scene.at};
    s.scene.present.push(helper);
    s.scene.positions[helper]={band:'SHORT',cover:'none'};
    joinHelper(enc,s,c,{id:helper,via:'agreement'},{c:true});
    const ctx={state:s,content:c,enc,c:true,dice:Dice.from(s)};
    const protect=()=>skillAction(ctx,helper,'mage.arcane_ward',{target:'pc'});
    const barriers=()=>enc.combatants.pc.current.effects.filter(e=>e.kind==='barrier');
    const old=protect().protection;
    assert.ok(old.value>6);
    const selection=linkFor(s,'ward'), before=reload(s);
    const draft=preview(s,'r',c,{base_revision:'r',scene:s.scene.at,encounter:enc.id,selection});
    assert.equal(draft.status,'legal',draft.reason);
    const [projected]=draft.protection;
    assert.deepEqual([projected.family,projected.rest,projected.longer],['ward',old.value,true]);
    assert.match(availableActions(s,c).actions.find(a=>a.link?.mode==='ward').label,/replaces/);
    assert.deepEqual(reload(s),before);
    const {mapped}=validateActionSelection(selection,s,c);
    const hit=orderedPhase(ctx,mapped.intent.phase).records[0];
    assert.match(linkReceipt(hit),/replaces/);
    assert.deepEqual(hit.link.replaces,{rest:old.value,longer:true});
    assert.deepEqual(barriers().map(e=>[e.family,e.hp,e.source,e.effectId]),[['ward',6,'pc',hit.link.effectId]]);
    assert.notEqual(hit.link.effectId,old.effectId);
    // A fresh stronger helper Ward also replaces the link, even on an earlier save.
    const linked=reload(barriers()[0]);
    for (const family of ['ward','linked_ward']) {
        enc.combatants.pc.current.effects=[{...linked,family}];
        const fresh=protect().protection;
        assert.equal(fresh.replaces.rest,6);
        assert.deepEqual(barriers().map(e=>[e.family,e.hp,e.source,e.effectId]),[['ward',old.value,helper,fresh.effectId]]);
    }
});

test('FP-06 · no benefit from renewing a stronger ward on the same clock, no price or lost window',()=>{
    const s=opening(trained(c)), enc=s.encounter;
    const selection=linkFor(s,'ward');
    const {mapped}=validateActionSelection(selection,s,c);
    enc.combatants.pc.current.effects.push({kind:'barrier',family:'ward',source:'pc',recipient:'pc',hp:8,value:9,
        expires:'start_of_source_next_turn',round:enc.round});
    const dice=Dice.from(s), n=dice.n, before=reload(s);
    assert.deepEqual(availableActions(s,c).actions.filter(a=>a.link).map(a=>a.link.mode),['pierce']);
    assert.match(validateActionSelection(selection,s,c).reason,/Already protected/);
    assert.match(orderedPhase({state:s,enc,content:c,c:true,dice},mapped.intent.phase).illegal,/Already protected/);
    assert.equal(dice.n,n);
    assert.deepEqual(reload(s),before);
    enc.combatants.pc.current.effects.at(-1).hp=1;
    const next=validateActionSelection(selection,s,c);
    assert.ok(next.ok,next.reason);
    assert.deepEqual(next.preview.link.replaces,{rest:1,longer:false});
});

test('K5.4 invalid or interrupted use never spends the open choice or RNG',()=>{
    const s=opening(trained(c),1);
    const a=linkFor(s,'pierce');
    const before=reload(s);
    for (const edit of [t=>t.encounter.combatants.pc.current.sta=0,t=>t.encounter.combatants.pc.current.mp=0,
        t=>t.encounter.combatants.foe0.current.peace=true,t=>t.scene.concealed=['foe0'],
        t=>t.encounter.line.x.foe0+=3,t=>t.encounter.link.window='old',
        t=>t.skill_defs[t.encounter.link.sourceSkill].attack.base++]) {
        const t=reload(s);
        edit(t);
        const copy=reload(t);
        assert.ok(!validateActionSelection(a,t,c).ok);
        const r=playerTurn(t,c,'stale',{c:true,intent:{...a,phase:[a]}});
        assert.deepEqual(r.events,[]);
        assert.deepEqual(reload(r.state),copy);
    }
    for (const b of [{kind:'skill',skill:'warrior.guard'},{kind:'move',dir:'closer',target:'foe0'},
        {kind:'switch_weapon',object:'x'},{kind:'refill'}]) {
        const r=playerTurn(s,c,'too much',{c:true,intent:{...a,phase:[b,a]}});
        assert.deepEqual(r.events,[]);
        assert.deepEqual(reload(r.state),before);
    }
    for (const intent of [{kind:'skill',skill:'warrior.guard'},{kind:'hold'},{kind:'flee'}]) {
        const r=playerTurn(s,c,'decline',{c:true,intent});
        assert.ok(!r.state.encounter?.link);
    }
    applyEvent(s,{t:'scene.concealed',d:{ids:['foe0']}});
    applyEvent(s,{t:'scene.concealed',d:{ids:[]}});
    assert.ok(!s.encounter.link);
});

test('K5.4 effective cost reduction changes neither fixed fee nor ward strength',()=>{
    const setup=trained(c), {s}=setup;
    const ward=()=>playerTurn(opening(setup),c,'I use linked ward.',{c:true}).outcome.records[0];
    const a=ward();
    const p={id:'dyn.passive_economy',name:'Clear Mind',description:'Lower spell cost.',origin:{kind:'stone'},
        scope:'always',rank:'F',quality:'ordinary',effects:[{kind:'cost_reduction',resource:'mp',pct:5}]};
    book(s,definePassive(s,c,p));
    book(s,gainPassive(s,c,'pc',p.id));
    const b=ward();
    assert.ok(a.cost.amount>b.cost.amount);
    assert.equal(a.bonusCost.amount,b.bonusCost.amount);
    assert.equal(a.link.cap,b.link.cap);
});

test('FP-06 real evolutions retain proven origin, require consent, invalidate old revisions',()=>{
    const setup=trained(c), {s,ids}=setup;
    const earned=linkBook(s,c)[0];
    const originalClass=reload(s.entities.pc.sheet.evolution);
    for (const i of [0,1]) {
        const id=ids[i], old=linkBook(s,c)[0];
        applyEvent(s,{t:'skill.progress',d:{id:'pc',skill:id,to:{prof:5,pp:0}}});
        for (const f of ['one','two']) applyEvent(s,{t:'growth.noted',d:{fight:f+id,marks:{[id]:{prof:5,patterns:[]}}}});
        book(s,{events:skillEvidence(s,c)});
        book(s,offerSkills(s,c,skillDrafts(s,c)));
        const offer=s.decisions.find(d=>d.replaces===id);
        assert.ok(offer);
        book(s,acceptSkill(s,c,offer.id));
        ids[i]=offer.skill.id;
        const current=linkBook(reload(s),c)[0];
        assert.ok(current.key && !current.active);
        assert.equal(current.origin,earned.origin);
        assert.notEqual(current.key,old.key);
        assert.ok(!selectLink(s,c,old.key).event);
        applyEvent(s,selectLink(s,c,current.key).event);
        const opened=opening(setup);
        const choice=linkOptions(opened,c)[0];
        assert.equal(choice.cap,i?10:6);
        assert.equal(choice.bonusCost.amount,i?3:2);
        assert.deepEqual(reload(s.entities.pc.sheet.evolution),originalClass);
    }
    s.skill_defs[ids[0]].strikes=2;
    const dormant=linkBook(s,c)[0];
    assert.ok(!dormant.active && !dormant.key);
    assert.match(dormant.note,/Dormant/);
});

test('K5 host · three free hunts, select without advancing time, reload, speak and refold',async()=>{
    const game=new Game(c,{seed:7});
    game.turn('Warrior');
    game.turn('Heavy Slash + Guard');
    const s=game.state, sheet=s.entities.pc.sheet;
    const add=events=>events.forEach(e=>{game.log.push(e);applyEvent(s,e);});
    const ids=['warrior.heavy_slash','mage.arcane_bolt'];
    add(learnSkill(s,c,'pc',ids[1]).events);
    function encounter(n,anchor) {
        const id='trial'+n, d=deriveCharacter(sheet,c);
        const profile=scaleCreature(c.anchors.get(anchor),sheet.level,'elite',c);
        add([['hp',d.maxHp],['sta',d.maxSta],['mp',d.maxMp]].map(([resource,value])=>({t:'resource.changed',d:{id:'pc',resource,value}})));
        add([{t:'entity.created',d:{entity:{id,anchor,kind:'creature',species:anchor,profile,name:'Beast',status:'alive',location:s.scene.location}}},
            {t:'scene.entered',d:{id,band:'ENGAGED',cover:'none'}},{t:'scene.awareness',d:{id,level:'aware'}}]);
        let i=0;
        do {
            assert.ok(i<10);
            const r=playerTurn(s,c,'Hunt',{intent:attack(ids[i++%2],id),c:true});
            assert.ok(r.outcome?.records?.some(a=>a.actor==='pc'),r.outcome?.illegal);
            add(r.events);
            if(n===4)break;
        } while (s.encounter);
        game.check();
    }
    for (let n=1;n<4;n++) encounter(n,'boar');
    assert.ok(sheet.level>1 && sheet.skills[ids[0]].pp>0);
    const chat=[{mes:FIRST_MESSAGE,is_user:false,extra:{}}];
    ensureCampaign(chat,c,{seed:7});
    rec(chat[0]).events=reload(game.log);
    const send=async(log,mes)=>{
        log.push({mes,is_user:true,extra:{}});
        const r=await prepareGenerationAsync(log,c,{settings:{planner:true}});
        assert.ok(!r.notice,r.notice);
        assert.deepEqual(foldChat(log).errors,[]);
        return rec(log.at(-1)).events;
    };
    const active=await send(chat,'#skills link '+linkBook(s,c)[0].key);
    assert.deepEqual(active.map(e=>e.t),['growth.linked']);
    const index=game.log.length;
    add(active);
    encounter(4,'armored_beast');
    const ready=reload(chat);
    ready.push({mes:'Another foe.',is_user:false,extra:{avereth:{v:2,events:reload(game.log.slice(index+1))}}});
    const before=foldChat(ready).state;
    assert.ok(before.encounter?.link);
    const receipts=await send(ready,'I use linked ward.');
    const hit=receipts.find(e=>e.t==='outcome.recorded').d.outcome.records[0];
    assert.equal(hit.link.mode,'ward');
    const refold=foldChat(reload(ready)).state;
    assert.deepEqual(validateState(refold,c),[]);
    assert.ok(!refold.encounter?.link);
    const journal=history({chat:ready,content:c,state:refold});
    assert.equal(journal.rows.filter(row=>row.source==='growth.noted').length,3);
    assert.equal(journal.rows.filter(row=>row.source==='growth.linked').length,1);
});

test('K5.4 actual weapon swap spends the opportunity but preserves the learned pair',()=>{
    const setup=trained(c,true);
    setup.s.entities.pc.sheet.inventory.starter_dagger=1;
    const s=opening(setup,1), choice=linkFor(s,'ward');
    const swap={id:'draw',kind:'switch_weapon',object:'item.starter_dagger'};
    const checked=validateActionSelection(swap,s,c);
    assert.ok(checked.ok,checked.reason);
    const r=playerTurn(s,c,'Draw dagger',{intent:checked.mapped.intent,c:true});
    assert.ok(r.outcome.records.some(a=>a.kind==='switch_weapon'));
    assert.ok(!r.state.encounter.link);
    assert.ok(!validateActionSelection(choice,r.state,c).ok);
    assert.ok(linkBook(r.state,c)[0].active);
    assert.ok(!validateActionSelection({...attack(setup.ids[0]),id:'bow'},r.state,c).ok);
});
