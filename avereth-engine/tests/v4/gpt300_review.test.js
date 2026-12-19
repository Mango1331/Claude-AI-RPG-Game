// Gegenreview .300 (GPT), Abschlusskorrektur: the three findings confirmed at the product code.
// 1. A GIVE beside a SUPPLY turn-in is the turn-in's hand-over only when it goes to the Guild's desk (deskHandover):
//    a GIVE to anyone else, a gift, or what the desk does not take is an ordinary GIVE in its own order of the message.
// 2. A contract's field work whose catch, drive or clear failed is a failed step for a later step that needs it, as a
//    failed attempt is (resolveCommands); the successful one carries it.
// 3. A Guild delivery (objectives DELIVER/GIVE) keeps no deadline, place or condition the story adds to its work, as a
//    contract v2 does (AP-05); story details beside it stay (F60-2 in patch10b2b.test.js).
// 4. Compatibility: a SUPPLY contract written by the .298 engine (no goods class) reads as it did.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { registered, listed, content, act, answer, all, gold, stepLines, PERSON, who, withForce, QUIET } from './chain_lib.js';
import { inject, campaign } from './patch8_lib.js';
import { today } from '../../src/v4/domain.js';
import { FAMILIES, worldView, offerWhy, bookOffer } from '../../src/v4/quests/index.js';
import { acceptContract, impossibleEvents, contractShortLine } from '../../src/v4/guild.js';
import { itemTraits, offerCard } from '../../src/v4/items.js';
import { goalState } from '../../src/v4/objectives.js';
import { validateState } from '../../src/validate.js';
import { applyEvent } from '../../src/state.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { latchEvents, watchWindows, windowEvents } from '../../src/v4/objectives.js';
import { following } from '../../src/party.js';
import { arrivalEvents } from '../../src/v4/arrival.js';
import { buildCatalog } from '../../src/v4/catalog.js';
import { planContext } from '../../src/v4/planner.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)

// ---------- 1. the hand-over at the desk ----------
const QID = 'quest.provisions_for_the_road';
/** A registered campaign at the hall, the engine's SUPPLY contract (3 rations) taken, a porter beside the clerk, his goods. */
async function supplyCampaign(goods) {
    const { g, clerk } = await registered({ board: null });
    await answer(g, 'A porter, Tam, waits by the door.', PERSON({ ref: 'Tam', name: 'Tam', role: 'porter', desc: ['porter'] }));
    const s = structuredClone(g.state());
    const events = [];
    const emit = (e) => { applyEvent(s, e); events.push(e); };
    const need = { branch: listed(g)[0].source.branch, rank: 'Novice', day: today(s) };
    const w = worldView(s, content, need);
    const offer = FAMILIES.find((f) => f.id === 'supply').offers(w).find((x) => !offerWhy(w, x, new Set()));
    assert.deepEqual(bookOffer(s, content, need, { ...offer, family: 'supply' }, QID, emit), { id: QID });
    assert.ok(acceptContract(s, content, s.quests[QID], emit).ok);
    assert.equal(s.quests[QID].objectives[0].qty, 3);
    for (const [id, name, qty] of goods) {
        emit({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: true, qty, ...itemTraits(content, { name }, s.clock.minute), profile: null,
            holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought', from: null } } } });
    }
    inject(g, events);
    const porter = who(g, 'Tam');
    assert.ok(porter && g.state().scene.present.includes(porter));
    return { g, clerk, porter, q: () => g.state().quests[QID] };
}
const TURN_IN = { type: 'quest.turn_in', quest: QID, partial: null, quote: 'turn in Supply the Caravan' };
const GIVE = (to, qty, quote) => ({ type: 'give', object: 'obj.jerky', qty, to, quote });
const holder = (g, id = 'obj.jerky') => g.state().objects[id]?.holder?.entity ?? null;
const qty = (g, id = 'obj.jerky') => g.state().objects[id]?.qty ?? 0;
const completions = (g) => all(g, 'quest.status').filter((e) => e.d.id === QID && e.d.to === 'completed').length;

test('GPT-300 hand-over: a GIVE to another person before the turn-in leaves his hands first; the desk counts what is left', async () => {
    const { g, porter, q } = await supplyCampaign([['obj.jerky', 'strips of jerky', 3]]);
    const before = gold(g);
    const r = await act(g, 'I give Tam the jerky, then turn in Supply the Caravan.', GIVE(porter, 3, 'I give Tam the jerky'), TURN_IN);
    const lines = stepLines(r).join('\n');
    assert.match(lines, /GIVES — strips of jerky \(3\) to Tam|GIVES — strips of jerky to Tam/);
    assert.match(lines, /the desk refuses it, rations: 0\/3/);
    assert.equal(holder(g), porter);
    assert.equal(q().status, 'active');
    assert.equal(gold(g), before, 'nothing is paid for goods he gave away');
});

test('GPT-300 hand-over: part of the stack to another person before the turn-in; the desk takes its three of the rest', async () => {
    const { g, porter, q } = await supplyCampaign([['obj.jerky', 'strips of jerky', 5]]);
    await act(g, 'I give Tam two strips of jerky and turn in Supply the Caravan.', GIVE(porter, 2, 'I give Tam two strips of jerky'), TURN_IN);
    assert.equal(q().status, 'completed');
    const tam = Object.values(g.state().objects).filter((o) => o.holder?.entity === porter && /jerky/.test(o.name));
    assert.equal(tam.reduce((n, o) => n + (o.qty ?? 1), 0), 2, 'Tam has his two strips');
    assert.ok(!Object.values(g.state().objects).some((o) => o.holder?.entity === 'pc' && /jerky/.test(o.name) && o.qty > 0), 'three went to the Guild, none is left');
    assert.equal(completions(g), 1);
});

test('GPT-300 hand-over: the turn-in first, then the rest of the stack to another person: that GIVE is his, not the Guild\'s', async () => {
    const { g, porter, q } = await supplyCampaign([['obj.jerky', 'strips of jerky', 5]]);
    const r = await act(g, 'I turn in Supply the Caravan, then give Tam the other two strips.', TURN_IN, GIVE(porter, 2, 'give Tam the other two strips'));
    assert.equal(q().status, 'completed');
    assert.doesNotMatch(stepLines(r).join('\n'), /handed over to the Guild with the turn-in/);
    assert.equal(holder(g), porter);
    assert.equal(qty(g), 2);
    assert.equal(completions(g), 1);
});

test('GPT-300 hand-over: to the clerk all five, three asked: the desk takes three, two stay his, paid once', async () => {
    const { g, clerk, q } = await supplyCampaign([['obj.jerky', 'strips of jerky', 5]]);
    const before = gold(g);
    const r = await act(g, 'I hand Maren all five strips and turn in Supply the Caravan.', GIVE(clerk, 5, 'I hand Maren all five strips'), TURN_IN);
    assert.match(stepLines(r).join('\n'), /laid on the Guild desk for .*Supply the Caravan.*hand-over of what the contract takes, and anything more stays his/);
    assert.equal(q().status, 'completed');
    assert.equal(holder(g), 'pc');
    assert.equal(qty(g), 2);
    assert.equal(gold(g), before + q().settle.full.pay_gold);
    assert.deepEqual(all(g, 'object.moved').filter((e) => e.d.id === 'obj.jerky'), [], 'the GIVE moved nothing to the clerk');
});

test('GPT-300 hand-over: the desk by words ("the clerk") is the turn-in\'s hand-over; a gift to the clerk is an ordinary GIVE', async () => {
    const words = await supplyCampaign([['obj.jerky', 'strips of jerky', 3]]);
    await act(words.g, 'I hand the jerky to the clerk to complete Supply the Caravan.', GIVE({ new: 'the clerk' }, 3, 'I hand the jerky to the clerk'), TURN_IN);
    assert.equal(words.q().status, 'completed', 'the desk by its words takes them for the contract');
    assert.equal(completions(words.g), 1);
    const gift = await supplyCampaign([['obj.jerky', 'strips of jerky', 5]]);
    await act(gift.g, 'I give Maren two strips as a gift and turn in Supply the Caravan.', GIVE(gift.clerk, 2, 'I give Maren two strips as a gift'), TURN_IN);
    const hers = Object.values(gift.g.state().objects).filter((o) => o.holder?.entity === gift.clerk && /jerky/.test(o.name));
    assert.equal(hers.reduce((n, o) => n + (o.qty ?? 1), 0), 2, 'the gift is hers');
    assert.equal(gift.q().status, 'completed', 'the desk counts the three that are left');
});

// ---------- 2. field work: a failed catch, drive or clear carries nothing that needs it ----------
const { g: fieldGame } = await registered({ board: null });
const branch = listed(fieldGame)[0].source.branch;
const base = fieldGame.state();
/** His accepted contract of this family, he at its work's place, dice of this seed (tests/v4/ap08_field_freetext.test.js). */
function atWork(family, seed) {
    const s = structuredClone(base);
    s.rng.seed = seed;
    const events = [];
    const watch = watchWindows(s, content, (e) => emit(e));
    const emit = (e) => { applyEvent(s, e); events.push(e); watch(e); };
    const need = { branch, rank: 'Novice', day: today(s) };
    const w = worldView(s, content, need);
    const offer = FAMILIES.find((x) => x.id === family).offers(w).find((x) => !offerWhy(w, x, new Set()));
    const id = 'quest.review.' + family;
    bookOffer(s, content, need, { ...offer, family }, id, emit);
    assert.ok(acceptContract(s, content, s.quests[id], emit).ok);
    const o = s.quests[id].objectives.at(-1), start = events.length, party = following(s).map((m) => m.who);
    arrivalEvents(s, content, { to: o.from || o.site, party }).forEach(emit);
    emit({ t: 'time.advanced', d: { minutes: 15, why: 'travel' } });
    latchEvents(s, events.slice(start), { company: () => party }).forEach(emit);
    windowEvents(s, content, emit);
    impossibleEvents(s, content, emit);
    return s;
}
for (const family of ['capture', 'drive', 'open']) test(`GPT-300 field work (${family}): a failed check is a failed step for what needs it; a successful one carries it`, async () => {
    await withForce(QUIET, async () => {
        const seen = {};
        for (let seed = 1; seed <= 40 && !(seen.FAILURE && seen.SUCCESS); seed++) {
            const s = atWork(family, seed);
            const [f] = planContext(s, content, buildCatalog(s, content, { c: true })).fieldWork;
            assert.ok(f, `${family}: FIELD WORK lists his work here`);
            // U37: a plain obstacle now takes work alone. Use a genuine check for the dependent-step invariant.
            if (family === 'open') {
                assert.equal(s.features[f.target].difficulty, 'easy');
                s.features[f.target].difficulty = 'moderate';
            }
            const p = playerTurnV4(s, content, 'I see to it, and then I take it on from there', { c: true, commands: [
                { seq: 1, type: 'field', act: f.act, target: f.target, quote: 'I see to it' },
                { seq: 2, type: 'other', what: 'take it on from there', quote: 'and then I take it on from there', needs: 1 }] });
            if (family === 'open') assert.ok(p.events.some(e=>e.t==='check.recorded' && e.d.feature===f.target));
            const [one, two] = p.outcome.actions;
            const result = /check: (SUCCESS|FAILURE)|^1\. FIELD WORK \(the contract's\) — (MAKES HARMLESS|FAILS)/.exec(one);
            assert.ok(result, one);
            const ok = result[1] === 'SUCCESS' || result[2] === 'MAKES HARMLESS';
            seen[ok ? 'SUCCESS' : 'FAILURE'] = true;
            const done = p.outcome.resolutions?.find((x) => x.seq === 2) || p.events.find((e) => e.t === 'cmd.resolved' && e.d.seq === 2)?.d;
            if (ok) {
                assert.match(two, /^2\. DOES — "and then I take it on from there"/, two);
                assert.equal(done.status, 'resolved');
            } else {
                assert.match(two, /^2\. NOT DONE — "and then I take it on from there": it was to follow step 1, which failed/, two);
                assert.equal(done.status, 'refused');
                // and the failed work left the world as it was: no custody, no flight, no obstacle made harmless
                const target = p.state.entities[f.target];
                if (target) { assert.notEqual(target.custody, 'pc'); assert.ok(!target.fled); }
                const feature = p.state.features?.[f.target];
                if (feature) assert.notEqual(feature.status, 'disabled');
            }
        }
        assert.ok(seen.FAILURE && seen.SUCCESS, `${family}: both outcomes met within 40 seeds`);
    });
});

// ---------- 3. a Guild delivery keeps the engine's terms ----------
const legacy = (await campaign(content)).state();
function delivery() {
    const s = structuredClone(legacy);
    s.places.depot = { id: 'depot', name: 'Quarry Depot', kind: 'site', parent: s.scene.location };
    s.scene.at = 'depot'; s.scene.present = ['pc', 'npc.clerk'];
    s.entities['npc.clerk'] = { id: 'npc.clerk', kind: 'npc', name: 'Brenna', descriptors: ['clerk'], status: 'alive', at: 'depot' };
    s.quests.q = { id: 'q', title: 'Tonic delivery', kind: 'guild_contract', status: 'active', task: 'Deliver tonic crates to the clerk at Quarry Depot.', desired_end_state: 'Tonic crates left with the clerk at Quarry Depot.', objectives: [{ id: 'o1', verb: 'DELIVER', what: 'tonic crates', qty: 2, where: 'Quarry Depot clerk' }], proof: [], notes: [], details: [], history: [], payout_gold: 40, level: 1, rank: 'Novice' };
    s.last = { ...s.last, rejected: [], outcome: { c: true, auth: { c: true } } };
    return s;
}
const detail = (s, note, schedule = null) => applyWorld(s, content, { expected: {}, deltas: [{ seq: 1, type: 'quest.detail', quest: 'q', note, schedule }] }, { msg: 91, prose: note });

test('GPT-300 Guild delivery: a deadline, another drop-off or a condition of the story is no term of it; its hints stay', () => {
    const r = detail(delivery(), 'Brenna works in the Receiving Shed. The crates must be delivered before dusk tomorrow. Payment only once the quartermaster signs for them at the north gate. Ask for her at the side door.', 'by dusk tomorrow');
    const q = r.state.quests.q;
    assert.equal(q.details.at(-1)?.note, 'Brenna works in the Receiving Shed. Ask for her at the side door.');
    assert.equal(q.schedule?.deadline ?? null, null);
    assert.ok(!q.schedule?.starts_at, 'the story\'s deadline is no schedule of the contract');
    assert.ok(r.corrections.some((c) => /"Tonic delivery": its terms are the engine's and unchanged \(deliver tonic crates to Quarry Depot clerk; paid only at a Guild desk at his turn-in\)/.test(c)), JSON.stringify(r.corrections));
    assert.ok(!r.corrections.some((c) => /No additional return duty was booked/.test(c)), 'no return duty was cut, so none is claimed');
});

test('GPT-300 Guild delivery: without a work word, a deadline, drop-off or condition about its goods (their word, "they"/"them") is cut as well; hints and the wagon stay', () => {
    for (const told of ['The crates must reach the depot by tomorrow.', 'Drop them at the north gate before dusk.', 'The crates must go to the north gate, not the depot.',
        'The quartermaster must sign for them first.', 'Brenna will only accept them if the seals are unbroken.', 'They need to be there before nightfall.']) {
        const r = detail(delivery(), `Brenna works in the Receiving Shed. ${told}`);
        assert.equal(r.state.quests.q.details.at(-1)?.note, 'Brenna works in the Receiving Shed.', told);
        assert.ok(r.corrections.some((c) => /"Tonic delivery": its terms are the engine's and unchanged/.test(c)), told);
    }
    for (const hint of ['Ask for Brenna at the side door.', 'Brenna is usually at the shed until dusk.', 'The wagon must be back by noon.']) {
        const r = detail(delivery(), hint);
        assert.equal(r.state.quests.q.details.at(-1)?.note, hint);
        assert.deepEqual(r.corrections.filter((c) => /Tonic delivery/.test(c)), [], hint);
    }
});

test('GPT-300 terms: a contract v2 is judged by the same rule ("them" after its goods; an empty sack is none of them)', async () => {
    const { g } = await supplyCampaign([]);
    const s = structuredClone(g.state());
    s.last = { ...s.last, rejected: [], outcome: { c: true, auth: { c: true } } };
    const note = (text) => applyWorld(s, content, { expected: {}, deltas: [{ seq: 1, type: 'quest.detail', quest: QID, note: text, schedule: null }] }, { msg: 92, prose: text });
    const cut = note('Maren keeps the ledger. Leave them with the cook before dusk.');
    assert.equal(cut.state.quests[QID].details.at(-1)?.note, 'Maren keeps the ledger.');
    assert.ok(cut.corrections.some((c) => /"Supply the Caravan": its terms are the engine's and unchanged/.test(c)), JSON.stringify(cut.corrections));
    const kept = note('The mule must be fed by noon beside an empty ration sack.');
    assert.equal(kept.state.quests[QID].details.at(-1)?.note, 'The mule must be fed by noon beside an empty ration sack.');
});

test('GPT-300 Guild delivery: an added container return is still cut with its own correction; a story detail alone is kept whole', () => {
    const cut = detail(delivery(), 'Return the empty crate to the shop is required. The road is muddy.');
    assert.equal(cut.state.quests.q.details.at(-1)?.note, 'The road is muddy.');
    assert.ok(cut.corrections.some((c) => /the original delivery destination and terms are unchanged\. No additional return duty was booked/.test(c)));
    const kept = detail(delivery(), 'The wagon must be back by noon with an empty crate beside the driver.');
    assert.equal(kept.state.quests.q.details.at(-1)?.note, 'The wagon must be back by noon with an empty crate beside the driver.');
    assert.deepEqual(kept.corrections.filter((c) => /Tonic delivery/.test(c)), []);
});

// ---------- 4. compatibility: a SUPPLY contract of a .298 save (no goods class) ----------
// tests/v4/fixtures/supply_contract_298.json: the events the engine 4.3.0-c.6.6.298 (6a32b6ca) wrote for it, folded here
// as a loaded old chat folds them. It reads as it did on .298 (head word of its name): the goods class is no migration
const OLD = JSON.parse(fs.readFileSync(new URL('./fixtures/supply_contract_298.json', import.meta.url)));
// the board of this campaign lists its own "Provisions for the road": the old contract keeps its events under an id of its own
const QOLD = 'quest.provisions_for_the_road_298';
const oldEvent = (e) => JSON.parse(JSON.stringify(e).replaceAll(`"${QID}"`, `"${QOLD}"`));
async function oldSupply(goods) {
    const { g, clerk } = await registered({ board: null });
    const s = structuredClone(g.state());
    const events = [];
    const emit = (e) => { applyEvent(s, e); events.push(e); };
    for (const e of OLD.events.filter((e) => e.t.startsWith('quest.'))) emit(oldEvent(e));
    for (const [id, name, n] of goods) emit({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: true, qty: n, ...itemTraits(content, { name }, s.clock.minute), profile: null,
        holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought', from: null } } } });
    inject(g, events);
    return { g, clerk, q: () => g.state().quests[QOLD] };
}
test('GPT-300 compatibility: a .298 SUPPLY contract folds, shows and counts as on .298; give and turn-in hand over once', async () => {
    assert.equal(OLD.engine, '4.3.0-c.6.6.298');
    const { g, clerk, q } = await oldSupply([['obj.rations', 'rations', 3], ['obj.tack', 'three hardtack parcels, sealed in oil-paper, ties thrown in', 3]]);
    const o = q().objectives[0];
    assert.equal(o.block, 'SUPPLY');
    assert.equal(o.goods, undefined, 'no goods class is added to it');
    assert.equal(q().status, 'active');
    assert.deepEqual(validateState(g.state(), content), []);
    const s = g.state();
    assert.match(contractShortLine(s, content, q()), /SUPPLY rations \(3\/3 in his hands\)/);
    const [line] = offerCard(s, content, { id: 'offer.x', seller: 'npc.rudd', canon: false, lines: [{ id: 'l1', what: 'trail rations', kind: 'goods', qty: 3, price_gold: 3, profile: null }] }, { seller: 'Rudd' });
    assert.doesNotMatch(line, /counts for|does not count/, 'no suitability line without a goods class');
    // as on .298: rations count by their name; the hardtack parcels do not (the goods class is only for new contracts)
    assert.equal(goalState(s, content, q()).ready, true);
    const before = gold(g);
    const r = await act(g, 'I hand Maren the rations to complete Provisions for the road.',
        { type: 'give', object: 'obj.rations', qty: 3, to: clerk, quote: 'I hand Maren the rations' }, { ...TURN_IN, quest: QOLD });
    const lines = stepLines(r).join('\n');
    assert.match(lines, /GIVES — rations: laid on the Guild desk/);
    assert.match(lines, /TURNS IN — .*Provisions for the road.*pays/);
    assert.equal(q().status, 'completed');
    assert.equal(gold(g), before + q().settle.full.pay_gold);
    assert.equal(all(g, 'quest.status').filter((e) => e.d.id === QOLD && e.d.to === 'completed').length, 1);
    assert.ok(!g.state().objects['obj.rations'] || g.state().objects['obj.rations'].holder?.entity !== 'pc' || !g.state().objects['obj.rations'].qty, 'the rations went to the Guild');
    assert.equal(g.state().objects['obj.tack'].qty, 3, 'the parcels were not counted and stay his');
});

test('U37 · the same accessible contract obstacle takes work once via field or a direct attempt', async () => {
    await withForce(QUIET, async () => {
        const s=atWork('open',1);
        const [f]=planContext(s,content,buildCatalog(s,content,{c:true})).fieldWork;
        const quote='I remove the obstruction';
        const attempt={type:'attempt',feature:f.target,aim:'disable'};
        const play=(state,command)=>playerTurnV4(state,content,quote,{c:true,commands:[{seq:1,quote,...command}]});
        for (const command of [{type:'field',act:'clear',target:f.target},attempt]) {
            const result=play(s,command);
            assert.equal(result.state.clock.minute,s.clock.minute+10);
            assert.equal(result.state.features[f.target].status,'disabled');
            assert.ok(!result.events.some(e=>e.t==='check.recorded'||e.t==='coin.changed'||e.t==='xp.changed'));
            assert.equal(result.state.quests['quest.review.open'].status,'active');
            assert.ok(goalState(result.state,content,result.state.quests['quest.review.open']).ready);
            const again=play(result.state,command);
            assert.equal(again.state.clock.minute,result.state.clock.minute);
            assert.ok(!again.events.some(e=>e.t==='quest.objective'||e.t==='feature.set'));
        }
        const blocked=play(s,{...attempt,possible:false});
        assert.equal(blocked.state.features[f.target].status,'active');
        assert.equal(blocked.state.clock.minute,s.clock.minute);
    });
});
