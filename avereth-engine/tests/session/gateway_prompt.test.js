// The non-SillyTavern host pieces: the narrator request composed from preset + card + lorebook (cache-first order),
// the OpenAI-compatible gateway (roles → models, streaming, the runtime's error codes) and the transcript interchange
// with SillyTavern chat files (a campaign moves between hosts without conversion).
import test from 'node:test';
import assert from 'node:assert/strict';
import { presetParts, activateLore, composeNarratorRequest, sharedPrefix, substitute } from '../../src/session/narrator_prompt.js';
import { openAiGateway, readStream, roleOf } from '../../src/session/gateway.js';
import { toSillyTavern, fromSillyTavern, readSave } from '../../src/session/transcript.js';
import { narratorAssets, createdHero, stateKey, scriptedSession } from './session_helpers.js';

const assets = narratorAssets();

test('presetParts reads style, output contract and sampling of the shipped V4 preset', () => {
    const p = presetParts(assets.preset);
    assert.ok(p.style.length > 500 && p.outputContract.length > 100);
    assert.equal(p.sampling.max_tokens, assets.preset.openai_max_tokens);
    assert.equal(p.sampling.temperature, assets.preset.temperature);
});

test('lore activation: constant entries always, keyed entries on a hit, a budget that never drops constants', () => {
    const none = activateLore(assets.lorebook, { messages: [], loreKeys: [] });
    const constants = Object.values(assets.lorebook.entries).filter((e) => e.constant && !e.disable && e.content).length;
    assert.equal(none.entries.length, constants);
    const keyed = Object.values(assets.lorebook.entries).find((e) => !e.constant && !e.disable && e.key?.length);
    const hit = activateLore(assets.lorebook, { messages: [{ mes: `We spoke of ${keyed.key[0]} at dusk.` }] });
    assert.ok(hit.entries.some((e) => e.uid === keyed.uid));
    const tight = activateLore(assets.lorebook, { messages: [{ mes: Object.values(assets.lorebook.entries).flatMap((e) => e.key || []).join(' ') }], budgetChars: 1 });
    assert.equal(tight.entries.length, constants, 'over budget only keyed entries are dropped');
    assert.ok(tight.dropped > 0);
});

test('the narrator request is cache-first and leaves the transcript untouched', async () => {
    const { session } = await createdHero();
    await session.submit('I look around the verge.');
    await session.idle();
    const chat = session.chat;
    const before = JSON.stringify(chat);
    const u = chat.length - 2;
    const req = composeNarratorRequest({ chat, u, engineBlock: '[ENGINE BLOCK]', loreKeys: ['Glassmere'], ...assets, historyTurns: 4, user: 'Mira' });
    assert.equal(JSON.stringify(chat), before, 'composing never mutates the saved transcript');
    const m = req.messages;
    assert.equal(m[0].role, 'system');
    assert.ok(m[0].content.includes(presetParts(assets.preset).style.slice(0, 200)), 'style leads');
    assert.ok(!/\{\{user\}\}/i.test(m[0].content) && m[0].content.includes('Mira'), '{{user}} is substituted');
    assert.equal(m.at(-2).content, '[ENGINE BLOCK]', 'the engine block sits right before the output contract (depth 0)');
    assert.equal(m.at(-1).content, presetParts(assets.preset).outputContract);
    assert.ok(!m.some((x) => /```/.test(x.content) && /CHARACTER CREATION/.test(x.content)), 'system receipts are not story history');
    assert.ok(req.diagnostics.cacheable_share > 0.5, 'most of the prompt is the stable prefix');
    // a second request of the same campaign with other lore and another engine block shares the whole stable prefix
    const next = composeNarratorRequest({ chat, u, engineBlock: '[OTHER]', loreKeys: ['Alderwatch'], ...assets, user: 'Mira' });
    assert.ok(sharedPrefix(req, next).chars >= req.diagnostics.stable_prefix_chars);
});

test('substitute fills {{user}} and {{char}}', () => {
    assert.equal(substitute('{{user}} meets {{char}}', { user: 'Ada', char: 'Avereth' }), 'Ada meets Avereth');
});

test('roleOf maps runtime purposes onto model roles', () => {
    assert.equal(roleOf('plan'), 'planner');
    assert.equal(roleOf('plan_repair'), 'planner');
    assert.equal(roleOf('extract'), 'extractor');
    assert.equal(roleOf('extract_emergency'), 'extractor');
    assert.equal(roleOf('forge_skill'), 'forge');
    assert.equal(roleOf('comment_round'), 'comment');
});

const sse = (chunks) => new ReadableStream({
    start(c) { for (const x of chunks) c.enqueue(new TextEncoder().encode(x)); c.close(); },
});
const json = (status, body) => ({ ok: status < 400, status, json: async () => body });

test('gateway: structured calls go to the role model with the runtime contract', async () => {
    const sent = [];
    const gw = openAiGateway({
        endpoint: 'http://x/llm', models: { planner: 'p-model', extractor: 'x-model', narrator: 'n-model' },
        fetch: async (url, init) => { sent.push(JSON.parse(init.body)); return json(200, { choices: [{ message: { content: '{"commands":[]}' }, finish_reason: 'stop' }], usage: { prompt_tokens: 9 } }); },
    });
    const a = await gw.call({ messages: [{ role: 'user', content: 'hi' }], purpose: 'plan', temperature: 0.1, maxTokens: 900 });
    assert.deepEqual(a, { content: '{"commands":[]}', finish_reason: 'stop', usage: { prompt_tokens: 9 } });
    await gw.call({ messages: [], purpose: 'extract' });
    assert.equal(sent[0].model, 'p-model');
    assert.equal(sent[0].max_tokens, 900);
    assert.equal(sent[0].stream, false);
    assert.equal(sent[1].model, 'x-model');
});

test('gateway: provider errors, timeouts and cancellation carry the runtime error codes', async () => {
    const err = openAiGateway({ endpoint: 'x', models: { default: 'm' }, fetch: async () => json(429, { error: { message: 'Too Many Requests', type: 'rate_limit_error' } }) });
    await assert.rejects(err.call({ messages: [], purpose: 'plan' }), (e) => e.code === 'LLM_PROVIDER' && e.retryable === true);
    const slow = openAiGateway({ endpoint: 'x', models: { default: 'm' }, timeoutMs: 20, fetch: (u, init) => new Promise((_, rej) => init.signal.addEventListener('abort', () => rej(new Error('aborted')))) });
    await assert.rejects(slow.call({ messages: [], purpose: 'plan' }), (e) => e.code === 'LLM_TIMEOUT');
    const ctl = new AbortController();
    const p = slow.call({ messages: [], purpose: 'plan', signal: ctl.signal });
    ctl.abort();
    await assert.rejects(p, (e) => e.code === 'LLM_CANCELLED');
    const down = openAiGateway({ endpoint: 'x', models: { default: 'm' }, fetch: async () => { throw new TypeError('fetch failed'); } });
    await assert.rejects(down.call({ messages: [], purpose: 'plan' }), (e) => e.code === 'LLM_TRANSPORT' && e.settled === true);
});

test('gateway: the narrator streams deltas and maps reasoning effort', async () => {
    let body;
    const gw = openAiGateway({
        endpoint: 'x', models: { narrator: 'n' },
        fetch: async (u, init) => {
            body = JSON.parse(init.body);
            return { ok: true, status: 200, body: sse(['data: {"choices":[{"delta":{"content":"The "}}]}\n\n', 'data: {"choices":[{"delta":{"content":"road."},"finish_reason":"stop"}]}\n', '\ndata: {"usage":{"completion_tokens":2},"choices":[]}\n\ndata: [DONE]\n\n']) };
        },
    });
    const seen = [];
    const out = await gw.narrate({ messages: [], sampling: { temperature: 0.9, reasoning_effort: 'low' }, onDelta: (d, acc) => seen.push(acc) });
    assert.deepEqual(seen, ['The ', 'The road.']);
    assert.deepEqual(out, { content: 'The road.', finish_reason: 'stop', usage: { completion_tokens: 2 } });
    assert.equal(body.stream, true);
    assert.deepEqual(body.reasoning, { effort: 'low' });
    assert.equal(body.reasoning_effort, undefined);
});

test('readStream turns an error frame into a provider error', async () => {
    await assert.rejects(readStream(sse(['data: {"error":{"message":"overloaded","type":"server_error"}}\n\n'])), (e) => e.code === 'LLM_PROVIDER');
});

test('transcript: a session save survives the SillyTavern chat format both ways', async () => {
    const { session } = await createdHero();
    await session.submit('I look around the verge.');
    await session.idle();
    const save = session.snapshot();
    const jsonl = toSillyTavern(save, { userName: 'Mira' });
    const lines = jsonl.trim().split('\n');
    assert.equal(lines.length, save.chat.length + 1);
    assert.equal(JSON.parse(lines[0]).user_name, 'Mira');
    const back = fromSillyTavern(jsonl);
    assert.equal(back.meta.imported_from, 'sillytavern');
    const t2 = await scriptedSession();
    await t2.session.load(back);
    assert.equal(stateKey(t2.session), stateKey(session));
    assert.equal((await t2.session.submit('#status')).action, 'receipt');
    // readSave accepts both envelopes
    assert.equal(readSave(JSON.stringify(save)).meta.id, save.meta.id);
    assert.equal(readSave(jsonl).chat.length, save.chat.length);
    // a headerless export (messages only) is read too
    assert.equal(fromSillyTavern(lines.slice(1).join('\n')).chat.length, save.chat.length);
});

test('transcript: files without an Avereth campaign are refused with a reason', () => {
    assert.throws(() => fromSillyTavern(''), /empty/);
    assert.throws(() => fromSillyTavern('not json'), /not a SillyTavern chat export/);
    assert.throws(() => fromSillyTavern('{"user_name":"a"}\n{"mes":"hello","is_user":true}'), /no Avereth campaign/);
});
