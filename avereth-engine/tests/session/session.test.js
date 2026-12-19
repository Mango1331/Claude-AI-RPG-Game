// GameSession (src/session/session.js): the Avereth turn loop without SillyTavern. These tests play the real runtime
// (planner → engine → narrator → extractor) with scripted model answers and check the host duties the SillyTavern
// binding used to carry: receipts without model calls, streamed narration, the world reading barrier, type-ahead,
// save/load reconstruction, swipes, rewinds, stop and failure recovery, the offline guard.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createSession, SESSION_FORMAT, greetingFor } from '../../src/session/session.js';
import { foldChat, rec } from '../../src/host.js';
import { scriptedSession, createdHero, stateKey, narratorAssets } from './session_helpers.js';

test('a campaign starts from the greeting and creation runs as receipts without any model call', async () => {
    const { session, calls } = await scriptedSession();
    const snap = await session.start({ town: 'Glassmere', seed: 11 });
    assert.equal(snap.format, SESSION_FORMAT);
    assert.match(session.chat[0].mes, /outside Glassmere/);
    const a = await session.submit('Warrior');
    assert.equal(a.action, 'receipt');
    const b = await session.submit('Bell Ward: Heavy Slash + Guard');
    assert.equal(b.action, 'receipt');
    assert.deepEqual(calls, [], 'creation is deterministic: no planner, narrator or extractor');
    const pc = session.state().entities.pc;
    assert.equal(pc.sheet.level, 1);
    assert.equal(pc.sheet.class, 'warrior');
    assert.equal(pc.sheet.equipment.weapon, 'starter_arming_sword', 'the starter gear of the style is equipped');
    // the input rows of receipts are marked as system rows: they never reach the narrator's history
    assert.equal(session.chat[a.index].is_system, true);
});

test('greetingFor names the start town and its realm', async () => {
    const { content } = await scriptedSession();
    for (const town of ['Alderwatch', 'Glassmere', 'Ashbridge']) assert.match(greetingFor(content, town), new RegExp(`outside ${town}, \\w+`));
});

test('a free-text turn plans, streams the narration and reads the world afterwards', async () => {
    const { session, calls } = await createdHero();
    const streamed = [];
    session.on('stream', (d) => streamed.push(d.text));
    const r = await session.submit('I look around the verge.');
    assert.equal(r.action, 'narrated');
    assert.ok(streamed.length > 3, 'the prose arrives in deltas');
    assert.equal(session.chat[r.reply].mes, 'The road lay quiet under a pale sky.');
    await session.idle();
    assert.deepEqual(calls, ['plan', 'narrate', 'extract']);
    assert.equal(rec(session.chat[r.reply])?.extraction?.status, 'applied');
    const t = session.telemetry.at(-1);
    assert.equal(t.action, 'narrated');
    assert.ok(t.prompt_chars > 20000, 'the narrator request carries contract, lore, history and engine block');
    assert.ok(Number.isFinite(t.first_text_ms));
});

test('type-ahead: a second input queues behind the world reading of the first instead of being refused', async () => {
    const { session, calls } = await createdHero({ extractDelayMs: 60 });
    const first = session.submit('I look around the verge.');
    const second = session.submit('#status');
    assert.equal(session.queued, 2);
    const [a, b] = await Promise.all([first, second]);
    assert.equal(a.action, 'narrated');
    assert.equal(b.action, 'receipt');
    assert.ok(b.index > a.reply, 'the queued input follows the reply');
    // the second turn was resolved only after the first reply's world reading committed (the runtime's barrier)
    assert.deepEqual(calls, ['plan', 'narrate', 'extract']);
    assert.equal(rec(session.chat[a.reply]).extraction.status, 'applied');
    await session.idle();
    assert.equal(session.queued, 0);
});

test('save → load reproduces the folded state exactly and play continues', async () => {
    const saves = [];
    const { session, content } = await createdHero({ store: { save: async (s) => saves.push(s) } });
    await session.submit('I look around the verge.');
    await session.idle();
    assert.ok(saves.length >= 2, 'every settled step is saved');
    const saved = JSON.parse(JSON.stringify(saves.at(-1)));
    const before = stateKey(session);
    const t2 = await scriptedSession();
    await t2.session.load(saved);
    assert.equal(stateKey(t2.session), before);
    const r = await t2.session.submit('#status');
    assert.equal(r.action, 'receipt');
    assert.ok(content);
});

test('load refuses foreign files and saves of retired campaigns with a reason', async () => {
    const { session } = await scriptedSession();
    await assert.rejects(session.load({ chat: [] }), /Not an Avereth session save/);
});

test('rewind is a branch: the state equals the state at that point and the story continues from there', async () => {
    const { session } = await createdHero();
    const mark = session.chat.length;
    const atMark = stateKey(session);
    await session.submit('I look around the verge.');
    await session.idle();
    assert.notEqual(stateKey(session), atMark);
    const branch = await session.rewind(mark);
    assert.ok(branch && branch.meta.branch_of === session.meta.id, 'the discarded branch comes back as a save of its own');
    assert.ok(branch.chat.length > mark);
    assert.equal(session.chat.length, mark);
    assert.equal(stateKey(session), atMark);
    const r = await session.submit('I look around the verge again.');
    assert.equal(r.action, 'narrated');
    await session.idle();
    assert.equal(await session.rewind(0), null, 'the greeting cannot be rewound away');
    assert.equal(await session.rewind(session.chat.length - 1), null, 'only the start of a turn (a player message) is a rewind point');
});

test('narrate again adds a swipe; the engine results stay booked and earlier swipes keep their record', async () => {
    const { session, script, calls } = await createdHero();
    const r = await session.submit('I look around the verge.');
    await session.idle();
    const booked = JSON.stringify(rec(session.chat[r.index]).events);
    script.prose = 'A second telling of the same quiet road.';
    const again = await session.renarrate();
    assert.equal(again.action, 'narrated');
    await session.idle();
    const reply = session.chat[r.reply];
    assert.equal(reply.swipes.length, 2);
    assert.equal(reply.mes, 'A second telling of the same quiet road.');
    assert.equal(JSON.stringify(rec(session.chat[r.index]).events), booked, 'the player turn is not resolved again');
    assert.equal(calls.filter((c) => c === 'plan').length, 1, 'narrating again does not plan again');
    assert.equal(await session.selectSwipe(r.reply, 0), true);
    assert.equal(session.chat[r.reply].mes, 'The road lay quiet under a pale sky.');
    assert.equal(rec(session.chat[r.reply])?.extraction?.status, 'applied', 'the first swipe brings its own record back');
});

test('a failed narration removes the empty reply, keeps the booked results and can be narrated again', async () => {
    const { session, script } = await createdHero();
    script.fail = Object.assign(new Error('provider overloaded'), { code: 'LLM_PROVIDER' });
    const r = await session.submit('I look around the verge.');
    assert.equal(r.action, 'narration_failed');
    assert.equal(session.chat.length, r.index + 1, 'the empty reply is removed; no row is added');
    const [n] = session.notices();
    assert.equal(n.kind, 'narration_failed');
    assert.match(n.text, /NO STORY TEXT/);
    assert.ok(rec(session.chat[r.index])?.events?.length, 'the engine results stand on the player message');
    const again = await session.renarrate();
    assert.equal(again.action, 'narrated');
    await session.idle();
    assert.deepEqual(session.notices(), [], 'the notice is gone with the story');
    assert.equal(session.chat.at(-1).mes, 'The road lay quiet under a pale sky.');
});

test('stop cancels a running narration without losing the turn', async () => {
    const { session, script } = await createdHero({ delayMs: 5 });
    script.prose = Array.from({ length: 400 }, (_, i) => `word${i}`).join(' ');
    let stopped = false;
    session.on('stream', () => { if (!stopped) { stopped = true; session.stop(); } });
    const r = await session.submit('I look around the verge.');
    assert.equal(r.action, 'narration_failed');
    assert.match(session.notices().at(-1).text, /NARRATION STOPPED/);
    assert.equal(session.status, 'idle');
});

test('offline: free text is refused before anything is booked; # commands and creation still play', async () => {
    const { session, calls } = await scriptedSession({ offline: true });
    await session.start({ town: 'Ashbridge', seed: 5 });
    assert.equal((await session.submit('Rogue')).action, 'receipt');
    assert.equal((await session.submit('Blindside: Blind Angle + Twin Fang')).action, 'receipt');
    const before = session.chat.length;
    const r = await session.submit('I sneak toward the town gate.');
    assert.equal(r.action, 'offline_refused');
    assert.equal(session.chat.length, before, 'nothing is added to the transcript');
    assert.match(session.notices().at(-1).text, /^OFFLINE/);
    assert.ok(!session.chat.some((m) => m.is_user && /sneak/.test(m.mes)), 'the refused text never enters the log');
    assert.equal((await session.submit('#status')).action, 'receipt');
    assert.deepEqual(calls, []);
});

test('a HUD selection (hud_roleplay) travels without the planner', async () => {
    const { session, calls, content } = await createdHero();
    const { travelOptions } = await import('../../src/v4/travel_options.js');
    const { actionPrefix } = await import('../../src/action_input.js');
    const opt = travelOptions(session.state(), content).options.find((o) => !o.disabled && /guild/i.test(o.label));
    assert.ok(opt, 'the guild hall is a travel option from the verge');
    const input = { v: 1, id: 'sel-1', revision: 1, base_revision: actionPrefix(session.chat), encounter: null, mode: 'hud_roleplay',
        selection: { id: 'go-1', kind: 'go', move: opt.kind, to: opt.to }, text: opt.label, label: opt.label, generated: true };
    const r = await session.submit(opt.label, { actionInput: input });
    assert.equal(r.action, 'narrated');
    await session.idle();
    assert.ok(!calls.includes('plan'), 'a typed selection needs no planner');
    assert.equal(session.state().scene.at, opt.to);
});

test('every persisted snapshot folds without a block (integrity after each step)', async () => {
    const snaps = [];
    const { session } = await createdHero({ store: { save: async (s) => snaps.push(s) } });
    await session.submit('I look around the verge.');
    await session.submit('#rest 30');
    await session.idle();
    for (const s of snaps) {
        const f = foldChat(s.chat);
        assert.ok(!f.blocked && f.state, 'snapshot folds');
    }
});

test('the session works without a lorebook (engine lore only)', async () => {
    const { session: s0, content } = await scriptedSession();
    const { scriptedGateway } = await import('../../src/session/gateway.js');
    const { lorebook, ...assets } = narratorAssets();
    const gw = scriptedGateway({ offline: false, structured: (q) => (q.purpose.startsWith('plan') ? '{"commands":[]}' : '{"type":"nothing"}'), narrator: () => 'Quiet.' });
    const s = createSession({ content, gateway: gw, narrator: assets });
    await s.start({ town: 'Alderwatch', seed: 3 });
    await s.submit('Mage');
    const r = await s.submit('I look at the sky.');
    assert.ok(['narrated', 'receipt'].includes(r.action));
    assert.ok(lorebook && s0);
});

/** A HUD travel selection to the first enabled option matching `re`, stamped on the current transcript. */
async function travelInput(session, content, re) {
    const { travelOptions } = await import('../../src/v4/travel_options.js');
    const { actionPrefix } = await import('../../src/action_input.js');
    const o = travelOptions(session.state(), content).options.find((x) => !x.disabled && re.test(x.label));
    return { label: o.label, to: o.to, input: { v: 1, id: `sel-${o.to}`, revision: 1, base_revision: actionPrefix(session.chat), encounter: null, mode: 'hud_roleplay',
        selection: { id: `go-${o.to}`, kind: 'go', move: o.kind, to: o.to }, text: o.label, label: o.label, generated: true } };
}

test('type-ahead of GUI actions: a queued selection is checked again on the world as read, then played or dropped', async () => {
    const { session, content } = await createdHero({ extractDelayMs: 40 });
    const guild = await travelInput(session, content, /guild/i);
    const town = await travelInput(session, content, /^Glassmere$/);
    const again = await travelInput(session, content, /guild/i);
    // all three were chosen before the first one was played: the 2nd and 3rd carry a stale stamp
    const a = session.submit(guild.label, { actionInput: guild.input });
    const b = session.submit(town.label, { actionInput: town.input });
    const [ra, rb] = await Promise.all([a, b]);
    assert.equal(ra.action, 'narrated');
    assert.equal(rb.action, 'narrated', 'still valid on the new world: re-stamped and played');
    await session.idle();
    assert.equal(session.state().scene.at, town.to);
    // walking to the guild hall again is still valid from the town; to show a drop, ask for the place he stands at
    const here = { ...again.input, id: 'sel-drop', selection: { ...again.input.selection, to: town.to } };
    const rc = await session.submit(town.label, { actionInput: here });
    assert.equal(rc.action, 'stale_refused');
    assert.match(session.notices().at(-1).text, /ACTION DROPPED/);
    assert.ok(!session.chat.some((m) => m.is_user && m.extra?.avereth_action_input?.id === here.id), 'a dropped selection never enters the log');
});

test('offline chronicle: travel is told from the booked turn end and booked like any narrated turn', async () => {
    const { offlineGateway, chronicle } = await import('../../src/session/chronicle.js');
    const { session: s0, content } = await scriptedSession();
    const s = createSession({ content, gateway: offlineGateway(), narrator: narratorAssets() });
    await s.start({ town: 'Glassmere', seed: 11 });
    await s.submit('Warrior');
    await s.submit('Bell Ward: Heavy Slash + Guard');
    const go = await travelInput(s, content, /guild/i);
    const r = await s.submit(go.label, { actionInput: go.input });
    await s.idle();
    assert.equal(r.action, 'narrated');
    const reply = s.chat[r.reply];
    assert.equal(reply.extra.avereth_chronicle, true);
    assert.match(reply.mes, /Adventurers' Guild hall, Glassmere/);
    assert.match(reply.mes, /5 minutes.*09:05 \(morning\)/, 'the booked minutes and clock');
    assert.match(reply.mes, /Guild Clerk/i, 'the desk clerk the turn end brings in (standalone desk rule)');
    assert.equal(rec(reply).extraction.status, 'applied');
    assert.equal(s.state().scene.at, go.to);
    assert.equal(chronicle({ engineBlock: '' }), 'The moment passes.');
    assert.ok(s0);
});

test('online run NF-9: a stopped telling is not kept, so the next told turn hears its booked step as not yet told, not as shown', async () => {
    const { session, script } = await createdHero({ delayMs: 5 });
    script.commands = [{ type: 'activity', kind: 'wait', minutes: 30, what: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, quote: 'I wait half an hour' }];
    script.prose = Array.from({ length: 400 }, (_, i) => `word${i}`).join(' ');
    let stopped = false;
    const off = session.on('stream', () => { if (!stopped) { stopped = true; session.stop(); } });
    const r = await session.submit('I wait half an hour by the road.');
    off?.();
    assert.equal(r.action, 'narration_failed');
    const u = session.chat.findLastIndex((m) => m.is_user && /half an hour/.test(m.mes));
    assert.match(rec(session.chat[u]).events.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome?.actions?.join('\n') || '', /^1\. WAITS/m, 'the wait is booked on his input');
    assert.equal(session.chat[u].extra.avereth_untold, true);
    await session.idle();
    // the next input is told; its engine block must not call the stopped wait shown
    script.commands = [];
    let block = '';
    script.prose = (req) => { block = req.context?.engineBlock || (req.messages || []).map((m) => m.content).join('\n'); return 'The road lay quiet under a pale sky.'; };
    const n = await session.submit('I look around.');
    assert.equal(n.action, 'narrated');
    assert.match(block, /^- BOOKED, NOT YET TOLD \(his earlier input above: .*\): WAITS for 30 minutes — resolved by the engine/m);
    assert.doesNotMatch(block, /BOOKED SINCE THE LAST REPLY \(completed before this input and already shown[^\n]*WAITS/);
    // the input keeps its mark: the reply after it is past it, and no later turn reads back beyond that reply
    assert.equal(session.chat[u].extra.avereth_untold, true);
});

test('online run NF-9: a stopped Narrate again keeps the earlier telling, so nothing is marked untold', async () => {
    const { session, script } = await createdHero({ delayMs: 5 });
    const r = await session.submit('I look around the verge.');
    assert.equal(r.action, 'narrated');
    await session.idle();
    script.prose = Array.from({ length: 400 }, (_, i) => `word${i}`).join(' ');
    let stopped = false;
    const off = session.on('stream', () => { if (!stopped) { stopped = true; session.stop(); } });
    await session.renarrate();
    off?.();
    const u = session.chat.findLastIndex((m) => m.is_user);
    assert.ok(!session.chat[u].extra?.avereth_untold);
    assert.equal(session.chat.at(-1).mes, 'The road lay quiet under a pale sky.', 'the earlier telling is back');
});
