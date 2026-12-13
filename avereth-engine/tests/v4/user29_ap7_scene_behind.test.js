// User29 AP7 · P34: ACTIVE SCENE without the dead of the Dungeon part he leaves (Fachplan §6 P34).
// #105 "Weiter (unerkundet): part 2 of level 1": the narrator's context of #106 is built before the way, still in part 1,
// and listed the two dead lookouts of part 1 as actors of the scene the way leads into. The arrival itself already resets
// the scene (arrival.js reset_present, checked below); what changes is the context of the way: the dead stay behind.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { foldChat } from '../../src/host.js';
import { buildContext, deadLeftBehind } from '../../src/context.js';
import { arrivalEvents } from '../../src/v4/arrival.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url)))).chat;
const LOOKOUTS = ['mon.mossback_warrens_c1_l1_e1_1', 'mon.mossback_warrens_c1_l1_e1_2'];
const S1 = 'loc.mossback_warrens.l1_s1', S2 = 'loc.mossback_warrens.l1_s2';

const ctxText = (s, outcome) => JSON.stringify(buildContext(s, content, { v4: true, outcome, input: chat[105].mes }));
const sceneOf = (text) => (text.match(/(ACTIVE SCENE[^"]*?)(?:\\n\\n|$)/) || [, ''])[1] + ' ' + (text.match(/HERE NOW[^"]*?(?:\\n|$)/) || [''])[0];

test('P34 #106: the narrator context of the way into part 2 has no dead lookouts of part 1', () => {
    const s = foldChat(chat, 106).state;
    assert.equal(s.scene.at, S1, 'precondition: the context is built before the way');
    assert.deepEqual(s.scene.present.filter((id) => id !== 'pc'), LOOKOUTS);
    const o = s.last.outcome;
    assert.deepEqual([...deadLeftBehind(s, o)], LOOKOUTS);
    const scene = sceneOf(ctxText(s, o));
    assert.ok(!/Goblin Lookout|mon\.mossback_warrens_c1_l1_e1/.test(scene), scene);
    assert.match(ctxText(s, o), /ACTIVE SCENE: nobody besides Alaric\./);
});

test('P34 the arrival in part 2 resets the scene (state): the dead stay in part 1', () => {
    const s = foldChat(chat, 107).state;
    assert.equal(s.scene.at, S2);
    assert.ok(LOOKOUTS.every((id) => !s.scene.present.includes(id)));
});

test('P34 a corpse in the part he stays in stays visible', () => {
    const s = foldChat(chat, 105).state;
    assert.equal(s.scene.at, S1);
    const o = { kind: 'v4', actions: [], extra: [], auth: { gos: [] } };
    assert.equal(deadLeftBehind(s, o).size, 0);
    assert.match(sceneOf(ctxText(s, o)), /mon\.mossback_warrens_c1_l1_e1_1/);
});

test('P34 protection: a living foe here stays listed on the way (it may follow); a way that waits keeps the dead', () => {
    const s = foldChat(chat, 106).state;
    const o = structuredClone(s.last.outcome);
    s.entities[LOOKOUTS[0]].status = 'alive';
    assert.deepEqual([...deadLeftBehind(s, o)], [LOOKOUTS[1]]);
    assert.match(sceneOf(ctxText(s, o)), /mon\.mossback_warrens_c1_l1_e1_1/);
    s.entities[LOOKOUTS[0]].status = 'dead';
    o.auth.gos[0].after = 'the lookouts are searched';
    assert.equal(deadLeftBehind(s, o).size, 0);
});

test('P34 return to part 1: nothing is hidden there (the dead are where they fell, as before)', () => {
    const s = structuredClone(foldChat(chat, 107).state);
    for (const e of arrivalEvents(s, content, { to: S1 })) applyEvent(s, e);
    assert.equal(s.scene.at, S1);
    const o = { kind: 'v4', actions: [], extra: [], auth: { gos: [] } };
    assert.equal(deadLeftBehind(s, o).size, 0);
    // what the scene holds on return is the arrival's (unchanged by P34); the lookouts are dead in the world
    assert.ok(LOOKOUTS.every((id) => s.entities[id].status === 'dead'));
});
