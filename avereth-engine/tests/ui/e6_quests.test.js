// E6 (UI masterplan §6.6, action catalog §3.1 and §3.3): the Guild's board and contracts as typed turns, the rest until
// dawn or morning. Equality probes per type on archived game states (tests/ui/fixtures/scenarios.json.gz): the typed
// choice in "Text ist nur Rollenspiel" books the same events as the planned free text of the same command, without a
// planner call; counter-probes: not ready, the wrong place, a fight, a stale choice; the rest until morning books the
// minutes of the planner's `until`. No handler, no prompt and no planner line is new (§5.6).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { rec, foldChat } from '../../src/host.js';
import { validateActionSelection, actionPrefix, reconcileHudPlan, SELECTION_TYPES } from '../../src/action_input.js';
import { questsModel, boardHere } from '../../src/ui/model/panes.js';
import { questsHtml } from '../../src/ui/view/hub.js';
import { restPlaceLine } from '../../src/ui/model/rest.js';
import { engineMinutes } from '../../src/v4/commands.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const TOWN = SC.s01_stadt.chat;
const upTo = (n) => structuredClone(TOWN.slice(0, n));
const stateAt = (n) => foldChat(TOWN, n).state;
const activeContract = (s) => Object.values(s.quests).find((q) => q.kind === 'guild_contract' && q.status === 'active');

function scripted(queue, calls = []) {
    return async ({ purpose }) => {
        calls.push(purpose);
        const next = queue.shift();
        assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`);
        return next.content;
    };
}
/** A new player message with a typed selection, bound as the composer binds it. */
async function typed(chat, selection, { text = 'Action', mode = 'hud_roleplay', answers = [], calls = [] } = {}) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode, selection: { id: 'sel-1', ...selection }, text, label: text } } });
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers), calls) });
}
/** The same command as the planner would plan it from free text. */
async function planned(chat, command, quote) {
    chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    const calls = [];
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, ...command, quote }] }) }], calls) });
    return calls;
}
const IGNORE = ['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded', 'intent.set'];
const booked = (chat) => (rec(chat.at(-1))?.events || []).filter((e) => !IGNORE.includes(e.t)).map((e) => ({ ...e, d: { ...e.d, quote: undefined, input: undefined } }));
const lines = (chat) => (rec(chat.at(-1))?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;

test('E6 equality: a typed turn-in at the Guild hall books the planned turn-in: payout, XP, completion; no planner call', async () => {
    const base = upTo(67), s = foldChat(base).state, q = activeContract(s);
    assert.ok(q && SELECTION_TYPES['quest.turn_in'].check({ quest: q.id }, s, content).ok);
    const check = validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: q.id }, s, content);
    assert.ok(check.ok);
    assert.equal(check.preview.pay, q.payout_gold);
    assert.deepEqual(foldChat(base).state, s, 'the preview changes nothing');
    const a = structuredClone(base), b = structuredClone(base), calls = [];
    await typed(a, { kind: 'quest.turn_in', quest: q.id }, { text: `Turn in ${q.title}`, calls });
    assert.deepEqual(calls, [], 'no planner call in hud_roleplay');
    await planned(b, { type: 'quest.turn_in', quest: q.id }, 'I turn the contract in at the desk.');
    assert.deepEqual(booked(a), booked(b), 'the same booked events');
    const after = foldChat(a).state;
    assert.equal(after.quests[q.id].status, 'completed');
    assert.ok(booked(a).some((e) => e.t === 'coin.changed' && e.d.delta > 0), 'paid');
});

test('E6 counter-probes of the turn-in: not ready, not at a hall (with the way to one), a fight, a stale choice', async () => {
    const early = stateAt(15), q15 = activeContract(early);
    assert.match(validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: q15.id }, early, content).reason, /Not ready to turn in/);
    const road = stateAt(53), q53 = activeContract(road);
    assert.equal(validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: q53.id }, road, content).reason, 'Turn in quests at a guild hall.');
    const m = questsModel(road, content).find((x) => x.id === q53.id);
    assert.equal(m.turnIn.ok, false);
    assert.ok(m.hall && road.places[m.hall].tags.includes('guild_hall'), 'the way to a hall');
    const fight = stateAt(21);
    assert.equal(validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: activeContract(fight).id }, fight, content).reason, 'Unavailable during combat.');
    // a stale choice: refused without a turn or a call
    const chat = upTo(67), q = activeContract(foldChat(chat).state), calls = [];
    chat.push({ mes: 'Turn in', is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: 'stale', encounter: null, mode: 'hud_roleplay', selection: { id: 's', kind: 'quest.turn_in', quest: q.id }, text: 'Turn in', label: 'Turn in' } } });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
    assert.deepEqual(calls, []);
    assert.equal(rec(chat.at(-1)).events?.length || 0, 0);
    assert.match(rec(chat.at(-1)).action_error || '', /world has changed/);
    // the turn-in on the road: nothing paid (the handler refuses on sending too)
    const away = upTo(53);
    const before = foldChat(away).state.entities.pc.sheet.gold;
    away.push({ mes: 'Turn in', is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: actionPrefix(away), encounter: null, mode: 'hud_roleplay', selection: { id: 's', kind: 'quest.turn_in', quest: q53.id }, text: 'Turn in', label: 'Turn in' } } });
    await prepareGenerationAsync(away, content, { type: 'normal', llm: scripted([]) });
    assert.equal(foldChat(away).state.entities.pc.sheet.gold, before, 'no payout without the hall');
    assert.equal(foldChat(away).state.quests[q53.id].status, 'active');
});

test('E6 equality: giving up at the desk and on the road books the planned abandon; the pane asks again first', async () => {
    for (const n of [15, 17]) {
        const base = upTo(n), s = foldChat(base).state, q = activeContract(s);
        const check = validateActionSelection({ id: 'x', kind: 'quest.abandon', quest: q.id }, s, content);
        assert.ok(check.ok);
        assert.equal(check.preview.desk, n === 15);
        const a = structuredClone(base), b = structuredClone(base), calls = [];
        await typed(a, { kind: 'quest.abandon', quest: q.id }, { text: `Abandon ${q.title}`, calls });
        assert.deepEqual(calls, []);
        await planned(b, { type: 'quest.abandon', quest: q.id }, 'I give up the contract.');
        assert.deepEqual(booked(a), booked(b), `the same events (message ${n})`);
        assert.equal(foldChat(a).state.quests[q.id].status, 'abandoned');
    }
    // the pane: "Aufgeben…" first, the second step in the same row; nothing is sent by the first click
    const s = stateAt(17), list = questsModel(s, content), q = list.find((x) => x.abandon);
    assert.match(questsHtml(list), /data-av-abandon="/);
    assert.doesNotMatch(questsHtml(list), /data-av-abandon-yes/);
    const asked = questsHtml(list, { confirm: q.id });
    assert.match(asked, /Abandon without/);
    assert.match(asked, /data-av-abandon-yes="/);
    assert.match(asked, /data-av-abandon-no="/);
});

test('E6: the board is read in a Guild hall only; the typed read books what the planned read books', async () => {
    const hall = stateAt(67), road = stateAt(53);
    assert.equal(boardHere(hall), true);
    assert.equal(boardHere(road), false);
    assert.equal(validateActionSelection({ id: 'x', kind: 'board.read' }, road, content).reason, 'Visit a guild hall to see the board.');
    assert.equal(validateActionSelection({ id: 'x', kind: 'board.read', rank: 'Nobody' }, hall, content).reason, 'Unknown rank');
    assert.equal(validateActionSelection({ id: 'x', kind: 'board.read' }, stateAt(21), content).ok, false);
    // the board of this hall was read earlier today: no new board, no generator call, the same lines and events
    const a = upTo(67), b = upTo(67), calls = [];
    await typed(a, { kind: 'board.read' }, { text: 'Read guild board', calls });
    await planned(b, { type: 'board.read', rank: null }, 'I look over the contract board.');
    assert.deepEqual(calls, [], 'no planner and no generator call');
    assert.ok(booked(a).some((e) => e.t === 'board.shown'), 'the board is shown');
    assert.deepEqual(booked(a), booked(b));
    assert.deepEqual(lines(a).resolutions.map((r) => [r.type, r.status]), [['board.read', 'resolved']]);
    assert.deepEqual(lines(a).resolutions.map((r) => r.status), lines(b).resolutions.map((r) => r.status));
});

test('E6: the mixed mode binds the contract types by type and contract; a second one in the plan is refused', () => {
    const s = stateAt(67), q = activeContract(s);
    const input = { selection: { id: 'sel', kind: 'quest.turn_in', quest: q.id }, text: 'x' };
    const ok = reconcileHudPlan(input, [{ seq: 1, type: 'quest.turn_in', quest: q.id, quote: 'x' }], { id: 'sel', decision: 'use', seqs: [1] });
    assert.equal(ok.ok, true);
    const other = reconcileHudPlan(input, [{ seq: 1, type: 'quest.turn_in', quest: 'quest.other', quote: 'x' }], { id: 'sel', decision: 'use', seqs: [1] });
    assert.equal(other.ok, false);
    const twice = reconcileHudPlan(input, [{ seq: 1, type: 'quest.turn_in', quest: q.id, quote: 'x' }, { seq: 2, type: 'quest.turn_in', quest: q.id, quote: 'y' }], { id: 'sel', decision: 'use', seqs: [1] });
    assert.equal(twice.ok, false);
});

test('E6: #rest until morning books the minutes of the planner\'s `until` (06:00 dawn, 08:00 morning), with the same PULSE', async () => {
    const base = upTo(71), s = foldChat(base).state;
    // GD5: an overnight in the hall needs actual hospitality. The ungranted case is covered by gd5_stays.
    rec(base.findLast(m=>rec(m)?.events?.length)).events.push({t:'service.granted',
        d:{service:'lodging',at:s.scene.at,by:'guild',guest:true,holders:['pc']}});
    const minutes = engineMinutes(content, s, { until: 'morning' });
    assert.ok(minutes > 0 && minutes <= 1440);
    const a = structuredClone(base), b = structuredClone(base);
    a.push({ mes: '#rest until morning', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(a, content, { type: 'normal', llm: scripted([]) });
    await planned(b, { type: 'activity', kind: 'rest', minutes: null, until: 'morning' }, 'I rest until morning.');
    const ta = booked(a).filter((e) => e.t === 'time.advanced'), tb = booked(b).filter((e) => e.t === 'time.advanced');
    assert.equal(ta.length, 1);
    assert.equal(ta[0].d.minutes, minutes, 'to 08:00');
    assert.equal(foldChat(a).state.clock.minute % 1440, 480);
    assert.deepEqual(ta, tb, 'the same minutes (or the same PULSE interruption)');
    assert.ok(booked(a).some((e) => e.t === 'pulse.rolled') && booked(b).some((e) => e.t === 'pulse.rolled'), 'PULSE decides as for any rest');
    assert.deepEqual(booked(a).filter((e) => e.t === 'resource.changed'), booked(b).filter((e) => e.t === 'resource.changed'));
    // until dawn: to 06:00 (review of .275: the name promised both, only the morning was played)
    const d = structuredClone(base);
    d.push({ mes: '#rest until dawn', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(d, content, { type: 'normal', llm: scripted([]) });
    const td = booked(d).filter((e) => e.t === 'time.advanced');
    assert.deepEqual(td.map((e) => e.d.minutes), [engineMinutes(content, s, { until: 'dawn' })]);
    assert.equal(foldChat(d).state.clock.minute % 1440, 360);
    // an unknown end is refused before any turn
    const c = structuredClone(base);
    c.push({ mes: '#rest until never', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(c, content, { type: 'normal', llm: scripted([]) });
    assert.equal((rec(c.at(-1))?.events || []).filter((e) => e.t === 'time.advanced').length, 0);
});

test('E6: the rest pane names the kind of place only (the engine\'s pauseSafety), never a chance', () => {
    assert.match(restPlaceLine(stateAt(67), content), /Sheltered/);
    assert.match(restPlaceLine(stateAt(37), content), /Dungeon/);
    for (const n of [53, 67, 37, 85]) assert.doesNotMatch(restPlaceLine(stateAt(n), content), /%|\d/);
});
