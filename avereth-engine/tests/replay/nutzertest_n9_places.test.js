// N9-03 (Abschlusskorrektur N9, Ortswiederverwendung; N8: 11/20): a known place written with its settlement after a comma
// is that place, and the part before the comma of a known place's name is that place – also where he stands. No new
// geography, no name normalization beyond this: N4-M-42009 #4 (the reply wrote the engine's own "Adventurers' Guild hall,
// Alderwatch" and made a second hall) and #10 (at "Coldford mill yard, a half-hour east of Alderwatch" the reply named
// "Coldford mill yard" and moved him into a new place inside the one he stood at). Landmarks stay new places.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn, loadNaturtest, userIndex } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const { resolvePlaceRef } = await import(pathToFileURL(path.join(root, 'src/v4/place_book.js')).href);
const N4 = 'tests/replay/fixtures/nutzertest/N4-M-42009.json.gz';
const created = (r) => [...r.events, ...r.replyEvents].filter((e) => e.t === 'place.created').map((e) => e.d.place);
const stateAt = (run, turn) => { const r = loadNaturtest(run); return E.host.foldChat(r.messages.slice(0, userIndex(r, turn))).state; };

test('N9-03 N4-M-42009 #4: "Adventurers\' Guild hall, Alderwatch" in the reply is the town\'s Guild hall, no second hall', async () => {
    const r = await replayTurn(E, N4, 4);
    assert.deepEqual(r.errors, []);
    const made = created(r);
    assert.ok(!made.some((p) => /guild/i.test(p.name)), JSON.stringify(made.map((p) => p.id)));
    assert.ok(made.some((p) => p.id === 'loc.alderwatch.eel_skewer_offer'), 'the other place of the reply is still made');
    assert.deepEqual(Object.keys(r.after.places).filter((id) => id.startsWith('loc.alderwatch') && /guild/.test(id)), ['loc.alderwatch.guild_hall']);
});

test('N9-03 N4-M-42009 #10: at "Coldford mill yard, a half-hour east of Alderwatch" the reply\'s "Coldford mill yard" is where he stands', async () => {
    const r = await replayTurn(E, N4, 10);
    assert.deepEqual(r.errors, []);
    assert.deepEqual(created(r).map((p) => p.id), []);
    assert.equal(r.after.scene.at, 'loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch');
});

test('N9-03 guards: landmarks, generic heads, another settlement and "outside of" stay new; the old rules unchanged', () => {
    const s = stateAt(N4, 4);
    const at = (name, from = 'loc.alderwatch') => resolvePlaceRef(s, { new: name }, { from });
    assert.deepEqual(at("Adventurers' Guild hall, Alderwatch"), { existing: 'loc.alderwatch.guild_hall' });
    assert.deepEqual(at("Adventurers' Guild hall, Alderwatch", 'loc.alderwatch.guild_hall'), { existing: 'loc.alderwatch.guild_hall' }, 'also where he stands');
    // a landmark: another place
    assert.ok(at("the eel carts behind the Adventurers' Guild hall").new);
    // the rest says it lies elsewhere, or names another town: not this place
    assert.ok(at("Adventurers' Guild hall, a half-hour east of Alderwatch").new);
    assert.ok(at("Adventurers' Guild hall, Ashbridge").new);
    // a generic head is no name of its own
    const t = structuredClone(s);
    t.places['loc.alderwatch.yard'] = { ...t.places['loc.alderwatch.verge'], id: 'loc.alderwatch.yard', name: 'the yard' };
    assert.ok(resolvePlaceRef(t, { new: 'the yard, Alderwatch' }, { from: 'loc.alderwatch' }).new);
    // a known place with a comma: his words before it are that place; a further noun is another place
    const u = stateAt(N4, 10);
    const cold = 'loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch';
    assert.deepEqual(resolvePlaceRef(u, { new: 'Coldford mill yard' }, { from: 'loc.alderwatch' }), { existing: cold });
    assert.deepEqual(resolvePlaceRef(u, { new: 'Coldford mill yard' }, { from: cold }), { existing: cold });
    assert.ok(resolvePlaceRef(u, { new: 'Coldford mill yard drying shed' }, { from: cold }).new);
    assert.ok(resolvePlaceRef(u, { new: 'the drying shed behind Coldford mill yard' }, { from: cold }).new);
});

test('N9-03 guard: "Mill Ford" named from "the grassy banks of the Mill Ford" stays its own settlement (N1-GX-41001-T2 #7)', async () => {
    const r = await replayTurn(E, 'tests/replay/fixtures/nutzertest/N1-GX-41001-T2.json.gz', 7);
    assert.deepEqual(r.errors, []);
    assert.ok(created(r).some((p) => p.name === 'Mill Ford' && p.kind === 'settlement'), JSON.stringify(created(r).map((p) => p.name)));
});
