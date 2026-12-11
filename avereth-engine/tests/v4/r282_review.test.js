// .282 bundled internal counter-review (four focal areas: ownership/anchors/settlement/state; social authority/identity/
// knowledge; travel/dungeon/combat/sovereignty; interfaces GPT-282-01..04). Each confirmed finding that was fixed, as the
// reviewer's own probe with its expectation (docs/BUILD_282_KORREKTUREN.md, "Interner Gegenreview").
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent, offeringRecover } from '../helpers.js';
import { campaign, say, inject, hero, GO } from './patch8_lib.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyEvent } from '../../src/state.js';
import { foldChat } from '../../src/host.js';
import { sharedDevelopment, pcNameSourceCheck } from '../../src/knowledge.js';
import { sideOf } from '../../src/v4/scene_handles.js';
import { reconcileHudPlan } from '../../src/action_input.js';
import * as combat from '../../src/combat.js';
import { Dice } from '../../src/rng.js';
import { generateBoard } from '../../src/v4/runtime.js';
import { bookBoard } from '../../src/v4/guild.js';
import { today } from '../../src/v4/domain.js';
import { stepFields } from '../../src/v4/movement.js';
import { playerTurn } from '../../src/engine.js';
import { lineBand } from '../../src/party_line.js';

// N9-04: recover is paused on new boards; this file tests its mechanics (tests/helpers.js offeringRecover)
const content = offeringRecover(await loadProductContent());
const gz = (f) => zlib.gunzipSync(fs.readFileSync(new URL(`./fixtures/${f}`, import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));

// ------------------------------------------------------------------------------------------------ helpers (k4 style)
const base = (await campaign(content)).state();
function after(state, input = 'x') {
    const s = structuredClone(state);
    s.last = { ...s.last, input, outcome: { kind: 'v4', c: true, actions: [], extra: [], resolutions: [], expected_keys: {}, conditionals: [], booked: { registration: false, grants: [], turnIns: [], accepted: [], sellers: [] }, search_checks: [], check_die: null,
        auth: { c: true, go: null, gos: [], roam: false, take: [], gather: false, rest: false, timeCap: 120 } } };
    return s;
}
const npc = (id, name) => ({ id, kind: 'npc', name, descriptors: ['drover'], traits: '', status: 'alive', location: base.scene.location, at: base.scene.at, card: {}, template: 'commoner', created: { turn: 1, minute: 0 } });
function scene(actors) {
    const s = structuredClone(base);
    for (const a of actors) {
        s.entities[a.id] = structuredClone(a); s.scene.present.push(a.id); s.scene.positions[a.id] = { band: 'SHORT', cover: 'none' }; s.scene.awareness[a.id] = 'aware';
        applyEvent(s, { t: 'knowledge.gained', d: { who: a.id, about: 'f.pc.appearance', stance: 'knows', source: 'witnessed', turn: 0, minute: 0 } });
    }
    return s;
}
const world = (s, deltas, prose, input = 'x') => applyWorld(after(s, input), content, { expected: {}, deltas }, { msg: 9, prose });
const rules = (r) => r.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule);
const stance = (s, id) => s.relations?.[`rel.${id}.attitude.pc`]?.value;
// a campaign with people and a reply (r282_k5 style)
const P = (name, more = {}) => ({ seq: 1, type: 'person.new', ref: 'npc.newcomer', name, role: 'farmer', desc: ['an old man'], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: null, ...more });
async function people(list = []) {
    const g = await campaign(content);
    const s = g.state();
    const ev = [];
    for (const [id, name, o = {}] of list) {
        ev.push({ t: 'entity.created', d: { entity: { id, kind: 'npc', name, ...('known' in o ? { known_name: o.known } : {}), descriptors: o.desc || [o.role || 'herbalist'], traits: '', status: 'alive', location: s.scene.location,
            at: o.at === undefined ? s.scene.at : o.at, created: { turn: 0, minute: 0 }, source: { kind: 'narration', msg: 1 }, card: {}, template: 'commoner' } } });
        ev.push({ t: 'knowledge.gained', d: { who: id, about: 'f.pc.appearance', stance: 'knows', source: 'witnessed', turn: 0, minute: 0 } });
        if (o.present) ev.push({ t: 'scene.entered', d: { id, band: 'SHORT' } });
    }
    inject(g, ev);
    return g;
}
async function turn(g, prose, deltas, text = '*I look around the yard.*') {
    const before = new Set(Object.keys(g.state().entities));
    await say(g, text);
    const r = await g.reply(prose, { expected: {}, deltas });
    const s = g.state();
    return { s, fresh: Object.keys(s.entities).filter((id) => !before.has(id)), present: s.scene.present.filter((x) => x !== 'pc').sort(), refused: (r.record.rejected || []).map((x) => x.rule) };
}

// ------------------------------------------------------------------------------------------------ area 2 / area 4: identity
// Arch-P3/4 (§13.5, §13.7.2): distinct_from (string or list) is gone from the person line, so a report can no longer
// exclude a known person: "a newcomer excluded by distinct_from is a new person" → the name the present shopkeeper's
// handle carries, and the call name of the present Tam Weldon, mean those people (no new person); a name of their own
// makes a second person (identity protection: never a replacement)
test('review (areas 2/4): without distinct_from a name resolves to the known person it means; a name of their own is a second person', async () => {
    const shop = await turn(await people([['npc.shop', null, { present: true, desc: ['shopkeeper', 'drossell_shopkeeper'] }]]), 'A second man, Drossell, the shopkeeper\'s brother, came in from the back.', [P('Drossell', { role: 'porter' })]);
    assert.deepEqual([shop.fresh, shop.present], [[], ['npc.shop']]);
    const own = await turn(await people([['npc.shop', null, { present: true, desc: ['shopkeeper'] }]]), 'A second man, Drossell, the shopkeeper\'s brother, came in from the back.', [P('Drossell', { role: 'porter' })]);
    assert.equal(own.fresh.length, 1);
    assert.equal(own.s.entities['npc.shop'].name, null);
    assert.deepEqual(own.present, [...own.fresh, 'npc.shop'].sort());
    // the call name of the present Tam Weldon is Tam Weldon; another whole name is another man
    const tam = await turn(await people([['npc.tam_weldon', 'Tam Weldon', { known: 'Tam', present: true }]]), 'Another young man called Tam, a carter, unhitched his mule.', [P('Tam', { ref: 'Tam', role: 'carter' })]);
    assert.deepEqual([tam.fresh, tam.present], [[], ['npc.tam_weldon']]);
    assert.equal(tam.s.entities['npc.tam_weldon'].name, 'Tam Weldon');
    const hollis = await turn(await people([['npc.tam_weldon', 'Tam Weldon', { known: 'Tam', present: true }]]), 'Another young man called Tam Hollis, a carter, unhitched his mule.', [P('Tam Hollis', { ref: 'Tam Hollis', role: 'carter' })]);
    assert.equal(hollis.fresh.length, 1);
    assert.equal(hollis.present.length, 2);
});

// ------------------------------------------------------------------------------------------------ area 2: stance, gift, plan, writing
test('review (area 2): a stance needs its aim (the actor\'s own "his" is none) and is denied by a negated deed, not by "no", "nobody" or a pledge to prevent', () => {
    const BRANN = npc('npc.brann', 'Brann');
    const s = scene([BRANN]);
    const att = (kind, evidence, prose) => world(s, [{ seq: 1, type: 'attitude', who: 'npc.brann', kind, why: 'x', evidence }], prose);
    let r = att('hostile', 'Brann folded his arms and looked away', 'Brann folded his arms and looked away.');
    assert.equal(stance(r.state, 'npc.brann'), undefined, 'until the review: -20 (hostile)');
    r = att('hostile', 'Brann lunges at Alaric with no warning', 'Brann lunges at Alaric with no warning, blade first.');
    assert.equal(stance(r.state, 'npc.brann'), -20, 'until the review refused for "no"');
    r = att('ally', 'I won\'t let them take you', 'The bandits close in. Brann draws his sword. "I won\'t let them take you," Brann says.');
    assert.equal(sideOf(r.state, 'npc.brann'), 'ally', 'until the review neutral');
    r = att('ally', 'Brann steps beside Alaric and refuses to let the bandits pass', 'Brann steps beside Alaric and refuses to let the bandits pass.');
    assert.equal(sideOf(r.state, 'npc.brann'), 'ally');
    r = att('ally', 'I will not fight for you', '"I will not fight for you," Brann said.');
    assert.notEqual(sideOf(r.state, 'npc.brann'), 'ally', 'protection: a pledge denied');
});

test('review (area 2): a gift whose clause goes on with a refusal pays; a denied handover does not; hearsay of a habit is a possibility', () => {
    const MAREN = npc('npc.maren', 'Maren');
    const s = scene([MAREN]);
    const gift = (prose) => world(s, [{ seq: 1, type: 'coin.gift', from: 'npc.maren', gold: 5, phase: 'transferred', relation: 'independent', why: 'a gift', said: prose.replace(/\.$/, ''), money: { quote: '5 gold' } }], prose);
    const paid = (r) => r.events.some((e) => e.t === 'coin.changed');
    assert.equal(paid(gift('Maren pressed 5 gold into his hand and would not take them back.')), true, 'until the review refused');
    assert.equal(paid(gift('Maren pressed 5 gold into his hand and refused any thanks.')), true);
    assert.equal(paid(gift('Maren did not give Alaric 5 gold.')), false);
    const DOLE = npc('npc.dole', 'Dole');
    const t = scene([DOLE]);
    t.entities['npc.maren'] = structuredClone(MAREN); t.entities['npc.maren'].at = null;
    const there = Object.keys(t.places).find((id) => ['site', 'interior'].includes(t.places[id].kind)) || t.scene.at;
    const r = world(t, [{ seq: 1, type: 'thread', id: null, text: 'Maren goes to the mill every evening', kind: 'plan', status: 'open', who: ['npc.maren'], reporter: 'npc.dole', recall_at: there, mode: 'habit', window: null, said: 'Maren goes to the mill every evening' }],
        '"Maren goes to the mill every evening," Dole said.');
    assert.equal(Object.values(r.state.threads).find((x) => x.kind === 'plan')?.mode, 'possibility', 'until the review: habit');
});

test('review (area 2): the surface he wrote on is found in every phrase of his clause ("in big bold letters on the form")', () => {
    const chat = gz('user22_277.jsonl.gz');
    const s = structuredClone(foldChat(chat, 54).state);
    for (const who of ['npc.maren', 'npc.dole']) delete s.knowledge?.[who];
    s.last = { ...s.last, input: '*I write "Alaric" in big bold letters on the form.*' };
    const learns = (prose) => pcNameSourceCheck(s, 'npc.maren', 'given', { from: 'pc', input: s.last.input, present: s.scene.present, prose }).source === 'told:pc';
    assert.equal(learns('Maren reads the form and nods.'), true, 'until the review: the surfaces were big, bold, letters');
    assert.equal(learns('Maren reads the menu board and nods.'), false);
});

// ------------------------------------------------------------------------------------------------ area 4: development, HUD, price
test('review (area 4): an ally who fled the fight shares no development; the HUD "after the spell I jump back" binds with sprint null', () => {
    const id = 'npc.maren';
    const s = { scene: { since: { [id]: 1 }, present: ['pc', id] }, social: { since: { [id]: 1 } }, quests: {}, memories: [
        { id: 'm1', kind: 'talk', who: ['pc', id], witnesses: [], turn: 1 },
        { id: 'm.enc.t3', kind: 'combat', who: ['pc', id, 'mon.rat'], witnesses: [], turn: 3, fight: { allies: [id], foes: ['mon.rat'], fates: { [id]: 'fled', 'mon.rat': 'died' } } }] };
    assert.equal(sharedDevelopment(s, id), null, 'until the review: {kind: fight}');
    s.memories[1].fight.fates[id] = 'survived';
    assert.equal(sharedDevelopment(s, id)?.kind, 'fight');
    // the conflict path of a HUD attack with "after the spell I jump back" (User10 #27): the plan-c0.4 form of the step
    const original = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user10_207.json.gz', import.meta.url)))).chat;
    const input = original[27].extra.avereth_action_input, raw = JSON.parse(original[27].extra.avereth.plan.raw[0]);
    raw.commands[0].sprint = null;
    assert.equal(reconcileHudPlan({ ...input }, raw.commands, raw.hud_binding).ok, true, 'until the review: "HUD und Freitext sind noch nicht eindeutig verbunden"');
});

test('review (area 4, GPT-282-03; Nutzertest D2): a raised price after a rest in the same presence is the offer (no encounter binding since D2)', () => {
    const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records;
    const T50 = R[99], TAM = T50.commands[0].to;
    const next = (s) => { s.turn += 1; return s; };
    const run = (s, deltas, prose) => applyWorld(structuredClone(s), content, { scene: 'here', expected: {}, deltas }, { msg: 700, prose });
    const L = (what, price_gold, said, qty = 1) => ({ what, kind: 'goods', service: null, qty, price_gold, said, effect: null, teaches: null, equipment: false, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said } });
    let s = structuredClone(T50.state); s.entities.pc.sheet.gold = 200;
    s.scene.since = { ...(s.scene.since || {}), [TAM]: s.turn }; s.social = { since: { [TAM]: s.turn }, from: { [TAM]: s.clock.minute }, apart: {} };
    s = run(next(s), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('water bottle', 9, '9 gold', 3)] }], 'Tam sets out three water bottles. "9 gold for the three."').state;
    next(s);
    applyEvent(s, { t: 'time.advanced', d: { minutes: 400, why: 'wait' } });
    applyEvent(s, { t: 'time.advanced', d: { minutes: 60, why: 'rest' } });
    const raised = run(next(s), [{ seq: 1, type: 'offer', seller: TAM, lines: [L('water bottle', 15, '15 gold', 3)] }], 'Tam grins. "15 gold for the three, now."');
    // Nutzertest D2 (ENT-429): a raised price is the seller's offer now, in the same presence too (until D2: PRICE STANDS)
    assert.ok(!raised.system.some((x) => /PRICE STANDS/.test(x)), String(raised.system));
    assert.ok(Object.values(raised.state.offers).some((o) => o.status === 'open' && o.seller === TAM && o.lines.some((l) => l.what === 'water bottle' && l.price_gold === 15)));
});

// ------------------------------------------------------------------------------------------------ area 3: combat
test('review (area 3): a sprint at a fleeing foe is the chase with its roll; a companion told to protect stays by its charge', () => {
    const s = foldChat(gz('user21_276_full.jsonl.gz'), 58).state;
    const GHOUL = 'mon.creaturegrave_ghoul_1';
    const ctxOf = (st, edit) => { const enc = structuredClone(st.encounter); edit?.(enc); return { enc, state: st, content, c: true, dice: Dice.from(st) }; };
    const fled = (band) => ctxOf(s, (e) => { e.combatants[GHOUL].current.band = band; e.log.push({ round: e.round, actor: GHOUL, kind: 'move', dir: 'away', fleeing: true, change: 'MEDIUM -> LONG' }); });
    const move = combat.runCombat(fled('LONG'), { kind: 'move', dir: 'closer', target: GHOUL }).records.find((r) => r.actor === 'pc');
    const sprint = combat.runCombat(fled('LONG'), { kind: 'sprint', dir: 'closer', target: GHOUL }).records.find((r) => r.actor === 'pc');
    assert.equal(sprint.kind, 'move', 'until the review: a sprint "LONG -> SHORT" without a roll');
    assert.deepEqual([sprint.change, sprint.why], [move.change, move.why], 'the chase, the same roll');
    // Dole, told to protect Alaric, struck by an archer from range: he keeps by the Chief at Alaric's side
    const u22 = foldChat(gz('user22_277.jsonl.gz'), 44).state;
    const CHIEF = 'mon.mossback_warrens_c1_l1_e3', DOLE = 'npc.dole';
    const c = ctxOf(u22, (e) => {
        const a = structuredClone(e.combatants[CHIEF]);
        a.id = 'archer'; a.name = 'Goblin Archer'; a.label = 'Goblin Archer'; a.fixed.attack = { ...(a.fixed.attack || {}), range: 'LONG' };
        e.combatants.archer = a; e.order.push('archer'); e.line.x.archer = 3;
        e.log.push({ round: 2, actor: 'archer', kind: 'attack', strikes: [{ target: DOLE, hp_before: 47, hp_after: 17 }] });
        e.combatants[DOLE].current.hp = 17;
        e.combatants[DOLE].current.priority = { kind: 'protect', target: 'pc' };
        e.round = 3; e.current = DOLE;
    });
    const dole = combat.runCombat(c, null).records.filter((r) => r.actor === DOLE);
    assert.ok(!dole.some((r) => r.kind === 'sprint'), `until the review: Dole sprinted after the archer (${JSON.stringify(dole.map((r) => r.kind))})`);
});

// ------------------------------------------------------------------------------------------------ area 1: ownership, anchors
test('review (area 1): a TAKE of a piece in someone\'s hands is no new piece by free words ("at his belt")', async () => {
    for (const inWords of [null, 'at his belt', "Odo's belt"]) {
        const g = await campaign(content);
        const s = g.state();
        inject(g, [
            { t: 'entity.created', d: { entity: { id: 'npc.odo', kind: 'npc', name: 'Odo', descriptors: ['trader'], traits: '', status: 'alive', location: s.scene.location, at: s.scene.at, created: { turn: 0, minute: 0 }, source: { kind: 'narration', msg: 1 }, card: {}, template: 'commoner' } } },
            { t: 'knowledge.gained', d: { who: 'npc.odo', about: 'f.pc.appearance', stance: 'knows', source: 'witnessed', turn: 0, minute: 0 } },
            { t: 'scene.entered', d: { id: 'npc.odo', band: 'SHORT' } },
            { t: 'object.created', d: { object: { id: 'obj.lantern', name: 'lantern', kind: 'item', stack: false, qty: 1, unit: null, holder: { entity: 'npc.odo' }, marks: [], for_quests: [], source: { turn: 0, how: 'story' } } } },
        ]);
        await say(g, '*I take the lantern*', { type: 'take', object: { new: 'lantern' }, qty: null, quote: 'I take the lantern' });
        const r = await g.reply('Alaric unhooks the lantern from Odo\'s belt.', { expected: { 1: { taken: true } }, deltas: [{ seq: 1, type: 'object.new', name: 'lantern', kind: 'item', qty: 1, unit: null, holder: 'pc', for_quest: null, in: inWords, effect: null, equipment: null, teaches: null }] });
        const lanterns = Object.values(g.state().objects).filter((o) => o.name === 'lantern').map((o) => o.holder.entity);
        // Arch-P3/4 (§13.7.3, §13.2.1): refusal object_identity → the P line left open by its unclear identity (open_p_identity,
        // with its hint); the lantern stays Odo's, no second one
        assert.deepEqual([lanterns, (r.record.rejected || []).map((x) => x.rule)], [['npc.odo'], ['open_p_identity']], `in=${inWords}: until the review a second lantern for him`);
    }
});

test('review (area 1): the start board\'s introductory hunt never shares a site with the fallback hunt that took the variable slot', async () => {
    const HALL = 'loc.alderwatch.guild_hall';
    const BOAR = (i) => ({ title: `Thin the boar sounder ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 5, qtype: 'standard', payout_gold: 120, task: `Cull three boars at Oak Wood ${i}.`, desired_end_state: `Three boars at Oak Wood ${i} are defeated.`, objectives: [{ verb: 'DEFEAT', what: 'boar', qty: 3, unit: null, where: `Oak Wood ${i}` }], proof: [], habitat: { species: 'boar', anchor: 'boar', min_level: 4, max_level: 7 } });
    const WOLVES = { title: 'Thin the wolves at Farm 9', client: 'Farmer 9', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 80, task: 'Cull three wolves at Farm 9.', desired_end_state: 'Three wolves at Farm 9 are defeated.', objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 3, unit: null, where: 'Farm 9' }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 3 } };
    const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
    const RATS = { ...BOAR(3), title: 'Rats in the catacombs', level: 40, objectives: [{ verb: 'DEFEAT', what: 'rat', qty: 3, unit: null, where: 'Old Crown Catacombs, level 1' }] };
    delete RATS.habitat;
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    await say(g, '*I go to the Guild hall*', GO(HALL, 'I go to the Guild hall'));
    await g.reply('He reaches the hall.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
    const s = g.state();
    const need = { branch: 'loc.alderwatch', rank: 'Novice', missing: 5, day: today(s), have: [], c: true, profile: 'count_hunt_clear_v', progression: true, minimum: 4 };
    const board = await generateBoard(async () => JSON.stringify({ listings: [BOAR(1), BOAR(2), RATS, CLEAR], variable: null, fallback_hunt: WOLVES }), s, content, need);
    assert.ok(board.notes?.some((n) => /introductory hunt of the start board/.test(n)), 'the start board keeps its introductory hunt');
    const sites = board.listings.filter((l) => l.habitat).map((l) => l.objectives[0].where);
    assert.equal(new Set(sites).size, sites.length, `until the review "Cull one wolf at Farm 9" beside "Thin the wolves at Farm 9" (${sites})`);
    // booked: no two contracts on one population
    const t = structuredClone(s);
    const at = bookBoard(t, content, need, board.listings, (e) => applyEvent(t, e)).map((id) => t.quests[id].hunt?.at).filter(Boolean);
    assert.equal(new Set(at).size, at.length);
});

test('review (area 1): a recover anchor binds by the head of its name ("seal"), not by a shared word ("brass buckle") or its description ("family ring")', async () => {
    const HALL = 'loc.alderwatch.guild_hall';
    const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });
    const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
    const SEAL = { family: 'recover', title: 'The Lost Survey Seal', client: 'The Miller of Alderwatch', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
        task: 'Recover brass survey seal from the collapsed tally hut.', desired_end_state: 'brass survey seal is back with its owner.',
        anchors: [{ key: 'a1', kind: 'site', name: 'the collapsed tally hut', parent: null, desc: null, scope: null }, { key: 'a2', kind: 'object', name: 'brass survey seal', desc: 'an heirloom of the family', parent: null, scope: ['a1'] }],
        objectives: [{ id: 'o1', block: 'RECOVER', anchor: 'a2' }], partial: null };
    const was = content.rules.pulse.force;
    content.rules.pulse.force = { open: false };
    try {
        for (const [found, binds] of [['brass buckle', false], ['family ring', false], ['brass survey seal', true]]) {
            const g = await campaign(content);
            inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
            hero(g);
            const ask = g.llm;
            g.llm = async (req) => (req.purpose === 'board' ? JSON.stringify({ listings: [hunt(1), hunt(2), hunt(3), CLEAR], variable: SEAL, fallback_hunt: hunt(4) }) : ask(req));
            await say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
            await g.reply('He reads the board.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
            const q = Object.values(g.state().quests).find((x) => x.terms_v === 2);
            await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
            await g.reply('The clerk logs it.');
            const at = g.state().anchors[q.anchors.a1].place;
            await say(g, '*I go there*', GO(at, 'I go there'));
            await g.reply('He reaches it.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
            const ref = g.state().anchors[q.anchors.a2].reserved;
            await say(g, `*I take the ${found}*`, { type: 'take', object: { new: found }, qty: null, quote: `I take the ${found}` });
            await g.reply(`He picks up a ${found} from the rubble.`, { expected: { 1: { taken: true } }, deltas: [{ seq: 1, type: 'object.new', name: found, kind: 'item', qty: 1, unit: null, holder: 'pc', for_quest: null, in: null, effect: null, equipment: null, teaches: null, anchor: ref }] });
            assert.equal(!!g.state().anchors[q.anchors.a2].bound?.self, binds, `${found}: ${binds ? 'protection: the seal itself binds' : 'until the review the survey seal was put in his hands'}`);
        }
    } finally { content.rules.pulse.force = was; }
});

test('review (area 3): "we walk to the guild hall and set off with Mira" – the escort charge comes along from the first arrival on', async () => {
    const s0 = (await campaign(content)).state();
    const here = s0.scene.at, PLACE = 'loc.alderwatch.guild_hall', CH = 'npc.charge';
    const run = (gos, input) => {
        const s = structuredClone(s0);
        s.entities[CH] = { id: CH, kind: 'npc', name: 'Mira', known_name: 'Mira', descriptors: ['merchant'], traits: 'merchant', status: 'alive', location: here, created: { turn: s.turn, minute: s.clock.minute }, source: { kind: 'narration' }, card: {}, template: 'commoner' };
        s.scene.present = [...s.scene.present, CH];
        for (const g of gos) Object.assign(g, stepFields(s, g));
        s.last = { ...s.last, input, outcome: { kind: 'v4', c: true, actions: [], extra: [], resolutions: gos.map((g) => ({ seq: g.seq, type: g.journey ? 'journey.continue' : 'go', status: 'authorized' })), expected_keys: Object.fromEntries(gos.map((g) => [g.seq, 'go'])), conditionals: [],
            booked: { registration: false, grants: [], turnIns: [], accepted: [] }, search_checks: [], check_die: null, auth: { c: true, go: gos.at(-1), gos, roam: true, take: [], gather: false, rest: false, timeCap: 720 } } };
        const r = applyWorld(s, content, { expected: { 1: { arrived: true, at: PLACE }, 2: { arrived: false } }, deltas: [{ seq: 1, type: 'arrive', at: PLACE, forced_by: null, with: null }] }, { msg: 99, prose: 'They walk to the Guild Hall.' });
        return r.state.scene.present;
    };
    const walk = () => ({ seq: 1, to: PLACE, name: 'Guild Hall', hall: false, newName: null });
    const setOff = { seq: 2, to: null, name: 'the established journey for "Escort Mira"', hall: false, newName: 'the established journey', journey: 'Escort Mira', with: [CH], along: true };
    assert.ok(run([walk(), setOff], 'We walk to the guild hall and set off with Mira.').includes(CH), 'until the review: Mira stayed at the verge');
    // protection (K8, GPT-281-E2-04): a stretch without her takes nobody along
    assert.ok(!run([walk()], 'I walk to the guild hall.').includes(CH));
});

test('review (area 3): on the party line a bystander gets both bands of his sprint, as the line shows them', () => {
    const s = foldChat(gz('user22_277.jsonl.gz'), 44).state;
    const BY = 'npc.r282_onlooker';
    s.entities[BY] = { id: BY, kind: 'npc', name: 'Probe', descriptors: ['onlooker'], traits: '', status: 'alive', at: s.scene.at, created: { turn: 0, minute: 0 }, source: { kind: 'narration' }, card: {}, template: 'commoner' };
    s.scene.present.push(BY);
    s.encounter.line.x[BY] = s.encounter.line.lo;
    s.scene.positions[BY] = { band: 'MEDIUM', cover: 'none' };
    for (const kind of ['move', 'sprint']) {
        const r = playerTurn(structuredClone(s), content, `*I ${kind} away*`, { c: true, intent: { kind, dir: 'away', target: null } });
        assert.equal(r.outcome.illegal, null);
        const line = lineBand(r.state.encounter.line, 'pc', BY);
        assert.equal(r.state.scene.positions[BY].band, line, `${kind}: until the review SHORT while the line said ENGAGED`);
        assert.equal(r.events.filter((e) => e.t === 'scene.position' && e.d.id === BY).length, 1);
    }
});
