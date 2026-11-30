// Reviewer probes (quest-pay-travel): turn-in, payments and travel interruptions end to end on d853050e.
// RED tests are findings (the assertion states the expected behaviour and fails on .275); GREEN tests document what was
// verified as correct. Run: node --test tests/ui/zz_quest_pay_travel.test.js   (private copy only)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { rec, foldChat, messageEvents } from '../../src/host.js';
import { actionPrefix } from '../../src/action_input.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { turnCardHtml } from '../../src/ui/view/turncard.js';
import { questsModel } from '../../src/ui/model/panes.js';

const content = await loadProductContent();
const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const S1 = 'loc.old_crown_catacombs.l1_s1', S2 = 'loc.old_crown_catacombs.l1_s2', S3 = 'loc.old_crown_catacombs.l1_s3';
const CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch', VERGE = 'loc.alderwatch.verge';
const QUEST = 'quest.clear_old_crown_catacombs_level_1', QUEST10 = 'quest.clear_the_old_crown_catacombs_level_1';
const NEVER = 1e9;
const scripted = (queue) => async ({ purpose }) => { const next = queue.shift(); assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`); return next.content; };
async function scores(set, fn) { const was = { ...content.rules.checks.difficulty_scores }; Object.assign(content.rules.checks.difficulty_scores, set); try { return await fn(); } finally { Object.assign(content.rules.checks.difficulty_scores, was); } }
async function pulse(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
async function say(chat, text, commands) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands }) }]) });
}
async function sys(chat, text) { chat.push({ mes: text, is_user: true, is_system: false, extra: {} }); return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) }); }
async function reply(chat, prose, extraction) {
    chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1;
    assert.ok(processReplyAny(chat, i, content, {}).extract);
    if (extraction) await runExtraction(chat, i, content, scripted([{ purpose: 'extract', content: JSON.stringify(extraction) }]));
}
const ex = (reached, stops = []) => ({ scene: 'here', expected: Object.fromEntries(Object.entries(reached).map(([k, v]) => [k, typeof v === 'object' ? v : { arrived: !!v }])),
    deltas: stops.map((at, i) => (typeof at === 'string' ? { seq: i + 1, type: 'arrive', at, with: null, forced_by: null } : { seq: i + 1, ...at })), memory: null });
const card = (chat, u, a = u + 1) => turnChanges(foldChat(chat, u).state, foldChat(chat, a + 1).state, rec(chat[u]), rec(chat[a]), content).items.map((i) => i.text);
const coin = (chat) => foldChat(chat).state.entities.pc.sheet.coin_cp;
const u20 = (n = 48) => structuredClone(U20.chat.slice(0, n + 1));
const TURN_IN = (seq, quest = QUEST) => ({ seq, type: 'quest.turn_in', quest, quote: 'turn the contract in' });
const GO_HALL = (seq = 1) => ({ seq, type: 'go', to: HALL, quote: 'I go to the guild hall' });

// ------------------------------------------------------------------------------------------------ findings (RED)
test('F1 RED: while the world reading runs, the card of a travel turn must not say the journey was interrupted', async () => {
    const chat = structuredClone(SC.s10_charakter.chat);
    await pulse({ open: false }, () => say(chat, 'I go to the guild hall.', [GO_HALL()]));
    const u = chat.length - 1;
    await reply(chat, 'He walks down the hill road and pushes the Guild hall door open.', null); // processReplyAny only: extraction pending
    assert.equal(rec(chat[u + 1]).extraction.status, 'pending');
    const pending = card(chat, u);
    await runExtraction(chat, u + 1, content, scripted([{ purpose: 'extract', content: JSON.stringify(ex({ 1: true }, [HALL])) }]));
    const applied = card(chat, u);
    assert.ok(applied.includes("Ort: Adventurers' Guild hall, Alderwatch"), 'he did arrive');
    assert.ok(pending.includes('Weltabgleich läuft'));
    assert.ok(!pending.some((t) => /^Reise unterbrochen/.test(t)), `pending card: ${pending.join(' | ')}`);
});

test('F2 RED: an arrival in a part of the destination (the engine marks the goal reached) is no interrupted journey on the card', async () => {
    const chat = structuredClone(SC.s10_charakter.chat);
    await pulse({ open: false }, () => say(chat, 'I walk to Alderwatch.', [{ seq: 1, type: 'go', to: TOWN, quote: 'I walk to Alderwatch' }]));
    const u = chat.length - 1;
    await reply(chat, 'He walks down the hill road and comes to the verge outside Alderwatch.', ex({ 1: true }, [VERGE]));
    const s = foldChat(chat).state;
    assert.equal(s.scene.at, VERGE);
    assert.equal(Object.values(s.intents).find((i) => i.place === TOWN)?.status, 'done', 'the engine: goal "reach Alderwatch" reached');
    assert.ok(!card(chat, u).some((t) => /^Reise unterbrochen: Alderwatch nicht erreicht/.test(t)), card(chat, u).join(' | '));
});

test('F2b RED: entering a Dungeon in one step from outside (the System panel says ENTERED) is no interrupted journey on the card', async () => {
    const chat = structuredClone(SC.s02_gildenbrett.chat);
    await pulse({ open: false }, () => say(chat, 'I enter the Old Crown Catacombs.', [{ seq: 1, type: 'go', to: CATA, quote: 'I enter the Old Crown Catacombs' }]));
    const u = chat.length - 1;
    const go = rec(chat[u]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.auth.gos[0];
    assert.equal(go.to, CATA);
    await reply(chat, 'He goes down the chapel stair into the first gallery.', ex({ 1: true }, [go.section.id]));
    assert.equal(foldChat(chat).state.scene.at, go.section.id);
    assert.match(String(chat[u + 1].extra.display_text), /ENTERED — Old Crown Catacombs, Level 1/);
    assert.ok(!card(chat, u).some((t) => /^Reise unterbrochen/.test(t)), card(chat, u).join(' | '));
});

test('F3 RED: a turn-in the desk refuses on arrival is told on the card (masterplan §6.5: "abgelehnte ... Abgabe ... im Klartext")', async () => {
    const chat = u20(16); // at the gate of the catacombs, the contract accepted and not cleared yet
    assert.equal(foldChat(chat).state.scene.at, CATA);
    await pulse({ open: false }, () => say(chat, 'I go to the guild hall and turn the contract in.', [GO_HALL(), TURN_IN(2)]));
    const u = chat.length - 1;
    await reply(chat, 'He walks back to the hall and lays the slip on the counter.', ex({ 1: true, 2: { handled_by: null } }, [HALL]));
    assert.equal(foldChat(chat).state.quests[QUEST].status, 'active');
    assert.ok((rec(chat[u + 1]).events || []).some((e) => e.t === 'cmd.completed' && e.d.ok === false), 'the desk refused');
    assert.match(String(chat[u + 1].extra.display_text), /TURN-IN REFUSED/, 'the System panel says so');
    assert.ok(card(chat, u).some((t) => /Auftrag nicht abgegeben|Abgabe abgelehnt/.test(t)), `card: ${card(chat, u).join(' | ')}`);
});

test('F4 RED: "I continue" (journey.continue) out of a Dungeon checks the hidden traps of the way as a GO does (GPR1, D9)', async () => {
    const world = () => {
        const chat = u20();
        const r30 = chat[30].extra.avereth; r30.events = r30.events.filter((e) => !(e.t === 'feature.set' && e.d.feature.id === 'feat.1'));
        const s = foldChat(chat).state;
        rec(chat[48]).events.push({ t: 'intent.set', d: { intent: { id: 'intent.9', goal: "reach Adventurers' Guild hall, Alderwatch", place: HALL, status: 'active', since: { turn: s.turn, minute: s.clock.minute }, updated: { turn: s.turn, minute: s.clock.minute }, quote: 'I go to the guild hall', why: 'he set off for it' } } },
            { t: 'feature.set', d: { feature: { id: 'feat.9', at: S1, name: 'loose flagstone', kind: 'hazard', hidden: true, status: 'active', trigger: 'enter', stat: 'AGI', difficulty: 'hard', harm: 'hp', on: null, since: { turn: 21, minute: 800 }, found: null, history: [], by: 'test' } } });
        return chat;
    };
    await scores({ hard: NEVER }, async () => {
        const viaGo = world(), viaContinue = world();
        await say(viaGo, 'I go on to the guild hall.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go on to the guild hall' }]);
        await say(viaContinue, 'I continue on my way.', [{ seq: 1, type: 'journey.continue', quote: 'I continue on my way' }]);
        const springs = (chat) => rec(chat.at(-1)).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.conditionals.filter((k) => k.kind === 'spring').map((k) => [k.feature, k.success]);
        assert.deepEqual(springs(viaGo), [['feat.9', false]], 'the GO rolls the trap of part 1 (it catches him)');
        assert.deepEqual(springs(viaContinue), springs(viaGo), 'journey.continue walks the same way: the same trap, the same roll');
    });
});

test('F5 RED (wording): after a confirmed arrival the card must not say "die Ankunft steht noch aus"', () => {
    // archived turn s01_stadt 109/110: "i nod and walk to the market district, looking for a shop ..." (he arrived)
    const chat = SC.s01_stadt.chat;
    const texts = card(chat, 109, 110);
    assert.ok(texts.includes('Ort: Ashbridge market district'));
    assert.ok(!texts.some((t) => /die Ankunft steht noch aus/.test(t)), texts.join(' | '));
});

// ------------------------------------------------------------------------------------------------ verified (GREEN)
test('GREEN: turn-in bound to the arrival: paid once at the hall; expired (unpaid, still ready) on any other outcome', async () => {
    for (const [name, extraction, paid] of [['hall', ex({ 1: true }, [HALL]), 90], ['gate only', ex({ 1: false }, [CATA]), 0], ['none', ex({ 1: false }, []), 0], ['the town, not the hall', ex({ 1: false }, [TOWN]), 0], ['another hall', ex({ 1: false }, ['loc.crownheart.guild_hall']), 0]]) {
        const chat = u20();
        await say(chat, 'I go to the guild hall and turn the contract in.', [GO_HALL(), TURN_IN(2)]);
        const u = chat.length - 1;
        assert.equal(coin(chat), 60, `${name}: nothing paid before the story`);
        await reply(chat, 'He walks.', extraction);
        const s = foldChat(chat).state;
        assert.equal(coin(chat) - 60, paid, name);
        assert.equal(s.quests[QUEST].status, paid ? 'completed' : 'active', name);
        if (!paid) {
            assert.ok(rec(chat[u + 1]).events.some((e) => e.t === 'cmd.expired' && e.d.seq === 2), `${name}: expired`);
            assert.ok(card(chat, u).includes('Auftrag nicht abgegeben (Bedingung nicht eingetreten)'), name);
            assert.equal(questsModel(s, content).find((q) => q.id === QUEST).ready, true, `${name}: still ready`);
        } else assert.deepEqual(s.objects['obj.slip.clear_old_crown_catacombs_level_1'].holder, { consumed: 'guild' }, 'the slip is filed');
    }
});

test('GREEN (GPR2): a trap that catches him stops every later step of the message; nothing is booked at the player turn', async () => {
    await scores({ moderate: NEVER }, async () => {
        const later = [TURN_IN(2), { seq: 2, type: 'drop', object: 'obj.t48.antler_handled_knife', qty: null, quote: 'drop the knife' }, { seq: 2, type: 'intent.set', goal: 'reach Crownheart', to: 'loc.crownheart', quote: 'I plan to go to Crownheart' },
            { seq: 2, type: 'go', to: VERGE, quote: 'walk on to the verge' }, { seq: 2, type: 'pay', to: { new: 'the clerk' }, amount_cp: 10, for: 'the debt', money: { quote: '10 copper', currency_quote: null }, recipient_quote: 'the clerk', quote: 'pay the clerk the 10 copper I owe her' }];
        for (const step of later) {
            const chat = u20();
            await say(chat, `I go to the guild hall and ${step.quote}.`, [GO_HALL(), step]);
            const o = rec(chat.at(-1)).events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
            assert.equal(o.resolutions[1].reason, 'walk stopped', step.type);
            assert.ok(!rec(chat.at(-1)).events.some((e) => ['coin.changed', 'object.moved', 'transaction.completed', 'quest.status', 'intent.set', 'decision.opened'].includes(e.t) && !(e.t === 'intent.set' && e.d.intent?.place === HALL)), `${step.type}: nothing of it booked`);
            await reply(chat, 'He walks; a plate clicks.', ex({ 1: true }, [HALL]));
            const s = foldChat(chat).state;
            assert.deepEqual([s.scene.at, coin(chat), s.quests[QUEST].status], [S2, 60, 'active'], step.type);
        }
    });
});

test('GREEN: swipe, regenerate and a failed then retried world reading pay the contract exactly once', async () => {
    const payouts = (chat) => chat.flatMap((m) => messageEvents(m).filter((e) => e.t === 'coin.changed' && /Guild payout/.test(e.d.why || ''))).length;
    const chat = u20();
    await say(chat, 'I go to the guild hall and turn the contract in.', [GO_HALL(), TURN_IN(2)]);
    // the reading fails (two invalid answers), nothing is booked
    chat.push({ mes: 'He walks back and the clerk pays him.', is_user: false, is_system: false, extra: {} });
    const a = chat.length - 1;
    processReplyAny(chat, a, content, {});
    await runExtraction(chat, a, content, scripted([{ purpose: 'extract', content: 'not json' }, { purpose: 'extract_repair', content: '{"oops":' }]));
    assert.equal(rec(chat[a]).extraction.status, 'failed');
    assert.deepEqual([coin(chat), payouts(chat)], [60, 0]);
    // the host's retry (index.js resumeActionCompletion): back to pending, read again
    const r = rec(chat[a]);
    chat[a].extra.avereth = { ...r, events: [], continuation: undefined, extraction: { ...r.extraction, status: 'pending' } };
    await runExtraction(chat, a, content, scripted([{ purpose: 'extract', content: JSON.stringify(ex({ 1: true }, [HALL])) }]));
    assert.deepEqual([coin(chat), payouts(chat)], [150, 1]);
    // a swipe: a new text of the same reply, read again
    chat[a].swipes = [chat[a].mes]; chat[a].swipe_info = [{ extra: structuredClone(chat[a].extra) }, { extra: {} }]; chat[a].swipe_id = 1;
    const calls = [];
    await prepareGenerationAsync(chat, content, { type: 'swipe', llm: async ({ purpose }) => { calls.push(purpose); return '{}'; } });
    assert.deepEqual(calls, [], 'no planner call, the player turn (and its dice) is reused');
    chat[a].mes = 'He walks back; the clerk counts the coins out slowly.'; delete chat[a].extra.avereth;
    processReplyAny(chat, a, content, {});
    await runExtraction(chat, a, content, scripted([{ purpose: 'extract', content: JSON.stringify(ex({ 1: true }, [HALL])) }]));
    assert.deepEqual([coin(chat), payouts(chat)], [150, 1], 'still once');
});

test('GREEN: the pane closes "Abgeben" outside a hall with its reason and names the hall; the typed turn-in is refused without a turn', async () => {
    const chat = u20();
    const s = foldChat(chat).state;
    const m = questsModel(s, content).find((q) => q.id === QUEST);
    assert.deepEqual([m.ready, m.turnIn, m.hall], [true, { ok: false, reason: 'Abgeben nur in einer Gildenhalle.' }, HALL]);
    chat.push({ mes: 'Abgeben', is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 's', kind: 'quest.turn_in', quest: QUEST }, text: 'Abgeben', label: 'Abgeben' } } });
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) });
    assert.equal(r.action, 'not_executed');
    assert.equal(coin(chat), 60);
});
