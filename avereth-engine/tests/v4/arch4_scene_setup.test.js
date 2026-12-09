// Arch-Paket 4 (Fachplan §13.4.6): combat setup without cross-place perception. position {who, band, cover} and aware
// {who, level} are the snapshot of someone PRESENT at the current scene; of anyone else they are a snap (a diagnostic) and
// move nobody (no cluster, no scope, no evidence fields). Perception is the engine's own bookkeeping at the end of the
// turn: who is present then has seen him, once; one who came and went within the reply was not at the turn's end. Real
// path: the planner campaign of patch8_lib; every extractor answer is SYNTHETIC and written in the line contract.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, GO } from './patch8_lib.js';
import { applyWorld } from '../../src/v4/world.js';
import { parseExtraction, worldVocab } from '../../src/v4/extract.js';

const content = await loadProductContent();
const HALL = 'loc.alderwatch.guild_hall';
const J = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');
const byName = (s, name) => Object.values(s.entities).find((e) => e.name === name);
function lines(s, text, prose) {
    const ids = { places: Object.keys(s.places), quests: Object.keys(s.quests), objects: Object.keys(s.objects) };
    const p = parseExtraction(text, worldVocab(content.deltaVocab, s), ids, s.last?.outcome?.expected_keys || {}, { state: s });
    return { p, ...applyWorld(structuredClone(s), content, p.value, { msg: 99, prose, invalid: p.rejected }) };
}

/** Brakk sits at the hall with him; Orla, a clerk, has walked off (away). */
async function hall() {
    const g = await campaign(content);
    await say(g, '*I walk to the Guild hall*', GO(HALL, 'I walk to the Guild hall'));
    await g.reply('He walked into the Guild hall. Brakk, a scarred mercenary, sat by the board; Orla, a clerk, worked the counter.', J(
        { type: 'person', ref: 'brakk', name: 'Brakk', role: 'mercenary', desc: ['scarred mercenary'], here: true, relevant: true },
        { type: 'person', ref: 'orla', name: 'Orla', role: 'Guild clerk', desc: ['young clerk'], here: true, relevant: true }));
    await say(g, '*I watch the counter*');
    await g.reply('Orla gathered her ledgers and left through the back door.', J({ type: 'gone', who: byName(g.state(), 'Orla').id }));
    await say(g, '*I keep an eye on the room*');
    const s = g.state();
    return { s, brakk: byName(s, 'Brakk').id, orla: byName(s, 'Orla').id };
}

test('Arch-P4 scene setup: position and aware of one present set his band and awareness', async () => {
    const { s, brakk } = await hall();
    const r = lines(s, J({ type: 'position', who: brakk, band: 'SHORT', cover: 'none' }, { type: 'aware', who: brakk, level: 'aware' }), 'Brakk shifted closer, watching him.');
    assert.deepEqual(r.p.errors, []);
    assert.ok(!(r.snaps || []).length, JSON.stringify(r.snaps));
    assert.ok(r.events.some((e) => JSON.stringify(e).includes(brakk) && /SHORT/.test(JSON.stringify(e))), 'his band is booked');
});

test('Arch-P4 scene setup: position and aware of one not here are snaps; perception never moves anyone', async () => {
    const { s, orla } = await hall();
    const r = lines(s, J({ type: 'position', who: orla, band: 'SHORT' }, { type: 'aware', who: orla, level: 'aware' }), 'Somewhere upstairs Orla was surely watching the hall.');
    assert.ok(!r.state.scene.present.includes(orla), 'not brought into the scene');
    assert.ok(r.state.entities[orla].away, 'still away');
    assert.deepEqual((r.snaps || []).filter((x) => x.rule === 'presence').map((x) => x.type).sort(), ['aware', 'position']);
    assert.ok(!r.rejected.some((x) => /cluster|scope|evidence|perception/.test(x.rule || '')), 'no rejection of a removed rule');
});

test('Arch-P4 scene setup: the old combat fields (cluster, scope, evidence) are no part of the line types', () => {
    for (const t of ['position', 'aware', 'hostile', 'intent']) {
        const spec = content.deltaVocab.deltas.find((d) => d.type === t);
        assert.ok(spec, t);
        for (const k of ['cluster', 'scope', 'evidence']) assert.ok(!Object.hasOwn(spec.fields, k), `${t}.${k}`);
    }
});

test('Arch-P4 scene setup: perception at the turn\'s end – one present then has seen him once; one who came and went has not', async () => {
    const { s } = await hall();
    const seen = (r, id) => r.events.filter((e) => e.t === 'knowledge.gained' && e.d.who === id && e.d.source === 'witnessed').length;
    const stays = lines(s, J({ type: 'person', ref: 'porter', name: 'Wil', role: 'porter', desc: ['porter with a crate'], here: true, relevant: true }), 'Wil the porter came in with a crate and set it down near him.');
    const wil = byName(stays.state, 'Wil')?.id;
    assert.ok(wil && stays.state.scene.present.includes(wil));
    assert.equal(seen(stays, wil), 1, 'seen once, at the end of the turn');
    const passes = lines(s, J({ type: 'person', ref: 'porter', name: 'Wil', role: 'porter', desc: ['porter with a crate'], here: true, relevant: true }, { type: 'gone', who: 'porter', where: 'out the back' }),
        'Wil the porter came in with a crate, dropped it and went straight out the back.');
    const wil2 = byName(passes.state, 'Wil')?.id;
    assert.ok(wil2 && !passes.state.scene.present.includes(wil2));
    assert.equal(seen(passes, wil2), 0, 'not present at the turn\'s end: no perception of him (until Arch-P4 every step perceived)');
});
