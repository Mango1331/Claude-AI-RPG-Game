// client/serve.mjs: the local server of the standalone client. Static files only from the public folders, saves as
// files with atomic writes, the model relay that keeps the key on the server, and the header guard that keeps other
// web pages away from the relay and the saves.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHandler, readConfig } from '../../client/serve.mjs';
import { ROOT } from '../helpers.js';

async function server(opts) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'avereth-saves-'));
    const s = http.createServer(createHandler({ savesDir: dir, ...opts }));
    await new Promise((r) => s.listen(0, '127.0.0.1', r));
    const base = `http://127.0.0.1:${s.address().port}`;
    const req = (p, init = {}) => fetch(base + p, { ...init, headers: { ...(init.headers || {}) } });
    const api = (p, init = {}) => req(p, { ...init, headers: { 'X-Avereth-Client': '1', 'Content-Type': 'application/json', ...(init.headers || {}) } });
    return { s, dir, req, api, close: () => new Promise((r) => s.close(r)) };
}

test('static files come only from the public folders', async () => {
    const t = await server({ config: { endpoint: 'http://up', key: '', models: {} } });
    try {
        assert.equal((await t.req('/content/manifest.json')).status, 200);
        assert.equal((await t.req('/src/session/session.js')).headers.get('content-type'), 'text/javascript; charset=utf-8');
        assert.equal((await t.req('/package.json')).status, 404);
        assert.equal((await t.req('/tests/helpers.js')).status, 404);
        assert.equal((await t.req('/%2e%2e/%2e%2e/etc/passwd')).status, 404);
        assert.equal((await t.req('/client/../../README.md')).status, 404);
    } finally { await t.close(); }
});

test('the api refuses requests without the client header (no other web page can use it)', async () => {
    const t = await server({ config: { endpoint: 'http://up', key: 'secret', models: {} } });
    try {
        assert.equal((await t.req('/api/status')).status, 403);
        assert.equal((await t.req('/api/llm', { method: 'POST', body: '{}' })).status, 403);
        assert.equal((await t.req('/api/saves')).status, 403);
        const st = await (await t.api('/api/status')).json();
        assert.equal(st.llm.configured, true);
        assert.ok(!JSON.stringify(st).includes('secret'), 'the key never leaves the server');
    } finally { await t.close(); }
});

test('saves: atomic write, list, read, refuse foreign data and bad ids, delete into trash', async () => {
    const t = await server({ config: { endpoint: 'http://up', key: '', models: {} } });
    try {
        const save = { format: 'avereth-session', version: 1, meta: { id: 'av-1', title: 'Test run', updated: '2026-12-19T10:00:00Z' }, chat: [{ is_user: true, mes: 'hi' }] };
        assert.equal((await t.api('/api/saves/av-1', { method: 'PUT', body: JSON.stringify(save) })).status, 200);
        assert.deepEqual(fs.readdirSync(t.dir), ['av-1.json'], 'no temporary file is left behind');
        const list = await (await t.api('/api/saves')).json();
        assert.deepEqual(list.map((x) => [x.id, x.title, x.turns]), [['av-1', 'Test run', 1]]);
        assert.deepEqual(await (await t.api('/api/saves/av-1')).json(), save);
        assert.equal((await t.api('/api/saves/av-2', { method: 'PUT', body: '{"chat":[]}' })).status, 400);
        assert.equal((await t.api('/api/saves/..%2Fx', { method: 'PUT', body: JSON.stringify(save) })).status, 400);
        assert.equal((await t.api('/api/saves/av-1', { method: 'DELETE' })).status, 200);
        assert.equal((await t.api('/api/saves/av-1')).status, 404);
        assert.equal(fs.readdirSync(path.join(t.dir, 'trash')).length, 1, 'a deleted save is kept in the trash');
    } finally { await t.close(); }
});

test('the model relay adds the key on the server and streams the answer through', async () => {
    let seen;
    const fetchImpl = async (url, init) => {
        seen = { url, auth: init.headers.Authorization, body: JSON.parse(init.body) };
        return new Response(new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode('data: {"choices":[{"delta":{"content":"Hi"}}]}\n\ndata: [DONE]\n\n')); c.close(); } }),
            { status: 200, headers: { 'content-type': 'text/event-stream' } });
    };
    const t = await server({ config: { endpoint: 'https://up.example/v1/chat/completions', key: 'sk-test', models: { narrator: 'n-model' }, extraBody: { provider: { sort: 'latency' } } }, fetchImpl });
    try {
        const r = await t.api('/api/llm', { method: 'POST', body: JSON.stringify({ messages: [], stream: true }) });
        assert.equal(r.status, 200);
        assert.match(await r.text(), /"Hi"/);
        assert.equal(seen.url, 'https://up.example/v1/chat/completions');
        assert.equal(seen.auth, 'Bearer sk-test');
        assert.equal(seen.body.model, 'n-model', 'a request without a model gets the narrator model');
        assert.deepEqual(seen.body.provider, { sort: 'latency' });
    } finally { await t.close(); }
});

test('without a key the relay answers offline and nothing is sent upstream', async () => {
    let called = false;
    const t = await server({ config: { endpoint: 'http://up', key: '', models: {} }, fetchImpl: async () => { called = true; } });
    try {
        const r = await t.api('/api/llm', { method: 'POST', body: '{}' });
        assert.equal(r.status, 503);
        assert.equal((await r.json()).error.type, 'offline');
        assert.equal(called, false);
    } finally { await t.close(); }
});

test('configuration: environment first, roles per model', () => {
    const c = readConfig({ AVERETH_LLM_KEY: 'k', AVERETH_MODEL_NARRATOR: 'a', AVERETH_MODEL_EXTRACTOR: 'b' }, ROOT);
    assert.equal(c.key, 'k');
    assert.deepEqual(c.models, { narrator: 'a', extractor: 'b' });
    assert.match(readConfig({}, '/nonexistent').endpoint, /openrouter\.ai/);
});

test('saves: a second window cannot overwrite a newer save of the first (409)', async () => {
    const t = await server({ config: { endpoint: 'http://up', key: '', models: {} } });
    try {
        const save = (writer, rev) => ({ format: 'avereth-session', version: 1, meta: { id: 'c', title: 't', rev, writer }, chat: [] });
        const put = (s) => t.api('/api/saves/c', { method: 'PUT', body: JSON.stringify(s) });
        assert.equal((await put(save('A', 10))).status, 200);
        assert.equal((await put(save('B', 10))).status, 409, 'B opened rev 10 too; A already wrote it');
        assert.equal((await put(save('A', 11))).status, 200, 'the first window plays on');
        assert.equal((await put(save('B', 12))).status, 200, 'a window that reloaded (newer revision) may write');
        assert.equal((await (await t.api('/api/saves/c')).json()).meta.writer, 'B');
    } finally { await t.close(); }
});

test('the key file, hidden files and foreign host names are refused', async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'avereth-root-'));
    fs.mkdirSync(path.join(root, 'client'));
    fs.writeFileSync(path.join(root, 'client', 'index.html'), '<!DOCTYPE html><title>t</title>');
    fs.writeFileSync(path.join(root, 'client', 'local.config.json'), '{"key":"sk-SECRET-123"}');
    fs.writeFileSync(path.join(root, 'client', '.env'), 'KEY=sk-SECRET-123');
    const t = await server({ root, config: { endpoint: 'http://up', key: 'sk-SECRET-123', models: {} } });
    try {
        assert.equal((await t.req('/client/index.html')).status, 200);
        for (const p of ['/client/local.config.json', '/client/%2e%2e/client/local.config.json', '/client/.env']) {
            const r = await t.req(p);
            assert.equal(r.status, 404, p);
            assert.doesNotMatch(await r.text(), /SECRET/, p);
        }
        const port = t.s.address().port;
        const raw = (headers) => new Promise((resolve, reject) => {
            const q = http.request({ host: '127.0.0.1', port, path: '/api/saves', headers: { 'X-Avereth-Client': '1', ...headers } }, (res) => { res.resume(); resolve(res.statusCode); });
            q.on('error', reject); q.end();
        });
        assert.equal(await raw({ Host: `127.0.0.1:${port}` }), 200);
        assert.equal(await raw({ Host: `localhost:${port}` }), 200);
        assert.equal(await raw({ Host: `rebind.attacker.example:${port}`, Origin: `http://rebind.attacker.example:${port}` }), 403, 'a rebound name');
        assert.equal(await raw({ Host: `127.0.0.1:${port}`, Origin: 'http://evil.example' }), 403, 'a foreign origin');
    } finally { await t.close(); }
});
