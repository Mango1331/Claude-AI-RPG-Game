// Forschung .283 (Claude) · Hostzeit im echten SillyTavern: was ein Zug ohne Modellzeit kostet.
// Research tool, not product code. Runs only against a MARKED Avereth sandbox (tools/st_live/sandbox.mjs), never a
// personal SillyTavern. It does not change the product: the engine is read from a detached worktree; the sandbox already
// holds the installed extension, card, preset and settings from `npm run smoke:st:isolated`.
//
//   node st_hostzeit.mjs --engine <worktree>/avereth-engine --sandbox /tmp/avereth-st-sandbox \
//        --chats label1=a.jsonl,label2=b.jsonl --turns 3 --saves 5 --out result.json
//
// Per chat: (1) open the chat in ST, (2) N explicit c.saveChat() through the extension's verified persistence path
// (prior read, write, read-back) with the browser's resource timings, (3) in-page costs of fold, structuredClone,
// canonical signature, JSON text, (4) T complete turns "rest for an hour" against a zero-latency mock provider:
// click -> planner arrives -> narrator arrives -> extractor arrives -> world committed/persisted -> send possible.
// With a zero-latency mock every millisecond of a turn is host time (browser, ST server, extension, disk).
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { performance } from 'node:perf_hooks';
import crypto from 'node:crypto';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine);
const ROOT = path.resolve(args.sandbox || '/tmp/avereth-st-sandbox');
const ST = path.join(ROOT, 'SillyTavern');
const { assertSandbox, PORTS } = await import(path.join(ENGINE, 'tools/st_live/sandbox.mjs'));
assertSandbox(ST);
const TURNS = Number(args.turns ?? 3), SAVES = Number(args.saves ?? 5);
const CARD = 'Avereth V4';
const USER = path.join(ST, 'data/default-user');
const CHATDIR = path.join(USER, 'chats', CARD);
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const T0 = Date.now(); const log = (...a) => console.error(`[hz ${((Date.now() - T0) / 1000).toFixed(1)}s]`, ...a);
const chats = String(args.chats).split(',').map(x => { const [label, file] = x.split('='); return { label, file: path.resolve(file) }; });

// ---------------------------------------------------------------- zero-latency mock provider
const calls = [];
const REST = '*I sit down and rest for an hour.*';
const PROSE = 'Alaric sits down with his back to the wall and rests for an hour. Nothing disturbs him; the light shifts a little.';
const mock = http.createServer(async (req, res) => {
    if (req.url.endsWith('/models')) { res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ object: 'list', data: [{ id: 'mock-narrator', object: 'model' }] })); return; }
    const at = Date.now();
    let body = ''; for await (const c of req) body += c;
    const j = JSON.parse(body || '{}'), msgs = j.messages || [], system = String(msgs[0]?.content || '');
    let purpose = 'narrator', text = PROSE;
    if (system.startsWith('You are the intent planner') || system.startsWith('You are the command interpreter')) {
        purpose = 'plan';
        text = JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'rest', what: null, minutes: 60, until: null, quote: 'rest for an hour' }] });
    } else if (system.startsWith('You read one reply')) { purpose = 'extract'; const users = msgs.filter(m => m.role === 'user').map(m => String(m.content)).join('\n'); const exp = {}; for (const m of users.matchAll(/"(\d+)":\s*\{"minutes"/g)) exp[m[1]] = { minutes: 60, done: true }; if (!Object.keys(exp).length) exp['1'] = { minutes: 60, done: true }; text = JSON.stringify({ scene: 'here', expected: exp, deltas: [] }); }
    else if (system.startsWith('Decide for the named NPC alone')) { purpose = 'party_decision'; text = JSON.stringify({ choice: 'accept' }); }
    else if (system.includes('Intro eligible body-plan ids')) { purpose = 'board'; text = JSON.stringify({ listings: [] }); }
    calls.push({ purpose, at, in_chars: body.length, stream: !!j.stream });
    // optional model time per role (ms), e.g. --delays extract=8000,narrator=3000: the order of host saves as on a slow route
    const delay = Number((String(args.delays || '').split(',').find(x => x.startsWith(purpose + '=')) || '=0').split('=')[1]);
    if (delay) await sleep(delay);
    if (j.stream) {
        res.writeHead(200, { 'content-type': 'text/event-stream' });
        res.write(`data: ${JSON.stringify({ id: 'c', object: 'chat.completion.chunk', created: 0, model: 'mock-narrator', choices: [{ index: 0, delta: { content: text }, finish_reason: null }] })}\n\n`);
        res.write(`data: ${JSON.stringify({ id: 'c', object: 'chat.completion.chunk', created: 0, model: 'mock-narrator', choices: [{ index: 0, delta: {}, finish_reason: 'stop' }] })}\n\n`);
        res.end('data: [DONE]\n\n');
    } else {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ id: 'c', object: 'chat.completion', created: 0, model: 'mock-narrator', choices: [{ index: 0, message: { role: 'assistant', content: text }, finish_reason: 'stop' }], usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 } }));
    }
});
await new Promise(r => mock.listen(PORTS.mock, '127.0.0.1', r));

// ---------------------------------------------------------------- copy chats into the sandbox
fs.mkdirSync(CHATDIR, { recursive: true });
for (const c of chats) { c.name = `hz_${c.label}`; fs.copyFileSync(c.file, path.join(CHATDIR, `${c.name}.jsonl`)); c.bytes = fs.statSync(c.file).size; }

const st = spawn(process.execPath, ['--max-old-space-size=8192', 'server.js', '--port', String(PORTS.st), '--browserLaunchEnabled', 'false'], { cwd: ST, stdio: ['ignore', 'pipe', 'pipe'] });
let stOut = ''; st.stdout.on('data', d => { stOut += d; }); st.stderr.on('data', d => { stOut += d; });
for (let i = 0; i < 120 && !/listening on/.test(stOut); i++) await sleep(500);
if (!/listening on/.test(stOut)) { console.error(stOut.slice(-1500)); st.kill(); process.exit(1); }

const browser = await chromium.launch({ args: ['--js-flags=--max-old-space-size=8192'] });
const page = await browser.newPage();
const world = [], net = [];
// every physical chat request of the page (the extension's verified path calls the host fetch for each of them)
page.on('request', r => { const u = r.url(); if (!/\/api\/chats\/(get|save)$/.test(u)) return; const e = { at: Date.now(), api: u.split('/').pop(), bytes: 0, content: null };
    if (e.api === 'save') { try { const body = r.postData() || ''; e.bytes = body.length; const j = JSON.parse(body); e.content = crypto.createHash('sha1').update(JSON.stringify(j.chat.slice(1))).digest('hex').slice(0, 12); e.meta = crypto.createHash('sha1').update(JSON.stringify({ ...j.chat[0].chat_metadata, avereth_save_revision: 0 })).digest('hex').slice(0, 8); } catch { e.content = 'unparsed'; } }
    net.push(e); });
page.on('console', m => { const t = m.text(); if (t.startsWith('[Avereth] world completion ')) { try { world.push({ at: Date.now(), ...JSON.parse(t.slice(27)) }); } catch {} } });

// CPU profile of the page main thread for one turn (Chrome DevTools Protocol), self time aggregated by function and file
async function profiled(page, fn) {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 500 }); await cdp.send('Profiler.start');
    let value; try { value = await fn(); } finally { var { profile } = await cdp.send('Profiler.stop'); await cdp.detach(); }
    const byId = new Map(profile.nodes.map(n => [n.id, n])), self = new Map();
    profile.samples.forEach((id, i) => self.set(id, (self.get(id) || 0) + (profile.timeDeltas[i] || 0)));
    const fns = {}, files = {};
    for (const [id, us] of self) {
        const f = byId.get(id).callFrame, file = (f.url || '').split('/').slice(-2).join('/') || f.functionName;
        const key = `${f.functionName || '(anon)'} @ ${file}:${f.lineNumber + 1}`;
        fns[key] = (fns[key] || 0) + us / 1000; files[file] = (files[file] || 0) + us / 1000;
    }
    const top = o => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 40).map(([k, v]) => [k, Math.round(v)]));
    return { value, profile_ms: Math.round((profile.endTime - profile.startTime) / 1000), self_ms_by_function: top(fns), self_ms_by_file: top(files) };
}
const out = { tool: 'st_hostzeit.mjs', engine: ENGINE, st: ST, started: new Date().toISOString(), turns_per_chat: TURNS, saves_per_chat: SAVES, rows: [] };
const write = () => fs.writeFileSync(args.out, JSON.stringify(out, null, 1));
try {
    await page.goto(`http://127.0.0.1:${PORTS.st}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('dialog[open]', { timeout: 15000 }).catch(() => {});
    await page.evaluate(() => { const d = document.querySelector('dialog[open]'); if (!d) return; const ta = d.querySelector('textarea, input[type="text"]'); if (ta) { ta.value = 'Alaric'; ta.dispatchEvent(new Event('input', { bubbles: true })); } d.querySelector('.popup-button-ok')?.click(); });
    await page.waitForFunction(() => window.SillyTavern?.getContext?.()?.characters?.length > 0, null, { timeout: 60000 });
    await page.waitForTimeout(1500);
    await page.evaluate(() => document.querySelectorAll('dialog[open] .popup-button-ok, dialog[open] .popup-button-cancel').forEach(b => b.click()));
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => { if (SillyTavern.getContext().onlineStatus === 'no_connection') $('#api_button_openai').trigger('click'); });
    await page.waitForFunction(() => SillyTavern.getContext().onlineStatus && SillyTavern.getContext().onlineStatus !== 'no_connection', null, { timeout: 30000 });
    const chid = await page.evaluate(name => SillyTavern.getContext().characters.findIndex(c => c.name === name), CARD);
    await page.evaluate(async id => { await SillyTavern.getContext().selectCharacterById(String(id)); }, chid);
    await page.waitForFunction(() => SillyTavern.getContext().chat.length >= 1, null, { timeout: 60000 });
    for (const c of chats) {
        const row = { label: c.label, file: path.basename(c.file), bytes: c.bytes };
        log(c.label, 'open');
        try {
        const t0 = Date.now();
        await page.evaluate(async name => { await SillyTavern.getContext().openCharacterChat(name); }, c.name);
        await page.waitForFunction(name => SillyTavern.getContext().getCurrentChatId() === name && SillyTavern.getContext().chat.length > 1, c.name, { timeout: 600000 });
        await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
        row.open_ms = Date.now() - t0; log(c.label, 'opened', row.open_ms);
        await page.waitForTimeout(2000);
        // (2) explicit verified saves
        row.saves = await page.evaluate(async n => {
            const c = SillyTavern.getContext(), res = [];
            for (let i = 0; i < n; i++) {
                performance.clearResourceTimings();
                const a = performance.now(); await c.saveChat(); const b = performance.now();
                const net = performance.getEntriesByType('resource').filter(e => /\/api\/chats\/(get|save)/.test(e.name)).map(e => ({ api: e.name.split('/').pop(), start: Math.round(e.startTime - a), ms: Math.round(e.duration), wait_ms: Math.round(e.responseStart - e.requestStart), body: e.transferSize || e.decodedBodySize || null }));
                res.push({ ms: Math.round(b - a), net });
            }
            return res;
        }, SAVES);
        // (3) in-page components
        row.components = await page.evaluate(async () => {
            const c = SillyTavern.getContext(), base = '/scripts/extensions/third-party/avereth-engine/src/';
            const { foldChat } = await import(base + 'host.js');
            const { recordSignature } = await import(base + 'v4/action_persistence.js');
            const t = (fn, n = 3) => { const r = []; for (let i = 0; i < n; i++) { const a = performance.now(); fn(); r.push(performance.now() - a); } r.sort((x, y) => x - y); return Math.round(r[Math.floor(r.length / 2)] * 10) / 10; };
            const state = foldChat(c.chat).state;
            // key order through the ST round trip: is plain JSON text equality as exact as the canonical signature?
            await c.saveChat();
            const card = c.characters[c.characterId];
            const saved = await (await fetch('/api/chats/get', { method: 'POST', headers: c.getRequestHeaders(), body: JSON.stringify({ ch_name: card.name, file_name: c.getCurrentChatId(), avatar_url: card.avatar }) })).json();
            const plain_roundtrip_equal = JSON.stringify(saved.slice(1)) === JSON.stringify(c.chat), canonical_roundtrip_equal = recordSignature(saved.slice(1)) === recordSignature(c.chat);
            return { plain_roundtrip_equal, canonical_roundtrip_equal, messages: c.chat.length, mode: state.mode, encounter: !!state.encounter, fold_ms: t(() => foldChat(c.chat)), structuredClone_ms: t(() => structuredClone(c.chat)), recordSignature_ms: t(() => recordSignature(c.chat)), json_ms: t(() => JSON.stringify(c.chat)),
                heap_mb: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, rendered_mes: document.querySelectorAll('#chat .mes').length };
        });
        log(c.label, 'saves+components', JSON.stringify(row.saves.map(x => x.ms)), JSON.stringify(row.components));
        // (4) complete turns against the zero-latency mock
        row.turns = [];
        const profileThis = String(args.profile || '').split(',').includes(c.label);
        for (let k = 0; k < TURNS; k++) {
            const turnBody = async () => {
            const before = calls.length, wBefore = world.length, nBefore = net.length;
            await page.waitForFunction(() => { const b = document.querySelector('#send_but'); return b && getComputedStyle(b).display !== 'none'; }, null, { timeout: 600000 });
            await page.fill('#send_textarea', REST);
            const lenBefore = await page.evaluate(() => SillyTavern.getContext().chat.length);
            const click = Date.now();
            await page.click('#send_but');
            // done = world job settled for the new reply and the input can be sent again (no stop button, no pending/saving)
            await page.waitForFunction(n => {
                const c = SillyTavern.getContext(), last = c.chat.at(-1);
                const status = document.querySelector('#avereth-action-status')?.textContent || '';
                return c.chat.length >= n && !last.is_user && last.extra?.avereth?.extraction?.status !== 'pending' && getComputedStyle(document.querySelector('#mes_stop')).display === 'none' && !/Speichern|Weltabgleich läuft/.test(status) && !document.querySelector('#send_textarea')?.disabled;
            }, lenBefore + 2, { timeout: Number(args.turnTimeout || 240000), polling: 20 }).catch(async e => {
                const diag = await page.evaluate(() => { const c = SillyTavern.getContext(); return { len: c.chat.length, tail: c.chat.slice(-3).map(m => ({ user: m.is_user, sys: m.is_system, mes: String(m.mes).slice(0, 160), ext: m.extra?.avereth?.extraction?.status, err: m.extra?.avereth?.action_error || null })), stop: getComputedStyle(document.querySelector('#mes_stop')).display, status: document.querySelector('#avereth-action-status')?.textContent || null, disabled: !!document.querySelector('#send_textarea')?.disabled, toasts: [...document.querySelectorAll('.toast')].map(t => t.textContent.slice(0, 200)) }; });
                log(c.label, 'turn timeout', JSON.stringify(diag), JSON.stringify(calls.slice(before).map(x => x.purpose)));
                throw Object.assign(new Error('turn timeout'), { diag });
            });
            const done = Date.now();
            await page.waitForTimeout(300);
            const mine = calls.slice(before).map(x => ({ purpose: x.purpose, after_click_ms: x.at - click, in_chars: x.in_chars }));
            const w = world.slice(wBefore).map(x => ({ after_click_ms: x.at - click, validation_ms: x.extraction_validation_wait_ms, save_readback_ms: x.save_readback_ms, total_ms: x.total_ms, status: x.extraction_status }));
            const last = await page.evaluate(() => { const c = SillyTavern.getContext(), u = c.chat.findLastIndex(m => m.is_user), r = c.chat[u]?.extra?.avereth; return { notice: r?.action_error || null, route: r?.route || null, extraction: c.chat.at(-1)?.extra?.avereth?.extraction?.status || null, messages: c.chat.length }; });
            const reqs = net.slice(nBefore).map(x => ({ api: x.api, after_click_ms: x.at - click, bytes: x.bytes || undefined, content: x.content || undefined, meta: x.meta || undefined }));
            const saves = reqs.filter(x => x.api === 'save');
            return { wall_ms: done - click, calls: mine, world: w, chat_requests: reqs, saves: saves.length, gets: reqs.length - saves.length, distinct_save_contents: new Set(saves.map(x => x.content + x.meta)).size, ...last };
            };
            const t = profileThis && k === TURNS - 1 ? await profiled(page, turnBody).then(p => ({ ...p.value, cpu: { profile_ms: p.profile_ms, self_ms_by_file: p.self_ms_by_file, self_ms_by_function: p.self_ms_by_function } })) : await turnBody();
            row.turns.push(t);
            console.log(c.label, 'turn', k + 1, t.wall_ms, 'ms', JSON.stringify(t.calls.map(x => x.purpose + '@' + x.after_click_ms)));
        }
        } catch (e) { row.error = e.message; row.diag = e.diag || null; log(c.label, 'error', e.message); }
        out.rows.push(row); write();
        console.log(c.label, 'open', row.open_ms, 'saves', (row.saves || []).map(s => s.ms).join('/'), JSON.stringify(row.components));
    }
} finally {
    out.finished = new Date().toISOString(); write();
    await browser.close(); st.kill(); mock.close();
    for (const c of chats) fs.rmSync(path.join(CHATDIR, `${c.name}.jsonl`), { force: true });
}
