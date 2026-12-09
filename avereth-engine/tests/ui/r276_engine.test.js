// .276 (review of .275, package C): engine rules at the edge. B1: a hidden trap Alaric avoided on the way is booked once
// when the confirmed arrival lies behind its room on the way he walked, whatever node of a leg it is (the review's lead
// probes on User20 M49/M50 as fixed tests). B2/C4/B8 follow below.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { rec, foldChat } from '../../src/host.js';
import { lineage } from '../../src/v4/domain.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';

const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
const S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', S1 = 'loc.old_crown_catacombs.l1_s1';
const GATE = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch';
const QUEST = 'quest.clear_old_crown_catacombs_level_1';
const upTo = (n) => structuredClone(FX.chat.slice(0, n + 1));
function scripted(queue) { return async ({ purpose }) => { const next = queue.shift(); assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`); return next.content; }; }
const evs = (chat, i, t) => (rec(chat[i])?.events || []).filter((e) => e.t === t);
const outcomeOf = (chat, i) => rec(chat[i]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;

// .278 B1 (1B, U2): the leg out of the catacombs (User20 M49) has its own road window since .278; its archived draw
// (4.96 at 11 %) opens it as a danger, a halt that stops the later steps. These cases are about the way out and its
// traps, so the road's window is kept closed for that turn (rules.pulse.force, tests only); the window itself:
// tests/v4/b278_travel.test.js
async function closedRoad(content, fn) {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = { open: false };
    try { return await fn(); } finally { content.rules.pulse.force = was; }
}
/** User20 M49 (the walk out of the catacombs to the hall, the trap feat.1 in part 2 avoided: d100 10 at 60 %) and M50 with an edited world report. */
// ADAPTED MOCK (Arch-P3/4): `lines` (optional) hands the edited old report over as JSON Lines of the current contract
// (§13.7.1, tools/extract_adapter.mjs toJsonLines) plus lines the adapter cannot derive from it; the original stays as written
async function walkOut(edit, { commands = null, lines = null } = {}) {
    const chat = upTo(50);
    delete chat[49].extra.avereth;
    if (commands) chat[49].mes = commands.map((c) => c.quote).join(', ');
    const answers = commands ? [{ purpose: 'plan', content: JSON.stringify({ commands }) }] : structuredClone(FX.answers['49']);
    await closedRoad(content, () => prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(answers) }));
    const ans = structuredClone(FX.answers['50']);
    const before = foldChat(chat.slice(0, 49)).state;
    const edited = edit(JSON.parse(ans[0].content), before);
    ans[0].content = lines ? lines(edited) : JSON.stringify(edited);
    delete chat[50].extra.avereth;
    assert.ok(processReplyAny(chat, 50, content, {}).extract);
    await runExtraction(chat, 50, content, scripted(ans));
    const s = foldChat(chat).state;
    return { chat, s, trap: s.features['feat.1'], checks: evs(chat, 50, 'check.recorded'), rejected: evs(chat, 50, 'delta.rejected').map((e) => [e.d.item?.type, e.d.rule]) };
}
const atHall = (x) => x;
const instead = (at) => (x) => { x.deltas.find((d) => d.type === 'arrive' && d.at === HALL).at = at; x.expected['2'] = { arrived: false }; delete x.expected['3']; return x; };
const only = (at) => (x) => { x.deltas = x.deltas.filter((d) => !(d.type === 'arrive' && d.at === S3) && d.type !== 'feature'); x.deltas.find((d) => d.type === 'arrive').at = at; x.expected = { 1: { arrived: true }, 2: { arrived: false } }; return x; };

test('B1: the avoided trap is booked once on a confirmed arrival behind its room off the legs\' nodes (town, its place, the road)', async () => {
    const booked = (r, name) => {
        assert.equal(r.trap.hidden, false, `${name}: the trap is found`);
        assert.equal(r.checks.filter((c) => c.d.feature === 'feat.1').length, 1, `${name}: exactly one check in the record`);
        assert.ok(r.checks.find((c) => c.d.feature === 'feat.1').d.success, `${name}: the avoided roll, unharmed`);
    };
    booked(await walkOut(atHall), 'hall (as before)');
    booked(await walkOut(instead(TOWN)), 'the town before the hall');
    booked(await walkOut(only(TOWN)), 'the town only');
    booked(await walkOut(instead(GATE)), 'the gate');
    booked(await walkOut(instead(S1)), 'part 1');
    // a place of the town and the road (the review's off-path variants)
    const placeOf = (s) => Object.values(s.places).find((p) => p.id !== HALL && p.id !== TOWN && lineage(s, p.id).includes(TOWN))?.id;
    const realmOf = (s) => lineage(s, TOWN).find((id) => s.places[id]?.kind === 'realm');
    const place = await walkOut((x, s) => instead(placeOf(s))(x));
    booked(place, `a place of the town (${place.s.scene.at})`);
    const road = await walkOut((x, s) => instead(realmOf(s))(x));
    booked(road, `the road (${road.s.scene.at})`);
});

test('B1: one arrival for several legs (to the gate, to the hall, turn-in): booked once, the contract paid as before', async () => {
    const commands = [{ seq: 1, type: 'go', to: GATE, quote: 'i turn back and exit the dungeon' }, { seq: 2, type: 'go', to: HALL, quote: 'I then make my way back to the guild hall' },
        { seq: 3, type: 'quest.turn_in', quest: QUEST, quote: 'turn the quest in' }];
    const r = await walkOut(() => ({ expected: { 1: { arrived: true }, 2: { arrived: true }, 3: { handled_by: 'npc.counter_woman' } },
        deltas: [{ seq: 1, type: 'time', during: 'travel', evidence: 'the road back to Alderwatch', minutes: 95 }, { seq: 2, type: 'arrive', at: HALL, evidence: 'pushed open the Guild hall door' }] }), { commands });
    const springs = outcomeOf(r.chat, 49).conditionals.filter((k) => k.kind === 'spring');
    assert.equal(springs.length, 1, 'one roll for the trap, by the first leg');
    assert.equal(r.s.scene.at, HALL);
    assert.equal(r.trap.hidden, false, 'the trap is found');
    assert.equal(r.checks.filter((c) => c.d.feature === 'feat.1').length, 1, 'exactly one check');
    assert.equal(r.s.quests[QUEST].status, 'completed', 'the turn-in as before');
});

test('B1 guards: short of the trap room nothing is booked; a way not taken books nothing; no second roll', async () => {
    // the reply ends in part 3, before the trap room (part 2) on the way out
    // Arch-P3/4 (§13.4.1, §13.7.1): old envelope (arrive S3 + arrived:false of the way to the hall) → ADAPTED MOCK: its JSON
    // Lines plus the halt of step 2 the new contract reports for "not reached" (the adapter emits no halt beside an arrive);
    // assertions unchanged (ledger: category A, the halt books him on the realm road past the trap room)
    const halted = (x) => [toJsonLines(x), JSON.stringify({ type: 'halt', step: 2, reason: 'the reply ends in part 3 of the catacombs' })].join('\n');
    const short = await walkOut((x) => { x.deltas = x.deltas.filter((d) => !(d.type === 'arrive' && d.at === HALL) && d.type !== 'feature'); x.expected['2'] = { arrived: false }; delete x.expected['3']; return x; }, { lines: halted });
    assert.equal(short.s.scene.at, S3);
    assert.equal(short.trap.hidden, true, 'still hidden');
    assert.equal(short.checks.filter((c) => c.d.feature === 'feat.1').length, 0, 'no check booked');
    // no arrival at all: nothing
    // Arch-P3/4 (§13.7.1): ADAPTED MOCK: the same report as JSON Lines (arrived:false without any arrive → halt lines)
    const none = await walkOut((x) => { x.deltas = x.deltas.filter((d) => d.type !== 'arrive' && d.type !== 'feature'); x.expected = { 1: { arrived: false }, 2: { arrived: false } }; return x; }, { lines: toJsonLines });
    assert.equal(none.trap.hidden, true);
    assert.equal(none.checks.length, 0);
    // the way the GO took (out through part 2) is the only one rolled: one conditional, once
    assert.equal(outcomeOf(short.chat, 49).conditionals.filter((k) => k.kind === 'spring').length, 1);
});

// ------------------------------------------------------------------------------------------------ B2, C4, B8
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const { presentModel, inventoryModel } = await import('../../src/ui/model/panes.js');
const { nativeAction, takeBlocked, adminBlocked } = await import('../../src/v4/native_actions.js');
const { systemPreview, FOES } = await import('../../src/ui/model/system_actions.js');
const { learnDurations, growthModel } = await import('../../src/ui/model/growth.js');
const { validateActionSelection } = await import('../../src/action_input.js');
const { carriedObjects } = await import('../../src/v4/trade.js');

/** A system command played as the composer sends it: no model may be called. */
async function system(chat, text) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const calls = [];
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); throw new Error('no model call expected'); } });
    return { calls, events: rec(chat.at(-1))?.events || [], panel: (rec(chat.at(-1))?.command?.panels || []).join(' ') };
}

test('B2: beside a person who is not with him, "Aufheben" is not offered and #take moves nothing (the weir basket, s01_stadt 98)', async () => {
    const chat = structuredClone(SC.s01_stadt.chat.slice(0, 99));
    const s = foldChat(chat).state;
    const basket = presentModel(s, content).ground.find((g) => /weir basket/.test(g.name));
    assert.ok(basket, 'the basket lies here');
    assert.deepEqual([basket.take, basket.why], [false, 'person'], 'no button, its reason');
    assert.equal(takeBlocked(s, s.objects[basket.id]), 'person', 'one shared check for pane and command');
    const r = await system(chat, `#take ${basket.id}`);
    assert.deepEqual(r.calls, []);
    assert.match(r.panel, /Someone is here/);
    assert.equal(JSON.stringify(foldChat(chat).state.objects[basket.id].holder), JSON.stringify(s.objects[basket.id].holder), 'nothing moved');
    assert.ok(!r.events.some((e) => e.t === 'object.moved'));
});

test('B2: still taken at once: a free thing in an empty room, a find beside his own companion, his own thing laid down beside a person', async () => {
    // the rusted sword in the empty catacomb room (User20)
    const u20 = foldChat(FX.chat.slice(0, 24)).state, sword = presentModel(u20, content).ground.find((g) => /rusted old sword/.test(g.name));
    assert.equal(sword?.take, true, 'the sword');
    // the warden's ledger beside Ossen, who follows him (s07_kampf 61)
    const led = foldChat(SC.s07_kampf.chat.slice(0, 61)).state, ledger = presentModel(led, content).ground.find((g) => /ledger/.test(g.name));
    assert.ok(led.party.members['npc.ossen'] && led.party.members['npc.ossen'].mode !== 'left');
    assert.equal(ledger?.take, true, 'the ledger beside his companion');
    // his own thing, laid down beside the weir worker: his to take back
    const chat = structuredClone(SC.s01_stadt.chat.slice(0, 99));
    const own = carriedObjects(foldChat(chat).state, content).find((o) => /^obj\.loot\./.test(o.id) && !o.for_quests?.length && o.holder?.entity === 'pc');
    const dropped = await system(chat, `#drop ${own.id}`);
    assert.ok(dropped.events.some((e) => e.t === 'object.moved'), 'dropped');
    const after = foldChat(chat).state, again = presentModel(after, content).ground.find((g) => g.id === own.id);
    assert.equal(after.objects[own.id].laid_by_pc, true);
    assert.equal(again?.take, true, 'his own thing beside a person is taken at once');
});

/** A calm state with a foe at hand (no fight begun): the Mossback Warrens, s01_stadt 35. */
const foesAtHand = () => structuredClone(SC.s01_stadt.chat.slice(0, 35));

test('C4: with a foe at hand nothing goes by the silent system path: equip, unequip, drop, a restorative or food', async () => {
    const chat = foesAtHand(), s = foldChat(chat).state;
    assert.ok(!s.encounter && !s.pending_combat?.length, 'no fight has begun');
    // the commands themselves (as the composer sends them): nothing is done, no model is asked
    const held = carriedObjects(s, content).find((o) => o.holder?.entity === 'pc');
    const slot = Object.keys(s.entities.pc.sheet.equipment || {}).find((k) => s.entities.pc.sheet.equipment[k]);
    for (const text of [`#drop ${held.id}`, `#equip ${held.id}`, ...(slot ? [`#unequip ${slot}`] : [])]) {
        const before = foldChat(chat).state, r = await system(chat, text);
        assert.deepEqual(r.calls, [], text);
        assert.equal(JSON.stringify(foldChat(chat).state.objects), JSON.stringify(before.objects), `${text}: nothing moved`);
        assert.equal(JSON.stringify(foldChat(chat).state.entities.pc.sheet.equipment), JSON.stringify(before.entities.pc.sheet.equipment), `${text}: nothing worn changed`);
        assert.match(r.panel, /Not with foes at hand/, text);
    }
    // the pane and the check before sending read the same rule
    assert.equal(adminBlocked(s), 'foes');
    const inv = inventoryModel(s, content);
    assert.equal(inv.foes, true);
    const items = inv.groups.flatMap((g) => g.items);
    assert.ok(items.every((i) => !i.equippable && !i.drop && i.useAs !== 'system'), JSON.stringify(items.map((i) => [i.name, i.equippable, i.drop, i.useAs])));
    assert.ok(inv.worn.every((w) => !w.unequip));
    for (const command of [{ type: 'drop', object: held.id }, { type: 'take', object: held.id }, { type: 'use', object: held.id, qty: 1 }])
        assert.deepEqual(systemPreview(s, content, command), { ok: false, reason: FOES }, command.type);
});

test('C4: without a foe the administration stays a quick system action; #rest keeps its own rules', async () => {
    const calm = foldChat(SC.s01_stadt.chat.slice(0, 99)).state;
    const inv = inventoryModel(calm, content), items = inv.groups.flatMap((g) => g.items);
    assert.notEqual(inv.foes, true);
    assert.ok(items.some((i) => i.drop) && items.some((i) => i.useAs === 'system' || i.equippable), 'the quick actions are offered');
    const chat = foesAtHand();
    const r = await system(chat, '#rest 30');
    assert.doesNotMatch(r.panel, /Not with foes at hand/, 'a rest is no administration of C4');
});

test('B8: "Bis zum Abend" is offered with its end and length only before 18:00; later only the fixed durations', () => {
    const s = foldChat(SC.s10_charakter.chat.slice(0, 83)).state, day = Math.floor(s.clock.minute / 1440) * 1440;
    const at = (hh, mm) => { const x = structuredClone(s); x.clock.minute = day + hh * 60 + mm; return x; };
    assert.deepEqual(learnDurations(at(13, 5), content).map((d) => d.label), ['1 Stunde', '2 Stunden', '4 Stunden', 'Bis zum Abend – 18:00, 4 h 55 min']);
    for (const [hh, mm] of [[18, 0], [18, 15], [19, 15], [21, 30], [23, 59]])
        assert.deepEqual(learnDurations(at(hh, mm), content).map((d) => d.value), ['60', '120', '240'], `${hh}:${mm}`);
    assert.equal(learnDurations(at(5, 0), content).at(-1).label, 'Bis zum Abend – 18:00, 13 h', 'before dawn: today\'s 18:00 lies ahead');
    assert.deepEqual(growthModel(at(18, 15), content).durations.map((d) => d.value), ['60', '120', '240'], 'the pane reads the same list');
});

test('B8: checked again when sent: a typed "until evening" from 18:00 on is refused; before, it books the minutes to 18:00', () => {
    const s = foldChat(SC.s10_charakter.chat.slice(0, 83)).state, day = Math.floor(s.clock.minute / 1440) * 1440;
    const at = (hh, mm) => { const x = structuredClone(s); x.clock.minute = day + hh * 60 + mm; return x; };
    const sel = { id: 'x', kind: 'train', learn: 'STR', until: 'evening' };
    for (const [hh, mm] of [[18, 0], [18, 45], [21, 30]]) assert.equal(validateActionSelection(sel, at(hh, mm), content).reason, 'Bis zum Abend geht nur vor 18:00 Uhr; eine Dauer wählen.', `${hh}:${mm}`);
    const ok = validateActionSelection(sel, at(13, 5), content);
    assert.equal(ok.ok, true);
    assert.equal(ok.mapped.commands[0].until, 'evening');
    // the fixed durations stay open in the evening; learning, day caps and PULSE are the handler's as before
    assert.equal(validateActionSelection({ id: 'x', kind: 'train', learn: 'STR', minutes: 60 }, at(21, 30), content).ok, true);
});
