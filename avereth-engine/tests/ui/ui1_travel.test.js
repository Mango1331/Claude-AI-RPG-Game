// UI-1 (E1, recherche/AVERETH_UI1_FACHPLAN_ETAPPE1_D8_D11_R1_R3.md §8): "Wege & Ziele", #go on the same target set,
// the typed travel choice, the mixed mode's binding and host rewrite, D9 (traps on the way), GPR1/GPR2 (traps of the
// actually walked way, the mechanical stop), R3a-c (lines, time, feature identity), on the User20 originals
// (tests/v4/fixtures/user20_270.json.gz: chat.jsonl of main with the answers of its ST log) and synthetic turns.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync, processReplyAny } from '../../src/v4/runtime.js';
import { runExtraction } from '../v4/adapted/runtime.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs'; // ADAPTED MOCK (Arch-P3/4): the archived and scripted old-envelope extractor answers read as JSON Lines (tools/extract_adapter.mjs)
import { rec, foldChat } from '../../src/host.js';
import { travelOptions, travelChoice, travelById, travelCommands, stealthOf, OUT_SHOWN } from '../../src/v4/travel_options.js';
import { validateActionSelection, reconcileHudPlan, actionPrefix, hudCommands } from '../../src/action_input.js';
import { trapsOnWay, wayBetween } from '../../src/v4/dungeon.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { arrivalFloor } from '../../src/v4/arrival.js';

const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
const S4 = 'loc.old_crown_catacombs.l1_s4', S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', S1 = 'loc.old_crown_catacombs.l1_s1';
const CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch';
const QUEST = 'quest.clear_old_crown_catacombs_level_1';

/** The User20 chat up to and including message n (the archived records as .270 stored them). */
const upTo = (n) => structuredClone(FX.chat.slice(0, n + 1));
/** For one test: every check of this difficulty is (nearly) sure to succeed or to fail (as tests/v4/patch7.test.js). */
async function scores(set, fn) {
    const was = { ...content.rules.checks.difficulty_scores };
    Object.assign(content.rules.checks.difficulty_scores, set);
    try { return await fn(); } finally { Object.assign(content.rules.checks.difficulty_scores, was); }
}
const NEVER = 1e9;
/** An llm that answers from a queue of {purpose, content}; any other call fails the test. */
function scripted(queue, calls = []) {
    return async ({ purpose }) => {
        calls.push(purpose);
        const next = queue.shift();
        assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`);
        return next.content;
    };
}
/**
 * Play the player message at index i of the fixture again (its stored record removed) with these answers. .278 B1 (1B,
 * U2): the leg out of the catacombs to the hall (M49) has its own road window since .278; its archived draw (4.96 at
 * 11 %) opens it as a danger, a halt. These cases are about the traps of the way out (D9, GPR1/GPR2), so the road's
 * window is kept closed for M49 (rules.pulse.force, tests only); the window itself: tests/v4/b278_travel.test.js.
 */
async function playerAgain(chat, i, answers, { calls = [] } = {}) {
    delete chat[i].extra.avereth;
    const was = content.rules.pulse.force;
    if (i === 49) content.rules.pulse.force = { open: false };
    try { return await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers), calls) }); }
    finally { content.rules.pulse.force = was; }
}
/** Process the reply at index i again with these extractor answers. */
async function replyAgain(chat, i, answers) {
    delete chat[i].extra.avereth;
    assert.ok(processReplyAny(chat, i, content, {}).extract);
    await runExtraction(chat, i, content, scripted(structuredClone(answers)));
}
/** A new player message with a typed selection (hud_roleplay), bound as the composer binds it. */
async function typed(chat, selection, { text = null, mode = 'hud_roleplay', answers = [], calls = [] } = {}) {
    const label = text ?? `Reise: ${selection.label || 'x'}`;
    const base = actionPrefix(chat);
    chat.push({ mes: label, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: base, encounter: null, mode, selection, text: label, label } } });
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers), calls) });
}
const outcomeOf = (chat, i) => rec(chat[i]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
const text = (o) => [...(o.actions || []), ...(o.extra || [])].join('\n');
const evs = (chat, i, t) => (rec(chat[i])?.events || []).filter((e) => e.t === t);
/** Arch-P3/4 (§13.7.3): what the world snapped instead of refusing (extract.applied snaps of the answer's record). */
const snapsOf = (chat, i) => evs(chat, i, 'extract.applied').flatMap((e) => e.d.snaps || []);
/**
 * ADAPTED MOCK (Arch-P3/4): the reply reaches part 3 only (original answer kept as it was): in the JSON Lines contract the
 * way of step 2 that did not arrive is a halt line; the adapter emits one only where the old answer had no arrive at all
 * (here step 1's arrive at part 3, which the engine now books by default, stood beside it).
 */
const SHORT_OF_TRAP = JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: S3, with: null }, 2: { arrived: false, at: null, with: null } },
    deltas: [{ seq: 1, type: 'arrive', at: S3, with: null, forced_by: null }], memory: null });
const SHORT_OF_TRAP_LINES = `${toJsonLines(SHORT_OF_TRAP)}\n${JSON.stringify({ type: 'halt', step: 2 })}`;

// ------------------------------------------------------------------------------------------------ part C: R3 with D9
test('UI-1 case 13 (User20 M48–M50, archived answers): the avoided trap no longer stops the walk; no copied trap; arrival, turn-in and 90 gold', async () => {
    const chat = upTo(50);
    await playerAgain(chat, 49, FX.answers['49']);
    const o = outcomeOf(chat, 49);
    // one roll for the one hidden trap of the way, before the story; no stop on a success (D9)
    const springs = o.conditionals.filter((k) => k.kind === 'spring');
    assert.equal(springs.length, 1);
    assert.deepEqual([springs[0].feature, springs[0].at, springs[0].success, springs[0].passed, springs[0].record.roll], ['feat.1', S2, true, true, 10]);
    assert.ok(o.auth.gos.every((g) => !g.stop), 'no stop');
    // .278 B1 (1B): the road out has its own window now, after the traps of the way (closed here, see playerAgain)
    assert.deepEqual([o.auth.pulse.exposure, o.auth.pulse.rolled, o.auth.pulse.open, o.auth.pulse.halt], ['travel', true, false, false]);
    // R3a: no line that stops next to lines that drive on
    assert.doesNotMatch(text(o), /walk stops/);
    assert.match(text(o), /he avoids it, unharmed; the walk goes on/);
    await replyAgain(chat, 50, FX.answers['50']);
    const s = foldChat(chat).state;
    assert.equal(s.scene.at, HALL, 'he arrives at the Guild hall');
    assert.equal(s.features['feat.1'].status, 'disabled', 'the passed trap is booked on the confirmed passage');
    assert.equal(s.features['feat.1'].hidden, false);
    assert.equal(s.features['feat.2'], undefined, 'R3c: no copy of feat.1 in part 3');
    // Arch-P3/4 (§13.7.3, §13.8): delta.rejected 'elsewhere' → the line naming feat.1 of part 2 is snapped (not copied, not refused)
    assert.ok(snapsOf(chat, 50).some((x) => x.type === 'feature' && x.rule === 'elsewhere'));
    assert.equal(s.quests[QUEST].status, 'completed');
    assert.equal(evs(chat, 50, 'coin.changed').reduce((n, e) => n + e.d.delta, 0), 90);
    // Arch-P3/4 (§13.4.4): told minutes 15 + 20 + 60 = 95 → the engine's flat time of his two default arrivals (part 3,
    // the hall); the minutes the reply told are credited against it, never booked on top
    const s49 = foldChat(chat.slice(0, 49)).state;
    assert.ok(evs(chat, 50, 'time.advanced').every((e) => e.d.why === 'travel'));
    assert.equal(evs(chat, 50, 'time.advanced').reduce((n, e) => n + e.d.minutes, 0), arrivalFloor(s49, content, S4, S3) + arrivalFloor(s49, content, S3, HALL));
    // reload: the saved chat folds to the same state
    const again = foldChat(JSON.parse(JSON.stringify(chat))).state;
    assert.deepEqual([again.scene.at, again.clock.minute, again.quests[QUEST].status], [s.scene.at, s.clock.minute, s.quests[QUEST].status]);
});

test('UI-1 cases 35, 37, 43 (GPR2): a trap that catches him stops the walk and the message; no turn-in, no minutes beyond the stop, harm on the confirmed arrival there', async () => {
    await scores({ moderate: NEVER }, async () => {
        const chat = upTo(50);
        const before = foldChat(chat.slice(0, 49)).state;
        await playerAgain(chat, 49, FX.answers['49']);
        const o = outcomeOf(chat, 49);
        const go2 = o.auth.gos.find((g) => g.to === HALL);
        assert.equal(go2.stop, S2, 'the walk stops where the trap caught him');
        const all = text(o);
        // R3a: nothing of this message drives on to the hall
        assert.match(all, /GOES — toward Adventurers' Guild hall, Alderwatch: the walk ends in part 2 of level 1/);
        assert.match(all, /THE WAY — .*the walk stops in part 2 of level 1/);
        assert.doesNotMatch(all, /until he arrives/);
        assert.doesNotMatch(all, /THE ROAD/);
        assert.doesNotMatch(all, /TURNS IN, when he reaches/);
        // GPR2: the later step is not done (as after a cut-short pause), nothing waits as a conditional of the hall
        assert.equal(o.resolutions.find((r) => r.type === 'quest.turn_in').reason, 'walk stopped');
        assert.ok(!o.conditionals.some((k) => k.kind === 'turn_in'));
        // .278 B1 (1B, AE-4): the trap that caught him ends the walk inside: no window for a road not reached
        assert.equal(o.auth.pulse.reason, 'halt');
        await replyAgain(chat, 50, FX.answers['50']);
        const s = foldChat(chat).state;
        assert.equal(s.scene.at, S2, 'the arrival told at the hall is the stop');
        assert.ok(s.entities.pc.sheet.hp < before.entities.pc.sheet.hp, 'the harm, with the confirmed arrival in the trap room');
        assert.equal(s.quests[QUEST].status, 'active', 'no payout without arrival');
        assert.equal(evs(chat, 50, 'coin.changed').length, 0);
        // Arch-P3/4 (§13.4.4, §13.8): R3b 'past_stop' and R3c 'elsewhere' refusals are gone: the minutes told beyond the stop
        // are not booked (the engine's flat time of the ways up to the stop replaces the told road time), and the feature
        // line is read where he stands, the trap's own room (no copy, below)
        // case 37 (Arch-P3/4 §13.4.4): told minutes up to the stop (15) → the engine's flat time of his two arrivals up to the
        // stop (part 3, part 2); nothing of the 20 + 60 told beyond it
        assert.ok(evs(chat, 50, 'time.advanced').every((e) => e.d.why === 'travel'));
        assert.equal(evs(chat, 50, 'time.advanced').reduce((n, e) => n + e.d.minutes, 0), arrivalFloor(before, content, S4, S3) + arrivalFloor(before, content, S3, S2));
        assert.equal(s.features['feat.2'], undefined);
    });
});

test('UI-1 case 32 (GPR1): a reply that ends before the trap room books nothing of the trap; the next way rolls again', async () => {
    const chat = upTo(50);
    await playerAgain(chat, 49, FX.answers['49']);
    // the reply has him reach part 3 only (no arrival beyond it)
    chat[50].mes = 'He climbs back through the dark to part 3 of the level and stops to listen.';
    // Arch-P3/4 (§13.4.1, §13.7.1): old envelope (arrived false beside an arrive) → JSON Lines with the halt of step 2 (ADAPTED MOCK)
    await replyAgain(chat, 50, [{ purpose: 'extract', content: SHORT_OF_TRAP_LINES }]);
    let s = foldChat(chat).state;
    assert.equal(s.scene.at, S3);
    assert.deepEqual([s.features['feat.1'].hidden, s.features['feat.1'].status], [true, 'active'], 'not passed, not booked');
    assert.equal(evs(chat, 50, 'check.recorded').length, 0);
    // next message: the way on rolls the same trap again (a new turn, a new roll)
    chat.push({ mes: '#go ' + CATA, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) });
    const o = outcomeOf(chat, 51);
    assert.ok(o.conditionals.some((k) => k.kind === 'spring' && k.feature === 'feat.1'));
});

test('E4 secrecy (review of .275): a trap that would stop him in a room the reply never reached stays hidden on the turn card', async () => {
    await scores({ moderate: NEVER }, async () => {
        const chat = upTo(50);
        await playerAgain(chat, 49, FX.answers['49']);
        assert.equal(outcomeOf(chat, 49).auth.gos.find((g) => g.to === HALL).stop, S2, 'the roll: the trap in part 2 would catch him');
        // the reply has him reach part 3 only: the trap room is not reached, nothing of the trap is booked (GPR1)
        chat[50].mes = 'He climbs back through the dark to part 3 of the level and stops to listen.';
        // Arch-P3/4 (§13.4.1, §13.7.1): old envelope (arrived false beside an arrive) → JSON Lines with the halt of step 2 (ADAPTED MOCK)
        await replyAgain(chat, 50, [{ purpose: 'extract', content: SHORT_OF_TRAP_LINES }]);
        const after = foldChat(chat).state;
        assert.equal(after.features['feat.1'].hidden, true, 'the trap is still hidden');
        const m = turnChanges(foldChat(chat, 49).state, after, rec(chat[49]), rec(chat[50]), content);
        const all = [...m.items.map((i) => i.text), ...m.details].join('\n');
        assert.match(all, /Reise unterbrochen: Adventurers' Guild hall, Alderwatch nicht erreicht \(jetzt in part 3 of level 1\)/);
        assert.doesNotMatch(all, /part 2|Falle|swept ring|feat\.1/, 'neither the trap room nor the trap');
        // the refused turn-in reads as with the roll passed: a condition that did not come (second review of .275: "der Weg
        // endete vorzeitig" came only with a rolled trap)
        assert.match(all, /Auftrag nicht abgegeben \(Bedingung nicht eingetreten\)/);
        assert.doesNotMatch(all, /vorzeitig/);
    });
    // confirmed there (the archived reply tells the arrival at the hall: the stop in part 2): the card names the stop
    await scores({ moderate: NEVER }, async () => {
        const chat = upTo(50);
        await playerAgain(chat, 49, FX.answers['49']);
        await replyAgain(chat, 50, FX.answers['50']);
        const after = foldChat(chat).state;
        assert.equal(after.scene.at, S2);
        const texts = turnChanges(foldChat(chat, 49).state, after, rec(chat[49]), rec(chat[50]), content).items.map((i) => i.text);
        assert.ok(texts.includes("Reise unterbrochen: Adventurers' Guild hall, Alderwatch nicht erreicht (Halt in part 2 of level 1)"));
        assert.ok(texts.some((t) => /^Falle ausgelöst: /.test(t)), 'the trap, now booked and seen');
        assert.ok(texts.some((t) => /^Auftrag nicht abgegeben: .* – der Weg endete vorzeitig$/.test(t)), 'where he stands at the stop, it is named');
    });
});

/**
 * The User20 walk out of the catacombs to the hall (message 49) with a reply that reaches part 3 only, short of the trap
 * room part 2: 'fail' (the hidden trap's roll fails, a stop), 'pass' (the archived dice: it passes) or 'none' (no trap).
 * `third` replaces the plan's third step (the turn-in). Returns the turn card and the System panel shown to the player.
 */
async function shortOfTheTrap(variant, third = null) {
    const run = async () => {
        const chat = upTo(50);
        if (variant === 'none') { const r = chat[30].extra.avereth; r.events = r.events.filter((e) => !(e.t === 'feature.set' && e.d.feature.id === 'feat.1')); }
        const answers = structuredClone(FX.answers['49']);
        if (third) {
            const plan = JSON.parse(answers[0].content); plan.commands[2] = third; answers[0].content = JSON.stringify(plan);
            chat[49].mes = chat[49].mes.replace('turn the quest in', third.quote);
        }
        await playerAgain(chat, 49, answers);
        chat[50].mes = 'He climbs back through the dark to part 3 of the level and stops to listen.';
        // Arch-P3/4 (§13.4.1, §13.7.1): old envelope (arrived false beside an arrive) → JSON Lines with the halt of step 2 (ADAPTED MOCK)
        await replyAgain(chat, 50, [{ purpose: 'extract', content: SHORT_OF_TRAP_LINES }]);
        const after = foldChat(chat).state;
        const springs = (outcomeOf(chat, 49).conditionals || []).filter((k) => k.kind === 'spring').map((k) => k.success);
        const card = turnChanges(foldChat(chat, 49).state, after, rec(chat[49]), rec(chat[50]), content);
        const panel = String(chat[50].extra?.display_text || '').split(chat[50].mes.slice(0, 20))[0]
            .replace(/<\/div>/g, '\n').replace(/<br>/g, '\n').replace(/<[^>]+>/g, '').split('\n').map((l) => l.trim()).filter(Boolean);
        return { springs, trapHidden: after.features['feat.1']?.hidden ?? null, items: card.items.map((i) => i.text), panel };
    };
    return variant === 'fail' ? scores({ moderate: NEVER }, run) : run();
}

test('E4 secrecy (second review of .275): short of the trap room, card and System panel are the same whether the hidden trap\'s roll failed, passed or there is no trap', async () => {
    for (const third of [null, { seq: 3, type: 'activity', kind: 'search', what: 'the notice board', minutes: null, until: null, quote: 'look over the notice board' },
        { seq: 3, type: 'go', to: 'loc.alderwatch.verge', quote: 'walk on to the verge' }]) {
        const [fail, pass, none] = [await shortOfTheTrap('fail', third), await shortOfTheTrap('pass', third), await shortOfTheTrap('none', third)];
        const name = third?.type || 'quest.turn_in';
        assert.deepEqual([fail.springs, pass.springs, none.springs], [[false], [true], []], `${name}: the three cases`);
        assert.equal(fail.trapHidden, true, `${name}: the trap stays hidden`);
        assert.deepEqual(fail.items, pass.items, `${name}: card, failed roll = passed roll`);
        assert.deepEqual(pass.items, none.items, `${name}: card, passed roll = no trap`);
        assert.deepEqual(fail.panel, pass.panel, `${name}: System panel, failed roll = passed roll`);
        assert.ok(!fail.panel.some((l) => /walk stopped/.test(l)), `${name}: ${fail.panel.join(' | ')}`);
    }
});

test('UI-1 case 33 (GPR1): two traps on one way roll in way order; the first avoided, the second catches him: stop there, the first booked on the passage', async () => {
    const chat = upTo(48);
    // a second hidden trap in part 1 (a test event, as the fixture plan asks: Fachplan §8)
    rec(chat[48]).events.push({ t: 'feature.set', d: { feature: { id: 'feat.9', at: S1, name: 'loose flagstone', kind: 'hazard', hidden: true, status: 'active', trigger: 'enter', stat: 'AGI', difficulty: 'hard', harm: 'hp', on: null, since: { turn: 21, minute: 800 }, found: null, history: [], by: 'test' } } });
    const s0 = foldChat(chat).state;
    const w = wayBetween(s0, S4, HALL);
    assert.deepEqual(trapsOnWay(s0, w.path, w.ways).map((t) => t.feature), ['feat.1', 'feat.9']);
    await scores({ moderate: 0.0001, hard: NEVER }, async () => {
        chat.push({ mes: '#go ' + HALL, is_user: true, is_system: false, extra: {} });
        await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) });
        const o = outcomeOf(chat, 49);
        const springs = o.conditionals.filter((k) => k.kind === 'spring');
        assert.deepEqual(springs.map((k) => [k.feature, k.success]), [['feat.1', true], ['feat.9', false]]);
        assert.equal(o.auth.gos[0].stop, S1);
        assert.match(text(o), /walk stops in part 1 of level 1/);
        chat.push({ mes: 'He goes back through part 2, a slab clicks and he slips aside; in part 1 a flagstone gives way under him.', is_user: false, is_system: false, extra: {} });
        assert.ok(processReplyAny(chat, 50, content, {}).extract);
        await runExtraction(chat, 50, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null }], memory: null }) }]));
        const s = foldChat(chat).state;
        assert.equal(s.scene.at, S1, 'stopped at the second trap');
        assert.equal(s.features['feat.1'].status, 'disabled', 'the first is booked: he passed it on the way to the stop');
        assert.equal(s.features['feat.9'].status, 'disabled', 'the second caught him there');
        assert.ok(s.entities.pc.sheet.hp < s0.entities.pc.sheet.hp);
    });
    // both avoided: the walk goes on to the end
    const both = upTo(48);
    rec(both[48]).events.push(structuredClone(rec(chat[48]).events.at(-1)));
    await scores({ moderate: 0.0001, hard: 0.0001 }, async () => {
        both.push({ mes: '#go ' + HALL, is_user: true, is_system: false, extra: {} });
        await prepareGenerationAsync(both, content, { type: 'normal', llm: scripted([]) });
        const o = outcomeOf(both, 49);
        assert.deepEqual(o.conditionals.filter((k) => k.kind === 'spring').map((k) => [k.feature, k.success, !!k.passed]), [['feat.1', true, true], ['feat.9', true, true]]);
        assert.ok(!o.auth.gos[0].stop);
    });
});

test('UI-1 GPR1: a trap an earlier GO of the message rolled is not rolled again by a later one', async () => {
    const chat = upTo(49);
    delete chat[49].extra.avereth;
    // the archived plan: GO part 3, GO the hall (its way passes part 3 again)
    const plan = JSON.parse(FX.answers['49'][0].content);
    plan.commands[0] = { seq: 1, type: 'go', to: S2, quote: plan.commands[0].quote };
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify(plan) }]) });
    const o = outcomeOf(chat, 49);
    const springs = o.conditionals.filter((k) => k.kind === 'spring');
    assert.equal(springs.length, 1, 'feat.1 once, for the first GO (its destination)');
    assert.equal(springs[0].seq, 1);
    assert.equal(evs(chat, 49, 'check.recorded').length, 0, 'rolled, booked only on arrival');
});

test('UI-1 case 36 (R3c): a feature named by its id at another place is not copied; a same-named new trap in a room of no trap of this turn may still be told', async () => {
    const chat = upTo(48);
    chat.push({ mes: 'I search part 4 for anything I missed.', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'search', what: 'anything I missed', minutes: null, until: null, quote: 'I search part 4 for anything I missed' }] }) }]) });
    chat.push({ mes: 'In a corner of part 4 he finds a swept ring with a chipped stone bowl of its own, a second pressure plate.', is_user: false, is_system: false, extra: {} });
    assert.ok(processReplyAny(chat, 50, content, {}).extract);
    await runExtraction(chat, 50, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: { 1: { done: true } }, deltas: [
        { seq: 1, type: 'feature', feature: 'feat.1', name: 'swept ring with chipped stone bowl', kind: 'hazard', hidden: false, status: 'active', trigger: 'enter', on: null, stat: null, difficulty: null, harm: null },
        { seq: 2, type: 'feature', feature: 'swept ring with chipped stone bowl', name: 'swept ring with chipped stone bowl', kind: 'hazard', hidden: false, status: 'active', trigger: 'enter', on: null, stat: null, difficulty: null, harm: null },
    ], memory: null }) }]));
    const s = foldChat(chat).state;
    // Arch-P3/4 (§13.7.3, §13.8): delta.rejected [1, 'elsewhere'] → the line is snapped [1, 'elsewhere'] (not copied, not refused)
    const snapped = snapsOf(chat, 50).map((x) => [x.seq, x.rule]);
    assert.deepEqual(snapped.find((r) => r[0] === 1), [1, 'elsewhere'], 'by id: feat.1 of part 2 is never copied');
    assert.ok(!evs(chat, 50, 'delta.rejected').some((e) => e.d.item?.seq === 1));
    const made = Object.values(s.features).filter((f) => f.at === S4 && /swept ring/.test(f.name));
    assert.equal(made.length, 1, 'by name in a room of no trap of this turn: a new feature of part 4 (two rooms, two plates)');
    assert.equal(s.features['feat.1'].at, S2);
});

// ------------------------------------------------------------------------------------------------ part A: choices
test('UI-1 cases 22, 39 (D10, GPR3): inside the Dungeon only its ways and the combined way out; never a room as a far destination; four shown, the rest under "Mehr"', () => {
    const s = foldChat(upTo(48)).state;
    const t = travelOptions(s, content);
    assert.equal(t.situation.kind, 'inside');
    const out = t.options.filter((o) => o.group === 'out');
    assert.deepEqual(out.map((o) => o.to), [HALL, TOWN], 'the ready contract\'s hall of the town he set out from, then that place');
    assert.ok(out.every((o) => o.scope === 'destination' && !o.disabled));
    assert.ok(t.options.every((o) => o.group === 'exits' || o.group === 'out'), 'no far place, no "Weiter nach" before the situation is known');
    assert.ok(!t.options.some((o) => o.group === 'out' && typeof o.to === 'string' && o.to.startsWith(CATA + '.')));
    assert.ok(t.options.some((o) => o.label === 'Zum Ausgang: Old Crown Catacombs' && !o.disabled));
    // GPR3: more destinations of the same sources stay choosable (#go too), only the view folds them
    const more = structuredClone(s);
    for (let i = 0; i < 6; i++) {
        const id = `loc.test_goal_${i}`;
        more.places[id] = { id, name: `Goal ${i}`, kind: 'site', parent: TOWN, known: 'visited' };
        more.intents[`intent.t${i}`] = { id: `intent.t${i}`, goal: `reach Goal ${i}`, place: id, status: 'active' };
    }
    const m = travelOptions(more, content).options.filter((o) => o.group === 'out');
    assert.ok(m.length > OUT_SHOWN && m.filter((o) => !o.more).length === OUT_SHOWN);
    assert.ok(travelById(more, content, 'loc.test_goal_5'), '#go reaches a destination shown only under "Mehr"');
});

test('UI-1 case 38 (GPR3): a hidden trap or bar on the way changes nothing of what is offered, its order, its text or whether it is open', () => {
    const s = foldChat(upTo(48)).state;
    const strip = (x) => JSON.stringify(travelOptions(x, content).options.map(({ key, label, sub, tags, disabled, group, rank, scope, more }) => ({ key, label, sub, tags, disabled, group, rank, scope, more })));
    const without = structuredClone(s);
    delete without.features['feat.1'];
    assert.equal(strip(s), strip(without), 'the hidden trap in part 2');
    // a hidden bar on the way from part 2 to part 1
    const barred = structuredClone(s);
    const link = Object.values(barred.links).find((l) => [l.a, l.b].includes(S1) && [l.a, l.b].includes(S2));
    barred.features['feat.8'] = { id: 'feat.8', at: S2, name: 'hidden portcullis', kind: 'obstacle', hidden: true, status: 'active' };
    link.feature = 'feat.8';
    assert.equal(strip(s), strip(barred), 'a hidden bar is not told');
    // a known bar: closed with its reason
    barred.features['feat.8'].hidden = false;
    const known = travelOptions(barred, content).options.find((o) => o.label.startsWith('Zum Ausgang'));
    assert.match(known.disabled, /versperrt: hidden portcullis/);
});

test('UI-1 cases 9, 10, 21 (D4, UI-R2): #go reaches every open choice by its id: from outside the gate, at the gate going in; not a refused or unknown id', () => {
    const chat = upTo(48);
    // in the town with the Dungeon known (the M48 world, Alaric put at the hall; the options are a pure function)
    const town = structuredClone(foldChat(chat).state);
    town.scene.at = HALL;
    const gate = travelById(town, content, CATA);
    assert.equal(gate?.gate, true, 'from outside: its gate first');
    assert.equal(gate.label, 'Zum Tor: Old Crown Catacombs');
    assert.equal(travelCommands(gate)[0].relation, 'approach');
    assert.equal(travelById(town, content, S2), null, 'a room of the Dungeon is no destination from outside');
    const inside = foldChat(chat).state;
    assert.equal(travelById(inside, content, HALL)?.group, 'out', 'inside: the combined way out by its id');
    assert.equal(travelById(inside, content, 'loc.nowhere'), null);
    // at the gate: going in is the one option with the gate's id
    const atGate = structuredClone(inside);
    atGate.scene.at = CATA;
    const enter = travelById(atGate, content, CATA);
    assert.equal(enter?.enter, true);
    assert.match(enter.sub, /Gebühr|Zugang|frei|Pass|erlassen|voll|Gilden/);
});

test('UI-1 case 16, 40 (D11): one stealth switch; scope action for a step within the Dungeon, destination for the way out and on', () => {
    const s = foldChat(upTo(48)).state;
    const t = travelOptions(s, content);
    const exit = t.options.find((o) => o.to === CATA);
    const out = t.options.find((o) => o.to === HALL);
    assert.deepEqual(stealthOf(exit), { label: 'Leise gehen', scope: 'action' });
    assert.deepEqual(stealthOf(out), { label: 'Leise ankommen', scope: 'destination' });
    assert.deepEqual(travelCommands(out, { stealth: true })[0].manner, { kind: 'stealth', scope: 'destination' });
    assert.deepEqual(travelCommands(exit, { stealth: true })[0].manner, { kind: 'stealth', scope: 'action' });
    const v = validateActionSelection({ id: 'x', kind: 'go', move: 'go', to: HALL, label: out.label, stealth: true }, s, content);
    assert.ok(v.ok);
    assert.deepEqual(v.mapped.commands[0].manner, { kind: 'stealth', scope: 'destination' });
});

test('UI-1 cases 1, 24, 30 (equality): the typed choice in "Text ist nur Rollenspiel" plays the same GO as #go, without a planner call; opening and choosing make nothing', async () => {
    const base = upTo(48);
    const before = JSON.stringify(foldChat(base).state);
    const t = travelOptions(foldChat(base).state, content);
    const exit = t.options.find((o) => o.to === CATA);
    assert.ok(validateActionSelection({ id: 'x', kind: 'go', move: 'go', to: CATA, label: exit.label }, foldChat(base).state, content).ok);
    assert.equal(JSON.stringify(foldChat(base).state), before, 'reading and choosing change nothing');
    const a = structuredClone(base), b = structuredClone(base);
    const calls = [];
    await typed(a, { id: 'sel-1', kind: 'go', move: 'go', to: CATA, label: exit.label }, { calls });
    assert.deepEqual(calls, [], 'no planner call in hud_roleplay');
    b.push({ mes: '#go ' + CATA, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(b, content, { type: 'normal', llm: scripted([]) });
    const norm = (chat) => rec(chat.at(-1)).events.filter((e) => !['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded', 'intent.set'].includes(e.t)).map((e) => ({ ...e, d: { ...e.d, quote: undefined, input: undefined } }));
    assert.deepEqual(norm(a), norm(b), 'the same events apart from the input quotes');
    const ga = outcomeOf(a, a.length - 1).auth.gos, gb = outcomeOf(b, b.length - 1).auth.gos;
    assert.deepEqual(ga.map((g) => [g.to, g.mode, g.stop ?? null]), gb.map((g) => [g.to, g.mode, g.stop ?? null]));
    const ca = outcomeOf(a, a.length - 1).conditionals.map((k) => [k.kind, k.feature, k.success]), cb = outcomeOf(b, b.length - 1).conditionals.map((k) => [k.kind, k.feature, k.success]);
    assert.deepEqual(ca, cb, 'the same trap roll');
});

test('UI-1 case 25: a stale choice is refused without a turn or a call', async () => {
    const chat = upTo(48);
    const calls = [];
    const label = 'Reise: x';
    chat.push({ mes: label, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: 'stale', encounter: null, mode: 'hud_roleplay', selection: { id: 's', kind: 'go', move: 'go', to: CATA, label: 'x' }, text: label, label } } });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    assert.deepEqual(calls, []);
    assert.match(rec(chat.at(-1)).action_error || r.notice || '', /Welt hat sich/);
    assert.equal(rec(chat.at(-1)).events?.length || 0, 0);
});

test('UI-1 cases 17, 20, 44 (UI-R1): the mixed mode binds a travel step by type and destination; the host puts its own command back; a second GO to the same place is refused, one to another place is a normal further leg', () => {
    const s = foldChat(upTo(48)).state;
    const sel = { id: 'sel', kind: 'go', move: 'go', to: HALL, label: 'Hinaus und weiter: Adventurers\' Guild hall, Alderwatch', stealth: true };
    const input = { selection: sel, text: 'I go home and turn the contract in.' };
    assert.deepEqual(hudCommands(sel), [{ seq: 1, type: 'go', to: HALL }]);
    // the planner's bound GO without a quote and without the host's fields is accepted (UI-R1: quote, gateFirst, manner)
    const ok = reconcileHudPlan({ ...input, selection: { ...sel, stealth: undefined } }, [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in', needs: 1 }], { id: 'sel', decision: 'use', seqs: [1] });
    assert.ok(ok.ok, ok.reason);
    // a second GO to the same destination: the choice stands twice in the plan
    const dup = reconcileHudPlan({ ...input, selection: { ...sel, stealth: undefined } }, [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'go', to: HALL, quote: 'I go home' }], { id: 'sel', decision: 'use', seqs: [1] });
    assert.equal(dup.ok, false);
    // a GO to another place first (User20 seq 1): a normal further leg
    const leg = reconcileHudPlan({ ...input, selection: { ...sel, stealth: undefined } }, [{ seq: 1, type: 'go', to: S3, quote: 'I go home' }, { seq: 2, type: 'go', to: HALL }], { id: 'sel', decision: 'use', seqs: [2] });
    assert.ok(leg.ok, leg.reason);
    // with stealth chosen the host keeps the planner's one-leg rule itself
    const quiet = reconcileHudPlan(input, [{ seq: 1, type: 'go', to: S3, quote: 'I go home' }, { seq: 2, type: 'go', to: HALL }], { id: 'sel', decision: 'use', seqs: [2] });
    assert.equal(quiet.ok, false);
    assert.match(quiet.reason, /eine Reiseetappe/);
    assert.ok(validateActionSelection(sel, s, content).ok);
});

test('UI-1 case 17 (host rewrite): in the mixed mode the bound planner GO is replaced by the host\'s checked command, seq and needs kept', async () => {
    const chat = upTo(48);
    const sel = { id: 'sel', kind: 'go', move: 'go', to: HALL, label: 'Hinaus und weiter: Adventurers\' Guild hall, Alderwatch', stealth: true };
    const calls = [];
    const plan = { commands: [{ seq: 1, type: 'go', to: HALL }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } };
    await typed(chat, sel, { text: 'I head home and turn the contract in.', mode: 'hud_free', answers: [{ purpose: 'plan', content: JSON.stringify(plan) }], calls });
    assert.deepEqual(calls, ['plan']);
    const o = outcomeOf(chat, chat.length - 1);
    assert.ok(o, rec(chat.at(-1)).action_error);
    const go = o.auth.gos.find((g) => g.to === HALL);
    assert.deepEqual(go.manner, { kind: 'stealth', scope: 'destination' }, 'the host\'s stealth scope, not the planner\'s');
    assert.ok(o.resolutions.some((r) => r.type === 'quest.turn_in'));
});

test('UI-1: the target source is read only and #go reaches the same option set (no event, no roll, no clock)', () => {
    for (const n of [12, 24, 36, 48, 52]) {
        const chat = FX.chat.slice(0, n + 1);
        const s = foldChat(chat).state;
        const was = JSON.stringify(s);
        const t = travelOptions(s, content);
        assert.equal(JSON.stringify(s), was, `M${n}: options change nothing`);
        for (const o of t.options.filter((x) => !x.disabled && x.kind === 'go' && typeof x.to === 'string')) {
            const c = travelChoice(s, content, { to: o.to, gate: !!o.gate, enter: !!o.enter });
            assert.ok(c, `M${n}: ${o.key} is a valid choice`);
            assert.ok(travelById(s, content, o.to), `M${n}: #go ${o.to}`);
        }
    }
});
