// .281 Gegenreview 2, Gruppe 2 – Anker und Vertragsobjekt (Befunde 2/18, 4, 5, 7; Fachplan D §3.3, §6.2, §6.3, §8.4 N12,
// §9, §15; GPT-D-02; Fachplan G §2, §12; ENT-174, ENT-351). Played through the product's host path where it matters
// (tests/v4/patch8_lib.js: scripted planner, extractor and Board generator answers), no provider, no network.
//  1. (Nr. 2/18) A thing to recover that is gear and that he wears (equip: held as consumed 'equipped') is his: worn is
//     having it, never "gone for good"; the contract stays active and READY, the turn-in takes it off by the one return
//     path and the Guild takes it; the Prüfer refuses an impossibility whose cause is his wearing it.
//  2. (Nr. 4) The binding check knows where the thing is: in his hands, with a person here, or lying in its search area
//     where he is; a report of it at a place elsewhere or with someone away binds nothing (an ordinary thing of the
//     story, a correction); the Prüfer refuses a binding away from the area.
//  3. (Nr. 5) A new notice of the same thing refers to its anchor; once the Guild took the thing at a turn-in, or the
//     thing is gone for good, the notice is no valid offer: its slot takes the fallback hunt (no contract that cannot be
//     met); a thing sold or lying somewhere still can be recovered (GPT-D-02).
//  4. (Nr. 7) A listing he takes at the desk without a reading that showed it (the reply that was to read the board never
//     reached the hall) is the one the clerk hands him in writing: read with the acceptance, in event order before it is
//     his, its places known by that notice (ENT-351: no knowledge before, no loss of the board or of what he takes); on
//     arriving at the hall (a conditional acceptance) the same, after the arrival.
// Red on fdb3ae4c (with Gruppe 1 in the tree): 1 (quest.impossible/failed after he put it on), 2 (bound at the smithy),
// 3 (a second contract on the thing the Guild took), 4 (the place stays unknown although the contract is his).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, hero, inject, outcomeOf, GO } from './patch8_lib.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { today } from '../../src/v4/domain.js';
import * as Guild from '../../src/v4/guild.js';
import * as Validate from '../../src/validate.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';

const content = await loadProductContent();
const E = await engineAt();
const T = await import('../../src/v4/contract_terms.js');
const A = await import('../../src/v4/anchors.js');
const OB = await import('../../src/v4/objectives.js');
const HALL = 'loc.alderwatch.guild_hall';
const QUIET = { open: false };
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_cp: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_cp: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const recover = (title, thing, where) => ({ family: 'recover', title, client: 'The Miller of Alderwatch', rank: 'Novice', level: 3, qtype: 'standard', payout_cp: 90,
    task: `Recover ${thing} from ${where}.`, desired_end_state: `${thing} is back with its owner.`,
    anchors: [{ key: 'a1', kind: 'site', name: where, parent: null, desc: null, scope: null }, { key: 'a2', kind: 'object', name: thing, desc: 'an heirloom of the family', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'RECOVER', anchor: 'a2' }], partial: null });
const SWORD = recover('The Miller\'s Sword', 'the miller\'s heirloom sword', 'the old mill ruin');
const SEAL = recover('The Lost Survey Seal', 'brass survey seal', 'the collapsed tally hut');
const STONE = { family: 'reach', title: 'The Boundary Stone', client: 'Alderwatch Survey Office', rank: 'Novice', level: 2, qtype: 'minor', payout_cp: 40,
    task: 'Go to the boundary stone.', desired_end_state: 'Someone of the Guild has been at the boundary stone.',
    anchors: [{ key: 'a1', kind: 'site', name: 'the boundary stone', parent: null, desc: null, scope: null }], objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }], partial: null };
const board = (variable) => ({ listings: [hunt(1), hunt(2), hunt(3), CLEAR], variable, fallback_hunt: hunt(4) });
const OBJ = { kind: 'item', effect: null, qty: 1, unit: null, for_quest: null, in: null, equipment: null, teaches: null };
const slipOf = (s, q) => s.objects[`obj.slip.${q.id.replace(/^quest\./, '')}`];
const marks = (s, q) => (slipOf(s, q)?.marks || []).map((m) => m.text);
const eventsOf = (g) => rec(g.chat.at(-1))?.events || [];
const correctionsOf = (r, g) => [...(r?.record?.corrections || []), ...(rec(g.chat.at(-1))?.corrections || [])];

/** A registered, strong Alaric whose Board generator answers g.boardAnswer (precondition ends at g.from). */
async function member(answer) {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    hero(g);
    g.from = g.chat.length - 1;
    g.boardAnswer = answer;
    const ask = g.llm;
    g.llm = async (req) => (req.purpose === 'board' ? JSON.stringify(g.boardAnswer) : ask(req));
    return g;
}
const readBoard = (g) => say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
const atHall = (g, prose = 'He reads the board.') => g.reply(prose, { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
const v2Of = (g, title) => Object.values(g.state().quests).find((q) => q.terms_v === 2 && (!title || q.title === title));
/** He reads the board, takes the recover contract and walks to its place; returns the contract, its place and the reserved id. */
async function takenAndThere(g, title) {
    await readBoard(g);
    await atHall(g);
    const q = v2Of(g, title);
    await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
    await g.reply('The clerk logs it.');
    const at = g.state().anchors[q.anchors.a1].place;
    await say(g, '*I go there*', GO(at, 'I go there'));
    await g.reply('He reaches it.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
    return { q: g.state().quests[q.id], at, ref: g.state().anchors[q.anchors.a2].reserved };
}
/** He finds the thing where he stands (the extractor's typed field) and picks it up. */
async function foundAndTaken(g, name, ref) {
    await say(g, '*I search the ruin*');
    await g.reply(`Under a fallen beam lies ${name}.`, { expected: {}, deltas: [{ seq: 1, type: 'object.new', name, ...OBJ, holder: 'here', anchor: ref }] });
    await say(g, '*I pick it up*', { type: 'take', object: ref, quote: 'I pick it up' });
    await g.reply('He picks it up.', { expected: { 1: { taken: true } }, deltas: [] });
    assert.deepEqual(g.state().objects[ref].holder, { entity: 'pc' });
}
/** The whole chat: log keys, the Prüfer from the end of the precondition, validateState at every player boundary, the fold. */
function whole(g, label) {
    assert.deepEqual(Validate.scanChat(g.chat, { eventsOf: messageEvents, recordOf: rec }), []);
    const s = E.state.emptyState();
    for (const [i, m] of g.chat.entries()) {
        if (m.is_user && i > g.from) assert.deepEqual(Validate.validateState(s, content), [], `${label}#${i} state`);
        const events = messageEvents(m);
        if (i <= g.from) for (const e of events) E.state.applyEvent(s, e);
        else Pruefer.checkRecord(E, s, events, `${label}#${i}`);
    }
    assert.deepEqual(Validate.validateState(g.state(), content), []);
    assert.deepEqual(foldChat(structuredClone(g.chat)).state, g.state(), 'save and reload: the fold of the chat is the state');
    assert.equal(JSON.stringify(s), JSON.stringify(g.state()), 'the linear pass is the state');
}

// ------------------------------------------------------------------------------------------------ 1. Nr. 2/18
test('Nr. 2/18 (§3.3, N12, GPT-D-02): the thing to recover he wears is his: the contract stays active and READY; the turn-in takes it off and the Guild takes it; the Prüfer refuses a worn thing as a cause of impossibility', async () => {
    await withForce(QUIET, async () => {
        const g = await member(board(SWORD));
        const { q, ref } = await takenAndThere(g, SWORD.title);
        const beforeFind = Guild.contractShortLine(g.state(), content, q);
        assert.match(beforeFind, /first discovery.*the old mill ruin/i);
        assert.ok(!beforeFind.includes(ref));
        await foundAndTaken(g, 'the miller\'s heirloom sword', ref);
        // he puts it on: the equip handler holds it as consumed 'equipped'
        await say(g, '*I strap the heirloom sword on*', { type: 'equip', object: ref, slot: null, quote: 'I strap the heirloom sword on' });
        assert.match(outcomeOf(g).actions[0], /^1\. EQUIPS — the miller's heirloom sword \(weapon/);
        await g.reply('He straps the sword on.');
        let s = g.state();
        assert.deepEqual(s.objects[ref].holder, { consumed: 'equipped' });
        assert.ok(!eventsOf(g).some((e) => e.t === 'quest.impossible' || (e.t === 'quest.status' && e.d.id === q.id)),
            `until Gruppe 2: ${eventsOf(g).filter((e) => e.t.startsWith('quest.')).map((e) => `${e.t} ${e.d.why || e.d.to || ''}`).join(' | ')}`);
        assert.equal(s.quests[q.id].status, 'active');
        const st = OB.goalState(s, content, s.quests[q.id]);
        assert.deepEqual([st.ready, st.impossible, st.objectives.o1.met], [true, false, true], 'worn is having it');
        assert.ok(Guild.contractReady(s, content, s.quests[q.id], { c: true }).ok);
        assert.ok(marks(s, s.quests[q.id]).includes(Guild.SLIP_READY));
        assert.match(Guild.contractShortLine(s, content, s.quests[q.id]), /RECOVER the miller's heirloom sword \(found, he wears it\).*\| READY for turn-in$/);
        // the Prüfer: his wearing it is no cause of an impossibility (until Gruppe 2 it took any consumed but 'guild')
        assert.throws(() => Pruefer.checkRecord(E, structuredClone(s), [{ t: 'quest.impossible', d: { id: q.id, objective: 'o1', cause: { t: 'object.consumed', id: ref, by: 'equipped' }, why: 'worn', turn: s.turn } }], 'worn'),
            /impossibility without its cause in the world/);
        // back at the hall: the turn-in takes it off by the one return path, then the Guild takes it; paid as fixed
        const coin = s.entities.pc.sheet.coin_cp;
        await say(g, '*I go back to the Guild hall and turn in the sword contract*', GO(HALL, 'I go back to the Guild hall'), { type: 'quest.turn_in', quest: q.id, quote: 'turn in the sword contract' });
        await atHall(g, 'He unbuckles the sword and hands it over.');
        s = g.state();
        assert.deepEqual([s.quests[q.id].status, s.quests[q.id].result], ['completed', 'full']);
        assert.equal(s.entities.pc.sheet.coin_cp, coin + 90);
        assert.deepEqual(s.objects[ref].holder, { consumed: 'guild' });
        assert.ok(!Object.values(s.entities.pc.sheet.equipment || {}).some((p) => p?.object === ref), 'nothing of it stays worn');
        const ev = eventsOf(g);
        const off = ev.findIndex((e) => e.t === 'item.equipped' && e.d.item === null), back = ev.findIndex((e) => e.t === 'object.moved' && e.d.id === ref && e.d.to?.entity === 'pc'),
            taken = ev.findIndex((e) => e.t === 'object.consumed' && e.d.id === ref && e.d.by === 'guild');
        assert.ok(off >= 0 && back > off && taken > back, 'taken off, back in his hands, then the Guild takes it');
        whole(g, 'r281_gr2_worn');
    });
});

// ------------------------------------------------------------------------------------------------ 2. Nr. 4
test('Nr. 4 (§6.3, GPT-FG-01, O2-B): the thing is bound only where he finds it: with him, with a person here, or lying in its search area where he is; a report of it elsewhere binds nothing; the Prüfer refuses a binding away from the area', async () => {
    await withForce(QUIET, async () => {
        const g = await member(board(SWORD));
        const { q, at, ref } = await takenAndThere(g, SWORD.title);
        const a2 = q.anchors.a2;
        // the story says it lies at the Guild hall in town: no find of his (until Gruppe 2: bound there)
        await say(g, '*I ask around about the sword*');
        const far = await g.reply('A carter says the sword was taken to the Guild hall in town.', { expected: {}, deltas: [{ seq: 1, type: 'object.new', name: 'the miller\'s heirloom sword', ...OBJ, holder: HALL, anchor: ref }] });
        let s = g.state();
        assert.ok(!s.anchors[a2].bound?.self, `until Gruppe 2: bound at ${JSON.stringify(s.objects[ref]?.holder)}`);
        assert.ok(!s.objects[ref], 'the reserved identity stays unused');
        assert.ok(correctionsOf(far, g).some((c) => /is not the miller's heirloom sword of the contract \(the miller's heirloom sword is found where he searches for it, not at /.test(c)));
        // the shared check on its own: a place outside, a person away; with him, a person here, its place or one within it
        const probe = (holder) => A.bindAnchorEvents(structuredClone(s), a2, { how: 'object.new', holder, contract: s.quests[q.id] });
        assert.match(probe({ loc: HALL }).error, /is found where he searches for it, not at /);
        assert.ok(!s.scene.present.includes('npc.miller'));
        assert.match(probe({ entity: 'npc.miller' }).error, /is found only with him or with someone here with him/, 'a person away');
        for (const ok of [{ entity: 'pc' }, { loc: at }, null]) assert.equal(probe(ok).error, undefined, JSON.stringify(ok));
        const here = structuredClone(s);
        here.scene.present.push('npc.miller');
        assert.equal(A.bindAnchorEvents(here, a2, { how: 'object.new', holder: { entity: 'npc.miller' }, contract: s.quests[q.id] }).error, undefined, 'a person here with him');
        // where he stands: bound, lying where he found it
        await say(g, '*I search the ruin*');
        await g.reply('Under a fallen beam lies an old sword.', { expected: {}, deltas: [{ seq: 1, type: 'object.new', name: 'the miller\'s heirloom sword', ...OBJ, holder: 'here', anchor: ref }] });
        s = g.state();
        assert.equal(s.anchors[a2].bound.self.ref, ref);
        assert.deepEqual(s.objects[ref].holder, { loc: at });
        whole(g, 'r281_gr2_holder');
        // the Prüfer: a binding of a thing made at a place outside its area is refused
        const before = foldChat(g.chat.slice(0, g.chat.length - 1)).state;
        const made = { ...structuredClone(s.objects[ref]), holder: { loc: HALL } };
        assert.throws(() => Pruefer.checkRecord(E, structuredClone(before), [{ t: 'object.created', d: { object: made } }, { t: 'anchor.bound', d: { id: a2, key: 'self', ref, at, turn: before.turn, seq: 0, how: 'object.new' } }], 'away'),
            /anchor bound to a thing away from its search area or with someone not there/);
    });
});

// ------------------------------------------------------------------------------------------------ 3. Nr. 5
test('Nr. 5 (§8.4, §5.3; ENT-174, ENT-117): a new notice of a thing the Guild already took, or of one gone for good, is no valid offer: its slot takes the fallback hunt; a thing sold or lying somewhere can still be recovered', async () => {
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q, ref } = await takenAndThere(g, SEAL.title);
        await foundAndTaken(g, 'brass survey seal', ref);
        await say(g, '*I go back to the Guild hall and turn in the seal contract*', GO(HALL, 'I go back to the Guild hall'), { type: 'quest.turn_in', quest: q.id, quote: 'turn in the seal contract' });
        await atHall(g, 'He hands over the seal.');
        let s = g.state();
        assert.deepEqual([s.quests[q.id].status, s.objects[ref].holder], ['completed', { consumed: 'guild' }]);
        // the next day the generator posts the same matter again: no second contract on the thing the Guild has
        inject(g, [{ t: 'time.advanced', d: { minutes: 1440, why: 'test' } }]);
        await say(g, '*I read the board*', { type: 'board.read', rank: null, quote: 'I read the board' });
        await g.reply('He reads the board.');
        s = g.state();
        const posted = Object.values(s.quests).filter((x) => x.status === 'listed' && x.source?.listed?.day === today(s));
        assert.ok(!posted.some((x) => x.terms_v === 2), `until Gruppe 2: ${posted.filter((x) => x.terms_v === 2).map((x) => `${x.id} → ${x.anchors.a2}`).join(', ')}`);
        assert.ok(posted.some((x) => x.title === 'Cull the wolf at Farm 4'), 'the slot takes the fallback hunt of the same answer');
        whole(g, 'r281_gr2_repost');
        // the check itself: with the Guild, gone for good: refused; with another or lying somewhere: the same anchor again
        const need = { branch: 'loc.alderwatch', rank: 'Novice', missing: 5, day: today(s), have: [], c: true, profile: T.VARIABLE_BOARD_PROFILE, progression: true, minimum: 4 };
        const why = (holder) => { const x = structuredClone(s); x.objects[ref].holder = holder; return T.variableListingWhy(x, content, need, structuredClone(SEAL)).why; };
        assert.match(why({ consumed: 'guild' }), /brass survey seal was handed to the Guild already: it cannot be recovered again/);
        assert.match(why({ consumed: 'fire' }), /brass survey seal is gone for good: it cannot be recovered again/);
        const npc = Object.keys(s.entities).find((id) => id !== 'pc');
        assert.equal(why({ entity: npc }), null, 'sold or given away: he may get it back (GPT-D-02)');
        assert.equal(why({ loc: s.anchors[q.anchors.a1].place }), null);
    });
});

// ------------------------------------------------------------------------------------------------ 4. Nr. 7
test('Nr. 7 (ENT-351, §4, §6.2): a listing he takes without having read it is read with the acceptance, in event order before it is his; its places are known by that written notice; on arriving at the hall after the arrival', async () => {
    await withForce(QUIET, async () => {
        const g = await member(board(STONE));
        // the reading never reaches the hall: nothing of the board is his knowledge
        await readBoard(g);
        await g.reply('He lingers on the verge.');
        let s = g.state();
        const farm1 = Object.values(s.quests).find((x) => x.title === 'Cull the wolf at Farm 1');
        const stone = v2Of(g, STONE.title);
        const farm2 = Object.values(s.quests).find((x) => x.title === 'Cull the wolf at Farm 2');
        const site = s.anchors[stone.anchors.a1].place;
        for (const [x, at] of [[farm1, farm1.hunt.at], [stone, site], [farm2, farm2.hunt.at]]) assert.deepEqual([!!x.shown, s.places[at].known], [false, 'unknown']);
        // at the hall he names two of them at the desk without reading the board
        await say(g, '*I go to the Guild hall*', GO(HALL, 'I go to the Guild hall'));
        await atHall(g, 'He walks into the hall.');
        for (const [x, at] of [[farm1, farm1.hunt.at], [stone, site]]) {
            const at0 = g.chat.length;
            await say(g, '*I take that contract*', { type: 'quest.accept', quest: x.id, quote: 'I take that contract' });
            assert.match(outcomeOf(g).actions[0], /^1\. ACCEPTS — /);
            const ev = eventsOf(g);
            const shown = ev.findIndex((e) => e.t === 'board.shown' && e.d.listings.includes(x.id)), known = ev.findIndex((e) => e.t === 'place.updated' && e.d.id === at && e.d.set?.known === 'reported'),
                active = ev.findIndex((e) => e.t === 'quest.status' && e.d.id === x.id && e.d.to === 'active');
            assert.ok(shown >= 0 && known > shown && active > known, `until Gruppe 2: ${ev.map((e) => e.t).join(', ')}`);
            await g.reply('The clerk logs it and hands him the slip.');
            s = g.state();
            assert.deepEqual([s.quests[x.id].status, !!s.quests[x.id].shown, s.places[at].known], ['active', true, 'reported']);
            assert.match(s.places[at].reports.at(-1).where, new RegExp(`^the Guild's notice: ${x.title}`));
            // revision: without that message nothing of it is known
            const before = foldChat(g.chat.slice(0, at0)).state;
            assert.deepEqual([before.quests[x.id].status, !!before.quests[x.id].shown, before.places[at].known], ['listed', false, 'unknown']);
        }
        // a listing he took is read; a listing he did not take stays unread
        assert.deepEqual([!!s.quests[farm2.id].shown, s.places[farm2.hunt.at].known], [false, 'unknown']);
        // conditional: away from the hall, "I go to the hall and take Farm 2" (by its title: no catalog lists an unread
        // notice by id away from its board): read on arrival, after the arrival
        await say(g, '*I step out into the street*', GO({ new: 'the market square' }, 'I step out'));
        await g.reply('He steps out onto the market square.', { expected: { 1: { arrived: true, at: { new: { name: 'the market square', kind: 'site', parent: 'loc.alderwatch' } }, with: null } }, deltas: [] });
        await say(g, '*I go back to the Guild hall and take the Farm 2 contract*', GO(HALL, 'I go back to the Guild hall'), { type: 'quest.accept', quest: { new: farm2.title }, quote: 'take the Farm 2 contract' });
        assert.match(outcomeOf(g).actions[1], /^2\. ACCEPTS, when he reaches the Guild hall — /);
        assert.ok(!eventsOf(g).some((e) => e.t === 'board.shown'), 'nothing read before he is there');
        const r = await atHall(g, 'He is back at the desk and takes it.');
        const ev = r.record.events;
        const moved = ev.findIndex((e) => e.t === 'scene.moved' && e.d.at === HALL), shown = ev.findIndex((e) => e.t === 'board.shown' && e.d.listings.includes(farm2.id)),
            known = ev.findIndex((e) => e.t === 'place.updated' && e.d.id === farm2.hunt.at && e.d.set?.known === 'reported'), active = ev.findIndex((e) => e.t === 'quest.status' && e.d.id === farm2.id && e.d.to === 'active');
        assert.ok(moved >= 0 && shown > moved && known > shown && active > known, ev.map((e) => e.t).join(', '));
        s = g.state();
        assert.deepEqual([s.quests[farm2.id].status, s.places[farm2.hunt.at].known], ['active', 'reported']);
        whole(g, 'r281_gr2_unread');
    });
});

test('A recovery report identifies the contract objective and its physical source; a trace or namesake stays separate', async () => {
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q, at, ref } = await takenAndThere(g, SEAL.title);
        const object = (name, more = {}) => ({ seq: 1, type: 'object.new', ...OBJ, name, holder: 'here', for_quest: q.id, ...more });
        const show = async (delta) => {
            await say(g, '*I examine what has come to light*');
            await g.reply('Among the stones is the thing he examines.', { expected: {}, deltas: [delta] });
        };
        await show(object('brass measuring rod'));
        await show(object('brass survey seal', { holder: HALL }));
        await show(object('brass survey seal', { qty: 2 }));
        assert.equal(g.state().anchors[q.anchors.a2].bound.self, undefined);
        assert.equal(Object.values(g.state().objects).filter(o => o.name === 'brass survey seal').length, 0);
        assert.ok(Object.values(g.state().objects).some(o => o.name === 'brass measuring rod'), 'a helper of this quest is its own item');

        await show(object('survey seal', { holder: 'here', anchor: 'obj.q.some_other_contract.a2' }));
        assert.equal(g.state().objects[ref], undefined, 'conflicting IDs do not choose either piece');
        await show(object('survey seal', { holder: 'here' }));
        assert.deepEqual(g.state().objects[ref].holder, {loc:at});
        assert.equal(g.state().anchors[q.anchors.a2].bound.self.ref, ref);
        assert.equal(Guild.contractReady(g.state(), content, g.state().quests[q.id]).ok, false);
        await show(object('brass survey seal', { holder: HALL }));
        assert.deepEqual(g.state().objects[ref].holder, {loc:at});
        const carried = {...foldChat(JSON.parse(JSON.stringify(g.chat))).state.objects[ref]};
        assert.deepEqual(carried, g.state().objects[ref]);
        await say(g, '*I pick up the seal*', {type:'take',object:ref,quote:'I pick up the seal'});
        await g.reply('He picks up the seal.');
        assert.deepEqual(g.state().objects[ref].holder, {entity:'pc'});
        await show(object('brass survey seal'));
        assert.equal(Object.values(g.state().objects).filter(o => o.name === 'brass survey seal').length, 1);
        assert.ok(Guild.contractReady(g.state(), content, g.state().quests[q.id]).ok);
    });
});

test('A visible recovery object blocked by a booked obstacle cannot be taken or duplicated by a receipt', async () => {
    await withForce(QUIET, async () => {
        const g = await member(board(SWORD));
        const { q, at, ref } = await takenAndThere(g, SWORD.title);
        await say(g, '*I look towards the chamber*');
        await g.reply('Beyond the iron bars lies the heirloom sword. The grille keeps it out of reach.', {expected:{},deltas:[
            {seq:1,type:'object.new',...OBJ,holder:'here',name:'heirloom sword',for_quest:q.id,in:'beyond the iron bars'},
            {seq:2,type:'feature',feature:'grille',name:'iron grille blocking the sword',kind:'obstacle',hidden:false,trigger:'cross',stat:null,difficulty:'moderate'}
        ]});
        const s=g.state();
        assert.equal(s.objects[ref].holder.loc,at);
        assert.ok(s.features[s.objects[ref].in]?.status === 'active');
        await say(g,'*I pick up the sword*',{type:'take',object:ref,quote:'I pick up the sword'});
        assert.equal(outcomeOf(g).resolutions[0].status,'refused');
        await g.reply('He lifts the sword.',{expected:{1:{taken:true}},deltas:[{seq:1,type:'object.move',object:ref,to:'pc',qty:null}]});
        assert.deepEqual(g.state().objects[ref].holder,{loc:at});
        await say(g,'*I take the heirloom sword*',{type:'take',object:{new:'the heirloom sword'},quote:'I take the heirloom sword'});
        await g.reply('He puts the sword away.',{expected:{1:{taken:true}},deltas:[]});
        assert.deepEqual(g.state().objects[ref].holder,{loc:at});
        assert.equal(Object.values(g.state().objects).filter(o=>o.name.includes('heirloom sword') && o.holder?.entity==='pc').length,0);
        assert.equal(Guild.contractReady(g.state(),content,g.state().quests[q.id]).ok,false);
    });
});

test('A missed search and a physically separate namesake cannot identify an unbound objective', async () => {
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q, at, ref } = await takenAndThere(g, SEAL.title);
        const delta = {seq:1,type:'object.new',...OBJ,holder:'here',name:'brass survey seal',for_quest:q.id};
        const scores = content.rules.checks.difficulty_scores;
        const old = scores.moderate;
        try {
            scores.moderate = 1e9;
            await say(g,'*I search the floor for the survey seal*',{type:'activity',kind:'search',what:'the brass survey seal',quote:'I search the floor for the survey seal'});
            assert.equal(outcomeOf(g).search_checks[0].success,false);
            await g.reply('Under the bench he finds the brass survey seal.',{expected:{},deltas:[delta]});
        } finally { scores.moderate = old; }
        assert.equal(g.state().objects[ref],undefined);
        await say(g,'*I take the survey seal*',{type:'take',object:{new:'the survey seal'},quote:'I take the survey seal'});
        await g.reply('He carries off the survey seal.',{expected:{1:{taken:true}},deltas:[{...delta,holder:'pc',for_quest:null}]});
        assert.ok(!Object.values(g.state().objects).some(o=>o.name==='brass survey seal'));
        await say(g,'*I examine the bench*');
        await g.reply('A different brass survey seal was left on the bench.',{expected:{},deltas:[{...delta,for_quest:null}]});
        const other = Object.values(g.state().objects).find(o => o.name==='brass survey seal');
        assert.ok(other && other.id!==ref);
        await say(g,'*I examine its marks*');
        await g.reply('The brass survey seal is there.',{expected:{},deltas:[delta]});
        assert.equal(g.state().objects[ref],undefined);
        assert.equal(g.state().anchors[q.anchors.a2].bound.self,undefined);
        assert.deepEqual(g.state().objects[other.id].holder,{loc:at});
        assert.equal(Guild.contractReady(g.state(),content,g.state().quests[q.id]).ok,false);
    });
});

test('search resolves only the uniquely named recovery object at the site, even when two accepted contracts share it', async () => {
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q, at } = await takenAndThere(g, SEAL.title);
        const first = g.state().anchors[q.anchors.a2];
        const id = 'quest.the_lost_iron_seal';
        const second = { ...first, id: A.questAnchorId(id, 'a2'), owner: { ...first.owner, quest: id },
            spec: { ...first.spec, name: 'iron survey seal' } };
        second.reserved = A.reservedObjectId(second.id);
        inject(g, [
            { t: 'anchor.established', d: { anchor: second, by: 'guild' } },
            { t: 'quest.created', d: { quest: { ...q, id, title: 'The Lost Iron Seal', anchors: { ...q.anchors, a2: second.id } } } }
        ]);
        const prefix = g.chat.length;
        const was = content.rules.checks.difficulty_scores.moderate;
        content.rules.checks.difficulty_scores.moderate = 0.0001;
        try {
            for (const [spoken, planned, expected] of [
                ['a brass buckle', 'a brass buckle', null],
                ['the survey seal', 'the survey seal', null],
                ['the seal', 'the seal', null],
                ['a brass buckle', 'the brass survey seal', null],
                ['the iron survey seal', 'the iron survey seal', second.reserved],
                ['the brass survey seal', 'the brass survey seal', first.reserved]
            ]) {
                g.chat.splice(prefix);
                const quote = 'I search the floor for ' + spoken;
                await say(g, '*' + quote + '*', { type: 'activity', kind: 'search', what: 'the floor for ' + planned, quote });
                await g.reply('He searches the floor.', { expected: { 1: { minutes: 20, done: true } }, deltas: [] });
                const s = foldChat(structuredClone(g.chat)).state;
                assert.deepEqual(s, g.state());
                const check = s.searches.at(-1);
                assert.equal(check.success, true);
                assert.equal(check.found, expected, spoken);
                const bound = [first, second].map(a => s.anchors[a.id].bound?.self?.ref).filter(Boolean);
                assert.deepEqual(bound, expected ? [expected] : []);
                if (expected) assert.deepEqual(s.objects[expected].holder, { loc: at });
            }
        } finally { content.rules.checks.difficulty_scores.moderate = was; }
    });
});
