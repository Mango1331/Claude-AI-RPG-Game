// The standalone client ONLINE in a real browser, against a local fake provider (no paid call): the local server relays to an
// OpenAI-compatible endpoint this test runs itself, which records every request body. Covers what the first real-model run
// (19.12.2026, BERICHT.md 5.7) found only online.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ROOT } from '../helpers.js';
import { testBrowser, skip } from '../helpers/browser.js';

const PROSE = 'The guild hall smells of ink and lamp oil. A clerk looks up from the ledger and waits for Alaric to speak.';

/** An OpenAI-compatible chat-completions server: streams prose to the narrator, answers structured calls by `answer(body)`. */
async function fakeProvider(answer) {
    const bodies = [];
    const server = http.createServer(async (req, res) => {
        const parts = [];
        for await (const c of req) parts.push(c);
        const body = JSON.parse(Buffer.concat(parts).toString('utf8'));
        bodies.push(body);
        if (body.stream) {
            res.writeHead(200, { 'Content-Type': 'text/event-stream' });
            for (const w of PROSE.split(/(?<= )/)) res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: w } }] })}\n\n`);
            res.write(`data: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: 'stop' }], usage: { prompt_tokens: 10, completion_tokens: 20 } })}\n\n`);
            return res.end('data: [DONE]\n\n');
        }
        const a = answer(body);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ choices: [{ message: { role: 'assistant', content: a.content }, finish_reason: a.finish || 'stop' }], usage: { prompt_tokens: 10, completion_tokens: 5 } }));
    });
    await new Promise((r) => server.listen(0, '127.0.0.1', r));
    return { url: `http://127.0.0.1:${server.address().port}/v1/chat/completions`, bodies, close: () => new Promise((r) => server.close(r)) };
}

async function localServer(endpoint) {
    const saves = fs.mkdtempSync(path.join(os.tmpdir(), 'avereth-online-e2e-'));
    const env = { ...process.env };
    for (const k of Object.keys(env)) if (/API_KEY|LLM_KEY|OPENROUTER|AVERETH_MODEL|AVERETH_LLM/i.test(k)) delete env[k];
    Object.assign(env, { AVERETH_LLM_ENDPOINT: endpoint, AVERETH_LLM_KEY: 'test-key-for-a-local-fake', AVERETH_MODEL_NARRATOR: 'fake/model' });
    const port = 19000 + Math.floor(Math.random() * 900);
    const child = spawn(process.execPath, ['client/serve.mjs', '--port', String(port), '--saves', saves, '--no-open'], { cwd: ROOT, env, stdio: ['ignore', 'pipe', 'pipe'] });
    const url = `http://127.0.0.1:${port}/`;
    for (let i = 0; i < 50; i++) {
        try { const r = await fetch(`${url}api/status`, { headers: { 'X-Avereth-Client': '1' } }); if (r.ok) return { url, child, status: await r.json() }; } catch {}
        await new Promise((r) => setTimeout(r, 100));
    }
    child.kill();
    throw new Error('server did not start');
}

async function play(p, url) {
    await p.goto(`${url}?seed=5`);
    await p.waitForSelector('body[data-ready=true]', { timeout: 30000 });
    await p.click('#avc-new-open');
    await p.click('label.avc-town:has-text("Glassmere")');
    await p.click('#avc-new button[type=submit]');
    await p.waitForSelector('#avc-game:not([hidden])', { timeout: 20000 });
    const idle = () => p.waitForFunction(() => globalThis.avereth.game.session.status === 'idle' && !globalThis.avereth.game.session.worldPending(), null, { timeout: 30000 });
    for (const t of ['Warrior', 'Bell Ward: Heavy Slash + Guard']) { await p.fill('#send_textarea', t); await p.press('#send_textarea', 'Enter'); await idle(); }
    // the first walk into the guild hall is told: narrator + world reading
    const i = await p.evaluate(() => globalThis.avereth.game.now.entries().findIndex((e) => !e.disabled && /^go:.*guild/i.test(e.id)));
    assert.ok(i >= 0, 'the Now bar offers the walk to the guild hall');
    await p.evaluate(() => document.activeElement?.blur());
    await p.keyboard.press(String(i + 1));
    await p.waitForTimeout(100);
    await idle();
    return p.evaluate(() => { const s = globalThis.avereth.game.session; return { at: s.state().scene.at, told: s.telemetry.at(-1)?.action, notices: s.notices().map((n) => n.kind) }; });
}

test('online client: every model call carries the reasoning effort (default: the preset\'s), the local server relays it', { skip, timeout: 120000 }, async () => {
    const fake = await fakeProvider(() => ({ content: '{"type":"nothing"}' }));
    const srv = await localServer(fake.url);
    const browser = await testBrowser();
    try {
        assert.equal(srv.status.llm.configured, true);
        const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
        const errors = [];
        p.on('pageerror', (e) => errors.push(e.message));
        const r = await play(p, srv.url);
        assert.match(r.at, /guild/);
        assert.equal(r.told, 'narrated', 'the first visit was told by the (fake) model');
        assert.ok(fake.bodies.some((b) => b.stream), 'a narrator call');
        assert.ok(fake.bodies.some((b) => !b.stream), 'a world reading call');
        for (const b of fake.bodies) assert.deepEqual(b.reasoning, { effort: 'low' }, `${b.stream ? 'narrator' : 'structured'} call without the preset's reasoning effort`);
        assert.deepEqual(errors, []);
    } finally {
        await browser.close();
        srv.child.kill();
        await fake.close();
    }
});
