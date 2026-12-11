// Nutzertest Phase 2 DUN-01 (N2-M-42003 #32–#54, Mage, user profile, candidate N2 65d26460): GO to the Old Crown Catacombs
// (Guild contract "Clear the upper galleries"). The reply brought him an hour west to the chapelyard gate, where the temple
// wardens asked his name and business. The extractor's GO line said "Its access (the stair beneath the ruined chapel,
// watched by the temple wardens) is loc.old_crown_catacombs", and it reported {"type":"halt","reason":"the shut chapelyard
// gate, wardens demanding his name and business before the stair"}: the engine left him on the road in the Alderwatch
// countryside. At #34 "*i make for the entrance-house and start down the stair*" became a new countryside site with the
// Dungeon's own monsters in it (the extractor's place line for the Catacombs fell to the schema); the contract could not be
// done for the rest of the run. Extractor probe (probes/gate, model and route of the runs, only the GO line changed): old
// 0 of 4 arrive, new 6 of 6; a reply in which he turns back halfway stays a halt (new 4 of 4).
// DUN-01: the extractor's GO line says that reaching the access, its gate or keepers, is arriving there, never a halt
// (movement.js travelTargetLines, extractor only). The engine's side was right already: without the halt he arrives at the
// gate and the next way goes into the first section.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn, loadNaturtest } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N2-M-42003.json.gz';
const E = await engineAt(root);
const run = loadNaturtest(RUN);
const LINE = /GO 1: loc\.old_crown_catacombs\. Its access \(the stair beneath the ruined chapel, watched by the temple wardens\) is loc\.old_crown_catacombs\. Only a crossing reaches an interior section\. Reaching that access, its gate or yard or its keepers \(met, questioned, kept waiting or turned away there\), is arriving at loc\.old_crown_catacombs, never a halt; a halt is only what stops him before he gets there\./;
const recorded = (t) => run.answers[t.index + 1][0].content;
const withoutHalt = (text) => text.split('\n').filter((l) => !/"type":"halt"/.test(l)).join('\n');

test('DUN-01 N2-M-42003 #32: the extractor reads reaching the Dungeon\'s gate and its wardens as arriving there; the narrator\'s lines are unchanged', async () => {
    const t = await replayTurn(E, RUN, 32, { reply: true });
    assert.deepEqual(t.errors, []);
    const extract = JSON.stringify(t.prompts.filter((p) => p.purpose === 'extract')).replace(/\\"/g, '"');
    assert.match(extract, LINE);
    assert.doesNotMatch(t.context || '', /never a halt/, 'the narrator gets no halt rule');
    // the recorded answer (with its halt) still leaves him on the way: the line changes the extractor's reading only
    assert.match(recorded(t), /"type":"halt"/);
    assert.equal(t.after.scene.at, 'loc.alderwatch.umland');
});

test('DUN-01 #32 with the answer the line asks for (no halt): at the gate with the warden after an hour; #34 goes into level 1, not into a made-up countryside site', async () => {
    const t0 = await replayTurn(E, RUN, 32, { reply: true });
    const t = await replayTurn(E, RUN, 32, { reply: true, extracted: [{ purpose: 'extract', content: withoutHalt(recorded(t0)) }] });
    assert.deepEqual(t.errors, []);
    assert.equal(t.after.scene.at, 'loc.old_crown_catacombs');
    assert.ok(t.after.scene.present.includes('npc.warden_woman'));
    assert.deepEqual(t.replyEvents.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), [60]);
    assert.equal(t.replyEvents.filter((e) => e.d?.rule === 'met_without_arrival').length, 0);
    let chat = t.chat.concat(run.messages.slice(t.chat.length));
    const t33 = await replayTurn(E, RUN, 33, { reply: true, chat, carry: true });
    assert.equal(t33.after.scene.at, 'loc.old_crown_catacombs');
    chat = t33.chat.concat(run.messages.slice(t33.chat.length));
    // the recorded plan of #34: go {new: "down the stair into the entrance-house"}
    const t34 = await replayTurn(E, RUN, 34, { reply: true, chat, carry: true });
    assert.deepEqual(t34.errors, []);
    assert.equal(t34.after.scene.at, 'loc.old_crown_catacombs.l1_s1');
    assert.equal(Object.keys(t34.after.places).filter((id) => id.startsWith('loc.alderwatch.umland.down_the_stair')).length, 0);
});
