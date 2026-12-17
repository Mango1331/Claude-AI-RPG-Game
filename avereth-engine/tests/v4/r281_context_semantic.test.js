// .281 Etappe 8 – F5a Teil C (Fachplan F §3.6 M-P and M-Sem, §9.2; ENT-331, ENT-332, ENT-341, ENT-352): the acceptance
// of the narrator's engine block on scripted representative situations (conversation, trade, arrival, travel, fight,
// Guild, contract pursuit, Dungeon, learning, rest, memory), each with the list of the facts that situation needs
// (Fachplan F §3.6: the name of the companion spoken to, the target of the pursued contract, the price in a trade, the
// positions in a fight, ...). Facts are checked as text in the built block, never as the presence of a section.
//   M-P (hard): the mandatory fields of the turn (context_sources.js mandatoryFields(profile, situations)) are never
//     displaced or cut: with a flexible budget and a rules allowance of 0 every mandatory field a large budget delivers
//     is delivered, whole; every fact of class P of a situation is in that block.
//   M-Sem (ENT-332): with the default flexible budget of Kontextplan v2 (2.400, F-P4 A+) every needed fact of every
//     situation is in the block: 100 %. The old packing at 1.400 and v2 at 1.400 are reported beside it (t.diagnostic;
//     the A/B of docs/build281/e8_kontext/MESSBLATT_F5A.md), not asserted.
// The situations come from the replay corpus, the User21 fixture and the finance fixture, as the stage's other tests use
// them; no model is called, no new tool. "until .280" marks a situation red on 502b4c76 (the same file run there).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, turnBlock, rec } from '../../src/host.js';
import { playerTurnV4 } from './adapted/turn.js';
import { turnContext } from '../../src/engine.js';
import { buildContext } from '../../src/context.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { resolveCommands } from './adapted/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog } from '../../src/v4/catalog.js';
import { loadRun } from '../../tools/replay/replay.mjs';
import { areaChat } from '../helpers/area_model.js';

const CS = await import('../../src/context_sources.js').catch(() => ({})); // absent on 502b4c76
const content = await loadProductContent();
const gz = (name) => zlib.gunzipSync(fs.readFileSync(new URL(`./fixtures/${name}`, import.meta.url)));
const user21 = gz('user21_276_full.jsonl.gz').toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const chats = new Map();
const chatOf = (label) => (label === 'user21' ? user21 : chats.get(label) || chats.set(label, loadRun(label).chat).get(label));

// the settings of the runs: v2 by default (2.400), nothing flexible (M-P), a large budget, and the A/B beside it
const V2 = {}, NONE = { contextBudget: 0, rulesBudget: 0 }, BIG = { contextBudget: 6000 };
const AB = { 'v2 2400': V2, 'v2 1400': { contextBudget: 1400 }, 'alt 1400': { contextPlan: false, budget: 1400 } };
const optsOf = (st) => ({ contextPlan: st.contextPlan, budget: st.contextPlan === false ? st.budget : st.contextBudget, rulesBudget: st.rulesBudget });

/** A recorded corpus turn, as the host builds it (its outcome, corrections and settings). */
// ADAPTED (Arch-P3, area model): the recordings' hunts predate areas (a population on the hunting site, hunts by place);
// the turn is built on the recording carried over to the area model (tests/helpers/area_model.js), so a contract's count
// is its area's, as the engine counts it now
const turn = (label, u) => (st) => turnBlock(areaChat(chatOf(label), (c) => foldChat(c), u), u, content, st);
/** Arch-Paket 2: the player turn u run again on this build with its recorded commands, then its narrator block. */
const replayed = (label, u) => (st) => {
    const chat = structuredClone(chatOf(label)).slice(0, u + 1);
    const commands = rec(chat[u]).events.find((e) => e.t === 'cmd.interpreted').d.commands;
    chat[u].extra.avereth.events = playerTurnV4(foldChat(structuredClone(chat), u).state, content, chat[u].mes, { msg: u, c: true, commands }).events;
    return turnBlock(chat, u, content, st);
};
/** A state and a new message, the last booked outcome kept (as the stage's other tests build a scene). */
const scene = (make, input) => { let base; return (st) => { base ??= make(); return { state: base, context: turnContext(structuredClone(base), content, { input, lastReply: '', ...optsOf(st) }) }; }; };
/** A trade state of the finance fixture, built as a trade turn (tests/v4/r281_context_people.test.js). */
const trading = (make, input) => { let base; return (st) => { base ??= make(); return { state: base, context: buildContext(structuredClone(base), content, { input, lastReply: '', outcome: base.last?.outcome, situations: ['trade'], ...optsOf(st) }) }; }; };

const at = (n) => structuredClone(foldChat(user21, n).state);
const R = JSON.parse(gz('batch20_finance138.json.gz')).records;
const TAMC = R[99].commands[0].to;
const TOTAL = (quote) => ({ basis: 'total', quote });
const L = (what, gold, words, qty = 1) => ({ what, kind: 'goods', service: null, qty, price_gold: gold, said: `${words} for the ${what}`, phase: 'firm', condition: null, pricing: TOTAL(words), equipment: false });
function playTurn(s, message, commands) {
    const g = guardCommands(message, commands, guardContext(s, content, buildCatalog(s, content, { known: true, c: true })));
    const ctx = resolveCommands(s, content, g.kept, (e) => applyEvent(s, e), { c: true, msg: 600, text: message });
    s.last = { ...(s.last || {}), input: message, outcome: { auth: ctx.auth, conditionals: ctx.conditionals, expected_keys: ctx.expectedKeys, resolutions: ctx.resolutions, booked: ctx.booked, c: true, actions: ctx.actions, kind: 'v4' } };
    s.turn += 1;
    return s;
}
// the lamp oil at the Guild hall: three bottles offered, two bought (one left), then his limit for the cheese
function lampOil() {
    const s = applyWorld(structuredClone(R[99].state), content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'offer', seller: TAMC, lines: [L('bottles of lamp oil', 9, '9 gold', 3)] }] }, { msg: 700, prose: 'Tam sets three bottles on the crate. "9 gold for the bottles of lamp oil."' }).state;
    s.entities.pc.sheet.gold = 200;
    s.turn += 1;
    const o = Object.values(s.offers).filter((x) => x.seller === TAMC && !x.bid).at(-1);
    return playTurn(s, 'I buy two of them.', [{ seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty: 2, quote: 'I buy two of them.' }]);
}
const cheese = () => playTurn(lampOil(), 'I buy a wedge of cheese for at most 5 gold.', [{ seq: 1, type: 'buy', what: 'wedge of cheese', from: TAMC, qty: null, max_gold: 5, any_price: false, quote: 'I buy a wedge of cheese for at most 5 gold', price_evidence: TOTAL('5 gold') }]);
const birta = JSON.parse(gz('continuity211_absent_birta_b17.json.gz'));
let arrowsHeld = 0;

// P: a mandatory fact (also with nothing flexible); S/K: scene core or continuity (with the default budget). Facts are
// the record's own words for what the situation needs; the situations name the protected fields of the state
// (SITUATIONAL_FIELDS: dungeon, walk, threshold, combat, trade, possession).
const LAGEN = [
    { id: 'gespraech_entschaedigung', art: 'Gespräch', run: turn('b17-rogue', 19), situations: ['possession'], facts: [
        ['S', 'the two he speaks to, by the names he knows', 'names Alaric knows: Bree, Denna'], ['S', 'her card', 'Bree [npc.bree]'], ['S', 'his card', 'Denna [npc.denna]'],
        ['S', 'the wound he answers for', 'own wounds: badly bruised shoulder'], ['P', 'what he pays', 'PAYS — 30 gold to Bree'],
        ['P', 'his contract here, ready', 'Take the Garden Serpent of Millrace Lane'], ['P', 'its state', 'READY FOR TURN-IN']] },
    { id: 'gespraech_begleiterin', art: 'Gespräch', run: scene(() => at(42), 'Sera, what do you see ahead?'), situations: ['dungeon', 'possession'], facts: [
        ['S', 'the companion spoken to, her card', 'Sera [npc.sera] — person, maps and locks'], ['P', 'her companion mechanics', 'Sera [npc.sera] · rogue · Starter Dagger · follow · combat ready'],
        ['K', 'the terms of the party', 'equal shares of shared quest work'], ['P', 'where they stand', 'part 4 of level 1'], ['P', 'the ways', 'WAYS FROM HERE']] },
    { id: 'gespraech_abwesende', art: 'Gespräch', run: scene(() => at(78), 'Where is Doran now? I miss Tam.'), situations: ['possession'], facts: [
        ['P', 'he is not here (location guard)', 'NOT HERE — Doran'], ['K', 'his card', 'Doran [npc.doran]'], ['K', 'her card', 'Tam [npc.tam]'],
        ['K', 'where Alaric last saw him', 'last witnessed at Adventurers\' Guild hall, Glassmere']] },
    { id: 'erinnerung_zeugin', art: 'Erinnerung', run: scene(() => structuredClone(birta.state), birta.input), situations: ['possession'], facts: [
        ['K', 'what she remembers, as she can identify it', 'told the stranger flatly that he had killed him'], ['K', 'where he last saw her', 'last witnessed at']] },
    { id: 'handel_restbestand', art: 'Handel', run: trading(lampOil, 'And the last one?'), situations: ['trade', 'possession'], facts: [
        ['P', 'the position', 'bottles of lamp oil'], ['P', 'what is left and its price', '1 left, 3 gold for them'], ['P', 'the counterparty', `[${TAMC}]`]] },
    { id: 'handel_preisgrenze', art: 'Handel', run: trading(cheese, 'Well?'), situations: ['trade', 'possession'], facts: [
        ['P', 'his open purchase', 'to buy wedge of cheese'], ['P', 'no price agreed (Handel Stufe 3: a limit binds only its own message)', 'no price agreed'], ['P', 'the lamp oil still on offer', '1 left, 3 gold for them']] },
    { id: 'handel_preisliste_gebot', art: 'Handel', run: trading(() => structuredClone(R[123].state), 'What do you have?'), situations: ['trade', 'possession'], facts: [
        ['P', 'the smith\'s price list', 'fine F-Rank longsword'], ['P', 'its price', '1 for 140 gold'], ['P', 'the bid for his things', 'BID FOR HIS THINGS'],
        ['P', 'one package', '4 gold for all of it, one package'], ['P', 'the counterparty', '[npc.npcsmith]']] },
    { id: 'handel_gildenbestand', art: 'Handel', run: turn('b17-mage', 87), situations: ['trade', 'possession'], facts: [
        ['P', 'the Guild\'s stock', 'Primer of Strike'], ['P', 'its price', '1 for 80 gold (Guild stock)'], ['P', 'the counterparty', '[npc.npcguild_clerk_ashbridge]'],
        ['P', 'where he goes', 'GOES — to Ashbridge\'s market'], ['P', 'his contract count', '0 of 5 fen adder']] },
    { id: 'lernen_handbuch_gekauft', art: 'Lernen', run: turn('b16-rogue-sale', 71), situations: ['trade', 'possession'], facts: [
        ['P', 'the purchase', 'ACCEPTS the offer — Primer of Mend for 80 gold'], ['P', 'what the manual teaches', 'Primer of Mend (manual · F · teaches mend)'],
        ['P', 'his coin after it', 'Coin 135 gold'], ['P', 'his payout already received', 'Cull the Gravel-Bar Otterhounds, 140 gold already received']] },
    { id: 'lernen_lernquelle', art: 'Lernen', run: trading(() => structuredClone(R[382].state), 'What primers do you keep?'), situations: ['trade', 'possession'], facts: [
        ['P', 'what a primer teaches (until .280 not in the block)', 'Primer of Strike: manual · F · teaches strike'], ['P', 'its price', '1 for 80 gold (Guild stock)']] },
    { id: 'besitz_munition', art: 'Besitz', run: scene(() => {
        const s = at(78);
        arrowsHeld = (s.entities.pc.sheet.inventory.standard_arrow ?? 0) + 12;
        applyEvent(s, { t: 'object.created', d: { object: { id: 'obj.r281.arrows', name: 'standard arrow', template: 'standard_arrow', qty: 12, holder: { entity: 'pc' } } } });
        return s;
    }, 'I count my arrows.'), situations: ['possession'], facts: [['P', 'the arrows he carries, each once (until .280 only the sheet\'s)', () => `Arrows ${arrowsHeld}`]] },
    // Arch-Paket 2 (§13.5): the player turn run again on this build (its recorded commands): PEOPLE OF in place of the
    // arrival card (until then: ARRIVING AT, the clerk's card and its "knows him by name (Alaric Red)")
    { id: 'ankunft_halle', art: 'Ankunft', run: replayed('user21', 75), situations: ['possession'], facts: [
        ['P', 'where he goes', 'TRAVEL THIS TURN — GOES — to Adventurers\' Guild hall, Glassmere'], ['S', 'the people known there', 'PEOPLE OF Adventurers\' Guild hall, Glassmere'],
        ['S', 'the clerk\'s line', '\n- npc.clerk — '], ['S', 'the clerk knows him', 'knows his name'], ['P', 'his contract', 'Thin the Barrow Ghouls']] },
    { id: 'reise_zur_gilde', art: 'Reise', run: turn('b16-rogue-sale', 5), situations: ['possession'], facts: [
        ['P', 'where he is', 'WHERE — public roadside verge outside Glassmere'], ['P', 'where he goes', 'GOES — to Adventurers\' Guild hall, Glassmere'],
        ['P', 'the contract he came for, listed', 'quest.thin_the_stranglewillow_sprouts: Thin the Stranglewillow Sprouts [listed]']] },
    { id: 'kampf_otterhund', art: 'Kampf', run: turn('b16-rogue-sale', 35), situations: ['combat', 'possession'], facts: [
        ['P', 'the foe and its HP', 'Otterhound A (the a low, muscular otterhound, dark brown): L6 F Wolf / canid; HP 5/46, ENGAGED'],
        ['P', 'the turn order', 'Turn order: Otterhound A > Alaric'], ['P', 'his HP', 'HP 73/90'], ['P', 'the contract count', '0 of 4 otterhounds'],
        ['P', 'what this action used', 'Razor Cut: 1']] },
    { id: 'kampf_ghul', art: 'Kampf', run: turn('user21', 57), situations: ['combat', 'possession'], facts: [
        ['P', 'the foe, its HP and band', 'Grave Ghoul A (the grey body the color of dead grass and gr): L5 F Ghoul / flesh-eating undead; HP 25/72, SHORT'],
        ['P', 'the turn order', 'Turn order: Grave Ghoul A > Alaric'], ['P', 'the contract count', '0 of 3 grave ghouls']] },
    { id: 'gilde_anmeldung', art: 'Gilde', run: turn('b16-rogue-sale', 7), situations: ['possession'], facts: [
        ['P', 'the registration fee', 'the Guild\'s registration fee is 20 gold'], ['P', 'the contract he cannot take yet', 'CANNOT ACCEPT — "Thin the Stranglewillow Sprouts"'],
        ['P', 'the listing', 'quest.cull_the_gravel_bar_otterhounds: Cull the Gravel-Bar Otterhounds [listed]'], ['P', 'the listing (Dungeon)', 'quest.clear_glimmerdeep_grotto_level_1: Clear Glimmerdeep Grotto Level 1 [listed]'],
        ['S', 'the clerk he speaks to', 'Clerk [npc.npcglassmere_guild_clerk]']] },
    { id: 'gilde_brett_nach_abrechnung', art: 'Gilde', run: turn('user21', 49), situations: ['possession'], facts: [
        ['P', 'the settlement just made', 'RECENT GUILD SETTLEMENT: Clear Glimmerdeep Grotto, Level 1, 50 gold'], ['P', 'the listing', 'Thin the Barrow Ghouls [listed]'],
        ['S', 'the clerk he faces', 'Clerk [npc.clerk]']] },
    { id: 'vertrag_suche', art: 'Vertragsverfolgung', run: turn('b17-mage', 33), situations: ['possession'], facts: [
        ['P', 'the pursued contract', 'Thin the Fen Adders at the Eel-Weirs'], ['P', 'its target and count', 'defeated (engine count): 1 of 5 fen adders'], ['P', 'its payout', 'payout: 140 gold'],
        ['P', 'the search, rolled', 'SEARCH CHECK (PER 7 vs 6)'], ['S', 'the population it hunts', 'fen adder, body-plan serpent, individual levels 4-7'], ['S', 'the adder here', 'Fen Adder A [mon.addernear_bank]']] },
    { id: 'rast_lager', art: 'Rast', run: turn('b17-mage', 109), situations: ['possession'], facts: [
        ['P', 'the sleep, booked', 'SLEEPS until morning'], ['P', 'what came back', 'HP 110→125/125'], ['P', 'the time after it', 'Day 3, 08:00'],
        ['P', 'the contract count', '2 of 5 fen adder'], ['S', 'the adder that saw him', 'Fen Adder A [mon.monbigadder]']] }, // ADAPTED .289 B3: letters of those in play (was "Fen Adder G")
    { id: 'dungeon_begleiter', art: 'Dungeon', run: turn('user21', 25), situations: ['dungeon', 'possession'], facts: [
        ['P', 'the room', 'he is in Glimmerdeep Grotto › part 1 of level 1'], ['P', 'the ways', 'WAYS FROM HERE'], ['P', 'the level\'s instance', 'LEVEL 1 (the engine\'s, cycle 1)'],
        ['P', 'the threats of the level', '3 glass beetle (foes): all 3 defeated'], ['P', 'a companion', 'Doran [npc.doran]'], ['P', 'a companion', 'Tam [npc.tam]'],
        ['P', 'the contract', 'Clear Glimmerdeep Grotto, Level 1'], ['P', 'the blow that ends it', 'Glass Beetle A HP 6->0 DEFEATED']] },
    { id: 'begleiterin_wartet', art: 'Gespräch', run: scene(() => {
        const s = at(42);
        s.scene.present = s.scene.present.filter((id) => id !== 'npc.brenna');
        Object.assign(s.party.members['npc.brenna'], { mode: 'wait', at: s.scene.at, lastSeen: { at: s.scene.at, minute: s.clock.minute - 20 } });
        return s;
    }, 'Is Brenna still holding the stair?'), situations: ['dungeon', 'possession'], facts: [['P', 'where the companion waits', 'AWAY — Brenna [npc.brenna] · waits at']] },
    { id: 'erschaffung', art: 'Szene', run: turn('b16-rogue-sale', 1), situations: ['possession'], facts: [['P', 'the creation step', 'CHARACTER CREATION — STEP 2/2 in progress']] },
];
const textOf = (f) => (typeof f[2] === 'function' ? f[2]() : f[2]);
const missing = (context, facts) => facts.filter((f) => !context.text.includes(textOf(f)));

test('M-Sem (ENT-332): 22 scripted representative situations with the facts each needs; with Kontextplan v2 at its default budget every fact is in the block (100 %)', (t) => {
    assert.ok(LAGEN.length >= 20 && LAGEN.length <= 30);
    const arts = new Set(LAGEN.map((l) => l.art));
    for (const a of ['Gespräch', 'Handel', 'Ankunft', 'Kampf', 'Gilde', 'Vertragsverfolgung', 'Dungeon', 'Lernen']) assert.ok(arts.has(a), a);
    const table = Object.fromEntries(Object.keys(AB).map((k) => [k, { found: 0, of: 0, lagen: 0, missing: [] }]));
    for (const lage of LAGEN) {
        for (const [name, st] of Object.entries(AB)) {
            const { context } = lage.run(st);
            const gone = missing(context, lage.facts);
            const row = table[name];
            row.of += lage.facts.length; row.found += lage.facts.length - gone.length; row.lagen += gone.length ? 0 : 1;
            for (const f of gone) row.missing.push(`${lage.id}: ${f[1]}`);
        }
    }
    for (const [name, row] of Object.entries(table)) t.diagnostic(`M-Sem ${name}: ${row.found}/${row.of} facts, ${row.lagen}/${LAGEN.length} situations complete${row.missing.length ? ` — missing: ${row.missing.join('; ')}` : ''}`);
    assert.deepEqual(table['v2 2400'].missing, [], 'every needed fact in the block');
});

test('M-P (hard, ENT-331): on every situation the mandatory fields of the turn are never displaced or cut, with a flexible budget and a rules allowance of 0', (t) => {
    assert.ok(CS.mandatoryFields, 'until .280: no mandatory field list (context_sources.js)');
    let checked = 0;
    for (const lage of LAGEN) {
        const big = lage.run(BIG).context, none = lage.run(NONE).context;
        const d = none.diagnostics;
        assert.equal(d.plan, 'v2', lage.id);
        const fields = CS.mandatoryFields(d.profile, lage.situations);
        for (const f of fields) {
            assert.equal(CS.klasseOf(CS.REGISTER.get(f.source), d.profile), 'P', `${lage.id}: ${f.id} is mandatory in ${d.profile}`);
            const a = big.diagnostics.delivered.find((x) => x.name === f.source);
            if (!a) continue; // no data of this field in this turn
            const b = d.delivered.find((x) => x.name === f.source);
            assert.ok(b, `${lage.id}: ${f.id} (${f.source}) displaced`);
            assert.equal(b.tokens, a.tokens, `${lage.id}: ${f.id} (${f.source}) cut`);
            if (f.mark && big.text.includes(f.mark)) assert.ok(none.text.includes(f.mark), `${lage.id}: ${f.id} lost its ${f.mark}`);
            checked += 1;
        }
        assert.ok(!d.dropped.some((x) => x.klasse === 'P'), `${lage.id}: a mandatory section dropped`);
        // with nothing flexible only the profile's guaranteed scene core (weight 3) is delivered of S/K; it is what the
        // diagnosis counts as overflow (M-T: an overflow names its sections)
        for (const x of d.delivered.filter((y) => y.klasse === 'S' || y.klasse === 'K')) assert.equal(CS.weightOf(CS.REGISTER.get(x.name), d.profile), 3, `${lage.id}: ${x.name}`);
        assert.equal(d.overflow, d.budgetedTokens, lage.id);
        // every fact of class P of the situation is in the block with nothing flexible
        assert.deepEqual(missing(none, lage.facts.filter((f) => f[0] === 'P')).map((f) => f[1]), [], `${lage.id}: mandatory fact missing`);
    }
    t.diagnostic(`M-P: ${checked} mandatory fields with data checked on ${LAGEN.length} situations, none displaced or cut`);
    assert.ok(checked >= 200, `${checked} mandatory fields checked`);
});
