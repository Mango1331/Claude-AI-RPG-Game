// GPT-K-03 (K1). Protection probes Codex's body_discovery.test.js left open: names and roles with several bearers. A body
// found under the name or role of a living person present neither kills nor replaces that person; a body of another
// bearer of the same role is its own individual. No kill credit, no contact, the living keep every action.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { PLAN, EXTRACT, content, playTurn } from '../helpers/movement_chain.js';
import { foldChat } from '../../src/host.js';
import { attackTargetHere } from '../../src/v4/scene_handles.js';
import { peopleModel } from '../../src/ui/model/people.js';

const prefix = JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/user24_originals.json.gz', import.meta.url)))).chat.slice(1, 62);
async function observe(chat, prose, deltas) {
    const receipt = EXTRACT({ scene: null, expected: {}, deltas: deltas.map((d, index) => ({ ...d, seq: index + 1 })) });
    const turn = await playTurn(chat, '*I look around*', prose, { plan: [PLAN([])], extract: [receipt, { ...receipt, purpose: 'extract_repair' }] });
    const record = turn.chat[turn.x].extra.avereth;
    assert.equal(record.extraction.status, 'applied');
    const folded = foldChat(JSON.parse(JSON.stringify(turn.chat)));
    assert.deepEqual(folded.errors, []);
    return { ...turn, record, state: folded.state };
}
const bodies = (state) => Object.values(state.entities).filter((e) => e.source?.found_dead);
const card = (state, id) => peopleModel(state, content).find((c) => c.id === id);
const living = { type: 'person.new', ref: 'npc.fenn', name: 'Fenn', role: 'guard', desc: ['a guard in a grey coat'], present: true, relevant: true, threat: false };

test('K1 life state: a body under the name of a living person present kills no one and creates no namesake', async () => {
    const met = await observe(prefix, 'Fenn the guard nodded at him.', [living]);
    const fenn = Object.values(met.state.entities).find((e) => e.name === 'Fenn');
    const claim = await observe(met.chat, 'Fenn lay dead on the stones.', [{ ...living, ref: 'npc.fenn_2', found_dead: 'Fenn lay dead on the stones' }]);
    assert.equal(claim.state.entities[fenn.id].status, 'alive');
    assert.equal(bodies(claim.state).length, 0);
    assert.ok(claim.record.rejected.some((r) => r.rule === 'body_discovery'));
    assert.ok(card(claim.state, fenn.id).actions.talk);
    assert.ok(attackTargetHere(claim.state, fenn.id));
});

test('K1 life state: a dead bearer of the same role is another individual; the living guard keeps every action', async () => {
    const met = await observe(prefix, 'A guard stood at the door.', [{ ...living, name: null, ref: 'guard' }]);
    const guard = met.state.scene.present.find((id) => met.state.entities[id]?.kind === 'npc' && /guard/.test(JSON.stringify(met.state.entities[id].descriptors)));
    assert.ok(guard);
    const found = await observe(met.chat, 'A dead guard lay by the gate.', [{ ...living, name: null, ref: 'dead_guard', desc: ['a guard in a torn coat'], found_dead: 'A dead guard lay by the gate' }]);
    assert.equal(found.state.entities[guard].status, 'alive');
    const [body] = bodies(found.state);
    assert.ok(body && body.id !== guard);
    assert.ok(card(found.state, guard).actions.talk && !card(found.state, body.id).actions.talk);
    assert.ok(!found.record.events.some((e) => ['xp.gained', 'xp.awarded', 'entity.status', 'encounter.started'].includes(e.t)));
});
