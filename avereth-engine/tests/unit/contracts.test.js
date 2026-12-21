import test from 'node:test';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { PLANNER_VERSION } from '../../src/v4/planner.js';
import { EXTRACTOR_VERSION } from '../../src/v4/extract.js';
import { BOARD_VERSION } from '../../src/v4/guild.js';
import { NARRATOR_CONTRACT_REVISION } from '../../src/util.js';

test('Current product contracts match the reviewed revisions', async () => {
    const content = await loadProductContent();
    const card = new URL('../../content/narrator/Avereth_Narrator_Contract_v4.txt', import.meta.url);
    assert.equal((await readFile(card, 'utf8')).split(/\r?\n/)[1], NARRATOR_CONTRACT_REVISION);
    assert.deepEqual({
        planner: PLANNER_VERSION, extract: EXTRACTOR_VERSION, delta: content.deltaVocab.version,
        board: BOARD_VERSION, narrator: NARRATOR_CONTRACT_REVISION,
    }, {
        planner: 'plan-c2.5', // Compact story and combat instructions
        extract: 'extract-H.3', delta: 'delta-2.7-company', // creature.life and non-predatory birds
        board: 'board-engine-1', narrator: 'Contract revision: exploration-D2',
    });
});
