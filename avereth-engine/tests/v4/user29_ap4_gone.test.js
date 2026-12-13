// User29 AP4 · P19: an explicitly told parting updates the scene (Fachplan §6 P19, §14.3).
// User28 T50–T53: the ferrywoman stayed behind at the ford while Alaric went on up the bank, and scene.present kept her.
// The extractor contract now says that staying behind while Alaric moves on is gone too, and that not being mentioned is
// no departure. MOCK evidence only: the engine's handling of the line is shown; whether the model writes it is open.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { applyWorld } from '../../src/v4/world.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url)))).chat;
const OAK = 'npc.woodcutter_oak';
const apply = (s, deltas, prose) => applyWorld(s, content, { expected: {}, deltas }, { msg: 36, prose });

test('P19 the contract names staying behind and silence', () => {
    const gone = content.deltaVocab.deltas.find((d) => d.type === 'gone');
    assert.match(gone.summary, /staying behind while Alaric moves on/);
    assert.match(gone.summary, /Not being mentioned is no departure/);
    assert.ok(content.deltaVocab.rules.some((r) => /staying behind while Alaric moves on, is gone \(where: where they go or stay\); not being mentioned is no departure/.test(r)));
});

test('P19 mock: Oak stays at his camp while Alaric walks on → he leaves the scene, his place kept', () => {
    const s = foldChat(chat, 36).state;
    assert.ok(s.scene.present.includes(OAK));
    const w = apply(s, [{ seq: 1, type: 'leave', who: OAK, where: 'his camp' }], 'Oak stayed by his fire as Alaric walked on down the track.');
    assert.ok(!w.state.scene.present.includes(OAK));
    assert.equal(w.state.entities[OAK].at, s.scene.at);
    assert.ok(w.state.entities[OAK].away);
});

test('P19 protection: no line (not mentioned) keeps him; a fighter in the running fight is refused', () => {
    const s = foldChat(chat, 36).state;
    const w = apply(s, [], 'Alaric walked on down the track.');
    assert.ok(w.state.scene.present.includes(OAK));
    const f = foldChat(chat, 100).state;
    assert.ok(f.encounter);
    const x = applyWorld(f, content, { expected: {}, deltas: [{ seq: 1, type: 'leave', who: 'mon.mossback_warrens_c1_l1_e1_2', where: 'down the tunnel' }] }, { msg: 100, prose: 'The lookout fled.' });
    assert.ok(x.events.some((e) => e.t === 'delta.rejected' && e.d.item.type === 'leave'));
    assert.ok(x.state.scene.present.includes('mon.mossback_warrens_c1_l1_e1_2'));
});
