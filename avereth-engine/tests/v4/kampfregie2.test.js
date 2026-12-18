// Kampfregie, second stage (GPT counter-review of the Kampfregie, research stage 2, product .303;
// src/v4/combat_director.js, src/v4/turn_kind.js):
//   - a local round runs the turn end a reply would run: a contract's seal (READY) is booked without a told reply, shown
//     in the receipt and passed on to the next told turn
//   - what an untold local fight end granted is named to the next told reply's extractor and refused when the reply tells
//     it again (CS-08: in the control, without the recorded grants, two duplicate stacks are created)
//   - a fight opened or joined at that turn end, or a word for the story, makes the round a told one in every mode
//   - the special states of a turn come from one list (turn_kind.js)
//   - the untold block keeps its cap with several fight ends (earlier ends folded, never over the cap)
//   - a fight's end books its time in the Kampfregie modes (none in 'narrated'); the extractor hears it
//   - the local receipt is compact with the stage, complete without it; a step's fields beyond the engine's own (no
//     placeholder for later gear effects, .303) are no input of the director; the fight memory names the foes readably;
//     a told fight moment carries the length guide
// No model is called in a local round; the extractor answers are scripted (no provider).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec, lastToldIndex } from '../../src/host.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { actionPrefix, availableActions } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { combatCue, combatSinceBlock, combatClock, combatBeats, localCombatPanel, untoldGrants, BEATS, SINCE_CAP, ROUND_SECONDS, TOLD_WORDS } from '../../src/v4/combat_director.js';
import { SPECIAL_TURN, specialTurn, panelTurn, toldReply } from '../../src/v4/turn_kind.js';
import { contractReady } from '../../src/v4/guild.js';
import { estimateTokens } from '../../src/util.js';

const content = await loadProductContent();
const scenarios = JSON.parse(gunzipSync(readFileSync(new URL('../ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const calls = [];
const noModel = async ({ purpose }) => { calls.push(purpose); return null; };
const SETTINGS = (mode, more = {}) => ({ planner: true, combatNarration: mode, combatStage: true, ...more });

/** One HUD attack on the first hostile target, with the composer's generated sentence, as the player sends it. */
function hudRound(chat, skill = 'mage.arcane_wave') {
    const s = foldChat(chat).state;
    const target = availableActions(s, content).targets.find((t) => t.hostile).id;
    const selection = { id: `h${chat.length}`, kind: 'attack', skill, target, approach: true };
    const mes = naturalText(selection, s, content);
    chat.push({ is_user: true, mes, extra: { avereth_action_input: { v: 1, id: `i${chat.length}`, revision: 1, selection, mode: 'hud_roleplay', base_revision: actionPrefix(chat), text: mes, label: 'Attack', generated: true } } });
    return chat.length - 1;
}
const settle = (chat, result) => {
    if (result.action !== 'panels') return;
    chat[result.index].is_system = true;
    chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: result.panels.join('\n\n'), extra: { type: 'comment', avereth_panel: true } });
};
/** The s09 party fight (four gnasher lizards) played to its end with HUD rounds in `mode`; the panels of each round. */
async function partyFight(chat, mode = 'mechanical', more = {}) {
    const panels = [];
    for (let n = 0; n < 6 && (n === 0 || foldChat(chat).state.encounter); n++) {
        hudRound(chat);
        const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS(mode, more), llm: noModel });
        panels.push(r);
        if (r.action !== 'panels') break;
        settle(chat, r);
    }
    return panels;
}
/**
 * s09 with its contract counting (synthetic): the fixture's contract is of an older build (hunt.at instead of hunt.area,
 * the lizards without a habitat), so the engine counts none of its kills; here it counts them as a current contract does.
 */
function countingParty() {
    const chat = structuredClone(scenarios.s09_party.chat.slice(0, 31));
    const q = rec(chat[13]).events.find((e) => e.t === 'quest.created').d.quest;
    q.hunt = { area: q.hunt.at, species: 'gnasher lizard', anchor: 'aquatic', age: 'adult' };
    for (const m of chat) for (const e of rec(m)?.events || []) if (e.t === 'entity.created' && e.d.entity?.species === 'gnasher lizard') e.d.entity.habitat = q.hunt.area;
    return chat;
}
const QUEST = 'quest.cull_the_millpond_gnashers';
const SLIP = 'obj.slip.cull_the_millpond_gnashers';

// ------------------------------------------------------------------------------------------------ the turn end
test('Kampfregie 2: a local fight end runs the turn end a reply would run: the contract seal READY is booked, shown and passed on', async () => {
    const chat = countingParty();
    calls.length = 0;
    const panels = await partyFight(chat);
    assert.deepEqual(calls, [], 'no model call');
    const { state, errors } = foldChat(chat);
    assert.deepEqual(errors, []);
    assert.equal(state.encounter, null);
    assert.equal(contractReady(state, content, state.quests[QUEST], { c: true }).ok, true);
    assert.deepEqual(state.objects[SLIP].marks.map((m) => m.text), ['READY — the Guild seal shows the contract fulfilled'], 'the seal, without a told reply');
    const last = chat.findLast((m) => rec(m)?.combat_local);
    const ev = rec(last).events;
    const end = ev.slice(ev.findLastIndex((e) => e.t === 'outcome.recorded') + 1);
    assert.deepEqual(end.map((e) => e.t), ['time.advanced', 'object.marked'], 'the fight time, then the turn end: the seal');
    assert.ok(!ev.some((e) => e.t === 'extract.applied'), 'no extraction summary in a local round');
    assert.deepEqual(rec(last).combat_local.world, ['GUILD SEAL — Cull the Millpond Gnashers: READY — the Guild seal shows the contract fulfilled']);
    assert.match(panels.at(-1).panels[0], /\nGUILD SEAL — Cull the Millpond Gnashers: READY/);
    // the next story turn hears it with the fight's end (the stub planner plans nothing)
    chat.push({ is_user: true, mes: 'Is everyone all right?', extra: {} });
    const planner = async ({ purpose }) => (/^plan/.test(purpose) ? JSON.stringify({ commands: [] }) : null);
    const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS('mechanical'), llm: planner });
    assert.equal(r.action, 'context');
    assert.match(r.context.text, /- BOOKED AT ITS END \(the engine's; already in effect\): GUILD SEAL — Cull the Millpond Gnashers: READY/);
});

test('Kampfregie 2: the same fight told round by round books the same seal at its reply (the turn end is the same path)', async () => {
    // control in the narrated mode: the seal comes with the reply's turn end (an empty report: nothing else)
    const chat = countingParty();
    const start = foldChat(chat).state.clock.minute, first = chat.length;
    const refused = [];
    for (let n = 0; n < 6 && (n === 0 || foldChat(chat).state.encounter); n++) {
        hudRound(chat);
        const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS('narrated'), llm: noModel });
        assert.equal(r.action, 'context');
        chat.push({ is_user: false, mes: 'The lizards thrash in the reeds for five long minutes.', extra: {} });
        const id = chat.length - 1;
        assert.equal(processReplyAny(chat, id, content, {}).extract, true);
        // Kampfforschung III: the reply tells time for the fight as well; a fight turn's time is the engine's
        await runExtraction(chat, id, content, async ({ purpose }) => (purpose.startsWith('extract') ? '{"type":"answer","step":"1"}\n{"type":"time","minutes":5}' : null));
        refused.push(...(rec(chat[id]).rejected || []).filter((x) => x.rule === 'time_authority' && x.type === 'time').map((x) => x.why));
    }
    const { state } = foldChat(chat);
    assert.equal(state.encounter, null);
    assert.deepEqual(state.objects[SLIP].marks.map((m) => m.text), ['READY — the Guild seal shows the contract fulfilled']);
    assert.equal(chat.filter((m) => !m.is_user && rec(m)?.events?.some((e) => e.t === 'object.marked')).length, 1, 'booked once, by a reply');
    // Kampfforschung III (fight time, GPT review): one fight time in every mode, the engine's, booked once at the end;
    // the told five minutes of every round are refused, so nothing is timed twice
    const fightTime = chat.slice(first).flatMap((m) => (rec(m)?.events || []).filter((e) => e.t === 'time.advanced'));
    assert.deepEqual(fightTime.map((e) => [e.d.why, e.d.minutes]), [['combat', 1]]);
    assert.ok(chat.filter((m) => m.is_user).at(-1).extra.avereth.events.includes(fightTime[0]), 'on the round that ended the fight');
    assert.equal(state.clock.minute - start, 1);
    assert.ok(refused.length >= 2 && refused.every((w) => /a fight round's time is the engine's/.test(w)), 'refused on every told round, the ending one included');
    assert.equal(refused.length, chat.slice(first).filter((m) => !m.is_user).length);
});

// ------------------------------------------------------------------------------------------------ CS-08 loot
async function toldAfterLocalEnd({ control = false } = {}) {
    const chat = structuredClone(scenarios.s09_party.chat.slice(0, 31));
    await partyFight(chat);
    if (control) for (const m of chat) if (rec(m)?.combat_local) delete rec(m).combat_local.grants; // as before this stage
    chat.push({ is_user: true, mes: 'I look over the carcasses and check on everyone.', extra: {} });
    const planner = async ({ purpose }) => (/^plan/.test(purpose) ? JSON.stringify({ commands: [] }) : null);
    assert.equal((await prepareGenerationAsync(chat, content, { settings: SETTINGS('mechanical'), llm: planner })).action, 'context');
    chat.push({ is_user: false, mes: 'Nine teeth and eleven scales lay among the reeds where the lizards fell; Sera and Dann were unhurt.', extra: {} });
    const id = chat.length - 1;
    assert.equal(processReplyAny(chat, id, content, {}).extract, true);
    let request = '';
    // the extractor tells the loot again: once with same_as, once by its name only
    const x = async ({ messages, purpose }) => {
        if (!purpose.startsWith('extract')) return null;
        request = messages.map((m) => m.content).join('\n');
        return ['{"type":"object","name":"F-Rank Gnasher Lizard Tooth","kind":"resource","qty":9,"same_as":"obj.loot.gnasher_lizard.tooth.f"}',
            '{"type":"object","name":"F-Rank Gnasher Lizard Scale","qty":11}'].join('\n');
    };
    await runExtraction(chat, id, content, x);
    const stacks = Object.values(foldChat(chat).state.objects).filter((o) => /Gnasher Lizard (?:Tooth|Scale)/.test(o.name));
    return { chat, id, request, stacks };
}

test('Kampfregie 2 (CS-08): what an untold fight end granted is named to the next told reply\'s extractor and its telling books nothing twice', async () => {
    const { chat, id, request, stacks } = await toldAfterLocalEnd();
    assert.match(request, /ENGINE GRANTED THIS TURN OR IN A FIGHT END SINCE THE LAST REPLY \(the engine created these; already in Alaric's pack or with the one it names, not lying in the scene\): 11× F-Rank Gnasher Lizard Scale \(obj\.loot\.gnasher_lizard\.scale\.f\); 9× F-Rank Gnasher Lizard Tooth \(obj\.loot\.gnasher_lizard\.tooth\.f\)/);
    assert.deepEqual(stacks.map((o) => [o.id, o.qty, o.holder?.entity]), [['obj.loot.gnasher_lizard.scale.f', 11, 'pc'], ['obj.loot.gnasher_lizard.tooth.f', 9, 'pc']], 'the engine\'s two stacks, no third or fourth');
    assert.deepEqual((rec(chat[id]).rejected || []).map((r) => r.reason ?? r.code ?? r.rule).filter(Boolean).length, 2);
    // .303: each fight end keeps its grants as booked (grantSnapshot); two ends that added to one stack add their units
    assert.deepEqual(rec(chat.findLast((m) => rec(m)?.combat_local?.grants)).combat_local.grants, [
        { id: 'obj.loot.gnasher_lizard.scale.f', name: 'F-Rank Gnasher Lizard Scale', qty: 11, kind: 'resource', use: null, holder: { entity: 'pc' } },
        { id: 'obj.loot.gnasher_lizard.tooth.f', name: 'F-Rank Gnasher Lizard Tooth', qty: 9, kind: 'resource', use: null, holder: { entity: 'pc' } }]);
    const g = (id, qty) => ({ id, name: id, qty, kind: 'resource', use: null });
    const untold = untoldGrants([{ local: { grants: [g('a', 1), g('b', 2)] } }, { local: {} }, { local: { grants: [g('b', 3), g('c', 1)] } }]);
    assert.deepEqual(untold.map((x) => [x.id, x.qty]), [['a', 1], ['b', 5], ['c', 1]]);
});

test('Kampfregie 2 (CS-08 control): without the recorded grants the same telling creates two duplicate stacks', async () => {
    const { request, stacks } = await toldAfterLocalEnd({ control: true });
    assert.doesNotMatch(request, /\(the engine created these;/, 'the extractor hears nothing of the loot');
    assert.equal(stacks.length, 4, stacks.map((o) => `${o.id} ×${o.qty}`).join(', '));
    assert.ok(stacks.filter((o) => o.holder?.loc).every((o) => /^obj\.t\d+\./.test(o.id)), 'the duplicates lie in the scene for a later TAKE');
});

// ------------------------------------------------------------------------------------------------ the world at the turn end
const fighter = (id, side, hp, max) => ({ id, side, label: id === 'pc' ? 'Alaric' : `Foe ${id}`, model: 'creature', fixed: { max_hp: max, type: 'normal' }, current: { hp } });
const enc = (list) => ({ combatants: Object.fromEntries(list.map((c) => [c.id, c])) });
const W = (list) => ({ meta: { runtime: 'v4' }, scene: { present: list.map((c) => c.id) }, entities: { x: { id: 'x', kind: 'creature', name: null, species: 'crypt ghoul' } }, encounter: list ? enc(list) : null });
const hud = { mode: 'hud_roleplay', text: 'a', label: 'b', generated: true };

test('Kampfregie 2: a fight the turn end opens or joins, or a word it has for the story, makes the round told in every mode', () => {
    const before = W([fighter('pc', 'pc', 90, 100), fighter('f', 'hostile', 30, 40)]);
    const after = W([fighter('pc', 'pc', 85, 100), fighter('f', 'hostile', 25, 40)]);
    const record = { events: [{ t: 'outcome.recorded', d: { outcome: { kind: 'combat', records: [{ round: 2, actor: 'pc', kind: 'attack' }] } } }] };
    for (const mode of ['hybrid', 'hybrid_strict', 'mechanical']) {
        const plain = combatCue({ before, after, record, input: hud, mode, end: { opened: null, corrections: [], rejected: [] } });
        assert.equal(plain.local, mode !== 'hybrid_strict' || plain.local, mode);
        const joined = combatCue({ before, after, record, input: hud, mode, end: { opened: { kind: 'joined', ids: ['x'] }, corrections: [], rejected: [] } });
        assert.equal(joined.local, false, mode);
        assert.equal(joined.reason, 'world', mode);
        assert.deepEqual(joined.beats.find((b) => b.beat === 'world'), { weight: 'always', id: 'world:joined', text: 'crypt ghoul joins the fight', beat: 'world' });
        const word = combatCue({ before, after, record, input: hud, mode, end: { opened: null, corrections: ['x is absent from the confirmed scene.'], rejected: [] } });
        assert.equal(word.reason, 'world', mode);
    }
    const started = combatBeats(null, after, { kind: 'combat', records: [] }, { end: { opened: { kind: 'started', ids: ['x', 'f'] } } }).find((b) => b.beat === 'world');
    assert.equal(started.text, 'a fight opens against crypt ghoul, Foe f');
});

// ------------------------------------------------------------------------------------------------ one source of special states
test('Kampfregie 2: the special states of a turn come from one list, which the runtime, the host and the Kampfregie read', () => {
    const before = W([fighter('pc', 'pc', 90, 100), fighter('f', 'hostile', 30, 40)]);
    const after = W([fighter('pc', 'pc', 85, 100), fighter('f', 'hostile', 25, 40)]);
    const events = [{ t: 'outcome.recorded', d: { outcome: { kind: 'combat', records: [{ round: 2, actor: 'pc', kind: 'attack' }] } } }];
    assert.equal(specialTurn({ events }), null);
    for (const k of SPECIAL_TURN) {
        const r = { events, [k.field]: k.field === 'party_calls' ? [{ to: 'x' }] : k.field === 'command' ? { panels: ['x'] } : 'x' };
        assert.deepEqual(specialTurn(r), { field: k.field, kind: k.kind });
        assert.equal(combatCue({ before, after, record: r, input: hud, mode: 'mechanical' }).reason, 'system', k.field);
    }
    assert.equal(specialTurn({ party_calls: [] }), null, 'an empty list is no special state');
    assert.equal(panelTurn({ command: { panels: [] } }), true);
    assert.equal(panelTurn({ command: { panels: [], llm: {} } }), false);
    assert.equal(toldReply({ system_answer: true }), false);
    assert.equal(toldReply({ narration: { empty: true } }), false);
    assert.equal(toldReply({ events: [] }), true);
    // host.js lastToldIndex reads it: past a System answer and an empty reply to the last told reply
    const chat = [{ is_user: false, mes: 'told', extra: { avereth: { v: 4, events: [] } } }, { is_user: true, mes: 'a', extra: {} },
        { is_user: false, mes: 'sys', extra: { avereth: { v: 4, events: [], system_answer: true } } }, { is_user: true, mes: 'b', extra: {} },
        { is_user: false, mes: '', extra: { avereth: { v: 4, events: [], narration: { empty: true } } } }, { is_user: true, mes: 'c', extra: {} }];
    assert.equal(lastToldIndex(chat, 5), 0);
});

// ------------------------------------------------------------------------------------------------ the cap with several ends
const fightEnd = (n, loot = 6) => [{ index: n, local: { world: n % 2 ? [`GUILD SEAL — Contract ${n}: READY`] : [] }, outcome: { kind: 'combat', board: { labels: { [`w${n}a`]: `Wolf ${n}A`, [`w${n}b`]: `Wolf ${n}B` }, hp: [{ id: 'pc', hp: 90 - n, max: 120 }, { id: `w${n}a`, hp: 0, max: 30, state: 'defeated' }, { id: `w${n}b`, hp: 0, max: 30, state: 'fled' }] },
    records: [1, 2, 3].map((r) => ({ round: r, actor: 'pc', kind: 'attack', skill_name: 'Arcane Wave', strikes: [{ target: `w${n}a`, final: 11 * r, ...(r === 3 ? { defeated: true } : {}) }, { target: `w${n}b`, final: 7 * r }] })),
    ended: { defeated: [`w${n}a`], escaped: [`w${n}b`], xp_awarded: 100 + n, pp: [{ skill: 'mage.arcane_wave', gained: 9, from: { prof: 1 }, to: { prof: 1 } }] }, levelups: n === 2 ? ['Level 3'] : [],
    loot: Array.from({ length: loot }, (_, i) => `Wolf Pelt of a long and curious name number ${i} ×${i + 1}`) } }];

test('Kampfregie 2: the untold block keeps its cap with several fight ends: earlier ends folded first, the last kept whole while there is room', () => {
    for (const n of [2, 3, 5, 8, 12]) {
        const rounds = Array.from({ length: n }, (_, i) => fightEnd(i + 1)).flat();
        const text = combatSinceBlock(rounds, { brief: true });
        assert.ok(estimateTokens(text) <= SINCE_CAP, `${n} fights: ${estimateTokens(text)} tokens`);
        assert.match(text, /^COMBAT SINCE THE LAST REPLY — \d+ turns of his \(\d+ fights\)/);
        assert.match(text, new RegExp(`XP`), n);
    }
    // two fights still fit whole; with three the earlier ends are folded into one line each, the last stays whole
    const two = combatSinceBlock([...fightEnd(1), ...fightEnd(2)]);
    assert.equal((two.match(/The fight ENDED in these rounds \(no reply has told its end\)/g) || []).length, 2, two);
    const three = combatSinceBlock([...fightEnd(1), ...fightEnd(2), ...fightEnd(3)]);
    assert.match(three, /- Fight 1:\n {2}- R1–3 in short: .*\n {2}- The fight ENDED \(untold\): Wolf 1A dead, Wolf 1B fled; Alaric 89\/120 HP; \+101 XP; 6 loot or reward lines, already in his pack \(no new find\); GUILD SEAL — Contract 1: READY\./);
    assert.match(three, /- Fight 2:\n {2}- R1–3 in short: .*\n {2}- The fight ENDED \(untold\): .*\+102 XP; LEVEL UP -> Level 3;/);
    assert.match(three, /- Fight 3:\n {2}- R1–3 in short: .*\n {2}- The fight ENDED in these rounds \(no reply has told its end\): Wolf 3A dead, Wolf 3B fled;.*\n {2}- LOOT .*\n {2}- BOOKED AT ITS END \(the engine's; already in effect\): GUILD SEAL — Contract 3: READY\./, 'the last fight keeps its full end');
    const eight = combatSinceBlock(Array.from({ length: 8 }, (_, i) => fightEnd(i + 1)).flat());
    assert.match(eight, /earlier fights?, each ended untold: \d+ foes? out, \+\d+ XP in all, \d+ loot or reward lines already in his pack \(no new find\)\./);
    // nothing fits: the block is cut, never over the cap
    const tiny = combatSinceBlock(fightEnd(1), { cap: 40 });
    assert.ok(estimateTokens(tiny) <= 40, tiny);
});

// ------------------------------------------------------------------------------------------------ fight time
test('Kampfregie 2: a fight\'s end books its time (ten seconds a round, whole minutes, at least one) in every mode; the told end\'s extractor hears it', async () => {
    assert.equal(ROUND_SECONDS, 10);
    assert.equal(combatClock({ records: [{ round: 1 }] }), null, 'no end, no time');
    assert.deepEqual(combatClock({ ended: {}, records: [{ round: 2 }] }), { t: 'time.advanced', d: { minutes: 1, why: 'combat', rounds: 2 } });
    assert.deepEqual(combatClock({ ended: {}, records: [{ round: 7 }, { round: 13 }] }).d, { minutes: 3, why: 'combat', rounds: 13 });
    // mechanical: the local end books it, the receipt shows it
    const chat = structuredClone(scenarios.s09_party.chat.slice(0, 31));
    const start = foldChat(chat).state.clock.minute;
    const panels = await partyFight(chat);
    assert.equal(foldChat(chat).state.clock.minute - start, 1);
    assert.match(panels.at(-1).panels[0], /\nFight time: 1 min \(2 rounds\)\n/);
    // the end told ("Runde erzählen" on the ending round): the round books its time all the same, and the extractor is told
    const told = structuredClone(scenarios.s09_party.chat.slice(0, 31));
    hudRound(told);
    settle(told, await prepareGenerationAsync(told, content, { settings: SETTINGS('mechanical'), llm: noModel }));
    const u = hudRound(told);
    told[u].extra.avereth_action_input.narrate = true;
    assert.equal((await prepareGenerationAsync(told, content, { settings: SETTINGS('mechanical'), llm: noModel })).action, 'context');
    assert.equal(foldChat(told).state.encounter, null, 'this round ended the fight');
    assert.ok(rec(told[u]).events.some((e) => e.t === 'time.advanced' && e.d.why === 'combat' && e.d.minutes === 1));
    told.push({ is_user: false, mes: 'The last lizard sank into the reeds.', extra: {} });
    assert.equal(processReplyAny(told, told.length - 1, content, {}).extract, true);
    let request = '';
    await runExtraction(told, told.length - 1, content, async ({ messages, purpose }) => { if (purpose.startsWith('extract')) request = messages.map((m) => m.content).join('\n'); return purpose.startsWith('extract') ? '{"type":"answer","step":"1"}' : null; });
    assert.match(request, /COMBAT — the engine resolved this round \(attacks, damage, movement\) and keeps the fight's time \(booked at its end: 1 min\): report no time for this turn; report only what else the reply established\./);
});

// ------------------------------------------------------------------------------------------------ receipt, marks, memory, length
test('Kampfregie 2: the local receipt is compact with the stage and complete in the classic view; the loot in one line', async () => {
    const chat = structuredClone(scenarios.s09_party.chat.slice(0, 31));
    const panels = (await partyFight(chat)).map((r) => r.panels[0]);
    assert.ok(panels.every((p) => p.split('\n').length <= 10), panels.join('\n---\n'));
    assert.ok(panels.every((p) => p.endsWith('See the turn summary for each action.')));
    assert.match(panels.at(-1), /\nCOMBAT END — .*\nLOOT: F-Rank Gnasher Lizard Scale ×11, F-Rank Gnasher Lizard Tooth ×9\n/);
    assert.match(panels.at(-1), /\nLEVEL UP → Level 2 \(\+5 free Stat Points\) · spend them with #assign/);
    const classic = structuredClone(scenarios.s09_party.chat.slice(0, 31));
    const full = (await partyFight(classic, 'mechanical', { combatStage: false })).map((r) => r.panels[0]);
    assert.match(full[0], /\nInitiative: .*\n— Round 1 —\n/, 'every step without the stage');
    assert.ok(full[0].split('\n').length > 20);
    assert.doesNotMatch(full[0], /Turn summary/);
});

// .303 (GPT correction to Fachplan 12 §5.4): no placeholder for later gear effects or a foe's tactic. The research's
// `marks` on a step (marksOf, the beat 'mark') is gone; such a field is no input of the director, the receipt or the block
test('Kampfregie 2: a step field beyond the engine\'s own (the research\'s marks) is no input: no beat, not shown, not passed on', () => {
    const before = W([fighter('pc', 'pc', 90, 100), fighter('f', 'hostile', 30, 40)]);
    const after = W([fighter('pc', 'pc', 88, 100), fighter('f', 'hostile', 28, 40)]);
    const marks = [{ id: 'tactic:f', text: 'Foe f looks for a way out', weight: 'always', source: { kind: 'tactic', ref: 'f' } }];
    const outcome = { kind: 'combat', board: { labels: { f: 'Foe f' } }, records: [{ round: 2, actor: 'pc', kind: 'attack', skill_name: 'Strike', strikes: [{ target: 'f', final: 2 }], marks }] };
    assert.ok(!BEATS.some((b) => b.id === 'mark'));
    assert.equal(combatCue({ before, after, record: { events: [{ t: 'outcome.recorded', d: { outcome } }] }, input: hud, mode: 'hybrid' }).local, true);
    const block = combatSinceBlock([{ outcome }]);
    assert.match(block, /- R2: Alaric Strike -> Foe f 2$/);
    assert.doesNotMatch(block, /way out/);
    const panel = localCombatPanel({ last: { outcome: { ...outcome, board: { round: 2, order: [], labels: { f: 'Foe f' }, hp: [{ id: 'pc', hp: 88, max: 100 }], pc: { mp: 10, max_mp: 20, sta: 5, max_sta: 10, arrows: 0 } } } }, entities: { pc: { id: 'pc', name: 'Alaric' } }, scene: { present: [] }, encounter: null }, content, { mode: 'hybrid' }, {});
    assert.match(panel, /\nR2: Alaric Strike -> Foe f 2\n/);
    assert.doesNotMatch(panel, /way out/);
});

test('Kampfregie 2: the fight memory names the foes as a reader does: by name, or by kind and number', async () => {
    const chat = structuredClone(scenarios.s09_party.chat.slice(0, 31));
    await partyFight(chat);
    const m = foldChat(chat).state.memories.findLast((x) => x.kind === 'combat');
    assert.equal(m.text, 'Fight at Crowan\'s Mill millpond and sluice, two miles east of Alderwatch: {pc} with Dann Weaver (survived), Sera (survived) (Arcane Wave) vs 4 gnasher lizards — killed.');
    assert.doesNotMatch(m.text, /mon\.|_c\d|the long-bodied/);
});

test('Kampfregie 2: a told fight moment of a Kampfregie mode carries the length guide; the narrated mode does not', async () => {
    assert.deepEqual(TOLD_WORDS, [80, 120]);
    assert.match(combatSinceBlock([], { brief: true }), /^LENGTH \(a told moment of the fight\): about 80–120 words is the guide, not a limit;/);
    assert.equal(combatSinceBlock([], {}), '');
    const run = async (mode) => {
        const chat = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
        hudRound(chat, 'mage.flame_lance');
        chat.at(-1).extra.avereth_action_input.narrate = true;
        return (await prepareGenerationAsync(chat, content, { settings: SETTINGS(mode), llm: noModel })).context.text;
    };
    assert.match(await run('hybrid'), /LENGTH \(a told moment of the fight\): about 80–120 words/);
    assert.doesNotMatch(await run('narrated'), /LENGTH \(a told moment/);
});
