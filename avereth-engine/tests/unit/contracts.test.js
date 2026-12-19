import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { PLANNER_VERSION } from '../../src/v4/planner.js';
import { EXTRACTOR_VERSION } from '../../src/v4/extract.js';
import { BOARD_VERSION } from '../../src/v4/guild.js';
import { NARRATOR_CONTRACT_REVISION } from '../../src/util.js';

test('Current product contracts match the reviewed revisions', async () => {
    const content = await loadProductContent();
    assert.deepEqual({
        planner: PLANNER_VERSION, extract: EXTRACTOR_VERSION, delta: content.deltaVocab.version,
        board: BOARD_VERSION, narrator: NARRATOR_CONTRACT_REVISION,
    }, {
        planner: 'plan-c2.0-book', // Handel Stufe 3: trade/pay auf dem Angebotsbuch (cmd-2.0, Fachplan Handel 11 §7.4)
        extract: 'extract-6.4-sections', delta: 'delta-2.4-trade', // Handel Stufe 1.1: person.trade (Fachplan Handel 11 §7.2, Verträge)
        board: 'board-engine-1', narrator: 'Contract revision: 4.3.0-c.6.6.295',
    });
});
