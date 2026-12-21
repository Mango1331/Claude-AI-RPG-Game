import {signatureOf,announcePattern,takePattern,checkPending,patternBranch,swarmCount,rushCue,seesOpponent,secureRope,stealCargo} from './v4/monster_patterns.js';
import {startField, projectFieldImpact, spendField} from './v4/battlefield.js';
import {combatMinutes} from './v4/combat_time.js';
import { previewOnCopy } from './v4/commands.js';
import { sharedFight, beginParticipation, hasPartner } from './combat_roles.js';
import { effectFamily, protectionFamily, protectiveEffect, pruneProtection, reachProtection, renewProtection } from './v4/protection.js';
export { protectiveEffect };
import { fighters } from './party.js';
import { startLine, memberX, projectMove, placeActor, relation, visibleToPc, canFight, protectedPair, renewedTerms, lineTarget, lineBand, projectBands, projectedStep, stepLine } from './party_line.js';
// Combat engine: Core #10-#12 (legality, damage, range), #13 (effects), #21 (ammo), #23-#28 (gate, turns, ambush,
// XP, START/ACTIVE/END loops). Combat V3 (docs/REVIEW_V3.md): a legal attack connects — no Hit roll, no random
// Crit; PER enters only Initiative and the Skills whose scaling names it (N10-02/03); only a true Ambush Opening Action crits (×1.5, every strike, PC and creatures alike).
// The only roll left in an attack is the damage variance. Every step is written into the encounter snapshot (the
// FIXED+CURRENT snapshot that Testrun-v1 lost), so the next turn copies it instead of re-guessing.
import { Dice } from './rng.js';
import { tradeObject, heldAmmo } from './v4/trade.js';
import { combatAmmo, pickSort, shotBonus, kept, plainSort, sortInfo, ammoTable } from './v4/ammo.js';
import { opensViolence } from './policy.js';
import { actorTraits } from './v4/envelope.js';
import { armorClass, itemOf, sprintCost, deriveCharacter, rawPower, rawPowerText, actionsOf, handsOf, weaponNeed, weaponAllows } from './derived.js';
import { defeatXp, awardXp, splitPool, strengthOf } from './progression.js';
import { scaleCreature } from './npcgen.js';
import { bandIndex, bandName, clone, num, roundHalfUp } from './util.js';
import { sceneHandle, areaBand, skillAreaTarget, burstCaught, quarryKin } from './v4/scene_handles.js';
import { itemEffectOf, rulesetOf, skillOf as resolveSkill } from './content.js';
import { effectValue, flatEffectValue, noteUse, fightProgress, ppMissed, restoration } from './skills.js';
import { fightGrowth } from './v4/growth.js';
import { trialEvidence } from './v4/passive_growth.js';
import { checkLink, clearLostLink, linkedWard, noteLinkTurn } from './v4/links.js';
import { developmentEvents } from './v4/skill_growth.js';
import { strikePressure, strikeId } from './v4/protection_impact.js';
import { recordUtility } from './v4/direction_evidence.js';
import { noteContribution, fightFeats } from './v4/feats.js';
import { passiveSnapshot, skillCostAmount, combatPassive, effectiveStats } from './passives.js';
import { rankRefusal, restoreOf, restoreEffect } from './v4/items.js';
import { feCrit, rollFeCrit, feDefense, feGap, feRecover } from './fe_combat.js';


const PROF = (content, level) => content.rules.proficiency.levels[String(level || 1)];
const label = (e) => e.name || (e.descriptors && e.descriptors[0] ? `the ${e.descriptors[0]}` : e.id);

// ------------------------------------------------------------------------------------------ combatant snapshots
export function characterCombatant(state, id, content, side) {
    const e = state.entities[id];
    const s = e.sheet;
    const dv = deriveCharacter(s, content);
    const armor = itemOf(s.equipment?.armor,content);
    // Patch 9B-2: his Passives as the fight sees them (lasting ones are in dv already; resistances, cost reductions and
    // the combat Passives with their conditions); none, no field: a snapshot without Passives is the one of before
    const passive = passiveSnapshot(s, content);
    return {
        id, name: label(e), side, model: 'character',
        fixed: {
            level: s.level, rank: dv.rank, class: s.class, ...(s.evolution ? { evolution: { id:s.evolution.id, name:s.evolution.name, rank:s.evolution.rank, quality:s.evolution.quality } } : {}), stats: { ...effectiveStats(s, content) }, max_hp: dv.maxHp, max_mp: dv.maxMp,
            max_sta: dv.maxSta, atk: dv.atk, matk: dv.matk, def: dv.def, mdef: dv.mdef, init: dv.init, type: 'normal',
            // Patch 9A: his learned Skills and the plain attack of the weapon he holds (src/derived.js actionsOf)
            armor_class: armorClass(armor),
            ...(armor && {armor_direct:{id:armor.object || armor.id || armor.base || null, name:armor.name || 'Armour',
                def:armor.def || 0, mdef:armor.mdef || 0}}),
            actions: actionsOf(s, content, rulesetOf(state), state),
            ...handsOf(s, content),
            temperament: e.card?.temperament || s.generated?.temperament || null,
            sapient: true,
            ...(passive ? { passive } : {}),
        },
        current: { hp: s.hp, mp: s.mp, sta: s.sta, ammo: ammoOf(state, id, content), ...quiverAtHand(state, id, content), band: null, cover: 'none', effects: [], defeated: false, escaped: false, surrendered: false },
    };
}

/**
 * .318 Munition und Köcher: Alaric shoots only what his quiver holds (its load, src/v4/ammo.js quiverOf); the rest of
 * his arrows are his reserve, reached in a fight only by a refill (a minor action). His sorts' values, the sort he
 * shoots by choice and his quiver's effects go along. Other archers shoot what they carry, as before.
 */
function quiverAtHand(state, id, content) {
    if (id !== 'pc' || !state || !ammoTable(content)) return {};
    const q = combatAmmo(state, content, id);
    return q ? { ammo: q.ammo, reserve: q.reserve, quiver_cap: q.capacity, ammo_active: q.active, arrows: q.arrows, ...(q.quiver ? { quiver: q.quiver } : {}) } : {};
}

/**
 * .318: the arrow one shot of a bow skill takes (the sort he names, else his choice, else the plain arrow), its values
 * as the strike reads them (bonus to Raw, DEF it ignores, its effect on a hit), or why it cannot be shot. One rule for
 * the strike (attackAction) and its preview (damagePreview).
 */
export function arrowFor(content, actor, skill, wanted = null, isPc = false) {
    if (!skill?.ammo || actor.fixed.weapon_family !== 'bow') return null;
    const pick = pickSort(content, actor, skill, wanted, { pc: isPc });
    if (pick.illegal) return pick;
    const { info, bonus } = shotBonus(content, actor, pick.key);
    return { key: pick.key, info, bonus, pierce: info.effect?.kind === 'pierce' ? info.effect.value : 0 };
}

/**
 * Carried ammunition: every archer, PC or NPC, shoots only what it carries. .281 Etappe 5 (Wirtschaftsreview B6,
 * ENT-362): what its holder actually carries, the sheet's template units and the stacks of arrows it holds as objects
 * (bought, given, picked up), from the one query (src/v4/trade.js heldAmmo); until .281 only the sheet counted.
 */
function ammoOf(state, id, content) {
    return state ? heldAmmo(state, content, id) : {};
}

/**
 * A hostile's locked Defeat XP (Core #25): its Level, type and the rank gap, and for a creature how much stronger its
 * own numbers are than the standard of its Level and type (src/progression.js strengthOf; a standard creature: its
 * Level's XP exactly).
 */
function hostileXp(c, state, content, pcRank) {
    const anchor = c.model === 'creature' ? content.anchors.get(state.entities[c.id]?.profile?.anchor) : null;
    const ref = content.rules.xp.strength?.reference;
    const reference = anchor && ref ? scaleCreature({ id: 'xp_reference', name: 'reference', ...ref }, c.fixed.level, c.fixed.type, content) : null;
    const strength = anchor ? strengthOf(c.fixed, scaleCreature(anchor, c.fixed.level, c.fixed.type, content), content, reference) : 1;
    return defeatXp(c.fixed.level, c.fixed.type, pcRank, content, strength, state); // AP6: the campaign's test factor
}

/** Opponents are on different sides of the hostile line (future allies/summons stay on Alaric's side). */
export function isOpponent(a, b) {
    return a.id !== b.id && (a.side === 'hostile') !== (b.side === 'hostile');
}

export function creatureCombatant(state, id) {
    const e = state.entities[id];
    const p = e.profile, tactic=signatureOf(e);
    return {
        id, name: label(e), side: 'hostile', model: 'creature',
        fixed: {
            ...(tactic ? {tactic} : {}),
            level: p.level, rank: p.rank, type: p.type, body_plan: p.body_plan, max_hp: p.max_hp, atk: p.atk, def: p.def,
            mdef: p.mdef, init: p.init, attack: p.attack, temperament: p.temperament,
            sapient: false, ...(p.variation ? { variation: p.variation } : {}),
        },
        current: { ...(e.patternSpent ? {patternSpent:true} : {}), ...(e.uncreditedHeal ? {uncreditedHeal:e.uncreditedHeal} : {}), hp: p.hp ?? p.max_hp, band: null, cover: 'none', effects: [], defeated: false, escaped: false, surrendered: false },
    };
}

export function combatantOf(state, id, content, side) {
    const e = state.entities[id];
    if (e.sheet) return characterCombatant(state, id, content, side);
    // a creature keeps the side it enters with (a bystander caught in an area attack, Prototype C), hostile by default
    if (e.profile) return { ...creatureCombatant(state, id), ...(side && side !== 'hostile' ? { side } : {}) };
    throw new Error(`no combat profile for ${id}`);
}

// Ordinary skills spare non-targeted allies/neutrals. Thrown bursts retain their physical friendly fire.
const areaVictim = (ctx, actor, c, explicit = [], physical = false) => alive(c) && (!sharedFight(ctx.enc) || physical || canFight(ctx.enc,actor.id,c.id)) && (ctx.c
    ? physical ? c.id !== actor.id : skillAreaTarget(actor, c, explicit) && (!c.current.surrendered || explicit.includes(c.id))
    : isOpponent(actor, c) && !c.current.surrendered);

export function activeHostiles(enc) {
    return Object.values(enc.combatants).filter((c) => c.side === 'hostile' && !c.current.defeated && !c.current.escaped && !c.current.surrendered);
}

// ------------------------------------------------------------------------------------------ target labels
// The names the player targets with (live run 25.09. 01:31: "at the first one" among rats the engine did not tell
// apart). A combatant gets its label when it enters the encounter and keeps it: Cellar Rat B stays B after A falls,
// a latecomer takes the next free letter. A name the player knows stays the label (Brede); an unnamed opponent, or
// one whose name the story has not said yet (known_name ''), gets its look plus a letter (Cellar Rat A, Gate
// Sergeant A), so the list never tells the player a name. Labels live in the encounter snapshot only: they end with
// the fight and never become world facts or memories.
const titleCase = (s) => s.replace(/(^|[\s-])(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase());
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** [base, lettered]: the known name as it is, else the plain look ("cellar_rat_2" -> Cellar Rat), always lettered. */
function targetBase(e, state, content, id, cPath = false) {
    const name = e.known_name ?? e.name; // only as much of a name as the story has said
    if (name) return [titleCase(String(name).replace(/^the\s+/i, '').trim()), false];
    // Runtime V4 already exposed a stable scene handle before the fight. Keep it verbatim so Footpad B never
    // becomes Footpad A merely because A stayed out of this particular encounter.
    return [sceneHandle(state, content, id, { c: cPath }), false];
}

function assignLabels(enc, state, content, ids, { c = false } = {}) {
    const groups = new Map();
    for (const id of ids) {
        const [base, lettered] = targetBase(state.entities[id], state, content, id, c);
        if (!groups.has(base)) groups.set(base, { lettered, ids: [] });
        const g = groups.get(base);
        g.lettered ||= lettered;
        g.ids.push(id);
    }
    for (const [base, g] of groups) {
        // letters already given under this base, dead or alive (a plain "Brede" counts as A)
        const used = Object.values(enc.combatants).filter((c) => c.label && !g.ids.includes(c.id))
            .map((c) => (c.label === base ? 0 : c.label.startsWith(`${base} `) ? LETTERS.indexOf(c.label.slice(base.length + 1)) : -1)).filter((n) => n >= 0);
        let next = used.length ? Math.max(...used) + 1 : 0;
        for (const id of g.ids) {
            const c = enc.combatants[id];
            c.label = !g.lettered && g.ids.length === 1 && !used.length ? base : `${base} ${LETTERS[next] || next + 1}`;
            c.name = c.label; // the fight's own lines (not possible: ..., XP reasons) use it too
            next += 1;
        }
    }
}

/** The label of a combatant in the current fight, else how the engine names the entity. */
export function targetLabel(state, id, fallback = (x) => x) {
    return state.encounter?.combatants?.[id]?.label || fallback(id);
}

/** The opponents the player can target now, in the order they entered: [{id, label, band, cover}]. */
export function combatTargets(enc) {
    return activeHostiles(enc).filter(c=>!sharedFight(enc) || canFight(enc,'pc',c.id)).map((c) => ({ id: c.id, label: c.label || c.name, band: c.current.band, cover: c.current.cover }));
}

export function alive(c) {
    return !c.current.defeated && !c.current.escaped;
}

// ------------------------------------------------------------------------------------------ encounter start
/**
 * Start an encounter (Core #26). trigger = {actor, action, target}.
 * participants: [{id, side}] (the PC is added automatically).
 */
export function initEncounter(state, content, dice, trigger, participants, encId, { c = false, preview = false, helpers = [] } = {}) {
    const members = c ? fighters(state).filter(m=>m.who!==trigger.actor && !(trigger.actor==='pc' && trigger.target===m.who)) : [];
    if(members.length) participants=[...participants.filter(p=>!members.some(m=>m.who===p.id)),...members.map(m=>({id:m.who,side:'ally'}))];
    // User29 P06: a person who agreed to help him (or showed it against a foe of this conflict) is in from its start, on
    // his side, outside the party (enc.helpers, never enc.participation)
    const help = c ? helpers.filter(h => h.id !== trigger.actor && !members.some(m => m.who === h.id)) : [];
    if(help.length) participants=[...participants.filter(p=>!help.some(h=>h.id===p.id)),...help.map(h=>({id:h.id,side:'ally'}))];
    const combatants = { pc: combatantOf(state, 'pc', content, 'pc') };
    for (const p of participants) {
        if (p.id === 'pc') continue;
        combatants[p.id] = combatantOf(state, p.id, content, p.side || 'hostile');
        const pos = state.scene.positions[p.id] || { band: 'MEDIUM', cover: 'none' };
        combatants[p.id].current.band = pos.band;
        combatants[p.id].current.cover = pos.cover || 'none';
    }
    const pcRank = combatants.pc.fixed.rank;
    for (const c of Object.values(combatants)) {
        if (c.side === 'hostile') c.fixed.defeat_xp = hostileXp(c, state, content, pcRank);
    }
    const enc = {
        id: encId, phase: 'ACTIVE', round: 0, order: [], turn_index: -1, current: null, combatants,
        pc_rank: pcRank, pending_xp: 0, defeated: [], escaped: [], trigger: clone(trigger), log: [], opening: null,
        started: { turn: state.turn, minute: state.clock.minute }, intents: {},
    };
    assignLabels(enc, state, content, Object.keys(combatants).filter((id) => id !== 'pc'), { c });
    // Ambush (Core #24): only a genuinely unaware target grants an Opening Action. Awareness is engine state (set by a
    // stealth check or an established narration report), never a posture the narrator invents at commitment time.
    if (trigger.engage) {
        enc.ambush = false;
        enc.ambush_reason = 'Alaric openly commits to the confrontation; no attack has been made and no Ambush Opening Action is granted.';
    } else if (trigger.actor === 'pc') {
        const awareness = state.scene.awareness[trigger.target] || 'unknown';
        enc.ambush = !!combatants[trigger.target] && awareness === 'unaware';
        enc.ambush_reason = `target awareness: ${awareness}${enc.ambush ? ' -> true Ambush (Opening Action: guaranteed Critical Hit ×1.5)' : " -> no Ambush; the trigger action waits for Alaric's Turn"}`;
    } else {
        // an NPC/creature ambushes Alaric only if it was concealed from him when it committed
        enc.ambush = state.scene.concealed.includes(trigger.actor);
        enc.ambush_reason = enc.ambush ? `${combatants[trigger.actor].name} attacked from concealment -> true Ambush (Opening Action: guaranteed Critical Hit ×1.5)` : `${combatants[trigger.actor].name} attacks openly; its trigger action waits for its Turn`;
        if (!enc.ambush) enc.intents[trigger.actor] = 'attack';
    }
    // .277 (User21 R2-05, user decision): no First Strike for either side any more (introduced in 4.3.0-c.6.6.7, live
    // 18.10.2026, so that an area attack among closing hounds struck those in reach when it was declared). An open attack
    // that starts a fight is made on its maker's own Turn in the ordinary Initiative order; with the bands of that moment
    // it is checked again, and one that has become impossible books nothing. A true Ambush keeps its Opening Action.
    if (c) enc.line=startLine(state,enc,[...members,...help.map(h=>({who:h.id,formation:null}))]);
    if (enc.line) {
        startField(state,enc);
        for(const h of help) placeHelper(enc,state,h);
        projectBands(enc);
    }
    if (members.length || help.length) {
        const known = new Map();
        for (const m of members) if (m.lastContact?.at === state.scene.at)
            for (const g of m.lastContact.agreements || []) if (g.pairs?.some(([a,b])=>combatants[a] && combatants[b])) known.set(g.offer,g);
        if (known.size) enc.agreements=clone([...known.values()]);
        enc.participation=Object.fromEntries(['pc',...members.map(m=>m.who).sort()].map(id=>[id,{from:0}]));
        for(const m of members) if(m.priority) combatants[m.who].current.priority={...m.priority};
        if (help.length) enc.helpers=Object.fromEntries(help.map(h=>[h.id,helperEntry(h,0)]));
    }
    enc.order = preview ? [] : initiativeOrder(enc, dice);
    return enc;
}

// ------------------------------------------------------------------------------------------ helpers (User29 P06)
/**
 * User29 P06 (Fachplan §6 P06, §16.5; GPT-FP02): a person outside his party who helps him in this one fight. The entry is
 * kept apart from enc.participation (party share, loot, progress, group orders stay the party's): from/to the pending XP
 * of the span they fought in, how they came in (agreement or stance) with its words, and the foe their deed was against.
 */
const helperEntry = (h, from) => ({ from, to: null, via: h.via, ...(h.evidence ? { evidence: h.evidence } : {}), ...(h.foe ? { foe: h.foe } : {}) });
/** an active helper: in this fight on his side now (one who turned on him is a foe like any other, one who stood down is out) */
export const helperNow = (enc, id) => !!enc?.helpers?.[id] && enc.helpers[id].to == null && enc.combatants[id]?.side === 'ally';
function placeHelper(enc,state,h) {
    const melee=!['bow','focus'].includes(enc.combatants[h.id].fixed?.weapon_family);
    const band=state.scene.positions[h.id]?.band;
    if(h.deed && melee && enc.combatants[h.foe]?.side==='hostile' && alive(enc.combatants[h.foe])
        && (!band || lineBand(enc.line,'pc',h.foe)===band)) enc.line.x[h.id]=enc.line.x[h.foe];
}
const helperOut = (enc, id) => { if (enc.helpers?.[id] && enc.helpers[id].to == null) enc.helpers[id].to = enc.pending_xp; };
/**
 * A helper joins a fight under way. A solo fight (no line) goes on the line once and in full: Alaric at 0, everyone at
 * +band from him as the fight has them, nothing else of it changed (bands, cover, resources, Initiative order and its
 * cursor, agreements, defeats, log, dice); the PC's share entry takes over what he already did (pending XP stays his).
 * No second Initiative: the helper takes his place by the ordinary joining rule (addCombatant), his first act is his
 * own next Turn (the deed that showed his help is its cause, never struck again).
 */
export function joinHelper(enc, state, content, h, { c = false } = {}) {
    if (!enc.line) {
        enc.line = {x:{pc:0}};
        for (const [id, x] of Object.entries(enc.combatants)) if (id !== 'pc') enc.line.x[id] = bandIndex(x.current.band ?? 'MEDIUM');
        projectBands(enc);
    }
    beginParticipation(enc);
    addCombatant(enc, state, content, h.id, 'ally', null, { c, helper: true });
    placeHelper(enc,state,h);
    projectBands(enc);
    (enc.helpers ||= {})[h.id] = helperEntry(h, enc.pending_xp);
}
/** an active helper turned on him (their hostile stance booked): a foe from now on, as any (XP, loot by the foes' rules) */
export function helperTurns(enc, state, content, id) {
    const me = enc.combatants[id];
    if (!helperNow(enc, id)) return false;
    helperOut(enc, id);
    enc.helpers[id].turned = true;
    me.side = 'hostile';
    pruneProtection(enc);
    me.fixed.defeat_xp = hostileXp(me, state, content, enc.pc_rank);
    projectBands(enc);
    return true;
}
/** an active helper stands down (their stance stand_down booked): out of the fight, no one's foe, nobody's target */
export function helperStandsDown(enc, id) {
    if (!helperNow(enc, id)) return false;
    helperOut(enc, id);
    enc.helpers[id].stood_down = true;
    enc.combatants[id].side = 'neutral';
    pruneProtection(enc);
    return true;
}

/** A new combatant joins an ACTIVE encounter (e.g. a narrated attacker). Inserted into the fixed order by Initiative. */
export function addCombatant(enc, state, content, id, side, intent = 'attack', { c: cPath = false, helper = false } = {}) {
    if (enc.combatants[id]) return enc.combatants[id];
    const c = combatantOf(state, id, content, side);
    const pos = state.scene.positions[id] || { band: 'MEDIUM', cover: 'none' };
    c.current.band = pos.band;
    c.current.cover = pos.cover || 'none';
    if (side === 'hostile') c.fixed.defeat_xp = hostileXp(c, state, content, enc.pc_rank);
    enc.combatants[id] = c;
    // .279 (GPT-278-03): who comes into a fight already under way has seen nothing of it before (the place in its log)
    if (enc.log?.length) c.current.joined_log = enc.log.length;
    if (enc.line) {
        const line=enc.line;
        // User29 P05: a companion who joins stands by the start rule from Alaric's x as it is now
        const member = side === 'ally' ? fighters(state).find(m => m.who === id) || (helper ? { who: id, formation: null } : null) : null;
        const foes = Object.keys(line.x).filter(k => k !== 'pc' && k !== id && visibleToPc(state,k) && enc.combatants[k]?.side === 'hostile' && alive(enc.combatants[k])).map(k => line.x[k]);
        if (member) line.x[id] = memberX(line.x.pc, state.scene.positions[id]?.band, member.formation, foes);
        else line.x[id] ??= line.x.pc + bandIndex(pos.band);
        projectBands(enc);
    }
    if (side === 'ally' && fighters(state).some(m => m.who === id)) {
        beginParticipation(enc);
        const old = enc.participation[id];
        if (!old || old.to != null)
            enc.participation[id] = {from:enc.pending_xp, qualified:!!(old?.qualified || old?.to > old?.from)};
    }
    assignLabels(enc, state, content, [id], { c: cPath });
    // insert after all combatants with higher or equal Initiative (existing ties keep their locked order)
    let idx = enc.order.findIndex((x) => enc.combatants[x].fixed.init < c.fixed.init);
    if (idx < 0) idx = enc.order.length;
    enc.order.splice(idx, 0, id);
    if (idx <= enc.turn_index) enc.turn_index += 1;
    if (intent) enc.intents[id] = intent;
    return c;
}

export function initiativeOrder(enc, dice) {
    const list = Object.values(enc.combatants).filter(alive);
    list.sort((a, b) => b.fixed.init - a.fixed.init);
    // Core #24 (V3) ties: resolved once without bias (PER no longer breaks them) and locked in the order
    const unbiased = (group) => {
        const pool = group.map((c) => c.id);
        const out = [];
        while (pool.length > 1) {
            const pick = dice.pick(pool, 'initiative tie');
            out.push(pick);
            pool.splice(pool.indexOf(pick), 1);
        }
        return [...out, ...pool];
    };
    const runs = (arr, key) => {
        const out = [];
        for (let i = 0; i < arr.length;) {
            let j = i;
            while (j + 1 < arr.length && key(arr[j + 1]) === key(arr[i])) j += 1;
            out.push(arr.slice(i, j + 1));
            i = j + 1;
        }
        return out;
    };
    const order = [];
    for (const group of runs(list, (c) => c.fixed.init)) {
        if (group.length === 1) order.push(group[0].id);
        else order.push(...unbiased(group));
    }
    return order;
}

// ------------------------------------------------------------------------------------------ helpers
function effectsOf(c, kind) {
    return c.current.effects.filter((e) => e.kind === kind);
}

function tempDefense(c, magical) {
    let v = 0;
    for (const e of c.current.effects) {
        if (!magical && e.kind === 'temp_def') v += e.value;
        if (magical && e.kind === 'temp_mdef') v += e.value;
    }
    return v;
}

/** Range Band between two combatants. Bands are tracked relative to the PC (Core #12: only mechanically relevant
 * pairs); two NPCs are approximated by the difference of their PC-relative bands. */
export function distance(enc, a, b) {
    if (enc.line) return lineBand(enc.line,a,b);
    if (a === 'pc') return enc.combatants[b].current.band;
    if (b === 'pc') return enc.combatants[a].current.band;
    return bandName(Math.abs(bandIndex(enc.combatants[a].current.band) - bandIndex(enc.combatants[b].current.band)));
}

function setDistance(enc, a, b, band) {
    if (a === 'pc') enc.combatants[b].current.band = band;
    else if (b === 'pc') enc.combatants[a].current.band = band;
    else enc.combatants[a].current.band = band;
}

// Patch 9B-1: the content's Skills and the campaign's own (src/content.js skillOf)
function skillOf(content, id, state = null) {
    const s = resolveSkill(content, id, state);
    if (!s) throw new Error(`unknown skill ${id}`);
    return s;
}

/** Patch 9B-2: what a combatant's combat Passives give now (src/passives.js combatPassive): their conditions on this fight. */
function passiveNow(ctx, c, action) {
    const engagedFoe = (me) => Object.values(ctx.enc.combatants).some((o) => isOpponent(me, o) && alive(o) && !o.current.surrendered && distance(ctx.enc, me.id, o.id) === 'ENGAGED');
    return combatPassive(ctx.content, c, engagedFoe, action);
}

export function feSkillCrit(state, content, skill, opening = false) {
    const enc = state.encounter;
    const pc = enc?.combatants?.pc || characterCombatant(state, 'pc', content, 'pc');
    const edge = pc.fixed.passive && (enc ? passiveNow({ enc, content }, pc, { skill, opening })
        : combatPassive(content, pc, () => false, { skill, opening }));
    const buffPowerPct = effectsOf(pc, 'next_attack_buff')
        .filter(b => b.scope !== 'ranged' || skill.range.band !== 'ENGAGED').reduce((n,b) => n + b.power_pct, 0);
    return feCrit(content, pc, { skill, edge, buffPowerPct, ambush:opening, area:!!skill.range?.area });
}

function rangeReaches(listedBand, targetBand) {
    return bandIndex(targetBand) <= bandIndex(listedBand);
}

// ------------------------------------------------------------------------------------------ attack resolution
/**
 * Incoming-damage reduction of a defensive effect in percent (Deflect 25, Quickstep 20, ...). An encounter snapshot
 * saved before Combat V3 may still hold the old Hit penalty: it keeps the same strength (20pp -> 25%, 15pp -> 20%).
 */
function reductionPct(e) {
    if (e.kind === 'incoming_damage_reduction') return e.pct || 0;
    if (e.kind === 'incoming_hit_penalty') return Math.round((e.pp * 4) / 3 / 5) * 5;
    return 0;
}

/**
 * One strike of a legal attack (Core #10/#11, Combat V3): it connects, nothing is rolled but the damage variance.
 * Only a true Ambush Opening Action crits (guaranteed ×1.5 on every strike). Partial Cover (-25% unless the attack
 * ignores it) and defensive reductions are Final Damage modifiers (Core #11 step 11), applied after the Crit.
 */
/**
 * 4.3.0-c.6.6.54 (live 23.10.2026 21:44: Heavy Slash on a goblin ENGAGED with him lost a quarter of its damage to a
 * partial cover the story had given it): a partial cover of the place keeps an attack off only across a distance;
 * between fighters ENGAGED with each other nothing of the place stands. The one rule of the strike (resolveStrike) and of
 * its preview (damagePreview); band is the distance between attacker and target as the attack strikes.
 */
export const partialCoverAt = (target, band) => band !== 'ENGAGED' && (target.current.cover === 'partial' || target.current.effects?.some(e => e.kind === 'sidestep'));

function resolveStrike(ctx, attacker, target, attack, opts) {
    const { dice, content } = ctx;
    const rec = { target: target.id };
    const magical = attack.damage_type === 'magical';
    // Core #11 order: Raw -> Proficiency Power (step 3) -> other attacker buffs (step 4) -> Defense -> Variance -> Crit
    // -> Final Damage modifiers -> round once
    let power = opts.raw;
    const steps = [`Raw ${num(power)}`];
    if (opts.profPower && opts.profPower !== 1) { power = num(power * opts.profPower); steps.push(`×${opts.profPower} Proficiency = ${power}`); }
    if (opts.buffPowerPct) { power = num(power * (1 + opts.buffPowerPct / 100)); steps.push(`+${opts.buffPowerPct}% prepared = ${power}`); }
    // Patch 9B-2: a combat Passive of the target whose condition holds now adds its DEF/MDEF; its resistances below
    const guard = target.fixed.passive ? passiveNow(ctx, target) : null;
    const fe = content.rules.fe;
    const will = fe && magical ? feDefense(content, target) : 0;
    if (fe && guard?.names.length && (guard.stat[magical ? 'MDEF' : 'DEF'] || guard.resist[magical ? 'magical' : 'physical'])) {
        rec.fe_guard = guard.names;
        rec.fe_guard_type = magical ? 'magical' : 'physical';
    }
    let defense = (magical ? target.fixed.mdef + will : target.fixed.def) + tempDefense(target, magical) + (guard ? guard.stat[magical ? 'MDEF' : 'DEF'] : 0);
    // .318: a piercing arrow ignores some of the target's DEF; a frost arrow's DEF loss never makes it negative
    if (opts.pierce && !magical) { defense -= opts.pierce; steps.push(`Piercing ignores ${opts.pierce} DEF`); }
    const pressure = strikePressure(ctx,attacker,target,opts,power,defense,magical);
    defense = Math.max(0, defense);
    const postDef = pressure.postDef;
    steps.push(`${magical ? 'MDEF' : 'DEF'} ${defense}: max(${power}-${defense}, ${power}×0.10) = ${postDef}`);
    const variance = dice.variance(`variance ${attacker.id}->${target.id}`); // variance is per target and strike
    let dmg = pressure.times(variance);
    steps.push(`×${variance} variance = ${dmg}`);
    let critP = fe ? feCrit(content, attacker, opts) : null;
    let c;
    if (critP) {
        c = opts.preview ? (critP.ambush ? { kind:'ambush', mult:critP.productMult } : null)
            : rollFeCrit(critP, dice, rec, attacker.id);
    }
    if (critP) {
        if (c) {
            rec.crit = { ambush: c.kind.startsWith('ambush'), kind: c.kind, multiplier: c.mult, chance: critP.chance, sources: critP.sources };
            dmg = pressure.times(c.mult);
            steps.push(`×${c.mult} ${c.kind} Crit = ${dmg}`);
        } else if (critP.capable) rec.crit_chance = critP.chance;
    } else if (opts.ambush) {
        const m = content.rules.crit.multiplier;
        rec.crit = { ambush: true, multiplier: m };
        dmg = pressure.times(m);
        steps.push(`×${m} Ambush Crit = ${dmg}`);
    }
    const impact = projectFieldImpact(ctx.enc,attacker.id,target.id,attack);
    if (impact && !opts.preview) {
        spendField(ctx.enc,impact.spent);
        rec.fieldImpact={...impact,actionId:strikeId(ctx.enc,attacker),strikeIndex:opts.strikeIndex || 0};
    }
    if (impact || partialCoverAt(target, distance(ctx.enc, attacker.id, target.id))) {
        if (attack.ignores_partial_cover) {
            rec.cover = 'ignored';
            steps.push('Partial Cover ignored');
        } else {
            const pct = content.rules.cover.partial_damage_reduction_pct;
            rec.cover = `-${pct}%`;
            dmg = pressure.times(1 - pct / 100, impact || target.current.cover === 'partial' ? null : effectsOf(target,'sidestep')[0]);
            steps.push(`${impact || target.current.cover === 'partial' ? 'Partial Cover' : 'Sidestep'} -${pct}% = ${dmg}`);
        }
    }
    for (const e of target.current.effects) {
        const pct = reductionPct(e);
        if (!pct) continue;
        dmg = pressure.times(1 - pct / 100, e);
        // .318: a barbed arrow's wound (a negative reduction) makes the target take more
        const signed = pct > 0 ? `-${pct}%` : `+${-pct}%`;
        rec.reduced = (rec.reduced || []).concat(`${e.name || 'defence'} ${signed}`);
        steps.push(`${e.name || 'defensive effect'} ${signed} = ${dmg}`);
    }
    const endure = effectsOf(target, 'damage_reduction_next')[0];
    if (endure && dmg > 0) {
        dmg = pressure.times(1 - endure.pct / 100, endure);
        steps.push(`Endure -${endure.pct}% = ${dmg}`);
        target.current.effects = target.current.effects.filter((e) => e !== endure);
    }
    const resist = guard ? guard.resist[magical ? 'magical' : 'physical'] : 0;
    if (resist) {
        dmg = pressure.times(1 - resist / 100);
        rec.resisted = resist;
        steps.push(`${magical ? 'magical' : 'physical'} resistance -${resist}% = ${dmg}`);
    }
    const gap = fe?.combat ? feGap(fe.combat, attacker, target) : 0;
    if (gap) {
        dmg = pressure.times(Math.max(0, 1 + gap / 100));
        rec.level_gap_pct = gap;
        steps.push(`Level ${gap > 0 ? '+' : ''}${gap}% = ${dmg}`);
    }
    if (opts.link?.mode==='pierce') {
        rec.link_bonus=num(Math.min(opts.link.cap,dmg*opts.link.pct/100));
        dmg=pressure.pierce(opts.link);
        steps.push('Linked Pierce +'+rec.link_bonus+' = '+dmg);
    }
    const final = pressure.finalDamage();
    steps.push(`round once = ${final}`);
    if (opts.preview) return final;
    // BARRIER then HP
    let absorbed = 0;
    for (const b of effectsOf(target, 'barrier')) {
        const take = Math.min(b.hp, final - absorbed);
        pressure.absorb(b, final - absorbed, take);
        b.hp -= take;
        absorbed += take;
        if (b.hp <= 0) target.current.effects = target.current.effects.filter((e) => e !== b);
        if (absorbed >= final) break;
    }
    if (absorbed) steps.push(`Barrier absorbs ${absorbed}`);
    const hpBefore = target.current.hp;
    target.current.hp = Math.max(0, hpBefore - (final - absorbed));
    if (target.current.uncreditedHeal) rec.recoveredDamage=Math.min(hpBefore-target.current.hp,target.current.uncreditedHeal);
    if (pressure.impacts.length) rec.protectionImpact = pressure.impacts;
    noteContribution(ctx, attacker, target, hpBefore - target.current.hp, opts.skill, pressure.impacts, opts.strikeIndex ?? 0);
    Object.assign(rec, { power, defense, post_def: postDef, variance, final, absorbed, hp_before: hpBefore, hp_after: target.current.hp, steps });
    if (target.current.hp === 0) {
        target.current.defeated = true;
        rec.defeated = true;
    }
    return rec;
}

function onDefeat(ctx, target, record) {
    const enc = ctx.enc;
    // livetest 21.10.2026: one that surrendered gave no XP; struck down after it, it gives its XP, once (xp_counted)
    pruneProtection(enc);
    const afterSurrender = target.current.surrendered && !target.current.xp_counted;
    // User29 P06 (GPT-FP02): a helper who falls is no foe's defeat (no XP, no loot, no quest); his span ends
    if (helperNow(enc, target.id)) { helperOut(enc, target.id); return; }
    if (!enc.defeated.includes(target.id) || afterSurrender) {
        if (!enc.defeated.includes(target.id)) enc.defeated.push(target.id);
        if (target.side === 'hostile' && typeof target.fixed.defeat_xp === 'number') {
            if (afterSurrender) target.current.xp_counted = true;
            if (enc.participation) target.current.resolution = {
                encounter:enc.id, actor:record.actor,
                ...(enc.observe && !enc.observe.closed && enc.combatants.pc.current.escaped &&
                    enc.participation[record.actor] && enc.combatants[record.actor].current.cover!=='full' ? {observedAfterFlight:true} : {}),
                members:Object.keys(enc.participation).filter(id => enc.participation[id].to == null &&
                    !enc.combatants[id].current.escaped && !enc.combatants[id].current.defeated),
            };
            // I3: only the XP of this helper-only defeat is withheld.
            // Neither consume the shared pool nor fabricate a personal kill.
            // Personal credit also covers a hit before a helper joined.
            if(helperNow(enc,record.actor) && !target.current.partyHelped && !(enc.career?.personal?.[target.id]>0)) {
                (enc.helperOnly ||= []).push(target.id);
                return;
            }
            enc.pending_xp += target.fixed.defeat_xp;
            // Prototype C (4.3.0-c.6.6.6): an area attack may defeat several at once; the record shows all they add
            record.pending_xp_added = (ctx.c ? record.pending_xp_added || 0 : 0) + target.fixed.defeat_xp;
        }
    }
}

/** Resolve an attack action by a character (skill) or creature (natural attack). Returns a record or {illegal}. */
export function attackAction(ctx, actorId, targetId, skillId, extra = {}) {
    if (extra.link===undefined) return attackBody(ctx,actorId,targetId,skillId,extra);
    const quote=checkLink(ctx,actorId,targetId,skillId,extra);
    if (quote.illegal) return quote;
    const r=attackBody(ctx,actorId,targetId,skillId,{...extra,link:quote.link,linkFee:quote.bonusCost});
    if (r.illegal) return r;
    if (!extra.validateOnly) {
        const pc=ctx.enc.combatants.pc;
        delete ctx.enc.link;
        if (quote.link.mode==='ward') {
            const effect=linkedWard(ctx.enc,resolveSkill(ctx.content,skillId,ctx.state),quote.link.cap);
            addEffect(pc,effect);
            quote.link.effectId=effect.effectId;
        }
    }
    return Object.assign(r,quote);
}

function attackBody(ctx,actorId,targetId,skillId,extra) {
    if (!ctx.enc.line) return resolveAttack(ctx,actorId,targetId,skillId,extra);
    const enc=ctx.enc, actor=enc.combatants[actorId], target=enc.combatants[targetId];
    const renew = sharedFight(enc) && actorId === 'pc' && protectedPair(enc,actorId,targetId);
    if (!target || (sharedFight(enc) && !canFight(enc,actorId,targetId,{renew}))) return {illegal:'No active hostile relationship with that target.'};
    const attack=actor.model==='character' ? (extra.item ? itemEffectOf(ctx.content,tradeObject(ctx.state,ctx.content,extra.item)) || skillOf(ctx.content,skillId,ctx.state) : resolveSkill(ctx.content,skillId,ctx.state)) : actor.fixed.attack;
    const reach=attack?.range?.band || attack?.range;
    if (!['ENGAGED','SHORT','MEDIUM','LONG'].includes(reach)) return {illegal:'This attack has no valid reach.'};
    const from=enc.line.x[actorId];
    const proposed=clone(enc);
    if (actorId==='pc' && !visibleToPc(ctx.state,targetId)) return {illegal:'No visible target.'};
    if (renew) proposed.agreements=renewedTerms(enc,actorId,targetId);
    const focus=extra.moveTarget===undefined ? targetId : extra.moveTarget;
    const path=[];
    function shift(id,direction) {
        const step=projectedStep(proposed,actorId,'closer',id,{state:ctx.state,direction});
        if(step.illegal) return step;
        if(step.to!==step.from) {
            path.push(step.to);
            placeActor(proposed,actorId,step.to);
        }
    }
    const before=distance(enc,actorId,targetId);
    if(extra.move==='closer' || extra.autoNormalMove && !rangeReaches(reach,before)) {
        const error=shift(focus,extra.direction);
        if(error) return error;
    }
    if(attack?.range?.extra_band && distance(proposed,actorId,targetId)!=='ENGAGED') {
        const error=shift(targetId);
        if(error) return error;
    }
    const after=distance(proposed,actorId,targetId);
    const clean={...extra,move:null,autoNormalMove:false,freeApproach:extra.move==='closer' && focus===null};
    const valid=resolveAttack({...ctx,enc:proposed},actorId,targetId,skillId,{...clean,validateOnly:true});
    if (valid.illegal) {
        if (valid.range && path.length) {
            const left=relation(proposed.line,actorId,targetId).steps-bandIndex(reach);
            valid.illegal=`${target.name} is at ${before}; his declared approach brings him to ${after}; ${attack.name || 'the attack'} reaches ${reach} at most (${left} more band${left>1?'s':''} to close: another step closer or a sprint first)`;
            valid.range={from:before,to:after,need:reach,moved:path.length};
        }
        return valid;
    }
    if(extra.expected_band && valid.area_band!==extra.expected_band) return {illegal:BAND_LOST};
    const retreat=extra.move==='away' ? projectMove(proposed,actorId,'away',focus,{state:ctx.state,direction:extra.direction}) : null;
    if(retreat?.illegal) return retreat;
    const motion=path.length ? {move:{from,...path.length===2?{via:path[0]}:{},to:path.at(-1),bands:path.length,focus}} : {};
    if(extra.validateOnly) return {...valid,...motion,...retreat?{after_move:retreat}:{}};
    if (path.length) placeActor(enc,actorId,path.at(-1));
    if (renew) {
        enc.agreements=proposed.agreements;
        const entry=enc.participation.pc;
        if (entry.to != null) enc.participation.pc={from:enc.pending_xp,qualified:!!(entry.qualified || entry.to>entry.from)};
    }
    const result=resolveAttack(ctx,actorId,targetId,skillId,clean);
    Object.assign(result,motion,{band:after});
    if (retreat && !result.illegal && !terminal(enc)) {
        placeActor(enc,actorId,retreat.to);
        result.after_move={dir:'away',focus,...retreat,change:retreat.from+' → '+retreat.to};
    }
    const weapon=actor.fixed.weapon_name || actor.fixed.attack?.name || ctx.state.entities[actorId]?.sheet?.equipment?.weapon?.name;
    if (weapon) result.weapon=weapon;
    return result;
}
function resolveAttack(ctx, actorId, targetId, skillId, extra = {}) {
    const { enc, content, state } = ctx;
    const actor = enc.combatants[actorId];
    const target = enc.combatants[targetId];
    const record = { round: enc.round, actor: actorId, kind: 'attack', target: targetId, opening: !!extra.opening };
    if (!target || !alive(target)) return { illegal: `target ${targetId} is not an active combatant` };
    // For an area attack targetId is only the routing/nominal target. Its personal full cover must not veto an AoE
    // that may actually strike different ENGAGED foes.
    // Patch 7.1: an attack item acts by its own snapshot (its power, reach, area), not by the standard profile of its kind
    const thing = extra.item && state ? tradeObject(state, content, extra.item) : null;
    const charSkill = actor.model === 'character' ? (thing && itemEffectOf(content, thing)?.attack ? itemEffectOf(content, thing) : skillOf(content, skillId, state)) : null;
    const charArea = !!charSkill?.effects?.some((e) => e.kind === 'area');
    // Hotfix c.6.6.18: a thrown burst (an offensive item) lands where it is thrown: the one it is thrown at must be seen
    const bandArea = charSkill?.effects?.some(e => e.kind === 'area' && e.shape === 'target_band');
    const burst = charSkill?.effects?.find((e) => e.kind === 'area' && e.shape === 'burst') || null;
    // Nutzertest N4 COVER-01 (N3-M-42007 #15): "behind full cover (no line of sight)" named the obstacle, not the way out; the
    // test player sent the same bolt four times. The refusal says what ends it (D6 sense: the problem and a simple way)
    if (target.current.cover === 'full' && (!charArea || burst || bandArea)) return { illegal: `${target.name} is behind full cover (no line of sight): no attack reaches it there until it shows itself or he gets a clear view of it (in his words: around the cover, or wait for it)` };
    // ---- character attack (Skill)
    if (actor.model === 'character') {
        const skill = charSkill;
        // Hotfix c.6.6.18: an offensive item is his action because he holds it (the engine checked that), not a skill he
        // knows; it has no proficiency of his
        const byItem = !!(skill.item && extra.item);
        if (!byItem && !actor.fixed.actions[skill.id]) return { illegal: `${actor.name} does not know ${skill.name}` };
        // Patch 7.1: and only up to his own Power-Rank (or the Rank the item itself names as its requirement)
        const ranked = byItem ? rankRefusal(content, actor.fixed.level, skill.profile || { kind: 'attack', title: skill.name, rank: skill.rank, requires_rank: skill.requires_rank }) : null;
        if (ranked) return { illegal: ranked };
        if (!skill.attack) return { illegal: `${skill.name} is not an attack` };
        const prof = PROF(content, byItem ? 1 : actor.fixed.actions[skill.id].prof);
        // range + movement (only the declared/written movement; Core #12, #24 PC ACTION SCOPE)
        const isArea = charArea && !burst;
        const checkCosts = extra.validateOnly && extra.checkExceptRange;
        const bandBefore = distance(enc, actorId, targetId);
        let band = bandBefore;
        let moved = 0;
        // A movement command has its own focus. Old/V3 callers did not carry it, so they keep the attack target as
        // their focus; Prototype C explicitly carries null for "move closer to the group / into the middle".
        const moveTarget = extra.moveTarget === undefined ? targetId : extra.moveTarget;
        const groupMove = actorId === 'pc' && isArea && !bandArea && extra.move === 'closer' && moveTarget === null;
        // declared "close in" = the normal one-band move; EXTRA-BAND skills (Charge/Lunge/Shield Charge) add their
        // written extra band and may combine with the normal move (Content: "may combine with the normal one-band
        // Turn movement"). The normal step requires its own declaration on the C path.
        const allowed = enc.line ? 0 : (extra.move === 'closer' || extra.autoNormalMove || (!ctx.c && skill.range.extra_band) ? 1 : 0) + (skill.range.extra_band ? 1 : 0);
        // Prototype C (4.3.0-c.6.6.6, review): an area attack's reach is who stands ENGAGED with him (below), not where its
        // nominal target stands: a hound at SHORT does not veto a burst that reaches the companion at his side
        if (!groupMove && !(ctx.c && isArea && !bandArea)) {
            while (!rangeReaches(skill.range.band, band) && moved < allowed && bandIndex(band) > 0) {
                band = bandName(bandIndex(band) - 1);
                moved += 1;
            }
            if (!enc.line && skill.range.extra_band && band !== 'ENGAGED') return { illegal: `${skill.name} must end ENGAGED; ${target.name} is too far (${bandBefore})` };
            if (!checkCosts && !rangeReaches(skill.range.band, band)) {
                // T1 (Mechanikrunde): the band before his step, where his declared step brings him, and the next legal step
                const left = bandIndex(band) - bandIndex(skill.range.band);
                const range = { from: bandBefore, to: band, need: skill.range.band, moved };
                return { illegal: moved
                    ? `${target.name} is at ${bandBefore}; his declared approach brings him to ${band}; ${skill.name} reaches ${skill.range.band} at most (${left} more band${left > 1 ? 's' : ''} to close: another step closer or a sprint first)`
                    : `${target.name} is at ${bandBefore}; ${skill.name} reaches ${skill.range.band} at most and no movement was declared with it (step closer first)`, range };
            }
        }
        // Area legality is evaluated at the position the declared one-band move would actually create. This is only a
        // preview here: movement is committed below together with the otherwise legal action.
        const plannedBand = (c) => {
            const before = distance(enc, actorId, c.id);
            if (actorId !== 'pc' || extra.move !== 'closer') return before;
            if (moveTarget !== null && c.id !== moveTarget) return before;
            return bandName(bandIndex(before) - 1);
        };
        const selectedBand = areaBand(skill, plannedBand(target));
        // GPT-U31-01: his area at wild quarry on purpose is at the quarry of its kind (scene_handles.js quarryKin)
        const explicit = [targetId, ...(actorId === 'pc' ? quarryKin(state, targetId) : []), ...(extra.crowd ? extra.field || [] : [])];
        const plannedAreaTargets = isArea ? Object.values(enc.combatants)
            .filter((c) => areaVictim(ctx, actor, c, explicit) && (!bandArea || c.current.cover !== 'full') && plannedBand(c) === selectedBand)
            .map((c) => c.id) : [];
        if (isArea && !plannedAreaTargets.length && !(checkCosts && areaVictim(ctx,actor,target,explicit))) {
            // GPT-MECH-02 (Mechanik-Naturtest, N5 B for an area around him: Cleave, Arcane Burst): when the one he steps
            // toward (else the attack's nominal target) is still out of the area's reach after his declared movement, the
            // refusal is the reach refusal of a single attack (T1 wording and range), so that his declared step is made and
            // the attack is not, before a fight (src/engine.js approachBeforeFight), in one (approachInstead) and from the
            // HUD (src/action_input.js) alike. Any other empty area (no valid foe in reach for another reason) and a step
            // toward no one in particular (the whole field one band nearer, Prototype C groupMove) as before.
            const focus = ctx.c && actorId === 'pc' && !bandArea && !groupMove && !extra.freeApproach ? enc.combatants[enc.line ? targetId : moveTarget ?? targetId] : null;
            if (focus && focus.id !== actorId && alive(focus) && !rangeReaches(skill.range.band, plannedBand(focus))) {
                const from = distance(enc, actorId, focus.id), to = plannedBand(focus);
                const step = to !== from ? 1 : 0;
                const left = bandIndex(to) - bandIndex(skill.range.band);
                const range = { from, to, need: skill.range.band, moved: step };
                return { illegal: step
                    ? `${focus.name} is at ${from}; his declared approach brings him to ${to}; ${skill.name} reaches ${skill.range.band} at most (${left} more band${left > 1 ? 's' : ''} to close: another step closer or a sprint first)`
                    : `${focus.name} is at ${from}; ${skill.name} reaches ${skill.range.band} at most and no movement was declared with it (step closer first)`, range };
            }
            return { illegal: bandArea ? `${skill.name} needs a valid target in ${selectedBand || "a chosen band"} after the declared movement` : `${skill.name} needs a valid target ENGAGED with ${actor.name} after the declared movement` };
        }
        // resources (after legality of target/range, before RNG): Cost + Ammo committed together (Core #21)
        const cost = skillCostAmount(content, skill, byItem ? 1 : actor.fixed.actions[skill.id].prof, actor.fixed.passive?.cost, true);
        if (skill.cost && actor.current[skill.cost.resource] < cost) {
            return { illegal: `${actor.name} lacks ${skill.cost.resource.toUpperCase()} for ${skill.name} (${actor.current[skill.cost.resource]} < ${cost})` };
        }
        // MV-09 (E1): his technique bound to a weapon needs that weapon in hand now (after a draw of this phase too)
        const need = !byItem ? weaponNeed(skill, actor.fixed.weapon_family, actor.fixed.offhand) : null;
        if (need) return { illegal: `${skill.name} needs ${need}${skill.offhand ? "" : " (draw another weapon first)"}` };
        let ammoUsed = 0;
        // .318: the arrow this shot takes (named, chosen, else plain; Alaric never a special one he did not choose)
        const arrow = arrowFor(content, actor, skill, extra.ammo || null, actorId === 'pc');
        if (arrow?.illegal) return { illegal: arrow.illegal };
        if (arrow) ammoUsed = skill.ammo.qty;
        // .281 (GPT-280-05): the band this attack's area would strike, as the booked record names it (area_band below)
        const physicalTargets = burst ? uniqIds([targetId,...(enc.line ? burstCaught({...state,encounter:enc},targetId,actorId) : extra.burst || [])])
            .filter(id=>enc.combatants[id] && areaVictim(ctx,actor,enc.combatants[id],[],true)) : null;
        if (extra.validateOnly) return { legal:true, targets:burst ? physicalTargets : isArea ? plannedAreaTargets : [targetId], cost, band, moved, ...(isArea ? { area_band:selectedBand } : {}), ...(arrow ? { ammo: { item: arrow.key, used: ammoUsed } } : {}) };
        // commit movement + costs
        if (groupMove) {
            const change = repositionPc(enc, 'pc', -1, null);
            record.move = { bands: 1, dir: 'closer', change };
        } else if (isArea && actorId === 'pc' && extra.move === 'closer' && moveTarget && enc.combatants[moveTarget] && plannedBand(enc.combatants[moveTarget]) !== distance(enc, actorId, moveTarget)) {
            const change = repositionPc(enc, 'pc', -1, moveTarget);
            record.move = { bands: 1, dir: 'closer', change };
        } else if (moved) {
            record.move = { bands: moved, from: bandBefore, to: band };
            setDistance(enc, actorId, targetId, band);
            if (actorId !== 'pc') actor.current.cover = 'none'; // leaving a position leaves its cover
        }
        if (cost) {
            record.cost = { resource: skill.cost.resource, amount: cost, before: actor.current[skill.cost.resource] };
            actor.current[skill.cost.resource] -= cost;
            record.cost.after = actor.current[skill.cost.resource];
        }
        if (extra.link) {
            const b=extra.linkFee;
            b.before=actor.current[b.resource];
            actor.current[b.resource]-=b.amount;
            b.after=actor.current[b.resource];
        }
        if (ammoUsed) {
            // a thrifty quiver keeps some (drawn once by the shot's place in the fight); the rest are used up
            const keep = actorId === 'pc' ? kept(actor, ammoUsed, `${enc.id}|${enc.round}|${enc.log?.length ?? 0}|${actorId}|keep`) : 0;
            record.ammo = { item: arrow.key, used: ammoUsed - keep, ...(keep ? { kept: keep } : {}),
                ...(arrow.key !== plainSort(content) ? { name: arrow.info.name, bonus: arrow.bonus, info: arrow.info } : {}) };
            actor.current.ammo[arrow.key] -= ammoUsed - keep;
            if (actorId === 'pc' && extra.ammo) { actor.current.ammo_active = extra.ammo; record.ammo.chosen = true; }
        }
        // prepared-attack buffs (Feint / Focus Aim) are consumed by this attack
        let buffPowerPct = 0;
        const isRanged = skill.range.band !== 'ENGAGED';
        for (const b of effectsOf(actor, 'next_attack_buff')) {
            if (b.scope === 'ranged' && !isRanged) continue;
            buffPowerPct += b.power_pct;
            actor.current.effects = actor.current.effects.filter((e) => e !== b);
            record.consumed = (record.consumed || []).concat(b.name);
        }
        record.skill = skill.id;
        record.skill_name = skill.name;
        if (byItem) record.item = extra.item;
        // Patch 9B-2: a combat Passive whose condition holds now adds its ATK/MATK to the attack's
        const edge = actor.fixed.passive ? passiveNow(ctx, actor, {skill, opening:!!extra.opening}) : null;
        const power = { atk: actor.fixed.atk + (edge?.stat.ATK || 0), matk: actor.fixed.matk + (edge?.stat.MATK || 0) };
        if (edge && (edge.stat.ATK || edge.stat.MATK)) record.passive = edge.names;
        const raw = rawPower(skill, actor.fixed.stats, power) + (ammoUsed ? arrow.bonus : 0);
        if (isArea) record.area_band = selectedBand;
        record.raw = raw;
        record.raw_text = rawPowerText(skill, actor.fixed.stats, power) + (ammoUsed && arrow.bonus ? ` + ${arrow.bonus} ${arrow.info.name}` : '');
        const opts = { raw, edge, link:extra.link, profPower: prof.power, buffPowerPct, ambush: !!extra.opening, skill, area: !!(isArea || burst), pierce: ammoUsed ? arrow.pierce : 0 };
        record.strikes = [];
        // .318 / CP318-05 (.319): an arrow's effect marks the one it struck at once (a second strike of the same shot reads
        // it), through the end of the archer's next turn, so his own next attack profits too; existing primitives, the
        // same named effect does not stack (Core #13)
        const fx = ammoUsed && arrow.info.effect?.kind !== 'pierce' ? arrow.info.effect : null;
        const strike = (foe) => {
            const hit = resolveStrike(ctx, actor, foe, skill.attack, {...opts, strikeIndex:record.strikes.length});
            record.strikes.push(hit);
            if (!fx || !alive(foe)) return;
            const name = `${fx.name} Arrow`, mark = { source: actorId, expires: 'end_of_source_next_turn', name, round: enc.round };
            addEffect(foe, fx.kind === 'temp_def' ? { ...mark, kind: 'temp_def', value: -fx.value } : { ...mark, kind: 'incoming_damage_reduction', pct: -fx.value });
            record.arrow_effect = { name, target: foe.id, text: fx.kind === 'temp_def' ? `DEF −${fx.value}` : `takes +${fx.value}% damage` };
        };
        // A burst or area visits each victim once. A repeated single-target attack
        // stops immediately on defeat. Projection uses this same order without rolls.
        for (const id of strikeOrder(skill, physicalTargets || (isArea ? plannedAreaTargets : [targetId]))) {
            const foe = enc.combatants[id];
            if (alive(foe)) strike(foe);
        }
        if (content.rules.fe && edge) {
            if ((edge.crit_pp || edge.crit_power) && record.strikes.some(hit => hit.crit_roll)) record.passive = edge.names;
            feRecover(actor, record, edge, id => {
                const foe = enc.combatants[id];
                return isOpponent(actor, foe) && foe.side !== 'neutral' && !foe.current.surrendered;
            });
        }
        for (const s of record.strikes) if (s.defeated) onDefeat(ctx, enc.combatants[s.target], record);
        // .318: his arrows used up in this fight, for what he may gather after it (the log keeps only its last records)
        if (ammoUsed && actorId === 'pc' && record.ammo.used) (enc.shots ||= []).push({ item: arrow.key, used: record.ammo.used, hits: record.strikes.length, round: enc.round, ...(record.ammo.info ? { info: record.ammo.info } : {}) });
        // post-attack effects (Guarded Thrust)
        for (const eff of skill.effects) {
            if (eff.kind === 'post_attack_temp_def' || content.rules.fe && eff.kind === 'post_attack_temp_mdef') addEffect(actor, protectiveEffect(enc,actorId,actorId,skill,{ kind: eff.kind === 'post_attack_temp_def' ? 'temp_def' : 'temp_mdef', value: postAttackDef(content, state, eff, actor, skill), source: actorId, expires: 'start_of_source_next_turn', name: skill.name, round: enc.round }));
        }
        // a declared step back ("I kite backwards and Power Shot", Testrun 4) is the Turn's normal one-band move (Core
        // #12/#24: one move + one Main Action, either order); taken after the attack, so the attack keeps its range
        if (extra.move === 'away' && actorId === 'pc' && !moved) {
            const change = repositionPc(enc, 'pc', 1, null);
            if (change) record.after_move = { dir: 'away', change };
        }
        return record;
    }
    // ---- creature natural attack
    const band = distance(enc,actorId,targetId);
    let b = band;
    let moved = 0;
    if (!rangeReaches(actor.fixed.attack.range, b) && extra.move === 'closer' && bandIndex(b) > 0) {
        b = bandName(bandIndex(b) - 1);
        moved = 1;
    }
    if (!rangeReaches(actor.fixed.attack.range, b)) return { illegal: `${actor.name} cannot reach ${enc.line ? target.name : 'Alaric'} from ${band}` };
    const swarm=actor.fixed.tactic==='swarm', count=swarm ? swarmCount(actor) : 1;
    if (swarm && (!count || !canFight(enc,actorId,targetId))) return {illegal:'No valid swarm attack'};
    if(extra.validateOnly) return {legal:true,targets:[targetId],cost:0,band:b,moved};
    if (moved) { record.move = { bands: 1, from: band, to: b }; actor.current.band = b; actor.current.cover = 'none'; }
    record.skill_name = actor.fixed.attack.name;
    record.raw = actor.fixed.atk;
    // Monster A2 (.186, K7): a humanoid's melee weapon names its attack (the anchor's values); without one as before
    record.raw_text = actor.fixed.attack.weapon ? `${actor.fixed.attack.name} Raw = ATK ${actor.fixed.atk}` : `natural attack Raw = ATK ${actor.fixed.atk}`;
    const attack = { damage_type: actor.fixed.attack.damage_type };
    if (ctx.patternPower?.actor===actorId && ctx.patternPower.pct!==100) {
        record.raw=num(record.raw*ctx.patternPower.pct/100);
        record.raw_text+=' × '+ctx.patternPower.pct+'% = '+record.raw;
    }
    // Snapshot density once per action. A sting is a native strike, with its own
    // mitigation, variance and crit. Only the first can spend the ambush.
    record.strikes=[];
    for (let index=0;index<count;index++) {
        if (index && (!alive(target) || !canFight(enc,actorId,targetId) || !alive(actor))) break;
        const hit=resolveStrike(ctx,actor,target,attack,{raw:record.raw,strikeIndex:index,ambush:!!extra.opening && index===0});
        if (swarm) hit.index=index;
        record.strikes.push(hit);
    }
    if (swarm) Object.assign(record,{pattern:'swarm',branch:'attack',why:record.strikes.length===2?'Two stings':'One sting'});
    for (const s of record.strikes) if (s.defeated) onDefeat(ctx, enc.combatants[s.target], record);
    return record;
}

export function strikeOrder(skill, targets) {
    return skill.effects?.some(e => e.kind === 'area') ? targets : Array(skill.strikes || 1).fill(targets[0]);
}

const uniqIds = (ids) => [...new Set(ids)];

/** Patch 9B-1: the DEF an attack leaves him (Guarded Cut), by the Proficiency he locked for this fight. */
function postAttackDef(content, state, eff, actor, skill) {
    return flatEffectValue(content, eff.flat, actor.fixed.actions[skill.id]?.prof);
}

function addEffect(c, eff) {
    // same named effect does not stack magnitude (Core #13): replace, keep the stronger value
    const same = c.current.effects.find(e => e.kind===eff.kind &&
        (e.family ? effectFamily(e)===eff.family : e.name===eff.name));
    if (same && eff.family) {
        c.current.effects[c.current.effects.indexOf(same)]=eff;
        return;
    }
    if (same) {
        Object.assign(same, eff, { value: Math.max(same.value || 0, eff.value || 0) });
        return;
    }
    c.current.effects.push(eff);
}

// The menu can supply the line *after* a proposed move. The same normal
// action validator runs on the real/staged line when the player commits.
export function protectionTargets(state,enc,actor,skillRef,projectedLine,content) {
    if(!enc || !protectionFamily(resolveSkill(content,skillRef,state)))return [];
    const projected=projectedLine ? {...enc,line:projectedLine} : enc;
    return Object.keys(enc.combatants).filter(target=>
        skillAction({state,enc:projected,content},actor,skillRef,{target,validateOnly:true}).legal);
}

/** Defensive/utility Skills (Guard, Deflect, Wards, Brace, Bulwark, Endure, Evasive Step, Quickstep, Blink, Feint, Focus Aim). */
export function skillAction(ctx, actorId, skillId, extra = {}) {
    const { enc, content } = ctx;
    const actor = enc.combatants[actorId];
    const skill = skillOf(content, skillId, ctx.state);
    if (actor.model !== 'character' || !actor.fixed.actions[skill.id]) return { illegal: `${actor.name} does not know ${skill.name}` };
    const need = weaponNeed(skill, actor.fixed.weapon_family, actor.fixed.offhand);
    if (need) return { illegal: `${skill.name} needs ${need}` };
    const cost = skillCostAmount(content, skill, actor.fixed.actions[skill.id].prof, actor.fixed.passive?.cost, true);
    if (skill.cost && actor.current[skill.cost.resource] < cost) return { illegal: `${actor.name} lacks ${skill.cost.resource.toUpperCase()} for ${skill.name}` };
    // Patch 9B-2: a heal or a restore with nothing to restore is refused before anything is paid
    const who = () => ({ stats: actor.fixed.stats, pools: { hp: actor.current.hp, mp: actor.current.mp, sta: actor.current.sta }, max: { hp: actor.fixed.max_hp, mp: actor.fixed.max_mp, sta: actor.fixed.max_sta } });
    const ahead = restoration(content, skill, actor.fixed.actions[skill.id].prof, rulesetOf(ctx.state), who(), cost);
    if (ahead?.full) return { illegal: `${actor.name} is at full ${ahead.resource.toUpperCase()}: ${skill.name} has nothing to restore` };
    let mobility;
    if (enc.line && skill.effects?.some(e=>e.kind==='reposition')) {
        const step=mobility=projectMove(enc,actorId,extra.dir==='closer'?'closer':'away',extra.target,{state:ctx.state,direction:extra.direction,after:extra.after});
        if (step.illegal) return {illegal:step.illegal};
    }
    const family=protectionFamily(skill), recipient=family && extra.target!=null ? extra.target : actorId;
    if(extra.target!=null && extra.target!==actorId && !family && !skill.effects?.some(e=>e.kind==='reposition'))
        return {illegal:'This skill applies only to its user.'};
    const beneficiary=enc.combatants[recipient];
    let protection;
    if(family) {
        if(!reachProtection(ctx.state,enc,actorId,recipient))
            return {illegal:'Choose yourself or a visible, active companion or helper within SHORT and clear of full cover.'};
        const effect=skill.effects[0];
        const value=effectValue(content,effect,actor.fixed.stats,actor.fixed.actions[skill.id].prof);
        const renewal=renewProtection(enc,actorId,recipient,family,value);
        if(renewal.illegal)return renewal;
        protection={source:actorId,recipient,skillRef:skill.id,kind:effect.kind,value,family,expires:'start_of_source_next_turn',...renewal};
    }
    if (extra.validateOnly) return { legal:true, cost, ...(mobility?{move:mobility}:{}),...(protection?{protection}:{}) };
    const record = { round: enc.round, actor: actorId, kind: 'skill', skill: skill.id, skill_name: skill.name, effects: [] };
    if (cost) {
        record.cost = { resource: skill.cost.resource, amount: cost, before: actor.current[skill.cost.resource] };
        actor.current[skill.cost.resource] -= cost;
        record.cost.after = actor.current[skill.cost.resource];
    }
    if(protection) Object.assign(record,{protection,target:recipient});
    const protect=eff=>{
        const actual=protectiveEffect(enc,actorId,recipient,skill,eff,family);
        addEffect(beneficiary,actual);
        if(protection)Object.assign(protection,{effectId:actual.effectId,actionId:actual.actionId});
    };
    const st = actor.fixed.stats;
    // Patch 9B-1: a numeric non-damage effect grows with the Proficiency he locked for this fight (src/skills.js effectValue;
    // ruleset 2 only)
    const level = actor.fixed.actions[skill.id].prof;
    const ruleset = rulesetOf(ctx.state);
    for (const eff of skill.effects) {
        if (eff.kind === 'temp_def' || eff.kind === 'temp_mdef') {
            const v = effectValue(content, eff, st, level);
            protect({ kind: eff.kind, value: v, source: actorId, expires: 'start_of_source_next_turn', name: skill.name, round: enc.round });
            record.effects.push(`${eff.kind === 'temp_def' ? 'DEF' : 'MDEF'} +${v} until the start of ${actor.name}'s next turn`);
        } else if (eff.kind === 'incoming_damage_reduction') {
            protect({ kind: 'incoming_damage_reduction', pct: eff.pct, source: actorId, expires: 'start_of_source_next_turn', name: skill.name, round: enc.round });
            record.effects.push(`incoming damage -${eff.pct}% until the start of ${actor.name}'s next turn`);
        } else if (eff.kind === 'barrier') {
            const v = effectValue(content, eff, st, level);
            protect({ kind: 'barrier', hp: v, value: v, source: actorId, expires: 'start_of_source_next_turn', name: skill.name, round: enc.round });
            record.effects.push(`Barrier ${v} HP (until destroyed or the start of ${actor.name}'s next turn)`);
        } else if (eff.kind === 'damage_reduction_next') {
            protect({ kind: 'damage_reduction_next', pct: eff.pct, source: actorId, expires: 'start_of_source_next_turn', name: skill.name, round: enc.round });
            record.effects.push(`next positive damage taken -${eff.pct}%`);
        } else if (eff.kind === 'next_attack_buff') {
            addEffect(actor, { kind: 'next_attack_buff', power_pct: eff.power_pct, scope: eff.scope, source: actorId, expires: 'end_of_source_next_turn', name: skill.name, round: enc.round });
            record.effects.push(`next ${eff.scope === 'ranged' ? 'ranged ' : ''}attack +${eff.power_pct}% Modified Power`);
        } else if (eff.kind === 'heal' || eff.kind === 'restore') {
            // Patch 9B-2: after the cost, by the same rule as outside a fight (src/skills.js restoration)
            const r = restoration(content, skill, level, ruleset, who(), cost);
            actor.current[r.resource] = r.after;
            record.restore = { resource: r.resource, amount: r.after - r.before, before: r.before, after: r.after };
            if (actorId==='pc') recordUtility(ctx,skill,[],record.restore);
            record.effects.push(`${r.resource.toUpperCase()} +${r.after - r.before} (${r.before} -> ${r.after}/${r.max})`);
        } else if (eff.kind === 'reposition') {
            const before = actorId==='pc' ? Object.values(enc.combatants).filter(c=>c.side==='hostile' && alive(c))
                .map(foe=>[foe,distance(enc,actorId,foe.id)]) : [];
            const dir = extra.dir === 'closer' ? -1 : 1;
            if (mobility) {
                placeActor(enc,actorId,mobility.to);
                Object.assign(record,mobility,{focus:extra.target??null,dir:dir<0?'closer':'away'});
                record.reposition=mobility.from+' → '+mobility.to;
            } else record.reposition = repositionPc(enc, actorId, dir, extra.target);
            if (actorId==='pc') recordUtility(ctx,skill,before.filter(([foe,old])=>old!==distance(enc,actorId,foe.id)).map(([foe])=>foe));
            record.effects.push(`repositions ${record.reposition}`);
        }
    }
    if(recipient!==actorId)record.effects=record.effects.map(text=>beneficiary.name+' · '+text);
    return record;
}

/**
 * Prototype C (src/v4/planner.js): a known skill used on a thing during a fight. It is Alaric's action for the Turn:
 * the skill's cost (and arrows) are booked and a CHECK DIE is drawn for the narrator's Core #7 judgement of the attempt;
 * the engine resolves no damage and no effect on any combatant from it.
 */
export function worldAction(ctx, actorId, act) {
    const { enc, content } = ctx;
    const actor = enc.combatants[actorId];
    const skill = skillOf(content, act.skill, ctx.state);
    if (!skill || actor.model !== 'character' || !actor.fixed.actions[skill.id]) return { illegal: `${actor.name} does not know ${skill?.name || act.skill}` };
    const cost = skillCostAmount(content, skill, actor.fixed.actions[skill.id].prof, actor.fixed.passive?.cost, true);
    if (skill.cost && actor.current[skill.cost.resource] < cost) return { illegal: `${actor.name} lacks ${skill.cost.resource.toUpperCase()} for ${skill.name} (${actor.current[skill.cost.resource]} < ${cost})` };
    const need = weaponNeed(skill, actor.fixed.weapon_family, actor.fixed.offhand);
    if (need) return { illegal: `${skill.name} needs ${need}` };
    let ammoUsed = 0;
    // .318: the arrow of a shot at a thing, by the same rule as at a foe
    const arrow = arrowFor(content, actor, skill, act.ammo || null, actorId === 'pc');
    if (arrow?.illegal) return { illegal: arrow.illegal };
    if (arrow) ammoUsed = skill.ammo.qty;
    const record = { round: enc.round, actor: actorId, kind: 'ability_world', skill: skill.id, skill_name: skill.name, target_text: act.target_text || 'something', goal: act.goal || null };
    if (cost) {
        record.cost = { resource: skill.cost.resource, amount: cost, before: actor.current[skill.cost.resource] };
        actor.current[skill.cost.resource] -= cost;
        record.cost.after = actor.current[skill.cost.resource];
    }
    if (ammoUsed) {
        record.ammo = { item: arrow.key, used: ammoUsed, ...(arrow.key !== plainSort(content) ? { name: arrow.info.name, info: arrow.info } : {}) };
        actor.current.ammo[arrow.key] -= ammoUsed;
        if (actorId === 'pc') (enc.shots ||= []).push({ item: arrow.key, used: ammoUsed, hits: 0, round: enc.round, ...(record.ammo.info ? { info: record.ammo.info } : {}) });
    }
    record.check_die = ctx.dice.d100('check die');
    return record;
}

function repositionPc(enc, actorId, dir, focusId) {
    if (enc.line) return stepLine(enc,actorId,dir<0?'closer':'away',focusId).change;
    // PC reposition shifts every hostile's band relative to the PC one step (away = +1, closer = -1)
    if (actorId !== 'pc') {
        const c = enc.combatants[actorId];
        const before = c.current.band;
        c.current.band = bandName(bandIndex(before) + dir);
        return `${before} -> ${c.current.band}`;
    }
    const moved = [];
    for (const c of Object.values(enc.combatants)) {
        if (c.id === 'pc' || !alive(c) || (focusId && c.id !== focusId)) continue;
        const before = c.current.band;
        c.current.band = bandName(bandIndex(before) + dir); // Alaric moved: the others keep their own cover
        if (c.current.band !== before) moved.push(`${c.name} ${before} -> ${c.current.band}`);
    }
    return moved.join('; ');
}

/**
 * A restorative drunk in combat uses the current slot and the actor's fixed maximum.
 * Refuse before movement or consumption if missing, unknown or ineffective.
 * The caller consumes one item after resolution (src/engine.js usedUp).
 */
export function itemAction(ctx, actorId, act, { validateOnly = false } = {}) {
    const { enc, content, state } = ctx;
    const actor = enc.combatants[actorId];
    const o = state && tradeObject(state, content, act.item);
    if (!o || o.holder?.entity !== actorId || o.qty === 0) return { illegal: `${actor.name} does not hold ${o ? o.name : 'that'}` };
    const p = restoreOf(content, o);
    if (!p) return { illegal: `${o.name} is no restorative the engine knows` };
    const belt = actorId === 'pc' && content.rules.fe?.belt;
    if (belt && act.move) return { illegal: 'Drinking and moving both require the secondary action.' };
    const x = restoreEffect(content, p, { level: actor.fixed.level, current: actor.current, max: { hp: actor.fixed.max_hp, mp: actor.fixed.max_mp, sta: actor.fixed.max_sta } });
    if (x.refused) return { illegal: `${o.name}: ${x.refused}; nothing was drunk or used up` };
    if (validateOnly) return { legal:true, restore:x };
    const step = act.move ? moveAction(ctx, actorId, act.move, act.move_target,{direction:act.direction??act.implicitDirection}) : null;
    if(step?.illegal) return step;
    actor.current[x.resource] = x.after;
    return { round: enc.round, actor: actorId, kind: 'item', ...(belt ? { secondary: true } : {}), item: o.id, item_name: o.name, restore: x, ...(step ? { step: step.change, move:step } : {}) };
}

export function moveAction(ctx, actorId, dir, focusId, opts={}) {
    const { enc } = ctx;
    if (enc.line) return {round:enc.round,actor:actorId,kind:'move',dir,...stepLine(enc,actorId,dir,focusId,{state:ctx.state,...opts}),focus:focusId??null};
    const record = { round: enc.round, actor: actorId, kind: 'move', dir };
    if (actorId === 'pc') {
        record.change = repositionPc(enc, 'pc', dir === 'closer' ? -1 : 1, focusId);
        return record;
    }
    const c = enc.combatants[actorId];
    const before = c.current.band;
    if (dir === 'away' && before === 'LONG') {
        c.current.escaped = true;
        enc.escaped.push(c.id);
        record.escaped = true;
        record.change = `${before} -> out of range (escaped)`;
        return record;
    }
    c.current.band = bandName(bandIndex(before) + (dir === 'closer' ? -1 : 1));
    c.current.cover = 'none'; // leaving a position leaves its cover
    record.change = `${before} -> ${c.current.band}`;
    return record;
}

/**
 * .282 K9 (S2, GPT-282-01, ENT-381): a sprint – two band steps as the actor's whole Turn: no attack, no other action, no
 * flight. Both steps are checked before anything moves; an illegal one refuses the whole sprint (nothing booked). In
 * each of the two existing geometries, none new: on the party line two steps of stepLine (projectedStep: the edge of
 * the encounter refuses, flight leaves it); in the relative solo fight two shifts of the bands (Alaric: the foes he
 * runs from or to, each step moving at least one of them; anyone else: never past LONG, which would be an escape).
 * A step that would not move (the first one already reaches) is no sprint. It provokes nothing (S3) and is no flight (S4).
 */
const SPRINT_SHORT = 'One step already reaches: a sprint is two steps.';
export function sprintAction(ctx, actorId, dir, focusId = null, { validateOnly = false, direction } = {}) {
    const { enc } = ctx;
    const actor = enc.combatants[actorId];
    if (!actor || !['closer', 'away'].includes(dir)) return { illegal: 'Invalid movement direction' };
    const record = { round: enc.round, actor: actorId, kind: 'sprint', dir };
    const cost=sprintCost(actor.fixed.armor_class,actor.fixed.stats?.STR);
    if (cost && !(actor.current.sta >= cost)) return {illegal:'Combat sprint requires '+cost+' STA in this armor.'};
    const pay=()=>{
        if(!cost)return;
        record.cost={resource:'sta',amount:cost,before:actor.current.sta,after:actor.current.sta-cost};
        actor.current.sta-=cost;
    };
    if (enc.line) {
        const path=projectMove(enc,actorId,dir,focusId,{state:ctx.state,direction,sprint:true});
        if(path.illegal) return path;
        if(validateOnly) return {legal:true,...path};
        pay();
        placeActor(enc,actorId,path.to);
        return {...record,focus:focusId,...path,change:[path.from,path.via,path.to].join(' → ')};
    }
    const shift = dir === 'closer' ? -1 : 1;
    if (actorId === 'pc') {
        const moved = Object.values(enc.combatants).filter((c) => c.id !== 'pc' && alive(c) && (focusId ? c.id === focusId : c.side === 'hostile'));
        if (!moved.length) return { illegal: 'No opponent to run from or to.' };
        const bands = new Map(moved.map((c) => [c.id, bandIndex(c.current.band)]));
        for (let step = 1; step <= 2; step++) {
            let any = false;
            for (const [id, b] of bands) { const n = Math.max(0, Math.min(3, b + shift)); if (n !== b) any = true; bands.set(id, n); }
            if (!any) return { illegal: dir === 'closer' ? SPRINT_SHORT : `${step === 2 ? 'Sprint: ' : ''}The edge of the encounter is reached. Flee to leave it.` };
        }
        if (validateOnly) return { legal: true };
        pay();
        const changes = [];
        for (const c of Object.values(enc.combatants)) {
            if (c.id === 'pc' || !alive(c) || (focusId && c.id !== focusId)) continue;
            const before = c.current.band;
            c.current.band = bandName(bandIndex(before) + 2 * shift);
            if (c.current.band !== before) changes.push(`${c.name} ${before} -> ${c.current.band}`);
        }
        return { ...record, ...(focusId ? { focus: focusId } : {}), change: changes.join('; ') };
    }
    const before = bandIndex(actor.current.band), after = before + 2 * shift;
    if (after < 0) return { illegal: SPRINT_SHORT };
    if (after > 3) return { illegal: 'A sprint does not leave the fight: only a flight does.' };
    if (validateOnly) return { legal: true };
    pay();
    actor.current.band = bandName(after);
    actor.current.cover = 'none';
    return { ...record, change: `${bandName(before)} -> ${bandName(before + shift)} -> ${actor.current.band}` };
}

/**
 * Alaric's attack options against one opponent with the damage each would deal right now (the same Raw, Proficiency,
 * prepared-attack bonus, DEF, cover and defensive effects as resolveStrike; the range is the damage variance), so
 * the player can choose knowingly. Nothing is rolled. Attacks that cannot be used now (range after one move, cost,
 * arrows) are left out.
 * @returns {{skill, name, min, max, strikes, cover: null|'ignored'|'applies'}[]}
 */
export function damagePreview(enc, content, targetId, state = null, {opening = false, ammo = null, link = undefined} = {}) {
    const pc = enc?.combatants?.pc;
    const target = enc?.combatants?.[targetId];
    if (!pc || !target || !alive(target) || target.current.cover === 'full') return [];
    const out = [];
    const d = content.rules.damage;
    for (const [sid, known] of Object.entries(pc.fixed.actions || {})) {
        const skill = resolveSkill(content, sid, state);
        if (!skill?.attack || skill.effects?.some((e) => e.kind === 'area')) continue;
        const band = target.current.band;
        const reach = !!enc.line || rangeReaches(skill.range.band, band) || (bandIndex(band) > 0 && rangeReaches(skill.range.band, bandName(bandIndex(band) - 1)));
        const prof = PROF(content, known.prof);
        const cost = skillCostAmount(content, skill, known.prof, pc.fixed.passive?.cost, true);
        // .318: the arrow he would shoot (the one named, else his choice, else plain), as the strike takes it
        const arrow = arrowFor(content, pc, skill, ammo && (pc.current.ammo?.[ammo] || 0) >= (skill.ammo?.qty || 1) ? ammo : null, true);
        const arrows = !arrow?.illegal;
        if (!reach || (skill.cost && pc.current[skill.cost.resource] < cost) || !arrows || !weaponAllows(skill, pc.fixed.weapon_family, pc.fixed.offhand)) continue;
        const view=(enc.line || link) && attackAction({enc,state,content,c:true},'pc',targetId,sid,{validateOnly:true,autoNormalMove:!link,link,ammo:arrow?.key || null});
        if(view?.illegal || view?.approach_only) continue;
        const isRanged = skill.range.band !== 'ENGAGED';
        // review of 9B-2: the same steps, in the same order and with the same roundings, as attackAction and
        // resolveStrike: his combat Passives where he would strike from (one band closer when it needs the step), the
        // target's, its resistance; the variance at its two ends
        const trial=clone(enc);
        const struckAt = view?.band || (rangeReaches(skill.range.band, band) ? band : bandName(bandIndex(band) - 1));
        if (view?.move) placeActor(trial,'pc',view.move.to);
        if (!enc.line) trial.combatants[targetId].current.band=struckAt;
        const ctx={enc:trial,content,state};
        const edge = pc.fixed.passive ? passiveNow(ctx, trial.combatants.pc, {skill, opening}) : null;
        const raw = rawPower(skill, pc.fixed.stats, { atk: pc.fixed.atk + (edge?.stat.ATK || 0), matk: pc.fixed.matk + (edge?.stat.MATK || 0) }) + (arrow?.bonus || 0);
        const buff = effectsOf(pc, 'next_attack_buff').filter((b) => b.scope !== 'ranged' || isRanged).reduce((a, b) => a + b.power_pct, 0);
        let cover = null;
        if (partialCoverAt(target, struckAt) || projectFieldImpact(trial,'pc',targetId,skill.attack)) cover = skill.attack.ignores_partial_cover ? 'ignored' : 'applies';
        // Same first-strike pipeline. Each bound gets its own copy of consumable defences.
        const final = variance => resolveStrike({...ctx,dice:{variance:()=>variance}},trial.combatants.pc,
            clone(trial.combatants[targetId]),skill.attack,{raw,edge,profPower:prof.power,buffPowerPct:buff,ambush:opening,preview:true,link:view?.link,skill,pierce:arrow?.pierce || 0});
        const min = final(d.variance_min);
        const max = final(d.variance_max);
        // Preview the guaranteed share in the range, the random share only in the expectation.
        const trialOpts = { ambush: opening, skill, edge, buffPowerPct:buff };
        const candidate = content.rules.fe ? feCrit(content, trial.combatants.pc, trialOpts) : null;
        let odds;
        if (candidate) {
            const { chance, mult, productMult, ambush } = candidate;
            const exp = ambush ? (productMult * (1 - chance) + chance * (productMult + mult - 1)) / productMult
                : 1 + chance * (mult - 1);
            odds = { exp:num(exp), crit_chance:chance, hit_chance:null,
                crit_multiplier:ambush ? productMult + (mult - 1) : mult };
        }
        out.push({ skill: sid, name: skill.name, min, max, strikes: skill.strikes || 1, cover, ...odds });
    }
    return out;
}

import {preyOnly} from './v4/local_danger.js';
// ------------------------------------------------------------------------------------------ NPC policy
const PASSIVE_INTENTS = new Set(['hold', 'parley', 'take_cover']);

/** Deterministic NPC decision (Core #27 NPC DECISION LOCK: decided from the NPC's own state/temperament first). */
export function npcDecide(ctx, npcId, target='pc') {
    const { enc } = ctx;
    const me = enc.combatants[npcId];
    const pc = enc.combatants[target];
    const hpPct = me.current.hp / me.fixed.max_hp;
    const band = enc.line ? distance(enc,npcId,target) : me.current.band;
    // 4.3.0-c.6.6.24 (livetest 21.10.2026: restless skeletons on the rat body plan, "skittish", retreated and were chased
    // round after round): on the planner path no personality category decides; the legacy paths keep theirs
    const temper = ctx.c ? null : me.fixed.temperament || (me.fixed.sapient ? 'cautious' : 'aggressive');
    let intent = enc.intents[npcId];
    const reach = me.model === 'creature' ? me.fixed.attack.range : npcReach(ctx, me);
    const inRange = bandIndex(band) <= bandIndex(reach);
    // a strike on it (every legal V3 strike lands; records from before Combat V3 carry a Hit roll)
    const wasHit = enc.log.some((r) => r.actor !== npcId && (r.strikes || []).some((s) => s.target === npcId && (!s.hit || s.hit.success)));
    const attackOn = (r) => r.actor !== npcId && r.kind === 'attack' && (r.target === npcId || (r.strikes || []).some((s) => s.target === npcId));
    if (!alive(pc) || pc.current.hp <= 0) return { kind: 'hold', why: 'no living opponent' };
    // Core #27: the NPC decides from its own state. Being attacked since its last Turn outweighs a narrated passive
    // intent (hold / parley / take cover): Testrun 2 froze a trapper for three rounds under fire because the narrator
    // kept echoing the engine's "holds" as his next intent.
    const ownLast = enc.log.map((r) => r.actor).lastIndexOf(npcId);
    // Ruleset 2's sidestep expires on the next turn and leaves terrain cover unchanged.
    // One defensive turn gives the opponent a chance to react; under continued fire, close instead.
    const canSeekCover = me.current.cover === 'none' && enc.log[ownLast]?.kind !== 'sidestep';
    if (PASSIVE_INTENTS.has(intent) && enc.log.slice(ownLast + 1).some(attackOn)) {
        delete enc.intents[npcId];
        intent = undefined;
    }
    // Temperament is a bias, not a command. A sapient NPC that is not hostile toward Alaric and has not been
    // harmed does not open with violence merely because of a label such as "skittish". It may seek cover or hold.
    const attitude = ctx.state?.relations?.[`rel.${npcId}.attitude.pc`]?.value ?? 0;
    const harmed = me.current.hp < me.fixed.max_hp || wasHit || enc.log.some(attackOn);
    // on the planner path by what is established, not a temperament: harm, hostility toward him, an outlaw's role, or the
    // fight its own (it opened it); a person none of that holds for does not open with violence (no guard by label)
    const outlaw = () => !!ctx.state?.entities?.[npcId] && !!actorTraits(ctx.state, ctx.content, npcId, { c: true }).hostileRole;
    const holdsBack = ctx.c
        ? enc.trigger?.actor !== npcId && !opensViolence({ sapient: true, attitude, harmed, hostileRole: outlaw() }).ok
        : !opensViolence({ sapient: true, temperament: temper, attitude, harmed }).ok;
    // Passive herd members use the normal escape action instead of
    // opening an attack just because their company has been provoked.
    const animal=ctx.state?.entities?.[npcId];
    if (ctx.c && !intent && enc.trigger?.actor==='pc' && animal?.kind==='creature' &&
        animal.group && !animal.slot && animal.threat===false && preyOnly(animal.anchor) && !harmed && band!=='ENGAGED')
        return {kind:'flee',why:'startled herd'};
    if (!intent && !enc.participation?.[npcId] && !helperNow(enc, npcId) && me.fixed.sapient && holdsBack) {
        return canSeekCover && band !== 'ENGAGED' ? { kind: 'cover', why: 'not hostile, not yet harmed: seeks cover' } : { kind: 'hold', why: 'not hostile, not yet harmed' };
    }
    // Patch 4 (Prototype C): one that fled on its own last Turn goes on fleeing until it is out of the fight (live:
    // a wolf that broke for the trees turned at LONG and came back, its flight one step long); held in melee or
    // caught, it fights (npcAct), and a new intent of the story's still counts
    if (ctx.c && !intent && fleeing(enc, npcId)) return { kind: 'flee', why: 'keeps fleeing' };
    if (intent) {
        delete enc.intents[npcId];
        if (intent === 'surrender') return { kind: 'surrender', why: 'narrated intent' };
        if (intent === 'flee') return { kind: 'flee', why: 'narrated intent' };
        if (intent === 'take_cover') return { kind: 'cover', why: 'narrated intent' };
        if (intent === 'hold' || intent === 'parley') return { kind: 'hold', why: `narrated intent (${intent})` };
        if (intent === 'attack') return inRange ? { kind: 'attack' } : { kind: 'close_and_attack' };
    }
    if (ctx.c) {
        // the fight as it stands: in reach it strikes, out of reach it closes in; one that can only strike in melee and is
        // shot at from range takes cover once (a person); flight and surrender come from the story's intent (above),
        // never from a label
        if (inRange) return { kind: 'attack' };
        const lastShot = [...enc.log].reverse().find((r) => r.actor === 'pc' && r.kind === 'attack');
        const shot = lastShot && (lastShot.strikes || []).some((k) => k.target === npcId);
        if (me.fixed.sapient && shot && canSeekCover) return { kind: 'cover', why: 'shot from range, out of its reach: takes cover' };
        return { kind: 'close_and_attack' };
    }
    if (temper === 'skittish') {
        // Prototype C: skittish biases positioning; it does not itself mean "leave the encounter". An explicit narrated
        // flee intent still does that above. Otherwise a threatened skittish actor may RETREAT one band, while escape
        // from LONG needs a stronger independent reason such as being badly wounded.
        if (ctx.c) {
            if (band === 'ENGAGED') return { kind: 'attack', why: 'cornered' };
            const threatened = enc.log.slice(ownLast + 1).some(attackOn) || (ownLast < 0 && enc.trigger?.actor === 'pc');
            if (!threatened) return me.current.cover === 'none' ? { kind: 'cover', why: 'skittish, wary: seeks cover' } : { kind: 'hold', why: 'skittish, wary' };
            if (band === 'SHORT' || band === 'MEDIUM') return { kind: 'retreat', why: 'skittish, threatened: gains distance' };
            if (band === 'LONG' && hpPct <= 0.20) return { kind: 'flee', why: 'badly wounded and skittish (<=20% HP)' };
            return me.current.cover === 'none' ? { kind: 'cover', why: 'skittish at LONG: holds distance in cover' } : { kind: 'hold', why: 'skittish at LONG: holds distance' };
        }
        if (wasHit || band === 'ENGAGED') return band === 'ENGAGED' && !wasHit ? { kind: 'attack', why: 'cornered' } : { kind: 'flee', why: 'skittish, threatened' };
        return { kind: 'flee', why: 'skittish' };
    }
    if (temper === 'aggressive') {
        if (me.fixed.sapient && hpPct <= 0.15) return { kind: 'flee', why: 'badly wounded (<=15% HP)' };
        return inRange ? { kind: 'attack' } : { kind: 'close_and_attack' };
    }
    if (temper === 'defensive') {
        if (band === 'ENGAGED') return { kind: 'attack' };
        // Prototype C (4.3.0-c.6.6.5, live 15.10.2026: the strong mudwyrm held in its cover three Turns while a Flame
        // Lance struck it each Turn, 84 -> 0 HP, and never answered): cover that did not keep the strikes off is no
        // defence; struck again in it, a defensive creature closes to defend itself, or flees when badly hurt
        if (ctx.c && me.current.cover !== 'none' && ownLast >= 0 && enc.log.slice(ownLast + 1).some(attackOn)) {
            return hpPct <= 0.25 ? { kind: 'flee', why: 'defensive, badly hurt in useless cover (<=25% HP)' } : { kind: 'close_and_attack', why: 'defensive, struck in its cover: closes to defend itself' };
        }
        return me.current.cover === 'none' ? { kind: 'cover', why: 'defensive' } : { kind: 'hold', why: 'defensive, in cover' };
    }
    // cautious
    if (hpPct <= 0.35) return { kind: 'flee', why: 'wounded (<=35% HP)' };
    if (inRange) return { kind: 'attack' };
    const lastPc = [...enc.log].reverse().find((r) => r.actor === 'pc' && r.kind === 'attack');
    const shotFromRange = lastPc && (lastPc.strikes || []).some((s) => s.target === npcId) && band !== 'ENGAGED';
    if (shotFromRange && me.current.cover === 'none') return { kind: 'cover', why: 'melee-only, shot from range' };
    return { kind: 'close_and_attack' };
}

// .318: any sort he carries enough of (a person shoots his cheapest, src/v4/ammo.js pickSort)
const hasAmmo = (me, s) => Object.values(me.current.ammo || {}).some((n) => n >= s.ammo.qty);

function npcWeaponAllows(me, skill) {
    // MV-09: the shared rule (derived.js weaponNeed), plus his arrows
    return weaponAllows(skill, me.fixed.weapon_family, me.fixed.offhand) && (!skill.ammo || hasAmmo(me, skill));
}

function npcReach(ctx, me) {
    if (me.model !== 'character') return 'ENGAGED';
    let best = 'ENGAGED';
    for (const sid of Object.keys(me.fixed.actions)) {
        const s = resolveSkill(ctx.content, sid, ctx.state);
        if (s && s.attack && s.range && !s.range.extra_band && bandIndex(s.range.band) > bandIndex(best)) {
            if (!npcWeaponAllows(me,s)) continue;
            best = s.range.band;
        }
    }
    return best;
}

function npcAttackSkill(ctx, me, target='pc') {
    // the NPC's best legal attack: prefer the known attack with highest raw that reaches
    const band = ctx.enc.line ? distance(ctx.enc,me.id,target) : me.current.band;
    let best = null;
    for (const sid of Object.keys(me.fixed.actions)) {
        const s = resolveSkill(ctx.content, sid, ctx.state);
        if (!s || !s.attack) continue;
        if (!npcWeaponAllows(me,s)) continue;
        // review of 9B-2: the cost its execution books (its Proficiency, its Passives' reductions)
        const cost = skillCostAmount(ctx.content, s, me.fixed.actions[s.id].prof, me.fixed.passive?.cost, true);
        if (s.cost && me.current[s.cost.resource] < cost) continue;
        const reach = s.range.extra_band ? 'SHORT' : s.range.band;
        const gap = ctx.enc.line ? relation(ctx.enc.line,me.id,target).steps : bandIndex(band);
        if (reach!=='LONG' && gap > bandIndex(reach) + 1) continue;
        const raw = rawPower(s, me.fixed.stats, { atk: me.fixed.atk, matk: me.fixed.matk });
        const bow = !!((ctx.enc.participation?.[me.id] || helperNow(ctx.enc, me.id)) && me.fixed.weapon_family === 'bow' && s.ammo && band !== 'ENGAGED');
        if (!best || (bow !== best.bow ? bow : raw > best.raw)) best = { id:s.id,raw,bow };
    }
    return best ? best.id : null;
}

/**
 * Prototype C (4.3.0-c.6.6.6, review): the Turn of someone in the fight who is not Alaric's foe (a bystander his area
 * attack caught, a companion at his side). Where they stood makes no one his enemy: unstruck, they keep out of it. A
 * companion he struck stays on his side and steps back out of reach. Anyone else he struck answers by their own nature,
 * as any combatant decides (npcDecide: temperament, wounds, reach): one that would fight him turns on him and is his
 * foe from then on; one that would flee, back off or take cover does that and stays no party to the fight. A turn
 * the story narrates (intent attack, src/v4/world.js hostile) turns them too.
 * @returns {{turned: string, decision?: object} | object} {turned} when they now fight him, else the record of the Turn
 */
function asideTurn(ctx, npcId) {
    const { enc } = ctx;
    const me = enc.combatants[npcId];
    // 4.3.0-c.6.6.7: a strike since its own last Turn; an old one was answered then
    const ownLast = enc.log.findLastIndex((r) => r.actor === npcId);
    const struck = enc.log.slice(ownLast + 1).findLast((r) => r.actor === 'pc' && (r.strikes || []).some((k) => k.target === npcId));
    const turnOn = (why, decision) => {
        me.side = 'hostile';
        me.fixed.defeat_xp = hostileXp(me, ctx.state, ctx.content, enc.pc_rank);
        return { turned: why, ...(decision ? { decision } : {}) };
    };
    if (enc.intents[npcId] === 'attack') return turnOn('as the story has it');
    const who = me.side === 'ally' ? 'on Alaric\'s side' : 'no foe of his';
    if (struck && me.side !== 'ally') {
        const side = me.side;
        me.side = 'hostile';
        const decision = npcDecide(ctx, npcId);
        me.side = side;
        // 4.3.0-c.6.6.7: only one its nature lets open violence (src/policy.js: a skittish animal flees what hurt it)
        const attitude = ctx.state?.relations?.[`rel.${npcId}.attitude.pc`]?.value ?? 0;
        // 4.3.0-c.6.6.24: by what is established, not a temperament: a person struck by him may fight back; a creature
        // the story showed as no foe (threat: false, the packhorse) backs away; any other creature struck answers
        const may = me.fixed.sapient ? opensViolence({ sapient: true, attitude, harmed: true, band: me.current.band }).ok : ctx.state?.entities?.[npcId]?.threat !== false;
        if (may && (decision.kind === 'attack' || decision.kind === 'close_and_attack')) return turnOn(`struck by his ${struck.skill_name || 'attack'}`, decision);
        if (!['surrender', 'hold', 'attack', 'close_and_attack'].includes(decision.kind)) return { ...npcAct(ctx, npcId, decision), why: `${who}, struck by his ${struck.skill_name || 'attack'}: ${decision.why || decision.kind}` };
    }
    if (struck && me.current.band !== 'LONG') return { ...moveAction(ctx, npcId, 'away'), kind: 'move', dir: 'away', why: `${who}, struck by his ${struck.skill_name || 'attack'}: steps back out of reach` };
    return { round: enc.round, actor: npcId, kind: 'hold', why: `${who}: keeps out of the fight` };
}

/**
 * .279 (K3.2): can this actor strike that foe in this Turn by the product's own legality? The attack it would choose
 * (npcAttackSkill: its known skills, weapon, ammunition and resources; a creature's natural attack) after at most its
 * one normal step, checked by attackAction as a dry run on a copy of the line (edge, cover, relation, reach, contact).
 * No dice, no resource, nothing moved.
 */
export function reachesThisTurn(ctx, actorId, targetId) {
    const me = ctx.enc.combatants[actorId];
    const sid = me.model === 'creature' ? null : npcAttackSkill(ctx, me, targetId);
    if (me.model !== 'creature' && !sid) return false;
    return !attackAction(ctx, actorId, targetId, sid, { autoNormalMove: true, validateOnly: true }).illegal;
}

function npcTurn(ctx, npcId) {
    const me = ctx.enc.combatants[npcId];
    // A person who agreed to an independent escape signals it on a real
    // activation. A failed breakaway spends the next turn, as for any runner.
    const rescue=ctx.state?.rescues?.[npcId];
    if(rescue?.phase==='agreed' && helperNow(ctx.enc,npcId) && ctx.state.helpers?.[npcId]?.request===rescue.consentRef) {
        if(me.current.departure===rescue.id)return actorFlight(ctx,npcId);
        me.current.departure=rescue.id;
        return {round:ctx.enc.round,actor:npcId,kind:'hold',departure:true,why:'Preparing to break away on the next turn'};
    }
    // User29 P06: an active helper chooses, strikes, moves and flees as a companion does (never bound by group orders)
    if (sharedFight(ctx.enc) && (me.side==='hostile' || ctx.enc.participation[npcId] || helperNow(ctx.enc, npcId))) {
        const anchor=ctx.state?.entities[npcId]?.profile?.anchor;
        const traits=ctx.content.monsters?.loot?.anchors?.[anchor];
        // Ordinary fauna already have a disposition and a natural attack. Humanoid
        // equipment profiles and creatures without an established bias keep retaliation.
        const instinctive = !!traits && !traits.humanoid && !!me.fixed.temperament && me.fixed.attack?.damage_type === 'physical';
        // .282 K9 (S1, GPT-282-02): tactically minded from what its profile already holds – a person with a character
        // sheet, a humanoid body plan (goblins, ogres: the Goblin Chief of User22), a sapient one; never an instinctive animal
        const tactical = !instinctive && (me.model === 'character' || !!traits?.humanoid || !!me.fixed.sapient);
        // .282 Gegenreview (area 3, no. 2): a foe's own choice (S1); a companion follows his tactics and a protect order
        // keeps it by its charge
        const pursue = tactical && me.side === 'hostile' && me.current.priority?.kind !== 'protect';
        const target=lineTarget(ctx.enc,npcId,{instinctive,reaches:(id)=>reachesThisTurn(ctx,npcId,id),
            pursue:pursue ? (attacker,inReach)=>pursuesRanged(ctx,npcId,attacker,inReach) : null});
        if (npcId!=='pc' && ctx.enc.participation[npcId] && (ctx.enc.observe || me.current.withdrawing)) {
            // The call is shared. This actor's existing commitment and the person they
            // guard still matter when their own initiative slot actually arrives.
            const intent=ctx.enc.intents[npcId], priority=me.current.priority;
            const charge=priority?.kind==='protect' && ctx.enc.combatants[priority.target];
            const covering=charge && alive(charge) && target && distance(ctx.enc,charge.id,target)==='ENGAGED';
            const pursue=priority?.kind==='target' && target && priority.target===target;
            if (intent==='flee' || (!intent && priority?.kind!=='independent' && !covering && !pursue)) {
                delete ctx.enc.intents[npcId];
                return {...actorFlight(ctx,npcId),retreat_decision:intent==='flee'?'own flight intent':'joins group withdrawal'};
            }
        }
        if(!target) return {round:ctx.enc.round,actor:npcId,kind:'hold',why:'no visible hostile target'};
        return npcAct(ctx,npcId,null,target);
    }
    if (ctx.c && me.side !== 'hostile') {
        const aside = asideTurn(ctx, npcId);
        if (!aside.turned) return aside;
        return { ...npcAct(ctx, npcId, aside.decision), turned: aside.turned };
    }
    return npcAct(ctx, npcId);
}

// Establish the target from normal NPC priorities at publication. Once
// committed, the animal cannot acquire a replacement target on this turn.
function canCommit(ctx,id) {
    const {enc}=ctx;
    if (fleeing(enc,id) || enc.intents[id] && enc.intents[id]!=='attack') return false;
    return !sharedFight(enc) || lineTarget(enc,id,{instinctive:true,reaches:t=>reachesThisTurn(ctx,id,t)})==='pc';
}

function patternTurn(ctx,id) {
    const {enc}=ctx, plan=takePattern(enc,id);
    if (!plan) return null;
    const pattern=plan.patternRef;
    const stop=(why,branch='lost')=>({round:enc.round,actor:id,kind:'hold',pattern,branch,why});
    if (plan.closed) return stop(plan.closed);
    const decision=npcDecide(ctx,id,'pc');
    if (!['attack','close_and_attack'].includes(decision.kind)) return npcAct(ctx,id,decision);
    const branch=patternBranch(plan,distance(enc,id,'pc'));
    if (branch.kind==='stop') return {...stop('Rope held · grab blocked','secured'),anchorRef:plan.anchorRef,intentId:plan.id};
    if (branch.kind==='steal') return stealCargo(enc,plan);
    if (branch.kind==='miss') return stop(pattern==='sweep'?'Heavy sweep falls short':'Spring falls short','miss');
    const actions=[{kind:'attack',target:'pc',skill:null}];
    if (branch.steps) actions.unshift({kind:'move',dir:'closer',target:'pc'});
    const phase=orderedPhase({...ctx,patternPower:{actor:id,pct:branch.pct}},actions,{actor:id});
    if (phase.illegal) return stop('No clear path for the strike');
    return {steps:phase.records.map(r=>({...r,pattern,branch:r.kind==='move'?'step':branch.kind,
        why:pattern==='raid'?'Grab abandoned · bite in contact':pattern==='sweep'?'Heavy sweep':branch.steps?'Leaping strike':'Strike in contact'}))};
}

// Normal initiative slots only. A committed turn has exactly one target and one step.
export const RUSH_WARNING=rushCue;
function rushTurn(ctx,id,maySignal) {
    const {enc}=ctx, me=enc.combatants[id];
    if (me.fixed.tactic!=='rush' || !ctx.c || !enc.line || me.current.rush==='spent') return null;
    const pending=me.current.rush==='ready';
    if (pending) me.current.rush='spent';
    if (Object.keys(enc.combatants).length!==2 || me.side!=='hostile' || !alive(enc.combatants.pc) ||
        !pending && !visibleToPc(ctx.state,id) || enc.combatants.pc.current.peace) return null;
    if (!seesOpponent(ctx.state,id) || !canFight(enc,id,'pc') || enc.combatants.pc.current.cover==='full')
        return {round:enc.round,actor:id,kind:'hold',why:'No clear target'};
    const band=distance(enc,id,'pc');
    if (!pending && (!maySignal || band!=='MEDIUM')) return null;
    const decision=npcDecide(ctx,id,'pc');
    if (!['attack','close_and_attack'].includes(decision.kind)) return npcAct(ctx,id,decision);
    const hold=why=>({round:enc.round,actor:id,kind:'hold',rush:'stop',why});
    if (!pending) {
        const step=moveAction(ctx,id,'closer','pc');
        if(step.illegal || distance(enc,id,'pc')!=='SHORT') return hold('No clear run');
        me.current.rush='ready';
        return {...step,rush:'prepare',why:RUSH_WARNING};
    }
    if (band==='ENGAGED') return hold('Rush jammed at close quarters');
    if (band!=='SHORT') {
        const step=moveAction(ctx,id,'closer','pc');
        return step.illegal ? hold('Rush blocked') : {...step,rush:'miss',why:'Rush falls short'};
    }
    const phase=orderedPhase(ctx,[{kind:'move',dir:'closer',target:'pc'},{kind:'attack',target:'pc',skill:null}],{actor:id});
    if(phase.illegal) return hold('Rush blocked');
    return {steps:phase.records.map((r,i)=>i===0?{...r,rush:'charge',why:'Straight rush'}:r)};
}

function npcAct(ctx, npcId, decided = null, target='pc') {
    const { enc } = ctx;
    const me = enc.combatants[npcId];
    let decision = decided || npcDecide(ctx, npcId,target);
    if(sharedFight(enc) && decision.kind==='flee') return actorFlight(ctx,npcId);
    // Prototype C (4.3.0-c.6.6): caught after a chase, it does not run again in this fight; it fights back
    if (ctx.c && me.current.caught && (decision.kind === 'flee' || decision.kind === 'retreat')) decision = { kind: 'attack', why: 'caught: cornered' };
    if (decision.kind === 'surrender') {
        if (enc.participation?.[npcId]) enc.participation[npcId].to=enc.pending_xp;
        const helping = helperNow(enc, npcId);
        if (helping) helperOut(enc, npcId);
        me.current.surrendered = true;
        // livetest 21.10.2026: a surrender ends its part in the fight but is no defeat: no XP (a kill later gives it, once)
        if (!enc.participation?.[npcId] && !helping && !enc.defeated.includes(npcId)) enc.defeated.push(npcId);
        return { round: enc.round, actor: npcId, kind: 'surrender', why: decision.why, pending_xp_added: 0 };
    }
    if (decision.kind==='flee' && enc.line && distance(enc,npcId,target)==='LONG') {
        me.current.escaped=true;
        enc.escaped.push(npcId);
        return {round:enc.round,actor:npcId,kind:'move',dir:'away',escaped:true,fleeing:true,change:'LONG -> out of range (escaped)',why:decision.why};
    }
    if (decision.kind === 'flee') return { ...moveAction(ctx, npcId, 'away',target), why: decision.why, ...(ctx.c ? { fleeing: true } : {}) };
    if (ctx.c && decision.kind === 'retreat' && distance(enc,npcId,target) === 'LONG')
        return {round:enc.round,actor:npcId,kind:'hold',why:'already at LONG; only a full flight leaves the encounter'};
    if (decision.kind === 'retreat') return { ...moveAction(ctx, npcId, 'away',target), kind: 'move', dir: 'away', why: decision.why };
    if (decision.kind === 'cover' && ctx.c) return {...sidestep(ctx,npcId),why:decision.why};
    if (decision.kind === 'cover') {
        const before = me.current.cover;
        let change = '';
        if (distance(enc,npcId,target) !== 'LONG' && before === 'none') change = `${moveAction(ctx, npcId, 'away',target).change}, `;
        me.current.cover = 'partial';
        return { round: enc.round, actor: npcId, kind: 'cover', why: decision.why, change: `${change}cover ${before} -> partial` };
    }
    if (decision.kind === 'hold') return { round: enc.round, actor: npcId, kind: 'hold', why: decision.why };
    // attack (optionally after one band of movement)
    const move = decision.kind === 'close_and_attack' ? 'closer' : null;
    if (sharedFight(enc) && move==='closer') {
        const skill=me.model==='creature'?null:npcAttackSkill(ctx,me,target);
        if (skill || me.model==='creature') {
            const phase=orderedPhase(ctx,[{kind:'move',dir:'closer',target},{kind:'attack',target,skill}],{actor:npcId});
            if (!phase.illegal) return {steps:phase.records};
        }
    }
    if (me.model === 'creature') {
        const r = attackAction(ctx, npcId, target, null, { move });
        if (r.illegal) {
            if (move) return closeIn(ctx, npcId, target, 'closing distance');
            return { round: enc.round, actor: npcId, kind: 'hold', why: r.illegal };
        }
        return r;
    }
    // Patch 9B-2 (ruleset 2): a trained person uses a defense or a feint it knows when the fight calls for it
    const tactic = npcTactic(ctx, me, decision,target);
    if (tactic) {
        const t = skillAction(ctx, npcId, tactic.skill, { dir: 'away' });
        if (!t.illegal) {
            me.current.tactics = (me.current.tactics || 0) + 1;
            return { ...t, why: tactic.why };
        }
    }
    let sid = npcAttackSkill(ctx, me,target);
    if (!sid) return move ? closeIn(ctx, npcId, target, 'closing distance (no attack reaches)') : { round: enc.round, actor: npcId, kind: 'hold', why: 'no usable attack' };
    const r = attackAction(ctx, npcId, target, sid, { move, autoNormalMove: true });
    if (r.illegal) {
        if (move) return closeIn(ctx, npcId, target, 'closing distance');
        return { round: enc.round, actor: npcId, kind: 'hold', why: r.illegal };
    }
    return r;
}

/**
 * .282 K9 (S2, GPT-282-01): an actor going for a foe its attack does not reach after one step sprints (two steps, its
 * whole Turn) where both steps are legal; else it takes its one step, as before. Opponents and companions alike, in
 * either geometry; no flight, no attack, nothing provoked.
 */
function closeIn(ctx, npcId, target, why) {
    if (!sprintAction(ctx, npcId, 'closer', target, { validateOnly: true }).illegal)
        return { ...sprintAction(ctx, npcId, 'closer', target), why };
    return { ...moveAction(ctx, npcId, 'closer', target), why };
}

/**
 * .282 K9 (S1, GPT-282-02, ENT-382): may this tactically minded actor keep after the attacker who struck it from range,
 * although another foe is in its reach? Only a dangerous one: that attacker's own last blow on it came from range (its
 * attack reaches beyond ENGAGED), it has done it at least as much harm as any foe now in its reach, and the actor can
 * still close in on it (a sprint or a step). Never a duty: where a foe in reach hurts it more, it fights that one.
 */
export function pursuesRanged(ctx, actorId, attacker, inReach) {
    const { enc } = ctx;
    const harm = (who) => enc.log.reduce((n, r) => n + (r.actor === who ? (r.strikes || []).filter((k) => k.target === actorId).reduce((m, k) => m + Math.max(0, (k.hp_before ?? 0) - (k.hp_after ?? 0)), 0) : 0), 0);
    const last = enc.log.findLast((r) => r.actor === attacker && (r.strikes || []).some((k) => k.target === actorId));
    const a = enc.combatants[attacker];
    if (!last || !a) return false;
    const reach = last.skill ? resolveSkill(ctx.content, last.skill, ctx.state)?.range?.band : a.model === 'creature' ? a.fixed.attack?.range : null;
    if (!reach || reach === 'ENGAGED') return false;
    const own = harm(attacker);
    if (!own || inReach.some((id) => harm(id) > own)) return false;
    return !sprintAction(ctx, actorId, 'closer', attacker, { validateOnly: true }).illegal || !projectedStep(enc, actorId, 'closer', attacker).illegal;
}

const GUARDS = { temp_def: 'physical', temp_mdef: 'magical', barrier: 'any', incoming_damage_reduction: 'any', damage_reduction_next: 'any' };
const NPC_TACTICS_PER_FIGHT = 3;

/**
 * Patch 9B-2: a defense or a feint a trained person (an NPC with a character sheet) uses instead of its attack, or null
 * (then it attacks as before). Ruleset 2 only, and only when it would attack anyway (flight, cover, holding and
 * surrender are decided as before). From the fight's snapshot alone, deterministic:
 *  - a defense when it is under concrete threat: struck since its own last Turn by a foe still in the fight, down to
 *    75% of its HP or less, with no protection of its own on it; one that guards against what struck it (a DEF bonus
 *    against a physical blow, an MDEF bonus against magic, a Barrier or a damage reduction against either);
 *  - a feint when it was not struck, its foe is in its reach, it can pay the feint and then its best attack, and the
 *    foe's defense makes a prepared blow the better one (DEF at least 65% of its attack's power: then a feint and one
 *    blow do more than two blows);
 *  - never two such actions in a row, never more than three in one fight; one it cannot pay is none.
 */
export function npcTactic(ctx, me, decision, target='pc') {
    const { enc, content } = ctx;
    if (me.model !== 'character' || !['attack', 'close_and_attack'].includes(decision.kind)) return null;
    if ((me.current.tactics || 0) >= NPC_TACTICS_PER_FIGHT) return null;
    const ownLast = enc.log.findLastIndex((r) => r.actor === me.id);
    if (ownLast >= 0 && enc.log[ownLast].kind === 'skill') return null;
    const known = Object.keys(me.fixed.actions).map((sid) => resolveSkill(content, sid, ctx.state)).filter((s) => s && !s.attack && !s.item && npcWeaponAllows(me, s));
    const payable = (s, spent = 0) => !s.cost || me.current[s.cost.resource] - spent >= skillCostAmount(content, s, me.fixed.actions[s.id].prof, me.fixed.passive?.cost, true);
    // 9D: existing self-heals/restores are executable; choose only a concrete recovery, at most the existing tactics cap.
    for (const skill of known.filter((k) => payable(k))) {
        const paid = skillCostAmount(content, skill, me.fixed.actions[skill.id].prof, me.fixed.passive?.cost, true);
        const r = restoration(content, skill, me.fixed.actions[skill.id].prof, rulesetOf(ctx.state), { stats: me.fixed.stats, pools: me.current, max: { hp: me.fixed.max_hp, mp: me.fixed.max_mp, sta: me.fixed.max_sta } }, paid);
        if (!r || r.full || r.after <= r.before) continue;
        if (r.resource === 'hp' && me.current.hp <= 0.5 * me.fixed.max_hp) return { skill: skill.id, why: 'hurt to half HP or less: restores HP with a known Skill' };
        if (r.resource !== 'hp' && Object.keys(me.fixed.actions).some((id) => {
            const a = resolveSkill(content, id, ctx.state);
            if (!a?.attack || a.cost?.resource !== r.resource) return false;
            const cost = skillCostAmount(content, a, me.fixed.actions[id].prof, me.fixed.passive?.cost, true);
            return me.current[r.resource] < cost && r.after >= cost;
        })) return { skill: skill.id, why: 'a known restore makes an otherwise unaffordable attack payable' };
    }
    const blows = enc.log.slice(ownLast + 1).filter((r) => r.kind === 'attack' && enc.combatants[r.actor] && isOpponent(me, enc.combatants[r.actor]) && (r.strikes || []).some((k) => k.target === me.id));
    if (blows.length) {
        const by = enc.combatants[blows.at(-1).actor];
        const kind = attackType(ctx, blows.at(-1));
        const guarded = me.current.effects.some((e) => GUARDS[e.kind]);
        if (!alive(by) || guarded || me.current.hp > 0.75 * me.fixed.max_hp) return null;
        const fits = (s) => s.effects.some((e) => GUARDS[e.kind] === 'any' || GUARDS[e.kind] === kind);
        // review of .52: their own technique (a defensive signature) first, when it fits and they can pay it; else as before
        const guard = known.find((s) => s.origin?.kind === 'signature' && fits(s) && payable(s)) || known.find((s) => fits(s) && payable(s));
        if (guard) return { skill: guard.id, why: `struck by ${by.name} and hurt (${me.current.hp}/${me.fixed.max_hp} HP): guards with ${guard.name}` };
        return null;
    }
    if (decision.kind !== 'attack') return null;
    const feint = known.find((s) => s.effects.some((e) => e.kind === 'next_attack_buff' && e.scope === 'attack') && payable(s));
    if (!feint || me.current.effects.some((e) => e.kind === 'next_attack_buff')) return null;
    const sid = npcAttackSkill(ctx, me,target);
    const blow = sid ? resolveSkill(content, sid, ctx.state) : null;
    if (!blow || blow.range.band !== 'ENGAGED' || distance(enc,me.id,target) !== 'ENGAGED') return null;
    const spent = feint.cost ? skillCostAmount(content, feint, me.fixed.actions[feint.id].prof, me.fixed.passive?.cost, true) : 0;
    const then = blow.cost ? skillCostAmount(content, blow, me.fixed.actions[blow.id].prof, me.fixed.passive?.cost, true) : 0;
    if (blow.cost && (blow.cost.resource === feint.cost?.resource ? me.current[blow.cost.resource] - spent : me.current[blow.cost.resource]) < then) return null;
    const pc = enc.combatants[target];
    const magical = blow.attack.damage_type === 'magical';
    let defense = (magical ? pc.fixed.mdef : pc.fixed.def) + tempDefense(pc, magical);
    const power = rawPower(blow, me.fixed.stats, { atk: me.fixed.atk, matk: me.fixed.matk });
    if (defense < 0.65 * power) return null;
    return { skill: feint.id, why: `${pc.name}'s guard (${magical ? 'MDEF' : 'DEF'} ${defense}) blunts a plain blow: feints first` };
}

/** The damage type of a record's attack (a skill's, or a creature's natural attack). */
function attackType(ctx, r) {
    const actor = ctx.enc.combatants[r.actor];
    if (actor?.model === 'creature') return actor.fixed.attack?.damage_type === 'magical' ? 'magical' : 'physical';
    return resolveSkill(ctx.content, r.skill, ctx.state)?.attack?.damage_type === 'magical' ? 'magical' : 'physical';
}

// ------------------------------------------------------------------------------------------ turn loop
function startTurn(enc, actorId) {
    pruneProtection(enc);
    // effects anchored to the start of their source's next Turn expire now (Core #13)
    for (const c of Object.values(enc.combatants)) {
        c.current.effects = c.current.effects.filter((e) => !(e.source === actorId && e.expires === 'start_of_source_next_turn' && e.round < enc.round_marker));
    }
}

function endTurn(enc, actorId) {
    for (const c of Object.values(enc.combatants)) {
        c.current.effects = c.current.effects.filter((e) => !(e.source === actorId && e.expires === 'end_of_source_next_turn' && e.round < enc.round_marker - 0.5));
    }
}

/**
 * Prototype C (4.3.0-c.6.6.7): who in the fight is no foe of his, alive, and struck by him since their own last Turn: their
 * answer to the strike is still due when the fight would end (runCombat). One answer per strike; an old one is answered.
 */
function reactionsDue(enc) {
    const pc = enc.combatants.pc;
    if (pc.current.defeated || pc.current.escaped) return [];
    return enc.order.filter((id) => {
        const c = enc.combatants[id];
        if (id === 'pc' || c.current.peace || c.side === 'hostile' || !alive(c) || c.current.surrendered) return false;
        const hit = enc.log.findLastIndex((r) => r.actor === 'pc' && (r.strikes || []).some((k) => k.target === id));
        return hit >= 0 && enc.log.findLastIndex((r) => r.actor === id) < hit;
    });
}

function terminal(enc) {
    const pc = enc.combatants.pc;
    // Prototype C (4.3.0-c.6.6.6, review): an attack of his that opens a fight among no foes (an area attack among
    // bystanders) is resolved before the fight can be over
    const opening = enc.trigger?.actor === 'pc' && !enc.trigger.engage && !enc.trigger_done;
    if(sharedFight(enc)) {
        // User29 P06: a helper's contact keeps the fight going too; the last helper out and Alaric alone, the line's own end
        const contacts=[...Object.keys(enc.participation),...Object.keys(enc.helpers || {}).filter(id=>helperNow(enc,id))].some(id=>Object.keys(enc.combatants).some(other=>canFight(enc,id,other)));
        return pc.current.defeated || (pc.current.escaped && (!enc.observe || enc.observe.closed)) || (!contacts && !opening);
    }
    return (activeHostiles(enc).length === 0 && !opening) || pc.current.defeated || pc.current.escaped;
}

function advance(enc) {
    const order = enc.order.filter((id) => alive(enc.combatants[id]) && !enc.combatants[id].current.surrendered);
    if (!order.length) return;
    let idx = enc.turn_index;
    for (let k = 0; k < enc.order.length + 1; k++) {
        idx += 1;
        if (idx >= enc.order.length) { idx = 0; enc.round += 1; }
        const id = enc.order[idx];
        const c = enc.combatants[id];
        if (enc.observe && enc.combatants.pc.current.escaped && (id==='pc' ||
            !Object.keys(enc.participation).some(who=>who!=='pc' && alive(enc.combatants[who]) &&
                !enc.combatants[who].current.surrendered && enc.combatants[who].current.cover!=='full'))) {
            enc.observe.closed=true;break;
        }
        if (enc.observe && enc.combatants.pc.current.escaped && c.current.cover==='full') continue;
        if (alive(c) && !c.current.surrendered && !c.current.peace) break;
    }
    enc.turn_index = idx;
    enc.current = enc.order[idx];
    enc.round_marker = enc.round + idx / 100; // monotonic turn marker for effect expiry
}

/**
 * Run the combat loop for one player message.
 * pcAction: {kind:'attack', skill, target, move} | {kind:'skill', skill, dir, target} | {kind:'move', dir, target}
 *           | {kind:'flee'} | {kind:'hold'} | null (no mechanical action declared)
 * Returns {enc, records, stopped: 'pc_turn'|'terminal'|'illegal', illegal?}
 */
/**
 * Prototype C (4.3.0-c.6.6): one roll decides a break-away, never a band-by-band flee-and-chase loop. The runner's
 * Initiative against the fastest of those it runs from; each further one holding it costs 10. Bounded to 15-85.
 */
const escapeChance = (runner, from) => Math.max(15, Math.min(85, 50 + 5 * ((runner.fixed.init ?? 0) - Math.max(...from.map((c) => c.fixed.init ?? 0))) - 10 * (from.length - 1)));
/** MV-10: a chase he is about to make, as the HUD may show it: the foe flees, and its chance to get away (no roll). */
export function chaseOdds(enc, id) {
    return enc && fleeing(enc, id) ? { target: id, chance: escapeChance(enc.combatants[id], [enc.combatants.pc]) } : null;
}
function escapeRoll(ctx, runner, from) {
    const chance = escapeChance(runner, from);
    const roll = ctx.dice.d100('escape');
    return { chance, roll, ok: roll <= chance };
}

/** Alaric flees (Prototype C): nobody ENGAGED with him, he is gone; held in melee, one escape roll; failed, he stays. */
function actorFlight(ctx,id) {
    const enc=ctx.enc, c=enc.combatants[id];
    const held=Object.values(enc.combatants).filter(o=>canFight(enc,id,o.id) && distance(enc,id,o.id)==='ENGAGED');
    const escape=held.length ? escapeRoll(ctx,c,held) : null;
    const escaped=!escape || escape.ok;
    if(escaped) {
        if (c.side === 'hostile') c.current.resolution = {encounter:enc.id,actor:id,
            members:Object.keys(enc.participation).filter(who => enc.participation[who].to == null && !enc.combatants[who].current.defeated)};
        c.current.escaped=true;
        if(helperNow(enc,id)) (enc.breakouts ||= {})[id]={round:enc.round,minutes:combatMinutes(enc.round),encounterId:enc.id};
        if(!enc.escaped.includes(id)) enc.escaped.push(id);
        if(enc.participation[id]) enc.participation[id].to=enc.pending_xp;
        helperOut(enc,id);
        pruneProtection(enc);
    }
    return {round:enc.round,actor:id,kind:'flee',escaped,...escape?{escape}:{},why:held.length?'break away from contact':'clear route'};
}
function pcFlee(ctx) {
    if(sharedFight(ctx.enc)) return actorFlight(ctx,'pc');
    const { enc } = ctx;
    const pc = enc.combatants.pc;
    const held = activeHostiles(enc).filter((c) => distance(enc,'pc',c.id) === 'ENGAGED');
    const record = { round: enc.round, actor: 'pc', kind: 'flee' };
    if (!held.length) {
        pc.current.escaped = true;
        return { ...record, escaped: true, why: 'nobody ENGAGED with him: he gets away' };
    }
    const r = escapeRoll(ctx, pc, held);
    record.escape = r;
    if (r.ok) {
        pc.current.escaped = true;
        return { ...record, escaped: true, why: `breaks away from melee (escape d100 ${r.roll} <= ${r.chance})` };
    }
    return { ...record, escaped: false, why: `held in melee: he does not get away (escape d100 ${r.roll} > ${r.chance})` };
}

/** Who fled on its own last Turn (Prototype C), not one that only gave ground (retreat). */
function fleeing(enc, id) {
    const c = enc.combatants[id];
    if (!c || !alive(c) || distance(enc,'pc',id) === 'ENGAGED') return false;
    const own = enc.log.filter((r) => r.actor === id).at(-1);
    return !!own?.fleeing;
}

/** "I chase him" after a fleeing foe (Prototype C): one roll, caught (ENGAGED, cornered) or gone. */
function chase(ctx, id) {
    const { enc } = ctx;
    const t = enc.combatants[id];
    const before = distance(enc,'pc',id);
    const r = escapeRoll(ctx, t, [enc.combatants.pc]);
    const record = { round: enc.round, actor: 'pc', kind: 'move', dir: 'closer', target: id, chase: true, escape: r };
    if (r.ok) {
        t.current.escaped = true;
        enc.escaped.push(id);
        return { ...record, caught: false, change: `${t.name} ${before} -> out of range (escaped)`, why: `the chase fails: it gets away (escape d100 ${r.roll} <= ${r.chance})` };
    }
    if (enc.line) {
        record.displacement={actor:id,from:enc.line.x[id],to:enc.line.x.pc};
        placeActor(enc,id,enc.line.x.pc);
    } else t.current.band = 'ENGAGED';
    t.current.cover = 'none';
    t.current.caught = true;
    return { ...record, caught: true, change: `${t.name} ${before} -> ENGAGED`, why: `caught: it cannot run again (escape d100 ${r.roll} > ${r.chance})` };
}

/** CP316-01: a sprint after a fleeing foe is the chase (its one escape roll) at the sprint's own armor price. */
function sprintChase(ctx, id) {
    const pc = ctx.enc.combatants.pc, cost = sprintCost(pc.fixed.armor_class, pc.fixed.stats?.STR);
    if (cost && !(pc.current.sta >= cost)) return { illegal: 'Combat sprint requires ' + cost + ' STA in this armor.' };
    const before = pc.current.sta;
    const r = chase(ctx, id);
    if (cost) { pc.current.sta -= cost; r.cost = { resource: 'sta', amount: cost, before, after: pc.current.sta }; }
    return r;
}

function sidestep(ctx, id) {
    const actor = ctx.enc.combatants[id];
    addEffect(actor, protectiveEffect(ctx.enc,id,id,{id:'sidestep'},{kind:'sidestep', source:id, expires:'start_of_source_next_turn',
        name:'Sidestep', round:ctx.enc.round_marker ?? ctx.enc.round}));
    return {round:ctx.enc.round, actor:id, kind:'sidestep', change:'25% less damage at distance until the next own turn'};
}

export function combatSlot(act, content, state) {
    if (act.link!==undefined) return 'whole';
    // .282 K9 (S2): a sprint is the whole Turn, as a flight is
    if (act.kind === 'hold' || act.kind === 'flee' || act.kind === 'sprint') return 'whole';
    // .318: a refill of the quiver from his reserve is a minor action
    if (['sidestep','move','switch_weapon','refill'].includes(act.kind)) return 'minor';
    if (content.rules?.fe?.belt && (act.kind === 'item' || act.kind === 'use')) {
        const ref = act.kind === 'item' ? act.item : act.object;
        if (ref && state && restoreOf(content, tradeObject(state, content, ref))) return 'minor';
    }
    const skill = act.kind === 'skill' && resolveSkill(content,act.skill,state);
    const root = skill?.base_skill || act.skill;
    if (skill && root === 'warrior.guard' && skill.effects?.length === 1 && content.rules?.fe?.combat?.guardMinor) return 'minor';
    if (skill && content.skills.has(root) && skill.effects?.some(e=>e.kind==='reposition' && e.bands===1 && e.extra) &&
        skill.effects.every(e=>['reposition','incoming_damage_reduction'].includes(e.kind))) return 'minor';
    return 'major';
}

// .280 (Fable F17, FV4, ENT-308) and .281 (GPT-280-05): a band he chose for an area attack is his choice; it is never turned
// to the band its anchor foe stands in once that foe has moved before his turn
const BAND_LOST = 'The chosen range band is now out of reach.';
// Stage the normal inventory transaction next to the phase copy. No inventory event escapes
// a rejected phase. Keep the initiative cursor, ammunition spent earlier in the phase and all effects.
export function weaponChange(state,content,object) {
    if (!state.encounter || state.encounter.negotiation || state.encounter.current!=='pc' || typeof object!=='string')
        return {illegal:'Weapon change requires your combat turn.'};
    const held=tradeObject(state,content,object);
    if (!held || held.holder?.entity!=='pc' || held.qty===0) return {illegal:'Weapon not in pack.'};
    const copy=clone(state);
    const r=previewOnCopy(copy,content,{type:'equip',object,slot:'weapon'});
    if (r.status!=='resolved' || !r.events.some(e=>e.t==='item.equipped' && e.d.slot==='weapon'))
        return {illegal:r.reason || 'Choose a carried weapon.'};
    return {state:copy,events:r.events,name:held.name};
}

/**
 * .318: a refill of his quiver in a fight, a minor action: up to refill_minor arrows of one sort (the one he names,
 * else the one he shoots by choice, else the plain arrow) from his reserve, as far as the quiver holds them. The
 * booking of the round writes the new load (src/engine.js).
 */
export function refillQuiver(ctx, act, { afterKept = false } = {}) {
    const pc = ctx.enc.combatants.pc;
    if (pc.current.reserve === undefined) return { illegal: 'His quiver cannot be refilled in this fight.' };
    const key = act.ammo || (pc.current.ammo_active && pc.current.reserve[pc.current.ammo_active] ? pc.current.ammo_active : plainSort(ctx.content));
    const free = (pc.current.quiver_cap || 0) - Object.values(pc.current.ammo || {}).reduce((n, x) => n + x, 0);
    const spare = pc.current.reserve[key] || 0;
    const n = Math.min(ammoTable(ctx.content)?.quiver?.refill_minor ?? 5, free, spare);
    const name = pc.current.arrows?.[key]?.name || sortInfo(ctx.content, key).name;
    // G319-03: a shot legitimately made room in the preview, but the quiver kept the arrow in execution.
    // Spend the selected minor action without moving ammunition; never undo the successful shot.
    if (free === 0 && afterKept && spare > 0) return { round: ctx.enc.round, actor: 'pc', kind: 'refill', phase_slot: 'minor',
        skill_name: 'Refill quiver', refill: { item: key, n: 0, name }, why: 'Quiver still full: arrow kept.' };
    if (free <= 0) return { illegal: 'His quiver is full.' };
    if (n <= 0) return { illegal: `No ${name} left in his reserve.` };
    pc.current.reserve[key] = spare - n;
    pc.current.ammo[key] = (pc.current.ammo[key] || 0) + n;
    return { round: ctx.enc.round, actor: 'pc', kind: 'refill', phase_slot: 'minor', skill_name: 'Refill quiver', refill: { item: key, n, name } };
}

function singlePcAction(ctx, act) {
    const {enc} = ctx;
    let r;
    if (act.kind === 'switch_weapon') {
        const swap=weaponChange(ctx.state,ctx.content,act.object);
        if (swap.illegal) return swap;
        const pc=enc.combatants.pc;
        const fresh=characterCombatant(swap.state,'pc',ctx.content,pc.side);
        pc.fixed=fresh.fixed;
        for (const pool of ['hp','mp','sta']) pc.current[pool]=Math.min(pc.current[pool],pc.fixed['max_'+pool]);
        ctx.state=swap.state;
        ctx.weaponEvents=swap.events;
        return {round:enc.round,actor:'pc',kind:act.kind,phase_slot:'minor',skill_name:'Draw '+swap.name};
    }
    if (act.kind === 'secure') return secureRope(ctx,act);
    if (act.kind === 'refill') return refillQuiver(ctx, act);
    if (act.kind === 'attack') {
        const how = { link:act.link, move: act.move, moveTarget: act.move_target, direction:act.direction??act.implicitDirection, item: act.item, burst: act.burst, field: act.field, crowd: act.crowd, ammo: act.ammo };
        // .281 (GPT-280-05): the chosen band binds a single attack as it binds one in a combination (orderedPhase), checked
        // before anything is booked; an illegal attack keeps its own reason
        const held = act.expected_band ? attackAction(ctx, 'pc', act.target, act.skill, { ...how, validateOnly: true }) : null;
        r = held && !held.illegal && held.area_band !== act.expected_band ? { illegal: BAND_LOST } : attackAction(ctx, 'pc', act.target, act.skill, how);
    }
    else if (act.kind === 'surrender') r = {round:enc.round,actor:'pc',kind:'surrender_offer',target:act.target,terms:act.terms,...act.group?{group:true}:{}};
    else if (act.kind === 'sidestep') r = sidestep(ctx, 'pc');
    else if (act.kind === 'skill') r = skillAction(ctx, 'pc', act.skill, { dir: act.dir, target: act.target, direction:act.direction??act.implicitDirection,after:act.after });
    else if (act.kind === 'move') r = ctx.c && !act.explicitBudget && act.dir === 'closer' && fleeing(enc, act.target) ? chase(ctx, act.target) : { ...moveAction(ctx, 'pc', act.dir, act.target,{direction:act.direction??act.implicitDirection,after:act.after}), ...(act.explicitBudget ? {focus:act.target ?? null} : {}) };
    // .282 Gegenreview (area 3, no. 1): toward a fleeing foe a sprint is the chase, with its one escape roll (S4: flight
    // unchanged), never a catch without it
    else if (act.kind === 'sprint') r = ctx.c && act.dir === 'closer' && act.target && fleeing(enc, act.target) ? sprintChase(ctx, act.target) : sprintAction(ctx, 'pc', act.dir, act.target ?? null,{direction:act.direction??act.implicitDirection});
    else if (act.kind === 'ability_world') r = worldAction(ctx, 'pc', act);
    else if (act.kind === 'item') r = itemAction(ctx, 'pc', act);
    else if (act.kind === 'flee' && ctx.c) {
        if (sharedFight(enc)) {
            // Also clear flags from an open .217 encounter when the player goes alone.
            for (const id of Object.keys(enc.participation)) delete enc.combatants[id].current.withdrawing;
            if (act.together && hasPartner(enc)) enc.observe={closed:false};
            else delete enc.observe;
        }
        r = pcFlee(ctx);
    }
    else if (act.kind === 'flee') {
        const far = Object.values(enc.combatants).filter((c) => c.side === 'hostile' && alive(c)).every((c) => c.current.band === 'LONG');
        if (far) { enc.combatants.pc.current.escaped = true; r = { round: enc.round, actor: 'pc', kind: 'flee', escaped: true }; }
        else r = { ...moveAction(ctx, 'pc', 'away'), kind: 'flee' };
    } else r = { round: enc.round, actor: 'pc', kind: 'hold', why: 'no combat action declared' };
    return r;
}

// Stage only the acting player's phase. Earlier initiative and reactions already belong to the encounter.
export function orderedPhase(ctx, phase, {preview = false,actor='pc',projection} = {}) {
    // Opt-in ephemeral frames for the inspected HUD draft only. Never return an
    // encounter, hidden roster or copied inventory in public validation results.
    const frames = preview && projection ? projection.frames : null;
    if (!Array.isArray(phase) || phase.length < 1 || phase.length > 2 ||
        phase.some(a => !['attack','skill','item','move','sprint','sidestep','flee','ability_world','surrender','switch_weapon','refill','secure'].includes(a?.kind) || a.move && !(frames && phase.length===1 && a.kind==='attack') || a.phase))
        return {illegal:'Invalid combat sequence'};
    if (phase.some(a=>a.link!==undefined && (a.kind!=='attack' || phase.length!==1)))
        return {illegal:'A linked attack needs your whole turn.'};
    if (phase.some(a=>a.kind==='switch_weapon') && phase.some(a=>a.kind==='surrender'))
        return {illegal:'Choose the equipment before offering terms.'};
    // The existing inventory transaction consumes one item per turn. Reject a throw + drink together.
    if (ctx.content.rules?.fe?.belt && phase.length === 2 && phase.every(a => a.item))
        return {illegal:'Choose a single item for this turn.'};
    const slots = phase.map(act => combatSlot(act, ctx.content, ctx.state));
    if (slots.length === 2 && (new Set(slots).size !== 2 || slots.includes('whole')))
        return {illegal:'One primary and one secondary action per turn. Fleeing takes the whole turn.'};
    for (const act of phase) {
        if (actor !== 'pc' && !['move','sprint','skill','sidestep','attack'].includes(act.kind)) return {illegal:'Unsupported NPC action sequence.'};
        if (act.item) {
            const held = tradeObject(ctx.state, ctx.content, act.item);
            if (!held || held.holder?.entity !== 'pc' || held.qty === 0) return {illegal:'The selected item is not held'};
        }
        if (act.target && (actor==='pc' && !visibleToPc(ctx.state,act.target) ||
            (!ctx.enc.combatants[act.target] ? !(act.kind==='move' && Number.isFinite(ctx.enc.line?.x[act.target])) :
                // E6 (.317): his deliberate attack on one that surrendered is no more refused here than as a single attack
                !alive(ctx.enc.combatants[act.target]) || actor!=='pc' && ctx.enc.combatants[act.target].current.surrendered)))
            return {illegal:'Invalid combat target'};
        if (['move','sprint'].includes(act.kind) && !['closer','away'].includes(act.dir)) return {illegal:'Invalid movement direction'};
        if (act.kind==='skill' && !resolveSkill(ctx.content,act.skill,ctx.state)) return {illegal:'Unknown skill'};
    }
    const enc = clone(ctx.enc), origin = ctx.dice || Dice.from(ctx.state);
    const dice = new Dice(origin.seed, origin.n), staged = {...ctx, enc, dice};
    const records = [];
    for (const [i,act] of phase.entries()) {
        // An ordinary approach fulfilled by earlier initiative leaves cover intact.
        if (enc.line && !i && act.kind==='move' && act.dir==='closer' && phase[1]?.kind==='attack' &&
            projectedStep(enc,actor,act.dir,act.target,{state:ctx.state,direction:act.direction??act.implicitDirection}).reason==='contact') continue;
        const before=frames && clone(enc.combatants[actor].current);
        const after=i===1 && phase[0].kind==='attack';
        let r;
        if(preview && act.kind==='attack') {
            const check=attackAction(staged, actor,act.target,act.skill,{...act,moveTarget:act.move_target,validateOnly:true});
            if(check.illegal) return check;
            if(check.move && enc.line) placeActor(enc,actor,check.move.to);
            const resource=resolveSkill(ctx.content,act.skill,ctx.state)?.cost?.resource;
            r={kind:'attack',actor,target:act.target,targets:check.targets,band:check.band,area_band:check.area_band,move:check.move};
            if(check.cost && resource) {
                enc.combatants[actor].current[resource]-=check.cost;
                r.cost={amount:check.cost,resource};
            }
            if (check.bonusCost) {
                r.link=check.link;
                r.bonusCost=check.bonusCost;
                enc.combatants[actor].current[r.bonusCost.resource]-=r.bonusCost.amount;
            }
            // CP318-01 (.319): the arrows this shot takes leave the projected quiver (a refill after it sees the room)
            if(check.ammo && enc.combatants[actor].current.ammo) {
                enc.combatants[actor].current.ammo[check.ammo.item]-=check.ammo.used;
                if (act.ammo) enc.combatants[actor].current.ammo_active=check.ammo.item;
                if (frames) r.ammo=check.ammo;
            }
        } else if (preview && act.kind==='sprint') {
            // Chase rolls belong to the played turn only.
            r = sprintAction(staged,actor,act.dir,act.target ?? null,{direction:act.direction});
        } else if (actor==='pc' && act.kind==='refill') {
            r = refillQuiver(staged, act, { afterKept: !preview && after && (records.at(-1)?.ammo?.kept || 0) > 0 });
        } else r = actor==='pc' ? singlePcAction(staged,{...act,after,explicitBudget:true})
            : act.kind==='move' ? moveAction(staged,actor,act.dir,act.target)
            : act.kind==='sprint' ? sprintAction(staged,actor,act.dir,act.target ?? null)
            : act.kind==='attack' ? attackAction(staged,actor,act.target,act.skill)
            : act.kind==='sidestep' ? sidestep(staged,actor) : skillAction(staged,actor,act.skill,{dir:act.dir,target:act.target});
        if (r.illegal) return {illegal:r.illegal};
        if (act.expected_band && r.area_band !== act.expected_band)
            return {illegal:BAND_LOST};
        if (r.reposition) Object.assign(r,{dir:act.dir || 'away',focus:act.target ?? null});
        r.phase_slot = combatSlot(act,ctx.content,ctx.state);
        if (frames) frames.push({index:i,act,before,enc:clone(enc),record:r});
        if (!preview) noteUse(staged,r);
        records.push(r);
        if (!alive(enc.combatants.pc) || r.kind==='attack' && !activeHostiles(enc).length) {
            // Even a lethal opening cannot launder an unaffordable selected mobility skill.
            const trailing=phase[i+1];
            if (trailing?.kind==='switch_weapon' && alive(enc.combatants.pc)) continue;
            if (trailing?.kind==='skill') {
                const valid=skillAction(staged,actor,trailing.skill,{validateOnly:true,dir:trailing.dir,target:trailing.target,direction:trailing.direction,after:true});
                if (valid.illegal) return {illegal:valid.illegal};
            }
            break;
        }
    }
    if (!preview) {
        if (staged.weaponEvents) {
            ctx.weaponEvents=staged.weaponEvents;
            ctx.state=staged.state;
        }
        Object.assign(ctx.enc, enc);
        origin.n = dice.n;
        origin.log.push(...dice.log);
    }
    return {records};
}

/**
 * N5 B (Mechanikrunde nach dem Naturtest, ENT-421): the one case of a partial turn – he declared a step closer with an
 * attack, and the attack is still out of reach after that step. The step is made as his action of this Turn (its own
 * rules: one band, the line, his cover), the attack is not made and costs nothing (Core #24); the record carries why
 * and what is left to close. A sprint stays a sprint (no partial), an extra-band skill (Charge) is no declared step, and
 * every other refusal of a phase stays whole. Only on the planner path. Returns {records} or null.
 */
function approachInstead(ctx, act, {preview=false}={}) {
    if (act.link!==undefined || act.phase?.some(a=>a.link!==undefined)) return null;
    // in a fight only: before one, the opening decides (src/engine.js approachBeforeFight: who sees him come). The opening's
    // trial (encounter 'trial', src/engine.js combatTurn) is before one; the fight that opened this turn is one, also before
    // the state holds it. N9-02 (P3-W-43001-N8 #79): the HUD's "Näher gehen → Heavy Slash" opened the fight, the wolf acted
    // first and backed off; on his Turn his step was dropped (no state.encounter yet) with "no movement was declared"
    if (!ctx.c || !ctx.enc || ctx.enc.id === 'trial') return null;
    const phase = act.phase || null;
    const attack = phase ? phase.find((a) => a.kind === 'attack') : act.kind === 'attack' ? act : null;
    const step = phase ? (phase.length === 2 && phase[0].kind === 'move' && phase[0].dir === 'closer' && phase[1] === attack ? phase[0] : null)
        : act.move === 'closer' ? { kind: 'move', dir: 'closer', direction:act.direction??act.implicitDirection, target: act.move_target === undefined ? act.target : act.move_target } : null;
    if (!attack || !step) return null;
    const check=reachOnly(ctx,attack,step);
    if (!check || check.refuse) return check;
    if (preview) return {step, illegal:check.illegal};
    const r = moveAction(ctx, 'pc', 'closer', step.target ?? null,{direction:step.direction??step.implicitDirection});
    if (r.illegal) return null;
    return { records: [{ ...r, focus: step.target ?? null, attack_not_made: check.illegal }] };
}

// ENT-421. Compare raw distances even when both positions project to LONG. Test the same
// attack in reach on a copy, so costs, held ammunition, cover and all bindings still apply.
export function reachOnly(ctx,attack,step) {
    if (!attack || attack.expected_band || step?.kind!=='move' || step.dir!=='closer') return null;
    const options={...attack,validateOnly:true,move:'closer',moveTarget:step.target??null,direction:step.direction??step.implicitDirection};
    const check=attackAction(ctx,'pc',attack.target,attack.skill,options);
    if(!check.range || !check.illegal) return null;
    const near=clone(ctx.enc);
    if(near.line) {
        const path=projectMove(near,'pc','closer',step.target,{state:ctx.state,direction:step.direction??step.implicitDirection});
        if(path.illegal || Math.abs(path.to-near.line.x[attack.target])>=relation(near.line,'pc',attack.target).steps) return null;
        // Check the remaining requirements where the normal step actually ends.
        // No artificial contact, no second step and no dice or resource changes.
        placeActor(near,'pc',path.to);
        const permitted=resolveAttack({...ctx,enc:near},'pc',attack.target,attack.skill,
            {...options,move:null,checkExceptRange:true});
        return permitted.illegal ? {refuse:permitted.illegal} : {...check,move:{...path,focus:step.target??null}};
    } else {
        if(check.range.from===check.range.to) return null;
        near.combatants[attack.target].current.band=check.range.need;
    }
    const there=attackAction({...ctx,enc:near},'pc',attack.target,attack.skill,{...options,move:null});
    return there.illegal ? {refuse:there.illegal} : check;
}

// The same initial legality check for openings and action-dependent entries, before initiative.
function checkDeclaredAttack(ctx, act) {
    return act.phase?.length ? orderedPhase(ctx, act.phase, {preview:true})
        : attackAction(ctx, 'pc', act.target, act.skill, { validateOnly:true, move:act.move, moveTarget:act.move_target,
            direction:act.direction??act.implicitDirection, expected_band:act.expected_band, item:act.item, burst:act.burst,
            field:act.field, crowd:act.crowd, ...(act.ammo?{ammo:act.ammo}:{}) });
}

// Only on the trial encounter. ENT-421 can authorize a step, never an attacker's new opponents.
export function checkAttackEntry(ctx, act) {
    const check = checkDeclaredAttack(ctx, act);
    if (!check.illegal) return check;
    const partial = approachInstead(ctx, act, {preview:true});
    return partial?.step ? partial : {illegal:partial?.refuse || check.illegal};
}

export function runCombat(ctx, pcAction) {
    const { enc } = ctx;
    const records = [];
    const halt=()=>{
        announcePattern(ctx,id=>canCommit(ctx,id));
        return {enc,records,stopped:'pc_turn'};
    };
    if (enc.pending) checkPending(enc,ctx.state);
    // Patch 9B-1: every record also tells what it shows of his use of a Skill (src/skills.js noteUse; ruleset 2)
    const push = r => {
        // Fresh aggression after a settlement uses the existing neutral combatant reaction.
        for (const strike of r.actor==='pc' ? r.strikes || [] : []) {
            const target=enc.combatants[strike.target];
            if (target?.current.peace) delete target.current.peace;
        }
        enc.log.push(r);
        if (enc.pending) checkPending(enc,ctx.state);
        records.push(r);
        if (!r.phase_slot) noteUse(ctx,r);
    };
    // snapshots saved before carried ammunition was tracked per combatant: take it from the sheet once
    for (const c of Object.values(enc.combatants)) if (c.model === 'character' && !c.current.ammo) c.current.ammo = ammoOf(ctx.state, c.id, ctx.content);
    // Keep an implicit unambiguous heading as a check across initiative. A named reference
    // follows the actor. Never convert a deliberately targetless step into a named one.
    if(enc.line && ctx.c) {
        const requested=pcAction || (enc.round===0 && enc.trigger?.actor==='pc' ? enc.trigger : null);
        if(requested) {
            const step=requested.phase?.find(a=>a.kind==='move') || requested;
            const dir=['move','sprint'].includes(step.kind) ? step.dir : step.move;
            const free=step.move ? step.move_target===null : step.target==null;
            if(dir && free && !step.direction) {
                const way=projectedStep(enc,'pc',dir,null,{state:ctx.state});
                if(!way.illegal && way.to!==way.from) {
                    const value={...step,implicitDirection:way.to>way.from?'right':'left'};
                    const held=requested.phase ? {...requested,phase:requested.phase.map(x=>x===step?value:x)} : value;
                    if(pcAction) pcAction=held; else enc.trigger=held;
                }
            }
        }
    }
    let pcActed = false;
    // Opening Action (true Ambush) before Round 1
    if (enc.round === 0 && enc.ambush && !enc.opening) {
        const t = enc.trigger;
        let r;
        if (t.actor === 'pc') {
            if (t.phase?.length > 1) return {enc,records,stopped:'illegal',illegal:'An ambush opens with a single attack.'};
            r = attackAction(ctx, 'pc', t.target, t.skill, { opening: true, move: t.move, moveTarget: t.move_target, direction:t.direction??t.implicitDirection, expected_band:t.expected_band, item: t.item, burst: t.burst, field: t.field, crowd: t.crowd, ...(t.ammo ? { ammo: t.ammo } : {}) });
            if (r.illegal) return { enc, records, stopped: 'illegal', ...r };
            pcActed = true;
        } else {
            const me = enc.combatants[t.actor];
            const aim=sharedFight(enc) && canFight(enc,t.actor,t.target) ? t.target : 'pc';
            const sid = me.model === 'creature' ? null : npcAttackSkill(ctx, me,aim);
            // a character with no attack that reaches Alaric from where it hides cannot open (it used to crash here)
            r = me.model !== 'creature' && !sid ? { illegal: `${me.name} has no attack that reaches ${enc.combatants.pc.name} from ${me.current.band}` }
                : attackAction(ctx, t.actor, aim, sid, { opening: true, ...(!enc.line && { move: 'closer' }), autoNormalMove: true });
            if (r.illegal) r = { round: 0, actor: t.actor, kind: 'hold', why: `ambush attack impossible: ${r.illegal}` };
        }
        r.note = r.pattern==='swarm' ? 'Opening Action (ambush on first sting only)' : ctx.content.rules.fe ? 'Opening Action (true Ambush, critical multiplier at least ×1.5)'
            : 'Opening Action (true Ambush: every strike is a Critical Hit ×1.5)';
        enc.opening = true;
        enc.trigger_done = true;
        push(r);
        if (r.actor==='pc') noteLinkTurn(ctx,[r]);
    }
    // .277 (R2-05): the attack he opens a fight with is made on his own Turn, but whether it is possible at all is judged when
    // he declares it (Core #24): one impossible from the start (no MP, nobody in reach) begins nothing and costs nothing;
    // one that becomes impossible by what others do before his Turn books nothing then (checked again on his Turn)
    if (enc.round === 0 && !enc.opening && !pcAction && enc.trigger?.actor === 'pc' && !enc.trigger_done) {
        const t = enc.trigger;
        const check = checkDeclaredAttack(ctx, t);
        const illegal = check.illegal || check.records?.find((r) => r.illegal)?.illegal;
        if (illegal) return { enc, records, stopped: 'illegal', illegal, range:check.range };
    }
    if (enc.round === 0) { enc.round = 1; enc.turn_index = -1; advance(enc); if (enc.round > 1) enc.round = 1; }
    let guard = 0;
    while (guard++ < 200) {
        if (enc.link || enc.pp?.linkHit) clearLostLink(ctx.state,enc);
        if (terminal(enc)) {
            // Prototype C (4.3.0-c.6.6.7): someone who is no foe of his, struck since their last Turn, answers the strike
            // before the fight ends (asideTurn); that answer is their action of this Round. A turn on him goes on fighting
            const due = ctx.c && !sharedFight(enc) ? reactionsDue(enc) : [];
            if (!due.length) { pruneProtection(enc,true);break; }
            for (const id of due) {
                startTurn(enc, id);
                push({ ...npcTurn(ctx, id), reaction: true });
                endTurn(enc, id);
                if (enc.order.indexOf(id) >= enc.turn_index) enc.spent = { ...(enc.spent || {}), [id]: enc.round };
            }
            continue;
        }
        const actorId = enc.current;
        if (enc.combatants[actorId].current.peace) { advance(enc); continue; }
        // a place in the Turn order already used this Round (an answer to a strike) is passed over once
        if (enc.spent?.[actorId] !== undefined) {
            const round = enc.spent[actorId];
            delete enc.spent[actorId];
            if (round === enc.round) {
                if (enc.pending?.[actorId]) takePattern(enc,actorId);
                if (actorId==='pc') clearLostLink(ctx.state,enc,true);
                advance(enc);
                continue;
            }
        }
        startTurn(enc, actorId);
        if (actorId === 'pc') {
            if (pcActed) return halt();
            // the action he declared when he opened the fight, on his own Turn: its attack, a step and a minor action with it
            // (.277: the whole phase, in its order, as he chose it)
            const t = enc.trigger;
            const act = pcAction || (t && t.actor === 'pc' && !enc.trigger_done ? (t.phase?.length ? { phase: t.phase }
                : { kind: 'attack', skill: t.skill, target: t.target, move: t.move, move_target: t.move_target, direction:t.direction, implicitDirection:t.implicitDirection, item: t.item, burst: t.burst, field: t.field, crowd: t.crowd, expected_band: t.expected_band, ...(t.ammo ? { ammo: t.ammo } : {}) }) : null);
            if (enc.trigger && enc.trigger.actor === 'pc') enc.trigger_done = true;
            if (!act) return halt();
            const held=act.phase?.find(a=>a.kind==='move') || act;
            if (held.implicitDirection && !held.direction && enc.line) {
                const way=projectedStep(enc,'pc',held.move || held.dir,null,{state:ctx.state});
                if (way.illegal || (way.from!==way.to && (way.to>way.from?'right':'left')!==held.implicitDirection))
                    return {enc,records,stopped:'illegal',illegal:way.illegal || 'The direction changed. Choose a side.'};
            }
            let result = act.phase ? orderedPhase(ctx, act.phase) : {records:[singlePcAction(ctx, act)]};
            const illegal = result.illegal || result.records[0]?.illegal;
            // N5 B (Mechanikrunde, ENT-421): his declared approach is made when the attack with it is still out of reach
            const approach = illegal ? approachInstead(ctx, act) : null;
            if (approach?.records) result = approach;
            else if (illegal) return { enc, records, stopped:'illegal', illegal: approach?.refuse || illegal };
            result.records.forEach(push);
            noteLinkTurn(ctx,result.records);
            pcActed = true;
            endTurn(enc, 'pc');
            advance(enc);
            if (result.records.some(r=>r.kind==='surrender_offer')) return {enc,records,stopped:'negotiation'};
            continue;
        }
        const freeResponse=pcActed || (!pcAction && !(enc.trigger?.actor==='pc' && !enc.trigger_done));
        const r = patternTurn(ctx,actorId) || rushTurn(ctx,actorId,freeResponse) || npcTurn(ctx, actorId);
        for (const step of r.steps || [r]) push(step);
        endTurn(enc, actorId);
        advance(enc);
    }
    if (enc.pending && terminal(enc)) delete enc.pending;
    return { enc, records, stopped: terminal(enc) ? 'terminal' : 'pc_turn' };
}

/** Terminal Combat End (Core #28): award locked Pending XP once, Level-up loop, persist. */
export function endEncounterEvents(state, content, enc) {
    const events = [];
    const pc = enc.combatants.pc;
    const pool = enc.pending_xp;
    const shares = enc.participation ? splitPool(pool, Object.keys(enc.participation).filter(id => {
        const entry = enc.participation[id];
        return !enc.combatants[id].current.defeated && (entry.qualified || (entry.to ?? pool) > entry.from);
    })) : {pc:pc.current.defeated ? 0 : pool};
    const summary = {
        defeated: enc.defeated.filter(id => id !== 'pc' && !enc.participation?.[id]),
        escaped: enc.escaped.slice(), xp_awarded: shares.pc || 0,
        ...(enc.helperOnly?.length?{helperOnly:enc.helperOnly.slice()}:{}),
        ...(enc.participation ? {xp_pool:pool, xp_shares:shares} : {}),
        ...(enc.negotiatedEnd ? {reason:'negotiated',agreements:enc.agreements} : sharedFight(enc) ? {reason:pc.current.defeated?'pc_dead':pc.current.escaped?'withdrawal':'resolved',agreements:enc.agreements || []}:{}),
        pc_dead: pc.current.defeated, pc_escaped: !!pc.current.escaped,
    };
    const earned = enc.defeated.filter(id => !enc.helperOnly?.includes(id) && !enc.participation?.[id] && (!enc.combatants[id].current.surrendered || enc.combatants[id].current.xp_counted));
    const reason = `Combat XP (${earned.map(id => `${enc.combatants[id].name} ${enc.combatants[id].fixed.defeat_xp}`).join(', ')})`;
    for (const [who, amount] of Object.entries(shares)) if (amount)
        events.push(...awardXp(state.entities[who].sheet, amount, content, reason, who));
    const progress = Object.keys(enc.participation || {pc:1}).flatMap(who => fightProgress(state, content, enc, who));
    if (progress.length) summary.pp = progress.map((e) => ({ ...(enc.participation?{id:e.d.id}:{}), skill: e.d.skill, gained: e.d.gained, from: e.d.from, to: e.d.to, need: e.d.need }));
    events.push(...progress);
    // GV-08 (.317): a technique he used that got no PP says why, once, at the fight's end (his own; the rule's gates)
    const missed = ppMissed(state, content, enc, 'pc');
    if (missed.length) summary.pp_missed = missed;
    // Patch 9C-1: the Learning Progress of a goal whose disciplines he fought with (src/v4/growth.js), on the same path
    // for every fight that ends (a fight a reply opened too)
    const learning = fightGrowth(state, content, enc);
    if (learning.length) summary.lp = learning.map((e) => ({ goal: e.d.goal, lp: e.d.lp, total: e.d.total, need: e.d.need }));
    events.push(...learning);
    // Patch 9C-2c: an outstanding fight he survived and won leaves the evidence of a development (src/v4/passive_growth.js);
    // what comes of it is offered at his next turn outside a fight, never inside this one
    const trial = trialEvidence(state, content, enc);
    if (trial.length) summary.trial = { key: trial[0].d.evidence.key, sure: trial[0].d.evidence.sure, ...(trial[0].d.evidence.roll ? { roll: trial[0].d.evidence.roll, chance: trial[0].d.evidence.chance } : {}), passed: trial[0].d.evidence.status !== 'failed' };
    events.push(...trial);
    // 9C completion: what his Skills showed in a fight that was a real challenge, and the developments it makes possible
    // (src/v4/skill_growth.js); offered at his next turn outside a fight
    const developmentState = clone(state);
    for (const e of progress.filter(e => e.d.id === 'pc')) developmentState.entities.pc.sheet.skills[e.d.skill] = {
        ...developmentState.entities.pc.sheet.skills[e.d.skill], ...e.d.to,
    };
    const developed = developmentEvents(developmentState, content, enc);
    const noted = developed.find((e) => e.t === 'growth.noted');
    if (noted) summary.noted = { skills: Object.keys(noted.d.marks), ...(noted.d.pairs ? { pairs: noted.d.pairs } : {}) };
    const found = developed.filter((e) => e.t === 'growth.evidence').map((e) => e.d.evidence.key);
    if (found.length) summary.developments = found;
    events.push(...developed);
    events.push(...fightFeats(state, content, enc));
    events.push({ t: 'encounter.ended', d: { id: enc.id, summary } });
    return { events, summary };
}

export { terminal };
