// .281 Etappe 12 Teil D – I-P0 prompt hygiene (Fachplan I §3, Beleg 02 §4; ENT-227, ENT-286, ENT-287, ENT-202).
// The static prompts carried world content of one live board as their format examples: the board generator's task and
// end-state example (bog striders at the eel-weirs of the Reed Flats, 7 of 18 natural runs), the delivery examples
// (Fenwick, the toll clerk, Quarry Gate Toll Station, Gretha at Thornhollow, the Receiving Shed), the extractor's
// alternative of quest.ready (a strider that fled the flats), the planner's hand-over to Sister Maren, the interpreter's
// smoked eel, and the city text's "folk of other peoples" (Kanon §8, ENT-206/286). The examples carry placeholders or
// neutral words now; every form word the parsers and validators read stays (Beleg 02 §4.4 item 1), and the A and C
// board prompts still differ in their two rules only (planner_c6). One cause, one test: red on .280 (the motif words are
// there), green here. No model call, no provider.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { boardRequest } from '../../src/v4/guild.js';
import { extractorSystem } from '../../src/v4/extract.js';
import { plannerSystem } from '../../src/v4/planner.js';
import { interpreterSystem, EXAMPLE_MESSAGES } from '../../src/v4/interpret.js';

const content = await loadProductContent();
const MOTIFS = [/bog strider/i, /\bstriders?\b/i, /Reed Flats/i, /\bflats\b/i, /eel-weir/i, /\beels?\b/i, /Fenwick/, /toll clerk/i, /Quarry Gate/i,
    /Thornhollow/, /Gretha/, /Quarry Camp Infirmary/i, /Receiving Shed/i, /Sister Maren/, /other peoples/i];
const motifs = (text) => MOTIFS.filter((m) => m.test(text)).map(String);

test('I-P0 (ENT-227/286/287): no world motif of a live run in the static prompts and the city text; the form words stay', async () => {
    const g = await campaign(content);
    const s = g.state();
    const need = { branch: 'loc.alderwatch', rank: 'Novice', missing: 5, day: 1, have: [] };
    // the board generator in every profile it is asked in: A (planner off), C with deliveries (no profile: the delivery
    // examples of D2a), the count board (switch off) and the variable board (switch on)
    const boards = {
        A: boardRequest(s, content, need).system,
        C: boardRequest(s, content, { ...need, c: true }).system,
        count: boardRequest(s, content, { ...need, c: true, profile: 'count_hunt_clear' }).system,
        variable: boardRequest(s, content, { ...need, c: true, profile: 'count_hunt_clear_v' }).system,
    };
    const prompts = { ...Object.fromEntries(Object.entries(boards).map(([k, v]) => [`board ${k}`, v])),
        extractor: extractorSystem(content.deltaVocab), planner: plannerSystem(content.commandVocab), interpreter: interpreterSystem(content.commandVocab),
        'city text': JSON.stringify(content.rules.settlements.crowd) };
    for (const [name, text] of Object.entries(prompts)) assert.deepEqual(motifs(text), [], `until .280: ${name} carries a live run's world motif`);
    // the form words: task and desired_end_state apart where the generator writes them, the A and C prompts alike;
    // .287 A3 (V3): a counted board gets both from the engine (count and variable), the variable contract keeps its own
    for (const name of ['A', 'C']) {
        const sys = boards[name];
        assert.match(sys, /- task is what the notice asks the adventurer to do, one imperative sentence the board shows \("Hunt the <creature> at <place> so <what the client needs> can go on again\."\)\. desired_end_state is the COMPLETE outcome the Guild recognizes when it is reached \("The <creature> are culled and <what the client needs> goes on again\."\)\. Keep the two apart\./, name);
    }
    for (const name of ['count', 'variable']) {
        assert.doesNotMatch(boards[name], /- task is what the notice asks|desired_end_state is the single semantic completion gate/, name);
        assert.match(boards[name], /- The engine writes the task and end state of each listing.* from its objectives: write neither there/, name);
    }
    assert.match(boards.variable, /- The variable contract keeps its own task and desired_end_state \(its shape below\)\./);
    // the delivery examples (unreachable in the product's count profiles, D2a): the parser's forms "<who> at <place>" and
    // "deposit at" and the typed delivery object, with placeholders
    assert.match(boards.C, /delivery:\{v:1,mode:"give",recipient_kind:"name" or "role",recipient:"<name>" or "<role>",place:"<exact place>"\}/);
    assert.match(boards.C, /where "<role> at <place>" or "<name> at <place>", or "deposit at <place>"\./);
    assert.match(boards.C, /never "Recipient", "someone", "staff" or other placeholder/, 'the rule against a placeholder receiver stays');
    for (const name of ['count', 'variable']) assert.doesNotMatch(boards[name], /recipient_kind/, `${name}: no delivery is generated on this board`);
    // the extractor keeps the one-sentence form of an alternative outcome
    assert.match(prompts.extractor, /how the story reached the outcome otherwise \("the last of them fled for good"\), else null/);
    // the planner's hand-over: go, then give, to a role
    assert.match(prompts.planner, /\("I go to the healer and hand her the basket", "I'll follow you up to hand it over myself"\): go, then give \{object, to\}/);
    // the interpreter's examples: the same number and commands, smoked fish
    assert.match(prompts.interpreter, /OFFERS: offer\.ferry \(ferryman: l1 crossing 2 gold, l2 smoked fish 3 for 2 gold\)\nMESSAGE: \*i paid the ferryman/);
    assert.match(prompts.interpreter, /MESSAGE: Six of the fish, please\.\n→ \{"commands":\[\{"seq":1,"type":"offer\.accept","offer":"offer\.ferry","lines":\["l2"\],"qty":6,/);
    assert.equal(EXAMPLE_MESSAGES.length, 15);
    // ENT-286 A: the city's day text names travellers of other realms
    assert.match(content.rules.settlements.crowd.city.day, /craftsmen at open fronts, now and then travellers from other realms in their own dress$/);
});
