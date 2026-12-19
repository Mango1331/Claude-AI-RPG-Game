// Defects the architecture review of the session core found (design panel, 19.12.), each pinned by a test:
// narrator history after receipts, the single operation queue, start/load cancelling a running narration, model calls
// counted by role including the world reading, the transient composer reservation never saved, the fingerprint check
// on load, the stream idle timeout and the caller/clock distinction of an abort.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createSession, stateFingerprint } from '../../src/session/session.js';
import { openAiGateway } from '../../src/session/gateway.js';
import { scriptedSession, createdHero, narratorAssets } from './session_helpers.js';
import { composeNarratorRequest } from '../../src/session/narrator_prompt.js';
import { foldChat } from '../../src/host.js';

test('narrator history keeps the earlier story exchanges after System receipts (as SillyTavern\'s coreChat)', async () => {
    const { session, script } = await createdHero();
    script.prose = 'First telling.';
    await session.submit('I look around the verge.');
    script.prose = 'Second telling.';
    await session.submit('I listen to the road.');
    for (let i = 0; i < 4; i++) await session.submit('#rest 10');
    await session.submit('I walk on.');
    await session.idle();
    const chat = session.chat;
    const u = chat.findLastIndex((m) => m.is_user && !m.is_system);
    const req = composeNarratorRequest({ chat, u, engineBlock: '[E]', ...narratorAssets(), historyTurns: 4 });
    const story = req.messages.filter((m) => m.role !== 'system').map((m) => m.content);
    assert.ok(story.includes('First telling.') && story.includes('Second telling.'), `both earlier replies stay in the history: ${JSON.stringify(story)}`);
    assert.ok(!story.some((x) => /#rest/.test(x)), 'command inputs are no story');
});

test('one queue: a swipe asked for during a turn waits for it instead of switching the reply under it', async () => {
    const { session, script } = await createdHero({ extractDelayMs: 30 });
    const a = await session.submit('I look around the verge.');
    await session.idle();
    script.prose = 'Another telling.';
    await session.renarrate();
    await session.idle();
    const order = [];
    const turn = session.submit('I walk on.').then((r) => { order.push('turn'); return r; });
    const swipe = session.selectSwipe(a.reply, 0).then((ok) => { order.push(`swipe:${ok}`); return ok; });
    await Promise.all([turn, swipe]);
    assert.deepEqual(order, ['turn', 'swipe:false'], 'the swipe ran after the turn and was refused: the reply is no longer the latest');
    await session.idle();
    assert.ok(!foldChat(session.chat).failures?.length);
});

test('start during a streaming narration cancels it; nothing of the old campaign is written afterwards', async () => {
    const { session, script } = await createdHero({ delayMs: 4 });
    script.prose = Array.from({ length: 300 }, (_, i) => `w${i}`).join(' ');
    let signal = null;
    const gw = session.gateway;
    const narrate = gw.narrate;
    gw.narrate = (req) => { signal = req.signal; return narrate.call(gw, req); };
    const running = session.submit('I look around the verge.');
    while (!signal) await new Promise((r) => setTimeout(r, 2));
    await session.start({ town: 'Alderwatch', seed: 4 });
    assert.equal(signal.aborted, true);
    assert.equal((await running).action, 'cancelled');
    assert.equal(session.chat.length, 1, 'the new campaign holds only its greeting');
    assert.match(session.chat[0].mes, /Alderwatch/);
});

test('model calls are counted by role into their turn, the world reading included', async () => {
    const { session, calls } = await createdHero();
    await session.submit('I look around the verge.');
    await session.idle();
    const t = session.telemetry.at(-1);
    assert.deepEqual(t.calls_by_role, { planner: 1, narrator: 1, extractor: 1 });
    assert.deepEqual(calls, ['plan', 'narrate', 'extract']);
    assert.ok(Number.isFinite(t.world_ms));
});

test('the composer reservation is never saved or exported; a fingerprint is', async () => {
    const saves = [];
    const { session } = await createdHero({ store: { save: async (s) => saves.push(s) } });
    session.meta.chat_metadata.pending_action_input = { index: 9, input: {}, expectedText: 'x' };
    await session.submit('#status');
    const snap = saves.at(-1);
    assert.equal(snap.meta.chat_metadata.pending_action_input, undefined);
    assert.equal(snap.meta.fingerprint, stateFingerprint(foldChat(snap.chat).state));
    assert.ok(snap.meta.rev > 1, 'every save carries a growing revision');
});

test('load warns when this build folds a save differently than the build that wrote it', async () => {
    const { session } = await createdHero();
    const snap = session.snapshot();
    snap.meta.fingerprint = 'not-the-same';
    const t2 = await scriptedSession();
    const { warnings } = await t2.session.load(snap);
    assert.equal(warnings.length, 1);
    assert.match(t2.session.notices()[0].text, /fold this campaign differently/);
    await assert.rejects(t2.session.load({ ...snap, version: 99 }), /newer Avereth/);
});

const sse = (frames, gap) => new ReadableStream({
    async start(c) { for (const f of frames) { await new Promise((r) => setTimeout(r, gap)); c.enqueue(new TextEncoder().encode(f)); } c.close(); },
});

test('stream timeouts count silence, not length: a slow steady stream finishes, a silent one times out', async () => {
    const words = Array.from({ length: 12 }, (_, i) => `data: {"choices":[{"delta":{"content":"w${i} "}}]}\n\n`);
    const steady = openAiGateway({ endpoint: 'x', models: { narrator: 'n' }, timeoutMs: 200, idleMs: 100,
        fetch: async () => ({ ok: true, status: 200, body: sse(words, 30) }) });
    const out = await steady.narrate({ messages: [], sampling: {} });
    assert.equal(out.content.trim().split(' ').length, 12, '12 chunks over ~360 ms with a 100 ms idle limit');
    const silent = openAiGateway({ endpoint: 'x', models: { narrator: 'n' }, timeoutMs: 200, idleMs: 60, retries: 0,
        fetch: async (u, init) => ({ ok: true, status: 200, body: new ReadableStream({ start(c) { init.signal.addEventListener('abort', () => c.error(new DOMException('aborted', 'AbortError'))); } }) }) });
    await assert.rejects(silent.narrate({ messages: [], sampling: {} }), (e) => e.code === 'LLM_TIMEOUT');
    const ctl = new AbortController();
    const stopped = silent.narrate({ messages: [], sampling: {}, signal: ctl.signal });
    setTimeout(() => ctl.abort(), 10);
    await assert.rejects(stopped, (e) => e.code === 'LLM_CANCELLED');
});

test('the narrator is tried once more after a transient provider error before any text', async () => {
    let n = 0;
    const gw = openAiGateway({ endpoint: 'x', models: { narrator: 'n' },
        fetch: async () => (++n === 1 ? { ok: false, status: 503, json: async () => ({ error: { message: 'Service Unavailable' } }) }
            : { ok: true, status: 200, body: sse(['data: {"choices":[{"delta":{"content":"Told."},"finish_reason":"stop"}]}\n\n'], 1) }) });
    assert.equal((await gw.narrate({ messages: [], sampling: {} })).content, 'Told.');
    assert.equal(n, 2);
    let m = 0;
    const bad = openAiGateway({ endpoint: 'x', models: { narrator: 'n' }, fetch: async () => { m++; return { ok: false, status: 401, json: async () => ({ error: { message: 'bad key', type: 'authentication_error' } }) }; } });
    await assert.rejects(bad.narrate({ messages: [], sampling: {} }), (e) => e.code === 'LLM_PROVIDER' && !e.retryable);
    assert.equal(m, 1, 'a permanent error is not retried');
});

test('a fixed clock makes saves reproducible (apart from the runtime\'s own perf timings)', async () => {
    const t = await scriptedSession();
    const play = async () => {
        const s = createSession({ content: t.content, gateway: t.gateway, narrator: narratorAssets(), clock: () => '2026-12-19T12:00:00.000Z' });
        await s.start({ town: 'Glassmere', seed: 11, id: 'fixed' });
        await s.submit('Warrior');
        // records carry measured engine milliseconds (perf): the one part of a save that is not a function of the input
        return JSON.stringify(s.snapshot(), (k, v) => (k === 'perf' ? undefined : v));
    };
    assert.equal(await play(), await play());
});

test('a rewind during a narration keeps a branch the local server accepts, whose fingerprint is its own', async () => {
    const t = await createdHero({ delayMs: 4 });
    t.script.prose = 'The square lies quiet.';
    await t.session.submit('I look around the square.');
    await t.session.idle();
    const first = t.session.chat.findLastIndex((m) => m.is_user);
    t.script.prose = Array.from({ length: 300 }, (_, i) => `w${i}`).join(' ');
    const running = t.session.submit('I walk on.');
    while (t.session.status !== 'narrating') await new Promise((r) => setTimeout(r, 5));
    await new Promise((r) => setTimeout(r, 30));
    const branch = await t.session.rewind(first);
    await running.catch(() => {});
    assert.ok(branch, 'a branch');
    assert.match(branch.meta.id, /^[A-Za-z0-9._-]{1,80}$/, 'an id the server takes (client/serve.mjs SAVE_ID)');
    assert.ok(branch.chat.at(-1).is_user || branch.chat.at(-1).extra?.avereth, 'no half-told reply without a record');
    assert.equal(branch.meta.fingerprint, stateFingerprint(foldChat(branch.chat).state), 'the branch loads without a false warning');
});

test('a new telling reads as "reading" while its world reading runs, never idle over an unread reply', async () => {
    const t = await createdHero({ extractDelayMs: 60 });
    await t.session.submit('I look around the square.');
    await t.session.idle();
    const r = await t.session.renarrate();
    assert.equal(r.action, 'narrated');
    assert.equal(t.session.worldPending(), true, 'the new telling is still being read');
    assert.equal(t.session.status, 'reading');
    await t.session.idle();
    assert.equal(t.session.status, 'idle');
});
