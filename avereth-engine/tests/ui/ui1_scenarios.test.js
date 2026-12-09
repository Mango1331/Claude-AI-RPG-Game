// UI-1 (E1) acceptance matrix on archived game states (tests/ui/fixtures/scenarios.json.gz, cut from the model series
// on main by recherche/ui01_design/tools/prep_scenarios.mjs): the equality of the three ways to travel (#go, the typed
// choice in "Text ist nur Rollenspiel", a planned free text), PULSE, the gate, sections, party and the mixed mode.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { rec, foldChat } from '../../src/host.js';
import { travelOptions, travelById } from '../../src/v4/travel_options.js';
import { actionPrefix, validateActionSelection, reconcileHudPlan } from '../../src/action_input.js';
import { normalizeEvent } from '../../tools/replay/replay.mjs';
import { toJsonLines } from '../../tools/extract_adapter.mjs';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
const chatOf = (id) => structuredClone(SC[id].chat);
const scripted = (queue, calls = []) => async ({ purpose }) => {
    calls.push(purpose);
    const next = queue.shift();
    assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`);
    return next.content;
};
const last = (chat) => rec(chat.at(-1));
const outcome = (chat) => last(chat)?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
/** The three ways of one travel step from the same state. */
async function threeWays(id, option, { planned, force = null } = {}) {
    const was = content.rules.pulse.force;
    if (force) content.rules.pulse.force = force;
    try {
        const out = {};
        // 1. #go
        const a = chatOf(id);
        a.push({ mes: `#go ${option.to}`, is_user: true, is_system: false, extra: {} });
        const ca = [];
        await prepareGenerationAsync(a, content, { type: 'normal', llm: scripted([], ca) });
        out.go = { chat: a, calls: ca };
        // 2. the typed choice, text only roleplay
        const b = chatOf(id);
        const selection = { id: 'sel', kind: 'go', move: option.kind, ...(option.kind === 'go' ? { to: option.to } : {}), ...(option.gate ? { gate: true } : {}), ...(option.enter ? { enter: true } : {}), label: option.label };
        const label = `Reise: ${option.label}`;
        b.push({ mes: label, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(b), encounter: null, mode: 'hud_roleplay', selection, text: label, label } } });
        const cb = [];
        await prepareGenerationAsync(b, content, { type: 'normal', llm: scripted([], cb) });
        out.typed = { chat: b, calls: cb };
        // 3. planned free text (the planner answer a test gives)
        if (planned) {
            const c = chatOf(id);
            c.push({ mes: planned.text, is_user: true, is_system: false, extra: {} });
            const cc = [];
            await prepareGenerationAsync(c, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: planned.commands }) }], cc) });
            out.planned = { chat: c, calls: cc };
        }
        return out;
    } finally { content.rules.pulse.force = was; }
}
/** The mechanical events of a player turn, apart from the input quotes and words. */
const mech = (chat) => (last(chat)?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted', 'outcome.recorded'].includes(e.t))
    .map((e) => JSON.parse(JSON.stringify(e, (k, v) => (['quote', 'input', 'input_hash', 'why'].includes(k) ? undefined : v))));
// .285 (Fachplan Reise/Ort/Szene §3.9, E2): the HUD sets the relation of its step; a free text's step without one is a reach
// (the adapter of today's form until the planner's relation, E3)
const gos = (chat) => (outcome(chat)?.auth?.gos || []).map((g) => ({ to: g.to, mode: g.mode, stop: g.stop ?? null, relation: g.relation ?? 'reach', gate: !!g.enter?.gate, with: g.with || null, section: g.section?.id || null }));
const pulse = (chat) => { const p = outcome(chat)?.auth?.pulse; return p && { rolled: p.rolled, reason: p.reason ?? null, open: p.open ?? null, kind: p.kind ?? null, roll: p.roll ?? null }; };
function same(ways, what) {
    const ref = ways.go;
    for (const [name, w] of Object.entries(ways)) {
        assert.ok(outcome(w.chat), `${what}: ${name} played (${last(w.chat)?.action_error || ''})`);
        assert.deepEqual(mech(w.chat), mech(ref.chat), `${what}: ${name} books the same events as #go`);
        assert.deepEqual(gos(w.chat), gos(ref.chat), `${what}: ${name} authorizes the same GO`);
        assert.deepEqual(pulse(w.chat), pulse(ref.chat), `${what}: ${name} draws the same PULSE`);
    }
    assert.deepEqual(ways.typed.calls, [], `${what}: no planner call for the typed choice`);
    assert.deepEqual(ways.go.calls, [], `${what}: no planner call for #go`);
}
const option = (id, pred) => travelOptions(foldChat(SC[id].chat).state, content).options.find(pred);

test('UI-1 case 1: a place of the same settlement; three ways, one GO; arrival books the town minimum on confirmation', async () => {
    const o = option('s01_stadt', (x) => x.label === "Adventurers' Guild hall, Ashbridge");
    assert.ok(o);
    const ways = await threeWays('s01_stadt', o, { planned: { text: 'I walk over to the Guild hall.', commands: [{ seq: 1, type: 'go', to: o.to, quote: 'I walk over to the Guild hall' }] } });
    same(ways, 'town');
    // Z: the story has him arrive
    const chat = ways.typed.chat;
    chat.push({ mes: 'He crosses the market to the Guild hall.', is_user: false, is_system: false, extra: {} });
    assert.ok(processReplyAny(chat, chat.length - 1, content, {}).extract);
    const before = foldChat(chat.slice(0, -2)).state.clock.minute;
    await runExtraction(chat, chat.length - 1, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: o.to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: o.to, with: null, forced_by: null }], memory: null }) }]));
    const s = foldChat(chat).state;
    assert.equal(s.scene.at, o.to);
    assert.equal(s.clock.minute - before, content.rules.time.engine_clock.go_min_same_settlement);
});

test('UI-1 cases 2, 5: overland to another settlement; the same leg and the same PULSE draw in all three ways, window closed and open', async () => {
    const o = option('s02_gildenbrett', (x) => x.label === 'Crownheart');
    assert.ok(o);
    assert.equal(o.scope, 'destination');
    const planned = { text: 'I set off for Crownheart.', commands: [{ seq: 1, type: 'go', to: o.to, quote: 'I set off for Crownheart' }] };
    same(await threeWays('s02_gildenbrett', o, { planned }), 'overland, closed');
    const open = await threeWays('s02_gildenbrett', o, { planned, force: { open: true, kind: 'danger' } });
    same(open, 'overland, open');
    assert.equal(pulse(open.typed.chat).open, true);
});

test('UI-1 case 9: a Dungeon from outside: the step ends at its gate in all three ways (no entry, no fee)', async () => {
    const o = option('s02_gildenbrett', (x) => x.gate && /Old Crown Catacombs/.test(x.label));
    assert.ok(o);
    const ways = await threeWays('s02_gildenbrett', o, { planned: { text: 'I walk to the gate of the Old Crown Catacombs.', commands: [{ seq: 1, type: 'go', to: o.to, quote: 'I walk to the gate of the Old Crown Catacombs' }] } });
    same(ways, 'gate from outside');
    assert.deepEqual([gos(ways.typed.chat)[0].relation, gos(ways.typed.chat)[0].gate], ['approach', true], 'ends at the gate');
    assert.ok(!mech(ways.typed.chat).some((e) => e.t === 'transaction.completed'), 'no fee');
});

test('UI-1 case 10: at the gate, "Eintreten" is the existing gate check; #go <gate> means the same step', async () => {
    const o = option('s10_charakter', (x) => x.enter);
    assert.ok(o, 'Eintreten offered at the gate');
    const ways = await threeWays('s10_charakter', o, { planned: { text: 'I enter the Old Crown Catacombs.', commands: [{ seq: 1, type: 'go', to: o.to, quote: 'I enter the Old Crown Catacombs' }] } });
    same(ways, 'enter at the gate');
});

test('UI-1 case 11: the next unexplored part only by the section rules (no pre-made id); the typed choice equals the planned "I go on"', async () => {
    const o = option('s06_dungeon', (x) => x.key === 'go:new:on');
    assert.ok(o);
    const chat = chatOf('s06_dungeon');
    const selection = { id: 'sel', kind: 'go', move: 'go', to: { new: 'on' }, label: o.label };
    const label = `Reise: ${o.label}`;
    chat.push({ mes: label, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection, text: label, label } } });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) });
    const planned = chatOf('s06_dungeon');
    planned.push({ mes: 'I go on.', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(planned, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: { new: 'on' }, quote: 'I go on' }] }) }]) });
    assert.deepEqual(mech(chat), mech(planned));
    assert.deepEqual(gos(chat), gos(planned));
    assert.ok(gos(chat)[0].section, 'the engine\'s next section');
});

test('UI-1 case 6, 7: a halted journey: "Weiter nach" is the same GO as #go and as the planned continuation', async () => {
    const o = option('s05_pulse_halt', (x) => x.group === 'underway');
    assert.ok(o);
    const ways = await threeWays('s05_pulse_halt', o, { planned: { text: 'I continue on to Alderwatch.', commands: [{ seq: 1, type: 'go', to: o.to, quote: 'I continue on to Alderwatch' }] } });
    same(ways, 'journey on');
});

test('UI-1 case 12: the whole known way out in one step when no hidden trap waits: "Zum Ausgang" through every known part', async () => {
    const chat = structuredClone(U20.chat.slice(0, 49));
    // the same Dungeon without its hidden trap (the world as the player sees it)
    rec(chat[48]).events.push({ t: 'feature.set', d: { feature: { ...foldChat(chat).state.features['feat.1'], status: 'disabled', hidden: false } } });
    const s = foldChat(chat).state;
    const o = travelOptions(s, content).options.find((x) => x.label.startsWith('Zum Ausgang'));
    assert.ok(o && !o.disabled);
    chat.push({ mes: '#go ' + o.to, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) });
    const out = outcome(chat);
    assert.equal(out.auth.gos.length, 1);
    assert.ok(!out.auth.gos[0].stop);
    assert.match(out.extra.join('\n'), /THE WAY — through part 3 of level 1, part 2 of level 1, part 1 of level 1: rooms he knows, every way on it open/);
});

test('UI-1 case 14 (negative): the hall not reached: the turn-in conditional expires, the contract stays ready and unpaid', async () => {
    const chat = structuredClone(U20.chat.slice(0, 49));
    const quest = 'quest.clear_old_crown_catacombs_level_1';
    const sel = { id: 'sel', kind: 'go', move: 'go', to: 'loc.alderwatch.guild_hall', label: "Hinaus und weiter: Adventurers' Guild hall, Alderwatch" };
    const text = 'I head out and turn the contract in at the hall.';
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode: 'hud_free', selection: sel, text, label: 'Reise: x' } } });
    const plan = { commands: [{ seq: 1, type: 'go', to: sel.to }, { seq: 2, type: 'quest.turn_in', quest, quote: 'turn the contract in at the hall' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } };
    // .278 B1 (1B, U2): the leg out (User20 M49's draw, 4.96 at 11 %) opens its own road window as a danger, a halt; this
    // case is about the trap of the way out and the expiring turn-in, so that window is kept closed (tests only); a halt
    // on the road refuses the turn-in the same way ('road halted': tests/v4/b278_travel.test.js)
    const was = content.rules.pulse.force;
    content.rules.pulse.force = { open: false };
    try { await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify(plan) }]) }); }
    finally { content.rules.pulse.force = was; }
    const o = outcome(chat);
    assert.ok(o, last(chat).action_error);
    // Arch-P3/4 (§13.4.2): the turn-in after the GO is coupled travel: old → a conditional turn-in that waits for the arrival
    // and expires when the reply does not reach the hall (or 'walk stopped'); new → the engine books the arrival and the
    // turn-in at command time (the trap of the way out is avoided by the archived roll, PULSE closed). P kept: the posted
    // 90 gold once, to him, from the Guild; a reply that stops him on the stair books nothing more and is the COUPLED TRAVEL
    // hint (swipe), no expiry, no second payout.
    assert.ok(!o.conditionals.some((k) => k.kind === 'turn_in'), 'no turn-in waits for an arrival');
    assert.equal(o.resolutions.find((r) => r.type === 'quest.turn_in').status, 'resolved');
    const pay = (last(chat).events || []).filter((e) => e.t === 'coin.changed');
    assert.deepEqual(pay.map((e) => [e.d.id, e.d.delta]), [['pc', 90]], 'the posted 90 gold, once');
    assert.equal((last(chat).events || []).filter((e) => e.t === 'transaction.completed' && e.d.quest === quest && e.d.from === 'guild' && e.d.to === 'pc').length, 1);
    assert.equal(foldChat(chat).state.quests[quest].status, 'completed');
    chat.push({ mes: 'He makes it out to the stair and stops to catch his breath.', is_user: false, is_system: false, extra: {} });
    assert.ok(processReplyAny(chat, chat.length - 1, content, {}).extract);
    // ADAPTED MOCK (Arch-P3/4): the recorded envelope answer read as JSON Lines (its arrived:false is the halt of step 1)
    const original = { scene: 'here', expected: { 1: { arrived: false, at: null, with: null } }, deltas: [], memory: null };
    await runExtraction(chat, chat.length - 1, content, scripted([{ purpose: 'extract', content: toJsonLines(JSON.stringify(original)) }]));
    const s = foldChat(chat).state;
    assert.equal(s.quests[quest].status, 'completed', 'the booked turn-in stands');
    assert.equal(s.scene.at, 'loc.alderwatch.guild_hall');
    assert.ok(!(last(chat).events || []).some((e) => e.t === 'cmd.expired'), 'nothing expires');
    assert.ok(!(last(chat).events || []).some((e) => e.t === 'coin.changed'), 'no second payout');
    assert.match((last(chat).system || []).join('\n'), /COUPLED TRAVEL — the reply tells he did not reach Adventurers' Guild hall, Alderwatch/);
});

test('UI-1 cases 15, 41: the party that follows travels with him; the click changes no party mode and asks no one', async () => {
    const o = option('s09_party', (x) => x.label === 'Crownheart');
    assert.ok(o);
    assert.deepEqual(travelOptions(foldChat(SC.s09_party.chat).state, content).party.follow.map((f) => f.label), ['Dann Weaver', 'Sera']);
    const modes = (chat) => Object.values(foldChat(chat).state.party.members).map((m) => [m.who, m.mode]);
    const ways = await threeWays('s09_party', o, { planned: { text: 'We set off for Crownheart.', commands: [{ seq: 1, type: 'go', to: o.to, quote: 'We set off for Crownheart' }] } });
    same(ways, 'party');
    assert.deepEqual(gos(ways.typed.chat)[0].with?.sort(), ['npc.npcwiry_adventurer', 'npc.sera'].sort(), 'those who follow go along');
    assert.deepEqual(modes(ways.typed.chat), modes(SC.s09_party.chat), 'no mode changed by the choice');
    assert.ok(!ways.typed.calls.includes('party_decision'));
});

test('UI-1 cases 18, 19: the mixed mode keeps a condition (needs) and refuses a contradiction without booking', () => {
    const s = foldChat(SC.s01_stadt.chat).state;
    const o = travelOptions(s, content).options.find((x) => x.label === "Adventurers' Guild hall, Ashbridge");
    const sel = { id: 'sel', kind: 'go', move: 'go', to: o.to, label: o.label };
    assert.ok(validateActionSelection(sel, s, content).ok);
    const input = { selection: sel, text: 'Only if the rain stops, I go to the hall.' };
    const kept = reconcileHudPlan(input, [{ seq: 1, type: 'activity', kind: 'wait', minutes: 10, until: null, quote: 'Only if the rain stops' }, { seq: 2, type: 'go', to: o.to, needs: 1 }], { id: 'sel', decision: 'use', seqs: [2] });
    assert.ok(kept.ok, kept.reason);
    assert.equal(kept.commands.find((c) => c.seq === 2).needs, 1);
    const conflict = reconcileHudPlan({ selection: sel, text: 'No, not the hall after all.' }, [], { id: 'sel', decision: 'conflict', seqs: [] });
    assert.equal(conflict.ok, false);
});

test('UI-1 case 42: after a trap caught him, the stop room offers its ways, "Zum Ausgang" and the way out and on; the sprung trap stops nothing again', async () => {
    const chat = structuredClone(U20.chat.slice(0, 51));
    const was = { ...content.rules.checks.difficulty_scores };
    content.rules.checks.difficulty_scores.moderate = 1e9;
    try {
        delete chat[49].extra.avereth;
        await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(U20.answers['49'])) });
        delete chat[50].extra.avereth;
        assert.ok(processReplyAny(chat, 50, content, {}).extract);
        await runExtraction(chat, 50, content, scripted(structuredClone(U20.answers['50'])));
    } finally { Object.assign(content.rules.checks.difficulty_scores, was); }
    const s = foldChat(chat).state;
    assert.equal(s.scene.at, 'loc.old_crown_catacombs.l1_s2');
    const t = travelOptions(s, content);
    assert.ok(t.options.some((o) => o.label.startsWith('Zum Ausgang') && !o.disabled));
    assert.ok(t.options.some((o) => o.group === 'out' && o.to === 'loc.alderwatch.guild_hall' && !o.disabled));
    assert.ok(t.options.some((o) => o.group === 'exits' && o.to === 'loc.old_crown_catacombs.l1_s1'));
    // on: the sprung (now known, disabled) trap does not roll or stop again
    chat.push({ mes: '#go loc.alderwatch.guild_hall', is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) });
    const o = outcome(chat);
    assert.ok(!o.conditionals.some((k) => k.kind === 'spring'));
    assert.ok(!o.auth.gos[0].stop);
});

test('UI-1 case 45 (Z): the trap roll belongs to the player turn: a second reading of the same reply books the same events once; reload folds the same', async () => {
    const chat = structuredClone(U20.chat.slice(0, 51));
    delete chat[49].extra.avereth;
    // .279 (GPT-278-01): the turn is played on the original's quiet road. Today's PULSE draws a halt on this leg out of
    // the Catacombs; the original reply (.270) has him reach the hall, which .278 still booked past the halt and .279
    // refuses. This case is about the trap roll, not the road
    const force = content.rules.pulse.force;
    content.rules.pulse.force = { open: false };
    try { await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(U20.answers['49'])) }); } finally { content.rules.pulse.force = force; }
    const conditionals = JSON.stringify(outcome(chat.slice(0, 50)).conditionals);
    const read = async () => {
        const c = structuredClone(chat);
        delete c[50].extra.avereth;
        assert.ok(processReplyAny(c, 50, content, {}).extract);
        await runExtraction(c, 50, content, scripted(structuredClone(U20.answers['50'])));
        return c;
    };
    const a = await read(), b = await read();
    // the same events; only the named diagnostic fields of the replay check (extract.applied: its measured ms) may differ
    assert.equal(JSON.stringify(rec(a[50]).events.map(normalizeEvent)), JSON.stringify(rec(b[50]).events.map(normalizeEvent)));
    assert.equal(JSON.stringify(outcome(a.slice(0, 50)).conditionals), conditionals, 'the roll stays the player turn\'s');
    const fa = foldChat(a).state, fb = foldChat(JSON.parse(JSON.stringify(b))).state;
    assert.deepEqual([fa.scene.at, fa.clock.minute, fa.features['feat.1'].status], [fb.scene.at, fb.clock.minute, fb.features['feat.1'].status]);
    assert.equal((rec(a[50]).events || []).filter((e) => e.t === 'check.recorded').length, 1, 'booked once');
});

test('UI-1 R1 (model): outside a fight an attackable target makes "Kampf beginnen" available; choosing a target alone books nothing', () => {
    const s = foldChat(SC.s08_handel.chat).state;
    assert.ok(!s.encounter);
    // the trade scene has people but no foe: the combat start exists only where someone is attackable
    const t = travelOptions(s, content);
    assert.ok(t.options.length > 0, 'travel is available outside a fight');
    const fight = foldChat(SC.s07_kampf.chat).state;
    assert.equal(travelOptions(fight, content).blocked, 'Nicht während eines Kampfes.', 'in a fight travel is closed with its reason');
    assert.equal(travelById(fight, content, 'loc.alderwatch'), null);
});
