import { AIMS, crossingEvidence } from './features.js';
import {secureChoice} from './monster_patterns.js';
import { hasPartner } from '../combat_roles.js';
import {negotiationPlanText, surrenderWords} from './surrender.js';
import { protectionFamily } from './protection.js';
import {combatSlot,weaponChange} from '../combat.js';
import { reconcileHudPlan, normalizeHudBinding, hudCommands } from '../action_input.js';
import { deliveryHandover } from './delivery.js';
// Free text and mixed HUD input use the same plan. The host checks and maps
// the result to combat intents, story commands or a no-cost clarification.
// A HUD choice without additional mechanical instructions never enters here.
import { normText } from '../util.js';

import { spendsStatPoints, assignHint } from '../commands.js';
import { mentionedSkills } from '../intent.js';
import { activeHostiles } from '../combat.js';
import { interceptors, attackTargetHere, sceneHandle, inPlay, tacticalHere, areaCaught, sceneStep, burstAim, sideOf, uniqueAreaAim } from './scene_handles.js';
import { routePlaces } from './catalog.js';
import { itemEffectOf, rulesetOf, skillOf } from '../content.js';
import { skillRequirements, actionsOf, weaponAttackOf, weaponAttackNamed } from '../derived.js';
import { restoreOf } from './items.js';
import { placeName } from './domain.js';

import { extractJsonObject } from './json.js';
import { validate } from './schema.js';
import { interpreterSystem, vocabularyText, catalogText, interpreterSchema, PLAIN_FORMAT, optionalArgs } from './interpret.js';
import { bookOf, bookText } from '../trade_input.js';
import { travelFrame } from './travel_continuation.js';
import { anchorQuote } from './agency.js';
import { openGoals, goalText, inFight } from './growth.js';
import { composerFunctions } from '../skill_composer.js';
import { disciplineTags, skillAspects, DEFENSE } from '../skills.js';
import { CORE_STATS } from '../passives.js';
import { tradeObject, keyWords, sameName } from './trade.js';
import { unlistedOf, beingField, disputedTarget, TARGET_UNCLEAR } from './unlisted.js';
import { unresolvedSighting } from './rejection_visibility.js';
import { fieldOptions } from './field.js';

import { wildChoices } from './wild_search.js';

export const PLANNER_VERSION = 'plan-c2.5';

export const MECH_TYPES = ['secure','use_skill', 'ability_world', 'move', 'sidestep', 'flee', 'stealth', 'attempt', 'field', 'other', 'clarify'];

// --------------------------------------------------------------------------------------------- prompt
export const PLANNER_ROLE = 'You are the intent planner of the Avereth engine. You read one PLAYER MESSAGE and write down the engine actions Alaric himself takes in it. The engine resolves them: it decides every outcome, roll, number and cost, and whether something works at all. You never decide or describe an outcome.';

// The command vocabulary already specifies story arguments, parties, money,
// activities and learning. Keep the cross-command decisions here, once.
// Nothing is selected by matching words in the current player's message.
const MECH_RULES = [
    'Actions with skills, in fights and on things:',
    '1. Read only the current player’s decisions. Other actors’ deeds (including fights between third parties), threats, memories, questions and plans for later grant no action. Copy each action’s exact clause into quote, including the target and conditions. Never omit a negation or substitute someone he wants to protect.',
    '2. Use KNOWN SKILLS ids, allowing a unique paraphrase or misspelling. If unknown use {"new":"his skill name"}, never another skill. Using an item he holds is use, never a skill.',
    '3. An attack that names no skill and hints at none has skill null. Use the Basic Attack id only if explicitly named.',
    '4. Match target to a PRESENT or OPPONENTS id by exact handle (including letter or number), unique description, position or pronoun. Use ENGINE FACTS and RECENT. An unlisted target is {"new":"his description"}. If readings would play differently, return one clarify and nothing else.',
    '- use_skill {skill, target}: attacking or using a skill on a person, creature or himself. target null for self or no target named. Ordinary area skills spare allies and bystanders. Only for explicit multiple intended victims add targets:["id1","id2"]. target selects the band where required.',
    '- ability_world {skill, target, target_words, goal}: acting on a thing. target from OBJECTS, FEATURES or {"new":"the thing"}. target_words = exact words for what the skill acts on directly. goal in his words.',
    '- move {dir, target, sprint}: "closer" or "away" relative to a person or creature here. target id or null. sprint true for running at full speed as his whole turn (two bands), else null.',
    '- flee {}: getting away from a fight.',
    '- other {what}: his deed with no matching command, in his words.',
    '- clarify {about, question, options}: about "target", "skill" or "action", one short question and a list of ids or short texts.',
    'Examples elsewhere, with Cave Rat A (mon.x1), Cave Rat B (mon.x2), known Frost Dart (mage.frost_dart):',
    '"I step back and Frost Dart Rat B" → {"commands":[{"seq":1,"type":"move","dir":"away","target":null,"sprint":null,"quote":"I step back"},{"seq":2,"type":"use_skill","skill":"mage.frost_dart","target":"mon.x2","quote":"Frost Dart Rat B"}]}',
    '"I go for the rat" → {"commands":[{"seq":1,"type":"clarify","about":"target","question":"Which rat?","options":["mon.x1","mon.x2"]}]}',
    '"Back off or I will freeze you" → {"commands":[]}',
].join('\n');

const TRAVEL_RULES = [
    'Use go for his decision to move now, even with a guide, a short agreed leg, withdrawing to a place, or going upstairs to a room. Take the agreed endpoint from RECENT. Preserve a choice of route in quote, never add stops or substitute a route for the destination. A tactical step toward a foe here is move.',
    'A proposal, promise for later, request for directions, another person setting out, acceptance of help alone or refusal means no movement (travel_frame:"stay"). Viewing a map never moves him. Resolve returns via RECENT ROUTE, PLACES and EXITS. In dungeons use the room id beyond a named exit, {"new":"his words"} for unexplored ways. Clarify multiple fits.',
    'Use activity search for deliberate investigation, tracking prey or pursuing a specific local sign (keep the sign in what and quote). A rumour or ordinary looking is free. Distinguish travel to a site from a scene focus.',
    '- stealth {}: hiding here independently. For a quiet go, journey.continue or local move attach manner:{"kind":"stealth","scope":"action"} to that movement instead. For sneaking only upon arrival use scope "destination" on go or journey.continue. Include his manner in quote. A separate later hide remains separate. No manner on any other action, or during combat.',
    '- attempt {feature, aim, approach, crossing, stat, tool, possible}: aim "approach" to stop before a FEATURES obstacle or hazard at his stated limit, "examine" to inspect, "disable" to disarm or open. Only "pass" enters or crosses the danger itself: crossing must quote the exact words committing to that risk, otherwise null. approach is his separate method or limit, never authority to cross. tool a held OBJECTS id, stat AGI balance, STR force, VIT endurance, PER senses, INT mechanism, WIL resolve, or null. possible false only if plainly impossible, else null.',
    'Rest, sleep and wait are separate choices now. Overnight sleep lasts until morning. Asking for a bed or paying does not buy sleep or movement. An ordinary meal without an item is other and grants no rest.',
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

const STORY_RULES = [
    'FREE HELP: only official Guild listings are quests. NPC agreements, promises and paid work are ordinary world interactions. Never invent work, arrival, reward or private quest ids.',
    'A contract uses a QUESTS id, never a slip id. quest.turn_in is explicit settlement at the Guild, never leave-taking, a signature, or giving goods to the clerk. If he does both, quote each decision separately. Giving up an active job now (including returning its unfinished slip) is quest.abandon. Announcing cancellation later is no command. Handing over an inactive slip is give.',
    'Approaching the Guild counter from outside means go to its hall. Asking how to register is conversation. Actual registration and agreeing to a listed fee are distinct actions.',
    'A present handover of goods is give, even holding out exactly what RECENT shows was requested, or leaving delivery cargo for its agreed recipient on their receiving counter. Preserve recipient, stored quantity and object id, also for loans. Owner and assistant may differ. Never substitute another person or item. Carrying cargo, stating his purpose, retaining, showing, laying out for inspection or appraisal alone is no give.',
    'Use stored units. One shared food portion eaten now is one use with participants in quote. Never also give that unit. For craft, material and qty can name held resources actually spent, never borrowed tools. Equipping a replacement returns the old item automatically. A later bid request changes no ownership.',
    'Accepting help selling, asking for prices, requesting a discount or making a counteroffer is conversation. A present deal uses one trade per BOOK line. Quote just the sale clause apart from independent questions. Never substitute another party’s offer. Only include lines taken now. limit is a TOTAL condition, never a per-unit rate or a computed price.',
    'A dependent step carries needs equal to the earlier seq it requires. A job departure needs acceptance, a crossing needs payment, sleeping in the bed he takes needs its trade or pay, handing over goods at a destination needs the go. Independent steps, including unrelated study and sleep, omit needs.',
    'Learning requires practising now. For an explicitly taught E technique set learn_rank:"E". A bow lesson is shot. For a held manual use study with material id, learn null or the continuing LEARNING id. Examining or asking about instruction is free.',
    'Use development.accept or development.decline only on explicit choices. For CLASS CHOICE accept the named OPTION id, never the group. Decline postpones that choice. For paired Skill styles accept the named one, decline only if passing both.',
    'Examples elsewhere:',
    '"I take a bed for up to 6 gold and sleep till dawn" → {"commands":[{"seq":1,"type":"trade","line":null,"with":null,"what":"a bed","side":"buy","qty":null,"alt":[],"limit":6,"quote":"I take a bed for up to 6 gold"},{"seq":2,"type":"activity","kind":"sleep","until":"dawn","needs":1,"quote":"sleep till dawn"}]}',
    '"I show the pelts. What will you pay?" → {"commands":[]}',
    '"I walk over to the cracking branches" → {"commands":[{"seq":1,"type":"go","to":{"scene":"the cracking branches"},"quote":"I walk over to the cracking branches"}]}',
].join('\n');

// A contract given up only in words for later: "ill decline the quest myself", "I'll go cancel it at the Guild", "I'm
// going to hand the contract back". The deterministic second line behind the Guild rules (A's agency guard needs a time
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
const owed = (state, id, to) => deliveryHandover(state, id, to);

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

// No journey, commerce or learning in combat. Use the same command shapes
// for items, equipment and coordination as outside it.
const FIGHT_STORY_TYPES = new Set(['party','equip','use']);
const DEEDS = new Set(['other', 'attempt', 'field']);

const FIGHT_RULES = [
    'In a fight, every step is move. There is no go. Escape is flee. Target null if approaching several. With another action a dash is an ordinary step. Never add a second action just for the purpose of the first.',
    '- activity {kind, what, minutes, until}: "wait" to hold, "search" for attempted searching. The engine checks what is possible. No activity for dialogue or an enemy action.',
    'Use one command per decision in order (seq 1, 2, …). Return {"commands":[]} when he takes no action.',
].join('\n');

export const RELATION_RULE = 'go.relation: approach only when he sets a limit or goes to a standpoint (up to it, he stays outside); reach to go to a place or something shown; enter to go in through an entrance; exit to go out of a building, room or Dungeon part (to: the place he comes out into); search to search the area or follow a track here, also for a business (never also an activity search); continue to go on along his stored way, or with to.scene for sustained exploration deeper within the current wilderness. For a few steps use approach. A question about a place, a way or a business is no go and no search. Every message in which he himself changes where he is now has its go, however short: stepping in or back out (enter, exit, also through the door right here), walking, running or climbing over to something or someone shown (reach or approach), going along with someone he agrees to follow (guide). "I step out of X and cross to Y" is exit out of X, then a go to Y. What he does on getting there is a command of its own. after is only something he waits for, never a time limit ("before the bell", "by noon").';

// Arch-Paket 4 (Fachplan §13.6): a target without a catalog id – read in this call, from the end of the last reply (RECENT);
// the engine checks state and identity only (src/v4/unlisted.js)
export const UNLISTED_RULE = 'Unlisted targets: a person, creature, thing or place his command needs (to, from, object, who, teacher, target) without a CATALOG or OPPONENTS id is {"new": "<his words>"} (one known by name who is not PRESENT may keep the id he names), and that command gets unlisted: {"kind": "person"|"creature"|"object"|"place", "name": "<words of his message or RECENT>", "here": true|false}. here: true only when the end of RECENT shows it right where Alaric is now; else false.';

// The historical interpreter rule applies only to its offline fixtures.
const ELSEWHERE_RULE = 'Attacks, sneaking and # commands are handled elsewhere: no command.';
export const PLAN_ELSEWHERE_RULE = '# commands (#assign, #skills, #quests and the like) are handled elsewhere: no command for them. Attacks and sneaking are actions with skills (below), also outside a fight: an attack he makes now on a creature or person is use_skill, also right after he sneaks up; readying a weapon or spell, a threat or an attack for later is no command.';

/** Keep a stable prefix per mode. Field work requires an active contract here.
 * No word classifier or additional model call chooses the command families. */
export function plannerSystem(vocab, { fight = false, fieldWork = false } = {}) {
    if (fight) {
        const commands = vocab.commands.filter(c => FIGHT_STORY_TYPES.has(c.type));
        return [PLANNER_ROLE, MECH_RULES, FIGHT_RULES, vocabularyText({ commands }, { plan: true }), PLAIN_FORMAT].join('\n\n');
    }
    const story = {
        // Keep accepting old passive aliases in parsePlan, advertise just one form.
        commands: vocab.commands.filter(c => !['passive.accept','passive.decline'].includes(c.type)),
        rules: vocab.rules.map(r => r === ELSEWHERE_RULE ? PLAN_ELSEWHERE_RULE : r),
    };
    return [interpreterSystem(story, { examples: false, plan: true }), MECH_RULES, TRAVEL_RULES,
        RELATION_RULE, UNLISTED_RULE, STORY_RULES, ...(fieldWork ? [FIELD_COMMAND] : []), PLAIN_FORMAT].join('\n\n');
}

function skillText(skill,content,state) {
    const area = (skill.effects || []).some((e) => e.kind === 'area');
    const bits = [skill.attack ? 'attack' : 'not an attack'];
    if (skill.attack) bits.push(area ? (skill.effects.some(e => e.shape === 'target_band') ? 'area: name a target to choose ONE band within reach, or null only if exactly one visible reachable opposing band is unambiguous after declared movement; opponents in that band after movement, plus explicit NPC targets; other bands unaffected' : 'area: opponents ENGAGED with Alaric; explicit NPC targets remain attackable') : 'single target');
    if (skill.range?.band && skill.attack) bits.push(`reaches ${skill.range.band}`);
    if(protectionFamily(skill) && state?.encounter?.line)
        bits.push('target null for self or one explicitly named active helper or companion at ENGAGED or SHORT. Clarify unclear beneficiaries. This never targets foes');
    if (!skill.attack) bits.push(combatSlot({kind:'skill',skill:skill.id},content,state)+' action');
    if (!skill.attack) bits.push(...(skill.effects || []).map((e) => e.kind.replace(/_/g, ' ')));
    if (skill.cost?.amount) bits.push(`${skill.cost.amount} ${skill.cost.resource.toUpperCase()}`);
    if (skillRequirements(skill)) bits.push("Requires " + skillRequirements(skill));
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
    const skills = known.map((id) => skillOf(content, id, state)).map((sk) => ({ id: sk.id, name: sk.name, text: `${skillText(sk,content,state)}${from[sk.id] ? ` · evolved from ${from[sk.id]} (the old name means this Skill now)` : ''}` }));
    let opponents = [];
    const enc = state.encounter;
    if (enc) {
        opponents = activeHostiles(enc).filter(c=>!state.scene.concealed?.includes(c.id)).map((c) => ({ id: c.id, ...(enc.line?{dx:enc.line.x[c.id]-enc.line.x.pc}:{}), label: c.label || c.name, hp: hpWord(c.current.hp, c.fixed.max_hp), band: c.current.band, engaged: c.current.band === 'ENGAGED' }));
    } else if (fight) {
        const by = [...new Set((state.pending_combat || []).map((p) => p.by))].filter((id) => state.entities[id] && state.entities[id].status !== 'dead' && !state.scene.concealed?.includes(id));
        opponents = by.map((id) => {
            const e = state.entities[id];
            const band = state.scene.positions?.[id]?.band || 'MEDIUM';
            return { id, label: sceneHandle(state, content, id), hp: hpWord(e.profile?.hp ?? e.sheet?.hp, e.profile?.max_hp), band, engaged: band === 'ENGAGED' };
        });
    }
    const facts = [];
    for (const { item } of (state.last?.rejected || []).filter(unresolvedSighting).slice(-4)) {
        const sighting = [item.species || item.name || item.role, ...(item.desc || [])].filter(Boolean).join(' ').slice(0, 180);
        facts.push(`Identity unresolved for ${JSON.stringify(sighting)}. No separate target was added. If intended, clarify the target without substituting a present ID.`);
    }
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
    const learning = openGoals(state).map((g) => ({ id: g.id, text: goalText(g) }));
    const techniques = composerFunctions(content);
    // .300 AP-08: the field work of his active contracts here (the choices of #field and the stage), for the command field
    const fieldWork = !fight ? Object.values(state.quests).flatMap((q) => fieldOptions(state, q).map((a) => ({ act: a.act, target: a.id,
        what: a.act === 'stand' ? `the watch at ${placeName(state, a.o.site)} for ${a.minutes} minutes` : String(a.o.what || a.label.split(' · ').slice(1).join(' · ') || a.id).replace(/[\n\r]+/g, ' ').slice(0, 80), contract: String(q.title || q.id).slice(0, 80) }))) : [];
    // Fachplan Reise/Ort/Szene §7.1 (E3): how far he goes is the go's relation (RELATION_RULE); the catalog lines LOCAL REACH,
    // CURRENT HABITAT and the dungeon access hint are gone
    // Arch-Paket 4 (§13.6): the known people and creatures not here, whose id a command may keep with unlisted (parsePlan)
    const absentIds = new Set(Object.values(state.entities).filter((e) => e.id !== 'pc' && ['npc', 'creature'].includes(e.kind) && !state.scene.present.includes(e.id)).map((e) => e.id));
    // Handel Stufe 3 (Fachplan Handel 11 §7.4, GPT-HU-03): the one book of the open trade lines here, as HUD and narrator
    // read it (trade_input.js bookOf); the planner names a line of it, never a price
    const book = bookOf(state, content);
    catalog = { ...catalog, book: bookText(book) };
    return { ...(secureChoice(state)?{rope:true}:{}), bookRefs: book.map((r) => r.ref), absentIds, journeyTarget: state.scene.approaching, negotiationStage:state.encounter?.negotiation?.stage, negotiationText:fight ? negotiationPlanText(state,content) : '', presentIds:state.scene.present, fight, skills, known, basic, weapon, opponents, facts, route: route.slice(-12), catalog, cls: sheet.class || null, learning, techniques, disciplines: disciplineTags(content), aspects: skillAspects(content), fieldWork, expeditions:fight?[]:wildChoices(state,content) };
}

/** The user message: the interpreter's CATALOG, then skills, opponents, engine facts, RECENT and the message. */
export function plannerUser(ctx, text, { recent = '' } = {}) {
    const L = [catalogText(ctx.catalog)];
    if (ctx.journeyTarget && !ctx.fight) L.push(`His earlier journey stopped short of ${ctx.journeyTarget}. If he now chooses to travel on to that destination, book GO to that ID. A local stop, a different chosen destination or no movement does not resume the journey.`);
    if (ctx.negotiationText) L.push(ctx.negotiationText);
    if (ctx.expeditions?.length) L.push('LOCAL SEARCHES: for a dedicated hunt copy only the species label into activity kind search, what. Numbers, levels and leaders are never selectable. For a general survey of the surrounding country use search what "local landmarks". For ordinary looking, tracks, talk, travel, duration or unrelated searches keep his own focus.', ...ctx.expeditions.map(o=>o.label+' ('+o.hint+')'));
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

/** Build the shared request once. A repair appends evidence to these messages. */
export function plannerRequest(vocab, ctx, text, { recent = '' } = {}) {
    const system = plannerSystem(vocab, { fight: ctx.fight, fieldWork: !!ctx.fieldWork?.length });
    const user = plannerUser(ctx, text, { recent });
    const messages = [{ role: 'system', content: system }, { role: 'user', content: user }];
    if (ctx.fight || ['attack','phase','sprint'].includes(ctx.actionInput?.selection.kind))
        messages.push({role:'system',content:'Use equip in an active fight only for an explicitly chosen change to a carried weapon (object id, slot weapon). It spends the minor. Never add unequip. A normal combat turn allows one major and one minor in declared order. A one-band move or {"type":"sidestep","quote":"exact words"} is a minor. Movement skills use their listed action slot. Sidestep reduces ranged damage; it changes no band. Flee takes the whole turn, as a sprint (move with sprint true: two bands) does. A selected strike and an explicitly ordered complementary step are compatible.'});
    if (ctx.fight && ctx.rope) messages[0].content+='\nAn announced theft is pending. Only an explicit choice to secure the wagon rope uses {"type":"secure","quote":"exact words"} (major). The engine binds the object and threat.';
    if(ctx.fight || ctx.skills?.some(s=>s.text?.includes('ONE band')))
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
    secure:['quote'],
    flee: ['quote'],
    stealth: ['quote'],
    attempt: ['feature', 'aim', 'approach', 'crossing', 'stat', 'tool', 'possible', 'quote'],
    field: ['act', 'target', 'quote'],
    other: ['what', 'quote'],
    clarify: ['about', 'question', 'options'],
};
const NULLABLE = { use_skill: ['skill', 'target'], ability_world: ['skill', 'goal'], move: ['target'], attempt: ['approach', 'crossing', 'stat', 'tool', 'possible'] };

/**
 * Patch 9C-1: the learning arguments of an activity: only for train or study; learn a known Skill, a learning goal or a
 * technique; tags and aspects of the rules' lists. Error lines for the repair, nothing replaced.
 */
function learningErrors(c, ctx, at) {
    const e = [];
    const set = ['learn', 'teacher', 'tags', 'aspects', 'material'].filter((k) => c[k] !== null && c[k] !== undefined);
    // without learning fields or known techniques nothing is checked here: the engine takes such an activity as an ordinary one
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
    // Build .180 (P2-3, batch 12./13.11.2026 Mage T24, T46–T48): an answer that is nothing but an empty JSON array is the
    // empty command list {"commands":[]}: no action of his is booked, nothing is made of it. Only the whole answer (a
    // <think> block or a code fence around it aside) counts; a non-empty array, or an array beside prose, stays invalid.
    let { value, error } = bareEmptyArray(answer) ? { value: { commands: [] }, error: null } : extractJsonObject(answer);
    if (!value) return { commands: null, errors: [error === 'report is not a JSON object' ? PLAN_FORMAT_ERROR : error || 'no JSON object'] };
    if (!Array.isArray(value.commands)) return { commands: null, errors: [PLAN_FORMAT_ERROR] };
    // Validate the envelope before normalization or comparison with the HUD.
    const malformed = value.commands.findIndex(c => !c || typeof c !== 'object' || Array.isArray(c)
        || (c.quote != null && typeof c.quote !== 'string'));
    if (malformed >= 0) return { commands: null, errors: [`commands[${malformed}]: expected a command object with a literal quote if supplied`] };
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
    const manners = new Map();
    const unlisted = new Map();
    const story = new Map((vocab.commands || []).map((c) => [c.type, c]));
    // Dialogue, combat and pure HUD bindings need no story schema.
    const types = new Set(value.commands.map(c => c.type));
    const requested = { commands: vocab.commands.filter(c => types.has(c.type)) };
    let schema;
    // §7.1 (review of E3): the schema of a go whose to may be null, and the signs of MARKS a way may go to (catalog.js)
    let tolessSchema = null;
    const marks = new Set((ctx.catalog.marks || []).map((m) => m.id));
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
        // back after the checks below; malformed, it is no field and never a reason for a repair
        if (c.unlisted !== undefined) {
            const u = unlistedOf(c.unlisted);
            delete c.unlisted;
            if (u) unlisted.set(c, u);
        }
        // with it, a known person or creature who is not here (a companion waiting elsewhere) keeps the id he names
        const absentField = unlisted.has(c) ? beingField(type) : null;
        const absentId = absentField && typeof c[absentField] === 'string' && ctx.absentIds?.has(c[absentField]) ? c[absentField] : null;
        // private jobs are retired (.305): a job id is never a field of a command
        if (c.job !== undefined) {
            if (c.job != null) errors.push(`${at}: job names no PRIVATE JOB; NPC help is ordinary world interaction`);
            delete c.job;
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
        if (['development.accept','passive.accept'].includes(type)) {
            const styles = (ctx.catalog.skill_offers || []).filter(x=>x.claim);
            const selected = styles.find(x=>x.id===c.offer);
            if (selected) {
                const quote = ' '+normText(c.quote || '').replace(/[!?.,]+$/,'')+' ';
                const named = styles.filter(x=>x.claim===selected.claim &&
                    [x.name,x.id].some(name=>quote.includes(' '+normText(name)+' ')));
                if (named.length === 1 && inMessage(message,c.quote)) c.offer=named[0].id;
                else errors.push(at+': name exactly one offered Skill style');
            }
        }
        // Nutzertest D1 (ENT-428): a question how to register is no repair any more – guild.register only names the fee and
        // books nothing without his payment (commands.js); a destination is still never manufactured for him
        if (story.has(type)) {
            // Fachplan Reise/Ort/Szene §7.1 (E3): the optional arguments (go: relation, mark, after, guide, alone) are checked
            // apart (interpret.js optionalArgs) and put back after the schema: never a repair, never null on the command
            const optional = optionalArgs(c, story.get(type).args);
            // §7.1 (review of E3, L7): a go that names no destination of its own (relation search, continue or exit, or a mark
            // that is a sign of MARKS) is complete with to null or left out, never a repair; any other go needs its to, as
            // before
            const toless = type === 'go' && c.to == null && (TO_FREE.has(optional.relation) || marks.has(optional.mark));
            if (toless) c.to = null;
            // a story command: the command schema, missing nullable arguments as null
            for (const [k, spec] of Object.entries(story.get(type).args || {})) if (spec.nullable && !spec.optional && c[k] === undefined) c[k] = null;
            // Build .144 (S1): words never confirm a payment card (cmd-1.9 dropped the field); an older answer still
            // carrying it is read as the plain pay it also is
            if (type === 'pay') delete c.confirmation;
            if (c.seq === undefined) c.seq = i + 1;
            // "needs" is the planner's own field, checked here: an earlier step of this answer, or nothing
            const needs = c.needs ?? null;
            delete c.needs;
            const craftUnits = type === 'activity' && c.kind === 'craft' ? c.qty : undefined;
            if (craftUnits !== undefined) delete c.qty;
            if (absentId) c[absentField] = { new: absentId };
            const bad = validate({ commands: [c] }, toless ? (tolessSchema ??= interpreterSchema(requested, ctx.catalog, { toless: true })) : (schema ??= interpreterSchema(requested, ctx.catalog)));
            if (absentId) c[absentField] = absentId;
            Object.assign(c, optional);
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
            // Handel Stufe 3: a trade names a line of the BOOK (or none), its alternatives too, and with names a person here
            if (type === 'trade' && !bad.length) {
                const refs = new Set(ctx.bookRefs || []);
                if (c.line !== null && c.line !== undefined && !refs.has(c.line)) errors.push(`${at}: line "${String(c.line).slice(0, 60)}" is no BOOK line id; copy one exactly or null`);
                for (const x of c.alt || []) if (!refs.has(x)) errors.push(`${at}: alt "${String(x).slice(0, 60)}" is no BOOK line id`);
                if (c.with !== null && c.with !== undefined && !(ctx.presentIds || []).includes(c.with)) errors.push(`${at}: with "${String(c.with).slice(0, 60)}" is no PRESENT id; copy one exactly or null`);
            }
            if (type === 'activity' && !bad.length) errors.push(...learningErrors(c, ctx, at));
            continue;
        }
        if (!Object.hasOwn(FIELDS, type)) { errors.push(`${at}: "type" must be a story command or one of ${MECH_TYPES.join(', ')}`); continue; }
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
            if (!AIMS.includes(c.aim)) errors.push(`${at}: aim must be one of ${AIMS.join(', ')}`);
            else if (c.aim === 'pass' ? !crossingEvidence(c) || !flat(message).includes(flat(c.crossing)) : c.crossing !== null)
                errors.push(`${at}: only pass needs crossing, his exact words choosing to enter the danger. For a stop before it use aim approach and crossing null.`);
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
    for (const [c, manner] of manners) c.manner = manner;
    for (const [c, u] of unlisted) c.unlisted = u;
    // T3 (Mechanikrunde P6, original K14-R #58: the planner writes his sneaking up before a strike as a go to a spot of this
    // scene with the stealth manner): before a fight, on Ruleset 2, that go and then one attack with a skill he knows on one
    // here, and nothing else he does, is his concealed approach (mapPlan: his sneaking, his step closer, his attack; Ambush
    // rules unchanged), no question; a skill he leaves open is read as for any attack (named weapon, Basic Attack, or the
    // question which skill). With a wait or another deed in the message the question stays.
    const sneakUp = (() => {
        if (ctx.fight || manners.size !== 1) return false;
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
    if (errors.length) return { commands: null, errors: errors.slice(0, 8) };
    // Fachplan Reise/Ort/Szene §6.2 (E3): the prompt no longer asks for travel_frame (its stay is no go, its {choice, to,
    // with, after} a go with guide and after); a recorded answer that carries one is read as before until E4b
    const frame = ctx.fight ? null : travelFrame(value.travel_frame,message,ctx.presentIds || []);
    return { ...(frame ? {travel_frame:frame} : {}), ...(hud ? {hud_binding:value.hud_binding,hud_normalized:form.normalized} : {}), commands: [...value.commands].sort((a, b) => (a.seq ?? 0) - (b.seq ?? 0)), errors: [], hints: [] };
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
    const named = mentionedSkills(text, content, state).filter((n) => n !== 'basic attack' && (!STEP_WORD.test(n) || known(n)));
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

// A quote can be genuine and still belong to a different actor. A refused local
// identity blocks substitution even with just one candidate. When both exist,
// words distinctive of another visible peer are evidence for a question only.
// Neither test chooses an ID. The host validates explicit HUD choices separately.
function targetQuestion(state, cmd, peer) {
    const target = typeof cmd.target === 'string' ? cmd.target : null;
    const ids = cmd.targets?.length ? cmd.targets : target ? [target] : [];
    if (ids.some(id => disputedTarget(state, id)) || (!ids.length && state.last?.rejected?.some(unresolvedSighting))) return TARGET_UNCLEAR;
    const selected = state.entities?.[ids[0]];
    if (selected?.kind !== 'creature' || ids.length !== 1 || !cmd.quote) return null;
    const peers = state.scene.present.filter(id => state.entities[id]?.kind === 'creature'
        && sameName(state.entities[id].species, selected.species) && attackTargetHere(state, id));
    if (peers.length < 2) return null;
    const chosen = peer?.id || ids[0];
    if (!peers.includes(chosen)) return null;
    const actor = state.entities[chosen];
    const marks = e => keyWords(e.traits || e.descriptors?.[0]).filter(w => w.length >= 5);
    const own = new Set([...marks(actor), ...keyWords(actor.species)]);
    const said = keyWords(cmd.quote);
    const pointsElsewhere = id => marks(state.entities[id]).some(w => !own.has(w)
        && (said.includes(w) || said.includes(w + 'd') || said.includes(w + 'ed')));
    if (peers.some(id => id !== chosen && pointsElsewhere(id))) return 'The description matches another target. Which one do you mean? Select the target in the HUD.';
    return null;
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
    const references = new Map();
    if (state) for (const c of commands) {
        if (c.type !== 'use_skill' || hudSeqs.includes(c.seq)) continue;
        const skill = c.item ? null : skillOf(content, c.skill || ctx.basic, state);
        if (!c.item && !skill?.attack) continue;
        const ref = skill && attackReference(state, content, ctx, c, area(skill));
        if (ref?.peer) references.set(c, ref.peer);
        const question = ref?.question || targetQuestion(state, c, ref?.peer);
        if (question) return { route: 'panel', panel: clarifyPanel(question, []), notes: [] };
    }
    // Patch 7.2: in a fight a restorative he drinks is his main action, as a skill (one per Turn, Core #12/#24)
    if (ctx.fight) commands = commands.map((c) => itemRestore(c, content, state) || c);
    const switches=ctx.fight ? commands.filter(c=>c.type==='equip') : [];
    if (switches.length) {
        const swap=switches[0];
        const change=weaponChange(state,content,swap.object);
        if (change.illegal || swap.slot && swap.slot!=='weapon' || swap.needs!=null || switches.length!==1 ||
            commands.some(c=>c!==swap && !['other','use_skill','secure'].includes(c.type)))
            return {route:'panel',panel:clarifyPanel(change.illegal || 'Choose one weapon and at most one main action.',[]),notes:[],refused:true};
        if (!commands.some(c=>c.type==='use_skill' || c.type==='secure')) return {route:'v3',intent:{kind:'switch_weapon',object:swap.object},notes:[]};
        orderedTurn=true;
    }
    const grab=commands.find(c=>c.type==='secure');
    const rope=grab && ctx.fight && secureChoice(state);
    if (grab) {
        if (!rope || commands.some(c=>!['secure','move','other','sidestep','use_skill','equip'].includes(c.type)))
            return {route:'panel',panel:'Choose an active wagon rope and at most one minor action.',notes:[],refused:true};
        orderedTurn=true;
    }
    const actions = commands.filter(c => switches.includes(c) || ['secure','use_skill','move','sidestep','ability_world','flee'].includes(c.type));
    // T3 (P6): after his sneaking walk an attack whose skill he left open is read in the phase (single mapPlan below)
    const sneakWalk = commands.some(c => c.type === 'stealth' && c.walk);
    if (orderedTurn && actions.length && (ctx.fight || actions.some(c => c.type === 'use_skill' && (skillOf(content,c.skill,state)?.attack || (c.skill == null && sneakWalk))))) {
        const clarify = text => ({route:'panel',panel:clarifyPanel(text,[]),notes:[],refused:true});
        if (actions.length===1 && rope) return {route:'v3',intent:rope,notes:[]};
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
            const sprintNotes = !ctx.fight ? actions.filter(c=>c.type==='move' && c.sprint===true).map(c=>`sprint skipped (a sprint takes the entire action, an approach and attack allow one step): "${String(c.quote ?? '').replace(/[<>`]/g, '').slice(0, 80)}"`) : [];
            for (const command of actions) {
                // .282 K9 (S2): with another action a sprint is his ordinary step (rule of the command list)
                if (command.type==='move') phase.push({kind:'move',dir:command.dir,target:command.target,...command.direction?{direction:command.direction}:{}});
                else if (command.type==='equip') phase.push({kind:'switch_weapon',object:command.object});
                else if (command.type==='secure') phase.push(rope);
                else if (command.type==='sidestep') phase.push({kind:'sidestep'});
                else {
                    // Only project a preceding step for aim. The phase owns the actual move.
                    const first=phase[0];
                    const step=first?.kind==='move' || (first?.kind==='skill' && skillOf(content,first.skill,state)?.effects?.some(e=>e.kind==='reposition'));
                    const at=first?.kind==='switch_weapon'?weaponChange(state,content,first.object).state:state;
                    const projected=at===state?ctx:{...ctx,known:Object.keys(actionsOf(at.entities.pc.sheet,content,rulesetOf(at),at)),weapon:weaponAttackOf(at.entities.pc.sheet,content,rulesetOf(at))?.skill.id || null};
                    const single=mapPlan([command],projected,content,message,at,{hudSeqs,priorStep:step ? first : null});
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
        if (steps[0] && !story.some(c => c.seq < steps[0].seq && c.type !== 'talk') && interceptors(state,steps[0]).length) {
            const step = steps[0];
            return {route:'v3',intent:{kind:step.sprint ? 'sprint' : 'move',dir:step.dir,target:step.target ?? null},
                notes:[...notes,...story.map(c=>'Interrupted by initiative: '+said(c))],free};
        }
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
        || references.has(firstMain);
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
    if (!fight && move?.sprint === true && main) notTaken(move, 'sprint skipped (a sprint takes the entire action, an approach and attack allow one step)');
    if (wait && (main || move)) { notTaken(wait, 'not taken this turn (one main action per turn)'); wait = null; }
    // a step the engine does not take with the main action: visible in a fight, story fiction outside one
    const leaveMove = (why) => { if (!move) return; if (fight) notTaken(move, why); else free.push(`move: ${said(move)}`); };

    const base = (intent) => ({ route: 'v3', intent: { ...intent,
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
        const other = references.get(main);
        const chosen = other?.id || main.target;
        if (def.attack && state && !attackTargetHere(state, chosen)) return base({ kind: 'no_target', skill,
            ref: other?.handle || sceneHandle(state, content, chosen, { c: true }), dead: state.entities[chosen]?.status === 'dead',
            ...(main.unlisted && !other ? { unlisted: { ...main.unlisted, id: chosen } } : {}) });
        if (other) return base(asAction(other.id, 'handle'));
        return base(asAction(main.target, 'planner'));
    }
    if(protectionFamily(def) && !hudSeqs.includes(main.seq) &&
        (/\b(?:her|him|them|sie|ihn|ihr)\b/i.test(main.quote) || state?.scene?.present?.some(who=>{
            const name=state.entities[who]?.name;
            return who!=='pc' && name && normText(main.quote||'').includes(normText(name));
        })))return {route:'panel',panel:clarifyPanel('Who should receive '+def.name+'? Name yourself, an active helper or a companion.',[]),notes:[],refused:true};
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

// sceneHandle numbers otherwise identical actors after Z. Only letters
// can stand alone, so that a quantity never counts as a target choice.
const splitHandle = (h) => /^(.*\S)\s([A-Z]|[0-9]+)$/.exec(h);
function handleMatcher(quote) {
    const q = String(quote).replace(/[*_]/g, ' ');
    const normalized = flat(q);
    const full = (h) => new RegExp(`(?:^|[^\\p{L}\\p{N}])${flat(h[0]).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=$|[^\\p{L}\\p{N}])`, 'u').test(normalized);
    const short = (h) => /^[A-HJ-Z]$/.test(h[2]) && new RegExp(`(?:^|[^A-Za-z'])${h[2]}(?=\\s*(?:$|[.,;:!?]|\\s(?:and|then|with|again|before|after|first|now)\\b))`).test(q.trim());
    return { full, short };
}

// Read a single action's handles once, before a step, a helper or a roll.
// Different groups share suffixes. A complete label never supplies its
// letter to another group, even when the planner got the group wrong.
function attackReference(state, content, ctx, { target, quote }, multiple) {
    if (!quote) return null;
    const labels = new Map((ctx.catalog.present || []).map(p => [p.id, p.handle]));
    for (const o of ctx.opponents) labels.set(o.id, o.label);
    // The catalog omits dead actors. Their handles are still visible here.
    for (const id of state.scene.present) {
        if (id !== 'pc' && !labels.get(id)) labels.set(id, sceneHandle(state, content, id, { c: true }));
    }
    const handles = new Map([...labels].filter(([id]) => !state.scene.concealed?.includes(id))
        .map(([id, label]) => [id, splitHandle(label)]).filter(([, h]) => h));
    const { full, short } = handleMatcher(quote);
    const explicit = new Set([...handles.values()].filter(full));
    const letters = new Set([...explicit].map(h => h[2]));
    const named = h => explicit.has(h) || (!letters.has(h[2]) && short(h));
    const implicit = target == null && ctx.opponents.length === 1 ? ctx.opponents[0].id : null;
    const mine = handles.get(implicit || target);
    const sameGroup = h => mine && flat(h[1]) === flat(mine[1]);
    if (!multiple) {
        const mismatch = implicit ? !explicit.has(mine) : mine && ![...explicit].some(sameGroup);
        if (explicit.size && mismatch)
            return { question: 'Which target do you mean? Give its full name or select it in the HUD.' };
        const seen = new Map();
        for (const h of handles.values()) {
            if (!named(h)) continue;
            const base = flat(h[1]);
            if (seen.has(base) && seen.get(base) !== h[2])
                return { question: 'This attack names more than one target. Name just one or select it in the HUD.' };
            seen.set(base, h[2]);
        }
    }
    if (!mine || named(mine)) return null;
    const peers = [...handles].filter(([, h]) => sameGroup(h) && named(h));
    if (peers.length === 1) {
        const [[id, handle]] = peers;
        return { peer: { id, handle: handle[0] } };
    }
    // A departed peer keeps its letter. Naming it cannot silently hit a
    // different local actor. Do not reveal hidden or absent identities.
    if (!peers.length && !explicit.size && (flat(quote).includes(flat(mine[1])) || /\b[A-HJ-Z]\b/.test(quote))) {
        for (const e of Object.values(state.entities)) {
            if (labels.has(e.id) || !['creature','npc'].includes(e.kind) || !inPlay(state, e)) continue;
            const h = splitHandle(sceneHandle(state, content, e.id, { c: true }));
            if (h && sameGroup(h) && (full(h) || short(h)))
                return { question: 'That target is not visible here. Select a visible target in the HUD.' };
        }
    }
    return null;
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
