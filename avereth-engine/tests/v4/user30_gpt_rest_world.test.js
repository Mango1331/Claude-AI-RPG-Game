// User30 .289 GPT-Codereview, Restbefunde GPT-U30-02 and GPT-U30-03 (src/v4/world.js).
// GPT-U30-02: the engine's group find of a hunt (AP4/B2, M143: three goblins at the mill ford) told by the reply in a line
// per goblin – each line bound the first of them, so two goblins were never placed and a line by the id of the third
// moved the first. GPT-U30-03: two separate threatening groups of people in one reply (AP2, foeGroup) must not count each
// other's members or be merged into one group; the User30 bandit case and real reinforcements stay as they are.
// Campaign: tests/v4/fixtures/user30_288.json.gz (as user30_ap4_hunt_groups.test.js and user30_ap2_foe_groups.test.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { Chat4 } from './harness.js';
import { say } from './patch8_lib.js';
import { rec, foldChat } from '../../src/host.js';
import { validateState } from '../../src/validate.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user30_288.json.gz', import.meta.url)))).chat;
const L = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');

function at(n) {
    const g = new Chat4(content, { planner: true });
    g.chat = chat.slice(0, n).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    return g;
}
async function player(g, n, text = chat[n].mes) {
    const plan = rec(chat[n]).events.find((e) => e.t === 'cmd.interpreted')?.d.commands || [];
    return say(g, text, ...plan.map(({ seq, ...c }) => ({ ...c, quote: c.quote && text.includes(c.quote) ? c.quote : text.replace(/^\*|\*$/g, '') })));
}
const userRecord = (g) => rec(g.chat.findLast((m) => m.is_user));
const created = (r) => r.events.filter((e) => e.t === 'entity.created').map((e) => e.d.entity.id);
const rules = (r) => (r.record.rejected || r.record.extraction?.rejected || []).map((x) => x.rule);
async function withGroups(groups, fn) {
    const was = content.monsters.hunt_groups;
    content.monsters.hunt_groups = { ...(was || {}), ...groups };
    try { return await fn(); } finally { content.monsters.hunt_groups = was; }
}
function reloads(g) {
    const s = g.state();
    assert.deepEqual(validateState(s, content), []);
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, s, 'reload gives the same state');
}
/** M143 again with the goblins living as a band of three: the search comes upon all three (AP4 B2) */
async function trio() {
    const g = at(143);
    await withGroups({ goblin: [3, 3] }, () => player(g, 143));
    const ids = userRecord(g).events.find((e) => e.t === 'check.recorded' && e.d.quarry).d.result.ids;
    assert.equal(ids.length, 3);
    return { g, ids };
}
const goblin = (ref, desc) => ({ type: 'creature', ref, species: 'goblin', anchor: 'goblin', desc: [desc], count: 1, here: true, threat: true });
const PROSE = 'A goblin lookout squats on the weir stones; below, a fat one stirs a pot at the fire while a third sleeps under a sack.';

test('GPT-U30-02: a line per goblin of the group found is that goblin – each its own position and awareness, a line by its id is that one; nobody new', async () => {
    const { g, ids } = await trio();
    const before = Object.keys(g.state().entities).length;
    const r = await g.reply(PROSE, L(
        goblin('goblin_lookout', 'a lookout on the weir stones'),
        goblin('goblin_cook', 'a fat one stirring the pot'),
        goblin(ids[2], 'a sleeper under a sack'),
        { type: 'position', who: 'goblin_lookout', band: 'LONG' },
        { type: 'position', who: 'goblin_cook', band: 'SHORT' },
        { type: 'aware', who: 'goblin_lookout', level: 'aware' },
        { type: 'aware', who: 'goblin_cook', level: 'unaware' },
        { type: 'aware', who: ids[2], level: 'unaware' }));
    const s = g.state();
    assert.deepEqual(created(r.record), [], 'no goblin beside the three');
    assert.equal(Object.keys(s.entities).length, before);
    assert.deepEqual(rules(r), [], 'until the fix: the sleeper\'s awareness went to the first goblin (world_rule: already aware)');
    assert.deepEqual(ids.map((id) => s.scene.positions[id].band), ['LONG', 'SHORT', 'MEDIUM'], 'until the fix: SHORT, MEDIUM, MEDIUM (both lines moved the first)');
    assert.deepEqual(ids.map((id) => s.scene.awareness[id] ?? null), ['aware', 'unaware', 'unaware'], 'until the fix: aware, none, none');
    assert.ok(ids.every((id) => s.scene.present.includes(id)));
    reloads(g);
});

test('GPT-U30-02: a line by an id goes first wherever it stands – a line before it never takes that goblin; a line of two takes those not yet named', async () => {
    const { g, ids } = await trio();
    const r = await g.reply('A goblin lookout squats on the weir stones; two more crouch at the fire, the big one among them.', L(
        goblin('goblin_lookout', 'a lookout on the weir stones'),
        { type: 'position', who: 'goblin_lookout', band: 'LONG' },
        { type: 'creature', ref: 'the_two_at_the_fire', species: 'goblins', anchor: 'goblin', desc: ['two at the fire'], count: 2, here: true, threat: true },
        { type: 'aware', who: 'the_two_at_the_fire', level: 'aware' },
        goblin(ids[0], 'the big one at the fire'),
        { type: 'position', who: ids[0], band: 'SHORT' }));
    const s = g.state();
    assert.deepEqual(created(r.record), []);
    assert.deepEqual(rules(r), []);
    assert.deepEqual(ids.map((id) => s.scene.positions[id].band), ['SHORT', 'LONG', 'MEDIUM'], 'the big one by its id; the lookout is the next one, never the big one');
    assert.deepEqual(ids.map((id) => s.scene.awareness[id] ?? null), ['aware', null, 'aware'], 'the two at the fire: the one not yet named and the big one, never the lookout');
    reloads(g);
});

test('GPT-U30-02 counter-probes: one line for all three names all three (M143 as before); a fourth single line names nobody and makes nobody; one more than were found stays the question', async () => {
    let { g, ids } = await trio();
    let r = await g.reply('Three goblins crouch at a low fire by the mill race.', L(
        { type: 'creature', ref: 'cre.goblin_camp', species: 'goblins', anchor: 'goblin', desc: ['three at a low fire'], count: 3, here: true, threat: true },
        { type: 'position', who: 'cre.goblin_camp', band: 'SHORT' }));
    assert.deepEqual(rules(r), []);
    assert.deepEqual(created(r.record), []);
    assert.deepEqual(ids.map((id) => g.state().scene.positions[id].band), ['SHORT', 'SHORT', 'SHORT'], 'the group line means all of them');
    ({ g, ids } = await trio());
    r = await g.reply(PROSE + ' A fourth shape moves behind the weir.', L(
        goblin('goblin_lookout', 'a lookout on the weir stones'),
        goblin('goblin_cook', 'a fat one stirring the pot'),
        goblin('goblin_sleeper', 'a sleeper under a sack'),
        goblin('goblin_shape', 'a shape behind the weir'),
        { type: 'position', who: 'goblin_shape', band: 'LONG' }));
    assert.deepEqual(created(r.record), [], 'no fourth goblin');
    assert.ok(rules(r).includes('group_unclear'), 'the fourth line names none of them');
    assert.deepEqual(ids.map((id) => g.state().scene.positions[id].band), ['MEDIUM', 'MEDIUM', 'MEDIUM'], 'nobody moved by the fourth line');
    reloads(g);
});

// ------------------------------------------------------------------------------------------------ GPT-U30-03
import { playerTurn } from '../../src/engine.js';
import { truth } from '../../src/knowledge.js';

const HALL = 'loc.alderwatch.guild_hall';
const LEADER = { type: 'person', ref: 'leader', role: 'bandit leader', desc: ['scarred man with a cudgel'], here: true, threat: true, relevant: true, armed: 'cudgel' };
const TOLLMEN = (count = 3, more = {}) => ({ type: 'person', ref: 'tollmen', role: 'toll-men', desc: ['armed toll-men in faded sashes'], count, here: true, threat: true, ...more });
const POACHERS = (count = 4, more = {}) => ({ type: 'person', ref: 'poachers', role: 'poachers', desc: ['poachers with crossbows across the ditch'], count, here: true, threat: true, ...more });
const TWO = 'Three armed toll-men in faded sashes bar the lane at a cart. Across the ditch, four poachers with crossbows watch him from the hedge – no friends of the toll-men.';
async function withForce(force, fn) {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = force;
    try { return await fn(); } finally { content.rules.pulse.force = was; }
}
/** M117 again with PULSE's danger window open: stopped on the road out of the orchards, the reply's lines (as user30_ap2_foe_groups) */
async function stopped(lines, prose = TWO) {
    const g = at(117);
    await withForce({ open: true, kind: 'danger', when: 'Guild' }, () => say(g, "I head for Adventurers' Guild hall, Alderwatch.", { type: 'go', to: HALL, relation: 'reach', quote: "I head for Adventurers' Guild hall, Alderwatch" }));
    const r = await g.reply(prose, lines);
    return { g, r, s: g.state() };
}
const foes = (s) => s.scene.present.filter((id) => id !== 'pc' && (s.scene.threats || []).includes(id));
const work = (s, id) => truth(s, id, 'occupation')[0]?.o || s.entities[id].descriptors?.[0] || '';
const byWork = (s, word) => foes(s).filter((id) => new RegExp(word).test(work(s, id)));
const fightWith = (s, target) => {
    const copy = structuredClone(s);
    const r = playerTurn(copy, content, 'I try Arcane Wave on him.', { c: true, intent: { kind: 'attack', target, skill: 'mage.arcane_wave' } });
    return Object.keys(r.events.find((e) => e.t === 'encounter.started')?.d.encounter.combatants || {}).filter((id) => id !== 'pc').sort();
};

test('GPT-U30-03: two separate threatening groups of one reply – three toll-men and four poachers – are seven persons in two groups; neither counts the other\'s, a fight with one is not a fight with the other', async () => {
    const { g, r, s } = await stopped(L(TOLLMEN(), POACHERS()));
    assert.deepEqual(rules(r), []);
    assert.equal(foes(s).length, 7, 'until the fix: 4 – the poachers line counted the three toll-men among its four');
    const toll = byWork(s, 'toll'), poach = byWork(s, 'poacher');
    assert.equal(toll.length, 3);
    assert.equal(poach.length, 4);
    assert.equal(new Set(toll.map((id) => s.entities[id].group)).size, 1);
    assert.equal(new Set(poach.map((id) => s.entities[id].group)).size, 1);
    assert.notEqual(s.entities[toll[0]].group, s.entities[poach[0]].group, 'until the fix: one group of all of them');
    assert.deepEqual(fightWith(s, toll[1]), [...toll].sort());
    assert.deepEqual(fightWith(s, poach[1]), [...poach].sort());
    reloads(g);
});

test('GPT-U30-03: with their leader (C30-08) – the leader counts among the toll-men, not among the poachers; a poacher on a line of his own is one of the four poachers, never a toll-man and never an eighth', async () => {
    const { g, r, s } = await stopped(L(LEADER, TOLLMEN(), POACHERS(),
        { type: 'person', ref: 'crossbow_poacher', role: 'poacher', desc: ['the poacher with the loaded crossbow'], here: true, threat: true, armed: 'loaded crossbow' }),
        'Their leader, a scarred man with a cudgel, and two armed toll-men bar the lane. Across the ditch, four poachers watch from the hedge; one levels a loaded crossbow.');
    assert.deepEqual(rules(r), []);
    assert.equal(foes(s).length, 7, 'leader + two toll-men, four poachers');
    const poach = byWork(s, 'poacher');
    assert.equal(poach.length, 4);
    const armed = foes(s).filter((id) => truth(s, id, 'armed').some((f) => /crossbow/.test(f.o)));
    assert.equal(armed.length, 1);
    assert.ok(poach.includes(armed[0]), 'until the fix: the crossbow went to a toll-man (the first group\'s member)');
    const leaderGroup = s.entities['npc.leader'].group;
    assert.ok(leaderGroup && byWork(s, 'toll').every((id) => s.entities[id].group === leaderGroup));
    assert.ok(poach.every((id) => s.entities[id].group !== leaderGroup));
    reloads(g);
});

test('GPT-U30-03 counter-probes: one group named twice in one reply is one group; real reinforcements (more) join the group already here; one more of two groups not told which is the question it was', async () => {
    let { s } = await stopped(L(TOLLMEN(), { type: 'person', ref: 'the toll-men', role: 'toll-men', desc: ['the three toll-men'], count: 3, here: true, threat: true }), 'Three armed toll-men bar the lane. The toll-men close in.');
    assert.equal(foes(s).length, 3, 'named again: the same three');
    // reinforcements of the toll-men when two groups face him: they join the toll-men (their kind), not the poachers
    let x = await stopped(L(TOLLMEN(), POACHERS()));
    await say(x.g, 'I tell them I will not pay.', { type: 'intent.set', goal: 'refuse the toll', quote: 'I tell them I will not pay' });
    await x.g.reply('Two more toll-men run up from the cart.', L(TOLLMEN(2, { ref: 'more_tollmen', desc: ['two more toll-men'], more: true })));
    s = x.g.state();
    assert.equal(foes(s).length, 9);
    const toll = byWork(s, 'toll');
    assert.equal(toll.length, 5);
    assert.equal(new Set(toll.map((id) => s.entities[id].group)).size, 1, 'the two join the toll-men');
    assert.ok(byWork(s, 'poacher').every((id) => s.entities[id].group !== s.entities[toll[0]].group));
    // one more of an unnamed kind while two groups face him: none of them is guessed, nobody is made
    x = await stopped(L(TOLLMEN(), POACHERS()));
    await say(x.g, 'I tell them I will not pay.', { type: 'intent.set', goal: 'refuse the toll', quote: 'I tell them I will not pay' });
    const one = await x.g.reply('One of them spits.', L({ type: 'person', ref: 'spitter', role: 'toll-man', desc: ['the toll-man who spits'], here: true, threat: true }));
    assert.equal(foes(x.g.state()).length, 7);
    assert.deepEqual(rules(one), ['group_unclear']);
    reloads(x.g);
});
