// IMM T8 (Fachplan IMM §1.3, §11.1): purity and the read boundary of the atmosphere. No state change; nothing hidden read;
// no module of the engine, the context, the planner or the extractor imports an atmosphere module (only index.js and src/ui);
// the engine block and the records of an archived turn are byte-equal whether the atmosphere read the chat before or not;
// the only requests are SillyTavern's two lists and the media files. The read boundary of every src/ui module is checked by
// tests/ui/projection.test.js (E2) as well.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { createProjection } from '../../src/ui/projection.js';
import { atmosphereSituation, createSceneHistory } from '../../src/ui/model/atmosphere.js';
import { chooseBackground } from '../../src/ui/model/background.js';

const content = await loadProductContent();
const ENGINE = new URL('../../', import.meta.url).pathname;
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url)))).chat;
const U21 = gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user21_276.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const PACK = new Set(JSON.parse(fs.readFileSync(path.join(ENGINE, 'tools/media/avereth_media_manifest.json'), 'utf8')).files.filter((f) => f.kind === 'background').map((f) => f.name));
// the modules of the atmosphere (those of later stages are checked once they exist)
const IMM_MODULES = ['src/ui/model/media_catalog.js', 'src/ui/model/atmosphere.js', 'src/ui/model/background.js', 'src/ui/model/audio_select.js',
    'src/ui/view/background_layer.js', 'src/ui/view/audio_engine.js', 'src/ui/view/atmosphere_bar.js'].filter((f) => fs.existsSync(path.join(ENGINE, f)));

/** The whole read of the atmosphere over a chat, as the host makes it. */
function atmosphereRead(chat) {
    const p = createProjection(), h = createSceneHistory();
    const head = p.current(chat);
    const hist = h.update(chat, head, content, { before: (c, i) => p.before(c, i) });
    return { sit: atmosphereSituation(head.state, content, { chat }), bg: chooseBackground(head.state, content, PACK, { campaign: 1, history: hist }) };
}

test('T8 pure: the situation and the background change no state and no message of the chat', () => {
    for (const [chat, n] of [[SC.s01_stadt.chat, 111], [SC.s07_kampf.chat, 81], [U20, 53], [U21, 49]]) {
        const c = structuredClone(chat.slice(0, n));
        const before = JSON.stringify(c), state = foldChat(c).state, stateBefore = JSON.stringify(state);
        atmosphereRead(c);
        atmosphereSituation(state, content, { chat: c });
        chooseBackground(state, content, PACK, { campaign: 1 });
        assert.equal(JSON.stringify(c), before, 'the chat is unchanged');
        assert.equal(JSON.stringify(state), stateBefore, 'the state is unchanged');
    }
});

test('T8 the engine block and the records of an archived turn are byte-equal with and without the atmosphere reading the chat', async () => {
    const llm = async (req) => { throw new Error(`no model: ${req.purpose}`); };
    const run = async (withAtmosphere) => {
        const c = structuredClone(U21.slice(0, 38));
        delete c[37].extra.avereth; // the boss fight of User21 played again by the engine (typed action, no model)
        if (withAtmosphere) atmosphereRead(c);
        const r = await prepareGenerationAsync(c, content, { type: 'normal', llm });
        if (withAtmosphere) atmosphereRead(c);
        return { action: r.action, text: r.context?.text, record: JSON.stringify(c[37].extra.avereth, (k, v) => (k === 'ms' || k === 'perf' ? undefined : v)) }; // wall-clock timings only
    };
    const off = await run(false), on = await run(true);
    assert.equal(off.action, 'context');
    assert.ok(off.text.length > 1000);
    assert.equal(on.text, off.text, 'the engine block');
    assert.equal(on.record, off.record, 'the booked record');
});

test('T8 import boundary: only index.js and src/ui import the atmosphere; the atmosphere imports nothing that writes, asks a model or builds a prompt', () => {
    const files = [];
    const walk = (d) => { for (const e of fs.readdirSync(path.join(ENGINE, d), { withFileTypes: true })) { const p = `${d}/${e.name}`; if (e.isDirectory()) walk(p); else if (p.endsWith('.js')) files.push(p); } };
    walk('src');
    files.push('index.js');
    const imm = new Set(IMM_MODULES.map((f) => path.basename(f, '.js')));
    for (const f of files) {
        if (f.startsWith('src/ui/') || f === 'index.js') continue;
        const text = fs.readFileSync(path.join(ENGINE, f), 'utf8');
        for (const m of text.matchAll(/from\s+['"]([^'"]+)['"]/g)) assert.ok(!(m[1].includes('/ui/') && imm.has(path.basename(m[1], '.js'))), `${f} imports ${m[1]}`);
    }
    const FORBIDDEN = /\b(runtime|planner|extract|context|context_sources|engine|interpret|narrator_stream|narrator_recovery|world_jobs|request_control|action_persistence)\.js['"]/;
    for (const f of IMM_MODULES) {
        const text = fs.readFileSync(path.join(ENGINE, f), 'utf8');
        for (const m of text.matchAll(/from\s+['"]([^'"]+)['"]/g)) assert.ok(!FORBIDDEN.test(`${m[1]}'`), `${f} imports ${m[1]}`);
        assert.ok(!/setExtensionPrompt|generateRaw|generateQuietPrompt|saveChat|chatMetadata\s*\[|extensionSettings\s*\[/.test(text), `${f}: no prompt, no model, no chat or settings write`);
    }
});

test('T8 requests: only SillyTavern\'s lists of backgrounds and assets, and media files from its backgrounds and assets folders', () => {
    for (const f of IMM_MODULES) {
        const text = fs.readFileSync(path.join(ENGINE, f), 'utf8');
        for (const m of text.matchAll(/fetch\(\s*(['"`])([^'"`]+)\1/g)) assert.ok(['/api/backgrounds/all', '/api/assets/get'].includes(m[2]), `${f}: fetch ${m[2]}`);
        assert.ok(!/XMLHttpRequest|WebSocket|EventSource|sendBeacon/.test(text), f);
    }
});
