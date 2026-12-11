// Nutzertest Phase 1 (11.12.2026), N1-G-41004-T1 (Warrior, Stand N1 a4f346c6), D4 (ENT-431: the thing counts, not the
// place; a credible find reported by the extractor fulfils the contract, a mere mention does not). Turn 9
// "*i take the cloth bundle and check it*": his TAKE of the bundle lying on the ground (obj.t16.cloth_bundle) was booked;
// the story opened it, the contract's ledger inside ("Inside, wrapped around a thick board cover, was a tally ledger"),
// and the extractor reported "agent's tally ledger" in his hands for the contract (for_quest). The firewall refused it
// ("a newly introduced object enters Alaric's inventory only from his TAKE/GATHER": a TAKE by id is no TAKE by name),
// so the contract stayed "RECOVER … open" to the end of the run while he held the bundle and thought it done.
// Fix (world.js tookHereNow, foundInTake; bindReported): the contract's thing the story finds in what he took himself in
// this turn is his find, bound as that thing in his hands (no copy). Anything else found in it, a thing the report does not
// tie to his contract, or a find without a take of his stays out of his pack.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { goalState } from '../../src/v4/objectives.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N1-G-41004-T1.json.gz';
const QUEST = 'quest.the_quarry_agents_ledger_at_the_boundary_stone';
const LEDGER = /tally ledger/i;
const E = await engineAt(root);

const held = (s) => Object.values(s.objects).filter((o) => o.holder?.entity === 'pc' && !o.holder?.consumed);
const ledgers = (s) => Object.values(s.objects).filter((o) => LEDGER.test(o.name || ''));
const ready = (s) => goalState(s, E.content, s.quests[QUEST]);

// a copy of the original with the extractor's answer of turn 9 changed (the variant's own file, outside the repository)
function variant(name, change) {
    const run = JSON.parse(gunzipSync(fs.readFileSync(path.join(root, RUN))));
    run.answers['18'] = run.answers['18'].map((a) => ({ ...a, content: change(a.content) }));
    const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'nu-d4-')), `${name}.json.gz`);
    fs.writeFileSync(file, gzipSync(JSON.stringify(run)));
    return file;
}

test('Nutzertest N1-G-41004-T1 #9 (D4): the ledger found in the bundle he took is his find, in his hands, once; the contract is ready', async () => {
    const t = await replayTurn(E, RUN, 9, { reply: true });
    assert.deepEqual(t.errors, []);
    assert.equal(t.before.quests[QUEST].status, 'active');
    assert.equal(ready(t.before).objectives.o1.met, false, 'not found before');
    // his own take of the bundle, booked by the engine
    assert.ok(t.events.some((e) => e.t === 'object.moved' && e.d.id === 'obj.t16.cloth_bundle' && e.d.to?.entity === 'pc'));
    // until this fix: "REJECTED object.new:pc_inventory", RECOVER open, no ledger anywhere
    assert.ok(!t.replyEvents.some((e) => e.t === 'delta.rejected' && e.d.rule === 'pc_inventory' && LEDGER.test(JSON.stringify(e.d.item))), 'the find is not refused');
    assert.ok(t.replyEvents.some((e) => e.t === 'anchor.bound' && e.d.id === `anchor.q.${QUEST.slice(6)}.a2`));
    assert.equal(ledgers(t.after).length, 1, 'one ledger, no copy');
    assert.equal(ledgers(t.after)[0].holder?.entity, 'pc', 'in his hands');
    assert.ok(held(t.after).some((o) => o.id === 'obj.t16.cloth_bundle'), 'the bundle stays his too');
    const g = ready(t.after);
    assert.equal(g.objectives.o1.met, true);
    assert.equal(g.ready, true, 'the place is no condition of the full goal (D4)');
    // nothing paid or turned in here: that is the Guild's, at its hall
    assert.equal(t.after.entities.pc.sheet.gold, t.before.entities.pc.sheet.gold);
    assert.equal(t.after.quests[QUEST].status, 'active');
});

test('Nutzertest D4 protected: a find in his take the report does not tie to his contract, or a find without a take of his, stays out of his pack', async () => {
    // the same reply without for_quest: an ordinary new thing in his hands without a TAKE of it by name is refused, as before
    const plain = variant('no-for-quest', (c) => c.replace(/,"for_quest":"quest\.the_quarry_agents_ledger_at_the_boundary_stone"/, ''));
    let t = await replayTurn(E, plain, 9, { reply: true });
    assert.deepEqual(t.errors, []);
    assert.ok(t.replyEvents.some((e) => e.t === 'delta.rejected' && e.d.rule === 'pc_inventory'), 'refused');
    assert.ok(!held(t.after).some((o) => LEDGER.test(o.name)), 'no free thing in his pack');
    assert.equal(ready(t.after).objectives.o1.met, false);
    // the same reply after a turn without his take (he only looked): the find is no find in his hands, nothing enters his pack
    t = await replayTurn(E, RUN, 9, { reply: true, answers: [{ purpose: 'plan', content: JSON.stringify({ commands: [] }) }] });
    assert.deepEqual(t.errors, []);
    assert.ok(!t.events.some((e) => e.t === 'object.moved' && e.d.to?.entity === 'pc'), 'no take of his');
    assert.ok(!held(t.after).some((o) => LEDGER.test(o.name)), 'not in his hands');
    assert.equal(ready(t.after).objectives.o1.met, false);
    // another thing named in the report with for_quest but not the contract's thing ("a quarry map") is no find either
    const other = variant('other-thing', (c) => c.replace(/"name":"agent's tally ledger"/, '"name":"quarry survey map"'));
    t = await replayTurn(E, other, 9, { reply: true });
    assert.deepEqual(t.errors, []);
    assert.ok(!held(t.after).some((o) => /survey map/i.test(o.name)), 'not his');
    assert.equal(ready(t.after).objectives.o1.met, false);
});
