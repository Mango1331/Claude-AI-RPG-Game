// .281 Etappe 13 – Siedlungseigenart G-K2 / I-P3 (Fachplan G §7.1, §14 TG25, §15; Fachplan I §5; Beleg 04 §2–§4, §6;
// ENT-155, ENT-200, ENT-221, ENT-290, ENT-295, ENT-304; Kanon E1-B organische Ortskenntnis):
//   - content: the character of the three start cities, and of Asterhall and Blackgate, as Beleg 04 §4 gives it, checked
//     as content (Beleg 04 §6 step 8); Crownheart, Cinder Throne and Thornheart are left out (open points, see
//     docs/BUILD_281_ETAPPEN.md Etappe 13)
//   - TG25, one joint projection and revision probe through the host path: one line only when he arrives from outside
//     (his first visit: the full line; a later arrival: the short form), the start city in the first story turn by its
//     short form (start knowledge counts as visited), nothing inside the settlement; stable by seed and id over regenerate,
//     swipe, reload and revision; the world the campaign books is the same without the character (no NPC, ware, price,
//     event or stored field of its own; an older campaign loads and plays on)
//   - a small context measurement: each line's tokens, the block's growth on the arrival turn, what gives way
// New mechanics: a target proof (no red probe on 502b4c76: neither the content field nor the source exist there). No
// model is called; the planner and the extractor are scripted (tests/v4/harness.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, readJson } from '../helpers.js';
import { validateSchema } from '../../src/validate.js';
import { Chat4 } from './harness.js';
import { say, GO, inject } from './patch8_lib.js';
import { rec, foldChat, turnBlock } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { settlementCharacter, settlementVisited, characterOccasion, characterLine, CHARACTER_VIEWS } from '../../src/v4/settlement.js';
import { REGISTER, capOf, DEFAULT_FLEX_BUDGET } from '../../src/context_sources.js';
import { mixedIndex } from '../../src/rng.js';
import { estimateTokens } from '../../src/util.js';

const content = await loadProductContent();
// the same content without any settlement character (the comparison of the world it books and of the block's growth)
const bare = { ...content, locations: new Map([...content.locations].map(([id, l]) => { const { character, ...rest } = l; return [id, rest]; })) };
const ASHBRIDGE = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const BLACKGATE = 'loc.blackgate';
const WITH_CHARACTER = ['loc.alderwatch', 'loc.glassmere', 'loc.ashbridge', 'loc.asterhall', 'loc.blackgate'];

/** A product campaign (planner path) in Ashbridge; organicPlaces: the world he has not learned of yet stays unknown. */
async function start(c, { organicPlaces = true } = {}) {
    const g = new Chat4(c, { greeting: ASHBRIDGE, planner: true, organicPlaces });
    await g.player('Mage');
    await g.player('Flame Lance + Focused Ward');
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    return g;
}
const lines = (r) => (r.context?.text || '').split('\n').filter((l) => l.startsWith('SETTLEMENT —'));
const short = (name, ch) => `SETTLEMENT — ${name}. Landmark: ${ch.landmark}. Custom: ${ch.custom}. Use where the story has not already shown otherwise.`;
const arriveAt = (g, at, prose) => g.reply(prose, { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
const regenerate = (g) => prepareGenerationAsync(g.chat, g.content, { type: 'regenerate', settings: { planner: true }, llm: g.llm });

// ------------------------------------------------------------------------------------------------ content
test('G-K2 content: the character of Beleg 04 §4 for the three start cities, Asterhall and Blackgate, as checked content', async () => {
    const trades = new Set(content.rules.settlements.trades.map((t) => t.key));
    const FIELDS = new Set(['purpose', 'specialty', 'landmark', 'custom', 'trades', 'institutions', 'site', 'pressures', 'on_adventurers']);
    assert.deepEqual([...content.locations.values()].filter((l) => l.character).map((l) => l.id), WITH_CHARACTER);
    // the start cities first (ENT-200, ENT-290): all three carry it
    for (const id of content.start.start_locations) assert.ok(settlementCharacter(content, id), id);
    for (const id of WITH_CHARACTER) {
        const ch = content.locations.get(id).character;
        // stable character only: no person, ware, price or specialist (G-M3 later; ENT-221)
        for (const k of Object.keys(ch)) assert.ok(FIELDS.has(k), `${id}: field ${k}`);
        assert.ok(ch.specialty && (ch.landmark || ch.custom), `${id}: specialty and a landmark or a custom`);
        for (const t of ch.trades || []) assert.ok(trades.has(t), `${id}: ${t} is no trade of the engine`);
        assert.ok(CHARACTER_VIEWS.includes(ch.on_adventurers), `${id}: on_adventurers`);
        assert.ok(ch.pressures.length >= 2 && ch.pressures.length <= 3, `${id}: 2–3 seeds`);
        for (const v of Object.values(ch).flat()) assert.ok(typeof v === 'string' && v.length > 0 && v.length <= 140, `${id}: ${v}`);
    }
    // the content schema (tests/unit/content.test.js validates lore.json with it) rejects what Beleg 04 §6 rules out
    const schema = await readJson('schemas/lore.schema.json');
    const lore = await readJson('content/lore.json');
    assert.deepEqual(validateSchema(lore, schema), []);
    const bad = structuredClone(lore);
    const ash = bad.locations.find((l) => l.id === 'loc.ashbridge').character;
    Object.assign(ash, { npc: 'Tanner Hob', trades: ['eel_market'], on_adventurers: 'hated' });
    delete ash.specialty; delete ash.landmark; delete ash.custom;
    const errors = validateSchema(bad, schema).join('\n');
    for (const why of [/unexpected property "npc"/, /eel_market/, /hated/, /specialty/, /anyOf|landmark|custom/]) assert.match(errors, why);
    // left out (open points): no character, nothing read for them
    for (const id of ['loc.crownheart', 'loc.cinder_throne', 'loc.thornheart']) assert.equal(settlementCharacter(content, id), null, id);
});

// ------------------------------------------------------------------------------------------------ TG25
test('TG25: one line on arrival (first visit full, later the short form, the start city short), none inside; stable over regenerate, swipe, reload and revision; the world is the same without it', async (t) => {
    const ash = content.locations.get('loc.ashbridge').character, bg = content.locations.get(BLACKGATE).character;
    const play = async (c) => {
        const g = await start(c);
        const seen = [];
        // 1. the first story turn on the verge of the start city: start knowledge counts as visited, its short form
        seen.push(lines(await say(g, '*I look around*')));
        await g.reply('He looks around the verge.');
        // 2. into the city: inside the settlement nothing (the verge is Ashbridge's)
        seen.push(lines(await say(g, '*I walk into the city*', GO('loc.ashbridge', 'I walk into the city'))));
        await arriveAt(g, 'loc.ashbridge', 'He walks through the gate.');
        // 3. Blackgate, known by report only: his first visit there, the full line
        inject(g, [{ t: 'place.updated', d: { id: BLACKGATE, set: { known: 'reported' }, report: { by: null, how: 'told', where: 'east, the garrison capital', turn: g.state().turn, minute: g.state().clock.minute } } }]);
        seen.push(lines(await say(g, '*I travel to Blackgate*', GO(BLACKGATE, 'I travel to Blackgate'))));
        // the events without their timing (an extraction's ms is the machine's, not the world's)
        return { g, seen, events: JSON.parse(JSON.stringify(g.chat.flatMap((m) => rec(m)?.events || []), (k, v) => (k === 'ms' ? undefined : v))) };
    };
    const { g, seen, events } = await play(content);
    // .282 K12c (E3-C, ENT-380): the start city once, compactly (specialty, landmark, custom), no first visit, no purpose,
    // pressure or view (until .282 the short form only); later arrivals keep the short form
    assert.deepEqual(seen[0], [`SETTLEMENT — Ashbridge, where his story begins: known for ${ash.specialty}. Landmark: ${ash.landmark}. Custom: ${ash.custom}. Use where the story has not already shown otherwise.`], 'the start city in the first story turn: its compact introduction, no first visit');
    assert.doesNotMatch(seen[0][0], /first visit|Often pressing|Adventurers are/);
    assert.deepEqual(seen[1], [], 'inside the settlement: no line');
    const before = g.state();
    assert.equal(before.places[BLACKGATE].known, 'reported');
    const pressure = bg.pressures[mixedIndex(`${before.rng.seed}:${BLACKGATE}:pressure`, bg.pressures.length)];
    const full = `SETTLEMENT — Blackgate, first visit: ${bg.purpose}. Known for ${bg.specialty}. Landmark: ${bg.landmark}. Custom: ${bg.custom}. Often pressing here: ${pressure}. Adventurers are needed here. Use where the story has not already shown otherwise.`;
    assert.deepEqual(seen[2], [full], 'the first arrival: one full line with one seed of its pressures');
    assert.deepEqual(characterOccasion(before, content, before.last.outcome), { town: BLACKGATE, first: true, why: 'arrival' });
    // the same turn rebuilt and regenerated: the same line (no roll, no event: the block is a projection)
    assert.deepEqual(lines(await regenerate(g)), [full], 'regenerate');
    assert.deepEqual(g.state(), before, 'building the block books nothing');
    // the arrival; a swipe takes it back (the visit with it) and the same turn gives the same full line again
    await arriveAt(g, BLACKGATE, 'He reaches the black-iron gate.');
    assert.equal(g.state().places[BLACKGATE].known, 'visited');
    assert.equal(settlementVisited(g.state(), BLACKGATE), true);
    g.chat.pop();
    assert.deepEqual(g.state(), before, 'swipe: the reply and its arrival discarded');
    assert.deepEqual(lines(await regenerate(g)), [full], 'still his first visit');
    await arriveAt(g, BLACKGATE, 'He reaches the black-iron gate at last.');
    const visits = g.chat.flatMap((m) => rec(m)?.events || []).filter((e) => e.t === 'place.updated' && e.d.id === BLACKGATE && e.d.set?.known === 'visited');
    assert.equal(visits.length, 1, 'the first arrival booked once');
    // reload: the saved chat folds to the same state; inside the town no line; nothing of the first visit again
    const live = g.state();
    g.chat = JSON.parse(JSON.stringify(g.chat));
    assert.deepEqual(g.state(), live, 'saved and loaded');
    const inside = await say(g, '*I look around the gate square*');
    assert.deepEqual(lines(inside), [], 'inside: no repetition');
    await g.reply('Soldiers drill by the gate.');
    // back to the start city from outside: its short form; and Blackgate again: its short form, never a second first visit
    const home = await say(g, '*I travel back to Ashbridge*', GO('loc.ashbridge', 'I travel back to Ashbridge'));
    assert.deepEqual(lines(home), [short('Ashbridge', ash)], 'the start city on a return');
    await arriveAt(g, 'loc.ashbridge', 'He is back on the stone bridge.');
    const again = await say(g, '*I travel to Blackgate again*', GO(BLACKGATE, 'I travel to Blackgate again'));
    assert.deepEqual(lines(again), [short('Blackgate', bg)], 'a later arrival: the short form');
    // revision: the folded state before the arrival reply knows Blackgate by report only: its first visit again
    const cut = g.chat.findIndex((m) => !m.is_user && m.mes === 'He reaches the black-iron gate at last.');
    const prior = foldChat(g.chat, cut).state;
    assert.deepEqual(characterOccasion(prior, content, prior.last.outcome), { town: BLACKGATE, first: true, why: 'arrival' }, 'a revision takes the visit with it');

    // the world it books is the same without the character: same events, same state (no NPC, ware, price, event, field)
    const plain = await play(bare);
    assert.deepEqual(plain.seen, [[], [], []], 'no character: no line');
    assert.deepEqual(plain.g.state(), before, 'the same state');
    assert.deepEqual(plain.events, events, 'the same events');

    // pure occasions: a halt on the road, a GO inside, an ordinary later turn: none
    const o = before.last.outcome;
    const halted = { ...o, auth: { ...o.auth, gos: o.auth.gos.map((x) => ({ ...x, stop: true })) } };
    assert.equal(characterOccasion(before, content, halted), null, 'a halt on the road: no arrival');
    const s = g.state();
    assert.equal(characterOccasion(s, content, { kind: 'v4', resolutions: [], auth: {} }), null, 'no GO after the first story turn: none');

    // an older campaign (the world known from its start): every settlement counts as visited, the short form, no migration
    const old = await start(content, { organicPlaces: false });
    await say(old, '*I look around*');
    await old.reply('He looks around.');
    assert.deepEqual(lines(await say(old, '*I travel to Blackgate*', GO(BLACKGATE, 'I travel to Blackgate'))), [short('Blackgate', bg)]);
    t.diagnostic(`TG25: start ${estimateTokens(seen[0][0])} tokens (short), first visit ${estimateTokens(full)}, later ${estimateTokens(lines(again)[0])}`);
});

// ------------------------------------------------------------------------------------------------ measurement
test('G-K2 context measurement: each line under its register cap; the block grows by the line alone; under pressure the line gives way, never mechanical context', async (t) => {
    const cap = capOf(REGISTER.get('settlement_character'), DEFAULT_FLEX_BUDGET);
    assert.equal(REGISTER.get('settlement_character').klasse, 'K');
    const rows = [];
    for (const id of WITH_CHARACTER) {
        const state = { rng: { seed: 7 }, places: { [id]: { id, name: content.locations.get(id).name, kind: 'settlement' } } };
        const full = estimateTokens(characterLine(state, content, { town: id, first: true }));
        const brief = estimateTokens(characterLine(state, content, { town: id, first: false }));
        assert.ok(full <= cap && brief < full, `${id}: ${full}/${brief} (cap ${cap})`);
        rows.push(`${content.locations.get(id).name} ${full}/${brief}`);
        // stable by id and seed: the content alone, one seed of its pressures per campaign seed (mixed reading: every
        // seed of the settlement occurs over campaign seeds)
        const picks = new Set();
        for (let seed = 1; seed <= 60; seed++) picks.add(characterLine({ ...state, rng: { seed } }, content, { town: id, first: true }).match(/Often pressing here: ([^.]+)\./)[1]);
        assert.equal(picks.size, content.locations.get(id).character.pressures.length, `${id}: every seed occurs`);
    }
    t.diagnostic(`tokens full/short: ${rows.join(' · ')}`);
    // the arrival turn of the probe: with and without the character, both packings; nothing else gives way
    const g = await start(content);
    await say(g, '*I look around*');
    await g.reply('He looks around the verge.');
    inject(g, [{ t: 'place.updated', d: { id: BLACKGATE, set: { known: 'reported' }, report: { by: null, how: 'told', where: 'east', turn: g.state().turn, minute: g.state().clock.minute } } }]);
    await say(g, '*I travel to Blackgate*', GO(BLACKGATE, 'I travel to Blackgate'));
    const u = g.chat.length - 1;
    const out = [];
    for (const settings of [{}, { contextPlan: false, budget: 1400 }]) {
        const a = turnBlock(g.chat, u, bare, settings).context, b = turnBlock(g.chat, u, content, settings).context;
        const line = b.text.split('\n').find((l) => l.startsWith('SETTLEMENT — Blackgate, first visit'));
        assert.ok(line);
        assert.ok(Math.abs(b.tokens - a.tokens - estimateTokens(line)) <= 1, `${JSON.stringify(settings)}: ${a.tokens} -> ${b.tokens}`);
        assert.deepEqual(b.dropped, a.dropped, 'nothing else displaced');
        out.push(`${settings.contextPlan === false ? 'old 1400' : `v2 ${DEFAULT_FLEX_BUDGET} (${b.diagnostics.profile})`}: ${a.tokens} -> ${b.tokens}`);
    }
    // no flexible budget at all: the line gives way (continuity), every mandatory section stays
    const tight = turnBlock(g.chat, u, content, { contextBudget: 0 }).context;
    assert.ok(tight.diagnostics.dropped.some((d) => d.name === 'settlement_character'));
    assert.ok(['header', 'where', 'pc', 'resolved', 'report'].every((n) => tight.sections.some((x) => x.name === n)));
    t.diagnostic(`arrival block: ${out.join(' · ')}`);
});
