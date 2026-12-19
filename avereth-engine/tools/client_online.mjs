#!/usr/bin/env node
// The standalone client in a real browser against a real model. PAID: the narrated turns call the endpoint.
//
//   node tools/client_online.mjs --endpoint http://127.0.0.1:8598/v1/chat/completions --out <dir> [--model z-ai/glm-5.3-flash]
//
// The local server (client/serve.mjs) is started with that endpoint as its upstream and a placeholder key: point it at a
// metering proxy that adds the real key and enforces a budget. The client keeps its default settings (as a player gets
// them). Played: a new campaign, creation, free text, the guild loop with the Now bar keys, a talk, "Narrate again",
// a narration stopped with Escape, a reload with Continue. Recorded: per step the wall time, the time until the first
// story words were visible, the session telemetry, page errors, failed requests, and screenshots.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlaywright, chromiumPath } from './st_live/live/driver.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d = null) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const endpoint = arg('--endpoint');
if (!endpoint) { console.error('--endpoint is required (a metering proxy); this tool makes paid calls'); process.exit(2); }
const OUT = path.resolve(arg('--out', 'client_online_out'));
const MODEL = arg('--model', 'z-ai/glm-5.3-flash');
const SEED = Number(arg('--seed', 5));
fs.mkdirSync(OUT, { recursive: true });

const saves = fs.mkdtempSync(path.join(os.tmpdir(), 'avereth-online-'));
const env = { ...process.env };
for (const k of Object.keys(env)) if (/API_KEY|LLM_KEY|OPENROUTER/i.test(k)) delete env[k];
Object.assign(env, { AVERETH_LLM_ENDPOINT: endpoint, AVERETH_LLM_KEY: 'placeholder-the-proxy-adds-the-key', AVERETH_MODEL_NARRATOR: MODEL, AVERETH_MODEL_PLANNER: MODEL, AVERETH_MODEL_EXTRACTOR: MODEL });
const port = 18500 + Math.floor(Math.random() * 400);
const child = spawn(process.execPath, ['client/serve.mjs', '--port', String(port), '--saves', saves, '--no-open'], { cwd: ROOT, env, stdio: ['ignore', 'pipe', 'pipe'] });
const url = `http://127.0.0.1:${port}/`;
let status = null;
for (let i = 0; i < 60 && !status; i++) {
    try { const r = await fetch(`${url}api/status`, { headers: { 'X-Avereth-Client': '1' } }); if (r.ok) status = await r.json(); } catch { await new Promise((r) => setTimeout(r, 100)); }
}
if (!status?.llm?.configured) { child.kill(); throw new Error('server did not start with a model'); }

const pw = loadPlaywright();
const browser = await pw.chromium.launch({ executablePath: chromiumPath(pw.chromium) });
const steps = [], errors = [], failed = [];
let shot = 0;
try {
    const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
    p.on('response', (r) => { if (r.status() >= 400) failed.push(`HTTP ${r.status()} ${new URL(r.url()).pathname}`); });
    const snap = async (name) => p.screenshot({ path: path.join(OUT, `${String(++shot).padStart(2, '0')}_${name}.png`) });
    const S = (fn, a) => p.evaluate(fn, a);
    const idle = (timeout = 240000) => p.waitForFunction(() => globalThis.avereth.game.session.status === 'idle' && !globalThis.avereth.game.session.worldPending() && globalThis.avereth.game.session.queued === 0, null, { timeout, polling: 100 });
    // the moment the story's first words are on screen (the narration row of the journal has text)
    const firstWords = () => p.waitForFunction(() => {
        const s = globalThis.avereth.game.session;
        const last = s.chat.at(-1);
        return s.status === 'narrating' && last && !last.is_user && (last.mes || '').trim().length > 0
            && [...document.querySelectorAll('#chat .avc-entry')].some((e) => e.textContent.includes((last.mes || '').trim().slice(0, 12)));
    }, null, { timeout: 240000, polling: 50 }).then(() => true, () => false);
    async function step(name, act, { watchStream = true, shotName = null } = {}) {
        const k = await S(() => globalThis.avereth.game.session.telemetry.length);
        const t0 = Date.now();
        await act();
        let seen = null;
        if (watchStream) {
            const narrating = await p.waitForFunction(() => ['narrating', 'idle'].includes(globalThis.avereth.game.session.status), null, { timeout: 120000, polling: 50 }).then(() => S(() => globalThis.avereth.game.session.status));
            if (narrating === 'narrating' && await firstWords()) { seen = Date.now() - t0; if (shotName) await snap(`${shotName}_stream`); }
        }
        await idle();
        const wall = Date.now() - t0;
        const t = await S((k0) => globalThis.avereth.game.session.telemetry.slice(k0).map((x) => ({ action: x.action, calls_by_role: x.calls_by_role, first_text_ms: x.first_text_ms ?? null, narration_ms: x.narration_ms ?? null, total: x.total })), k);
        const notices = await S(() => globalThis.avereth.game.session.notices().map((n) => `${n.kind}: ${n.text}`.slice(0, 200)));
        // the world reading of the told reply (the record of the reply this step produced)
        const world = await S((k0) => {
            const s = globalThis.avereth.game.session;
            const rows = s.telemetry.slice(k0).filter((x) => Number.isInteger(x.reply));
            return rows.map((x) => { const e = s.chat[x.reply]?.extra?.avereth?.extraction; return e ? { status: e.status, partial: !!e.partial, emergency: !!e.emergency, ms: e.ms ?? null, world_ms: x.world_ms ?? null, calls: (e.llm || []).map((c) => `${c.purpose}:${c.finish}:${c.completion}/${c.reasoning}`) } : null; }).filter(Boolean);
        }, k);
        const row = { step: name, wall_ms: wall, first_words_on_screen_ms: seen, telemetry: t, world, notices, at: await S(() => globalThis.avereth.game.session.state().scene?.at) };
        steps.push(row);
        console.log(`${name.padEnd(30)} ${String(wall).padStart(6)} ms first words ${seen ?? '-'} ${JSON.stringify(t.map((x) => [x.action, x.calls_by_role]))}${world.length ? ' world ' + world.map((w) => `${w.status}${w.partial ? '/partial' : ''}${w.emergency ? '/emergency' : ''}`).join(',') : ''}${notices.length ? ' ! ' + notices.join(' | ').slice(0, 200) : ''}`);
        if (shotName) await snap(shotName);
        return row;
    }
    const say = (t) => async () => { await p.fill('#send_textarea', t); await p.press('#send_textarea', 'Enter'); };
    const entryIndex = (re) => S((src) => globalThis.avereth.game.now.entries().findIndex((e) => !e.disabled && new RegExp(src, 'i').test(`${e.id} ${e.label}`)), re.source);
    const has = async (re) => (await entryIndex(re)) >= 0;
    const press = async (name, re, o) => {
        const i = await entryIndex(re);
        if (i < 0) return null;
        return step(name, async () => { await S(() => document.activeElement?.blur()); await p.keyboard.press(String(i + 1)); }, o);
    };

    await p.goto(`${url}?seed=${SEED}`);
    await p.waitForSelector('body[data-ready=true]', { timeout: 30000 });
    const modeNote = await p.textContent('#avc-mode-note');
    await snap('title');
    await p.click('#avc-new-open');
    await p.click('label.avc-town:has-text("Glassmere")');
    await p.click('#avc-new button[type=submit]');
    await p.waitForSelector('#avc-game:not([hidden])', { timeout: 20000 });
    const badgeOffline = await p.$('.avc-badge:has-text("Offline")');
    await step('class Warrior', say('Warrior'), { watchStream: false });
    await step('style', say('Bell Ward: Heavy Slash + Guard'), { watchStream: false });
    await step('free text: look around', say('I look around the square and listen to what the people nearby are talking about.'), { shotName: 'free_text' });
    await press('go guild hall', /^go:.*guild/, { shotName: 'guild_first_visit' });
    await press('register', /guild:register/);
    if (!await has(/guild:accept/)) await press('board', /guild:board/);
    await press('accept hunt', /guild:accept.*hunt/);
    for (let i = 0; i < 5 && !await has(/^hunt:|^fight:/); i++) await press(`walk ${i + 1}`, /^go:/);
    for (let i = 0; i < 5 && !await has(/^fight:/); i++) await press(`hunt ${i + 1}`, /^hunt:/);
    for (let i = 0; i < 12 && await has(/^fight:/); i++) await press(`fight ${i + 1}`, /^fight:/, { shotName: i === 0 ? 'fight' : null });
    for (let i = 0; i < 5 && !await has(/turnin/); i++) await press(`back ${i + 1}`, /^go:.*guild|^go:/, { shotName: i === 0 ? 'back' : null });
    await press('turn in', /turnin/, { shotName: 'turn_in' });
    await step('free text: talk', say('I ask the clerk at the desk whether there is other work for someone like me.'), { shotName: 'talk' });
    // "Narrate again" from the journal's own control on the last story row
    const again = await p.$('#chat .avc-entry:last-of-type button:has-text("Narrate again"), #chat button[data-act="renarrate"]');
    if (again) await step('narrate again (button)', () => again.click(), { shotName: 'narrate_again' });
    else await step('narrate again (session)', () => S(() => globalThis.avereth.game.session.renarrate()));
    // Escape stops a narration as soon as its first words show
    const len0 = await S(() => globalThis.avereth.game.session.chat.length);
    const stopRow = await step('free text: stopped (Escape)', async () => {
        await say('I take a seat on a bench and watch who comes and goes.')();
        await firstWords();
        await p.keyboard.press('Escape');
    }, { watchStream: false, shotName: 'stopped' });
    const afterStop = await S(() => { const s = globalThis.avereth.game.session; return { length: s.chat.length, last_user: !!s.chat.at(-1)?.is_user, stop_hidden: document.getElementById('avc-stop').hidden }; });
    // reload: Continue opens the save at the same revision, no warning
    const before = await S(() => { const s = globalThis.avereth.game.session; return { rev: s.meta.rev, fp: s.meta.fingerprint, len: s.chat.length, id: s.meta.id }; });
    await p.reload();
    await p.waitForSelector('body[data-ready=true]', { timeout: 30000 });
    await p.click('#avc-continue');
    await p.waitForSelector('#avc-game:not([hidden])', { timeout: 20000 });
    await idle();
    const after = await S(() => { const s = globalThis.avereth.game.session; return { rev: s.meta.rev, fp: s.meta.fingerprint, len: s.chat.length, id: s.meta.id, warnings: s.notices().filter((n) => n.kind === 'warning').length }; });
    await snap('after_reload');
    const facts = await S(() => {
        const s = globalThis.avereth.game.session;
        const st = s.state();
        return { level: st.entities.pc.sheet.level, gold: st.entities.pc.sheet.gold, at: st.scene?.at, turns: s.chat.filter((m) => m.is_user).length };
    });
    const worlds = steps.flatMap((r) => r.world);
    const exhausted = worlds.flatMap((w) => w.calls).filter((c) => { const [, finish, used] = c.split(':'); const [completion, reasoning] = used.split('/').map(Number); return finish === 'length' && reasoning >= completion * 0.98; }).length;
    const world = { read: worlds.length, applied: worlds.filter((w) => w.status === 'applied').length, failed: worlds.filter((w) => w.status === 'failed').length, partial: worlds.filter((w) => w.partial).length, emergency: worlds.filter((w) => w.emergency).length, exhausted };
    const summary = { when: new Date().toISOString(), model: MODEL, seed: SEED, modeNote, offlineBadge: !!badgeOffline, world, steps, stop: { row: stopRow, len0, afterStop }, reload: { before, after, same: before.fp === after.fp && before.len === after.len }, facts, errors, failed };
    fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify(summary, null, 2));
    const chat = await S(() => globalThis.avereth.game.session.chat);
    fs.writeFileSync(path.join(OUT, 'chat.jsonl'), chat.map((m) => JSON.stringify(m)).join('\n') + '\n');
    console.log(JSON.stringify({ modeNote, offlineBadge: !!badgeOffline, world, stop: summary.stop.afterStop, reload: summary.reload, facts, errors, failed }, null, 2));
    if (exhausted) { console.error('FAIL: a world reading spent its whole budget on reasoning (no reasoning effort reached the model?)'); process.exitCode = 1; }
} finally {
    await browser.close();
    child.kill();
}
