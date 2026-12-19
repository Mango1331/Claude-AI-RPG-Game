// .317 Mechanik-Verknüpfung, Paket 2 (Kampf, Ausrüstung): MV-09/10/11/14/19, GV-09, CP316-01, E6. Deterministic contrast
// cases on the engine's own functions; the composer's side (MV-08, E6 in the HUD) is tests/ui/mv317_composer.test.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { applyEvent } from '../../src/state.js';
import { scaleCreature } from '../../src/npcgen.js';
import { initEncounter, attackAction, orderedPhase, chaseOdds } from '../../src/combat.js';
import { sprintCost, sheetSprintCost, weaponNeed } from '../../src/derived.js';
import { availableActions, validateActionSelection } from '../../src/action_input.js';
import { negotiationReaction } from '../../src/engine.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { lootEvents } from '../../src/v4/loot.js';
import { upgradeOver } from '../../src/v4/items.js';
import { Dice } from '../../src/rng.js';

const c = await loadProductContent();

function warrior() {
    const g = new Game(c);
    g.turn('Warrior');
    g.turn('Heavy Slash and Guard');
    return g.state;
}
function boar(s, id, band) {
    const profile = scaleCreature(c.anchors.get('boar'), 1, 'normal', c);
    applyEvent(s, { t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, descriptors: ['boar'], anchor: 'boar', species: 'boar', status: 'alive', location: s.scene.location, profile } } });
    applyEvent(s, { t: 'scene.entered', d: { id, band, cover: 'none' } });
    applyEvent(s, { t: 'scene.awareness', d: { id, level: 'aware' } });
}
function fight(s, ids, skill = 'warrior.basic_attack') {
    const dice = new Dice(5, 0);
    const enc = initEncounter(s, c, dice, { actor: 'pc', target: ids[0], skill }, ids.map((id) => ({ id, side: 'hostile' })), 'enc.mv317');
    return { enc, content: c, dice, state: s, c: true };
}
// a learned Ranger shot beside his own Warrior techniques (a later class skill; the start offers no Ranger)
function archer() {
    const s = warrior(), sh = s.entities.pc.sheet;
    sh.skills['ranger.aimed_shot'] = { ...sh.skills['warrior.heavy_slash'] };
    boar(s, 'mon.far', 'MEDIUM');
    boar(s, 'mon.near', 'ENGAGED');
    return s;
}
const arm = (s, weapon, arrows = 10) => { s.entities.pc.sheet.equipment.weapon = weapon; s.entities.pc.sheet.inventory.standard_arrow = arrows; return s; };
const strike = (s, target, skill) => attackAction(fight(s, [target], skill), 'pc', target, skill, { validateOnly: true }).illegal || 'legal';

test('MV-09 (E1): a shot needs a bow and its arrow, a melee technique no bow; the class attack of the weapon in hand stays free', () => {
    const s = archer();
    assert.equal(strike(arm(s, 'starter_shortbow'), 'mon.far', 'ranger.aimed_shot'), 'legal');
    assert.match(strike(arm(s, 'starter_dagger'), 'mon.far', 'ranger.aimed_shot'), /Aimed Shot needs a bow in hand/, 'until .317: shot with a dagger');
    assert.match(strike(arm(s, 'starter_shortbow', 0), 'mon.far', 'ranger.aimed_shot'), /0 arrow/);
    assert.match(strike(arm(s, 'starter_shortbow'), 'mon.near', 'warrior.heavy_slash'), /Heavy Slash needs a dagger, a sword or an axe or a mace in hand/, 'until .317: a slash with a bow');
    assert.equal(strike(arm(s, 'starter_dagger'), 'mon.near', 'warrior.heavy_slash'), 'legal', 'no class lock: a dagger can slash');
    assert.equal(strike(arm(s, 'starter_arcane_staff_r2'), 'mon.near', 'warrior.basic_attack'), 'legal', 'a focus is no bow (REST-03A)');
    // the HUD offers what may be used now, the bow's own shot in place of the slash, and the other way round
    const offered = (w) => availableActions(arm(s, w), c).actions.filter((a) => a.kind === 'attack').map((a) => a.skill);
    assert.deepEqual(offered('starter_shortbow').sort(), ['ranger.aimed_shot', 'weapon.bow_shot']);
    assert.deepEqual(offered('starter_longsword_r2').sort(), ['warrior.basic_attack', 'warrior.heavy_slash']);
    // one predicate for every reader (PC, NPC, counter, atelier)
    const aimed = c.skills.get('ranger.aimed_shot'), slash = c.skills.get('warrior.heavy_slash');
    assert.deepEqual([weaponNeed(aimed, 'bow'), weaponNeed(aimed, 'melee'), weaponNeed(slash, 'bow'), weaponNeed(slash, 'precision')],
        [null, 'a bow in hand', 'a dagger, a sword or an axe or a mace in hand', null]);
});

test('CP316-01: the sprint after a fleeing foe books the armor STA once, refuses without it; the step after it costs nothing', () => {
    const run = (sta, kind) => {
        const s = warrior();
        s.entities.pc.sheet.equipment.armor = 'starter_heavy_armor'; // chase in plate, independent of the starting kit
        boar(s, 'mon.a', 'MEDIUM');
        const ctx = fight(s, ['mon.a']);
        ctx.enc.combatants.pc.current.sta = sta;
        ctx.enc.log.push({ round: ctx.enc.round, actor: 'mon.a', kind: 'move', fleeing: true });
        const odds = chaseOdds(ctx.enc, 'mon.a');
        const r = orderedPhase(ctx, [{ kind, dir: 'closer', target: 'mon.a' }]);
        return { r, odds, sta: ctx.enc.combatants.pc.current.sta, pc: ctx.enc.combatants.pc };
    };
    const full = run(100, 'sprint'), cost = sprintCost(full.pc.fixed.armor_class, full.pc.fixed.stats?.STR);
    assert.equal(full.pc.fixed.armor_class, 'Heavy');
    assert.ok(cost > 0);
    assert.equal(full.r.records[0].chase, true);
    assert.deepEqual(full.r.records[0].cost, { resource: 'sta', amount: cost, before: 100, after: 100 - cost }, 'until .317: the chase sprint was free');
    assert.equal(full.sta, 100 - cost, 'booked once');
    const short = run(cost - 1, 'sprint');
    assert.match(short.r.illegal, new RegExp(`requires ${cost} STA`));
    assert.equal(short.sta, cost - 1);
    const step = run(100, 'move');
    assert.ok(!step.r.illegal, step.r.illegal);
    assert.equal(step.sta, 100, 'the ordinary step after it is no sprint');
    // MV-10: the chance is shown before the roll, the same one the chase rolls against
    assert.equal(full.odds.chance, full.r.records[0].escape.chance);
});

test('MV-10: the chase odds exist only for a foe that fled; the preview of a step after it carries them', () => {
    const s = warrior();
    boar(s, 'mon.a', 'MEDIUM');
    const ctx = fight(s, ['mon.a']);
    assert.equal(chaseOdds(ctx.enc, 'mon.a'), null, 'no flight, no chase');
    ctx.enc.log.push({ round: ctx.enc.round, actor: 'mon.a', kind: 'move', fleeing: true });
    s.encounter = ctx.enc;
    const odds = chaseOdds(ctx.enc, 'mon.a');
    assert.ok(odds.chance > 0 && odds.chance < 100);
    const v = validateActionSelection({ id: 'x', kind: 'move', dir: 'closer', target: 'mon.a' }, s, c);
    assert.ok(v.ok, v.reason);
    assert.deepEqual(v.preview.chase, odds);
    ctx.enc.combatants['mon.a'].current.band = 'ENGAGED';
    assert.equal(chaseOdds(ctx.enc, 'mon.a'), null, 'caught or close is no flight');
});

test('GV-09 (G5): the scene sprint costs the armor STA of the fight sprint; light armor and an ordinary step cost nothing', async () => {
    const scene = async (cls, skills) => {
        const s = (await campaign(c, { seed: 4, cls, skills })).state();
        boar(s, 'mon.a', 'SHORT');
        applyEvent(s, { t: 'scene.awareness', d: { id: 'mon.a', level: 'unaware' } });
        return s;
    };
    const heavy = await scene('Warrior', 'Heavy Slash + Guard'), cost = sheetSprintCost(heavy.entities.pc.sheet, c);
    assert.ok(cost > 0);
    assert.match(availableActions(heavy, c).actions.find((a) => a.key === 'sprint:away').label, new RegExp(`· ${cost} STA`));
    // away from it (a run at a foe that would answer it opens the fight, whose own sprint books the same price)
    const go = (s, sprint) => playerTurnV4(structuredClone(s), c, 'I run off.', { commands: [{ seq: 1, type: 'move', ...(sprint ? { sprint: true } : {}), dir: 'away', target: 'mon.a', quote: 'I run off.' }], c: true })
        .events.filter((e) => e.t === 'resource.changed' && e.d.resource === 'sta').map((e) => e.d.value);
    assert.deepEqual(go(heavy, true), [100 - cost], 'until .317: the scene sprint was free');
    assert.deepEqual(go(heavy, false), [], 'a walk or step is not made dearer');
    const tired = structuredClone(heavy);
    tired.entities.pc.sheet.sta = cost - 1;
    assert.ok(validateActionSelection({ id: 'x', kind: 'sprint', dir: 'away', target: 'mon.a' }, heavy, c).ok);
    assert.match(validateActionSelection({ id: 'x', kind: 'sprint', dir: 'away', target: 'mon.a' }, tired, c).reason || '', new RegExp(`needs ${cost} STA`));
    const light = await scene('Mage', 'Flame Lance + Focused Ward');
    assert.equal(sheetSprintCost(light.entities.pc.sheet, c), 0);
    assert.deepEqual(go(light, true), []);
});

test('MV-11 (E2): a settlement after a kill leaves the killed foe\'s spoils, once; the one that settled keeps its own', () => {
    const s = warrior();
    boar(s, 'mon.a', 'ENGAGED');
    boar(s, 'mon.b', 'ENGAGED');
    const { enc } = fight(s, ['mon.a', 'mon.b']);
    Object.assign(enc.combatants['mon.a'].current, { hp: 0, defeated: true });
    enc.defeated.push('mon.a');
    applyEvent(s, { t: 'entity.status', d: { id: 'mon.a', status: 'dead' } });
    enc.trigger_done = true;
    enc.negotiation = { id: 'neg.1', stage: 'offered', terms: [], released: [] };
    applyEvent(s, { t: 'encounter.updated', d: { encounter: enc } });
    // what the killed boar alone leaves (the share is seeded by fight and foe; the living one leaves nothing)
    const parts = (events) => events.filter((e) => e.t === 'object.created' && e.d.object.source?.how === 'loot').map((e) => [e.d.object.name, e.d.object.qty]);
    const own = parts(lootEvents(structuredClone(s), c, structuredClone(enc)).events);
    assert.ok(own.length > 0);
    const r = negotiationReaction(s, c, { offer: 'neg.1', choice: 'accept', speaker: 'mon.b', members: [{ id: 'mon.b' }], terms: [], evidence: 'it lowers its head' });
    assert.equal(r.outcome.ended?.reason, 'negotiated');
    assert.deepEqual(parts(r.events), own, 'until .317: nothing after a settlement; never the one that settled');
    assert.equal(r.state.entities['mon.b'].status, 'alive');
    assert.equal(lootEvents(r.state, c, enc).events.length, 0, 'no second share of the same kill');
});

test('E6 / MV-19: a deliberate strike at one that surrendered is no more refused in a combination than alone; a step closer that changes nothing is not offered', () => {
    const s = warrior();
    boar(s, 'mon.a', 'ENGAGED');
    boar(s, 'mon.b', 'ENGAGED');
    const ctx = fight(s, ['mon.a', 'mon.b']);
    ctx.enc.combatants['mon.b'].current.surrendered = true;
    s.encounter = ctx.enc;
    const alone = attackAction(ctx, 'pc', 'mon.b', 'warrior.basic_attack', { validateOnly: true });
    assert.ok(!alone.illegal, alone.illegal);
    const both = orderedPhase(ctx, [{ kind: 'sidestep' }, { kind: 'attack', target: 'mon.b', skill: 'warrior.basic_attack' }], { preview: true });
    assert.ok(!both.illegal, 'until .317: "Invalid combat target" in the combination only');
    assert.match(orderedPhase(ctx, [{ kind: 'attack', target: 'mon.b', skill: 'warrior.basic_attack' }], { preview: true, actor: 'mon.a' }).illegal || '', /Invalid combat target/, 'a foe still never turns on one that surrendered');
    const a = availableActions(s, c);
    assert.deepEqual(a.targets.find((t) => t.id === 'mon.b').surrendered, true);
    assert.ok(!a.targets.find((t) => t.id === 'mon.a').surrendered);
    const keys = a.actions.map((x) => x.key);
    assert.ok(!keys.includes('move:closer') && !keys.includes('sprint:closer'), 'until .317: "Move closer" with everyone ENGAGED spent the turn');
    assert.ok(keys.includes('move:away') && keys.includes('sprint:away'));
    ctx.enc.combatants['mon.a'].current.band = 'SHORT';
    assert.ok(availableActions(s, c).actions.some((x) => x.key === 'move:closer'), 'one foe out of reach: the step is offered again');
});

test('MV-14: a piece that betters the worn one without losing anything is named as such, never put on for him', () => {
    const s = warrior(), sh = s.entities.pc.sheet;
    const worn = c.items.get(sh.equipment.armor);
    assert.equal(upgradeOver(s, c, { ...worn }), null, 'the same piece is no upgrade');
    assert.equal(upgradeOver(s, c, { ...worn, def: (worn.def || 0) + 3 }), 'DEF +3');
    assert.equal(upgradeOver(s, c, { ...worn, def: (worn.def || 0) + 3, mdef: (worn.mdef || 0) - 1 }), null, 'a trade-off is his to weigh');
    assert.equal(upgradeOver(s, c, { ...worn, def: (worn.def || 0) + 3, rank: 'S' }), null, 'above his rank: not wearable');
    assert.equal(sh.equipment.armor, worn.id, 'nothing changed');
});
