// Installed extension in real ST, local scripted replies only.
//   AVERETH_ST_SANDBOX=/tmp/... node tools/st_live/isolated.mjs --mode stage
// run_c.mjs supplies its entire guard/setup/teardown and limits this mode to a fresh campaign.
// For exploratory tours runPlaytest(callback) additionally accepts a callback in the calling Node process.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import net from 'node:net';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { assertSandbox, sandboxRoot, acquireLock, ST_PINS, PORTS } from './sandbox.mjs';

let tour;
// Kampfregie (.303, Fachplan 12 P6): the targeted modes kampfregie and kommentar of isolated.mjs play their probe as this
// stage mode's journey, with the probe's mock answers (a smoke, not an exploration: same setup, guard and teardown)
const PROBES = { AVERETH_SMOKE_LOCAL_TRAVEL: './local_travel_smoke.mjs', AVERETH_SMOKE_KAMPFREGIE: './kampfregie_smoke.mjs', AVERETH_SMOKE_KOMMENTAR: './kommentar_smoke.mjs' };
const probeFile = Object.entries(PROBES).find(([k]) => process.env[k] === '1')?.[1];
const probe = probeFile ? (await import(probeFile)).probe : null;
export const mockWindows=()=>tour?.windows || [];
let held = null;
const hold = purpose => { held = purpose; };

export async function runPlaytest(callback) {
    const {st, root, marker} = assertSandbox(process.env.AVERETH_ST_DIR);
    sandboxRoot(root);
    assert.equal(marker.st_version, '1.19.1');
    assert.equal(execFileSync('git',['rev-parse','HEAD'],{ cwd: st, encoding:'utf8' }).trim(), ST_PINS['1.19.1']);
    assert.equal(typeof callback, 'function');
    for (const port of Object.values(PORTS)) {
        await new Promise((ok,fail) => {
            const server = net.createServer();
            server.once('error', fail);
            server.listen(port, '127.0.0.1', () => server.close(ok));
        });
    }
    const unlock = acquireLock(root);
    try {
        tour = callback;
        await import('./run_c.mjs?stage');
    } finally { unlock(); }
}

// A fixed answer on a swipe can use cached extraction. Vary that one line in the mock to exercise re-extraction.
// Only the test controls the timing of the reply, allowing checks both during narration and during extraction.
let variants = 0;
export async function mockReply(call, text, response) {
    if (held === call.purpose) {
        const deadline = Date.now() + 30000;
        while (held === call.purpose && !response.destroyed && Date.now() < deadline)
            await new Promise(resolve => setTimeout(resolve, 25));
    }
    const answer = tour?.answer || probe?.answer;
    if(answer)return answer(call)??text;
    if (!tour && call.purpose === 'narrator' && call.lastUser.includes('I shout to my party members') && ++variants > 1)
        return text + ' Echo ' + variants + '.';
    return text;
}

const loadGzip = file => JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../../tests/'+file,import.meta.url))));
export async function play(args) {
    const { page, idle, out, calls, pageErrors, keyInBrowser } = args;
    page.setDefaultTimeout(12000);
    await page.setViewportSize({ width: 1600, height: 940 });
    const check = {};
    const details = {};
    // A generation can be idle before ST completes the native save (including Translate's edit listener).
    // Avoid swapping out a chat while that listener is still writing it, even on a slow sandbox.
    const settled = async () => {
        await idle();
        await page.evaluate(async () => {
            const host = await import('/script.js');
            let quiet = 0;
            for (let i=0; i<400; i++) {
                await new Promise(resolve => setTimeout(resolve,50));
                quiet = host.isChatSaving ? 0 : quiet + 1;
                if (quiet >= 6) return;
            }
            throw new Error('ST still saving the current chat');
        });
    };
    // The test can load a COPY of a bundled fixture into ST's current disposable chat. Save & reload through ST.
    const seed = async chat => {
        assert.ok(Array.isArray(chat) && chat.length);
        await settled();
        await page.evaluate(async list => {
            const c = SillyTavern.getContext();
            c.chat.splice(0, c.chat.length, ...list);
            delete c.chatMetadata.pending_action_input;
            await c.saveChat();
            await c.reloadCurrentChat();
        }, chat);
        await settled();
    };
    const fixture = async (name, end) => {
        const source = name === 'user30' ? loadGzip('v4/fixtures/user30_288.json.gz')
          : name === 'user29' ? loadGzip('v4/fixtures/user29_287.json.gz')
          : loadGzip('ui/fixtures/scenarios.json.gz').scenarios[name];
        if (!source) throw new Error('Unknown fixture ' + name);
        await seed(source.chat.slice(0, end));
    };
    const status = () => page.evaluate(async () => {
        const base = '/scripts/extensions/third-party/avereth-engine/src/';
        const { foldChat, rec } = await import(base+'host.js');
        const { actionPrefix } = await import(base+'action_input.js');
        const c = SillyTavern.getContext(), chat = c.chat, u = chat.findLast(x=>x.is_user);
        const {state:s,errors} = foldChat(chat);
        return {n: chat.length, user:u?.mes, mode:s.mode, place:s.scene?.at, mp:s.entities?.pc?.sheet?.mp,
            hp:s.entities?.pc?.sheet?.hp, gold:s.entities?.pc?.sheet?.gold, revision:actionPrefix(chat),
            typed: !!rec(u)?.action_input_hash, swipe:chat.at(-1)?.swipe_id, extraction:rec(chat.at(-1))?.extraction?.status,
            turns:rec(u)?.events?.filter(e=>e.t==='turn.begun').length,
            events:chat.reduce((n,m)=>n+(rec(m)?.events?.length||0),0), errors:errors?.length || 0,
            last:(rec(u)?.events || []).map(e=>e.t), draft:document.querySelector('#send_textarea').value};
    });
    const shot = async name => {
        assert.match(name, /^[a-zA-Z0-9_-]+$/);
        await page.evaluate(async()=>{ await document.fonts.ready; await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))); });
        await page.screenshot({path:path.join(out, name+'.jpg'), quality:90});
    };
    const callback = tour || probe || (await import('./stage_journey.mjs')).journey;
    try {
        await settled();
        await callback({...args, idle:settled, status, shot, seed, fixture, hold, check, details});
    } catch (error) {
        if (!tour) fs.writeFileSync(path.join(out,'partial.json'), JSON.stringify({check,details},null,2)+'\n');
        throw error;
    } finally { hold(null); }
    check.noKeyInBrowser = keyInBrowser.length === 0;
    const unexpected = pageErrors.filter(e=>!e.includes('Clicked stop button'));
    check.noUnexpectedBrowserError = unexpected.length === 0;
    if (unexpected.length) console.warn('Unexpected page errors',unexpected.slice(0,4));
    return {checks:check, details, pageErrors, calls:calls.map(({purpose,finished,durationMs})=>({purpose,finished,durationMs}))};
}

export function finish(out, result) {
    const fail = Object.keys(result.checks).filter(k=>result.checks[k]!==true);
    fs.writeFileSync(path.join(out,'result.json'), JSON.stringify(result,null,2)+'\n');
    console.log(JSON.stringify(result.checks, null, 2));
    console.log('LIVE SILLYTAVERN '+(tour?'EXPLORATION':'SMOKE C')+': '+(fail.length?'FAILED':'OK'));
    if (fail.length) process.exitCode = 1;
}
