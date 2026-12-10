// .276 (review of .275, B3 and C1): the turn card "Was hat sich geändert?" tells the steps that did not happen in plain
// German (a refusal makes a card of its own, also when nothing else changed), concludes nothing from a booking still
// missing while the reply streams or its world reading runs, reads an arrival inside the destination as reached, says
// of a step that waited for the arrival that it can be sent again once he is there, and follows an edit with a new reply
// although the old branch holds a later player message. The archived turns of the review's probes are the fixtures.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { turnCardHtml, turnPairs } from '../../src/ui/view/turncard.js';
import { placeName } from '../../src/v4/domain.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';

const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const U20 = FX.chat;
const card = (chat, u, r) => {
    const before = foldChat(chat.slice(0, u)).state, after = foldChat(chat.slice(0, r + 1)).state;
    const m = turnChanges(before, after, rec(chat[u]), rec(chat[r]) || null, content);
    return { texts: m.items.map((i) => i.text), html: turnCardHtml(m), world: m.world, details: m.details };
};
const outcomeOf = (r) => (r?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome || null;
function scripted(queue) { return async ({ purpose }) => { const next = queue.shift(); assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`); return next.content; }; }
const HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch', GATE = 'loc.old_crown_catacombs';

test('B3: a refused turn-in and board reading make a card in plain German, also with nothing else changed (User20 51→52)', () => {
    const c = card(U20, 51, 52);
    assert.ok(c.html, 'a card is shown');
    assert.ok(c.texts.some((t) => /^Auftrag nicht abgegeben: „.+“ – nicht in einer Gildenhalle$/.test(t)), JSON.stringify(c.texts));
    assert.ok(c.texts.some((t) => /^Brett nicht gelesen: „.+“ – hier hängt kein Gildenbrett$/.test(t)), JSON.stringify(c.texts));
});

// Arch-P5 (Rückbau §13.8): the line "Nicht angekommen: bleibt in …" read a refused arrive report of the reply (s01_stadt
// 73→74, an archived record); arrive reports are gone since Arch-Paket 3 (his ways arrive by default), a way that does not
// arrive is told from the turn end ("Reise unterbrochen", turn_end.js). That part of the case is gone with its reader.
test('B3: a turn-in of a contract already done, a walk refused (archived turns)', () => {
    const done = card(SC.s08_handel.chat, 47, 48);
    assert.ok(done.html && done.texts.some((t) => /^Auftrag nicht abgegeben: „.+“ – bereits abgeschlossen$/.test(t)), JSON.stringify(done.texts));
    const sealed = card(SC.s07_kampf.chat, 61, 62);
    const go = sealed.texts.find((t) => /^(Weg nicht genommen|Weiterreise nicht ausgeführt)/.test(t));
    assert.ok(go, JSON.stringify(sealed.texts));
    // the handler's own words never reach the card (they can be technical or name what is hidden)
    assert.ok(!/sealed|guardian|level 2/i.test(sealed.texts.join(' ')), go);
    assert.match(go, /^Weiterreise nicht ausgeführt: „.+“$/, 'a later walk of the message, told as with an unconfirmed stop (GPR1)');
});

// Arch-P5 (Rückbau §13.8): an archived refused arrive report is no longer read (see above); the turns with a refused game step
// of his stay the measure
test('B3: over every archived turn a refused game step is never silent, and no raw reason is shown', () => {
    let refusedTurns = 0, silent = [];
    for (const [name, chat] of [['user20', U20], ...Object.entries(SC).map(([k, v]) => [k, v.chat])]) {
        for (const [u, r] of turnPairs(chat, 9999)) {
            const o = outcomeOf(rec(chat[u]));
            const refused = (o?.resolutions || []).filter((x) => x.status === 'refused' && ['quest.turn_in', 'buy', 'sell', 'pay', 'give', 'go', 'quest.accept', 'board.read', 'take', 'activity'].includes(x.type));
            if (!refused.length) continue;
            refusedTurns++;
            const c = card(chat, u, r);
            const told = c.texts.filter((t) => /nicht|unterbrochen|Nicht angekommen|erst nach der Ankunft/.test(t));
            if (!c.html || !told.length) silent.push(`${name} ${u}->${r}`);
            for (const x of refused) if (x.reason && x.reason.length > 12) assert.ok(!c.texts.some((t) => t.includes(x.reason)), `${name} ${u}: raw reason "${x.reason}"`);
        }
    }
    assert.ok(refusedTurns >= 12, `turns with a refusal: ${refusedTurns}`);
    assert.deepEqual(silent, [], 'refused without a word');
});

test('C1: while the reply streams or its world reading runs, the card concludes nothing from the arrival still missing', async () => {
    const chat = structuredClone(U20.slice(0, 51));
    delete chat[49].extra.avereth;
    await closedRoad(content, () => prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(FX.answers['49'])) }));
    const stored = chat[50].extra.avereth;
    // (a) the reply row without a record (streaming), (b) the host's stream placeholder, (c) processed, reading pending
    delete chat[50].extra.avereth;
    const a = card(chat, 49, 50);
    chat[50].extra.avereth = { events: [], extraction: { status: 'incomplete' } };
    const b = card(chat, 49, 50);
    delete chat[50].extra.avereth;
    assert.ok(processReplyAny(chat, 50, content, {}).extract);
    const c = card(chat, 49, 50);
    for (const [k, x] of Object.entries({ a, b, c })) assert.ok(!x.texts.some((t) => /nicht erreicht|unterbrochen|Nicht angekommen/.test(t)), `${k}: ${JSON.stringify(x.texts)}`);
    assert.equal(c.world, 'pending');
    assert.ok(c.texts.includes('Weltabgleich läuft'));
    // (d) the reading applied: he is in the hall, the turn-in is done; the card says so and nothing contrary
    await runExtraction(chat, 50, content, scripted(structuredClone(FX.answers['50'])));
    const d = card(chat, 49, 50);
    assert.ok(d.texts.includes(`Ort: ${placeName(foldChat(chat).state, HALL)}`), JSON.stringify(d.texts));
    assert.ok(!d.texts.some((t) => /nicht erreicht|unterbrochen|steht noch aus/.test(t)), JSON.stringify(d.texts));
    assert.ok(stored, 'the archived record was there');
});

/** User20 M49 again with a plan of its own and M50 with a world report of its own (the lead probes of the review). */
// .278 B1 (1B, U2): the leg out of the catacombs (User20 M49) has its own road window since .278; its archived draw
// (4.96 at 11 %) opens it as a danger, a halt that stops the later steps. These cases are about the way out and its
// traps, so the road's window is kept closed for that turn (rules.pulse.force, tests only); the window itself:
// tests/v4/b278_travel.test.js
async function closedRoad(content, fn) {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = { open: false };
    try { return await fn(); } finally { content.rules.pulse.force = was; }
}
// ADAPTED MOCK (Arch-P3/4): the scripted world report is the old envelope {expected, deltas}; the engine reads JSON Lines
// only (§13.7.1), so it is handed over as converted by tools/extract_adapter.mjs (toJsonLines). `extra` lines of the
// line contract the adapter cannot derive from the old report are appended (the original report stays as written).
async function replay(commands, report, extra = []) {
    const chat = structuredClone(U20.slice(0, 51));
    delete chat[49].extra.avereth;
    chat[49].mes = commands.map((c) => c.quote).join(', ');
    await closedRoad(content, () => prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands }) }]) }));
    delete chat[50].extra.avereth;
    assert.ok(processReplyAny(chat, 50, content, {}).extract);
    const lines = [toJsonLines(report), ...extra.map((l) => JSON.stringify(l))].filter(Boolean).join('\n');
    await runExtraction(chat, 50, content, scripted([{ purpose: 'extract', content: lines }]));
    return chat;
}

test('C1: an arrival inside the destination reaches it (the hall of the town he set out for; a part of the Dungeon)', async () => {
    const town = await replay([{ seq: 1, type: 'go', to: TOWN, quote: 'I make my way back to Alderwatch' }],
        { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'time', during: 'travel', evidence: 'the road back', minutes: 95 }, { seq: 1, type: 'arrive', at: HALL, evidence: 'pushed open the Guild hall door' }] });
    const t = card(town, 49, 50);
    // Arch-P3/4 (§13.4.1, §13.4.3, §13.8): the arrive endpoint check ("an arrival inside the destination reaches it") is gone:
    // old: the reported arrive booked the hall inside the town → new: his GO arrives at its destination by default (the
    // town); the hall the reply walks into inside it is scene, not booked
    assert.equal(foldChat(town).state.scene.at, TOWN, 'the default arrival books the destination of his GO');
    assert.ok(t.texts.some((x) => x.startsWith('Ort: ')), JSON.stringify(t.texts));
    assert.ok(!t.texts.some((x) => /nicht erreicht|unterbrochen/.test(x)), JSON.stringify(t.texts));
    // the reverse stays a journey not completed: set out for the hall, the reply stops short of it
    // Arch-P3/4 (§13.4.1): old: arrived:false + arrive at the town booked him in the town ("jetzt in …") → new: the reply's
    // stop short of the hall is a halt line (ADAPTED MOCK: the adapter emits no halt where the old report had an arrive);
    // he is on his way to the hall, not at it, and the card says the journey was interrupted
    const short = await replay([{ seq: 1, type: 'go', to: HALL, quote: 'I make my way back to the guild hall' }],
        { expected: { 1: { arrived: false } }, deltas: [{ seq: 1, type: 'time', during: 'travel', evidence: 'the road back', minutes: 95 }, { seq: 1, type: 'arrive', at: TOWN, evidence: 'reached the streets of Alderwatch' }] },
        [{ type: 'halt', step: 1, reason: 'reached the streets of Alderwatch, not the hall', minutes: 95 }]);
    const s = card(short, 49, 50), st = foldChat(short).state;
    assert.notEqual(st.scene.at, HALL, 'the halt keeps him short of the hall');
    assert.ok(s.texts.includes(`Reise unterbrochen: ${placeName(st, HALL)} nicht erreicht (Halt in ${placeName(st, st.scene.at)})`), JSON.stringify(s.texts));
});

test('C1: a step that had to wait for the arrival is said as such; after the confirmed arrival it can be sent again', async () => {
    // Arch-P3/4 (§13.7.1): old envelope report → ADAPTED MOCK through toJsonLines in replay(); arrived:false is the halt line
    // Arch-P5 (§13.4.2, §13.8): a rest at the end of a plain way to a known place now books the arrival and runs there (no
    // waiting any more); a way that waits for a prerequisite of his (after) still leaves the step after it waiting – the
    // card's wording for such a step is what this test holds
    const chat = await replay([{ seq: 1, type: 'go', to: HALL, after: 'the rain has stopped', quote: 'once the rain has stopped I make my way back to the guild hall' }, { seq: 2, type: 'activity', kind: 'rest', what: null, minutes: 30, until: null, quote: 'rest there for half an hour' }],
        { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'time', during: 'travel', evidence: 'the road back', minutes: 95 }, { seq: 1, type: 'arrive', at: HALL, evidence: 'pushed open the Guild hall door' }] });
    const o = outcomeOf(rec(chat[49]));
    // Korrekturrunde 1 (K1-01, §13.4.2 last paragraph): the step after a way that waits for a prerequisite (after) is refused
    // as "way conditional" (until K1: "arrival pending", then booked by the extractor once the reply had him arrive); the
    // card says it the same way, with the invitation to send it again – the wording this test holds is unchanged
    assert.ok(o.resolutions.some((r) => r.type === 'activity' && r.reason === 'way conditional'), JSON.stringify(o.resolutions));
    const c = card(chat, 49, 50);
    assert.equal(foldChat(chat).state.scene.at, HALL);
    assert.ok(c.texts.some((t) => /^Tätigkeit nicht ausgeführt: „.+“ – erst nach der Ankunft möglich; jetzt erneut senden$/.test(t)), JSON.stringify(c.texts));
    assert.ok(!c.texts.some((t) => /steht noch aus/.test(t)), JSON.stringify(c.texts));
    // not arrived: the same step without the invitation to send it again
    const away = await replay([{ seq: 1, type: 'go', to: HALL, after: 'the rain has stopped', quote: 'once the rain has stopped I make my way back to the guild hall' }, { seq: 2, type: 'activity', kind: 'rest', what: null, minutes: 30, until: null, quote: 'rest there for half an hour' }],
        { expected: { 1: { arrived: false } }, deltas: [] });
    const n = card(away, 49, 50);
    assert.ok(n.texts.some((t) => /^Tätigkeit nicht ausgeführt: „.+“ – erst nach der Ankunft möglich$/.test(t)), JSON.stringify(n.texts));
    // Arch-P5: the plain way to the known hall – the rest is booked there in this message; the card names no step undone
    const plain = await replay([{ seq: 1, type: 'go', to: HALL, quote: 'I make my way back to the guild hall' }, { seq: 2, type: 'activity', kind: 'rest', what: null, minutes: 30, until: null, quote: 'rest there for half an hour' }],
        { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: HALL, evidence: 'pushed open the Guild hall door' }] });
    const po = outcomeOf(rec(plain[49]));
    assert.ok(po.resolutions.some((r) => r.type === 'activity' && r.status === 'resolved'), JSON.stringify(po.resolutions));
    assert.equal(foldChat(plain).state.scene.at, HALL);
    assert.ok(!card(plain, 49, 50).texts.some((t) => /^Tätigkeit nicht ausgeführt/.test(t)));
});

test('C1: an edited earlier message with a new reply gets its card although the old branch holds a later player message', () => {
    const base = structuredClone(SC.s01_stadt.chat.slice(0, 75));
    const u = 73, reply = base[74];
    assert.ok(base[u].is_user && !reply.is_user);
    // the old branch after the edit: its reply, a later player message and its reply, all inactive; then the new reply
    const chat = [...base.slice(0, 74), { ...structuredClone(reply), avereth_inactive: true }, { ...structuredClone(base[71]), avereth_inactive: true },
        { ...structuredClone(base[72]), avereth_inactive: true }, structuredClone(reply)];
    const pairs = turnPairs(chat);
    assert.deepEqual(pairs.at(-1), [u, chat.length - 1], JSON.stringify(pairs.slice(-2)));
});
