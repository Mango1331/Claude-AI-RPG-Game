// N10-02/N10-03 (ENT-444/445; main: recherche/AVERETH_N10_JAGDSUCHE_UND_PER.md): PER becomes a combat attribute in two
// places, nowhere else.
//   N10-02: Initiative = floor(AGI + PER × 0.5) for every core-stat combatant – Alaric, people, companions – from the
//     effective stats (Passives included); until N9 floor(1.5 × AGI). Equal where AGI = PER: the three starting classes keep
//     theirs. Monsters keep their direct Initiative; order and ties are untouched.
//   N10-03: Piercing Thrust AGI ×1.75 → AGI ×0.75 + PER ×1.00, Bow Shot AGI ×1.25 → AGI ×0.50 + PER ×0.75 (the same total
//     coefficient, the same power where AGI = PER). A dynamic Skill may scale by PER on a physical attack, inside the same
//     budget; the composer's Precision strike shares its coefficient between AGI and PER. Basic Attacks unchanged.
// "until 62ab7868" marks a case red on N9.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game, scriptedDice } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { deriveCharacter, rawPower, initiativeOf } from '../../src/derived.js';
import { initEncounter, initiativeOrder, attackAction } from '../../src/combat.js';
import { scaleCreature, humanSheet } from '../../src/npcgen.js';
import { renderHud } from '../../src/hud.js';
import { runCommands } from '../../src/commands.js';
import { defineSkill, skillDefErrors } from '../../src/skills.js';
import { composeSkill, developSkill } from '../../src/skill_composer.js';
import { effectiveStats } from '../../src/passives.js';

const content = await loadProductContent();
const OLD = (agi) => Math.floor(1.5 * agi); // N9

/** A new campaign (ruleset 2) with this class and these two starter Skills. */
function hero(cls, skills) {
    const g = new Game(content);
    g.input(cls);
    g.input(skills);
    return g;
}
const pc = (g) => g.state.entities.pc.sheet;
function person(g, id, agi, per, side = 'hostile') {
    const s = humanSheet(content.templates.get('laborer'), { level: 1 }, content);
    s.stats.AGI = agi; s.stats.PER = per;
    applyEvent(g.state, { t: 'entity.created', d: { entity: { id, kind: 'npc', name: id, descriptors: [], status: 'alive', location: g.state.scene.location } } });
    applyEvent(g.state, { t: 'entity.sheet_set', d: { id, sheet: s } });
    applyEvent(g.state, { t: 'scene.entered', d: { id, band: 'MEDIUM' } });
    return side;
}
function beast(g, id, anchor = 'wolf', band = 'ENGAGED') {
    const p = scaleCreature(content.anchors.get(anchor), 1, 'normal', content);
    applyEvent(g.state, { t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, descriptors: [anchor], anchor, species: anchor, status: 'alive', location: g.state.scene.location, profile: { ...p, hp: p.max_hp } } } });
    applyEvent(g.state, { t: 'scene.entered', d: { id, band } });
    applyEvent(g.state, { t: 'scene.awareness', d: { id, level: 'aware' } });
    return p;
}
const KEEN = (value) => ({ 'dyn.passive_keen_eyes': { id: 'dyn.passive_keen_eyes', name: 'Keen Eyes', scope: 'always', quality: 'ordinary', effects: [{ kind: 'core_stat_bonus', stat: 'PER', value }] } });

// ------------------------------------------------------------------------------------------------ N10-02 Initiative
test('N10-02 the three starting classes keep their Initiative (AGI = PER at the start): Warrior 7, Mage 7, Rogue 9', () => {
    for (const [cls, skills, init] of [['Warrior', 'Heavy Slash + Guard', 7], ['Mage', 'Flame Lance + Folded Road', 7], ['Rogue', 'Blind Angle + Fan of Blades', 9]]) {
        const s = pc(hero(cls, skills));
        assert.equal(s.stats.AGI, s.stats.PER, cls);
        assert.equal(deriveCharacter(s, content).init, init, cls);
        assert.equal(init, OLD(s.stats.AGI), `${cls}: as before`);
    }
});

test('N10-02 Initiative = floor(AGI + PER × 0.5) for other distributions, and the effective PER of a Passive counts (until 62ab7868)', () => {
    for (const [agi, per, init] of [[8, 2, 9], [4, 10, 9], [7, 7, 10], [6, 5, 8], [5, 0, 5], [10, 3, 11]]) {
        assert.equal(initiativeOf({ AGI: agi, PER: per }, content), init, `AGI ${agi} PER ${per}`);
    }
    const g = hero('Rogue', 'Blind Angle + Fan of Blades');
    const s = structuredClone(pc(g));
    assert.equal(deriveCharacter(s, content).init, 9);
    s.passives = KEEN(4); // PER 6 → 10 effective
    assert.equal(effectiveStats(s, content).PER, 10);
    assert.equal(deriveCharacter(s, content).init, 11, 'AGI 6 + 10 × 0.5');
});

test('N10-02 people, companions and Alaric take the one formula into the fight; a Monster keeps its direct Initiative; the order follows it, ties unchanged (until 62ab7868)', () => {
    const g = hero('Rogue', 'Blind Angle + Fan of Blades');
    applyEvent(g.state, { t: 'entity.updated', d: { id: 'pc', set: { sheet: { ...pc(g), stats: { ...pc(g).stats, AGI: 4, PER: 12 } } } } }); // 4 + 6 = 10 (N9: 6)
    person(g, 'npc.scout', 9, 1); // 9 (N9: 13)
    person(g, 'npc.watcher', 5, 11); // 10 (N9: 7)
    const wolf = beast(g, 'mon.wolf');
    // a companion of his side
    person(g, 'npc.friend', 6, 8); // 10 (N9: 9)
    const enc = initEncounter(g.state, content, scriptedDice({ pick: ['npc.watcher', 'pc', 'npc.friend'] }), { actor: 'mon.wolf', target: 'pc' },
        [{ id: 'npc.scout', side: 'hostile' }, { id: 'npc.watcher', side: 'hostile' }, { id: 'mon.wolf', side: 'hostile' }, { id: 'npc.friend', side: 'ally' }], 'enc.n10');
    const init = Object.fromEntries(Object.values(enc.combatants).map((c) => [c.id, c.fixed.init]));
    assert.deepEqual(init, { pc: 10, 'npc.scout': 9, 'npc.watcher': 10, 'mon.wolf': wolf.init, 'npc.friend': 10 });
    assert.equal(wolf.init, 12, 'the wolf\'s direct Initiative (Level 1 anchor)');
    // the wolf first (12), then the three tied at 10 by the unbiased picks, then the scout (9)
    assert.deepEqual(enc.order, ['mon.wolf', 'npc.watcher', 'pc', 'npc.friend', 'npc.scout']);
    assert.deepEqual(initiativeOrder(enc, scriptedDice({ pick: ['pc', 'npc.friend', 'npc.watcher'] })), ['mon.wolf', 'pc', 'npc.friend', 'npc.watcher', 'npc.scout']);
});

test('N10-02 the HUD and #status show the mechanical Initiative (until 62ab7868)', () => {
    const g = hero('Rogue', 'Blind Angle + Fan of Blades');
    applyEvent(g.state, { t: 'entity.updated', d: { id: 'pc', set: { sheet: { ...pc(g), stats: { ...pc(g).stats, AGI: 8, PER: 2 }, passives: KEEN(2) } } } });
    const dv = deriveCharacter(pc(g), content);
    assert.equal(dv.init, 10, 'AGI 8 + (2 + 2) × 0.5');
    assert.match(renderHud(g.state, content, 'open'), /Initiative 10\b/);
    assert.match(runCommands(g.state, content, '#status').panels.join('\n'), /Initiative 10 \(floor\(AGI \+ PER × 0\.5\)\)/);
    beast(g, 'mon.wolf');
    const enc = initEncounter(g.state, content, scriptedDice({}), { actor: 'pc', target: 'mon.wolf' }, [{ id: 'mon.wolf', side: 'hostile' }], 'enc.hud');
    assert.equal(enc.combatants.pc.fixed.init, dv.init, 'the fight takes the value the HUD shows');
});

// ------------------------------------------------------------------------------------------------ N10-03 damage
test('N10-03 Piercing Thrust and Bow Shot scale by AGI and PER; equal attributes retain the original scaling on the selected base', () => {
    const thrust = content.skills.get('rogue.piercing_thrust');
    const shot = content.skills.get('weapon.bow_shot');
    const base=content.rules.fe.combat.basicBase ?? 4;
    const dv = { atk: 10, matk: 0 };
    for (const v of [5, 6, 9, 14]) {
        const stats = { STR: 5, VIT: 5, AGI: v, INT: 5, PER: v, WIL: 5 };
        assert.equal(rawPower(thrust, stats, dv), 11 + v * 1.75 + 10, `thrust AGI = PER = ${v}`);
        assert.equal(rawPower(shot, stats, dv), (content.rules.fe.combat.basicBase ?? 4) + v * 1.25 + 10, `shot AGI = PER = ${v}`);
    }
    const sharp = { STR: 5, VIT: 5, AGI: 5, INT: 5, PER: 11, WIL: 5 }, quick = { STR: 5, VIT: 5, AGI: 11, INT: 5, PER: 5, WIL: 5 };
    assert.deepEqual([rawPower(thrust, sharp, dv), rawPower(thrust, quick, dv)], [11 + 3.75 + 11 + 10, 11 + 8.25 + 5 + 10]);
    assert.deepEqual([rawPower(shot, sharp, dv), rawPower(shot, quick, dv)], [base + 2.5 + 8.25 + 10, base + 5.5 + 3.75 + 10]);
});

test('N10-03 in a fight: the Piercing Thrust of a perceptive Rogue strikes harder than that of a quick one with the same total, the same dice (until 62ab7868)', () => {
    const strike = (agi, per) => {
        const g = hero('Rogue', 'Piercing Thrust + Guarded Cut');
        applyEvent(g.state, { t: 'entity.updated', d: { id: 'pc', set: { sheet: { ...pc(g), stats: { ...pc(g).stats, AGI: agi, PER: per } } } } });
        beast(g, 'mon.boar', 'boar');
        const ctx = { state: g.state, content, dice: scriptedDice({ variance: [1] }) };
        ctx.enc = initEncounter(g.state, content, ctx.dice, { actor: 'pc', target: 'mon.boar', skill: 'rogue.piercing_thrust' }, [{ id: 'mon.boar', side: 'hostile' }], 'enc.thrust');
        return attackAction(ctx, 'pc', 'mon.boar', 'rogue.piercing_thrust').strikes[0].final;
    };
    assert.ok(strike(6, 12) > strike(12, 6), 'PER 12 weighs 1.00, AGI 12 only 0.75');
    assert.equal(strike(9, 9), strike(9, 9));
});

test('Frontier II: Twin Fang joins the two existing PER attacks, class basics keep their scaling', () => {
    const per = [...content.skills.values()].filter((s) => s.attack?.scaling.some((t) => t.stat === 'PER')).map((s) => s.id).sort();
    assert.deepEqual(per, ['rogue.piercing_thrust', 'rogue.reedline_shot', 'rogue.twin_fang', 'weapon.bow_shot']);
    for (const id of ['warrior.basic_attack', 'mage.basic_attack', 'rogue.basic_attack']) {
        assert.ok(!content.skills.get(id).attack.scaling.some((t) => t.stat === 'PER'), id);
    }
    assert.deepEqual(content.skills.get('rogue.basic_attack').attack.scaling.map((t) => [t.stat, t.coef]), [['AGI', 1.25]]);
});

test('N10-03 a dynamic Skill may scale by PER on a physical attack inside its budget; never on a magical one, never on top (until 62ab7868)', () => {
    const g = hero('Rogue', 'Blind Angle + Evasive Step');
    const AIMED = { id: 'dyn.needle_strike', name: 'Needle Strike', description: 'An aimed thrust at a weak point.', origin: { kind: 'teacher' }, rank: 'F', complexity: 1, tags: ['Precision'], category: 'Offensive', activation: 'action', target: 'enemy', cost: { resource: 'sta', amount: 6 }, range: { band: 'ENGAGED' }, attack: { base: 9, scaling: [{ stat: 'AGI', coef: 0.75 }, { stat: 'PER', coef: 0.75 }], damage_type: 'physical' }, effects: [] };
    assert.deepEqual(skillDefErrors(AIMED, content, g.state), []);
    const d = defineSkill(g.state, content, AIMED);
    assert.deepEqual(d.errors, []);
    assert.match(d.skill.source_text, /Scaling: AGI × 0\.75 \+ PER × 0\.75/);
    assert.match(skillDefErrors({ ...AIMED, attack: { ...AIMED.attack, damage_type: 'magical' } }, content, g.state).join(), /PER only for a physical attack/);
    assert.match(skillDefErrors({ ...AIMED, attack: { ...AIMED.attack, scaling: [{ stat: 'AGI', coef: 1.5 }, { stat: 'PER', coef: 0.75 }] } }, content, g.state).join(), /stat coefficients 2\.25: at most 1\.9/, 'PER is no free bonus');
});

test('N10-03 the composer: a Precision strike shares its coefficient between AGI and PER; a Martial or Mobility strike and a bolt keep their one stat (until 62ab7868)', () => {
    const g = hero('Rogue', 'Blind Angle + Evasive Step');
    const terms = (fn, tags) => composeSkill(g.state, content, { fn, tags, origin: { kind: 'teacher' } }).def.attack.scaling.map((t) => [t.stat, t.coef]);
    assert.deepEqual(terms('strike', ['Precision']), [['AGI', 0.75], ['PER', 0.75]]);
    assert.deepEqual(terms('strike', ['Martial']), [['STR', 1.5]]);
    assert.deepEqual(terms('strike', ['Mobility']), [['AGI', 1.5]]);
    assert.deepEqual(terms('bolt', ['Arcane']), [['INT', 1.5]]);
    const keen = composeSkill(g.state, content, { fn: 'strike', tags: ['Precision'], origin: { kind: 'teacher' } }).def;
    assert.deepEqual(skillDefErrors(keen, content, g.state), []);
});

test('N10-03 a Piercing Thrust that develops keeps AGI and PER in its ratio within the new budget; its Proficiency is untouched (until 62ab7868)', () => {
    const g = hero('Rogue', 'Piercing Thrust + Guarded Cut');
    const prof = structuredClone(pc(g).skills['rogue.piercing_thrust']);
    const base = content.skills.get('rogue.piercing_thrust');
    const r = developSkill(g.state, content, base, 'riposte', { origin: { kind: 'evolution', note: 'test' } });
    assert.deepEqual(r.errors, []);
    const [agi, per] = r.def.attack.scaling;
    assert.deepEqual([agi.stat, per.stat], ['AGI', 'PER']);
    assert.ok(Math.abs(per.coef / agi.coef - 1 / 0.75) < 0.05, `ratio kept: ${agi.coef} / ${per.coef}`);
    assert.deepEqual(skillDefErrors(r.def, content, g.state), []);
    assert.deepEqual(pc(g).skills['rogue.piercing_thrust'], prof);
});
