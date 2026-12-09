// .281 Etappe 6, Teil B – E1 (Fachplan E §B4, §D1, §4 Zeilen E1, §5 O-D1-A/O-D2-A, Ergänzungen 01.12.2026; ENT-107,
// ENT-169, ENT-170; Dungeonreview R3). Two planned mechanics, E1-N1 and E1-W3, with their target proof (Sollnachweis):
//   1. E1-N1, the draw: the starter quality of an actively fighting adventurer of E is drawn by the confirmed weights
//      10/60/25/5/0 from hash32(seed|person|gear|slot), deterministic, within ±5 points over 1,000 keys (Fachplan E §4);
//      no weights for F (the kit stays) and none for D and above (not released).
//   2. E1-N1, the sheet: a newly materialised E adventurer (person.new individual_rank E, the typed field) wears the
//      weapon and armor of their class at E values of the drawn quality, each piece with its profile snapshot (the one
//      profile path of Teil A); their own Level, never Alaric's; an E person of another established role (a smith, a
//      guard) keeps the F kit; the weapon they are shown holding (armed fact) comes first, as before. No second set:
//      a later meeting, a reload, a Level gained, joining his party and coming back, death and loot; the linear checker
//      refuses a second sheet of a person.
//   3. E1-W3 (W3-a): a new contract to clear a level is booked at the level's reference, the lower bound of its fixed
//      boss span, with the fixed type standard; the generator's number goes into the audit; the same level gives the
//      same quest XP, established or not; a hunt and a contract booked before keep their own; nothing of the level's
//      slots or foes is named.
// "until .280" marks a case red on 502b4c76.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { materialise } from '../../src/engine.js';
import { Dice } from '../../src/rng.js';
import { bindPartyEquipment } from '../../src/party.js';
import { lootEvents } from '../../src/v4/loot.js';
import { validateState } from '../../src/validate.js';
import { parseBoard, bookBoard } from '../../src/v4/guild.js';
import { questXp } from '../../src/progression.js';
import * as Items from '../../src/v4/items.js';
import * as Living from '../../src/v4/living.js';
import { campaign, inject, CATA } from './patch8_lib.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';

const content = await loadProductContent();
const E = await engineAt();
const WEIGHTS = { crude: 10, common: 60, fine: 25, superior: 5, exceptional: 0 };

// ------------------------------------------------------------------------------------------------ 1. the draw
test('E1-N1 (ENT-170): the starter quality of an E adventurer is drawn by 10/60/25/5/0, deterministically, ±5 points over 1,000 keys; F, D and above draw none', () => {
    const { starterQuality } = Items;
    assert.equal(typeof starterQuality, 'function', 'until .280: no starter gear above F');
    assert.deepEqual(Object.fromEntries(Object.entries(content.gear.instances.npc_starter_quality.E)), WEIGHTS, 'the confirmed starting value');
    for (const slot of ['weapon', 'armor']) {
        const counts = {};
        for (let i = 0; i < 1000; i++) {
            const tier = starterQuality(content, 'E', `7|npc.person_${i}|gear|${slot}`);
            counts[tier] = (counts[tier] || 0) + 1;
        }
        for (const [tier, w] of Object.entries(WEIGHTS)) assert.ok(Math.abs((counts[tier] || 0) / 10 - w) <= 5, `${slot} ${tier}: ${(counts[tier] || 0) / 10}% against ${w}%`);
        assert.equal(counts.exceptional, undefined, 'weight 0: never');
    }
    // deterministic: the same key the same tier; the order of the weights in the file decides nothing
    const keys = Array.from({ length: 200 }, (_, i) => `seed|npc.k${i}|gear|weapon`);
    const first = keys.map((k) => starterQuality(content, 'E', k));
    assert.deepEqual(keys.map((k) => starterQuality(content, 'E', k)), first);
    const was = content.gear.instances.npc_starter_quality.E;
    try {
        content.gear.instances.npc_starter_quality.E = Object.fromEntries(Object.entries(WEIGHTS).reverse());
        assert.deepEqual(keys.map((k) => starterQuality(content, 'E', k)), first);
    } finally { content.gear.instances.npc_starter_quality.E = was; }
    for (const rank of ['F', 'D', 'C', 'S']) assert.equal(starterQuality(content, rank, keys[0]), null, `${rank}: no starter gear of its own`);
    // the piece: the kit item's base at E values (the E table, as an E offer has them), its whole snapshot on it
    const sword = Items.starterPiece(content, content.items.get('starter_longsword'), 'E', 'k|gear|weapon');
    const q = starterQuality(content, 'E', 'k|gear|weapon');
    assert.deepEqual(sword.profile, Items.gearOfferProfile(content, { base: 'longsword', quality: q, what: 'E-Rank' }));
    assert.equal(sword.atk, content.gear.instances.e_weapon_values[q]);
    for (const k of ['rank', 'slot', 'family', 'atk', 'matk', 'def', 'mdef']) assert.equal(sword[k], sword.profile[k], k);
    assert.equal(Items.starterPiece(content, content.items.get('starter_longsword'), 'D', 'k|gear|weapon'), null, 'no D gear');
});

// ------------------------------------------------------------------------------------------------ 2. the sheet
const fixture = JSON.parse(fs.readFileSync(new URL('./fixtures/run13_boards.json', import.meta.url)));
function meet(d, pcLevel = 1) {
    const s = structuredClone(fixture.states[8]);
    s.entities.pc.sheet.level = pcLevel;
    s.last.outcome = { c: true, auth: { c: true, timeCap: 0 }, expected_keys: {} };
    const before = structuredClone(s);
    const r = applyWorld(s, content, { scene: s.scene.at, expected: {}, deltas: [{ seq: 1, type: 'person.new', present: true, relevant: true, threat: false, band: 'SHORT', armed: null, individual_rank: 'E', ...d }] }, { msg: 99 });
    const id = r.events.find((e) => e.t === 'entity.created' && e.d.entity.kind === 'npc')?.d.entity.id;
    assert.ok(id, JSON.stringify(r.record?.rejected));
    return { s: r.state, id, before, events: r.events };
}
const KAEL = { ref: 'kael', name: 'Kael', role: 'mercenary', desc: ['scarred sellsword'] };

test('E1-N1 (ENT-107, ENT-170): a new E adventurer wears E weapon and armor of the drawn quality with their snapshot, by their own Level; another established role and the weapon they are shown holding keep what they had', () => {
    const { s, id, before, events } = meet(KAEL);
    const sheet = s.entities[id].sheet;
    assert.equal(sheet.template, 'experienced_adventurer');
    assert.equal(sheet.generated.rank, 'E');
    assert.equal(sheet.class, 'warrior');
    const key = `${s.rng.seed}|${id}`;
    const weapon = sheet.equipment.weapon, armor = sheet.equipment.armor;
    assert.equal(weapon.profile?.rank, 'E', `until .280: the F starter kit (${weapon.name}, ATK ${weapon.atk})`);
    assert.equal(weapon.profile.quality, Items.starterQuality(content, 'E', `${key}|gear|weapon`));
    assert.equal(armor.profile.quality, Items.starterQuality(content, 'E', `${key}|gear|armor`));
    assert.deepEqual([weapon.profile.base, weapon.profile.title, weapon.atk], ['martial_weapon', 'longsword', content.gear.instances.e_weapon_values[weapon.profile.quality]]);
    assert.deepEqual([armor.profile.base, armor.profile.rank], ['heavy_armor', 'E']);
    assert.deepEqual(armor.profile, Items.gearOfferProfile(content, { base: 'heavy_armor', quality: armor.profile.quality, what: 'E-Rank' }));
    assert.deepEqual(validateState(s, content), [], 'the pieces show their profiles (STATE_REGIONS.equipment)');
    // never Alaric's Level: the same person met by an Alaric of Level 25 has the same sheet; a reload folds to it
    assert.deepEqual(meet(KAEL, 25).s.entities[id].sheet, sheet);
    const reload = structuredClone(before);
    for (const e of events) applyEvent(reload, e);
    assert.deepEqual(reload.entities[id].sheet, sheet);
    // the linear checker (tools/replay/mechanical_invariants.mjs) takes the record and refuses a second sheet of a person
    const lin = structuredClone(before);
    Pruefer.checkRecord(E, lin, events, 'meet');
    assert.throws(() => Pruefer.checkRecord(E, lin, events.filter((e) => e.t === 'entity.sheet_set'), 'again'), /second sheet/);

    // an E person whose established role is another template's (a smith, a guard): the F kit, no snapshot, as before
    for (const role of ['smith', 'town guard']) {
        const other = meet({ ref: role, name: 'Rovan', role, desc: ['retired veteran'] });
        const eq = other.s.entities[other.id].sheet.equipment;
        assert.ok(/^Starter /.test(eq.weapon.name) && !eq.weapon.profile && !eq.armor?.profile, `${role}: ${JSON.stringify(eq)}`);
    }
    // the weapon they are shown holding comes first, as before; .282 K7 (S6/S7, E6-01): a weapon the story sets apart (its
    // quality) stays the one it is, F fine, with its whole profile of the one table (no E of its own, never upgraded)
    const held = meet({ ...KAEL, armed: 'a fine longsword' });
    const hs = held.s.entities[held.id].sheet;
    assert.equal(hs.generated.weapon, 'established');
    assert.deepEqual([hs.equipment.weapon.name, hs.equipment.weapon.profile?.rank, hs.equipment.weapon.profile?.quality, hs.equipment.weapon.atk], ['Fine longsword', 'F', 'fine', content.gear.instances.f_weapon_values.fine]);
    // .282 K7 (S7, ENT-374): one named only by the kind of weapon ("a sword") is the piece of that kind of their Rank
    const plain = meet({ ...KAEL, armed: 'a sword' });
    const ps = plain.s.entities[plain.id].sheet;
    assert.deepEqual([ps.equipment.weapon.profile?.rank, ps.equipment.weapon.profile?.title], ['E', 'sword'], 'until .281: an F sword without rank');
    assert.equal(hs.equipment.armor.profile.rank, 'E');
});

test('E1-N1 (ENT-170): no second set and no upgrade: a later meeting, a Level gained, joining his party and coming back, death and loot keep the one set', () => {
    const { s, id } = meet(KAEL);
    const sheet = structuredClone(s.entities[id].sheet);
    // a later meeting, and a Level gained: the sheet is read, never built again
    const later = [];
    s.entities[id].sheet.level = 29;
    materialise(s, content, Dice.from(s), (e) => later.push(e), id);
    assert.deepEqual(later, []);
    assert.deepEqual(s.entities[id].sheet.equipment, sheet.equipment, 'no upgrade at a higher Level');
    s.entities[id].sheet.level = sheet.level;
    // joining his party: each piece becomes the object it is (its own E profile, never the wearer's Rank); coming back
    // binds nothing again
    const bound = [];
    bindPartyEquipment(s, content, id, (e) => { bound.push(e); applyEvent(s, e); });
    const made = bound.filter((e) => e.t === 'object.created').map((e) => e.d.object);
    assert.deepEqual(made.map((o) => [o.profile.rank, o.profile.quality, o.profile.slot]), [['E', sheet.equipment.weapon.profile.quality, 'weapon'], ['E', sheet.equipment.armor.profile.quality, 'armor']]);
    assert.deepEqual(made.map((o) => o.profile), [sheet.equipment.weapon.profile, sheet.equipment.armor.profile]);
    const again = [];
    bindPartyEquipment(s, content, id, (e) => again.push(e));
    assert.deepEqual(again, [], 'no second set on his return');
    assert.deepEqual(validateState(s, content), []);
    // death and loot: the objects change hands, nothing new is made of them; a second reading of the loot adds nothing
    const objects = Object.keys(s.objects).length;
    applyEvent(s, { t: 'entity.status', d: { id, status: 'dead' } });
    const enc = { id: 'enc.e1', combatants: { pc: { id: 'pc', side: 'pc', current: { hp: 10 } }, [id]: { id, side: 'hostile', current: { defeated: true } } }, participation: { pc: { from: 0, qualified: true } }, defeated: [id] };
    for (const e of lootEvents(s, content, enc).events) applyEvent(s, e);
    assert.deepEqual(made.map((o) => s.objects[o.id].holder), [{ entity: 'pc' }, { entity: 'pc' }]);
    assert.equal(Object.keys(s.objects).length, objects);
    assert.deepEqual(lootEvents(s, content, enc).events.filter((e) => e.t === 'object.created' || e.t === 'object.moved'), []);
    // a person whose pieces no object stands behind: the loot is each piece once, with its own E profile and quality
    const fresh = meet(KAEL).s;
    applyEvent(fresh, { t: 'entity.status', d: { id, status: 'dead' } });
    const loot = lootEvents(fresh, content, enc).events.filter((e) => e.t === 'object.created').map((e) => e.d.object);
    assert.deepEqual(loot.map((o) => o.profile), [sheet.equipment.weapon.profile, sheet.equipment.armor.profile]);
    assert.deepEqual(loot.map((o) => o.name), [`E-Rank ${sheet.equipment.weapon.name}`, `E-Rank ${sheet.equipment.armor.name}`]);
});

// ------------------------------------------------------------------------------------------------ 3. W3-a
const CLEAR = (level, qtype, title = 'Skeletons in the Upper Galleries') => ({ title, client: 'Temple Wardens of Alderwatch', rank: 'Novice', level, qtype, payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] });
const HUNT = { title: 'Rats in the Mill', client: 'the miller', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 40, task: 'Kill the rats in the mill.', desired_end_state: 'The rats in the mill are dead.', objectives: [{ verb: 'DEFEAT', what: 'giant rats', qty: 3, unit: null, where: 'the old mill' }], proof: [] };
const NEED = { branch: 'loc.alderwatch', rank: 'Novice', missing: 1, day: 1, have: [], c: true };
function book(s, listings) {
    const events = [];
    bookBoard(s, content, NEED, listings, (e) => { events.push(e); applyEvent(s, e); });
    return events.filter((e) => e.t === 'quest.created').map((e) => e.d.quest);
}

test('E1-W3 (W3-a, ENT-169; Dungeonreview R3): a new contract to clear a level is booked at the lower bound of its fixed boss span, type standard, the generator\'s number in its audit; same level, same XP; hunts and booked contracts keep their own', async () => {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    const s0 = g.state();
    assert.equal(Living.livingOf(s0, CATA), null, 'the Catacombs are not established yet');
    // the level's fixed spans: those its establishment fixes (F band 1–14: boss 5–9), the same before and after
    const spans = Living.spansFor(content, s0.places[CATA].dungeon.levels?.[1] || s0.places[CATA].dungeon.rank);
    const ref = spans.boss[0];
    assert.equal(ref, 5);
    const p = parseBoard(JSON.stringify({ listings: [CLEAR(1, 'minor')] }), content, NEED, s0);
    assert.equal(p.listings?.length, 1, JSON.stringify(p));
    const s = structuredClone(s0);
    const [q] = book(s, p.listings);
    assert.deepEqual(q.clear, { dungeon: CATA, floor: 1 });
    assert.deepEqual([q.level, q.qtype], [ref, 'standard'], `until .280: the generator's level 1 minor (${q.level} ${q.qtype})`);
    assert.deepEqual(q.audit, ['quest level 1 minor set to the level\'s clearance reference 5 standard']);
    assert.equal(q.payout_gold, 60, 'the payout stays the generator\'s');
    // established: the same reference from the spans dungeon.established fixed; another number of the generator for the
    // same level is set to it, so the same level gives the same quest XP; one at the reference has no audit
    const est = structuredClone(s0);
    for (const e of Living.establishEvents(est, content, CATA)) applyEvent(est, e);
    assert.deepEqual(Living.livingOf(est, CATA).floors[1].spans, spans);
    const [high] = book(est, [CLEAR(9, 'dangerous', 'Bones Below')]);
    const [exact] = book(structuredClone(est), [CLEAR(5, 'standard', 'The Galleries')]);
    assert.deepEqual([high.level, high.qtype, exact.level, exact.qtype, exact.audit], [ref, 'standard', ref, 'standard', undefined]);
    assert.equal(questXp(high.level, high.qtype, content), questXp(q.level, q.qtype, content));
    assert.equal(questXp(q.level, q.qtype, content), questXp(5, 'standard', content));
    if (Living.clearReference) {
        assert.deepEqual(Living.clearReference(s0, content, q.clear), { level: ref, qtype: 'standard' });
        assert.deepEqual(Living.clearReference(est, content, q.clear), { level: ref, qtype: 'standard' });
    }
    // nothing of the level's slots or foes is named on the contract (no spoiler)
    const names = Living.livingOf(est, CATA).floors[1].slots.map((sl) => sl.name).filter(Boolean);
    for (const n of names) assert.ok(!JSON.stringify(high).includes(n), n);
    // a hunt booked with it keeps the generator's level and type; a contract booked before stays as it was booked
    const old = { ...structuredClone(q), id: 'quest.old_clear', level: 1, qtype: 'minor', status: 'active', taker: 'pc' };
    delete old.audit;
    applyEvent(est, { t: 'quest.created', d: { quest: old } });
    const [hunt, clear2] = book(est, [HUNT, CLEAR(2, 'minor', 'Old Bones')]);
    assert.deepEqual([hunt.level, hunt.qtype, hunt.audit, hunt.clear], [3, 'standard', undefined, undefined]);
    assert.deepEqual([clear2.level, clear2.qtype], [ref, 'standard']);
    assert.deepEqual([est.quests['quest.old_clear'].level, est.quests['quest.old_clear'].qtype, est.quests['quest.old_clear'].audit], [1, 'minor', undefined]);
    // reload: the booked event holds the reference, the fold is the same contract
    const fold = structuredClone(s0);
    applyEvent(fold, { t: 'quest.created', d: { quest: q } });
    assert.deepEqual(fold.quests[q.id], s.quests[q.id]);
});
