import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { fold, applyEvent } from '../../src/state.js';
import { applyWorldLegacy as applyWorld } from './finance_legacy.js'; // Build .142: pre-delta-1.13 scripted answers
import { resolveCommandsLegacy as resolveCommands } from './finance_legacy.js'; // Build .142: pre-cmd-1.8 scripted commands
import { extractorCatalog, guardContext } from '../../src/v4/catalog.js';
import { guardCommands } from '../../src/v4/agency.js';
import { hallOf, hallOfSettlement } from '../../src/v4/domain.js';
import { goldFromWords } from '../../src/economy.js';
// ADAPTED (Arch-P3, area model): the recordings' hunts predate areas (no migration of old saves); exactly they are excepted
import { validateRecorded as validateState, withAreas, areaEvents } from '../helpers/area_model.js';
import { contractReady } from '../../src/v4/guild.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
const content = await loadProductContent();
const fx = JSON.parse(fs.readFileSync(new URL('./fixtures/batch14_integrity119.json', import.meta.url)));
// ADAPTED MOCK (Arch-P3): the recordings predate the area model; their hunting state is carried over (tests/helpers/area_model.js)
const states = Object.fromEntries(Object.entries(fx).filter(([, v]) => v.events).flatMap(([profile, data]) =>
    Object.entries(data.cases).map(([name, c]) => [name, withAreas(fold(data.events.slice(0, c.before)))])));
const source = name => Object.values(fx).find(x => x.cases?.[name]).cases[name];
function plan(s, commands, text) {
    const events = [], emit = e => { events.push(e); applyEvent(s, e); };
    const ctx = resolveCommands(s, content, structuredClone(commands), emit, { c: true, text });
    s.last.outcome = { auth: ctx.auth, conditionals: ctx.conditionals, expected_keys: ctx.expectedKeys, resolutions: ctx.resolutions, booked: ctx.booked };
    return { ctx, events };
}
function original(name, mutate = () => {}) {
    const c = source(name), s = structuredClone(states[name]), a = structuredClone(c.answer);
    const p = plan(s, c.commands, c.input); mutate(s, a);
    return { ...applyWorld(s, content, a, { prose: c.prose, msg: c.msg }), planned: s, p };
}
// ADAPTED MOCK (Arch-P5, Rückbau §13.8): the Guild hall the original reply narrates at Marsh Hollow, as the current contract
// reports it: its place line with the function guild_hall (tools/extract_adapter.mjs: guild.branch → place function). Until
// Arch-P5 the engine inferred that branch itself from the premises' title word, a present clerk role and a prose sentence
// check; that heuristic is gone, the hall is a place with its function. The payment assertions (P) are unchanged.
const withHall = (a) => { const hall = a.deltas.find((d) => d.type === 'arrive' && typeof d.at === 'object').at;
    a.deltas.push({ seq: 8, type: 'guild.branch', place: structuredClone(hall) }); return a; };
// Build .142 (finance consolidation §4.3/§7): these gifts are written as a fresh answer in the finance contract
// (delta-1.13) would carry them – phase, relation and the money words given explicitly – because what they test (a
// separate gift beside a trade pays, a recount never does) is exactly what the old contract could not say; the old
// answer's translation (finance_legacy.js) leaves a same-turn trade partner's gift "unclear", and an unclear gift pays
// nothing (I1). The recorded original answers below keep that translation.
function gift(s, { gold = 5, said = 'Hemm handed him 5 gold as a gift.', money = '5 gold', why = 'a separate gift', repeat_of = null, from = 'npc.salter_hemm', relation = repeat_of != null ? 'recount' : 'independent', phase = 'transferred' } = {}) {
    plan(s, []);
    return applyWorld(s, content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'coin.gift', from, gold, said, why, repeat_of, phase, relation, money: { quote: money } }] }, { prose: said, msg: 106 });
}
test('119 original Mage T51 sale is credited once; T52 pocketing the same proceeds never pays another 100', () => {
    const r = original('recount');
    assert.equal(r.planned.entities.pc.sheet.gold, 432);
    assert.equal(r.state.entities.pc.sheet.gold, 432);
    // Build .142: the recorded answer cannot say what the coin is for (translated relation "unclear") – no payment
    assert.ok(r.rejected.some(x => x.type === 'coin.gift' && ['engine_booked', 'coin_evidence', 'coin_relation'].includes(x.rule)));
    // … and every reading a fresh answer could give of the same words pays nothing either
    for (const relation of ['trade_settlement', 'recount', 'independent', 'unclear']) {
        const again = original('recount', (s, a) => Object.assign(a.deltas.find(d => d.type === 'coin.gift'), { phase: 'transferred', relation, money: { quote: '100 gold and a handful of silver' } }));
        assert.equal(again.state.entities.pc.sheet.gold, 432, relation);
        assert.ok(again.rejected.some(x => x.type === 'coin.gift'), relation);
    }
});
test('119 a fully quantified later recount is blocked by its recorded sale, independently of amount validation', () => {
    // Build .142: reported as the sale's proceeds (trade_settlement) or – contradicting its own why – as independent
    for (const relation of ['trade_settlement', 'independent']) {
        const s = structuredClone(states.recount), r = gift(s, { gold: 163, relation, money: '163 gold',
            said: 'Hemm handed him 163 gold for the plates and glands.',
            why: 'payment for the bog strider plates and venom glands' });
        assert.equal(r.state.entities.pc.sheet.gold, 432, relation);
        assert.ok(r.rejected.some(x => x.rule === 'engine_booked'), relation);
    }
    const s = structuredClone(states.recount), r = gift(s, { gold: 163, relation: 'recount', repeat_of: s.credits.find(x => x.gold === 163).id, money: '163 gold',
        said: 'Hemm handed him 163 gold for the plates and glands.',
        why: 'payment for the bog strider plates and venom glands' });
    assert.equal(r.state.entities.pc.sheet.gold, 432);
    assert.ok(r.rejected.some(x => x.rule === 'coin_already_received'));
});
test('119 original sale event retains counterparty, goods and offer on replay and reaches extractor context', () => {
    const s = states.recount, credit = s.credits.find(x => x.gold === 163);
    assert.equal(credit.from, 'npc.salter_hemm'); assert.match(credit.for, /Chitin Plate/);
    assert.equal(credit.offer, 'offer.t98.6'); assert.ok(credit.id);
    const text = extractorCatalog(s, content, { c: true }).text;
    assert.ok(text.includes(credit.id)); assert.match(text, /163 gold.*Chitin Plate/);
});
test('119 independent later gifts from the same merchant, even the same amount, remain valid', () => {
    const s = structuredClone(states.recount), before = s.entities.pc.sheet.gold;
    const first = gift(s, { gold: 163, money: '163 gold', said: 'Hemm handed him 163 gold as a separate gift.', why: 'thanks for helping his family' });
    assert.equal(first.state.entities.pc.sheet.gold, before + 163);
    const later = gift(first.state, { gold: 163, money: '163 gold', said: 'Hemm gave him a new gift of 163 gold.', why: 'a new gift' });
    assert.equal(later.state.entities.pc.sheet.gold, before + 326);
});
test('119 an explicitly additional bonus for sold goods remains distinct from their paid price', () => {
    const s = structuredClone(states.recount), before = s.entities.pc.sheet.gold;
    const r = gift(s, { said: 'Hemm handed him 5 gold as an extra bonus.', why: 'additional payment for the bog strider plates and venom glands' });
    assert.equal(r.state.entities.pc.sheet.gold, before + 5);
});
test('119 another present NPC may give the same amount after a sale; explicit sale repeat_of never pays', () => {
    const s = structuredClone(states.recount), id = 'npc.other_donor';
    s.entities[id] = { ...structuredClone(s.entities['npc.salter_hemm']), id, name: 'Iris' }; s.scene.present.push(id);
    const r = gift(s, { from: id, gold: 163, money: '163 gold', said: 'Iris gave him 163 gold.', why: 'payment for her errands' });
    assert.equal(r.state.entities.pc.sheet.gold, 595);
    const repeat = gift(structuredClone(states.recount), { repeat_of: 'offer.t98.6' });
    assert.equal(repeat.state.entities.pc.sheet.gold, 432);
});
test('119 gift replay/reload cannot create another credit and historical sparse credit records remain loadable', () => {
    const s = structuredClone(states.recount), r = gift(s);
    const replay = fold(JSON.parse(JSON.stringify(r.events)), s);
    assert.deepEqual(replay, r.state); assert.deepEqual(validateState(replay, content), []);
    const id = r.state.credits.at(-1).gift.id;
    assert.equal(gift(replay, { repeat_of: id }).state.entities.pc.sheet.gold, r.state.entities.pc.sheet.gold);
    const old = structuredClone(states.recount); old.credits = [{ gold: 163, at: old.scene.at, day: 1 }];
    assert.equal(gift(old).state.entities.pc.sheet.gold, 437);
});
test('119 Warrior T18 partial eight-copper-and-the-silver quote never silently pays only eight', () => {
    const r = original('partial');
    assert.equal(r.state.entities.pc.sheet.gold, r.planned.entities.pc.sheet.gold);
    assert.ok(r.rejected.some(x => x.type === 'coin.gift' && x.rule === 'coin_evidence'));
    assert.ok(!r.events.some(e => e.t === 'note' && e.d.kind === 'amount.corrected'));
});
test('119 full mixed-currency evidence (A0: "eight copper and a single silver piece", 18) pays eighteen as one gold amount; two gold amounts side by side are no sum (Arch P1C)', () => {
    assert.equal(goldFromWords('18 gold piece'), 18);
    const s = structuredClone(states.partial), r = gift(s, { from: 'npc.marda', gold: 18, money: '18 gold piece', said: 'Marda handed him 18 gold piece.', why: 'thanks for his help' });
    assert.equal(r.state.entities.pc.sheet.gold, s.entities.pc.sheet.gold + 18);
    // as A0 read "eight copper and two copper": several amounts of one coin, none of them the handover
    const two = gift(structuredClone(states.partial), { from: 'npc.marda', gold: 18, money: '8 gold and 10 gold', said: 'Marda handed him 8 gold and 10 gold.', why: 'thanks for his help' });
    assert.equal(two.state.entities.pc.sheet.gold, s.entities.pc.sheet.gold);
});
test('119 100 gold and an unspecified handful of silver cannot be truncated to 100 gold', () => {
    const s = structuredClone(states.recount), r = gift(s, { gold: 163, money: '100 gold and a handful of silver', said: 'Hemm handed him 100 gold and a handful of silver.', why: 'a gift' });
    assert.equal(r.state.entities.pc.sheet.gold, s.entities.pc.sheet.gold);
    assert.ok(r.rejected.some(x => x.rule === 'coin_evidence'));
});
test('119 original Marsh Hollow plan keeps the handover conditional even when GO names the settlement', () => {
    const c = source('branch'), s = structuredClone(states.branch);
    const guarded = guardCommands(c.input, c.commands, guardContext(s, content));
    assert.ok(guarded.kept.some(x => x.type === 'quest.turn_in'));
    const p = plan(s, guarded.kept, c.input);
    assert.equal(p.ctx.resolutions.find(x => x.type === 'quest.turn_in').status, 'conditional');
});
test('119 untouched Marsh Hollow T117 recognizes the staffed hall but correctly refuses only three of six kills', () => {
    const r = original('branch', (s, a) => withHall(a)), qid = source('branch').commands.at(-1).quest;
    assert.equal(r.state.scene.at, 'loc.marsh_hollow.marsh_hollow_guild_hall');
    assert.equal(hallOf(r.state, r.state.scene.at), r.state.scene.at);
    assert.equal(r.state.quests[qid].status, 'active');
    assert.match(contractReady(r.state, content, r.state.quests[qid], { c: true }).reason, /3 of 6/);
    assert.equal(r.state.entities.pc.sheet.gold, r.planned.entities.pc.sheet.gold);
    assert.ok(r.events.some(e => e.t === 'cmd.completed' && e.d.seq === 4 && !e.d.ok));
});
test('119 a READY control on the exact Marsh Hollow chain pays once after branch and arrival', () => {
    // Explicit positive control: three kills already exist; change the contract requirement, never fabricate kills.
    const r = original('branch', (s, a) => { s.quests[source('branch').commands.at(-1).quest].objectives[0].qty = 3; withHall(a); });
    const qid = source('branch').commands.at(-1).quest;
    assert.equal(r.state.quests[qid].status, 'completed');
    assert.equal(r.state.entities.pc.sheet.gold, r.planned.entities.pc.sheet.gold + 140);
    assert.equal(r.events.filter(e => e.t === 'transaction.completed' && e.d.quest === qid).length, 1);
    assert.deepEqual(validateState(r.state, content), []);
    const replay = fold(JSON.parse(JSON.stringify(r.events)), r.planned);
    assert.deepEqual(replay, r.state);
    const again = plan(replay, [source('branch').commands.at(-1)], 'I turn in the strider cull.');
    assert.equal(again.events.filter(e => e.t === 'transaction.completed').length, 0);
});
// Arch-P5 (Rückbau §13.8, "Tests, die aufgegebene Restriktionen sichern"): the three cases "even a misreported local clerk
// cannot establish a branch from hearsay, future or negation" tested the removed sentence heuristic (hearsay, future,
// negation of a clerk sentence) and passed without it for no reason of theirs; they are gone with it. No branch without the
// reported function stays tested below (a sign and no local clerk, absent staff, no player GO, old Ruleset 1).
test('119 a clerk in an ordinary shop grants no Guild services', () => {
    const r = original('branch', (s, a) => {
        const hall = a.deltas.find(d => d.type === 'arrive' && typeof d.at === 'object').at;
        hall.new.name = 'Marsh Hollow cloth shop'; a.scene = hall; a.expected['3'].at = hall;
    });
    assert.equal(hallOfSettlement(r.state, 'loc.marsh_hollow'), null);
});
test('119 original sale command consumes its offer and goods once, with an auditable credit', () => {
    const c = source('sale'), s = structuredClone(states.sale), p = plan(s, c.commands, c.input);
    assert.equal(s.entities.pc.sheet.gold, 432);
    assert.equal(p.events.filter(e => e.t === 'transaction.completed').length, 1);
    plan(s, c.commands, c.input); assert.equal(s.entities.pc.sheet.gold, 432);
});
test('119 original plan and extraction through Runtime, JSON reload and swipe preserve branch and single payment', async () => {
    const { prepareGenerationAsync, processReplyAny, runExtraction } = await import('../../src/v4/runtime.js');
    const { foldChat, rec } = await import('../../src/host.js');
    const c = source('branch'), events = structuredClone(fx.mage.events.slice(0, c.before));
    events.find(e => e.t === 'quest.created' && e.d.quest.id === c.commands.at(-1).quest).d.quest.objectives[0].qty = 3;
    events.push(...areaEvents(fold(structuredClone(events)))); // ADAPTED MOCK (Arch-P3): carried over to the area model
    const chat = [{ mes: 'Recorded earlier campaign', is_user: false, extra: { avereth: { v: 3, events } } },
        { mes: c.input, is_user: true, is_system: false, extra: {} }];
    const calls = [], llm = async req => {
        calls.push(req.purpose);
        if (req.purpose === 'plan') return JSON.stringify({ commands: c.commands });
        if (req.purpose === 'extract') return toJsonLines(JSON.stringify(withHall(structuredClone(c.answer)))); // ADAPTED MOCK (Arch-P4/P5): old-contract answer converted (tools/extract_adapter.mjs), with the hall's place line (withHall)
        throw Error(req.purpose);
    };
    await prepareGenerationAsync(chat, content, { llm, settings: { planner: true } });
    assert.ok(rec(chat[1]).events.some(e => e.t === 'cmd.resolved' && e.d.type === 'quest.turn_in' && e.d.status === 'conditional'));
    const before = foldChat(chat).state.entities.pc.sheet.gold;
    chat.push({ mes: c.prose, is_user: false, is_system: false, extra: {} });
    processReplyAny(chat, 2, content); await runExtraction(chat, 2, content, llm);
    assert.equal(rec(chat[2]).extraction.status, 'applied');
    const reload = JSON.parse(JSON.stringify(chat)), state = foldChat(reload);
    assert.deepEqual(state.errors, []); assert.equal(state.state.entities.pc.sheet.gold, before + 140);
    assert.deepEqual(validateState(state.state, content), []);
    await runExtraction(chat, 2, content, llm); assert.equal(calls.filter(x => x === 'extract').length, 1);
    reload[2].mes = 'Alaric has not reached Marsh Hollow yet.';
    assert.equal(foldChat(reload).state.entities.pc.sheet.gold, before);
    reload[2].mes = c.prose;
    assert.equal(foldChat(reload).state.entities.pc.sheet.gold, before + 140);
});
test('119 a sign and no local clerk cannot establish a functional branch or pay', () => {
    const r = original('branch', (s, a) => { a.deltas = a.deltas.filter(d => !['person.new', 'aware', 'fact'].includes(d.type)); });
    assert.equal(hallOfSettlement(r.state, 'loc.marsh_hollow'), null);
    assert.equal(r.state.entities.pc.sheet.gold, r.planned.entities.pc.sheet.gold);
});
test('119 Arch-P5: the reported hall is the institution (§13.7.2): a READY contract is paid once on his turn-in and arrival there, with or without a clerk line, as at the content halls', () => {
    // The payout's P conditions are his turn-in, his arrival at the hall and the contract's state; no person line was ever
    // one of them at a content hall (world.js arrive_guild_hall). Until Arch-P5 a clerk was needed only to infer the branch
    // itself (the removed title-word heuristic); no new rejection rule takes its place (Paket 5 §2)
    const qid = source('branch').commands.at(-1).quest;
    const r = original('branch', (s, a) => { s.quests[qid].objectives[0].qty = 3; withHall(a); a.deltas = a.deltas.filter(d => !['person.new', 'aware', 'fact'].includes(d.type)); });
    assert.equal(hallOfSettlement(r.state, 'loc.marsh_hollow'), 'loc.marsh_hollow.marsh_hollow_guild_hall');
    assert.equal(r.state.entities.pc.sheet.gold, r.planned.entities.pc.sheet.gold + 140);
    assert.equal(r.events.filter(e => e.t === 'transaction.completed' && e.d.quest === qid).length, 1);
});
test('119 absent staff and unconfirmed travel cannot lend the destination functional status or pay', () => {
    const r = original('branch', (s, a) => {
        a.expected['3'].arrived = false; a.deltas = a.deltas.filter(d => d.type !== 'arrive');
        const d = a.deltas.find(x => x.type === 'person.new'); d.present = false;
    });
    // Arch-P4 (adapted): the old arrived:false is the report's halt (tools/extract_adapter.mjs); a halted way out of his
    // settlement leaves him on the road (Paket 3), never at Marsh Hollow
    assert.ok(!String(r.state.scene.at).startsWith('loc.marsh_hollow'), r.state.scene.at); assert.equal(hallOfSettlement(r.state, 'loc.marsh_hollow'), null);
    assert.equal(r.state.entities.pc.sheet.gold, r.planned.entities.pc.sheet.gold);
});
test('119 a visit to a settlement without an explicit Guild destination creates no handover conditional', () => {
    const c = source('branch'), s = structuredClone(states.branch);
    const commands = c.commands.map(d => d.type === 'go' ? { ...d, quote: 'I travel to Marsh Hollow.' } : d);
    const p = plan(s, commands, 'I travel to Marsh Hollow.');
    assert.equal(p.ctx.resolutions.find(x => x.type === 'quest.turn_in').status, 'refused');
});
test('119 a town-id GO with explicit Guild destination also works when already in that town', () => {
    const c = source('branch'), s = structuredClone(states.branch);
    s.scene.at = 'loc.marsh_hollow'; s.scene.location = 'loc.marsh_hollow'; s.scene.present = ['pc'];
    const p = plan(s, c.commands.filter(d => ['go', 'quest.turn_in'].includes(d.type)), c.input);
    // Arch-P3/4 (§13.4.3): a way to a place not known yet inside his settlement is resolved at command time (the reply's place
    // line takes him there): old 'authorized' → 'resolved'. The turn-in's condition is unchanged (P; ledger: category A)
    assert.equal(p.ctx.resolutions.find(x => x.type === 'go').status, 'resolved');
    assert.equal(p.ctx.resolutions.find(x => x.type === 'quest.turn_in').status, 'conditional');
});
test('119 without player GO, a false arrival and staff introduction never grant local presence or payment', () => {
    const c = source('branch'), s = structuredClone(states.branch); plan(s, [c.commands.at(-1)], 'I turn in my contract.');
    const r = applyWorld(s, content, c.answer, { prose: c.prose, msg: c.msg });
    assert.equal(r.state.scene.at, s.scene.at);
    assert.equal(hallOfSettlement(r.state, 'loc.marsh_hollow'), null);
    assert.equal(r.state.entities.pc.sheet.gold, s.entities.pc.sheet.gold);
});
test('119 old Ruleset 1 does not infer functional branches from local clerks', () => {
    const r = original('branch', s => { s.meta.ruleset = 1; });
    assert.equal(hallOfSettlement(r.state, 'loc.marsh_hollow'), null);
});
