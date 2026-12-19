// The standalone client in a real browser, offline (no key: the server is started without any provider variable):
// a new campaign, creation, a typed command, then the core loop with the Now bar's digit keys only, and the readability floor of what it
// shows (text >= 14 px, controls >= 44 px high).
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ROOT } from '../helpers.js';
import { testBrowser, skip } from '../helpers/browser.js';

async function server() {
    const saves = fs.mkdtempSync(path.join(os.tmpdir(), 'avereth-e2e-'));
    const env = { ...process.env };
    for (const k of Object.keys(env)) if (/API_KEY|LLM_KEY|OPENROUTER/i.test(k)) delete env[k];
    const port = 18000 + Math.floor(Math.random() * 2000);
    const child = spawn(process.execPath, ['client/serve.mjs', '--port', String(port), '--saves', saves, '--no-open'], { cwd: ROOT, env, stdio: ['ignore', 'pipe', 'pipe'] });
    const url = `http://127.0.0.1:${port}/`;
    for (let i = 0; i < 50; i++) {
        try { const r = await fetch(`${url}api/status`, { headers: { 'X-Avereth-Client': '1' } }); if (r.ok) return { url, child, saves, status: await r.json() }; } catch {}
        await new Promise((r) => setTimeout(r, 100));
    }
    child.kill();
    throw new Error('server did not start');
}

test('offline client: create a hero and play the guild loop with the Now bar keys alone', { skip, timeout: 120000 }, async () => {
    const srv = await server();
    const browser = await testBrowser();
    try {
        assert.equal(srv.status.llm.configured, false, 'no model is reachable: nothing here can cost anything');
        const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
        const errors = [];
        p.on('pageerror', (e) => errors.push(e.message));
        p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
        p.on('response', (r) => { if (r.status() >= 400) errors.push(`HTTP ${r.status()} ${new URL(r.url()).pathname}`); });
        // a fixed world (?seed): the loop below needs one hunt and one fight; another world may need more of either
        await p.goto(`${srv.url}?seed=5`);
        await p.waitForSelector('body[data-ready=true]', { timeout: 30000 });
        await p.click('#avc-new-open');
        await p.click('label.avc-town:has-text("Glassmere")');
        await p.click('#avc-new button[type=submit]');
        await p.waitForSelector('#avc-game:not([hidden])', { timeout: 20000 });
        const idle = () => p.waitForFunction(() => globalThis.avereth.game.session.status === 'idle' && !globalThis.avereth.game.session.worldPending(), null, { timeout: 20000 });
        const say = async (t) => { await p.fill('#send_textarea', t); await p.press('#send_textarea', 'Enter'); await idle(); };
        await say('Warrior');
        await say('Bell Ward: Heavy Slash + Guard');
        // offline free text: refused at the input, nothing enters the story
        const before = await p.evaluate(() => globalThis.avereth.game.session.chat.length);
        await p.fill('#send_textarea', 'I ask the guard about the road.');
        await p.press('#send_textarea', 'Enter');
        await p.waitForSelector('#avc-input-hint:not([hidden])');
        assert.equal(await p.evaluate(() => globalThis.avereth.game.session.chat.length), before, 'no story row for a refused input');
        assert.ok(await p.evaluate(() => globalThis.avereth.game.host.composer.hub.active()), 'a refused input closes no pane');
        await p.fill('#send_textarea', '');
        let keys = 0;
        const press = async (re) => {
            const i = await p.evaluate((src) => globalThis.avereth.game.now.entries().findIndex((e) => !e.disabled && new RegExp(src, 'i').test(`${e.id} ${e.label}`)), re.source);
            if (i < 0) return false;
            await p.evaluate(() => document.activeElement?.blur());
            await p.keyboard.press(String(i + 1)); keys++;
            await p.waitForTimeout(60); await idle();
            return true;
        };
        const has = (re) => p.evaluate((src) => globalThis.avereth.game.now.entries().some((e) => !e.disabled && new RegExp(src, 'i').test(`${e.id} ${e.label}`)), re.source);
        // offline typed command: the action catalog reads it and plays the walk (no model, no refusal)
        await say('go to the guild hall');
        assert.match(await p.evaluate(() => globalThis.avereth.game.session.state().scene.at), /guild/, 'the typed command walked there');
        assert.match(await p.textContent('#avc-input-hint'), /→/, 'the input says what the text was read as');
        assert.ok(await press(/guild:register/), 'register');
        if (!await has(/guild:accept/)) await press(/guild:board/);
        assert.ok(await press(/guild:accept.*hunt/), 'accept a hunt');
        for (let i = 0; i < 4 && !await has(/^hunt:|^fight:/); i++) await press(/^go:/);
        for (let i = 0; i < 5 && !await has(/^fight:/); i++) await press(/^hunt:/);
        for (let i = 0; i < 10 && await has(/^fight:/); i++) await press(/^fight:/);
        for (let i = 0; i < 4 && !await has(/turnin/); i++) await press(/^go:.*guild/);
        assert.ok(await press(/turnin/), 'turn the contract in');
        const facts = await p.evaluate(() => {
            const s = globalThis.avereth.game.session;
            const visible = [...document.querySelectorAll('#chat .avc-entry')].filter((e) => e.offsetParent);
            return {
                level: s.state().entities.pc.sheet.level,
                calls: s.telemetry.reduce((n, t) => n + Object.keys(t.calls_by_role).length + (t.calls || 0), 0),
                hashRows: visible.filter((e) => /(^|\s)#(equip|unequip|rest|quiver|use|pay|practice)\b/.test(e.textContent)).length,
                rounds: document.querySelectorAll('#chat .avc-round li').length,
                saved: s.meta.rev,
            };
        });
        assert.ok(facts.level >= 2, `level ${facts.level}`);
        assert.equal(facts.calls, 0, 'zero model calls');
        assert.equal(facts.hashRows, 0, "no raw '#' command rows in the story");
        assert.ok(facts.rounds >= 2, 'the fight is shown as a round card');
        assert.ok(keys <= 20, `${keys} keys`);
        // a pane choice sent with Enter is the engine's own sentence (generated), so a walk to a visited place stays local
        await p.evaluate(() => globalThis.avereth.game.host.composer.hub.select('travel'));
        await p.click('#avereth-travel button[data-avereth-travel]:has(.av-tag-visited)');
        // (and a turn re-renders only the entries it touches, not the whole log)
        await p.evaluate(() => {
            globalThis.__changed = new Set();
            globalThis.__obs = new MutationObserver((rs) => { for (const r of rs) { const a = r.target.closest?.('article.avc-entry'); if (a) globalThis.__changed.add(a.dataset.index); } });
            globalThis.__obs.observe(document.getElementById('chat'), { childList: true, subtree: true });
        });
        await p.focus('#send_textarea');
        await p.keyboard.press('Enter');
        await p.waitForTimeout(60); await idle();
        const touched = await p.evaluate(() => { globalThis.__obs.disconnect(); return [...globalThis.__changed].length; });
        const entries = await p.evaluate(() => document.querySelectorAll('#chat article.avc-entry').length);
        assert.ok(touched <= 4, `${touched} of ${entries} entries re-rendered by one turn`);
        const walk = await p.evaluate(() => {
            const s = globalThis.avereth.game.session;
            const u = s.chat.findLast((m) => m.is_user);
            return { generated: u.extra?.avereth_action_input?.generated, action: s.telemetry.at(-1).action };
        });
        assert.equal(walk.generated, true, 'Enter keeps the GUI choice generated');
        assert.equal(walk.action, 'receipt', 'the walk to a visited place is local');
        // one press, one turn: a double click on a Now bar button books one rest, not two
        const rests = () => p.evaluate(() => globalThis.avereth.game.session.chat.filter((m) => m.is_user && /^#rest\b/.test(m.mes)).length);
        const restKey = await p.evaluate(() => globalThis.avereth.game.now.entries().findIndex((e) => !e.disabled && /^rest:/.test(e.id)));
        assert.ok(restKey >= 0, 'rest is on the Now bar');
        const before2 = await rests();
        await p.dblclick(`#avc-now button[data-i="${restKey}"]`);
        await p.waitForTimeout(60); await idle();
        assert.equal(await rests(), before2 + 1, 'a double click books one rest');
        // the engine's fragments taken from a display text: an allowlist, nothing that runs; the reply's own text is no source
        const frag = await p.evaluate(async () => {
            const { engineFragments } = await import('/client/journal.js');
            const bad = '<div class="avereth-board"><img src=x onerror="window.__x=1"><button type="button" data-avereth-quest="q" onclick="window.__x=2">Accept</button><a href="javascript:void 0">x</a><script>window.__x=3</script></div>';
            const mes = `The clerk smiles. ${'<div class="avereth-board"><button data-avereth-quest="fake">Accept</button></div>'}`;
            return { board: engineFragments(bad, { last: true }), reply: engineFragments(`${mes}\n${'<div class="avereth-clarify-options"><button type="button" data-avereth-draft="a">A</button></div>'}`, { last: true, mes }), x: globalThis.__x ?? null };
        });
        assert.doesNotMatch(frag.board, /onerror|onclick|<img|<script|<a\b/i);
        assert.match(frag.board, /data-avereth-quest="q"/);
        assert.doesNotMatch(frag.reply, /fake/, "a board inside the reply's own text is not taken");
        assert.match(frag.reply, /data-avereth-draft="a"/);
        assert.equal(frag.x, null);
        // readability floor of everything visible now
        const small = await p.evaluate(() => {
            const out = { text: [], controls: [] };
            for (const el of document.querySelectorAll('#avc-game *')) {
                if (!el.offsetParent || el.closest('[hidden]')) continue;
                const cs = getComputedStyle(el);
                const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
                if (own && parseFloat(cs.fontSize) < 14) out.text.push(`${el.tagName}.${el.className} ${cs.fontSize}`);
                if (el.matches('button, select, input:not([type=checkbox]):not([type=radio]), summary') && el.getBoundingClientRect().height < 43.5) out.controls.push(`${el.tagName}.${el.className}#${el.id} ${Math.round(el.getBoundingClientRect().height)}px`);
            }
            return { text: [...new Set(out.text)].slice(0, 12), controls: [...new Set(out.controls)].slice(0, 12) };
        });
        assert.deepEqual(small.text, [], 'no visible text under 14 px');
        assert.deepEqual(small.controls, [], 'no visible control under 44 px');
        // the save on the server loads to the same world
        const id = await p.evaluate(() => globalThis.avereth.game.session.meta.id);
        const saved = JSON.parse(fs.readFileSync(path.join(srv.saves, `${id}.json`), 'utf8'));
        assert.equal(saved.meta.fingerprint, await p.evaluate(() => globalThis.avereth.game.session.meta.fingerprint));
        assert.deepEqual(errors, []);
    } finally {
        await browser.close();
        srv.child.kill();
    }
});
