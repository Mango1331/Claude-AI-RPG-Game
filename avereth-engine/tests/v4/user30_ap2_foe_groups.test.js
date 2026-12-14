// User30 .289 AP2 (A2; C30-08; GPT-Gegenreview: own person group path, not the creature group bug): human foe groups.
// testrun_10b/user-20261213-083903-288 (main): M256 PULSE stopped him on the road; six armed toll-men were told, only the
// leader became a person (the group line collective_person, the others scene colour); M258 five single person lines with
// threat true were refused as ambient; M259 the fight was against the leader alone. User decision: each member of a
// narrated, present, relevant human foe group is a combat-capable individual (no abstract combat unit); a threat is no
// fight begun; crowds and background stay narrative; nobody is made twice.
// The turns are rebuilt on the User30 campaign at M117 (same way, PULSE forced open): tests/v4/fixtures/user30_288.json.gz.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { Chat4 } from './harness.js';
import { say } from './patch8_lib.js';
import { foldChat, rec } from '../../src/host.js';
import { validateState } from '../../src/validate.js';
import { playerTurn } from '../../src/engine.js';
import { sceneHandle } from '../../src/v4/scene_handles.js';
import { EXTRACTOR_VERSION } from '../../src/v4/extract.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user30_288.json.gz', import.meta.url)))).chat;
const HALL = 'loc.alderwatch.guild_hall';
const L = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');
const LEADER = { type: 'person', ref: 'leader', role: 'bandit leader', desc: ['scarred man with a cudgel'], here: true, threat: true, relevant: true, armed: 'cudgel' };
const PROSE = 'Half an hour down the lane six armed toll-men in faded sashes step out from behind a cart laid across the road. Their leader, a scarred man, taps a cudgel against his palm: "Road toll, traveller."';

async function withForce(force, fn) {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = force;
    try { return await fn(); } finally { content.rules.pulse.force = was; }
}
/** M117 again with PULSE's danger window open: stopped on the road out of the orchards, the reply's lines */
async function stopped(lines, prose = PROSE) {
    const g = new Chat4(content, { planner: true });
    g.chat = chat.slice(0, 117).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    await withForce({ open: true, kind: 'danger', when: 'Guild' }, () => say(g, "I head for Adventurers' Guild hall, Alderwatch.", { type: 'go', to: HALL, relation: 'reach', quote: "I head for Adventurers' Guild hall, Alderwatch" }));
    const r = await g.reply(prose, lines);
    return { g, r, s: g.state() };
}
const foes = (s) => s.scene.present.filter((id) => id !== 'pc' && (s.scene.threats || []).includes(id));
const rules = (r) => (r.record.rejected || []).map((x) => x.rule);
/** his attack on one of them, on a copy: who is in the fight it opens */
const fightWith = (s, target) => {
    const copy = structuredClone(s);
    const r = playerTurn(copy, content, 'I try Arcane Wave on him.', { c: true, intent: { kind: 'attack', target, skill: 'mage.arcane_wave' } });
    return Object.keys(r.events.find((e) => e.t === 'encounter.started')?.d.encounter.combatants || {}).filter((id) => id !== 'pc').sort();
};

test('C30-08 (M256): "six armed toll-men" and their leader are six persons of the scene – individual ids and handles, each a threat; no fight begun; one attacked, all six fight', async () => {
    const { g, r, s } = await stopped(L(LEADER, { type: 'person', ref: 'tollmen', role: 'toll-men', desc: ['six armed toll-men in faded sashes'], here: true, threat: true }));
    assert.deepEqual(rules(r), [], 'until .289: the group line refused (scene colour), only the leader kept');
    const six = foes(s);
    assert.equal(six.length, 6, 'the leader counts among the six');
    assert.equal(new Set(six).size, 6);
    assert.deepEqual(six.filter((id) => id !== 'npc.leader').map((id) => sceneHandle(s, content, id)), ['Toll-Man A', 'Toll-Man B', 'Toll-Man C', 'Toll-Man D', 'Toll-Man E']);
    assert.ok(six.every((id) => s.entities[id].kind === 'npc' && s.entities[id].status === 'alive'));
    assert.ok(!s.encounter && !(s.pending_combat || []).length, 'a threat is no fight begun: what he does is his decision');
    assert.deepEqual(fightWith(s, six.find((id) => id !== 'npc.leader')), [...six].sort(), 'until .289: the fight was the leader\'s alone');
    const folded = foldChat(JSON.parse(JSON.stringify(g.chat))).state;
    assert.deepEqual(folded, s, 'save/reload: the same state');
    assert.deepEqual(validateState(folded, content), []);
});

test('C30-08: the contract\'s count on one line, and five single lines with threat true (M258), give the same six', async () => {
    const counted = await stopped(L(LEADER, { type: 'person', ref: 'tollmen', role: 'toll-man', desc: ['armed toll-man in a faded sash'], count: 6, here: true, threat: true }));
    assert.equal(foes(counted.s).length, 6);
    const single = await stopped(L(LEADER, ...[1, 2, 3, 4, 5].map((i) => ({ type: 'person', ref: `tollman_${i}`, role: 'toll-man', desc: ['armed toll-man'], here: true, threat: true }))));
    assert.deepEqual(rules(single.r), [], 'until .289: five times "ambient"');
    const six = foes(single.s);
    assert.equal(six.length, 6);
    assert.deepEqual(fightWith(single.s, six[1]), [...six].sort(), 'those who stand against him in one reply fight together');
    // the extractor contract: person count and more (delta-2.2-exp-u30)
    const person = content.deltaVocab.deltas.find((x) => x.type === 'person');
    assert.ok(person.fields.count && person.fields.more);
    assert.match(person.summary, /count, how many in all/);
    assert.equal(EXTRACTOR_VERSION, 'extract-6.2-exp-u30');
});

test('A2: nobody twice – the group named again later is those here; an unnamed one of them on a line of its own is no seventh (group_unclear); those who come to join them (more) are new and of their group', async () => {
    const base = async () => {
        const x = await stopped(L(LEADER, { type: 'person', ref: 'tollmen', role: 'toll-men', desc: ['six armed toll-men in faded sashes'], here: true, threat: true }));
        await say(x.g, 'I tell them I will not pay.', { type: 'intent.set', goal: 'refuse the toll', quote: 'I tell them I will not pay' });
        return x.g;
    };
    let g = await base();
    await g.reply('The six toll-men close in.', L({ type: 'person', ref: 'the toll-men', role: 'toll-men', desc: ['the six toll-men'], count: 6, here: true, threat: true }));
    assert.equal(foes(g.state()).length, 6);
    g = await base();
    const one = await g.reply('The one with the crossbow levels it.', L({ type: 'person', ref: 'crossbowman', role: 'toll-man', desc: ['the toll-man with a crossbow'], here: true, threat: true }));
    assert.equal(foes(g.state()).length, 6);
    assert.deepEqual(rules(one), ['group_unclear']);
    assert.ok(one.record.corrections.some((c) => /Toll-Man A, Toll-Man B/.test(c)));
    g = await base();
    await g.reply('Three more riders come up the lane to join them.', L({ type: 'person', ref: 'riders', role: 'riders', desc: ['three more riders'], count: 3, more: true, here: true, threat: true }));
    const s = g.state();
    assert.equal(foes(s).length, 9);
    assert.equal(new Set(foes(s).map((id) => s.entities[id].group)).size, 1, 'the riders join their group');
});

test('A2 bounds: a crowd and background people stay scene colour; a group without a number is not guessed; a single unnamed person who is no threat is still ambient', async () => {
    const { r, s } = await stopped(L(
        { type: 'person', ref: 'onlookers', role: 'onlookers', desc: ['a crowd of onlookers at the cart'], here: true },
        { type: 'person', ref: 'pair', role: 'farmers', desc: ['two farmers watching'], here: true, threat: false },
        { type: 'person', ref: 'bandits', role: 'bandits', desc: ['bandits in the trees'], here: true, threat: true },
        { type: 'person', ref: 'pedlar', role: 'pedlar', desc: ['a pedlar resting'], here: true }), 'A crowd stands by the cart; two farmers watch; somewhere in the trees there are bandits; a pedlar rests.');
    assert.deepEqual(rules(r).sort(), ['ambient', 'ambient', 'collective_person', 'collective_person'], 'all scene colour (an unknown plural word is one colour person, a known one a group)');
    assert.deepEqual(foes(s), []);
    assert.ok(!r.record.events.some((e) => e.t === 'entity.created' && e.d.entity.kind === 'npc'), 'nobody made');
});
