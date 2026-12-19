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

/**
 * An OpenAI-compatible chat-completions server: streams prose to the narrator (after `think()` ms of reasoning chunks, as a
 * reasoning model does before its first word), answers structured calls by `answer(body)`.
 */
async function fakeProvider(answer, { think = () => 0 } = {}) {
    const bodies = [];
    const server = http.createServer(async (req, res) => {
        const parts = [];
        for await (const c of req) parts.push(c);
        const body = JSON.parse(Buffer.concat(parts).toString('utf8'));
        bodies.push(body);
        if (body.stream) {
            res.writeHead(200, { 'Content-Type': 'text/event-stream' });
            const until = Date.now() + think();
            while (Date.now() < until && !res.destroyed) {
                res.write(`data: ${JSON.stringify({ choices: [{ delta: { reasoning: 'Hm. ' } }] })}\n\n`);
                await new Promise((r) => setTimeout(r, 100));
            }
            if (res.destroyed) return;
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

test('online client: a row being told offers no controls, "Apply again" only where it works, one turn is not "waiting"', { skip, timeout: 180000 }, async () => {
    // the extractor first runs out of room (empty answer at the length limit, the online run's failure), later answers
    let reading = 'exhausted';
    const fake = await fakeProvider((b) => {
        const sys = String(b.messages?.[0]?.content || '');
        if (/^You read one reply/.test(sys)) return reading === 'exhausted' ? { content: '', finish: 'length' } : { content: '{"type":"nothing"}' };
        return { content: '{"commands":[]}' };
    }, { think: () => 1500 });
    const srv = await localServer(fake.url);
    const browser = await testBrowser();
    try {
        const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
        const errors = [];
        p.on('pageerror', (e) => errors.push(e.message));
        await p.goto(`${srv.url}?seed=5`);
        await p.waitForSelector('body[data-ready=true]', { timeout: 30000 });
        await p.click('#avc-new-open');
        await p.click('label.avc-town:has-text("Glassmere")');
        await p.click('#avc-new button[type=submit]');
        await p.waitForSelector('#avc-game:not([hidden])', { timeout: 20000 });
        const S = (fn, a) => p.evaluate(fn, a);
        const idle = () => p.waitForFunction(() => globalThis.avereth.game.session.status === 'idle' && !globalThis.avereth.game.session.worldPending(), null, { timeout: 60000 });
        for (const t of ['Warrior', 'Bell Ward: Heavy Slash + Guard']) { await p.fill('#send_textarea', t); await p.press('#send_textarea', 'Enter'); await idle(); }
        const press = async (re) => {
            const i = await S((src) => globalThis.avereth.game.now.entries().findIndex((e) => !e.disabled && new RegExp(src, 'i').test(`${e.id} ${e.label}`)), re.source);
            assert.ok(i >= 0, `the Now bar offers ${re}`);
            await S(() => document.activeElement?.blur());
            await p.keyboard.press(String(i + 1));
        };
        // 1. the told walk: while the narrator still thinks, the new row is marked as being told and offers nothing
        await press(/^go:.*guild/);
        await p.waitForFunction(() => globalThis.avereth.game.session.status === 'narrating', null, { timeout: 20000 });
        const during = await S(() => {
            const rows = [...document.querySelectorAll('#chat .avc-entry')];
            const last = rows.at(-1);
            return { streaming: last.classList.contains('avc-streaming'), controls: last.querySelectorAll('[data-act]').length, phase: document.getElementById('avc-phase').textContent };
        });
        assert.equal(during.streaming, true, 'the row is marked as being told before its first word');
        assert.equal(during.controls, 0, 'no Narrate again / telling arrows under a row that is still being told');
        assert.doesNotMatch(during.phase, /waiting/, `one turn is not "waiting": ${during.phase}`);
        await idle();
        // 2. the reading failed: the latest reply offers Apply again, aimed at itself
        const failed = await S(() => {
            const s = globalThis.avereth.game.session;
            const i = s.chat.findLastIndex((m) => !m.is_user && !m.is_system);
            const row = document.querySelector(`#chat .avc-entry[data-index="${i}"]`);
            return { i, status: s.chat[i].extra.avereth?.extraction?.status, button: row.querySelector('[data-act=reread]')?.dataset.index, chips: row.textContent.includes('Swipe') || row.textContent.includes('Incomplete world update'), phase: document.getElementById('avc-phase').textContent };
        });
        assert.equal(failed.status, 'failed');
        assert.equal(failed.button, String(failed.i), 'Apply again names its reply');
        assert.equal(failed.chips, false, 'no duplicate engine chip with SillyTavern words');
        assert.match(failed.phase, /world read in/, 'the status line includes the world reading');
        // 3. a local step after it: the old reply can no longer be read again; no dead button, a quiet mark instead
        await press(/guild:register/);
        await idle();
        const after = await S((i) => {
            const row = document.querySelector(`#chat .avc-entry[data-index="${i}"]`);
            return { buttons: row.querySelectorAll('[data-act=reread]').length, quiet: !!row.querySelector('.avc-badge.avc-quiet'), title: row.querySelector('.avc-badge.avc-quiet')?.title || '', phase: document.getElementById('avc-phase').textContent };
        }, failed.i);
        assert.equal(after.buttons, 0, 'no Apply again that would do nothing');
        assert.ok(after.quiet, 'a quiet mark says the world was not read from this story');
        assert.match(after.title, /ran out of room/);
        assert.match(after.phase, /engine only/, `a local step: ${after.phase}`);
        // 4. the session refuses a reread aimed at another reply, with a notice (never re-reads a different one)
        assert.equal(await S((i) => globalThis.avereth.game.session.rereadWorld(i), failed.i), false);
        assert.ok(await S(() => globalThis.avereth.game.session.notices().some((n) => n.kind === 'reread_refused')));
        assert.deepEqual(errors, []);
    } finally {
        await browser.close();
        srv.child.kill();
        await fake.close();
    }
});

test('online client: a stopped turn still offers its telling after a reload', { skip, timeout: 120000 }, async () => {
    const fake = await fakeProvider(() => ({ content: '{"commands":[]}' }), { think: () => 4000 });
    const srv = await localServer(fake.url);
    const browser = await testBrowser();
    try {
        const p = await browser.newPage({ viewport: { width: 1280, height: 800 } });
        await p.goto(`${srv.url}?seed=5`);
        await p.waitForSelector('body[data-ready=true]', { timeout: 30000 });
        await p.click('#avc-new-open');
        await p.click('label.avc-town:has-text("Glassmere")');
        await p.click('#avc-new button[type=submit]');
        await p.waitForSelector('#avc-game:not([hidden])', { timeout: 20000 });
        const idle = () => p.waitForFunction(() => globalThis.avereth.game.session.status === 'idle' && !globalThis.avereth.game.session.worldPending(), null, { timeout: 60000 });
        for (const t of ['Warrior', 'Bell Ward: Heavy Slash + Guard']) { await p.fill('#send_textarea', t); await p.press('#send_textarea', 'Enter'); await idle(); }
        await p.fill('#send_textarea', 'I look around the square.');
        await p.press('#send_textarea', 'Enter');
        await p.waitForFunction(() => globalThis.avereth.game.session.status === 'narrating', null, { timeout: 20000 });
        await p.keyboard.press('Escape');
        await idle();
        assert.ok(await p.evaluate(() => globalThis.avereth.game.session.notices().some((n) => n.kind === 'stopped')));
        // a stopped telling called the planner and the narrator: not "engine only" (online run 19.12.2026)
        const phase = await p.evaluate(() => document.getElementById('avc-phase').textContent);
        assert.match(phase, /last turn not told \(\d+\.\d s, 2 model calls\)/, phase);
        await p.reload();
        await p.waitForSelector('body[data-ready=true]', { timeout: 30000 });
        await p.click('#avc-continue');
        await p.waitForSelector('#avc-game:not([hidden])', { timeout: 20000 });
        await idle();
        const atEnd = await p.waitForFunction(() => { const story = document.querySelector('.avc-story'); return story.scrollTop + story.clientHeight >= story.scrollHeight - 4; }, null, { timeout: 1500 }).then(() => true, () => false);
        const r = await p.evaluate(() => ({ button: !![...document.querySelectorAll('#chat .avc-entry')].at(-1).querySelector('[data-act=renarrate]') }));
        r.atEnd = atEnd;
        assert.ok(r.button, 'the untold last turn offers its telling');
        assert.ok(r.atEnd, 'Continue lands at the end of the log');
    } finally {
        await browser.close();
        srv.child.kill();
        await fake.close();
    }
});
