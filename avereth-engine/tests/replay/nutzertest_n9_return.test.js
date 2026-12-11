// N9-01 (RETURN-01, Nutzertest P3-R-43002-N8-T1, Rogue, candidate N8 b7dc9559): in part 4 of level 1 of the Glimmerdeep
// Grotto he met the Glimmer Queen (#34), backed off to part 3 (#35), rested (#36) and went back with his blade drawn
// (#37). The story showed her (DUNGEON AHEAD named her), the engine had nobody present: #38/#39 booked nothing, the attack
// #40 was "not a valid target in the active scene", #41 he gave the contract up. Cause: arrival.js wrote entity.left
// without `standing`, and living.js witnessedOccupants (which brings a met individual back on his return to a room of a
// true Dungeon) only trusted an explicit standing flag or the legacy flight record. Now he leaves a creature standing
// where it stands: his return brings back the same individual with its status; the range rules stay.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayChain, replayTurn, loadNaturtest } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/P3-R-43002-N8-T1.json.gz';
const QUEEN = 'mon.glimmerdeep_grotto_c1_l1_e3';
const S4 = 'loc.glimmerdeep_grotto.l1_s4';
const E = await engineAt(root);
const { witnessedOccupants } = await import(pathToFileURL(path.join(root, 'src/v4/living.js')).href);
const chain = await replayChain(E, RUN, 35, 39, { carry: true });

test('N9-01 #35: backing off to part 3 leaves the queen standing in part 4', () => {
    const t = chain[0];
    assert.deepEqual(t.errors, []);
    assert.equal(t.after.scene.at, 'loc.glimmerdeep_grotto.l1_s3');
    assert.equal(t.after.entities[QUEEN].status, 'alive');
    assert.equal(t.after.entities[QUEEN].left.at, S4);
    assert.equal(t.after.entities[QUEEN].left.standing, true);
});

test('N9-01 #37: his return to part 4 brings back the same queen (was: nobody present)', () => {
    const t = chain[2];
    assert.deepEqual(t.errors, []);
    assert.equal(t.after.scene.at, S4);
    assert.ok(t.after.scene.present.includes(QUEEN));
    assert.equal(Object.values(t.after.entities).filter((e) => /glimmer queen/i.test(e.name || '')).length, 1, 'no copy');
    assert.equal(t.after.entities[QUEEN].status, 'alive');
});

test('N9-01 #40: she is a valid target again; the attack from SHORT is refused by range, not as an unknown target', async () => {
    const chat = chain.at(-1).chat;
    const full = [...chat, ...structuredClone(loadNaturtest(RUN).messages.slice(chat.length))];
    const quote = 'i strike fast at the scored foreleg, low and hard';
    const answers = [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'use_skill', skill: null, target: QUEEN, quote }] }) }];
    const t = await replayTurn(E, RUN, 40, { chat: full, answers, reply: false });
    assert.deepEqual(t.errors, []);
    const rec = E.host.rec(t.chat[t.index]);
    assert.equal(rec.plan.mapped.kind, 'attack');
    assert.equal(rec.plan.mapped.target, QUEEN);
    assert.ok(!rec.command, 'no TARGET NEEDED panel');
    const outcome = t.events.find((e) => e.t === 'outcome.recorded').d.outcome;
    assert.match(outcome.illegal, /Glimmer Queen is at SHORT/);
});

const at37 = () => structuredClone(chain[2].before);
test('N9-01 guard: a creature that walked off by itself (no standing) does not come back', () => {
    const s = at37();
    s.scene.at = S4;
    delete s.entities[QUEEN].left.standing;
    assert.deepEqual(witnessedOccupants(s, 'loc.glimmerdeep_grotto', S4), []);
    s.entities[QUEEN].left.standing = false;
    assert.deepEqual(witnessedOccupants(s, 'loc.glimmerdeep_grotto', S4), []);
});

test('N9-01 guard: the dead, the fled and one left in another room are not brought back', () => {
    for (const change of [(e) => { e.status = 'dead'; }, (e) => { e.fled = true; }, (e) => { e.left.at = 'loc.glimmerdeep_grotto.l1_s3'; }]) {
        const s = at37();
        s.scene.at = S4;
        change(s.entities[QUEEN]);
        assert.deepEqual(witnessedOccupants(s, 'loc.glimmerdeep_grotto', S4), []);
    }
    const s = at37();
    s.scene.at = S4;
    assert.deepEqual(witnessedOccupants(s, 'loc.glimmerdeep_grotto', S4), [QUEEN]);
});
