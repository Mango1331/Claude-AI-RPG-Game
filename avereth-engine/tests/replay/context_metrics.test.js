// Architekturtransformation Paket 5 (§8): the section counting of the context measures (tools/corpus/context_metrics.mjs),
// used by the target corpus (tools/corpus/run.mjs) and the chained replay (tools/replay/context_chain.mjs). Tools only.
import test from 'node:test';
import assert from 'node:assert/strict';
import { sections, geoShare } from '../../tools/corpus/context_metrics.mjs';

const long = (n) => Array.from({ length: n }, (_, i) => `place ${i}`).join(', ');

test('a one-line section of the JSON-Lines extractor context is its own section however long it is', () => {
    const text = ['HERE: the Mill Yard (a yard of Brookhollow)', `PRESENT: ${long(80)}`, `PLACES: ${long(80)}`, 'GOODS', 'a rope'].join('\n');
    const heads = sections(text).map((x) => x.head);
    assert.deepEqual(heads, ['HERE', 'PRESENT', 'PLACES', 'GOODS']);
    const g = geoShare(text);
    assert.deepEqual(g.geo_sections, ['HERE', 'PLACES'], 'PRESENT is people, not geography; PLACES counts as geography');
    assert.ok(g.geo_chars > 600 && g.geo_chars < g.chars, 'the long PLACES line is counted with its own header');
});

test('a long line of capitals without a colon is text of the section it stands in', () => {
    const shout = `THE BELL ${'RINGS AND RINGS '.repeat(30)}`;
    assert.ok(shout.length >= 400);
    const heads = sections(['PLACES', 'the Mill Yard', shout, 'GOODS', 'a rope'].join('\n')).map((x) => x.head);
    assert.deepEqual(heads, ['PLACES', 'GOODS']);
});
