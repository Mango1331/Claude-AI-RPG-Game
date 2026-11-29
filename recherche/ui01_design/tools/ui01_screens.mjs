// UI-01: screenshots of the real SillyTavern host (isolated sandbox instance, scripted mock provider, no model calls)
// for one engine copy (.270 baseline or the UI-01 prototype). Scenarios are archived model-series chat prefixes
// (prep_scenarios.mjs). The latest reply's HUD is re-rendered with the given engine, so both copies show their own
// current rendering of the same state.
// Usage: AVERETH_ST_DIR=<SillyTavern 1.19.0> node ui01_screens.mjs --engine <avereth-engine dir> --scenarios <dir>
//        --out <dir> [--layout a|b] [--only s01,s03] [--width 1440 --height 900] [--bg <images dir>]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL } from 'node:url';
const args = process.argv.slice(2);
const opt = (k, d = null) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const engine = path.resolve(opt('engine')), scen = path.resolve(opt('scenarios')), out = path.resolve(opt('out'));
const layout = opt('layout'), only = opt('only')?.split(','), W = Number(opt('width', 1440)), H = Number(opt('height', 900));
const bgDir = opt('bg');
const st = process.env.AVERETH_ST_DIR;
if (!st) throw new Error('AVERETH_ST_DIR');
fs.mkdirSync(out, { recursive: true });
const imp = (p) => import(pathToFileURL(path.join(engine, 'tools/st_live/live', p)).href);
const { Driver, loadPlaywright } = await imp('driver.mjs');
const { createInstance, writeConfig, seedProfile } = await imp('profile.mjs');
const { startServer } = await imp('server.mjs');
const { startStub, STUB_MODEL } = await imp('stub_provider.mjs');
const runDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ui01-st-'));
const instance = createInstance({ runId: 'ui01', runDir, base: runDir });
const port = Number(process.env.AVERETH_UI01_PORT || 18331);
writeConfig(instance, port);
const calls = [];
const stub = await startStub({ respond: async ({ role }) => { calls.push(role); return role === 'plan' ? '{"commands":[]}' : role === 'extract' ? '{"scene":"here","expected":{},"deltas":[]}' : 'The moment holds.'; } });
const scenarios = fs.readdirSync(scen).filter((f) => f.endsWith('.json')).sort().map((f) => JSON.parse(fs.readFileSync(path.join(scen, f), 'utf8')));
const boot = await startServer({ stDir: st, inst: instance, port, logFile: path.join(runDir, 'boot.log'), timedFile: path.join(runDir, 'boot-timed.log') });
await boot.stop();
const preset = 'Avereth Narrator V4';
seedProfile(instance, {
    username: 'Alaric', card: { name: 'Avereth UI01', first_mes: scenarios[0].chat[0].mes },
    preset: { name: preset, text: fs.readFileSync(path.join(engine, 'presets', preset + '.json'), 'utf8') },
    generation: { openai_max_tokens: 4096, openai_max_context: 32000, stream_openai: false },
    connection: { chat_completion_source: 'custom', custom_url: stub.url, custom_model: STUB_MODEL }, source: 'custom',
    engineSettings: { enabled: true, runtime: 'v4', planner: true, hud: 'closed', ...(layout ? { uiLayout: layout } : {}) },
});
if (bgDir) for (const f of fs.readdirSync(bgDir)) fs.copyFileSync(path.join(bgDir, f), path.join(instance.user, 'backgrounds', f));
const server = await startServer({ stDir: st, inst: instance, port, logFile: path.join(runDir, 'st.log'), timedFile: path.join(runDir, 'st-timed.log') });
const browser = await loadPlaywright().chromium.launch({ executablePath: process.env.AVERETH_CHROMIUM_EXECUTABLE || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const dr = await Driver.create(browser, { turnTimeoutMs: 30000, quietMs: 500 });
const page = dr.page;
await page.setViewportSize({ width: W, height: H });
await dr.open(server.url);
await dr.openCard('Avereth UI01');
const results = [];
const timing = {};
async function seed(s) {
    await page.evaluate(async ({ chat }) => {
        const c = SillyTavern.getContext();
        c.chat.splice(0, c.chat.length, ...chat);
        delete c.chatMetadata.pending_action_input;
        const base = '/scripts/extensions/third-party/avereth-engine/';
        const { foldChat, rec, showPanel } = await import(base + 'src/host.js');
        const { renderHud, boardView } = await import(base + 'src/hud.js');
        const { loadContentPack } = await import(base + 'src/content.js');
        const content = await loadContentPack(async (f) => (await fetch(base + 'content/' + f)).json());
        const i = c.chat.findLastIndex((m) => !m.is_user), r = rec(c.chat[i]);
        if (r?.hud !== undefined) {
            const fold = foldChat(c.chat), before = foldChat(c.chat, i).state;
            const board = /avereth-board/.test(r.hud || '') ? boardView(fold.state, content, before.last?.outcome?.board) : '';
            r.hud = board + renderHud(fold.state, content, 'closed');
            showPanel(c.chat[i], r.panel, r.hud, { playerFacing: true });
        }
        await c.saveChat();
        await c.reloadCurrentChat();
    }, { chat: s.chat });
    await page.waitForTimeout(1800);
    // a clean surface per scenario: no draft, no open panel, no text from the previous one
    const clear = page.locator('#avereth-action-clear');
    if (await clear.isVisible().catch(() => false)) await clear.click();
    await page.evaluate(() => {
        document.querySelectorAll('#avereth-action-composer details[open]').forEach((d) => { d.open = false; });
        document.querySelectorAll('[data-avereth-tab][aria-selected="true"]').forEach((t) => t.click());
        const ta = document.getElementById('send_textarea'); if (ta) { ta.value = ''; ta.dispatchEvent(new Event('input', { bubbles: true })); }
    });
    await page.waitForTimeout(300);
    await page.evaluate(() => { const ch = document.getElementById('chat'); ch.scrollTop = ch.scrollHeight; });
    await page.waitForTimeout(500);
}
async function openTab(name, legacySummary) {
    const tab = page.locator(`[data-avereth-tab="${name}"]`);
    if (await tab.count()) { if ((await tab.first().getAttribute('aria-selected')) !== 'true') await tab.first().click(); }
    else if (legacySummary) await page.locator(`#avereth-action-composer summary:text-is("${legacySummary}"), #avereth-action-composer summary:text-matches("^${legacySummary}")`).first().click().catch(() => {});
    await page.waitForTimeout(400);
}
const shot = async (name) => {
    const file = path.join(out, name + '.jpg');
    timing[name] = await page.evaluate(() => window.__averethUi01Ms ?? null).catch(() => null);
    await page.screenshot({ path: file, type: 'jpeg', quality: 82 });
    results.push(name);
};
// scenario steps: for the prototype, the action hub/travel panel interactions; for the baseline, the same intent
// with the controls .270 has (opened details), so the comparison shows each build's own surface
const steps = {
    async s01_stadt() { await shot('s01_stadt'); },
    async s02_gildenbrett() { await shot('s02_gildenbrett'); },
    async s03_reisepanel() {
        await openTab('travel', 'Bekannte Wege'); await shot('s03_reisepanel');
    },
    async s04_reiseziel() {
        await openTab('travel', 'Bekannte Wege');
        const opt = page.locator('[data-avereth-travel]').first();
        if (await opt.count()) { await opt.click(); await page.waitForTimeout(300); }
        else { const b = page.locator('#avereth-action-composer details:has(summary:text("Bekannte Wege")) button').first(); if (await b.count()) await b.evaluate((x) => x.scrollIntoView()); }
        await page.locator('#send_textarea').fill('Ich nicke dem Händler zu und mache mich auf den Weg.');
        await page.waitForTimeout(300); await shot('s04_reiseziel');
        await page.locator('#send_textarea').fill('');
        const clear = page.locator('#avereth-action-clear');
        if (await clear.isVisible().catch(() => false)) await clear.click();
    },
    async s05_pulse_halt() { await shot('s05_pulse_halt'); await openTab('travel', 'Bekannte Wege'); await shot('s05b_pulse_halt_wege'); },
    async s06_dungeon() { await shot('s06_dungeon'); await openTab('travel', 'Bekannte Wege'); await shot('s06b_dungeon_wege'); },
    async s07_kampf() {
        const skill = page.locator('#chat .mes:last-child [data-avereth-select-skill]').first();
        if (await skill.count()) { await skill.click(); await page.waitForTimeout(300); }
        const target = page.locator('#chat .mes:last-child [data-avereth-select-target]').first();
        if (await target.count()) { await target.click(); await page.waitForTimeout(300); }
        await page.evaluate(() => { const ch = document.getElementById('chat'); ch.scrollTop = ch.scrollHeight; });
        await shot('s07_kampf');
    },
    async s08_handel() {
        await openTab('trade', 'Handel'); await shot('s08_handel');
    },
    async s09_party() {
        await openTab('party', 'Party'); await shot('s09_party');
    },
    async s10_charakter() {
        const status = page.locator('#avereth-action-composer [data-avereth-status-toggle]');
        if (await status.count()) await openTab('sheet');
        else if (await page.locator('#avereth-side').count()) { /* layout B: the sheet is in the side panel */ }
        else await page.locator('#chat .mes:last-child details.avereth-hud, #chat .mes:last-child details.custom-avereth-hud').first().evaluate((d) => { d.open = true; }).catch(() => {});
        await page.waitForTimeout(400); await page.evaluate(() => { const ch = document.getElementById('chat'); ch.scrollTop = ch.scrollHeight; }); await shot('s10_charakter');
    },
};
steps.s11_inventar = async () => { await openTab('inv'); await shot('s11_inventar'); };
steps.s12_auftraege = async () => { await openTab('quests'); await shot('s12_auftraege'); };
steps.s13_anwesende = async () => { await openTab('present'); await shot('s13_anwesende'); };
steps.s14_schmal = async () => { await page.setViewportSize({ width: 820, height: 900 }); await page.waitForTimeout(600); await openTab('travel', 'Bekannte Wege'); await shot('s14_schmal'); await page.setViewportSize({ width: W, height: H }); await page.waitForTimeout(400); };
steps.s15_hell = async () => {
    // contrast probe: a very bright background chosen manually for this place (extension setting only)
    await page.evaluate(async () => { const c = SillyTavern.getContext(); const at = (await import('/scripts/extensions/third-party/avereth-engine/src/host.js')).foldChat(c.chat).state.scene.at;
        c.extensionSettings.avereth.backgroundMap = { [at]: 'avereth_bright_test' }; await c.reloadCurrentChat(); });
    await page.waitForTimeout(1800); await openTab('travel', 'Bekannte Wege'); await shot('s15_hell');
    await page.evaluate(() => { const c = SillyTavern.getContext(); c.extensionSettings.avereth.backgroundMap = {}; });
};
const plan = [['s01_stadt', ['s01_stadt', 's03_reisepanel', 's04_reiseziel', 's14_schmal', 's15_hell']], ['s09_party', ['s13_anwesende']], ['s02_gildenbrett', ['s02_gildenbrett']], ['s05_pulse_halt', ['s05_pulse_halt']],
    ['s06_dungeon', ['s06_dungeon']], ['s07_kampf', ['s07_kampf']], ['s08_handel', ['s08_handel']], ['s09_party', ['s09_party']], ['s10_charakter', ['s10_charakter', 's11_inventar', 's12_auftraege']]];
try {
    for (const [id, list] of plan) {
        if (only && !list.some((x) => only.includes(x))) continue;
        const s = scenarios.find((x) => x.id === id);
        await seed(s);
        for (const k of list) if (!only || only.includes(k)) {
            await seed(s);
            try { await steps[k](); } catch (e) { console.error(k, e.message); }
        }
    }
} finally {
    const errors = await page.evaluate(() => window.__averethErrors || []).catch(() => []);
    fs.writeFileSync(path.join(out, 'run.json'), JSON.stringify({ engine, layout, shots: results, turnCardMs: timing, providerCalls: calls, pageErrors: dr.pageErrors || errors }, null, 1));
    await browser.close(); await server.stop(); await stub.close?.();
    console.log('shots', results.length, 'provider calls', calls.length);
}
