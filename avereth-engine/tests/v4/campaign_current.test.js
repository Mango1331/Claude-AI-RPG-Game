// The standing Node host campaign (Repository-Konsolidierung 02.12.2026; until then tests/v4/r282_campaign.test.js): the
// offline counterpart of the isolated SillyTavern campaign campaign_current. A new build extends this campaign by a short
// step or adds a targeted test; it does not add another complete campaign file. Its first content, unchanged:
// .282 Gesamtabnahme – the integrating offline campaign: ONE new .282 campaign played through the product's Node host path
// (tests/v4/patch8_lib.js: src/v4/runtime.js prepareGenerationAsync, processReplyAny, runExtraction, onEditedV4 and
// onSwipedV4 as index.js calls them), with a scripted planner, extractor and Board generator (seed 7). No provider, no
// network, no personal data. In natural order it joins the central .282 corrections in one chat:
//   the start city introduced once in the first story turn (E3-C) → registration at the desk → the start board: an answer
//   without any introductory hunt gets the engine's single-foe hunt in place of one notice, in the one board call (S14,
//   GPT-282-04), beside a contract v2 with a partial tier → the hunt: a solo fight (the relative bands) with two wolves;
//   Alaric sprints two bands as his whole turn, the wolf out of reach sprints in (S2, GPT-282-01) → the contract's site:
//   REACH latched; the seal found by a TAKE of something else stays where it lies (anchor ownership, E12-01/C.4) → back
//   at the desk: the hunt settled full, the contract v2 settled at his explicit choice of the partial tier (E12-06), the
//   anchor not consumed; regenerate and swipe of that reply (no double booking, no planner call) → a merchant: a raised
//   price in the same encounter is not booked (S13, GPT-282-03), part of the lot bought at the standing price; the
//   purchase message edited (refolded once) → save and load (JSON), play continued → the whole chat: log keys,
//   validateState at every player boundary, the linear Prüfer, the fold of the saved chat. Only the expected model calls:
//   the planner once per message, the extractor once per reply, the board once (the narrator's prose is scripted).
// .303 Kampfregie (Fachplan 12 P7, T13): the rest of the hunt is a routine fight in "adaptive", played with the HUD as the
// player plays it (local rounds: the receipt alone or with the scripted commentary, no narrator, no extractor); the told
// turn after it hears the untold rounds, and every later step of the campaign books as before.
// The party line with a companion and the Goblin Chief (S1, GPT-282-02) runs through the same host path on the recorded
// User22 campaign in r282_k9 ("S1 Goblin Chief", "S2 planner"); the single corrections keep their package tests
// (r282_k1 … r282_k13, r282_review).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, outcomeOf, lastUser, GO } from './patch8_lib.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { prepareGenerationAsync, processReplyAny, runExtraction, onEditedV4, onSwipedV4, commentRound } from '../../src/v4/runtime.js';
import { actionPrefix } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { generationSource } from '../../src/v4/revisions.js';
import { hasFinanceContract, financeText } from '../../tools/replay/contract_f.mjs';
import * as Validate from '../../src/validate.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';
import { boardListings } from './quest_fixture.js';

const content = await loadProductContent();
const E = await engineAt();
const HALL = 'loc.alderwatch.guild_hall';
const QUIET = { open: false };
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const BOAR = (i) => ({ title: `Thin the boar sounder ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 5, qtype: 'standard', payout_gold: 120, task: `Cull three boars at Oak Wood ${i}.`, desired_end_state: `Three boars at Oak Wood ${i} are defeated.`, objectives: [{ verb: 'DEFEAT', what: 'boar', qty: 3, unit: null, where: `Oak Wood ${i}` }], proof: [], habitat: { species: 'boar', anchor: 'boar', min_level: 4, max_level: 7 } });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const SEAL = { family: 'recover', title: 'The Lost Survey Seal', client: 'The Miller of Alderwatch', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
    task: 'Recover brass survey seal from the collapsed tally hut.', desired_end_state: 'brass survey seal is back with its owner.',
    anchors: [{ key: 'a1', kind: 'site', name: 'the collapsed tally hut', parent: null, desc: null, scope: null }, { key: 'a2', kind: 'object', name: 'brass survey seal', desc: 'an heirloom of the family', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }, { id: 'o2', block: 'RECOVER', anchor: 'a2' }], partial: { name: 'the hut reached', needs: ['o1'] } };
// the generator's answer (board-5.7): no hunt of it, nor its fallback, is an introductory single-foe job
const BOARD = { listings: [BOAR(1), BOAR(2), BOAR(3), CLEAR], variable: SEAL, fallback_hunt: BOAR(4) };
const TOTAL = (quote) => ({ basis: 'total', quote });
const LINE = (what, gold, words, qty = 1) => ({ what, kind: 'goods', service: null, qty, price_gold: gold, said: `${words} for the ${what}`, phase: 'firm', condition: null, pricing: TOTAL(words), equipment: false });
const OBJ = (name, holder, more = {}) => ({ seq: 1, type: 'object.new', name, kind: 'item', qty: 1, unit: null, holder, for_quest: null, in: null, effect: null, equipment: null, teaches: null, ...more });
const SHOP = { new: { name: 'Alderwatch Chandlery', kind: 'site', parent: 'loc.alderwatch' } };

const who = (g, name) => Object.values(g.state().entities).find((e) => e.name === name)?.id;
const sheet = (g) => g.state().entities.pc.sheet;
const active = (g, t) => g.chat.flatMap(messageEvents).filter((e) => e.t === t);
const ruled = (r) => r.record.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule);
const oil = (s) => Object.values(s.objects).filter((o) => o.holder?.entity === 'pc' && /lamp oil/.test(o.name)).map((o) => [o.qty ?? 1, s.entities.pc.sheet.inventory[o.id]]);
const block = (text, head) => String(text || '').split('\n\n').find((b) => b.startsWith(head)) || '';
const lines = (text, re) => String(text || '').split('\n').filter((l) => re.test(l));
/** The fight's records of the last player message (the encounter's log as booked there). */
const fightLog = (g) => lastUser(g).events.filter((e) => /^encounter\.(started|updated|ended)$/.test(e.t)).map((e) => (e.d.encounter || e.d).log).filter(Boolean).at(-1) || [];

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
async function only(g, purposes, fn) {
    const n = g.log.length;
    const r = await fn();
    assert.deepEqual(g.log.slice(n), purposes, `model calls of this step: ${g.log.slice(n).join(', ') || 'none'}`);
    return r;
}
const act = (g, text, ...commands) => only(g, ['plan'], () => say(g, text, ...commands));
const answer = (g, prose, report = { expected: {}, deltas: [] }) => only(g, ['extract'], () => g.reply(prose, report));
function nextPlan(g, text, ...commands) {
    const plan = JSON.stringify({ commands: commands.map((c, i) => ({ seq: i + 1, ...c, quote: c.quote || text })) });
    g.plans = [hasFinanceContract(g.content.deltaVocab) ? financeText(plan, 'plan', null, g.content) : plan];
}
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
// .303 Kampfregie (P7): one HUD attack in "adaptive" with the composer's sentence; a local round's commentary is scripted
const ADAPTIVE = { planner: true, combatNarration: 'adaptive', combatStage: true };
const SAID = 'Flame lanced across the grass; the wolf yelped, rolled and came on again, smoking.';
async function hudRound(g, target, skill = 'mage.flame_lance') {
    const s = g.state();
    const selection = { id: `h${g.chat.length}`, kind: 'attack', skill, target, approach: true };
    const mes = naturalText(selection, s, content);
    g.chat.push({ is_user: true, mes, extra: { avereth_action_input: { v: 1, id: `i${g.chat.length}`, revision: 1, selection, mode: 'hud_roleplay', base_revision: actionPrefix(g.chat), text: mes, label: 'Angriff', generated: true } } });
    const u = g.chat.length - 1;
    const r = await only(g, [], () => prepareGenerationAsync(g.chat, content, { type: 'normal', settings: ADAPTIVE, llm: g.llm }));
    if (r.action === 'context') { await answer(g, 'The lance strikes the wolf.'); return 'C'; }
    assert.equal(r.action, 'panels', JSON.stringify(r.notice || r.action));
    const llm = async (req) => { g.log.push(req.purpose); return req.purpose === 'comment' ? { content: SAID } : null; };
    const said = r.comment ? await commentRound(g.chat, u, content, llm) : null;
    if (r.comment) assert.equal(said?.text, SAID);
    // what the host does with a panel answer: the input a System line, the panel (with the commentary above) a System message
    g.chat[u].is_system = true;
    g.chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: (said?.text ? `*${said.text}*\n\n` : '') + r.panels.join('\n\n'), extra: { type: 'comment', avereth_panel: true, ...(said?.text ? { avereth_comment: true } : {}) } });
    return r.comment ? 'B' : 'A';
}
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
    const saved = foldChat(JSON.parse(JSON.stringify(g.chat)));
    assert.deepEqual(saved.errors, []);
    assert.deepEqual(saved.state, JSON.parse(JSON.stringify(g.state())), 'the saved chat folds to the state');
    assert.equal(JSON.stringify(s), JSON.stringify(g.state()), 'the linear pass is the state');
}

test('.282 campaign (Gesamtabnahme): start city, start board with its introductory hunt, a solo fight with sprints, anchor ownership, a partial settlement with swipe and regenerate, a merchant\'s standing price with an edit, save and load; only the expected model calls', async () => {
    await withForce(QUIET, async () => {
        const g = await newCampaign();

        // ---- 1. the first story turn: the start city once, compactly (E3-C); registration at the desk the next turn
        // .287 (QUEST-06): the engine posts the board before the story tells his arrival
        const first = await only(g, ['plan'], () => say(g, 'I walk to the Alderwatch Guild hall.', GO(HALL, 'I walk to the Alderwatch Guild hall')));
        // ADAPTED (Questarchitektur, research 09): the fixture's five notices and the engine's start fight beside them
        assert.match(first.context.text, /^- TODAY'S Novice BOARD at .*: 6 notices posted today .*; Alaric has read none of them yet\./m);
        assert.deepEqual(lines(first.context?.text, /where his story begins/).length, 1);
        assert.match(lines(first.context?.text, /^SETTLEMENT — /)[0], /^SETTLEMENT — Alderwatch, where his story begins: known for [^.]+\. Landmark: .+ Custom: .+ Use where the story has not already shown otherwise\.$/);
        assert.doesNotMatch(first.context.text, /first visit/);
        await answer(g, 'Alaric enters the Guild hall. Maren, the clerk, looks up.', { expected: { 1: { arrived: true, at: HALL, with: null } },
            deltas: [{ seq: 2, type: 'person.new', ref: 'Maren', name: 'Maren', role: 'guild clerk', desc: ['guild clerk'], present: true, relevant: true, band: 'SHORT', scene: HALL }] });
        const clerk = who(g, 'Maren');
        const pay = await act(g, 'I pay 20 gold to register at the Guild.', { type: 'pay', to: clerk, amount_gold: 20, for: 'Guild registration' });
        assert.doesNotMatch(pay.context.text, /where his story begins/, 'once');
        await answer(g, 'Maren takes the fee and records the registration.');
        assert.deepEqual(active(g, 'guild.registered').map((e) => [e.d.rank, e.d.power_rank]), [['Novice', 'F']]);

        // ---- 2. the start board: the engine's introductory hunt in place of one notice, in the one board call (S14) of his
        // arrival; .287 (QUEST-06): reading it asks no generator
        await only(g, ['plan'], () => say(g, 'I read the Guild board.', { type: 'board.read', rank: null }));
        await answer(g, 'The board hangs by the desk; Alaric reads the notices.');
        let s = g.state();
        const listed = Object.values(s.quests).filter((q) => q.kind === 'guild_contract' && q.status === 'listed');
        const intro = listed.filter((q) => q.level === 1 && q.qtype === 'minor' && q.objectives?.some((o) => o.verb === 'DEFEAT' && o.qty === 1) && q.hunt);
        assert.equal(intro.length, 1, `one introductory hunt (${listed.map((q) => q.title).join('; ')})`);
        const hunt = intro[0];
        // ADAPTED (Arch-P3, area model): the population hangs on the hunt's area (populations), of the hunt's species
        const popOf = (h) => s.places[h.area].populations.find((p) => p.species === h.species);
        // ADAPTED (Questarchitektur, research 09 §4.3 rule 1): one animal of a world population whose window ends at the
        // start level (rules guild.board.start_level), the weakest body first; beside the fixture's notices, not in place of one
        assert.ok(popOf(hunt.hunt).levels[1] <= content.rules.guild.board.start_level && hunt.level === popOf(hunt.hunt).levels[0], 'a weak low-level individual where it is');
        assert.equal(hunt.source.start, true);
        assert.equal(listed.filter((q) => /^Thin the boar sounder/.test(q.title)).length, 3, 'beside the boar notices');
        const seal = listed.find((q) => q.terms_v === 2 && !!q.anchors?.site);
        assert.deepEqual([seal.title, seal.tiers?.partial?.name], ['The Lost Survey Seal', 'the hut reached']);
        await act(g, 'I take the single-wolf hunt and the survey seal contract.',
            { type: 'quest.accept', quest: hunt.id, quote: 'I take the single-wolf hunt' }, { type: 'quest.accept', quest: seal.id, quote: 'the survey seal contract' });
        await answer(g, 'Maren logs both contracts and hands him the slips.', { expected: {}, deltas: [] }); // Arch-P5: the original answer again (the desk mock is gone, GPT-P34-06)
        assert.deepEqual([g.state().quests[hunt.id].status, g.state().quests[seal.id].status], ['active', 'active']);
        const terms = structuredClone(g.state().quests[seal.id].settle);

        // ---- 3. the hunt: a solo fight (relative bands); his sprint and the wolf's are each a whole turn of two bands (S2)
        const at = hunt.hunt.at, pop = popOf(hunt.hunt); // ADAPTED (Arch-P3, area model): the area's population
        const there = s.places[at].name;
        await act(g, `I walk out to ${there}.`, GO(at, `I walk out to ${there}`));
        await answer(g, `Alaric reaches ${there}; two ${pop.species}s bare their teeth.`, { expected: { 1: { arrived: true, at, with: null } },
            deltas: [{ seq: 2, type: 'creature.new', scene: at, ref: pop.species, species: pop.species, anchor: pop.anchor, desc: [`a ${pop.species}`], count: 2, present: true, band: 'SHORT', threat: true }] });
        const [w1, w2] = g.state().scene.present.filter((id) => g.state().entities[id]?.kind === 'creature');
        assert.ok(w1 && w2);
        // ADAPTED (Questarchitektur, research 09): the start fight's animal is the world's weakest of the window (a river
        // slime near Alderwatch), not the generator's one-lance wolf: he lances the first until it falls
        for (let i = 0; i < 6; i++) {
            await act(g, 'I cast Flame Lance at the first wolf.', { type: 'use_skill', skill: 'mage.flame_lance', target: w1 });
            if (g.state().entities[w1].status === 'dead') break;
            await answer(g, 'The lance scorches the first one; it still moves.');
        }
        assert.equal(g.state().entities[w1].status, 'dead');
        assert.ok(g.state().encounter, 'the second wolf fights on');
        assert.ok(g.state().encounter.line && !g.state().encounter.participation, 'solo without group claims');
        await answer(g, 'The lance burns through the first wolf; the second snaps at him.');
        const sprint = await act(g, 'I sprint away from the wolf.', { type: 'move', dir: 'away', target: w2, sprint: true, quote: 'I sprint away from the wolf' });
        const mine = fightLog(g).filter((r) => r.actor === 'pc').at(-1);
        assert.deepEqual([mine.kind, mine.dir], ['sprint', 'away'], JSON.stringify(fightLog(g).slice(-4)));
        assert.deepEqual([mine.from-mine.via,mine.from-mine.to],[1,2], 'two bands, his whole turn: no attack beside it');
        const theirs = fightLog(g).filter((r) => r.actor === w2).at(-1);
        assert.deepEqual([theirs.kind, theirs.dir, theirs.from,theirs.via,theirs.to], ['sprint', 'closer',mine.from,mine.via,mine.to], 'one step would not reach: the wolf sprints in (GPT-282-01)');
        assert.ok(!(theirs.strikes || []).length, 'its whole turn: no bite beside it');
        assert.match(sprint.context.text, /sprint/i, 'the narrator is told the sprint');
        await answer(g, 'He sprints off across the grass; the wolf races after him and is at his heels again.');
        // .303 Kampfregie (P7, T13): the rest of the fight with the HUD in "adaptive"
        const voices = [];
        for (let i = 0; i < 6 && g.state().entities[w2].status !== 'dead'; i++) voices.push(await hudRound(g, w2));
        assert.equal(g.state().entities[w2].status, 'dead');
        assert.equal(g.state().encounter, null);
        // a routine fight against a beast stays on the stage: the receipt alone (A), the commentary for its beat (B)
        assert.ok(voices.includes('B') && !voices.includes('C'), `a routine fight stays on the stage: ${voices.join('')}`);
        const local = g.chat.filter((m) => m.is_user && rec(m)?.combat_local);
        assert.equal(local.length, voices.filter((v) => v !== 'C').length);
        assert.deepEqual(g.chat.flatMap(messageEvents).filter((e) => e.t === 'time.advanced' && e.d.why === 'combat').length, 1, 'the fight\'s time, once');

        // ---- 4. the contract's site: REACH latched; the seal found by a TAKE of a coin stays where it lies (ownership)
        const hut = g.state().anchors[seal.anchors.site].place;
        const ref = g.state().anchors[seal.anchors.thing].reserved;
        const toHut = await act(g, 'I walk to the collapsed tally hut.', GO(hut, 'I walk to the collapsed tally hut'));
        // T13: the told turn after the fight hears its untold rounds (the commentary is no fact: it is not passed on)
        assert.match(toHut.context.text, /COMBAT SINCE THE LAST REPLY/);
        assert.ok(!toHut.context.text.includes(SAID.slice(0, 30)), 'no commentary in the narrator\'s facts');
        await answer(g, 'He reaches the collapsed tally hut; beams lie across the floor.', { expected: { 1: { arrived: true, at: hut, with: null } }, deltas: [] });
        assert.equal(g.state().quests[seal.id].latched.o1.at, hut);
        await act(g, '*I take 1 gold coin from the rubble*', { type: 'take', object: { new: '1 gold coin' }, qty: null, quote: 'I take 1 gold coin from the rubble' });
        await answer(g, 'Among the rubble lies a brass survey seal; he pockets it with the coin.', { expected: { 1: { taken: true } }, deltas: [OBJ('brass survey seal', 'pc', { anchor: ref })] });
        s = g.state();
        assert.equal(s.anchors[seal.anchors.thing].bound?.self?.ref, ref, 'found and bound to its anchor');
        assert.deepEqual(s.objects[ref].holder, { loc: hut }, 'never his by a TAKE of something else (E12-01/C.4)');

        // ---- 5. the desk: the hunt in full, the contract v2 at his explicit choice of its partial tier, in one reply
        const coin = sheet(g).gold;
        await act(g, 'I walk back to the Guild hall and turn in the wolf hunt, and settle only the part of the seal contract I did.', GO(HALL, 'I walk back to the Guild hall'),
            { type: 'quest.turn_in', quest: hunt.id, quote: 'turn in the wolf hunt' }, { type: 'quest.turn_in', quest: seal.id, partial: true, quote: 'settle only the part of the seal contract I did' });
        const SETTLE = { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [{ seq: 2, type: 'enter', who: clerk, evidence: 'Maren checks the slips', scene: HALL }] };
        const settledOnce = (label) => {
            const st = g.state();
            assert.deepEqual([st.quests[hunt.id].status, st.quests[seal.id].status, st.quests[seal.id].result], ['completed', 'completed', 'partial'], label);
            const paid = active(g, 'coin.changed').filter((e) => /^Guild payout: /.test(e.d.why || '')).map((e) => [e.d.why.slice(14), e.d.delta]);
            assert.deepEqual(paid.map(([title]) => title).sort(), [hunt.title, seal.title].sort(), `${label}: each contract paid once`);
            assert.equal(paid.find(([title]) => title === seal.title)[1], terms.partial.pay_gold, `${label}: the partial amount fixed at publication`);
            assert.equal(st.entities.pc.sheet.gold - coin, paid.reduce((n, [, d]) => n + d, 0), `${label}: what was paid is his`);
            assert.equal(active(g, 'xp.changed').filter((e) => e.d.quest === seal.id).length, 1, `${label}: the tier's XP once`);
            assert.equal(active(g, 'quest.status').filter((e) => e.d.id === seal.id && e.d.to === 'completed' && e.d.result === 'partial').length, 1, `${label}: settled once`);
            assert.deepEqual(st.objects[ref].holder, { loc: hut }, `${label}: a partial settlement takes no thing (O8-A)`);
        };
        await answer(g, 'He walks back to the hall; Maren checks the slips and counts out his pay.', SETTLE);
        settledOnce('settled');
        const settled = g.state();
        // regenerate: no planner call, the settlement once
        g.chat.pop();
        // Arch-P3/4 (§13.4.2): the settlement was the reply's (status active without it) → the GO with its dependent turn-ins is
        // coupled travel: the arrival and both settlements are booked with the player's turn, once, before the narration
        settledOnce('the player turn alone (coupled travel)');
        const again = await only(g, [], () => prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm }));
        assert.equal(again.action, 'context');
        await answer(g, 'Back at the hall, Maren checks both slips and pays him.', SETTLE);
        settledOnce('regenerated');
        assert.deepEqual(g.state(), settled);
        // swipe and back
        const reply = g.chat.length - 1;
        await only(g, [], () => prepareGenerationAsync(g.chat, content, { type: 'swipe', settings: { planner: true }, llm: g.llm }));
        await swipe(g, reply, 'Maren stamps both slips as he comes in and pays.', SETTLE);
        settledOnce('swiped');
        g.chat[reply].swipe_id = 0;
        g.chat[reply].mes = g.chat[reply].swipes[0];
        g.chat[reply].extra = structuredClone(g.chat[reply].swipe_info[0].extra);
        onSwipedV4(g.chat, reply);
        settledOnce('swiped back');

        // ---- 6. a merchant raises his price in the same encounter: the new price is his offer (Nutzertest D2, ENT-429;
        // until D2 "PRICE STANDS", S13/GPT-282-03); part of the lot bought at the price he accepts
        await act(g, 'I walk over to the Alderwatch Chandlery.', GO({ new: 'Alderwatch Chandlery' }, 'I walk over to the Alderwatch Chandlery'));
        await answer(g, 'Alaric enters the Alderwatch Chandlery. Tam, the chandler, nods.', { expected: { 1: { arrived: true, at: SHOP, with: null } },
            deltas: [{ seq: 2, type: 'person.new', ref: 'Tam', name: 'Tam', role: 'chandler', desc: ['chandler'], present: true, relevant: true, band: 'SHORT', scene: SHOP }] });
        const tam = who(g, 'Tam');
        await act(g, 'What do you have for the road?');
        await answer(g, 'Tam sets three bottles on the counter. "9 gold for the bottles of lamp oil."',
            { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: tam, lines: [LINE('bottles of lamp oil', 9, '9 gold', 3)] }] });
        let offer = Object.values(g.state().offers).find((o) => o.seller === tam && !o.bid && o.status === 'open');
        await act(g, 'Is that your best price?');
        const raised = await answer(g, 'Tam grins. "15 gold for the bottles of lamp oil, now."',
            { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: tam, lines: [LINE('bottles of lamp oil', 15, '15 gold', 3)] }] });
        assert.doesNotMatch((raised.record.system || []).join('\n'), /PRICE STANDS/);
        const standing = Object.values(g.state().offers).filter((o) => o.seller === tam && !o.bid && o.status === 'open');
        assert.deepEqual(standing.map((o) => o.lines[0].price_gold), [15], 'D2: the new price is the offer');
        assert.notEqual(g.state().offers[offer.id].status, 'open', 'the old position was repriced');
        const old = offer;
        offer = standing[0];
        const lot = offer.lines[0].id;
        const purse = sheet(g).gold;
        const before = g.state();
        const BUY2 = 'I buy two of the bottles of lamp oil.';
        await act(g, BUY2, { type: 'offer.accept', offer: offer.id, lines: [lot], qty: 2, quote: BUY2 });
        assert.match(outcomeOf(g).actions[0], /ACCEPTS the offer — 2 bottles of lamp oil for 10 gold/);
        await answer(g, 'Tam wraps two bottles and takes 10 gold.');
        assert.equal(sheet(g).gold, purse - 10);
        void old;
        assert.deepEqual(oil(g.state()), [[2, 2]]);
        // the purchase message edited: refolded from its words, the new plan books once
        const input = g.chat.length - 2;
        const BUY1 = 'I buy one of the bottles of lamp oil.';
        g.chat[input].mes = BUY1;
        onEditedV4(g.chat, input, content);
        assert.deepEqual(g.state(), before, 'the edited message is unplayed');
        nextPlan(g, BUY1, { type: 'offer.accept', offer: offer.id, lines: [lot], qty: 1 });
        const edited = await only(g, ['plan'], () => prepareGenerationAsync(g.chat, content, { type: 'swipe', settings: { planner: true }, llm: g.llm }));
        assert.match(block(edited.context?.text, 'TRADE HERE NOW'), /bottles of lamp oil: [^·]+ · 2 left, 10 gold for them/);
        await swipe(g, input + 1, 'Tam wraps one bottle and takes 5 gold.', { expected: {}, deltas: [] });
        assert.equal(sheet(g).gold, purse - 5, 'the edited purchase, once');
        assert.deepEqual(oil(g.state()), [[1, 1]]);
        assert.deepEqual(active(g, 'transaction.completed').filter((e) => e.d.offer === offer.id).map((e) => [e.d.units, e.d.gold]), [[[1], 5]]);

        // ---- 7. save and load: the JSON round trip folds to the same state; play continues from it
        const live = g.state();
        g.chat = JSON.parse(JSON.stringify(g.chat));
        assert.deepEqual(g.state(), live, 'saved and loaded');
        assert.deepEqual(Validate.validateState(g.state(), content), []);
        await act(g, 'I walk back to the Guild hall.', GO(HALL, 'I walk back to the Guild hall'));
        const back = await answer(g, 'He walks back to the Guild hall.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
        assert.deepEqual(ruled(back), []);
        assert.equal(g.state().scene.at, HALL);

        // ---- 8. the whole chat, and the cost
        whole(g, 'r282_campaign');
        // .303: the HUD fight's commentary is the one call beside them (its local round with a beat in "adaptive")
        assert.deepEqual([...new Set(g.log)].sort(), ['comment', 'extract', 'plan'], 'no repair, no other call');
        assert.equal(g.log.filter((x) => x === 'board').length, 0, 'the engine posts the board: no model call for it (research 09)');
    });
});
