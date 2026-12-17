import { hasPartner } from '../combat_roles.js';
import {negotiationPlanText, surrenderWords} from './surrender.js';
import {combatSlot} from '../combat.js';
import { reconcileHudPlan, normalizeHudBinding, hudCommands } from '../action_input.js';
import { commandVocabFor } from './interpret.js';
import { privateQuestsOf } from '../content.js';
import { deliveryHandover } from './delivery.js';
import { jobAction } from './private_jobs.js';
// Prototype C (docs/PROTOTYPE_C.md; the working hypothesis is docs/ARCHITECTURE_C.md Rev. 3, frozen at 717e2f7 on the
// branch chatgpt/narrator-gm-tools-2026-10-02): the semantic planner
// of a V4 campaign. Behind the setting `planner` (off by default) it replaces the regex reading of free text
// (src/intent.js parseIntent: fights, attacks, stealth) and the story interpreter (src/v4/interpret.js) with ONE LLM
// call that writes down what Alaric means. A small validator checks structure/state and resolves explicit offered class names;
// the mapping hands the result to the engine's existing inputs, so engine, dice, events, state and swipes stay A's:
//
//   fight, skill use, world use, stealth  -> a parsed intent for playerTurn (src/engine.js), as parseIntent wrote it
//   story commands (go, pay, search …)    -> typed commands for playerTurnV4 (src/v4/turn.js), as the interpreter wrote them
//   a question back to the player         -> a System panel; nothing is spent or rolled
//
// The answer has the interpreter's format ({"commands": [...]}) so its vocabulary, rules, examples and schema are
// reused unchanged; the planner adds eight types: use_skill, ability_world, move, flee, stealth, attempt, other, clarify.
// Pure module: the host makes the call (src/v4/runtime.js), the same state and answer give the same result.
import { normText } from '../util.js';
import { formatGold } from '../economy.js';
import { spendsStatPoints, assignHint } from '../commands.js';
import { mentionedSkills } from '../intent.js';
import { activeHostiles } from '../combat.js';
import { attackTargetHere, sceneHandle, inPlay, tacticalHere, areaCaught, sceneStep, burstAim, sideOf, uniqueAreaAim } from './scene_handles.js';
import { routePlaces } from './catalog.js';
import { itemEffectOf, rulesetOf, skillOf } from '../content.js';
import { actionsOf, weaponAttackOf, weaponAttackNamed } from '../derived.js';
import { restoreOf } from './items.js';
import { settlementOf, placeName, lineage } from './domain.js';
import { populationsOf } from './population.js';
import { dungeonOf, roomKnown } from './dungeon.js';
import { guildSide } from './guild.js';
import { settlementArea } from './movement.js';
import { extractJsonObject } from './json.js';
import { validate } from './schema.js';
import { interpreterSystem, vocabularyText, catalogText, interpreterSchema, PLAIN_FORMAT, amountErrors, financeHints, optionalArgs } from './interpret.js';
import { travelFrame } from './travel_continuation.js';
import { anchorQuote } from './agency.js';
import { openGoals, goalText, inFight } from './growth.js';
import { composerFunctions } from '../skill_composer.js';
import { disciplineTags, skillAspects, DEFENSE } from '../skills.js';
import { CORE_STATS } from '../passives.js';
import { PRICE_QUESTION, acceptanceWhy, rateUnits, tradeObject, tradeTermsWhy } from './trade.js';
import { unlistedOf, beingField } from './unlisted.js';
import { fieldOptions } from './field.js';

// .281 (Fable review .279 V1): plan-c0.3 – rule 8b, the camp's watch and shelter as fields of the activity (cmd-1.10)
// .281 Etappe 9 Teil B (F5b, within plan-c0.3): the CATALOG's directories are tiered (switch "Verzeichniskappen": PLACES
// with a note of the known places not listed, OBJECTS and QUESTS beyond their caps short, PRESENT beyond twelve short);
// GEAR MARKET in full only in a trade, else one line. The rules and the answer format are unchanged.
// Note extended in .281 Gegenreview 1 (ENT-334): a known place his message or the last reply names by a word of its own
// name that no other known place carries is protected in PLACES too (before, only by its whole name).
// Note extended in .281 Etappe 12 Teil C (D1a; ENT-120 O4-C): the command list carries quest.turn_in's typed field partial
// (cmd-1.10, content/commands.json): his explicit choice to settle a contract's partial tier; the rules are unchanged.
// Note extended in .281 Etappe 12 Teil D (I-P0; Fachplan I Beleg 02 §4.2, ENT-227): the hand-over example goes "to the
// healer" (before, a person's name, Sister Maren, that {"new": "<who>"} could carry into a person), and the shared
// examples of src/v4/interpret.js sell "smoked fish" (before, smoked eel, ENT-202); form and rules are unchanged.
// Note extended in .281 Gegenreview 2 Nr. 19 (ENT-354/360): in the CATALOG's OFFERS a lot part of which was bought shows
// what is left and its price ("1 left, 3 cp for them", as TRADE HERE NOW); nothing else changed.
// .282 K9 (S2, GPT-282-01, ENT-381): plan-c0.4 – move carries the optional field sprint (true: he runs two bands as his whole
// turn in a fight; absent or null: one step as before); its line in the command list and one fight rule. Nothing else.
// User24 (Fachplan §1.2, ENT-400): plan-c0.5 – the LOCAL REACH line names the way out of the building he is in into the
// settlement itself (its id, or a focus naming it), as the go rule says for leaving a building. Nothing else.
// Fachplan Reise/Ort/Szene §7.1 (E3): plan-c0.6 – the planner contract of a go (cmd-1.11): its optional relation, mark,
// after, guide and alone; one relation rule (RELATION_RULE) in place of the catalog lines LOCAL REACH, CURRENT HABITAT and
// the dungeon access hint and of the travel_frame instruction (a recorded travel_frame is still read, travelFrame, until
// E4b); rule 7b no longer ties go.to {scene} to an approach; within is no longer listed. No other rule changed.
// Review of E3 (within plan-c0.6): rule 1 sends a go that waits for something to 7d; 7d makes setting off once something
// happens first a go with after ("whenever she is ready", until now no movement) and marks its no-movement cases, a refusal
// among them, with travel_frame "stay": the veto of the planner substitutes kept until E4b (localApproach, the trade
// search's limit, reportedContinuation); the object form stays replaced by go after/guide. 7b drops the two sentences the
// go line says (to {scene}, looking takes no go); the relation rule narrows exit to a building, room or Dungeon part and
// search to one search of the area or a track; mark is defined in the go line only, the way out of a building in the rule
// only. A go that names no destination of its own may give to null (parsePlan); a campaign of Ruleset 1, whose engine reads
// none of the fields, has no such contract (integration). The interpreter prompt of Runtime V4-A (interp-4.6) is the one
// before E3 again (interpret.js, plan). Every planner prompt of Ruleset 2 stays shorter than with plan-c0.5.
// Review of E3, round 2 (within plan-c0.6; fixes-4, parity-0): a campaign of Ruleset 1 keeps the whole prompt of plan-c0.5
// (PLAN_C05: its rules 1, 7b and 7d, the travel_frame instruction, the go line {to, within}, LOCAL REACH, CURRENT HABITAT
// and the dungeon access hint); the prompts of Ruleset 2 stay as they are, and so does the parse of both.
// Note extended in .286 (shared prompt patch A2 of the ABC2 comparison, with the open movement authority): the relation rule
// adds that every message in which he himself changes where he is has its go (in, out, over to something shown, along with
// a guide), an exit then a go for "out of X and across to Y", and that after is never a time limit. No field, schema or
// answer format changed.
// plan-c0.7-exp-arch1 (EXPERIMENTELL, Architekturtransformation Paket 1C, ENT-417): the examples name gold, the only
// coin; the commands' money fields are in whole gold without currency_quote (cmd-1.12-exp-arch1). Nothing else changed.
// plan-c0.8-exp-arch4 (EXPERIMENTELL, Architekturtransformation Paket 4, Fachplan §13.6): a target of his action without a
// catalog id carries unlisted {kind, name, here} on its command (UNLISTED_RULE; Ruleset 2 only), here read from the end of
// the last reply, now 1000 characters of it (recentText); the engine restores presence or existence before the handler
// (src/v4/unlisted.js). No extra call; nothing else changed.
export const PLANNER_VERSION = 'plan-c1.0-atlas';

export const MECH_TYPES = ['use_skill', 'ability_world', 'move', 'sidestep', 'flee', 'stealth', 'attempt', 'field', 'other', 'clarify'];

// --------------------------------------------------------------------------------------------- prompt
// Role, rules and examples are the ones P0/S4b measured (tools/p0/lib/s4b.mjs, arm p1), adapted to the frozen schema:
// one use_skill instead of attack/skill, "skill": null for an attack without a named skill, target_words for a world
// use, the meaning (flee, search, go, wait) instead of the fight's mechanics.
export const PLANNER_ROLE = 'You are the intent planner of the Avereth engine. You read one PLAYER MESSAGE and write down the engine actions Alaric himself takes in it. The engine resolves them: it decides every outcome, roll, number and cost, and whether something works at all. You never decide or describe an outcome.';

export const MECH_RULES = [
    'Ordinary meals such as "I eat breakfast" are other deeds, not activity rest/sleep/wait and not kind activity. Eating alone grants no recovery. An independently chosen rest still needs its normal duration.',
    'Accepting an offer of help with selling, arranging a broker visit or discussing a future sale is conversation, not an immediate sell or a question demanding sale quantities. Preserve only independently authorized movement. A present decision to sell particular goods still uses sell/offer.accept and genuinely missing transaction details may use clarify.',
    'Private jobs: an actual go, work/craft/search/gather/errand activity, other deed, attempt, give or use_skill may carry optional job: the exact PRIVATE JOBS id whose work Alaric explicitly undertakes. This links intent, not success. Omit job for mere acceptance, questions about terms, unrelated travel/shopping, resting, wishes or future plans. "I push the cart all the way to the market" is one go with job, not a required extra work input. "I accept and start pushing" can contain quest.accept plus that go. Actually giving requested information is an other deed with job; talking about terms is not. Never mark quest.accept itself as work.',
    'Actions with skills, in fights and on things (commands of the same list; the engine decides what is possible now and every outcome):',
    '1. Only Alaric\'s own deeds in this message. Not an action: a question ("Can I …?"), a wish, a thought, a plan or a condition for later ("if it moves, I\'ll …", "next time …"; a go that waits for something: 7d), a memory, ordinary dialogue or threats (except actually supplying requested private-job information), anything another character does. Such a message gets an empty list.',
    '2. A thing he holds (OBJECTS held by Alaric: a tool, food, a potion) that he uses is the story command use with its id, never a skill: "I use the flint and steel to make a light" → use. Skills: use only the ids under KNOWN SKILLS. Players misspell and paraphrase skills: if exactly one known skill fits what he names or describes, use that skill. If he names a skill Alaric does not know, write {"new": "<the name he used>"}; never put a different skill in its place.',
    '3. An attack that names no skill and hints at none ("I strike the rat", "I hit it", "I shoot at it"): "skill": null; the engine uses his Basic Attack. Use the Basic Attack id only when he says "basic attack".',
    '4. Targets: opponents and people by their id. Resolve labels and parts of labels ("B" for "Cave Rat B"), descriptions against the catalog (wounded, ENGAGED = right in front of him, the farthest, a size or kind), pronouns, ENGINE FACTS and RECENT. A target who is not here: {"new": "<description>"}. An area skill needs no target (null). When he names no target at all, null.',
    '5. A known skill used on a thing instead of a creature or person is ability_world: target = an OBJECTS or FEATURES id or {"new": "<the thing>"}; target_words = his exact words for the thing the skill acts on (not the thing he wants to affect in the end); goal = what he wants to happen, in a few of his words. Do not judge whether it can work.',
    '6. Ask instead of guessing: if, after the catalog, ENGINE FACTS and RECENT, two or more readings remain that would play out differently (another target, another skill, another kind of action), answer with one clarify about that point and nothing else. If exactly one reading fits, act and do not ask.',
    '7. Write what he means: in a fight, getting away from it is flee; outside a fight, getting away to another place (back the way he came, through a way he knows, to a room or place) is go, also when he calls it fleeing, backing away or withdrawing (7a and 7c say where "back" leads), and flee only when he names no place to go; stepping back or closing in during a fight is move (chasing one who runs: move "closer" with its target); going somewhere is go; waiting is activity with kind "wait". Write every action he intends, even if it may be impossible now: the engine decides what is possible.',
    '7a. Viewing a map never moves him. Use known IDs or his own goal, no added stops. Resolve "back", "return", "the city" and "where I came from" via RECENT ROUTE and known PLACES. Clarify multiple fits. Never invent a return destination.',
    '7b. For a journey or crossing, go.to is the destination, never the way there. A route, path or way he names ("through the forests", "along the river", "not past the waystation", "by the coast road") is how he travels: to is the destination\'s known id (or {"new": "<the destination>"} when it is not known), and the route stays in his words for the story. A route is never a place of its own.',
    '7b-route. A present route choice addressed to a guide ("Up the rocks on the left — we look first") is go when RECENT shows that guide just asked which way to proceed. Copy the known destination id; companions and route wording never become a new destination. A hypothetical route, a question or somebody else choosing remains no go.',
    '7b. Does Alaric choose to set out this turn? Accepting a guide, accompanying someone or helping them along a chosen stretch is go. Use RECENT to identify the offered destination or agreed short leg; quote his own decision. If he chooses to wait or work first and then set out, keep the chosen steps in order. If he promises a later errand but stays to ask and hear directions, keep his present actions and leave departure open. An invitation alone, a purchase discussion or a paused journey grants no movement. Never extend his choice to a farther destination.',
    '7c. In a dungeon (EXITS listed): going through a way is go with the id of the room it leads to, also when he names the door, stair or passage ("I take the stair down"); "back" or "the previous room" is the room he came from (RECENT ROUTE); a known room further on is go with its id (the engine checks the way). Going on into a part nobody has shown yet, or down where an EXITS line offers it, is go {"new": "<his words>"}. Opening or forcing what blocks a way is attempt on its FEATURES id; looking for another way is activity search.',
    '7d. Setting off now is go: an announcement of his own movement in the present ("I\'m heading back to the Guild hall", "I head out"), a call to set off together now ("Let\'s go to …", "We head out to …"; "Let\'s walk the lines" is go plus the activity), a deed at another place he names ("I go check the traps" is go plus the activity), following someone to a place he names ("I follow her to the hall" is go there), once something happens first ("whenever she is ready": go with after). No movement (travel_frame: "stay"): a question ("Shall we go ask him now?"), a proposal ending in a question mark, a refusal, "later", a wish or a plan, someone else\'s offer or agreement alone. Before a fight, stepping toward or back from someone here is move; getting away from a fight is flee; once he is out of it, going somewhere is go.',
    '7e. Going to a room or bed of the place he is in is go there, also when he sleeps or rests there after it ("I go up to my room and sleep" is go {"new": "my room"} plus activity sleep). Resting, sleeping or waiting where he is ("I rest downstairs by the fire; I stay here") is the activity alone, no go; paying for a room is no go.',
    '8-trade. buy.max_gold and sell.min_gold are TOTAL limits for the selected quantity. Convert an explicit unit rate times qty; quote that item’s exact original price clause separately. Never sum prices of unrelated items. Select only positions bought and paid for now. A bed paid now and breakfast taken/paid tomorrow are separate transactions: accept only the bed now. Copy the payment clause as its quote. For separate current item prices, keep each price with its item; do not replace them with an invented total. A later meal is not prepaid merely because he mentions it.',
    '8. Several actions in one message: one command each, in his order. One trade is one buy/sell/offer.accept, including payment and goods: do not add a pay or give for it. Appraisal (check it and pay what it is worth) is sell with no agreed price, not a free give or acceptance of a provisional bid. A requested discount is a counteroffer, not acceptance of the old price. For an explicit sale followed by an independent question about other goods, use just the sale clause as its exact quote and leave the question to narration. Never substitute an open offer of another party. Something he does that no command fits: other.',
    '8a. A present decision to turn in for the night, spend the night sleeping, or go to bed is activity sleep (until morning when he means overnight). Distinguish a choice to rest now (rest), sleep (sleep), and deliberately let time pass (wait). Discussing or intending a later rest books none. Buying a room is separate and does not itself book sleep. Merely finding/asking for a bed, mentioning a purpose to rest, or saying "I wake at dawn" is not an unperformed sleep action. Never infer sleep from narrator prose; the engine checks lodging and recovery.',
    // .281 (Fable review .279 V1, ENT-130/131/309, cmd-1.10): the watch and the shelter of his camp are typed fields; the
    // engine reads no words of his for them (until .280 "I sleep under the stars; the tent stays in my pack" sheltered him
    // and "I wait for Doran to take the watch" was his own watch)
    '8b. His camp: watch and shelter are fields of that rest, sleep or wait, never commands of their own. watch: true only on the wait in which Alaric himself deliberately stays awake to keep watch, else null (waiting for someone, sleeping, resting, or another keeping the watch is no watch of his). shelter: the OBJECTS id of the tent or tarp (held by him or someone with him) he puts up or sleeps under for this rest or sleep, else null (packed, rolled up, sleeping in the open). Examples (OBJECTS: obj.x.tarp (oiled tarp, held by Alaric)): "I string up the tarp and sleep till dawn" → {"commands":[{"seq":1,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"dawn","watch":null,"shelter":"obj.x.tarp","quote":"I string up the tarp and sleep till dawn"}]}; "I sleep in the open, the tarp stays rolled up" → {"commands":[{"seq":1,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I sleep in the open"}]}; "I stay up and keep watch over the camp for two hours" → {"commands":[{"seq":1,"type":"activity","kind":"wait","what":"keeping watch over the camp","minutes":120,"until":null,"watch":true,"shelter":null,"quote":"I stay up and keep watch over the camp for two hours"}]}',
    '9. quote: the exact words of the message the command rests on, copied as they are (do not correct the spelling).',
    '10. An obstacle or danger listed in FEATURES that he deals with himself is attempt: feature = its id; aim "examine" (he looks it over, tests or studies it), "pass" (gets past, across, over, through or around it) or "disable" (disarms, opens, breaks, removes or makes it harmless); approach = his words for how; stat = what his way takes: AGI (balance, jump, dodge, slip past), STR (climb, lift, force, hold on), VIT (endure), PER (spot the safe way), INT (work out a mechanism), WIL (steel himself), or null; tool = the OBJECTS id of a thing he holds and uses for it, or null; possible = false only when his way plainly cannot work on it as the catalog describes it, else null. Looking for something hidden is activity search, never attempt.',
].join('\n');

export const MECH_COMMANDS = [
    '- use_skill {skill, target}: a skill, or a plain attack, against a creature or person, or a skill on himself. skill: an id from KNOWN SKILLS | {"new": "<his name for it>"} | null; target: an id from OPPONENTS or PRESENT | {"new": "<description>"} | null (null also for a skill on himself)',
    '- ability_world {skill, target, target_words, goal}: a skill used on a thing. skill as above; target: an id from OBJECTS | {"new": "<the thing>"}',
    '- move {dir, target, sprint}: dir "closer" | "away"; target: an id | null; sprint: true only in a fight when he runs as fast as he can, two bands as his whole turn ("I sprint away", "I dash at the archer"), else null',
    '- flee {}: he tries to get away',
    '- stealth {}: he hides here as a standalone action. For a stealth approach to movement OUTSIDE combat, keep the actual go, journey.continue or local move and add optional manner:{kind:"stealth",scope:"action"|"destination"} to THAT command instead of a competing stealth command. action means this movement is quiet; destination means travel normally and sneak only when the established destination is actually reached (go/journey.continue only). Quotes include his words for the action and its approach. A later independent hide is still a separate action, not a movement modifier. The engine decides arrival and Detection against actual observers. This grants no extra step/attack, access, success or lasting stealth mode. Do not put manner on searches, takes, skills or other actions yet, or in combat.',
    '- attempt {feature, aim, approach, stat, tool, possible}: he deals with an obstacle or danger of FEATURES (rule 10)',
    '- other {what}: an action of his that no command fits; what: a few of his words',
    '- clarify {about, question, options}: instead of acting; about "target" | "skill" | "action"; question: one short question to the player; options: ids or short texts',
].join('\n');

// .300 AP-08 (Abschließende Problemliste .298; C1-04, I365–I369: the field work of a Guild contract – take a person along,
// catch an animal alive, drive one off, clear an obstacle of the contract, keep the watch – only by #field or a stage
// button): his own words reach the same judge (field_action.js fieldEvents) as one typed command. The line, its rule and
// its example are in the prompt only when the catalog lists FIELD WORK (an active contract of his has work here); every
// other prompt is the one of before, character for character.
export const FIELD_COMMAND = [
    '- field {act, target}: the work of one of his Guild contracts listed in FIELD WORK, which he does now: act "guide" (he takes the person along), "catch" (he catches the animal alive), "drive" (he drives it off), "clear" (he removes the obstacle), "stand" (he keeps the watch); target: the id FIELD WORK lists for it',
    '11. Work listed in FIELD WORK that he does now is field with its act and its id (taking the person along, catching the animal alive, driving it off, removing the obstacle, keeping the watch), never other or attempt. Killing the animal is use_skill; a question about the work, a plan for later or an offer to do it is no field.',
    'Example (FIELD WORK - catch mon.work.goat.0: the stray nanny goat): "*I edge closer and grab the goat by its horns*" → {"commands":[{"seq":1,"type":"field","act":"catch","target":"mon.work.goat.0","quote":"I edge closer and grab the goat by its horns"}]}',
].join('\n');
export const FIELD_ACTS = ['guide', 'catch', 'drive', 'clear', 'stand'];

// written for the rules with a catalog of their own; no example is a message of the S4b corpus or the test corpora
export const MECH_EXAMPLES = [
    'Examples (another place, not the current scene). Example catalog: KNOWN SKILLS mage.frost_dart (Frost Dart: attack · single target), mage.basic_attack (Basic Attack: attack · single target), mage.ember_ring (Ember Ring: attack · area: opponents ENGAGED with Alaric; explicit NPC targets remain attackable) · OPPONENTS mon.x1 Cave Rat A (unhurt · ENGAGED), mon.x2 Cave Rat B (wounded · SHORT) · PLACES loc.mill (the old mill) · ENGINE FACTS: Cave Rat B bit Alaric (last round)',
    '- "Frostdart rat B!" → {"commands":[{"seq":1,"type":"use_skill","skill":"mage.frost_dart","target":"mon.x2","quote":"Frostdart rat B!"}]}',
    '- "I shatter the icicles with a Frost Dart so they bury the tunnel" → {"commands":[{"seq":1,"type":"ability_world","skill":"mage.frost_dart","target":{"new":"the icicles over the tunnel"},"target_words":"the icicles","goal":"bury the tunnel","quote":"I shatter the icicles with a Frost Dart so they bury the tunnel"}]}',
    '- "I call down Lightning on Rat A" → {"commands":[{"seq":1,"type":"use_skill","skill":{"new":"Lightning"},"target":"mon.x1","quote":"I call down Lightning on Rat A"}]}',
    '- "I go for the rat" → {"commands":[{"seq":1,"type":"clarify","about":"target","question":"Which one, Cave Rat A or Cave Rat B?","options":["mon.x1","mon.x2"]}]}',
    '- "Frost Dart the biter" → {"commands":[{"seq":1,"type":"use_skill","skill":"mage.frost_dart","target":"mon.x2","quote":"Frost Dart the biter"}]}',
    '- "I kick the one in front of me" → {"commands":[{"seq":1,"type":"use_skill","skill":null,"target":"mon.x1","quote":"I kick the one in front of me"}]}',
    '- "I back off a step and Frost Dart Rat A" → {"commands":[{"seq":1,"type":"move","dir":"away","target":null,"quote":"I back off a step"},{"seq":2,"type":"use_skill","skill":"mage.frost_dart","target":"mon.x1","quote":"Frost Dart Rat A"}]}',
    '- Ordinary area skills spare unselected allies and neutral bystanders. For an explicitly intended attack on multiple named actors, use optional targets:["id1","id2"] with the one use_skill command; target selects the range band. Never include incidental bystanders.',
    '- "I step right in among them and then Ember Ring" → {"commands":[{"seq":1,"type":"move","dir":"closer","target":null,"quote":"I step right in among them"},{"seq":2,"type":"use_skill","skill":"mage.ember_ring","target":null,"quote":"Ember Ring"}]}',
    '- "I bolt for the exit" → {"commands":[{"seq":1,"type":"flee","quote":"I bolt for the exit"}]}',
    '- (no fight) "I back away from the sleeping bear and slip back out to the old mill" → {"commands":[{"seq":1,"type":"go","to":"loc.mill","quote":"I back away from the sleeping bear and slip back out to the old mill"}]}',
    '- "Would Frost Dart even hurt them?" → {"commands":[]}',
    '- "\\"Back off or I\'ll freeze you,\\" I snarl." → {"commands":[]}',
    '- (no fight) "I search the nest for coins" → {"commands":[{"seq":1,"type":"activity","kind":"search","what":"coins in the nest","minutes":null,"until":null,"quote":"I search the nest for coins"}]}',
    '- (no fight) "I walk back to the old mill" → {"commands":[{"seq":1,"type":"go","to":"loc.mill","quote":"I walk back to the old mill"}]}',
].join('\n');

// Guild contracts and their slips (live run 03.10.2026: "ill decline the quest myself" was booked as quest.abandon at the
// wagon yard; "turn the slip back in" became quest.turn_in with the slip's object id, invalid twice, the turn failed)
export const CONTRACT_RULES = [
    'Guild contracts (these come before the rules above):',
    '- A contract (quest.<id> under QUESTS) and its contract slip (obj.slip.<id> under OBJECTS) are different things. A quest argument is always the quest id, never the slip\'s object id.',
    '- quest.turn_in is handing in a contract at a Guild hall (his words to the Guild or the desk), for its payout. Taking leave of the contract\'s client or recipient ("that\'s my part done then", "glad it arrived") is no turn_in: it is words. A turn_in he names on the way back ("I head back to the Guild to turn it in") is go plus quest.turn_in.',
    '- quest.turn_in is handing in a contract he has DONE at a Guild hall, for its payout. Handing back the slip of a contract he has not done, because he gives the job up or turned it down, is quest.abandon with the contract\'s quest id, never quest.turn_in.',
    '- quest.abandon only when he gives the contract up in this message: "I abandon the quest", "I give up this contract", "I cancel this job", handing its slip back at the desk. Saying he will do it later is no command: "I\'ll decline the quest myself", "I\'ll go cancel it at the Guild", "I\'ll hand the contract back", "I\'ll return the slip" are words, not the act.',
    '- The slip of a contract that is no longer active (given up or done), handed to someone: give {object: the slip, to: who takes it}; never a quest command.',
    'Examples (another town): CATALOG: PLACES: loc.kf.guild_hall (Guild office, Kestrel Ford) · QUESTS: quest.ferry_job (Ferry Job · Guild contract · active) · OBJECTS: obj.slip.ferry_job (Guild contract slip: Ferry Job, held by Alaric)',
    '- "*i shrug* I\'ll cancel that job at the Guild myself." → {"commands":[]}',
    '- "*i walk back to the guild office and hand the slip back*" → {"commands":[{"seq":1,"type":"go","to":"loc.kf.guild_hall","quote":"i walk back to the guild office"},{"seq":2,"type":"quest.abandon","quest":"quest.ferry_job","quote":"hand the slip back"}]}',
    '- "I give up the ferry job." → {"commands":[{"seq":1,"type":"quest.abandon","quest":"quest.ferry_job","quote":"I give up the ferry job."}]}',
].join('\n');

// 4.3.0-c.6.6.2: a hand-over in gesture (live 10.10.2026: the keeper asked for the requisition, he drew a slip out with
// "you mean this?", no give was booked and the story had her take it). Only the thing she asked for, never a
// substitute: what he names is what changes hands; the agency guard still drops "but I keep it" and her snatching it
export const HANDOVER_RULES = [
    'Handing over (story commands):',
    '- When RECENT shows someone asking Alaric for a particular thing and he now holds out, offers or produces exactly that thing for them, that is give {object, to}, even without the word "give": the hand-over is what he does. The object is the one he names, by its OBJECTS id; never another object in its place. TAKE and GIVE keep this ID when he calls a loan by a shorter name. Use RECENT and its holder to resolve it; clarify if ambiguous.',
    '- Separate movement from registration: RECENT shows the Guild entrance, HERE is the city, and PLACES names its Guild hall. "I approach the front counter and ask the clerk how I can register with the Guild" means GO to that hall; the question is dialogue, not guild.register or pay. Seeing a sign or asking where the hall is means no GO. After confirmed arrival, "register me" is guild.register; agreeing to the canonical fee is its offer.accept.',
    '- For a delivery he accepts and carries to its named recipient now, plan the handover there as GIVE after GO; carrying cargo on a journey alone is no GIVE. For active delivery cargo: explicitly leaving it for the agreed recipient on their receiving counter is GIVE to that recipient; preserve object, quantity and their catalog ID. Merely showing it for inspection, pricing or verification is not GIVE. A shop owner and their assistant are different people; resolve the actual recipient shown, never invent an absent owner.',
    '- Use stored quantities and units. A shared meal that uses one whole food portion now is one USE, with the participants in the quote; do not GIVE and USE the same final unit. Do not allocate persistent fractional lots. For material he actually fits or spends, activity craft may cite material: its held resource ID, qty: the number of stored units he uses. Tools, borrowed gear and mere plans are not spent.',
    '- No give when he only shows, looks at or examines it, keeps it ("but I don\'t hand it over"), only asks whether they need it, or produces a different thing than the one asked for (then the story lets them answer).',
    '- Saying why he came ("I\'m here to deliver this crate", "I have your delivery") is words, no give: the thing changes hands when he hands it over, holds it out or sets it down for them, or when they reach for it and he lets them.',
    '- He goes to someone in order to hand them a thing himself, now ("I go to the healer and hand her the basket", "I\'ll follow you up to hand it over myself"): go, then give {object, to} with "needs" the go; to is their id, or {"new": "<who>"} when they are not in the catalog. Going somewhere only to ask whether they want it, carrying it along, or handing it over another day is no give.',
    'Examples (another town): RECENT: …"I need the ferry permit before I can let you aboard," the ferryman says, holding out his hand. · OBJECTS: obj.t3.ferry_permit (ferry permit, held by Alaric), obj.slip.ferry_job (Guild contract slip: Ferry Job, held by Alaric) · PRESENT: npc.ferryman',
    '- "you mean this? *i hold out the ferry permit*" → {"commands":[{"seq":1,"type":"give","object":"obj.t3.ferry_permit","to":"npc.ferryman","quote":"i hold out the ferry permit"}]}',
    '- "*i show him the permit but keep hold of it*" → {"commands":[]}',
    '- "*i pull out the contract slip* this one?" → {"commands":[]}',
    '- (RECENT: the ferryman offers to carry the permit up to the harbourmaster) "I\'ll walk up with you and give it to her myself" → {"commands":[{"seq":1,"type":"go","to":{"new":"the harbourmaster"},"quote":"I\'ll walk up with you"},{"seq":2,"type":"give","object":"obj.t3.ferry_permit","to":{"new":"the harbourmaster"},"needs":1,"quote":"give it to her myself"}]}',
    '- "Tomorrow I\'ll take the permit to the harbourmaster." → {"commands":[]}',
    // 4.3.0-c.6.6.5 (live 15.10.2026): "*i take out every monster part i carry with me*" for the furrier who said "put it
    // on the counter" became four gives; the parts were hers before any price was named
    '- Taking things out, laying them out, putting them on a counter or table, or showing them for someone to look at, weigh, appraise or price is no give, even when that person asked to see them or to have them on the counter: they stay his until he sells, trades or gives them.',
    '- Equipping a replacement returns the previously worn item to his bag automatically. Identify which item will be worn from the direction of the swap and current equipment. A later request for a bid on the old item is an appraisal, not consent to hand it over or sell. Do not add an unequip for the replaced item.',
    '- Selling (story commands): when a BID in the catalog covers what he agrees to sell ("deal", "I accept and sell them to her"), that is offer.accept with the bid\'s id. Something no bid covers is sell {object, to, qty, min_gold}. Selling his own things is never buy, and never offer.accept of an OFFER.',
    'Examples (another town): RECENT: …"Put it on the counter, let\'s see what you have," the furrier says. · OBJECTS: obj.loot.wolf.pelt.f (F-Rank Grey Wolf Pelt, 3, held by Alaric), obj.loot.wolf.fang.f (F-Rank Grey Wolf Fang, 2, held by Alaric) · PRESENT: npc.furrier',
    '- "*i take out my pelts and fangs and lay them on the counter*" → {"commands":[]}',
    '- "*i give her one fang as a gift*" → {"commands":[{"seq":1,"type":"give","object":"obj.loot.wolf.fang.f","qty":1,"to":"npc.furrier","quote":"i give her one fang as a gift"}]}',
    '- (CATALOG: BIDS: offer.t9.2 (furrier pays 40 gold for: l1 obj.loot.wolf.pelt.f ×3, l2 obj.loot.wolf.fang.f ×2)) "*i nod* deal, they\'re yours" → {"commands":[{"seq":1,"type":"offer.accept","offer":"offer.t9.2","lines":null,"qty":null,"quote":"deal, they\'re yours"}]}',
].join('\n');

// Steps that build on each other (live run 04.10.2026: "go back to the guild and take the Cull the Bog Striders quest
// and register it ad make my way over to the eel weirs": the contract could not be taken and he set off for its site
// anyway). The engine does not take a step whose "needs" did not happen (src/v4/commands.js resolveCommands).
// 4.3.0-c.6.6.51 (live 23.10.2026 11:07): one rule for the room he takes and sleeps in, the bed example of the shared
// examples with it (src/v4/interpret.js); training and sleep need nothing of each other
export const ORDER_RULES = [
    'Steps that build on each other (story commands):',
    '- A step that only makes sense once an earlier step of the same message has happened carries "needs": <that step\'s seq>. He takes a contract and then sets off to do it: the go needs the quest.accept. He pays the ferryman and then crosses: the go needs the pay. He takes a room or a bed and then sleeps or rests in it: the sleep needs the step that takes it (offer.accept, buy or pay). If that step does not happen, the engine does not take this one either; a room whose price is still to be named, or that he takes only if it costs no more than a sum, is not his yet, and he does not sleep in it in this reply.',
    '- A step that stands on its own carries no "needs": "I drop the broken cup and walk home" — the walk happens whether or not the drop does. Training, study and sleep stand on their own: no "needs" between them, and none from a training or a study to a purchase.',
    'Example (another town): CATALOG: PLACES: loc.kf.guild_hall (Guild office, Kestrel Ford) · KNOWN CONTRACTS: quest.ferry_job (Ferry Job · Guild contract · Novice · 40 gold · on the board of Guild office, Kestrel Ford)',
    '- "*i head to the guild office, take the ferry job and go down to the ferry*" → {"commands":[{"seq":1,"type":"go","to":"loc.kf.guild_hall","quote":"i head to the guild office"},{"seq":2,"type":"quest.accept","quest":"quest.ferry_job","quote":"take the ferry job"},{"seq":3,"type":"go","to":{"new":"the ferry"},"needs":2,"quote":"go down to the ferry"}]}',
    'Example (another town): CATALOG: PRESENT: npc.innkeeper (innkeeper) · OFFERS: offer.inn (innkeeper: l1 a room for the night 5 gold)',
    '- "*i spend two hours drilling my footwork in the yard, then pay for the room and sleep till morning*" → {"commands":[{"seq":1,"type":"activity","kind":"train","what":"footwork drills","minutes":120,"until":null,"learn":"AGI","teacher":null,"tags":null,"aspects":null,"material":null,"quote":"i spend two hours drilling my footwork in the yard"},{"seq":2,"type":"offer.accept","offer":"offer.inn","lines":["l1"],"qty":null,"quote":"pay for the room"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":2,"quote":"sleep till morning"}]}',
].join('\n');

// A contract given up only in words for later: "ill decline the quest myself", "I'll go cancel it at the Guild", "I'm
// going to hand the contract back". The deterministic second line behind CONTRACT_RULES (A's agency guard needs a time
// anchor such as "tomorrow" for a plan); it only removes the command, the removal is in the record (plan.dropped).
const ANNOUNCED_ABANDON = /(?:^|[^a-z'])(?:i'll|ill|i will|i shall|i'm going to|im going to|i am going to|gonna)\s+(?:(?:go|just|then|simply|also|probably|rather|myself|have to|need to)\s+){0,2}(?:decline|cancel|abandon|give (?:it |this |that |the \w+ )?up|quit|drop|hand|return|turn|bring)\b/;

// 4.3.0-c.6.6.4: "im with the guild and here to deliver this crate" says why he came; the crate changes hands when he
// hands it over (live 15.10.2026: give booked while the warden still read the slip). A message that hands anything over
// in words or gesture keeps its give
const PURPOSE_ONLY = /\b(?:here|came|come|coming)\s+(?:\w+\s+){0,2}to\s+(?:deliver|bring|drop off|hand (?:over|in|off)|give)\b/;
const HANDING = /\b(?:hand(?:s|ed|ing)?|giv(?:e|es|ing)|pass(?:es|ing)?|offer(?:s|ing)?|hold(?:s|ing)? out|holds? it out|set(?:s|ting)? (?:it|the \w+) (?:down|on)|put(?:s|ting)? (?:it|the \w+) (?:down|on|in)|here(?:'s| is| you go)|take it|this is for you)\b(?!\s+(?:to deliver|deliver))/;
// 4.3.0-c.6.6.5: showing, taking out and laying out (for a look, an appraisal, a price) is no hand-over (live 15.10.2026:
// "*i take out every monster part i carry with me*" in a monster-parts shop booked four gives). Showing is never a give;
// laying things out is none for a trader, whose counter is not her hands. A message that gives, sells or trades in words
// keeps its give
const SHOWING = /\b(?:show(?:s|ed|ing)?|display\w*|(?:hold(?:s|ing)?|held) (?:[\w'-]+ ){0,4}up\b|let (?:her|him|them) (?:see|look|inspect|examine|have a look)|(?:for|to) (?:her |his |their |an? )?(?:appraisal|inspection|look|valuation)|apprais\w*|(?:for (?:her|him|them) |so (?:she|he|they) can )?(?:to )?(?:look (?:at|over)|inspect|examine|value|price|check) (?:it|them|the \w+|my \w+|what i)\b)/;
const LAYING_OUT = /\b(?:(?:take|takes|took|taking|pull|pulls|pulled|pulling|get|gets|got|getting|bring|brings|brought|lay|lays|laid|laying|spread|spreads|spreading|empty|empties|emptied|tip|tips|tipped)\s+(?:\w+\s+){0,5}?(?:out|forth)|unpack\w*|(?:lay|lays|laid|laying|put|puts|putting|set|sets|setting|place|places|placed|placing|spread|spreads)\s+(?:\w+\s+){0,6}?(?:on|onto|across|over)\s+(?:the|her|his|their|a)\s+(?:counter|table|bench|planks|board|cloth|stall))\b/;
const PARTING = /\b(?:giv(?:e|es|ing)|gave|given|gift\w*|sell\w*|sold|trade\w*|swap\w*|(?:let|lets) (?:her|him|them) (?:have|keep)|keep (?:it|them|the)|(?:it'?s|they'?re|that'?s|this is|these are) (?:yours|for (?:you|her|him|them))|deal\b)/;
const TRANSFER_GESTURE = /\b(?:hand(?:s|ed|ing)?|pass(?:es|ed|ing)?) (?:[\w'-]+ ){0,4}(?:over|to|back)\b|\breturn(?:s|ed|ing)? (?:it|them|this|that|my|the|her|his|their)\b/;
const HANDS = /\b(?:hand(?:s|ed|ing)?|pass(?:es|ed|ing)?|hold(?:s|ing)? (?:\w+ )?out|held (?:\w+ )?out)\b/;
const TRADER = /\b(?:shop\w*|store\w*|merchant|trader|dealer|buyer|vendor|monger|broker|chandler|furrier|tanner|smith|apothecar\w*|alchemist|herbalist|pawn\w*|fence|outfitter|stall\w*|exchange|peddler|pedlar|haberdasher|leatherworker|clothier|jeweller|jeweler|innkeeper|keeper)\b/;

/** Is this person someone who trades (their role or occupation), or is the place a shop? (read only; also the trade panel's order) */
export function traderHere(state, id) {
    if (!state) return false;
    const e = state.entities?.[id];
    const role = [e?.role, e?.occupation, e?.name, ...(e?.descriptors || []), ...Object.values(state.facts || {}).filter((f) => f.s === id && f.p === 'occupation').map((f) => f.o)].filter(Boolean).join(' ');
    const place = state.places?.[state.scene?.at]?.name || '';
    // Handel Stufe 1.1: das typisierte Gewerbe (delta-2.4-trade) zählt vor den Mustern
    return !!e?.trade || TRADER.test(normText(role)) || TRADER.test(normText(place)) || Object.values(state.offers || {}).some((o) => o.status === 'open' && o.seller === id);
}

/** A thing he carries for an active contract (a delivery set down on the recipient's counter is handed over). */
const owed = (state, id, to) => rulesetOf(state) < 2
    ? typeof id === 'string' && (state?.objects?.[id]?.for_quests || []).some(q => state.quests?.[q]?.status === 'active')
    : deliveryHandover(state, id, to);

/**
 * The commands whose quote announces the act instead of doing it: quest.abandon for later, a give that only says why
 * he came, a give that only shows or lays out his things (4.3.0-c.6.6.5). {kept, dropped} as the agency guard's.
 * @param {object} [state] the state before the message (who the recipient is: a trader's counter is not a hand-over)
 */
export function announcedAbandon(message, commands, state = null) {
    const kept = [];
    const dropped = [];
    const all = flat(message ?? '');
    for (const c of commands || []) {
        const words = flat(c.quote ?? '');
        if (c.type === 'quest.abandon' && ANNOUNCED_ABANDON.test(words) && inMessage(message, c.quote ?? '')) dropped.push({ command: c, rule: 'plan' });
        else if (c.type === 'give' && PURPOSE_ONLY.test(words) && !HANDING.test(all.replace(PURPOSE_ONLY, ' '))) dropped.push({ command: c, rule: 'plan' });
        // A transfer of another item elsewhere in the input cannot authorize this display.
        else if (c.type === 'give' && (
            (SHOWING.test(words) && !PARTING.test(words) && !TRANSFER_GESTURE.test(words))
            || (LAYING_OUT.test(words) && !PARTING.test(all) && !HANDS.test(all) && !owed(state, c.object, c.to) && traderHere(state, c.to))
        )) dropped.push({ command: c, rule: 'shows' });
        else kept.push(c);
    }
    return { kept, dropped };
}

// Patch 9C-1: learning and training are activity train/study with a learning target; a wish to learn books nothing
export const LEARNING_RULES = [
    'Learning and training (story commands):',
    '- Only when he trains, studies or takes a lesson NOW is it activity train or study with learn: a KNOWN SKILLS id he practises, a LEARNING id he goes on with, or the kind of a new technique he is taught (strike, bolt, guard, ward, mend). teacher: the PRESENT person who teaches him in this message, else null. tags and aspects: only those his words or the lesson name, else null. minutes or until as he says them.',
    '- Asking to be taught, a wish ("I\'d like to learn …", "teach me someday"), a question about a technique, a price or a plan for later is no command: words, the story lets the other answer.',
    '- For instruction in an explicitly identified E technique use learn_rank:E. A manual or stone already carries its own rank. Studying a manual or primer he holds (OBJECTS: manual · … teaches …) for a time is activity study with material: its id, and learn: the technique it teaches or the LEARNING id he goes on with. Only looking at it or reading its title is no study.',
    '- Activating a Skill Stone he holds (OBJECTS: Skill Stone · … holds …) now is use with its id; wanting to, asking about it or examining it is no command.',
    '- Training a lasting quality of himself NOW, not a technique (conditioning his body, sharpening his mind or senses, hardening his will, building strength or agility), is activity train or study with learn: the core stat it builds (STR strength, VIT toughness, AGI agility, INT mind, PER senses, WIL will), or the LEARNING id he goes on with.',
    '- CLASS CHOICE lists alternative evolved Classes offered by the engine. "I choose <offered name> as my class" is development.accept with that OPTION id (e.g. class.e.offense), never the group id dec.class.e or an invented dec.class.e.offense. Never choose for him. development.decline on its group or option postpones the same choice; it does not discard or reroll it. Questions and wishes book nothing.',
    '- A POSSIBLE PASSIVE or a POSSIBLE SKILL in the CATALOG is a development offered to him, not his yet: development.accept when he clearly takes it now (replace: for a Passive, the PASSIVES id he gives up for it, only when all his slots are held and he names one; else null), development.decline when he clearly lets it pass (passive.accept and passive.decline are older names of the same for a Passive). Thinking it over, asking about it or wanting it later is no command.',
    'Examples (another town): CATALOG: PRESENT: npc.tutor (Brannoc, sword tutor) · KNOWN SKILLS warrior.cleave (Cleave: attack · single target) · LEARNING learn.1 (guard (Defense) from Brannoc, 40/100 LP)',
    '- "*i spend the next two hours with Brannoc drilling the stance he shows me*" → {"commands":[{"seq":1,"type":"activity","kind":"train","what":"the stance Brannoc shows him","minutes":120,"until":null,"learn":"learn.1","teacher":"npc.tutor","tags":null,"aspects":null,"quote":"i spend the next two hours with Brannoc drilling the stance he shows me"}]}',
    '- "*i practise my cleave on the post for an hour*" → {"commands":[{"seq":1,"type":"activity","kind":"train","what":"Cleave on the post","minutes":60,"until":null,"learn":"warrior.cleave","teacher":null,"tags":null,"aspects":null,"quote":"i practise my cleave on the post for an hour"}]}',
    '- "Could you teach me a fire spell some day?" → {"commands":[]}',
    '- (OBJECTS: obj.t4.primer (Primer of the Steady Guard, held by Alaric, manual · F · teaches guard (Defense))) "*i sit down with the primer and work through it for two hours*" → {"commands":[{"seq":1,"type":"activity","kind":"study","what":"the Primer of the Steady Guard","minutes":120,"until":null,"learn":"guard","teacher":null,"tags":null,"aspects":null,"material":"obj.t4.primer","quote":"i sit down with the primer and work through it for two hours"}]}',
    '- "*i spend two hours in meditation, drilling my concentration*" → {"commands":[{"seq":1,"type":"activity","kind":"train","what":"concentration drills","minutes":120,"until":null,"learn":"INT","teacher":null,"tags":null,"aspects":null,"material":null,"quote":"i spend two hours in meditation, drilling my concentration"}]}',
    '- (POSSIBLE PASSIVE dec.passive.trial_enc_t9 (Unbroken Stance [Rare] …)) "I accept it. Let it settle in me." → {"commands":[{"seq":1,"type":"development.accept","offer":"dec.passive.trial_enc_t9","replace":null,"quote":"I accept it"}]}',
    '- (POSSIBLE SKILL dec.skill.evo_x (Far Frost Dart … It would replace Frost Dart)) "No, I keep my Frost Dart as it is." → {"commands":[{"seq":1,"type":"development.decline","offer":"dec.skill.evo_x","quote":"No, I keep my Frost Dart as it is."}]}',
].join('\n');

/**
 * The fight prompt shows only the story commands a fight can mean (activity: wait, search); the story prompt all of
 * them. Prototype C (4.3.0-c.6.2): no go in a fight, where it is never taken (mapPlan) — live: "i walk towards the next
 * beasts as i try to gather them all around me for one big action" became go + other, neither taken, the turn lost
 */
const FIGHT_STORY_TYPES = new Set(['activity','party']);
// his deeds that are steps of the message in their place (commands.js otherStep, attemptStep, fieldStep); .300 AP-08: field
const DEEDS = new Set(['other', 'attempt', 'field']);

// Prototype C (4.3.0-c.6.2): a step within the fight is move by the Range Bands, leaving the fight is flee; the purpose
// of a step or an action is part of it, no other
export const FIGHT_RULES = [
    'In a fight (these come before the rules above):',
    '- Every step within the fight is move, by the Range Bands: toward opponents is "closer", back from them is "away". target: the one opponent he heads for, or null when he names none or several ("the next ones", "the others"). There is no go in a fight; getting away from the fight, out of it, is flee.',
    '- A sprint (he runs or dashes as fast as he can) is one move with sprint true: two bands and his whole turn, with no attack or other action; with an attack or a skill it is an ordinary move.',
    '- What he wants a step or an action to achieve ("to draw them around me", "so I can hit them all at once") belongs to that command and is no command of its own: no other for it.',
    '- (fight, the example catalog above) "I walk over to the rats so they crowd around me for one big blast" → {"commands":[{"seq":1,"type":"move","dir":"closer","target":null,"quote":"I walk over to the rats"}]}',
].join('\n');

// Fachplan Reise/Ort/Szene §7.1 (E3): how he goes is the go's relation, one rule in place of the catalog lines LOCAL REACH,
// CURRENT HABITAT and the dungeon access hint and of the travel_frame instruction (its "stay" for a question: no go and no
// search, §3.2 N2; the frame's "stay" itself is kept by rule 7d, review of E3); mark, after, guide and alone are the go's
// own fields (content/commands.json plan_summary). Story mode only: a fight has no go. Review of E3: exit is the way out
// of a building, a room or a Dungeon's part (§3.2; "I leave the forest for X" is a reach to X); search is the one search
// of the area or a track (§3.2), never beside an activity search of it, and no longer "look around" (sights alone are no
// command, the command list's rule); the go line defines mark
export const RELATION_RULE = 'go.relation: approach only when he sets a limit or goes to a standpoint (up to it, he stays outside); reach to go to a place or something shown; enter to go in through an entrance; exit to go out of a building, room or Dungeon part (to: the place he comes out into); search to search the area or follow a track here, also for a business (never also an activity search); continue to go on along his stored way. A question about a place, a way or a business is no go and no search. Every message in which he himself changes where he is now has its go, however short: stepping in or back out (enter, exit, also through the door right here), walking, running or climbing over to something or someone shown (reach or approach), going along with someone he agrees to follow (guide). "I step out of X and cross to Y" is exit out of X, then a go to Y. What he does on getting there is a command of its own. after is only something he waits for, never a time limit ("before the bell", "by noon").';

// Fachplan Reise/Ort/Szene §7.1 (review of E3, round 2: fixes-4, parity-0): a campaign of Ruleset 1 has no planner contract
// – its engine reads none of the go's fields, and parsePlan takes them off and keeps its to required (integration of the
// first review) – so its planner keeps the prompt of plan-c0.5 (E2, 32da04dd) byte for byte: rules 1, 7b and 7d as they
// were (a departure that waits for something is no movement, or a travel_frame; go.to {scene} is an approach here), the
// travel_frame instruction where RELATION_RULE stands, the go line {to, within} (interpret.js, as for Runtime V4-A) and the
// catalog lines LOCAL REACH, CURRENT HABITAT and the dungeon access hint (planC05Context, plannerUser). With the contract's
// rules it was asked for go with after and go with relation search, whose fields its parse drops: a walk he made wait for
// something was booked at once, a track he followed became a local approach without its search
const PLAN_C05_RULES = [
    ['7a. ','7a. Return words such as "back", "return", "the city", "where I came from" are semantic references, not names for new places. Use RECENT ROUTE and known PLACES to resolve them to an existing destination when one clearly fits; if more than one route destination genuinely fits, clarify instead of inventing a generic new place.'],
    ['1. ', '1. Only Alaric\'s own deeds in this message. Not an action: a question ("Can I …?"), a wish, a thought, a plan or a condition for later ("if it moves, I\'ll …", "next time …"), a memory, ordinary dialogue or threats (except actually supplying requested private-job information), anything another character does. Such a message gets an empty list.'],
    ['7b. For a journey', '7b. Within this scene go.to = {"scene":"visible focus or standpoint"} for an actual approach. Observation alone needs no go. For a journey or crossing, go.to is the destination, never the way there. A route, path or way he names ("through the forests", "along the river", "not past the waystation", "by the coast road") is how he travels: to is the destination\'s known id (or {"new": "<the destination>"} when it is not known), and the route stays in his words for the story. A route is never a place of its own.'],
    ['7d. ', '7d. Setting off now is go: an announcement of his own movement in the present ("I\'m heading back to the Guild hall", "I head out"), a call to set off together now ("Let\'s go to …", "We head out to …"; "Let\'s walk the lines" is go plus the activity), a deed at another place he names ("I go check the traps" is go plus the activity), following someone to a place he names ("I follow her to the hall" is go there). No movement: a question ("Shall we go ask him now?"), a proposal ending in a question mark, "whenever she is ready", "later", a wish or a plan, someone else\'s offer or agreement alone. Before a fight, stepping toward or back from someone here is move; getting away from a fight is flee; once he is out of it, going somewhere is go.'],
];
const PLAN_C05_FRAME = 'travel_frame: "stay" for directions only, refusal, postponement or an unaccepted proposal; "local" if ordinary scene details are unrestricted. For a chosen or requested continuation without unconditional GO: {"choice":"literal player words","to":"destination in choice","with":"present guide ID","after":"short literal subject of the prerequisite"}; use null for absent details. This books no departure. An actual walk to someone or to trade at a visible nearby business is GO to its established place; moving up to someone already present is ordinary scene action.';
const MECH_RULES_C05 = MECH_RULES.split('\n').map((r) => PLAN_C05_RULES.find(([at]) => r.startsWith(at))?.[1] ?? r).join('\n');

// Arch-Paket 4 (Fachplan §13.6): a target without a catalog id – read in this call, from the end of the last reply (RECENT);
// the engine checks state and identity only (src/v4/unlisted.js). Ruleset 2 (the planner contract) only
export const UNLISTED_RULE = 'Unlisted targets: a person, creature, thing or place his command needs (to, from, object, who, teacher, target) without a CATALOG or OPPONENTS id is {"new": "<his words>"} (one known by name who is not PRESENT may keep the id he names), and that command gets unlisted: {"kind": "person"|"creature"|"object"|"place", "name": "<words of his message or RECENT>", "here": true|false}. here: true only when the end of RECENT shows it right where Alaric is now; else false.';

// Nutzertest N2-09 (N1-TX-41004-T1 #18, M3-R-32061 #37): the vocabulary's rule for the old interpreter (Runtime V4-A,
// whose fight reader took attacks) stood in the planner's story prompt beside "Actions with skills", and the planner read
// "I creep the last few paces … and strike for the sleeping wolf's throat" as nothing to book. In the planner's story
// prompt of Ruleset 2 it says what it means there; the vocabulary, the interpreter and Ruleset 1 (plan-c0.5) keep it.
// User29 P04 (Fachplan §6 P04): the move line's sprint in the story prompt of Ruleset 2
export const SPRINT_FIGHT_ONLY = 'sprint: true only in a fight when he runs as fast as he can, two bands as his whole turn ("I sprint away", "I dash at the archer"), else null';
export const SPRINT_SCENE = 'sprint: true when he runs as fast as he can, two bands as his whole turn ("I sprint away", "I dash at the archer"), in a fight or toward or away from foes here, else null';
export const ELSEWHERE_RULE = 'Attacks, sneaking and # commands are handled elsewhere: no command.';
// User29 P06 (Fachplan §6 P06, §10 F4): his request for a present person's help in one fight is the party command's act
// help, in the planner contract of Ruleset 2 only (its story and fight prompts and its parse); the vocabulary
// (content/commands.json), the interpreter of Runtime V4-A and Ruleset 1 (plan-c0.5) keep the party command as it was
export const PARTY_HELP = 'help: he asks a present person outside his party to fight at his side in this one fight here (no party, no share); their answer is theirs.';
const PARTY_LAST = ' Only what the current player actually decides.';
/** The command vocabulary of the planner contract (Ruleset 2): the party command with its act help (User29 P06). */
export function planVocab(vocab, ruleset) {
    if (ruleset < 2) return vocab;
    return { ...vocab, commands: vocab.commands.map((c) => c.type !== 'party' || c.args?.act?.enum?.includes('help') ? c : {
        ...c, summary: c.summary.endsWith(PARTY_LAST) ? c.summary.slice(0, -PARTY_LAST.length) + ' ' + PARTY_HELP + PARTY_LAST : c.summary + ' ' + PARTY_HELP,
        args: { ...c.args, act: { ...c.args.act, enum: [...c.args.act.enum, 'help'] } },
    }) };
}
export const PLAN_ELSEWHERE_RULE = '# commands (#assign, #skills, #quests and the like) are handled elsewhere: no command for them. Attacks and sneaking are actions with skills (below), also outside a fight: an attack he makes now on a creature or person is use_skill, also right after he sneaks up; readying a weapon or spell, a threat or an attack for later is no command.';

/**
 * The system prompt. Story mode: the interpreter's prompt as P0/S1 measured it, followed by the planner's types.
 * Fight mode (a running fight or one committed to): the planner role, rules, types and examples, the fight's rules,
 * with activity. ruleset: the campaign's (planContext); Ruleset 1 keeps the prompt of plan-c0.5 (PLAN_C05, review of E3).
 */
export function plannerSystem(vocab, { fight = false, privateQuests = true, ruleset, fieldWork = false } = {}) {
    vocab = planVocab(commandVocabFor(vocab, privateQuests), ruleset);
    const contract = !(ruleset < 2);
    const base = contract ? MECH_RULES : MECH_RULES_C05;
    const rules = privateQuests ? base : base.split('\n').filter(r => !r.startsWith('Private jobs:')).join('\n').replace('except actually supplying requested private-job information', 'except actually supplying requested information');
    const help = privateQuests ? '' : 'FREE HELP: NPC requests, promises and paid work are ordinary world interactions. Do not create or accept private quests, attach job ids, or invent work/arrival/payment. Concrete actions use normal commands; conversation and agreement alone require no command.';
    // User29 P04: in the story prompt of Ruleset 2 a sprint before a fight is his too (two scene steps, src/v4/commands.js
    // moveStep); a fight's prompt and Ruleset 1 (plan-c0.5) keep the move line as it was
    const commands = contract && !fight ? MECH_COMMANDS.replace(SPRINT_FIGHT_ONLY, SPRINT_SCENE) : MECH_COMMANDS;
    const mech = [rules, help, '', 'Commands for that:', commands, '', MECH_EXAMPLES, ...(contract && !fight && fieldWork ? ['', FIELD_COMMAND] : [])].join('\n');
    if (fight) {
        const story = vocabularyText({ commands: vocab.commands.filter((c) => FIGHT_STORY_TYPES.has(c.type)) }, { plan: contract });
        return [PLANNER_ROLE, '', mech, '', FIGHT_RULES, '', 'Story commands (the same list):', story, '', 'Answer with {"commands": [...]}; an empty list when the message contains no action of his.', '', PLAIN_FORMAT].join('\n');
    }
    const storyVocab = contract ? { ...vocab, rules: vocab.rules.map((r) => r === ELSEWHERE_RULE ? PLAN_ELSEWHERE_RULE : r) } : vocab;
    return [interpreterSystem(storyVocab, { needs: true, plan: contract }), '', contract ? RELATION_RULE : PLAN_C05_FRAME, '', ...(contract ? [UNLISTED_RULE, ''] : []), CONTRACT_RULES, '', HANDOVER_RULES, '', ORDER_RULES, '', LEARNING_RULES, '', mech, '', PLAIN_FORMAT].join('\n');
}

function skillText(skill) {
    const area = (skill.effects || []).some((e) => e.kind === 'area');
    const bits = [skill.attack ? 'attack' : 'not an attack'];
    if (skill.attack) bits.push(area ? (skill.effects.some(e => e.shape === 'target_band') ? 'area: name a target to choose ONE band within reach, or null only if exactly one visible reachable opposing band is unambiguous after declared movement; opponents in that band after movement, plus explicit NPC targets; other bands unaffected' : 'area: opponents ENGAGED with Alaric; explicit NPC targets remain attackable') : 'single target');
    if (skill.range?.band && skill.attack) bits.push(`reaches ${skill.range.band}`);
    if (!skill.attack) bits.push(...(skill.effects || []).map((e) => e.kind.replace(/_/g, ' ')));
    if (skill.cost?.amount) bits.push(`${skill.cost.amount} ${skill.cost.resource.toUpperCase()}`);
    if (skill.ammo) bits.push(`${skill.ammo.qty} arrow${skill.ammo.qty > 1 ? 's' : ''}`);
    return bits.join(' · ');
}

function hpWord(hp, max) {
    if (hp === null || hp === undefined || !max) return 'unhurt';
    if (hp >= max) return 'unhurt';
    return hp * 2 >= max ? 'wounded' : 'badly wounded';
}


/**
 * What the planner sees besides the interpreter's catalog: Alaric's skills, the opponents (in a running fight with
 * their fight labels, before it with their scene handles), the last round's engine facts.
 */
export function planContext(state, content, catalog) {
    // .281 Etappe 7 (Wirtschaftsreview S8): the one reading of a running or beginning fight (src/v4/growth.js inFight)
    const fight = inFight(state);
    const sheet = state.entities.pc?.sheet || {};
    // Patch 9A: his learned Skills and the plain attack of the weapon he holds (src/derived.js actionsOf)
    const known = Object.keys(actionsOf(sheet, content, rulesetOf(state), state));
    // 9C completion: a Skill that evolved from one of his carries the old name too (he may still call it by it)
    const from = Object.fromEntries((sheet.skill_history || []).map((h) => [h.evolved_to, h.name || skillOf(content, h.id, state)?.name || h.id]));
    const skills = known.map((id) => skillOf(content, id, state)).map((sk) => ({ id: sk.id, name: sk.name, text: `${skillText(sk)}${from[sk.id] ? ` · evolved from ${from[sk.id]} (the old name means this Skill now)` : ''}` }));
    let opponents = [];
    const enc = state.encounter;
    if (enc) {
        opponents = activeHostiles(enc).filter(c=>!state.scene.concealed?.includes(c.id)).map((c) => ({ id: c.id, ...(enc.line?{dx:enc.line.x[c.id]-enc.line.x.pc}:{}), label: c.label || c.name, hp: hpWord(c.current.hp, c.fixed.max_hp), band: c.current.band, engaged: c.current.band === 'ENGAGED' }));
    } else if (fight) {
        const by = [...new Set((state.pending_combat || []).map((p) => p.by))].filter((id) => state.entities[id] && state.entities[id].status !== 'dead');
        opponents = by.map((id) => {
            const e = state.entities[id];
            const band = state.scene.positions?.[id]?.band || 'MEDIUM';
            return { id, label: sceneHandle(state, content, id), hp: hpWord(e.profile?.hp ?? e.sheet?.hp, e.profile?.max_hp), band, engaged: band === 'ENGAGED' };
        });
    }
    const facts = [];
    if (!fight) {
        const ids=new Set(state.scene.present.filter(id=>state.entities[id]?.kind === 'npc'));
        for (const f of Object.values(state.facts).filter(f=>ids.has(f.s) && f.visibility !== 'secret' && /offer|promise|guide|escort|broker|lead/i.test(`${f.p} ${f.o}`)).slice(-4)) facts.push(`${f.s}: ${f.p} ${String(f.o).slice(0,200)} (context only, no movement authorization)`);
    }
    if (enc) {
        const label = (id) => (id === 'pc' ? 'Alaric' : enc.combatants[id]?.label || enc.combatants[id]?.name || sceneHandle(state, content, id));
        for (const r of (enc.log || []).slice(-6)) {
            if([r.actor,r.target,...(r.strikes||[]).map(k=>k.target)].some(id=>id && id!=='pc' && state.scene.concealed?.includes(id))) continue;
            const target = r.strikes?.[0]?.target || r.target;
            const hit = (r.strikes || []).some((x) => x.defeated) ? ' and defeated it' : '';
            if (r.kind === 'attack') facts.push(`${label(r.actor)} ${r.actor === 'pc' ? 'used' : 'attacked with'} ${r.skill_name || 'an attack'} on ${label(target)}${hit} (round ${r.round})`);
            else if (r.kind === 'move' || r.kind === 'flee' || r.kind === 'sprint') facts.push(`${label(r.actor)} ${r.kind === 'flee' ? 'fled' : r.kind === 'sprint' ? `sprinted ${r.dir}` : `moved ${r.dir}`} (round ${r.round})`);
            else if (r.kind !== 'hold') facts.push(`${label(r.actor)}: ${r.kind} (round ${r.round})`);
        }
    }
    const basic = content.classes.get(sheet.class)?.basic_attack || null;
    const weapon = sheet.class ? weaponAttackOf(sheet, content, rulesetOf(state))?.skill.id || null : null;
    // .190 (place book): the route he walked is his to name back, whether or not the catalog shows it this turn: every
    // place the planner may name (the catalog's valid places, the same set its schema accepts)
    const allowedPlaces = new Set([catalog.here?.id, ...(catalog.places || []).map(p => p.id), ...(catalog.valid_places || [])]);
    const route = routePlaces(state).filter(p => allowedPlaces.has(p.id));
    // Patch 9C-1: his open learning goals and what a learning activity may name (src/v4/growth.js)
    const learning = rulesetOf(state) >= 2 ? openGoals(state).map((g) => ({ id: g.id, text: goalText(g) })) : [];
    const techniques = rulesetOf(state) >= 2 ? composerFunctions(content) : [];
    const jobs = privateQuestsOf(state) && rulesetOf(state) >= 2 ? Object.values(state.quests).filter(q => q.kind === 'private' && ['offered', 'active'].includes(q.status)) : [];
    // .300 AP-08: the field work of his active contracts here (the choices of #field and the stage), for the command field
    const fieldWork = rulesetOf(state) >= 2 && !fight ? Object.values(state.quests).flatMap((q) => fieldOptions(state, q).map((a) => ({ act: a.act, target: a.id,
        what: a.act === 'stand' ? `the watch at ${placeName(state, a.o.site)} for ${a.minutes} minutes` : String(a.o.what || a.label.split(' · ').slice(1).join(' · ') || a.id).replace(/[\n\r]+/g, ' ').slice(0, 80), contract: String(q.title || q.id).slice(0, 80) }))) : [];
    // Fachplan Reise/Ort/Szene §7.1 (E3): how far he goes is the go's relation (RELATION_RULE); the catalog lines LOCAL REACH
    // (OR282-B03/C05, User24), CURRENT HABITAT and the dungeon access hint are gone with their fields reach, habitat and
    // atDungeonGate. Review of E3, round 2 (fixes-4, parity-0): a campaign of Ruleset 1, which has no planner contract, keeps
    // them as plan-c0.5 computed them
    const c05 = rulesetOf(state) < 2 ? planC05Context(state, fight) : {};
    // Build .138: the unit count each open bid's rate applies to (stacks of the same goods together)
    const bidUnits = Object.fromEntries(Object.values(state.offers || {}).filter((o) => o.bid && o.status === 'open').map((o) => [o.id, rateUnits(o.lines, (id) => state.objects[id])]));
    // Arch-Paket 4 (§13.6): the known people and creatures not here, whose id a command may keep with unlisted (parsePlan)
    const absentIds = rulesetOf(state) >= 2 ? new Set(Object.values(state.entities).filter((e) => e.id !== 'pc' && ['npc', 'creature'].includes(e.kind) && !state.scene.present.includes(e.id)).map((e) => e.id)) : new Set();
    // GELD-02: the counterparty of a Guild offer: the Guild or a person at its desk (guild.js guildSide)
    const guildSides = Object.values(state.offers || {}).some((o) => o.canon && o.status === 'open') ? guildSide(state) : null;
    const sides = Object.fromEntries(Object.values(state.offers || {}).filter((o) => o.canon && o.status === 'open').map((o) => [o.id, guildSides]));
    // User30 .289 A3: the open offers and bids of the people here, binding or not (an acceptance or a sale of the lot that
    // names none of them is assigned by the engine: commands.js consentTarget)
    const here = Object.values(state.offers || {}).filter((o) => o.status === 'open' && !o.canon && !o.gate && o.at === state.scene.at && state.scene.present.includes(o.seller));
    const openTrade = { any: here.length > 0, bid: here.some((o) => o.bid) };
    return { openTrade, absentIds, sides, journeyTarget: state.scene.approaching, negotiationStage:state.encounter?.negotiation?.stage, negotiationText:fight ? negotiationPlanText(state,content) : '', presentIds:state.scene.present, bidUnits, tradeChecks: rulesetOf(state) >= 2, ruleset: rulesetOf(state), privateQuests: privateQuestsOf(state), fight, skills, known, basic, weapon, opponents, facts, route: route.slice(-12), catalog, cls: sheet.class || null, learning, techniques, disciplines: disciplineTags(content), aspects: skillAspects(content), jobs, fieldWork, ...c05 };
}

/**
 * Review of E3, round 2 (fixes-4, parity-0; PLAN_C05): the catalog lines of plan-c0.5 a campaign of Ruleset 1 keeps, worked
 * out as then: the habitat of a population around him (CURRENT HABITAT), how far a go.to {scene} reaches (LOCAL REACH,
 * OR282-B03/C05: movement.js settlementArea – E4a, in place of localReach, the same text – the reading of the narrator's
 * LOCAL APPROACH line and of the world's take-over;
 * outside a fight and a dungeon, where 7c and EXITS say it) and whether he stands at a dungeon's access.
 */
function planC05Context(state, fight) {
    // Arch-Paket 3 (§13.4.5): CURRENT HABITAT is the area around him that holds populations (population.js), for his step
    // within it (within: nothing is booked, commands.js)
    const habitat = lineage(state, state.scene.at).find(id => populationsOf(state, id).length) || null;
    const town = settlementArea(state, null, state.scene.at);
    const reach = fight || dungeonOf(state, state.scene.at) || state.dungeons?.[state.scene.at] ? null : { here: placeName(state, state.scene.at), town: town ? placeName(state, town) : null };
    return { reach, atDungeonGate: !!state.dungeons?.[state.scene.at], habitat };
}

/** The user message: the interpreter's CATALOG, then skills, opponents, engine facts, RECENT and the message. */
export function plannerUser(ctx, text, { recent = '' } = {}) {
    const L = [catalogText(ctx.catalog)];
    if (ctx.journeyTarget && !ctx.fight) L.push(`His earlier journey stopped short of ${ctx.journeyTarget}. If he now chooses to travel on to that destination, book GO to that ID. A local stop, a different chosen destination or no movement does not resume the journey.`);
    // review of E3, round 2 (fixes-4, parity-0): the catalog lines of plan-c0.5, each at its place of then, from the fields
    // only a campaign of Ruleset 1 has (planC05Context)
    if (ctx.atDungeonGate) L.push('The current place is the dungeon access. Movement ending on this side is go to {scene: the local standpoint}. Choose the first section only for movement through the access.');
    // User24 (plan-c0.5): the way out of the building he is in, into the settlement itself, as the go rule has it ("out of a
    // building ... changes the location"): the settlement's id, or a focus that names it (commands.js tradeWalk)
    if (ctx.reach) L.push(`LOCAL REACH: go.to {"scene": …} ${ctx.reach.town ? `ends at most at a site of ${ctx.reach.town}${ctx.reach.here !== ctx.reach.town ? `; out of ${ctx.reach.here} into ${ctx.reach.town} itself is go.to = the id of ${ctx.reach.town}, or a focus that names ${ctx.reach.town}` : ''}` : `keeps him at ${ctx.reach.here}, a standpoint within it`}. Setting out for a destination ${ctx.reach.town ? `outside ${ctx.reach.town}` : 'beyond it'} is a journey: go.to = its known id, or {"new": "<the destination>"} when it is not known.`);
    if (ctx.negotiationText) L.push(ctx.negotiationText);
    if (ctx.habitat) L.push(`CURRENT HABITAT: ${ctx.habitat}. A GO following this population's signs to a local den or part uses within:${ctx.habitat}. Actual departure, another settlement, or an independent new place uses within:null. Never infer a local population merely from similar species.`);
    if (ctx.jobs?.length) L.push('PRIVATE JOBS (optional job on actual work actions only):', ...ctx.jobs.map(q => `- ${q.id}: ${q.title}; ${(q.objectives || []).map(o => o.what).join('; ')}`));
    if (ctx.fieldWork?.length) L.push('FIELD WORK (his active Guild contracts; the command field with act and id):', ...ctx.fieldWork.map((f) => `- ${f.act} ${f.target}: ${f.what} (${f.contract})`));
    L.push('KNOWN SKILLS (the only skill ids):');
    for (const s of ctx.skills) L.push(`- ${s.id}: ${s.name} — ${s.text}`);
    if (!ctx.skills.length) L.push('- none');
    if (ctx.learning?.length) L.push('LEARNING (his open learning goals; the only learning ids):', ...ctx.learning.map((g) => `- ${g.id}: ${g.text}`));
    if (ctx.fight) {
        L.push(ctx.opponents.length ? 'OPPONENTS (in the fight):' : 'OPPONENTS: none');
        for (const o of ctx.opponents) L.push(`- ${o.id}: ${o.label} — ${o.hp} · ${o.band}${o.dx==null?'':' · x relative to you '+o.dx}`);
    }
    if (ctx.facts.length) L.push('ENGINE FACTS (the last rounds):', ...ctx.facts.map((f) => `- ${f}`));
    if (ctx.route?.length) L.push('RECENT ROUTE (older → newer; use these ids/names for "back", "return", "the city" and similar references):', ...ctx.route.map((p) => `- ${p.id}: ${p.name} (${p.kind})`));
    if (recent) L.push('RECENT (the end of the last narration; the catalog, RECENT ROUTE and ENGINE FACTS win where they differ):', recent);
    L.push('', 'PLAYER MESSAGE:', String(text ?? ''));
    return L.join('\n');
}

/** The end of the last narrator reply, at most `max` characters, starting at a word (Arch-Paket 4 §13.6: 1000, before 600). */
export function recentText(reply, max = 1000) {
    const t = String(reply ?? '').replace(/<[^>]+>[\s\S]*?<\/[^>]+>/g, ' ').replace(/```[\s\S]*?```/g, ' ').replace(/\s+/g, ' ').trim();
    if (t.length <= max) return t;
    const cut = t.slice(-max);
    return `…${cut.slice(cut.indexOf(' ') + 1)}`;
}

/** The messages of a planner call (and of its one repair). */
export function plannerRequest(vocab, ctx, text, { recent = '', previous = null, errors = null } = {}) {
    const system = plannerSystem(vocab, { fight: ctx.fight, privateQuests: ctx.privateQuests, ruleset: ctx.ruleset, fieldWork: !!ctx.fieldWork?.length });
    const user = plannerUser(ctx, text, { recent });
    const messages = [{ role: 'system', content: system }, { role: 'user', content: user }];
    if (ctx.fight || ['attack','phase','sprint'].includes(ctx.actionInput?.selection.kind))
        messages.push({role:'system',content:'A normal combat turn allows one major and one minor in declared order. A one-band move, movement skill or {"type":"sidestep","quote":"exact words"} is a minor. Sidestep reduces ranged damage; it changes no band. Flee takes the whole turn, as a sprint (move with sprint true: two bands) does. A selected strike and an explicitly ordered complementary step are compatible.'});
    if(ctx.fight || ctx.ruleset!==1 && ctx.skills?.some(s=>s.text?.includes('ONE band')))
        messages[0].content+='\nCombat options: move.direction ("left" = negative, "right" = positive) only for explicit travel on the line. A side alone means target null. Movement and attack can name different targets. On target-band use_skill add expected_band (ENGAGED, SHORT, MEDIUM or LONG) only for an explicitly fixed band with its reference target. Otherwise follow the named target. Example: move {dir:"away",target:null,direction:"right"} then use_skill {skill:"mage.arcane_wave",target:"mon.x1",expected_band:"SHORT"}.';
    if (ctx.actionInput) messages.push({role:'user',content:`HOST HUD SELECTION (typed player input, not story): ${JSON.stringify(ctx.actionInput.selection)}\nConsider it together with the PLAYER MESSAGE before any action is executed. The COMPLETE outer answer object is {"commands":[...],"hud_binding":{"id":"${ctx.actionInput.selection.id}","decision":"use","seqs":${JSON.stringify(hudCommands(ctx.actionInput.selection).map((c)=>c.seq))}}}. hud_binding is a sibling of commands at the ROOT, never a field inside a command. Use decision:"conflict" when the player contradicts the choice. Bind the exact selected IDs using the existing commands. Bound commands need no invented quote. Preserve any real conditions with needs. Use conflict for negation, replacement or incompatible choices; do not silently change or duplicate the selection. Additional commands still require exact quotes. No action has been booked yet.`});
    if (ctx.actionInput?.selection.kind === 'trade.ask') {
        messages.at(-1).content += '\nThis is only a request for terms, never consent to a sale, purchase or payment. Bind these selected steps in order (seq may change): ' + JSON.stringify(hudCommands(ctx.actionInput.selection));
    }
    // .282 K9 (S2): a chosen sprint is bound as the move it is, with sprint true
    if (ctx.actionInput?.selection.kind === 'sprint') {
        const { seq, ...step } = hudCommands(ctx.actionInput.selection)[0];
        messages.at(-1).content += `\nBind this sprint as ${JSON.stringify(step)}: two bands, his whole turn.`;
    }
    // UI-1: the one binding sentence of a travel choice (as the trade line above); everything else stays as it is
    if (ctx.actionInput?.selection.kind === 'go') {
        const { seq, ...step } = hudCommands(ctx.actionInput.selection)[0];
        messages.at(-1).content += `\nBind this travel step as ${JSON.stringify(step)}; how he goes (gate, entry, stealth) is the host's.`;
    }
    if (previous !== null && errors) messages.push({ role: 'assistant', content: String(previous) }, { role: 'user', content: planRepairMessage(errors) });
    return { system, user, messages };
}

// --------------------------------------------------------------------------------------------- validator
// Structure/state and exact offered-class-name lookup. Other checks accept, reject (the repair gets the error lines) or, after the
// agency guard, drops a command it cannot stand on; none of them changes a value.
const flat = (t) => normText(String(t ?? '').replace(/\*/g, ' ')).replace(/\s+/g, ' ').trim();
// 4.3.0-c.6.6.54: words that tell a defense as part of a withdrawal ("to cover my withdrawal", "as I back away")
const WITHDRAWING = /\b(?:withdraw(?:al|ing)?|retreat(?:ing)?|flight|flee(?:ing)?|escape|falling back|fall back|backing (?:off|away)|as i (?:go|back off|back away|fall back|retreat|withdraw))\b/;
// review of .54: words that put the flight on a later turn ("to cover my retreat next turn. Then next turn I flee")
const LATER = /\b(?:next (?:turn|round)|after that|afterwards|later|then)\b/;
/**
 * 4.3.0-c.6.6.54: a defense the message tells only as covering the flight of this turn: in its words, or said after it.
 * Review of .54: a defense only (a guard, a ward: src/skills.js DEFENSE), never another step such as Blink; and none
 * when either says the flight comes later.
 */
function coversFlight(c, flight, message, content, state) {
    if (c.type !== 'use_skill' || typeof c.skill !== 'string') return false;
    const k = skillOf(content, c.skill, state);
    if (!k || k.attack || !(k.effects || []).some((e) => DEFENSE.has(e.kind))) return false;
    const q = flat(c.quote);
    if (LATER.test(q) || LATER.test(flat(flight.quote))) return false;
    if (WITHDRAWING.test(q)) return true;
    const all = flat(message);
    const at = (x) => (x ? all.indexOf(x) : -1);
    return at(q) >= 0 && at(flat(flight.quote)) >= 0 && at(flat(flight.quote)) < at(q);
}
const isNew = (v) => !!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === 1 && typeof v.new === 'string' && v.new.trim() !== '';

/** The quote is in the message word for word, or anchored as the agency guard anchors it. */
export function inMessage(message, quote) {
    const q = flat(quote).replace(/[.!?,;:"]+$/g, '').trim();
    if (!q) return false;
    return flat(message).includes(q) || !!anchorQuote(message, quote);
}

const FIELDS = {
    use_skill: ['skill', 'target', 'targets', 'expected_band', 'quote'],
    ability_world: ['skill', 'target', 'target_words', 'goal', 'quote'],
    move: ['dir', 'target', 'sprint', 'direction', 'quote'],
    sidestep: ['quote'],
    flee: ['quote'],
    stealth: ['quote'],
    attempt: ['feature', 'aim', 'approach', 'stat', 'tool', 'possible', 'quote'],
    field: ['act', 'target', 'quote'],
    other: ['what', 'quote'],
    clarify: ['about', 'question', 'options'],
};
const NULLABLE = { use_skill: ['skill', 'target'], ability_world: ['skill', 'goal'], move: ['target'], attempt: ['approach', 'stat', 'tool', 'possible'] };

/**
 * Patch 9C-1: the learning arguments of an activity: only for train or study; learn a known Skill, a learning goal or a
 * technique; tags and aspects of the rules' lists. Error lines for the repair, nothing replaced.
 */
function learningErrors(c, ctx, at) {
    const e = [];
    const set = ['learn', 'teacher', 'tags', 'aspects', 'material'].filter((k) => c[k] !== null && c[k] !== undefined);
    // a legacy campaign learns nothing this way: the engine takes such an activity as an ordinary one
    if (!set.length || !(ctx.techniques || []).length) return e;
    if (c.kind === 'craft' && set.every(k => k === 'material')) return e;
    if (!['train', 'study'].includes(c.kind)) return [`${at}: learn, teacher, tags, aspects and material belong only to kind train or study (null otherwise)`];
    // Patch 9C-2c: a core stat he trains (an Ordinary Passive goal)
    const known = new Set([...(ctx.known || []), ...(ctx.learning || []).map((g) => g.id), ...(ctx.techniques || []), ...CORE_STATS]);
    if (c.learn !== null && !known.has(c.learn)) e.push(`${at}: learn must be an id from KNOWN SKILLS, an id from LEARNING, one of ${ctx.techniques.join(', ')}, a core stat (${CORE_STATS.join(', ')}), or null`);
    if (Array.isArray(c.tags) && c.tags.some((t) => !(ctx.disciplines || []).includes(t))) e.push(`${at}: tags must be of ${(ctx.disciplines || []).join(', ')}, or null`);
    if (Array.isArray(c.aspects) && c.aspects.some((a) => !(ctx.aspects || []).includes(a))) e.push(`${at}: aspects must be of ${(ctx.aspects || []).join(', ')}, or null`);
    return e;
}

/** Build .138: what the player is told when his stated price differs from the standing offer or bid; nothing moved. */
export function priceConflictNote(offer, standing, named, lineIds = null) {
    const coin = formatGold;
    // Nutzertest Phase 1 (N1-T-41003 #8): the positions he chose, as often as he chose them, not every line of the offer
    const times = new Map();
    for (const id of Array.isArray(lineIds) ? lineIds : []) times.set(id, (times.get(id) || 0) + 1);
    const goods = (offer.lines || []).filter((l) => !times.size || times.has(l.id)).map((l) => {
        const n = (times.get(l.id) || 1) * (Number.isInteger(l.qty) && l.qty > 0 ? l.qty : 1);
        return `${n > 1 ? `${n} × ` : ''}${l.what}`;
    }).join(', ');
    const kind = offer.bid ? 'bid' : 'offer';
    return `${offer.seller ? `${String(offer.seller).split(',')[0]}'s` : 'The'} standing ${kind} is ${coin(standing)}${goods ? ` for ${goods}` : ''}; you named ${coin(named)}. Nothing changed hands. Accept the standing ${kind} at its price, have it corrected, or deal with someone else?`;
}

// Build .180 (P2-3): the form the planner must answer in, named in every repair of a plan
const PLAN_FORMAT = 'one JSON object {"commands":[...]}, never a bare array; {"commands":[]} only when he takes no mechanical action in this message';
const PLAN_FORMAT_ERROR = `the answer must be ${PLAN_FORMAT}`;
const bareEmptyArray = (answer) => /^\[\s*\]$/.test(String(answer ?? '').replace(/<think>[\s\S]*?<\/think>/gi, '').trim()
    .replace(/^```(?:json)?\s*([\s\S]*?)\s*```$/i, '$1').trim());

// Fachplan Reise/Ort/Szene §7.1 (review of E3): the relations whose go names no destination of its own – the search of the
// area he is in, his stored way, the way out of where he is (commands.js go takes them from the state)
const TO_FREE = new Set(['search', 'continue', 'exit']);

/** The follow-up message of the planner's one repair: the errors, the form of the answer and a fresh look at his intent. */
export function planRepairMessage(errors) {
    return `Your answer was not valid: ${errors.slice(0, 8).join('; ')}. Answer again with only the corrected JSON object: ${PLAN_FORMAT}. Read the PLAYER MESSAGE again: every mechanical action he takes in this message is planned as its command. Nothing else.`;
}

/**
 * Read and check a planner answer.
 * @returns {{commands: object[]|null, errors: string[]}} commands in the planner's order (seq), or the error lines
 */
export function parsePlan(answer, vocab, ctx, message) {
    vocab = planVocab(vocab, ctx.ruleset);
    // Build .180 (P2-3, batch 12./13.11.2026 Mage T24, T46–T48): an answer that is nothing but an empty JSON array is the
    // empty command list {"commands":[]}: no action of his is booked, nothing is made of it. Only the whole answer (a
    // <think> block or a code fence around it aside) counts; a non-empty array, or an array beside prose, stays invalid.
    let { value, error } = bareEmptyArray(answer) ? { value: { commands: [] }, error: null } : extractJsonObject(answer);
    if (!value) return { commands: null, errors: [error === 'report is not a JSON object' ? PLAN_FORMAT_ERROR : error || 'no JSON object'] };
    if (!Array.isArray(value.commands)) return { commands: null, errors: [PLAN_FORMAT_ERROR] };
    const form = ctx.actionInput ? normalizeHudBinding(value) : {value,normalized:false};
    value=form.value;
    const hud = ctx.actionInput ? reconcileHudPlan(ctx.actionInput,value.commands,value.hud_binding) : null;
    if (hud && !hud.ok && ctx.negotiationText && surrenderWords.test(message) && !value.commands.some(c=>c?.type==='surrender')) return {commands:null,errors:['Read the surrender as a Major and the selected HUD Minor as already chosen. Bind compatible actions together. If the player expressly contradicts the selection keep conflict.']};
    if (hud && !hud.ok) return {commands:value.commands,hud_binding:value.hud_binding,hud_conflict:hud.reason,errors:[]};
    const errors = [];
    if (ctx.negotiationStage==='counter' && !value.commands.some(c=>['negotiation_answer','surrender','attack','move','use_skill','flee'].includes(c?.type)))
        errors.push('Classify his immediate response to the binding counteroffer. A clear refusal or different price declines it. Keep an unresolved or ambiguous reply unbooked.');
    if (ctx.negotiationText && (ctx.actionInput && surrenderWords.test(message) || /\bI (?:surrender|yield|give up|beg for mercy)\b/i.test(message))
        && !value.commands.some(c=>['surrender','negotiation_answer'].includes(c?.type)) && !/\b(?:do not|don't|won't|never)\s+(?:surrender|yield|give up)\b/i.test(message))
        errors.push('The declared surrender was omitted. Encode its Major and any compatible chosen Minor together, or report a genuine conflict.');
    const jobs = new Map();
    const manners = new Map();
    const unlisted = new Map();
    const tradeErrors = [];
    let tradeNote = null;
    const story = new Map((vocab.commands || []).map((c) => [c.type, c]));
    const schema = interpreterSchema(vocab, ctx.catalog);
    // §7.1 (review of E3): the schema of a go whose to may be null, and the signs of MARKS a way may go to (catalog.js)
    let tolessSchema = null;
    const marks = new Set((ctx.catalog.marks || []).map((m) => m.id));
    // §7.1 (E3, integration of its review): the planner's fields of a move are read where the engine reads them, on Ruleset 2
    // (commands.js plan); a campaign of before takes them off as Runtime V4-A does – never a repair, not on the command
    const contract = !(ctx.ruleset < 2);
    const people = new Set([...ctx.opponents.map((o) => o.id), ...(ctx.catalog.present || []).map((p) => p.id)]);
    const objects = new Set((ctx.catalog.objects || []).map((o) => o.id));
    // Patch 6: the obstacles and hazards here (src/v4/features.js): what attempt and ability_world may act on
    const features = new Set((ctx.catalog.features || []).map((f) => f.id));
    const held = new Set((ctx.catalog.objects || []).filter((o) => !o.holder).map((o) => o.id));
    const conversation = new Set();
    const list = value.commands.map((c, i) => ({ c, i }));
    // Forecast only an explicit earlier TAKE of this exact catalog object. This validates a plan, not ownership:
    // TAKE still checks custody/location/container, and attemptEvents checks actual possession before any roll.
    const heldBefore = (tool, command) => {
        let own = held.has(tool);
        const prior = list.filter(({ c, i }) => c && Number.isInteger(c.seq ?? i + 1)
            && (c.seq ?? i + 1) < command.seq).sort((a,b) => (a.c.seq ?? a.i + 1) - (b.c.seq ?? b.i + 1));
        for (const { c } of prior) {
            if (c.object !== tool) continue;
            if (c.type === 'take' && objects.has(tool)) own = true;
            else if (['drop', 'give', 'sell'].includes(c.type)) own = false;
        }
        return own;
    };

    for (const { c, i } of list) {
        const at = `commands[${i}]${c && typeof c === 'object' && c.type ? ` (${c.type})` : ''}`;
        if (!c || typeof c !== 'object' || Array.isArray(c)) { errors.push(`${at}: must be an object`); continue; }
        if (hud?.bound.includes(c.seq)) continue; // strictly matched host fields; no fabricated speech evidence
        // User02 I63: an unsupported generic activity was repaired into rest for "i eat breakfast".
        // Only the player's explicit meal clause is normalized; actual rest/learning retains its own contract.
        if (c.type === 'activity' && ['activity', 'rest'].includes(c.kind) && typeof c.quote === 'string' && inMessage(message, c.quote)
            && /\b(?:eat|eating|have|having)\b[\s\S]*\b(?:breakfast|lunch|dinner|supper|meal)\b/i.test(c.quote)
            && !/\b(?:rest|resting|relax|sleep|sleeping|nap|wait|waiting|camp|recover|train|study)\b/i.test(c.quote)) {
            const { seq, quote, needs } = c;
            for (const key of Object.keys(c)) delete c[key];
            Object.assign(c, { seq, type: 'other', what: quote, quote, ...(needs !== undefined ? { needs } : {}) });
        }
        const type = String(c.type ?? '');
        if (type==='surrender' || type==='negotiation_answer') {
            const keys=type==='surrender'?['seq','type','target','terms','quote']:['seq','type','accept','quote'];
            if (!ctx.fight || !ctx.negotiationText || Object.keys(c).some(k=>!keys.includes(k)) ||
                !Number.isInteger(c.seq) || c.seq<1 || typeof c.quote!=='string' || !inMessage(message,c.quote) ||
                (type==='surrender' ? !Array.isArray(c.terms) : typeof c.accept!=='boolean')) errors.push(at+': invalid negotiation choice or player quote.');
            continue;
        }
        if (c.manner !== undefined) {
            const m = c.manner;
            delete c.manner;
            if (!m || typeof m !== 'object' || Array.isArray(m) || Object.keys(m).some(k => !['kind', 'scope'].includes(k))
                || m.kind !== 'stealth' || !['action', 'destination'].includes(m.scope)
                || !['go', 'journey.continue', 'move'].includes(type) || (type === 'move' && m.scope !== 'action') || ctx.fight)
                errors.push(`${at}: manner supports only {kind:"stealth",scope:"action"|"destination"} on go/journey.continue, or scope action on a local move, outside combat; no extra hide, action or guaranteed success`);
            else manners.set(c, m);
        }
        // Arch-Paket 4 (§13.6): the planner's reading of an unlisted target, checked apart (unlisted.js unlistedOf) and put
        // back after the checks below; malformed, or in a campaign of before (no planner contract), it is no field and never
        // a reason for a repair
        if (c.unlisted !== undefined) {
            const u = contract ? unlistedOf(c.unlisted) : null;
            delete c.unlisted;
            if (u) unlisted.set(c, u);
        }
        // with it, a known person or creature who is not here (a companion waiting elsewhere) keeps the id he names
        const absentField = unlisted.has(c) ? beingField(type) : null;
        const absentId = absentField && typeof c[absentField] === 'string' && ctx.absentIds?.has(c[absentField]) ? c[absentField] : null;
        if (c.job !== undefined) {
            const job = c.job; delete c.job;
            if (job != null) {
                if (!jobAction(c) || !(ctx.jobs || []).some(q => q.id === job)) errors.push(`${at}: job must name a PRIVATE JOB for an actual work action, never acceptance or unrelated activity`);
                else jobs.set(c, job);
            }
        }
        // A name he explicitly chose identifies an offered alternative even if the planner wrote its group id.
        // This only canonicalizes an already interpreted acceptance; the agency and acquisition guards still run.
        if (type === 'development.accept' && typeof c.quote === 'string' && inMessage(message, c.quote)) {
            const words = (s) => ` ${normText(s).replace(/[^a-z' -]/g, ' ').replace(/\s+/g, ' ').trim()} `;
            const options = (ctx.catalog.class_offers || []).flatMap((d) => d.options);
            const named = options.filter((o) => o.name && words(c.quote).includes(words(o.name)));
            const escaped = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const chosen = named.filter((o) => new RegExp(`\\b(?:choose|select|pick|accept|take|embrace) (?:the (?:option|class) )?${escaped(words(o.name).trim())}(?: as my class)?(?: now)? $`).test(words(c.quote)));
            if (named.length === 1 && chosen.length === 1) c.offer = chosen[0].id;
            else if (named.length > 1) errors.push(`${at}: choose exactly one offered class name`);
            else if (options.length && /\bas my class\b/.test(words(c.quote)) && /^(?:dec\.)?class\./.test(c.offer || '')) errors.push(`${at}: that class name is not an offered option`);
        }
        // Nutzertest D1 (ENT-428): a question how to register is no repair any more – guild.register only names the fee and
        // books nothing without his payment (commands.js); a destination is still never manufactured for him
        if (story.has(type)) {
            // Fachplan Reise/Ort/Szene §7.1 (E3): the optional arguments (go: relation, mark, after, guide, alone) are checked
            // apart (interpret.js optionalArgs) and put back after the schema: never a repair, never null on the command
            const optional = optionalArgs(c, story.get(type).args);
            // §7.1 (review of E3, L7): a go that names no destination of its own (relation search, continue or exit, or a mark
            // that is a sign of MARKS) is complete with to null or left out, never a repair; any other go needs its to, as
            // before. Runtime V4-A keeps its schema (parseInterpretation), and so does a campaign of before (contract)
            const toless = contract && type === 'go' && c.to == null && (TO_FREE.has(optional.relation) || marks.has(optional.mark));
            if (toless) c.to = null;
            // a story command: the interpreter's own schema, missing nullable arguments as null (as parseInterpretation)
            for (const [k, spec] of Object.entries(story.get(type).args || {})) if (spec.nullable && !spec.optional && c[k] === undefined) c[k] = null;
            // Build .144 (S1): words never confirm a payment card (cmd-1.9 dropped the field); an older answer still
            // carrying it is read as the plain pay it also is
            if (type === 'pay') delete c.confirmation;
            if (c.seq === undefined) c.seq = i + 1;
            // "needs" (ORDER_RULES) is the planner's own field, checked here: an earlier step of this answer, or nothing
            const needs = c.needs ?? null;
            delete c.needs;
            const craftUnits = type === 'activity' && c.kind === 'craft' ? c.qty : undefined;
            if (craftUnits !== undefined) delete c.qty;
            if (absentId) c[absentField] = { new: absentId };
            const bad = validate({ commands: [c] }, toless ? (tolessSchema ??= interpreterSchema(vocab, ctx.catalog, { toless: true })) : schema);
            if (absentId) c[absentField] = absentId;
            if (contract) Object.assign(c, optional);
            if (c.learn_rank === null) delete c.learn_rank;
            if (craftUnits != null) {
                if (Number.isSafeInteger(craftUnits) && craftUnits > 0 && typeof c.material === 'string') c.qty = craftUnits;
                else errors.push(`${at}: craft qty needs a positive whole number and a material object ID`);
            }
            if (needs !== null) {
                if (Number.isInteger(needs) && needs < c.seq && value.commands.some((o) => o && o !== c && o.seq === needs)) c.needs = needs;
                else errors.push(`${at}: "needs" must be the seq of an earlier command of this answer, or left out`);
            }
            if (bad.length && type === 'party' && c.act === 'coordinate' &&
                (!ctx.fight || !value.commands.some(step=>step?.needs===c.seq))) {
                conversation.add(c);
                continue;
            }
            for (const e of bad) errors.push(e.replace('$.commands[0]', `$.commands[${i}]`));
            // a contract slip named as the contract: say which id the contract has (the repair writes it, nothing is replaced here)
            const slip = typeof c.quest === 'string' ? c.quest : typeof c.quest?.id === 'string' ? c.quest.id : null;
            if (bad.length && slip?.startsWith('obj.slip.')) {
                const qid = `quest.${slip.slice('obj.slip.'.length)}`;
                errors.push(`${at}: ${slip} is the contract slip (an object), not the contract${(ctx.catalog.quests || []).some((q) => q.id === qid) ? `; the contract is ${qid}` : ''}`);
            }
            if (typeof c.quote === 'string' && !inMessage(message, c.quote)) errors.push(`${at}: quote "${c.quote.slice(0, 60)}" is not in the message (copy his exact words)`);
            // User30 .289 A3 (C30-A3 M193): an acceptance that names no offer (null), or a sale that names no thing (null), is
            // the engine's to assign (commands.js consentTarget) only where an offer or a buyer's bid is open here; anywhere
            // else it is a slip of the form and repaired as before (batch b18-rogue#343: the repair found his plates)
            if (!bad.length && type === 'offer.accept' && c.offer == null && !ctx.openTrade?.any) errors.push(`${at}: offer: the id of an open offer or bid in the catalog`);
            if (!bad.length && type === 'sell' && c.object == null && !ctx.openTrade?.bid) errors.push(`${at}: object: the id of the thing he sells (null only for a buyer's whole lot of an open bid here)`);
            if (type === 'offer.accept' && ctx.tradeChecks && !bad.length) {
                const offer = (ctx.catalog.offers || []).find(o => o.id === c.offer);
                if (c.party_words && !inMessage(message, c.party_words)) {
                    const why = `${at}: party_words must copy the counterparty from the player message`;
                    errors.push(why); tradeErrors.push(why);
                }
                // P1-HAN-01 (Mechanik-Naturtest 10.12.2026, M1-C-31006 #9–#15): an offer whose price the other side has not made
                // binding is no form error of his plan: a repair cannot bind it (it dropped the line, and the changed reading
                // became a clarification three times in a row). The step stays; its handler answers NOT AGREED with the reason
                // and the story lets the other side name a binding price.
                if (offer && !tradeTermsWhy(offer, c.lines)) {
                    const why = acceptanceWhy(c, offer, offer.seller, ctx.bidUnits?.[offer.id] ?? null, { side: ctx.sides?.[offer.id] ?? null });
                    // Build .138 (batch 20 T59–T77: a stored 4 gold bid against his 56 gold showed only "Do you buy or sell
                    // …?"): the mechanical facts of a known price conflict, for the safe clarification
                    const differs = why?.match(/^agreed price (\d+) gold differs from this offer's (\d+) gold$/);
                    if (differs && !tradeNote) tradeNote = priceConflictNote(offer, Number(differs[2]), Number(differs[1]), c.lines);
                    // Nutzertest N2-10 (D3; N1-TX-41004-T1 #6): his order asked as a question, with lines and an agreed price,
                    // is no form error either: a repair lost his lines ("his words choose none of them"); the step stays and
                    // its handler checks lines and price and makes the confirmation card (commands.js questionCard)
                    const asked = why === PRICE_QUESTION && Array.isArray(c.lines) && c.lines.length > 0 && Number.isInteger(c.agreed_gold);
                    if (why && !asked) {
                        const error = `${at}: ${why}; clarify instead of substituting an offer`;
                        errors.push(error);
                        tradeErrors.push(error);
                    }
                }
            }
            if (type === 'activity' && !bad.length) errors.push(...learningErrors(c, ctx, at));
            continue;
        }
        if (!FIELDS[type]) { errors.push(`${at}: "type" must be a story command or one of ${MECH_TYPES.join(', ')}`); continue; }
        if (c.seq === undefined) c.seq = i + 1;
        for (const k of NULLABLE[type] || []) if (c[k] === undefined) c[k] = null;
        // T3 (Mechanikrunde, K13-W #78: "sprint": false cost the plan a repair and lost his step): no sprint is null
        if(type==='move' && c.direction!==undefined && (!ctx.fight || !['left','right'].includes(c.direction)))
            errors.push(at+': direction requires a fight and left or right');
        if(type==='use_skill' && c.expected_band!==undefined && (!ctx.bandSkills?.has(c.skill) || typeof c.target!=='string' ||
            !['ENGAGED','SHORT','MEDIUM','LONG'].includes(c.expected_band))) errors.push(at+': expected_band requires a target-band attack and a named reference');
        if (type === 'move' && c.sprint === false) c.sprint = null;
        // T3 (P6, R-46 #68: "targets": null on a single attack failed the repaired plan, his shot was lost): no list is none
        if (type === 'use_skill' && c.targets === null) delete c.targets;
        const extra = Object.keys(c).filter((k) => k !== 'seq' && k !== 'type' && !FIELDS[type].includes(k));
        if (extra.length) errors.push(`${at}: unknown field${extra.length > 1 ? 's' : ''} ${extra.join(', ')} (the engine decides outcomes; write only ${FIELDS[type].join(', ')})`);
        for (const k of FIELDS[type]) if (c[k] === undefined && !(type === 'use_skill' && ['targets','expected_band'].includes(k)) && !(type === 'move' && ['direction','sprint'].includes(k))) errors.push(`${at}: "${k}" is missing`);
        if (type !== 'clarify' && (typeof c.quote !== 'string' || !inMessage(message, c.quote))) errors.push(`${at}: quote must be his exact words from the message`);
        if (type === 'use_skill' || type === 'ability_world') {
            const s = c.skill;
            if (!(s === null || isNew(s) || (typeof s === 'string' && ctx.contentSkills.has(s)))) errors.push(`${at}: skill must be an id from KNOWN SKILLS, {"new": "<the name he used>"} or null`);
        }
        if (type === 'use_skill') {
            if (c.targets !== undefined && (!Array.isArray(c.targets) || !c.targets.length
                || c.targets.some(id => typeof id !== 'string' || !people.has(id))
                || (typeof c.target === 'string' && !c.targets.includes(c.target))
                || !ctx.areaSkills?.has(c.skill || ctx.basic)))
                errors.push(`${at}: optional targets is a nonempty list of present actor ids intentionally attacked by one area skill`);
            const t = c.target;
            if (!(t === null || isNew(t) || (typeof t === 'string' && (people.has(t) || t === absentId)))) errors.push(`${at}: target must be an id from OPPONENTS or PRESENT, {"new": "<description>"} or null${typeof t === 'string' && objects.has(t) ? ' (a thing: use ability_world)' : ''}`);
        }
        if (type === 'ability_world') {
            const t = c.target;
            if (typeof t === 'string' && people.has(t)) errors.push(`${at}: target ${t} is a creature or person: use use_skill`);
            else if (!(isNew(t) || (typeof t === 'string' && (objects.has(t) || features.has(t))))) errors.push(`${at}: target must be an id from OBJECTS or FEATURES or {"new": "<the thing>"}`);
            if (typeof c.target_words !== 'string' || !c.target_words.trim() || !flat(c.quote).includes(flat(c.target_words))) errors.push(`${at}: target_words must be his exact words for the thing, taken from the quote`);
            if (c.goal !== null && typeof c.goal !== 'string') errors.push(`${at}: goal must be a few of his words or null`);
        }
        if (type === 'move') {
            if (!['closer', 'away'].includes(c.dir)) errors.push(`${at}: dir must be "closer" or "away"`);
            if (c.sprint !== undefined && c.sprint !== null && c.sprint !== true) errors.push(`${at}: sprint must be true or null`);
            if (!(c.target === null || (typeof c.target === 'string' && people.has(c.target)))) errors.push(`${at}: target must be an id from OPPONENTS or PRESENT, or null`);
        }
        if (type === 'attempt') {
            if (!(isNew(c.feature) || (typeof c.feature === 'string' && features.has(c.feature)))) errors.push(`${at}: feature must be an id from FEATURES or {"new": "<the thing>"}`);
            if (!['examine', 'pass', 'disable'].includes(c.aim)) errors.push(`${at}: aim must be "examine", "pass" or "disable"`);
            if (!(c.stat === null || ['STR', 'VIT', 'AGI', 'INT', 'PER', 'WIL'].includes(c.stat))) errors.push(`${at}: stat must be STR, VIT, AGI, INT, PER, WIL or null`);
            if (!(c.tool === null || (typeof c.tool === 'string' && heldBefore(c.tool, c)))) errors.push(`${at}: tool must be the id of a thing Alaric holds (OBJECTS) or null`);
            if (!(c.possible === null || typeof c.possible === 'boolean')) errors.push(`${at}: possible must be false or null`);
            if (!(c.approach === null || typeof c.approach === 'string')) errors.push(`${at}: approach must be a few of his words or null`);
        }
        if (type === 'field') {
            // .300 AP-08: only the work FIELD WORK lists, by its act and id (the engine judges it: field_action.js)
            const listed = (ctx.fieldWork || []).filter((f) => f.target === c.target);
            if (!FIELD_ACTS.includes(c.act)) errors.push(`${at}: act must be one of ${FIELD_ACTS.join(', ')}`);
            else if (!listed.length) errors.push(`${at}: target must be an id from FIELD WORK${(ctx.fieldWork || []).length ? '' : ' (none is listed: no field)'}`);
            else if (!listed.some((f) => f.act === c.act)) errors.push(`${at}: FIELD WORK lists ${c.target} for ${listed.map((f) => f.act).join(' or ')}, not ${c.act}`);
        }
        if (type === 'other' && (typeof c.what !== 'string' || !c.what.trim())) errors.push(`${at}: what must be a few of his words`);
        if (type === 'clarify') {
            if (!['target', 'skill', 'action'].includes(c.about)) errors.push(`${at}: about must be "target", "skill" or "action"`);
            if (typeof c.question !== 'string' || !c.question.trim()) errors.push(`${at}: question must be one short question`);
            if (!Array.isArray(c.options) || c.options.some((o) => typeof o !== 'string')) errors.push(`${at}: options must be a list of ids or short texts`);
        }
    }
    if (conversation.size) value.commands = value.commands.filter(c => !conversation.has(c));
    errors.push(...amountErrors(value.commands, ctx.catalog, message, { unproven: !!ctx.unprovenEvidence }));
    for (const [c, job] of jobs) c.job = job;
    for (const [c, manner] of manners) c.manner = manner;
    for (const [c, u] of unlisted) c.unlisted = u;
    // T3 (Mechanikrunde P6, original K14-R #58: the planner writes his sneaking up before a strike as a go to a spot of this
    // scene with the stealth manner): before a fight, on Ruleset 2, that go and then one attack with a skill he knows on one
    // here, and nothing else he does, is his concealed approach (mapPlan: his sneaking, his step closer, his attack; Ambush
    // rules unchanged), no question; a skill he leaves open is read as for any attack (named weapon, Basic Attack, or the
    // question which skill). With a wait or another deed in the message the question stays.
    const sneakUp = (() => {
        if (ctx.fight || !contract || manners.size !== 1) return false;
        const [[g, m]] = [...manners];
        const acts = value.commands.filter(c => ['use_skill', 'ability_world', 'flee'].includes(c?.type));
        const rest = value.commands.filter(c => c !== g && !acts.includes(c) && c?.type !== 'other');
        return g.type === 'go' && m.scope === 'action' && g.needs == null && g.to && typeof g.to === 'object' && typeof g.to.scene === 'string'
            && acts.length === 1 && acts[0].type === 'use_skill' && typeof acts[0].target === 'string' && people.has(acts[0].target)
            && (acts[0].skill === null || (typeof acts[0].skill === 'string' && (ctx.known || []).includes(acts[0].skill)))
            && acts[0].needs == null && (acts[0].seq ?? 0) > (g.seq ?? 0) && !rest.length;
    })();
    if (manners.size && !sneakUp && value.commands.some(c => ['use_skill', 'ability_world', 'flee'].includes(c?.type)))
        errors.push('A quiet movement is not a free hide/move/attack or skill combination. Clarify the separate main action instead of dropping the movement or granting another action.');
    if ([...manners.keys()].some(c => c.type !== 'move') && value.commands.filter(c => ['go', 'journey.continue'].includes(c?.type)).length > 1)
        errors.push('A stealth approach resolves one actual travel leg at a time; clarify this multi-leg movement before acting. Ordinary multi-leg travel without manner is unchanged.');
    if (value.commands.some(c => c?.type === 'stealth') && (manners.size || value.commands.some(c => c?.type === 'journey.continue')))
        errors.push('A separate stealth competes with this travel. If it is a quiet approach, keep the travel command with manner and its scope; if an independent later hide was intended, clarify before acting. Never hide at the departure point instead of continuing.');
    if (errors.length) return { commands: null, errors: errors.slice(0, 8), tradeConflict: tradeErrors.length === errors.length && !ctx.fight, tradeNote };
    // Fachplan Reise/Ort/Szene §6.2 (E3): the prompt no longer asks for travel_frame (its stay is no go, its {choice, to,
    // with, after} a go with guide and after); a recorded answer that carries one is read as before until E4b
    const frame = ctx.fight ? null : travelFrame(value.travel_frame,message,ctx.presentIds || []);
    return { ...(frame ? {travel_frame:frame} : {}), ...(hud ? {hud_binding:value.hud_binding,hud_normalized:form.normalized} : {}), commands: [...value.commands].sort((a, b) => (a.seq ?? 0) - (b.seq ?? 0)), errors: [], hints: financeHints(value.commands, message) };
}

// --------------------------------------------------------------------------------------------- safety catch
// A skill:null attack (Basic Attack) must not stand where the words point at a skill: the original failure ("I Fire
// Lance Barkscorpion B" became a silent Basic Attack). A small catch, never an interpreter: it only says "a skill is
// hinted here" and turns the command into a question. Closed parts: a content skill named (A's mentionedSkills), a
// distinctive word of one of Alaric's own skills (exact or one typo away; "lance", "lnace"), the run-together name
// ("flamelance"), a word of magic or skill, a class verb (E1), "use my X on" for an X he does not hold.
const MAGIC_WORDS = /\b(?:spells?|magic|magical|ability|abilities|skill|technique|cast|casts|casting|conjures?|summons?|invokes?|channels?)\b/;
const CLASS_VERBS = { mage: /\b(?:blast|blasts|zap|zaps)\b/ };
const GENERIC = new Set(['attack', 'basic', 'shot', 'strike', 'slash', 'blow', 'hit', 'shoot']);
const USE_MY = /\b(?:use|uses|using|activate|activates|perform|performs)\s+(?:my|a|the|his)\s+([a-z][a-z' -]{1,30}?)\s+(?:on|at|against)\b/;

function damerau(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
    }
    return d[a.length][b.length];
}

/** The sentence(s) of the message a quote stands in, without quoted speech, questions and other commands' quotes. */
function scopeOf(message, quote, others) {
    const sentences = String(message ?? '').replace(/"[^"\n]*"|“[^”\n]*”/g, ' ').split(/(?<=[.!?])\s+|\n+|\*/).map((s) => s.trim()).filter(Boolean);
    const q = flat(quote).replace(/[.!?,;:"]+$/g, '');
    const hit = sentences.filter((s) => !/\?\s*$/.test(s) && (flat(s).includes(q) || (q && q.includes(flat(s).replace(/[.!?]+$/, '')))));
    let text = flat((hit.length ? hit : [quote]).join(' '));
    for (const o of others) {
        const t = flat(o).replace(/[.!?,;:"]+$/g, '');
        if (t && t !== q) text = text.split(t).join(' ');
    }
    return text;
}

/**
 * Does the command's sentence hint at a skill? Returns the hint (for the record) or null.
 * @param {object} ctx planContext; @param {object} content
 */
export function skillHint(message, cmd, others, ctx, content, state = null) {
    const text = scopeOf(message, cmd.quote, others);
    if (!text) return null;
    // T3 (Mechanikrunde P6, originals K14-R #32 "lunge from four paces", #51 "charge the twelve paces"): on Ruleset 2 a step
    // word that is the name of a skill he does not know (duelist Lunge, warrior Charge) is his approach, no skill he names
    const known = (n) => (ctx.skills || []).some((s) => flat(s.name) === n);
    const named = mentionedSkills(text, content, state).filter((n) => n !== 'basic attack' && (ctx.ruleset < 2 || !STEP_WORD.test(n) || known(n)));
    if (named.length) return `names ${named[0]}`;
    const words = text.split(/[^a-z']+/).filter(Boolean);
    const joined = words.join('');
    for (const s of ctx.skills) {
        if (s.id === ctx.basic || s.id === ctx.weapon) continue;
        const name = s.name.toLowerCase();
        if (name.replace(/[^a-z]/g, '').length >= 8 && joined.includes(name.replace(/[^a-z]/g, ''))) return `names ${s.name}`;
        for (const d of name.split(/[^a-z]+/).filter((w) => w.length >= 4 && !GENERIC.has(w))) {
            const w = words.find((x) => x.length >= 4 && (x === d || damerau(x, d) <= (d.length >= 7 ? 2 : 1)));
            if (w) return `"${w}" points at ${s.name}`;
        }
    }
    const magic = MAGIC_WORDS.exec(text);
    if (magic) return `"${magic[0]}" points at a skill`;
    const verb = CLASS_VERBS[ctx.cls]?.exec(text);
    if (verb) return `"${verb[0]}" points at a spell`;
    const use = USE_MY.exec(text);
    if (use) {
        const held = (ctx.catalog.objects || []).filter((o) => !o.holder).map((o) => flat(o.name));
        const thing = flat(use[1]);
        if (!held.some((h) => thing.split(' ').some((w) => w.length > 2 && h.includes(w)))) return `"use ${use[1]}" names no thing he holds`;
    }
    return null;
}

// --------------------------------------------------------------------------------------------- mapping to the engine
const EXPLICIT_REF = /\b(?:the\s+(?:first|second|third|fourth|fifth|other|left|right|last)|at\s+another)\s+ones?\b/;
const PRONOUN = /\b(?:him|her|it|them)\b/;
const area = (skill) => (skill?.effects || []).some((e) => e.kind === 'area');

function clarifyPanel(question, options, waiting = []) {
    const opts = options.filter(Boolean);
    return ['[SYSTEM // CLARIFY]', String(question).replace(/[<>`]/g, '').slice(0, 240), opts.length ? `Options: ${opts.join(' · ')}` : '',
        waiting.length ? `Also waiting with it: ${waiting.join(', ')}.` : '', 'Nothing was spent or rolled; answer and send your message again.'].filter(Boolean).join('\n');
}

/**
 * .190 (stage 4B, plan C4): a step outside a fight that moves him relative to nobody here, or a flight with no fight to
 * flee: the planner is asked once more what he does (the bounded hint repair, src/v4/runtime.js planMessage); the
 * engine reads no way back out of his words. Returns the hints (empty when every move is a step the scene has).
 */
export function ineffectiveMoves(state, ctx, commands) {
    if (!state || ctx?.fight) return [];
    // T3 (Mechanikrunde, W-49 #34: "closing the forty paces" toward Feral Dogs E, who had no band yet, was asked again as a
    // journey and lost): the scene's step (sceneStep: one he names without a band stands at MEDIUM)
    const stepped = (c) => (c.target === null || c.target === undefined || typeof c.target === 'string') && sceneStep(state, { move: c.dir, moveTarget: c.target ?? null }).length > 0;
    return (commands || []).flatMap((c) => c.type === 'move' && !stepped(c)
        ? [`move seq ${c.seq}: this step moves him relative to nobody here (no fight, no one it brings him nearer to or farther from); if he goes somewhere, answer with go (back the way he came: RECENT ROUTE, or a known place), else leave this command out`]
        : c.type === 'flee' ? [`flee seq ${c.seq}: there is no fight to flee; if he goes somewhere, answer with go (back the way he came: RECENT ROUTE, or a known place), else leave this command out`] : []);
}

// T3 (P6): his own words of closing on the one he attacks (see mapPlan): "I charge", "I burst from", "then rush", or his
// own step "to ENGAGED"; never the creature's ("as she charges", "meet its charge", "as it closes in", "gathers to lunge")
const APPROACH = /\b(?:i|then)\s+(?:(?:quickly|suddenly|now|swiftly|silently|quietly|immediately|abruptly)\s+)?(?:charge|rush|lunge|dash|burst (?:from|out|forward|in)|close (?:in|with))\b|\bi\s+(?:\w+\s+)?(?:step|move|close|advance|walk|creep|edge)\b[^.;!?]{0,60}\bto engaged\b/;
const STEP_WORD = /^(?:charg(?:e|es|ing)|rush(?:es|ing)?|lung(?:e|es|ing)|clos(?:e|es|ing) in|burst(?:s|ing)?(?: forward| in)?|dash(?:es|ing)?)(?: (?:at|in|toward|towards|forward))?$/;
function stepWord(c, ctx, content, state) {
    if (c?.type !== 'use_skill' || c.item) return null;
    const name = isNew(c.skill) ? c.skill.new : typeof c.skill === 'string' && !(ctx.known || []).includes(c.skill) && !skillOf(content, c.skill, state) ? c.skill : null;
    if (!name || !STEP_WORD.test(flat(name)) || (ctx.skills || []).some((s) => flat(s.name) === flat(name))) return null;
    return { seq: c.seq, type: 'move', dir: 'closer', target: typeof c.target === 'string' ? c.target : null, sprint: null, quote: c.quote, ...(c.needs != null ? { needs: c.needs } : {}) };
}

export function mapPlan(commands, ctx, content, message, state, { hudSeqs = [], orderedTurn = false, priorStep = null } = {}) {
    if (ctx.fight && commands?.some(c=>c.type==='party')) {
        const party=commands.filter(c=>c.type==='party');
        if (party.some(c=>c.act!=='coordinate') || commands.some(c=>party.some(p=>c.needs===p.seq)))
            return {route:'panel',panel:'Resolve the party decision before a combat action that depends on it.',notes:[],refused:true};
        const other=commands.filter(c=>c.type!=='party');
        if (party.length!==1 || !party[0].priority || !hasPartner(state.encounter))
            return mapPlan(other,ctx,content,message,state,{hudSeqs,orderedTurn});
        const mapped=other.length ? mapPlan(other,ctx,content,message,state,{hudSeqs,orderedTurn}) : {route:'v3',intent:{kind:'hold'},notes:[]};
        return mapped.route==='v3' ? {...mapped,intent:{...mapped.intent,coordination:party[0]}} : mapped;
    }
    // Patch 3 (live 18.10.2026: "I use the flint and steel to make a small light" became the unknown skill "flint and
    // steel" and the "continue" after it was dropped): a thing he holds, named where a skill would stand, is that thing
    // used, a story command among the others, never a skill
    commands = (commands || []).map((c) => heldUse(c, ctx) || c);
    // T3 (Mechanikrunde, Fachplan FP-06): "charge", "rush", "lunge", "close in", "burst" named where a skill stands is his
    // step closer to the one he names, unless a skill he knows is called so (then it is that skill); never a sprint
    commands = commands.map((c) => stepWord(c, ctx, content, state) || c);
    // T3 (Mechanikrunde, W-49 #34: "closing the forty paces" became go {scene} and was dropped before the attack): outside a
    // fight, a spot of this scene he goes to before attacking one here, with no step of his own, is his step closer to that one
    const strike = !ctx.fight && state ? commands.find((c) => c.type === 'use_skill' && typeof c.target === 'string' && (state.scene?.present || []).includes(c.target)) : null;
    if (strike && !commands.some((c) => c.type === 'move')) {
        const walk = commands.filter((c) => c.type === 'go' && c.to && typeof c.to === 'object' && typeof c.to.scene === 'string' && (c.seq ?? 0) < (strike.seq ?? 0) && c.needs == null);
        // T3 (P6, K14-R #58): with the stealth manner that walk is his sneaking up: his sneaking and his step (the concealed
        // approach below), as when the planner writes them as stealth and move
        if (walk.length === 1) commands = commands.flatMap((c) => c === walk[0] ? [...(orderedTurn && c.manner?.kind === 'stealth' ? [{ seq: c.seq, type: 'stealth', quote: c.quote, walk: true }] : []), { seq: c.seq, type: 'move', dir: 'closer', target: strike.target, sprint: null, quote: c.quote }] : [c]);
    }
    // T3 (Mechanikrunde P6, originals K14-R #48 "I burst from the gorse and drive Piercing Thrust", #57 "rush her with Razor
    // Cut", #40 "the last three strides to ENGAGED"): on Ruleset 2 an attack whose own words close on the one he attacks
    // (charge, rush, lunge, close in or with, burst from, dash; or ENGAGED named as where he goes) and that does not reach
    // that one yet is his step closer and then the attack, unless a skill he knows is called by that word (Warrior Charge).
    // One band, N5 B decides the rest (the step may be made and the attack not); a HUD choice is never read from words.
    // Only an attack alone in his message (beside story 'other'): with a wait or another deed the plan stays as it is.
    if (orderedTurn && state && !commands.some((c) => c.type === 'move')) {
        const attacks = commands.filter((c) => c.type === 'use_skill' && typeof c.target === 'string' && !hudSeqs.includes(c.seq));
        const a = attacks.length === 1 && commands.every((c) => c === attacks[0] || c.type === 'other') ? attacks[0] : null;
        const word = a ? APPROACH.exec(flat(a.quote || ''))?.[0] : null;
        const verb = word && !/to engaged$/.test(word) ? word.replace(/^(?:i|then)\s+(?:(?:quickly|suddenly|now|swiftly|silently|quietly|immediately|abruptly)\s+)?/, '') : null;
        const stem = verb ? verb.slice(0, 4) : null;
        // MECH-03 (Mechanik-Naturtest, M1-E-31008 turn 10 "I charge the nearer lookout and cut it down", Warrior with Charge:
        // the plan was Charge alone and "Charge must end ENGAGED; … too far (MEDIUM)"): a word that names the very skill he
        // attacks with (Charge, Lunge) is that skill and his approach at once; its reach counts its own extra band. A word
        // naming another skill he knows stays that skill's name (no step read from it), as before
        const skill = skillOf(content, a?.skill || ctx.basic, state);
        const namesOwn = !!stem && !!skill && flat(skill.name).split(' ').some((w) => w.startsWith(stem));
        if (a && word && (namesOwn || !(stem && (ctx.skills || []).some((s) => flat(s.name).split(' ').some((w) => w.startsWith(stem)))))) {
            // outside a fight one here without a band stands at MEDIUM, as the fight he starts places him (sceneStep)
            const here = !state.encounter && (state.scene?.present || []).includes(a.target) && ['npc', 'creature'].includes(state.entities?.[a.target]?.kind);
            const band = state.encounter?.combatants?.[a.target]?.current?.band || (!state.encounter ? state.scene?.positions?.[a.target]?.band || (here ? 'MEDIUM' : null) : null);
            const reach = skill?.range?.extra_band ? 'SHORT' : skill?.range?.band;
            const order = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
            if (band && reach && order.indexOf(band) > order.indexOf(reach))
                commands = commands.flatMap((c) => c === a ? [{ seq: c.seq, type: 'move', dir: 'closer', target: c.target, sprint: null, quote: c.quote }, c] : [c]);
        }
    }
    // An explicit destination band chooses direction, not a teleport or extra movement budget.
    commands = commands.map(c => {
        if (c.type !== 'move' || typeof c.target !== 'string' || !inMessage(message, c.quote || '')) return c;
        const destination = /\b(?:to|into)\s+(?:the\s+)?(ENGAGED|SHORT|MEDIUM|LONG)\b/i.exec(c.quote || '');
        const current = state?.encounter?.combatants?.[c.target]?.current?.band || state?.scene?.positions?.[c.target]?.band;
        if (!destination || !current) return c;
        const bands = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
        const from = bands.indexOf(current), to = bands.indexOf(destination[1].toUpperCase());
        return from < 0 || to === from ? c : { ...c, dir: to > from ? 'away' : 'closer' };
    });
    // Hotfix c.6.6.18 (live 20.10.2026: "*i say* Thornash *and throw the scroll at them*" used the scorchburst scroll up
    // and the story burned the beetles): a held thing with an offensive effect profile, used, is an attack made with it
    commands = commands.map((c) => { const a=itemAttack(c,content,state); return a && hudSeqs.includes(c.seq) ? {...a,target:c.target || null} : a || c; });
    // Patch 7.2: in a fight a restorative he drinks is his main action, as a skill (one per Turn, Core #12/#24)
    if (ctx.fight) commands = commands.map((c) => itemRestore(c, content, state) || c);
    const actions = commands.filter(c => ['use_skill','move','sidestep','ability_world','flee'].includes(c.type));
    // T3 (P6): after his sneaking walk an attack whose skill he left open is read in the phase (single mapPlan below)
    const sneakWalk = commands.some(c => c.type === 'stealth' && c.walk);
    if (orderedTurn && actions.length && (ctx.fight || actions.some(c => c.type === 'use_skill' && (skillOf(content,c.skill,state)?.attack || (c.skill == null && sneakWalk))))) {
        const clarify = text => ({route:'panel',panel:clarifyPanel(text,[]),notes:[],refused:true});
        if (actions.length === 1 && actions[0].type === 'sidestep') return {route:'v3',intent:{kind:'sidestep'},notes:[]};
        const flight = actions.find(c => c.type==='flee');
        // A defense naming a later flight or describing a withdrawal is already disambiguated below.
        const singleFlight = flight && actions.length===2 && actions.some(c=>c.type==='use_skill' &&
            (coversFlight(c,flight,message,content,state) || LATER.test(flat(flight.quote))));
        if (actions.length > 1 && !singleFlight) {
            if (actions.length > 2 || actions.some(c=>c.type==='flee')) return clarify('One major and one minor per turn. Flee takes the whole turn.');
            // T3 (Mechanikrunde, Fachplan FP-06): before a fight, his sneaking with a step closer and an attack is how he goes
            // (the concealed approach below), not an additional action to ask about
            const sneak = !ctx.fight ? commands.filter(c=>c.type==='stealth' && c.needs==null) : [];
            if (actions.some(c=>c.needs!=null) || commands.some(c=>!actions.includes(c) && c.type!=='other' && !sneak.includes(c)))
                return clarify('Separate conditional or additional actions from the combat phase.');
            const phase=[];
            // User29 P04 (Fachplan §6 P04): before a fight too a sprint with an attack is not taken; his step is the one step
            // of the approach (N5 B), and he is told so
            const sprintNotes = !ctx.fight ? actions.filter(c=>c.type==='move' && c.sprint===true).map(c=>`sprint not taken (Sprint ist die ganze Handlung; Annäherung plus Angriff ist ein Schritt): "${String(c.quote ?? '').replace(/[<>`]/g, '').slice(0, 80)}"`) : [];
            for (const command of actions) {
                // .282 K9 (S2): with another action a sprint is his ordinary step (rule of the command list)
                if (command.type==='move') phase.push({kind:'move',dir:command.dir,target:command.target,...command.direction?{direction:command.direction}:{}});
                else if (command.type==='sidestep') phase.push({kind:'sidestep'});
                else {
                    // Only project a preceding step for aim. The phase owns the actual move.
                    const first=phase[0];
                    const step=first?.kind==='move' || (first?.kind==='skill' && skillOf(content,first.skill,state)?.effects?.some(e=>e.kind==='reposition'));
                    const single=mapPlan([command],ctx,content,message,state,{hudSeqs,priorStep:step ? first : null});
                    if (single.route==='panel' || ['no_target','ambiguous_target','unknown_skill'].includes(single.intent?.kind)) return single;
                    if (single.route!=='v3' || !['attack','skill','item','ability_world'].includes(single.intent?.kind))
                        return clarify('Choose a legal skill, item and target for the combined turn.');
                    phase.push(single.intent);
                }
            }
            // Nutzertest Phase 2 CLAR-01 (N2-W-42001 #27 "catch boar C on the flat of my blade and strike B": Guard and Heavy
            // Slash, both major, refused as "Choose at most one major and one minor." without naming either): the refusal
            // names his two actions and their slot, so he can choose
            if (combatSlot(phase[0],content,state)===combatSlot(phase[1],content,state)) {
                const slot = combatSlot(phase[0],content,state);
                const named = phase.map((a) => a.kind==='move' ? (a.dir==='away' ? 'a step back' : 'a step closer') : a.kind==='sidestep' ? 'a sidestep'
                    : skillOf(content,a.skill,state)?.name || (a.kind==='attack' ? 'an attack' : a.item ? 'the item' : 'a skill'));
                return clarify(`Choose at most one major and one minor: ${named[0]} and ${named[1]} are both ${slot === 'minor' ? 'minor' : 'major'} actions; one of them this turn (a ${slot === 'minor' ? 'major' : 'minor'} action can go with it).`);
            }
            const opening=phase[1], step=phase[0];
            if (!ctx.fight && opening.kind==='attack' && state?.scene?.awareness?.[opening.target]==='unaware' && step.kind==='move' && step.dir==='closer' &&
                (!step.target || step.target===opening.target)) {
                // The existing concealed approach can put the one opening strike in reach.
                return {route:'v3',intent:{...opening,move:'closer',move_target:step.target ?? null,...(sprintNotes.length?{plan_notes:sprintNotes}:{})},notes:sprintNotes};
            }
            const lead=phase.find(a=>a.kind==='attack') || phase.find(a=>combatSlot(a,content,state)==='major');
            return {route:'v3',intent:{...lead,phase,...(sprintNotes.length?{plan_notes:sprintNotes}:{})},notes:sprintNotes};
        }
    }
    const story = (commands || []).filter((c) => !MECH_TYPES.includes(c.type));
    const mech = (commands || []).filter((c) => MECH_TYPES.includes(c.type));
    const label = (id) => ctx.opponents.find((o) => o.id === id)?.label || (ctx.catalog.present || []).find((p) => p.id === id)?.handle || id;
    const skillName = (id) => skillOf(content, id, state)?.name || id;
    const quotes = (commands || []).map((c) => c.quote).filter(Boolean);

    // a question back to the player stands alone: nothing else of the message is booked (the whole plan waits). It is
    // his question with his options by name; never A's attack question, which would name a skill or an attack for him.
    // Patch 3 (review): the whole message waits, not only the step in question, because the answer is the message sent
    // again: a step booked now would happen twice. The clarify names no step of its own (no quote, no "needs"), so which
    // steps rest on it is not known; in a fight the rest is the one main action anyway. The panel names what waits.
    const ask = mech.find((c) => c.type === 'clarify');
    if (ask) {
        const known = (o) => ctx.opponents.some((x) => x.id === o) || (ctx.catalog.present || []).some((p) => p.id === o);
        const opts = ask.options.map((o) => (content.skills.has(o) ? skillName(o) : known(o) ? label(o) : String(o).replace(/[<>`]/g, '').slice(0, 60)));
        const waiting = commands.filter((c) => c !== ask && c.quote).map((c) => `"${String(c.quote).replace(/[<>`]/g, '').slice(0, 60)}"`);
        return { route: 'panel', panel: clarifyPanel(ask.question, opts, waiting), notes: [] };
    }

    const notes = [];
    const free = []; // outside a fight: his deeds without an engine command, story fiction as in A (kept in the record)
    const fight = ctx.fight;
    const mains = mech.filter((c) => ['use_skill', 'ability_world', 'flee', 'stealth'].includes(c.type));
    const moves = mech.filter((c) => c.type === 'move');
    const said = (c) => `"${String(c.quote ?? c.what ?? c.type).replace(/[<>`]/g, '').slice(0, 80)}"`;

    // outside a fight a flight or a deed no command fits is story fiction: the narrator tells it as A's V4 turn does
    // (PLAYER ACTIONS / NOTHING TO BOOK); the record keeps it, so a session shows where it happened
    const mechMain = mains.filter((c) => fight || c.type !== 'flee');
    // One travel action with a stealth approach, not a source-room hide followed by a dropped GO.
    // This internal flag is not a new model field. Keep all normal GO/gate/arrival checks.
    const sneaking = !fight && mechMain.length === 1 && mechMain[0].type === 'stealth' ? mechMain[0] : null;
    const travel = story.filter(c => c.type === 'go');
    const approach = sneaking && travel.length === 1 && (travel[0].needs === sneaking.seq
        || (sneaking.quote && sneaking.quote === travel[0].quote));
    if (approach) {
        const go = { ...travel[0], sneak: true };
        if (go.needs === sneaking.seq) delete go.needs;
        for (const c of story.filter(c => c !== travel[0])) notes.push(`not taken with sneaking travel: ${said(c)}`);
        for (const c of mech.filter(x => DEEDS.has(x.type))) free.push(`${c.type}: ${said(c)}`);
        return { route: 'v4', commands: [go], notes, free };
    }
    // Patch 8.4.3 / .190 (4B): a flight outside a fight stays story fiction; where he goes is the planner's go (its one
    // repair asked: ineffectiveMoves), never a way back the engine reads out of his words
    if (!fight) for (const c of mech.filter((x) => x.type === 'flee')) free.push(`${c.type}: ${said(c)}`);
    if (!fight && !mechMain.length) {
        // 4.3.0-c.6.6.6: a step toward (or back from) the creatures or people of the scene is the engine's to set, one per
        // message; one that brings him nearer to no one, or toward something that is no one here ({new: "the well"}),
        // stays story fiction
        const stepped = (c) => !!state && (c.target === null || typeof c.target === 'string') && sceneStep(state, { move: c.dir, moveTarget: c.target }).length > 0;
        const steps = moves.filter(stepped);
        // .190 (4B): a step that moves him relative to nobody stays story fiction (the planner's repair was asked whether
        // he goes somewhere: ineffectiveMoves); a step that does move him stays the tactical step, never a journey
        for (const c of moves.filter((x) => !stepped(x))) free.push(`move: ${said(c)}`);
        for (const c of steps.slice(1)) notes.push(`not taken this turn (one move per turn): ${said(c)}`);
        story.push(...steps.slice(0, 1));
        // Prototype C (4.3.0-c.6): his own deed no command fits is a step of the message, in its place among the others
        // (src/v4/commands.js other); live 04.10.2026 16:35: "cut the tusk ... use some cloth to stop my bleeding ... walk
        // into the den" lost the middle step, the narrator told it anyway and the extractor made it canon
        const others = mech.filter((x) => DEEDS.has(x.type));
        return { route: 'v4', commands: [...story, ...others].sort((a, b) => (a.seq ?? 0) - (b.seq ?? 0)), notes, free };
    }
    // Run 9: when he explicitly goes somewhere before attacking a foe not yet
    // present, keep the GO. No attack is granted; it requires a later decision.
    const firstMain = mechMain[0];
    const earlierGo = firstMain && story.find((c) => c.type === 'go' && (c.seq ?? 0) < (firstMain.seq ?? 0));
    const attackSkill = firstMain?.type === 'use_skill' && skillOf(content, firstMain.skill || ctx.basic, state)?.attack;
    const target = firstMain?.target;
    const targetPresent = (ctx.catalog.present || []).some((x) => [x.id, x.handle, x.name, x.label].includes(target))
        || ctx.opponents.some((x) => x.id === target || x.label === target)
        || (typeof target === 'string' && !!namedPeer(state, content, target, firstMain?.quote));
    const unknownTarget = isNew(target) || (typeof target === 'string' && !targetPresent)
        || (target === null && !ctx.opponents.length);
    if (!fight && earlierGo && attackSkill && unknownTarget) {
        notes.push(`attack not taken (target not present before GO; choose the attack again after arrival): ${said(firstMain)}`);
        return { route: 'v4', commands: story.filter((c) => (c.seq ?? 0) < (firstMain.seq ?? 0)), notes, free };
    }
    if (!fight) for (const c of mech.filter((x) => DEEDS.has(x.type))) free.push(`${c.type}: ${said(c)}`);

    const notTaken = (c, why) => notes.push(`${why}: ${said(c)}`);
    let wait = null;
    for (const c of story) {
        if (!fight) { notTaken(c, 'not taken (the prototype resolves one kind of action per message)'); continue; }
        if (c.type === 'activity' && c.kind === 'wait' && !wait) { wait = c; continue; }
        if (c.type === 'activity' && c.kind === 'search') { notTaken(c, 'searching is not possible during a fight (not resolved by the engine yet)'); continue; }
        if (c.type === 'go') { notTaken(c, 'travel is not possible during a fight; to get away, flee'); continue; }
        notTaken(c, 'not possible during a fight');
    }
    // Patch 8.4.1: words that spend Stat Points are no deed of the fight either; the player is pointed to #assign
    // .281 Etappe 7 (ENT-357): and #assign itself waits for the fight's end, which the note says
    if (fight) for (const c of mech.filter((x) => x.type === 'other')) notTaken(c, spendsStatPoints(`${c.what || ''} ${c.quote || ''}`, content) ? assignHint(state?.entities?.pc?.sheet?.free_points ?? 0, true) : 'not resolved by the engine');
    if (fight) for (const c of mech.filter((x) => x.type === 'attempt' || x.type === 'field')) notTaken(c, 'not possible during a fight');

    // the first main action is taken; a second one waits for its own turn (one main action per turn, Core #12/#24)
    // 4.3.0-c.6.6.54 (live 23.10.2026 21:44, turn 13: "I break off and retreat ..., Guard raised to cover my withdrawal":
    // Guard was taken, the flight was not): the flight he declares is his action; a defense told only as covering it
    // (in the words of the flight, or said after it) does not take its place. One he means to raise first stays his
    const flight = fight ? mechMain.find((c) => c.type === 'flee') : null;
    const ordered = flight && mechMain[0] !== flight && mechMain.every((c) => c === flight || coversFlight(c, flight, message, content, state)) ? [flight, ...mechMain.filter((c) => c !== flight)] : mechMain;
    const main = ordered[0] || null;
    for (const c of ordered.slice(1)) notTaken(c, 'not taken this turn (one main action per turn)');
    if (main?.type === 'stealth' && fight) { notTaken(main, 'hiding is not possible during a fight'); }
    const move = moves[0] || null;
    for (const c of moves.slice(1)) notTaken(c, 'not taken this turn (one move per turn)');
    // User29 P04 (Fachplan §6 P04): before a fight a sprint is his whole action; with an attack his step is the ordinary
    // one step of the approach (N5 B, ENT-421), never two bands and a strike
    if (!fight && move?.sprint === true && main) notTaken(move, 'sprint not taken (Sprint ist die ganze Handlung; Annäherung plus Angriff ist ein Schritt)');
    if (wait && (main || move)) { notTaken(wait, 'not taken this turn (one main action per turn)'); wait = null; }
    // a step the engine does not take with the main action: visible in a fight, story fiction outside one
    const leaveMove = (why) => { if (!move) return; if (fight) notTaken(move, why); else free.push(`move: ${said(move)}`); };

    const base = (intent) => ({ route: 'v3', intent: { ...intent,
        ...(main?.job ? { job: main.job, job_seq: main.seq, job_quote: main.quote } : {}),
        ...(notes.length ? { plan_notes: notes } : {}) }, notes, free });
    if (!main || (main.type === 'stealth' && fight)) {
        if (move && fight) return base({ kind: move.sprint === true ? 'sprint' : 'move', dir: move.dir, target: move.target || null,...move.direction?{direction:move.direction}:{} });
        if (wait && fight) return base({ kind: 'hold' });
        return base({ kind: 'narrative', flags: {} });
    }
    if (main.type === 'flee') { leaveMove('not taken this turn (fleeing is his whole turn)'); return base({ kind: 'flee', ...(hasPartner(state?.encounter) && /\b(?:together|all of us|as a group|we (?:run|flee|retreat|withdraw))\b/i.test(main.quote || message) ? {together:true}:{}) }); }
    if (main.type === 'stealth') { leaveMove('not taken (hiding is his whole action)'); return base({ kind: 'stealth' }); }

    // the skill: an unknown one is refused by the engine (never another in its place); null is the class's Basic
    // Attack unless the words point at a skill (then the player is asked)
    const others = quotes.filter((q) => q !== main.quote);
    let skill = main.skill;
    if (isNew(skill)) return base({ kind: 'unknown_skill', name: String(skill.new).slice(0, 60) });
    // Patch 7.2: a restorative drunk in a fight: no target, his one step of the Turn before it (src/combat.js itemAction)
    if (main.item && skillOf(content, skill, state)?.restore) return base({ kind: 'item', item: main.item, ...(move ? { move: move.dir, move_target: move.target || null } : {}) });
    if (typeof skill === 'string' && !ctx.known.includes(skill) && !main.item) return base({ kind: 'unknown_skill', skill, name: skillName(skill) });
    const basicNamed = typeof skill === 'string' && skill === ctx.basic && /\bbasic\s+attack\b/.test(flat(message));
    // Patch 9A: an attack that names no skill but the weapon he holds is that weapon's plain attack (Bow Shot)
    if (skill === null && ctx.weapon && state && weaponAttackNamed(state.entities.pc.sheet, content, rulesetOf(state), scopeOf(message, main.quote, others) || message)) skill = ctx.weapon;
    if (skill === null || (skill === ctx.basic && !basicNamed)) {
        const hint = skillHint(message, main, others, ctx, content, state);
        if (hint) {
            const opts = ctx.skills.filter((s) => skillOf(content, s.id, state)?.attack).map((s) => s.name);
            return { route: 'panel', panel: clarifyPanel(`Which skill does Alaric use for "${String(main.quote).replace(/[<>`]/g, '').slice(0, 80)}"? (${hint})`, opts), notes, free, hint };
        }
        skill = ctx.basic;
        if (!skill) return base({ kind: 'narrative', flags: { attack_without_class: true } });
    }
    // Patch 7.1: an attack item acts by its own snapshot (its reach); a skill by the content
    const def = (main.item && state ? itemEffectOf(content, tradeObject(state, content, main.item)) : null) || skillOf(content, skill, state);

    // Hotfix c.6.6.18: an offensive item is thrown from where he stands, at the one he names or where most foes within its
    // reach stand (src/v4/scene_handles.js burstAim); with no foe in reach it stays his, unused
    if (main.item) {
        leaveMove('not taken this turn (he throws it from where he stands)');
        const aim = typeof main.target === 'string' ? main.target : !isNew(main.target) && state ? burstAim(state, def.range?.band || 'SHORT') : null;
        return base(aim ? { kind: 'attack', skill, target: aim, target_how: typeof main.target === 'string' ? 'planner' : 'area', move: null, move_target: null, item: main.item } : { kind: 'no_target', skill, item: main.item });
    }

    if (main.type === 'ability_world') {
        leaveMove('not taken this turn (a step with a skill on a thing is not resolved by the engine yet)');
        const target_text = String(main.target_words || (isNew(main.target) ? main.target.new : [...(ctx.catalog.objects || []), ...(ctx.catalog.features || [])].find((o) => o.id === main.target)?.name) || 'something').slice(0, 80);
        return base({ kind: 'ability_world', skill, target_id: typeof main.target === 'string' ? main.target : null, target_text, goal: main.goal ? String(main.goal).slice(0, 120) : null });
    }

    // use_skill.targets explicitly authorizes a multi-actor area attack, not incidental same-band people.
    // use_skill: the target; {new} is no one here (the engine says so); null only where he named no one at all
    const dir = move ? move.dir : null;
    if (move && !def.attack && !(def.effects || []).some((e) => e.kind === 'reposition')) leaveMove(`not taken this turn (${def.name} moves no one; the engine resolves no step with it)`);
    const asAction = (target, how) => (def.attack
        ? { kind: 'attack', skill, target, target_how: how, ...(main.expected_band?{expected_band:main.expected_band}:{}), ...(move?.direction?{direction:move.direction}:{}), move: dir, move_target: move?.target || null, ...(main.targets?.length ? { field: main.targets, crowd: true } : {}) }
        : { kind: 'skill', skill, dir: dir || 'away', target });
    // Arch-Paket 4 (§13.6): an unlisted target goes with it (runtime.js: unlisted.js unlistedIntent restores it or answers)
    if (isNew(main.target)) return base({ kind: 'no_target', skill, ref: String(main.target.new).slice(0, 60), ...(main.unlisted ? { unlisted: main.unlisted } : {}) });
    if (main.targets?.some(id => !attackTargetHere(state, id))) return base({ kind: 'no_target', skill, ref: 'an explicitly attacked actor is no longer here' });
    if (main.target === null && main.targets?.length) return base(asAction(main.targets[0], 'planner'));
    if (typeof main.target === 'string') {
        // livetest 21.10.2026 ("*i Basic Attack D*", D dead, C the planner's target): the handle he names is the target
        const other = def.attack && !hudSeqs.includes(main.seq) ? namedPeer(state, content, main.target, main.quote) : null;
        const chosen = other?.id || main.target;
        if (def.attack && state && !attackTargetHere(state, chosen)) return base({ kind: 'no_target', skill,
            ref: other?.handle || sceneHandle(state, content, chosen, { c: true }), dead: state.entities[chosen]?.status === 'dead',
            ...(main.unlisted && !other ? { unlisted: { ...main.unlisted, id: chosen } } : {}) });
        if (other) return base(asAction(other.id, 'handle'));
        return base(asAction(main.target, 'planner'));
    }
    if (!def.attack) return base(asAction(null, 'none'));
    const hostiles = ctx.opponents.map((o) => o.id);
    if (area(def) && def.effects.some(e => e.shape === 'target_band')) {
        // In the compact form a retreat follows the attack.
        const step = priorStep || (dir === 'closer' ? move : null);
        const aim = state && uniqueAreaAim(state, def, { move: step?.dir, moveTarget: step?.target, direction: step?.direction });
        return base(aim ? asAction(aim, 'unique area band') : { kind: 'no_target', skill, ref: 'name a target in the band this area skill should strike' });
    }
    if (area(def)) {
        const nominal = ctx.opponents.find((o) => o.engaged) || ctx.opponents[0];
        if (nominal) return base(asAction(nominal.id, 'area'));
        // 4.3.0-c.6.6: before a fight the area is the visible field (live 07.10.2026: "I dash in and use Arcane Burst"
        // among visible bandits asked for a target): they enter the fight, the engine moves him and hits whoever is
        // ENGAGED then, or refuses the whole action at no cost
        // 4.3.0-c.6.6.6: and it catches everyone ENGAGED with him after his step, foe or not (live 18.10.2026: the den's
        // pups were no foes, "I walk in front of them and then I arcane burst" asked for a target); with nobody in
        // reach, the engine refuses it at no cost
        if (!fight && state) {
            const caught = areaCaught(state, { move: dir, moveTarget: move?.target ?? null }).filter(id => sideOf(state, id) === 'hostile');
            const field = [...new Set([...tacticalHere(state, { friendly: false }), ...caught])].filter(id => sideOf(state, id) === 'hostile');
            const band = (id) => (caught.includes(id) ? -1 : ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'].indexOf(state.scene.positions[id].band));
            const near = [...field].sort((a, b) => band(a) - band(b))[0];
            if (near) return base({ ...asAction(near, 'area'), field });
        }
    }
    const words = flat(main.quote);
    const ref = EXPLICIT_REF.exec(words);
    if (ref) return base({ kind: 'no_target', skill, ref: ref[0] });
    if (hostiles.length === 1) return base(asAction(hostiles[0], PRONOUN.test(words) ? 'pronoun' : 'sole target'));
    // before a fight the choice is among the actors that matter, not the clerk behind the desk (4.3.0-c.6.6)
    const tactical = !fight && state ? tacticalHere(state) : [];
    const candidates = hostiles.length ? hostiles : tactical.length ? tactical : (state?.scene?.present || []).filter((id) => id !== 'pc' && state.entities[id] && state.entities[id].status !== 'dead');
    if (candidates.length >= 2) return base({ kind: 'ambiguous_target', skill, candidates });
    if (candidates.length === 1 && !fight) return base({ kind: 'ambiguous_target', skill, candidates });
    return base({ kind: 'no_target', skill });
}

/**
 * Livetest 21.10.2026: the scene handle of another of the target's kind that his words name ("Basic Attack D" while the
 * planner chose Restless Skeleton C, D already dead): {id, handle, dead}, else null. The full handle, or its letter as a
 * word of its own at the end or before a joining word; never the target's own letter as well, never "I".
 */
function namedPeer(state, content, target, quote) {
    if (!state?.entities?.[target] || !quote) return null;
    const split = (h) => /^(.*\S)\s([A-Z])$/.exec(h);
    const mine = split(sceneHandle(state, content, target, { c: true }));
    if (!mine) return null;
    const q = String(quote).replace(/[*_]/g, ' ');
    const names = (h) => new RegExp(`(?:^|[^\\p{L}\\p{N}])${flat(h[0]).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=$|[^\\p{L}\\p{N}])`, 'u').test(flat(q))
        || (h[2] !== 'I' && new RegExp(`(?:^|[^A-Za-z'])${h[2]}(?=\\s*(?:$|[.,;:!?]|\\s(?:and|then|with|again|before|after|first|now)\\b))`).test(q.trim()));
    if (names(mine)) return null;
    // User30 .289 (B3): a letter names one of those in play (scene_handles.js inPlay), never one dead elsewhere long ago
    const peers = Object.values(state.entities).filter((e) => e.id !== target && (e.kind === 'creature' || e.kind === 'npc') && inPlay(state, e))
        .map((e) => [e, split(sceneHandle(state, content, e.id, { c: true }))]).filter(([, h]) => h && flat(h[1]) === flat(mine[1]) && names(h));
    if (peers.length !== 1) return null;
    const [e, h] = peers[0];
    return { id: e.id, handle: h[0], dead: e.status === 'dead' };
}

const THING_FILLER = new Set(['the', 'and', 'with', 'his', 'my', 'some', 'a', 'an', 'of', 'in', 'to', 'on']);
const thingWords = (t) => flat(t).split(/[^a-z0-9]+/).map((w) => w.replace(/(?<![su])s$/, '')).filter((w) => w.length > 2 && !THING_FILLER.has(w));
/** Does a name he uses name this thing: every word of it is a word of the thing's name ("flint and steel")? */
const namesThing = (said, name) => { const a = thingWords(said); const b = new Set(thingWords(name)); return a.length > 0 && a.every((w) => b.has(w)); };

/**
 * A skill command whose "skill" is a thing Alaric holds (OBJECTS held by him): the story command use of that thing,
 * in its place in the message. Null when no held thing (exactly one) is meant.
 */
function heldUse(c, ctx) {
    if (!['use_skill', 'ability_world'].includes(c?.type) || !isNew(c.skill)) return null;
    const held = (ctx.catalog?.objects || []).filter((o) => !o.holder);
    const byId = typeof c.target === 'string' ? held.find((o) => o.id === c.target) : null;
    const named = byId && namesThing(c.skill.new, byId.name) ? [byId] : held.filter((o) => namesThing(c.skill.new, o.name));
    if (named.length !== 1) return null;
    return { seq: c.seq, type: 'use', object: named[0].id, qty: null, quote: c.quote, ...(Number.isInteger(c.needs) ? { needs: c.needs } : {}) };
}

/**
 * Hotfix c.6.6.18: a use of a thing he holds whose effect profile is an attack (content gear item_effects, by the thing's
 * own profile or the words of its name): that attack, made with the thing, as a main action of the message. Null for
 * anything else (food, tools, gear, an ordinary consumable: the story command use as before).
 */
function itemAttack(c, content, state) {
    if (c?.type !== 'use' || typeof c.object !== 'string' || !state) return null;
    const o = tradeObject(state, content, c.object);
    if (!o || o.holder?.entity !== 'pc') return null;
    const fx = itemEffectOf(content, o);
    if (!fx?.attack) return null;
    return { seq: c.seq, type: 'use_skill', skill: fx.id, item: o.id, target: null, quote: c.quote };
}

/**
 * Patch 7.2: a use, in a fight, of a thing he holds that is a restorative (src/v4/items.js restoreOf): a main action made
 * with it. Null for anything else (outside a fight a restorative stays the story command use: src/v4/commands.js).
 */
function itemRestore(c, content, state) {
    if (c?.type !== 'use' || typeof c.object !== 'string' || !state) return null;
    const o = tradeObject(state, content, c.object);
    if (!o || o.holder?.entity !== 'pc') return null;
    const p = restoreOf(content, o);
    if (!p) return null;
    return { seq: c.seq, type: 'use_skill', skill: p.base, item: o.id, target: null, quote: c.quote };
}

/** The planner's view of the content: every skill id (for the validator's "is this a skill at all"), Patch 9B-1 the campaign's own too. */
export function withContentSkills(ctx, content, state = null) {
    const ids = [...content.skills.keys(), ...Object.keys(state?.skill_defs || {})];
    return { ...ctx, contentSkills: new Set(ids), bandSkills:new Set(ids.filter(id=>skillOf(content,id,state)?.effects?.some(e=>e.shape==='target_band'))), areaSkills: new Set(ids.filter(id => area(skillOf(content, id, state)))) };
}
