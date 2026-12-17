import { sharedFight } from './combat_roles.js';
import { partySummary } from './party.js';
import { newNamesLine } from './v4/new_names.js';
import { heldOf, openOf } from './party_rewards.js';
import {negotiationPrompt} from './v4/surrender.js';
import { eventCue } from './v4/pulse.js';
import { occasionLines } from './v4/hint_slot.js';
import { ordinaryChoice } from './v4/travel_continuation.js';
import { privateQuestsOf, questVisible, starterPool } from './content.js';
import { chronicleLine } from './v4/combat_truth.js';
// Context Builder: turns the campaign state into the smallest high-signal prompt block for this turn
// ("smallest possible set of high-signal tokens", Anthropic context engineering). Sections are prioritised and
// packed under a token budget; the most important section (RESOLVED) is placed last, closest to generation
// (Lost-in-the-Middle). NPC cards contain ONLY that NPC's own knowledge -> knowledge boundaries by construction.
import { deriveCharacter, weaponAttackOf } from './derived.js';
import { formatGold } from './economy.js';
import { rulesetOf, rulesTextFor, skillOf } from './content.js';
import { passivesOf, passiveText, statsText } from './passives.js';
import { passiveOffers } from './v4/passive_growth.js';
import { skillOffers } from './v4/skill_growth.js';
import { className, classText, classOffer } from './v4/class_growth.js';
import {
    currentGuildRank, knowledgeOf, memoriesOf, memoryText, entityLabel, anyLabel, propText, perspectiveLabel, currentFacts, statusOf, pcIdentityFor, truth, lookOf, companionsHere,
    isMeaningful, PC_FULL_NAME_FACT, PC_NAME_FACT, PC_LOOK_FACT, PC_SURNAME_FACT, npcContinuity, FUNCTIONAL,
    sharedHistory, historyText, salience, personalMoment, normPredicate, mentioned, PARTY_WORDS, knownLabel, selectPeople, witnessed, regardText,
    plansAt, planWhen, regardOf, ownConcern,
} from './knowledge.js';
import { rank, pack, Bm25 } from './retrieval.js';
import { threadCurrent } from './threads.js';
import { goalLines } from './v4/intents.js';
import { featuresAt, featureText } from './v4/features.js';
import { dungeonOf, trueDungeonOf, dungeonText, nearDungeons, exitsFrom, exitText, roomLabel, wayBetween } from './v4/dungeon.js';
import { sectionExits } from './v4/sections.js';
import { travelTargetLines } from './v4/movement.js';
import { arrivalFloor } from './v4/arrival.js';
import { endBridge } from './v4/turn_end.js';
import { contextLines as livingLines, thresholdSlot, encounterRoster, guardianAccessLines, floorAt as livingFloorAt } from './v4/living.js';
import { settlementOf, realmOf, hallOf, listedToday, lineage, placeName, approachingHere, boardKey, today } from './v4/domain.js';
import {localBrief,localPops} from './v4/local_context.js';
import { estimateTokens, formatClock, itemLabel, joinList, normText, tokenize } from './util.js';
import { deskStaff, objectiveText, proofText as guildProofText, defeatTally, tallyText, readyText, proofMemory, contractShortLine, contractSceneLines, CONTRACT_V2_RULES, questNotes, huntTermsText, promotionLine } from './v4/guild.js';
import { isV2 } from './v4/contract_terms.js';
import { envelopeBlock } from './v4/envelope.js';
import { sceneHandle } from './v4/scene_handles.js';
import { paidHere, ammoStacks, offerLocationWhy, leftText } from './v4/trade.js';
import { counterOffers } from './trade_input.js';
import { tradeOf } from './v4/counter.js';
import { settlementLife, gearTradeTurn, characterOccasion, characterLine, arrivalChain } from './v4/settlement.js';
import { profileOf, sourceText, gearText, gearMarketText } from './v4/items.js';
import { DEFAULT_FLEX_BUDGET, LEGACY_ORDER, REGISTER, PROVIDER, packPlan, situationProfile } from './context_sources.js';

const COMPACT_ROW_LIMIT = 170;
export const DEFAULT_BUDGET = 1400;
export const DEFAULT_RULES_BUDGET = 800;
export const DEFAULT_RECENT_TURNS = 4; // turns still visible in the chat history are not retrieved again
export { DEFAULT_FLEX_BUDGET };
const IDENTITY_FACTS = new Set([PC_NAME_FACT, PC_LOOK_FACT, PC_FULL_NAME_FACT, PC_SURNAME_FACT]);
const RECORD_PREDICATES = new Set(['occupation', 'appearance', 'voice', 'manner', 'interest', 'agenda']);
// NPC E2-A (R5): a person's own account (docs/NPC_E2A_INTEGRITY.md)
const SPEECH_PREDICATES = new Set(['says', 'said', 'remark', 'remarked', 'claims', 'claimed', 'reports', 'reported', 'mentions', 'mentioned', 'tells', 'told', 'rumor', 'rumour']);
const MAX_EPISODES = 3; // the player's own words from before the history window: the most relevant three

/** The V3 card's attitude words (V3 campaigns keep their card as it was). */
function legacyAttitude(v) {
    if (v === undefined || v === null) return 'no established attitude';
    if (v <= -60) return `hostile (${v})`;
    if (v <= -20) return `wary/unfriendly (${v})`;
    if (v < 20) return `neutral (${v >= 0 ? '+' : ''}${v})`;
    if (v < 60) return `friendly (+${v})`;
    return `trusting (+${v})`;
}

/**
 * .278 C-0 (Fachplan C §4.1, C1-B): the attitude value is the engine's stance for fights (scene_handles.js sideOf: on his
 * side from +20; policy.js opensViolence: may open violence from -20). Only such a stance is shown, plainly marked as
 * the engine's; below that, or none, nothing is shown (no "no established attitude"); never for one of his party (the
 * party decides their side). The value and its rules are unchanged.
 */
function engineStance(state, id) {
    const member = state.party?.members?.[id];
    if (member && member.mode !== 'left') return '';
    const rel = state.relations?.[`rel.${id}.attitude.pc`];
    const v = rel?.value;
    if (v === undefined || v === null || (v > -20 && v < 20)) return '';
    const why = rel.history?.at(-1)?.why;
    return `ENGINE STANCE: ${v <= -20 ? `hostile (${v}; may open violence)` : `on his side (+${v}; counted with him in a fight)`}${why ? ` (last change: ${why})` : ''}`;
}

// in a fight the narrator names every combatant by the player's target label ("Cellar Rat B": the player writes
// "Quick Slash on Cellar Rat B"); the combat block and the card add who that is ("Trapper A (the trapper)"), with a
// name the story has not said yet marked as such
const fightLabel = (state, id, labels = null) => labels?.[id] || state.encounter?.combatants?.[id]?.label || entityLabel(state, id);
function fightName(state, id) {
    const label = state.encounter?.combatants?.[id]?.label;
    const e = state.entities[id];
    // Patch 8.1 (§8): one of a group whose look is the group's own ("dog-sized beetles with glassy faceted sh") goes by
    // its kind alone, never by the shared, cut plural (the label tells them apart)
    const shared = !!e?.group && !e.name && Object.values(state.entities).some((x) => x.id !== id && x.group === e.group && normText(x.descriptors?.[0] || '') === normText(e.descriptors?.[0] || ''));
    const natural = shared ? (e.species ? `a ${e.species}` : label) : !e?.name && lookOf(e || {}) ? `the ${lookOf(e)}` : entityLabel(state, id); // "the rat", never the ref "rat_a"
    if (!label || normText(label) === normText(natural)) return label || natural;
    const known = state.entities[id]?.known_name;
    return `${label} (${natural}${known === '' ? '; the story has not said this name yet' : known ? `; the story has said only "${known}"` : ''})`;
}

function conditionLabel(hp, max) {
    const r = hp / max;
    if (hp <= 0) return 'dead';
    if (r >= 0.99) return 'unhurt';
    if (r >= 0.7) return 'lightly wounded';
    if (r >= 0.4) return 'wounded';
    if (r >= 0.15) return 'badly wounded';
    return 'near death';
}

function day(minute) {
    return formatClock(minute).split(' (')[0];
}

/**
 * .282 K11 (E8-01): his message names a thing he carries – its whole name, or the head word of its name (four letters
 * or more: "my primer" for the Primer of Mend, "the healing potion"). Read from his own things, no word list.
 */
function namesHeld(state, content, input) {
    const text = ` ${normText(input || '').replace(/[^a-z0-9' ]+/g, ' ')} `;
    if (!text.trim()) return false;
    return Object.keys(state.entities.pc?.sheet?.inventory || {}).some((k) => {
        const l = normText(itemLabel(state, content, k) || '').replace(/[^a-z0-9' ]+/g, ' ').replace(/^(?:the|a|an) /, '').trim();
        // the head noun: the last word before "of" ("Primer of Mend"), else the last word ("healing potion")
        const head = (l.includes(' of ') ? l.split(' of ')[0] : l).split(' ').at(-1) || '';
        return (l.length >= 3 && text.includes(` ${l} `)) || (head.length >= 4 && (text.includes(` ${head} `) || text.includes(` ${head}s `)));
    });
}
const ITEM_RE = /\b(?:give|gives|hand|hands|show|shows|take|takes|buy|buys|sell|sells|pay|pays|paid|coin|coins|money|purse|pouch|bag|pack|inventory|item|items|carry|carries|drop|drops|pick up|loot|trade|price|cost)\b/i;

/**
 * Alaric as the narrator needs him this turn (Context Projector, Runtime V3): who he is and how he looks, his
 * resources and the stats a Core #7 check may use, visible gear. Combat adds ATK/DEF/Initiative and Skills; trade,
 * loot or talk of items adds what he carries and his coin. The player sees everything in the HUD instead.
 * opts: {combat, items}
 */
export function pcLine(state, content, { combat = !!state.encounter, items = true, skills = combat } = {}) {
    const e = state.entities.pc;
    const s = e.sheet;
    const dv = deriveCharacter(s, content);
    // Patch 9A review: a campaign of the three-class rules says so after his class (the lorebook's class entries tell
    // the two rulesets apart by it); a legacy campaign's line is as it was
    const cls = `${s.class ? className(s, content) : 'no Class yet'}${rulesetOf(state) >= 2 ? ' (three-class rules)' : ''}`;
    const guild = currentGuildRank(state);
    const skillList = Object.entries(s.skills).map(([id, v]) => `${skillOf(content, id, state)?.name || id} P${v.prof}`);
    const weapon = weaponAttackOf(s, content, rulesetOf(state)); // Patch 9A: his weapon's own attack, no learned Skill
    if (weapon) skillList.push(`${weapon.skill.name} (attack of his ${weapon.weapon.name}, no learned Skill)`);
    // .281 Etappe 8 (F5a Teil B; Wirtschaftsreview B6, ENT-362, the ammunition reference): his arrows as he carries them,
    // the sheet's units and his stacks of arrow objects, each unit once (trade.js heldAmmo); until .280 only the sheet's
    // units, while a stack of them stood among the things he carries
    const arrowStacks = ammoStacks(state, content, 'pc').filter((x) => x.item === 'standard_arrow');
    const arrows = arrowStacks.length ? (s.inventory.standard_arrow || 0) + arrowStacks.reduce((n, x) => n + x.units, 0) : s.inventory.standard_arrow;
    // Patch 9C-2b: a Skill Stone or a manual says what it holds or teaches (learning from it is the engine's)
    const inv = Object.entries(s.inventory).filter(([k]) => k !== 'standard_arrow' && !arrowStacks.some((x) => x.id === k)).map(([k, q]) => { const src = sourceText(profileOf(content, state.objects?.[k])); return `${itemLabel(state, content, k)}${q > 1 ? ` ×${q}` : ''}${src ? ` (${src})` : ''}`; });
    const equip = Object.values(s.equipment).map((r) => (typeof r === 'string' ? content.items.get(r)?.name || r : r.name));
    const lines = [
        `${e.name} — Level ${s.level} ${cls}, Power Rank ${dv.rank}${guild ? `, Guild ${guild}` : ''} | HP ${s.hp}/${dv.maxHp} (${conditionLabel(s.hp, dv.maxHp)}) MP ${s.mp}/${dv.maxMp} STA ${s.sta}/${dv.maxSta}${s.free_points ? ` | Free Stat Points ${s.free_points}` : ''}${e.status === 'dead' ? ' | DEAD' : ''}`,
        `${statsText(s, content, ' ')}${combat ? ` | ATK ${dv.atk} MATK ${dv.matk} DEF ${dv.def} MDEF ${dv.mdef} | Init ${dv.init}` : ''} | Equipped: ${joinList(equip)}${arrows !== undefined ? ` | Arrows ${arrows}` : ''}`,
    ];
    if (skills) lines.push(`Skills: ${joinList(skillList)}`);
    // Patch 9B-2: his Passives, what they do (the numbers above already hold the lasting ones)
    if (passivesOf(s).length) lines.push(`Passives (the engine's; never narrate one he does not have): ${passivesOf(s).map(passiveText).join('; ')}`);
    const classChoice = classOffer(state);
    if (classChoice) lines.push(`Class options offered, NOT his (he alone chooses one): ${classChoice.options.map((o) => o.name).join(' or ')}`);
    if (s.evolution) lines.push(`Active class trait (engine booked; shared caps): ${classText(s.evolution)}`);
    // Patch 9C-2c: a development offered to him is no Passive of his
    const offered = passiveOffers(state);
    if (offered.length) lines.push(`Offered to him, NOT his (he decides; tell no change in him from it): ${offered.map((d) => passiveText(d.passive)).join('; ')}`);
    // 9C completion: nor is a Skill offered to him
    const skillsOffered = skillOffers(state);
    if (skillsOffered.length) lines.push(`Skills offered to him, NOT his (he decides; he cannot use them): ${skillsOffered.map((d) => `${d.skill.name}${d.replaces ? ` (would replace ${d.replaces_name})` : ''}`).join('; ')}`);
    if (items) lines.push(`Carried: ${joinList(inv)} | Coin ${formatGold(s.gold)}`);
    return lines.join('\n');
}

/**
 * The established cues of a person (Runtime V3 minimal NPC record, docs/REVIEW_V3.md 4.2): role, look, voice and
 * current agenda — only what play established (facts and the introduction's traits), never an invented biography.
 */
export function npcCues(state, content, id) {
    const e = state.entities[id];
    const fact = (p) => truth(state, id, p).map((f) => f.o).find((o) => normText(o) !== 'none') || null;
    const tpl = e.template && e.template !== 'commoner' ? (content.templates.get(e.template)?.label || e.template).toLowerCase() : null;
    return { role: fact('occupation') || tpl, look: [e.traits, fact('appearance')].filter(Boolean).join('; '), voice: fact('voice'), manner: fact('manner'), interest: fact('interest'), agenda: fact('agenda') };
}

/** Meaningful moments (importance >= 6) an NPC shared with Alaric, oldest first: the same threshold retrieval uses. */
export function sharedMoments(state, id) {
    return memoriesOf(state, id).filter((m) => isMeaningful(m) && ((m.who || []).includes('pc') || (m.witnesses || []).includes('pc')));
}

const newestFirst = (a, b) => (b.updated?.turn ?? 0) - (a.updated?.turn ?? 0) || (b.updated?.minute ?? 0) - (a.updated?.minute ?? 0) || String(b.id).localeCompare(String(a.id));

/**
 * NPC E2-B (R7/R8, D1/D4): the personal agreements of Alaric and this person – promise/debt threads whose parties hold
 * both. open: the open ones, newest first (at most two). settled: the latest settled one while no meaningful shared
 * memory is newer than its settlement (D4: it stays settled and leaves the card then, it never reopens). resolved: all
 * settled ones (an older memory of their promise is marked as settled since).
 */
const pastParty = (state,t) => (t.who || []).some(id=>id !== 'pc' && state.entities[id]?.status==='dead');
export function agreementsWith(state, id) {
    const mine = Object.values(state.threads || {}).filter((t) => ['promise', 'debt'].includes(t.kind) && (t.who || []).includes('pc') && (t.who || []).includes(id));
    if (!mine.length) return { open: [], settled: null, resolved: [] };
    const open = mine.filter((t) => t.status === 'open' && !pastParty(state,t)).sort(newestFirst).slice(0, 2);
    const resolved = mine.filter((t) => t.status === 'resolved').sort(newestFirst);
    const lastMoment = sharedMoments(state, id).at(-1);
    const settled = resolved[0] && !((lastMoment?.turn ?? -1) > (resolved[0].updated?.turn ?? -1)) ? resolved[0] : null;
    return { open, settled, resolved };
}

/** NPC E2-B (D4): a memory older than a settled agreement it is about (three shared words besides the names). */
function settledSince(state, id, m, resolved) {
    if (!resolved.length) return false;
    const names = new Set(tokenize(`${state.entities[id]?.name || ''} ${state.entities.pc?.name || 'Alaric'} pc`));
    const words = new Set(tokenize(m.text).filter((w) => !names.has(w)));
    return resolved.some((t) => (m.turn ?? -1) <= (t.updated?.turn ?? -1)
        && new Set(tokenize(t.text).filter((w) => words.has(w))).size >= 3);
}

/** NPC E2-B (R8): the agreement of the compact card's first row: the newest open one, else the settled one (D4). */
function agreementText(between) {
    if (between.open.length) return between.open[0].text;
    if (between.settled) return `settled — ${between.settled.text}${between.settled.resolution && normText(between.settled.resolution) !== normText(between.settled.text) ? ` (${between.settled.resolution})` : ''}`;
    return null;
}

/**
 * Monster A2 (.186, plan §3.2 Nr. 7): what a humanoid creature carries, as its profile fixed it (nothing for a profile
 * fixed before A2 or another kind). A focus or bow it only carries is no attack (D2).
 */
function creatureGearText(e) {
    const g = e?.profile?.gear;
    if (!g) return '';
    if (!g.weapon) return '; unarmed';
    return g.weapon.attack ? `; armed: ${String(g.weapon.name).toLowerCase()}` : `; carries ${String(g.weapon.item || g.weapon.name)} (no attack of its own)`;
}

/**
 * One NPC as the narrator sees it: its established cues, stance toward Alaric, last meaningful moment with him, what
 * it knows and believes (ONLY its own knowledge rows: knowledge boundaries by construction), agenda and secrets.
 * absent = named this turn but not in the scene: continuity only (no position, awareness or combat intent).
 */
function npcCard(state, content, id, focusWords, { absent = false, compact = false } = {}) {
    const e = state.entities[id];
    const lines = [];
    const cues = e.kind === 'creature' ? null : npcCues(state, content, id);
    const kind = e.kind === 'creature'
        ? `creature (${e.species || content.anchors.get(e.anchor)?.name || 'unknown'})${creatureGearText(e)}`
        : `person${cues.role ? `, ${cues.role}` : ''}`;
    const look = cues ? cues.look : e.traits;
    const pos = absent ? null : state.scene.positions[id];
    const c = !absent && state.encounter && state.encounter.combatants[id];
    const hp = c ? `${conditionLabel(c.current.hp, c.fixed.max_hp)} (HP ${c.current.hp}/${c.fixed.max_hp})` : statusOf(state, id) === 'dead' ? 'dead' : '';
    const band = c ? c.current.band : pos?.band;
    const cover = c ? c.current.cover : pos?.cover;
    const v4 = state.meta?.runtime === 'v4';
    const display = c ? fightName(state, id) : v4 ? `${sceneHandle(state, content, id)} [${id}]` : entityLabel(state, id);
    // NPC E3 (R10/B1): V4 detail cards keep anchors before the look; compact heads select whole fields below.
    // The V3 card keeps its order (look, voice).
    const fields = v4 && cues ? ['voice', 'manner', 'interest'].filter((k) => cues[k]).map((k) => ({ key: k, value: cues[k] })) : [];
    // User29 P17: a namesake's card says whom they are not ("not Tam the woodcutter")
    const namesakeOf = (Array.isArray(e.namesake_of) ? e.namesake_of : []).filter((x) => state.entities[x]);
    const notThem = namesakeOf.map((x) => { const o = state.entities[x]; const work = truth(state, x, 'occupation')[0]?.o || lookOf(o); return `${o.name || entityLabel(state, x)}${work ? ` the ${work}` : ''}`; });
    const identity = `• ${display} — ${kind}${notThem.length ? ` (another person of the name: not ${notThem.join(', not ')})` : ''}`;
    const tail = `${look ? `; ${look}` : ''}${!v4 && cues?.voice ? `; voice: ${cues.voice}` : ''}${hp ? `; ${hp}` : ''}${band ? `; ${band}${cover && cover !== 'none' ? `, ${cover} cover` : ''}` : ''}`;
    lines.push(compact ? compactNpcHead(identity, fields, tail, focusWords, absent)
        : `${identity}${fields.map(({ key, value }) => `; ${key}: ${value}`).join('')}${tail}${absent ? '; NOT PRESENT' : ''}`);
    if (statusOf(state, id) === 'dead') return lines[0];
    const aware = absent ? null : state.scene.awareness[id];
    // .277 (User21 R2-03): hidden from the others, never from his own party here
    const unseen = !absent && state.scene.concealed.includes('pc') && !companionsHere(state).includes(id);
    const concealment = unseen ? (v4 && c && aware === 'aware' ? '; recorded concealment does not cancel this observer\'s combat awareness' : '; Alaric is currently UNSEEN') : '';
    if (e.kind === 'creature') {
        lines.push(`  awareness of Alaric: ${aware || 'not established'}${concealment}`);
    } else {
        const rel = state.relations[`rel.${id}.attitude.pc`];
        const last = rel?.history?.at(-1);
        const ties = !v4 ? [] : currentFacts(state, (f) => f.s === id && f.visibility !== 'secret'
            && /\b(?:relationship|related|family|kin|parent|child|daughter|son|sibling|spouse|partner|friend|ally|serves|works_for|employer|member_of|affiliation)\b/i.test(String(f.p || '').replace(/_/g, ' '))).slice(-3);
        const ident = pcIdentityFor(state, id);
        // .277 (User21 R2-02): someone who knows only his surname knows him as that, and not as "Alaric"
        const idText = ident.partial === 'surname' ? `knows him only as "${ident.label}", NOT his given name`
            : ident.level === 'name' ? (ident.label === state.entities.pc.name ? 'knows him by name' : 'knows him by name (' + ident.label + ')') : ident.level === 'seen' ? 'has seen him, does NOT know his name' : 'has never seen him';
        // .278 C-0: what this person knows of his name comes first, so no cap of the line cuts it; the engine's stance follows
        const stance = v4 ? engineStance(state, id) : '';
        lines.push(`  toward Alaric: ${v4 ? '' : `${legacyAttitude(rel?.value)}${last?.why ? ` (last change: ${last.why})` : ''}; `}${idText}${aware ? `; awareness: ${aware}` : ''}${concealment}${stance ? `; ${stance}` : ''}`);
        if (ties.length) lines.push(`  established ties: ${ties.map((f) => propText(state, f, content, (id) => perspectiveLabel(state, content, id))).join('; ')}`);
        // NPC E2-B (R8, D4): what Alaric and this person agreed between them, open or settled
        const between = v4 ? agreementsWith(state, id) : { open: [], settled: null, resolved: [] };
        if (between.open.length) lines.push(`  open between you: ${between.open.map((t) => t.text).join('; ')}`);
        if (between.settled) lines.push(`  settled between you: ${agreementText({ open: [], settled: between.settled }).replace(/^settled — /, '')}`);
        // .281 Etappe 11 (C-1, Fachplan C §4.3, §4.5 field 3; ENT-88, ENT-145): how this person regards Alaric – their own
        // notes alone, at most two as they stand and an overcome one as earlier; no number, no sum
        const regard = v4 ? regardText(state, id) : '';
        if (regard) lines.push(`  regard: ${regard}`);
        // the mark stands in the date, where no cap of the line can cut it
        const since = (m) => (settledSince(state, id, m, between.resolved) ? '; settled since' : '');
        const moments = sharedMoments(state, id);
        // .278 C-0 (Fachplan C §4.2, C4-B, C10-B): what they lived through together, from this person's side, in place of the
        // last fight report; the latest personal moment of the two of them; a fight report only when asked for (focus words)
        const history = v4 ? sharedHistory(state, id) : null;
        const shared = history ? historyText(state, id, history, { form: 'card' }) : '';
        if (shared) lines.push(`  shared with Alaric: ${shared}`);
        const ownMoment = history?.lastPersonal || null;
        const lastMoment = v4 ? ownMoment || (shared ? null : moments.filter((m) => m.kind !== 'combat').at(-1) || null) : moments.at(-1);
        if (lastMoment) lines.push(`  ${v4 && lastMoment === ownMoment ? 'last personal' : 'last meaningful'}: [${day(lastMoment.minute)}${since(lastMoment)}] ${memoryText(state, lastMoment, id)}`);
        const subjects = absent ? ['pc'] : ['pc', ...state.scene.present, state.scene.location];
        const personal = knowledgeOf(state, id);
        // A later observation by this person supersedes a false earlier guess about the same single-valued property.
        // Keep both records as history; a fact this person never learned cannot correct a belief on their card.
        const witnessed = v4 ? personal.filter(r => r.is_fact && !r.outdated && r.visibility !== 'secret'
            && r.stance === 'knows' && r.source === 'witnessed' && FUNCTIONAL.has(r.p)) : [];
        // .278 C-0 (C10-B): the death of a creature of a fight is the fight's, not a person's knowledge worth a card line,
        // unless this turn's words are about it
        const asked = (r) => !absent && tokenize(propText(state, r, content)).some((w) => focusWords.has(w));
        const creatureFate = (r) => v4 && state.entities[r.s]?.kind === 'creature' && normPredicate(r.p) === 'status';
        const rows = personal.filter((r) => !IDENTITY_FACTS.has(r.about) && r.visibility !== 'secret' && (!creatureFate(r) || asked(r))
            && (subjects.includes(r.s) || subjects.includes(r.o) || asked(r)));
        const facts = rows.filter((r) => r.stance === 'knows').slice(absent ? -3 : -5);
        const known = facts.map((r) => `${propText(state, r, content)}${r.outdated ? ' (OUTDATED: the world changed since)' : ''} [${r.source}]`);
        // User33: an old turn-in already in shared history can crowd the active acceptance out of the desk card.
        // Reorder only a clipped row, never infer a witness from the Guild ledger.
        if (compact && !absent && history?.contracts.some(c => c.sawTurnIn) && `  knows: ${known.join('; ')}`.length > COMPACT_ROW_LIMIT
            && hallOf(state, state.scene.at) && deskStaff(state).includes(id)) {
            const active = facts.findLastIndex(r => r.is_fact && !r.outdated && r.source === 'witnessed' && r.p === 'accepted_contract'
                && Object.values(state.quests).some(q => q.kind === 'guild_contract' && q.status === 'active' && r.about === 'f.pc.accepted.' + q.id));
            if (active > 0 && `  knows: ${known.slice(0, active + 1).join('; ')}`.length >= COMPACT_ROW_LIMIT)
                known.unshift(...known.splice(active, 1));
        }
        const believed = rows.filter(r => r.stance !== 'knows' && !(r.true === false &&
            witnessed.some(f => f.s === r.s && f.p === r.p && f.turn > r.turn))).slice(-3).map((r) => `${propText(state, r, content)} [${r.stance}${r.true === false ? ' — actually FALSE' : ''}]`);
        if (known.length) lines.push(`  knows: ${known.join('; ')}`);
        if (believed.length) lines.push(`  believes/suspects: ${believed.join('; ')}`);
        // other meaningful moments that matter to this turn's words (never routine ones: "Kest nodded" is not canon)
        // .278 C-0: a fight report of theirs comes back only for a word of the fight, never for a name alone (the person's, his)
        const names = new Set(tokenize(`${e.name || ''} ${e.known_name || ''} ${state.entities.pc?.name || ''}`));
        const also = memoriesOf(state, id).filter((m) => isMeaningful(m) && m !== lastMoment && (!v4 || m.kind !== 'combat' || !shared || tokenize(m.text).some((w) => focusWords.has(w) && w.length > 3 && !names.has(w))) && tokenize(m.text).some((w) => focusWords.has(w))).slice(-2);
        if (also.length && !absent) lines.push(`  also remembers: ${also.map((m) => `[${day(m.minute)}${since(m)}] ${memoryText(state, m, id)}`).join(' | ')}`);
        if (cues.agenda) lines.push(`  agenda: ${cues.agenda}`);
        const secrets = knowledgeOf(state, id).filter((r) => r.is_fact && !r.outdated && r.visibility === 'secret' && r.s !== 'pc');
        if (secrets.length) lines.push(`  keeps secret: ${secrets.map((r) => `${propText(state, r, content)} [${r.source}]`).join('; ')} (reveals it only for its own reasons)`);
    }
    const intent = !absent && (state.encounter?.intents?.[id] || state.pending_intents?.[id]);
    if (intent) lines.push(`  declared intent for its next turn: ${intent}`);
    return lines.join('\n');
}

/**
 * .278 C-0: the companion block (see buildContext): its text and what of each person it carries (diagnosis).
 * .281 Etappe 8 (F5a Teil B): awayIds, the companions elsewhere the shared person selection names (knowledge.js
 * selectPeople, "Kontextplan v2"); without it, the block's own rule as until .280.
 */
function companionLines(state, content, memberIds, focusNpcIds, scan, awayIds = null) {
    const fields = {};
    const lines = memberIds.map((id) => {
        const e = state.entities[id], m = state.party.members[id];
        const name = e.known_name ?? e.name;
        const head = `${sceneHandle(state, content, id)} [${id}]${!focusNpcIds.includes(id) ? (name ? ` (known name: ${name})` : ' (not introduced)') : ''}`;
        const parts = [head, e.sheet.class, e.sheet.equipment?.weapon?.name || 'unarmed', m.mode, m.combat ? 'combat ready' : 'traveller'];
        if (!state.encounter) parts.push(`${state.scene.positions[id]?.band || 'distance unknown'}, ${state.scene.awareness[id] || 'awareness unknown'}`);
        fields[id] = ['mechanics'];
        // .279 (User22 M50, K1.3): what of his name this companion knows, so that a companion who learned it is never
        // shown as not knowing it (and one who never heard it is not given it by the party); the card says it for one with
        // a card of their own
        if (!focusNpcIds.includes(id)) {
            const ident = pcIdentityFor(state, id);
            parts.push(ident.level === 'name' ? `knows him as "${ident.label}"` : 'does NOT know his name');
            fields[id].push('identity');
        }
        // the person's own: an anchor, a turning point, the short history; one with a card of their own carries it there
        // .281 Etappe 11 (C-1/C-3, Fachplan C §4.9, §4.8): in the plan's order anchor, their own note (one: the newest as it
        // stands), their own concern, turning point, short history; ≤ 80 characters together, the first ones kept
        if (!state.encounter && !focusNpcIds.includes(id)) {
            const anchor = ['voice', 'manner', 'interest'].map((p) => truth(state, id, p)[0]?.o).find(Boolean);
            const note = regardOf(state, id).now[0];
            const concern = ownConcern(state, id);
            const h = sharedHistory(state, id);
            const turning = h.turningPoints.at(-1);
            const history = historyText(state, id, h, { form: 'short' });
            const pieces = [['anchor', anchor ? `${anchor}` : ''], ['regard', note ? `${note.facet}: ${memoryText(state, { text: note.note, seen: note.memory.seen }, id)}` : ''],
                ['concern', concern ? `own concern: ${concern.o}` : ''], ['turning_point', turning ? memoryText(state, turning, id) : ''], ['history', history]].filter(([, t]) => t);
            const own = pieces.map(([, t]) => t).join('; ');
            // the diagnosis names what the cap left in the line (a piece that begins after it is not delivered)
            let from = 0;
            const kept = pieces.filter(([, t]) => { const shown = from < 79; from += t.length + 2; return shown; }).map(([k]) => k);
            if (own) { parts.push(own.length > 80 ? `${own.slice(0, 79)}…` : own); fields[id].push(...kept); }
        }
        return parts.join(' · ');
    });
    const words = normText(scan);
    const away = Object.values(state.party?.members || {}).filter((m) => awayIds ? awayIds.includes(m.who) : m.mode !== 'left' && !state.scene.present.includes(m.who) && state.entities[m.who]
        // .279 (K5.3): his own word for them is enough ("where did Dole go" for Dole Merrow)
        && statusOf(state, m.who) !== 'dead' && (PARTY_WORDS.test(scan) || [state.entities[m.who].known_name ?? state.entities[m.who].name ?? ''].flatMap((n) => [n, n.split(' ')[0]]).some((n) => mentioned(n, words))))
        .map((m) => {
            const where = m.lastSeen?.at || m.at;
            fields[m.who] = ['away'];
            return `AWAY — ${playerSafeName(state, m.who)} [${m.who}] · ${m.mode === 'wait' ? 'waits' : 'away'}${where && state.places?.[where] ? ` at ${placeName(state, where)}` : ''}${m.lastSeen?.minute != null ? ` (last seen ${day(m.lastSeen.minute)})` : ''} · NOT PRESENT: no part in this scene and no knowledge of it`;
        });
    if (!lines.length && !away.length) return null;
    return { text: `${lines.length ? `COMPANIONS HERE (his party; their own records):\n${lines.join('\n')}` : 'COMPANIONS (his party):'}${away.length ? `\n${away.join('\n')}` : ''}`, fields };
}
/** .278 C-0: the social rows of a compact card (diagnosis). */
const socialRows = (text) => [['ENGINE STANCE', 'stance'], ['regard:', 'regard'], ['shared with Alaric:', 'history'], ['last personal:', 'last_personal'], ['last meaningful:', 'last_meaningful'], ['between you:', 'agreement'], ['knows:', 'knows'], ['also remembers:', 'also_remembers'], ['own concern:', 'concern']]
    .filter(([k]) => String(text).includes(k)).map(([, v]) => v);
const playerSafeName = (state, id) => state.entities[id]?.known_name ?? state.entities[id]?.name ?? entityLabel(state, id);

/**
 * .281 Etappe 8 (F5a Teil B): the row of a NAMED card in v2 with what the person's KNOWN PEOPLE line would have added
 * (they have this card and no line besides): where Alaric last witnessed them, their status, bindings, plans, residence.
 */
function witnessedRow(state, id, index) {
    const w = witnessed(state, id, index);
    const row = [w.last ? w.place : '', w.facts].filter(Boolean).join('; ');
    return row ? `\n  ${row}` : '';
}

/** Known people named in the player's message or the last reply who are not in the scene (continuity, at most 3). */
function namedAbsent(state, scan) {
    return Object.values(state.entities)
        .filter((e) => e.kind === 'npc' && e.name && !state.scene.present.includes(e.id) && mentioned(e.name, scan))
        .slice(0, 3).map((e) => e.id);
}

export function combatBlock(state, content = null, { hudSpeech = false } = {}) {
    const enc = state.encounter;
    if (!enc) return '';
    const known=id=>id==='pc' || !state.scene.concealed?.includes(id);
    const order = enc.order.filter(known).map((id) => fightLabel(state, id)).join(' > ');
    const lines = [enc.round === 0 ? `COMBAT STARTING — Turn order fixed: ${order}; Round 1 resolves with the next player message` : `COMBAT ACTIVE — Round ${enc.round}; current actor: ${known(enc.current)?fightLabel(state, enc.current):'unseen'}; Turn order: ${order}`];
    for (const c of Object.values(enc.combatants).filter(c=>known(c.id))) {
        if (c.id === 'pc') continue;
        const st = c.current.defeated ? 'DEFEATED' : c.current.escaped ? 'ESCAPED' : c.current.surrendered ? 'SURRENDERED' : `HP ${c.current.hp}/${c.fixed.max_hp}, ${c.current.band}${c.current.cover !== 'none' ? `, ${c.current.cover} cover` : ''}`;
        const fx = c.current.effects.length ? `; effects: ${c.current.effects.map((x) => x.name).join(', ')}` : '';
        // Prototype C (4.3.0-c.6.6.6, review): who in the fight is no foe of his (caught in it, or at his side)
        const side = c.side === 'ally' ? '; ON ALARIC\'S SIDE (no foe)' : c.side === 'neutral' ? '; NEUTRAL (no foe, caught in the fight)' : '';
        const npc = state.entities[c.id];
        const weapon = npc?.sheet?.equipment?.weapon;
        const appearance=String(npc?.traits || '').split(',')[0].trim();
        const feature=appearance && appearance.length<=32 && !appearance.toLowerCase().includes(weapon?.name?.toLowerCase() || ' ') ? appearance+' · ' : '';
        const visible = npc?.kind === 'npc' && typeof weapon === 'object' && weapon?.name
            ? ` · ${feature}${weapon.name}` : '';
        lines.push(`  ${fightName(state, c.id)}${visible}: L${c.fixed.level} ${c.fixed.rank} ${c.model === 'creature' ? c.fixed.body_plan : 'core-stat'}${creatureGearText(state.entities[c.id])}; ${st}${side}; locked DefeatXP ${c.fixed.defeat_xp ?? '-'}${fx}`);
    }
    // Patch 4 (live 18.10.2026: the pack mates of the one wolf in the fight stood, paced and growled around it): who is
    // here but not in the fight makes no attack and deals no damage; a story that has them attack brings them in
    const outside = content && state.meta?.runtime === 'v4' ? state.scene.present.filter((id) => id !== 'pc' && known(id) && !enc.combatants[id] && state.entities[id]?.kind === 'creature' && state.entities[id].status !== 'dead') : [];
    if (outside.length) lines.push(`  Here but NOT in the fight: ${outside.map((id) => `${sceneHandle(state, content, id)}${state.scene.positions[id]?.band ? ` (${state.scene.positions[id].band})` : ''}`).join(', ')}: no attack and no damage from them this turn; they join only on their own Turns after the story has them attack.`);
    if (enc.line) lines.push('  Positions (one shared line): '+enc.order.filter(known).map(id=>{
        const priority=enc.combatants[id].current.priority;
        const asked=state.party?.members[id]?.request;
        return fightLabel(state,id)+' '+(enc.line.x[id]-enc.line.x.pc)+(asked?' (asked, awaiting response: '+asked.quote+')':'')+(priority ? ' ('+[priority.kind,priority.target && known(priority.target) && fightLabel(state,priority.target)].filter(Boolean).join(' ')+')':'');
    }).join(' · '));
    const pcfx = enc.combatants.pc.current.effects;
    if (pcfx.length) lines.push(`  Alaric effects: ${pcfx.map((x) => x.name).join(', ')}`);
    lines.push(`  Pending Combat XP: ${enc.pending_xp} (awarded only when the fight ends)`);
    // Testrun 3: bystanders kept up a running commentary during the rat fight; Testrun 4: allowed "one short call"
    // from someone with a stake, the malthouse owner counted his losses aloud every round. The player: no talking
    // in a fight. A line is mechanics only when a combatant surrenders or parleys (its engine intent).
    const bystanders = state.scene.present.filter((id) => id !== 'pc' && known(id) && !enc.combatants[id] && state.entities[id]?.kind === 'npc' && state.entities[id].status !== 'dead');
    if (enc.negotiation) lines.push(negotiationPrompt(state));
    else lines.push(hudSpeech ? '  Combat roleplay: preserve the player-supplied words and allow brief, plausible NPC reactions. Speech grants no extra actions, movement, obedience or tactical bonuses.' : `  Combat silence: nobody talks while the fight runs — neither combatants nor ${bystanders.length ? `${bystanders.map((id) => entityLabel(state, id)).join(', ')} (not fighting)` : 'onlookers'}; show sounds, wordless cries, movement and faces. Only a combatant whose intent is surrender or parley may say one short line.`);
    return lines.join('\n');
}

/** One line per resolved step, with rolls, so the narration can follow exactly (and the player can audit). */
export function recordLine(state, r, name = (id) => fightLabel(state, id), content = null) {
    // Prototype C (4.3.0-c.6.6.6, review): someone who was no foe of his and now fights him, and why
    const who = `${name(r.actor)}${r.turned ? ` (turns on Alaric, ${r.turned})` : ''}`;
    if (r.kind === 'attack') {
        const parts = [];
        // Prototype C (4.3.0-c.6.6.7, live: Hounds C and D closed SHORT -> ENGAGED before biting and were still told in
        // the den): a step before the attack is told first, in its order, with where it ends
        const before = content && r.move?.from != null && r.move?.to != null ? ` first moves ${r.move.from} -> ${r.move.to} (now ${r.band ?? r.move.to}), then` : '';
        if (r.move && !before) parts.push(`moves ${r.move.from} -> ${r.move.to}`);
        // 4.3.0-c.6.6.5 (live 15.10.2026: the Mage's Basic Attack, a magical bolt at MEDIUM, was told as a staff blow after
        // walking around the roots): what kind of attack it is and that a ranged one leaves him where he stands
        const sk = r.actor === 'pc' && content ? skillOf(content, r.skill, state) : null;
        const ranged = sk && (sk.range?.band !== 'ENGAGED' || sk.attack?.damage_type === 'magical');
        if (sk?.type_text && ranged && !r.move) parts.push(`${sk.type_text}: from where he stands, no step and no melee blow`);
        const head = `${who}:${before} ${r.skill_name}${r.opening ? ' (AMBUSH Opening Action)' : ''}${r.first_strike ? ' (FIRST STRIKE: opens the fight before the Turn order; no Ambush bonus)' : ''} -> ${name(r.strikes?.[0]?.target || r.target)}`;
        if (r.cost) parts.push(`${r.cost.resource.toUpperCase()} ${r.cost.before}->${r.cost.after}`);
        if (r.ammo) parts.push(`${r.ammo.used} arrow${r.ammo.used > 1 ? 's' : ''} fired`);
        // Hotfix c.6.6.18: an offensive item, thrown: its one use is spent, and its burst strikes these and no one else
        if (r.item) parts.push(`${r.item_name || 'the item'} ${r.used_up || 'used up'}; its burst strikes exactly the ${(r.strikes || []).length} below, no one else is hit or burned`);
        if (r.after_move) parts.push(`then steps back: ${r.after_move.change}`);
        const strikes = (r.strikes || []).map((s, i) => {
            const pre = r.strikes.length > 1 ? `strike ${i + 1}: ` : '';
            if (s.hit && !s.hit.success) return `${pre}MISS (hit ${s.hit.chance}%, d100 ${s.hit.roll})`; // pre-V3 record
            const crit = s.crit?.ambush ? ' (AMBUSH CRITICAL HIT)' : '';
            const cover = s.cover === 'ignored' ? ', through cover' : s.cover ? ', cover softened it' : '';
            return `${pre}lands${crit}${cover}: ${s.final} damage${s.absorbed ? ` (${s.absorbed} absorbed)` : ''} -> ${name(s.target)} HP ${s.hp_before}->${s.hp_after}${s.defeated ? ' DEFEATED (dead)' : ''}`;
        });
        return `${head}${parts.length ? ` [${parts.join('; ')}]` : ''}: ${strikes.join('; ')}${r.pending_xp_added ? ` (Pending XP +${r.pending_xp_added})` : ''}`;
    }
    if (r.kind === 'skill') return `${who}: ${r.skill_name} [${r.cost ? `${r.cost.resource.toUpperCase()} ${r.cost.before}->${r.cost.after}` : 'no cost'}]: ${r.effects.join('; ')}`;
    // Patch 7.2: a restorative drunk as his main action of the Turn: exactly this much, nothing else
    if (r.kind === 'item' && r.restore) return `${who}: ${r.step ? `moves (${r.step}), then ` : ''}drinks ${r.item_name} (his main action this Turn; ${r.used_up || 'used up'}): ${r.restore.resource.toUpperCase()} ${r.restore.before}->${r.restore.after} (+${r.restore.amount}${r.restore.amount < r.restore.of ? `, the rest lost at his maximum ${r.restore.max}` : ''}); no other effect`;
    if (r.kind === 'move' || r.kind === 'flee') return `${who}: ${r.kind === 'flee' ? 'flees' : `moves ${r.dir}`} (${r.change || ''})${r.escaped ? ' — ESCAPED' : ''}${r.why ? ` — ${r.why}` : ''}`;
    // .282 K9 (S2): a sprint is two steps and the whole turn (no attack, no flight)
    if (r.kind === 'sprint') return `${who}: sprints ${r.dir}, two steps, the whole turn (${r.change || ''})${r.why ? ` — ${r.why}` : ''}`;
    if (r.kind === 'cover') return `${who}: takes cover (${r.change})${r.why ? ` — ${r.why}` : ''}`;
    if (r.kind === 'surrender_offer') return who + ': offers surrender (Major spent).';
    if (r.kind === 'surrender') return `${who}: SURRENDERS${r.pending_xp_added ? ` (Pending XP +${r.pending_xp_added})` : ''}`;
    if (r.kind === 'hold') return `${who}: holds (${r.why || 'no action'})`;
    if (r.kind === 'ability_world') return `${who}: ${r.skill_name} on ${r.target_text}${r.goal ? ` (his aim: ${r.goal})` : ''} [${r.cost ? `${r.cost.resource.toUpperCase()} ${r.cost.before}->${r.cost.after}` : 'no cost'}${r.ammo ? `; ${r.ammo.used} arrow${r.ammo.used > 1 ? 's' : ''}` : ''}]: an attempt on a thing, his action this Turn. CHECK DIE d100 = ${r.check_die}: use it for a Core #7 check only if the result is uncertain AND consequential. The engine resolves NO damage and no effect on any combatant from it: narrate none`;
    return `${who}: ${r.kind}`;
}

/** Runtime V4: the narrator writes only prose; the engine reads the reply afterwards (src/v4/extract.js). */
// Arch P1E (Fachplan §13.2.3, ENT-417): the one gold rule of every story turn, in the line with its own allowance (it
// displaces no scene section; the currency lore stays trigger-dependent)
/** Handel Stufe 1.3: the price contract of a trade in engine lines only (HF2-A: fixed prices, haggling is talk). */
// GPT-HU-02: the narrator names no price of its own for an engine line, no discount and no haggled number: the
// extractor cannot be relied on to report one (O6: 0/3 such numbers told), and a plain yes then books the engine price
export const ENGINE_PRICES = 'PRICES — the prices in TRADE HERE NOW are the engine\'s fixed prices for these wares: when a price is spoken of, name exactly that number. Name no other price, discount or haggled number for them; haggling is answered in words and the price stays. Goods and coin change hands only when Alaric accepts; until then narrate no handover.';
// GPT-HU-02: beside captured lines, the lines marked as engine prices keep the same rule
export const ENGINE_FIXED = ' The lines marked (engine price, fixed) keep exactly that price: name no other price, discount or haggled number for them.';
export const V4_OUTPUT_LINE = 'OUTPUT: write only the story. No <avereth> block, no fact report, no tags, no tracker, sheet or status block: the engine reads the reply afterwards. Threats, demands and raised weapons leave negotiation open. Real NPC attacks and ambushes remain possible: stop at their immediate commitment, without inventing damage. Never write a line of the engine\'s own ([ENGINE …], [AVERETH …], a location or status line), and no mechanical result this block does not give or one against it: where he is, what he paid or got and what was resolved are what the block says. Every sum of money is whole gold, the only coin of Avereth, small sums too; copper and silver are metals, never money.';

/**
 * The engine's instructions to the narrator for a V4 story turn. Search/combat checks are engine-owned; ordinary fiction is narrated plausibly and then stored.
 * .281 Etappe 10 (Fachplan B 2B, 2E): content gives the window's cue its play kind and place motif (rules.pulse.cues,
 * place_motifs); talk: he is in a conversation here (buildContext), so the window's event keeps to the edge of the scene.
 */
export function playerActionsBlock(outcome, { content = null, talk = false } = {}) {
    const lines = ['PLAYER ACTIONS (resolved choices in order; routine details here allowed, no extra decisions or mechanics):', ...(outcome.actions || [])];
    // Arch-Paket 2 (§13.5): the PEOPLE OF lines of a GO are read whole, by the narrator as by the extractor (no arrival
    // cards any more, so no line is trimmed for them: NPC E2-B's knownAtUncarded is gone)
    for (const x of outcome.extra || []) lines.push(x);
    const cue = eventCue(outcome.auth?.pulse, { content, talk });
    if (cue) lines.push(cue);
    if ((outcome.resolutions || []).some((r) => (r.type === 'trade' || r.type === 'pay') && r.status === 'pending')) {
        lines.push('PENDING TRADE IS A HARD STOP: state the seller\'s actual price and stop BEFORE any payment, delivery, drinking, eating or other action that depends on the unaccepted purchase. A later player turn can explicitly accept the offer, at which point the engine debits coin and grants the goods/service. An unrelated independent action is unaffected.');
    }
    // Patch 3 (live 18.10.2026: on the road Alaric "hunted a pair of wood pigeons, roasted and ate them"): where time
    // passes or he travels, the story fills the road, never his choices about his own things
    const passing = (outcome.auth?.gos || []).length || (outcome.resolutions || []).some((r) => r.type === 'activity' && r.status !== 'refused');
    if (passing) lines.push('HIS THINGS change only by PLAYER ACTIONS: on the road or in camp he hunts, eats, buys, uses up or leaves nothing he did not choose here.');
    if (outcome.search_checks?.length) lines.push(outcome.search_checks.every((k) => k.stat === null && !Number.isInteger(k.roll))
        // N10.1 (ENT-446): an ordinary search or hunt is no check
        ? 'SEARCH RESOLUTION is binding in PLAYER ACTIONS above: an ordinary search or hunt, no roll. Do not roll or ask for a check for it, and do not turn its concrete result into another vague teaser.'
        : 'SEARCH RESOLUTION is already rolled and binding in PLAYER ACTIONS above. Do not reroll it, replace it with another check, or turn a concrete result into another vague teaser.');
    if (!outcome.search_checks?.length) lines.push('ORDINARY WORLD FICTION: resolve non-combat physical/social uncertainty plausibly from established fiction; do not invent rolls. Combat, Stealth and explicit SEARCH are the engine-owned mechanical exceptions.');
    return lines.join('\n');
}

/**
 * Patch 8.1 (§8): STATE NOW — BINDING, after a combat step on the planner path: each fighter of this fight alive (HP) or
 * dead, fled or surrendered; the dead of their groups here from before; Alaric; whether the fight goes on. Only what the
 * engine holds, so a reply cannot end with a foe dead that lives, or a second one that is not there.
 */
function stateNow(state, content, outcome) {
    const b = outcome.board;
    const name = (id) => fightLabel(state, id, b.labels);
    const fate = (h) => (h.state === 'defeated' ? 'DEAD' : h.state === 'fled' ? 'FLED' : h.state === 'surrendered' ? 'SURRENDERED' : h.state==='agreed' ? 'alive, agreed to terms' : `alive ${h.hp}/${h.max} HP`);
    const fought = new Set(b.hp.map((h) => h.id));
    const groups = new Set(b.hp.map((h) => state.entities[h.id]?.group).filter(Boolean));
    const before = (state.scene.present || []).filter((id) => !fought.has(id) && groups.has(state.entities[id]?.group) && state.entities[id].status === 'dead');
    const pc = b.hp.find((h) => h.id === 'pc');
    const bits = [
        ...b.hp.filter((h) => h.id !== 'pc').map((h) => `${name(h.id)} ${fate(h)}${!h.state && state.scene.awareness[h.id] ? `; ${state.scene.awareness[h.id]} of Alaric` : ''}`),
        ...before.map((id) => `${sceneHandle(state, content, id)} DEAD (earlier)`),
        `Alaric ${pc?.state === 'defeated' ? 'DOWN' : `${pc?.hp}/${pc?.max} HP`}`,
        outcome.ended ? 'fight OVER' : state.encounter?.negotiation ? 'awaiting negotiation result' : 'fight goes on, Alaric\'s Turn',
    ];
    return `STATE NOW — BINDING (end the reply so; no other foe): ${bits.join(' · ')}.${b.hp.some(h => h.id !== 'pc' && !h.state && state.scene.awareness[h.id] === 'aware') ? ' Current combat awareness supersedes earlier arrival/entry stealth; not proof of exact visual contact or identity.' : ''}`;
}

/** Patch 9C-2b: how a learned Skill came to him (its source's kind). */
export const fromWord = (l) => (l.source === 'stone' ? 'drawn from' : l.source === 'material' ? 'studied from' : 'learned from');

/**
 * User29 P34 (#106: the dead lookouts of part 1 stood in ACTIVE SCENE of the way into part 2): the dead here when this
 * turn's own way leaves this place (a GO of his to another place or Dungeon part, not one waiting for a condition or a
 * guide). The living stay listed (one may follow him; the arrival's leave-behind rule decides), the dead do not come.
 */
export function deadLeftBehind(state, outcome) {
    const at = state.scene.at;
    const leaves = outcome?.kind === 'v4' && (outcome.auth?.gos || []).some((g) => !g.after && !g.guide && !g.forced
        && (g.section ? g.section.id !== at : (g.to ? g.to !== at : !!(g.newName || g.name))));
    return new Set(leaves ? state.scene.present.filter((id) => id !== 'pc' && state.entities[id]?.status === 'dead') : []);
}

function outcomeBlock(state, content, outcome, opts = {}) {
    const block = outcomeLines(state, content, outcome, opts);
    // prototype C (src/v4/planner.js): what of the player's message the engine did not take this turn
    const notes = (outcome?.plan_notes || []).map((n) => `- NOT TAKEN THIS TURN (it does not happen; do not narrate it as done): ${n}`);
    // Patch 9C-1: a Skill the engine booked as learned in this turn (src/v4/growth.js); the only new Skill there is
    const learned = (outcome?.learned || []).map((l) => {
        const sk = skillOf(content, l.skill, state);
        return `NEW SKILL — booked by the engine in this turn: Alaric now knows ${l.name} (${l.category}; ${l.technique}), ${fromWord(l)} ${l.teacher}. Show the moment it takes hold in a sentence or two; its numbers are the engine's. No other new Skill, Passive, Skill evolution or class change.${sk ? `\n${skillSummary(sk)}` : ''}`;
    });
    // Patch 9C-2b: a Skill Stone whose activation the engine could not book: it stays whole, nothing is learned
    const inert = (outcome?.learn_failed || []).filter((f) => f.object).map((f) => `NOT LEARNED — ${f.name}: ${f.errors.join('; ')}. The stone stays whole and his; he learns nothing from it now. Tell no new Skill.`);
    // Review of 9C-2b (R2): study complete, its manual not in his hands: no Skill yet, the progress is kept
    inert.push(...(outcome?.learn_failed || []).filter((f) => f.source === 'material' && f.notice).map((f) => `NOT LEARNED YET — ${f.technique} from ${f.name}: ${f.errors.join('; ')}. His Learning Progress stays (${f.lp}/${f.need}); he knows no new Skill yet. Tell no new Skill.`));
    // Patch 9C-2c (src/v4/passive_growth.js): a development the engine offers him now, and a Passive it booked for him
    const offers = (outcome?.passive_offers || []).map((o) => `POSSIBLE PASSIVE — the engine offers Alaric a development, NOT his yet: ${o.text} (${o.why}). He alone accepts or declines it in a later message; tell at most a stirring sense of it, no change in him, no new power, and never that he accepted it.`);
    const gained = (outcome?.booked?.passives || []).map((g) => `NEW PASSIVE — booked by the engine in this turn: ${g.text}${g.replaced ? `; ${g.replaced} is given up for good, its effects end` : ''} (Passive slots ${g.slots}). Show it settling in him in a sentence or two; its numbers are the engine's. No other new Passive, Skill or change.`);
    const notYet = (outcome?.learn_failed || []).filter((f) => f.source === 'practice' && f.notice).map((f) => `NO PASSIVE YET — his training of ${f.technique} is complete, but ${f.errors.join('; ')}; nothing is offered, nothing about him changes.`);
    // 9C completion (src/v4/skill_growth.js): a Skill development the engine offers him now, and one it booked
    const skillOffered = (outcome?.skill_offers || []).map((o) => `POSSIBLE SKILL — the engine offers Alaric a development, NOT his yet: ${o.text}${o.replaces ? ` It would replace ${o.replaces}.` : ''} (${o.why}). He alone accepts or declines it in a later message; tell at most a sense that his way of fighting could change, no new power, and never that he accepted it or used it.`);
    const skillBooked = (outcome?.booked?.skills || []).filter(g=>!(g.replaced && block?.includes('EVOLVED — '+g.replaced+' becomes '))).map((g) => (g.replaced
        ? `EVOLVED SKILL — booked by the engine in this turn: ${g.replaced} has become ${g.text} ${g.replaced} is his no longer. Show the change in a sentence or two; its numbers are the engine's. No other new Skill or change.`
        : `NEW SKILL — booked by the engine in this turn: ${g.text} Show it coming to him in a sentence or two; its numbers are the engine's. No other new Skill or change.`));
    const classOffered = (outcome?.class_offers || []).map((o) => `POSSIBLE CLASS — ${o.text}. One of the alternative class options, NOT his yet. He alone chooses in a later message.`);
    const classBooked = (outcome?.booked?.classes || []).filter(o=>!block?.includes('CLASS EVOLVED — '+o.text)).map((o) => `CLASS EVOLVED — booked by the engine: ${o.text}. Exactly this class and its one trait are his; the class itself grants no additional Skill, Passive or Domain.`);
    return [outcome?.party_answer, block, ...classOffered, ...classBooked, ...notes, ...learned, ...inert, ...offers, ...gained, ...notYet, ...skillOffered, ...skillBooked].filter(Boolean).join('\n');
}

function outcomeLines(state, content, outcome, { v4 = false, hudSpeech = false, talk = false } = {}) {
    if (!outcome) return '';
    if (outcome.kind === 'v4') return playerActionsBlock(outcome, { content, talk });
    const lines = [];
    const report = (text) => (v4 ? '' : text); // V4 campaigns: no fact report, the extractor reads the reply
    if (outcome.kind === 'combat') {
        // N5 B (Mechanikrunde, ENT-421): his declared step closer was made, the attack still out of reach was not
        const ap = outcome.approach;
        const who = (id) => fightLabel(state, id, outcome.board?.labels);
        if (outcome.not_started && ap) {
            lines.push(`Alaric's declared step closer is MADE: he comes from ${ap.from} to ${ap.to} of ${who(ap.target)}. No combat started; tell the step and how they take it (unaware of him, or no threat to him), and put no one nearer or farther than this.`);
            lines.push(`His declared attack is NOT made: ${ap.attack_not_made}. Nothing was spent or rolled for it; what he does next is still his decision.`);
            return lines.join('\n');
        }
        if (outcome.not_started) {
            lines.push(`Alaric's declared attack is NOT possible: ${outcome.illegal}. No combat started; nothing was spent or rolled. It is still Alaric's decision.`);
            return lines.join('\n');
        }
        if (ap?.opened) lines.push(`Alaric's step closer toward ${who(ap.target)} opens the fight (${who(ap.target)} sees him come and is hostile): his declared Turn, the step with the attack, is played in Initiative order as the engine lines show.`);
        if (outcome.started) lines.push(`${outcome.started.joined ? outcome.started.reason : `Combat starts${outcome.c ? ' — ENTRY, BEFORE the attack' : ''} (${outcome.started.reason})`}. Turn order: ${outcome.started.order}.`);
        for (const r of outcome.records) {
            const label=id=>{
                const name=fightLabel(state,id,outcome.board?.labels);
                const npc=state.entities[id], weapon=npc?.sheet?.equipment?.weapon;
                return r.kind==='attack' && r.actor===id && npc?.kind==='npc' && weapon?.name ? name+' ('+weapon.name+')' : name;
            };
            lines.push('- '+recordLine(state,r,label,outcome.c ? content : null));
        }
        // Prototype C (4.3.0-c.6.6.7): where everyone stands once these steps are done; a place they left is behind them
        const stand = outcome.c && outcome.records.length && outcome.board ? outcome.board.hp.filter((h) => h.id !== 'pc' && h.band && !h.state) : [];
        if (stand.length) lines.push(`- Where everyone stands after these steps (end the narration with them there; a place they left, a den or cover, is behind them): ${stand.map((h) => `${fightLabel(state, h.id, outcome.board.labels)} ${h.band}${h.cover && h.cover !== 'none' ? ` (${h.cover} cover)` : ''}`).join(', ')}.`);
        if (outcome.negotiation_result==='accepted') lines.push('The agreed participants have accepted and the authorized handover is complete. Continue from that fact, with no second demand or confirmation.');
        if (outcome.note) lines.push(`- ${outcome.note}`);
        // N5 B: in a fight his step closer was his action; the attack with it was still out of reach and is not made
        for (const r of outcome.records.filter((r) => r.actor === 'pc' && r.attack_not_made)) lines.push(`- Alaric's declared attack is NOT made: ${r.attack_not_made}. His step closer was his action; nothing was spent for the attack.`);
        if (outcome.illegal) lines.push(`- Alaric's declared action is NOT possible now: ${outcome.illegal}. Nothing was spent or rolled for it; it is still Alaric's decision.`);
        if (outcome.ended) {
            const s = outcome.ended;
            lines.push(`- Combat is over.${s.pc_dead ? ' Alaric is dead.' : ''}${s.xp_awarded ? ` Alaric gains ${s.xp_awarded} XP.` : ''}${outcome.levelups?.length ? ` LEVEL UP -> ${outcome.levelups.join(', ')} (+5 free Stat Points each; resources are not refilled).` : ''}${s.pp?.length ? ` Skill Proficiency (the engine's, from how he fought; mention it at most in passing): ${s.pp.map((p) => `${skillOf(content, p.skill, state)?.name || p.skill} +${p.gained} PP${p.to.prof > p.from.prof ? `, now P${p.to.prof}` : ''}`).join(', ')}.` : ''}${s.lp?.length ? ` Learning Progress (the engine's; no new Skill until the engine names one): ${s.lp.map((l) => `${l.goal} +${l.lp} LP, ${l.total}/${l.need}`).join(', ')}.` : ''}${s.reason==='negotiated' ? ' This was a negotiated exit.' : outcome.loot ? '' : ' Loot is only what the defeated actually carried or what can be harvested; nothing is taken automatically.'}`);
            // Prototype C (4.3.0-c.6.6.4): the engine's automatic loot, already in his pack (src/v4/loot.js)
            if (outcome.rewardLines?.length) lines.push(`- SPECIAL REWARD (engine-booked, already in his pack): ${outcome.rewardLines.join('; ')}. Describe these exact finds only, going into his pack in the same beat (never left lying in the scene as a further find: they are granted already, not a second object); no extra item, coin, chest contents or magical effect. A hoard is a narrative frame, not a new room or an opening action. Gear found beside the defeated need not have been worn or used by them. Value guides are not guaranteed sale prices.`);
            if (s.xp_shares) lines.push('  Encounter pool '+s.xp_pool+' XP · '+Object.entries(s.xp_shares).map(([id,xp])=>fightLabel(state,id)+' '+xp).join(', '));
            if (outcome.loot && s.xp_shares) lines.push('  Actual party loot: '+outcome.loot.join(', ')+'. Respect recorded owners.');
            else if (outcome.loot) lines.push(`- LOOT (the engine's automatic loot at the fight's end, already in Alaric's pack): ${outcome.loot.join(', ')}. It is no decision of his and took no time: mention it in a few words or leave it to the HUD; do not show him skinning, carving or searching bodies, and add no other drop, coin or item. It sits in his magic pouch: no weight, bulk, packing, straps or carrying effort, now or later.`);
        } else if (!state.encounter?.negotiation && outcome.next) lines.push(`- Next: ${outcome.next}. Stop the narration at Alaric's decision.`);
        if (outcome.records.length && !state.encounter?.negotiation) lines.push(`Narrate exactly these resolved steps in order: the same number of attacks/projectiles, every one landing with the damage given (no misses, grazes or dodges), no extra movement, attacks or combatants${outcome.ended ? '' : hudSpeech ? ', with player-supplied speech and brief NPC reactions but no extra mechanical actions' : ', and no dialogue (combat silence; it overrides any habit of opening with speech)'}.${report(' Then write the fact report.')}`);
        // Patch 8.1 (§8, live 21.10.2026 10:17: Glass Beetle A at 1/38 HP "burst apart", and a beetle dead a turn before
        // "fled"): the state these steps leave, the last line of the mechanics, one entry per fighter
        if (outcome.c && outcome.board) lines.push(stateNow(state, content, outcome));
    } else if (outcome.kind === 'creation.step2') {
        const cls = content.classes.get(outcome.class);
        const s = state.entities.pc.sheet;
        const dv = deriveCharacter(s, content);
        lines.push(`CLASS SELECTED: ${cls.name.toUpperCase()} — favored ${cls.favored.join(' +1, ')} +1; Basic Attack granted (P1/PP0).`);
        lines.push(`Stats now: STR ${s.stats.STR} VIT ${s.stats.VIT} AGI ${s.stats.AGI} INT ${s.stats.INT} PER ${s.stats.PER} WIL ${s.stats.WIL}; MaxHP ${dv.maxHp} MaxMP ${dv.maxMp} MaxSTA ${dv.maxSta}; Init ${dv.init}; Base DEF ${dv.baseDef} Base MDEF ${dv.baseMdef}; XP 0/100.`);
        lines.push('Show CHARACTER CREATION — STEP 2/2 and ask the player to Select exactly 2 Skills from this pool (present each with these exact values):');
        for (const sid of starterPool(content, cls.id, state)) lines.push(`  ${skillSummary(content.skills.get(sid))}`);
        lines.push('Starter Gear is granted only after Step 2. Story time stays frozen: no world narration.');
    } else if (outcome.kind === 'creation.complete') {
        const s = state.entities.pc.sheet;
        const dv = deriveCharacter(s, content);
        lines.push(`SKILLS SELECTED: ${outcome.skills.map((id) => content.skills.get(id).name).join(', ')} (P1/PP0). Starter kit equipped: ${outcome.kit.map((id) => content.items.get(id).name).join(', ')}${s.inventory.standard_arrow ? ` (${s.inventory.standard_arrow} Standard Arrows)` : ''}. Possessions kept: Simple Traveler's Clothes, Small Pouch, ${formatGold(s.gold)}.`);
        lines.push(`Derived: ATK ${dv.atk} MATK ${dv.matk} DEF ${dv.def} MDEF ${dv.mdef}; MaxHP ${dv.maxHp} MaxMP ${dv.maxMp} MaxSTA ${dv.maxSta}; Init ${dv.init}; XP 0/100.`);
        lines.push('Output CHARACTER CREATION COMPLETE. This reply stays System-only with ZERO world narration; story time resumes with the next player message.');
    } else if (outcome.kind === 'creation.invalid') {
        lines.push(`The player's reply is not a valid creation choice (${outcome.reason}). Repeat the current creation step; no world narration.`);
    } else if (outcome.kind === 'check') {
        const c = outcome.check;
        if (c.automatic) lines.push(`${c.label}: automatic success — ${c.note}. Alaric is now concealed.`);
        else lines.push(`${c.label}: chance ${c.chance}% (d100 ${c.roll}) -> ${c.success ? 'SUCCESS: Alaric is concealed' : 'FAILURE: he is noticed'}. Narrate this result; do not change it.`);
    } else if (outcome.kind === 'narrative') {
        lines.push(`No mechanic was triggered by the player's message${report(' (the fact report is still due)')}. CHECK DIE for this reply: d100 = ${outcome.check_die}. Use it only if a Core #7 check is genuinely needed (uncertain AND consequential): Chance% = Actor ÷ (Actor + Opposition) × 100 (Actor = relevant stat + explicit bonuses; situational ±10/20/35 %); success if ${outcome.check_die} ≤ Chance%.${report(' Then add "check" to the fact report.')} Otherwise ignore the die.`);
    } else if (outcome.kind === 'note') {
        lines.push(outcome.text);
    } else if (outcome.kind === 'ability_world') {
        // prototype C (src/v4/planner.js): a known skill used on a thing outside a fight
        const c = outcome.cost ? `${outcome.cost.resource.toUpperCase()} ${outcome.cost.before}->${outcome.cost.after}` : 'no cost';
        // Patch 6: on an obstacle or hazard of the place the engine rolled and the result binds
        if (outcome.feature) lines.push(`Alaric uses ${outcome.skill_name} on ${outcome.feature.name} (${outcome.feature.id})${outcome.goal ? ` (his aim: ${outcome.goal})` : ''} [${c}]. The engine resolved it: ${outcome.feature.text}. ${outcome.feature.success ? 'It is made harmless, and stays so.' : 'It stays as it was; the cost is spent.'} Tell exactly this; no other effect on any creature or person.`);
        else lines.push(`Alaric uses ${outcome.skill_name} on ${outcome.target_text}${outcome.goal ? ` (his aim: ${outcome.goal})` : ''} [${c}${outcome.ammo ? `; ${outcome.ammo.used} arrow${outcome.ammo.used > 1 ? 's' : ''}` : ''}]. The engine booked the cost; it resolves no effect on any creature or person and no lasting change by itself. CHECK DIE for this attempt: d100 = ${outcome.check_die}. Use it only if the result is genuinely uncertain AND consequential: Chance% = Actor ÷ (Actor + Opposition) × 100; success if ${outcome.check_die} ≤ Chance%. Otherwise narrate the plausible result from established fiction.`);
    }
    return lines.join('\n');
}

export function skillSummary(skill) {
    const bits = [`${skill.name} [${skill.category}]`];
    if (skill.cost) bits.push(`Cost ${skill.cost.amount} ${skill.cost.resource.toUpperCase()}`);
    if (skill.ammo) bits.push(`Ammo ${skill.ammo.qty} arrow${skill.ammo.qty > 1 ? 's' : ''} (bow)`);
    if (skill.range) bits.push(`Range ${skill.range.band}${skill.range.extra_band ? ' after movement (EXTRA-BAND)' : ''}${skill.range.area ? (skill.range.area === 'target_band' ? ' AREA chosen band' : ' AREA around caster') : ''}`);
    if (skill.effects?.some(e => e.kind === 'area' && e.shape !== 'burst')) bits.push('opponents only, plus explicitly attacked NPC targets; bystanders spared');
    if (skill.attack) {
        const f = `${skill.attack.base} + ${skill.attack.scaling.map((t) => `${t.stat} × ${t.text ?? t.coef}`).join(' + ')} + ${skill.attack.share === 1 ? skill.attack.uses : `${skill.attack.share * 100}% of ${skill.attack.uses}`}`;
        if (skill.attack.ignores_partial_cover) bits.push('ignores Partial Cover');
        bits.push(skill.strikes > 1 ? `${skill.strikes} strikes, each Raw = ${f}` : `Raw = ${f}`);
    }
    if (skill.effect_text && !/^none\.?$/i.test(skill.effect_text) && skill.effect_text !== 'no additional status effect.') bits.push(`Effect: ${skill.effect_text}`);
    return bits.join(' | ') + (skill.flavor ? `\nDescription (appearance only, no mechanical effect): ${skill.flavor}` : '');
}

function isLocationId(state, content, id) {
    return content.locations.has(id) || state.entities[id]?.kind === 'location';
}

/**
 * .302 memory filter: an episode whose words are only a way command ("I head for X.", the HUD's travel sentences,
 * typed the same) tells nothing beyond its place and time. In the II-B recordings such episodes took one of the three
 * episode places (MAX_EPISODES) in 42 of 69 turns with episodes; the player's earlier words with content lost their
 * place to them. Only the narrator's retrieval skips them (Runtime V4); the memory itself stays stored.
 * Research: recherche/AVERETH_KONTEXT_MODELLARCHITEKTUR/07_FORTSETZUNG.md §4.
 */
const WAY_COMMAND = /^I (?:head for the gate of|head for|head back to|head out to|travel on to|make my way out of|press on into the unexplored|take the way down, unexplored, to|enter) (.{1,100}?)(?:, keeping out of sight)?\.$/;
const LEAVE_COMMAND = /^I leave (.{1,100}?) and head on to (.{1,100}?)(?:, keeping out of sight)?\.$/;
/** Is the episode only a way command to known places? names: the normalised names of the campaign's places. */
export function wayCommandEpisode(m, names) {
    if (m?.kind !== 'episode') return false;
    const said = String(m.text || '').match(/\{pc\}: "(.*)"$/s)?.[1]?.trim();
    if (!said) return false;
    if (/^I continue on my way(?:, keeping out of sight)?\.$/.test(said)) return true;
    const place = (x) => names.has(normText(x).replace(/^the /, ''));
    const way = said.match(WAY_COMMAND), leave = said.match(LEAVE_COMMAND);
    return way ? place(way[1]) : leave ? place(leave[1]) && place(leave[2]) : false;
}

function retrievalItems(state, content, pinnedIds, recentTurns) {
    const items = [];
    let placeNames = null;
    for (const m of state.memories) {
        if (m.turn > state.turn - recentTurns) continue; // still visible in the recent chat: do not duplicate it
        if (m.kind === 'meeting') continue; // "first saw Alaric" belongs on that NPC's card, not in the narrator's record
        if (state.meta?.runtime === 'v4' && wayCommandEpisode(m, placeNames ??= new Set(Object.keys(state.places || {}).flatMap((id) => [state.places[id].name, placeName(state, id)]).map((x) => normText(x).replace(/^the /, ''))))) continue;
        const text = memoryText(state, m, null);
        items.push({ kind: m.kind === 'episode' ? 'episode' : 'memory', text, entities: [...(m.who || []), ...(m.about || [])], location: m.location, turn: m.turn, importance: (m.importance || 5) / 10, label: `[${day(m.minute)}] ${text}` });
    }
    // a person's record facts live on that person's card (shown when present or named), Alaric's Guild Rank in his line
    // NPC E3: manner and interest are on the card in V4 only
    const onCard = (x) => (RECORD_PREDICATES.has(x.p) && state.entities[x.s]?.kind === 'npc' && (state.meta?.runtime === 'v4' || !['manner', 'interest'].includes(x.p))) || (x.s === 'pc' && x.p === 'guild_rank');
    for (const f of currentFacts(state, (x) => x.visibility !== 'secret' && !IDENTITY_FACTS.has(x.id) && !pinnedIds.has(x.id) && !onCard(x))) {
        // NPC E2-A (R5): what a person said is true as their saying, never as the world's state (the board stays the
        // engine's): the line names them as its speaker
        const txt = state.entities[f.s]?.kind === 'npc' && SPEECH_PREDICATES.has(f.p) ? `${entityLabel(state, f.s)} said (their claim, not engine state): ${String(f.o).replace(/^(?:says|said|claims|claimed|reports|reported|mentions|mentioned|tells|told)\s+/i, '')}` : propText(state, f, content);
        // .269 (User19 M12): a fact stored about a Guild contract before .269 is told as a story note under the
        // contract's engine status, never as its status
        const contract = state.quests?.[f.s]?.kind === 'guild_contract' ? state.quests[f.s] : null;
        const told = contract ? `Story note on "${contract.title}" (engine status: ${contract.status}; a note never changes it): ${String(f.p).replace(/_/g, ' ')} ${f.o}` : txt;
        items.push({ kind: 'fact', text: txt, entities: [f.s, f.o].filter((x) => state.entities[x]), location: isLocationId(state, content, f.s) ? f.s : null, turn: f.since?.turn ?? 0, importance: f.importance ?? 0.5, label: `${f.hard ? 'HARD FACT: ' : ''}${told}` });
    }
    for (const q of Object.values(state.quests).filter(q => questVisible(state, q))) {
        if (q.status !== 'active' && q.status !== 'offered') continue;
        // User23 R1: a contract v2's notes about its goal follow that goal as it stands (guild.js questNotes), as its
        // CONTRACT line reads it: no "Outcome achieved" or objective "done" while it is open (never met, or open again)
        const notes = questNotes(state, content, q);
        // a Guild contract says where it ends: its reward is the Guild's to pay at a front desk (delta.js)
        items.push({ kind: 'quest', text: `${q.title} ${notes.join(' ')}`, entities: [q.giver].filter(Boolean), quests: [q.id], turn: q.history.at(-1)?.turn ?? 0, importance: 0.8, label: `Quest (${q.status}${q.rank ? `, ${q.rank} Guild contract` : ''}): ${q.title}${q.giver ? ` — from ${anyLabel(state, content, q.giver)}` : ''}${q.reward ? ` — reward: ${q.reward}` : ''}${q.rank && q.status === 'active' ? ' (paid by the Guild when turned in at a front desk, never by its client or other locals)' : ''}${notes.length ? ` — ${q.kind === 'guild_contract' && ['listed', 'offered'].includes(q.status) ? 'still available to Alaric; story note, not its status: ' : ''}${notes.at(-1)}` : ''}` });
    }
    // Patch 2 (src/threads.js): the open threads that matter now; a faded or resolved one is history, found only when this
    // turn's words are about it (low importance: the lexical match has to carry it)
    for (const t of Object.values(state.threads)) {
        const place = t.at && (isLocationId(state, content, t.at) || state.places?.[t.at]) ? t.at : null;
        // NPC E2-B: an agreement is about its parties (retrieval by person)
        const parties = (t.who || []).filter((x) => x !== 'pc');
        // .281 Etappe 11 (C-2, ENT-91): a plan is what its people said they intend, with its time; never their presence. One
        // whose time is over is history, and nothing follows from it
        const head = pastParty(state,t) ? 'Historical obligation (deceased party, no present arrangement or automatic transfer)' : t.kind === 'plan' ? `Said intention (plan; ${planWhen(t)}; not presence)` : `Open thread (${t.kind})`;
        if (threadCurrent(state, t)) items.push({ kind: 'thread', text: t.text, entities: parties, location: place, turn: t.updated?.turn ?? 0, importance: 0.7, label: `${head}: ${t.text}${t.report && t.text!==t.report.text ? `; later ${t.report.kind === 'update' ? 'wording (the matter as first asked stands)' : `report (${t.report.by ? sceneHandle(state,content,t.report.by) : 'hearsay'})`}: ${t.report.text}` : ''}` });
        else items.push({ kind: 'thread', text: `${t.text} ${t.resolution || ''}`, entities: parties, location: null, turn: t.updated?.turn ?? 0, importance: 0.2, label: t.status === 'resolved' ? `Resolved thread (${t.kind}): ${t.text} — ${t.resolution || 'settled'}` : t.kind === 'plan' ? `Past intention (plan; its time is over, nothing follows from it): ${t.text}` : `Earlier sign (${t.kind}, no longer current): ${t.text}` });
    }
    return mergeIdentical(items);
}

/**
 * Lines the narrator would read word for word twice (two wolves with the same label killed in the same minute, the same
 * status fact about each) take one line with a count: the record keeps every event, the context does not spend its
 * allowance twice on one sentence. Only identical lines merge: a different time, place, name or wording stays its own.
 */
function mergeIdentical(items) {
    const byLabel = new Map();
    for (const it of items) {
        const key = `${it.kind}|${normText(it.label)}`;
        const prev = byLabel.get(key);
        if (!prev) byLabel.set(key, { ...it, count: 1 });
        else byLabel.set(key, { ...prev, count: prev.count + 1, turn: Math.max(prev.turn, it.turn), importance: Math.max(prev.importance, it.importance), entities: [...new Set([...prev.entities, ...it.entities])] });
    }
    return [...byLabel.values()].map((it) => (it.count > 1 ? { ...it, label: `${it.label} (×${it.count})` } : it));
}

// Occasion-specific cues compete within the normal context allowance. Keep whole source statements.
/**
 * User29 P21 (User28 T65: the clerk spoke of a rumour Alaric had from Harsk): where Alaric has a recalled entry from, by
 * the fields the record already keeps (report.by, source.kind, the thread's place and time); nothing is invented, an
 * entry without them says "source not recorded". Where he learned it, not who else knows it.
 */
export function recallSource(state, t) {
    const where = t.at && state.places?.[t.at] ? `at ${placeName(state, t.at)}` : null;
    const day = (minute) => (Number.isFinite(minute) ? formatClock(minute).split(',')[0] : null);
    const tail = (minute) => [where, day(minute)].filter(Boolean).join(', ');
    const said = (text, minute) => (tail(minute) ? `${text} ${tail(minute)}` : text);
    const by = t.report?.by;
    if (by && by !== 'pc' && state.entities?.[by]) return said(`heard from ${entityLabel(state, by)}`, t.report.at?.minute ?? t.since?.minute);
    if (by === 'pc') return said('his own words', t.report.at?.minute ?? t.since?.minute);
    if (t.source?.kind === 'narration') return ['rumor', 'mystery'].includes(t.kind) ? `${said('heard by Alaric', t.since?.minute)}; teller not recorded` : said('seen by Alaric', t.since?.minute);
    return 'source not recorded';
}

function privateRecall(state, outcome, allowance) {
    // P21 (GPT-FP07): the source says where Alaric learned it, not what others know
    const heading = 'Private recall; the source says where Alaric learned this, not what other people know. Others know only from their own established evidence. He decides whether to speak.';
    let remaining = allowance - estimateTokens(heading) - 1;
    if (remaining <= 0) return '';
    const sites = new Set([state.scene.at, ...(outcome?.auth?.gos || []).map(g => g.to)]
        .flatMap(id => lineage(state,id)).filter(id => state.places[id].kind !== 'realm'));
    const present = new Set(state.scene.present.filter(id => id !== 'pc' && statusOf(state,id) !== 'dead'));
    const siteWords = tokenize(state.places[state.scene.at]?.name || '');
    const pairs = siteWords.slice(1).map((w,i) => siteWords[i]+' '+w);
    const rows = [];
    const threads = Object.values(state.threads);
    for (const q of Object.values(state.quests)) {
        if (q.status !== 'active' || !questVisible(state,q)) continue;
        const target = q.dungeon || q.hunt?.at;
        if (!target || !(threads.some(t => t.recall_at === target) || outcome?.auth?.gos?.some(g => g.to === target))) continue;
        const notes = (q.notes || []).slice().reverse();
        const matches = notes.filter(note => {
            const words = ' '+tokenize(note).join(' ')+' ';
            return pairs.some(pair => words.includes(' '+pair+' '));
        });
        if (!sites.has(target) && !(matches.length && threads.some(t => t.recall_at === target))) continue;
        if (target && matches.length) sites.add(target);
        for (const note of [...matches,...notes]) rows.push({score:3, text:'Reported for '+q.title+(q.kind === 'guild_contract' ? ' (engine status: '+q.status+'; Guild record)' : ' (contract record)')+': '+note});
    }
    for (const t of threads) {
        if (!t.recall_at && !t.player_words) continue;
        const partyHere = (t.who || []).some(id => present.has(id));
        const occasion = sites.has(t.recall_at);
        if (!partyHere && !occasion) continue;
        if (t.status === 'resolved' && !partyHere) {
            const currentAgreement = t.kind === 'request' && threads.some(other =>
                other.kind === 'promise' && other.status === 'open' && other.recall_at === t.recall_at
                && other.who?.some(id => id !== 'pc' && t.who?.includes(id)));
            if (!currentAgreement) continue;
        }
        const text = occasion && t.kind === 'promise' && t.player_words ? t.text+' His words: “'+t.player_words+'”' : t.text;
        const label = pastParty(state,t) ? 'Historical (party deceased)' : t.kind === 'request' ? 'Original request' : t.kind;
        let score = 3;
        if (t.kind === 'request') score = partyHere && !occasion ? 7 : 4;
        else if (t.kind === 'promise' && t.status === 'open') score = 6;
        else if (occasion) score = 3.5;
        rows.push({score, text:label+' ('+recallSource(state, t)+'): '+text});
    }
    const picked = new Set();
    for (const row of rows.sort((a,b) => b.score-a.score)) {
        const cost = estimateTokens(row.text)+2;
        if (cost > remaining || picked.has(row.text)) continue;
        picked.add(row.text);
        remaining -= cost;
        if (picked.size === 3) break;
    }
    return picked.size ? heading+'\n'+[...picked].join('\n') : '';
}

/**
 * The retrieval query (Patch 1, live run 18.10.2026): the player's message says what this turn is about. The last reply
 * adds only the known names it mentions (people, places, Quests), not its prose: 1,500 characters of narration matched
 * almost every record ("wolf", "cold", "dark" ...), so an older record the player named outright ("the Dungeon location
 * from the map") fell to places 18, 19 and 41 behind the latest fights.
 */
const nameOf = (state, id) => state.entities[id]?.name || (state.entities[id]?.kind === 'npc' ? entityLabel(state, id) : null);

function retrievalQuery(state, content, input, lastReply) {
    const reply = normText(lastReply);
    const names = new Set();
    const named = [];
    const consider = (label, id = null) => {
        if (!label || names.has(normText(label)) || !mentioned(label, reply)) return;
        names.add(normText(label));
        if (id) named.push(id);
    };
    for (const e of Object.values(state.entities)) if (e.id !== 'pc' && (e.kind === 'npc' || e.kind === 'location')) consider(nameOf(state, e.id), e.kind === 'npc' ? e.id : null);
    for (const p of Object.values(state.places || {})) consider(p.name);
    for (const l of content.locations.values()) consider(l.name);
    for (const q of Object.values(state.quests).filter(q => questVisible(state, q))) if (q.status === 'active' || q.status === 'offered') consider(q.title);
    return { query: input, context: [...names].join(' '), named };
}

/**
 * The RELEVANT section: memories, facts, Quests and open threads ranked for this turn (src/retrieval.js) and packed
 * into its share of the budget. Exported so tests can read the ranking as well as the packed lines.
 */
export function retrieveRelevant(state, content, { input = '', lastReply = '', budget = DEFAULT_BUDGET, pinnedIds = new Set(), recentTurns = DEFAULT_RECENT_TURNS, weights } = {}) {
    const sceneNode = state.meta?.runtime === 'v4' && state.scene.at ? state.scene.at : state.scene.location;
    const loc = state.entities[sceneNode] || content.locations.get(sceneNode) || state.places?.[sceneNode];
    const others = state.scene.present.filter((id) => id !== 'pc' && state.entities[id]);
    const relStrength = new Map();
    for (const r of Object.values(state.relations)) if (r.b === 'pc' || r.a === 'pc') relStrength.set(r.a === 'pc' ? r.b : r.a, Math.min(1, Math.abs(r.value) / 100));
    const q = retrievalQuery(state, content, input, lastReply);
    // the people in the scene and the people named this turn: their shared history is what the scene can draw on
    const inputScan = normText(input);
    const namedInInput = Object.values(state.entities).filter((e) => e.kind === 'npc' && mentioned(nameOf(state, e.id), inputScan)).map((e) => e.id);
    const focus = {
        entities: [...new Set([...others, ...namedInInput, ...q.named])], location: sceneNode, realm: loc?.realm || null,
        quests: Object.values(state.quests).filter(q => questVisible(state, q)).filter((x) => x.status === 'active').map((x) => x.id), turn: state.turn,
        // present people by name (or an NPC's trade, "the chartmaker"); a nameless creature's look ("low, heavy bulk") is
        // adjectives that would match every other beast: the entity signal already covers it by id
        query: q.query, context: `${q.context} ${others.map((id) => nameOf(state, id)).filter(Boolean).join(' ')}`.trim(), relationStrength: relStrength,
    };
    let episodes = 0;
    const ranked = rank(retrievalItems(state, content, pinnedIds, recentTurns), focus, { weights })
        .filter((x) => x.item.kind !== 'episode' || (episodes += 1) <= MAX_EPISODES);
    return { ranked, ...pack(ranked.filter((x) => x.score > 1.2), Math.max(120, Math.floor(budget * 0.25)), (t) => estimateTokens(t) + 4) };
}

/**
 * Lore: the current realm's entry plus entries whose curated key phrases (proper nouns, topic names) occur in this
 * turn's text. Matching on whole key phrases, not on arbitrary words of the lore body, avoids the lexical misfires
 * seen in Testrun-v1 ("power" -> lifespan lore, "forest" -> a forest realm on the other side of the continent).
 */
function pickLore(content, realmId, scan, budget) {
    const hits = [];
    for (const l of content.lore) {
        const keyHits = l.keys.filter((k) => mentioned(k, scan)).length;
        const realmMatch = !!realmId && l.id === realmId;
        if (keyHits || realmMatch) hits.push({ l, score: keyHits * 2 + (realmMatch ? 1 : 0) });
    }
    hits.sort((a, b) => b.score - a.score);
    const out = [];
    let used = 0;
    for (const { l } of hits) {
        const t = estimateTokens(l.text);
        if (used + t > budget) continue;
        out.push(l.text);
        used += t;
    }
    return out;
}

/** Remove host tracker blocks (e.g. <Blocks>...</Blocks>) and code spans so only prose drives retrieval. */
function proseOnly(text) {
    return String(text || '').replace(/<([A-Za-z_][\w-]*)>[\s\S]*?<\/\1>/g, ' ').replace(/`[^`]*`/g, ' ');
}

const paragraphIndex = new WeakMap();

/** Top rule paragraphs (Core/Content, verbatim) for a System question, via BM25 over paragraphs. */
function ruleParagraphs(content, query, k, ruleset = 1) {
    // Patch 9A: the texts of the campaign's ruleset (src/content.js rulesTextFor), one index per ruleset
    if (!paragraphIndex.has(content)) paragraphIndex.set(content, new Map());
    let idx = paragraphIndex.get(content).get(ruleset);
    if (!idx) {
        const paras = [];
        for (const r of rulesTextFor(content, ruleset)) {
            if (!/^(core|content)\./.test(r.id)) continue;
            for (const p of r.text.split(/\n\s*\n/)) if (p.trim().length > 20) paras.push({ id: r.id, text: `${r.title.replace(/^\[[^\]]+\]\s*/, '')} (${r.id}): ${p.trim()}` });
        }
        idx = { paras, bm: new Bm25(paras.map((p) => p.text)) };
        paragraphIndex.get(content).set(ruleset, idx);
    }
    return idx.paras.map((p, i) => [p.text, idx.bm.score(query, i)]).filter(([, sc]) => sc > 0).sort((a, b) => b[1] - a[1]).slice(0, k).map(([t]) => t);
}

// situational rules (state-triggered by the engine, never keyword-triggered by prose). Runtime V3: the short narrator
// texts of narrator.json; the full Core texts (written for a narrator that kept the tracker) answer #system questions.
const SITUATIONS = ['stealth', 'loot', 'trade'];

/**
 * Patch 8.3 (live 22.10.2026: QUEST PLAY asked a complication of the skeleton cull; the clerk warned of a crumbled
 * stair, the next reply put it on the only stair down from the gate and the extractor booked it as an obstacle there):
 * for a contract booked in a Living Dungeon, the Dungeon is its complication. The engine places its encounters,
 * guardian and seals; a hazard the place itself plausibly holds stays the story's. Empty without such a contract.
 */
function dungeonWork(state, quests) {
    const names = [...new Set(quests.map((q) => q.dungeon || q.clear?.dungeon).filter((id) => state.places[id]?.dungeon?.real).map((id) => state.places[id].name))];
    return names.length
        ? ` For a contract in a Living Dungeon (${names.join(', ')}) the Dungeon itself is that complication: its foes, dangerous parts, guardian and seals, which the engine places; invent no further hurdle for the contract in front of it or on the way in. A hazard the place plausibly holds of itself (a trap, a damaged stair) stays possible.`
        : '';
}

// .281 Etappe 8 (F5a Teil B; Wirtschaftsreview U6/B16, ENT-360): what is left of an offered position and its price is
// src/v4/trade.js leftText (.281 Gegenreview 2 Nr. 19: the one reading of TRADE HERE NOW and of the planner's and the
// extractor's CATALOG)

/**
 * .281 Etappe 8 (F5a Teil B; Fachplan F Ergänzung 01.12.2026 Wirtschaft: B1, B15, U4, U5, U6; ENT-354, ENT-360,
 * ENT-361, ENT-316): the trade that can happen here now, as the engine holds it, for the protected trade data of
 * "Kontextplan v2" (class P, never displaced). Positions: every open position of an offer that can be taken here now
 * (trade.js offerLocationWhy: its counter, its seller here; the gate's fee is the gate's line), with what is left of its
 * lot (purchaseQuantityLimit: a part bought before, the thing shown) and the price of that, its counterparty, what a
 * manual or stone teaches (the learning source) and whether the thing shown is the one sold (possession); a bid for his
 * things as one package with its total; his open purchase and sale decisions here with the limit his own words set.
 * What was bought up, sold, declined, expired or priced anew is no current position and is not shown (the record keeps
 * it). No price, limit or possession is made up: a position without a price says so.
 */
// AP-11: words of his own message that ask about his Guild rank or its next step
const RANK_ASK = /\b(?:guild )?ranks?\b|\bpromot\w*|\bmov(?:e|ing) up\b|\bstep(?:ping)? up\b|\bnext rank\b/i;

// Handel Stufe 1.3 (Fachplan Handel 11 §7.2): the merchants of this turn's trade steps (commands.js, outcome.auth.trade);
// none: every seller here, as before
const tradeFocus = (opts) => opts.outcome?.auth?.trade || [];
// Handel Stufe 2: a table line's guide price (content/prices.json) is the engine's as much as a market price
const ENGINE_SRC = new Set(['engine', 'table']);
const inFocus = (focus, id) => !focus.length || !id || focus.includes(id);
/** Handel Stufe 1.3: the open positions here (of the merchants in focus) are all engine lines, and he has no open trade decision here. */
function engineOnlyHere(state, focus, counter = []) {
    const offers = [...Object.values(state.offers || {}).filter((o) => o.status === 'open' && !o.gate && !o.canon && !offerLocationWhy(state, o) && inFocus(focus, o.seller)), ...counter];
    return offers.length > 0 && offers.every((o) => o.stock === 'counter' || (o.lines || []).every((l) => ENGINE_SRC.has(l.src)))
        && !(state.decisions || []).some((d) => ['purchase', 'sale'].includes(d.kind) && (!d.at || d.at === state.scene.at));
}

// GPT-HU-02: any engine line of the merchants in focus (shown as fixed in TRADE HERE NOW)
function engineAnyHere(state, focus, counter = []) {
    return [...Object.values(state.offers || {}).filter((o) => o.status === 'open' && !o.gate && !o.canon && !offerLocationWhy(state, o) && inFocus(focus, o.seller)), ...counter]
        .some((o) => o.stock === 'counter' || (o.lines || []).some((l) => ENGINE_SRC.has(l.src)));
}

function tradeHere(state, content, focus = [], counter = []) {
    const who = (id) => (state.entities[id] ? `${sceneHandle(state, content, id)} [${id}]` : anyLabel(state, content, id));
    // Handel Stufe 1.3 (HF2-A): an engine line's price is fixed; the narrator names it and invents no other for it. The
    // counter's own lines (its shelf and its Ankauf, counter.js counterQuotes) are the engine's throughout
    const fixed = (l, o) => (ENGINE_SRC.has(l.src) || o?.stock === 'counter' ? ' (engine price, fixed)' : '');
    // .282 K6 (GPT-281-E9-06): a price that does not bind says so, with its condition
    const terms = (l) => ((l.terms ?? 'firm') !== 'firm' ? ` (price not binding yet${l.condition ? `: only ${String(l.condition).slice(0, 80)}` : ''})` : '');
    // .282 K6 (GPT-281-E8-02): a bid names only what he still holds; separately priced positions are no package
    const his = (l) => !l.object || state.objects?.[l.object]?.holder?.entity === 'pc';
    const goods = [], services = [], bids = [], decisions = [];
    for (const o of [...Object.values(state.offers || {}), ...counter]) {
        if (o.status !== 'open' || o.gate || offerLocationWhy(state, o) || (!counter.includes(o) && !inFocus(focus, o.seller))) continue;
        if (o.bid) {
            const lines = (o.lines || []).filter(his);
            if (!lines.length) continue; // a bid for things he no longer holds is no bid here
            const each = lines.every((l) => Number.isInteger(l.price_gold));
            const whole = lines.length === (o.lines || []).length;
            const price = each ? lines.map((l) => `${l.qty > 1 ? `${l.qty} ` : ''}${l.what} ${l.price_gold} gold${fixed(l, o)}`).join(', ')
                : Number.isInteger(o.price_gold) && whole ? `${o.price_gold} gold for all of it, one package` : 'no price named';
            bids.push(`${lines.map((l) => `${l.qty > 1 ? `${l.qty} ` : ''}${l.what}`).join(', ')} (his) · ${price}${(o.terms ?? 'firm') !== 'firm' ? ' (not binding yet)' : ''} — bid by ${who(o.seller)}`);
            continue;
        }
        const rows = [];
        for (const l of o.lines || []) {
            const price = leftText(state, o, l);
            if (!price) continue; // nothing of it is left on offer here
            const kind = l.kind === 'service' ? '' : `: ${gearText(l.profile) || sourceText(l.profile) || 'ordinary merchandise'}`;
            const shown = l.object && state.objects?.[l.object] ? ', the one shown here' : '';
            rows.push([l.kind === 'service' ? services : goods, `${l.what}${kind} · ${price}${fixed(l, o)}${o.stock === 'manuals' ? ' (Guild stock)' : ''}${shown}${terms(l)}`]);
        }
        for (const list of [goods, services]) {
            const mine = rows.filter(([x]) => x === list).map(([, t]) => t);
            if (mine.length) list.push(`${mine.join('; ')} — offered by ${who(o.seller)}`);
        }
    }
    for (const d of state.decisions || []) {
        if (!['purchase', 'sale'].includes(d.kind) || (d.at && d.at !== state.scene.at) || !inFocus(focus, d.seller)) continue;
        // .282 K6 (GPT-281-E8-02): a limit he named bounds "any price" (the booking boundary reads it first, too)
        if (d.kind === 'purchase') decisions.push(`to buy ${d.qty ? `${d.qty} ` : ''}${d.what}${d.seller ? ` from ${who(d.seller)}` : ''} · ${Number.isInteger(d.max_gold) ? `at most ${d.max_gold} gold (his own words)` : d.any_price ? 'at any price (his own words)' : 'no price agreed'}`);
        else decisions.push(`to sell ${d.qty > 1 ? `${d.qty} ` : ''}${d.what}${d.object ? ` [${d.object}]` : ''}${d.seller ? ` to ${who(d.seller)}` : ''} · ${Number.isInteger(d.min_gold) ? `at least ${d.min_gold} gold (his own words)` : 'no price agreed'}`);
    }
    return [
        ...goods.map((t) => `RECORDED GOODS: ${t}`),
        ...services.map((t) => `SERVICES OFFERED: ${t}`),
        ...bids.map((t) => `BID FOR HIS THINGS: ${t}`),
        ...(decisions.length ? [`HIS OPEN TRADE DECISIONS HERE (nothing changed hands yet): ${decisions.join(' | ')}`] : []),
    ];
}

/**
 * Build the per-turn engine block.
 * opts: {input, outcome, corrections: string[], budget, flexBudget, rulesBudget, recentTurns, situations: string[], weights, lastReply, systemQuery, lore, envelope, contextPlan, hintSlot}
 * .281 Etappe 8 (F5a, Fachplan F §3.3): contextPlan (default on) packs a V4 campaign's block by the source register
 * (src/context_sources.js): mandatory fields never displaced, rule texts in the rules allowance, scene core and
 * continuity in the flexible budget (budget; default 2.400 = F-P4 A+ first candidate) by the turn's situation profile.
 * contextPlan === false (and every V3 campaign) keeps the old packing byte for byte (budget default 1.400).
 */
/**
 * .287 (QUEST-06, ENT-351, GPT-U26-02): today's board of a Guild hall as the narrator may know it before Alaric reads it –
 * posted and not read (how many, of which kinds; never a title, client, goal or reward), read with nothing left, or not
 * confirmed by the engine (none posted today, or its generation failed). null where he has read what is up (the listing
 * lines name it). reading: the notices this turn's reading shows on his arrival. later: his way there may end on a later day (its
 * time cap passes midnight, as runtime.js arrivalBoard reads it): that day's board is not posted yet; known: notices of today
 * he has read are in the listing lines above (they may be down by then).
 */
function boardState(state, hall, reading, later = false, known = false) {
    const rank = state.guild?.membership?.rank || 'Novice';
    const b = state.guild?.boards?.[boardKey(settlementOf(state, hall), rank)];
    const up = !later && b && b.day >= today(state) ? (b.listings || []).map(id => state.quests?.[id]).filter(q => q && listedToday(state, q)) : null;
    const head = later ? `${rank} BOARD at ${placeName(state, hall)} on the day he gets there` : `TODAY'S ${rank} BOARD at ${placeName(state, hall)}`;
    if (!up) return `${head}: not confirmed by the engine${later && known ? ' (the notices listed above are of today and may be down by a later day)' : ''}. Do not describe it as empty, thin, cleared, picked over or closed, and invent no notice on it; he can read it.`;
    const unread = up.filter(q => !q.shown && !reading.has(q.id));
    if (!up.length) return `${head}: no further listings today.`;
    if (!unread.length) return null;
    const kind = (q) => q.clear ? 'Dungeon clearance' : (q.objectives || []).some(o => o.verb === 'DELIVER') ? 'delivery'
        : (q.objectives || []).some(o => o.verb === 'DEFEAT') ? 'hunt' : 'other job';
    const count = new Map();
    for (const q of up) count.set(kind(q), (count.get(kind(q)) || 0) + 1);
    const plural = { hunt: 'hunts', delivery: 'deliveries', 'Dungeon clearance': 'Dungeon clearances', 'other job': 'other jobs' };
    const kinds = [...count].map(([k, n]) => `${n} ${n > 1 ? plural[k] : k}`).join(', ');
    const read = unread.length === up.length ? 'Alaric has read none of them yet' : `${unread.length} of them not yet read by Alaric`;
    return `${head}: ${up.length} notice${up.length > 1 ? 's' : ''} posted today (${kinds}); ${read}. What an unread notice says is unknown to him until an engine READS line shows it: the board carries them, never empty, thin or picked over; name, word or invent no notice, title, client, goal or reward.`;
}

/**
 * .281 Etappe 12 Teil C (D1a): whether this turn's scene pursues a contract v2, from booked facts only: he is at one of
 * its sites or under it, a GO of this turn leads there, this turn accepts or turns it in, or his message names it.
 */
function pursuedHere(state, q, outcome, scan) {
    const places = Object.values(q.anchors || {}).map((id) => state.anchors?.[id]?.place).filter(Boolean);
    const under = (at) => typeof at === 'string' && lineage(state, at).some((x) => places.includes(x));
    return under(state.scene.at) || (outcome?.auth?.gos || []).some((g) => under(g.to))
        || !!outcome?.booked?.accepted?.includes(q.id) || !!outcome?.booked?.turnIns?.includes(q.id) || mentioned(q.title, scan);
}

export function buildContext(state, content, opts = {}) {
    const plan2 = opts.contextPlan !== false && state.meta?.runtime === 'v4';
    // .281 Gegenreview 1: flexBudget is v2's flexible budget (host.js: settings.contextBudget); the old packing (switch
    // off, every V3 campaign) keeps budget (settings.budget). A caller that gives only budget means it for either
    const budget = plan2 ? opts.flexBudget ?? opts.budget ?? DEFAULT_FLEX_BUDGET : opts.budget ?? DEFAULT_BUDGET;
    const input = opts.input || '';
    const lastReply = proseOnly(opts.lastReply).slice(-1500);
    const sceneNode = state.meta?.runtime === 'v4' && state.scene.at ? state.scene.at : state.scene.location;
    const loc = state.entities[sceneNode] || content.locations.get(sceneNode) || state.places?.[sceneNode];
    const realmId = loc?.realm || null;
    const realm = realmId ? content.factions.get(realmId)?.name || realmId : null;
    const locStatus = statusOf(state, state.scene.location);
    const v4 = state.meta?.runtime === 'v4';
    const placeSuffix = !v4 ? (state.scene.place ? ` — ${state.scene.place}` : '') : state.scene.place && normText(state.scene.place) !== normText(loc?.name || '') ? ` — ${state.scene.place}` : '';
    const sections = [];
    // .282 K11 (E8-01/03/07): mechanically relevant content left out before the packing, with its reason (the packer's own
    // drops are its diagnosis); diagnosed in both packings
    const lost = [];
    // extra (v2): the register source when it differs from the section name, and a list source's head and entries (the
    // packer may keep the first entries of a list); the text is the same in both packings
    const add = (name, text, priority, own = false, extra = null) => text && sections.push({ name, text, priority, own, tokens: estimateTokens(text), source: extra?.source || name, ...(extra?.entries ? { head: extra.head ?? '', headSep: extra.headSep ?? extra.sep ?? '\n', sep: extra.sep ?? '\n', entries: extra.entries, ...(extra.entryIds ? { entryIds: extra.entryIds } : {}) } : {}) });

    // Reserve room for the visible identities when people participate in a fight.
    const groupResolution=!!sharedFight(state.encounter) || !!opts.outcome?.ended?.xp_shares;
    const npcFight=groupResolution || Object.values(state.encounter?.combatants || {}).some(c=>state.entities[c.id]?.kind==='npc');
    if (!npcFight && !privateQuestsOf(state)) {
        const helpRule = 'FREE HELP — only Guild contracts are formal quests. NPCs may request help, offer paid work, make promises and react freely. Preserve requests, deeds, relationships and outcomes as ordinary world continuity; no private Quest acceptance, objectives, READY, turn-in, work certificate, automatic reward or Quest XP. A present NPC may voluntarily hand over a credible gift or payment now; promises/recounts are not new money.';
        const handovers = (state.credits || []).filter(x => x.gift && (x.turn === state.turn || state.scene.present.includes(x.gift.from))).slice(-4).map(x => `${x.gift.from}: ${x.gold} gold (${x.gift.why})`);
        // .281 F5a (§3.3.2): the rule text once in the rules allowance, the engine's recorded handovers as mandatory data
        if (plan2) { add('help', helpRule, 0); add('help_gifts', `RECORDED HANDOVERS (engine): ${handovers.join('; ') || 'none'}`, 0); }
        else add('help', helpRule + ' Already recorded handovers: ' + (handovers.join('; ') || 'none'), 0);
    }
    const memberIds = (state.scene.present || []).filter(id => {
        const member = state.party?.members[id];
        return member && member.mode !== 'left' && state.entities[id]?.sheet;
    });
    // .278 C-0 (Fachplan C §4.9): a V4 campaign shows its companions in one block of their own (below); the header line
    // stays a V3 campaign's
    const companions = v4 ? [] : memberIds.map(id => {
        const person = state.entities[id], weapon = person.sheet.equipment?.weapon?.name;
        return [person.name || id, person.sheet.class, weapon, state.party.members[id].mode, state.party.members[id].combat ? 'combat ready' : 'traveller'].filter(Boolean).join(' · ');
    });
    add('header', `[AVERETH ENGINE — authoritative game state, turn ${state.turn}. Numbers, rolls, positions and knowledge below are binding; narrate, never recalculate.]\n${formatClock(state.clock.minute)} | ${loc ? `${loc.name}${realm && (!v4 || normText(realm) !== normText(loc.name)) ? `, ${realm}` : ''}` : 'unknown location'}${placeSuffix} | mode: ${state.mode}${locStatus !== 'exists' && locStatus !== 'alive' ? ` | LOCATION STATUS: ${String(locStatus).toUpperCase()}` : ''}\nSetting: Western-fantasy medieval material culture with mana/high magic; letters and messengers for distance; no modern technology.${companions.length ? '\nPresent companions (actual class and equipped weapon): '+companions.join('; ') : ''}`, 0);
    // what Alaric's line carries depends on the turn: items and coin only when trade, loot or items are in play
    const itemScan = `${input} ${lastReply}`;
    const skillNamed = Object.keys(state.entities.pc.sheet?.skills || {}).some((id) => mentioned(skillOf(content, id, state)?.name || id, normText(input)));
    add('pc', pcLine(state, content, {
        combat: !!state.encounter || opts.outcome?.kind === 'combat',
        items: state.mode === 'creation' || ITEM_RE.test(itemScan) || (opts.situations || []).some((x) => x === 'trade' || x === 'loot') || namesHeld(state, content, input),
        skills: state.mode === 'creation' || !!state.encounter || opts.outcome?.kind === 'combat' || skillNamed,
    }), 0);
    if (state.mode === 'creation') add('creation', `CHARACTER CREATION — STEP ${state.creation.step}/2 in progress. Story time is frozen.${state.creation.step === 1 ? ` Base Classes: ${[...content.classes.values()].map((c) => `${c.name} (${c.favored.join('/')})`).join(', ')}.` : ''}`, 0);
    // the System answered creation without the narrator: the first story reply must not reopen the greeting's menu
    else if (state.creation?.turn != null && (v4 || state.turn === state.creation.turn + 1)) add('creation', 'CHARACTER CREATION is complete. Continue the story; never reopen class/skill selection', 0);

    const queryText = `${input} ${lastReply}`;
    const focusWords = new Set(tokenize(queryText));
    // User29 P34 (#106): the dead of the place a way of this turn leaves stay there; the reply that tells that way starts
    // here but is not here, so they are no actors of it (its arrival resets the scene: arrival.js reset_present)
    const behind = v4 && !state.encounter ? deadLeftBehind(state, opts.outcome || state.last?.outcome) : new Set();
    const others = state.scene.present.filter((id) => id !== 'pc' && state.entities[id] && !behind.has(id));
    const presentHead = v4 ? 'ACTIVE SCENE — canonical handles (use these exact handles to distinguish or target actors; card knowledge is authoritative relevant recall, not an exhaustive mind dump):' : 'PRESENT (each NPC knows ONLY what its card lists):';
    const scored = v4 && !state.encounter ? interlocutorScores(state, input, lastReply, opts.outcome || state.last?.outcome) : [];
    let focusNpcIds = scored.slice(0, 2).map((x) => x.id);
    // NPC E2-B (R6): the people known where an authorized GO of this turn goes take the slots nobody he addressed or
    // acts with before leaving holds (interlocutor score >= 400), two in all. Arch-Paket 2 (§13.5): they are no cards
    // any more but the PEOPLE OF lines of his GO (PLAYER ACTIONS, catalog.js peopleOf); their ids keep each of them
    // out of the other person channels (NOT HERE above all: they may be where he goes). Never present
    const arrival = v4 && !state.encounter && state.mode !== 'creation' && !opts.systemQuery ? arrivalPeople(state, opts.outcome, input) : null;
    let arrivalIds = [];
    if (arrival) {
        const keep = scored.filter((x) => x.score >= 400).slice(0, 2).map((x) => x.id);
        arrivalIds = arrival.ids;
        const slots = Math.min(arrivalIds.length, 2 - keep.length);
        if (slots) focusNpcIds = [...keep, ...scored.map((x) => x.id).filter((id) => !keep.includes(id))].slice(0, 2 - slots);
    }
    // .281 Etappe 11 (C-2): the people of the arrival a plan names (diagnosis, T-04)
    const arrivalPlans = arrivalIds.filter((id) => arrival?.plans?.[id]);
    // The signed line and its resolved actions already identify the party. Reserve social dossiers for dialogue.
    if (groupResolution) focusNpcIds = [];
    // Handel Stufe 1.3 (Fachplan Handel 11 §7.2: the narrator sees the merchant in focus): the book of this turn's trade
    // partners, else of the persons he speaks with, reads the counter's projections too (bookOf: stored offers and the
    // counter's engine lines, trade_input.js counterOffers); a stored offer of the same id is the record and stands once
    // (a merchant by trade, counter.js tradeOf; the Guild desk's Ankauf comes with a trade step). The turn's situation
    // profile stays as it was: only the trade lines and the price rule come
    const bookFocus = v4 && plan2 && state.mode !== 'creation' && !state.encounter ? (tradeFocus(opts).length ? tradeFocus(opts)
        : focusNpcIds.filter((id) => !['guild', null, undefined].includes(tradeOf(state, id, content)))) : [];
    const counterBook = bookFocus.flatMap((p) => counterOffers(state, content, p)).filter((o) => o.stock === 'counter' && !state.offers?.[o.id] && (o.lines || []).length);
    // .281 Etappe 8 (F5a Teil B; Fachplan F §3.3.4, Fable .279 V6/W14): "Kontextplan v2" takes every person from ONE
    // selection (knowledge.js selectPeople): perspective first, cheap features for everyone, one level of representation
    // each (no person in two of NOT HERE, NAMED, KNOWN PEOPLE, AWAY and the arrival cards), texts only for the selected.
    // The old packing (switch off) keeps its channels as they were
    const people = plan2 && state.mode !== 'creation' ? selectPeople(state, { input, lastReply, focus: focusNpcIds, arrival: arrivalIds, members: memberIds, scored }) : null;
    const compactCards = new Map(focusNpcIds.map((id) => [id, compactNpcCard(state, content, id, focusWords)]));
    const knownNames = ids => ids.map(id => state.entities[id]?.known_name ?? state.entities[id]?.name).filter(Boolean).join(', ') || 'none';
    if (focusNpcIds.length) add('npc_compact', `CURRENT INTERLOCUTORS — names Alaric knows: ${knownNames(focusNpcIds)}. Preserve recognition/experience; invitations alone authorize no movement or purchases:\n` + focusNpcIds.map((id) => compactCards.get(id)).join('\n'), 0);
    // .278 C-0 (Fachplan C §4.9, C-F5-C, C11/C12): one line per companion here with what the engine needs of them (class,
    // weapon, mode, readiness, distance, awareness) and, for one without a card of their own, a short line of their own
    // history with him (≤ 80 characters: an anchor, a turning point, the fights and the contract they shared). It replaces
    // the header's companions and their roster entries. A companion who waits elsewhere is named only when his words or
    // the last reply speak of them or of his party: where he last saw them, NOT PRESENT
    const companionBlock = v4 ? companionLines(state, content, memberIds, focusNpcIds, `${input} ${lastReply}`, people?.away) : null;
    if (companionBlock) add('companions', companionBlock.text, 0);
    if (v4 && others.length && !state.encounter) {
        const roster=others.filter(id => !memberIds.includes(id)).map(id => {
            const e=state.entities[id], position=state.scene.positions[id]?.band || 'distance unknown';
            const name = e.kind==='npc' ? (e.known_name ?? e.name) : null;
            return `${sceneHandle(state,content,id)} [${id}] ${e.kind==='npc' && !focusNpcIds.includes(id) ? (name ? '(known name: '+name+') ' : '(not introduced) ') : ''}${position}, ${state.scene.awareness[id] || 'awareness unknown'}`;
        });
        if (roster.length) add('roster','HERE NOW — '+roster.join(' · '),0);
    }
    // v2: the cards of the scene in the selection's order (the addressed and acting, then by relevance): a long scene
    // keeps its most relevant cards
    const detailOf = (people ? people.order.filter((id) => !behind.has(id)) : others).map(id => {
        const card = npcCard(state, content, id, focusWords);
        if (!focusNpcIds.includes(id)) return [id, card];
        // .281 Etappe 11 (C-3): an agenda the compact card names as their own concern is not repeated here
        const rows = card.split('\n').filter(row => (/agenda:|keeps secret:|believes\/suspects:|established ties:/.test(row) && !(/^ {2}agenda:/.test(row) && compactCards.get(id).includes('\n  own concern: '))) ||
            (/^ {2}(?:open|settled) between you:/.test(row) && !compactCards.get(id).includes('; between you: ')));
        return [id, rows.length ? `• [${id}] additional recall:\n${rows.join('\n')}` : ''];
    }).filter(([, card]) => card);
    const details = detailOf.map(([, card]) => card);
    if (details.length) add('present', [presentHead, ...details].join('\n'), 1, false, { head: presentHead, entries: details, entryIds: detailOf.map(([id]) => id) });
    else if (!others.length && state.mode !== 'creation' && !focusNpcIds.length) add('present', v4 ? 'ACTIVE SCENE: nobody besides Alaric.' : 'PRESENT: nobody besides Alaric.', 1);
    // .278 C-0: KNOWN PEOPLE is packed below with its own social share (C-F2-B)
    const continuity = people ? people.known : v4 && state.mode !== 'creation' ? npcContinuity(state, queryText) : [];
    // a companion away from him has his short line in the companion block, not a full card here
    const absent = people ? people.named : state.mode === 'creation' ? [] : namedAbsent(state, normText(queryText)).filter((id) => !(v4 && state.party?.members?.[id] && state.party.members[id].mode !== 'left'));
    const namedHead = 'NAMED, NOT PRESENT (continuity only; they are elsewhere unless the story brings them in):';
    // v2: a person named while elsewhere has this card and no KNOWN PEOPLE line besides; the card carries what that line
    // added (where Alaric last witnessed them, their status, bindings, plans and residence)
    const namedCards = absent.map((id) => npcCard(state, content, id, focusWords, { absent: true }) + (people ? witnessedRow(state, id, people.index) : ''));
    if (absent.length) add('named', `${namedHead}\n${namedCards.join('\n')}`, 2, false, { head: namedHead, entries: namedCards, entryIds: absent });
    // User29 P18 (Fachplan §6 P18): a few unused ordinary names for a new person, with the priority rule (src/v4/new_names.js)
    if (plan2 && v4 && state.mode !== 'creation') add('new_names', newNamesLine(state, content), 1);
    add('combat', combatBlock(state, content, opts), 0);
    if (state.party) add('party','PARTY AGREEMENTS (engine)\n'+partySummary(state).join('\n'),1);
    if (v4 && !npcFight && (opts.outcome?.c || opts.outcome?.auth?.c)) {
        const known = Object.values(state.quests || {}).filter(q => q.kind === 'guild_contract');
        // .287 (QUEST-06, GPT-U26-02): the hall he is in, or the one this turn's authorized way leads to (outcome.auth.gos, the
        // GO handler's own resolution): its board as the engine has it before the story tells his arrival
        const hall = hallOf(state, state.scene.at) || (opts.outcome?.auth?.gos || []).filter(g => g.hall && typeof g.to === 'string').map(g => hallOf(state, g.to)).filter(Boolean).at(-1) || null;
        const branch = settlementOf(state, hall || state.scene.at);
        const register = state.guild?.membership;
        if (register?.registered_name && register.branch === branch && hallOf(state, state.scene.at)) add('branch_register', 'Local Guild register: ' + register.registered_name + ' (available at this desk).', 0);
        // .281 Etappe 12 (R1, ENT-351): a listing only once a confirmed reading showed it to him (q.shown, board.shown), or the
        // one this turn's reading shows when the reply brings him to the hall (its conditional: arrival and reading in one
        // reply, no extra turn; the reading line says he sees none of it if the reply does not reach the hall)
        const reading = new Set((opts.outcome?.conditionals || []).filter((k) => k?.kind === 'board').flatMap((k) => k.listings || []));
        const official = [...known.filter(q => q.status === 'active' || ((q.shown || reading.has(q.id)) && listedToday(state, q) && q.source?.branch === branch)),
            ...known.filter(q => ['completed','expired','abandoned'].includes(q.status) && (q.status !== 'expired' || q.shown) && (hallOf(state, state.scene.at) || mentioned(q.title, normText(input)))).slice(-3)];
        if (hall || QUEST_RE.test(input) || known.some(q => mentioned(q.title,normText(input))) ||
            opts.outcome?.resolutions?.some(r => /^(?:quest|guild|board)\./.test(r.type))) {
            const guildRule = "OFFICIAL GUILD OFFERS — ENGINE AUTHORITY: Only [listed] contracts are selectable. Active, completed and expired offers are unavailable. Any [listed] contract stays available when an NPC takes the paper copy. With no listings invite a board reading; invent none. Private NPC jobs and rumours remain possible, clearly separate from official listings. A [listed] contract becomes Alaric's only by an ACCEPTS line of the engine; until then nobody stamps, logs or hands it to him, and nobody calls it his or active, also when he asks whether it is. Novice and Floor One are rank/depth labels, not promises of solo safety; describe only established risks, otherwise uncertainty.";
            const cap = Number.isFinite(opts.outcome?.auth?.timeCap) ? opts.outcome.auth.timeCap : content.rules.time.default_cap_min;
            const later = !hallOf(state, state.scene.at) && today({ clock: { minute: state.clock.minute + cap } }) !== today(state);
            const posted = hall ? boardState(state, hall, reading, later, official.some((q) => q.status === 'listed')) : null;
            const listing = [...official.map(q => `- ${q.id}: ${q.title} [${q.status}]`), ...(posted ? [`- ${posted}`] : [])];
            // .281 F5a (§3.3.2): the rule text in the rules allowance; the listing (mandatory) keeps its authority sentence
            if (plan2) {
                add('guild_rules', guildRule, 0);
                add('guild_authority', `OFFICIAL GUILD OFFERS (engine listing; only [listed] contracts are selectable, and one becomes Alaric's only by an ACCEPTS line of the engine):\n${listing.join('\n') || '- No official listings established.'}`, 0);
            } else add('guild_authority', `${guildRule}\n${listing.join('\n') || '- No official listings established.'}`, 0);
        }
    }

    // Build .144 (finance simplification S2, plan §6/§10.2): the one price contract of the story – the extractor reads a
    // binding price only as one total, so the narrator is told the same whenever a trade is in play here (its own
    // allowance, like the situational rules: it displaces no scene section)
    const trading = (opts.situations || []).includes('trade') || Object.values(state.offers || {}).some((o) => o.status === 'open' && !o.canon && o.at === state.scene.at)
        || (state.decisions || []).some((d) => (d.kind === 'purchase' || d.kind === 'sale') && (!d.at || d.at === state.scene.at));
    // Handel Stufe 1.3 (Fachplan Handel 11 §7.2, HF2-A): where only engine lines are open here (of the merchants in focus)
    // and he has no open trade decision, the narrator names their fixed prices; the total rule stays for captured lines
    if (v4 && plan2 && (trading || counterBook.length) && !npcFight && state.mode !== 'creation' && engineOnlyHere(state, tradeFocus(opts), counterBook)) add('price_contract', ENGINE_PRICES, 0, true);
    else if (v4 && trading && !npcFight && state.mode !== 'creation') add('price_contract', 'PRICES — a price binds only as ONE total in coin for exactly the goods or service named ("fifty-six gold for these fourteen plates", "twenty gold for the room tonight"). A price per piece, several part prices or a usual rate are talk until the trader states that total. Whoever agrees to a price says the total again, also when Alaric proposed it ("Sixty gold it is, for all fourteen plates."); a bare "Done." binds nothing. An appraisal, approval or later delivery keeps a price open until a new total is stated.'
        + (v4 && plan2 && engineAnyHere(state, tradeFocus(opts), counterBook) ? ENGINE_FIXED : ''), 0, true);

    // .185 (Z1.2; natural batch 13.11.2026, Rogue T40–T43: the innkeeper asked four times for the room paid in T39):
    // what the engine booked here that stays paid
    // Paket 1D: every service paid here and still owed, not only a bed (trade.js paidHere)
    const paid = v4 && (opts.outcome?.c || opts.outcome?.auth?.c) && state.mode !== 'creation' ? paidHere(state) : [];
    const lastReward=state.credits?.findLast(c=>c.quest && c.at===state.scene.at && state.turn-c.turn<=3 && c.turn<state.turn);
    if (lastReward) {
        const claims=Object.values(state.party?.claims || {}).filter(a=>a.source===lastReward.quest);
        const history=claims.map(a=>`${sceneHandle(state,content,a.who)}: ${formatGold(a.paid)} paid to date${heldOf(a)?', '+formatGold(heldOf(a))+' held by the Guild for them (not owed by Alaric)':''}${openOf(a)>0?', '+formatGold(openOf(a))+' outstanding'+(state.entities[a.who]?.status==='dead'?' (blocked)':''):''}`);
        add('settled_reward',`RECENT GUILD SETTLEMENT: ${lastReward.for}, ${formatGold(lastReward.gold)} already received.${history.length?' '+history.join(' · '):''}`,0);
    }
    if (paid.length) add('paid_here', `PAID HERE (booked by the engine): ${paid.map((p) => `${p.what || 'a bed here'}${p.gold !== null ? `, ${p.gold} gold` : ''} to ${anyLabel(state, content, p.by)}${p.service === 'lodging' ? '' : ' (the service itself is still owed)'}`).join(' · ')}. Settled: nobody asks for it, quotes it or charges it again; a price named now is for something else.`, 0, true);

    // Prototype C (4.3.0-c.6.6.5): the settlement around Alaric lives (crowd by time of day, everyday trades by size)
    if (v4 && !state.encounter && (opts.outcome?.auth?.c || opts.outcome?.c)) add('settlement', settlementLife(state, content), 1);
    // .281 Etappe 13 (G-K2 / I-P3; Fachplan G §7.1, Fachplan I §5.4, Beleg 04 §3, TG25): the character of the settlement
    // this turn brings him into from outside (his first visit: the full line; any later arrival: the short form) and, in
    // the first story turn, of the start city (visited by start knowledge: the short form); nothing inside a settlement.
    // An occasion line of continuity (register 'settlement_character', class K): it gives way to the mechanical context.
    // Gegenreview 2 (Nr. 15; ENT-324, Fachplan F §3.7 "höchstens 2 Anlasszeilen je Zug über B, C und G zusammen"): it is
    // one of the turn's at most two optional occasion lines, after the hint and before the motif line (occasions below)
    let settlementLine = false;
    if (v4 && !state.encounter && state.mode !== 'creation' && !opts.systemQuery && (opts.outcome?.auth?.c || opts.outcome?.c)) {
        const occasion = characterOccasion(state, content, opts.outcome);
        const line = occasion ? characterLine(state, content, occasion) : '';
        if (line) { add('settlement_character', line, 1); settlementLine = true; }
    }

    if (v4 && !state.encounter) {
        const area = lineage(state, state.scene.at).map(id => state.places[id]).find(p => p.encounter_levels);
        if (area) add('world_area', `AREA LEVELS — ${area.name}: ${area.encounter_levels.join('–')}. Fixed world default for suitable new outdoor foes, never PC scaling. Specific local populations and existing individual profiles take priority.`, 0);
        else if (lineage(state, state.scene.at).some(id => ['region', 'wilderness'].includes(state.places[id].kind)))
            add('world_area', Object.values(content.monsters.outdoor).map(profile => profile.danger).join(' '), 0);
        // Arch-Paket 3 (§13.4.5): the populations of the areas that matter now – where he is, where this turn's ways go, and
        // the areas of his active hunts
        const goals=(opts.outcome?.auth?.gos || []).filter(g=>!g.after && !g.guide && state.places[g.to] && !['unknown','false'].includes(state.places[g.to].known)).map(g=>g.to);
        const brief=plan2 && state.mode!=='creation' && !opts.systemQuery && localBrief(state,goals,input);
        if (brief) add('world_area',brief,0);
        const populations = localPops(state,goals,input);
        if (populations.length) add('world_populations', `ESTABLISHED WORLD POPULATIONS — fixed independently of Alaric; do not rescale, rename or replace them to make a contract easy. New individuals there use this supported kind, not unrelated weak wildlife. No mandatory attack or automatic spawn.\n${populations.map(p => `${state.places[p.area].name}: ${p.species}, body-plan ${p.anchor}, individual levels ${p.levels.join('-')}${p.regional ? `, typically ${p.group.join('-')}, ${p.sign}.` : '; count and risk follow the actual encounter/contract, not his level.'}`).join('\n')}`, 0);
    }

    // K3 (pilot 01 B2, .176): the equipment rules (priority 0) come where equipment is traded THIS turn: a present
    // seller's open equipment offer; or his own message speaks of buying or selling gear (never the last reply's
    // "armor" or "shield-sense") at a seller or a shop: a present person whose role a gear trade or the shop words of
    // rules.settlements name, or one with an open offer here, or the place he is at or goes to by such a name; or his
    // trade this turn (buy, sell, accepting an offer) together with such words. The first talk with a smith before any
    // offer exists is such a turn. .281 Etappe 9: the one rule (src/v4/settlement.js gearTradeTurn), unchanged, which the
    // planner's and the extractor's catalogs read too (F-P7/ENT-325)
    const gearTurn = v4 && gearTradeTurn(state, content, { input, outcome: opts.outcome });
    if (gearTurn) {
        const offers = Object.values(state.offers || {}).filter(o => o.status === 'open' && !o.bid && state.scene.present.includes(o.seller))
            // .281 Teil B (U6/B16): what is left of a lot, never a lot bought up (the old packing's RECORDED GOODS)
            .flatMap(o => o.lines.filter(l => l.kind === 'goods').map(l => [l, leftText(state, o, l, null)]).filter(([, t]) => t).map(([l, t]) => `${l.what}: ${gearText(l.profile) || 'ordinary merchandise'} · ${t}`)).slice(0, 8);
        // .281 F5a (§3.3.2): the market's rules in the rules allowance; the goods recorded here are the protected trade
        // data below (Teil B)
        if (plan2) add('gear_market', gearMarketText(content, true), 0);
        else add('gear_market', `${gearMarketText(content, true)}${offers.length ? `\nRECORDED GOODS: ${offers.join('; ')}` : ''}`, 0);
    }
    // .281 Etappe 8 (F5a Teil B; ENT-354, ENT-360, ENT-361; Fachplan F Ergänzung Wirtschaft): in a trade (the turn's
    // trade, an open offer or his open decision here, or the gear market's own turn) the trade here now is mandatory
    // data of "Kontextplan v2": the positions with what is left and their price, the counterparty, a bid as one package,
    // his limits; closed offers and bought-up positions are none of it. The old packing keeps RECORDED GOODS above
    if (plan2 && (trading || gearTurn || counterBook.length) && !npcFight && state.mode !== 'creation') {
        const lines = tradeHere(state, content, tradeFocus(opts), counterBook);
        if (lines.length) add('trade_open', `TRADE HERE NOW (the engine's record; only these can be bought or sold here now: what was bought up, sold or closed is not on offer; a price not shown is not set):\n${lines.join('\n')}`, 0);
    }

    // AP-11 (II-B Ivo I221): his question about his Guild rank gets the engine's condition of the next rank (context plan v2;
    // the old packing stays byte for byte)
    if (plan2 && v4 && state.mode !== 'creation' && RANK_ASK.test(input || '')) {
        const line = promotionLine(state, content);
        if (line) add('guild_rank', line, 0);
    }
    if (v4 && /\b(?:skill stones?|passive stones?|primers?)\b/i.test(input || '')) {
        add('learning_sources', 'LEARNING SOURCES — Guild primers are manuals for their named techniques. Teachers teach by practice. Active Skill Stones are distinct, uncommon finds from specific sources. A rumour or ordinary shop does not establish one in stock. Passive Stones are exceptionally rare and use their own progression rules. Use established offers and finds as recorded.', 1);
    }

    // hard facts about the current place, present people and anything named this turn are always shown (binding)
    const scan = normText(queryText);
    const hardHere = currentFacts(state, (f) => f.hard && f.visibility !== 'secret' && !(f.s==='pc' && f.p==='guild_rank')).filter((f) => f.s === sceneNode || f.s === state.scene.location
        || state.scene.present.includes(f.s) || mentioned(anyLabel(state, content, f.s), scan));
    const pinned = hardHere.slice(-6);
    if (hardHere.length > pinned.length) lost.push({ source: 'facts', reason: 'cap', cap: 6, dropped: hardHere.slice(0, -6).map((f) => f.id) });
    if (pinned.length) add('facts', `ESTABLISHED FACTS (binding; they change only with an in-world cause):\n${pinned.map((f) => `- ${propText(state, f, content, (id) => perspectiveLabel(state, content, id))} (since ${day(f.since.minute)}${f.source?.because ? `; cause: ${f.source.because}` : ''})`).join('\n')}`, 0);

    const activeQuests = v4 ? Object.values(state.quests).filter(q => questVisible(state, q)).filter((q) => q.status === 'active'
        || (rulesetOf(state) >= 2 && q.kind === 'private' && q.status === 'completed' && q.work && q.payout_gold !== 0 && !q.payment)) : [];
    // Prototype C (4.3.0-c.6): a hunt is proven by its contract slip, goods by the goods (src/v4/guild.js proofMemory)
    const cTurn = !!(opts.outcome?.auth?.c || opts.outcome?.c);
    // .269 (User19 T9-T11): on a detour from a journey that stopped short of its Dungeon, the contracts of that Dungeon
    // are not this scene's action: one compact line each instead of the full memory, so the chosen side matter keeps room
    const detour = v4 && state.scene.approaching && !approachingHere(state) ? state.scene.approaching : null;
    const aside = detour ? activeQuests.filter((q) => (q.dungeon || q.clear?.dungeon) === detour) : [];
    if (aside.length) add('quests_aside', `ACTIVE QUEST, NOT PURSUED IN THIS SCENE — ${aside.map((q) => `${q.title} (at ${placeName(state, detour)}, not reached)`).join('; ')}. Keep it as background only; nothing of this scene belongs to it unless the engine establishes a connection.`, 0);
    if (npcFight && activeQuests.length) add('quests', 'ACTIVE QUESTS — ' + activeQuests.map(q => q.title).join(', '), 1);
    else if (activeQuests.length > aside.length) {
        const questHead = `ACTIVE QUEST MEMORY — use this to preserve continuity, not as a word-for-word checklist. For Guild contracts only payout, active/completed status, Quest XP/credit and Guild rank mechanics are hard engine state; ${rulesetOf(state) >= 2 ? 'objectives, witnesses and verification allow credible story alternatives except physical delivery: in ruleset 2 its actual cargo transfer to the agreed recipient/place is checked by the engine; neither a signed receipt nor dropping cargo elsewhere establishes delivery. Never explain a failed transfer by inventing a container-return duty or changing recipient:' : 'objectives, witnesses and verification are story guidance and may be satisfied by credible alternatives:'}`;
        const questLines = activeQuests.filter((q) => !aside.includes(q)).map((q) => {
            // .281 Etappe 12 Teil C (D1a; Fachplan D §7.2): a contract v2 by its short line (status, objectives' state,
            // partial tier, amounts); the data of the one the scene pursues follow as scene core (contract_scene)
            if (q.kind === 'guild_contract' && isV2(q)) return contractShortLine(state, content, q);
            const progress = (q.progress || []).slice(-4).map((p) => `${p.objective}: ${p.status}`).join('; ');
            const req = q.kind === 'guild_contract'
                ? ` | desired outcome: ${huntTermsText(state, q) || `${q.desired_end_state || objectiveText(q)} | remembered work: ${objectiveText(q)}`}${progress ? ` | progress: ${progress}` : ''}${q.status === 'active' && defeatTally(state, content, q).length ? ` | defeated (engine count): ${tallyText(defeatTally(state, content, q))}` : ''}${readyText(state, content, q, { c: cTurn }) ? ` | ${readyText(state, content, q, { c: cTurn })}` : ''} | ${cTurn ? proofMemory(state, content, q) : `verification examples: ${guildProofText(q) || 'none listed'}`} | payout: ${q.payout_gold ?? 0} gold (paid only by the Guild on explicit accepted turn-in)${cTurn ? ' | these are its whole terms: no clause the story adds binds it' : ''}`
                : `${q.objectives?.length ? ` | remembered work: ${objectiveText(q)}` : ''}${rulesetOf(state) >= 2 ? ` | ${q.status}; actual job action: ${q.work?.quote || 'none recorded'}; wages: ${q.payment ? `${q.payment.gold} gold already paid` : `${q.payout_gold ?? 'unagreed'} gold not paid`}. Mere acceptance performs no work/travel. Judge only work the player actually chose and accomplished; no invented completion or wages.` : ''}`;
            const destination=state.places[q.clear?.dungeon || q.dungeon];
            const route=destination?.where && (opts.outcome?.booked?.accepted?.includes(q.id) || opts.outcome?.resolutions?.some(r=>r.type==='quest.accept') || mentioned(destination.name,scan) || opts.outcome?.auth?.gos?.some(g=>g.to===destination.id)) ? ` | known destination: ${destination.name} — ${destination.where} (existing geography; do not replace with an invented direction)` : '';
            return `- ${q.title}${req}${route}`;
        });
        const questPlay = `QUEST PLAY: only when the current scene/action is actually pursuing a nontrivial active Quest, let that Quest develop at least one causal, meaningful complication or active situation before ordinary resolution. Do not inject Quest complications into unrelated scenes merely because a Quest is active. Combat is not required.${dungeonWork(state, activeQuests)} Once the desired outcome is genuinely achieved, let the extractor store quest.ready; do not manufacture extra bureaucracy merely to satisfy a generated proof phrase.`;
        // .281 Etappe 12 Teil C (D1a; Fachplan D §7.2; Auftrag Etappe 12 "Kontextzeilen im Register"): the rules of contracts
        // v2 once per turn, only while one is active
        const v2Rules = activeQuests.some((q) => q.kind === 'guild_contract' && isV2(q)) ? `\n${CONTRACT_V2_RULES}` : '';
        // .281 F5a (§3.3.2): the memory's rule texts (how to use it, QUEST PLAY) once in the rules allowance; the
        // contracts themselves (status, payout, READY, memory) are mandatory data
        if (plan2) {
            add('quests', `ACTIVE QUEST MEMORY (engine):\n${questLines.join('\n')}`, 0);
            add('quest_rules', `${questHead.replace(/:$/, '.')}\n${questPlay}${v2Rules}`, 0);
        } else add('quests', `${questHead}\n${questLines.join('\n')}\n${questPlay}${v2Rules}`, 0);
        // the scene core: only the data of the contracts v2 this scene pursues (at or under one of its sites, a GO of this
        // turn there, this turn's acceptance or turn-in of it, or his message naming it), at most two; every other active
        // contract keeps its short line above
        const pursued = activeQuests.filter((q) => q.kind === 'guild_contract' && isV2(q) && !aside.includes(q) && pursuedHere(state, q, opts.outcome, scan)).slice(0, 2);
        if (pursued.length) {
            const entries = pursued.map((q) => contractSceneLines(state, content, q).join('\n'));
            add('contract_scene', entries.join('\n'), 1, false, { head: '', sep: '\n', entries, entryIds: pursued.map((q) => q.id) });
        }
    }

    // Patch 2: Alaric's own goals (src/v4/intents.js): a few short lines, so the story knows where he is headed
    const goals = v4 ? goalLines(state) : [];
    if (goals.length) add('goals', `ALARIC'S GOALS (his own decisions: remember them; never act, decide or move him toward them for him):\n${goals.map((g) => `- ${g.status === 'paused' ? '(paused) ' : ''}${g.text}`).join('\n')}`, 1);
    // Patch 6: the obstacles and hazards of this place (src/v4/features.js), the engine's state of them; hidden ones only
    // here, for the narrator (never to be revealed or sprung by the story: only the engine finds or springs them)
    const feats = v4 ? featuresAt(state, state.scene.at, { hidden: true }) : [];
    if (feats.length) {
        const seen = feats.filter((f) => !f.hidden).map(featureText);
        const hid = feats.filter((f) => f.hidden).map(featureText);
        add('features', [
            seen.length ? `FEATURES HERE (the engine's: their state binds; what he got past or made harmless stays so; only an engine check decides an attempt on them, and only the engine books harm): ${seen.join(' · ')}` : '',
            hid.length ? `HIDDEN HERE (he has not found them; do not reveal or spring them in the story: only his search or the engine does): ${hid.join(' · ')}` : '',
        ].filter(Boolean).join('\n'), 1);
    }
    // Patch 7: where he is in a dungeon and the ways from here (src/v4/dungeon.js): this room and its neighbours only,
    // never the whole dungeon; hidden ways for the narrator alone (only his search or the engine finds them)
    const dun = v4 ? dungeonOf(state, state.scene.at) : null;
    if (dun) {
        const ways = exitsFrom(state, state.scene.at, { hidden: true });
        // .190 (B5): and in a Living Dungeon the engine's way on, down or the end of the level (src/v4/sections.js)
        const seen = [...ways.filter((e) => !e.hidden).map((e) => exitText(state, e, { ids: false })), ...sectionExits(state, state.scene.at)];
        const hid = ways.filter((e) => e.hidden).map((e) => exitText(state, e, { ids: false }));
        const out = state.scene.at !== dun ? wayBetween(state, state.scene.at, dun) : null;
        const real = trueDungeonOf(state, state.scene.at);
        add('dungeon', [
            real ? `CURRENT DUNGEON ACTORS — ${state.scene.present.filter(id=>id!=='pc' && state.entities[id]?.kind==='creature' && state.entities[id]?.status!=='dead').map(id=>sceneHandle(state,content,id)).join(' · ') || 'none established here yet'}. Use only the current engine encounter, if supplied, for new foes; no extra combat creatures or unbooked reinforcements. Scenery, dialogue and ordinary world reactions remain free.` : '',
            real ? `DUNGEON — ${state.places[real].name} is a true Dungeon: ${dungeonText(state, real, { all: true }).replace(/^a Dungeon: /, '')}. Its Rank and theme are the world's and fixed: never fit it or its creatures to Alaric's level; what is hidden from him stays hidden until he learns it.` : '',
            `ROOMS — he is in ${roomLabel(state, state.scene.at)}. WAYS FROM HERE (the engine's; he moves only by these, or on into a part nobody has shown yet; a blocked one stays blocked until the engine says he got past what blocks it): ${seen.join(' · ') || 'none known yet'}`,
            hid.length ? `HIDDEN WAYS (he has not found them; do not reveal them by yourself: only his search finds them): ${hid.join(' · ')}` : '',
            out?.path?.length > 2 ? `WAY OUT he knows: ${out.path.slice(1).map((id) => state.places[id]?.name || id).join(' › ')}` : '',
            // Patch 8: the engine's level of a Living Dungeon (src/v4/living.js)
            ...livingLines(state, content),
        ].filter(Boolean).join('\n'), 0);
    }
    // review of Patch 7: the known Dungeons near the town he is in, only when they matter (at the Guild hall, or when
    // a Dungeon or one of them is spoken of): common knowledge here, as the Guild has them on record (final review: never
    // what the world keeps hidden or Alaric alone saw)
    const town = v4 && !dun ? settlementOf(state, state.scene.at) : null;
    const near = town ? nearDungeons(state, town, realmOf(state, town), { guild: true }) : [];
    if (near.length && (hallOf(state, state.scene.at) || /\bdungeons?\b/.test(scan) || near.some((id) => scan.includes(normText(state.places[id].name))))) {
        add('dungeon', `KNOWN DUNGEONS NEAR ${state.places[town].name.toUpperCase()} (common knowledge here; the Guild keeps records of them; the same places in every telling): ${near.map((id) => `${state.places[id].name} — ${dungeonText(state, id, { guild: true }).replace(/^a Dungeon: /, '')}${state.places[id].where ? `; ${state.places[id].where}` : ''}${state.places[id].known === 'unknown' ? ' (Alaric has not heard of it yet: someone may tell him)' : ''}`).join(' · ')}`, 2, false, { source: 'dungeons_near' });
    }
    const namedDungeons = v4 ? Object.keys(state.dungeons || {}).filter(id => state.places[id]?.name && normText(input).includes(normText(state.places[id].name))) : [];
    const dungeonQuestion = /\b(?:dungeons?|deeper|lower|floors?|levels?|guardians?|seals?)\b/i.test(input);
    const accessRoot = dun || (namedDungeons.length === 1 ? namedDungeons[0] : !namedDungeons.length && dungeonQuestion && near.length === 1 ? near[0] : null);
    const access = v4 && accessRoot ? guardianAccessLines(state, accessRoot, { floor: dun ? Math.max(1, livingFloorAt(state, state.scene.at)) : null }) : [];
    let witnessedFight=null;
    // The last fight may be outside the actual chat window even when its turn is recent.
    // Only recall a witnessed death in response to an explicit question about that person.
    if (v4 && !state.encounter && /\b(die[ds]?|killed|death|fell|starb|gestorben|tod|gefallen|getötet)\b/i.test(input || '')) {
        const lost = new Set(Object.values(state.entities).filter(e=>e.kind==='npc' && e.status==='dead'
            && e.name && mentioned(nameOf(state,e.id),normText(input))).map(e=>e.id));
        const m = state.memories.findLast(m=>m.kind==='combat' && m.turn > state.turn-(opts.recentTurns??4)
            && m.witnesses?.includes('pc') && m.who?.some(id=>lost.has(id)));
        if (m) witnessedFight='- WITNESSED FIGHT (history, not proof of the final blow): '+memoryText(state,m,null);
    }
    // relevant memories / facts / quests / threads
    const rel = retrieveRelevant(state, content, { input, lastReply, budget, pinnedIds: new Set(pinned.map((f) => f.id)), recentTurns: opts.recentTurns ?? DEFAULT_RECENT_TURNS, weights: opts.weights });
    const relHead = 'RELEVANT (retrieved from the campaign record):', relLines = rel.items.map((s) => `- ${s.item.label}`);
    if (witnessedFight) relLines.unshift(witnessedFight);
    if (relLines.length) add('relevant', `${relHead}\n${relLines.join('\n')}`, 2, false, { head: relHead, entries: relLines });
    // lore: the current realm entry + entries whose key phrases occur in this turn's text. Off when the descriptive
    // world lore comes from the narrator card's SillyTavern lorebook (docs/LOREBOOK.md): one copy, not two
    const lorePicked = opts.lore === false ? [] : pickLore(content, realmId, scan, Math.max(100, Math.floor(budget * 0.2)));
    if (lorePicked.length) add('lore', `LORE:\n${lorePicked.join('\n---\n')}`, 3, false, { head: 'LORE:', headSep: '\n', sep: '\n---\n', entries: lorePicked });
    // situational rules text (own allowance so they never crowd out scene state)
    const rulesIds = [...new Set((opts.situations || []).filter((s) => SITUATIONS.includes(s)))];
    let rulesUsed = 0;
    const rulesTexts = [];
    const rulesCap = opts.rulesBudget ?? DEFAULT_RULES_BUDGET;
    if (opts.systemQuery) {
        // just-in-time retrieval: the few rule paragraphs that answer the question (not whole entries)
        for (const para of ruleParagraphs(content, opts.systemQuery, 4, rulesetOf(state))) {
            if (rulesUsed + estimateTokens(para) > rulesCap) continue;
            rulesTexts.push(para);
            rulesUsed += estimateTokens(para);
        }
    }
    for (const id of rulesIds) {
        const t = content.narrator.situational_rules?.[id];
        if (!t || rulesUsed + estimateTokens(t) > rulesCap) continue;
        rulesTexts.push(t);
        rulesUsed += estimateTokens(t);
    }
    if (rulesTexts.length) add('rules', `RULES (situational):\n${rulesTexts.join('\n---\n')}`, 0, true);
    // Gen 3.5: the World Envelope (src/v4/envelope.js): the causal limits of this reply, nothing for a scene without them.
    // Its own allowance, like the rules and the output line: it displaces no retrieved section (memories, lore)
    if (v4 && !opts.systemQuery && opts.envelope !== false) add('envelope', envelopeBlock(state, content, { c: !!(opts.outcome?.auth?.c || opts.outcome?.c), pulse: opts.outcome?.auth?.pulse || null }), 0, true);
    if (v4) add('chronicle', chronicleLine(opts.chronicle), 0, true);
    // Kampfregie (.303): the rounds no reply has told yet, and why this one is told
    // (never in a System answer: it tells nothing, and its rounds stay untold for the next story turn)
    if (v4 && opts.combatSince && !opts.systemQuery) add('combat_since', opts.combatSince, 0, true);
    // Handel Stufe 1.7 (Fachplan Handel 11 §5.1, V3): the trades booked with a local receipt since the last told reply
    if (v4 && opts.tradeSince && !opts.systemQuery) add('trade_since', opts.tradeSince, 0, true);
    // .190 (N1): where he is, which travel this turn has and who he speaks of that is not here, at the head of the block;
    // the location sentences of the corrections it replaces are not repeated at their end
    const where = v4 && state.scene?.at && state.mode !== 'creation' ? whereLines(state, input, opts, content, people?.notHere) : null;
    if (where) add('where', where, 0, true);
    const located = /^(?:Alaric is still (?:in|at)\b|Alaric is at\b|Alaric is out in\b|Alaric remains at\b|Alaric did not voluntarily travel\b)/;
    const fixes = (opts.corrections || []).filter((c) => !where || !located.test(String(c)));
    // .282 K11 (E8-01): every current correction is mandatory (until .282 the first four, each cut at 400 characters);
    // a bound of eight lines of 600 characters, what lies beyond it named in the block and the diagnosis
    const CORRECTION_LINES = 8, CORRECTION_CHARS = 600;
    if (fixes.length) add('corrections', `CORRECTIONS (the previous reply conflicted with the engine; keep the engine's version):\n${fixes.slice(0, CORRECTION_LINES).map((c) => `- ${String(c).slice(0, CORRECTION_CHARS)}`).join('\n')}${fixes.length > CORRECTION_LINES ? `\n- (${fixes.length - CORRECTION_LINES} further corrections of the same reply not shown)` : ''}`, 0, true);
    if (fixes.length > CORRECTION_LINES || fixes.some((c) => String(c).length > CORRECTION_CHARS)) lost.push({ source: 'corrections', reason: 'bound', lines: Math.max(0, fixes.length - CORRECTION_LINES), cut: fixes.filter((c) => String(c).length > CORRECTION_CHARS).length });
    if (opts.systemQuery) {
        add('resolved', `SYSTEM QUERY (#system): ${opts.systemQuery}\nAnswer ONLY as the System (neutral, private, computer-like): no narration, no NPC reactions, story time and combat stay frozen. Use the state above, Core rules and player-known content; show formulas and arithmetic when useful; say INSUFFICIENT INFORMATION when data is missing. Never reveal hidden NPC data.`, 0);
    } else if (state.meta?.runtime === 'v4') {
        // Runtime V4: PLAYER ACTIONS (a story turn) or the V3 resolution (combat, stealth), then prose only
        const o = opts.outcome;
        // .281 Etappe 10 (Fachplan B 2E, §4.5; U5, ENT-61): an ordinary event of this turn's scene window keeps to the edge
        // of a conversation: a scene window (no leg, no pause), nobody threatening here, and someone here he is talking
        // with (interlocutorScores >= 50: named in his message, acting with him, or named in the last reply). A soft
        // addition to the window's cue line only: no exclusion of PULSE, no other chance, no conversation state; a danger
        // may interrupt (its line stays as it is)
        const pw = o?.kind === 'v4' ? o.auth?.pulse : null;
        const talk = !!pw?.open && pw.exposure === 'scene' && !state.encounter && !(state.scene.threats || []).length
            && !state.scene.present.some((id) => state.entities[id]?.kind === 'creature' && state.entities[id].status !== 'dead' && state.entities[id].threat !== false)
            && scored.some((x) => x.score >= 50);
        add('resolved', [o ? (o.kind === 'v4' ? outcomeBlock(state, content, o, { talk }) : `RESOLVED THIS TURN (binding):\n${outcomeBlock(state, content, o, { v4: true, hudSpeech:opts.hudSpeech })}`) : '', ...access].filter(Boolean).join('\n'), 0);
        // .281 Etappe 10 (Fachplan B 2F; ENT-324): the turn's optional occasion lines (the hint slot), continuity after the
        // booked PULSE fact above; switch settings.hintSlot off: no hint line (src/v4/hint_slot.js occasionLines).
        // Gegenreview 2 (Nr. 15): the settlement character line above takes one of the two; the motif line gives way first
        const occasions = o?.kind === 'v4' ? occasionLines(o, { on: opts.hintSlot !== false, room: settlementLine ? 1 : 2 }) : [];
        if (occasions.length) add('occasions', occasions.join('\n'), 1, false, { entries: occasions, sep: '\n' });
        if (state.mode !== 'creation') add('report', V4_OUTPUT_LINE, 0, true);
    } else {
        add('resolved', opts.outcome ? `RESOLVED THIS TURN (binding):\n${outcomeBlock(state, content, opts.outcome, {hudSpeech:opts.hudSpeech})}` : '', 0);
        add('report', reportInstruction(content, reportKeys(state, content, { outcome: opts.outcome, scan: `${input} ${lastReply}` })), 0, true);
    }

    // .281 F5a (§3.3.3): the situation profile from the booked turn alone (outcome, the engine's situations and offers, the
    // state, the interlocutor score >= 400 of an addressed or acting person); a Guild command makes it a Guild turn, the
    // hall alone only when nobody is addressed
    if (plan2) return packV2(state, content, sections, {
        budget, rulesCap, opts, continuity, compactCards, companionBlock, focusNpcIds, arrivalIds, arrivalPlans, people, lost,
        profile: situationProfile({
            systemQuery: !!opts.systemQuery,
            combat: !!state.encounter,
            trading: trading || (opts.outcome?.resolutions || []).some((r) => ['trade', 'offer.accept', 'offer.decline'].includes(r.type) && r.status !== 'refused'),
            travel: (opts.outcome?.auth?.gos || []).length > 0 || arrivalIds.length > 0,
            guild: (opts.outcome?.resolutions || []).some((r) => /^(?:quest|guild|board)\./.test(r.type)) || (!scored.some((x) => x.score >= 400) && !!hallOf(state, state.scene.at)),
            talk: scored.some((x) => x.score >= 400),
            explore: !!dun || !!opts.outcome?.auth?.roam,
            rest: !!opts.outcome?.auth?.rest,
        }),
    });

    // pack by priority under budget (priority 0 always kept; sections with their own allowance don't count)
    let used = sections.filter((s) => s.priority === 0 && !s.own).reduce((a, s) => a + s.tokens, 0);
    if (v4 && state.mode !== 'creation' && !state.encounter && !opts.systemQuery) {
        const allowance = Math.min(215, Math.floor(budget * 0.16), budget - used);
        add('private_recall', privateRecall(state, opts.outcome, allowance), 0.5);
    }
    // .278 C-0 (Fachplan C §5.1, C-F2-B, ENT-137, T-01): the people he knows who are not here (KNOWN PEOPLE) take a social
    // share of their own, by the situation, never a new must-have section: none in a fight; the orientation of 180 tokens
    // or 13 % of the budget; half again in a personal conversation (someone he speaks to by name or acts with); never more
    // than the room the engine's must-haves, his own recall and the scene's own sections of priority 1 (ACTIVE SCENE, the
    // party, the settlement, quests, goals) leave: it displaces none of them, only retrieved text (named, relevant, lore)
    // as before. What did not fit is named in the diagnosis
    const social = { allowance: 0, used: 0, entries: [], dropped: [] };
    if (continuity.length) {
        const conversation = scored.some((x) => x.score >= 400);
        const base = Math.min(180, Math.floor(budget * 0.13));
        const recall = sections.find((x) => x.name === 'private_recall')?.tokens || 0;
        const scene = sections.filter((x) => x.priority === 1).reduce((n, x) => n + x.tokens, 0);
        social.allowance = state.encounter || opts.systemQuery ? 0 : Math.max(0, Math.min(conversation ? Math.round(base * 1.5) : base, budget - used - recall - scene));
        const head = KNOWN_PEOPLE_HEAD;
        let t = estimateTokens(head);
        const kept = [];
        for (const x of continuity) {
            const n = estimateTokens(x.text) + 1;
            if (t + n <= social.allowance) { kept.push(x); t += n; social.entries.push(x.id); } else social.dropped.push(x.id);
        }
        // priority 1 as until .277, added after the scene's own sections of priority 1: packed after them
        if (kept.length) { add('npc_continuity', `${head}\n${kept.map((x) => x.text).join('\n')}`, 1); social.used = t; }
    }
    const kept = new Set(sections.filter((s) => s.priority === 0));
    for (const s of sections.filter((x) => x.priority > 0).sort((a, b) => a.priority - b.priority)) {
        if (used + s.tokens <= budget) { kept.add(s); used += s.tokens; }
    }
    // .281 F0 (Fachplan F §10.3, ENT-340): the local register line (branch_register) was packed and counted, never written.
    // .281 F5a (§3.3.1): the order is the source register's (src/context_sources.js LEGACY_ORDER), not a second list
    const final = LEGACY_ORDER.map((n) => sections.find((s) => s.name === n && kept.has(s))).filter(Boolean);
    const text = final.map((s) => s.text).join('\n\n');
    const describe = section => ({ name: section.name, tokens: section.tokens, own: section.own,
        npcIds: Object.values(state.entities).filter(e => e.kind === 'npc' && section.text.includes(e.id)).map(e => e.id) });
    return { text, sections: final.map(({ name, tokens }) => ({ name, tokens })), dropped: sections.filter((s) => !kept.has(s)).map((s) => s.name), tokens: estimateTokens(text),
        diagnostics: { v: 1, budget, rulesBudget: rulesCap, tokens: estimateTokens(text), budgetedTokens: used,
            overflow: Math.max(0, used - budget), separateTokens: final.filter(x => x.own).reduce((n,x) => n+x.tokens,0), focusNpcIds,
            ...(arrivalIds.length ? { arrivalNpcIds: arrivalIds } : {}), ...(arrivalPlans.length ? { arrivalPlans } : {}),
            // .278 C-0 (Fachplan C §9.1 0.10): what of each person the narrator got (their card's social rows, the
            // companion block's), the social share of KNOWN PEOPLE and who of it did not fit
            ...(v4 ? { social: { ...social, cards: Object.fromEntries([...compactCards].map(([id, text]) => [id, socialRows(text)])), ...(companionBlock ? { companions: companionBlock.fields } : {}) } } : {}),
            delivered: final.map(describe), dropped: sections.filter(x => !kept.has(x)).map(describe), ...(lost.length ? { lost } : {}) } };
}

const KNOWN_PEOPLE_HEAD = 'KNOWN PEOPLE — narrator continuity, not local presence or shared NPC knowledge. Preserve established history; a new predicament needs a new cause, never replay an old rescue. Use existing identities; fuller names do not create new people:';

/**
 * .281 Etappe 8 (F5a, Fachplan F §3.3): Kontextplan v2. The sections of the turn, packed by the source register
 * (src/context_sources.js packPlan) for the turn's situation profile. What the old packing gave its own social share
 * (KNOWN PEOPLE, his private recall) is an ordinary continuity source here: the profile's quota protects it from
 * starvation (§3.8: the social share gives way to the quotas). Every section or entry left out is named with its reason.
 */
function packV2(state, content, sections, { budget, rulesCap, opts, continuity, compactCards, companionBlock, focusNpcIds, arrivalIds, arrivalPlans = [], people, profile, lost = [] }) {
    const add = (name, text, priority, extra = null) => text && sections.push({ name, text, priority, own: false, tokens: estimateTokens(text), source: name, ...(extra || {}) });
    if (state.mode !== 'creation' && !state.encounter && !opts.systemQuery) add('private_recall', privateRecall(state, opts.outcome, Math.min(215, Math.floor(budget * 0.16))), 0.5);
    // .281 Teil B: the shared selection gave KNOWN PEOPLE only people with no other representation (a companion away has
    // his AWAY line, C-0/ENT-140; an arrival its card; one named while elsewhere the NAMED card), in rank order
    if (continuity.length) {
        const entries = continuity.map((x) => x.text);
        add('npc_continuity', `${KNOWN_PEOPLE_HEAD}\n${entries.join('\n')}`, 1, { head: KNOWN_PEOPLE_HEAD, headSep: '\n', sep: '\n', entries, entryIds: continuity.map((x) => x.id) });
    }
    const packed = packPlan(sections, { profile, budget, rulesBudget: rulesCap, estimate: estimateTokens });
    const at = (s) => REGISTER.get(s.source)?.index ?? REGISTER.get('resolved').index - 0.5; // unregistered: kept, diagnosed
    const final = [...packed.kept.keys()].sort((a, b) => at(a) - at(b));
    // .282 K11 (E8-06/E9-04): a person the selection gave a NAMED card that the packing could not deliver (its cap or the
    // budget) is not lost: a short stand-in with the id, the absence, and what the card carried of learning, possession
    // and role in one line, outside the flexible budget and diagnosed
    const namedSec = sections.find((s) => s.source === 'named');
    const namedKept = namedSec ? (packed.kept.get(namedSec)?.count ?? (packed.kept.has(namedSec) ? (namedSec.entryIds || []).length : 0)) : 0;
    const standIn = (namedSec?.entryIds || []).slice(namedKept).map((id) => {
        const e = state.entities[id];
        const role = truth(state, id, 'occupation').find((f) => (f.visibility || 'public') === 'public')?.o || lookOf(e) || null;
        // possession only where it is his matter: a thing of an active contract of his that they hold (no hidden inventory)
        const holds = Object.values(state.objects || {}).filter((o) => o.holder?.entity === id && (o.for_quests || []).some((q) => state.quests?.[q]?.status === 'active')).slice(0, 2).map((o) => o.name);
        const teaches = Object.values(state.growth?.goals || {}).some((g) => g.source?.who === id) ? 'teaches him' : null;
        return `- ${knownLabel(e) || role || 'someone he met'} [${id}] — NOT PRESENT (elsewhere; their card did not fit)${[role, teaches, holds.length ? `holds ${holds.join(', ')}` : null].filter(Boolean).length ? `: ${[role, teaches, holds.length ? `holds ${holds.join(', ')}` : null].filter(Boolean).join('; ')}` : ''}`;
    });
    const text = [...final.map((s) => packed.kept.get(s).text), ...(standIn.length ? [`NAMED, NOT PRESENT (short):\n${standIn.join('\n')}`] : [])].join('\n\n');
    const klasse = (s) => packed.classOf.get(s);
    const describe = (s, tokens = s.tokens, t = s.text) => ({ name: s.source, tokens, own: ['P', 'R'].includes(klasse(s)), klasse: klasse(s),
        npcIds: Object.values(state.entities).filter(e => e.kind === 'npc' && t.includes(e.id)).map(e => e.id) });
    const whole = packed.dropped.filter((d) => !d.partial);
    const kp = sections.find((s) => s.source === 'npc_continuity');
    const kpKept = kp ? packed.kept.get(kp)?.count ?? (packed.kept.has(kp) ? continuity.length : 0) : 0;
    const social = { allowance: kp && !whole.some((d) => d.section === kp && d.reason === 'profile') ? packed.diag.continuity.quota : 0, used: kp && packed.kept.has(kp) ? packed.kept.get(kp).tokens : 0,
        entries: continuity.slice(0, kpKept).map((x) => x.id), dropped: continuity.slice(kpKept).map((x) => x.id) };
    // .281 Teil B (Kanon C-F2-B, ENT-137): the social share stays the orientation inside the new budget: none in a fight
    // or a #system answer, 180 tokens or 13 % of the flexible budget, half again in a personal conversation. A guide
    // (the quota above packs), named in the diagnosis with what KNOWN PEOPLE used beyond it; nothing is cut by it
    const orientation = state.encounter || opts.systemQuery ? 0 : Math.round(Math.min(180, Math.floor(budget * 0.13)) * (profile === 'talk' ? 1.5 : 1));
    Object.assign(social, { orientation, over: social.used > orientation });
    const tokens = estimateTokens(text);
    return { text, sections: final.map((s) => ({ name: s.source, tokens: packed.kept.get(s).tokens })), dropped: whole.map((d) => d.section.source), tokens,
        diagnostics: { v: 2, plan: 'v2', profile, budget, rulesBudget: rulesCap, tokens, budgetedTokens: packed.diag.flexible,
            overflow: Math.max(0, packed.diag.flexible - budget), separateTokens: packed.diag.mandatory.tokens + packed.diag.rules.tokens,
            mandatory: packed.diag.mandatory, rules: packed.diag.rules, scene: packed.diag.scene, continuity: packed.diag.continuity,
            provider: PROVIDER, ...(packed.diag.overCap.length ? { overCap: packed.diag.overCap } : {}), ...(packed.diag.unregistered.length ? { unregistered: packed.diag.unregistered } : {}),
            focusNpcIds, ...(arrivalIds.length ? { arrivalNpcIds: arrivalIds } : {}), ...(arrivalPlans.length ? { arrivalPlans } : {}),
            // .281 Teil B (Fachplan F §3.3.4): the one person selection: each person's level and source, and why (ids only)
            ...(people ? { people: people.people } : {}),
            social: { ...social, cards: Object.fromEntries([...compactCards].map(([id, t]) => [id, socialRows(t)])), ...(companionBlock ? { companions: companionBlock.fields } : {}) },
            delivered: final.map((s) => describe(s, packed.kept.get(s).tokens, packed.kept.get(s).text)),
            dropped: packed.dropped.map((d) => ({ ...describe(d.section), reason: d.reason, ...(d.partial ? { partial: true, entries: d.entries } : {}) })),
            // .282 K11 (E8-07): each capped source as a limit (its register cap: entries beyond it are dropped and named
            // above) or a guide (the social orientation: diagnosed, never a cut); what was lost before the packing
            caps: [...new Set(sections.map((s) => s.source))].filter((src) => REGISTER.get(src)?.kappe).map((src) => ({ source: src, kind: 'limit', ...REGISTER.get(src).kappe }))
                .concat([{ source: 'npc_continuity', kind: 'guide', orientation }]),
            ...(standIn.length ? { standIn: (namedSec.entryIds || []).slice(namedKept) } : {}),
            ...(lost.length ? { lost } : {}) } };
}

/**
 * Retrieval keys for the host's lorebook (the "Lore Bridge"): the current realm and the current location by name, so
 * their World Info entries activate even when no recent message names them. Keys only, never engine state.
 */
export function loreKeys(state, content) {
    const sceneNode = state.meta?.runtime === 'v4' && state.scene.at ? state.scene.at : state.scene.location;
    const loc = state.entities[sceneNode] || content.locations.get(sceneNode) || state.places?.[sceneNode];
    const realmId = loc?.realm || null;
    const keys = [content.factions.get(realmId)?.name, state.meta?.runtime === 'v4' ? loc?.name || null : content.locations.has(state.scene.location) ? loc.name : null];
    // livetest 21.10.2026: inside a site of a town (its Guild hall) the bridge named the site only, never the town, so
    // the town's entries (its seed) never activated there; the town is named as well, the site stays (its entries)
    const town = state.meta?.runtime === 'v4' && sceneNode !== state.scene.location ? state.places?.[state.scene.location]?.name : null;
    if (town) keys.splice(1, 0, town);
    return [...new Set(keys.filter(Boolean))];
}

// Situational fact-report schema (Runtime V3): the parser accepts every key on every turn, but the prompt lists only
// the keys that can matter now — the full list cost ~800 tokens on every turn, including combat rounds.
const STORY_KEYS = ['time', 'place', 'location', 'forced_by', 'new', 'enter', 'leave', 'position', 'aware', 'concealed', 'facts', 'learn', 'believe', 'attitude', 'memory', 'items', 'coin', 'threads', 'combat'];
const COMBAT_KEYS = ['time', 'new', 'enter', 'leave', 'concealed', 'facts', 'memory', 'combat', 'intent'];
const QUEST_RE = /\b(?:quests?|jobs?|bills?|bount\w*|contracts?|guild|board|notices?|postings?|rewards?|tasks?|commissions?|hire\w*|work)\b/i;
const REST_RE = /\b(?:rest\w*|sleep\w*|eat\w*|meal|drink\w*|heal\w*|bandag\w*|potion|tend\w*|camp\w*|inn)\b/i;

/** The report keys this turn can use: none in character creation, the combat set while a fight runs, else story. */
export function reportKeys(state, content, { outcome = null, scan = '' } = {}) {
    if (state.mode === 'creation' || String(outcome?.kind || '').startsWith('creation')) return [];
    if (state.encounter && !outcome?.ended) return COMBAT_KEYS;
    const keys = [...STORY_KEYS];
    const quests = Object.values(state.quests).filter(q => questVisible(state, q)).some((q) => q.status === 'offered' || q.status === 'active');
    if (quests || QUEST_RE.test(`${scan} ${state.scene.place || ''}`)) keys.push('quests');
    const s = state.entities.pc?.sheet;
    const dv = s ? deriveCharacter(s, content) : null;
    if (REST_RE.test(scan) || (dv && (s.hp < dv.maxHp || s.mp < dv.maxMp || s.sta < dv.maxSta))) keys.push('recover');
    if (outcome?.kind === 'narrative' && outcome.check_die) keys.push('check');
    if ((state.pending_combat || []).length) keys.push('intent');
    return keys;
}

export function reportInstruction(content, keys = Object.keys(content.narrator.report.keys)) {
    const r = content.narrator.report;
    if (!keys.length) return 'FACT REPORT: end the reply with <avereth>{}</avereth> (character creation: nothing to report).';
    const all = r.keys;
    const listed = Object.keys(all).filter((k) => keys.includes(k));
    // the last line before generation (Test 5 run: without the Megumin <Blocks> duty at the end, 6 of 9 replies had none)
    return `FACT REPORT: ${r.instruction}\n${listed.map((k) => `${k}: ${all[k]}`).join(' | ')}${listed.includes('new') && listed.includes('aware') ? `\nExample: ${r.example}` : ''}\nEnd EVERY reply with <avereth>{…}</avereth>, {} if nothing new.`;
}

/** Deterministic salience from this input and existing shared records, independent of present-array order. */
function interlocutorScores(state, input, lastReply, outcome) {
    const actionIds=new Set();
    const scan=(value,depth=0)=>{ if(depth>5 || value==null) return; if(typeof value === 'string') { if(state.entities[value]?.kind === 'npc') actionIds.add(value); } else if(typeof value === 'object') Object.values(value).forEach(v=>scan(v,depth+1)); };
    scan(outcome?.auth); scan(outcome?.resolutions);
    const words = new Set(tokenize(input));
    return state.scene.present.filter(id => state.entities[id]?.kind === 'npc' && statusOf(state,id) !== 'dead')
        .map(id => {
            const e=state.entities[id], moments=sharedMoments(state,id), last=moments.at(-1);
            const named=mentioned(e.name || '', normText(input));
            const recent=mentioned(e.name || '', normText(lastReply));
            const hits=moments.slice(-3).reduce((n,m)=>n+tokenize(m.text).filter(w=>words.has(w)).length,0);
            // .278 C-0 (Fachplan C §4.5, C7-A): a tie is settled by how much the person matters (salience) and their latest
            // personal moment with him, not by the last fight report; only then by id
            const own=moments.filter(m=>personalMoment(m,id)).at(-1);
            return {id,score:(named?1000:0)+(actionIds.has(id)?400:0)+(recent?50:0)+Math.min(30,hits), minute:last?.minute ?? -1, salience:salience(state,id), personal:own?.minute ?? -1};
        }).filter(x=>x.score>0 || x.minute>=0 || state.scene.present.filter(id=>state.entities[id]?.kind === 'npc').length===1).sort((a,b)=>b.score-a.score || b.salience-a.salience || b.personal-a.personal || b.minute-a.minute || a.id.localeCompare(b.id));
}
/**
 * NPC E2-B (R6): the people known at the place the turn's last GO goes to, when that GO is authorized and no GO of the
 * turn stops on the way: only outcome.known_at[seq] (never a person not offered there), alive and not here; ranked
 * named in his message > open agreement with Alaric > meaningful shared memory > latest meeting, ties by id.
 */
export function arrivalPeople(state, outcome, input = '') {
    if (outcome?.kind !== 'v4') return null;
    // .278 B1 (K-4): no arrival card where a halt on the road stops him short (a passing event keeps it)
    // .282 K8 (GPT-281-E13-02): the place the ordered chain of his reachable steps ends at (settlement.js arrivalChain: a
    // halt or a refusal ends it where it stands), never the message's last GO alone
    const step = arrivalChain(outcome).filter((g) => g.to).at(-1);
    if (!step) return null;
    const last = { seq: step.seq };
    const offered = outcome.known_at?.[String(last.seq)] || [];
    // .281 Etappe 11 (C-2, Fachplan C §4.6, §8.2; ENT-91): the people who said they would be at the destination now
    // (knowledge.js plansAt, at the clock of this turn: the reply books the time of the way): a plan prefers ONE of its
    // people – the first of them who is not here and not of his party – and never makes anyone present (NOT YET SHOWN).
    // .281 Gegenreview 2 (known limit): the window is read at his setting off, not at his arrival. The minute he arrives
    // is not known before the reply (the story tells the way's time, the engine books it within its floor and cap,
    // world.js bookRoadTime): a plan whose window opens on the way is not named, one that closes on the way still is
    const party = new Set(Object.values(state.party?.members || {}).filter((m) => m.mode !== 'left').map((m) => m.who));
    const planned = new Map();
    for (const p of step?.to ? plansAt(state, step.to, state.clock?.minute ?? 0) : []) {
        const one = p.who.find((x) => !state.scene.present.includes(x) && !party.has(x) && !planned.has(x));
        if (one) planned.set(one, p.thread);
    }
    if (!step?.name || (!offered.length && !planned.size)) return null;
    const words = normText(input);
    const rank = (id) => {
        const e = state.entities[id];
        const met = memoriesOf(state, id).filter((m) => (m.who || []).includes('pc') || (m.witnesses || []).includes('pc'));
        // .278 C-0 (C7-A): after a name of his message and an open agreement, how much the person matters (salience)
        // .281 C-2: a plan for this place now comes right after a name of his message
        return [mentioned(e.name || '', words) ? 1 : 0, planned.has(id) ? 1 : 0, agreementsWith(state, id).open.length ? 1 : 0, salience(state, id), sharedMoments(state, id).length ? 1 : 0, met.at(-1)?.minute ?? -1];
    };
    const ids = [...new Set([...offered, ...planned.keys()])].filter((id) => state.entities[id]?.kind === 'npc' && statusOf(state, id) !== 'dead' && !state.scene.present.includes(id))
        .map((id) => ({ id, r: rank(id) }))
        .sort((a, b) => a.r.reduce((d, x, i) => d || b.r[i] - x, 0) || a.id.localeCompare(b.id)).map((x) => x.id);
    const plans = Object.fromEntries(ids.filter((id) => planned.has(id)).map((id) => [id, planned.get(id)]));
    return ids.length ? { place: step.to, name: step.name, ids, ...(Object.keys(plans).length ? { plans } : {}) } : null;
}
/** .200 (B1): only a compact head selects whole E3 fields; detail cards keep their complete, original order. */
function compactNpcHead(identity, fields, tail, focusWords, arriving) {
    const suffix = arriving ? '; NOT YET SHOWN' : '';
    const limit = COMPACT_ROW_LIMIT - suffix.length;
    const cap = text => text.length > limit ? text.slice(0, limit - 1) + '…' : text;
    const formatted = fields.map(({ key, value }) => ({ value, text: `; ${key}: ${value}` }));
    const all = identity + formatted.map(f => f.text).join('');
    // Keep the historical identity cap; never shorten an identity to make room for an E3 field.
    if (identity.length >= limit) return cap(all + tail) + suffix;
    let head = all;
    if (all.length > limit) {
        const scored = formatted.map((f, index) => ({ ...f, index,
            hits: new Set(tokenize(f.value).filter(w => focusWords.has(w))).size }));
        scored.sort((a, b) => b.hits - a.hits || a.index - b.index);
        head = identity;
        for (const f of scored) if (head.length + f.text.length <= limit) head += f.text;
    }
    // An exactly fitting field must not lose its last character to the appearance's ellipsis.
    return (head.length === limit ? head : cap(head + tail)) + suffix;
}

function compactNpcCard(state, content, id, focusWords, { arriving = false, plan = null } = {}) {
    const rows=npcCard(state,content,id,focusWords,{ absent: arriving, compact: true }).split('\n');
    // Whole fields are selected before shortening: identity and shared memory cannot be displaced by appearance.
    const cap=(text,n)=>text.length>n?text.slice(0,n-1)+'…':text;
    const head = rows[0];
    const find = (key) => rows.find((r) => r.trimStart().startsWith(key));
    // NPC E2-B (R8): the agreement with Alaric rides on the attitude row (shortened first, left out below 40 characters;
    // the detail card keeps it); the two other fields are the first of last meaningful → knows → also remembers
    let toward = find('toward Alaric:');
    const agreed = toward && state.entities[id]?.kind === 'npc' ? agreementText(agreementsWith(state, id)) : null;
    const room = toward ? COMPACT_ROW_LIMIT - toward.length - '; between you: '.length : 0;
    if (agreed && room >= 40) toward = `${toward}; between you: ${cap(agreed, room)}`;
    // .278 C-0 (Fachplan C §4.5, §5.1): at most five lines: the head, toward Alaric, then three of what they lived through
    // together (its own longer cap), the latest personal moment, what the person knows, what else this turn's words recall
    // .281 Etappe 11 (C-1, §4.5): the person's regard comes first of the three (field 3 of the plan's order)
    // .281 Etappe 11 (C-2, §4.6): an arrival card names the plan that brings them to mind first, its time ahead of its words
    const said = plan ? `  plan (${planWhen(plan)}): ${plan.text}` : null;
    // .281 Etappe 11 (C-3, §4.8, §4.5 field 7): their own concern (never a secret one) only where room is left
    const concern = state.entities[id]?.kind === 'npc' ? ownConcern(state, id) : null;
    const recall = [said, ...['regard:', 'shared with Alaric:', 'last personal:', 'last meaningful:', 'knows:', 'also remembers:'].map(find), concern ? `  own concern: ${concern.o}` : null].filter(Boolean).slice(0, 3);
    return [head, ...[toward, ...recall].filter(Boolean).map((r) => cap(r, r.trimStart().startsWith('shared with Alaric:') ? 214 : COMPACT_ROW_LIMIT))].join('\n');
}

/**
 * .190 (stage 4D, N1): WHERE (his place and the places the last reply told that he never reached), TRAVEL THIS TURN (the
 * steps the engine authorized, or none), NOT HERE (known people his message speaks to or of who are elsewhere).
 */
/**
 * .269 (User19 T9-T11): an interrupted journey to a Dungeon, told apart from where he is and what he now does: the
 * goal not reached, the stop it ended at, and on a detour that this place is his own side way. Continuing later stays
 * his choice; no way into the Dungeon from here is established unless the engine has one.
 */
function journeyLine(state, here) {
    const goal = state.scene.approaching;
    if (!goal || !state.places?.[goal]) return '';
    const name = placeName(state, goal);
    if (approachingHere(state)) return `JOURNEY — on his way to ${name}, not reached yet; he stopped here.`;
    const stop = state.scene.approaching_at && state.places?.[state.scene.approaching_at] ? placeName(state, state.scene.approaching_at) : null;
    return `JOURNEY — his journey to ${name} stopped${stop ? ` at ${stop}` : ''} and ${name} is not reached. ${here.charAt(0).toUpperCase() + here.slice(1)} is a side way he chose himself; what happens here is this side matter, not ${name}. No way from here into ${name} is established. Going on to ${name} later is his choice.`;
}

/**
 * Mechanik-Naturtest B-01 (travel_time_flat, Phase 1: 5 turns in 4 runs; M1-C-31006 #4 "half a day's walk" to Marrowfen,
 * booked 09:00 → 10:15, told "the sun stood past noon"): the World books the fixed time of each way he takes to a place
 * he knows (arrival.js arrivalFloor: 15 minutes within a settlement or area, 60 elsewhere), and the narrator was told no
 * duration, so the story's light and the clock parted and never met again. The time of the ways still open (a coupled
 * way is booked already and the head's clock shows it), the same sum the World books; a halt on the way books less.
 */
function wayTimeLine(state, content, outcome) {
    if (!outcome?.auth?.c || !Number.isFinite(state.clock?.minute)) return '';
    let from = state.scene.at, minutes = 0;
    for (const g of outcome.auth.gos || []) {
        if (g.booked) continue;
        if (g.halt || g.nearby || typeof g.to !== 'string' || !state.places?.[g.to] || dungeonOf(state, g.to) || trueDungeonOf(state, g.to) || dungeonOf(state, from)) return '';
        if (g.to !== from) minutes += arrivalFloor(state, content, from, g.to);
        from = g.to;
    }
    if (!minutes) return '';
    return `WAY TIME — the engine books ${minutes} minutes on the road for this way: he arrives at about ${formatClock(state.clock.minute + minutes).replace(/^Day \d+, /, '')}. Let the way's length and the light match it.`;
}

function whereLines(state, input, opts, content, notHere = null) {
    const here = placeName(state, state.scene.at);
    const town = state.scene.location && state.places?.[state.scene.location]?.name;
    const threshold = thresholdSlot(state);
    const roster = threshold && encounterRoster(state,threshold);
    const steps = (opts.outcome?.actions || []).map((a) => String(a).replace(/^\d+\.\s*/, '')).filter((a) => /^(?:GOES|CONTINUES|RETURNS|DEPARTS)\b/.test(a)).map((a) => a.split(' (')[0]);
    const words = ` ${normText(input || '').replace(/[^a-z0-9' ]+/g, ' ')} `;
    // .281 Etappe 8 (F5a Teil B, Fachplan F §3.5): in v2 the shared person selection names them (notHere): only people
    // Alaric knows by a name, by that name, never a companion (his AWAY line) or an arrival (its card); until .280 (and
    // with the switch off) the true name of anyone a word of whose true name his message holds
    const absent = notHere ? notHere.map((id) => ({ ...state.entities[id], name: knownLabel(state.entities[id]) }))
        : Object.values(state.entities || {}).filter((e) => e.kind === 'npc' && e.name && e.status !== 'dead' && !state.scene.present.includes(e.id)
            && normText(e.name).split(' ').filter((w) => w.length >= 4).some((w) => words.includes(` ${w} `))).slice(0, 3);
    // .282 K5 (E8-05): where Alaric can place them: the place the record has them at only when it is one he knows of
    // (where he left them, or one reported to him); never a place of the world he has not learned of. The last place he
    // witnessed them is their card's (knowledge.js witnessed), not a second line here
    const lastPlace = (e) => {
        const p = e.at && state.places?.[e.at];
        return p && p.known !== 'unknown' ? placeName(state, e.at) : null;
    };
    const frame = opts.outcome?.auth?.continuation;
    const ordinary = ordinaryChoice(state,input,frame);
    // Arch-Paket 3 (§13.4.3): his search (its SEARCHES or FINDS line) may take him to a new place of the area the story shows
    // him go into (place.reported alaric_here); the WHERE head does not keep him in place against it
    const searchLine = (opts.outcome?.extra || []).some((l) => /^SEARCHES — /.test(String(l)));
    const search = searchLine || (opts.outcome?.resolutions || []).some((r) => r.type === 'activity' && r.reason === 'ordinary trade');
    const unbooked = search ? `his search from ${here} may end where its SEARCHES or FINDS line under PLAYER ACTIONS says; otherwise he keeps his established place`
        : ordinary?.assisted ? `he asks to be carried: ${ordinary.choice}. If an available helper agrees and can reach the destination, carry it out as voluntary assistance`
        : frame === 'stay' ? `he stays at ${here} as requested`
        : frame && frame !== 'local' ? `chosen continuation: ${frame.choice}; ${frame.with ? 'only if '+entityLabel(state,frame.with)+' agrees; ' : ''}${frame.after ? 'only once '+frame.after+' is fulfilled; ' : ''}no trip is booked yet`
            : !frame && ordinary ? `carry out the local movement he chose: ${ordinary.choice}. Keep the established site for furniture and ordinary steps within it`
            : !frame ? `no booked route from ${here}; this turn has no continuation assessment. Keep his established place unless actually displaced by an external cause`
            : `no booked route from ${here}. Ordinary movement within the present site may follow the current choice. Directions alone, an invitation, refusal or a deferred plan keeps him here. Actual external displacement remains possible`;
    // Fachplan Reise/Ort/Szene §4.9 (E1): the last reply's turn end names what he did not get to and bridges to where he is
    const bridge = opts.lastEnd ? endBridge(opts.lastEnd, state) : null;
    return [
        `WHERE — ${here}${town && town !== here ? ` (${town})` : ''}.${bridge ? ` ${bridge} Only established observations from here carry forward.` : ''}`,
        state.scene.focus ? `Standpoint at this site: ${state.scene.focus}` : '',
        journeyLine(state, here),
        ...travelTargetLines(state,content,opts.outcome,true),
        `TRAVEL THIS TURN — ${steps.length ? steps.join('; ') : unbooked}.`,
        steps.length ? wayTimeLine(state, content, opts.outcome) : '',
        roster ? 'OBSERVED ACROSS THIS THRESHOLD — '+roster+'. Keep each individual’s current condition.' : '',
        absent.length ? `NOT HERE — ${absent.map((e) => `${e.name}${lastPlace(e) ? ` (${lastPlace(e)})` : ''}`).join(', ')}: he speaks of them from where he is; they answer only if the story brings them here.` : '',
    ].filter(Boolean).join('\n');
}
