// User28 U28-17 (testrun_10b/user-20261212-025145-287, T51 and T53): his hunt for the reedcats found each of them with his
// message; the engine set the reedcat into the scene before the narration (scene.entered MEDIUM in the player's record).
// The reply that showed it drinking at the pool had no ACTIVE SCENE line: the panel announced only those who entered
// with the reply itself. Here: a creature whose presence began this turn (scene.since) is announced by the reply of
// this turn, whether the engine or the reply set it here; a later turn does not announce it again.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { worldPanel } from '../../src/display.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';

const content = await loadProductContent();
const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user28_287_trade.json.gz', import.meta.url))));
const CAT_A = 'mon.reedcat.hunt.51';

// the archived extractor answer of T51 (M112), unchanged
const T51 = [
    '{"type":"answer","step":"1","minutes":20,"done":true}',
    '{"type":"aware","who":"mon.reedcat.hunt.51","level":"unaware"}',
    '{"type":"fact","s":"mon.reedcat.hunt.51","p":"seen","o":"drinking at a shallow pool in the wide marsh, thirty paces off, unaware"}',
].join('\n');

function state(chat, end) {
    const { state: s, errors } = foldChat(chat, end);
    assert.deepEqual(errors, []);
    return s;
}
/** The panel of the archived reply n, as the runtime builds it (the state before the reply, the reply's record). */
function archivedPanel(n) {
    const r = rec(F.chat[n]);
    return String(worldPanel(state(F.chat, n), content, { state: state(F.chat, n + 1), events: r.events, system: r.system, rejected: r.rejected }) || '');
}
const sceneLines = (panel) => String(panel).split('\n').filter((l) => l.includes('ACTIVE SCENE'));
/** A reply read with the given extractor answer; returns its stored panel. */
async function reply(chat, prose, raw) {
    chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
    const id = chat.length - 1;
    processReplyAny(chat, id, content, {});
    await runExtraction(chat, id, content, async () => raw);
    return String(rec(chat[id]).panel || '');
}

test('U28 T51 (live record): the reedcat the hunt set here before the narration is announced by its reply, once', async () => {
    const before = state(F.chat, 112);
    assert.ok(before.scene.present.includes(CAT_A), 'the engine set it here with his message');
    assert.equal(before.scene.positions[CAT_A]?.band, 'MEDIUM');
    const chat = structuredClone(F.chat.slice(0, 112));
    const panel = await reply(chat, F.chat[112].mes, T51);
    assert.deepEqual(sceneLines(panel).map((l) => l.replace(/^`|`$/g, '')), ['ACTIVE SCENE — Reedcat A · HP 60/60 · MEDIUM']);
});

test('U28 T53 (live record): the second reedcat is announced by its reply as well', () => {
    assert.deepEqual(sceneLines(archivedPanel(118)).map((l) => l.replace(/^`|`$/g, '')), ['ACTIVE SCENE — Reedcat B · HP 60/60 · MEDIUM']);
});

test('U28 guard: a creature still here on the next turn is not announced again', async () => {
    const chat = structuredClone(F.chat.slice(0, 112));
    await reply(chat, F.chat[112].mes, T51);
    chat.push({ is_user: true, is_system: false, mes: '*i wait in the reeds and watch it*', extra: {} });
    const command = { seq: 1, type: 'activity', kind: 'rest', what: null, minutes: 5, until: null, learn: null, teacher: null, tags: null, aspects: null, quote: 'i wait in the reeds and watch it' };
    await prepareGenerationAsync(chat, content, { llm: async ({ purpose }) => (purpose.startsWith('plan') ? JSON.stringify({ commands: [command] }) : null) });
    const s = state(chat);
    assert.equal(s.turn, 52, 'a new turn');
    assert.ok(s.scene.present.includes(CAT_A) && s.scene.positions[CAT_A]?.band, 'it is still here, with a distance');
    const panel = await reply(chat, 'The reedcat drank on, unaware of him, its tail flicking at the flies.', '{"type":"answer","step":"1","minutes":5,"done":true}');
    assert.deepEqual(sceneLines(panel), []);
});

test('U28 guard: the archived turns after each hunt announce neither reedcat again', () => {
    for (const n of [114, 120]) assert.deepEqual(sceneLines(archivedPanel(n)), [], `M${n}`);
});
