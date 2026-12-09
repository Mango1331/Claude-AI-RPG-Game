// Location architecture .190, stage 4 (docs/LOCATION_ARCHITECTURE_190.md; plan C1-a, C4, C3-a/D3, C5 N1/N4):
//   4A the planner contract for setting off, following and questions (no engine word list, no new command type)
//   4B a move that moves him relative to nobody, or a flight with no fight, gets the planner's one bounded repair
//   4C a step within the same building that his own booked action takes (the room he paid for) needs no GO
//   4D the WHERE / TRAVEL THIS TURN / NOT HERE header at the head of the engine block
//   4E a reply whose arrival was refused carries one engine line in the prompt copy of the history only
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { projectPromptHistory, historyMark, rec } from '../../src/host.js';
import { MECH_RULES } from '../../src/v4/planner.js';
import { campaign, walk, say, sayRepaired, inject, lastUser } from './patch8_lib.js';

const content = await loadProductContent();
const mage = () => campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });

test('.190 4A: the planner contract says when setting off is go and when a question, a proposal or someone else\'s agreement is none', () => {
    const rules = Array.isArray(MECH_RULES) ? MECH_RULES : String(MECH_RULES).split('\n');
    const rule = rules.find((r) => r.startsWith('7d.'));
    assert.ok(rule);
    for (const part of ['"I\'m heading back to the Guild hall"', '"Let\'s go to …"', '"I follow her to the hall" is go there', '"Shall we go ask him now?"', '"whenever she is ready"', 'someone else\'s offer or agreement alone'])
        assert.ok(rule.includes(part), part);
});

test('.190 4B: an ineffective move outside a fight costs one repair at most, never a further model round; a step the scene has costs none', async () => {
    const g = await mage();
    await walk(g, 'loc.ashbridge', { text: '*i walk to ashbridge*', prose: 'Ashbridge.' });
    const calls = [];
    const own = g.llm;
    g.llm = async (req) => { calls.push(req.purpose); return own(req); };
    const { repair } = await sayRepaired(g, '*I back away*', [{ type: 'move', dir: 'away', target: null, quote: 'I back away' }], [{ type: 'move', dir: 'away', target: null, quote: 'I back away' }]);
    assert.ok(repair, 'the one repair');
    assert.deepEqual(lastUser(g).plan.llm.map((c) => c.purpose), ['plan', 'plan_repair'], 'two planner calls, no third');
});

// Arch-Paket 2 (§13.3.3): the rooms of the inn are the inn; with or without his go he stays there, his bed a lodging status
test('.190 4C (D3, after the control review G3), Arch-Paket 2: bread, a paid bed, a booked sleep and his own go up to his room all leave him at the inn; no room place', async () => {
    const g = await mage();
    await walk(g, 'loc.ashbridge', { text: '*i walk to ashbridge*', prose: 'Ashbridge.' });
    await walk(g, { new: 'the Sow\'s Rest' }, { text: '*I go into the Sow\'s Rest*', at: { new: { name: 'the Sow\'s Rest', kind: 'site', parent: 'loc.ashbridge' } }, prose: 'The inn.' });
    const inn = g.state().scene.at;
    inject(g, [{ t: 'service.granted', d: { service: 'lodging', by: null, at: inn, turn: g.state().turn } }]);
    const told = (at) => ({ expected: {}, deltas: [{ seq: 1, type: 'arrive', at, forced_by: null, with: null }] });
    const upstairs = { new: { name: 'small room upstairs', kind: 'interior', parent: null } };
    await say(g, '*I buy a loaf of bread*');
    await g.reply('He goes into the back room.', told({ new: { name: 'back room', kind: 'interior', parent: null } }));
    assert.equal(g.state().scene.at, inn);
    await say(g, '*I pay for a bed*');
    await g.reply('He goes up.', told(upstairs));
    assert.equal(g.state().scene.at, inn, 'paid, not gone');
    await say(g, '*I sleep for eight hours*', { type: 'activity', kind: 'sleep', minutes: 480, quote: 'I sleep for eight hours' });
    await g.reply('He goes up and sleeps.', told(upstairs));
    assert.equal(g.state().scene.at, inn, 'a booked sleep is no go (G3)');
    await say(g, '*I go up to my paid room*', { type: 'go', to: { new: 'my paid room upstairs' }, quote: 'I go up to my paid room' });
    await g.reply('He goes up.', { expected: { 1: { arrived: true, at: upstairs, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: upstairs, forced_by: null, with: null }] });
    assert.equal(g.state().scene.at, inn, 'his room is the inn');
    assert.equal(g.state().lodging?.at, inn, 'his bed: a lodging status there');
    assert.ok(!Object.values(g.state().places).some((p) => p.parent === inn), 'no room place');
});

test('.190 4D (N1): after a refused arrival the engine block opens with WHERE, the place not reached and the travel of this turn; a person he speaks of who is elsewhere is NOT HERE; the location sentences are not repeated as corrections', async () => {
    const g = await mage();
    await walk(g, 'loc.ashbridge', { text: '*i walk to ashbridge*', prose: 'Ashbridge.', deltas: [{ seq: 1, type: 'person.new', ref: 'npc.werrin', name: 'Werrin Hale', role: 'reeve', desc: ['grey-bearded reeve'], armed: null, present: false, relevant: true, threat: false, at: null, band: null }] });
    await say(g, '*I talk to the gatekeeper*');
    await g.reply('He walked on to the smithy by the well.', { expected: {}, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the smithy by the well', kind: 'site', parent: 'loc.ashbridge' } }, forced_by: null, with: null }] });
    // Arch-P3/4 (§13.4.3, §13.8): old → the story's arrive at the smithy without his step is a refused arrival, and the next
    // block bridges it ("He did not get to the smithy by the well …"); new → there is no arrive line and no arrival refusal:
    // the smithy the reply shows (a place line, alaric_here, after no move of his) is only recorded, he stays in Ashbridge,
    // nothing is refused or corrected, and the block opens with where he is
    const last = rec(g.chat.findLast((m) => !m.is_user));
    assert.equal((last.rejected || []).length, 0, 'nothing refused');
    assert.equal(g.state().scene.at, 'loc.ashbridge');
    assert.ok(g.state().places['loc.ashbridge.the_smithy_by_the_well'], 'the smithy is known by the report');
    const r = await say(g, '*I ask Werrin about the road*');
    const text = r.context.text;
    const head = text.indexOf('WHERE — Ashbridge');
    assert.ok(head > 0 && head < text.indexOf('CORRECTIONS') || !text.includes('CORRECTIONS'), 'at the head of the block');
    assert.match(text, /WHERE — Ashbridge\.\n/);
    assert.doesNotMatch(text, /did not get to the smithy/);
    assert.match(text, /TRAVEL THIS TURN — no booked route from Ashbridge; this turn has no continuation assessment/);
    assert.match(text, /Keep his established place unless actually displaced by an external cause/);
    assert.match(text, /NOT HERE — Werrin Hale[^\n]*: he speaks of them from where he is/);
    assert.doesNotMatch(text, /- Alaric did not voluntarily travel/);
});

test('.190 4E (N4): a reply whose arrival was refused carries one engine line in the prompt copy only; other replies and the saved chat stay as they are', async () => {
    const g = await mage();
    await walk(g, 'loc.ashbridge', { text: '*i walk to ashbridge*', prose: 'Ashbridge.' });
    await say(g, '*I talk to the gatekeeper*');
    await g.reply('He walked on to the smithy by the well.', { expected: {}, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the smithy by the well', kind: 'site', parent: 'loc.ashbridge' } }, forced_by: null, with: null }] });
    const saved = JSON.stringify(g.chat);
    const copy = structuredClone(g.chat);
    const out = projectPromptHistory(copy, { keepTurns: 0 });
    // Arch-P3/4 (§13.4.3, §13.8): old → the refused arrival marks the reply's prompt copy with one ENGINE line ("did not
    // reach the smithy by the well; he is at Ashbridge"); new → no arrival is refused any more (the smithy is only recorded,
    // he stays in Ashbridge), so no reply carries an engine line and the prompt copy is the saved text
    assert.equal(out.marked, 0);
    assert.equal(copy.at(-1).mes, 'He walked on to the smithy by the well.');
    assert.equal(g.state().scene.at, 'loc.ashbridge');
    assert.equal(JSON.stringify(g.chat), saved, 'the saved chat is untouched');
    assert.equal(historyMark(rec(g.chat.findLast((m) => !m.is_user && rec(m) && !(rec(m).rejected || []).length))), null, 'a reply without a refused arrival carries nothing');
});

test('.190 stage 5: an expected key nobody asked for, empty or claiming an arrival, spoils no report and moves nobody', async () => {
    const g = await mage();
    await walk(g, 'loc.ashbridge', { text: '*i walk to ashbridge*', prose: 'Ashbridge.' });
    await say(g, '*I look at the river*');
    const r = await g.reply('The river runs brown and fast under the bridge.', { expected: { 7: { arrived: true, at: 'loc.ashbridge.guild_hall', with: null }, 8: {} }, deltas: [
        { seq: 1, type: 'time', minutes: 10 },
        { seq: 2, type: 'arrive', at: 'loc.ashbridge.guild_hall', forced_by: null, with: null }] });
    assert.equal(r.record.extraction.status, 'applied', JSON.stringify(r.record.extraction));
    assert.equal(g.state().scene.at, 'loc.ashbridge', 'no step, no arrival');
    // Arch-P3/4 (§13.7.2): old → the arrive delta is refused (no_go); new → arrive is no line of the contract (the converted
    // answer has none): nothing to refuse, nobody moves
    assert.ok(!(r.record.rejected || []).some((x) => x.type === 'arrive'));
    assert.ok(!r.record.events.some((e) => e.t === 'scene.moved'));
    assert.ok(r.record.events.some((e) => e.t === 'time.advanced'), 'the rest of the report stands');
});
