// UI masterplan §5.4 (E2) with GPR4: the shared projection equals the full fold for every prefix of archived chats,
// sees record and revision changes anywhere in a long chat, never continues a failing prefix, and foldChat without a
// start point is the fold it always was. Plus the read boundary of src/ui/ (§5.2).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { actionPrefix } from '../../src/action_input.js';
import { createProjection } from '../../src/ui/projection.js';
import { travelOptions } from '../../src/v4/travel_options.js';
import { availableActions } from '../../src/action_input.js';
import { turnPairs } from '../../src/ui/view/turncard.js';

const content = await loadProductContent();
const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url)))).chat;
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

test('E2 projection: equal to the full fold for every prefix of the archived chats, message by message (appends resume)', () => {
    for (const [name, chat] of [['user20', U20], ...Object.entries(SC).map(([k, v]) => [k, v.chat])]) {
        const p = createProjection();
        const growing = [];
        for (const m of chat) {
            growing.push(structuredClone(m));
            const head = p.current(growing);
            const full = foldChat(growing);
            assert.ok(same(head.state, full.state), `${name}: prefix of ${growing.length}`);
            assert.equal(head.failures.length, full.failures.length);
        }
        const st = p.stats();
        assert.ok(st.resumed > 0, `${name}: appended messages continue the fold`);
        assert.equal(p.revision(growing), actionPrefix(growing), `${name}: the revision stamp is actionPrefix`);
    }
});

test('E2 projection (GPR4): a change of a record or revision in the middle of a long chat is seen; the result is the full fold again', () => {
    const chat = structuredClone(SC.s01_stadt.chat);
    const p = createProjection();
    p.current(chat);
    // an event of a message in the middle changed in place (same length, same last event object replaced)
    const mid = chat.findIndex((m, i) => i > 40 && rec(m)?.events?.some((e) => e.t === 'time.advanced'));
    assert.ok(mid > 0);
    const r = rec(chat[mid]);
    const k = r.events.findIndex((e) => e.t === 'time.advanced');
    r.events[k] = { ...r.events[k], d: { ...r.events[k].d, minutes: r.events[k].d.minutes + 7 } };
    r.events = [...r.events]; // a new events array, as setRec writes
    assert.ok(same(p.current(chat).state, foldChat(chat).state), 'an event changed mid-chat');
    // a message deactivated mid-chat (a deleted branch)
    chat[mid - 3].avereth_inactive = true;
    assert.ok(same(p.current(chat).state, foldChat(chat).state), 'a message made inactive mid-chat');
    // the text of a player message mid-chat edited (a booked input changed: the fold reports it)
    const u = chat.findIndex((m, i) => i > 20 && m.is_user && rec(m)?.events?.length);
    chat[u].mes += ' (edited)';
    const head = p.current(chat), full = foldChat(chat);
    assert.ok(same(head.state, full.state) && head.failures.length === full.failures.length, 'an edited booked input');
    // a swipe of the last reply: another text and another record object
    const last = chat.length - 1;
    chat[last] = { ...chat[last], mes: chat[last].mes + ' Another swipe.', swipe_id: (chat[last].swipe_id ?? 0) + 1, extra: { ...chat[last].extra, avereth: { ...rec(chat[last]), events: [] } } };
    assert.ok(same(p.current(chat).state, foldChat(chat).state), 'a swiped last reply');
    // a new chat array (chat change): a full fold
    const other = structuredClone(SC.s02_gildenbrett.chat);
    const before = p.stats().full;
    assert.ok(same(p.current(other).state, foldChat(other).state));
    assert.equal(p.stats().full, before + 1, 'another chat folds from its first message');
});

test('E2 projection (GPR4): a prefix with a failing record is never continued; later messages fold as the full fold does', () => {
    const chat = structuredClone(U20.slice(0, 30));
    const p = createProjection({ verify: true });
    p.current(chat);
    // a record of a message in the middle gets an event that no longer applies (as after a broken edit or import)
    const idx = chat.findIndex((m, i) => i > 10 && rec(m)?.events?.length);
    rec(chat[idx]).events = [...rec(chat[idx]).events, { t: 'no.such.event', d: {} }];
    const head = p.current(chat), full = foldChat(chat);
    assert.ok(same(head.state, full.state));
    assert.equal(head.failures.length, full.failures.length);
    assert.ok(full.failures.length > 0, 'the test record fails');
    assert.ok(!p.stats().checkpoints.some((c) => c > idx), 'no checkpoint behind the failing message');
    for (const m of U20.slice(30, 40)) {
        chat.push(structuredClone(m));
        const h = p.current(chat), f = foldChat(chat);
        assert.ok(same(h.state, f.state) && h.failures.length === f.failures.length);
    }
    assert.deepEqual(p.stats().mismatches, []);
});

test('E2 projection (GPR4): a changed booked input stops the fold there; the first read never continues past it', () => {
    // a booked HUD input whose text was changed afterwards: the plain fold stops at that message (host.js inputRecordError)
    const chat = structuredClone(U20);
    chat[21] = { ...chat[21], mes: `${chat[21].mes} (changed)` };
    const full = foldChat(chat);
    assert.ok(full.failures.length === 1 && full.failures[0].index === 21, 'the plain fold stops at the changed input');
    const p = createProjection({ verify: true });
    const head = p.current(chat);
    assert.ok(same(head.state, full.state) && head.failures.length === full.failures.length, 'the first read is the plain fold');
    assert.ok(!p.stats().checkpoints.some((c) => c > 21), 'no checkpoint behind the stop');
    // restored: the whole chat again
    chat[21] = structuredClone(U20[21]);
    assert.ok(same(p.current(chat).state, foldChat(chat).state));
    assert.deepEqual(p.stats().mismatches, []);
});

test('E2 projection (GPR4, review of .275): deleting the last messages (MESSAGE_DELETED with the new length) folds the shorter chat, not the cached head', () => {
    for (const [name, chat] of [['user20', U20], ...Object.entries(SC).map(([k, v]) => [k, v.chat])]) {
        const p = createProjection(), c = structuredClone(chat);
        p.current(c);
        for (const k of [1, 2]) {
            // SillyTavern deletes in place (splice, chat.length = …) and then emits MESSAGE_DELETED(chat.length)
            c.length -= 1;
            p.invalidate(c.length);
            assert.ok(same(p.current(c).state, foldChat(c).state), `${name}: after deleting ${k}`);
            assert.ok(p.verify(c).same, `${name}: verify after deleting ${k}`);
        }
    }
});

test('E2 projection (review of .275): it keeps the head and the state before the last player turn, and the turn models asked for, no more', () => {
    // a fold that counts the folds from message 0 (the turn cards fold through it too)
    let fromZero = 0;
    const p = createProjection({ fold: (chat, end, start) => { if (!start) fromZero++; return foldChat(chat, end, start); } }), growing = [];
    // read after every message, the player message before its answer, as SillyTavern does
    for (const m of SC.s01_stadt.chat) { growing.push(structuredClone(m)); p.current(growing); }
    assert.ok(p.stats().checkpoints.length <= 2, `checkpoints ${p.stats().checkpoints}`);
    assert.ok(same(p.current(growing).state, foldChat(growing).state));
    // one of them is the state before the last player message (second review of .275: the two last heads were kept, and
    // the card of each new answer folded the chat from message 0)
    const lastUser = growing.findLastIndex((m) => m.is_user && !m.avereth_inactive);
    assert.ok(p.stats().checkpoints.includes(lastUser), `checkpoints ${p.stats().checkpoints}, last player message ${lastUser}`);
    const zero = fromZero;
    p.turns(growing, [[lastUser, growing.length - 1]], () => 1);
    assert.equal(fromZero, zero, 'the card of the last turn needs no fold from message 0');
    const all = turnPairs(growing, 100);
    assert.ok(all.length > 12);
    p.turns(growing, all, () => 1);
    assert.equal(p.stats().memo, all.length);
    const last = turnPairs(growing);
    const models = p.turns(growing, last, () => 1);
    assert.equal(models.size, last.length);
    assert.equal(p.stats().memo, last.length, 'only the turns asked for now are kept');
});

test('E2: foldChat without a start point is the fold it always was; with a proven start it gives the same head', () => {
    const chat = structuredClone(U20);
    const a = foldChat(chat), b = foldChat(chat, chat.length, null);
    assert.ok(same(a, b));
    const k = 30;
    const prefix = foldChat(chat, k);
    const resumed = foldChat(chat, chat.length, { state: prefix.state, index: k });
    assert.ok(same(resumed.state, a.state));
    // the start state itself is not changed by the continued fold
    const was = JSON.stringify(prefix.state);
    foldChat(chat, chat.length, { state: prefix.state, index: k });
    assert.equal(JSON.stringify(prefix.state), was);
});

test('E2: surfaces read the projected state without changing it', () => {
    for (const sc of Object.values(SC)) {
        const p = createProjection();
        const head = p.current(structuredClone(sc.chat));
        const was = JSON.stringify(head.state);
        travelOptions(head.state, content);
        availableActions(head.state, content);
        assert.equal(JSON.stringify(head.state), was);
    }
});

test('E2 read boundary (masterplan §5.2): modules under src/ui/ import only reading functions, nothing that writes or reveals hidden data', () => {
    const root = new URL('../../src/ui/', import.meta.url).pathname;
    const files = [];
    const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith('.js')) files.push(p); } };
    walk(root);
    const FORBIDDEN = new Set(['applyEvent', 'emit', 'saveChat', 'save', 'saveAtOrigin', 'firstStop', 'trapsOnWay', 'pendingSpring', 'wayTrap', 'trackOf', 'trackLength', 'aheadEvents',
        'extractorCatalog', 'catalogPlaces', 'resolveCommands', 'commandSequence', 'playerTurnV4', 'prepareGenerationAsync', 'runExtraction', 'applyWorld', 'materialise']);
    const bad = [];
    for (const f of files) {
        const text = fs.readFileSync(f, 'utf8');
        if (/import\s+\*\s+as/.test(text)) bad.push(`${f}: namespace import`);
        for (const m of text.matchAll(/import\s*\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]/g)) {
            for (const name of m[1].split(',').map((x) => x.trim().split(/\s+as\s+/)[0]).filter(Boolean)) if (FORBIDDEN.has(name)) bad.push(`${path.basename(f)} imports ${name} from ${m[2]}`);
        }
    }
    assert.ok(files.length > 0);
    assert.deepEqual(bad, []);
});
