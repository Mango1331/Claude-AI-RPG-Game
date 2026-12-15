// Fachplan Reise/Ort/Szene §7.1 (E3) – the planner contract of a go (plan-c0.6, cmd-1.11): the optional relation, mark,
// after, guide and alone; one relation rule in place of the catalog lines LOCAL REACH, CURRENT HABITAT and the dungeon
// access hint and of the travel_frame instruction. The planner and extractor answers are scripted: these cases check the
// prompt, the schema and the parse, not a model's reading of free language (E3 risk, §8).
//   P1  the prompt: the rule, the go's fields, nothing of the removed lines; a fight has no go and no rule; Runtime V4-A's
//       prompt is the one before E3; no planner prompt is longer than with plan-c0.5
//   P2  the catalog: MARKS names the shown sign the rule refers to; no LOCAL REACH, CURRENT HABITAT or gate hint
//   P3  the parse: each field passes through unchanged; left out or null it is not on the command; a value of another kind
//       never asks for a repair (relation and alone dropped, mark/after/guide kept as text: what names nothing binds nothing);
//       a go that names no destination of its own may give to null; journey.continue takes the go's fields (review of E3)
//   P4  the whole turn: one planner call, no repair, the fields on the interpreted go and journey.continue
//   P5  a recorded travel_frame is still read (until E4b); the HUD's bound travel step ignores the planner's echo
//   P6  a step per relation: what the engine makes of each relation before its adapters (the whole chain of each step:
//       tests/replay/movement_chain.test.js, section "E3: the planner contract")
//   P7  a move he puts off: the planner's travel_frame "stay" (7d) books nothing, as before E3 (review of E3, regress-0)
//   P8  a go with to null: one planner call, the step of its relation, one extractor call (review of E3, contract-3)
//   P9  a campaign of Ruleset 1 has no contract and keeps the prompt of plan-c0.5 (system, user and repair turn); a walk he
//       makes wait and a track he follows are asked and booked as before E3 (review of E3, round 2: fixes-4, parity-0)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { playTurn, observe, archivedReport, proseOf, PLAN, EXTRACT, assertAK1, assertAK2, assertAK3, assertAK4 } from '../helpers/movement_chain.js';
import { foldChat, rec } from '../../src/host.js';
import { buildCatalog } from '../../src/v4/catalog.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { PLANNER_VERSION, RELATION_RULE, MECH_RULES, ELSEWHERE_RULE, PLAN_ELSEWHERE_RULE, SPRINT_FIGHT_ONLY, SPRINT_SCENE, PARTY_HELP, planContext, plannerSystem, plannerUser, parsePlan, withContentSkills } from '../../src/v4/planner.js';
import { interpreterRequest, interpreterSchema, interpreterSystem, parseInterpretation } from '../../src/v4/interpret.js';
import { strictProblems } from '../../src/v4/schema.js';
import { reconcileHudPlan } from '../../src/action_input.js';
import { areaChat, withAreas } from '../helpers/area_model.js';

const content = await loadProductContent();
const vocab = content.commandVocab;
const U24 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user24_originals.json.gz', import.meta.url)))).chat.slice(1);
const U25 = zlib.gunzipSync(fs.readFileSync(new URL('../replay/movement/user25_284.jsonl.gz', import.meta.url))).toString('utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const WORKER = 'npc.bathhouse_worker', TOWN = 'loc.glassmere', GROTTO = 'loc.glimmerdeep_grotto', DEN_SIGN = 'thread.t8.1';
const PHYSIKER = 'loc.glassmere.physikers_shop_on_tanners_row';
const LEAVE = '*after i finish cleaning and washing my clothes i leave the Bath and look for a store to sell my loot at*';

/** The planner context of a state, as runtime.js plannedTurn builds it. */
const contextOf = (s) => withContentSkills(planContext(s, content, buildCatalog(s, content, { known: true, c: true })), content, s);
const bath = () => foldChat(U24, 61).state;
const userLines = (s) => plannerUser(contextOf(s), 'x').split('\n');
const REMOVED = /^(LOCAL REACH|CURRENT HABITAT|The current place is the dungeon access)/;
const plan = (s, text, commands, extra = {}) => parsePlan(JSON.stringify({ commands, ...extra }), vocab, contextOf(s), text);
const GO = { seq: 1, type: 'go', to: TOWN, quote: 'i leave the Bath' };
/** All hard criteria AK1–AK4 at once (tests/replay/movement_chain.test.js); AK5 is the case's own protection. */
function hard(o, report) {
    assertAK1(o);
    assertAK2(o);
    assertAK3(o, report);
    assertAK4(o, report);
}

test('P1 the prompt: one relation rule where travel_frame stood; the go lists relation, mark, after, guide, alone and no longer within; 7b no longer ties {scene} to an approach; V4-A keeps its prompt', () => {
    assert.equal(PLANNER_VERSION, 'plan-c1.0-atlas'); // Arch-Paket 4: plan-c0.8-exp-arch4 (unlisted, §13.6); Paket 1C (gold); .285 E3: plan-c0.6
    assert.equal(vocab.version, 'cmd-1.12-exp-arch1'); // Paket 1C (gold); .285 E3: cmd-1.11
    const sys = plannerSystem(vocab);
    assert.ok(sys.includes(`\n\n${RELATION_RULE}\n\n`), 'a rule of its own in the story prompt');
    // review of E3 (contract-4): exit is the way out of a building, a room or a Dungeon's part; search the one search of the
    // area or a track, never beside an activity search (until then "search to look around …": sights alone are no command)
    for (const part of ['approach only when he sets a limit or goes to a standpoint (up to it, he stays outside)', 'reach to go to a place or something shown',
        'enter to go in through an entrance', 'exit to go out of a building, room or Dungeon part (to: the place he comes out into)',
        'search to search the area or follow a track here, also for a business (never also an activity search)',
        'continue to go on along his stored way', 'A question about a place, a way or a business is no go and no search.'])
        assert.ok(RELATION_RULE.includes(part), part);
    assert.doesNotMatch(RELATION_RULE, /look around|in MARKS names its id/, 'until the review of E3: "search to look around …", "A way to something in MARKS names its id in mark." (the go line defines mark)');
    // the planner's go line (plan_summary): the fields, and no more of a way out of a building than the rule's exit
    assert.match(sys, /\n- go \{to, relation, mark, after, guide, alone\}: For local movement toward a perceptible person, sign or vantage in this scene use to:\{"scene":"focus in his words"\}\. Looking alone takes no GO\. For actual travel, entry or crossing use the established place id, or \{"new":"place name"\} for a genuinely new site\. mark: the MARKS id he goes to; after: what must happen first, in a few literal words \(not his own step\); guide: the PRESENT id of whom he follows or who leads him; alone: true when he goes without his companions\. A passage he pays for and takes now \(a ferry, boat, cart or ride\) is his go too: to where it carries him, with needs on that offer\.accept or pay\.\n/, 'Mechanikrunde T6 (ENT-422): plus the paid passage sentence');
    assert.doesNotMatch(sys, /go \{to, within|within is only the established habitat/, 'within is read in older answers, not asked for');
    // the travel_frame instruction is gone; its "stay" is kept as the mark of 7d's no-movement cases (review of E3,
    // regress-0: the veto of the planner substitutes until E4b), its object form is go with after or guide
    assert.doesNotMatch(sys, /"choice":"literal player words"|travel_frame: "stay" for directions only/, 'until plan-c0.6: the travel_frame instruction');
    assert.equal(sys.split('travel_frame').length, 2, 'travel_frame once, in 7d');
    // 7b: the two sentences the go line says are gone (until the review of E3: "Within this scene go.to = {"scene": …}.
    // Observation alone needs no go."); a journey's to is its destination as before
    assert.ok(MECH_RULES.includes('7b. For a journey or crossing, go.to is the destination, never the way there.'));
    assert.doesNotMatch(MECH_RULES, /for an actual approach|Within this scene go\.to|Observation alone needs no go/);
    // rule 1 and 7d (review of E3, contract-4): setting off once something happens first is go with after; a plan for later
    // stays no movement, now with travel_frame "stay"
    assert.ok(MECH_RULES.includes('a plan or a condition for later ("if it moves, I\'ll …", "next time …"; a go that waits for something: 7d)'));
    // the rules the relation rule leaves as they are: getting away (7), setting off now and following someone to a place (7d),
    // the room he goes up to (7e), the ways of a Dungeon (7c)
    for (const part of ['following someone to a place he names ("I follow her to the hall" is go there), once something happens first ("whenever she is ready": go with after). No movement (travel_frame: "stay"): a question ("Shall we go ask him now?"), a proposal ending in a question mark, a refusal, "later", a wish or a plan,',
        '7e. Going to a room or bed of the place he is in is go there', '7c. In a dungeon (EXITS listed): going through a way is go with the id of the room it leads to'])
        assert.ok(MECH_RULES.includes(part), part);
    // a fight has no go, so no relation rule
    assert.doesNotMatch(plannerSystem(vocab, { fight: true }), /go\.relation|\n- go \{/);
    // Runtime V4-A (review of E3, contract-5/regress-6): its interpreter prompt is the one of E2 (32da04dd, interp-4.6) –
    // go {to, within} with its summary; the planner's fields and the sentences about them are in the planner's prompt only
    const catalog = buildCatalog(bath(), content);
    const a = interpreterRequest(vocab, { ...catalog, privateQuests: true }, 'x').system;
    assert.ok(a.includes('\n- go {to, within}: For local movement toward a perceptible person, sign or vantage in this scene use to:{"scene":"focus in his words"}. Looking alone takes no GO. Following directions out of a building or into another site changes the location. For actual travel, entry or crossing use the established place id, or {"new":"place name"} for a genuinely new site. within is only the established habitat for exploring an unnamed part of it.\n'));
    assert.match(a, /\n- journey\.continue: Alaric clearly agrees/);
    assert.doesNotMatch(a, /relation|MARKS id he goes to|what must happen first|guide:|alone:|travel_frame/);
    assert.equal(interpreterSystem(vocab), interpreterSystem(vocab, { plan: false }));
    assert.deepEqual([a.length, interpreterRequest(vocab, { ...catalog, privateQuests: false }, 'x').system.length], [19881, 19714], 'E2 with its money in gold (Paket 1C; until A0 20127 and 19960) and the activity line "dusk or sunset = evening" (Korrekturrunde 1, K1-09; until then 19855 and 19688): 19881 and 19714 characters (with and without private quests)');
    // §8 E3 "Promptzuwachs kompensiert": no planner prompt is longer than with plan-c0.5 (E2: story 51004, without private
    // quests 50441, fight 21344 and 20948 characters). .286: plus the one sentence block of the shared prompt patch A2 in the
    // relation rule (every message in which he himself changes where he is has its go; measured in the ABC2 and OPT runs),
    // 500 characters in the story prompts, none in a fight's
    const sizes = [plannerSystem(vocab), plannerSystem(vocab, { privateQuests: false }), plannerSystem(vocab, { fight: true }), plannerSystem(vocab, { fight: true, privateQuests: false })].map((p) => p.length);
    // Arch-Paket 4 (§13.6): plus the unlisted rule (UNLISTED_RULE and its blank line, 469 characters) in the story prompts,
    // none in a fight's. Korrekturrunde 1 (K1-09, the time contract the round asks for): plus "; dusk or sunset = evening"
    // in the activity line (26 characters) in every prompt that lists it, the fight's included (until then 21340 and 20944)
    // Mechanikrunde (Paket 3, N6 A: the use line's "used only where it is" sentence, 199 characters, within that bound;
    // Paket 4, T6: the go line's paid passage sentence, 146 characters) in the story prompts of Ruleset 2 only, none in a
    // fight's; Ruleset 1 (plan-c0.5) unchanged
    // Nutzertest N2-09: the vocabulary's rule "Attacks, sneaking and # commands are handled elsewhere" says in the story
    // prompts of Ruleset 2 what it means there (271 characters more; tests/v4/n2_attack_rule.test.js), none in a fight's
    // User29 P04 (Fachplan §6 P04): the move line's sprint in the story prompts of Ruleset 2 also before a fight (src/v4/
    // planner.js SPRINT_SCENE, 29 characters more); a fight's prompts and Ruleset 1 unchanged
    // User29 P06 (Fachplan §6 P06): the party line's act help (planner.js PARTY_HELP and its space, 139 characters) in every
    // prompt of Ruleset 2, story and fight (his request for a present person's help in one fight); Ruleset 1 and V4-A unchanged
    // User30 .289 A3 (C30-A3 M193, M197): Ruleset 2's sell and offer.accept lines (content/commands.json plan_summary) say
    // that his sale of a buyer's whole lot may name no thing and his acceptance no listed offer – the engine assigns the bid
    // by party and total (commands.js consentTarget): 94 and 71 characters in the story prompts of Ruleset 2 only; a fight's
    // prompts (no trade lines), Ruleset 1 and V4-A unchanged
    const U30_A3 = ['sell', 'offer.accept'].map((t) => vocab.commands.find((c) => c.type === t)).reduce((n, c) => n + c.plan_summary.length - c.summary.length, 0);
    assert.equal(U30_A3, 94 + 71);
    const T6 = 146, N2_09 = 271, U29_P04 = 29, U29_P06 = PARTY_HELP.length + 1;
    for (const [n, max] of sizes.map((n, i) => [n, [51504 + 469 + 26 + T6 + N2_09 + U29_P04 + U29_P06 + U30_A3, 50941 + 469 + 26 + T6 + N2_09 + U29_P04 + U29_P06 + U30_A3, 21344 + 26 + U29_P06, 20948 + 26 + U29_P06][i]])) assert.ok(n <= max, `${n} > ${max}`);
});

test('P2 the catalog: MARKS names the shown sign the rule refers to; LOCAL REACH, CURRENT HABITAT and the gate hint are gone (they were there until plan-c0.6)', () => {
    // User25 M21: the wolves' hunting ground with the den sign shown before
    const den = foldChat(U25.slice(0, 21)).state;
    const lines = userLines(den);
    assert.ok(lines.some((l) => l.startsWith(`MARKS (shown before, no place yet; a way to one names its id): ${DEN_SIGN} — Fresh broad wolf prints lead upslope`)), lines.find((l) => l.startsWith('MARKS')));
    assert.deepEqual(lines.filter((l) => REMOVED.test(l)), [], 'until plan-c0.6: LOCAL REACH and CURRENT HABITAT (… uses within:<the habitat>)');
    // User24 M61: in the bath of a town, the town he comes out into is named by its id
    const town = userLines(bath());
    assert.deepEqual(town.filter((l) => REMOVED.test(l)), [], 'until plan-c0.6: LOCAL REACH … out of bathhouse … into Glassmere itself');
    assert.match(town.find((l) => l.startsWith('PLACES:')), /loc\.glassmere \(Glassmere, city in Caelreth\)/);
    // at a Dungeon's gate (the Glimmerdeep Grotto of the same campaign): approach or enter is the relation, no hint of its own
    const gate = bath();
    gate.scene.at = GROTTO; gate.scene.present = ['pc'];
    assert.deepEqual(userLines(gate).filter((l) => REMOVED.test(l)), [], 'until plan-c0.6: "The current place is the dungeon access …"');
});

test('P3 the parse: each new field passes through unchanged; left out or null it is not on the command; no value of them is an error; a go that names no destination of its own may give to null; journey.continue takes the go\'s fields', () => {
    const s = bath();
    const full = plan(s, LEAVE, [{ ...GO, relation: 'exit', mark: DEN_SIGN, after: 'the worker opens the door', guide: WORKER, alone: true }]);
    assert.deepEqual(full.errors, []);
    assert.deepEqual(full.commands[0], { seq: 1, type: 'go', to: TOWN, quote: 'i leave the Bath', within: null, relation: 'exit', mark: DEN_SIGN, after: 'the worker opens the door', guide: WORKER, alone: true });
    // an older answer, and one that names every field null: the very command of plan-c0.5 (no relation: null on it)
    const older = { seq: 1, type: 'go', to: TOWN, quote: 'i leave the Bath', within: null };
    assert.deepEqual(plan(s, LEAVE, [GO]).commands, [older]);
    assert.deepEqual(plan(s, LEAVE, [{ ...GO, within: null, relation: null, mark: null, after: null, guide: null, alone: null }]).commands, [older]);
    // a value of another kind: never a repair. A relation outside the six and an alone that is no boolean are dropped (the
    // engine reads the form as without them); an empty after is none; mark, after and guide are kept as text, and what names
    // nothing binds nothing (T7): a mark of no shown sign, a guide who is not here (the engine's to decide, never wider)
    const odd = plan(s, LEAVE, [{ ...GO, relation: 'go_in', alone: 'yes', after: ' ', mark: 7, guide: { new: 'the boy' } }]);
    assert.deepEqual(odd.errors, []);
    assert.deepEqual(odd.commands[0], { ...older, mark: '7', guide: '{"new":"the boy"}' });
    const unknown = plan(s, LEAVE, [{ ...GO, mark: 'thread.nowhere', guide: 'npc.nobody_here' }]);
    assert.deepEqual([unknown.errors, unknown.commands[0].mark, unknown.commands[0].guide], [[], 'thread.nowhere', 'npc.nobody_here']);
    // integration of the E3 review: a campaign of before (Ruleset 1) has no planner contract – its engine reads none of the
    // fields (commands.js plan): they are taken off as Runtime V4-A does, never a repair, and a go to null stays the repair of
    // before E3 (until the integration: accepted, and the go became "GOES — to somewhere")
    const legacy = bath();
    legacy.meta.ruleset = 1;
    assert.deepEqual(plan(legacy, LEAVE, [{ ...GO, relation: 'exit', mark: DEN_SIGN, after: 'x', guide: WORKER, alone: true }]), { ...plan(legacy, LEAVE, [GO]), commands: [older] });
    for (const relation of ['search', 'continue', 'exit'])
        assert.match(plan(legacy, LEAVE, [{ seq: 1, type: 'go', to: null, relation, quote: 'i leave the Bath' }]).errors.join(' '), /\.to: matches none of anyOf/, relation);
    // review of E3 (contract-3, L7): a go that names no destination of its own is complete with to null or left out – the
    // search of the area, his stored way, the way out (the handler takes them from the state), or a way to a sign of MARKS;
    // until then ".to: matches none of anyOf" and one planner repair. Any other go needs its to, as before
    for (const relation of ['search', 'continue', 'exit'])
        for (const to of [{ to: null }, {}]) {
            const r = plan(s, LEAVE, [{ seq: 1, type: 'go', ...to, relation, quote: 'i leave the Bath' }]);
            assert.deepEqual([r.errors, r.commands?.[0]], [[], { seq: 1, type: 'go', to: null, quote: 'i leave the Bath', within: null, relation }], `${relation} ${JSON.stringify(to)}`);
        }
    const den = foldChat(U25.slice(0, 21)).state;
    const walkIn = (extra) => plan(den, '*i walk into the den*', [{ seq: 1, type: 'go', to: null, quote: 'i walk into the den', ...extra }]);
    assert.deepEqual(walkIn({ relation: 'reach', mark: DEN_SIGN }).errors, []);
    assert.deepEqual(walkIn({ mark: DEN_SIGN }).commands[0], { seq: 1, type: 'go', to: null, quote: 'i walk into the den', within: null, mark: DEN_SIGN });
    for (const extra of [{ relation: 'reach' }, { relation: 'enter', mark: 'thread.nowhere' }, {}])
        assert.match(walkIn(extra).errors.join(' '), /\.to: matches none of anyOf/, JSON.stringify(extra));
    assert.match(plan(s, LEAVE, [{ seq: 1, type: 'go', relation: 'reach', quote: 'i leave the Bath' }]).errors.join(' '), /missing required "to"/);
    // review of E3 (continuity-2): journey.continue takes the go's relation (continue), after, guide and alone as well, listed
    // in no prompt (until then "unexpected property", a planner repair); a relation other than continue is dropped
    const on = { seq: 1, type: 'journey.continue', quote: 'i continue on alone' };
    const cont = plan(s, '*i continue on alone*', [{ ...on, relation: 'continue', after: 'the rain stops', guide: WORKER, alone: true }]);
    assert.deepEqual([cont.errors, cont.commands[0]], [[], { ...on, relation: 'continue', after: 'the rain stops', guide: WORKER, alone: true }]);
    assert.deepEqual(plan(s, '*i continue on alone*', [{ ...on, relation: 'exit', alone: null }]).commands, [on]);
    // the schema stays strict (closed objects, every key required) without the optional fields, and with a go to null
    const catalog = buildCatalog(s, content, { known: true, c: true });
    assert.deepEqual(strictProblems(interpreterSchema(vocab, catalog)), []);
    assert.deepEqual(strictProblems(interpreterSchema(vocab, catalog, { toless: true })), []);
    // Runtime V4-A reads the same vocabulary: the planner's fields are never a repair there either, and – the planner's
    // contract, not V4-A's – not handed on (integration of E3: its engine path stays as before E3; the prototype kept them);
    // a go to null stays a repair there, as before E3
    const a = parseInterpretation(JSON.stringify({ commands: [{ ...GO, relation: 'reach', mark: DEN_SIGN, after: 'x', guide: WORKER, alone: true }] }), vocab, catalog);
    assert.deepEqual([a.errors, a.commands[0]], [[], older]);
    assert.deepEqual(parseInterpretation(JSON.stringify({ commands: [GO] }), vocab, catalog).commands, [older]);
    assert.deepEqual(parseInterpretation(JSON.stringify({ commands: [{ ...on, relation: 'continue', after: 'x', alone: true }] }), vocab, catalog).commands, [on]);
    assert.match(parseInterpretation(JSON.stringify({ commands: [{ seq: 1, type: 'go', to: null, relation: 'exit', quote: 'i leave the Bath' }] }), vocab, catalog).errors.join(' '), /\.to: matches none of anyOf/);
});

test('P4 the whole turn: a plan with the new fields, valid or not, is one planner call and no repair; the interpreted go and journey.continue carry them', async () => {
    const turn = async (answer) => {
        const chat = structuredClone(U24.slice(0, 62));
        delete chat[61].extra.avereth;
        const calls = [];
        await prepareGenerationAsync(chat, content, { llm: async (req) => { calls.push(req.purpose); return answer; } });
        assert.deepEqual(calls, ['plan'], 'no planner repetition for the new fields');
        const r = rec(chat[61]);
        assert.equal(r.plan.version, 'plan-c1.0-atlas');
        // the commands the engine receives (cmd.interpreted lists the commands the turn resolves)
        return r.events.find((e) => e.t === 'cmd.interpreted').d.commands;
    };
    const search = { seq: 2, type: 'activity', kind: 'search', what: 'a store to sell my loot at', minutes: null, until: null, quote: 'look for a store to sell my loot at' };
    // every field, one of them of another kind (mark 9: kept as text) and one that names nobody here (the guide)
    const go = (await turn(JSON.stringify({ commands: [{ ...GO, relation: 'exit', mark: 9, after: 'i finish cleaning and washing my clothes', guide: 'npc.nobody_here', alone: true }, search] }))).find((c) => c.type === 'go');
    assert.deepEqual([go.relation, go.mark, go.after, go.guide, go.alone], ['exit', '9', 'i finish cleaning and washing my clothes', 'npc.nobody_here', true]);
    // review of E3 (continuity-2): the same fields on journey.continue (its handler reads them on the planner's path)
    const on = (await turn(JSON.stringify({ commands: [{ seq: 1, type: 'journey.continue', relation: 'continue', after: 'i finish cleaning and washing my clothes', guide: WORKER, alone: true, quote: 'i leave the Bath' }] }))).find((c) => c.type === 'journey.continue');
    assert.deepEqual([on.relation, on.after, on.guide, on.alone], ['continue', 'i finish cleaning and washing my clothes', WORKER, true]);
});

test('P5 a recorded travel_frame is still read until E4b; the HUD\'s bound travel step ignores the planner\'s echo of the go\'s fields', () => {
    const s = bath();
    // the A4 protection's form (tests/replay/movement_chain.test.js): a recorded "stay"
    const ask = { seq: 1, type: 'activity', kind: 'search', what: 'where i can sell my loot', minutes: null, until: null, quote: 'ask the worker where i can sell my loot' };
    const text = '*i stay in the bath and ask the worker where i can sell my loot*';
    assert.equal(plan(s, text, [ask], { travel_frame: 'stay' }).travel_frame, 'stay');
    const carry = 'Carry me to the inn, please.';
    assert.deepEqual(plan(s, carry, [], { travel_frame: { choice: carry, to: 'the inn', with: WORKER, after: null } }).travel_frame, { choice: carry, to: 'the inn', with: WORKER, after: null });
    assert.equal(plan(s, carry, [], { travel_frame: { choice: carry, to: 'the inn', with: 'npc.nobody_here', after: null } }).travel_frame, 'stay', 'a guide who is not here never widens it');
    // UI-1: a mixed turn binds the HUD's travel step; the planner, told to give every listed argument, may echo the new ones
    const selection = { id: 'sel', kind: 'go', move: 'go', to: TOWN };
    const echoed = [{ seq: 1, type: 'go', to: TOWN, within: null, relation: null, mark: null, after: null, guide: null, alone: null, quote: 'x' }];
    assert.equal(reconcileHudPlan({ selection, text: 'x' }, echoed, { id: 'sel', decision: 'use', seqs: [1] }).ok, true, 'without .285 E3: "Unbekannte Felder in der Auswahlbindung"');
});

test('P6 a step per relation: the engine reads the relation the planner chose before the adapters of today\'s forms', async () => {
    /** The step(s) the planner path makes of one planned message (one planner call, no repair), and its first line. */
    const step = async (chat, text, commands) => {
        const c = [...structuredClone(chat), { name: 'You', is_user: true, is_system: false, send_date: '', mes: text, extra: {} }];
        const calls = [];
        await prepareGenerationAsync(c, content, { type: 'normal', llm: async (req) => { calls.push(req.purpose); return JSON.stringify({ commands }); } });
        assert.deepEqual(calls, ['plan'], text);
        const o = rec(c.at(-1)).events.find((e) => e.t === 'outcome.recorded').d.outcome;
        const pick = (x) => Object.fromEntries(['relation', 'to', 'mark', 'scope', 'chosen'].filter((k) => x[k] != null).map((k) => [k, x[k]]));
        return { local: (o.auth.local || []).map(pick), gos: (o.auth.gos || []).map(pick), line: o.actions[0] || '' };
    };
    const BATH = 'loc.glassmere.bathhouse_by_the_old_laundry_weir';
    const HABITAT = 'realm.valedorn_crown.the_wooded_bends_of_the_millbrook_road_east_of_alderwatch';
    const bathChat = U24.slice(0, 61), denChat = U25.slice(0, 21);
    const go = (quote, to, relation, extra = {}) => [{ seq: 1, type: 'go', to, relation, quote, ...extra }];
    // approach: a standpoint he goes up to, chosen by the planner – a local step; its line promises no site of the town
    // (until E3 the .282 promise of LOCAL REACH, which the approach adapter of today's form keeps, E1 deviation 3)
    // Arch-P3/4 (§13.4.3): a local approach step (auth.local approach, scope, chosen; "LOCAL APPROACH — … Follow the chosen
    // movement") → within a place nothing is booked: no local step, no way; the line says he stays where he is
    const a = await step(bathChat, '*i walk over to the warm pool and stay by its edge*', go('i walk over to the warm pool', { scene: 'the warm pool' }, 'approach'));
    assert.deepEqual([a.local, a.gos], [[], []]);
    assert.match(a.line, /^1\. MOVES — to the warm pool, within bathhouse by the old laundry weir: he stays at bathhouse by the old laundry weir; no other place is reached by this step\./);
    // reach to something shown before (the MARKS id): a local step to its anchor, with a receipt as for a way
    // Arch-P3/4 (§13.4.3): a local reach step to the mark's anchor (auth.local reach, mark, scope; "GOES — … up to what was
    // shown before") → within the area nothing is booked; the line says he stays in it
    const r = await step(denChat, '*i walk into the den*', go('i walk into the den', { scene: 'the den mouth upslope' }, 'reach', { mark: DEN_SIGN }));
    assert.deepEqual([r.local, r.gos], [[], []]);
    assert.match(r.line, /^1\. MOVES — to the den mouth upslope, within the wooded bends of the Millbrook road east of Alderwatch: he stays at the wooded bends of the Millbrook road east of Alderwatch; no other place is reached by this step\./);
    // reach to a place he knows; enter through an entrance he names: a way (gos) as today
    assert.deepEqual((await step(bathChat, '*i walk to the physiker*', go('i walk to the physiker', PHYSIKER, 'reach'))).gos, [{ relation: 'reach', to: PHYSIKER }]);
    assert.deepEqual((await step(bathChat, '*i go into the private bath room*', go('i go into the private bath room', { new: 'the private bath room' }, 'enter'))).gos, [{ relation: 'enter' }]);
    // exit: out into the place around him (the town), a way whose line keeps him out of every other building
    const x = await step(bathChat, '*i leave the bath*', go('i leave the bath', TOWN, 'exit'));
    assert.deepEqual([x.local, x.gos], [[], [{ relation: 'exit', to: TOWN }]]);
    assert.match(x.line, /^1\. GOES — out into Glassmere: .*he goes into no other building in this reply\./);
    // search: the search of the area he is in (the activity's check and step), in his words or by the place he is at;
    // until E3 the CURRENT HABITAT line asked for within (a way, E1 deviation 1)
    // Arch-P3/4 (§13.4.3): the local search step (auth.local search, scope) → no local step (the roaming search books no
    // movement); its search line and check as before
    for (const to of [{ scene: 'the tracks in the ground' }, HABITAT]) {
        const f = await step(denChat, '*i follow the tracks in the ground*', go('i follow the tracks in the ground', to, 'search'));
        assert.deepEqual([f.local, f.gos], [[], []], JSON.stringify(to));
        // ADAPTED N10.1 (ENT-446): following tracks is an ordinary search, no roll
        assert.match(f.line, /^1\. SEARCHES .*SEARCH — an ordinary search, no roll/);
    }
    // continue: his stored way; where he has none, nothing to depart on (the journey that stopped short: movement_chain).
    // Review of E3: to null, the way that names no destination of its own (a to of his own is his way there, B6)
    assert.match((await step(bathChat, '*i continue on my way*', go('i continue on my way', null, 'continue'))).line, /^1\. NOTHING TO DEPART ON/);
});

test('P7 a move he puts off ("*Later, I go to the physiker\'s shop.*"): the planner\'s travel_frame "stay" (7d) books nothing, the told walk is refused and said, as before E3 (synthetic P and X)', async () => {
    // review of E3 (regress-0): plan-c0.6 asked for no travel_frame, so the empty plan let localApproach (a planner substitute
    // until E4b) book the walk he put off; 7d marks such a message with travel_frame "stay" again, its veto
    const out = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: TOWN, evidence: 'He stepped out of the bathhouse into the streets of Glassmere' }] };
    const street = await playTurn(U24.slice(0, 61), '*i step out into Glassmere*', "He stepped out of the bathhouse into the streets of Glassmere. Down Tanner's Row he could see the physiker's shop, its window lit.",
        { plan: [PLAN([{ seq: 1, type: 'go', to: TOWN, quote: 'i step out into Glassmere' }])], extract: [EXTRACT(out)] });
    // ADAPTED MOCK (Arch-P3/4): the told walk was an arrive at the known shop (no line in the line contract); the line contract
    // says it as the shop seen with him there (place, alaric_here)
    const report = JSON.stringify({ type: 'place', ref: PHYSIKER, name: "physiker's shop on Tanner's Row", kind: 'site', known: 'here', alaric_here: true });
    const t = await playTurn(street.chat, "*Later, I go to the physiker's shop.*", "Alaric walked down Tanner's Row and pushed open the physiker's door. A lean man in spectacles looked up from his mortar.",
        { plan: [{ purpose: 'plan', content: JSON.stringify({ commands: [], travel_frame: 'stay' }) }], extract: [EXTRACT(report)] });
    assert.deepEqual(t.asked, { plan: ['plan'], extract: ['extract'] }, 'AK5: no further provider call');
    const r = rec(t.chat[t.u]);
    assert.equal(r.plan.travel_frame, 'stay');
    assert.match(r.events.find((e) => e.t === 'outcome.recorded').d.outcome.actions[0], /^NOTHING TO BOOK/, 'until the review of E3: "1. GOES — to physiker\'s shop on Tanner\'s Row"');
    const o = await observe(t.chat, t.x);
    // Arch-P3/4 (§13.4.3, §13.7.5): AK3/AK4 with the report (the block and the panel say the told shop was not reached) → without
    // it: no arrival evidence and no correction of a place any more (the block keeps P only); WHERE names Glassmere
    hard(o);
    // AK5 (his limit): he stays out in Glassmere; the told arrival is refused and named, not chosen by him
    // Arch-P3/4 (§13.4.3): refused (arrive:no_go) and named (end.missed not_chosen) → a place he has no step of his own to is
    // never booked: the shop is known as seen, he stays in Glassmere, nothing refused, nothing missed
    assert.equal(o.state.scene.at, TOWN);
    assert.ok(!o.record.events.some((e) => e.t === 'scene.moved'), 'no move');
    assert.deepEqual((o.record.rejected || []).map((x) => `${x.type}:${x.rule}`), []);
    assert.deepEqual(o.record.end.missed, []);
});

test('P8 a go with to null (review of E3): the way out of the bath and the search of the hunting ground are one planner call each, the step of the relation, one extractor call (synthetic P, synthetic and original X)', async () => {
    // exit, to null: out into the place around him (until the review of E3 one planner repair, ".to: matches none of anyOf")
    const out = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: TOWN, evidence: 'He stepped out of the bathhouse into the streets of Glassmere' }] };
    const x = await playTurn(U24.slice(0, 61), '*i leave the bath*', 'He stepped out of the bathhouse into the streets of Glassmere.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: null, relation: 'exit', quote: 'i leave the bath' }])], extract: [EXTRACT(out)] });
    assert.deepEqual(x.asked, { plan: ['plan'], extract: ['extract'] }, 'AK5: no further provider call');
    const xo = rec(x.chat[x.u]).events.find((e) => e.t === 'outcome.recorded').d.outcome;
    assert.deepEqual(xo.auth.gos.map((g) => [g.relation, g.to]), [['exit', TOWN]]);
    assert.match(xo.actions[0], /^1\. GOES — out into Glassmere/);
    const xs = await observe(x.chat, x.x);
    hard(xs, out);
    assert.deepEqual([xs.state.scene.at, xs.record.rejected || []], [TOWN, []]);
    // search, to null (User25 M17, the original X): the search of the hunting ground, one check – the go is the one search,
    // no activity search beside it (relation rule)
    const report = archivedReport(U25[18], 0);
    // ADAPTED MOCK (Arch-P3/4, §13.4.5): User25 was recorded under the old hunting model (a population on the hunting place);
    // its state is carried over to the area model (tests/helpers/area_model.js), where the den found by his search in that area
    // is a place of it and his by the report (§13.4.3)
    const s = await playTurn(areaChat(U25, (c) => foldChat(c), 17).slice(0, 17), U25[17], proseOf(U25[18], 0),
        { plan: [PLAN([{ seq: 1, type: 'go', to: null, relation: 'search', quote: 'i follow the tracks in the ground' }])], extract: [EXTRACT(report)] });
    assert.deepEqual(s.asked, { plan: ['plan'], extract: ['extract'] }, 'AK5: no further provider call');
    assert.equal(rec(s.chat[s.u]).events.filter((e) => e.t === 'check.recorded').length, 1, 'one search, one check');
    const so = await observe(s.chat, s.x);
    hard(so, report);
    assert.match(so.state.places[so.state.scene.at].name, /wolf den/i);
});

test('P9 Ruleset 1 keeps the planner prompt of plan-c0.5 (review of E3, round 2): rules 1, 7b and 7d, the travel_frame instruction, the go line {to, within}, LOCAL REACH, CURRENT HABITAT and the gate line; a walk he makes wait and a track he follows are asked and booked as in E2 (synthetic P and X, original P and X)', async () => {
    // fixes-4, parity-0: a campaign of Ruleset 1 has no planner contract – its parse takes the go's fields off (P3) – but was
    // given the contract's prompt: a walk he made wait for something was asked as go with after and booked at once, a track he
    // followed as go with relation search and booked as a local approach without its check. It keeps the prompt of plan-c0.5
    // (E2, 32da04dd), and Ruleset 2 the contract's
    /** The lines of a that b does not have, every line counted. */
    const linesOnly = (a, b) => { const rest = b.split('\n'); return a.split('\n').filter((l) => { const i = rest.indexOf(l); if (i >= 0) rest.splice(i, 1); return i < 0; }); };
    const sizes = [];
    for (const fight of [false, true]) for (const privateQuests of [true, false]) {
        const before = plannerSystem(vocab, { fight, privateQuests, ruleset: 1 }), now = plannerSystem(vocab, { fight, privateQuests, ruleset: 2 });
        assert.equal(now, plannerSystem(vocab, { fight, privateQuests }), 'Ruleset 2: the contract\'s prompt');
        sizes.push(before.length);
        // the lines the contract replaced, and no other line (a fight has no go line and no travel_frame)
        // Nutzertest N2-09: Ruleset 2's story prompt says what the vocabulary's "handled elsewhere" rule means there
        // (PLAN_ELSEWHERE_RULE); Ruleset 1 keeps that line, a fight's prompt has neither; every other line as below
        const n2 = (l) => l === `- ${ELSEWHERE_RULE}` || l === `- ${PLAN_ELSEWHERE_RULE}`;
        const was0 = linesOnly(before, now), is0 = linesOnly(now, before);
        assert.deepEqual([was0.filter(n2), is0.filter(n2)], fight ? [[], []] : [[`- ${ELSEWHERE_RULE}`], [`- ${PLAN_ELSEWHERE_RULE}`]]);
        // User29 P06 (Fachplan §6 P06): Ruleset 2's party line, story and fight, names the act help (planner.js planVocab,
        // PARTY_HELP); Ruleset 1, the vocabulary and V4-A keep it
        const partyLine = (l) => l.startsWith('- party {');
        assert.deepEqual([was0.filter(partyLine).length, is0.filter(partyLine).length], [1, 1]);
        assert.equal(is0.find(partyLine), was0.find(partyLine).replace(' Only what the current player actually decides.', ` ${PARTY_HELP} Only what the current player actually decides.`));
        const mapRule=l=>l.startsWith('7a. ');
        assert.match(was0.find(mapRule), /Return words such as/);
        assert.match(is0.find(mapRule), /Viewing a map never moves him/);
        const remaining=l=>!n2(l) && !partyLine(l) && !mapRule(l);
        const was = was0.filter(remaining), is = is0.filter(remaining);
        // Mechanikrunde N6 A (ENT-422): Ruleset 2's use line (content/commands.json plan_summary) adds his use of a thing
        // where it is; Ruleset 1 keeps the use line of plan-c0.5
        // User29 P04: Ruleset 2's story prompt names a sprint before a fight in the move line (SPRINT_SCENE); a fight's and
        // Ruleset 1 keep it
        // User30 .289 A3: Ruleset 2's sell and offer.accept lines (plan_summary) name the null object or offer whose bid the
        // engine assigns; Ruleset 1 keeps both lines of plan-c0.5
        const TRADE = ['- sell {object, qty, to, min_gold, price_evidence}', '- offer.accept {party_words, agreed_gold, offer, lines, qty, price_evidence}'];
        assert.deepEqual(was.map((l) => l.split(/[:.] /)[0]), [...(fight ? [] : ['- go {to, within}', '- use {object, qty}', ...TRADE, 'travel_frame']), '1', '7b', '7d', ...(fight ? [] : ['- move {dir, target, sprint}'])], JSON.stringify({ fight, privateQuests }));
        // Arch-Paket 4 (§13.6): Ruleset 2's story prompt adds the unlisted rule after the relation rule (UNLISTED_RULE)
        assert.deepEqual(is.map((l) => l.split(/[:.] /)[0]), [...(fight ? [] : ['- go {to, relation, mark, after, guide, alone}', '- use {object, qty}', ...TRADE, 'go.relation', 'Unlisted targets']), '1', '7b', '7d', ...(fight ? [] : ['- move {dir, target, sprint}', ''])]);
        if (!fight) assert.equal(is[1], `${was[1]} Something here that is not his, used only where it is (touched, drunk from, held a moment, a rope pulled), is use with its id too: it stays there and does not become his; take only to take it along.`);
        if (!fight) assert.deepEqual([is[2], is[3]], [`${was[2]} object: null when he sells a buyer's whole lot without naming a thing.`, `${was[3]} offer: null when his acceptance names no listed one (the engine finds it by party and total).`]);
        // rule 1 without the way to 7d; 7b with go.to {scene} for an approach here; 7d with "whenever she is ready" among the
        // cases of no movement, never a go with after
        const moveLine = (l) => l.startsWith('- move {dir, target, sprint}');
        if (!fight) assert.equal(is.find(moveLine), was.find(moveLine).replace(SPRINT_FIGHT_ONLY, SPRINT_SCENE));
        const ruled = was.filter((l) => !moveLine(l));
        assert.match(ruled[ruled.length - 3], /a plan or a condition for later \("if it moves, I'll …", "next time …"\), a memory/);
        assert.match(ruled[ruled.length - 2], /^7b\. Within this scene go\.to = \{"scene":"visible focus or standpoint"\} for an actual approach\. Observation alone needs no go\. For a journey or crossing, go\.to is the destination/);
        assert.match(ruled[ruled.length - 1], /following someone to a place he names \("I follow her to the hall" is go there\)\. No movement: a question \("Shall we go ask him now\?"\), a proposal ending in a question mark, "whenever she is ready", "later", a wish or a plan, someone else's offer or agreement alone\./);
        assert.doesNotMatch(before, /go\.relation|go with after|MARKS id he goes to|a go that waits for something/);
        if (fight) continue;
        // the go line of Runtime V4-A (P1) and the travel_frame instruction where the relation rule stands
        assert.equal(was[0], '- go {to, within}: For local movement toward a perceptible person, sign or vantage in this scene use to:{"scene":"focus in his words"}. Looking alone takes no GO. Following directions out of a building or into another site changes the location. For actual travel, entry or crossing use the established place id, or {"new":"place name"} for a genuinely new site. within is only the established habitat for exploring an unnamed part of it.');
        assert.ok(before.includes('\n\ntravel_frame: "stay" for directions only, refusal, postponement or an unaccepted proposal; "local" if ordinary scene details are unrestricted. For a chosen or requested continuation without unconditional GO: {"choice":"literal player words","to":"destination in choice","with":"present guide ID","after":"short literal subject of the prerequisite"}; use null for absent details. This books no departure. An actual walk to someone or to trade at a visible nearby business is GO to its established place; moving up to someone already present is ordinary scene action.\n\n'));
        assert.equal(is[4], RELATION_RULE);
    }
    // Paket 1C: the same prompt but its money in gold (rule 11, the max/min/amount/agreed field names, the bed and ferry examples):
    // until A0 [51004, 50441, 21344, 20948]
    // Korrekturrunde 1 (K1-09): the activity line names "dusk or sunset = evening" (+26 characters each); until then
    // [50744, 50181, 21346, 20950]
    assert.deepEqual(sizes, [50770, 50207, 21372, 20976], 'E2: story and fight, with and without private quests (P1)');
    // the user message: the catalog lines of plan-c0.5, as they were worked out (OR282-B03/C05, User24); Ruleset 2 has none (P2)
    const r1 = (st) => { st.meta.ruleset = 1; return st; };
    const HABITAT = 'realm.valedorn_crown.the_wooded_bends_of_the_millbrook_road_east_of_alderwatch';
    assert.deepEqual(userLines(r1(bath())).filter((l) => REMOVED.test(l)), ['LOCAL REACH: go.to {"scene": …} ends at most at a site of Glassmere; out of bathhouse by the old laundry weir into Glassmere itself is go.to = the id of Glassmere, or a focus that names Glassmere. Setting out for a destination outside Glassmere is a journey: go.to = its known id, or {"new": "<the destination>"} when it is not known.']);
    // ADAPTED MOCK (Arch-P3/4, §13.4.5): CURRENT HABITAT reads the area model's populations; User25's state (old hunting model)
    // carried over to it (tests/helpers/area_model.js)
    assert.deepEqual(userLines(r1(withAreas(foldChat(U25.slice(0, 17)).state))).filter((l) => REMOVED.test(l)), [
        'LOCAL REACH: go.to {"scene": …} keeps him at the wooded bends of the Millbrook road east of Alderwatch, a standpoint within it. Setting out for a destination beyond it is a journey: go.to = its known id, or {"new": "<the destination>"} when it is not known.',
        `CURRENT HABITAT: ${HABITAT}. A GO following this population's signs to a local den or part uses within:${HABITAT}. Actual departure, another settlement, or an independent new place uses within:null. Never infer a local population merely from similar species.`]);
    const gate = r1(bath());
    gate.scene.at = GROTTO; gate.scene.present = ['pc'];
    assert.deepEqual(userLines(gate).filter((l) => REMOVED.test(l)), ['The current place is the dungeon access. Movement ending on this side is go to {scene: the local standpoint}. Choose the first section only for movement through the access.']);
    assert.deepEqual(userLines(bath()).filter((l) => REMOVED.test(l)), [], 'Ruleset 2');

    /** A recorded chat as a campaign of Ruleset 1 (its campaign.started). */
    const ruleset1 = (chat) => { const c = structuredClone(chat); for (const m of c) for (const e of (m.extra?.avereth?.events || [])) if (e.t === 'campaign.started') e.d.ruleset = 1; return c; };
    /** The planner requests of a turn, the scripted answers in order (a request beyond them is cancelled). */
    const requestsOf = async (chat, text, answers) => {
        const c = [...structuredClone(chat), { name: 'You', is_user: true, is_system: false, send_date: '', mes: text, extra: {} }];
        const asked = [];
        await prepareGenerationAsync(c, content, { type: 'normal', llm: async (req) => {
            if (/^plan/.test(req.purpose)) asked.push(req);
            if (!/^plan/.test(req.purpose) || asked.length > answers.length) throw Object.assign(new Error('no scripted answer'), { code: 'LLM_CANCELLED' });
            return answers[asked.length - 1];
        } });
        return asked;
    };
    const BATH = 'loc.glassmere.bathhouse_by_the_old_laundry_weir';
    const bathChat = ruleset1(U24.slice(0, 61));
    const text = '*once the worker brings my boots i walk to the physiker*';
    // the request of the turn and of its repair: the prompt of Ruleset 1 (User24 plays without private quests); a go without
    // its to stays the repair of before E3 there (P3), and the repair turn repeats the same system and user message
    const [first, repair] = await requestsOf(bathChat, text, [JSON.stringify({ commands: [{ seq: 1, type: 'go', to: null, quote: 'i walk to the physiker' }] }), '{"commands":[]}']);
    assert.deepEqual([first.purpose, repair.purpose, repair.messages.length], ['plan', 'plan_repair', 4]);
    assert.equal(first.messages[0].content, plannerSystem(vocab, { privateQuests: false, ruleset: 1 }));
    assert.ok(first.messages[1].content.includes('\nLOCAL REACH: go.to {"scene": …} ends at most at a site of Glassmere;'));
    assert.deepEqual(repair.messages.slice(0, 2), first.messages);
    assert.match(repair.messages[3].content, /^Your answer was not valid: .*\.to: matches none of anyOf/);

    // a walk he makes wait for something, answered as that prompt asks (7d, the travel_frame instruction): no command and
    // the frame. One planner and one extractor call; he stays in the bath, the walk the reply tells anyway is refused and
    // said (AK5: his condition). Until this fix the prompt asked for go with after, whose after the parse of Ruleset 1 drops:
    // "GOES — to physiker's shop …" without the condition, booked inside the shop
    const frame = { choice: 'once the worker brings my boots i walk to the physiker', to: 'the physiker', with: null, after: 'the worker brings my boots' };
    // ADAPTED MOCK (Arch-P3/4): the told walk was an arrive at the known shop (no line in the line contract): the shop seen with
    // him there (place, alaric_here), as in P7
    const report = JSON.stringify({ type: 'place', ref: PHYSIKER, name: "physiker's shop on Tanner's Row", kind: 'site', known: 'here', alaric_here: true });
    const t = await playTurn(bathChat, text, "The worker did not come back with his boots. Alaric grew tired of waiting, walked out barefoot down Tanner's Row and into the physiker's shop, where a lean man in spectacles looked up.",
        { plan: [{ purpose: 'plan', content: JSON.stringify({ commands: [], travel_frame: frame }) }], extract: [EXTRACT(report)] });
    assert.deepEqual(t.asked, { plan: ['plan'], extract: ['extract'] }, 'AK5: no further provider call');
    assert.match(rec(t.chat[t.u]).events.find((e) => e.t === 'outcome.recorded').d.outcome.actions[0], /^NOTHING TO BOOK/);
    const o = await observe(t.chat, t.x);
    // Arch-P3/4 (§13.4.3, §13.7.5): as P7 – AK3/AK4 without the report (no correction of a place), nothing refused (arrive:no_go)
    // and nothing missed (not_chosen): the shop he has no step to is never booked, he stays in the bath
    hard(o);
    assert.equal(o.state.scene.at, BATH);
    assert.ok(!o.record.events.some((e) => e.t === 'scene.moved'), 'no move');
    assert.deepEqual((o.record.rejected || []).map((x) => `${x.type}:${x.rule}`), []);
    assert.deepEqual(o.record.end.missed, []);

    // a track he follows (User25 M17, its archived plan-c0.5 answer and report): the prompt asks for the activity search
    // (CURRENT HABITAT, no relation rule); one search check, booked at the wolf den, one planner and one extractor call.
    // Until this fix it asked for go with relation search, which the parse of Ruleset 1 makes a local approach without check
    // ADAPTED MOCK (Arch-P3/4, §13.4.5): the recording carried over to the area model (as P8)
    const groundChat = ruleset1(areaChat(U25, (c) => foldChat(c), 17).slice(0, 17));
    const [ask] = await requestsOf(groundChat, U25[17].mes, U25[17].extra.avereth.plan.raw);
    assert.ok(ask.messages[1].content.includes(`\nCURRENT HABITAT: ${HABITAT}. A GO following this population's signs to a local den or part uses within:${HABITAT}.`));
    assert.doesNotMatch(ask.messages[0].content, /go\.relation/);
    const sreport = archivedReport(U25[18], 0);
    const s = await playTurn(groundChat, U25[17], proseOf(U25[18], 0), { extract: [EXTRACT(sreport)] });
    assert.deepEqual(s.asked, { plan: ['plan'], extract: ['extract'] }, 'AK5: no further provider call');
    const sr = rec(s.chat[s.u]);
    assert.deepEqual(sr.events.find((e) => e.t === 'cmd.interpreted').d.commands.map((c) => `${c.type}:${c.kind}`), ['activity:search']);
    assert.equal(sr.events.filter((e) => e.t === 'check.recorded').length, 1, 'the search check of the activity');
    const so = await observe(s.chat, s.x);
    hard(so, sreport);
    assert.match(so.state.places[so.state.scene.at].name, /wolf den/i);
});
