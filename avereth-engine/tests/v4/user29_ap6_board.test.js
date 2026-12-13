// User29 AP6 (Fachplan §6 P31, P32; GPT-FP08): the board generator. P31: the work this branch completed lately is named
// in its prompt (variety, no bar); P32: a hunt's site repeated in its habitat, cut short at its comma, is the same site
// and goes (board.pruned), where before the whole board was refused and asked again. Originals: User29 day 1 (the
// generator's first answer, testrun_10b/user-20261212-092111-287/originals/st_log_01/part-01.txt) and the User29 chat.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { parseBoard, boardRequest, recentlyCompleted, BOARD_VERSION, VARIABLE_BOARD_PROFILE, RECENT_DONE_DAYS, RECENT_DONE_MAX } from '../../src/v4/guild.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url)))).chat;
const DAY1 = fs.readFileSync(new URL('./fixtures/user29_board_day1.json', import.meta.url), 'utf8');
const need = (day) => ({ branch: 'loc.ashbridge', rank: 'Novice', missing: 5, day, have: [], c: true, profile: VARIABLE_BOARD_PROFILE, progression: true, minimum: 4 });
const at5 = foldChat(chat, 5).state;   // before the day-1 board (#6)
const at85 = foldChat(chat, 85).state; // before the day-2 board (#86): the boar and the hut done on day 1
const line = (s, n) => boardRequest(s, content, n).user.split('\n').find((l) => l.startsWith('RECENTLY COMPLETED HERE')) || null;

// ------------------------------------------------------------------------------------------------ P31
test('P31 the day-2 board prompt names what the branch completed on day 1; the day-1 prompt has no such line', () => {
    assert.equal(BOARD_VERSION, 'board-5.9');
    assert.equal(line(at5, need(1)), null, 'nothing completed: the prompt as before');
    assert.equal(line(at85, need(2)), "RECENTLY COMPLETED HERE (last 3 days): Look in on the Charcoal-Burner's Hut — reach contract at Charcoal-burner's hut; The Old Boar of Quarry Wood — hunt of tusked boar at Quarry Wood, along the old quarry track east of Ashbridge. Prefer variety; repeat one only when the world gives a reason (a new individual, a returning population).");
    // its place: after RANK, before ON THE BOARD ALREADY; the system part (rules, schema) unchanged
    const user = boardRequest(at85, content, need(2)).user.split('\n');
    assert.ok(user.findIndex((l) => l.startsWith('RANK:')) + 1 === user.findIndex((l) => l.startsWith('RECENTLY')));
    const none = structuredClone(at85);
    for (const q of Object.values(none.quests)) if (q.status === 'completed') q.status = 'expired';
    assert.equal(boardRequest(none, content, need(2)).system, boardRequest(at85, content, need(2)).system);
    assert.equal(line(none, need(2)), null);
});

test('P31 only this branch, only the last three days, at most five, newest first; nothing barred or repriced', () => {
    assert.equal(RECENT_DONE_DAYS, 3);
    assert.equal(RECENT_DONE_MAX, 5);
    // older than three days: gone
    const later = structuredClone(at85);
    later.clock.minute += RECENT_DONE_DAYS * 1440 + 1;
    assert.deepEqual(recentlyCompleted(later, content, need(5)), []);
    // another branch: none of these
    assert.deepEqual(recentlyCompleted(at85, content, { ...need(2), branch: 'loc.elsewhere' }), []);
    // seven completed: five, the newest first
    const many = structuredClone(at85);
    const boar = many.quests['quest.the_old_boar_of_quarry_wood'];
    for (let i = 0; i < 7; i++) {
        const q = structuredClone(boar);
        q.id = `quest.p31_${i}`; q.title = `Boar ${i}`;
        q.history = [...q.history.slice(0, -1), { ...q.history.at(-1), minute: 1000 + i }];
        many.quests[q.id] = q;
    }
    const done = recentlyCompleted(many, content, need(2));
    assert.equal(done.length, 5);
    assert.match(done[0], /^Boar 6 — /);
    // the board's composition and pay rules are not touched: the same quota and the same request size
    assert.equal(boardRequest(many, content, need(2)).messages.length, 2);
});

// ------------------------------------------------------------------------------------------------ P32
test('P32 User29 day 1: the habitat copies cut short at their comma go (board.pruned with path); no schema refusal, no repeat', () => {
    const p = parseBoard(DAY1, content, need(1), at5, { intro: true });
    assert.deepEqual(p.errors, []);
    const pruned = (p.notes || []).filter((n) => n.startsWith('board.pruned: '));
    assert.deepEqual(pruned, [
        'board.pruned: $.listings[0].habitat.place "the reed banks by the mill ford" (the hunt\'s site, shortened)',
        'board.pruned: $.listings[1].habitat.place "the grazing downs along the Sheep Walks" (the hunt\'s site, shortened)',
        'board.pruned: $.listings[2].habitat.place "Quarry Wood" (the hunt\'s site, shortened)',
    ]);
    assert.ok(p.listings.length >= 3);
});

test('P32 the guards: another site, a later piece, a cut not at a comma, another unknown field, a missing required field are refused as before', () => {
    const variant = (fn) => { const b = JSON.parse(DAY1); fn(b.listings[1]); return parseBoard(JSON.stringify(b), content, need(1), at5); };
    const refusedPlace = (p) => p.errors.some((e) => /\$\.listings\[1\]\.habitat: unexpected property "place"/.test(e));
    // another site
    assert.ok(refusedPlace(variant((l) => { l.habitat.place = 'the reed banks by the mill ford'; })));
    // a later piece of the site
    assert.ok(refusedPlace(variant((l) => { l.habitat.place = 'west of Ashbridge'; })));
    // a cut inside a name, not at its comma
    assert.ok(refusedPlace(variant((l) => { l.habitat.place = 'the grazing downs'; })));
    // a leading piece without a word of a place
    assert.ok(refusedPlace(variant((l) => { l.objectives[0].where = 'the, grazing downs'; l.habitat.place = 'the'; })));
    // the exact copy still goes (.287 A2), silently as before
    const exact = variant((l) => { l.habitat.place = l.objectives[0].where; });
    assert.ok(!refusedPlace(exact));
    assert.ok(!(exact.notes || []).some((n) => n.includes('$.listings[1].habitat.place')));
    // another unknown field in the habitat
    assert.ok(variant((l) => { l.habitat.terrain = 'downs'; }).errors.some((e) => /\$\.listings\[1\]\.habitat: unexpected property "terrain"/.test(e)));
    // an unknown field beside a missing required one: refused, the copy pruned all the same
    const both = variant((l) => { delete l.client; });
    assert.ok(both.errors.some((e) => /\$\.listings\[1\]: missing required "client"/.test(e)));
    assert.equal(both.listings, null);
    // two DEFEAT tasks: no copy is judged (the existing condition)
    assert.ok(refusedPlace(variant((l) => { l.objectives.push({ ...l.objectives[0], what: 'a second wolf' }); })));
});
