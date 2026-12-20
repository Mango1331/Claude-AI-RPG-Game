import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {Run,content as c} from './lab.mjs';
import {classWindow,standardWindow,outlook,studyWindow,practicePlan} from './path.mjs';
import {classOffer,classRenewal} from '../../../../src/v4/class_growth.js';
import {awardXp} from '../../../../src/progression.js';
import {fold} from '../../../../src/state.js';
const ids=s=>classWindow(s,c).offers.map(o=>o.id);
const tests={};
for(const [style,stat,expect] of [['quick','STR','offense'],['thrust','PER','precision'],['bolt','INT','arcane']]) {
    const a=new Run(style,88451,1);a.allocation={[stat]:5};a.jump(14);
    a.book(awardXp(a.sh,1340,c,'GD3 focus entry'));
    const f=a.strike(a.primary,'SHORT',1,{anchor:'rat'});
    assert.equal(a.sh.level,15);assert.deepEqual(f.pp,[]);
    const offers=classWindow(a.s,c);
    assert.deepEqual(ids(a.s),['class.e.'+expect,'class.e.endurance']);
    assert.ok(offers.offers[0].why.includes('potential'));
    assert.deepEqual(outlook(a.s,c),[]);
    tests[style]={stats:a.sh.stats,a0:standardWindow(a.s,c).offers.map(o=>o.id),
        d:offers.offers.map(o=>[o.id,o.why]),f};
    a.book(offers.events);a.native('#class choose class.e.'+expect);
    assert.equal(a.sh.evolution.direction,expect);a.replay();
}

// An L13 Mage wielding a longsword uses spells only. No credit for the sword
// itself. Three actual encounters after the postponed offer, then voluntary
// renewal through the unchanged system command and re-evaluation at safety.
const g=new Run('knight',817,13);
const chain=[];
for(let i=0;i<4;i++){chain.push(g.strike(g.primary,'MEDIUM',12,{anchor:'boar'}));g.recover();}
const before=ids(g.s);
assert.deepEqual(before,['class.e.arcane','class.e.endurance']);
g.book(classWindow(g.s,c).events);
assert.equal(g.native('#class later').events.length,0);
assert.equal(g.native('#class renew').events.length,0);
const checkpoint=g.events.length;
for(let i=0;i<3;i++){
    chain.push(g.strike('weapon.strike','SHORT',15,{anchor:'boar'}));
    assert.deepEqual(classOffer(g.s).options.map(o=>o.id),before);
    g.recover();
}
assert.ok(classRenewal(g.s,c).ok);
g.native('#class renew');
const now=ids(g.s);
assert.ok(now.includes('class.e.hybrid'));
g.book(classWindow(g.s,c).events);g.native('#class choose class.e.hybrid');
g.replay();
assert.equal(g.sh.evolution.direction,'hybrid');
assert.equal(g.native('#class renew').events.length,0);
assert.deepEqual(classOffer(fold(g.events.slice(0,checkpoint))).options.map(o=>o.id),before);
tests.renew={chain,before,now,newProof:outlook(g.s,c),accepted:g.sh.evolution.name,revision:true};

// Mastery by practice alone gives no combat pattern or free growth.
const p=new Run('quick',7401,15);
const plan=practicePlan(p.s,c,p.primary);
while(p.sh.skills[p.primary].prof<5) {
    assert.equal(p.practice(p.primary).pp,18);p.recover(1380);
}
assert.deepEqual(outlook(p.s,c),[]);
assert.equal(studyWindow(p.s,c).offers.length,0);
p.replay();
tests.practiceOnly={plan,prof:p.sh.skills[p.primary].prof,proof:outlook(p.s,c),offers:studyWindow(p.s,c).offers};
writeFileSync(new URL('checks.json',import.meta.url),JSON.stringify(tests,null,2)+'\n');
console.log('10 fixed encounters. Focus, delayed switch, revision and practice-only controls OK.');
