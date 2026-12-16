// Livetest 21.10.2026 00:16 (tests/v4/live_1021.json, Build c.6.6.22): the first board read at the Alderwatch hall failed.
// The generator wrote the Old Crown Catacombs job (Rank F–E; level 1: F, level 2: E) for "the upper galleries", the
// check reads only "level N", so the job was refused; the retry wrote "upper galleries (Rank F)" and was refused again,
// and the whole board failed. The request asked for "the part (a level, a gallery)", and the refusal never said which
// level would do. Now both name it ("level 1"); the check itself is unchanged: a gallery, "upper" or a Rank letter alone
// is still no level, and a level above the board's Rank is still refused.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadContent, ROOT } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
// (removed with the Board generator: boardRequest, parseBoard)
import { loreKeys } from '../../src/context.js';
import { loadLorebook, activate } from '../../tools/wi_sim.mjs';

const content = await loadContent();
const fx = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/v4/live_1021.json'), 'utf8'));
const NEED = { branch: 'loc.alderwatch', rank: 'Novice', missing: 5, day: 1, have: [], c: true };
const state = () => foldChat(fx.messages.map((m) => structuredClone(m))).state;
const answer = (v) => JSON.stringify(v);
const SKELETONS = /Skeletons/;

test('World Info 21.10: in the Guild hall the Lore Bridge names realm, town and hall, so the town\'s entries activate there as well; at the board the Guild and board entries stay in the budget', () => {
    const s = state();
    assert.equal(s.scene.at, 'loc.alderwatch.guild_hall');
    const keys = loreKeys(s, content);
    assert.deepEqual(keys, ['Valedorn Crown', 'Alderwatch', "Adventurers' Guild hall"]);
    // the board turn as SillyTavern scans it (depth 2, cap 1,800, the recommended settings in docs/LOREBOOK.md)
    const book = loadLorebook(path.join(ROOT, 'lorebook/Avereth_World_Lore_v0.15.json'));
    const msgs = [...fx.messages.map((m) => m.mes), '*i nod and then walk over to the quest board and look at it*'];
    const r = activate(book, msgs, { depth: 2, budget: 1800, inject: keys });
    const kept = r.kept.map((x) => x.e.comment);
    for (const c of ['REALM — Valedorn Crown', 'LOCATION SEED — Alderwatch', "GUILD — Adventurers' Guild and rank systems", 'GUILD — Contract boards and Quest Ranks']) assert.ok(kept.includes(c), c);
});
