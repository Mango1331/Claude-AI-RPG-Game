// Synthetic counterexamples on A0 .311. Imports are read-only, no provider or host.
import assert from 'node:assert/strict';
import {loadProductContent, scriptedDice} from '../../tests/helpers.js';
import {shopChat} from '../../tests/v4/counter_fixture.js';
import {foldChat} from '../../src/host.js';
import {starterPool, startClasses} from '../../src/content.js';
import {classDrafts} from '../../src/v4/class_growth.js';
import {skillEvidence, combination} from '../../src/v4/skill_growth.js';
import {advancePp, ppAward, noteUse, skillFightQualifies} from '../../src/skills.js';
import {skillCostAmount} from '../../src/passives.js';
import {characterCombatant, damagePreview, attackAction, skillAction, combatSlot} from '../../src/combat.js';
import {composeSkill} from '../../src/skill_composer.js';

const c = await loadProductContent();
const mage = foldChat(shopChat(c)).state;
const sheet = s => s.entities.pc.sheet;
const make = (cls, pair) => {
    const s = structuredClone(mage);
    const sh = sheet(s);
    sh.class = cls;
    sh.skills = Object.fromEntries([cls + '.basic_attack', ...pair].map(id => [id, {prof:1, pp:0}]));
    return s;
};
// Pair enumeration only probes structural reachability after fabricated qualifying records.
// It does not imply the skills can generate this history in a live fight.
const matrix = {};
for (const {id} of startClasses(c, 2)) {
    const pool = starterPool(c, id, mage);
    const result = matrix[id] = {pairs:0, steps:[], evidence:[], basic:0};
    for (let i=0; i<pool.length; ++i) for (const b of pool.slice(i+1)) {
        const a = pool[i], k = [a,b].sort().join('+');
        const s = make(id, [a,b]);
        s.growth = {pairs:{[k]:[1,2,3].map(fight => ({fight:'fixture.'+fight}))}};
        result.pairs++;
        const step = combination(s,c,k)?.step;
        if (step) result.steps.push([k,step]);
        if (skillEvidence(s,c).some(x => x.d.evidence.kind === 'combination')) result.evidence.push(k);
    }
    result.basic = skillCostAmount(c,c.skills.get(id+'.basic_attack'),1,null,true);
    assert.equal(result.pairs,15);
}
assert.deepEqual(Object.values(matrix).map(x=>x.basic),[5,0,5]);

function proposals(pair, style, rare=false) {
    const s = make('mage', pair.map(id=>'mage.'+id));
    sheet(s).level=16;
    s.career={style,stats:{},feats:rare?{one:{kind:'giant',context:'fixture'}}:{}};
    const options = classDrafts(s,c).map(({def:d})=>[d.direction,d.quality,d.trait.effects.map(x=>x.stat||x.tag||x.resource||x.damage_type)]);
    assert.equal(classDrafts({...s,pending_combat:['fixture']},c).length,0);
    return options;
}
const caster = proposals(['flame_lance','arcane_wave'],{Arcane:19,offense:19}, true);
const warder = proposals(['arcane_ward','focused_ward'],{Arcane:19,Defense:19,defense:19});
assert.deepEqual(caster.map(x=>x[0]), ['arcane','offense']);
assert.ok(caster[1][2].includes('Martial'));
assert.ok(warder[0][0]==='defense');
const mastery = {};
for (const key of ['mage.arcane_ward','mage.flame_lance','warrior.guard']) {
    const k=c.skills.get(key), gained=ppAward(c,{class:k.class},k);
    let entry = {prof:1,pp:0}, uses=0;
    while (entry.prof<5 && ++uses<100) entry = advancePp(c,entry,k,gained);
    assert.equal(entry.prof,5);
    mastery[key]={gained,uses};
}
// Similar damage does not automatically make two offensive skills a combination.
assert.equal(combination(mage,c,'mage.arcane_wave+mage.flame_lance'), null);
const shapes=['Poison','Fire'].map(aspect=>{
    const {def,errors}=composeSkill(mage,c,{fn:'bolt',tags:['Arcane'],aspects:[aspect],origin:{kind:'material'}});
    assert.ok(def,JSON.stringify(errors));
    return {attack:def.attack,effects:def.effects,cost:def.cost};
});
assert.deepEqual(...shapes);

function fight() {
    const state=make('mage',['mage.arcane_ward','mage.flame_lance']);
    const pc=characterCombatant(state,'pc',c,'pc');
    const foe=structuredClone(pc);
    foe.id='foe'; foe.side='hostile'; foe.current.band='ENGAGED';
    return {state,content:c,dice:scriptedDice({variance:[1]}),enc:{id:'enc.test',round:1,combatants:{pc,foe}}};
}
const ctx=fight(), {pc,foe}=ctx.enc.combatants;
const ward='mage.arcane_ward', bolt='mage.basic_attack';
const shield=skillAction(ctx,'foe',ward);
assert.ok(!shield.illegal,shield.illegal);
const copy=structuredClone(ctx.enc);
const range=damagePreview(ctx.enc,c,'foe',ctx.state).find(a=>a.skill===bolt);
assert.deepEqual(copy,ctx.enc);
const hit=attackAction(ctx,'pc','foe',bolt);
assert.ok(!hit.illegal,hit.illegal);
const strike=hit.strikes[0];
assert.ok(range.min<=strike.final && strike.final<=range.max && strike.absorbed>0);
const net=strike.hp_before-strike.hp_after;
assert.ok(net<range.min);
const ctx2=fight();
const protection=skillAction(ctx2,'pc',ward);
noteUse(ctx2,protection);
const qualifies = () => skillFightQualifies(ctx2.state,c,ctx2.enc,ward);
assert.equal(qualifies(),false);
noteUse(ctx2,attackAction(ctx2,'foe','pc',bolt));
assert.ok(ctx2.enc.pp.used[ward]);
assert.equal(qualifies(),true);
const slots=Object.fromEntries(['mage.blink','rogue.evasive_step','mage.arcane_ward'].map(
    skill=>[skill, combatSlot({kind:'skill',skill},c,mage)]));
// Exact same two identifiers, with and without a staged minor record.
function minorPair(staged) {
    const state=make('rogue',['rogue.razor_cut','rogue.evasive_step']);
    const pc=characterCombatant(state,'pc',c,'pc');
    const foe=structuredClone(pc);
    foe.id='foe'; foe.side='hostile';
    const enc={combatants:{pc,foe}};
    const context={state,enc,content:c};
    noteUse(context,{kind:'attack',actor:'pc',skill:'rogue.razor_cut',strikes:[{target:'foe'}]});
    noteUse(context,{kind:'skill',actor:'pc',skill:'rogue.evasive_step',reposition:'away',
        ...(staged?{phase_slot:'minor'}:{})});
    return {uses:Object.keys(enc.pp.used),pairs:enc.pp.pairs || []};
}
const minor={marked:minorPair(true),unmarked:minorPair(false)};
assert.deepEqual(minor.marked.uses,minor.unmarked.uses);
assert.deepEqual([minor.marked.pairs.length,minor.unmarked.pairs.length],[0,1]);
assert.deepEqual(Object.values(matrix).map(x=>x.evidence.length),[11,7,8]);
assert.deepEqual(Object.values(slots),['minor','minor','major']);
const report={minor,matrix,caster,warder,mastery,slots,barrier:{preview:range,final:strike.final,absorbed:strike.absorbed,net},
    defense_under_attack:qualifies(),poison_fire_same_mechanics:true};
console.log(JSON.stringify(report,null,2));
