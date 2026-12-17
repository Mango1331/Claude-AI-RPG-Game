// Core rules executed by the engine, on a Level-1 PC of Ruleset 2: the defense floor, Combat V3 (legal attacks connect,
// no random Crit, true Ambush ×1.5, cover), Initiative from AGI and half of PER (N10-02), range legality, effects, NPC
// policy, DefeatXP lock and the Level-up loop. .305: the worked examples of the Ruleset-1 class kits are retired with it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadContent, Game, scriptedDice } from '../helpers.js';
import { deriveCharacter, rawPower } from '../../src/derived.js';
import { applyEvent } from '../../src/state.js';
import { scaleCreature, humanSheet } from '../../src/npcgen.js';
import { initEncounter, initiativeOrder, attackAction, skillAction, runCombat, npcDecide, damagePreview } from '../../src/combat.js';
import { detectionScore } from '../../src/checks.js';
import { Dice } from '../../src/rng.js';
import { awardXp, defeatXp } from '../../src/progression.js';
import { clone } from '../../src/util.js';

const content = await loadContent();

/** A Level-1 PC of Ruleset 2 (the class does not matter to the rules these tests check). */
function newWarrior(skills = 'Heavy Slash and Guard') {
    const g = new Game(content);
    g.turn('Warrior');
    g.turn(skills);
    return g;
}
function newMage() {
    const g = new Game(content);
    g.turn('Mage');
    g.turn('Arcane Bolt and Arcane Ward');
    return g;
}

/** Put a creature into the scene with a locked profile (bypassing narration). */
function spawn(g, id, { anchor = 'boar', level = 1, band = 'SHORT', cover = 'none', aware = 'aware', profile = {} } = {}) {
    const p = { ...scaleCreature(content.anchors.get(anchor), level, 'normal', content), ...profile };
    applyEvent(g.state, { t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, descriptors: [anchor], anchor, species: anchor, status: 'alive', location: g.state.scene.location, profile: p } } });
    applyEvent(g.state, { t: 'scene.entered', d: { id, band, cover } });
    applyEvent(g.state, { t: 'scene.awareness', d: { id, level: aware } });
}

function encounter(g, dice, trigger, ids) {
    const enc = initEncounter(g.state, content, dice, trigger, ids.map((id) => ({ id, side: 'hostile' })), 'enc.test');
    return { enc, content, dice, state: g.state };
}

test('defense floor: damage never drops below 10% of Modified Power before variance (min 1 after rounding)', () => {
    const g = newWarrior();
    spawn(g, 'mon.tortoise', { anchor: 'armored_beast', band: 'ENGAGED', profile: { def: 40 } });
    const dice = scriptedDice({ variance: [0.9] });
    const ctx = encounter(g, dice, { actor: 'pc', target: 'mon.tortoise', skill: 'warrior.basic_attack' }, ['mon.tortoise']);
    const s = attackAction(ctx, 'pc', 'mon.tortoise', 'warrior.basic_attack').strikes[0];
    assert.ok(s.power * 0.1 > s.power - 40, 'DEF 40 is above the floor');
    assert.ok(Math.abs(s.post_def - s.power * 0.1) < 1e-9, s.steps.join(' | '));
    assert.equal(s.final, Math.max(1, Math.round(s.post_def * 0.9)));
});

test('an ordinary legal attack always connects and never crits: 300 seeded attacks, every strike deals damage', () => {
    let strikes = 0;
    for (let seed = 1; seed <= 150; seed++) {
        for (const skill of ['warrior.basic_attack', 'warrior.heavy_slash']) {
            const g = newWarrior();
            spawn(g, 'mon.boar', { band: 'ENGAGED' });
            const ctx = encounter(g, new Dice(seed, 0), { actor: 'pc', target: 'mon.boar', skill }, ['mon.boar']);
            const r = attackAction(ctx, 'pc', 'mon.boar', skill);
            for (const s of r.strikes) {
                strikes += 1;
                assert.ok(s.final >= 1 && s.hp_after < s.hp_before, `seed ${seed} ${skill}`);
                assert.equal(s.crit, undefined, `seed ${seed} ${skill}: no random Crit`);
            }
        }
    }
    assert.equal(strikes, 300);
    // creatures too: the boar's Gore lands every time, with no Hit value in its profile
    for (let seed = 1; seed <= 50; seed++) {
        const g = newWarrior();
        spawn(g, 'mon.boar', { band: 'ENGAGED' });
        const ctx = encounter(g, new Dice(seed, 0), { actor: 'mon.boar', target: 'pc' }, ['mon.boar']);
        assert.equal(ctx.enc.combatants['mon.boar'].fixed.hit, undefined);
        const w = attackAction(ctx, 'mon.boar', 'pc', null);
        assert.ok(w.strikes[0].final >= 1 && !w.strikes[0].crit, `seed ${seed}`);
    }
});

test('Partial Cover: -25% damage for that attack; between fighters ENGAGED no cover stands; Full Cover blocks', () => {
    const shot = (g, skill, cover, band) => {
        spawn(g, 'mon.boar', { cover, band });
        const dice = scriptedDice({ variance: [1] });
        const ctx = encounter(g, dice, { actor: 'pc', target: 'mon.boar', skill }, ['mon.boar']);
        const before = clone(ctx.enc.combatants.pc.current), rolled = dice.n;
        return { r: attackAction(ctx, 'pc', 'mon.boar', skill), dice, rolled, before, ctx };
    };
    const open = shot(newMage(), 'mage.arcane_bolt', 'none', 'SHORT').r.strikes[0];
    const covered = shot(newMage(), 'mage.arcane_bolt', 'partial', 'SHORT').r.strikes[0];
    assert.equal(covered.cover, '-25%');
    assert.equal(covered.final, Math.round(open.post_def * 0.75));
    assert.ok(covered.steps.some((x) => x === `Partial Cover -25% = ${open.post_def * 0.75}`), covered.steps.join(' | '));
    // 4.3.0-c.6.6.54: between fighters ENGAGED with each other no cover of the place stands (src/combat.js partialCoverAt)
    const engaged = shot(newWarrior(), 'warrior.basic_attack', 'partial', 'ENGAGED').r.strikes[0];
    assert.equal(engaged.cover, undefined);
    assert.equal(engaged.final, shot(newWarrior(), 'warrior.basic_attack', 'none', 'ENGAGED').r.strikes[0].final);
    // Full Cover: no line of sight, nothing spent, nothing rolled
    const blocked = shot(newMage(), 'mage.arcane_bolt', 'full', 'SHORT');
    assert.match(blocked.r.illegal, /behind full cover/);
    assert.equal(blocked.dice.n, blocked.rolled);
    assert.deepEqual(blocked.ctx.enc.combatants.pc.current, blocked.before);
    // the preview the player sees uses the same rule
    const p = shot(newMage(), 'mage.arcane_bolt', 'partial', 'SHORT');
    assert.deepEqual(damagePreview(p.ctx.enc, content, 'mon.boar').map((o) => [o.name, o.cover]), [['Basic Attack', 'applies'], ['Arcane Bolt', 'applies']]);
});

test('an invalid target is rejected before any cost or roll: not in the fight, dead, or the attacker\'s unknown Skill', () => {
    const g = newWarrior();
    spawn(g, 'mon.boar', { band: 'ENGAGED' });
    const dice = scriptedDice();
    const ctx = encounter(g, dice, { actor: 'pc', target: 'mon.boar', skill: 'warrior.heavy_slash' }, ['mon.boar']);
    const before = clone(ctx.enc.combatants.pc.current), rolled = dice.n;
    assert.match(attackAction(ctx, 'pc', 'mon.nobody', 'warrior.heavy_slash').illegal, /not an active combatant/);
    ctx.enc.combatants['mon.boar'].current.defeated = true;
    assert.match(attackAction(ctx, 'pc', 'mon.boar', 'warrior.heavy_slash').illegal, /not an active combatant/);
    ctx.enc.combatants['mon.boar'].current.defeated = false;
    assert.match(attackAction(ctx, 'pc', 'mon.boar', 'warrior.charge').illegal, /does not know Charge/);
    assert.equal(dice.n, rolled);
    assert.deepEqual(ctx.enc.combatants.pc.current, before);
});

test('a monster\'s true Ambush (it was concealed when it committed) gives its Opening Action the same guaranteed ×1.5', () => {
    const g = newWarrior();
    spawn(g, 'mon.wolf', { anchor: 'wolf', band: 'ENGAGED' });
    applyEvent(g.state, { t: 'scene.concealed', d: { ids: ['mon.wolf'] } });
    const dice = scriptedDice({ variance: [1, 1] });
    const ctx = encounter(g, dice, { actor: 'mon.wolf', target: 'pc' }, ['mon.wolf']);
    assert.equal(ctx.enc.ambush, true);
    assert.match(ctx.enc.ambush_reason, /guaranteed Critical Hit ×1.5/);
    const res = runCombat(ctx, null);
    const opening = res.records[0];
    assert.equal(opening.actor, 'mon.wolf');
    assert.equal(opening.opening, true);
    assert.equal(opening.strikes[0].crit.multiplier, 1.5);
    assert.equal(opening.strikes[0].final, Math.round(opening.strikes[0].post_def * 1.5)); // variance 1.0, ×1.5, round once
    // its later Turns are ordinary: they land and do not crit
    const later = res.records.slice(1).filter((r) => r.actor === 'mon.wolf' && r.kind === 'attack');
    for (const r of later) assert.equal(r.strikes[0].crit, undefined);
    // the same wolf attacking openly: no Opening Action, no crit
    const g2 = newWarrior();
    spawn(g2, 'mon.wolf', { anchor: 'wolf', band: 'ENGAGED' });
    const ctx2 = encounter(g2, scriptedDice(), { actor: 'mon.wolf', target: 'pc' }, ['mon.wolf']);
    assert.equal(ctx2.enc.ambush, false);
});

test('an out-of-range attack is illegal before any cost, ammunition or roll (Core #21, #24)', () => {
    const g = newWarrior();
    spawn(g, 'mon.boar', { band: 'LONG' });
    const dice = scriptedDice();
    const ctx = encounter(g, dice, { actor: 'pc', target: 'mon.boar', skill: 'warrior.basic_attack' }, ['mon.boar']);
    const before = clone(ctx.enc.combatants.pc.current), rolled = dice.n;
    const r = attackAction(ctx, 'pc', 'mon.boar', 'warrior.basic_attack');
    assert.match(r.illegal, /reaches ENGAGED at most/);
    assert.deepEqual(ctx.enc.combatants.pc.current, before);
    assert.equal(dice.n, rolled);
});

test('Alaric\'s Ambush only against a genuinely unaware target; its Opening Action is a guaranteed Critical Hit ×1.5', () => {
    for (const [aware, ambush] of [['unaware', true], ['suspicious', false], ['aware', false]]) {
        const g = newWarrior();
        spawn(g, 'mon.boar', { aware, band: 'ENGAGED' });
        const dice = scriptedDice({ variance: [1] });
        const ctx = encounter(g, dice, { actor: 'pc', target: 'mon.boar', skill: 'warrior.heavy_slash' }, ['mon.boar']);
        assert.equal(ctx.enc.ambush, ambush, aware);
        if (!ambush) continue;
        const res = runCombat(ctx, null);
        const opening = res.records[0];
        assert.equal(opening.opening, true);
        assert.equal(opening.strikes[0].crit.multiplier, 1.5);
        assert.equal(opening.strikes[0].final, Math.round(opening.strikes[0].post_def * 1.5)); // variance 1.0, ×1.5, round once
        assert.equal(dice.log.filter((x) => x.kind === 'd100').length, 0, 'no Hit or Crit roll');
    }
});

test('N10-02 Initiative = floor(AGI + PER × 0.5) for every core-stat combatant; ties are resolved once without bias (PER does not break them)', () => {
    const g = newWarrior();
    Object.assign(g.state.entities.pc.sheet.stats, { AGI: 6, PER: 6 });
    assert.equal(deriveCharacter(g.state.entities.pc.sheet, content).init, 9); // AGI 6, PER 6
    const sheet = (agi, per) => { const s = humanSheet(content.templates.get('laborer'), { level: 1 }, content); s.stats.AGI = agi; s.stats.PER = per; return s; };
    for (const [id, agi, per] of [['npc.a', 7, 4], ['npc.b', 5, 8], ['npc.c', 4, 3]]) {
        applyEvent(g.state, { t: 'entity.created', d: { entity: { id, kind: 'npc', name: id, descriptors: [], status: 'alive', location: g.state.scene.location } } });
        applyEvent(g.state, { t: 'entity.sheet_set', d: { id, sheet: sheet(agi, per) } });
        applyEvent(g.state, { t: 'scene.entered', d: { id, band: 'MEDIUM' } });
    }
    const dice = scriptedDice({ pick: ['npc.a', 'pc'] });
    const ctx = encounter(g, dice, { actor: 'npc.a', target: 'pc' }, ['npc.a', 'npc.b', 'npc.c']);
    const init = Object.fromEntries(Object.values(ctx.enc.combatants).map((c) => [c.id, c.fixed.init]));
    assert.deepEqual(init, { pc: 9, 'npc.a': 9, 'npc.b': 9, 'npc.c': 5 }, '6+3, 7+2, 5+4, floor(4+1.5)');
    // pc, a and b tie at 9: the higher PER (b) gets no priority; the unbiased picks decide (a, then pc), c (5) acts last
    assert.deepEqual(ctx.enc.order, ['npc.a', 'pc', 'npc.b', 'npc.c']);
    assert.equal(dice.n, 2, 'three tied: two picks');
    assert.deepEqual(initiativeOrder(ctx.enc, scriptedDice({ pick: ['npc.b', 'pc'] })), ['npc.b', 'pc', 'npc.a', 'npc.c']);
});

// N10-02/N10-03 (ENT-444/445): until N9 "PER stays out of combat math". PER now enters a fight only through Initiative and
// the Skills whose scaling names it (Piercing Thrust, Bow Shot, dynamic precision Skills); an AGI Skill deals the same
test('PER enters combat only through Initiative and the Skills that name it: the same Heavy Slash fight with PER 1 and PER 11 deals the same damage; its non-combat checks stay', () => {
    const fight = (per) => {
        const g = newWarrior();
        Object.assign(g.state.entities.pc.sheet.stats, { AGI: 6, PER: per });
        spawn(g, 'mon.wolf', { anchor: 'wolf', band: 'ENGAGED' });
        const ctx = encounter(g, new Dice(99, 0), { actor: 'pc', target: 'mon.wolf', skill: 'warrior.heavy_slash' }, ['mon.wolf']);
        const res = runCombat(ctx, null);
        return { order: ctx.enc.order, init: ctx.enc.combatants.pc.fixed.init, records: res.records.map((r) => (r.strikes || []).map((s) => s.final)) };
    };
    // PER 1 and 11: Initiative 6 and 11, both below the wolf's 12 – the same order, so the same dice for the same strikes
    const low = fight(1), high = fight(11);
    assert.deepEqual([low.init, high.init], [6, 11], 'AGI 6 + half of PER');
    assert.deepEqual(low.order, high.order);
    assert.deepEqual(low.records, high.records, 'Heavy Slash (no PER in its scaling) deals the same');
    // Core #8: Detection Score = PER (stealth vs detection, tracking, noticing ambushers) is unchanged
    const g = newWarrior();
    g.state.entities.pc.sheet.stats.PER = 6;
    applyEvent(g.state, { t: 'entity.created', d: { entity: { id: 'npc.watch', kind: 'npc', name: 'Watch', descriptors: ['watchman'], status: 'alive', location: g.state.scene.location } } });
    const s = humanSheet(content.templates.get('guard'), { level: 1 }, content);
    s.stats.PER = 11;
    applyEvent(g.state, { t: 'entity.sheet_set', d: { id: 'npc.watch', sheet: s } });
    assert.equal(detectionScore(g.state, content, 'npc.watch'), 11);
    assert.equal(detectionScore(g.state, content, 'pc'), 6);
});

test('defensive Skill effect lasts until the start of the user\'s next Turn (Core #13)', () => {
    const g = new Game(content);
    g.turn('Warrior');
    g.turn('Guard and Heavy Slash');
    spawn(g, 'mon.wolf', { anchor: 'wolf', band: 'ENGAGED' });
    const dice = scriptedDice({ d100: [99, 99, 99, 99], variance: [1, 1] });
    const ctx = encounter(g, dice, { actor: 'mon.wolf', target: 'pc' }, ['mon.wolf']);
    ctx.enc.round = 1; ctx.enc.turn_index = ctx.enc.order.indexOf('pc'); ctx.enc.current = 'pc'; ctx.enc.round_marker = 1 + ctx.enc.turn_index / 100;
    const r = skillAction(ctx, 'pc', 'warrior.guard');
    assert.equal(r.cost.after, 100 - content.skills.get('warrior.guard').cost.amount);
    assert.equal(ctx.enc.combatants.pc.current.effects.length, 1);
    const res = runCombat(ctx, { kind: 'hold' });
    assert.ok(res.records.some((x) => x.actor === 'mon.wolf'), 'wolf acted while Guard was up');
    assert.equal(res.stopped, 'pc_turn');
});

test('NPC policy: skittish flees, aggressive closes in, non-hostile unharmed person seeks cover', () => {
    const g = newWarrior();
    spawn(g, 'mon.deer', { anchor: 'deer', band: 'SHORT' });
    spawn(g, 'mon.wolf', { anchor: 'wolf', band: 'MEDIUM' });
    applyEvent(g.state, { t: 'entity.created', d: { entity: { id: 'npc.hunter', kind: 'npc', name: 'Hunter', descriptors: ['hunter'], status: 'alive', location: g.state.scene.location } } });
    applyEvent(g.state, { t: 'entity.sheet_set', d: { id: 'npc.hunter', sheet: { ...humanSheet(content.templates.get('hunter'), {}, content), generated: { temperament: 'cautious' } } } });
    applyEvent(g.state, { t: 'scene.entered', d: { id: 'npc.hunter', band: 'MEDIUM' } });
    const ctx = encounter(g, scriptedDice(), { actor: 'pc', target: 'mon.wolf', skill: 'warrior.basic_attack' }, ['mon.deer', 'mon.wolf', 'npc.hunter']);
    assert.equal(npcDecide(ctx, 'mon.deer').kind, 'flee');
    assert.equal(npcDecide(ctx, 'mon.wolf').kind, 'close_and_attack');
    assert.equal(npcDecide(ctx, 'npc.hunter').kind, 'cover');
    ctx.enc.combatants['npc.hunter'].current.hp -= 10;
    assert.equal(npcDecide(ctx, 'npc.hunter').kind, 'close_and_attack', 'once hurt, its temperament decides');
});

test('DefeatXP: Level*base_per_level × rank-gap × type, locked against the PC Rank at encounter start (Core #25)', () => {
    // base_per_level was 10 until 4.0.8 and is 12 since the XP balance of the live test 30.09. (content test: Core text)
    const B = (content.rules.xp.base_per_level * content.rules.xp.reward_multiplier);
    assert.equal(defeatXp(1, 'normal', 'F', content), B);
    assert.equal(defeatXp(2, 'normal', 'F', content), 2 * B);
    assert.equal(defeatXp(15, 'normal', 'F', content), 15 * B * 2); // E vs F: x2
    assert.equal(defeatXp(30, 'elite', 'F', content), 30 * B * 4 * 1.5); // D vs F: x4, Elite x1.5
    assert.equal(defeatXp(1, 'boss', 'E', content), Math.round(B * 0.5 * 2.5)); // F vs E: x0.5, Boss x2.5, rounded half up
    assert.equal(defeatXp(10, 'normal', 'C', content), Math.round(10 * B * 0.25)); // F vs C: gap -3 -> x0.25
});

test('Level-up WHILE loop with carry-over, +5 free points and no automatic favored growth, no refill (Core #3)', () => {
    const g = newWarrior();
    const s = g.state.entities.pc.sheet;
    const stats = { ...s.stats }, hp = s.hp, maxHp = deriveCharacter(s, content).maxHp;
    const events = awardXp(s, 350, content, 'test');
    assert.deepEqual(events.map((e) => e.t), ['xp.changed', 'level.up', 'level.up']);
    for (const e of events) applyEvent(g.state, e);
    const after = g.state.entities.pc.sheet;
    assert.equal(after.level, 3);
    assert.equal(after.xp, 50); // 350 - 100 - 200
    assert.equal(after.free_points, 10);
    assert.deepEqual(after.stats, stats, 'no automatic favored growth');
    assert.equal(after.hp, hp, 'current HP is not refilled');
    assert.equal(deriveCharacter(after, content).maxHp, maxHp + 10);
});
