import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { book, recruit, train, trained, fight } from '../../tools/sim/k5/fixtures.mjs';
import { availableActions, validateActionSelection } from '../../src/action_input.js';
import { playerTurn } from '../../src/engine.js';
import { definePassive, gainPassive } from '../../src/passives.js';
import { applyEvent } from '../../src/state.js';
import { validateState } from '../../src/validate.js';
import { damagePreview, runCombat, orderedPhase } from '../../src/combat.js';
import { skillOf } from '../../src/content.js';
import { linkBook, linkOptions, linkRole, linkText, selectLink, linkNotes } from '../../src/v4/links.js';
import { acceptSkill, skillEvidence, skillDrafts, offerSkills } from '../../src/v4/skill_growth.js';
import { classPaths } from '../../src/v4/class_growth.js';
import { resultView } from '../../src/ui/model/combat_view.js';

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
