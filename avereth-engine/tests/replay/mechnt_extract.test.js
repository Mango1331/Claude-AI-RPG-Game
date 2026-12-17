// Mechanik-Naturtest 10.12.2026, EXT-01 (Phase 1 on a989a370, cause "extractor_dropped"): the extractor answered steps
// that ask no answer line (guild.register, board.read, an unnumbered step). The parser dropped those lines and the reply
// showed "WORLD TAKEOVER INCOMPLETE … Erneut übernehmen · swipe" although nothing of the report was lost: 7 of 25 incomplete
// panels of Phase 1 and 27 of 100 of the architecture natural test had no other cause. Such a line is still audited as
// refused; it no longer makes the takeover incomplete. Originals: tests/replay/fixtures/mechnt.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { parseExtraction, worldVocab } from '../../src/v4/extract.js';
import { hintPanelLines } from '../../src/v4/reply_hints.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const D09 = 'tests/replay/fixtures/mechnt/M1-D-31009-T2.json.gz';
const A01 = 'tests/replay/fixtures/mechnt/M1-A-31001.json.gz';
const E = await engineAt(root);
const reply = (r) => E.host.rec(r.chat[r.index + 1]);
const vocab = { deltas: [] };

test('EXT-01 M1-D-31009-T2 turn 3: answers for the asked-for-nothing steps 2 and 3 leave the takeover complete, still audited', async () => {
    const r = await replayTurn(E, D09, 3);
    assert.deepEqual(r.errors, []);
    const rec = reply(r);
    assert.equal(rec.extraction.status, 'applied');
    assert.ok(!rec.extraction.partial, JSON.stringify(rec.extraction));
    assert.deepEqual(hintPanelLines(rec).filter((l) => l.startsWith('WORLD TAKEOVER INCOMPLETE')), []);
    assert.deepEqual(rec.rejected.map((x) => [x.rule, x.why]), [['schema', 'line 2: answer for step "2" that was not asked'], ['schema', 'line 3: answer for step "3" that was not asked']]);
    // the booked results of the turn stand as before: arrived at the hall, registration pending on the fee
    assert.equal(r.after.scene.at, 'loc.alderwatch.guild_hall');
});

test('EXT-01 M1-A-31001 turn 5: an unnumbered answer line beside refused offers – no incomplete panel for it', async () => {
    const r = await replayTurn(E, A01, 5);
    assert.deepEqual(r.errors, []);
    const rec = reply(r);
    assert.ok(!rec.extraction.partial, JSON.stringify(rec.extraction));
    assert.ok(rec.rejected.some((x) => /that was not asked/.test(x.why)));
});

test('EXT-01 guard: a line that breaks off (M1-A-31001 turn 14) still leaves the takeover incomplete', async () => {
    const r = await replayTurn(E, A01, 14);
    const rec = reply(r);
    assert.equal(rec.extraction.partial, true);
    assert.equal(rec.extraction.dropped, 1);
    assert.ok(hintPanelLines(rec).some((l) => l.startsWith('WORLD TAKEOVER INCOMPLETE — 1 line of the report could not be read')));
});

test('EXT-01 guard: a misnumbered answer leaves the asked step missing (incomplete); a broken answer of an asked step is dropped', () => {
    const asked = { 2: 'wait' };
    const misnumbered = parseExtraction('{"type":"answer","step":1,"minutes":30,"done":true}', vocab, {}, asked);
    assert.deepEqual(misnumbered.missing, ['2']);
    assert.equal(misnumbered.complete, false);
    const broken = parseExtraction('{"type":"answer","step":2}', vocab, {}, asked);
    assert.equal(broken.dropped, 1);
    assert.deepEqual(broken.missing, ['2']);
});

test('EXT-01 a report of nothing beside an answer for an unasked step is a clean report (no emergency retry for it)', () => {
    const unasked = parseExtraction('{"type":"nothing"}\n{"type":"answer","step":3,"note":"registered"}', vocab, {}, {});
    assert.equal(unasked.dropped, 0);
    assert.equal(unasked.rejected.length, 1);
    assert.equal(unasked.nothing, true);
    assert.equal(unasked.valid, true);
});

// Mechanik-Naturtest EXT-02 (Phase 1 and 3, cause "extractor_dropped"; the line contract names a known place by its id as
// ref and a known creature by its id, the line schema still wanted its name or species): the extractor's
// {"type":"place","ref":"loc.glassmere.guild_hall","known":"here","alaric_here":true} and M3-R-32043's
// {"type":"creature","id":"mon.npcdannetdog","here":true} were dropped (34 place and 5 creature lines, the only cause of
// 36 of 147 incomplete panels). The name or species such a line leaves out is the record's own, as a thread's words are.
const F10 = 'tests/replay/fixtures/mechnt/M1-F-31010-T1.json.gz';
const G12 = 'tests/replay/fixtures/mechnt/M1-G-31012.json.gz';
const W41 = 'tests/replay/fixtures/mechnt/M3-W-32041.json.gz';

test('EXT-02 M1-F-31010-T1 turn 16 and M3-W-32041 turn 3: a known place by its id as ref is read; no incomplete panel for it', async () => {
    // Handel Stufe 3: turn 16's buy is a request with no step (R5); the recorded answer for its step 2 is audited as not asked
    for (const [fx, turn, left] of [[F10, 16, ['line 4: answer for step "2" that was not asked']], [W41, 3, ['line 2: answer for step "2" that was not asked']]]) {
        const r = await replayTurn(E, fx, turn);
        assert.deepEqual(r.errors, []);
        const rec = reply(r);
        assert.ok(!rec.extraction.partial, `${fx} ${turn}: ${JSON.stringify(rec.extraction)}`);
        assert.deepEqual((rec.rejected || []).map((x) => x.why), left);
    }
});

test('EXT-02 M1-G-31012 turns 13/14: the Guild hall the reply took him into is where he is; at the desk the turn-in is no longer refused as "not at a Guild hall"', async () => {
    const r = await replayTurn(E, G12, 13);
    assert.deepEqual(r.errors, []);
    assert.ok(!reply(r).extraction.partial);
    assert.equal(r.after.scene.at, 'loc.glassmere.guild_hall');
    const run = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL(`../../${G12}`, import.meta.url))));
    const next = await replayTurn(E, G12, 14, { chat: [...r.chat, ...structuredClone(run.messages.slice(r.chat.length))] });
    const said = next.events.filter((e) => e.t === 'outcome.recorded').flatMap((e) => e.d.outcome.actions || []).join('\n');
    assert.doesNotMatch(said, /contracts are turned in at a Guild hall/);
    assert.match(said, /^1\. TURNS IN — "Bring Back the Cider-Press Ledger from the Willow-Mark Ford": the desk does not settle it, cider-press account ledger has not been found/m);
});

test('EXT-02 a known creature by its id (no species) is that creature; a known place may be named by "id"', async () => {
    const r = await replayTurn(E, W41, 36);
    const s = r.before;
    const parse = (lines) => parseExtraction(lines.map((l) => JSON.stringify(l)).join('\n'), worldVocab(E.content.deltaVocab, s), { places: Object.keys(s.places), quests: [], objects: [] }, {}, { state: s, content: E.content });
    const c = parse([{ type: 'creature', id: 'mon.w1_1', here: true, desc: 'still circling the carcass' }]);
    assert.deepEqual([c.dropped, c.rejected], [0, []]);
    assert.deepEqual([c.value.deltas[0].type, c.value.deltas[0].id, c.value.deltas[0].species], ['creature.new', 'mon.w1_1', 'wolf']);
    const p = parse([{ type: 'place', id: s.scene.at, known: 'here', alaric_here: true }]);
    assert.deepEqual([p.dropped, p.value.deltas[0].type, p.value.deltas[0].place], [0, 'place.reported', s.scene.at]);
});

test('EXT-02 guard: a new place still needs its name, a creature not known by its id still needs its species', async () => {
    const r = await replayTurn(E, W41, 36);
    const s = r.before;
    const parse = (line) => parseExtraction(JSON.stringify(line), worldVocab(E.content.deltaVocab, s), { places: Object.keys(s.places), quests: [], objects: [] }, {}, { state: s, content: E.content });
    for (const [line, why] of [
        [{ type: 'place', ref: 'old_mill', known: 'told' }, 'line 1: place: $.name: expected string, got undefined'],
        [{ type: 'place', id: 'loc.nowhere.at_all', known: 'here', alaric_here: true }, 'line 1: place: $.name: expected string, got undefined'],
        [{ type: 'creature', id: 'mon.unknown_beast', here: true }, 'line 1: creature: $.species: expected string, got undefined'],
        [{ type: 'creature', id: 'npc.personashbridge_guild_clerk', here: true }, 'line 1: creature: $.species: expected string, got undefined'],
    ]) {
        const p = parse(line);
        assert.deepEqual([p.dropped, p.rejected.map((x) => x.why)], [1, [why]], JSON.stringify(line));
    }
});

// Natural counter-case from a run the change was not derived from (M3-M-32045, candidate K2 without EXT-02): the extractor
// reported the Guild hall of Glassmere and the city by id only; both lines were dropped, he stayed at the city, and nine
// inputs (#65–#78) to hand in the READY pendant contract were refused as "contracts are turned in at a Guild hall".
const M45 = 'tests/replay/fixtures/mechnt/M3-M-32045.json.gz';
test('EXT-02 natural counter-case M3-M-32045 turns 65–68: he arrives at the Guild hall; the desk then pays the pendant contract', async () => {
    const r = await replayTurn(E, M45, 65);
    assert.deepEqual(r.errors, []);
    assert.ok(!reply(r).extraction.partial, JSON.stringify(reply(r).extraction));
    assert.equal(r.after.scene.at, 'loc.glassmere.guild_hall');
    const run = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL(`../../${M45}`, import.meta.url))));
    let prev = r; const said = [];
    for (const t of [66, 67, 68]) {
        prev = await replayTurn(E, M45, t, { chat: [...prev.chat, ...structuredClone(run.messages.slice(prev.chat.length))] });
        assert.deepEqual(prev.errors, []);
        said.push(...prev.events.filter((e) => e.t === 'outcome.recorded').flatMap((e) => e.d.outcome.actions || []));
    }
    assert.doesNotMatch(said.join('\n'), /contracts are turned in at a Guild hall/);
    assert.match(said.join('\n'), /TURNS IN — "A Surveyor's Gauge-Pendant at the Old Quarry": the world has established the contract outcome; the Guild accepts the turn-in and pays 55 gold/);
});

// Mechanik-Naturtest EXT-03 (M3-M-32045 #80, M3-R-32043 #49/#60): the extractor filed a note under quest.detail/progress
// for a known handle that is no Guild contract (an NPC request thread, one of his goals, a credited coin handover). The
// catalog says FREE HELP: only Guild contracts have formal quest actions, so nothing applicable was lost; still the reply
// showed "WORLD TAKEOVER INCOMPLETE … Erneut übernehmen", and at #80 the test player's retry ended the run.
test('EXT-03 M3-M-32045 turn 80: a quest.detail line for a request thread leaves the takeover complete, still audited', async () => {
    const r = await replayTurn(E, M45, 80);
    assert.deepEqual(r.errors, []);
    const rec = reply(r);
    assert.ok(!rec.extraction.partial, JSON.stringify(rec.extraction));
    assert.deepEqual(hintPanelLines(rec).filter((l) => l.startsWith('WORLD TAKEOVER INCOMPLETE')), []);
    assert.ok((rec.rejected || []).some((x) => x.rule === 'schema' && /^line 6: quest\.detail: /.test(x.why)), JSON.stringify(rec.rejected));
});

const at80 = async () => {
    const s = (await replayTurn(E, M45, 80)).before;
    return (line) => parseExtraction(JSON.stringify(line), worldVocab(E.content.deltaVocab, s), { places: Object.keys(s.places), quests: Object.keys(s.quests), objects: [] }, {}, { state: s, content: E.content });
};

test('EXT-03 a quest line for one of his goals, a credit or a thread is no incomplete takeover (nothing applied)', async () => {
    const parse = await at80();
    for (const quest of ['intent.6', 'credit.48.729ccb0f', 'thread.t41.1']) {
        for (const type of ['quest.detail', 'quest.progress']) {
            const p = parse({ type, quest, note: 'the den lies under the broken shelf', objective: 'find the den', status: 'done' });
            assert.deepEqual([p.dropped, p.rejected.length, p.value.deltas.length], [0, 1, 0], `${type} ${quest}`);
        }
    }
});

test('EXT-03 guard: an invented quest id (it may stand for a real contract) still makes the takeover incomplete; a contract id is read', async () => {
    const parse = await at80();
    for (const quest of ['Q_MASON_CHISEL', 'quest.no_such_contract']) assert.equal(parse({ type: 'quest.detail', quest, note: 'x' }).dropped, 1, quest);
    const ok = parse({ type: 'quest.detail', quest: 'quest.a_surveyors_gauge_pendant_at_the_old_quarry', note: 'the pendant hangs at the third bracket' });
    assert.deepEqual([ok.dropped, ok.value.deltas.length], [0, 1]);
});

// Mechanik-Naturtest EXT-04 (Phase 3, cause "extractor_dropped", every one a recovery opportunity with the incomplete panel
// and its retry button): the line contract names a known object "by its OBJECTS id as ref, with mark" and a memory with
// "regard: how one of them regards Alaric since"; the line schema still wanted the object's name and the memory's text. In
// M3-R-32049-T1 #14 the stamp on his entry slip ({"type":"object","ref":"obj.t26.days_entry_slip","mark":"stamped …"}) was
// dropped; regard-only memories were dropped in M1-G-31012 #18, M3-M-32045 #56 and M3-R-32049-T1 #23 (6 in Phase 3). The
// name such an object line leaves out is the object's own (as for a known place, EXT-02); a memory that carries only how
// someone regards Alaric is that moment in the regard's own note. A new object still needs its name, a memory with neither
// still its text.
const R49 = 'tests/replay/fixtures/mechnt/M3-R-32049-T1.json.gz';
test('EXT-04 M3-R-32049-T1 turn 14: the mark on his known entry slip is read (object.marked); no incomplete panel for it', async () => {
    const r = await replayTurn(E, R49, 14);
    assert.deepEqual(r.errors, []);
    const rec = reply(r);
    assert.ok(!rec.extraction.partial, JSON.stringify(rec.extraction));
    const marked = (r.replyEvents || []).filter((e) => e.t === 'object.marked');
    assert.deepEqual(marked.map((e) => [e.d.id, e.d.mark]), [['obj.t26.days_entry_slip', "stamped with the Guild's entry mark at the clerk's counter"]]);
});

test('EXT-04 M1-G-31012 #18, M3-M-32045 #56, M3-R-32049-T1 #23: a memory with only a regard is that moment; no incomplete panel for it', async () => {
    for (const [fx, turn] of [[G12, 18], [M45, 56], [R49, 23]]) {
        const r = await replayTurn(E, fx, turn);
        assert.deepEqual(r.errors, []);
        const rec = reply(r);
        assert.ok(!rec.extraction.partial, `${fx} ${turn}: ${JSON.stringify(rec.rejected)}`);
        assert.ok(!(rec.rejected || []).some((x) => /memory: \$\.text/.test(x.why)), `${fx} ${turn}`);
    }
});

test('EXT-04 guard: an object line with an unknown ref still needs its name; a memory with neither text nor a regard note still its text', async () => {
    const r = await replayTurn(E, R49, 14);
    const s = r.before;
    const parse = (lines) => parseExtraction(lines.map((l) => JSON.stringify(l)).join('\n'), worldVocab(E.content.deltaVocab, s), { places: Object.keys(s.places), quests: [], objects: Object.keys(s.objects) }, {}, { state: s, content: E.content });
    const unknown = parse([{ type: 'object', ref: 'obj.t999.no_such_slip', mark: 'stamped' }]);
    assert.equal(unknown.dropped, 1);
    const bare = parse([{ type: 'memory', who: ['npc.p1laborer'], imp: 7, regard: null }]);
    assert.equal(bare.dropped, 1);
});

test('EXT-04 a known object by its ref with a mark is an object.mark; a regard-only memory keeps the regard and takes its note as text', async () => {
    const r = await replayTurn(E, R49, 14);
    const s = r.before;
    const parse = (lines) => parseExtraction(lines.map((l) => JSON.stringify(l)).join('\n'), worldVocab(E.content.deltaVocab, s), { places: Object.keys(s.places), quests: [], objects: Object.keys(s.objects) }, {}, { state: s, content: E.content });
    const known = parse([{ type: 'object', ref: 'obj.t26.days_entry_slip', mark: 'stamped' }]);
    assert.deepEqual([known.dropped, known.value.deltas[0]?.type, known.value.deltas[0]?.object], [0, 'object.mark', 'obj.t26.days_entry_slip']);
    const regard = { holder: 'npc.p1laborer', facet: 'warmth', note: 'trusts him with the owed half', evidence: 'we\'ll call it square' };
    const m = parse([{ type: 'memory', who: ['npc.p1laborer'], imp: 7, regard }]);
    assert.equal(m.dropped, 0);
    assert.equal(m.value.deltas[0]?.text, 'trusts him with the owed half');
    assert.equal(m.value.deltas[0]?.regard?.note, 'trusts him with the owed half');
});
