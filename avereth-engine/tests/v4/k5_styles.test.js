import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { advancePp, defineSkill, learnSkill, promotionPp } from '../../src/skills.js';
import { composeSkill, developSkill, guardedStyle } from '../../src/skill_composer.js';
import { passiveSnapshot, skillCostAmount } from '../../src/passives.js';
import { skillOf } from '../../src/content.js';
import { acceptSkill, declineSkill, offerSkills, skillEvidence, skillDrafts } from '../../src/v4/skill_growth.js';

const c = await loadProductContent();
const reload = s => JSON.parse(JSON.stringify(s));
const book = (s,events) => events.forEach(e=>applyEvent(s,e));

function fixture(tags, collision=false) {
    const g = new Game(c,{seed:935});
    g.turn('Rogue');
    g.turn('Evasive Step + Fan of Blades');
    const s = g.state, sheet=s.entities.pc.sheet;
    sheet.level = 15;
    function learn(def) {
        const d=defineSkill(s,c,def);
        assert.deepEqual(d.errors,[]);
        book(s,d.events);
        book(s,learnSkill(s,c,'pc',def.id).events);
    }
    const {def} = composeSkill(s,c,{fn:'strike',tags,origin:{kind:'stone'}});
    if (tags[0]==='Mobility') {
        def.effects.push({kind:'extra_band'});
        def.range.extra_band=true;
        def.weapon_families=['melee'];
        def.offhand='empty';
    }
    if (tags[0]==='Mobility') def.name='Springing Through the Long Grass at Dawn';
    learn(def);
    const id=def.id, skill=skillOf(c,id,s);
    if (collision) learn(guardedStyle(s,c,developSkill(s,c,skill,'rank').def,k=>k.cost.amount).def);
    const to=advancePp(c,sheet.skills[id],skill,4*promotionPp(c,skill));
    applyEvent(s,{t:'skill.progress',d:{id:'pc',skill:id,to}});
    for (const fight of ['one','two']) book(s,[{t:'growth.noted',d:{fight,marks:{[id]:{prof:5,patterns:[]}}}}]);
    book(s,skillEvidence(s,c));
    const draft=skillDrafts(s,c)[0];
    book(s,offerSkills(s,c,[draft],{[draft.key]:{name:'Thorn Spiral'}}).events);
    const offer=s.decisions.find(d=>d.replaces===id);
    assert.ok(offer);
    return {s,id,offer};
}

for (const tags of [['Precision','Mobility'],['Mobility','Precision']]) test('K5.1 one E attack, distinct prices, single claim · '+tags.join('/'),()=>{
    const {s,id,offer:o}=fixture(tags);
    const a=o.skill,b=o.alternative.skill;
    for (const key of ['attack','range','weapon_families','ammo','offhand','tags','origin','rank','activation','target'])
        assert.deepEqual(a[key],b[key],key);
    assert.equal(b.name,'Guarded Thorn Spiral');
    assert.deepEqual(b.effects,[...a.effects,{kind:'post_attack_temp_def',flat:2,until:'own_next_turn'}]);
    const price=k=>skillCostAmount(c,k,5,passiveSnapshot(s.entities.pc.sheet,c)?.cost,true);
    assert.equal(a.cost.resource,b.cost.resource);
    assert.ok(price(a)<price(b));
    for (const choice of [o,o.alternative,null]) {
        const t=reload(s);
        const result=choice?acceptSkill(t,c,choice.id):declineSkill(t,c,o.id);
        assert.ok(result.events,result.refuse);
        book(t,result.events);
        const folded=reload(s);
        book(folded,reload(result.events));
        assert.deepEqual(reload(t),reload(folded));
        assert.deepEqual(t.entities.pc.sheet.skills[choice?.skill.id || id],{prof:5,pp:0});
        if (choice) assert.ok(!t.entities.pc.sheet.skills[id]);
        assert.ok(acceptSkill(t,c,o.id).refuse && acceptSkill(t,c,o.alternative.id).refuse);
        assert.deepEqual(skillDrafts(t,c),[]);
    }
    for (const corrupt of [
        t=>t.skill_defs[id].attack.base++,
        t=>t.entities.pc.sheet.skills[id].prof--,
        t=>t.growth.evidence[o.evidence].decision='other',
        t=>t.decisions.find(d=>d.id===o.id).alternative.skill.attack.base++
    ]) {
        const t=reload(s);
        corrupt(t);
        assert.ok(acceptSkill(t,c,o.alternative.id).refuse);
    }
});

test('K5.1 no extra offer without both disciplines, a real price or a new shape',()=>{
    assert.ok(!fixture(['Precision']).offer.alternative);
    const {s,offer}=fixture(['Precision','Mobility'],true);
    assert.ok(!offer.alternative);
    assert.match(offer.styleStop,/already/);
    assert.ok(acceptSkill(s,c,offer.id).events);
    assert.match(guardedStyle(s,c,offer.skill,()=>1).errors.join(),/effective cost/);
});
