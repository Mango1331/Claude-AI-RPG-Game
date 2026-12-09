// Arch-Paket 2 (Fachplan §13.4.6, ENT-409–417): the combat setup is a snapshot of the scene Alaric is in. position and
// aware describe someone present at this step; they bring nobody in and move nobody (perception never changes where
// anyone is: Codex-Gegenprobe 3, a glance through a door had moved the thief). A move of his discards the snapshot.
// Without a line the defaults hold; only enter brings a known person back. Real path: the planner campaign of
// patch8_lib (Chat4, scripted planner). Every extractor answer is SYNTHETIC.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, GO } from './patch8_lib.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { validateState } from '../../src/validate.js';

const content = await loadProductContent();
const HALL = 'loc.alderwatch.guild_hall';
const arrive = (at, seq = 1) => ({ seq, type: 'arrive', at, forced_by: null, with: null });
const person = (seq, ref, name, role, desc, at, more = {}) => ({ seq, type: 'person.new', ref, name, role, desc: [desc], armed: null, present: true, relevant: true, threat: false, at, band: 'SHORT', distinct_from: null, ...more });
const position = (seq, who, band, cover = null) => ({ seq, type: 'position', who, band, cover, cluster: null, scope: null, evidence: null });
const aware = (seq, who, level) => ({ seq, type: 'aware', who, level, scope: null, evidence: null });
const byName = (s, name) => Object.values(s.entities).find((e) => e.name === name);

/** Alaric at the Guild hall with Orla (close, half behind the counter) and Brakk (dozing, has not noticed him). */
async function atTheHall() {
    const g = await campaign(content);
    const verge = g.state().scene.at;
    await say(g, '*I walk to the Guild hall*', GO(HALL, 'I walk to the Guild hall'));
    await g.reply('He walked into the Guild hall. Orla leaned on the counter right beside him, half behind it; Brakk dozed by the board and never looked up.', {
        scene: HALL, expected: { 1: { arrived: true, at: HALL, with: null } },
        deltas: [arrive(HALL), person(2, 'orla', 'Orla', 'Guild clerk', 'young clerk with ink-stained cuffs', HALL), person(3, 'brakk', 'Brakk', 'mercenary', 'scarred mercenary by the board', HALL, { band: 'MEDIUM' }),
            position(4, 'orla', 'ENGAGED', 'partial'), aware(5, 'brakk', 'unaware')] });
    return { g, verge, orla: byName(g.state(), 'Orla').id, brakk: byName(g.state(), 'Brakk').id };
}

test('P2 snapshot: band, cover and awareness of the people present are kept for the scene he is in', async () => {
    const { g, orla, brakk } = await atTheHall();
    const s = g.state();
    assert.deepEqual(s.scene.present.slice().sort(), [brakk, orla, 'pc'].sort());
    assert.equal(s.scene.positions[orla]?.band, 'ENGAGED');
    assert.equal(s.scene.positions[orla]?.cover, 'partial');
    assert.equal(s.scene.positions[brakk]?.band, 'MEDIUM');
    assert.equal(s.scene.awareness[brakk], 'unaware', 'the Ambush precondition of someone present stays');
    assert.deepEqual(validateState(s, content), []);
});

test('P2 snapshot: a move of his discards it; nobody follows him because a line about them names a band or a glance', async () => {
    const { g, verge, orla, brakk } = await atTheHall();
    await say(g, '*I walk back out to the verge*', GO(verge, 'I walk back out to the verge'));
    const r = await g.reply('He walked out of town to the verge. Behind him, through the open hall door, Brakk lifted his head and watched him go; Orla stood at her counter.', {
        scene: verge, expected: { 1: { arrived: true, at: verge, with: null } },
        deltas: [arrive(verge), aware(2, brakk, 'aware'), position(3, orla, 'LONG')] });
    const s = g.state();
    assert.equal(s.scene.at, verge);
    assert.deepEqual(s.scene.present, ['pc'], 'a glance through the door and a band bring nobody along');
    assert.deepEqual([s.scene.positions, s.scene.awareness, s.scene.concealed], [{}, {}, []], 'the snapshot of the hall is gone');
    assert.deepEqual([s.entities[orla].at, s.entities[brakk].at], [HALL, HALL], 'both last seen at the hall; perception moved nobody');
    assert.deepEqual(r.record.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.type), [], 'no refusal of its own (§13.8)');
    assert.deepEqual(validateState(s, content), []);
});

test('P2 snapshot: back at the place, only enter brings a known person back; a position or awareness alone books nothing', async () => {
    const { g, verge, orla, brakk } = await atTheHall();
    await say(g, '*I walk back out to the verge*', GO(verge, 'I walk back out to the verge'));
    await g.reply('He walked out of town to the verge.', { scene: verge, expected: { 1: { arrived: true, at: verge, with: null } }, deltas: [arrive(verge)] });
    await say(g, '*I go back to the Guild hall*', GO(HALL, 'I go back to the Guild hall'));
    const s0 = g.state();
    const back = (deltas) => applyWorld(structuredClone(s0), content, { scene: HALL, expected: { 1: { arrived: true, at: HALL, with: null } }, deltas }, { msg: 99, prose: 'He came back into the Guild hall. Orla looked up from the counter; Brakk was still by the board.' });
    const only = back([arrive(HALL), position(2, orla, 'SHORT'), aware(3, brakk, 'unaware')]);
    assert.deepEqual(only.state.scene.present, ['pc']);
    assert.deepEqual([only.state.scene.positions, only.state.scene.awareness], [{}, {}]);
    assert.deepEqual(only.rejected, []);
    const entered = back([arrive(HALL), { seq: 2, type: 'enter', who: orla, evidence: 'Orla looked up from the counter' }, position(3, orla, 'SHORT'), { seq: 4, type: 'enter', who: brakk, evidence: null }, aware(5, brakk, 'unaware')]);
    assert.deepEqual(entered.state.scene.present.slice().sort(), [brakk, orla, 'pc'].sort());
    assert.equal(entered.state.scene.positions[orla]?.band, 'SHORT');
    assert.equal(entered.state.scene.awareness[brakk], 'unaware');
    assert.deepEqual(entered.rejected, []);
});
