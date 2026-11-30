// REVIEW TOOL (reviewer "host-views", independent review of build .275; not part of the product).
// A trimmed copy of tools/st_live/run_c.mjs: the same sandbox guard, card, preset, lorebook, extension copy, mock
// provider (port 5001) and SillyTavern start, but without the base turns and their checks. It only loads archived game
// states (tests/ui/fixtures/scenarios.json.gz, tests/v4/fixtures/user20_270.json.gz) into the campaign chat and lets
// tools/st_live/views_smoke.mjs take screenshots and DOM measurements at several window sizes, or run the interaction
// probes. deviceScaleFactor is 1. Nothing but files under tools/ differs from the accepted product (d853050e).
// Usage: through isolated.mjs of this private copy: node tools/st_live/isolated.mjs --mode views_<part>
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { ENGINE_VERSION } from '../../src/util.js';
import { assertSandbox, outputDir, PORTS } from './sandbox.mjs';
import { viewsSmoke, viewsResponse, viewsDelay } from './views_smoke.mjs';
// round 2 (r2-host-verify): own probes, chosen by AVERETH_R2_PARTS
import { r2Smoke, r2Response, r2Delay } from './r2_verify_smoke.mjs';
const R2PARTS = String(process.env.AVERETH_R2_PARTS || '').split(',').map((x) => x.trim()).filter(Boolean);

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(path.join(require('node:child_process').execSync('npm root -g').toString().trim(), 'playwright'))); }

const ST = process.env.AVERETH_ST_DIR;
assertSandbox(ST);
const ENGINE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
const USER = path.join(ST, 'data/default-user');
const HERE = outputDir(ST, process.env.AVERETH_ST_OUT, path.join(ST, 'avereth_live_views'));
fs.mkdirSync(HERE, { recursive: true });
const CARD = 'Avereth V4';
const WORLD = 'Avereth World Lore v0.14';
const PRESET = 'Avereth Narrator V4';
const DUMMY_KEY = 'smoke-not-a-real-key';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PARTS = String(process.env.AVERETH_VIEWS_PARTS || '').split(',').map((x) => x.trim()).filter(Boolean);

// ------------------------------------------------------------------------------------------------ setup (as run_c.mjs)
const contract = fs.readFileSync(path.join(ENGINE, 'content/narrator/Avereth_Narrator_Contract_v4.txt'), 'utf8');
const first = 'SYSTEM INITIALIZATION COMPLETE\n\n`Location: Public roadside verge outside Alderwatch, Valedorn Crown`\n\nCHARACTER CREATION — STEP 1/2: choose a Base Class (Warrior, Mage, Rogue).';
const card = {
    spec: 'chara_card_v2', spec_version: '2.0',
    name: CARD, description: contract, personality: '', scenario: '', first_mes: first, mes_example: '',
    data: { name: CARD, description: contract, personality: '', scenario: '', first_mes: first, mes_example: '', creator_notes: 'Prototype C smoke', system_prompt: '', post_history_instructions: '', alternate_greetings: [], tags: [], creator: '', character_version: '', extensions: { world: WORLD } },
};
const crcTable = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (buf) => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type, 'latin1'), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(1, 0); ihdr.writeUInt32BE(1, 4); ihdr[8] = 8; ihdr[9] = 6;
fs.writeFileSync(path.join(USER, `characters/${CARD}.png`), Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr),
    chunk('tEXt', Buffer.concat([Buffer.from('chara\0', 'latin1'), Buffer.from(Buffer.from(JSON.stringify(card), 'utf8').toString('base64'), 'latin1')])),
    chunk('IDAT', zlib.deflateSync(Buffer.from([0, 60, 60, 90, 255]))), chunk('IEND', Buffer.alloc(0)),
]));
fs.rmSync(path.join(USER, 'chats', CARD), { recursive: true, force: true }); // a fresh campaign chat
fs.copyFileSync(path.join(ENGINE, 'lorebook/Avereth_World_Lore_v0.14.json'), path.join(USER, 'worlds', `${WORLD}.json`));
fs.copyFileSync(path.join(ENGINE, `presets/${PRESET}.json`), path.join(USER, `OpenAI Settings/${PRESET}.json`));
const ext = path.join(USER, 'extensions/avereth-engine');
fs.rmSync(ext, { recursive: true, force: true });
fs.mkdirSync(ext, { recursive: true });
for (const f of ['index.js', 'manifest.json', 'style.css']) fs.copyFileSync(path.join(ENGINE, f), path.join(ext, f));
for (const d of ['src', 'content', 'regex']) fs.cpSync(path.join(ENGINE, d), path.join(ext, d), { recursive: true });
// (no rules.pulse.force here: the installed copy is the product as it is)
const settingsFile = path.join(USER, 'settings.json');
const settings = JSON.parse(fs.readFileSync(settingsFile, 'utf8'));
settings.firstRun = false;
settings.username = 'Alaric';
settings.oai_settings.prompt_order = JSON.parse(fs.readFileSync(path.join(ENGINE, `presets/${PRESET}.json`))).prompt_order;
Object.assign(settings.oai_settings, { openai_max_context: 32000, openai_max_tokens: 1200, max_context_unlocked: true });
if (settings.extension_settings) delete settings.extension_settings.avereth;
fs.writeFileSync(settingsFile, JSON.stringify(settings, null, 4));
// the views change SillyTavern's chat width and theme colours through the page: the settings file is put back as it
// stands now when the run ends, so the sandbox is left as the stage smokes leave it
const settingsAtStart = fs.readFileSync(settingsFile, 'utf8');
const secretsFile = path.join(USER, 'secrets.json');
const secretsBefore = fs.existsSync(secretsFile) ? fs.readFileSync(secretsFile, 'utf8') : null;
fs.writeFileSync(secretsFile, JSON.stringify({ api_key_custom: [{ id: 'smoke', value: DUMMY_KEY, label: 'smoke', active: true }], _migrated: [] }, null, 4));

// ------------------------------------------------------------------------------------------------ mock provider
const calls = [];
let activeUnits = 0, peakUnits = 0, capacityRejections = 0;
const mock = http.createServer(async (req, res) => {
    if (req.url.endsWith('/models')) { res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ object: 'list', data: [{ id: 'mock-narrator', object: 'model' }] })); return; }
    if (activeUnits + 4 > 4) { capacityRejections++; res.writeHead(429, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: { code: 'concurrency_limit_exceeded', message: 'four capacity units in use' } })); return; }
    activeUnits += 4; peakUnits = Math.max(peakUnits, activeUnits);
    try {
        let body = '';
        for await (const c of req) body += c;
        const j = JSON.parse(body || '{}');
        const msgs = j.messages || [];
        const system = String(msgs[0]?.content || '');
        const lastUser = String([...msgs].reverse().find((m) => m.role === 'user')?.content || '');
        let purpose = 'narrator', text, delay = 0;
        if (system.startsWith('You are the intent planner') || (system.startsWith('You are the command interpreter') && system.includes('Actions with skills, in fights and on things'))) { purpose = 'plan'; text = JSON.stringify({ commands: [] }); }
        else if (system.startsWith('Decide for the named NPC alone')) { purpose = 'party_decision'; text = JSON.stringify({}); }
        else if (system.startsWith('You are the command interpreter')) { purpose = 'interpret'; text = JSON.stringify({ commands: [] }); }
        else if (system.includes('Intro eligible body-plan ids')) { purpose = 'board'; text = '{}'; }
        else if (system.startsWith('You read one reply')) { purpose = 'extract'; text = JSON.stringify({ scene: 'here', expected: {}, deltas: [] }); delay = 300; }
        else text = 'The world waits. Lamplight shifts over worn stone, and somewhere a door closes; nobody presses him for an answer.';
        text = r2Response(purpose, j) ?? viewsResponse(purpose, j) ?? text;
        const all = JSON.stringify(msgs);
        if (purpose === 'narrator' && lastUser.includes('VIEW_SLOW')) delay = 3500;
        const slowStream = purpose === 'narrator' && lastUser.includes('VIEW_STREAM');
        if (slowStream) text = Array.from({ length: 40 }, (_, i) => `Sentence ${i + 1} of a long streamed reply rolls slowly across the hall.`).join(' ');
        if (purpose === 'extract' && all.includes('VIEW_WORLD_SLOW')) delay = 2500;
        delay = Math.max(delay, viewsDelay(purpose), r2Delay(purpose));
        const physical = { purpose, at: Date.now(), auth: req.headers.authorization || null, stream: !!j.stream, temperature: j.temperature, model: j.model, n: msgs.length, lastUser: lastUser.slice(-160) };
        calls.push(physical);
        const began = performance.now();
        res.once('close', () => { physical.durationMs = Math.round(performance.now() - began); physical.finished = res.writableFinished; });
        if (delay) await sleep(delay);
        if (j.stream) {
            res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive' });
            for (let i = 0; i < text.length; i += 24) {
                res.write(`data: ${JSON.stringify({ id: 'c', object: 'chat.completion.chunk', created: 0, model: 'mock-narrator', choices: [{ index: 0, delta: { content: text.slice(i, i + 24) }, finish_reason: null }] })}\n\n`);
                await sleep(slowStream ? 60 : (viewsDelay('streamChunkMs') || r2Delay('streamChunkMs') || 5));
            }
            res.write(`data: ${JSON.stringify({ id: 'c', object: 'chat.completion.chunk', created: 0, model: 'mock-narrator', choices: [{ index: 0, delta: {}, finish_reason: 'stop' }] })}\n\n`);
            res.end('data: [DONE]\n\n');
        } else {
            res.writeHead(200, { 'content-type': 'application/json' });
            res.end(JSON.stringify({ id: 'c', object: 'chat.completion', created: 0, model: 'mock-narrator', choices: [{ index: 0, message: { role: 'assistant', content: text }, finish_reason: 'stop' }], usage: { prompt_tokens: 1, completion_tokens: 1 } }));
        }
    } finally { activeUnits -= 4; }
});
await new Promise((r) => mock.listen(PORTS.mock, '127.0.0.1', r));

// ------------------------------------------------------------------------------------------------ SillyTavern
const st = spawn(process.execPath, ['server.js', '--port', String(PORTS.st), '--browserLaunchEnabled', 'false'], { cwd: ST, stdio: ['ignore', 'pipe', 'pipe'] });
let stOut = '';
st.stdout.on('data', (d) => { stOut += d; });
st.stderr.on('data', (d) => { stOut += d; });
for (let i = 0; i < 120 && !/listening on/.test(stOut); i++) await sleep(500);
if (!/listening on/.test(stOut) || st.exitCode !== null) {
    console.error(`The SillyTavern of this sandbox did not start on port ${PORTS.st}; nothing is driven.\n${stOut.slice(-1500)}`);
    try { st.kill(); } catch {}
    await new Promise((resolve) => mock.close(resolve));
    process.exit(1);
}

const browser = await chromium.launch({ executablePath: process.env.AVERETH_CHROMIUM_EXECUTABLE || undefined });
const page = await browser.newPage({ viewport: { width: 1180, height: 900 }, deviceScaleFactor: 1 });
const pageErrors = [], consoleErrors = [], consoleWarnings = [], failedRequests = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') fs.appendFileSync(path.join(HERE, 'browser.log'), `${new Date().toISOString()} ${m.type()}: ${m.text()}\n`); });
page.on('pageerror', (e) => { fs.appendFileSync(path.join(HERE, 'browser.log'), `${new Date().toISOString()} pageerror: ${e.stack || e.message}\n`); pageErrors.push({ at: Date.now(), text: `${e.message} ${String(e.stack || '').split('\n').slice(1, 4).join(' ')}` }); });
page.on('console', (m) => {
    if (m.type() === 'error') (/favicon|Failed to load resource/.test(m.text()) ? failedRequests : consoleErrors).push({ at: Date.now(), text: `${m.text()} @ ${m.location()?.url?.split('/').pop()}:${m.location()?.lineNumber}` });
    else if (m.type() === 'warning') consoleWarnings.push({ at: Date.now(), text: m.text().slice(0, 300) });
});
let result = null, failure = null;
try {
    await page.goto(`http://127.0.0.1:${PORTS.st}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('dialog[open]', { timeout: 15000 }).catch(() => {});
    await page.evaluate(() => {
        const d = document.querySelector('dialog[open]');
        if (!d) return;
        const ta = d.querySelector('textarea, input[type="text"]');
        if (ta) { ta.value = 'Alaric'; ta.dispatchEvent(new Event('input', { bubbles: true })); }
        d.querySelector('.popup-button-ok')?.click();
    });
    await page.waitForFunction(() => window.SillyTavern?.getContext?.()?.characters?.length > 0, null, { timeout: 60000 });
    await page.waitForTimeout(1500);
    await page.evaluate(() => document.querySelectorAll('dialog[open] .popup-button-ok, dialog[open] .popup-button-cancel').forEach((b) => b.click()));
    await page.waitForLoadState('networkidle');
    await page.evaluate((mockUrl) => {
        if ($('#main_api').val() !== 'openai') $('#main_api').val('openai').trigger('change');
        if ($('#chat_completion_source').val() !== 'custom') $('#chat_completion_source').val('custom').trigger('change');
        if ($('#custom_api_url_text').val() !== mockUrl) $('#custom_api_url_text').val(mockUrl).trigger('input');
        if ($('#custom_model_id').val() !== 'mock-narrator') $('#custom_model_id').val('mock-narrator').trigger('input');
        SillyTavern.getContext().saveSettingsDebounced();
    }, `http://127.0.0.1:${PORTS.mock}/v1`);
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => { if (SillyTavern.getContext().onlineStatus === 'no_connection') $('#api_button_openai').trigger('click'); });
    await page.waitForFunction(() => SillyTavern.getContext().onlineStatus && SillyTavern.getContext().onlineStatus !== 'no_connection', null, { timeout: 30000 });
    await page.waitForLoadState('networkidle');
    await page.evaluate((name) => {
        const opt = [...document.querySelectorAll('#settings_preset_openai option')].find((o) => o.textContent === name);
        if (!opt) throw new Error(`no Chat Completion preset "${name}"`);
        if ($('#settings_preset_openai').val() !== opt.value) $('#settings_preset_openai').val(opt.value).trigger('change');
    }, PRESET);
    await page.waitForTimeout(1500);
    const chid = await page.evaluate((name) => SillyTavern.getContext().characters.findIndex((c) => c.name === name), CARD);
    await page.evaluate(async (id) => { await SillyTavern.getContext().selectCharacterById(String(id)); }, chid);
    await page.waitForFunction(() => SillyTavern.getContext().chat.length >= 1, null, { timeout: 30000 });
    await page.waitForTimeout(1500);

    const extraction = () => page.evaluate(() => {
        const chat = SillyTavern.getContext().chat;
        const i = chat.findLastIndex((m) => !m.is_user && !m.is_system);
        return chat[i]?.extra?.avereth?.extraction?.status || null;
    });
    const idle = async () => {
        let quiet = null;
        for (let i = 0; i < 600; i++) {
            const busy = await page.evaluate(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none');
            if (busy || (await extraction()) === 'pending') quiet = null;
            else quiet ??= Date.now();
            if (quiet !== null && Date.now() - quiet >= 1000) return;
            await page.waitForTimeout(100);
        }
        throw new Error('SillyTavern did not finish generation/extraction');
    };
    const errors = () => ({ page: pageErrors.length, console: consoleErrors.length, failedRequests: failedRequests.length, warnings: consoleWarnings.length });
    result = R2PARTS.length ? await r2Smoke({ page, idle, calls, out: HERE, parts: R2PARTS }) : await viewsSmoke({ page, idle, calls, out: HERE, parts: PARTS, errors, card: CARD, chatDir: path.join(USER, 'chats', CARD), lists: { pageErrors, consoleErrors, failedRequests, consoleWarnings } });
} catch (error) {
    failure = String(error?.stack || error);
    const screen = await page.evaluate(() => ({ url: location.href, text: document.body.innerText.slice(-4000) })).catch(() => null);
    await page.screenshot({ path: path.join(HERE, 'failure.png'), fullPage: false }).catch(() => {});
    fs.writeFileSync(path.join(HERE, 'failure.json'), JSON.stringify({ error: failure, screen, pageErrors, consoleErrors }, null, 2));
} finally {
    await browser.close();
    const closed = new Promise((resolve) => st.once('close', resolve));
    st.kill(); await closed;
    await new Promise((resolve) => mock.close(resolve));
    if (secretsBefore === null) fs.rmSync(secretsFile, { force: true }); else fs.writeFileSync(secretsFile, secretsBefore);
    fs.writeFileSync(settingsFile, settingsAtStart);
}

const checks = { viewsRan: !!result && !failure, ...(result?.checks || {}), noPageErrors: pageErrors.length === 0 && consoleErrors.length === 0 };
fs.writeFileSync(path.join(HERE, 'result.json'), JSON.stringify({ engine: ENGINE_VERSION, parts: PARTS, checks, failure, calls: calls.map((c) => ({ purpose: c.purpose, ms: c.durationMs, stream: c.stream, n: c.n, lastUser: c.lastUser.slice(-80) })), capacity: { peakUnits, capacityRejections },
    pageErrors: [...pageErrors, ...consoleErrors].map((e) => e.text), failedRequests: failedRequests.map((e) => e.text), consoleWarnings: consoleWarnings.length }, null, 1));
console.log(JSON.stringify(checks, null, 1));
console.log(JSON.stringify({ parts: PARTS, calls: calls.length, pageErrors: pageErrors.map((e) => e.text).slice(0, 8), consoleErrors: consoleErrors.map((e) => e.text).slice(0, 8), failure }, null, 1));
console.log(Object.values(checks).every(Boolean) ? 'LIVE SILLYTAVERN SMOKE C: OK' : 'LIVE SILLYTAVERN SMOKE C: FAILED');
process.exit(Object.values(checks).every(Boolean) ? 0 : 1);
