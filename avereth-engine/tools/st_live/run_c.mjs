import {burrowTurn} from './burrow.mjs';
import { chromiumPath } from './live/driver.mjs';
import { partySmoke, partyResponse } from './party217_smoke.mjs';
import { hostContractStart, hostContractFinish } from './host_contract_smoke.mjs';
import { travelSmoke, travelResponse, TRAVEL271_FORCE } from './travel271_smoke.mjs';
import { hubSmoke } from './hub272_smoke.mjs';
import { bgSmoke } from './bg272_smoke.mjs';
import { atmosphereSmoke } from './atmosphere_smoke.mjs';
import { opsSmoke } from './ops273_smoke.mjs';
import { growthSmoke, growthResponse } from './growth274_smoke.mjs';
import { peopleSmoke, peopleResponse } from './people275_smoke.mjs';
import { fixSmoke, fixResponse, campaignSmoke } from './fix276_smoke.mjs';
import { campaign277Smoke, campaign277Response } from './campaign277_smoke.mjs';
import { campaign278Smoke, campaign278Response, CAMPAIGN278_FORCE } from './campaign278_smoke.mjs';
import { line279Smoke, line279Response } from './line279_smoke.mjs';
import { hudMatrixSmoke, hudMatrixResponse } from './hud_matrix_smoke.mjs';
import { campaignBaseResponse, CAMPAIGN_BASE_FORCE } from './campaign_base_smoke.mjs';
import { PLANNER_VERSION } from '../../src/v4/planner.js';
import { toJsonLines } from '../extract_adapter.mjs';
import { campaignCurrentSmoke, CAMPAIGN_CURRENT_FORCE } from './campaign_current_smoke.mjs';
import {campTurns, campSmoke} from './user07_camp_smoke.mjs';
import { hostCostSmoke } from './host_cost_smoke.mjs';
import { prefixSmoke } from './prompt_prefix_smoke.mjs';
import { narratorStreamingSmoke, scriptedNarratorResponse } from './narrator_streaming_smoke.mjs';
import {nativeWorldSaveSmoke} from './native_world_save_smoke.mjs';
import {user05Response,user05Smoke} from './user05_smoke.mjs';
import { actionReviewSmoke } from './action_review_smoke.mjs';
import { actionHudTurns, actionHudPlan, actionHudSmoke } from './action_hud_smoke.mjs';
import { actionHostSmoke } from './action_host_smoke.mjs';
import { bossloot193Turns, bossloot193Smoke } from './bossloot193_smoke.mjs';
import { board159Turns, board159Response, board159Smoke } from './board159_smoke.mjs';
import { qol160Turns, qol160BoardAnswer, qol160Smoke } from './qol160_smoke.mjs';
import { ui161Turns, ui161Smoke } from './ui161_smoke.mjs';
import { pulse162Turns, pulse162Smoke } from './pulse162_smoke.mjs';
import { pulse164Turns, pulse164Smoke, PULSE164_FORCE } from './pulse164_smoke.mjs';
import { pulse167Turns, pulse167Smoke, PULSE167_FORCE } from './pulse167_smoke.mjs';
import { npc169Turns, npc169Smoke } from './npc169_smoke.mjs';
import { npc172Turns, npc172Smoke } from './npc172_smoke.mjs';
import { pilot01Turns, pilot01Smoke } from './pilot01_smoke.mjs';
import { continuityTurns, continuitySmoke, continuityAnswer } from './continuity_smoke.mjs';
import { rereadTurns, rereadSmoke, rereadAnswer } from './reread_smoke.mjs'; // Arch-P5: "Erneut übernehmen" (§13.7.4)
// Live SillyTavern smoke for prototype C (docs/PROTOTYPE_C.md): the planner path in a real SillyTavern (tested with
// 1.19.0), set up as tools/st_live/run_v4.mjs sets up Runtime V4 (card with the V4 contract, preset "Avereth Narrator V4",
// Lorebook v0.15, Chat Completion source "Custom" in front of a mock provider on port 5001, a dummy key in SillyTavern's
// secrets file). The run switches the planner on in the extension's settings panel, as a player does, and plays a Mage
// into a fight with three barkscorpions through the known failure classes: "I Fire Lance Barkscorpion B" (an alias A
// books as a silent Basic Attack), a misspelled skill the planner left without a skill (the safety catch asks), a skill
// on the floor (a world use), a swipe of that reply (no second planner call), a search during the fight (not taken,
// visibly). The mock answers the planner with scripted plans: this checks the host path (setting, call, record, panel,
// narrator block, swipe, key), never the planner's semantics, which only the real model shows (the live session).
// Usage: AVERETH_ST_DIR=/path/to/SillyTavern node tools/st_live/run_c.mjs   (SillyTavern started once before; Playwright)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { V4_OUTPUT_LINE } from '../../src/context.js';
import { ENGINE_VERSION } from '../../src/util.js';
import { Driver } from './live/driver.mjs';
import { screenText } from './live/players.mjs';
import { financeTurns, financeSmoke } from './finance_smoke.mjs';
import { stealthTurns, stealthSmoke } from './stealth_smoke.mjs';
import { uiTurns, uiSmoke } from './ui_smoke.mjs';
import { assertSandbox, configureMockProvider, outputDir, PORTS } from './sandbox.mjs';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(path.join(require('node:child_process').execSync('npm root -g').toString().trim(), 'playwright'))); }

const ST = process.env.AVERETH_ST_DIR;
// the smokes write into data/default-user and delete test chats: only in a marked Avereth sandbox, never a personal
// SillyTavern (tools/st_live/sandbox.mjs; npm run smoke:st:isolated makes and runs one)
assertSandbox(ST);
// Explicit isolated stage mode shares this exact setup, card, mock and teardown, but runs its own focused journey.
// Kampfregie (.303): the modes kampfregie and kommentar are such focused journeys too (stage_smoke.mjs PROBES)
const stage = ['AVERETH_SMOKE_STAGE', 'AVERETH_SMOKE_KAMPFREGIE', 'AVERETH_SMOKE_KOMMENTAR'].some((k) => process.env[k] === '1') || import.meta.url.endsWith('?stage') ? await import('./stage_smoke.mjs') : null;
const ENGINE = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
const USER = path.join(ST, 'data/default-user');
const lorebookProbe = { n: 0, lines: process.env.AVERETH_LOREBOOK_PROBE ? JSON.parse(fs.readFileSync(process.env.AVERETH_LOREBOOK_PROBE, 'utf8')) : [] };
const HERE = outputDir(ST, process.env.AVERETH_ST_OUT, path.join(ST, 'avereth_live_smoke_c')); // inside the sandbox only
fs.mkdirSync(HERE, { recursive: true });
const CARD = 'Avereth V4';
const WORLD = 'Avereth World Lore v0.15';
const PRESET = 'Avereth Narrator V4';
const DUMMY_KEY = 'smoke-not-a-real-key';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const A = 'mon.barkscorpion_1';
const B = 'mon.barkscorpion_2';

// ------------------------------------------------------------------------------------------------ the turns
const plan = (...commands) => ({ commands: commands.map((c, i) => ({ seq: i + 1, ...c })) });
const TURNS = [
    burrowTurn(plan),
    { key: 'alias', player: 'I Fire Lance Barkscorpion B', plan: plan({ type: 'use_skill', skill: 'mage.flame_lance', target: B, quote: 'I Fire Lance Barkscorpion B' }),
        reply: 'A lance of flame leaves Alaric\'s palm and bores into Barkscorpion B. Its bark plates blacken and split.' },
    { key: 'typo', player: 'I flame lnace the one that stung me', plan: plan({ type: 'use_skill', skill: null, target: A, quote: 'I flame lnace the one that stung me' }) },
    { key: 'world', player: 'I Flame Lance the cracked floor to drop them into the hollow', plan: plan({ type: 'ability_world', skill: 'mage.flame_lance', target: { new: 'the cracked floor' }, target_words: 'the cracked floor', goal: 'drop them into the hollow', quote: 'I Flame Lance the cracked floor to drop them into the hollow' }),
        reply: 'Fire pours into the cracked floor. Resin hisses in the seams, and the ground groans under the scorpions.', swipe: 'Alaric drives the lance into the floor. The cracks glow red and widen with a dry snap.' },
    { key: 'search', player: 'I look for a way out', plan: plan({ type: 'activity', kind: 'search', what: 'a way out', minutes: null, until: null, quote: 'I look for a way out' }),
        reply: 'Alaric keeps his eyes on the pincers in front of him.' },
    { key: 'area', player: 'I cast Arcane Wave at Barkscorpion A', plan: plan({ type: 'use_skill', skill: 'mage.arcane_wave', target: A, quote: 'I cast Arcane Wave at Barkscorpion A' }),
        reply: 'The wave strikes the barkscorpions in the chosen Range Band.' },
];
const turnOf = (text) => TURNS.find((t) => text.includes(`PLAYER MESSAGE:\n${t.player}`));
const finance = financeTurns(plan);
const { tradeHudSmoke, tradeTurns } = process.env.AVERETH_SMOKE_TRADE_HUD === '1'
    ? await import(process.env.AVERETH_SMOKE_SCENE221 === '1' ? './user16_scene_smoke.mjs' : './trade_hud_smoke.mjs') : { tradeTurns: [] };
const allTurns = [...tradeTurns,...actionHudTurns, ...TURNS, ...finance, ...stealthTurns, ...uiTurns, ...continuityTurns, ...rereadTurns, ...board159Turns, ...qol160Turns, ...ui161Turns, ...pulse162Turns, ...pulse164Turns, ...pulse167Turns, ...npc169Turns, ...npc172Turns, ...pilot01Turns, ...bossloot193Turns, ...campTurns];

// ------------------------------------------------------------------------------------------------ setup (as run_v4.mjs)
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
fs.copyFileSync(path.join(ENGINE, 'lorebook/Avereth_World_Lore_v0.15.json'), path.join(USER, 'worlds', `${WORLD}.json`));
fs.copyFileSync(path.join(ENGINE, `presets/${PRESET}.json`), path.join(USER, `OpenAI Settings/${PRESET}.json`));
const ext = path.join(USER, 'extensions/avereth-engine');
fs.rmSync(ext, { recursive: true, force: true });
fs.mkdirSync(ext, { recursive: true });
for (const f of ['index.js', 'manifest.json', 'style.css']) fs.copyFileSync(path.join(ENGINE, f), path.join(ext, f));
for (const d of ['src', 'content', 'regex']) fs.cpSync(path.join(ENGINE, d), path.join(ext, d), { recursive: true });
// PULSE package A (.162): the burrow's ambush by three new barkscorpions is an authorized DANGER window only; the
// installed copy forces exactly that one turn's window (rules.pulse.force, a test-only hook; null in the product), every
// other turn of the run draws as in a product campaign
{
    const rulesFile = path.join(ext, 'content/rules.json');
    const rules = JSON.parse(fs.readFileSync(rulesFile, 'utf8'));
    // .164 (package C): the camps and the hall night of pulse164_smoke.mjs get a forced DANGER window of their own
    // .278: the windows of the campaign278 mock campaign (its own messages only)
    rules.pulse.force = [{ open: true, kind: 'danger', when: 'I climb down into the old burrow' }, ...PULSE164_FORCE, ...PULSE167_FORCE, ...CAMPAIGN278_FORCE, ...CAMPAIGN_BASE_FORCE, ...CAMPAIGN_CURRENT_FORCE, ...TRAVEL271_FORCE, ...(stage?.mockWindows()||[])];
    fs.writeFileSync(rulesFile, JSON.stringify(rules, null, 2));
}
const settingsFile = path.join(USER, 'settings.json');
const settings = JSON.parse(fs.readFileSync(settingsFile, 'utf8'));
settings.firstRun = false;
settings.username = 'Alaric';
configureMockProvider(settings);
// Each marked run starts with the shipped prompt order, even if ST persisted a previous comparison.
settings.oai_settings.prompt_order = JSON.parse(fs.readFileSync(path.join(ENGINE, `presets/${PRESET}.json`))).prompt_order;
Object.assign(settings.oai_settings, { openai_max_context: 32000, openai_max_tokens: 1200, max_context_unlocked: true });
if (settings.extension_settings) delete settings.extension_settings.avereth; // the defaults: V4 with the planner (V4-C, Patch 7.2)
fs.writeFileSync(settingsFile, JSON.stringify(settings, null, 4));
const secretsFile = path.join(USER, 'secrets.json');
const secretsBefore = fs.existsSync(secretsFile) ? fs.readFileSync(secretsFile, 'utf8') : null;
fs.writeFileSync(secretsFile, JSON.stringify({ api_key_custom: [{ id: 'smoke', value: DUMMY_KEY, label: 'smoke', active: true }], _migrated: [] }, null, 4));

// ------------------------------------------------------------------------------------------------ mock provider
const calls = [], worldTimings = [];
const extractor261 = process.env.AVERETH_SMOKE_EXTRACTOR261 === '1';
let sentEmptyExtraction = false;
let probeMode = false;
let stealthProbeMode = false;
let financeMode = false;
let fetchProbeMode = false;
const narrated = new Map();
let activeUnits=0,peakUnits=0,capacityRejections=0;
const mock = http.createServer(async (req, res) => {
    if (req.url.endsWith('/models')) { res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ object: 'list', data: [{ id: 'mock-narrator', object: 'model' }] })); return; }
    if(activeUnits+4>4){capacityRejections++;res.writeHead(429,{'content-type':'application/json'});res.end(JSON.stringify({error:{code:'concurrency_limit_exceeded',message:'four capacity units in use'}}));return;}
    activeUnits+=4;peakUnits=Math.max(peakUnits,activeUnits);
    try {
    let body = '';
    for await (const c of req) body += c;
    const j = JSON.parse(body || '{}');
    const msgs = j.messages || [];
    const system = String(msgs[0]?.content || '');
    const users = msgs.filter((m) => m.role === 'user').map((m) => String(m.content)).join('\n');
    const lastUser = String([...msgs].reverse().find((m) => m.role === 'user')?.content || '');
    let purpose = 'narrator';
    let text;
    let delay = 0;
    // the planner: its own role in a fight, the interpreter's prompt with the planner's section outside one
    if (system.startsWith('You are the intent planner') || (system.startsWith('You are the command interpreter') && system.includes('Actions with skills, in fights and on things'))) {
        purpose = 'plan';
        const t = turnOf(users) || [...tradeTurns, ...finance, ...stealthTurns, ...uiTurns, ...continuityTurns, ...rereadTurns, ...board159Turns, ...qol160Turns, ...ui161Turns, ...pulse162Turns, ...pulse164Turns, ...pulse167Turns, ...npc169Turns, ...npc172Turns, ...pilot01Turns, ...bossloot193Turns, ...campTurns].find(t => users.includes(`PLAYER MESSAGE:\n${t.player}`));
        text = JSON.stringify(actionHudPlan(users) || (t ? t.plan : { commands: [] }));
    } else if (system.startsWith('Decide for the named NPC alone')) {
        purpose='party_decision';
    } else if (system.startsWith('You write the short commentary of one fight round')) {
        // Kampfforschung III: the commentary of a local fight round (a short call of its own; the probe sets its delay)
        purpose = 'comment';
        text = 'Fire and claw met in the dark; the reeds shook and went still.';
        delay = Number(process.env.AVERETH_COMMENT_DELAY_MS || 0);
    } else if (system.startsWith('You are the command interpreter')) {
        purpose = 'interpret';
        text = JSON.stringify({ commands: [] });
    } else if (system.includes('Intro eligible body-plan ids')) {
        purpose = 'board'; text = qol160BoardAnswer() ?? board159Response(system);
    } else if (system.startsWith('You read one reply')) {
        purpose = 'extract';
        const t = allTurns.find((x) => x.reply && users.includes(x.reply.slice(0, 60)));
        text = continuityAnswer(t) ?? rereadAnswer(t) ?? JSON.stringify({ scene: 'here', ...(t?.answer || { expected: {}, deltas: [] }) });
        if (extractor261 && t?.key === 'burrow') {
            const answer = JSON.parse(text);
            answer.memory = null;
            for (const d of answer.deltas) if (d.type === 'creature.new') d.type = 'creature';
            text = JSON.stringify(answer);
        }
        if (extractor261 && t?.key === 'alias' && !sentEmptyExtraction) {
            sentEmptyExtraction = true;
            text = '';
        }
        if (t?.key === 'board203comparison' && !system.includes('Write compact single-line JSON.')) {
            const answer=JSON.parse(text);
            answer.deltas[0].scene=null;
            text=JSON.stringify(answer,null,2);
        }
        delay = 300;
    } else {
        const t = allTurns.find((x) => lastUser.includes(x.player));
        const n = (narrated.get(t?.key) || 0) + 1;
        narrated.set(t?.key, n);
        text = t ? (n > 1 && t.swipe ? t.swipe : t.reply || 'The world waits.') : 'The world waits.';
    }
    text=hudMatrixResponse(purpose,j) ?? partyResponse(purpose,j) ?? user05Response(purpose,j) ?? travelResponse(purpose,j) ?? growthResponse(purpose,j) ?? peopleResponse(purpose,j) ?? fixResponse(purpose,j) ?? campaign277Response(purpose,j) ?? campaign278Response(purpose,j) ?? line279Response(purpose,j) ?? campaignBaseResponse(purpose,j) ?? text;
    // ADAPTED MOCK (Arch-P4, Fachplan §13.7.1): the scripted extractor answers above are old-contract objects; the engine
    // reads JSON Lines only, so the answer is converted on its way out (tools/extract_adapter.mjs). The scripts themselves
    // stay unchanged; garbage, empty answers and answers already in lines pass as they are.
    if (purpose === 'extract' && typeof text === 'string') text = toJsonLines(text);
    // Lorebook probe (v0.15, tools/lorebook_st_check.mjs): AVERETH_LOREBOOK_PROBE names a JSON list of sentences; the k-th
    // narrator answer ends with sentence k (round robin), so the next request's World Info scan meets their keys. Only for
    // that check: the smoke's own text checks may then fail.
    if (process.env.AVERETH_LOREBOOK_PROBE && purpose === 'narrator' && text) { lorebookProbe.n += 1; text = `${text}\n\n${lorebookProbe.lines[(lorebookProbe.n - 1) % lorebookProbe.lines.length]}`; }
    if (process.env.AVERETH_SMOKE_EMPTY_NARRATOR === '1' && purpose === 'narrator' && lastUser.includes(TURNS[0].player) && narrated.get('burrow') === 1) text = '';
    const probe = probeMode || financeMode || fetchProbeMode || stealthProbeMode;
    if (probeMode && ((purpose === 'plan' && users.includes('FAILSOFT_PLANNER')) || purpose === 'extract')) text='{bad';
    const physical = { probe, empty: !text.trim(), purpose, at: Date.now(), auth: req.headers.authorization || null, stream: !!j.stream, temperature: j.temperature, maxTokens: j.max_tokens, model: j.model, messages: msgs, lastUser };
    calls.push(physical);
    const began = performance.now();
    res.once('close', () => { physical.durationMs = Math.round(performance.now() - began); physical.finished = res.writableFinished; });
    if (process.env.AVERETH_SMOKE_PROVIDER_ERROR === '1' && purpose === 'narrator' && lastUser.includes(TURNS[0].player) && narrated.get('burrow') === 1) {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ error: { message: 'An unexpected error has occurred.', type: 'server_error', code: 'internal_server_error' } })); return;
    }
    if (stage) text = await stage.mockReply(physical, text, res);
    // Kampfregie (.303, T12): a stage journey's answer '[[provider error]]' is the provider's error answer (fail-soft probes)
    if (stage && text === '[[provider error]]') {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ error: { message: 'An unexpected error has occurred.', type: 'server_error', code: 'internal_server_error' } })); return;
    }
    if (await scriptedNarratorResponse(res, purpose, j, text, TURNS[0].answer)) return;
    if(users.includes('REQUEST_CONTROL_DELAY'))delay=700;
    // hub272 (review of .275): a narration that takes a moment, to press Escape while it runs
    if(purpose==='narrator' && lastUser.includes('HUB_ESC_DELAY'))delay=2500;
    // hub272 (review of .275): a world reading that ends well after the reply (as with a real model)
    if(purpose==='extract' && JSON.stringify(msgs).includes('HUB_WORLD_DELAY'))delay=1500;
    if (delay) await sleep(delay);
    if (j.stream) {
        res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive' });
        for (let i = 0; i < text.length; i += 24) {
            res.write(`data: ${JSON.stringify({ id: 'c', object: 'chat.completion.chunk', created: 0, model: 'mock-narrator', choices: [{ index: 0, delta: { content: text.slice(i, i + 24) }, finish_reason: null }] })}\n\n`);
            await sleep(5);
        }
        res.write(`data: ${JSON.stringify({ id: 'c', object: 'chat.completion.chunk', created: 0, model: 'mock-narrator', choices: [{ index: 0, delta: {}, finish_reason: 'stop' }] })}\n\n`);
        res.end('data: [DONE]\n\n');
    } else {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ id: 'c', object: 'chat.completion', created: 0, model: 'mock-narrator', choices: [{ index: 0, message: { role: 'assistant', content: text }, finish_reason: 'stop' }], usage: { prompt_tokens: 1, completion_tokens: 1 } }));
    }
    } finally {activeUnits-=4;}
});
await new Promise((r) => mock.listen(PORTS.mock, '127.0.0.1', r));

// ------------------------------------------------------------------------------------------------ SillyTavern
const st = spawn(process.execPath, ['server.js', '--port', String(PORTS.st), '--browserLaunchEnabled', 'false'], { cwd: ST, stdio: ['ignore', 'pipe', 'pipe'] });
let stOut = '';
st.stdout.on('data', (d) => { stOut += d; });
st.stderr.on('data', (d) => { stOut += d; });
// Several independent stage sandboxes can compile ST’s frontend at the same time.
for (let i = 0; i < (stage ? 360 : 120) && !/listening on/.test(stOut); i++) await sleep(500);
// review of .275: drive only the SillyTavern this run started; another one on the port would be reconfigured and saved
if (!/listening on/.test(stOut) || st.exitCode !== null) {
    console.error(`The SillyTavern of this sandbox did not start on port ${PORTS.st}; nothing is driven.\n${stOut.slice(-1500)}`);
    try { st.kill(); } catch {}
    process.exit(1);
}

const browser = await chromium.launch({executablePath:chromiumPath(chromium)});
const page = await browser.newPage();
const pageErrors = [];
let hordeRequests = 0;
const injectedSaveErrors = [];
let injectingSaveFailure = false;
const keyInBrowser = [];
page.on('console',m=>{if(m.type()==='error' || m.type()==='warning')fs.appendFileSync(path.join(HERE,'browser.log'),`${m.type()}: ${m.text()}\n`);});
page.on('console',m=>{if(m.text().startsWith('[Avereth] world completion ')){try{worldTimings.push({at:Date.now(),...JSON.parse(m.text().slice('[Avereth] world completion '.length))});fs.writeFileSync(path.join(HERE,'world_timings.json'),JSON.stringify(worldTimings,null,2));}catch{}}});
page.on('pageerror',e=>fs.appendFileSync(path.join(HERE,'browser.log'),`${e.stack || e.message}\n`));
page.on('pageerror', (e) => pageErrors.push(`${e.message} ${String(e.stack || '').split('\n').slice(1, 4).join(' ')}`));
page.on('console', (m) => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) (injectingSaveFailure ? injectedSaveErrors : pageErrors).push(`${m.text()} @ ${m.location()?.url?.split('/').pop()}:${m.location()?.lineNumber}`); });
page.on('request', (r) => {
    if (new URL(r.url()).pathname.startsWith('/api/horde/')) hordeRequests++;
    if (`${JSON.stringify(r.headers())}\n${r.postData() || ''}`.includes(DUMMY_KEY)) keyInBrowser.push(r.url());
});
page.on('response', async (r) => {
    // A native 500 can otherwise surface only as a JSON parse error, with no endpoint.
    // Keep query parameters, response bodies and request data out of the diagnostic.
    if (r.status() >= 500) fs.appendFileSync(path.join(HERE, 'browser.log'),
        `HTTP ${r.status()} ${r.request().method()} ${new URL(r.url()).pathname}\n`);
    try { if (/\/api\//.test(r.url()) && (await r.text()).includes(DUMMY_KEY)) keyInBrowser.push(`response ${r.url()}`); } catch { /* bodies of redirects and aborted requests */ }
});
let result = null;
scenario: try {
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
    // Let ST's automatic connection check settle before reconfiguring this persisted test profile.
    await page.waitForLoadState('networkidle');
    await page.evaluate((mockUrl) => {
        if ($('#main_api').val() !== 'openai') $('#main_api').val('openai').trigger('change');
        if ($('#chat_completion_source').val() !== 'custom') $('#chat_completion_source').val('custom').trigger('change');
        if ($('#custom_api_url_text').val() !== mockUrl) $('#custom_api_url_text').val(mockUrl).trigger('input');
        if ($('#custom_model_id').val() !== 'mock-narrator') $('#custom_model_id').val('mock-narrator').trigger('input');
        SillyTavern.getContext().saveSettingsDebounced();
    }, settings.oai_settings.custom_url);
    await page.waitForLoadState('networkidle');
    // ST marks Custom as connected before its status fetch completes. Applying the preset
    // cancels that fetch on a fresh profile. Wait for the actual response before changing presets.
    if (await page.evaluate(() => SillyTavern.getContext().onlineStatus === 'no_connection')) {
        const [status] = await Promise.all([
            page.waitForResponse(r => r.request().method() === 'POST' && new URL(r.url()).pathname === '/api/backends/chat-completions/status'),
            page.evaluate(() => { $('#api_button_openai').trigger('click'); }),
        ]);
        if (!status.ok() || await status.finished()) throw new Error(`Mock connection status failed (HTTP ${status.status()})`);
    }
    await page.waitForFunction(() => SillyTavern.getContext().onlineStatus && SillyTavern.getContext().onlineStatus !== 'no_connection', null, { timeout: 30000 });
    await page.waitForLoadState('networkidle');
    await page.evaluate((name) => {
        const opt = [...document.querySelectorAll('#settings_preset_openai option')].find((o) => o.textContent === name);
        if (!opt) throw new Error(`no Chat Completion preset "${name}"`);
        if ($('#settings_preset_openai').val() !== opt.value) $('#settings_preset_openai').val(opt.value).trigger('change');
    }, PRESET);
    await page.waitForTimeout(1500);
    // .305: the planner path is the only one; the panel has no switch for it and no saved setting remains
    const toggle = await page.evaluate(() => {
        const el = document.getElementById('avereth_planner');
        const before = { exists: !!el, checked: !!el?.checked, setting: SillyTavern.getContext().extensionSettings?.avereth?.planner ?? null };
        return { before, after: before };
    });
    await page.waitForTimeout(800);
    const chid = await page.evaluate((name) => SillyTavern.getContext().characters.findIndex((c) => c.name === name), CARD);
    await page.evaluate(async (id) => { await SillyTavern.getContext().selectCharacterById(String(id)); }, chid);
    await page.waitForFunction(() => SillyTavern.getContext().chat.length >= 1, null, { timeout: 30000 });
    await page.waitForTimeout(1500);
    const greeting = await page.evaluate(() => (SillyTavern.getContext().chat[0].extra?.avereth?.events || []).map((e) => ({ t: e.t, runtime: e.d?.runtime, path: e.d?.path })));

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
            // A bounded Narrator regenerate may start just after GENERATION_ENDED/saveChat.
            if (quiet !== null && Date.now() - quiet >= 1000) return;
            await page.waitForTimeout(100);
        }
        throw new Error('SillyTavern did not finish generation/extraction');
    };
    /** The player message (by its text) and the message after it: records, panel, display. */
    const look = (text) => page.evaluate(({t, extractor261}) => {
        const ctx = SillyTavern.getContext();
        const u = ctx.chat.findLastIndex((m) => m.is_user && m.mes === t);
        const r = ctx.chat[u]?.extra?.avereth || null;
        const next = ctx.chat[u + 1] || null;
        const extraction = next?.extra?.avereth?.extraction;
        const els = document.querySelectorAll('#chat .mes');
        const outcome = (r?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome || null;
        return {
            u, record: r ? { route: r.route, ir: r.ir ? { route: r.ir.route, reason: r.ir.reason } : null, plan: r.plan || null, events: r.events || [] } : null,
            pcSteps: (outcome?.records || []).filter((x) => x.actor === 'pc'), planNotes: outcome?.plan_notes || [], outcomeKind: outcome?.kind || null,
            next: next ? { system: !!next.is_system, mes: next.mes, ...(extractor261 && extraction ? { extraction: {status:extraction.status, llm:extraction.llm} } : {}), display: next.extra?.display_text || '', swipes: next.swipes?.length || 0, shown: els[u + 1]?.querySelector('.mes_text')?.innerText || '' } : null,
            mp: null,
        };
    }, {t:text, extractor261});
    const fold = () => page.evaluate(async () => {
        const ctx = SillyTavern.getContext();
        const { foldChat } = await import('/scripts/extensions/third-party/avereth-engine/src/host.js').catch(() => import('/extensions/avereth-engine/src/host.js')).catch(() => ({}));
        const s = foldChat ? foldChat(ctx.chat).state : null;
        return s ? { areaLevels: s.places[s.scene.at]?.encounter_levels || null, mp: s.entities.pc.sheet.mp, encounter: !!s.encounter, foes: s.encounter ? Object.values(s.encounter.combatants).filter((c) => c.side === 'hostile').map((c) => ({ id: c.id, hp: c.current.hp })) : [] } : null;
    });
    // Exercise the exact natural-run driver, including automatic Host recovery.
    let driver = new Driver(page, { turnTimeoutMs: 60000 });
    let delayedRecoverySave = false;
    if (process.env.AVERETH_SMOKE_EMPTY_NARRATOR === '1') {
        await page.route('**/api/chats/save', async route => {
            const j = route.request().postDataJSON(), chat = j?.chat || [];
            const user = chat.findLast(m => m.is_user), reply = chat.findLast(m => !m.is_user && !m.is_system);
            if (!delayedRecoverySave && user?.extra?.avereth?.narrator_recovery && reply?.extra?.avereth?.narration?.empty) {
                delayedRecoverySave = true;
                await page.waitForTimeout(2200); // longer than the natural Driver's quiet period
            }
            await route.continue();
        });
    }
    async function send(text) {
        const r = await driver.send(text);
        if (!r.ok) throw new Error(`Runner send failed: ${r.problem} (pending saves: ${driver.pendingSaves.size})`);
    }

    if (stage) {
        result = await stage.play({ page, send, idle, calls, pageErrors, keyInBrowser, greeting, turns: TURNS, hud: actionHudTurns[0], out: HERE });
        break scenario;
    }
    await send('Mage');
    await send('Flame Lance + Arcane Wave');
    const afterCreation = calls.filter((c) => c.purpose === 'plan').length;
    // .276: a new mock campaign on this build: turns, save, reload, continuation and a revision (tools/st_live/fix276_smoke.mjs)
    let campaignChecks = null;
    if (process.env.AVERETH_SMOKE_CAMPAIGN276 === '1') {
        stealthProbeMode = true;
        campaignChecks = await campaignSmoke({ page, idle, calls, send, out: HERE, getDriver: () => driver, setDriver: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); } });
        stealthProbeMode = false;
    }
    // .277: a new mock campaign through the .277 corrections (tools/st_live/campaign277_smoke.mjs)
    let campaign277Checks = null;
    if (process.env.AVERETH_SMOKE_CAMPAIGN277 === '1') {
        stealthProbeMode = true;
        campaign277Checks = await campaign277Smoke({ page, idle, calls, send, out: HERE, getDriver: () => driver, setDriver: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); } });
        stealthProbeMode = false;
    }
    // .278: a new mock campaign through Fachplan B package 1 and Fachplan C stage C-0 (tools/st_live/campaign278_smoke.mjs)
    let campaign278Checks = null;
    if (process.env.AVERETH_SMOKE_CAMPAIGN278 === '1') {
        stealthProbeMode = true;
        campaign278Checks = await campaign278Smoke({ page, idle, calls, send, out: HERE, getDriver: () => driver, setDriver: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); } });
        stealthProbeMode = false;
    }
    // the standing mock campaign (Repository-Konsolidierung 02.12.2026): one new campaign on this build through the base
    // run and the hooks of the builds since .281 (tools/st_live/campaign_current_smoke.mjs; replaces campaign279/281/282)
    let campaignCurrentChecks = null;
    if (process.env.AVERETH_SMOKE_CAMPAIGN_CURRENT === '1') {
        stealthProbeMode = true;
        campaignCurrentChecks = await campaignCurrentSmoke({ page, idle, calls, send, out: HERE, getDriver: () => driver, setDriver: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); } });
        stealthProbeMode = false;
    }
    // .279 (K4): the combat line and "Taktik anfragen" in the action draft on the real User22 fight (tools/st_live/line279_smoke.mjs)
    let line279Checks = null;
    if (process.env.AVERETH_SMOKE_LINE279 === '1') {
        stealthProbeMode = true;
        line279Checks = await line279Smoke({ page, idle, calls, out: HERE, onReload: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); } });
        stealthProbeMode = false;
    }
    // Mechanikrunde N10 B (ENT-426): the HUD matrix with real clicks, its counter-checks and the N9 card through the HUD
    // (tools/st_live/hud_matrix_smoke.mjs; AVERETH_HUD_MATRIX_ONLY: a pattern of case ids, for a targeted look)
    let hudMatrixChecks = null;
    if (process.env.AVERETH_SMOKE_HUD_MATRIX === '1') {
        stealthProbeMode = true;
        hudMatrixChecks = await hudMatrixSmoke({ page, idle, calls, out: HERE, getDriver: () => driver, setDriver: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); },
            only: process.env.AVERETH_HUD_MATRIX_ONLY ? new RegExp(process.env.AVERETH_HUD_MATRIX_ONLY) : null });
        stealthProbeMode = false;
    }
    const startStatsFive = await page.evaluate(async () => {
        const { foldChat } = await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const s = foldChat(SillyTavern.getContext().chat).state.entities.pc.sheet;
        return s.hp === 80 && s.mp === 72 && Object.entries(s.stats).every(([k, v]) => v === (['INT', 'WIL'].includes(k) ? 6 : 5));
    });
    let financeChecks = null;
    if (process.env.AVERETH_SMOKE_FINANCE === '1') {
        financeMode = true;
        financeChecks = await financeSmoke({ page, send, idle, calls, turns: finance,
            onReload: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); } });
        financeMode = false;
    }
    let saveRecoveryChecks = null;
    if (process.env.AVERETH_SMOKE_SAVE_RECOVERY === '1') {
        await driver.connect();await idle();
        // A reconnect completed during generation can leave ST 1.19's send button hidden after reload.
        // Ask the real connection UI again while idle; never unhide the button by editing its DOM.
        await page.evaluate(()=>$('#api_button_openai').trigger('click'));
        await page.waitForSelector('#send_but',{state:'visible'});
        // Real ST/client/filesystem and Driver, simulated HTTP500 only: not a native Windows EPERM test.
        const events = chat => chat.flatMap(m => m.extra?.avereth?.events || []);
        const beforeEvents = events(await driver.chat()), beforeCalls = calls.length;
        let failedWrites = 0, rejecting = true;
        injectingSaveFailure = true;
        const failure = async route => {
            if (!rejecting) return route.continue();
            failedWrites++;
            await route.fulfill({ status:500, contentType:'application/json', body:'{"error":"simulated_save_failure"}' });
        };
        await page.route('**/api/chats/save',failure);
        let recovered,stopped;
        try {
            // .201 deliberately blocks before mechanics when the native first save fails. The old Driver
            // auto-retry of a completed turn cannot stand in for the visible, explicit host recovery anymore.
            await page.fill('#send_textarea','#status');await page.click('#send_but');
            // Arch-P5: the status line is polled by interval; Playwright's default (requestAnimationFrame) polling missed
            // the text here although it stood (a probe showed it for 12 s while the wait timed out)
            const statusPoll = { polling: 250 };
            await page.waitForFunction(()=>document.querySelector('#avereth-action-status')?.textContent.includes('Speichern offen'),null,statusPoll);
            stopped={ok:false};
            await page.click('#avereth-action-retry');
            await page.waitForFunction(()=>document.querySelector('#avereth-action-status')?.textContent.includes('save failed'),null,statusPoll);
            if(failedWrites<2)throw new Error('permanent save failure was not exercised');
            rejecting=false;
            await page.click('#avereth-action-retry');
            await page.waitForFunction(()=>document.querySelector('#avereth-action-status')?.textContent==='Gespeichert',null,statusPoll);
            recovered={ok:await driver.verifySaved(await driver.chat(),{complete:true})};
            if(!recovered.ok)throw new Error('explicit save recovery readback differs');
        } finally { await page.unroute('**/api/chats/save',failure); injectingSaveFailure=false; }
        const sameEvents = JSON.stringify(beforeEvents) === JSON.stringify(events(await driver.chat()));
        if (!sameEvents || calls.length !== beforeCalls) throw new Error('save probes executed game/model actions');
        saveRecoveryChecks = { transientSavedAndReadBack: recovered.ok, permanentFailureStops: !stopped.ok,
            noRepeatedEngineOrModel: sameEvents && calls.length === beforeCalls,
            purchaseAndPaymentRecordsPreserved: financeChecks?.nativeOnceNoModel === true && sameEvents };
        driver = new Driver(page, { turnTimeoutMs: 60000 }); // fresh fixture driver only after verified cleanup
    }
    const steps = {};
    let failsoft=null;
    if (process.env.AVERETH_SMOKE_FAILSOFT === '1') {
        probeMode=true;
        const before=await fold();
        await send('FAILSOFT_PLANNER I consider my next action.');
        const state=await fold();
        const visible=await driver.view();
        const saved=await driver.verifySaved(await driver.chat());
        const noBooking=await page.evaluate(()=>{const c=SillyTavern.getContext(),u=c.chat.findLast(m=>m.is_user);return !u.is_system && u.extra.avereth.events.length===0 && u.extra.avereth.continuation?.kind==='planner_not_executed';});
        await send('FAILSOFT_WORLD I wait quietly.');
        const world=await page.evaluate(()=>{const c=SillyTavern.getContext(),m=c.chat.findLast(m=>!m.is_user&&!m.is_system);return m.extra.avereth.extraction.status==='failed' && m.extra.avereth.extraction.incomplete===true && !m.extra.avereth.continuation;});
        // ST's real save API resolves even for this injected HTTP 500. The
        // fixture is a System note only; no Engine event or game value changes.
        injectingSaveFailure=true;
        await page.route('**/api/chats/save',route=>route.fulfill({status:500,contentType:'application/json',body:'{"error":"injected_smoke_save_failure"}'}));
        const saveFault=await page.evaluate(async()=>{
            const c=SillyTavern.getContext();
            const {verifySavedChat}=await import('/scripts/extensions/third-party/avereth-engine/src/v4/continuation.js');
            c.chat.push({mes:'Synthetic persistence probe',is_user:false,is_system:true,extra:{}});
            try {
                await c.saveChat();
                let rejected=false;
                try { await verifySavedChat(c,c.chat.length-1,()=>true); } catch { rejected=true; }
                return {resolved:true,rejected};
            } finally { c.chat.pop(); }
        });
        await page.unroute('**/api/chats/save');
        injectingSaveFailure=false;
        await page.evaluate(async()=>{await SillyTavern.getContext().saveChat();});
        probeMode=false;
        // .201 never turns a failed world read into a silent late gap on the next normal input.
        // Explicitly retry this same extraction with the now-valid scripted response before continuing.
        stealthProbeMode=true; // still a counted recovery probe, outside the original base-turn accounting
        await page.click('#avereth-action-retry');await idle();
        stealthProbeMode=false;
        const resumedWorld=await page.evaluate(()=>SillyTavern.getContext().chat.findLast(m=>!m.is_user&&!m.is_system)?.extra?.avereth?.extraction?.status==='applied');
        failsoft={resumedWorld,saveFault,noBooking,saved,world,visible:JSON.stringify(visible).includes('NOT EXECUTED'),noDuplicateCombat:before.mp===state.mp};
    }
    let fetchChecks = null;
    if (process.env.AVERETH_SMOKE_FETCH === '1') {
        fetchProbeMode = true;
        const before = await driver.chat(), events = chat => chat.flatMap(m => m.extra?.avereth?.events || []);
        const beforeEvents = JSON.stringify(events(before)), beforeCalls = calls.length;
        let rejected = 0;
        const rejectFetch = async route => {
            const body = route.request().postDataJSON();
            if (body?.messages?.some(m => String(m.content).includes('PLAYER MESSAGE:\nFETCH_PLANNER'))) {
                rejected++;
                return route.abort('failed'); // real browser Fetch promise rejection, not an LLM stub exception
            }
            return route.continue();
        };
        await page.route('**/api/backends/chat-completions/generate', rejectFetch);
        let chat, u;
        try {
            await page.fill('#send_textarea','FETCH_PLANNER I ask about lodging nearby.');await page.click('#send_but');
            await page.waitForFunction(()=>document.querySelector('#avereth-action-status')?.textContent.includes('Remoteabschluss unbekannt') && SillyTavern.getContext().chat.findLast(m=>m.is_user)?.extra?.avereth?.interp?.failed);
            await idle();
            chat = await driver.chat(); u = chat.findLastIndex(m => m.is_user);
        } finally { await page.unroute('**/api/backends/chat-completions/generate', rejectFetch); }
        const record = chat[u].extra?.avereth;
        const noExecution = JSON.stringify(events(chat)) === beforeEvents && calls.length === beforeCalls;
        const knownFailure = rejected === 1 && record?.plan?.llm?.length === 1
            && record.plan.llm.every(c => c.error_kind === 'remote_unknown' && !c.unclassified);
        const safe = record?.events?.length===0 && !!record?.interp?.failed;
        const saved = await driver.verifySaved(chat, { complete: true });
        await driver.reload(); // wait for ST initialization and explicitly restore the saved test chat
        driver = new Driver(page, { turnTimeoutMs: 60000 });
        const reloaded = await driver.verifySaved(await driver.chat(), { complete: true });
        const remainedBlocked=await page.locator('#avereth-action-status').innerText();
        if(!remainedBlocked.includes('Remoteabschluss unbekannt'))throw new Error('unknown lease was lost on reload');
        page.once('dialog',d=>d.accept());await page.click('#avereth-action-retry');await idle();
        await page.evaluate(()=>$('#api_button_openai').trigger('click'));await page.waitForSelector('#send_but',{state:'visible'});
        await send('FETCH_RECOVERED I wait quietly.');
        const after = await driver.chat(), next = after.findLast(m => m.is_user)?.extra?.avereth;
        const reply = after.findLast(m => !m.is_user && !m.is_system)?.extra?.avereth;
        fetchChecks = {
            classifiedOncePerAttempt: knownFailure,
            safeNonexecution: noExecution && safe,
            savedAndReloaded: saved && reloaded,
            normalTurnResumedOnce: calls.length === beforeCalls + 3
                && next?.events?.filter(e => e.t === 'turn.begun').length === 1 && reply?.extraction?.status === 'applied'
                && JSON.stringify(after[u].extra?.avereth?.events) === '[]',
        };
        fetchProbeMode = false;
    }
    // UI-0 (E0): the host contract, observed over the base turns (a narrated turn and a swipe), nothing changed
    const hostContract = process.env.AVERETH_SMOKE_HOST_CONTRACT === '1';
    if (hostContract) await hostContractStart({ page, stream: { on: true, off: false }[process.env.AVERETH_CONTRACT_STREAM] ?? null });
    for (const t of TURNS) {
        await send(t.player);
        const view = await driver.view();
        steps[t.key] = { look: await look(t.player), state: await fold(), plans: calls.filter((c) => c.purpose === 'plan').length,
            screen: screenText(view), visible: view.messages.at(-1) };
        if (t.key === 'world') {
            // swipe the world use's reply: the plan of the message is reused, nothing is planned or rolled again
            await page.evaluate(() => { document.querySelector('#chat .last_mes .swipe_right')?.click(); });
            await page.waitForTimeout(400);
            await idle();
            steps.swipe = { look: await look(t.player), state: await fold(), plans: calls.filter((c) => c.purpose === 'plan').length };
        }
    }
    let hostContractChecks = null;
    if (hostContract) {
        const contractResult = await hostContractFinish({ page, turn: TURNS[0].player, swiped: TURNS.find((t) => t.key === 'world').player });
        fs.writeFileSync(path.join(HERE, 'host_contract.json'), JSON.stringify(contractResult, null, 1));
        hostContractChecks = contractResult.checks;
    }
    // This probe reuses the base Barkscorpion prefix, before later modules replace the chat with historical fixtures.
    let nativeWorldChecks=null;
    if(process.env.AVERETH_SMOKE_NATIVE_WORLD==='1'){stealthProbeMode=true;nativeWorldChecks=await nativeWorldSaveSmoke({page,send,idle,calls,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});stealthProbeMode=false;}
    let actionReviewChecks=null;
    if(process.env.AVERETH_SMOKE_ACTION_REVIEW==='1')actionReviewChecks=await actionReviewSmoke({page,idle,calls,saveFailure:async work=>{injectingSaveFailure=true;try{return await work();}finally{injectingSaveFailure=false;}}});
    let actionHudChecks=null;
    if(process.env.AVERETH_SMOKE_ACTION_HUD==='1'){stealthProbeMode=true;actionHudChecks=await actionHudSmoke({page,send,idle,calls,reconnect:()=>driver.connect(),onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});stealthProbeMode=false;}
    let stealthChecks = null;
    if (process.env.AVERETH_SMOKE_STEALTH === '1') {
        stealthProbeMode = true;
        stealthChecks = await stealthSmoke({ page, send, idle, calls, driver: () => driver,
            onReload: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); } });
        stealthProbeMode = false;
    }
    let uiChecks = null;
    if (process.env.AVERETH_SMOKE_UI === '1') {
        stealthProbeMode = true;
        uiChecks = await uiSmoke({ page, send, idle, out: HERE, onReload: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); } });
        stealthProbeMode = false;
    }
    let rereadChecks=null;
    if (process.env.AVERETH_SMOKE_REREAD === '1') { stealthProbeMode=true; rereadChecks=await rereadSmoke({page,send,idle,calls,driver:()=>driver,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}}); stealthProbeMode=false; }
    let continuityChecks=null;
    if (process.env.AVERETH_SMOKE_CONTINUITY === '1') { stealthProbeMode=true; continuityChecks=await continuitySmoke({page,send,idle,calls,driver:()=>driver,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});stealthProbeMode=false; }
    let board159Checks=null;
    if(process.env.AVERETH_SMOKE_BOARD159 === '1'){stealthProbeMode=true;board159Checks=await board159Smoke({page,send,idle,calls,worldTimings,out:HERE,driver:()=>driver,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});stealthProbeMode=false;}
    let qol160Checks = null;
    if (process.env.AVERETH_SMOKE_QOL160 === '1') { stealthProbeMode = true; qol160Checks = await qol160Smoke({ page, send, idle, calls, driver: () => driver, onReload: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); }, out: HERE }); stealthProbeMode = false; }
    let pulse162Checks = null;
    if (process.env.AVERETH_SMOKE_PULSE162 === '1') { stealthProbeMode = true; pulse162Checks = await pulse162Smoke({ page, send, idle, calls, driver: () => driver, onReload: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); }, out: HERE }); stealthProbeMode = false; }
    let npc169Checks = null;
    if (process.env.AVERETH_SMOKE_NPC169 === '1') { stealthProbeMode = true; npc169Checks = await npc169Smoke({ page, send, idle, calls, onReload: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); }, out: HERE }); stealthProbeMode = false; }
    let npc172Checks = null, pilot01Checks = null;
    if (process.env.AVERETH_SMOKE_NPC172 === '1') { stealthProbeMode = true; npc172Checks = await npc172Smoke({ page, send, idle, calls, onReload: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); }, out: HERE }); stealthProbeMode = false; }
    if (process.env.AVERETH_SMOKE_PILOT01 === '1') { stealthProbeMode = true; pilot01Checks = await pilot01Smoke({ page, send, idle, calls, onReload: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); }, out: HERE }); stealthProbeMode = false; }
    let pulse167Checks = null;
    if (process.env.AVERETH_SMOKE_PULSE167 === '1') { stealthProbeMode = true; pulse167Checks = await pulse167Smoke({ page, send, idle, calls, driver: () => driver, onReload: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); }, out: HERE }); stealthProbeMode = false; }
    let pulse164Checks = null;
    if (process.env.AVERETH_SMOKE_PULSE164 === '1') { stealthProbeMode = true; pulse164Checks = await pulse164Smoke({ page, send, idle, calls, driver: () => driver, onReload: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); }, out: HERE }); stealthProbeMode = false; }
    let ui161Checks = null;
    if (process.env.AVERETH_SMOKE_UI161 === '1') { stealthProbeMode = true; ui161Checks = await ui161Smoke({ page, send, idle, calls, driver: () => driver, onReload: () => { driver = new Driver(page, { turnTimeoutMs: 60000 }); }, out: HERE }); stealthProbeMode = false; }
    let tradeChecks = null;
    if (process.env.AVERETH_SMOKE_TRADE_HUD === '1') {
        stealthProbeMode=true;
        tradeChecks=await tradeHudSmoke({page,calls,worldTimings,idle,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});},out:HERE});
        stealthProbeMode=false;
    }
    let campChecks = null;
    if (process.env.AVERETH_SMOKE_USER07_CAMP === '1') {
        stealthProbeMode = true;
        campChecks = await campSmoke({page,send,calls,worldTimings,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});},out:HERE});
        stealthProbeMode = false;
    }
    let bossloot193Checks = null;
    if (process.env.AVERETH_SMOKE_PILOT01 === '1') { stealthProbeMode = true; bossloot193Checks = await bossloot193Smoke({page,send,calls,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});},out:HERE}); stealthProbeMode = false; }
    let user05Checks=null;
    if(process.env.AVERETH_SMOKE_USER05==='1'){stealthProbeMode=true;user05Checks=await user05Smoke({page,idle,calls,worldTimings,saveFailure:async work=>{injectingSaveFailure=true;try{return await work();}finally{injectingSaveFailure=false;}},onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});},out:HERE});stealthProbeMode=false;}
    const status = await page.evaluate(() => document.getElementById('avereth_status')?.textContent || '');
    await page.evaluate(async () => { await SillyTavern.getContext().saveChat(); });
    await page.waitForTimeout(800);
    const actionHostChecks = process.env.AVERETH_SMOKE_ACTION_HOST === '1' ? await actionHostSmoke({page,send,idle}) : null;
    let partyChecks;
    if (process.env.AVERETH_SMOKE_PARTY217==='1') {
        stealthProbeMode=true;
        partyChecks=await partySmoke({page,send,idle,calls,out:HERE,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});
        stealthProbeMode=false;
    }
    // UI-1 (E1, .271): "Wege & Ziele", the typed travel draft, D9, #go and R1 in the host (tools/st_live/travel271_smoke.mjs)
    let travelChecks;
    if (process.env.AVERETH_SMOKE_TRAVEL271==='1') {
        stealthProbeMode=true;
        travelChecks=await travelSmoke({page,idle,calls,out:HERE,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});
        stealthProbeMode=false;
    }
    // E3/M2 (.272): the central action area (tools/st_live/hub272_smoke.mjs)
    let hubChecks;
    if (process.env.AVERETH_SMOKE_HUB272==='1') {
        stealthProbeMode=true;
        hubChecks=await hubSmoke({page,idle,calls,out:HERE,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});
        stealthProbeMode=false;
    }
    // E5/M2 (.272): the scene background with artificial test images (tools/st_live/bg272_smoke.mjs)
    let bgChecks;
    if (process.env.AVERETH_SMOKE_BG272==='1') {
        stealthProbeMode=true;
        bgChecks=await bgSmoke({page,idle,calls,out:HERE,user:USER,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});
        stealthProbeMode=false;
    }
    // IMM (.283): pictures, music and ambient sound with artificial test media (tools/st_live/atmosphere_smoke.mjs)
    let atmosphereChecks;
    if (process.env.AVERETH_SMOKE_ATMOSPHERE==='1') {
        stealthProbeMode=true;
        atmosphereChecks=await atmosphereSmoke({page,idle,calls,out:HERE,user:USER,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});
        stealthProbeMode=false;
    }
    // E6/E7 (M3, .273): contracts, board, rest, inventory and the ground (tools/st_live/ops273_smoke.mjs)
    let opsChecks;
    if (process.env.AVERETH_SMOKE_OPS273==='1') {
        stealthProbeMode=true;
        opsChecks=await opsSmoke({page,idle,calls,out:HERE,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});
        stealthProbeMode=false;
    }
    // E8/E9 (M4, .274): the Charakter pane, the payment card and the Dungeon map (tools/st_live/growth274_smoke.mjs)
    let growthChecks;
    if (process.env.AVERETH_SMOKE_GROWTH274==='1') {
        stealthProbeMode=true;
        growthChecks=await growthSmoke({page,idle,calls,out:HERE,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});
        stealthProbeMode=false;
    }
    // E10 (M5, .275): the people of the scene as cards (tools/st_live/people275_smoke.mjs)
    let peopleChecks;
    if (process.env.AVERETH_SMOKE_PEOPLE275==='1') {
        stealthProbeMode=true;
        peopleChecks=await peopleSmoke({page,idle,calls,out:HERE,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});
        stealthProbeMode=false;
    }
    // .276 (review of .275): keys, double-clicks, the party's second steps and the turn card (tools/st_live/fix276_smoke.mjs)
    let fixChecks;
    if (process.env.AVERETH_SMOKE_FIX276==='1') {
        stealthProbeMode=true;
        fixChecks=await fixSmoke({page,idle,calls,out:HERE,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000});}});
        stealthProbeMode=false;
    }
    let streamingChecks;
    if (process.env.AVERETH_SMOKE_NARRATOR_STREAMING === '1') {
        stealthProbeMode = true;
        streamingChecks = await narratorStreamingSmoke({ page, calls, worldTimings, out: HERE,
            occupancy: () => ({ activeUnits, peakUnits, capacityRejections }) });
        stealthProbeMode = false;
    }
    let prefixChecks;
    if (process.env.AVERETH_SMOKE_PREFIX === '1') {
        stealthProbeMode = true;
        prefixChecks = await prefixSmoke({page,send,idle,calls,out:HERE,contract});
        stealthProbeMode = false;
    }
    const costChecks=process.env.AVERETH_SMOKE_HOST_COST === '1' ? await hostCostSmoke({page,out:HERE,calls}) : null;
    result = { rereadChecks, hostContractChecks, travelChecks, hubChecks, bgChecks, atmosphereChecks, opsChecks, growthChecks, peopleChecks, fixChecks, campaignChecks, campaign277Checks, campaign278Checks, campaignCurrentChecks, line279Checks, hudMatrixChecks, partyChecks, tradeChecks, campChecks, costChecks, prefixChecks, streamingChecks, nativeWorldChecks, user05Checks, actionReviewChecks, capacity:{peakUnits,activeUnits}, actionHudChecks, actionHostChecks, bossloot193Checks, toggle, greeting, afterCreation, startStatsFive, steps, status, delayedRecoverySave, failsoft, financeChecks, saveRecoveryChecks, fetchChecks, stealthChecks, uiChecks, continuityChecks, board159Checks, qol160Checks, ui161Checks, pulse162Checks, pulse164Checks, pulse167Checks, npc169Checks, npc172Checks, pilot01Checks };
} catch (error) {
    const screen = await page.evaluate(() => ({ url: location.href, text: document.body.innerText.slice(-8000),
        chat: window.SillyTavern?.getContext?.()?.chat?.map(m => ({ user: m.is_user, system: m.is_system, text: m.mes?.slice(0, 120) })) })).catch(() => null);
    await page.screenshot({path:path.join(HERE,'failure.png'),fullPage:false}).catch(()=>{});
    fs.writeFileSync(path.join(HERE, 'failure.json'), JSON.stringify({ error: String(error), screen, pageErrors }, null, 2));
    throw error;
} finally {
    await browser.close();
    const closed=new Promise(resolve=>st.once('close',resolve));
    st.kill();await closed;
    await new Promise(resolve=>mock.close(resolve));
    if (secretsBefore === null) fs.rmSync(secretsFile, { force: true }); else fs.writeFileSync(secretsFile, secretsBefore);
}

// ------------------------------------------------------------------------------------------------ checks
if (stage) stage.finish(HERE, result);
else {
const chatDir = path.join(USER, 'chats', CARD);
const chatText = fs.existsSync(chatDir) ? fs.readdirSync(chatDir).map((f) => fs.readFileSync(path.join(chatDir, f), 'utf8')).join('\n') : '';
const { toggle, greeting, afterCreation, steps, status } = result;
const S = (k) => steps[k] || {};
const normalCalls=calls.filter(c=>!c.probe);
const plans = normalCalls.filter((c) => c.purpose === 'plan');
const narr = normalCalls.filter((c) => c.purpose === 'narrator');
const engineOf = (c) => String(c?.messages?.find((m) => String(m.content).startsWith('[AVERETH ENGINE'))?.content || '');
const narratorFor = (key) => narr.filter((c) => c.lastUser.includes(TURNS.find((t) => t.key === key).player));
const checks = { capacityAtMostFour:result.capacity.peakUnits<=4,
    ...(extractor261 ? {
        rootAudit: S('burrow').look.next?.extraction?.llm?.[0].discarded_root?.join() === 'memory',
        emptyReportRecovered: sentEmptyExtraction && S('alias').look.next?.extraction?.status === 'applied' &&
            S('alias').look.next.extraction.llm.map(c => c.purpose).join() === 'extract,extract_repair',
    } : {}),
    ...Object.fromEntries(Object.entries(result.hostContractChecks || {}).map(([k,v]) => [`hostContract_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.travelChecks || {}).map(([k,v]) => [`travel271_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.hubChecks || {}).map(([k,v]) => [`hub272_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.bgChecks || {}).map(([k,v]) => [`bg272_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.atmosphereChecks || {}).map(([k,v]) => [`atmosphere_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.opsChecks || {}).map(([k,v]) => [`ops273_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.growthChecks || {}).map(([k,v]) => [`growth274_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.peopleChecks || {}).map(([k,v]) => [`people275_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.fixChecks || {}).map(([k,v]) => [`fix276_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.campaignChecks || {}).map(([k,v]) => [`campaign276_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.campaign277Checks || {}).map(([k,v]) => [`campaign277_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.campaign278Checks || {}).map(([k,v]) => [`campaign278_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.line279Checks || {}).map(([k,v]) => [`line279_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.hudMatrixChecks || {}).map(([k,v]) => [`hudMatrix_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.campaignCurrentChecks || {}).map(([k,v]) => [`campaign_current_${k}`,v])),
    ...result.streamingChecks,
    ...Object.fromEntries(Object.entries(result.tradeChecks || {}).map(([k,v]) => [`tradeHud_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.actionHudChecks || {}).map(([k,v]) => [`actionHud_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.partyChecks || {}).map(([k,v]) => [`party_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.actionHostChecks || {}).map(([k,v]) => [`actionHost_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.nativeWorldChecks || {}).map(([k,v])=>[`nativeWorld_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.user05Checks || {}).map(([k,v])=>[`user05_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.ui161Checks || {}).map(([k, v]) => [`ui161_${k}`, v])),
    ...Object.fromEntries(Object.entries(result.pulse162Checks || {}).map(([k, v]) => [`pulse162_${k}`, v])),
    ...Object.fromEntries(Object.entries(result.pulse164Checks || {}).map(([k, v]) => [`pulse164_${k}`, v])),
    ...Object.fromEntries(Object.entries(result.pulse167Checks || {}).map(([k, v]) => [`pulse167_${k}`, v])),
    ...Object.fromEntries(Object.entries(result.npc169Checks || {}).map(([k, v]) => [`npc169_${k}`, v])),
    ...Object.fromEntries(Object.entries(result.npc172Checks || {}).map(([k, v]) => [`npc172_${k}`, v])),
    ...Object.fromEntries(Object.entries(result.pilot01Checks || {}).map(([k, v]) => [`pilot01_${k}`, v])),
    ...Object.fromEntries(Object.entries(result.campChecks || {}).map(([k,v]) => [`camp_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.bossloot193Checks || {}).map(([k,v]) => [`bossloot193_${k}`,v])),
    ...result.prefixChecks,
    ...result.costChecks,
    startStatsFive: result.startStatsFive,
    ...Object.fromEntries(Object.entries(result.qol160Checks || {}).map(([k, v]) => [`qol160_${k}`, v])),
    ...Object.fromEntries(Object.entries(result.board159Checks || {}).map(([k,v])=>[`board159_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.continuityChecks || {}).map(([k,v]) => [`continuity_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.rereadChecks || {}).map(([k,v]) => [`reread_${k}`,v])),
    ...Object.fromEntries(Object.entries(result.uiChecks || {}).map(([k,v]) => [`ui_${k}`,v])),
    ...(result.stealthChecks ? Object.fromEntries(Object.entries(result.stealthChecks).map(([k,v]) => [`stealth_${k}`, v])) : {}),
    ...(result.saveRecoveryChecks ? Object.fromEntries(Object.entries(result.saveRecoveryChecks).map(([k, v]) => [`save_${k}`, v])) : {}),
    ...(result.financeChecks ? Object.fromEntries(Object.entries(result.financeChecks).map(([k, v]) => [`finance_${k}`, v])) : {}),
    ...(result.fetchChecks ? Object.fromEntries(Object.entries(result.fetchChecks).map(([k, v]) => [`fetch_${k}`, v])) : {}),
    ...(process.env.AVERETH_SMOKE_FAILSOFT === '1' ? {failsoftPlannerVisible:result.failsoft?.visible && result.failsoft?.noBooking,failsoftSaved:result.failsoft?.saved,failsoftWorldTerminal:result.failsoft?.world,failsoftWorldExplicitResume:result.failsoft?.resumedWorld,failsoftNoDuplicateCombat:result.failsoft?.noDuplicateCombat,failsoftDetectsSwallowedSave:result.failsoft?.saveFault?.resolved && result.failsoft?.saveFault?.rejected} : {}),
    ...(process.env.AVERETH_SMOKE_PROVIDER_ERROR === '1' ? {
        transientProviderRecoveredOnce: narratorFor('burrow').length === 2 && S('burrow').look.record?.events?.filter(e => e.t === 'turn.begun').length === 1,
    } : {}),
    ...(process.env.AVERETH_SMOKE_EMPTY_NARRATOR === '1' ? {
        emptyNarratorRecoveredOnce: narratorFor('burrow').length === 2 && narratorFor('burrow').filter(c => c.empty).length === 1,
        runnerWaitsForDelayedRecoverySave: result.delayedRecoverySave && !!S('burrow').state.encounter,
    } : {}),
    campaignV4AtGreeting: greeting.some((e) => e.t === 'campaign.started' && e.runtime === 'v4'),
    plannerWithoutSwitch: !toggle.before.exists && toggle.before.setting === null,
    campaignPinnedToC: greeting.some((e) => e.t === 'campaign.started' && e.path === 'c'),
    creationWithoutPlanner: afterCreation === 0,
    runnerSeparatesVisibleEngine: !!S('burrow').visible.engine && !S('burrow').visible.text.includes(S('burrow').visible.engine)
        && S('burrow').screen.includes('[ENGINE RESULT]') && S('burrow').screen.includes('[NARRATOR'),
    // one planner call per free-text message, none for the question back and none for the swipe
    onePlanPerMessage: plans.length === TURNS.length && !calls.some((c) => c.purpose === 'interpret'),
    // every reply read once (the swiped one too): the barrier and the extractor as in Runtime V4
    extractPerReply: normalCalls.filter((c) => c.purpose === 'extract').length === narr.filter(c => !c.empty).length - (process.env.AVERETH_SMOKE_PROVIDER_ERROR === '1' ? 1 : 0) + (extractor261 ? 1 : 0),
    planCallParams: plans.every((c) => !c.stream && c.model === 'mock-narrator' && c.temperature === 0.1 && c.maxTokens === 2000),
    fightPromptInFight: plans.slice(1).every((c) => String(c.messages[0].content).startsWith('You are the intent planner')) && String(plans[0].messages[0].content).startsWith('You are the command interpreter'),
    keyAddedBySillyTavern: calls.length > 0 && calls.every((c) => c.auth === `Bearer ${DUMMY_KEY}`),
    keyNeverInBrowser: keyInBrowser.length === 0,
    keyNotInChatFile: chatText.length > 0 && !chatText.includes(DUMMY_KEY),
    // Arch-P3 (adapted expectation, Fachplan §13.4.5): the extractor's `area` report is removed (no line type of the current
    // contract; tools/extract_adapter.mjs drops it). A level window the reply narrates for a new place is no longer taken
    // over: encounter levels come from the world's areas only. Was areaWindowCommitted ([1,3] from the scripted report).
    areaWindowNotFromReply: S('burrow').state?.areaLevels == null && !/AREA LEVELS.*1–3/.test(S('burrow').look.next?.display || ''),
    fightOpened: S('burrow').state?.encounter === true && S('burrow').state.foes.length === 3,
    // 1 alias: Flame Lance on B, booked by the engine; A's own reading (kept in the record) was a Basic Attack
    aliasBooksFlameLance: S('alias').look.pcSteps[0]?.skill === 'mage.flame_lance' && S('alias').look.pcSteps[0]?.target === B && S('alias').state.mp === S('burrow').state.mp - 16
        && S('alias').look.record?.plan?.version === PLANNER_VERSION && S('alias').look.record?.ir?.reason === 'planner'
        && /Alaric: Flame Lance → Barkscorpion B|Flame Lance/.test(engineOf(narratorFor('alias')[0])) && !/Alaric[^\n]*Basic Attack/.test(engineOf(narratorFor('alias')[0])),
    aliasA0WasBasicAttack: S('alias').look.record?.plan?.a0?.skill === 'mage.basic_attack',
    // 2 the safety catch: a question in a System panel, nothing spent, no narrator call.
    // The chosen style supplies the display order. Check the exact three options, including multiplicity.
    typoAsks: S('typo').look.next?.system === true && /CLARIFY/.test(S('typo').look.next.mes)
        && /^Options: (.+)$/m.exec(S('typo').look.next.mes)?.[1].split(' · ').sort().join(' · ') === 'Arcane Wave · Basic Attack · Flame Lance'
        && S('typo').state.mp === S('alias').state.mp && narratorFor('typo').length === 0 && S('typo').look.record?.events?.length === 0,
    // 3 a skill on a thing: cost and check die, the narrator told it is an attempt with no effect on any combatant
    worldUseBooked: S('world').look.pcSteps[0]?.kind === 'ability_world' && S('world').look.pcSteps[0]?.goal === 'drop them into the hollow' && S('world').state.mp === S('typo').state.mp - 16
        && /an attempt on a thing, his action this Turn\. CHECK DIE d100 = \d+/.test(engineOf(narratorFor('world')[0])),
    // 4 the swipe: a new reply, the same plan, events and MP; no second planner call
    swipeReusesPlan: S('swipe').plans === S('world').plans && JSON.stringify(S('swipe').look.record?.events) === JSON.stringify(S('world').look.record?.events)
        && S('swipe').state.mp === S('world').state.mp && narratorFor('world').length === 2 && engineOf(narratorFor('world')[1]) === engineOf(narratorFor('world')[0])
        && S('swipe').look.next?.swipes === 2,
    // 5 search in a fight: what he meant, visibly not taken (narrator block and the System lines under the reply)
    searchNotTaken: S('search').look.pcSteps.length === 0 && /searching is not possible during a fight/.test(S('search').look.planNotes[0] || '')
        && /- NOT TAKEN THIS TURN \(it does not happen; do not narrate it as done\): searching is not possible during a fight/.test(engineOf(narratorFor('search')[0]))
        && /NOT TAKEN — searching is not possible during a fight/.test(`${S('search').look.next?.display}\n${S('search').look.next?.shown}`),
    bandAreaOnce: S('area').look.pcSteps[0]?.skill === 'mage.arcane_wave' && S('area').look.pcSteps[0]?.strikes?.length === 2
        && S('area').state.mp === S('search').state.mp - 14,
    proseOnlyRequests: narr.every((c) => engineOf(c).trimEnd().endsWith(V4_OUTPUT_LINE)),
    statusLine: status.includes(`Avereth Engine ${ENGINE_VERSION}`) && /runtime v4 \(LLM: custom endpoint\)/.test(status) && /integrity: OK/.test(status),
    ...Object.fromEntries(Object.entries(result.actionReviewChecks || {}).map(([k,v])=>[`actionReview_${k}`,v])),
    noHordeRequests: hordeRequests === 0,
    noPageErrors: pageErrors.length === 0,
};
// a check without a boolean result (an undefined drops out of the JSON) is reported as failed by its name
for (const [k, v] of Object.entries(checks)) if (typeof v !== 'boolean') { console.log(`CHECK WITHOUT A BOOLEAN RESULT: ${k}=${String(v)} (counted as failed)`); checks[k] = false; }
fs.writeFileSync(path.join(HERE, 'result.json'), JSON.stringify({ checks, toggle, steps, status, calls: calls.map((c) => ({ purpose: c.purpose, mockMs: c.durationMs, finished: c.finished, stream: c.stream, temperature: c.temperature, max_tokens: c.maxTokens, auth: c.auth ? 'Bearer <dummy>' : null, n: c.messages.length, lastUser: c.lastUser.slice(-80) })), keyInBrowser, pageErrors, injectedSaveErrors }, null, 1));
// Lorebook check (v0.15): with AVERETH_LOREBOOK_DUMP=1 (not an AVERETH_SMOKE_ switch: isolated.mjs passes it through) the narrator requests as SillyTavern sent them (World Info
// block included) go to narrator_prompts.json in the sandbox output, for tools/lorebook_st_check.mjs
if (process.env.AVERETH_LOREBOOK_DUMP === '1') fs.writeFileSync(path.join(HERE, 'narrator_prompts.json'), JSON.stringify(narr.map((c) => ({ lastUser: c.lastUser, messages: c.messages })), null, 1));
fs.writeFileSync(path.join(HERE, 'planner_alias_request.json'), JSON.stringify(plans[1]?.messages || [], null, 1));
fs.writeFileSync(path.join(HERE, 'narrator_world_request.json'), JSON.stringify(narratorFor('world')[0]?.messages || [], null, 1));
console.log(JSON.stringify(checks, null, 1));
console.log(JSON.stringify({ calls: calls.map((c) => `${c.purpose}${c.purpose === 'narrator' ? '' : ` t=${c.temperature}`}`), status, keyInBrowser, pageErrors: pageErrors.slice(0, 5) }, null, 1));
console.log(Object.values(checks).every(Boolean) ? 'LIVE SILLYTAVERN SMOKE C: OK' : 'LIVE SILLYTAVERN SMOKE C: FAILED');
process.exit(Object.values(checks).every(Boolean) ? 0 : 1);
}
