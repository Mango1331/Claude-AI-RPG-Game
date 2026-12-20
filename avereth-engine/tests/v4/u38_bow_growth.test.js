// U38-07/08 (.321): a bow is a way to grow, not a dead end, and a technique keeps to its weapon.
//   U38-08  weaponNeed reads a technique's own weapon families (Fan of Blades: a dagger or a sword) and, for the rest,
//           its mechanics (an ATK blow at ENGAGED without arrows is melee), no longer the words of its type.
//   U38-07  the Bow style's techniques earn Proficiency like the dagger's; the bow's own Bow Shot never does (no PP farm),
//           but its use in hard fights breaks through to a shot of his own (as a Basic Attack does); the composer makes
//           shots (an arrow per strike, a bow in hand): a Primer of Shot, a teacher who shoots a bow.
// Deterministic; no model call.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { skillDetails } from '../../src/commands.js';
import { applyEvent } from '../../src/state.js';
import { scaleCreature } from '../../src/npcgen.js';
import { playerTurn } from '../../src/engine.js';
import { weaponNeed, actionsOf } from '../../src/derived.js';
import { availableActions } from '../../src/action_input.js';
import {systemPreview} from '../../src/ui/model/system_actions.js';
import {nativeAction} from '../../src/v4/native_actions.js';
import {playerTurnV4} from '../../src/v4/turn.js';
import {withContentSkills,planContext,parsePlan,mapPlan} from '../../src/v4/planner.js';
import {buildCatalog} from '../../src/v4/catalog.js';
import {growthModel} from '../../src/ui/model/growth.js';
import {sheetHtml} from '../../src/ui/view/hub.js';
import {offers as atelier} from '../../src/ui/stage/books-hero.js';
import { skillOfferLines, skillEvidence, skillDrafts, offerSkills, acceptSkill } from '../../src/v4/skill_growth.js';
import { composeSkill, techniqueOf, developSkill } from '../../src/skill_composer.js';
import { skillOf, findSkill } from '../../src/content.js';
import { defineSkill, skillDefErrors } from '../../src/skills.js';
import { itemProfile } from '../../src/v4/items.js';
import { teacherWeapon } from '../../src/v4/growth.js';
import { directions } from '../../src/v4/class_growth.js';
import { u38At } from './u38_lib.js';

const c = await loadProductContent();
const K = (id) => c.skills.get(id);

function rogue(pick, seed = 5) {
    const g = new Game(c, { seed });
    g.turn('Rogue');
    g.turn(pick);
    assert.equal(g.state.mode, 'story', pick);
    return g.state;
}
function foe(s, id, level = 1, band = 'MEDIUM', anchor = 'boar') {
    const profile = scaleCreature(c.anchors.get(anchor), level, 'normal', c);
    applyEvent(s, { t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, descriptors: [anchor], anchor, species: anchor, status: 'alive', location: s.scene.location, profile } } });
    applyEvent(s, { t: 'scene.entered', d: { id, band, cover: 'none' } });
    applyEvent(s, { t: 'scene.awareness', d: { id, level: 'aware' } });
}
/** One fight to its end with one action; every event of it. */
function fight(s, id, skill, max = 10) {
    const events = [];
    for (let i = 0; i < max && s.entities[id].status === 'alive'; i++) {
        const r = playerTurn(s, c, 'attack', { intent: { kind: 'attack', skill, target: id }, c: true });
        s = r.state;
        events.push(...r.events);
    }
    return { s, events };
}

test('U38-08: a technique keeps to its weapon by data and mechanics, never by the words of its type', () => {
    // Fan of Blades: thrown and swept blades (weapon_families), not a bow's ATK as in U38 i93/i103
    assert.equal(weaponNeed(K('rogue.fan_of_blades'), 'bow'), 'a dagger or a sword in hand');
    assert.equal(weaponNeed(K('rogue.fan_of_blades'), 'precision'), null);
    assert.equal(weaponNeed(K('rogue.fan_of_blades'), 'melee'), null);
    // melee blows whose type text never said "Melee" (Quick Slash, Charge, Cleave): a bow is no melee weapon
    assert.equal(weaponNeed(K('warrior.charge'), 'bow'), 'a melee weapon in hand (not a bow)');
    assert.equal(weaponNeed(K('warrior.charge'), 'focus'), null);
    for (const id of ['warrior.quick_slash','warrior.heavy_slash','warrior.cleave','rogue.razor_cut',
        'rogue.piercing_thrust','rogue.guarded_cut','rogue.long_lunge','duelist.precision_thrust','duelist.guarded_thrust','duelist.lunge']) {
        for(const family of ['bow','focus','unarmed'])assert.match(weaponNeed(K(id),family),/dagger.*sword/,id);
        for(const family of ['precision','melee'])assert.equal(weaponNeed(K(id),family),null,id);
    }
    assert.equal(weaponNeed(K('rogue.twin_fang'), 'bow'), 'a dagger in hand');
    // shots need a bow; magic, steps and buffs stay free; a class never forbids a weapon
    assert.equal(weaponNeed(K('ranger.aimed_shot'), 'precision'), 'a bow in hand');
    for (const id of ['rogue.evasive_step', 'ranger.focus_aim', 'mage.arcane_bolt', 'mage.thunderstone', 'warrior.guard'])
        assert.equal(weaponNeed(K(id), 'bow'), null, id);
    // the fight and the HUD read the same rule: with a bow in hand Fan of Blades is no choice and is refused
    const s = rogue('Dagger: Evasive Step + Fan of Blades');
    s.entities.pc.sheet.equipment.weapon = 'starter_shortbow_r2';
    s.entities.pc.sheet.inventory.standard_arrow = 10;
    foe(s, 'mon.a', 1, 'SHORT');
    const offered = availableActions(s, c).actions.map((a) => a.skill);
    assert.ok(offered.includes('weapon.bow_shot') && !offered.includes('rogue.fan_of_blades'));
    const r = playerTurn(s, c, 'fan', { intent: { kind: 'attack', skill: 'rogue.fan_of_blades', target: 'mon.a' }, c: true });
    assert.match(r.state.last.outcome.illegal, /a dagger or a sword in hand/);
    assert.equal(r.state.entities.pc.sheet.inventory.standard_arrow, 10);
    // the original fight of U38 (i92, Goblin Lookouts, the bow in hand): until .320 Fan of Blades struck with the bow's ATK
    const o = u38At(92);
    const foeId = Object.keys(o.encounter.combatants).find((k) => k !== 'pc' && !o.encounter.combatants[k].current.defeated);
    const fan = playerTurn(o, c, 'fan', { intent: { kind: 'attack', skill: 'rogue.fan_of_blades', target: foeId }, c: true });
    assert.equal(fan.state.last.outcome.illegal, 'Fan of Blades needs a dagger or a sword in hand (draw another weapon first)');
    assert.ok(!fan.events.some((e) => e.t === 'combat.round' || e.t === 'stat.changed'));
});

test('U38-07: a bow technique earns Proficiency in a hard fight; the plain Bow Shot never does', () => {
    let s = rogue('Bow: Reedline Shot + Evasive Step');
    applyEvent(s,{t:'skill.learned',d:{id:'pc',skill:'ranger.aimed_shot',prof:1}});
    foe(s, 'mon.a', 2);
    const one = fight(s, 'mon.a', 'ranger.aimed_shot');
    assert.ok(one.events.some((e) => e.t === 'skill.progress' && e.d.skill === 'ranger.aimed_shot'), 'Aimed Shot progresses');
    s = rogue('Bow: Reedline Shot + Evasive Step');
    foe(s, 'mon.a', 2);
    const two = fight(s, 'mon.a', 'weapon.bow_shot');
    assert.equal(two.s.entities['mon.a'].status, 'dead');
    assert.ok(!two.events.some((e) => e.t === 'skill.progress'), 'no PP from plain shots');
    assert.equal(two.s.entities.pc.sheet.skills['weapon.bow_shot'], undefined);
});

test('U38-07: three hard fights of plain Bow Shots at full reach break through to a shot of his own, taken, used, bow-bound', () => {
    let s = rogue('Bow: Reedline Shot + Evasive Step');
    const all = [];
    for (const id of ['mon.a', 'mon.b', 'mon.c']) {
        foe(s, id);
        const f = fight(s, id, 'weapon.bow_shot');
        s = f.s;
        all.push(...f.events);
    }
    assert.deepEqual(all.filter((e) => e.t === 'growth.noted').map((e) => Object.keys(e.d.marks)), [['weapon.bow_shot'], ['weapon.bow_shot'], ['weapon.bow_shot']]);
    const ev = all.find((e) => e.t === 'growth.evidence')?.d.evidence;
    assert.deepEqual([ev.kind, ev.skill, ev.step], ['breakthrough', 'weapon.bow_shot', 'reach']);
    // his class development reads the bow: aimed work, once per won fight (GV-01), the Precision of his techniques
    assert.equal(s.career.style['weapon.bow'], 3);
    assert.equal(directions(s, c)[0], 'precision');
    // the offer at a safe turn, his acceptance: a new technique beside the others, a LONG shot that takes an arrow
    const drafts = skillDrafts(s, c);
    assert.equal(drafts.length, 1);
    for (const e of offerSkills(s, c, drafts).events) applyEvent(s, e);
    const offer = s.decisions.find((d) => d.kind === 'skill');
    for (const e of acceptSkill(s, c, offer.id).events) applyEvent(s, e);
    const id = offer.skill.id;
    const k = s.skill_defs[id];
    assert.deepEqual([k.range.band, k.ammo, k.attack.damage_type, k.cost.resource], ['LONG', { item: 'standard_arrow', qty: 1, condition: 'bow' }, 'physical', 'sta']);
    assert.equal(techniqueOf(k).fn, 'shot');
    assert.ok(s.entities.pc.sheet.skills[id]);
    const arrows = s.entities.pc.sheet.inventory.standard_arrow;
    foe(s, 'mon.d', 1, 'LONG');
    const r = playerTurn(s, c, 'far shot', { intent: { kind: 'attack', skill: id, target: 'mon.d' }, c: true });
    const shot = r.state.last.outcome.records.find((x) => x.actor === 'pc' && x.skill === id);
    assert.ok(shot?.strikes?.length, 'it reaches LONG and strikes');
    assert.equal(shot.ammo.used, 1);
    assert.equal(r.state.entities.pc.sheet.inventory.standard_arrow, arrows - 1);
    assert.equal(weaponNeed(k, 'precision'), 'a bow in hand');
});

test('U38-07: the composer makes shots: an arrow per strike, physical, a bow in hand; a primer and a teacher who shoots', () => {
    const s = rogue('Dagger: Guarded Cut + Evasive Step');
    const d = composeSkill(s, c, { fn: 'shot', tags: ['Precision'], origin: { kind: 'teacher' } });
    assert.deepEqual(d.errors, []);
    assert.deepEqual([d.def.range.band, d.def.ammo, d.def.attack.damage_type, d.def.cost.resource], ['MEDIUM', { qty: 1 }, 'physical', 'sta']);
    const def = defineSkill(s, c, d.def);
    assert.deepEqual(def.errors, []);
    assert.equal(weaponNeed(def.skill, 'precision'), 'a bow in hand');
    // the validator keeps arrows to shots: one per strike, physical, beyond ENGAGED
    assert.ok(skillDefErrors({ ...d.def, ammo: { qty: 2 } }, c, s).some((e) => /one arrow per strike/.test(e)));
    assert.ok(skillDefErrors({ ...d.def, range: { band: 'ENGAGED' } }, c, s).some((e) => /beyond ENGAGED/.test(e)));
    // the content's bow techniques are shots too (a teacher of Aimed Shot teaches a shot)
    assert.deepEqual(['ranger.aimed_shot', 'ranger.twin_shot'].map((id) => techniqueOf(K(id)).fn), ['shot', 'shot']);
    // a Primer of Shot is a manual of the composer's shot
    const primer = itemProfile(c, { name: 'Primer of Shot', kind: 'document', teaches: { source: 'manual', fn: 'shot', tags: null, aspects: null } });
    assert.deepEqual([primer.kind, primer.source, primer.fn], ['skill_source', 'manual', 'shot']);
    // a teacher of shots shoots a bow (in hand or as a technique); a swordsman does not
    s.entities['npc.guard'] = { id: 'npc.guard', kind: 'npc', status: 'alive', sheet: { equipment: { weapon: { slot: 'weapon', family: 'melee' } }, skills: {} } };
    s.entities['npc.archer'] = { id: 'npc.archer', kind: 'npc', status: 'alive', sheet: { equipment: { weapon: { slot: 'weapon', family: 'bow' } }, skills: {} } };
    assert.equal(teacherWeapon(s, c, 'npc.guard', 'shot'), 'does not shoot a bow');
    assert.equal(teacherWeapon(s, c, 'npc.archer', 'shot'), null);
    assert.equal(teacherWeapon(s, c, 'npc.guard', 'strike'), null);
});

test('U38-07/08: a Dagger rogue who takes up a bow (U38) shoots, grows by his shots, and keeps his blades for the dagger', () => {
    const s = rogue('Dagger: Evasive Step + Fan of Blades');
    s.entities.pc.sheet.equipment.weapon = 'starter_shortbow_r2';
    s.entities.pc.sheet.inventory.standard_arrow = 12;
    const acts = actionsOf(s.entities.pc.sheet, c, 2, s);
    assert.ok(acts['weapon.bow_shot']?.weapon);
    foe(s, 'mon.a');
    const f = fight(s, 'mon.a', 'weapon.bow_shot');
    assert.deepEqual(Object.keys(f.events.find((e) => e.t === 'growth.noted')?.d.marks || {}), ['weapon.bow_shot'], 'his shots count toward a breakthrough');
    // back to the dagger: Fan of Blades is his again
    const t = f.s;
    t.entities.pc.sheet.equipment.weapon = 'starter_dagger_r2';
    foe(t, 'mon.b', 1, 'SHORT');
    assert.ok(availableActions(t, c).actions.some((a) => a.skill === 'rogue.fan_of_blades'));
});

test('U38 CS-01: a bound technique stays bound when it develops (rank, evolution, breakthrough); the validator keeps it', () => {
    const s = rogue('Dagger: Evasive Step + Fan of Blades');
    const fan = K('rogue.fan_of_blades');
    assert.deepEqual(fan.weapon_families, ['precision', 'melee']);
    const steps = ['rank', ...['crowd', 'closing', 'cover', 'reach', 'riposte'].filter((st) => developSkill(s, c, fan, st).def)];
    assert.ok(steps.length >= 2, `rank and at least one evolution step: ${steps}`);
    for (const step of steps) {
        const d = developSkill(s, c, fan, step, { origin: { kind: step === 'rank' ? 'evolution' : 'breakthrough', note: 'U38 CS-01' } });
        assert.deepEqual(d.errors, [], `${step}: ${d.errors}`);
        assert.deepEqual(d.def.weapon_families, ['precision', 'melee'], step);
        const r = defineSkill(s, c, d.def);
        assert.deepEqual(r.errors, [], `${step}: ${r.errors}`);
        const t = structuredClone(s);
        for (const ev of r.events) applyEvent(t, ev);
        const live = skillOf(c, d.def.id, t);
        assert.deepEqual(live.weapon_families, ['precision', 'melee'], step);
        assert.equal(weaponNeed(live, 'bow'), 'a dagger or a sword in hand', step);
        assert.equal(weaponNeed(live, 'precision'), null, step);
        assert.match(live.source_text, /Weapon: a dagger or a sword/);
    }
    // a shot keeps to the bow; an unknown or repeated family is refused, never ignored
    const base = skillDefErrors({ ...developSkill(s, c, fan, 'rank').def, weapon_families: ['lance'] }, c, s);
    assert.ok(base.some((e) => /weapon_families: a list of/.test(e)), base.join('; '));
    assert.ok(skillDefErrors({ ...developSkill(s, c, fan, 'rank').def, weapon_families: ['melee', 'melee'] }, c, s).some((e) => /each once/.test(e)));
    assert.ok(skillDefErrors({ ...developSkill(s, c, fan, 'rank').def, weapon_families: [] }, c, s).some((e) => /weapon_families/.test(e)));
    // an unbound technique stays unbound (Evasive Step: no field at all)
    const free = developSkill(s, c, K('rogue.evasive_step'), 'rank');
    if (free.def) assert.equal('weapon_families' in free.def, false);
});

test('GD5 · one P5 Long Lunge claim, efficient attack or physical guard, no double redemption',()=>{
    const s=rogue('Evasive Step + Fan of Blades'),sh=s.entities.pc.sheet;
    const id='rogue.long_lunge';
    sh.level=15; sh.skills[id]={prof:5,pp:0};
    const book=events=>events.forEach(e=>applyEvent(s,e));
    for (const fight of ['one','two']) book([{t:'growth.noted',d:{fight,marks:{[id]:{prof:5,patterns:[]}}}}]);
    book(skillEvidence(s,c)); book(offerSkills(s,c,skillDrafts(s,c)).events);
    const o=s.decisions.find(x=>x.replaces===id);
    assert.ok(o?.alternative,JSON.stringify(o));
    assert.ok(o.skill.cost.amount<o.alternative.skill.cost.amount);
    assert.ok(o.alternative.skill.effects.some(e=>e.kind==='post_attack_temp_def'));
    assert.deepEqual(o.alternative.skill.weapon_families,o.skill.weapon_families);
    const reload=x=>JSON.parse(JSON.stringify(x));
    const g=growthModel(reload(s),c);
    const sheet=confirm=>sheetHtml({rows:[]},g,{confirm});
    const lines=skillOfferLines(s,c).join('\n');
    assert.equal(lines.split('#skills decline').length,2);
    assert.match(sheet({kind:'decline',id:o.id}),/Decline both styles/);
    const clicks=[],actions=[];
    const html=atelier({s,c,model:{growth:g},note:t=>t||'',title:(_,name)=>name,
        browse:(rows,name,type,render)=>render(rows.find(x=>x.id===o.id)),
        act:(label,fn)=>{if(['Accept…','Decline both…'].includes(label)) clicks.push(fn); return label;},
        ask:(text,yes,fn)=>{assert.match(text,/final choice|both styles/);fn();},
        action:(op,id)=>actions.push([op,id])});
    assert.equal(clicks.length,3);
    const ctx=withContentSkills(planContext(s,c,buildCatalog(s,c,{c:true})),c,s);
    const parse=quote=>parsePlan(JSON.stringify({commands:[{seq:1,type:'development.accept',
        offer:o.id,replace:null,quote}]}),c.commandVocab,ctx,quote);
    assert.ok(parse('I accept it.').errors?.length);
    for(const [index,x] of [o,o.alternative].entries()) {
        assert.ok(lines.includes('#skills accept '+x.id));
        assert.ok(html.includes(x.skill.name) && sheet().includes(x.skill.name));
        assert.ok(sheet().includes('data-av-accept="'+x.id+'"'));
        assert.ok(sheet({kind:'accept',id:x.id}).includes('data-av-accept-yes="'+x.id+'"'));
        clicks[index]();
        assert.deepEqual(actions.at(-1),['accept',x.id]);
        for(const type of ['development.accept','development.decline']) {
            const preview=systemPreview(s,c,{type,offer:x.id});
            assert.ok(preview.ok,preview.reason);
        }
        const text='I choose '+x.skill.name+'.';
        const parsed=parse(text);
        assert.equal(parsed.commands?.[0].offer,x.id,JSON.stringify(parsed.errors));
        const mapped=mapPlan(parsed.commands,ctx,c,text,s);
        const story=playerTurnV4(reload(s),c,text,{c:true,commands:mapped.commands});
        for (const r of [story,nativeAction(reload(s),c,'#skills accept '+x.id,10)]) {
            assert.equal(r.events.filter(e=>e.t==='skill.evolved').length,1);
            const t=reload(r.state),skills=t.entities.pc.sheet.skills;
            assert.equal(skills[x.skill.id].prof,5);
            assert.ok(!skills[id]);
            assert.ok(acceptSkill(t,c,o.id).refuse && acceptSkill(t,c,o.alternative.id).refuse);
        }
        const decline=reload(nativeAction(reload(s),c,'#skills decline '+x.id,10).state);
        assert.ok(decline.entities.pc.sheet.skills[id]);
        assert.equal(decline.growth.evidence[o.evidence].status,'declined');
        assert.ok(acceptSkill(decline,c,o.id).refuse && acceptSkill(decline,c,o.alternative.id).refuse);
    }
    clicks[2]();
    assert.deepEqual(actions.at(-1),['decline',o.id]);
    const chosen=acceptSkill(s,c,o.alternative.id);
    assert.ok(chosen.events,chosen.refuse);
    book(chosen.events);
    assert.equal(sh.skills[o.alternative.skill.id].prof,5);
    assert.ok(acceptSkill(s,c,o.id).refuse);
    assert.ok(!sh.skills[id] && !sh.skills[o.skill.id]);
});

test('Every real starting technique and retained bow lesson reaches an accepted P5 → E evolution', () => {
    const ids = new Set([...Object.values(c.start.rulesets[2].starter_styles).filter(Array.isArray).flatMap(rows=>rows.flatMap(r=>r.pool)),
        'ranger.aimed_shot','ranger.quick_shot','ranger.focus_aim']);
    const missing = [];
    for (const id of ids) {
        const s = rogue('Evasive Step + Fan of Blades'), sh = s.entities.pc.sheet;
        sh.level = 15;
        sh.skills[id] = {prof:5,pp:0};
        const book = events => events.forEach(e=>applyEvent(s,e));
        for (const fight of ['one','two']) book([{t:'growth.noted',d:{fight,marks:{[id]:{prof:5,patterns:[]}}}}]);
        book(skillEvidence(s,c));
        book(offerSkills(s,c,skillDrafts(s,c)).events);
        const offer = s.decisions.find(d=>d.replaces===id && d.skill.rank==='E');
        if (!offer) { missing.push(id); continue; }
        book(acceptSkill(s,c,offer.id).events);
        const next = skillOf(c,offer.skill.id,s), base = K(id);
        assert.ok(sh.skills[next.id] && !sh.skills[id], id);
        assert.equal(next.base_skill,id);
        assert.deepEqual(next.weapon_families,base.weapon_families);
        assert.equal(next.offhand,base.offhand);
        assert.equal(next.ammo?.qty,base.ammo?.qty);
        assert.equal(next.attack?.uses,base.attack?.uses);
        assert.equal(next.range?.area,base.range?.area);
        for (const e of base.effects) {
            if (e.kind === 'next_attack_buff') assert.ok(next.effect_text.includes('+' + e.power_pct + '%'));
            if (e.kind === 'reposition') assert.match(next.effect_text, /Move one band/);
        }
        for (const e of base.effects) if (e.pct || e.flat)
            assert.deepEqual(next.effects.find(x=>x.kind===e.kind),e);
    }
    assert.deepEqual(missing,[]);
});

test('Inherited bindings, ammo and critical profile cannot be removed or widened', async () => {
    const {feCrit}=await import('../../src/fe_combat.js');
    const s=rogue('Reedwatch: Reedline Shot + Evasive Step');
    const fighter={model:'character',fixed:{weapon_family:'bow',stats:{PER:5}}};
    for(const id of c.rules.growth.sources.manual_skills.slice(0,6)) {
        const base=K(id);
        for(const step of ['rank','riposte','cover','reach','crowd','closing']){
            const d=developSkill(s,c,base,step,{origin:{kind:'combination'}});
            if(step!=='rank' && d.errors.length) continue;
            const r=defineSkill(s,c,d.def);
            assert.deepEqual(r.errors,[]);
            assert.deepEqual(r.skill.weapon_families,base.weapon_families);
            assert.equal(r.skill.offhand,base.offhand);
            assert.ok(skillDefErrors({...d.def,weapon_families:undefined},c,s).length);
            if(base.offhand) assert.ok(skillDefErrors({...d.def,offhand:undefined},c,s).length);
            if(base.ammo) {
                assert.equal(r.skill.ammo.qty,1);
                for(const [buffPowerPct,chance] of [[0,.1],[35,.2]]) {
                    const crit=feCrit(c,fighter,{skill:r.skill,buffPowerPct});
                    assert.deepEqual([crit.chance,crit.mult],[chance,1.5]);
                }
            }
        }
    }
    const evade=developSkill(s,c,K('rogue.evasive_step'),'rank').def;
    assert.ok(skillDefErrors({...evade,base_skill:undefined},c,s).some(line=>line.includes('1-25')));
});

test('Different catalogue techniques can reach E side by side even with matching tags and effect kinds', () => {
    for (const ids of [['warrior.heavy_slash', 'warrior.quick_slash'], ['mage.arcane_ward', 'mage.focused_ward'], ['rogue.feint', 'ranger.focus_aim']]) {
        const s = rogue('Evasive Step + Fan of Blades'), sh = s.entities.pc.sheet;
        sh.level = 15;
        for (const id of ids) sh.skills[id] = { prof: 5, pp: 0 };
        const marks = Object.fromEntries(ids.map(id => [id, { prof: 5, patterns: [] }]));
        for (const fight of ['one', 'two']) applyEvent(s, { t: 'growth.noted', d: { fight, marks } });
        for (const e of skillEvidence(s, c)) applyEvent(s, e);
        const drafts = skillDrafts(s, c);
        assert.deepEqual(drafts.map(d => d.replaces).sort(), [...ids].sort());
        for (const e of offerSkills(s, c, drafts).events) applyEvent(s, e);
        for (const id of ids) {
            const offer = s.decisions.find(d => d.replaces === id);
            for (const e of acceptSkill(s, c, offer.id).events) applyEvent(s, e);
            assert.equal(skillOf(c, offer.skill.id, s).rank, 'E');
        }
        assert.deepEqual(skillDrafts(s, c), []);
    }
});

test('GPT-324-01/02 · legacy Razor Cut offers and names inherit only missing weapon families', () => {
    const s = rogue('Evasive Step + Fan of Blades'), sh = s.entities.pc.sheet;
    const id = 'rogue.razor_cut';
    sh.level = 15;
    sh.skills[id] = {prof:5,pp:0};
    const book = events => events.forEach(e => applyEvent(s,e));
    for (const fight of ['one','two']) book([{t:'growth.noted',d:{fight,marks:{[id]:{prof:5,patterns:[]}}}}]);
    book(skillEvidence(s,c));
    book(offerSkills(s,c,skillDrafts(s,c)).events);
    const offer = s.decisions.find(d => d.replaces === id);
    offer.skill.weapon_families = ['heavy'];
    assert.match(acceptSkill(s,c,offer.id).refuse, /retain/);
    delete offer.skill.weapon_families;
    const result = acceptSkill(s,c,offer.id);
    assert.ok(result.events, result.refuse);
    book(result.events);
    assert.equal(offer.skill.weapon_families, undefined);
    assert.ok(!sh.skills[id] && sh.skills[offer.skill.id].prof === 5);
    assert.ok(!s.decisions.some(d => d.id === offer.id));
    assert.ok(acceptSkill(s,c,offer.id).refuse);
    assert.deepEqual(s.skill_defs[offer.skill.id].weapon_families, K(id).weapon_families);
    const saved = structuredClone(s);
    delete saved.skill_defs[offer.skill.id].weapon_families;
    const byName = findSkill(c,offer.skill.name,null,saved);
    assert.deepEqual(byName, skillOf(c,offer.skill.id,saved));
    const details = skillDetails(saved,c,offer.skill.name);
    assert.equal(details,skillDetails(saved,c,offer.skill.id));
    assert.match(details,/Requires a dagger or a sword/);
    assert.equal(saved.skill_defs[offer.skill.id].weapon_families, undefined);
});

// The pre-.324 catalogue had no family on Razor Cut. Generate real offers
// against that entry, including the later evolution of an already saved combo.
const cut = 'rogue.razor_cut', guard = 'warrior.guard';
function oldCutOffer(evolve) {
    const old = structuredClone(c);
    delete old.skills.get(cut).weapon_families;
    const s = rogue('Evasive Step + Fan of Blades'), sh = s.entities.pc.sheet;
    for (const id of [cut, guard]) sh.skills[id] = {prof:1, pp:0};
    const book = events => events.forEach(e => applyEvent(s,e));
    function offer() {
        book(skillEvidence(s,old));
        book(offerSkills(s,old,skillDrafts(s,old)).events);
        const d = s.decisions.find(d => d.kind === 'skill');
        assert.equal(d.skill.base_skill,cut);
        assert.equal(d.skill.weapon_families,undefined);
        return d;
    }
    for (const fight of ['one','two','three'])
        book([{t:'growth.noted',d:{fight,marks:{},pairs:[cut+'+'+guard]}}]);
    const combo = offer();
    assert.equal(combo.skill.name,'Guarded Razor Cut');
    assert.equal(combo.replaces,undefined);
    if (evolve) {
        book(acceptSkill(s,old,combo.id).events);
        const id = combo.skill.id;
        sh.level = 15;
        sh.skills[id].prof = 5;
        for (const fight of ['four','five'])
            book([{t:'growth.noted',d:{fight,marks:{[id]:{prof:5,patterns:[]}}}}]);
        const rank = offer();
        assert.equal(rank.replaces,id);
        assert.equal(rank.skill.name,'Ascendant Guarded Razor Cut');
    }
    return JSON.parse(JSON.stringify(s));
}

for (const evolve of [false,true]) test('GPT-325-01 · reload and accept legacy '+(evolve?'dynamic evolution':'combination')+' once', () => {
    const s = oldCutOffer(evolve);
    const offer = s.decisions.find(d => d.kind === 'skill');
    const before = structuredClone(s);
    const result = acceptSkill(s,c,offer.id);
    assert.ok(result.events,result.refuse);
    assert.deepEqual(s,before);
    result.events.forEach(e => applyEvent(s,e));
    const saved = JSON.parse(JSON.stringify(s)), id = offer.skill.id;
    const sh = saved.entities.pc.sheet;
    assert.deepEqual(saved.skill_defs[id].weapon_families,K(cut).weapon_families);
    assert.match(skillDetails(saved,c,id),/Requires a dagger or a sword/);
    assert.ok(sh.skills[cut] && sh.skills[guard]);
    assert.equal(sh.skills[id].prof,evolve?5:1);
    if (evolve) {
        assert.ok(!sh.skills[offer.replaces]);
        assert.equal(sh.skill_history.at(-1).id,offer.replaces);
    }
    assert.equal(saved.growth.evidence[offer.evidence].status,'accepted');
    assert.ok(!saved.decisions.some(d => d.id===offer.id));
    assert.ok(acceptSkill(saved,c,offer.id).refuse);
});

test('GPT-325-01 · legacy family recovery requires matching evidence, root and replacement', () => {
    for (const evolve of [false,true]) {
        const original = oldCutOffer(evolve);
        for (const edit of [
            d => d.skill.weapon_families = ['heavy'],
            d => d.skill.offhand = 'shield',
            d => d.skill.base_skill = 'rogue.piercing_thrust',
            d => delete d.skill.base_skill,
            (d,s) => { d.replaces = cut; s.entities.pc.sheet.skills[cut].prof = 5; },
            (d,s) => s.growth.evidence[d.evidence].decision = 'dec.unrelated',
            (d,s) => delete s.entities.pc.sheet.skills[evolve?d.replaces:guard],
        ]) {
            const s = structuredClone(original), d = s.decisions.find(x => x.kind==='skill');
            edit(d,s);
            const before = structuredClone(s);
            assert.ok(acceptSkill(s,c,d.id).refuse,String(edit));
            assert.deepEqual(s,before);
        }
    }
});
