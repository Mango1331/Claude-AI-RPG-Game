// Gemeinsame Kettenhilfen der Gegenproben (Arch-P5 Gegenproben A–F, Korrekturrunde 1): eine Kampagne über den Node-Hostpfad
// des Produkts (src/v4/runtime.js) mit Mock-Planer und Mock-Extractor (patch8_lib.js), ohne Provider, ohne Netz, ohne
// persönliche Daten. Aus tests/v4/arch5_gegenproben.test.js herausgelöst (Korrekturrunde 1), unverändert im Verhalten.
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, GO } from './patch8_lib.js';
import { boardListings } from './quest_fixture.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { NOTHING_LINE } from '../../src/v4/extract.js';
import * as Validate from '../../src/validate.js';
export const content = await loadProductContent();
export const HALL = 'loc.alderwatch.guild_hall';
export const QUIET = { open: false };
export async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }

// ---- the Board generator's answer (board-5.8): three boar hunts, a catacomb contract and a recovery with its anchors
export const BOAR = (i) => ({ title: `Thin the boar sounder ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 5, qtype: 'standard', payout_gold: 120, task: `Cull three boars at Oak Wood ${i}.`, desired_end_state: `Three boars at Oak Wood ${i} are defeated.`, objectives: [{ verb: 'DEFEAT', what: 'boar', qty: 3, unit: null, where: `Oak Wood ${i}` }], proof: [], habitat: { species: 'boar', anchor: 'boar', min_level: 4, max_level: 7 } });
export const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
export const SEAL = { family: 'recover', title: 'The Lost Survey Seal', client: 'The Miller of Alderwatch', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
    task: 'Recover brass survey seal from the collapsed tally hut.', desired_end_state: 'brass survey seal is back with its owner.',
    anchors: [{ key: 'a1', kind: 'site', name: 'the collapsed tally hut', parent: null, desc: null, scope: null }, { key: 'a2', kind: 'object', name: 'brass survey seal', desc: 'an heirloom of the family', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }, { id: 'o2', block: 'RECOVER', anchor: 'a2' }], partial: { name: 'the hut reached', needs: ['o1'] } };
export const BOARD = { listings: [BOAR(1), BOAR(2), BOAR(3), CLEAR], variable: SEAL, fallback_hunt: BOAR(4) };

// ---- the extractor's lines (SYNTHETIC, line contract extract-6.0)
export const J = (...xs) => xs.join('\n');
export const PERSON = (o) => JSON.stringify({ type: 'person', ref: null, id: null, name: null, role: null, desc: null, here: true, away: null, home: null, home_change: null, armed: null, individual_rank: null, threat: false, relevant: true, unseen: false, ...o });
export const CREATURE = (o) => JSON.stringify({ type: 'creature', life:'alive', ref: 'it', id: null, species: null, count: 1, desc: null, young: false, here: true, anchor: null, threat: true, armed: null, stronger: null, individual_rank: null, unseen: false, more: false, across: null, ...o });
export const OBJECT = (o) => JSON.stringify({ type: 'object', ref: null, name: null, kind: 'item', qty: 1, unit: null, holder: null, at: null, desc: null, for_quest: null, anchor: null, effect: null, equipment: null, teaches: null, in: null, mark: null, ...o });
export const MOVED = (object, to, qty = 1) => JSON.stringify({ type: 'object_moved', object, to, qty, said: null });
export const OFFER = (seller, lines) => JSON.stringify({ type: 'offer', seller, lines });
export const LINE = (what, gold, said, qty = 1, more = {}) => ({ what, kind: 'goods', service: null, qty, price_gold: gold, said, effect: null, teaches: null, equipment: null, base: null, quality: null, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said }, ...more });
export const ANSWER = (step, o) => JSON.stringify({ type: 'answer', step: String(step), ...o });

// ---- the campaign: Alaric (Mage) outside Alderwatch; the planner answers what a step gives it, the board posts BOARD
/** A new campaign; board: the fixture notices of its boards (tests/v4/quest_fixture.js), null for the engine's own families. */
export async function newCampaign(board = BOARD, seed) {
    const g = await campaign(content, { seed });
    g.log = [];
    const ask = g.llm;
    g.llm = async (req) => { g.log.push(req.purpose); return ask(req); };
    g.listings = boardListings(board);
    g.start = g.state().entities.pc.sheet.gold;
    return g;
}
/** One step with exactly these model calls. */
export async function only(g, purposes, fn) {
    const n = g.log.length;
    const r = await fn();
    assert.deepEqual(g.log.slice(n), purposes, `model calls of this step: ${g.log.slice(n).join(', ') || 'none'}`);
    return r;
}
export const act = (g, text, ...commands) => only(g, ['plan'], () => say(g, text, ...commands));
export const answer = (g, prose, lines = NOTHING_LINE) => only(g, ['extract'], () => g.reply(prose, lines));
export const who = (g, name) => Object.values(g.state().entities).find((e) => e.name === name)?.id;
export const gold = (g) => g.state().entities.pc.sheet.gold;
export const all = (g, t) => g.chat.flatMap(messageEvents).filter((e) => e.t === t);
export const stepLines = (r) => String(r?.context?.text || '').split('\n').filter((l) => /^\d+\. /.test(l));
export const foes = (g) => { const s = g.state(); return s.scene.present.filter((id) => s.entities[id]?.kind === 'creature' && s.entities[id].status !== 'dead'); };
export async function fightOut(g, label, max = 14) {
    for (let i = 0; i < max && foes(g).length; i++) {
        await act(g, 'I cast Flame Lance at it.', { type: 'use_skill', skill: 'mage.flame_lance', target: foes(g)[0] });
        await answer(g, 'The lance strikes.');
    }
    assert.deepEqual(foes(g), [], `${label}: the fight is over`);
}
/** The whole chain: no fold errors, a valid state, the saved chat folds to it, his gold is the sum of its bookings. */
export function whole(g, label) {
    assert.deepEqual(Validate.scanChat(g.chat, { eventsOf: messageEvents, recordOf: rec }), [], label);
    assert.deepEqual(foldChat(g.chat).errors, [], label);
    assert.deepEqual(Validate.validateState(g.state(), content), [], label);
    const saved = foldChat(JSON.parse(JSON.stringify(g.chat)));
    assert.deepEqual(saved.errors, [], label);
    assert.deepEqual(saved.state, JSON.parse(JSON.stringify(g.state())), `${label}: the saved chat folds to the state`);
    const booked = all(g, 'coin.changed').filter((e) => e.d.id === 'pc').reduce((n, e) => n + e.d.delta, 0);
    assert.equal(gold(g), g.start + booked, `${label}: his gold is the sum of its bookings`);
}

// ---- the shared start: the hall (Maren met), registered, the board read
export async function registered({ board = BOARD, seed } = {}) {
    const g = await newCampaign(board, seed);
    await only(g, ['plan'], () => say(g, 'I walk to the Alderwatch Guild hall.', GO(HALL, 'I walk to the Alderwatch Guild hall')));
    await answer(g, 'Alaric enters the Guild hall. Maren, the clerk, looks up.', PERSON({ ref: 'Maren', name: 'Maren', role: 'guild clerk', desc: ['guild clerk'] }));
    const clerk = who(g, 'Maren');
    assert.ok(clerk);
    await act(g, 'I pay 20 gold to register at the Guild.', { type: 'pay', to: clerk, amount_gold: 20, for: 'Guild registration' });
    await answer(g, 'Maren takes the fee and records the registration.');
    assert.equal(all(g, 'guild.registered').length, 1);
    await act(g, 'I read the Guild board.', { type: 'board.read', rank: null });
    await answer(g, 'Alaric reads the notices on the board.');
    return { g, clerk };
}
export const listed = (g) => Object.values(g.state().quests).filter((q) => q.kind === 'guild_contract' && q.status === 'listed');

/** A and B: the start hunt accepted, its animal found in its area and killed. */
export async function huntDone({ board = BOARD } = {}) {
    const { g, clerk } = await registered({ board });
    const hunt = listed(g).find((q) => q.hunt && q.level === 1);
    assert.ok(hunt, 'the introductory hunt is on the board');
    await act(g, 'I take the single-animal hunt.', { type: 'quest.accept', quest: hunt.id, quote: 'I take the single-animal hunt' });
    await answer(g, 'Maren logs the contract and hands him the slip.');
    assert.equal(g.state().quests[hunt.id].status, 'active');
    const area = hunt.hunt.at;
    const name = g.state().places[area].name;
    const go = await act(g, `I walk out to ${name}.`, GO(area, `I walk out to ${name}`));
    assert.match(stepLines(go).join('\n'), new RegExp(`GOES — to ${name}`));
    // the engine's start fight: one animal of a world population (src/v4/quests/core.js planBoard rule 1)
    const { species, anchor } = hunt.hunt;
    await answer(g, `Alaric reaches ${name}; a ${species} bares its teeth.`, CREATURE({ ref: species, species, anchor, desc: [species] }));
    assert.equal(g.state().scene.at, area);
    assert.equal(foes(g).length, 1, 'the animal of his hunt is here');
    await fightOut(g, 'the hunt');
    return { g, clerk, hunt };
}
export const settled = (g, q) => all(g, 'coin.changed').filter((e) => e.d.id === 'pc' && e.d.why === `Guild payout: ${q.title}`).map((e) => e.d.delta);

export const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
export const SLEEP = (more = {}) => ACT('sleep', { until: 'morning', quote: 'sleep until morning', ...more });
export const openOffer = (g, seller, re) => Object.values(g.state().offers).filter((o) => o.status === 'open' && o.seller === seller && !o.bid && o.lines.some((l) => re.test(l.what))).at(-1);
export const people = (g) => Object.values(g.state().entities).filter((e) => e.kind === 'npc');
