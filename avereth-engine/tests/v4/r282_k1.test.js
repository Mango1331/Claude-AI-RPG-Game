// .282 K1 – Event-/Fold-Integrität und Revisionssicherheit (Patchplan .282 §4 K1; GPT-281-E1-01, E1-02, E1-03, E3-01,
// E3-05/C.1, E7-04/05, Etappe 1 T6-Grenze guild.promoted). One test per cause; "until .281" marks a case red on 8d49ec3a.
//   (1) E1-01: a contract created again no longer replaces the contract it meets (terms, progress, clear credit stay).
//   (2) E3-01: only the first valid clear of the instance that stands credits a contract; a clear of a renewed instance,
//       or a repeated clear, credits none (a credit once earned stays).
//   (3) E1-03: the fold holds encounter.ended, quest.status.from, level.up (its threshold) and guild.promoted (its rank
//       and contracts) to the state before them; whole histories fold as before.
//   (4) E7-04/05: a grant from a manual he no longer holds, a binding to such a manual, and Stat Points assigned in a
//       fight no longer fold; the host's revision of the record that gave him the manual blocks the later grant.
//   (5) E3-05/C.1: party work counts by the order of the log: an end before the contract went active (same turn and
//       minute too) adds nothing, a surrender after it counts.
//   (6) E1-02: the host's edit handler takes an edited old player record out of the fold (reachability probe; no new
//       detection needed on the product's paths).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, inject } from './patch8_lib.js';
import * as Host from '../../src/host.js';
import * as State from '../../src/state.js';
import * as Living from '../../src/v4/living.js';
import { onEditedV4 } from '../../src/v4/runtime.js';
import { itemTraits } from '../../src/v4/items.js';

const content = await loadProductContent();
const { foldChat, foldBlock, absoluteMismatch, rec } = Host;
const apply = (s, events) => { for (const e of events) State.applyEvent(s, e); return s; };

function baseState() {
    const s = State.emptyState();
    s.meta = { started: true, runtime: 'v4', ruleset: 2 };
    s.entities.pc = { id: 'pc', kind: 'pc', name: 'Alaric', status: 'alive', sheet: { level: 1, xp: 0, free_points: 0, stats: { INT: 5 }, gold: 0, skills: {}, equipment: {} } };
    return s;
}
const CONTRACT = (id, more = {}) => ({ id, title: 'Clear the upper galleries', kind: 'guild_contract', status: 'listed', taker: null, rank: 'Novice', payout_gold: 60, objectives: [], proof: [], history: [], details: [], notes: [], schedule: { starts_at: null, deadline: null }, clear: { dungeon: 'D', floor: 1 }, ...more });
const dungeon = (cycle) => ({ id: 'D', name: 'D', cycle, cycle_start: 0, clears: [], inside: {}, floors: { 1: {} }, run: { floors: { 1: { cycle, instance: Living.instanceId(1, cycle), slots: [], parts: 0, cleared: null } }, resources: {} } });
const CLEARED = (cycle, more = {}) => ({ t: 'dungeon.cleared', d: { id: 'D', cycle, instance: Living.instanceId(1, cycle), floor: 1, credit: 'pc', pc: 1, others: 0, total: 1, turn: 5, minute: 50, ...more } });

test('(1) E1-01: a contract created again after it was taken keeps its terms, progress and clear credit', () => {
    const s = baseState();
    s.dungeons = { D: dungeon(1) };
    const q = CONTRACT('quest.k1');
    apply(s, [{ t: 'quest.created', d: { quest: q } }, { t: 'quest.status', d: { id: q.id, from: 'listed', to: 'active', taker: 'pc' } }, CLEARED(1)]);
    assert.ok(s.quests[q.id].clear_credit, 'the clear earned its credit');
    apply(s, [{ t: 'quest.created', d: { quest: { ...q, title: 'Other terms', payout_gold: 999 } } }]);
    assert.equal(s.quests[q.id].title, 'Clear the upper galleries', 'until .281: the repetition replaced the active contract');
    assert.equal(s.quests[q.id].status, 'active');
    assert.equal(s.quests[q.id].payout_gold, 60);
    assert.ok(s.quests[q.id].clear_credit, 'until .281: the earned clear credit was gone');
    assert.match(s.quests[q.id].audit.at(-1), /kept the active contract/);
});

test('(2) E3-01: a clear of a renewed instance, or the same clear again, credits no contract; the first valid clear does', () => {
    const s = baseState();
    s.dungeons = { D: dungeon(2) };
    const a = CONTRACT('quest.a'), b = CONTRACT('quest.b');
    apply(s, [{ t: 'quest.created', d: { quest: a } }, { t: 'quest.status', d: { id: a.id, from: 'listed', to: 'active', taker: 'pc' } }]);
    // the clear of instance 1 (renewed since: cycle 2 stands) – an event of the old instance in a revised history
    apply(s, [CLEARED(1)]);
    assert.equal(s.quests[a.id].clear_credit, undefined, 'until .281: a clear of the renewed instance credited the contract');
    assert.equal(s.dungeons.D.run.floors[1].cleared, null);
    // the first valid clear of the instance that stands
    apply(s, [CLEARED(2)]);
    assert.equal(s.quests[a.id].clear_credit?.instance, Living.instanceId(1, 2));
    // a contract taken afterwards; the same clear again (a repetition in the record) earns it nothing
    apply(s, [{ t: 'quest.created', d: { quest: b } }, { t: 'quest.status', d: { id: b.id, from: 'listed', to: 'active', taker: 'pc' } }, CLEARED(2, { turn: 9 })]);
    assert.equal(s.quests[b.id].clear_credit, undefined, 'until .281: a repeated clear credited a contract taken after the clear');
    assert.equal(s.dungeons.D.run.floors[1].cleared.turn, 5, 'the first clear stays the one of record');
    assert.equal(s.quests[a.id].clear_credit.turn, 5, 'a credit once earned stays');
});

test('(3) E1-03: the fold holds the remaining prior states; whole histories fold as before', () => {
    const s = baseState();
    // encounter.ended belongs to the fight that runs
    assert.match(absoluteMismatch(s, { t: 'encounter.ended', d: { id: 'enc.7', summary: '' } }) || '', /fight enc\.7 is not running/, 'until .281: an end without its fight folded');
    s.encounter = { id: 'enc.7', combatants: {} };
    assert.equal(absoluteMismatch(s, { t: 'encounter.ended', d: { id: 'enc.7', summary: '' } }), null);
    s.encounter = null;
    // quest.status from: an earlier step is missing (the acceptance was deleted); the same status again stays harmless
    const q = CONTRACT('quest.k3');
    apply(s, [{ t: 'quest.created', d: { quest: q } }]);
    assert.match(absoluteMismatch(s, { t: 'quest.status', d: { id: q.id, from: 'active', to: 'completed' } }) || '', /quest\.k3 is listed, not active/, 'until .281: folded');
    assert.equal(absoluteMismatch(s, { t: 'quest.status', d: { id: q.id, from: 'listed', to: 'active' } }), null);
    assert.equal(absoluteMismatch(s, { t: 'quest.status', d: { id: q.id, from: 'offered', to: 'listed' } }), null, 'a repetition of the status it has changes nothing');
    // level.up with its threshold (since .282): the XP before it must reach it
    s.entities.pc.sheet.xp = 5;
    assert.match(absoluteMismatch(s, { t: 'level.up', d: { id: 'pc', level: 2, xp_after: 0, need: 10, free_points: 5, favored: [] } }) || '', /needs 10 XP, he has 5/, 'until .281: folded');
    s.entities.pc.sheet.xp = 12;
    assert.equal(absoluteMismatch(s, { t: 'level.up', d: { id: 'pc', level: 2, xp_after: 2, need: 10, free_points: 5, favored: [] } }), null);
    assert.equal(absoluteMismatch(s, { t: 'level.up', d: { id: 'pc', level: 40, xp_after: 0, free_points: 120, favored: [] } }), null, 'an older form (no threshold) is read as before');
    // guild.promoted from the rank he holds, on the contracts that earned it
    assert.match(absoluteMismatch(s, { t: 'guild.promoted', d: { rank: 'Iron', from: 'Novice', need: 5 } }) || '', /without a Guild membership/, 'until .281: folded');
    s.guild.membership = { rank: 'Novice' };
    assert.match(absoluteMismatch(s, { t: 'guild.promoted', d: { rank: 'Iron', from: 'Novice', need: 5 } }) || '', /0\/5 Novice contracts/, 'until .281: folded');
    for (let i = 0; i < 5; i++) s.quests[`quest.done${i}`] = { ...CONTRACT(`quest.done${i}`), status: 'completed', result: 'full' };
    assert.equal(absoluteMismatch(s, { t: 'guild.promoted', d: { rank: 'Iron', from: 'Novice', need: 5 } }), null);
    assert.match(absoluteMismatch(s, { t: 'guild.promoted', d: { rank: 'Steel', from: 'Iron' } }) || '', /he is Novice/);
});

// ------------------------------------------------------------------------------------------------ (4) learning, Stat Points
const GUARD = { source: 'manual', fn: 'guard', tags: ['Defense'], aspects: null };
function manual(g, id, name) {
    inject(g, [{ t: 'object.created', d: { object: { id, name, kind: 'document', stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind: 'document', teaches: GUARD }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } }]);
}
const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });

test('(4) E7-04/05: a grant from a manual he no longer holds and Stat Points in a fight do not fold; the revision of the manual blocks the later grant', async () => {
    const s = baseState();
    s.growth = { goals: { 'learn.1': { id: 'learn.1', status: 'ready', source: { kind: 'material', object: 'obj.primer', name: 'Primer of Guard' } } }, done: [], training: {} };
    const learned = { t: 'skill.learned', d: { id: 'pc', skill: 'dyn.guard', prof: 1, goal: 'learn.1' } };
    assert.match(absoluteMismatch(s, learned) || '', /which he does not hold/, 'until .281: a grant without its manual folded');
    assert.match(absoluteMismatch(s, { t: 'growth.bound', d: { goal: 'learn.1', source: { kind: 'material', object: 'obj.copy', name: 'Copy' } } }) || '', /which he does not hold/, 'until .281: folded');
    s.objects['obj.primer'] = { id: 'obj.primer', name: 'Primer of Guard', holder: { entity: 'pc' }, qty: 1 };
    assert.equal(absoluteMismatch(s, learned), null);
    // Stat Points: never in a running or beginning fight (#assign refuses it; the fold now too)
    s.entities.pc.sheet.free_points = 3;
    const assign = { t: 'stat.assigned', d: { id: 'pc', stat: 'INT', amount: 3 } };
    assert.equal(absoluteMismatch(s, assign), null);
    s.pending_combat = [{ by: 'npc.wolf' }];
    assert.match(absoluteMismatch(s, assign) || '', /during a fight/, 'until .281: 3 points assigned in a beginning fight folded');
    s.pending_combat = [];
    s.encounter = { id: 'enc.1' };
    assert.match(absoluteMismatch(s, assign) || '', /during a fight/, 'until .281: folded');
    assert.equal(absoluteMismatch(s, { t: 'stat.assigned', d: { id: 'npc.x', stat: 'STR', amount: 1 } }), null, 'a companion\'s level-up points are no #assign');

    // host: the manual came with one message; a later study grants the technique; that message's record is revised away
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await say(g, '*I look through my pack*');
    await g.reply('He finds a thin primer.', { expected: {}, deltas: [] });
    const gave = g.chat.length - 1;
    manual(g, 'obj.k1_primer', 'Primer of Guard');
    await say(g, '*i study the primer for two hours*', ACT('study', { quote: 'i study the primer for two hours', minutes: 120, learn: 'guard', material: 'obj.k1_primer' }));
    await g.reply('He studies.', { expected: {}, deltas: [] });
    assert.ok(g.state().growth.goals['learn.1'], 'the goal is open, bound to the primer');
    inject(g, [{ t: 'growth.progress', d: { goal: 'learn.1', lp: 60, total: 100, need: 100 } }]);
    // his next turn books the grant of the ready goal
    await say(g, '*I look around*');
    await g.reply('He looks around.', { expected: {}, deltas: [] });
    const grant = g.chat.findIndex((m) => (rec(m)?.events || []).some((e) => e.t === 'skill.learned' && e.d.goal));
    assert.ok(grant > gave, 'the grant is booked with its goal');
    assert.equal(foldBlock(foldChat(g.chat)), null, 'the whole history folds');
    // the record that gave him the manual no longer gives it (a revision of that reply)
    const r = rec(g.chat[gave]);
    r.events = r.events.filter((e) => !(e.t === 'object.created' && e.d.object.id === 'obj.k1_primer'));
    const block = foldBlock(foldChat(g.chat));
    assert.ok(block, 'until .281: the technique stayed learned without the manual it came from');
    assert.ok(block.index <= grant);
});

test('(5) E3-05/C.1: party work by the order of the log: an end before he took the contract (same turn and minute) adds nothing; a surrender after it counts', () => {
    const s = baseState();
    const q = CONTRACT('quest.k5');
    s.entities['npc.a'] = { id: 'npc.a', kind: 'creature', status: 'alive' };
    s.entities['npc.b'] = { id: 'npc.b', kind: 'creature', status: 'alive' };
    s.entities['npc.c'] = { id: 'npc.c', kind: 'creature', status: 'alive' };
    // the same turn and minute: a dies, then he takes the contract, then b surrenders
    apply(s, [{ t: 'quest.created', d: { quest: q } }, { t: 'entity.status', d: { id: 'npc.a', status: 'dead' } },
        { t: 'quest.status', d: { id: q.id, from: 'listed', to: 'active', taker: 'pc' } }, { t: 'entity.updated', d: { id: 'npc.b', set: { surrendered_to: 'pc' } } }]);
    s.facts['f.a'] = { id: 'f.a', s: 'npc.a', p: 'status', o: 'dead', since: { turn: s.turn, minute: s.clock.minute } };
    const since = Living.sinceTaken(s);
    assert.equal(since(s.quests[q.id], 'npc.a'), false, 'until .281: a death at the same turn and minute before the acceptance counted');
    assert.equal(since(s.quests[q.id], 'npc.b'), true, 'a surrender after the acceptance counts');
    assert.equal(since(s.quests[q.id], 'npc.c'), false, 'until .281: an individual without any end mark counted');
});

test('(6) E1-02 probe: an edited old player message goes out of the fold through the host\'s edit handler', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    await say(g, '*I wait by the road*');
    await g.reply('Time passes.', { expected: {}, deltas: [] });
    const i = g.chat.length - 2;
    const turns = g.state().turn;
    g.chat[i].mes = '*I sing by the road*';
    onEditedV4(g.chat, i, content, {});
    assert.equal(g.chat[i].avereth_unplayed, true, 'the edited player message is unplayed');
    assert.ok(g.state().turn < turns, 'its record no longer folds');
    assert.equal(foldBlock(foldChat(g.chat)), null);
});
