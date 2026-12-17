// .281 Etappe 8 – F5a Teil B (Fachplan F §3.3.4, §3.3.2, §3.5, §3.8, Ergänzungen 01.12.2026; Fable .279 V6, W14;
// GPT-DQ-07/ENT-352; Wirtschaftsreview B1, B15, U4, U5, U6/ENT-354ff.; ENT-324, ENT-331): the one person selection of
// the narrator's block and the protected situational mandatory fields. One test per cause and protective boundary:
//   KONTEXT_PERSONENAUSWAHL (V6, W14): one selection in place of the channels for people who are not here: each person
//     one representation (a person named while elsewhere: the NAMED card and the NOT HERE guard, no KNOWN PEOPLE line;
//     a companion away: the AWAY line, no NOT HERE; an arrival: its card); the cards of the scene in relevance order;
//     the continuity lines are built only for the people kept (until .280: for every named absent person, then three
//     kept), with the same people and lines as before.
//   PERSPEKTIVE (§3.5): only people Alaric knows by a name, by that name; one he never got a name of is in no channel;
//     a secret fact and a memory a person cannot attribute stay as they were (nothing hidden becomes visible).
//   PFLICHTANGABEN (GPT-DQ-07, ENT-352; ENT-354, ENT-360, ENT-361, ENT-362): the encounter standing here, the level's
//     instance and the ways (Dungeon), the foes (fight), the current trade positions with what is left, the
//     counterparty, a bid as one package and his limits (trade), the learning source of a manual and the arrows he
//     carries: class P, never displaced (a flexible budget and a rules allowance of 0); an expired roster and a closed
//     offer or bought-up position are none of it.
// No model is called. "until .280" marks a case red on 502b4c76 (the same file run there; BUILD_281_ETAPPEN.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, turnBlock } from '../../src/host.js';
import { turnContext } from '../../src/engine.js';
import { buildContext } from '../../src/context.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { resolveCommands } from './adapted/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog } from '../../src/v4/catalog.js';
import { loadRun } from '../../tools/replay/replay.mjs';
import { normText } from '../../src/util.js';
import * as K from '../../src/knowledge.js';
import { campaign, say, walk, delve, hero, living, inject, CATA } from './patch8_lib.js';

const CS = await import('../../src/context_sources.js').catch(() => ({})); // absent on 502b4c76
const content = await loadProductContent();
const user21 = zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276_full.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const at = (n) => structuredClone(foldChat(user21, n).state);
const DORAN = 'npc.doran', BRENNA = 'npc.brenna', SERA = 'npc.sera', TAM = 'npc.tam';
const ctx = (s, input, more = {}) => turnContext(structuredClone(s), content, { input, lastReply: '', budget: 2400, ...more });
const blockOf = (text, head) => text.split('\n\n').find((b) => b.startsWith(head)) || '';
const lineOf = (text, head) => text.split('\n').find((l) => l.startsWith(head)) || '';

// ------------------------------------------------------------------------------------------------ the person selection
test('KONTEXT_PERSONENAUSWAHL: one selection, one representation per person: named while elsewhere = the NAMED card with the NOT HERE guard, no KNOWN PEOPLE line; the freed slots go to the next people; the old packing keeps its channels', () => {
    const hall = at(78); // the Guild hall after the second turn-in: the four of the Glimmerdeep party left his party, the clerk here
    const input = 'Where is Doran now? I miss Tam.';
    const v2 = ctx(hall, input), old = ctx(hall, input, { contextPlan: false });
    const people = v2.diagnostics.people;
    assert.ok(people, 'v2 names its selection');
    assert.equal(new Set(people.map((p) => p.id)).size, people.length, 'each person once');
    const of = (id) => people.find((p) => p.id === id);
    assert.deepEqual([of(DORAN).level, of(DORAN).source, of(DORAN).notHere], ['card', 'named', true]);
    assert.deepEqual([of(TAM).level, of(TAM).source], ['card', 'named']);
    const known = blockOf(v2.text, 'KNOWN PEOPLE');
    for (const id of [DORAN, TAM]) assert.ok(!known.includes(`[${id}]`), `${id}: no second representation`);
    assert.ok(known.includes(`[${BRENNA}]`) && known.includes(`[${SERA}]`), 'the freed slots go to the next people he knows');
    // the card carries what the line added: where Alaric last witnessed him; the guard of location stays mandatory
    const named = blockOf(v2.text, 'NAMED, NOT PRESENT');
    assert.match(named.split('\n• ')[1], /\n {2}last witnessed at Adventurers' Guild hall, Glassmere \(minute \d+, historical\)/);
    // .282 K11 (E8-06): Tam (three letters, his whole known name) has the NOT HERE guard too (until .282 Doran only)
    assert.match(lineOf(v2.text, 'NOT HERE — '), /^NOT HERE — Doran, Tam: he speaks of them from where he is/);
    assert.ok(v2.diagnostics.delivered.some((x) => x.name === 'where' && x.klasse === 'P'));
    // the social share of Kanon C-F2-B stays the orientation inside the new budget (diagnosed, never a cut)
    assert.equal(v2.diagnostics.profile, 'guild');
    assert.deepEqual([v2.diagnostics.social.orientation, v2.diagnostics.social.over], [180, v2.diagnostics.social.used > 180]);
    // ids only in the diagnosis
    for (const p of people) assert.deepEqual(Object.keys(p).filter((k) => !['id', 'level', 'source', 'why', 'notHere'].includes(k)), []);
    // the old packing (switch off) as until .280: Doran in three channels
    assert.ok(blockOf(old.text, 'KNOWN PEOPLE').includes(`[${DORAN}]`) && blockOf(old.text, 'NAMED, NOT PRESENT').includes(`[${DORAN}]`) && lineOf(old.text, 'NOT HERE — ').includes('Doran'));
    // an arrival has its line only (user21 #75: the clerk known at the hall he goes to; Arch-Paket 2: the PEOPLE OF line of
    // PLAYER ACTIONS, until then the arrival card)
    const arrival = turnBlock(user21, 75, content, {}).context.diagnostics;
    assert.deepEqual(arrival.arrivalNpcIds, ['npc.clerk']);
    assert.deepEqual(arrival.people.filter((p) => p.id === 'npc.clerk').map((p) => p.source), ['resolved']);
});

test('KONTEXT_PERSONENAUSWAHL: a companion who waits elsewhere has the AWAY line and no NOT HERE besides; a word of their name in his message is enough for it', () => {
    const s = at(42); // the four companions with him in the Glimmerdeep Grotto
    const gallery = s.scene.at;
    s.scene.present = s.scene.present.filter((id) => id !== BRENNA);
    Object.assign(s.party.members[BRENNA], { mode: 'wait', at: gallery, lastSeen: { at: gallery, minute: s.clock.minute - 20 } });
    const input = 'Is Brenna still holding the stair?';
    const v2 = ctx(s, input), old = ctx(s, input, { contextPlan: false });
    assert.match(v2.text, /^AWAY — Brenna \[npc\.brenna\] · waits at /m);
    assert.doesNotMatch(lineOf(v2.text, 'NOT HERE — '), /Brenna/, 'one representation: the AWAY line');
    assert.deepEqual(v2.diagnostics.people.filter((p) => p.id === BRENNA).map((p) => [p.level, p.source]), [['short', 'companions']]);
    assert.ok(/^AWAY — Brenna/m.test(old.text) && /NOT HERE — Brenna/.test(old.text), 'until .280 (and with the switch off): both');
    // not spoken of: nothing of her
    assert.doesNotMatch(ctx(s, 'Hm.').text, /AWAY — |NOT HERE — Brenna/);
});

test('KONTEXT_PERSONENAUSWAHL: the cards of a scene come in the selection\'s order (the addressed and acting first, then by relevance), the same cards as the old packing', () => {
    const s = at(42);
    const input = 'Sera, what do you see ahead?';
    const v2 = ctx(s, input, { budget: 6000 }), old = ctx(s, input, { budget: 6000, contextPlan: false });
    const ids = (t) => blockOf(t, 'ACTIVE SCENE').split('\n').filter((l) => l.startsWith('• ')).map((l) => /\[([^\]]+)\]/.exec(l)[1]);
    assert.deepEqual([...ids(v2.text)].sort(), [...ids(old.text)].sort());
    const order = v2.diagnostics.people.map((p) => p.id);
    assert.deepEqual(ids(v2.text), order.filter((id) => ids(v2.text).includes(id)));
    assert.equal(order[0], SERA, 'the addressed first');
});

// the continuity scoring of .280 (src/knowledge.js npcContinuity at 502b4c76): history, shared history and text of every
// named absent person, then three kept. The oracle for "the same people and lines as before"
function oldContinuity(state, scan = '') {
    const words = (text) => new Set(normText(text || '').split(/[^a-z0-9]+/).filter((w) => w.length >= 4));
    const places = new Set();
    for (let id = state.scene.at, seen = new Set(); id && !seen.has(id); id = state.places?.[id]?.parent) {
        seen.add(id);
        const p = state.places?.[id];
        if (p && !['realm', 'region', 'settlement'].includes(p.kind)) for (const w of words(p.name)) places.add(w);
    }
    const nameWords = (text) => normText(text).match(/[\p{L}\p{N}]+/gu) || [];
    const query = ` ${nameWords(scan).join(' ')} `;
    const properWords = (text) => new Set((String(text || '').match(/[\p{L}\p{N}]+/gu) || []).filter((w) => /^\p{Lu}/u.test(w)).map(normText));
    const called = properWords(scan);
    const people = Object.values(state.entities).filter((e) => e.kind === 'npc' && e.name);
    const frequency = new Map();
    for (const e of [...people, state.entities.pc].filter(Boolean)) for (const word of new Set(nameWords(e.known_name ?? e.name))) frequency.set(word, (frequency.get(word) || 0) + 1);
    return people.filter((e) => e.known_name !== '' && !state.scene.present.includes(e.id)).map((e) => {
        const label = e.known_name ?? e.name;
        const name = nameWords(label);
        const history = state.memories.filter((m) => (m.witnesses || m.seen || m.who || []).includes('pc') && [...(m.who || []), ...(m.about || []), ...(m.witnesses || [])].includes(e.id));
        const full = name.length && query.includes(` ${name.join(' ')} `);
        const short = name.length > 1 && name.some((w) => w.length >= 3 && frequency.get(w) === 1 && called.has(w) && history.some((m) => properWords(String(m.text || '').split(label).join(' ')).has(w)));
        const local = history.some((m) => [...words(m.place)].some((w) => places.has(w)));
        const last = history.at(-1);
        const facts = K.currentFacts(state, (f) => f.s === e.id && f.visibility !== 'secret' && ['status', 'bindings', 'plans', 'residence'].includes(f.p)).slice(-4);
        const h = K.sharedHistory(state, e.id);
        const together = K.historyText(state, e.id, h, { form: 'short' });
        const moment = h.lastPersonal || history.filter((m) => K.isMeaningful(m) && (m.kind !== 'combat' || !together)).at(-1);
        return { id: e.id, score: full ? 3 : short ? 2 : local ? 1 : 0, salience: K.salience(state, e.id),
            text: `${label} [${e.id}] — NOT PRESENT; last witnessed at ${last?.place || 'unknown place'}${last ? ` (minute ${last.minute}, historical)` : ''}. ${facts.map((f) => `${f.p}: ${f.o}`).join('; ')}${together ? `; shared with Alaric: ${together}` : ''}${moment ? `; remembers: ${K.memoryText(state, moment, e.id)}` : ''}` };
    }).filter((x) => x.score).sort((a, b) => b.score - a.score || b.salience - a.salience).slice(0, 3);
}
/** A hall with many people he met there (each a continuity candidate by history here), as a long campaign has them. */
function crowded(n = 60) {
    const s = at(78);
    for (let i = 0; i < n; i++) {
        const id = `npc.extra_${i}`;
        s.entities[id] = { id, kind: 'npc', name: `Extra${i} Holloway${i}`, status: 'alive', descriptors: ['local'], at: s.scene.at };
        s.memories.push({ id: `m.extra.${i}`, turn: i % 20, minute: 100 + i, text: `{pc} traded words with Extra${i} at the counter`, who: ['pc', id], witnesses: [id], seen: [id], place: "Adventurers' Guild hall, Glassmere", importance: i % 3 ? 5 : 6, kind: 'narrated' });
    }
    return s;
}
/** Counts the shared histories built on this state (each reads its quests once). */
function counting(s) {
    let n = 0;
    s.quests = new Proxy(s.quests, { ownKeys(t) { n += 1; return Reflect.ownKeys(t); } });
    return () => n;
}

test('KONTEXT_PERSONENAUSWAHL (V6): first ranked by cheap features, then the lines of the kept only: the same people and lines as before; the cost is the candidates\' (until .280: a history for every named absent person)', () => {
    const states = [[at(25), user21[25].mes], [at(49), user21[49].mes], [at(78), 'Where is Doran now? I miss Tam.'], [at(78), 'Brenna and Sera, I think of them.'], [crowded(), 'Hm.'], [crowded(), 'Extra7 Holloway7, are you around?']];
    const birta = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/continuity211_absent_birta_b17.json.gz', import.meta.url))));
    states.push([structuredClone(birta.state), birta.input]);
    for (const [s, scan] of states) {
        assert.deepEqual(K.npcContinuity(s, scan), oldContinuity(s, scan), scan);
        // salience from the one pass is the person's salience
        const index = K.personIndex ? K.personIndex(s) : null;
        for (const e of Object.values(s.entities).filter((x) => x.kind === 'npc')) assert.equal(K.salience(s, e.id, index), K.salience(s, e.id), e.id);
    }
    // the cost: a shared history (and text) for the three kept, not for the sixty candidates
    const s = crowded(), built = counting(s);
    const kept = K.npcContinuity(s, 'Hm.');
    assert.equal(kept.length, 3);
    assert.ok(built() <= 3, `until .280: ${built()} histories built for 3 lines`);
    const old = crowded(), all = counting(old);
    oldContinuity(old, 'Hm.');
    assert.ok(all() > 60, 'the .280 scoring builds one for every named absent person');
    // the selection of a whole turn builds no more than its lines
    const sel = crowded(), n = counting(sel);
    const r = K.selectPeople(sel, { input: 'Hm.', lastReply: '' });
    assert.equal(r.known.length, 3);
    assert.ok(n() <= 3, `${n()}`);
    // W14: the fields of the shared history nobody read are gone; the person's own flight stays (GPT-278-03)
    const h = K.sharedHistory(at(42), DORAN);
    for (const k of ['viewer', 'agreements']) assert.ok(!(k in h), k);
    if (h.fights) { assert.ok(!('lastMinute' in h.fights)); assert.ok('ownFled' in h.fights); }
});

// ------------------------------------------------------------------------------------------------ perspective
test('PERSPEKTIVE (§3.5): people only by the name Alaric knows; one he never got a name of is in no channel; nothing secret or unattributable shows', () => {
    const s = at(78);
    // the story has said only "Doran"; his full record name is more
    Object.assign(s.entities[DORAN], { name: 'Doran Vell', known_name: 'Doran' });
    // a person he met but whose name the story never said, though the record has one
    s.entities['npc.hesk'] = { id: 'npc.hesk', kind: 'npc', name: 'Hesk Marrow', known_name: '', status: 'alive', descriptors: ['grey clerk'], at: 'loc.glassmere' };
    s.memories.push({ id: 'm.hesk', turn: 3, minute: 200, text: 'A grey clerk stamped a form for {pc}', who: ['pc', 'npc.hesk'], witnesses: ['npc.hesk'], seen: ['npc.hesk'], place: "Adventurers' Guild hall, Glassmere", importance: 6, kind: 'narrated' });
    // a secret plan of Brenna's
    applyEvent(s, { t: 'fact.asserted', d: { fact: { id: 'f.brenna.plans.secret', s: BRENNA, p: 'plans', o: 'leaving Glassmere for good', visibility: 'secret', since: { turn: s.turn, minute: s.clock.minute } } } });
    applyEvent(s, { t: 'fact.asserted', d: { fact: { id: 'f.brenna.residence', s: BRENNA, p: 'residence', o: 'the river quarter', visibility: 'public', since: { turn: s.turn, minute: s.clock.minute } } } });
    const input = 'Where is Doran? And Hesk, the old clerk, and Marrow?';
    const v2 = ctx(s, input);
    assert.match(lineOf(v2.text, 'NOT HERE — '), /^NOT HERE — Doran(?::| \()/, 'until .280: "NOT HERE — Doran Vell" (a name he does not know)');
    assert.doesNotMatch(v2.text, /Doran Vell|Vell\b/, 'his unknown surname nowhere');
    assert.ok(!v2.diagnostics.people.some((p) => p.id === 'npc.hesk'), 'until .280: NOT HERE named the person he never got a name of');
    assert.doesNotMatch(v2.text, /Hesk/);
    assert.doesNotMatch(v2.text, /leaving Glassmere for good/, 'a secret fact is no continuity');
    assert.match(blockOf(v2.text, 'KNOWN PEOPLE'), /Brenna \[npc\.brenna\] — NOT PRESENT; [^\n]*residence: the river quarter/, 'her public one is (the control)');
    // a memory the person cannot attribute stays theirs: "the stranger" on Doran's card (he never learned the name)
    assert.doesNotMatch(blockOf(v2.text, 'NAMED, NOT PRESENT'), /\bAlaric (?:set|met|traded)\b/);
});

// ------------------------------------------------------------------------------------------------ mandatory fields
const NONE = { contextBudget: 0, rulesBudget: 0 };
const isP = (c, name) => c.diagnostics.delivered.some((x) => x.name === name && x.klasse === 'P');

test('PFLICHTANGABEN (GPT-DQ-07, ENT-346, ENT-352): in a Dungeon the encounter standing here (its roster, HP), the level\'s instance and the ways are mandatory, never displaced; an expired individual is no part of them', async () => {
    const was = content.rules.pulse.force;
    content.rules.pulse.force = { open: false };
    try {
        const g = await campaign(content);
        hero(g);
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        await delve(g, 'First gallery');
        const ids = living(g).run.floors[1].slots.find((x) => x.id === 'bones').entities;
        let s = g.state();
        for (let i = 0; i < 8 && s.entities[ids[0]].status !== 'dead'; i++) {
            await say(g, '*I use mage.flame_lance on it*', { type: 'use_skill', skill: 'mage.flame_lance', target: ids[0], quote: 'I use mage.flame_lance on it' });
            // in the fight: the foes are mandatory (the combat block), also with nothing flexible
            if (g.state().encounter) {
                const fight = turnBlock(g.chat, g.chat.length - 1, content, NONE).context;
                assert.ok(fight.diagnostics.delivered.some((x) => x.name === 'combat' && (fight.diagnostics.v !== 2 || x.klasse === 'P')) && /COMBAT (?:ACTIVE|STARTING)/.test(fight.text));
            }
            await g.reply('The fight goes on.', { expected: {}, deltas: [] });
            s = g.state();
        }
        for (let i = 0; i < 8 && s.encounter; i++) { await say(g, '*I run away*', { type: 'flee', quote: 'I run away' }); await g.reply('He runs.', { expected: {}, deltas: [] }); s = g.state(); }
        const survivors = ids.filter((id) => s.entities[id].status !== 'dead');
        assert.ok(survivors.length && !s.encounter);
        await say(g, '*I catch my breath and look around*', { type: 'other', what: 'look around', quote: 'I catch my breath and look around' });
        const u = g.chat.length - 1;
        for (const settings of [NONE, { contextPlan: false, budget: 0 }]) {
            const c = turnBlock(g.chat, u, content, settings).context;
            const line = lineOf(c.text, 'ENCOUNTER STANDING HERE');
            assert.ok(survivors.every((id) => line.includes(id) && line.includes(`${g.state().entities[id].profile.hp} HP`)), `until .280: the narrator is not told who stands here\n${c.text.slice(0, 400)}`);
            assert.match(c.text, /LEVEL 1 \(the engine's, cycle 1\)/);
            assert.match(c.text, /WAYS FROM HERE/);
            if (settings.contextPlan !== false) { assert.ok(isP(c, 'dungeon')); assert.ok(!c.diagnostics.dropped.some((x) => x.name === 'dungeon')); }
        }
        // an expired individual (its level instance renewed) stands nowhere: no roster, no danger
        inject(g, survivors.map((id) => ({ t: 'entity.updated', d: { id, set: { expired: { dungeon: CATA, instance: 'l1c1', cycle: 2, turn: g.state().turn, minute: g.state().clock.minute } } } })));
        assert.doesNotMatch(turnBlock(g.chat, u, content, NONE).context.text, /ENCOUNTER STANDING HERE/);
    } finally { content.rules.pulse.force = was; }
});

// a trade at the Guild hall of the finance fixture (Tam the crateman), as tests/v4/r281_trade.test.js plays it
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records;
const TAMC = R[99].commands[0].to;
const TOTAL = (quote) => ({ basis: 'total', quote });
const L = (what, gold, words, qty = 1) => ({ what, kind: 'goods', service: null, qty, price_gold: gold, said: `${words} for the ${what}`, phase: 'firm', condition: null, pricing: TOTAL(words), equipment: false });
const hallState = () => { const s = structuredClone(R[99].state); s.entities.pc.sheet.gold = 200; return s; };
const next = (s) => { s.turn += 1; return s; };
function playTurn(s, message, commands) {
    const g = guardCommands(message, commands, guardContext(s, content, buildCatalog(s, content, { known: true, c: true })));
    const ctx = resolveCommands(s, content, g.kept, (e) => applyEvent(s, e), { c: true, msg: 600, text: message });
    s.last = { ...(s.last || {}), input: message, outcome: { auth: ctx.auth, conditionals: ctx.conditionals, expected_keys: ctx.expectedKeys, resolutions: ctx.resolutions, booked: ctx.booked, c: true, actions: ctx.actions, kind: 'v4' } };
    return s;
}
const tradeCtx = (s, input, settings = NONE) => buildContext(structuredClone(s), content, { input, lastReply: '', outcome: s.last?.outcome, situations: ['trade'], budget: settings.contextBudget, rulesBudget: settings.rulesBudget });

test('PFLICHTANGABEN (Wirtschaft B1, B15, U4, U5, U6; ENT-354, ENT-360, ENT-361): the trade here now is mandatory: each current position with what is left of it and its price, the counterparty, his limit; a bought-up position or a closed offer is no purchase option', () => {
    // a lot of three bottles, two of it bought: one left (until .280 the narrator was told the lot as first offered)
    const s = next(applyWorld(hallState(), content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'offer', seller: TAMC, lines: [L('bottles of lamp oil', 9, '9 gold', 3)] }] }, { msg: 700, prose: 'Tam sets three bottles on the crate. "9 gold for the bottles of lamp oil."' }).state);
    const o = Object.values(s.offers).filter((x) => x.seller === TAMC && !x.bid).at(-1);
    playTurn(s, 'I buy two of them.', [{ seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty: 2, quote: 'I buy two of them.' }]);
    next(s);
    let c = tradeCtx(s, 'And the last one?');
    const trade = blockOf(c.text, 'TRADE HERE NOW');
    assert.ok(trade, 'until .280: no record of the trade here for the narrator');
    assert.equal(s.offers[o.id].lines[0].sold, 2);
    assert.match(trade, /RECORDED GOODS: bottles of lamp oil: [^·]+ · 1 left, 3 gold for them — offered by .+\[npc\.[^\]]+\]/);
    assert.ok(isP(c, 'trade_open') && isP(c, 'price_contract'), 'mandatory, with a flexible budget and rules allowance of 0');
    // (Handel Stufe 3, R5: a limit binds only the message that names it – consentOf; nothing books from a later reply,
    // so the open request is told without it: no advance consent)
    playTurn(s, 'I buy a wedge of cheese for at most 5 gold.', [{ seq: 1, type: 'buy', what: 'wedge of cheese', from: TAMC, qty: null, max_gold: 5, any_price: false, quote: 'I buy a wedge of cheese for at most 5 gold', price_evidence: TOTAL('5 gold') }]);
    next(s);
    c = tradeCtx(s, 'Well?');
    assert.match(blockOf(c.text, 'TRADE HERE NOW'), /HIS OPEN TRADE DECISIONS HERE \(nothing changed hands yet\): to buy wedge of cheese from .+ · no price agreed/);
    // the last bottle bought: the position is gone (bought up), not a purchase option
    playTurn(s, 'I buy the last bottle.', [{ seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty: null, quote: 'I buy the last bottle.' }]);
    next(s);
    assert.equal(s.offers[o.id].status, 'accepted');
    assert.doesNotMatch(tradeCtx(s, 'Anything else?').text, /bottles of lamp oil: /);
    // a price list and a bid at the smith (R[123]): every open position with its counterparty, the bid as one package;
    // a declined price list is gone
    const smith = structuredClone(R[123].state);
    c = tradeCtx(smith, 'What do you have?');
    const t = blockOf(c.text, 'TRADE HERE NOW');
    assert.match(t, /RECORDED GOODS: fine F-Rank longsword: F weapon: ATK 14 · 1 for 140 gold; .+ — offered by .+\[npc\.npcsmith\]/);
    assert.match(t, /BID FOR HIS THINGS: 14 F-Rank Crystal Beetle Chitin Plate \(his\) · 4 gold for all of it, one package — bid by .+\[npc\.npcsmith\]/);
    applyEvent(smith, { t: 'offer.closed', d: { id: 'offer.t104.6', status: 'declined' } });
    assert.doesNotMatch(tradeCtx(smith, 'What do you have?').text, /fine F-Rank longsword/, 'a closed offer is no current position');
});

test('PFLICHTANGABEN (ENT-356, ENT-362): the learning source of a manual on offer and the arrows he carries (each unit once) are mandatory data', () => {
    // the Guild's stock of primers at the Glassmere hall (R[382]): what each teaches
    const guild = structuredClone(R[382].state);
    const t = blockOf(tradeCtx(guild, 'What primers do you keep?').text, 'TRADE HERE NOW');
    assert.match(t, /Primer of Strike: manual · F · teaches strike · 1 for 80 gold \(Guild stock\) *;/, 'until .280: the primers on offer were not in the block');
    // a stack of arrows he carries (bought or found): counted in his arrows, not as a second thing
    const s = at(78);
    const before = s.entities.pc.sheet.inventory.standard_arrow ?? 0;
    applyEvent(s, { t: 'object.created', d: { object: { id: 'obj.r281.arrows', name: 'standard arrow', template: 'standard_arrow', qty: 12, holder: { entity: 'pc' } } } });
    const c = ctx(s, 'I count my arrows.', NONE);
    assert.ok(isP(c, 'pc'));
    assert.match(c.text, new RegExp(`Arrows ${before + 12}\\b`), 'until .280: only the sheet\'s arrows');
    assert.doesNotMatch(lineOf(c.text, 'Carried: '), /standard arrow ×12/, 'not counted twice');
});

test('PFLICHTANGABEN: the register carries the situational fields in mandatory sources; the person sources render one level each', () => {
    assert.ok(CS.SITUATIONAL_FIELDS, 'until .280: no register');
    for (const [situation, fields] of Object.entries(CS.SITUATIONAL_FIELDS)) {
        for (const f of fields) {
            const src = CS.REGISTER.get(f.source);
            assert.ok(src, `${situation}.${f.id}: ${f.source} registered`);
            for (const p of Object.keys(CS.PROFILES)) assert.equal(CS.klasseOf(src, p), 'P', `${situation}.${f.id} in ${p}: never displaced`);
        }
    }
    assert.ok(CS.mandatoryFields('explore', ['dungeon', 'trade']).some((f) => f.id === 'encounter_standing_here') && CS.mandatoryFields('combat', ['trade']).some((f) => f.id === 'price_limit'));
    const levels = Object.values(CS.PERSON_LEVELS).flat();
    assert.equal(new Set(levels).size, levels.length, 'each source renders one level');
    for (const id of CS.PERSON_SOURCES.filter((x) => x !== 'party' && x !== 'roster')) assert.ok(levels.includes(id), id);
});
