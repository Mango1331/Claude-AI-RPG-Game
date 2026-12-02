// IMM T10 (Fachplan IMM §4.7, §10.3, §11.1): the cost of the atmosphere on a long chat. The archived Ashbridge chat
// (111 messages) continued to 5,000 messages with confirmed arrivals (every second message moves the scene). Measured
// apart: a refresh of the HUD on an unchanged head (target < 5 ms), a new answer appended, a revision of the last answer,
// and the reconstruction after a reload or chat change (a fold of every arrival), also in the host's slices of 40 ms. The numbers are printed for the report
// (AVERETH_T10_OUT=<file> writes them as JSON); the assertions keep generous ceilings against slow machines.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { hash32 } from '../../src/util.js';
import { createProjection } from '../../src/ui/projection.js';
import { createSceneHistory, atmosphereSituation } from '../../src/ui/model/atmosphere.js';
import { chooseBackground } from '../../src/ui/model/background.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const PACK = new Set(JSON.parse(fs.readFileSync(new URL('../../tools/media/avereth_media_manifest.json', import.meta.url), 'utf8')).files.filter((f) => f.kind === 'background').map((f) => f.name));
const now = () => performance.now();
const median = (xs) => { const a = [...xs].sort((x, y) => x - y); return a[Math.floor(a.length / 2)]; };
let serial = 0;
const reply = (events) => { const text = `scene ${++serial}`; return { name: 'Narrator', is_user: false, is_system: false, mes: text, extra: { avereth: { v: 3, events, text_hash: hash32(text), extraction: { status: 'applied' } } } }; };
const user = () => { const text = `go ${++serial}`; return { name: 'Alaric', is_user: true, is_system: false, mes: text, extra: { avereth: { v: 3, events: [], input_hash: hash32(text) } } }; };

function longChat(n) {
    const chat = structuredClone(SC.s01_stadt.chat.slice(0, 111));
    const s = foldChat(chat).state;
    const stops = ['loc.ashbridge.the_copper_kettle', 'loc.ashbridge.guild_hall', 'loc.the_east_road_by_the_fish_cart', 'loc.ashbridge.verge', 'realm.duskreach'];
    for (let i = 0; chat.length < n; i++) {
        const at = stops[i % stops.length];
        chat.push(user(), reply([{ t: 'scene.moved', d: { at, location: s.places[at].parent || at, place: s.places[at].name, reset_present: true } }, { t: 'time.advanced', d: { minutes: 20, why: 'travel' } }]));
    }
    return chat;
}

test('T10 a long chat (5,000 messages): refresh < 5 ms; appended answer, revision and reconstruction measured apart', () => {
    const chat = longChat(5000);
    const p = createProjection(), h = createSceneHistory();
    const before = (c, i) => p.before(c, i);
    const read = () => { const head = p.current(chat); const hist = h.update(chat, head, content, { before }); return { head, hist }; };
    const choose = ({ head, hist }) => { atmosphereSituation(head.state, content, { chat }); return chooseBackground(head.state, content, PACK, { campaign: 1, history: hist }); };
    // reconstruction: the projection's fold and the arrivals of the whole history (in one go, and in slices as the host does)
    let t = now(); const head0 = p.current(chat); const foldMs = now() - t;
    t = now(); const hist0 = h.update(chat, head0, content, { before }); const rebuildMs = now() - t;
    assert.ok(hist0.arrivals.length > 2400, `${hist0.arrivals.length} arrivals`);
    const hs = createSceneHistory(), slices = [];
    let r = { pending: true };
    while (r?.pending) { t = now(); r = hs.update(chat, head0, content, { before, budgetMs: 40 }); slices.push(now() - t); }
    assert.deepEqual(r.arrivals.map((a) => a.key), hist0.arrivals.map((a) => a.key), 'the sliced reading gives the same history');
    assert.deepEqual(r.arrivals.map((a) => a.cls), hist0.arrivals.map((a) => a.cls));
    // a refresh of the HUD on the unchanged head: the atmosphere alone, and with the shared projection read
    const refresh = [], refreshAll = [];
    for (let i = 0; i < 60; i++) {
        const head = p.current(chat);
        t = now(); choose({ head, hist: h.update(chat, head, content, { before }) }); refresh.push(now() - t);
        t = now(); choose(read()); refreshAll.push(now() - t);
    }
    // an answer appended (the projection's own fold apart)
    const append = [], appendFold = [];
    for (let i = 0; i < 20; i++) {
        chat.push(user(), reply([{ t: 'scene.moved', d: { at: 'loc.ashbridge.guild_hall', location: 'loc.ashbridge', place: 'Guild Hall', reset_present: true } }]));
        t = now(); const head = p.current(chat); appendFold.push(now() - t);
        t = now(); choose({ head, hist: h.update(chat, head, content, { before }) }); append.push(now() - t);
    }
    // a revision of the last answer (swipe): from the message before it
    const revise = [], last = chat.at(-1);
    for (let i = 0; i < 10; i++) {
        chat[chat.length - 1] = i % 2 ? last : reply([{ t: 'scene.moved', d: { at: 'loc.the_east_road_by_the_fish_cart', location: 'realm.duskreach', place: 'the east road', reset_present: true } }]);
        const head = p.current(chat);
        t = now(); choose({ head, hist: h.update(chat, head, content, { before }) }); revise.push(now() - t);
    }
    const out = { messages: chat.length, arrivals: h.stats().last.arrivals, projection_fold_ms: +foldMs.toFixed(1), reconstruction_ms: +rebuildMs.toFixed(1),
        reconstruction_slices: slices.length, reconstruction_slice_max_ms: +Math.max(...slices).toFixed(1),
        refresh_median_ms: +median(refresh).toFixed(3), refresh_max_ms: +Math.max(...refresh).toFixed(3), refresh_with_projection_read_median_ms: +median(refreshAll).toFixed(3),
        append_median_ms: +median(append).toFixed(2), append_projection_fold_median_ms: +median(appendFold).toFixed(2), revision_median_ms: +median(revise).toFixed(2) };
    console.log('[T10]', JSON.stringify(out));
    if (process.env.AVERETH_T10_OUT) fs.writeFileSync(process.env.AVERETH_T10_OUT, JSON.stringify(out, null, 1));
    assert.ok(out.refresh_median_ms < 5, `refresh ${out.refresh_median_ms} ms`);
    assert.ok(out.append_median_ms < 50, `append ${out.append_median_ms} ms`);
    assert.ok(out.revision_median_ms < 100, `revision ${out.revision_median_ms} ms`);
    assert.ok(out.reconstruction_ms < 30000, `reconstruction ${out.reconstruction_ms} ms`);
    assert.ok(out.reconstruction_slice_max_ms < 200, `a slice ${out.reconstruction_slice_max_ms} ms (budget 40 ms and one fold)`);
});
