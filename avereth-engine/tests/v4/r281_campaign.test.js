// .281 Etappe 14 (4a) – the minimal offline integration: ONE new campaign played through the product's Node host path
// (tests/v4/patch8_lib.js: src/v4/runtime.js prepareGenerationAsync, processReplyAny, runExtraction, onEditedV4 and
// onSwipedV4 as index.js calls them), with a scripted planner, extractor and Board generator (seed 7). No provider, no
// network, no personal data. In natural order it joins the central new boundaries of .281 in one chat:
//   Guild registration (paid at the desk, no injected precondition) → the board with a contract v2 (board-5.6, the
//   switch boardVariable at its default: on) and a stable clearance contract, both taken → the journey to the contract's
//   site: one authoritative leg halted by PULSE (rules.pulse.force: an obstacle), the reply's claimed arrival refused,
//   the leg taken up again (journey.continue) → arrival, REACH latched → back at the desk, arrival and settlement in one
//   reply; regenerate and swipe of that reply (no double booking, no planner call) → trade: part of a lot bought, the rest
//   in the planner's catalog and the narrator's TRADE HERE NOW, the goods in his inventory; the purchase message edited
//   (refolded: what the edited words buy, once) → save and load (JSON), play continued → the Dungeon: its level
//   instances drawn, a section entered and left; the encounter met stays where he left it, nothing cleared, the
//   clearance contract not ready → the whole chat: log keys, validateState at every player boundary, the linear Prüfer,
//   the fold of the saved chat. Each turn makes only its expected model calls: the planner once per message, the
//   extractor once per reply, the board once when it is read (the narrator's prose is scripted here: no narrator call).
// The single boundaries keep their own stage tests (r281_contract_v2, r281_contract_settle, r281_d1a_acceptance,
// r281_anchor_core, r281_gr2_*, r281_travel_leg, r281_trade, r281_gr2_catalog, r281_dungeon_instance/_lifecycle/_way);
// this campaign checks that they hold together in one play and does not rebuild their long runs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, walk, say, delve, living, outcomeOf, lastUser, GO, CATA } from './patch8_lib.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { prepareGenerationAsync, processReplyAny, runExtraction, onEditedV4, onSwipedV4 } from '../../src/v4/runtime.js';
import { generationSource } from '../../src/v4/revisions.js';
import { contractReady, BOARD_VERSION } from '../../src/v4/guild.js';
import { hasFinanceContract, financeText } from '../../tools/replay/contract_f.mjs';
import * as Validate from '../../src/validate.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';
import { boardListings } from './quest_fixture.js';

const content = await loadProductContent();
const E = await engineAt();
const HALL = 'loc.alderwatch.guild_hall';
const REALM = 'realm.valedorn_crown';
const S1 = `${CATA}.l1_s1`;
const QUIET = { open: false };
const BLOCKED = { open: true, kind: 'obstacle', cue: 'crossing' }; // a washed-out ford: an obstacle that halts the leg
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const STONE = { family: 'reach', title: 'The Boundary Stone', client: 'Alderwatch Survey Office', rank: 'Novice', level: 2, qtype: 'minor', payout_gold: 40,
    task: 'Go to the boundary stone at the hollow way and see whether it still stands.', desired_end_state: 'Someone of the Guild has been at the boundary stone.',
    anchors: [{ key: 'a1', kind: 'site', name: 'the boundary stone', parent: null, desc: null, scope: null }], objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }], partial: null };
// the generator's answer of board-5.6: four listings, the variable contract and its fallback hunt
const BOARD = { listings: [hunt(1), hunt(2), hunt(3), CLEAR], variable: STONE, fallback_hunt: hunt(4) };
const TOTAL = (quote) => ({ basis: 'total', quote });
const LINE = (what, gold, words, qty = 1) => ({ what, kind: 'goods', service: null, qty, price_gold: gold, said: `${words} for the ${what}`, phase: 'firm', condition: null, pricing: TOTAL(words), equipment: false });
const SHOP = { new: { name: 'Alderwatch Chandlery', kind: 'site', parent: 'loc.alderwatch' } };

const who = (g, name) => Object.values(g.state().entities).find((e) => e.name === name)?.id;
const sheet = (g) => g.state().entities.pc.sheet;
const active = (g, t) => g.chat.flatMap(messageEvents).filter((e) => e.t === t);
const ruled = (r) => r.record.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule);
const oil = (s) => Object.values(s.objects).filter((o) => o.holder?.entity === 'pc' && /lamp oil/.test(o.name)).map((o) => [o.qty ?? 1, s.entities.pc.sheet.inventory[o.id]]);
const block = (text, head) => String(text || '').split('\n\n').find((b) => b.startsWith(head)) || '';
const offersLine = (messages) => (messages || []).map((m) => m.content).join('\n').split('\n').find((l) => l.startsWith('OFFERS:')) || '';

/** A new campaign (character creation through the host); every model call is logged by its purpose. */
async function newCampaign() {
    const g = await campaign(content);
    g.from = g.chat.length - 1; // the Prüfer reads from here on (creation is the host's own precondition)
    g.log = [];
    g.seen = {};
    const ask = g.llm;
    g.llm = async (req) => {
        g.log.push(req.purpose);
        g.seen[req.purpose] = req.messages;
        return ask(req);
    };
    g.listings = boardListings(BOARD);
    return g;
}
/** fn makes exactly these model calls (by purpose, in order). */
async function only(g, purposes, fn) {
    const n = g.log.length;
    const r = await fn();
    assert.deepEqual(g.log.slice(n), purposes, `model calls of this step: ${g.log.slice(n).join(', ') || 'none'}`);
    return r;
}
const act = (g, text, ...commands) => only(g, ['plan'], () => say(g, text, ...commands));
const answer = (g, prose, report = { expected: {}, deltas: [] }) => only(g, ['extract'], () => g.reply(prose, report));
const go = (g, to, opts) => only(g, ['plan', 'extract'], () => walk(g, to, opts));
/** The planner's answer to the next planner call, as patch8_lib say() writes it (finance translation included). */
function nextPlan(g, text, ...commands) {
    const plan = JSON.stringify({ commands: commands.map((c, i) => ({ seq: i + 1, ...c, quote: c.quote || text })) });
    g.plans = [hasFinanceContract(g.content.deltaVocab) ? financeText(plan, 'plan', null, g.content) : plan];
}
/** A new swipe of reply id (as SillyTavern makes it on the same row) with this prose and report; the extractor reads it. */
async function swipe(g, id, prose, report) {
    const msg = g.chat[id];
    msg.swipes ??= [msg.mes];
    msg.swipe_info ??= [{ extra: structuredClone(msg.extra) }];
    msg.swipes.push(prose);
    msg.swipe_info.push({ extra: {} });
    msg.swipe_id = msg.swipes.length - 1;
    msg.mes = prose;
    g.prose = prose;
    g.answer = report;
    assert.ok(processReplyAny(g.chat, id, content, { generatedFrom: generationSource(g.chat, id - 1) }).extract, 'the new swipe is read');
    await only(g, ['extract'], () => runExtraction(g.chat, id, content, g.llm));
    onSwipedV4(g.chat, id);
}
/** The whole chat: log keys, validateState at every player boundary, the linear Prüfer, the fold of the saved chat. */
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
    assert.deepEqual(foldChat(g.chat).errors, []);
    assert.deepEqual(foldChat(structuredClone(g.chat)).state, g.state(), 'the fold of the chat is the state');
    // a save holds JSON: the creatures of the Dungeon carry profile.temperament: undefined from their anchor (src/npcgen.js,
    // since 09.2026; read only as `|| anchor.temperament`), a key a JSON save does not keep. The saved chat folds to the
    // state in everything a save can hold (the save and load of step 6, before any creature, is equal as it stands)
    const saved = foldChat(JSON.parse(JSON.stringify(g.chat)));
    assert.deepEqual(saved.errors, []);
    assert.deepEqual(saved.state, JSON.parse(JSON.stringify(g.state())), 'the saved chat folds to the state');
    assert.equal(JSON.stringify(s), JSON.stringify(g.state()), 'the linear pass is the state');
}

test('.281 campaign (4a): registration, board v2, a halted leg, REACH and settlement with swipe and regenerate, a part of a lot with an edit, save and load, a Dungeon instance entered and left; only the expected model calls', async () => {
    await withForce(QUIET, async () => {
        const g = await newCampaign();
        assert.equal(sheet(g).gold, 50);

        // ---- 1. registration at the desk (paid, not injected)
        // .287 (QUEST-06): the day's board goes up before the story tells his arrival (its one generator call, here)
        await only(g, ['plan', 'extract'], () => walk(g, HALL, { text: 'I walk to the Alderwatch Guild hall.', prose: 'Alaric enters the Guild hall. Maren, the clerk, looks up.',
            deltas: [{ seq: 2, type: 'person.new', ref: 'Maren', name: 'Maren', role: 'guild clerk', desc: ['guild clerk'], present: true, relevant: true, band: 'SHORT', scene: HALL }] }));
        const clerk = who(g, 'Maren');
        await act(g, 'I pay 20 gold to register at the Guild.', { type: 'pay', to: clerk, amount_gold: 20, for: 'Guild registration' });
        await answer(g, 'Maren takes the fee and records the registration.');
        assert.deepEqual(active(g, 'guild.registered').map((e) => [e.d.rank, e.d.power_rank]), [['Novice', 'F']]);
        assert.equal(sheet(g).gold, 30);

        // ---- 2. the board (board-5.6, the switch at its default): one generator call, the contract v2 from the same answer;
        // .287 (QUEST-06): the call of his arrival, the reading asks none
        await only(g, ['plan'], () => say(g, 'I read the Guild board.', { type: 'board.read', rank: null }));
        await answer(g, 'The board hangs by the desk; Alaric reads the notices.');
        // ADAPTED (Questarchitektur, research 09): the engine's board, no generator prompt (the variable profile's prompt is gone)
        assert.equal(BOARD_VERSION, 'board-engine-1');
        let s = g.state();
        const listed = Object.values(s.quests).filter((q) => q.kind === 'guild_contract' && q.status === 'listed');
        assert.equal(listed.length, 6, 'the fixture\'s five notices and the engine\'s start fight');
        const q = listed.find((x) => x.terms_v === 2 && !!x.anchors?.site);
        const clear = listed.find((x) => x.title === CLEAR.title);
        // ADAPTED (research 09): every engine notice is a contract v2 (the clearance too); the reach contract's site is an atlas
        // landmark of the hall's countryside (no invented place of the realm)
        assert.deepEqual([q.title, q.objectives.map((o) => o.block), clear.terms_v], ['The Boundary Stone', ['REACH'], 2]);
        const at = s.anchors[q.anchors.site].place;
        const stone = s.places[at].name; // ADAPTED (research 09): the atlas landmark's name, until the engine's board "the boundary stone"
        assert.deepEqual([s.places[at].kind, s.places[at].realm, !!s.places[at].atlas, s.places[at].known], ['site', REALM, true, 'reported'], 'the site: a place of this land, known by the reading of the notice');
        await act(g, 'I take the boundary stone contract and the skeletons contract.',
            { type: 'quest.accept', quest: q.id, quote: 'I take the boundary stone contract' }, { type: 'quest.accept', quest: clear.id, quote: 'the skeletons contract' });
        // Arch-P5: the original empty envelope again (the desk mock is gone, GPT-P34-06: it converts to the report of
        // nothing, and a desk step's missing answer line reads as no handler shown)
        await answer(g, 'Maren logs both contracts and hands him the slips.', { expected: {}, deltas: [] });
        assert.deepEqual([g.state().quests[q.id].status, g.state().quests[clear.id].status], ['active', 'active']);
        const terms = structuredClone(g.state().quests[q.id].settle);

        // ---- 3. the journey: one authoritative leg; PULSE halts it, the reply's claimed arrival is refused, nothing latches
        await withForce(BLOCKED, () => act(g, 'I set out for the boundary stone.', GO(at, 'I set out for the boundary stone')));
        const pulse = outcomeOf(g).auth.pulse;
        assert.deepEqual([pulse.exposure, pulse.halt, pulse.passing, pulse.cue], ['travel', true, false, 'crossing']);
        // Arch-P3/4 (§13.7.3, §13.7.5): the claimed arrival refused (road_halt) with its correction → the claim (a place line,
        // alaric_here) snaps to the halt point; no correction (the block keeps P only)
        // ADAPTED MOCK (Arch-P3/4): the old claim expected {1: {arrived: true, at}} has no line any more; the line contract says it
        // as the site seen with him there (place, alaric_here)
        const claim = [{ type: 'answer', step: '1', with: null }, { type: 'place', ref: at, name: 'the boundary stone', kind: 'site', known: 'here', alaric_here: true }];
        const halted = await answer(g, 'The ford below the hollow way is a brown torrent. Later he reaches the boundary stone anyway.', claim.map((l) => JSON.stringify(l)).join('\n'));
        assert.deepEqual(ruled(halted), []);
        assert.deepEqual(halted.record.events.find((e) => e.t === 'extract.applied').d.snaps.map((x) => [x.type, x.rule]), [['place.reported', 'halt']]);
        assert.ok(!halted.record.corrections.some((c) => c.includes(stone)), halted.record.corrections.join(' | '));
        // Mechanikrunde T5 (ENT-424): REALM → the stop lies in the area he set out in, Alderwatch's Umland
        assert.equal(halted.record.events.find((e) => e.t === 'pulse.outcome').d.stop, 'loc.alderwatch.umland');
        assert.equal(g.state().scene.at, 'loc.alderwatch.umland', 'on the way, short of the site');
        assert.equal(g.state().quests[q.id].latched, undefined, 'nothing latches behind a halt');
        // the leg taken up again (journey.continue: his own goal; this window drawn closed): the arrival latches REACH after the move
        await act(g, 'When the water falls I wade across and continue on my way.', { type: 'journey.continue', quote: 'continue on my way' });
        assert.ok(outcomeOf(g).actions[0].startsWith(`1. CONTINUES — toward ${stone}`), outcomeOf(g).actions[0]);
        const there = await answer(g, 'He wades across and reaches the boundary stone; it still stands.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
        const ev = there.record.events.map((e) => e.t);
        assert.ok(ev.indexOf('scene.moved') >= 0 && ev.indexOf('scene.moved') < ev.indexOf('quest.objective'), 'the latch after the arrival, in event order');
        assert.equal(g.state().scene.at, at);
        assert.equal(g.state().quests[q.id].latched.o1.at, at);

        // ---- 4. back at the desk: arrival and settlement in one message (coupled), the amounts fixed at publication
        // Arch-P3/4 (§13.4.2): the turn-in waiting for the reply's arrival ("TURNS IN, when he reaches the Guild hall"), settled by
        // the reply → a coupled travel: his way back and the turn-in booked in their order at the command, before the story; the
        // amounts (40 gold, its XP, one proof) once each, unchanged; the settlement is the message's, not the reply's
        const coin = sheet(g).gold;
        const settledOnce = (label) => {
            const st = g.state();
            assert.deepEqual([st.quests[q.id].status, st.quests[q.id].result], ['completed', 'full'], label);
            assert.equal(st.entities.pc.sheet.gold, coin + terms.full.pay_gold, `${label}: paid once`);
            assert.deepEqual(active(g, 'proof.checked').filter((e) => e.d.ok).length, 1, `${label}: settled once`);
            assert.equal(active(g, 'xp.changed').filter((e) => e.d.quest === q.id).length, 1, `${label}: its XP once`);
        };
        await act(g, 'I walk back to the Guild hall and turn in the boundary stone contract.', GO(HALL, 'I walk back to the Guild hall'), { type: 'quest.turn_in', quest: q.id, quote: 'turn in the boundary stone contract' });
        assert.match(outcomeOf(g).actions[1], /^2\. TURNS IN — "The Boundary Stone": .*pays 40 gold/);
        assert.equal(terms.full.pay_gold, 40);
        settledOnce('booked at the command');
        const SETTLE = { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [{ seq: 2, type: 'enter', who: clerk, evidence: 'Maren checks the slip', scene: HALL }] };
        await answer(g, 'He walks back to the hall; Maren checks the slip and counts out 40 gold.', SETTLE);
        settledOnce('settled');
        const settled = g.state();
        // regenerate: the reply is generated again from the same message; no planner call, the settlement once
        g.chat.pop();
        settledOnce('the reply removed: the settlement is the message\'s'); // Arch-P3/4 (§13.4.2): ['active', coin] → booked at the command
        const again = await only(g, [], () => prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm }));
        assert.equal(again.action, 'context');
        await answer(g, 'Back at the hall, Maren checks the slip and pays him 40 gold.', SETTLE);
        settledOnce('regenerated');
        assert.deepEqual(g.state(), settled);
        // swipe: a new swipe of that reply; no planner call, its extraction once, the settlement once; back to the first swipe
        const reply = g.chat.length - 1;
        await only(g, [], () => prepareGenerationAsync(g.chat, content, { type: 'swipe', settings: { planner: true }, llm: g.llm }));
        await swipe(g, reply, 'Maren stamps the slip as he comes in and pays the 40 gold.', SETTLE);
        settledOnce('swiped');
        g.chat[reply].swipe_id = 0;
        g.chat[reply].mes = g.chat[reply].swipes[0];
        g.chat[reply].extra = structuredClone(g.chat[reply].swipe_info[0].extra);
        onSwipedV4(g.chat, reply);
        settledOnce('swiped back');

        // ---- 5. trade: part of a lot; the rest in the catalog and TRADE HERE NOW; the goods in his possession
        await go(g, { new: 'Alderwatch Chandlery' }, { text: 'I walk over to the Alderwatch Chandlery.', at: SHOP, prose: 'Alaric enters the Alderwatch Chandlery. Tam, the chandler, nods.',
            deltas: [{ seq: 2, type: 'person.new', ref: 'Tam', name: 'Tam', role: 'chandler', desc: ['chandler'], present: true, relevant: true, band: 'SHORT', scene: SHOP }] });
        const tam = who(g, 'Tam');
        await act(g, 'What do you have for the road?');
        await answer(g, 'Tam sets three bottles and a coil of rope on the counter. "9 gold for the bottles of lamp oil. 4 gold for the coil of rope."',
            { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: tam, lines: [LINE('bottles of lamp oil', 9, '9 gold', 3), LINE('coil of rope', 4, '4 gold')] }] });
        const offer = Object.values(g.state().offers).find((o) => o.seller === tam && !o.bid);
        const lot = offer.lines.find((l) => /lamp oil/.test(l.what)).id;
        const purse = sheet(g).gold;
        const before = g.state();
        const BUY2 = 'I buy two of the bottles of lamp oil.';
        const bought = await act(g, BUY2, { type: 'offer.accept', offer: offer.id, lines: [lot], qty: 2, quote: BUY2 });
        assert.match(outcomeOf(g).actions[0], /ACCEPTS the offer — 2 bottles of lamp oil for 6 gold/);
        assert.match(block(bought.context?.text, 'TRADE HERE NOW'), /bottles of lamp oil: [^·]+ · 1 left, 3 gold for them; coil of rope: [^·]+ · 1 for 4 gold/);
        await answer(g, 'Tam wraps two bottles and takes 6 gold.');
        s = g.state();
        assert.equal(sheet(g).gold, purse - 6);
        assert.deepEqual(oil(s), [[2, 2]], 'his own: two bottles in his possession and on his sheet');
        assert.deepEqual([s.offers[offer.id].status, s.offers[offer.id].lines.find((l) => l.id === lot).sold], ['open', 2], 'the lot stays on offer');
        // the purchase message edited: refolded from its words, the new plan books once, the reply is generated again
        const input = g.chat.length - 2;
        const BUY1 = 'I buy one of the bottles of lamp oil.';
        g.chat[input].mes = BUY1;
        onEditedV4(g.chat, input, content);
        assert.deepEqual(g.state(), before, 'the edited message is unplayed: nothing of the first purchase stands');
        nextPlan(g, BUY1, { type: 'offer.accept', offer: offer.id, lines: [lot], qty: 1 });
        const edited = await only(g, ['plan'], () => prepareGenerationAsync(g.chat, content, { type: 'swipe', settings: { planner: true }, llm: g.llm }));
        assert.match(block(edited.context?.text, 'TRADE HERE NOW'), /bottles of lamp oil: [^·]+ · 2 left, 6 gold for them/);
        await swipe(g, input + 1, 'Tam wraps one bottle and takes 3 gold.', { expected: {}, deltas: [] });
        s = g.state();
        assert.equal(sheet(g).gold, purse - 3, 'the edited purchase, once');
        assert.deepEqual(oil(s), [[1, 1]]);
        assert.equal(s.offers[offer.id].lines.find((l) => l.id === lot).sold, 1);
        assert.deepEqual(active(g, 'transaction.completed').filter((e) => e.d.offer === offer.id).map((e) => [e.d.units, e.d.gold]), [[[1], 3]], 'one purchase booked: the edited one');
        const next = await act(g, 'And the rest of the bottles?');
        // (Handel Stufe 3: the planner reads the one BOOK of trade lines – what is left of the lot and its price per unit)
        const bookLine = (g.seen.plan || []).map((m) => m.content).join('\n').split('\n').find((l) => l.includes('BOOK (')) || '';
        assert.match(bookLine, /SELLS to Alaric: bottles of lamp oil; 2 of 3 left; 9 gold for 3 \(3 each\)/, 'the planner\'s catalog: what is left and its price');
        assert.match(block(next.context?.text, 'TRADE HERE NOW'), /bottles of lamp oil: [^·]+ · 2 left, 6 gold for them/);
        await answer(g, 'Tam taps the two bottles left on the counter.');
        assert.match(offersLine(g.seen.extract), /item="bottles of lamp oil"; 2 left, 6 gold for them/, 'the extractor\'s catalog: the same rest');

        // ---- 6. save and load: the JSON round trip folds to the same state; play continues from it
        const live = g.state();
        g.chat = JSON.parse(JSON.stringify(g.chat));
        assert.deepEqual(g.state(), live, 'saved and loaded');
        assert.deepEqual(Validate.validateState(g.state(), content), []);

        // ---- 7. the Dungeon: its level instances drawn, a section entered and left; the encounter met stays there
        await go(g, CATA, { text: 'I walk out to the Old Crown Catacombs.', prose: 'The ruined chapel; a stair goes down.' });
        assert.deepEqual(Object.values(living(g).run.floors).map((f) => f.instance), ['l1c1', 'l2c1']);
        const part = await only(g, ['plan', 'extract'], () => delve(g, 'First gallery'));
        s = g.state();
        assert.equal(s.scene.at, S1);
        const met = living(g).run.floors[1].slots.find((sl) => sl.id === part.slot?.id);
        assert.ok(met?.entities.length, 'the engine\'s encounter of this section, met');
        assert.ok(met.entities.every((id) => s.entities[id].slot?.instance === 'l1c1'), 'its individuals are of the instance that stands');
        await go(g, CATA, { text: 'I back out of the gallery to the chapel.', prose: 'He backs out to the chapel.' });
        await go(g, HALL, { text: 'I walk back to the Guild hall.', prose: 'He walks back to the Guild hall.' });
        s = g.state();
        assert.equal(s.scene.at, HALL);
        assert.ok(met.entities.every((id) => s.entities[id].status === 'alive' && s.entities[id].left?.at === S1), 'left where he left them');
        assert.equal(living(g).run.floors[1].instance, 'l1c1');
        assert.equal(living(g).run.floors[1].cleared, null);
        assert.equal(contractReady(s, content, s.quests[clear.id], { c: true }).ok, false, 'no credit without his clear');
        assert.equal(s.quests[clear.id].status, 'active');

        // ---- 8. the whole chat, and the cost
        whole(g, 'r281_campaign');
        const count = (p) => g.log.filter((x) => x === p).length;
        assert.deepEqual([...new Set(g.log)].sort(), ['extract', 'plan'], 'no repair, no other call');
        assert.equal(count('board'), 0, 'the engine posts the board: no model call for it (research 09)');
    });
});
