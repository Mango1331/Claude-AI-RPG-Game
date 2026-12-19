import { sharedFight } from '../combat_roles.js';
import { lineBand,projectedStep,canFight,startLine,visibleToPc } from '../party_line.js';
// Runtime V4: stable player-facing handles for people/creatures before combat.
// They are views over canonical entity ids, never a second identity system. Anonymous actors keep the same
// A/B/C handle across scene changes and when another peer leaves; named actors use the name the story established.
import { truth, lookOf } from '../knowledge.js';
import { normText } from '../util.js';
import { kindShown } from './domain.js';
import { STANCE } from '../policy.js';
import { populationOf } from './population.js';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
/**
 * User30 .289 (B3, C30-06): one whose letter counts – alive (also gone from here), here (the dead lying in this scene too)
 * or in the current fight; the dead of earlier fights elsewhere are no longer in play. A handle names one of those in play.
 */
export const inPlay = (state, e) => !!e && (!['dead', 'expired'].includes(e.status) || !!state.scene?.present?.includes(e.id) || !!state.encounter?.combatants?.[e.id]);
/** A strike needs a living local actor, or a still active combatant of the current encounter. */
export function attackTargetHere(state, id) {
    if (!visibleToPc(state,id)) return false;
    const e = state.entities?.[id], c = state.encounter?.combatants?.[id];
    if(c && sharedFight(state.encounter) && !canFight(state.encounter,'pc',id,{renew:true})) return false;
    return !!e && ['npc', 'creature'].includes(e.kind) && e.status !== 'dead'
        && (c ? !c.current.defeated && !c.current.escaped : !!state.scene?.present?.includes(id));
}

const titleCase = (s) => String(s || '').replace(/^(?:the|a|an)\s+/i, '').trim()
    .replace(/(^|[\s-])(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase());

function baseOf(state, content, id) {
    const e = state.entities[id];
    if (!e) return { base: String(id), named: true, kind: null };
    const known = e.known_name ?? e.name;
    if (known) return { base: titleCase(known), named: true, kind: e.kind };
    if (e.kind === 'creature') {
        const anchor = content?.anchors?.get(e.anchor || e.profile?.anchor);
        // User30 .289 (B3, C30-06): one creature in the singular ("Boar A", never "Boars A"); its species stays as it is
        return { base: titleCase(kindShown(content, e.species) || anchor?.name || lookOf(e) || 'creature'), named: false, kind: e.kind };
    }
    const role = truth(state, id, 'occupation')[0]?.o || e.role || null;
    return { base: titleCase(role || lookOf(e) || e.descriptors?.[0] || 'stranger'), named: false, kind: e.kind };
}

const orderKey = (e) => [
    Number(e?.created?.turn ?? 0),
    Number(e?.created?.minute ?? 0),
    String(e?.id || ''),
];

/** Stable canonical handle for an entity in ordinary V4 scene play ("Footpad A", "Wolf B", "Tam Otley"). */
export function sceneHandle(state, content, id, { c = null } = {}) {
    if (id === 'pc') return state.entities.pc?.name || 'Alaric';
    const info = baseOf(state, content, id);
    // User29 P17: a namesake of a known person carries what tells them apart, their work or look ("Tam (Physicker's Boy)")
    if (info.named && state.entities[id]?.namesake_of) {
        const e = state.entities[id];
        const mark = truth(state, id, 'occupation')[0]?.o || lookOf(e);
        return mark ? `${info.base} (${titleCase(mark)})` : info.base;
    }
    if (info.named) return info.base;
    // User30 .289 (B3, C30-06): the letters count those in play – alive (also gone from here: one that left keeps his
    // letter), here (the dead lying in this scene too) or in the current fight; the dead of earlier fights elsewhere no
    // longer hold one ("Goblin K" at the fourth fight of a day). One out of play himself keeps his letter among all.
    // (Prototype C only: planner-off A keeps its handles byte-for-byte)
    const cPath = c === null ? (state.last?.outcome?.c === true || state.last?.outcome?.auth?.c === true) : !!c;
    // A fight keeps the labels it gave (src/combat.js assignLabels: the board, its target list and his "Basic Attack C"
    // name them so) even where the letters of those in play moved since (one gone out of play, a fight begun on an
    // older build); the others are lettered around them (replay b16-rogue-sale #63: "Otterhound C" was the dead one)
    const fight = cPath ? state.encounter?.combatants : null;
    if (fight?.[id]?.label) return fight[id].label;
    const own = state.entities[id];
    const playing = cPath && (!own || inPlay(state, own));
    const peers = Object.values(state.entities || {}).filter((e) => {
        if (!e || e.id === 'pc' || (e.kind !== 'npc' && e.kind !== 'creature')) return false;
        if (playing && !inPlay(state, e)) return false;
        const x = baseOf(state, content, e.id);
        return !x.named && normText(x.base) === normText(info.base);
    }).sort((a, b) => {
        const ka = orderKey(a), kb = orderKey(b);
        return ka[0] - kb[0] || ka[1] - kb[1] || ka[2].localeCompare(kb[2]);
    });
    // Prototype C: anonymous NPC roles only need a suffix when two people actually share the same player-facing role.
    // "Bandit Leader A · Crossbow Bandit A · Young Bandit A" conveyed three false groups in the 05.10 live run.
    // Planner-off A keeps its old always-lettered anonymous handles byte-for-byte; creatures keep A/B in both paths.
    if (cPath && info.kind === 'npc' && peers.length === 1) return info.base;
    const letter = (k) => `${info.base} ${LETTERS[k] || k + 1}`;
    if (fight) {
        // in a fight: the next letter no combatant holds (where the fight's labels are the letters of those in play,
        // this is exactly the place among them)
        const taken = new Set(Object.values(fight).map((x) => x.label).filter(Boolean));
        let k = 0;
        for (const e of peers) {
            if (fight[e.id]?.label) continue;
            while (taken.has(letter(k))) k += 1;
            if (e.id === id) return letter(k);
            k += 1;
        }
    }
    const idx = Math.max(0, peers.findIndex((e) => e.id === id));
    return letter(idx);
}

/**
 * User29 P13: a seller in the player's trade panels as Alaric knows them: the name he knows, else the scene's handle of
 * the person ("Innkeeper", "Innkeeper B"); with no record of the person no name at all ("unknown seller").
 */
export function sellerHandle(state, content, id) {
    return state.entities?.[id] ? sceneHandle(state, content, id) : 'unknown seller';
}

/** Current-scene tactical actors. Relevance does not confer hostile allegiance or AoE eligibility. */
export function tacticalHere(state, { friendly = true } = {}) {
    const pending = new Set((state.pending_combat || []).map((p) => p.by));
    const relevant = new Set(state.scene?.relevant || []);
    const threats = new Set(state.scene?.threats || []);
    return (state.scene?.present || []).filter((id) => {
        const e = state.entities?.[id];
        if (id === 'pc' || !e || e.status === 'dead' || !['npc', 'creature'].includes(e.kind)) return false;
        if (!state.scene.positions?.[id]?.band) return false;
        const committed = pending.has(id) || !!state.encounter?.combatants?.[id];
        // 4.3.0-c.6.6.2: a creature the story marked as no foe (threat: false, the packhorse) is no part of a hostile field
        if (!friendly) return (e.kind === 'creature' && e.threat !== false) || threats.has(id) || committed;
        return e.kind === 'creature' || relevant.has(id) || threats.has(id) || committed;
    });
}

const BANDS = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
export const areaBand = (skill, targetBand) => skill?.effects?.some(e => e.kind === 'area' && e.shape === 'target_band')
    ? (BANDS.includes(targetBand) ? targetBand : null) : 'ENGAGED';
/**
 * Prototype C (4.3.0-c.6.6.6): who Alaric's one-band step brings him nearer to (or farther from) outside the fight's
 * combatants (their bands are the fight's, src/combat.js repositionPc): the one he names, else those he moves among —
 * the visible foes, and only when there are none the others here (live 18.10.2026: "I walk in front of them" in the
 * pups' den). A bystander beside the foes he steps toward stays as near as the story put them.
 * @returns {{id: string, from: string, to: string}[]} only those whose band changes
 */
export function approachedBy(state, { move = null, moveTarget = null } = {}) {
    if (move !== 'closer' && move !== 'away') return [];
    if(state.encounter?.line) {
        const enc=state.encounter, step=projectedStep(enc,'pc',move,moveTarget,{state});
        if(step.illegal) return [];
        const projected={...enc.line,x:{...enc.line.x,pc:step.to}};
        return Object.keys(enc.line.x).filter(id=>id!=='pc').map(id=>({id,from:lineBand(enc.line,'pc',id),to:lineBand(projected,'pc',id)})).filter(r=>r.from!==r.to);
    }
    const foes = tacticalHere(state, { friendly: false });
    const knot = moveTarget && clusterOf(state, moveTarget);
    const among = knot ? (state.scene.present || []).filter(id => clusterOf(state,id) === knot && bandOf(state,id) === bandOf(state,moveTarget))
        : moveTarget ? formation(state, moveTarget) : foes.length ? foes : tacticalHere(state);
    return among.filter((id) => id !== 'pc' && (state.scene?.present || []).includes(id) && !state.encounter?.combatants?.[id]
        && state.entities?.[id] && state.entities[id].status !== 'dead' && BANDS.includes(state.scene.positions?.[id]?.band))
        .map((id) => {
            const from = state.scene.positions[id].band;
            const to = BANDS[Math.max(0, Math.min(BANDS.length - 1, BANDS.indexOf(from) + (move === 'closer' ? -1 : 1)))];
            return { id, from, to };
        }).filter((x) => x.from !== x.to);
}

/**
 * T3 / N5 B (Mechanikrunde nach dem Naturtest, ENT-421; W-49 #34: Feral Dogs E had no band, "closing the forty paces"
 * moved nobody and was lost): his step outside a fight. As approachedBy; the one he names who is here and has no band yet
 * stands at MEDIUM, as a fight would place it, and comes one band nearer (or goes one farther). Never in a fight, never
 * for an area (areaCaught keeps approachedBy).
 */
export function sceneStep(state, { move = null, moveTarget = null } = {}) {
    const moved = approachedBy(state, { move, moveTarget });
    if (moved.length || state.encounter || typeof moveTarget !== 'string' || !['closer', 'away'].includes(move)) return moved;
    const e = state.entities?.[moveTarget];
    if (moveTarget === 'pc' || !e || !['npc', 'creature'].includes(e.kind) || e.status === 'dead' || !(state.scene?.present || []).includes(moveTarget)
        || BANDS.includes(state.scene.positions?.[moveTarget]?.band)) return moved;
    return [{ id: moveTarget, from: 'MEDIUM', to: move === 'closer' ? 'SHORT' : 'LONG' }];
}

/**
 * User29 P04 (Fachplan §6 P04, GPT-FP01): his sprint before a fight, two of his scene steps (sceneStep/approachedBy, the
 * P01 rule: the one he names, else the visible foes here) as one whole action, never an attack with it. Only with a
 * tactical foe here (tacticalHere, friendly false); a named one must be one of them and in sight (not concealed, not in
 * full cover: the visibility of uniqueAreaAim): a name never makes a target. At most two bands, never past ENGAGED: when
 * the first step already reaches (the named one, or without a name the nearest foe, ENGAGED), the first step alone; away
 * two steps back as far as LONG. No legal step: nothing. A sprint is not quiet: those he runs at who were not aware of
 * him are (aware). Nothing here books; the caller emits.
 * @returns {{moved: {id: string, from: string, to: string}[], steps: number, aware: string[], note?: string} | {none: string}}
 */
export function sceneSprint(state, { dir = null, target = null } = {}) {
    if (dir !== 'closer' && dir !== 'away') return { none: 'no direction' };
    const visible = (id) => !(state.scene?.concealed || []).includes(id) && state.scene?.positions?.[id]?.cover !== 'full';
    const foes = tacticalHere(state, { friendly: false });
    if (target != null && !(foes.includes(target) && visible(target))) return { none: 'no tactical target: running is told, nothing is booked' };
    // GPT-U29-03: without a name his sprint goes among the tactical foes he sees, in both steps and in when it ends; a
    // hidden or fully covered one neither moves with it, nor ends it, nor shows in the preview (the step of P01 unchanged)
    const seen = target != null ? [target] : foes.filter(visible);
    if (!seen.length) return { none: 'no tactical target: running is told, nothing is booked' };
    const band = (st, id) => st.scene.positions?.[id]?.band;
    const reached = (st) => dir === 'closer' && seen.some((id) => band(st, id) === 'ENGAGED');
    if (reached(state)) return { none: target != null ? 'he already stands ENGAGED with them' : 'a foe already stands ENGAGED with him' };
    const stepOf = (st) => seen.flatMap((id) => approachedBy(st, { move: dir, moveTarget: id })).filter(x => visible(x.id));
    const first = stepOf(state);
    if (!first.length) return { none: 'no legal step' };
    const at = { ...state, scene: { ...state.scene, positions: { ...state.scene.positions } } };
    for (const x of first) at.scene.positions[x.id] = { ...(at.scene.positions[x.id] || {}), band: x.to };
    const second = reached(at) ? [] : stepOf(at);
    for (const x of second) at.scene.positions[x.id] = { ...(at.scene.positions[x.id] || {}), band: x.to };
    const ids = [...new Set([...first, ...second].map((x) => x.id))];
    const moved = ids.map((id) => ({ id, from: state.scene.positions[id].band, to: at.scene.positions[id].band })).filter((x) => x.from !== x.to);
    const aware = dir === 'closer' ? moved.map((x) => x.id).filter((id) => foes.includes(id) && visible(id))
        .filter((id) => state.scene.awareness?.[id] !== 'aware') : [];
    return { moved, steps: second.length ? 2 : 1, aware, ...(second.length ? {} : { note: dir === 'closer' ? 'one step already reaches' : 'only one step back is left (LONG)' }) };
}

/**
 * Prototype C (4.3.0-c.6.6.6, live 18.10.2026: Feral Hounds B, C and D stood ENGAGED with Alaric, the fight held only
 * Hound A, and his Arcane Burst struck A alone): ENGAGED is how near someone is to him, not whether they fight. An area
 * attack centred on him catches everyone present ENGAGED with him after the one-band step he declares with it (see
 * approachedBy): foe, bystander or friend. These are the ones outside the fight; they enter it when the attack happens
 * (src/engine.js). The optional target selects one band for a band-AoE instead; no cluster test.
 * @returns {string[]}
 */
// At impact a step changes the caster's position. A scene-only walk still uses sceneStep.
// The opening reference is active on the provisional line. Spectators supply positions, never directions.
export function impactLine(state, {move,moveTarget,direction,anchor,openingFoes=[]}={}) {
    const current=state.encounter;
    if(current && !current.line) return null;
    const combatants={pc:{side:'pc',current:{}},...current?.combatants};
    // Before an automatic anchor is known, only eligible opponents can supply a side.
    if(!current) for(const id of openingFoes) combatants[id]={side:'hostile',current:{}};
    if(anchor && !combatants[anchor]) combatants[anchor]={side:'hostile',current:{}};
    const line=current?.line || startLine(state,{combatants},[]);
    if(!move) return line;
    const step=projectedStep({...current,line,combatants},'pc',move,moveTarget,{state,direction});
    return step.illegal ? null : {x:{...line.x,pc:step.to}};
}

export function areaCaught(state, { move = null, moveTarget = null, direction, anchor, band = 'ENGAGED', target = null, visible = false } = {}) {
    if(anchor || state.encounter?.line) {
        const line=impactLine(state,{move,moveTarget,direction,anchor});
        if(line) {
            if(target && !Number.isFinite(line.x[target])) return [];
            const wanted=target ? lineBand(line,'pc',target) : band;
            return (state.scene?.present || []).filter(id=>id!=='pc' && !state.encounter?.combatants?.[id] &&
                state.entities?.[id]?.status!=='dead' && Number.isFinite(line.x[id]) &&
                (!visible || state.scene.positions?.[id]?.cover!=='full') && lineBand(line,'pc',id)===wanted);
        }
        if(state.encounter?.line) return [];
    }
    const stepped = new Map(approachedBy(state, { move, moveTarget }).map((x) => [x.id, x.to]));
    let wanted = target ? (stepped.get(target) || bandOf(state, target)) : band;
    if (!state.encounter?.line && target && state.encounter?.combatants?.[target] && move && (!moveTarget || moveTarget === target)) wanted = BANDS[Math.max(0, Math.min(BANDS.length - 1, BANDS.indexOf(wanted) + (move === 'closer' ? -1 : 1)))];
    return (state.scene?.present || []).filter((id) => {
        const e = state.entities?.[id];
        if (id === 'pc' || !e || e.status === 'dead' || !['npc', 'creature'].includes(e.kind) || state.encounter?.combatants?.[id]) return false;
        return (!visible || state.scene.positions?.[id]?.cover !== 'full') && (stepped.get(id) || bandOf(state,id)) === wanted;
    });
}

/** Where someone stands from him: the fight's distance for a combatant, the scene's for anyone else. */
const bandOf = (state, id) => state.encounter?.line && Object.hasOwn(state.encounter.line.x,id) ? lineBand(state.encounter.line,'pc',id) : state.encounter?.combatants?.[id]?.current?.band ?? state.scene?.positions?.[id]?.band ?? null;
/** Someone a strike can still land on: alive, and in a fight neither down, gone nor yielded. */
function standing(state, id, actor = 'pc') {
    const e = state.entities?.[id];
    if (id === actor || !e || e.status === 'dead' || (id !== 'pc' && !['npc', 'creature'].includes(e.kind))) return false;
    const c = state.encounter?.combatants?.[id];
    return !c || (!c.current.defeated && !c.current.escaped && !c.current.surrendered);
}

/**
 * Patch 7.1: the close knot someone stands in (a cluster: those within a stride or two of each other), or null when they
 * stand alone. Only the story establishes it (src/v4/world.js: the cluster of a position, or of creature.new when the
 * reply shows a group packed close; "apart" sets someone alone). A group's name is who they are, never where they stand
 * (final review of Patch 7.1): a pack of twelve may be spread over a cavern, so belonging to one group, or one kind,
 * puts no one in a knot. A cluster counts only among those at the same distance from Alaric (burstCaught): one of the
 * knot that the fight or a step moved away has left it.
 */
export function clusterOf(state, id) {
    return state.scene?.positions?.[id]?.cluster ?? null;
}

/**
 * Hotfix c.6.6.18, Patch 7.1: where a thrown burst (an offensive item, reaching `range`) lands when he names no one: of
 * the foes in sight (in a fight its foes too, at the fight's distances) within its reach, the knot with the most of them
 * (a foe standing alone is a knot of one), the nearer one on a tie; it is thrown at the first of that knot. Null when no
 * foe is within its reach.
 */
export function burstAim(state, range) {
    const reach = BANDS.indexOf(range);
    const fight = Object.values(state.encounter?.combatants || {}).filter((c) => c.side === 'hostile').map((c) => c.id);
    const foes = [...new Set([...fight, ...tacticalHere(state, { friendly: false })])].filter((id) => visibleToPc(state,id) && standing(state, id) && BANDS.indexOf(bandOf(state, id)) >= 0 && BANDS.indexOf(bandOf(state, id)) <= reach);
    let best = null;
    for (const id of foes) {
        const knot = burstCaught(state, id).filter((x) => foes.includes(x));
        const nearer = best && BANDS.indexOf(bandOf(state, id)) < BANDS.indexOf(bandOf(state, best[0]));
        if (!best || knot.length > best.length || (knot.length === best.length && nearer)) best = knot;
    }
    return best ? best[0] : null;
}

/**
 * Hotfix c.6.6.18, Patch 7.1: whom a burst thrown at `target` strikes: that one and everyone in the same knot with it
 * (clusterOf) at the same distance from him, foe, bystander or friend (the fire does not choose), in the fight's order
 * and then the scene's, however many they are. No cap: the burst's size is the knot's, never a number of victims. The
 * engine's whole knowledge of where they stand is their distance from him and the knots the story established; it
 * strikes no one else, never everyone of a room, a distance or a kind because they are there.
 */
export function burstCaught(state, target, actor = 'pc') {
    const band = bandOf(state, target);
    if (!band || !standing(state, target,actor)) return [];
    const knot = clusterOf(state, target);
    if (!knot) return [target];
    const pool = [...new Set([...Object.keys(state.encounter?.combatants || {}), ...(state.scene?.present || [])])];
    return [target, ...pool.filter((id) => id !== target && standing(state, id,actor) && bandOf(state, id) === band && (!state.encounter?.line || state.encounter.line.x[id] === state.encounter.line.x[target]) && clusterOf(state, id) === knot)];
}

/**
 * Prototype C (4.3.0-c.6.6.6, review): the side someone his area attack catches stands on in the fight it opens or
 * joins: a foe of the scene stays one (tacticalHere without the friendly), someone friendly toward Alaric (attitude
 * 20 and more) is on his side, anyone else is no party to it. Being caught changes none of it; what they do about the
 * strike is their own answer on their Turns (src/combat.js asideTurn).
 * @returns {'hostile'|'ally'|'neutral'}
 */
export function sideOf(state, id) {
    if(!state.encounter?.combatants?.[id] && state.party?.members?.[id]?.mode==='follow' && state.scene?.present?.includes(id)) return 'ally';
    if (state.encounter?.combatants?.[id]) return state.encounter.combatants[id].side;
    if (tacticalHere(state, { friendly: false }).includes(id)) return 'hostile';
    return (state.relations?.[`rel.${id}.attitude.pc`]?.value ?? 0) >= STANCE ? 'ally' : 'neutral';
}

/**
 * User31 .289 Mini-Patch (GPT-U31-01; User31 M148/M184: two boars of the sounder he hunted, MEDIUM, the story had marked
 * them no foe – threat false – and Arcane Wave had "Kein erreichbares Angriffsband", while his Flame Lance on the same
 * boar opened a fight): wild quarry, a creature of its habitat's population that is no party to anything here (no foe,
 * no friend of his, no member of his party). Shown as no foe it stays out of the field of an attack on someone else
 * (.148, unchanged); he may still aim at it on purpose. A packhorse, a goat or a pet is of no population: not quarry.
 */
export function quarryOf(state, id) {
    const e = state.entities?.[id];
    if (!e || e.kind !== 'creature' || e.status === 'dead' || e.threat !== false || sideOf(state, id) !== 'neutral') return false;
    return !!populationOf(state, e);
}

/**
 * GPT-U31-01: those his deliberate area attack at a wild quarry `aim` is thrown at – it and the others of its population
 * here that are quarry as well (the sounder he hunts); where the area falls (its band) decides the rest. [] when the aim
 * is no quarry: aimed at a foe or at a bystander, the rules of .148 hold as they were (a neutral beside a foe is spared,
 * a packhorse struck on purpose only backs away).
 */
export function quarryKin(state, aim) {
    if (typeof aim !== 'string' || !quarryOf(state, aim)) return [];
    const key = populationOf(state, state.entities[aim])?.key;
    return [aim, ...(state.scene?.present || []).filter((id) => id !== aim && quarryOf(state, id) && populationOf(state, state.entities[id])?.key === key)];
}

/** GPT-U31-01: the side someone enters a fight on that he opens with a deliberate area attack at `aim`: the quarry he
 * aims at is his foe, as when he strikes one of them alone (src/engine.js: a single attack makes its target hostile). */
export const aimedSide = (state, id, aim) => (quarryKin(state, aim).includes(id) ? 'hostile' : sideOf(state, id));

/** Ordinary skill areas target the opposing side or explicitly attacked actors, never incidental bystanders.
 * Shared by precombat recruitment and the actual strike; physical bursts deliberately do not use this rule. */
export function skillAreaTarget(actor, other, explicit = []) {
    return actor.id !== other.id && (explicit.includes(other.id)
        || (other.side !== 'neutral' && actor.side !== 'neutral' && (actor.side === 'hostile') !== (other.side === 'hostile')));
}

/** A missing band choice is redundant only when the visible, reachable opposing field has ONE band.
 * Preview the already declared step; never choose movement, a neutral target or another explicit target. */
export function uniqueAreaAim(state, skill, { move = null, moveTarget = null, direction } = {}) {
    const reach = BANDS.indexOf(skill?.range?.band);
    if (reach < 0 || !skill?.effects?.some(e => e.kind === 'area' && e.shape === 'target_band')) return null;
    if (moveTarget && !state.encounter?.line && !attackTargetHere(state, moveTarget)) return null;
    const foes = [...new Set([...(state.scene?.present || []), ...Object.keys(state.encounter?.combatants || {})])].filter(id => {
        const c = state.encounter?.combatants?.[id];
        return attackTargetHere(state, id) && sideOf(state, id) === 'hostile' && !c?.current.surrendered
            && BANDS.includes(bandOf(state, id))
            && !(state.scene.concealed || []).includes(id) && (c?.current.cover || state.scene.positions?.[id]?.cover) !== 'full';
    });
    const project = move && (!state.encounter || !!state.encounter.line);
    const line = project && impactLine(state, {move, moveTarget, direction, openingFoes:foes});
    if (project && !line) return null;
    // Keep the band-only projection for historical encounters without coordinates.
    const stepped = move && !line ? new Map(approachedBy(state, {move, moveTarget}).map(x => [x.id, x.to])) : null;
    const candidates = foes.map(id => {
        if (line && Number.isFinite(line.x[id])) return {id, band:lineBand(line,'pc',id)};
        let band = stepped?.get(id) || bandOf(state, id);
        if (!state.encounter?.line && state.encounter?.combatants?.[id] && move === 'closer' && (!moveTarget || moveTarget === id)) band = BANDS[Math.max(0, BANDS.indexOf(band) - 1)];
        return { id, band };
    }).filter(x => BANDS.indexOf(x.band) >= 0 && BANDS.indexOf(x.band) <= reach);
    return new Set(candidates.map(x => x.band)).size === 1 ? candidates.map(x => x.id).sort()[0] : null;
}

// An explicit cluster wins. Otherwise only co-located members of the same visible formation share the step.
function formation(s, target) {
    const lead = s.entities[target];
    if (!lead?.group || lead.kind !== 'creature') return [target];
    return s.scene.present.filter(id => id === target || (s.entities[id]?.group === lead.group &&
        !clusterOf(s,id) && bandOf(s,id) === bandOf(s,target) && !s.entities[id].fled && !s.entities[id].surrendered_to &&
        !s.scene.concealed?.includes(id) && s.scene.positions[id]?.cover !== 'full'));
}

// Initiative precedes an exposed advance. Never grant a scene step as well as a combat action.
export function interceptors(s, step) {
    if (!s?.scene || s.encounter || s.pending_combat?.length || step.dir !== 'closer' ||
        step.manner?.kind === 'stealth') return [];
    const sprint = step.sprint === true || step.kind === 'sprint';
    if (!sprint && s.scene.concealed?.includes('pc')) return [];
    const moved = sprint ? sceneSprint(s,step).moved : sceneStep(s,{move:'closer',moveTarget:step.target});
    return (moved || []).map(x => x.id).filter(id => {
        const foe = s.entities[id], intent = s.pending_intents?.[id];
        if (foe?.kind !== 'creature' || foe.threat === false || foe.fled || foe.surrendered_to ||
            !attackTargetHere(s,id) || s.scene.positions[id]?.cover === 'full' || (intent && intent !== 'attack')) return false;
        const willing = intent === 'attack' || foe.profile?.temperament === 'aggressive' || (sprint && foe.slot);
        return willing && (sprint || s.scene.awareness[id] === 'aware');
    });
}

/**
 * .276 (review C4): a foe at hand (a hostile creature or a threat in the scene, an attack about to begin) answers what he
 * does there, so no administration goes by the silent system path then (equip, unequip, take, drop, a restorative or
 * food): the story or the fight's controls do it. Shared by the panes, the check before sending and #command itself.
 * #rest keeps its own time and PULSE rules. Returns 'foes' or null.
 */
export function adminBlocked(state) {
    return tacticalHere(state, { friendly: false }).length ? 'foes' : null;
}
