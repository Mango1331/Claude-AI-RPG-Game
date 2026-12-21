import {journeyCompanion} from "./journey_reader.js";
import { conjureEvents } from './ammo.js';
import {designs} from './regional_dungeons.js';
import {ruinDesign, ruinPuzzle, ruinAnswer, cofferAt} from './wild_dungeons.js';
import { recordWork, vestQuest } from '../party_rewards.js';
import { following } from '../party.js';
// Patch 8 (Living Dungeons, docs/PATCH8_LIVING_DUNGEONS.md): what makes a true Dungeon (src/v4/dungeon.js, its
// classification) a place to delve again and again. The engine owns each level's essential contents and progress; the
// narrator shapes the rooms, the mood and the meeting. No map is generated and no room count is fixed.
//
// Canonical state (one owner per fact, never two copies of it):
//   places[root].dungeon   the classification (theme, Rank, level Ranks, control): dungeon.js, unchanged
//   dungeons[root]         the living structure, fixed when the Dungeon is first established in play (dungeon.established):
//     gate {names, text, requires, fee_gold, keeper, contract_free}, capacity, reset_min, seed, parties [the companies
//                          that delve it]; contract_free (Patch 8.1): an active Guild contract for work in it waives the fee
//     floors {n: {rank, spans {minion, guard, boss}: [lo, hi], slots [spec], manifest, sealed}}  per level, fixed
//     cycle, cycle_start   the reset calendar (game minutes, never real time): when the next renewal falls due
//     run {floors {n: {parts, pace, slots [instance], cleared, cycle, instance}}, resources {node: left}}   the floor
//                          instances that stand now. .281 (ENT-348, DQ-B5/R8): three things are kept apart: the reset
//                          calendar (cycle, cycle_start), a level's fixed slot definition (floors[n]) and the concrete
//                          instance of a level (run.floors[n]): its own draw cycle and its id instance "l<n>c<cycle>",
//                          fixed by the event that brings it (dungeon.established, dungeon.reset: its cycle). A level he
//                          stood on at a reset keeps its instance until it is really renewed (deferred), so two instances
//                          of a level never share an id. Encounter, clear, special reward and party work keys hang on the
//                          instance (or the event that proves the work); the first-reward claim per Dungeon, level and
//                          role (special_rewards.js roleKey) is a separate one-time claim
//     (an individual of an instance that was renewed carries entity.expired: its encounter is over, never a death, a
//      flight, a surrender, a win, loot or credit; it is no danger, no foe reference and no scene of the new instance)
//     clears [{cycle, floor, credit, pc, others, total, turn, minute}]   the last 24 clears, a display only. .281
//                          (ENT-350): what a clear earns his contract is folded on the contract (quest.clear_credit,
//                          creditContracts), never read from this record
//     inside {party: {floor, until}}, booked_to   the companies inside now, and how far their days are booked
//     ahead {turn, floor, ref, slot, cycle}   the encounter the engine placed ahead of his GO this turn
//     pass {turn}   his paid entry while he is inside
//   a slot instance        {id, role, name, species, anchor, count, type, levels[], ref, entities[], at, taken}: the role
//                          and its cycle; the entities (entity.slot) are the individuals; neither copies the other: whether
//                          a slot is resolved is read from its entities' status (dead, fled, surrendered) or `taken` (a
//                          company resolved it before it was ever met)
//   a room                 places[id] with its level (dungeon.js): the concrete place; a level's number is its floor
//
// Determinism: every draw is a hash of the campaign seed, the Dungeon, the cycle and what is drawn (never the shared
// dice stream, so nothing else of a campaign changes); everything drawn is stored in an event, a replay or a swipe
// re-applies it, and nothing is rolled again.
import { clone, hash32, normText, slug } from '../util.js';
import { trueDungeonOf, rankText, guildRecord, floorRefusal, roomKnown, goesFrom, blockerOf } from './dungeon.js';
import { placeName, settlementOf, realmOf, approachingHere } from './domain.js';
// sections.js reads this module's livingOf/floorAt/trackPace; both only at call time (no use at load), so the cycle is safe
import { slotSection, sectionsOf, trackLength } from './sections.js';
import { boundRefs } from './anchors.js';

const DAY = 1440;
const roll = (key) => parseInt(hash32(String(key)), 16);
const pick = (key, list) => list[roll(key) % list.length];
const between = (key, [a, b]) => (b <= a ? a : a + (roll(key) % (b - a + 1)));
const titled = (t) => String(t || '').split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
const ROLES = ['minion', 'guard', 'boss'];

/** The living structure of a Dungeon, or null (not established yet, or no true Dungeon). */
export const livingOf = (s, root) => (root && s.dungeons?.[root]) || null;
/** The level of a place in its Dungeon: 0 at the gate (the Dungeon itself), else its room's level (1 when unknown). */
export function floorAt(s, place) {
    const root = trueDungeonOf(s, place);
    if (!root) return null;
    if (place === root) return 0;
    const level = s.places[place]?.level;
    return Number.isInteger(level) && level > 0 ? level : 1;
}
/** Patch 8: the level window of an ordinary foe met at a place of a Living Dungeon (its level's minion span), or null. */
export function levelSpan(s, place) {
    const root = trueDungeonOf(s, place);
    const x = livingOf(s, root);
    if (!x) return null;
    const f = x.floors[Math.max(1, floorAt(s, place))] || x.floors[Object.keys(x.floors)[0]];
    return f?.spans?.minion || null;
}
/** Is Alaric inside the Dungeon (a room of it, past its gate)? */
export const insideOf = (s, root) => !!root && s.scene.at !== root && trueDungeonOf(s, s.scene.at) === root;

// ------------------------------------------------------------------------------------------------ establishment
function bandOf(content, rank) {
    const bands = content.rules.ranks.bands;
    const lo = bands.find((b) => b.rank === rank?.min) || bands[0];
    const hi = bands.find((b) => b.rank === rank?.max) || lo;
    return [lo.min, hi.max];
}
/** The Rank of a level of a Dungeon by its classification: its own, else the Dungeon's, else its first level's, else F. */
const levelRank = (c, n) => c?.levels?.[n] || c?.rank || c?.levels?.[1] || { min: 'F', max: 'F' };
/** The level window of each encounter role on a level of this Rank (rules.living.role_spans): inside the band, always. */
export function spansFor(content, rank) {
    const [lo, hi] = bandOf(content, rank);
    const w = hi - lo + 1;
    const spans = {};
    for (const role of ROLES) {
        const [a, b] = content.rules.living.role_spans[role];
        const from = Math.min(hi, lo + Math.floor(w * a));
        spans[role] = [from, Math.max(from, Math.min(hi, lo + Math.floor(w * b)))];
    }
    return spans;
}

/** The anchors a theme names, in the order it names them ("crystal beetles and mineral slimes": arthropod, slime). */
function themeKinds(content, theme) {
    const t = ` ${normText(theme).replace(/[^a-z0-9]+/g, ' ')} `;
    const found = [];
    for (const [alias, id] of content.anchorAliases) {
        const i = t.indexOf(` ${alias} `) >= 0 ? t.indexOf(` ${alias} `) : t.indexOf(` ${alias}s `);
        if (i < 0 || found.some((f) => f.id === id)) continue;
        // the species is the alias with the word before it when that word describes it ("crystal beetle")
        const before = t.slice(0, i).trim().split(' ').at(-1);
        // (never a plural noun or another creature: "skeletons, ghouls" are two kinds)
        const describes = before && before.length > 3 && !/[^s]s$/.test(before) && !content.anchorAliases.some(([a]) => a === before)
            && !['and', 'with', 'deeper', 'down', 'some', 'many', 'their', 'the', 'more', 'then'].includes(before);
        const species = describes ? `${before} ${alias}` : alias;
        found.push({ id, i, species: species.replace(/s$/, '') });
    }
    return found.sort((a, b) => a.i - b.i);
}

/** The slots of a level nobody wrote down: its theme's creatures, a guard on every level, a boss on the last one. */
function generatedSlots(content, theme, n, last, key) {
    const kinds = themeKinds(content, theme || '');
    const fallback = /\b(?:undead|crypt|tomb|grave|barrow|catacomb)/.test(normText(theme)) ? 'skeleton' : /\b(?:cave|cavern|grotto|crystal)/.test(normText(theme)) ? 'arthropod' : 'goblin';
    const list = kinds.length ? kinds : [{ id: fallback, species: content.anchors.get(fallback).aliases[0] }];
    const common = list[Math.min(n - 1, list.length - 1)];
    const deep = list.at(-1);
    const L = content.rules.living;
    const slots = [
        { id: 'first', role: 'minion', species: [common.species], anchor: common.id, count: [2, 3] },
        { id: 'second', role: 'minion', species: [list[(n) % list.length].species], anchor: list[(n) % list.length].id, count: [1, 3] },
    ];
    if (last) slots.push({ id: 'boss', role: 'boss', name: `the ${titled(deep.species)} ${pick(`${key}|boss`, L.boss_titles)}`, species: `${deep.species}`, anchor: deep.id });
    else slots.push({ id: 'guard', role: 'guard', name: `the ${titled(common.species)} ${pick(`${key}|guard`, L.guard_titles)}`, species: common.species, anchor: common.id });
    return slots;
}

/** The companies that delve this Dungeon (fixed at its establishment). */
function partiesFor(content, root, levels, count, key) {
    const L = content.rules.living;
    const out = [];
    for (let i = 0; i < count; i++) {
        const name = L.party_names[(roll(`${key}|party|${i}`) + i) % L.party_names.length];
        if (out.some((p) => p.name === name)) continue;
        out.push({
            id: `party.${slug(String(name).replace(/^the /i, ''))}`, name, size: between(`${key}|size|${i}`, L.party.size),
            leader: L.leader_names[(roll(`${key}|leader|${i}`) + i) % L.leader_names.length],
            affiliation: pick(`${key}|aff|${i}`, L.affiliations), reach: Math.max(1, Math.min(levels, 1 + (roll(`${key}|reach|${i}`) % levels))),
        });
    }
    return out;
}

/** .281 (ENT-348): the id of a level's instance drawn for this cycle ("l1c2"); unique within its Dungeon. */
export const instanceId = (n, cycle) => `l${Number(n)}c${Number(cycle)}`;

/** One cycle of a level: its slot instances (species, count and levels drawn for this cycle) and its pace. */
function floorRun(floor, n, cycle, key, root) {
    const k = `${key}|c${cycle}|l${n}`;
    const base = slug(root.replace(/^loc\./, '')).slice(0, 24);
    const pace = floor.slots.map((sl, i) => (i === 0 ? 0 : pick(`${k}|pace|${i}`, floor.pace || [0, 1])));
    // the ref names the encounter by its place in the level, never by a plural word (V3 reads "…_ghouls" as one creature
    // standing for a group: src/delta.js isGroupCreature)
    const slots = floor.slots.map((sl, i) => {
        if (sl.formations) {
            // Frozen for this instance. Never re-draw on a return, swipe or deferred floor.
            const offset=roll(`${key}|${n}|${sl.id}|formation`);
            const roster=sl.formations[(offset+cycle-1)%sl.formations.length];
            const levels=roster.map((_,j)=>between(`${k}|${sl.id}|lv|${j}`,floor.spans[j===0?sl.role:'minion']));
            return {id:sl.id,role:sl.role,name:sl.name||null,species:roster[0].species,anchor:roster[0].anchor,
                count:roster.length,type:null,levels,roster,ref:`${base}_c${cycle}_l${n}_e${i+1}`,entities:[],at:null,taken:null};
        }
        const species = Array.isArray(sl.species) ? pick(`${k}|${sl.id}|species`, sl.species) : sl.species;
        const count = sl.role === 'minion' ? between(`${k}|${sl.id}|count`, sl.count || [1, 2]) : 1;
        const span = floor.spans[sl.role] || floor.spans.minion;
        const levels = Array.from({ length: count }, (_, i) => between(`${k}|${sl.id}|lv|${i}`, span));
        return {
            id: sl.id, role: sl.role, name: sl.name || null, species, anchor: sl.anchor, count, type: sl.type || null, levels,
            ref: `${base}_c${cycle}_l${n}_e${i + 1}`, entities: [], at: null, taken: null,
        };
    });
    return { parts: 0, pace, slots, cleared: null, cycle, instance: instanceId(n, cycle) };
}

/** .190 (B5): a level's quiet parts before each encounter, fixed for the Dungeon (its first cycle's draw), or null. */
export function trackPace(x, n) {
    const f = x?.floors?.[n];
    return f ? floorRun(f, Number(n), 1, x.seed, x.id).pace : null;
}

/**
 * The events that establish a true Dungeon once, at its first relevant contact (he is at it or in it, or sets off for
 * it). Its own content entry (lore.json dungeons[].living) where there is one, else drawn from its classification
 * (theme, levels, Rank) by the rules: a Dungeon play discovered later works the same way. Nothing of Alaric's decides.
 */
export function establishEvents(s, content, root) {
    const p = s.places?.[root];
    if (!p?.dungeon?.real || livingOf(s, root)) return [];
    const spec = content.dungeons?.get(root)?.living || designs[p.atlas] || ruinDesign(p) || {};
    const L = content.rules.living;
    const key = `${s.rng?.seed ?? 0}|${root}`;
    const c = p.dungeon;
    // every level from the top to the deepest the world named (a level 2 means a level 1 above it)
    const numbers = [...Object.keys(c.levels || {}), ...Object.keys(spec.floors || {})].map(Number).filter((n) => n > 0);
    const levels = Array.from({ length: Math.max(1, ...numbers) }, (_, i) => i + 1);
    const rootRank = c.rank || c.levels?.[levels[0]] || { min: 'F', max: 'F' };
    const floors = {};
    for (const n of levels) {
        const rank = levelRank(c, n);
        const own = spec.floors?.[n];
        const last = n === levels.at(-1);
        floors[n] = {
            rank, spans: spansFor(content, rank),
            slots: own?.slots || generatedSlots(content, c.theme, n, last, `${key}|l${n}`),
            manifest: own?.manifest || (last ? 'the deepest halls fall still, and whatever ruled them rules no longer' : 'the way deeper lies open and quiet; nothing on this level stands against him any more'),
            sealed: own?.sealed === true, pace: own?.pace || L.pace,
        };
    }
    const requires = spec.gate?.requires !== undefined ? spec.gate.requires : /\b(?:guild|registered)\b/i.test(c.control || '') ? 'guild' : null;
    const dungeon = {
        id: root, name: p.name, since: { turn: s.turn, minute: s.clock.minute }, seed: key,
        gate: { names: spec.gate?.names || [], text: spec.gate?.text || `the way into ${p.name}`, requires, fee_gold: spec.gate?.fee_gold || 0, keeper: spec.gate?.keeper || null, ...(spec.gate?.contract_free ? { contract_free: true } : {}) },
        capacity: spec.capacity || L.capacity_by_rank[rootRank.min] || 8,
        reset_min: (spec.reset_days || L.reset_days_by_rank[rootRank.min] || 3) * DAY,
        floors, parties: partiesFor(content, root, levels.length, spec.parties ?? L.parties, key),
        resources_spec: spec.resources || [],
        cycle: 1, cycle_start: s.clock.minute, booked_to: s.clock.minute, inside: {}, clears: [], ahead: null, pass: null,
    };
    dungeon.run = runFor(dungeon, 1);
    return [{ t: 'dungeon.established', d: { dungeon } }];
}

function runFor(d, cycle, only = null) {
    const floors = {};
    for (const [n, f] of Object.entries(d.floors)) if (!only || only.includes(Number(n))) floors[n] = floorRun(f, Number(n), cycle, d.seed, d.id);
    return { floors, resources: Object.fromEntries((d.resources_spec || []).map((r) => [r.id, r.qty])) };
}

// ------------------------------------------------------------------------------------------------ reducer
/** Apply one dungeon.* event in place (domain.js hands them here). */
export function applyLivingEvent(state, e) {
    if (!state.dungeons) state.dungeons = {};
    const d = e.d || {};
    // .281 (ENT-348): a level's instance is fixed by the event that brings it, the same for a run of an older save
    // (read from that event's cycle; no event is rewritten)
    const instanced = (run, n, cycle) => ({ ...clone(run), cycle, instance: instanceId(n, cycle) });
    if (e.t === 'dungeon.established') {
        const x = clone(d.dungeon);
        for (const [n, run] of Object.entries(x.run?.floors || {})) x.run.floors[n] = instanced(run, n, x.cycle ?? 1);
        state.dungeons[d.dungeon.id] = x;
        return;
    }
    const x = state.dungeons[d.id];
    if (!x) throw new Error(`unknown dungeon ${d.id}`);
    const slotOf = () => x.run.floors[d.floor]?.slots.find((sl) => sl.id === d.slot);
    // the event belongs to the instance that stands now: by its instance id; an older save's event (none) by the
    // calendar cycle it was stamped with, as before
    const current = () => !!x.run.floors[d.floor] && (d.instance != null ? instanceOf(x, d.floor).instance === d.instance : x.cycle === d.cycle);
    switch (e.t) {
        case 'dungeon.ahead': x.ahead = d.ahead ? clone(d.ahead) : null; break;
        case 'dungeon.slot': { const sl = slotOf(); if (sl && current()) Object.assign(sl, clone(d.set)); break; }
        case 'dungeon.part': if (current()) x.run.floors[d.floor].parts += 1; break;
        case 'dungeon.cleared': {
            // .282 K1 (GPT-281-E3-01): only the first valid clear of the instance that stands earns anything. A clear of a
            // renewed instance (its event belongs to another) or of one already cleared credits no contract; a credit once
            // earned stays (creditContracts keeps the first)
            const first = current() && !x.run.floors[d.floor].cleared;
            if (first) x.run.floors[d.floor].cleared = { turn: d.turn, minute: d.minute, credit: d.credit };
            // the record of clears is a display (the last 24); no right is read from it
            x.clears = [...(x.clears || []), clone(d)].slice(-24);
            if (d.credit === 'pc' && first) creditContracts(state, d);
            break;
        }
        case 'dungeon.reset':
            x.cycle = d.cycle;
            x.cycle_start = d.cycle_start;
            // every run a reset brings is drawn for its cycle (the regular renewal and the deferred one alike)
            for (const [n, run] of Object.entries(d.floors)) x.run.floors[n] = instanced(run, n, d.cycle);
            if (d.resources) x.run.resources = { ...x.run.resources, ...d.resources };
            x.deferred = d.deferred || [];
            x.ahead = null;
            break;
        case 'dungeon.party':
            if (d.kind === 'enter') x.inside = { ...x.inside, [d.party]: { floor: 0, until: d.until } };
            else if (d.kind === 'exit') { const { [d.party]: _, ...rest } = x.inside; x.inside = rest; }
            else if (d.kind === 'floor' && x.inside[d.party]) x.inside[d.party].floor = d.floor;
            break;
        case 'dungeon.booked': x.booked_to = d.to; break;
        case 'dungeon.pass': x.pass = d.pass ? clone(d.pass) : null; break;
        // Campaign-level entitlement survives replacement of the run and its floor instances.
        case 'dungeon.gear_checked':
            (x.gear_checks ||= {})[d.floor] ??= {turn:d.turn, piece:d.piece};
            break;
        case 'dungeon.resource': x.run.resources = { ...x.run.resources, [d.node]: d.left }; break;
        default: throw new Error(`unknown dungeon event ${e.t}`);
    }
}
/**
 * .281 (ENT-350, Dungeonreview B4): the credit a clear with his credit earns, folded on the contract itself: every
 * Guild contract of his (taker pc) that is active at this event, in the event order of the log, and names this
 * Dungeon's level (its booked clear, or for a contract of an older campaign the level its objectives name) holds it from
 * now on: {dungeon, floor, instance, cycle, turn, minute} of the clear that earned it. Only work done while it was his
 * active contract counts (a clear before he took it earns it nothing); the first credit stays (a later clear of another
 * instance, by him or by others, changes nothing). The READY seal, the turn-in on every path (guild.js completeContract)
 * and the payout read it (clearDone), never the record of clears, which keeps only the last 24 (until .280 the credit
 * was read from that record: after 24 later clears the earned credit was gone while the seal still showed READY). A
 * revision that removes the clear removes the credit with it (the fold reads the event).
 */
function creditContracts(state, d) {
    const instance = d.instance ?? instanceId(d.floor, d.cycle);
    for (const q of Object.values(state.quests || {})) {
        if (q.status !== 'active' || (q.taker || 'pc') !== 'pc' || q.clear_credit) continue;
        const c = clearOf(state, q);
        if (c?.dungeon !== d.id || Number(c.floor) !== Number(d.floor)) continue;
        q.clear_credit = { dungeon: d.id, floor: Number(d.floor), instance, cycle: d.cycle, turn: d.turn ?? state.turn, minute: d.minute ?? state.clock?.minute ?? null };
    }
}

// ------------------------------------------------------------------------------------------------ slots
const DONE = (s, id) => { const e = s.entities[id]; return !e || e.status === 'dead' || !!e.fled || !!e.surrendered_to; };
/** Is a slot of this cycle resolved: met and every individual of it dead, fled or surrendered, or taken by a company? */
export const resolved = (s, sl) => !!sl.taken || (sl.entities.length > 0 && sl.entities.every((id) => DONE(s, id)));
/** Did Alaric's side resolve it (deaths in his fights, flight from him, surrender to him)? */
const byPc = (s, sl) => !sl.taken && sl.entities.length > 0 && sl.entities.every((id) => DONE(s, id));
/** Identity reservation is not an encounter: old materialised slots already have at/met_turn. */
export const slotMet = sl => !!sl.at || sl.met_turn != null;
/** .281 (ENT-347): an individual whose level instance was renewed (entity.expired): no current encounter of any kind. */
export const expiredOf = (s, id) => !!s.entities?.[id]?.expired;
/**
 * .281 GR1 (ENT-350): was this individual resolved while this contract was his active one? In the order of the log: the
 * turn and minute it went active last (quest.status) against those of the individual's end in his fight (the hard
 * status fact its death books; its flight); the same turn at no earlier minute counts. Without either mark (an older
 * record) it counts, as before. Returns (q, id) => boolean; the deaths are read once, when first asked.
 */
export function sinceTaken(s) {
    let deaths = null;
    const endOf = (id) => {
        const e = s.entities[id];
        if (e?.status === 'dead') {
            deaths ||= new Map(Object.values(s.facts || {}).filter((f) => f.p === 'status' && f.o === 'dead' && !f.until && f.since).map((f) => [f.s, f.since]));
            if (deaths.has(id)) return deaths.get(id);
        }
        return e?.fled ? { turn: e.fled.turn, minute: e.left?.turn === e.fled.turn ? e.left.minute : null } : null;
    };
    const before = (a, b) => a.turn < b.turn || (a.turn === b.turn && a.minute != null && b.minute != null && a.minute < b.minute);
    return (q, id) => {
        const taken = (q.history || []).findLast((h) => h.status === 'active');
        // .282 K1 (GPT-281-E3-05/C.1): the order of the log itself: an end (death, flight, surrender) after the contract
        // went active counts; an end before it, at the same turn and minute too, does not, and an end without its mark
        // does not count either. A contract whose going active has no mark is read as before
        if (taken?.mark != null) {
            const end = s.end_marks?.[id];
            return end != null && end > taken.mark;
        }
        const end = taken ? endOf(id) : null;
        return !end || end.turn == null || !before(end, taken);
    };
}
/**
 * .281 (ENT-346, DQ-B1/V5): where an individual of an encounter stands now: with him, else where he left it (or it got
 * away from him: entity.left), else where its encounter was met (slot.at: the room of its section, or the place a
 * wandering minion came to him). Never the fixed section of its slot by itself.
 */
export function standsAt(s, id, sl = null) {
    if (s.scene.present.includes(id)) return s.scene.at;
    const e = s.entities[id];
    return e?.left?.at || e?.at || sl?.at || null;
}
/**
 * .281 (ENT-346, DQ-B1/V5): the met encounters of a Dungeon's standing instances that are not resolved and whose
 * remaining individuals (not dead, fled, surrendered or expired) stand at this place, apart from him: [{root, floor,
 * slot, ids}]. Nothing is placed or rolled; these are the same individuals with their HP, wherever he left them.
 */
export function openEncountersAt(s, root, place) {
    const x = livingOf(s, root);
    if (!x || !place) return [];
    const out = [];
    for (const [n, run] of Object.entries(x.run.floors)) {
        for (const sl of run.slots) {
            if (!slotMet(sl) || sl.taken || resolved(s, sl)) continue;
            const ids = sl.entities.filter((id) => !DONE(s, id) && !expiredOf(s, id) && !s.scene.present.includes(id) && standsAt(s, id, sl) === place);
            if (ids.length) out.push({ root, floor: Number(n), slot: sl, ids });
        }
    }
    return out;
}
/**
 * A known individual can be placed without a new sighting only when it was actually left standing in this room. Older
 * fight records also identify exactly whom he left alive. (Ported from K3 for Arch-Paket 4 §13.6: in a true Dungeon an
 * unlisted creature is set present only through this, src/v4/unlisted.js.)
 */
export function witnessedOccupants(s, root, place) {
    if (!insideOf(s, root) || s.scene.at !== place) return [];
    const floor = floorAt(s, place);
    return openEncountersAt(s, root, place).filter(encounter => encounter.floor === floor)
        .flatMap(encounter => encounter.ids).filter(id => {
            const foe = s.entities[id];
            if (foe.sight_at || foe.left?.at !== place || s.scene.concealed?.includes(id)) return false;
            if (foe.left.standing != null) return foe.left.standing;
            // Legacy flight saved both separation and the combat witnesses, but no explicit standing flag.
            return foe.wary?.minute === foe.left.minute && !!foe.wary.encounter && s.memories.some(memory =>
                memory.id === `m.${foe.wary.encounter}` && memory.fight?.fates?.[id] === 'survived');
        });
}
/** An outside company keeps its conservative order. The player can reach a later slot without clearing. */
function nextWaiting(s, run, company = false) {
    const waiting = run.slots.findIndex((sl) => !slotMet(sl) && !resolved(s, sl));
    if (waiting < 0) return null;
    const sl = run.slots[waiting];
    if (company && sl.role !== 'minion' && run.slots.slice(0, waiting).some((x) => x.role === 'minion' && !resolved(s, x))) return null;
    return { sl, waiting };
}
/**
 * PULSE package B (plan §6 B, §12.5): the encounter of his level that may come to him where he is (a wandering minion):
 * the first minion of this level and cycle nobody has met, not resolved, not taken by a company and with no creature
 * of its own yet; never a guard or boss. Null where there is none (the window then brings no danger). Choosing it
 * books nothing: only dungeon.ahead binds it for the reply, only dungeon.slot (a valid creature) meets it.
 */
export function wanderSlot(s, root, floor) {
    const x = s.dungeons?.[root];
    const run = x?.run?.floors?.[floor];
    if (!run || floor < 1) return null;
    return run.slots.find((sl) => sl.role === 'minion' && !slotMet(sl) && !resolved(s, sl) && !sl.taken && !sl.entities.length) || null;
}
/** The companies inside on this level now (PULSE package B: a meeting in the Dungeon is one of them). */
export const companiesHere = (s, root, floor) => (s.dungeons?.[root] ? companiesOn(s, s.dungeons[root], floor) : []);
/** How the story names a slot's encounter (DUNGEON AHEAD, PULSE). */
function mixedText(sl) {
    const groups=new Map();
    for(const [i,m] of sl.roster.entries()){
        const label=(i===0 && sl.name ? titled(sl.name)+' · ' : '')+m.species+(m.range?' (ranged)':m.band==='MEDIUM'?' (behind)':'');
        groups.set(label,(groups.get(label)||0)+1);
    }
    return [...groups].map(([label,n])=>n+' × '+label).join(', ');
}
export const slotSay = (sl) => sl.roster ? mixedText(sl) : `${sl.count > 1 ? `${sl.count} ${sl.species}${/s$/.test(sl.species) ? '' : 's'}` : sl.name ? `${titled(sl.name)} (${sl.species})` : `a ${sl.species}`}`;

/** Once seen, the current cycle's individuals replace its design-time head count. */
export function encounterRoster(s, slot, only = null) {
    // .281 (ENT-347): an expired individual (its instance was renewed) is no part of a current roster
    // .282 K8 (GPT-281-E8-04): only = the individuals standing at this place (openEncountersAt ids): the dead and those
    // standing elsewhere are no part of ENCOUNTER STANDING HERE
    const ids = (slot.entities || []).filter((id) => !expiredOf(s, id) && (!only || only.includes(id)));
    if (!ids.length) return null;
    return ids.map(id => {
        const e = s.entities[id];
        if (!e) return id + ' (unavailable)';
        const status = e.status === 'dead' ? 'dead' : e.fled ? 'fled' : e.surrendered_to ? 'surrendered'
            : e.left?.at ? 'alive, last seen at '+e.left.at : 'alive';
        const hp = s.encounter?.combatants[id]?.current.hp ?? (e.status==='dead' ? 0 : e.profile?.hp ?? e.sheet?.hp);
        return [id, e.name, e.descriptors?.[0], status, Number.isFinite(hp) ? hp + ' HP' : null,
            e.profile?.attack?.name].filter(Boolean).join(' · ');
    }).join('; ');
}

/**
 * .281 (ENT-349, Dungeonreview B3/V2): the encounter that waits in section k of a level of the standing instance: the
 * slot whose own section k is (sections.js slotSection), nobody has met it, it is not resolved (nor taken by a company);
 * seals restrict the path, living minions count against a clear but never hide this slot. Else null. Nothing is placed.
 */
export function slotOfSection(s, x, floor, k) {
    const run = x?.run?.floors?.[floor];
    if (!run || !Number.isInteger(k)) return null;
    const i = run.slots.findIndex((_, j) => slotSection(x, floor, j) === k);
    const sl = i >= 0 ? run.slots[i] : null;
    if (!sl || slotMet(sl) || resolved(s, sl)) return null;
    return sl;
}

/**
 * .281 (ENT-349, Dungeonreview B3): where on a way he walks (path: the places in the order he enters them; path[0] is
 * where he stands) a section of a Living Dungeon first holds an encounter: a met one that is not resolved whose
 * individuals stand there (openEncountersAt, ENT-346), or the one that waits in that section of its level's track
 * (slotOfSection; a level of an older save's story-made rooms keeps its own pacing). Returns its index in the path, or
 * -1. Nothing is placed or rolled: the GO handler makes it the first real halt of the walk.
 */
export function encounterOnWay(s, path) {
    for (let i = 1; i < (path?.length || 0); i++) {
        const id = path[i];
        const root = trueDungeonOf(s, id);
        const x = livingOf(s, root);
        if (!x || id === root) continue;
        if (openEncountersAt(s, root, id).length) return i;
        const level = floorAt(s, id);
        const k = s.places[id]?.section;
        const pure = !sectionsOf(s, root, level).some((p) => !Number.isInteger(s.places[p].section));
        if (Number.isInteger(k) && pure && slotOfSection(s, x, level, k)) return i;
    }
    return -1;
}

/**
 * The next slot of a level the engine places ahead of him: its encounter, or a quiet part first (its pace). .190 (B5):
 * going into section k of the track, the encounter is the one whose section k is (the same section every cycle).
 * .281 (ENT-349, B3/V2): exactly that one (slotOfSection), else a quiet part while the level still has encounters
 * waiting; until .280 the next waiting encounter came to any section at or beyond its own (">="), so a walk straight
 * into a deeper known section met the encounter of an earlier one there.
 */
export function nextSlot(s, d, floor, section = null) {
    const run = d.run.floors[floor];
    if (!run) return null;
    if (Number.isInteger(section)) {
        const own = slotOfSection(s, d, floor, section);
        if (own) return own;
        const w = nextWaiting(s, run);
        return w ? { quiet: true, slot: w.sl } : null;
    }
    const w = nextWaiting(s, run);
    if (!w) return null;
    const { sl, waiting } = w;
    // the quiet parts before it (pace): the k-th new part of the level holds it (what others dealt with takes no part)
    const due = run.pace.slice(0, waiting + 1).reduce((n, q, j) => n + (run.slots[j].taken ? 0 : q + 1), 0);
    return run.parts + 1 >= due ? sl : { quiet: true, slot: sl };
}

/** The slot a creature the reply brings in fills: the one the engine placed ahead (by its ref, else by its kind there). */
export function slotForNew(s, content, d, arrivedAt, prose = '') {
    const root = trueDungeonOf(s, arrivedAt || s.scene.at);
    const x = livingOf(s, root);
    if (!x) return null;
    const floor = floorAt(s, arrivedAt || s.scene.at);
    const slots = x.run.floors[floor]?.slots || [];
    const known = slots.find((sl) => (normText(sl.ref) === normText(d.ref) || (sl.story_ref && normText(sl.story_ref) === normText(d.ref))) && sl.entities.length);
    if (known) return resolved(s, known) ? null : { root, floor, slot: known, existing: true };
    // .281 (ENT-346, DQ-B1/V5): the met encounter here that is not resolved (the individuals he left here after a flight,
    // a wandering minion where it met him): the story showing their kind here means them, the same individuals with their
    // HP and status, by the roster alone; never new ones beside them (until .280 only the exact ref, which no catalog
    // named, reached them; their kind was refused as dungeon_foe). Newcomers (more) and a creature shown as no foe are not them.
    if (d.present !== false && d.more !== true && d.threat !== false) {
        const open = openEncountersAt(s, root, arrivedAt || s.scene.at)
            .filter((o) => o.floor === floor && (o.slot.anchor === d.anchor || (!!d.species && normText(o.slot.species) === normText(d.species))));
        const named = open.filter((o) => normText(d.ref) === normText(o.slot.ref) || (o.slot.name && normText(d.ref) === normText(o.slot.name)));
        const one = named.length === 1 ? named[0] : open.length === 1 ? open[0] : null;
        if (one) return { root, floor, slot: one.slot, existing: true, ids: one.ids };
    }
    if (d.present === false) {
        const exact = slots.find(sl => normText(sl.ref) === normText(d.ref) && !sl.taken && !sl.entities.length);
        return exact ? { root, floor, slot: exact } : null;
    }
    const free = slots.filter((sl) => !sl.entities.length && !sl.taken);
    const hit = (sl) => ({ root, floor, slot: sl, story_ref: d.ref });
    // Keep normal pacing and the engine's explicit encounter refs.
    const ahead = x.ahead?.turn === s.turn && x.ahead.cycle === x.cycle ? [x.ahead, ...(x.ahead.next ? [x.ahead.next] : [])] : [];
    for (const a of ahead.filter((a) => a.floor === floor)) {
        const sl = free.find((sl) => sl.id === a.slot);
        if (sl && (normText(d.ref) === normText(sl.ref) || ((d.anchor === sl.anchor || sl.roster?.some(m=>m.anchor===d.anchor)) && d.more !== true))) return hit(sl);
    }
    // An explicitly visible creative foe may fill one unambiguous compatible slot, including a later guard.
    // Occupied slots (even elsewhere), other floors/cycles, and larger/smaller groups are never repurposed.
    if (d.present !== true || d.more === true || d.threat === false || ahead.some((a) => a.floor === floor && free.some((sl) => sl.id === a.slot))) return null;
    const guardScene = /\b(?:warden|guardian|guard(?:s|ing)?|patrol\w*|circuit|sentinel)\b/i.test([d.ref, d.species, ...(d.desc || []), prose].join(' '));
    // natural batch on .191 (Warrior T70): in a section of the track (B5) only the encounter of this section, never one
    // that waits in a later part of the level
    const section = s.places[arrivedAt || s.scene.at]?.section;
    // .281 (ENT-349, V2): by the one rule of an encounter's section (sections.js slotSection)
    const tracked = Number.isInteger(section) && !!trackPace(x, floor);
    const ownSection = (sl) => !tracked || slotSection(x, floor, slots.indexOf(sl)) === section;
    const compatible = free.filter((sl) => sl.anchor === d.anchor && sl.count === (d.count ?? 1) && (sl.role === 'minion' || (sl.role === 'guard' && guardScene)) && ownSection(sl));
    const named = compatible.find((sl) => normText(d.ref) === normText(sl.ref) || (sl.name && normText(d.ref) === normText(sl.name)));
    if (named) return hit(named);
    if (compatible.length === 1) return hit(compatible[0]);
    return null;
}
/** Is this creature.new a slot of this cycle that is already resolved (the boss he killed, shown again)? */
export function resolvedSlotNamed(s, d) {
    for (const x of Object.values(s.dungeons || {})) {
        for (const [n, f] of Object.entries(x.run.floors)) {
            const sl = f.slots.find((y) => normText(y.ref) === normText(d.ref) || (y.story_ref && x.id === trueDungeonOf(s, s.scene.at) && Number(n) === floorAt(s, s.scene.at) && normText(y.story_ref) === normText(d.ref)) || (y.name && normText(y.name) === normText(d.ref)));
            if (sl && resolved(s, sl)) return { root: x.id, floor: Number(n), slot: sl };
        }
    }
    return null;
}

/** The events that make the created individuals the slot's (their level, type, name) before their profile is fixed. */
export function slotEntityEvents(s, content, hit, ids, at) {
    const { root, floor, slot } = hit;
    const x = livingOf(s, root);
    const type = slot.type || content.rules.living.role_type[slot.role] || 'normal';
    // .281 (ENT-348, DQ-B5): the individuals belong to the level's instance that stands (a deferred level keeps its own,
    // until .280 they got the calendar's new cycle)
    const own = instanceOf(x, floor);
    const ev = ids.map((id, i) => ({ t: 'entity.updated', d: { id, set: {
        level: slot.levels[i] ?? slot.levels[0], type:slot.roster && i ? 'normal' : type,
        slot: { dungeon: root, cycle: own.cycle, floor, id: slot.id, role: slot.roster && i ? 'minion' : slot.role, instance: own.instance },
        ...(slot.roster?.[i]?.range ? {volley:slot.roster[i].range} : {}),
        ...(slot.name && (ids.length === 1 || (slot.roster && !i)) ? { name: titled(slot.name.replace(/^the /i, '')), known_name: null } : {}),
    } } }));
    ev.push({ t: 'dungeon.slot', d: { id: root, ...own, floor, slot: slot.id, set: { entities: ids, at, ...(at ? { met_turn: s.turn } : {}), ...(hit.story_ref && /^[a-z]+\.[a-z0-9_]+$/i.test(hit.story_ref) && hit.story_ref !== slot.ref ? { story_ref: hit.story_ref } : {}) } } });
    return ev;
}

/**
 * .281 (ENT-348): the instance of a level that stands now, as an event stamps it: {cycle, instance}. A run of an older
 * save folded before .281 got its instance from its event (applyLivingEvent); the calendar cycle stands in only where a
 * level has no run.
 */
export function instanceOf(x, floor) {
    const run = x?.run?.floors?.[floor];
    const cycle = run?.cycle ?? x?.cycle ?? 1;
    return { cycle, instance: run?.instance ?? instanceId(floor, cycle) };
}

// ------------------------------------------------------------------------------------------------ the engine's encounter ahead
/**
 * At his GO in or into an established Dungeon, into a part not yet seen: what the next part holds (the engine's
 * encounter, a quiet part, or nothing left), stored (dungeon.ahead) and told. Back through rooms he knows holds nothing new,
 * except (.281, ENT-346) a part where a met encounter that is not resolved stands (at: the place he goes to): that one.
 * @returns {{events: object[], lines: string[]}|null}
 */
export function aheadEvents(s, content, { into = false, root: dest = null, floor: to = null, section = null, at = null } = {}) {
    const root = dest || trueDungeonOf(s, s.scene.at);
    const x = livingOf(s, root);
    if (!x || !into) return null;
    const here = s.scene.at === root || trueDungeonOf(s, s.scene.at) !== root ? 1 : floorAt(s, s.scene.at);
    const lines = [];
    const say = slot => encounterRoster(s,slot) || slotSay(slot);
    // Keep the departure state adjacent to the destination, especially
    // after panel-only combat that still ends on a live foe in prose.
    const fallen = x.run.floors[here]?.slots.filter(sl => sl.at === s.scene.at)
        .flatMap(sl => sl.entities.map(id => s.entities[id]))
        .filter(e => e?.status === 'dead').map(e => e.name || e.species);
    if (fallen?.length) lines.push('DEPARTURE — already dead here: '+fallen.join(', ')+'. Leave them behind. Begin after the fight.');
    // .281 (ENT-346, DQ-B1/V5): the place he goes to holds a met encounter that is not resolved (where he left its
    // individuals, or where a wandering minion met him): the walk goes to that encounter, the same individuals with their
    // HP and status (its roster), whichever way he walks; nothing is placed or rolled for it (until .280 the walk back
    // into that room was told "holds no foe")
    const standing = at ? openEncountersAt(s, root, at) : [];
    if (standing.length) {
        const o = standing[0];
        const others = companiesOn(s, x, o.floor).map((p) => `${p.name} (${p.size}, led by ${p.leader}; ${p.affiliation}${p.npc ? `; ${p.npc}` : ''})`);
        return { events: [{ t: 'dungeon.ahead', d: { id: root, ahead: { turn: s.turn, cycle: x.cycle, floor: o.floor, slot: o.slot.id, ref: o.slot.ref } } }], lines: [
            `DUNGEON AHEAD (the engine's) — known encounter in this section: ${standing.map((y) => say(y.slot)).join(' | ')}. Preserve these identities and statuses. Only remaining opponents can appear. Do not add replacements.`,
            ...(others.length ? [`OTHER ADVENTURERS on level ${o.floor} now: ${others.join(' · ')}. If the story brings them in, they are these people, not new ones.`] : []),
        ] };
    }
    const floor = Math.max(1, to || here);
    const n = nextSlot(s, x, floor, section);
    let ahead = null;
    const atAccess = !insideOf(s,root);
    // .281 (ENT-349, B3): a section he knows (a walk back into it, or on along the track to it) is told as that part, never
    // as one he has not seen (until .280 the walk to a known deeper section was told so)
    const knownPart = at && s.places[at]?.visited && Number.isInteger(s.places[at].section) && trueDungeonOf(s, at) === root ? placeName(s, at) : null;
    if (n && !n.quiet) {
        ahead = { turn: s.turn, cycle: x.cycle, floor, slot: n.id, ref: n.ref };
        if (n.entities?.length) lines.push(`DUNGEON AHEAD (the engine's) — known encounter in this section: ${say(n)}. Preserve these identities and statuses. Only remaining opponents can appear. Do not add replacements.`);
        else if (atAccess) lines.push(`DUNGEON AHEAD (the engine's) — inside level ${floor}: ${say(n)}${n.role === 'boss' ? ', the master of this Dungeon' : n.role === 'guard' ? `, the guardian of level ${floor}` : ''}. If the journey reaches this section, bring exactly this encounter and end the walk there.`);
        else lines.push(`DUNGEON AHEAD (the engine's) — ${knownPart ? `in ${knownPart}, a part of level ${floor} he knows,` : `going on into a part of level ${floor} he has not seen:`} there he meets ${say(n)}${n.role === 'boss' ? ', the master of this Dungeon' : n.role === 'guard' ? `, the guardian of level ${floor}` : ''}. That is where this walk ends; bring exactly these, and the quiet way there is told in passing (a sound, a shadow or old tracks without consequence are no stop).`);
    } else if (n?.quiet) {
        lines.push(knownPart ? `DUNGEON AHEAD (the engine's) — ${knownPart}, a part of level ${floor} he knows, holds no foe now: no fight there. ${atAccess ? 'It is the furthest the journey can reach.' : 'Carry the walk to it, not further.'}`
            : `DUNGEON AHEAD (the engine's) — the next part of level ${floor} he goes into holds no foe: shape this room with a find, tracks or other signs within it; no fight there. ${atAccess ? 'It is the furthest the journey can reach.' : 'Carry the walk to it, not further.'}`);
    } else if (x.run.floors[floor]?.slots.some(sl => !resolved(s, sl))) {
        // .281 (ENT-346, DQ-B1): where they stand, as he left them (a part he knows)
        const where = (x.run.floors[floor].slots || []).filter((sl) => slotMet(sl) && !sl.taken && !resolved(s, sl)).flatMap((sl) => {
            const places = [...new Set(sl.entities.filter((id) => !DONE(s, id) && !expiredOf(s, id)).map((id) => standsAt(s, id, sl)).filter(Boolean))];
            return places.map((p) => `${slotName({ ...sl, entities: sl.entities.filter((id) => !DONE(s, id) && !expiredOf(s, id) && standsAt(s, id, sl) === p) })} at ${placeName(s, p)}`);
        });
        lines.push(`DUNGEON AHEAD (the engine's) — previously met foes of level ${floor} still stand${where.length ? ` (${where.join('; ')})` : ''}; no new encounter in this section. Invent no extra guardian or boss.`);
    } else if (x.run.floors[floor]) {
        lines.push(`DUNGEON AHEAD (the engine's) — level ${floor} holds nothing more that stands against him this cycle${x.run.floors[floor].cleared ? ' (cleared)' : ''}; what he finds there is quiet. Invent no new guardian or boss.`);
    }
    if (n?.role === 'boss' && n.count === 1 && !n.entities.length) {
        lines.push('This is a solitary boss. No escort or other members of the group are present, even in the background.');
    }
    const coffer = cofferAt(s, x, floor, section);
    if (coffer) lines.push(`Upon reaching this part show a sealed mineral coffer. Inscription: "${coffer.clue}" Rune choices: ${coffer.options.map(o => o.label).join(', ')}. Let the traveller choose or walk past. Only the seal control opens it or gives its contents.`);
    // the way down: its next level's first encounter, when the way to it is open
    const below = Number.isInteger(section) ? null : x.run.floors[floor + 1];
    const open = below && (!x.floors[floor]?.sealed || x.run.floors[floor]?.cleared);
    if (below && open) {
        const m = nextSlot(s, x, floor + 1);
        if (m && !m.quiet) {
            if (ahead) ahead.next = { floor: floor + 1, slot: m.id, ref: m.ref };
            else ahead = { turn: s.turn, cycle: x.cycle, floor: floor + 1, slot: m.id, ref: m.ref };
            lines.push(`If he goes DOWN to level ${floor + 1} instead, the first part there holds ${say(m)}.`);
        }
    } else if (below && !open) lines.push(`The way down to level ${floor + 1} is sealed until level ${floor}'s guardian falls: he cannot go down yet.`);
    const others = companiesOn(s, x, floor).map((p) => `${p.name} (${p.size}, led by ${p.leader}; ${p.affiliation}${p.npc ? `; ${p.npc}` : ''})`);
    if (others.length) lines.push(`OTHER ADVENTURERS on level ${floor} now: ${others.join(' · ')}. If the story brings them in, they are these people, not new ones.`);
    return { events: [{ t: 'dungeon.ahead', d: { id: root, ahead } }], lines };
}

const leaderId = (p) => `npc.${p.id.replace(/^party\./, 'party_')}`;
/** The companies inside on a level now (0: at the gate), with the id of their leader once he can meet them. */
function companiesOn(s, x, floor) {
    return (x.parties || []).filter((p) => x.inside?.[p.id] && x.inside[p.id].floor === floor)
        .map((p) => ({ ...p, npc: s.entities[leaderId(p)] ? leaderId(p) : null }));
}
/**
 * The leaders of the companies where he is (his level, or the gate), as people of the world once: the same person
 * every time he meets that company (src/v4/identity.js resolves them by id), never a new one; not in his scene until
 * the story brings them in.
 */
function leaderEvents(s, x) {
    if (trueDungeonOf(s, s.scene.at) !== x.id) return [];
    return companiesOn(s, x, floorAt(s, s.scene.at)).filter((p) => !p.npc).map((p) => ({ t: 'entity.created', d: { entity: {
        id: leaderId(p), kind: 'npc', name: p.leader, known_name: null, descriptors: [p.leader.toLowerCase(), `leader of ${p.name}`, 'adventurer'],
        traits: `leads ${p.name} (${p.size} strong), ${p.affiliation}`, status: 'alive', location: x.id, created: { turn: s.turn, minute: s.clock.minute },
        source: { kind: 'engine', party: p.id }, card: {}, template: 'adventurer', party: p.id,
    } } }));
}

// ------------------------------------------------------------------------------------------------ gate and capacity
/**
 * .277 (User21 R2-04): who goes through a gate with him now, besides himself: his following companions here, a journey's
 * companion travelling along (an escort's charge, C path) and whom a step names as going with him (extra), present and
 * alive. Not counted: members waiting, dead or elsewhere; one already inside holds a place in occupancy() instead.
 * One count for the gate card, the look at the gate, its fee offer, the travel options, the entry check and the arrival.
 */
// The journey companion (an escort's charge) comes from catalog.js journeyReady; catalog.js imports this module and sets
// the finder when it loads, so no import cycle reaches the schema modules at load time.
export function entryCompany(s, { c = null, extra = [], alone = false } = {}) {
    // .281 (Kanon R2-04, ENT-313): a step he takes explicitly alone (go.solo, commands.js travelsAlone) takes nobody in
    // with him: who would be counted stays, so the step's entry check counts him only (until .280 his followers were
    // counted for the gate while the arrival left them outside)
    if (alone) return [];
    const cPath = c ?? (s.last?.outcome?.c === true || s.last?.outcome?.auth?.c === true);
    const here = (id) => id && id !== 'pc' && s.scene.present.includes(id) && s.entities[id] && s.entities[id].status !== 'dead'
        && !['wait', 'left'].includes(s.party?.members?.[id]?.mode);
    const ids = new Set(following(s).map((m) => m.who));
    for (const id of extra) if (here(id)) ids.add(id);
    if (cPath) {
        const charge = journeyCompanion(s);
        if (here(charge)) ids.add(charge);
    }
    return [...ids];
}
/** .277: the size of that group, Alaric included. */
export const entryGroup = (s, opts = {}) => 1 + entryCompany(s, opts).length;

/** How many are inside now: the companies, and Alaric with whoever travels with him when he is inside. */
export function occupancy(s, x) {
    const parties = Object.keys(x.inside || {}).reduce((n, id) => n + ((x.parties || []).find((p) => p.id === id)?.size || 0), 0);
    // his own place inside (whoever travels with him took theirs at the gate: gateCheck's group)
    const inside = insideOf(s, x.id);
    const others = Object.values(s.party?.members || {}).filter(m => {
        if (s.entities[m.who]?.status === 'dead') return false;
        if (s.scene.present.includes(m.who)) return inside;
        return m.at !== x.id && trueDungeonOf(s,m.at) === x.id;
    });
    const pc = (inside ? 1 : 0) + others.length;
    return { parties, pc, total: parties + pc };
}

/**
 * Patch 8.1 (§3): the active Guild contract whose work the gate lets in without its fee, or null. Only where the gate
 * waives it for authorized work (gate.contract_free, its content entry for a Dungeon established before 8.1), and only
 * for a contract booked for this very Dungeon (q.dungeon, a level clear's own) and its kind of work (a cull, a named head or a
 * clear): derived from state, never a stored free pass; another Dungeon's contract, or one done or given up, waives
 * nothing. No text of the contract is read here.
 */
export function waiverOf(s, content, root) {
    const x = livingOf(s, root);
    if (!x || !(x.gate.contract_free ?? content?.dungeons?.get(root)?.living?.gate?.contract_free)) return null;
    return Object.values(s.quests || {}).find((q) => q.kind === 'guild_contract' && q.status === 'active' && (q.dungeon || q.clear?.dungeon) === root
        && (!!q.clear || q.target?.dungeon === root || (q.objectives || []).some((o) => o.verb === 'DEFEAT'))) || null;
}

/**
 * The gate as it stands for him now (the System panel and gateCheck read the same): refused and why, the fee due, or
 * waived by a contract, or his paid pass; how many are inside.
 * @returns {null|{refuse?: string, full?: boolean, fee?: number, keeper: string, waived?: object, pass?: object, occupancy: object}}
 */
export function gateState(s, content, root, { group = 1 } = {}) {
    const x = livingOf(s, root);
    if (!x) return null;
    const keeper = x.gate.keeper || 'the gate-keeper';
    const o = occupancy(s, x);
    if (x.gate.requires === 'guild' && !s.guild?.membership) return { refuse: `${x.gate.keeper || 'the gate'} lets only registered Guild members into ${x.name}; he is not registered`, keeper, occupancy: o };
    const waiting = !insideOf(s,root) ? o.pc : 0;
    if (o.parties + waiting + group > x.capacity) return { refuse: `${x.name} is full: ${o.parties + waiting} adventurers are inside and it holds at most ${x.capacity} at once; he has to wait until some come out`, full: true, keeper, occupancy: o };
    if (!(x.gate.fee_gold > 0)) return { keeper, occupancy: o };
    if (x.pass) return { keeper, pass: x.pass, occupancy: o };
    const waived = waiverOf(s, content, root);
    if (waived) return { keeper, waived, occupancy: o };
    return { fee: x.gate.fee_gold, keeper, occupancy: o };
}

/**
 * Whether Alaric may pass the gate into the Dungeon now (from outside it, or from its gate into a room): its access
 * rule, its fee (paid only with his consent: an offer he accepts; waived for a contract's work) and how many are inside.
 * Inside already: nothing.
 * @returns {null|{refuse: string}|{fee: number, keeper: string}}
 */
export function gateCheck(s, content, root, { group = 1 } = {}) {
    if (!livingOf(s, root) || insideOf(s, root)) return null;
    const g = gateState(s, content, root, { group });
    if (g.refuse) return { refuse: g.refuse };
    return g.fee ? { fee: g.fee, keeper: g.keeper } : null;
}

/** Patch 8.1: the canonical offer of a gate's fee (one id per Dungeon; one decision for it). */
export const gateOfferId = (root) => `offer.gate.${root.replace(/^loc\./, '')}`;

/**
 * Patch 8.1 (§1, live 21.10.2026 10:17: the watchman's own "entry, 10 cp" was paid, no pass followed, and the gate asked
 * the same 10 cp again): the gate's own fee offer, created once when he stands at a gate whose fee is due (not first
 * when he tries to enter), so the planner, the catalog and the panel all know the one price. Idempotent: an open one
 * stays. One whose fee is no longer due (a contract waives it, a pass) is withdrawn.
 */
export function gateOfferEvents(s, content, root, fee = null) {
    const x = livingOf(s, root);
    if (!x) return [];
    const id = gateOfferId(root);
    const open = s.offers?.[id]?.status === 'open';
    const due = fee ?? (insideOf(s, root) ? null : gateCheck(s, content, root, { group: entryGroup(s) })?.fee ?? null);
    if (due && !open) return [
        { t: 'offer.created', d: { offer: { id, seller: 'gate', at: root, status: 'open', canon: true, gate: root, turn: s.turn, lines: [{ id: 'l1', what: `Entry to ${x.name}`, kind: 'service', service: 'dungeon_entry', qty: 1, price_gold: due }] } } },
        { t: 'decision.opened', d: { decision: { id: `dec.gate.${root.replace(/^loc\./, '')}`, kind: 'payment', what: `the entry fee of ${x.name}`, offer: id, at: root, turn: s.turn, price_gold: due } } },
    ];
    if (!due && open && !insideOf(s, root)) return [
        { t: 'offer.closed', d: { id, status: 'expired' } },
        ...(s.decisions || []).filter((d) => d.offer === id).map((d) => ({ t: 'decision.closed', d: { id: d.id, status: 'expired' } })),
    ];
    return [];
}

// what an offer of entry to a Dungeon is called: entry, admission, a toll, the way in (never a torch or a guide's lamp)
const ENTRY = /\b(?:entry|enter(?:ing)?|entrance|admission|admit(?:tance)?|toll|fee|pass(?:age)?|way in|let (?:him|you|alaric) (?:in|through|pass))\b/;
/**
 * Patch 8.1 (§1): whether an offer line the story made at a Living Dungeon's gate sells entry to it, which only the
 * gate's own fee (the engine's) does. A guard may still sell a torch, a map or any other thing of his own.
 */
export function entryLine(s, root, line) {
    const x = livingOf(s, root);
    if (!x || line?.kind !== 'service') return false;
    const t = normText(line.what || '');
    return ENTRY.test(t) || t.includes(normText(x.name)) || (x.gate.names || []).some((g) => t.includes(normText(g)));
}

/**
 * Patch 8 (13A, live 21.10.2026 02:22): the gate a report or an arrival means is the Dungeon itself, its way in (the
 * ruined chapel above the Old Crown Catacombs): a name its gate goes by, or one naming the Dungeon and a word of where it
 * lies. Null for anything else; never a room inside.
 */
export function entranceOf(s, content, ref) {
    const name = normText(typeof ref === 'string' ? s.places?.[ref]?.name || '' : ref?.new?.name || ref?.new || '');
    if (!name || (typeof ref === 'string' && (!s.places?.[ref] || s.places[ref].visited || s.places[ref].level))) return null;
    const matches = [];
    for (const p of Object.values(s.places || {}).filter((x) => x.dungeon?.real)) {
        if (typeof ref === 'string' && ref !== p.id && s.places[ref]?.parent !== p.id) continue;
        const x = livingOf(s, p.id);
        const gate = (x?.gate.names?.length ? x.gate.names : content.dungeons?.get(p.id)?.living?.gate?.names) || [];
        const own = normText(p.name);
        const where = normText(p.where || '').split(' ').filter((w) => w.length > 4);
        const isGate = gate.some((g) => name.includes(normText(g)));
        const namesIt = name.includes(own) && where.some((w) => name.split(' ').includes(w));
        const under = typeof ref === 'string' ? s.places[ref]?.parent === p.id : ref?.new?.parent === p.id;
        const parent = typeof ref === 'string' ? s.places[ref]?.parent : ref?.new?.parent;
        const realm = typeof parent === 'string' ? s.places[parent]?.realm || (s.places[parent]?.kind === 'realm' ? parent : null) : null;
        const exactGate = gate.some(g => name === normText(g));
        if ((isGate && (name.includes(own) || under)) || namesIt || (exactGate && realm && realm === p.realm)) matches.push(p.id);
    }
    return matches.length === 1 ? matches[0] : null;
}

/** Why an arrival into a room of a sealed level is refused (its level above not cleared), else null. */
export function sealRefusal(s, to, level = null) {
    const root = trueDungeonOf(s, to);
    const x = livingOf(s, root);
    if (!x || to === root) return null;
    const floor = Number.isInteger(level) && level > 0 ? level : floorAt(s, to);
    const invalid = floorRefusal(s, root, floor);
    if (invalid) return invalid;
    const above = x.floors[floor - 1];
    if (!above?.sealed || x.run.floors[floor - 1]?.cleared) return null;
    // a room of that level he has already stood in was reached before the seal mattered (an old save): not cut off
    if (s.places[to]?.visited) return null;
    return `the way down to level ${floor} of ${x.name} is sealed until the guardian of level ${floor - 1} falls`;
}

/** Narrator-only current access for a known adjacent-floor way; never a move or a second seal rule. */
export function guardianAccessLines(s, root, { floor = null } = {}) {
    const x = livingOf(s, root);
    if (!x || trueDungeonOf(s, root) !== root) return [];
    const pairs = new Map();
    for (const l of Object.values(s.links || {})) {
        if (l.hidden || trueDungeonOf(s, l.a) !== root || trueDungeonOf(s, l.b) !== root) continue;
        const a = floorAt(s, l.a), b = floorAt(s, l.b);
        if (Math.abs(a - b) !== 1 || Math.min(a, b) < 1) continue;
        const n = Math.min(a, b), from = a === n ? l.a : l.b, to = a === n ? l.b : l.a;
        if ((floor !== null && n !== floor) || !goesFrom(l, from) || !roomKnown(s, from) || !roomKnown(s, to)) continue;
        if (!x.floors[n]?.sealed || !x.floors[n + 1] || !x.run.floors[n] || !x.run.floors[n + 1]) continue;
        const ways = pairs.get(n) || []; ways.push({ link: l, to }); pairs.set(n, ways);
    }
    // An outside question without a particular floor must have one unambiguous known transition.
    if (floor === null && pairs.size !== 1) return [];
    return [...pairs].flatMap(([n, ways]) => {
        const cleared = !!x.run.floors[n].cleared;
        const allowed = ways.filter(w => !sealRefusal(s, w.to));
        // null from sealRefusal alone also covers old visits and never-sealed ways: not a released seal.
        if (!cleared && allowed.length) return [];
        if (cleared && !allowed.length) return [];
        const obstacles = [...new Set((cleared ? allowed : ways).map(w => blockerOf(s, w.link)?.name).filter(Boolean))];
        return [`DUNGEON ACCESS NOW — ${x.name}: floor ${n} -> ${n + 1} guardian seal ${cleared ? 'RELEASED this cycle; older sealed descriptions are history' : `SEALED until floor ${n}'s guardian falls`}. Access status only, no movement; not extra NPC knowledge.${obstacles.length ? ` Separate obstacle still blocks the way: ${obstacles.join(', ')}.` : ''}`];
    });
}

// ------------------------------------------------------------------------------------------------ the cycle
/**
 * The events the passing of time and what happened bring about, in order up to now: establishing the Dungeon he is at,
 * its resets, the companies' days, the levels cleared and what that means for his contracts. Called after each step
 * of a turn that can change them (src/v4/turn.js, src/v4/world.js, src/engine.js).
 */
export function syncEvents(s, content, emit, { touch = [] } = {}) {
    const here = trueDungeonOf(s, s.scene.at);
    for (const root of new Set([here, ...touch].filter(Boolean))) for (const e of establishEvents(s, content, root)) emit(e);
    for (const x of Object.values(s.dungeons || {})) {
        // in the order of the world's time: the companies' days up to a reset that falls due, the reset, the rest
        const due = x.cycle_start + x.reset_min;
        if (!s.encounter && s.clock.minute >= due) partyEvents(s, content, emit, x.id, due);
        cycleEvents(s, content, emit, x.id);
        partyEvents(s, content, emit, x.id, s.clock.minute);
        clearEvents(s, content, emit, x.id);
        for (const e of leaderEvents(s, s.dungeons[x.id])) emit(e);
        // his paid entry lasts while he is inside, and ends once he is out again
        const pass = s.dungeons[x.id].pass;
        if (pass && insideOf(s, x.id) && !pass.inside) emit({ t: 'dungeon.pass', d: { id: x.id, pass: { ...pass, inside: true } } });
        else if (pass?.inside && !insideOf(s, x.id)) emit({ t: 'dungeon.pass', d: { id: x.id, pass: null } });
        // Patch 8.1: at its gate, the gate's own fee is on offer as soon as it is due (and withdrawn once it is not)
        if (s.scene.at === x.id && !s.encounter) for (const e of gateOfferEvents(s, content, x.id)) emit(e);
    }
    // .281 (ENT-347): the individuals of instances renewed by now, once they are apart from him
    for (const e of expiryEvents(s)) emit(e);
    // .318: a conjuring quiver's arrows for the hours of the world's time since its last booking (src/v4/ammo.js)
    for (const e of conjureEvents(s, content, 'pc')) emit(e);
}

/** A level he is on is renewed only once he has left it, at the latest when its next reset falls due as well. */
function cycleEvents(s, content, emit, root) {
    const x = s.dungeons[root];
    if (s.encounter) return; // never in the middle of a fight
    const due = x.cycle_start + x.reset_min;
    const mine = insideOf(s, root) ? floorAt(s, s.scene.at) : null;
    if (s.clock.minute >= due) {
        const periods = Math.floor((s.clock.minute - x.cycle_start) / x.reset_min);
        const cycle = x.cycle + periods;
        const forced = (x.deferred || []).length > 0; // a level deferred once is renewed now in any case
        const keep = mine && !forced ? [mine] : [];
        const all = Object.keys(x.floors).map(Number);
        const fresh = runFor({ ...x }, cycle, all.filter((n) => !keep.includes(n)));
        emit({ t: 'dungeon.reset', d: { id: root, cycle, from: x.cycle, cycle_start: x.cycle_start + periods * x.reset_min, floors: fresh.floors, resources: fresh.resources, deferred: keep, minute: s.clock.minute } });
        for (const e of decayEvents(s, root, all.filter((n) => !keep.includes(n)))) emit(e);
        return;
    }
    // a level kept for him while he was on it: renewed now that he has left it
    const waiting = (x.deferred || []).filter((n) => n !== mine);
    if (waiting.length) {
        const fresh = runFor({ ...x }, x.cycle, waiting);
        emit({ t: 'dungeon.reset', d: { id: root, cycle: x.cycle, from: x.cycle, cycle_start: x.cycle_start, floors: fresh.floors, resources: null, deferred: (x.deferred || []).filter((n) => n === mine), minute: s.clock.minute } });
        for (const e of decayEvents(s, root, waiting)) emit(e);
    }
}

/**
 * .281 (ENT-347, DQ-B2/R8): a reset ends only the instances it renews and their old encounter references. Each
 * individual of such an instance that was still up (not dead, fled or surrendered) gets one expiry note (entity.expired:
 * the instance it belonged to), nothing else: no death, flight, surrender, win, loot, XP or quest credit; status, fled,
 * surrendered_to, looted, party_resolution and where he left it stay as history. Read from the state, not from the reset
 * event: an individual is expired once it stands on no roster of its Dungeon's standing instances (a deferred level keeps
 * its own) and is not before his eyes. One in his scene when the level it stood on was renewed under him (the forced
 * renewal, R8) keeps standing there while he sees it (nothing changes before his eyes; the reset is not delayed) and
 * expires once he is apart from it. A member of his party is never an individual of an encounter (a waiting companion
 * stays as he is). An older save's survivors of a renewed cycle are expired the same way at its next turn.
 */
function expiryEvents(s) {
    const dungeons = Object.values(s.dungeons || {});
    if (!dungeons.length) return [];
    const rostered = new Set(dungeons.flatMap((x) => Object.values(x.run.floors).flatMap((run) => run.slots.flatMap((sl) => sl.entities || []))));
    const out = [];
    for (const e of Object.values(s.entities)) {
        const x = e.slot && s.dungeons[e.slot.dungeon];
        if (!x || e.expired || rostered.has(e.id) || DONE(s, e.id) || s.scene.present.includes(e.id) || s.party?.members?.[e.id]) continue;
        out.push({ t: 'entity.updated', d: { id: e.id, set: { expired: { dungeon: x.id, instance: e.slot.instance ?? instanceId(e.slot.floor, e.slot.cycle), cycle: x.cycle, turn: s.turn, minute: s.clock.minute } } } });
    }
    return out;
}

/**
 * The rule for what lies about at a reset: what nobody took of the old cycle (the story's finds left on the floor of a
 * renewed level) is gone; what was ever Alaric's (dropped or set down by him) stays where he left it, and so does
 * anything in a room he stands in.
 */
function decayEvents(s, root, floors) {
    const out = [];
    // .281 Etappe 12 (Dungeonreview R5; ENT-351/353, Fachplan G §3.4, D Ergänzung 01.12.2026): a contract's things (for_quests)
    // and a thing bound to an anchor are no leftovers of a level: the generic reset never clears them away (until .280 it
    // consumed every thing he never held). A real loss stays a loss: what is used up, destroyed or taken is booked by its
    // own event, and nothing here makes it again
    const anchored = boundRefs(s);
    for (const o of Object.values(s.objects || {})) {
        const at = o.holder?.loc;
        if (!at || at === s.scene.at || o.had_pc || trueDungeonOf(s, at) !== root || !floors.includes(floorAt(s, at)) || at === root) continue;
        if ((o.for_quests || []).length || anchored.has(o.id)) continue;
        out.push({ t: 'object.consumed', d: { id: o.id, by: 'dungeon_reset' } });
    }
    return out;
}

/** The plan of a company for a day: when it goes in and out (or null: it does not come that day). */
function dayPlan(content, x, p, day) {
    const L = content.rules.living.party;
    const k = `${x.seed}|${p.id}|d${day}`;
    if (roll(`${k}|visit`) % 100 >= L.visit_pct) return null;
    const enter = day * DAY + between(`${k}|in`, L.enter_min);
    return { enter, exit: enter + between(`${k}|stay`, L.stay_min) };
}

/**
 * The companies' days, booked step by step up to now: in, down a level, out. On a level they come to, they deal with
 * the next encounter of it nobody has met yet (one per visit, in its order), never with what Alaric met or what stands
 * on his level while he is there; no XP or loot of theirs is ever his.
 */
function partyEvents(s, content, emit, root, to) {
    const x = s.dungeons[root];
    const from = x.booked_to;
    if (to <= from || !(x.parties || []).length) return;
    const steps = [];
    for (let day = Math.floor(from / DAY) - 1; day <= Math.floor(to / DAY); day++) {
        for (const p of x.parties) {
            const plan = dayPlan(content, x, p, day);
            if (!plan) continue;
            steps.push({ at: plan.enter, p, kind: 'enter', until: plan.exit });
            for (let f = 1; f <= p.reach; f++) {
                const at = plan.enter + f * content.rules.living.party.floor_min;
                if (at < plan.exit) steps.push({ at, p, kind: 'floor', floor: f });
            }
            steps.push({ at: plan.exit, p, kind: 'exit' });
        }
    }
    for (const st of steps.filter((y) => y.at > from && y.at <= to).sort((a, b) => a.at - b.at || a.p.id.localeCompare(b.p.id))) {
        const now = s.dungeons[root];
        // Patch 8.4.3 (live 22.10.2026 09:00: with Alaric inside, Wren Company (2) and Ashen Hands (4) both came in, 7 of
        // 6): a company comes in only where every place it takes is free, his own counted (occupancy's total)
        if (st.kind === 'enter') { if (!now.inside[st.p.id] && occupancy(s, now).total + st.p.size <= now.capacity) emit({ t: 'dungeon.party', d: { id: root, party: st.p.id, kind: 'enter', until: st.until, minute: st.at } }); continue; }
        if (!now.inside[st.p.id]) continue;
        if (st.kind === 'exit') { emit({ t: 'dungeon.party', d: { id: root, party: st.p.id, kind: 'exit', minute: st.at } }); continue; }
        // a step of a day before this cycle began dealt with what the reset renewed: nothing of it stays
        if (st.at < now.cycle_start) continue;
        // down only past a seal that is broken
        if (st.floor > 1 && now.floors[st.floor - 1]?.sealed && !now.run.floors[st.floor - 1]?.cleared) continue;
        emit({ t: 'dungeon.party', d: { id: root, party: st.p.id, kind: 'floor', floor: st.floor, minute: st.at } });
        if (insideOf(s, root) && floorAt(s, s.scene.at) === st.floor) continue; // not before his eyes
        // the next of the level's encounters nobody has met, in its order (a guardian or boss only after the rest)
        const w = nextWaiting(s, s.dungeons[root].run.floors[st.floor] || { slots: [] }, true);
        if (w) emit({ t: 'dungeon.slot', d: { id: root, ...instanceOf(s.dungeons[root], st.floor), floor: st.floor, slot: w.sl.id, set: { taken: { party: st.p.id, minute: st.at } } } });
        clearEvents(s, content, emit, root);
    }
    emit({ t: 'dungeon.booked', d: { id: root, to } });
}

/**
 * A level all of whose encounters are resolved is cleared, once per instance. Credit: Alaric's when his side resolved
 * at least half of them, or its guardian or boss; else the companies' (they really clear it, with their own credit;
 * Alaric gets none of it). .281 (ENT-344, Dungeonreview B6): a clear by others ends no contract of his and takes no
 * offer off a board: an ordinary contract to clear the level stays active over resets (he can clear the level himself
 * once it is renewed; clearDone says so), a listed offer stays until the day's turnover takes the board down
 * (guild.js listingsGone); until .280 the active contract failed ("others_cleared") and the listed offer was taken
 * off without its board. The credit a clear with his credit earns is folded on his active contracts with the event
 * (creditContracts), and their party members' special claims vest now.
 * .281 GR1 (ENT-350): the party work of a resolved encounter counts for a contract only as far as it was done while the
 * contract was his active one, as its credit: an individual resolved before he took the contract (sinceTaken) adds
 * nobody's work to it; until then the work of every encounter of the level that stood resolved was booked on a contract
 * taken afterwards (a member's share and the contract's XP for work done before it).
 */
function clearEvents(s, content, emit, root) {
    const x = s.dungeons[root];
    const since = sinceTaken(s);
    for (const [n, f] of Object.entries(x.run.floors)) {
        const contracts = s.party ? Object.values(s.quests).filter(q => {
            const goal = clearOf(s,q);
            return q.status === 'active' && goal?.dungeon === root && goal.floor === Number(n);
        }) : [];
        // .281 (ENT-348, DQ-B5): the level's own instance (a deferred level keeps its cycle; until .280 the calendar's new
        // cycle was stamped on it, and a later instance of the same level then had the same key: its work was dropped)
        const own = instanceOf(x, n);
        for (const sl of f.slots.filter(sl => byPc(s,sl))) {
            const key = [root,own.cycle,n,sl.id].join('/');
            for (const q of contracts) {
                if (q.party_work?.[key]) continue;
                const work = sl.entities.filter(id => since(q, id)).flatMap(id => s.entities[id]?.party_resolution?.members || []);
                recordWork(s,emit,q,key,work);
            }
        }
        if (f.cleared || !f.slots.length || !f.slots.every((sl) => resolved(s, sl))) continue;
        const pc = f.slots.filter((sl) => byPc(s, sl)).length;
        const head = f.slots.find((sl) => sl.role !== 'minion');
        const credit = pc * 2 >= f.slots.length || (head && byPc(s, head)) ? 'pc' : 'others';
        emit({ t: 'dungeon.cleared', d: { id: root, ...own, floor: Number(n), credit, pc, others: f.slots.length - pc, total: f.slots.length, turn: s.turn, minute: s.clock.minute } });
        if (credit === 'pc') for (const q of contracts) vestQuest(s,emit,q);
    }
}

/**
 * Patch 8.3: the encounters a Living Dungeon holds at the world's time, as drawn: its cycle's (the one a reset due by
 * now brings, as cycleEvents books it when he comes, or, not established yet, the first, as establishing it will fix
 * it: the same deterministic draws, runFor). Nothing is emitted. Null for no Living Dungeon.
 */
export function runNow(s, content, root) {
    const x = livingOf(s, root) || establishEvents(s, content, root)[0]?.d.dungeon || null;
    if (!x) return null;
    const periods = x.reset_min > 0 && s.clock.minute >= x.cycle_start + x.reset_min ? Math.floor((s.clock.minute - x.cycle_start) / x.reset_min) : 0;
    return periods ? runFor(x, x.cycle + periods) : x.run;
}

/**
 * How many of what a contract counts a Dungeon holds, over its levels or the levels named. Patch 8.3 (live 22.10.2026:
 * "Skeletons in the Burial Galleries (3)" where its cycle held 2 restless skeletons and 2 risen bones; 8.1 counted
 * the smallest count of each encounter whose possible kinds included the one asked): the encounters as drawn for the
 * cycle he meets (runNow), each with its drawn kind and number. counts(slot) says which count, by the rule the engine
 * counts the kills with (guild.js cullKind). Nothing hidden is told. Null for no Living Dungeon.
 */
export function cullPopulation(s, content, root, counts, { levels = null } = {}) {
    const run = runNow(s, content, root);
    if (!run) return null;
    const calendar = livingOf(s, root)?.cycle ?? 1;
    let n = 0;
    for (const [k, f] of Object.entries(run.floors)) {
        if (levels?.length && !levels.includes(Number(k))) continue;
        // .281 (ENT-348): with the level's instance (its own draw), for keys that name the encounter
        const own = { floor: Number(k), cycle: f.cycle ?? calendar, instance: f.instance ?? instanceId(k, f.cycle ?? calendar) };
        for (const sl of f.slots) {
            if (sl.roster) sl.roster.forEach((member,i)=>{
                if (counts({...sl,...member,count:1,role:i?'minion':sl.role,name:i?null:sl.name},own)) n++;
            });
            else if (counts(sl, own)) n += sl.count || 1;
        }
    }
    return n;
}
/** The name of the encounter a Living Dungeon's creature belongs to (its slot's spec), or null. */
export function slotNameOf(s, e) {
    const sl = e?.slot && s.dungeons?.[e.slot.dungeon]?.floors?.[e.slot.floor]?.slots?.find((y) => y.id === e.slot.id);
    return sl?.formations && sl.role!==e.slot.role ? null : sl?.name || null;
}

// ------------------------------------------------------------------------------------------------ Guild contracts
/** The level of a Dungeon a contract is to clear: its where names the level ("Old Crown Catacombs, level 1"). */
export function clearTarget(s, q) {
    for (const o of (q.objectives || []).filter((y) => ['ATTACK', 'DEFEAT', 'CLEAR'].includes(y.verb) && !(Number.isInteger(y.qty) && y.qty > 1))) {
        const text = normText(`${o.where || ''} ${o.what || ''}`);
        const lv = /\blevel (\d+)\b/.exec(text);
        if (!lv) continue;
        const p = Object.values(s.places || {}).find((x) => x.dungeon?.real && text.includes(normText(x.name)));
        if (p) return { dungeon: p.id, floor: Number(lv[1]) };
    }
    return null;
}
/**
 * The level a contract is to clear: the field booked with it, only (.281 Etappe 12, Dungeonreview V3, ENT-353). Its words
 * are read once, where it is booked (guild.js bookBoard; for a contract booked without the field, an older campaign's,
 * the fold of its quest.created in src/v4/domain.js); until .280 every reader here read them again at run time.
 */
export const clearOf = (s, q) => q?.clear || null;
/**
 * .281 Etappe 6 (E1-W3, variant W3-a; ENT-169; Fachplan E §D1, Dungeonreview R3): the quest reference of a contract to
 * clear a level, {level, qtype}, or null (no such level). The level is a point: the lower bound of the level's fixed boss
 * span; its guard's, else its minions' only on a level that has no boss span. The type is fixed: the level's own
 * published reference (Fachplan E §A2 floors[n].reference, which no level has yet), else standard. Never the boss level
 * drawn for a cycle, never Alaric's level, no slot or foe of the level. The spans are the ones dungeon.established fixed;
 * for a Dungeon not established yet the ones its establishment fixes (spansFor the level's Rank, as establishEvents).
 * The Guild books it with a new contract (guild.js bookBoard); a booked contract keeps its own.
 */
export function clearReference(s, content, clear) {
    const floor = livingOf(s, clear?.dungeon)?.floors?.[clear.floor];
    const c = s.places?.[clear?.dungeon]?.dungeon;
    const spans = floor?.spans || (c?.real && Number.isInteger(clear.floor) ? spansFor(content, levelRank(c, clear.floor)) : null);
    const span = spans?.boss || spans?.guard || spans?.minion;
    return span ? { level: span[0], qtype: floor?.reference?.qtype || 'standard' } : null;
}
/**
 * Whether he has cleared the level a contract names while it was his: .281 (ENT-350, Dungeonreview B4) the credit
 * folded on the contract by the clear that earned it (creditContracts; any instance, in event order), never the record
 * of clears (a display of the last 24). credit: that clear ({instance, turn, …}). text: what the Guild and the story are
 * told, from the contract's credit and the level instance that stands now (its own clear): not cleared yet; cleared by
 * him before he took this contract; cleared by another company (ENT-344: the contract stays his, he can clear the
 * level once it renews). Until .280 an own clear dropped from that record read "cleared by him before this contract",
 * also when he cleared it after taking the contract.
 */
export function clearDone(s, q) {
    const c = clearOf(s, q);
    if (!c) return null;
    const x = livingOf(s, c.dungeon);
    const mine = q.clear_credit || null;
    const name = x?.name || placeName(s, c.dungeon);
    const cleared = x?.run.floors[c.floor]?.cleared;
    const text = mine ? 'cleared by him' : !cleared ? 'not cleared yet' : cleared.credit === 'pc'
        ? 'cleared by him before he took this contract; once the level renews, his clear of it counts for this contract'
        : 'cleared by another company; the contract stays his: once the level renews, his clear of it counts for this contract';
    return { ok: !!mine, name, floor: c.floor, text, ...(mine ? { credit: mine } : {}) };
}

// ------------------------------------------------------------------------------------------------ resources
/**
 * Patch 8: gathering on a level of a Living Dungeon that holds a find of its own (the glimmer crystal vein): its whole
 * yield of this cycle, once; spent until the Dungeon renews. Null where the level holds none (gathering as before).
 * @returns {null|{events: object[], line: string}}
 */
const GENERAL_GATHER = new Set(['gather', 'gathers', 'gathering', 'collect', 'collects', 'harvest', 'harvests', 'pick', 'picks', 'take', 'takes',
    'resource', 'resources', 'material', 'materials', 'anything', 'something', 'whatever', 'useful', 'valuable', 'here', 'there', 'around',
    'this', 'that', 'what', 'from', 'with', 'some', 'find', 'finds', 'could', 'look', 'looks', 'room', 'chamber', 'floor', 'walls', 'level',
    'everything', 'stuff', 'things']);
// CP317-02 (.317): short words that still name a thing to gather ("pick up ore" is no crystal); every other word of
// three letters or less names nothing (he, his, the, up)
const SHORT_THINGS = new Set(['ore', 'sap', 'gem', 'oil', 'fur', 'egg', 'ash', 'tar', 'wax', 'tin', 'ink', 'hay', 'log', 'dew', 'ice', 'mud', 'gum', 'rag']);
const thingWord = (w) => w.length > 3 ? !GENERAL_GATHER.has(w) : SHORT_THINGS.has(w);
export function gatherEvents(s, root, what = '') {
    const x = livingOf(s, root);
    if (!x || !insideOf(s, root)) return null;
    const floor = floorAt(s, s.scene.at);
    const nodes = (x.resources_spec || []).filter((r) => r.floor === floor && !r.riddle);
    const words = normText(what).split(/[^a-z]+/).filter(Boolean);
    // GV-05: the vein he names, or the one vein of this floor when he names none (only general words); another thing he
    // names (moss, herbs) is the world's gathering, never this vein. CP317-02: whole words (a plural too), short ones
    // included: "ore" or "sap" names another thing, never this crystal vein
    const says = (w) => words.includes(w) || words.includes(`${w}s`) || words.includes(`${w}es`);
    const named = nodes.find((r) => normText(`${r.name} ${r.item}`).split(/[^a-z]+/).some((w) => thingWord(w) && says(w)));
    const general = !words.some(thingWord);
    const node = named || (general && nodes.length === 1 ? nodes[0] : null);
    if (!node) return null;
    return gatherNode(s, root, x, node);
}

/** Optional cache in a surveyed Dungeon. Only an explicit, current choice can
 * spend the single try and collect the node. A failed guess leaves the route open. */
export function ruinPuzzleEvents(s, action, emit) {
    const option = ruinPuzzle(s)?.options.find(o => o.command === action.command);
    if (!option) return { text: 'No coffer here.' };
    const root = trueDungeonOf(s, s.scene.at), x = livingOf(s, root);
    const node = x.resources_spec.find(n => n.riddle);
    const won = option.label === ruinAnswer(x);
    if (won) {
        for (const e of gatherNode(s, root, x, node).events) emit(e);
    } else {
        emit({ t: 'dungeon.resource', d: { id: x.id, node: node.id, left: 0 } });
    }
    emit({ t: 'time.advanced', d: { minutes: 5, why: 'rune coffer' } });
    return { text: won ? 'The catch lifts. Taken · '+node.qty+' × '+node.item :
        'The coffer locks until the Dungeon renews. The way onward remains open.' };
}

function gatherNode(s, root, x, node) {
    const floor = node.floor;
    const left = x.run.resources?.[node.id] ?? 0;
    if (left <= 0) return { events: [], line: `GATHERS — the ${node.name} is spent this cycle: nothing to take until the Dungeon renews (the engine's).` };
    const id = `obj.res.${slug(root.replace(/^loc\./, ''))}.${node.id}`;
    const held = s.objects?.[id]?.holder?.entity === 'pc';
    const events = [
        held ? { t: 'object.added', d: { id, qty: left } } : { t: 'object.created', d: { object: { id: s.objects?.[id] ? `${id}.c${x.cycle}` : id, name: node.item, kind: 'resource', stack: true, qty: left, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'gathered', at: s.scene.at }, rank: x.floors[floor]?.rank?.min || 'F', value_gold: node.value_gold || 1,
            // GV-06 (.317): the node's typed material (a crystal), so the trades that buy such material know it
            ...(node.material ? { material: node.material } : {}) } } },
        { t: 'dungeon.resource', d: { id: root, node: node.id, left: 0 } },
    ];
    return { events, item: node.item, line: `GATHERS — ${left} ${node.item} from the ${node.name} (the engine's: booked into his pack); the ${node.name} is spent until the Dungeon renews.` };
}

// ------------------------------------------------------------------------------------------------ return stone
/**
 * A Return Stone: crushed inside a Dungeon, out of a fight, it carries him to that Dungeon's gate (the events, or why not).
 * .281 (ENT-345, Dungeonreview R7): it carries only its holder, never his party. Whoever is with him stays where they
 * are, as they are: a person stays in the room he leaves (entity.at, as when he walks on without them), a member of his
 * party keeps its identity and its mode (no mode changes without a cause of its own) and is booked at that room
 * (party.member at: the gate counts it inside, occupancy), and is no longer with him (scene.moved). behind: who would
 * otherwise have gone with him (entryCompany), for the hint before the use (the option, the USES line); from: the room.
 * Until .280 only he moved and a member's place stayed wherever it was booked last (its capacity unsure).
 */
export function returnStone(s, content, o) {
    if (!o?.return_stone) return null;
    const root = trueDungeonOf(s, s.scene.at);
    if (s.encounter || (s.pending_combat || []).length) return { refuse: 'not in a fight' };
    if (!root || s.scene.at === root) return { refuse: root ? `he stands at the gate of ${s.places[root].name} already` : 'it works only inside a Dungeon' };
    const from = s.scene.at;
    const events = [];
    for (const who of s.scene.present.filter((id) => id !== 'pc' && s.entities[id]?.kind === 'creature' && s.entities[id].status !== 'dead')) {
        // N9-01: the stone takes him away; the creature stays standing in this room (witnessedOccupants on his return)
        events.push({ t: 'entity.updated', d: { id: who, set: { left: { at: from, minute: s.clock.minute, turn: s.turn, leg: false, standing: true } } } });
    }
    for (const who of s.scene.present.filter((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id].status !== 'dead')) {
        if (s.entities[who].at !== from) events.push({ t: 'entity.updated', d: { id: who, set: { at: from } } });
        const m = s.party?.members?.[who];
        if (m && m.mode !== 'left' && m.at !== from) {
            const { lastSeen: _seen, spans: _spans, revision: _rev, ...rest } = m;
            events.push({ t: 'party.member', d: { ...rest, who, previous: m.revision || 0, at: from } });
        }
    }
    events.push({ t: 'object.consumed', d: { id: o.id, by: 'pc', ...((o.qty ?? 1) > 1 ? { qty: 1 } : {}) } });
    events.push({ t: 'scene.moved', d: { at: root, location: settlementOf(s, root) || realmOf(s, root), place: placeName(s, root), reset_present: true, track_history: true } });
    return { events, to: root, from, behind: entryCompany(s, { c: true }) };
}

// ------------------------------------------------------------------------------------------------ views
const roleText = (sl) => (sl.role === 'boss' ? 'boss' : sl.role === 'guard' ? 'guardian' : 'foes');
/**
 * Patch 8.1 (§8, live 21.10.2026 10:17: "glass beetle — met, still standing" with one of the two dead): how a met
 * encounter stands, counted from its own individuals: how many of them are up, and how the others went down.
 */
function slotState(s, sl) {
    if (sl.taken) return 'dealt with by another company';
    if (!sl.entities.length) return 'not met';
    if (!slotMet(sl) && !resolved(s, sl) && !sl.entities.some(id => DONE(s,id))) return 'known, not met';
    const n = sl.entities.length;
    const up = sl.entities.filter((id) => !DONE(s, id)).length;
    const dead = sl.entities.filter((id) => s.entities[id]?.status === 'dead').length;
    const fled = sl.entities.filter((id) => s.entities[id]?.status !== 'dead' && s.entities[id]?.fled).length;
    const gave = n - up - dead - fled;
    const down = [dead ? `${dead} dead` : '', fled ? `${fled} fled` : '', gave > 0 ? `${gave} surrendered` : ''].filter(Boolean).join(', ');
    if (n === 1) return up ? 'met, alive' : `defeated (${down})`;
    return up ? `${up} of ${n} alive${down ? `; ${down}` : ''}` : `all ${n} defeated (${down})`;
}
/** A slot's encounter by its name, or its kind and how many of them (met: the individuals the engine made). */
const slotName = (sl) => sl.roster ? slotSay(sl) : (sl.name ? titled(sl.name) : `${sl.entities.length || sl.count} ${sl.species}`);
/** What he knows of a level (the HUD, the planner): met encounters, cleared or not; nothing he has not seen. */
export function floorText(s, x, n, { all = false } = {}) {
    const f = x.run.floors[n];
    if (!f) return null;
    const seen = f.slots.filter((sl) => all || sl.entities.length || f.cleared);
    const head = f.slots.find((sl) => sl.role !== 'minion');
    const bits = [f.cleared ? `CLEARED this cycle${f.cleared.credit === 'pc' ? ' (by him)' : ' (by others)'}` : `${f.slots.filter((sl) => resolved(s, sl) && (all || sl.entities.length)).length} of ${all ? f.slots.length : '?'} threats dealt with`];
    if (all) bits.push(...f.slots.map((sl) => `${slotName(sl)} (${roleText(sl)}): ${slotState(s, sl)}`));
    else if (seen.length) bits.push(...seen.map((sl) => `${slotName(sl)} — ${slotState(s, sl)}`));
    if (head && (all || slotMet(head)) && !f.cleared) bits.push(`its ${roleText(head)} ${resolved(s, head) ? 'is down' : 'still stands'}`);
    return `level ${n} (${rankText(x.floors[n].rank)}): ${bits.join('; ')}`;
}

/**
 * Patch 8.1 (§5): when the Dungeon renews, to the minute: "2d 4h", "59m"; "renewal pending" once it is due but held (a
 * fight, or the level he stands on), never a negative time.
 */
export function renewText(s, x) {
    const left = x.cycle_start + x.reset_min - s.clock.minute;
    if (left <= 0) return 'renewal pending';
    const d = Math.floor(left / DAY);
    const h = Math.floor((left % DAY) / 60);
    const m = left % 60;
    const time = d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m`;
    const held = (x.deferred || []).length ? `; level ${x.deferred.join(', ')} renewal pending (once he has left it)` : '';
    return `renews in ${time}${held}`;
}

/** The HUD rows of the Dungeon he is in or at. */
export function hudRows(s) {
    const root = trueDungeonOf(s, s.scene.at);
    const x = livingOf(s, root);
    if (!x) return [];
    const mine = floorAt(s, s.scene.at);
    const rows = [];
    const levels = Object.keys(x.run.floors).map(Number).filter((n) => n === mine || x.run.floors[n].cleared || x.run.floors[n].slots.some((sl) => sl.entities.length));
    rows.push(['Levels', levels.map((n) => floorText(s, x, n)).join(' · ') || 'nothing met yet']);
    const o = occupancy(s, x);
    rows.push(['Dungeon cycle', `cycle ${x.cycle} (${renewText(s, x)}) · inside: ${o.total}/${x.capacity}`]);
    return rows;
}

/**
 * Patch 8.1 (§4): the System card of a Living Dungeon's gate, from the engine's state only: status, how many are inside
 * of how many, his party, when it renews, the Ranks of the levels he knows (the Guild's record or his own visit, never a
 * hidden one), who may enter, the fee (due, waived, paid). "ENTER DUNGEON?" is information: entering is his GO.
 * Shown on arrival at the gate, on looking at it, and when entry or its fee is pending or refused, never every message.
 */
export function gateCard(s, content, root, { group = entryGroup(s) } = {}) {
    const x = livingOf(s, root);
    if (!x) return [];
    const p = s.places[root];
    const c = p.dungeon || {};
    const g = gateState(s, content, root, { group });
    const record = guildRecord(c, p.by);
    const been = new Set(Object.values(s.places).filter((q) => q.visited && Number.isInteger(q.level) && trueDungeonOf(s, q.id) === root).map((q) => q.level));
    const levels = Object.keys(x.floors).map(Number).filter((n) => !(c.hidden || []).includes(`level:${n}`) && (record.includes(`level:${n}`) || been.has(n)));
    const ranks = levels.map((n) => `level ${n}: Rank ${rankText(c.levels?.[n] || x.floors[n].rank)}`);
    const fee = !(x.gate.fee_gold > 0) ? 'none' : g.pass ? `${x.gate.fee_gold} gold, paid (valid until he comes out)` : g.waived ? `Waived — authorized contract ("${g.waived.title}")` : `${x.gate.fee_gold} gold (the gate's own offer; paid only when he agrees)`;
    return [
        `SYSTEM — DUNGEON GATE · ${x.name}`,
        `Status: ${g.full ? 'FULL' : g.refuse ? 'CLOSED to him' : 'OPEN'} · Inside: ${g.occupancy.total}/${x.capacity} · His party: ${group}${group > 1 ? ` (Alaric + ${group - 1})` : ''} · Cycle ${x.cycle}: ${renewText(s, x)}`,
        `Known levels: ${ranks.join(' · ') || 'none on record'}`,
        `Access: ${x.gate.requires === 'guild' ? 'registered Guild members' : 'anyone'} · Fee: ${fee}`,
        g.refuse ? `ENTRY REFUSED — ${g.refuse}` : 'ENTER DUNGEON? — he goes in when he says so (this card books nothing)',
    ];
}
/** Patch 8.1: does an act at a gate look at the gate itself (its entrance, its display), by its names? */
export function namesGate(s, root, text) {
    const x = livingOf(s, root);
    const t = normText(text || '');
    return !!x && (/\b(?:gate|entrance|entry|way in|display|sigil|runes?)\b/.test(t) || (x.gate.names || []).some((g) => t.includes(normText(g))));
}

/** The narrator's lines for the Dungeon he is in (state only: the level, its threats, a clear to show, companies). */
export function contextLines(s, content = null) {
    const root = trueDungeonOf(s, s.scene.at);
    const x = livingOf(s, root);
    if (!x) return [];
    const mine = floorAt(s, s.scene.at);
    const L = [];
    if (mine > 0) L.push('Ordinary entry is visible to exposed dungeon foes. Only a chosen, successful Stealth action conceals him. Detection alone is not an attack.');
    if (mine === 0) {
        const g = gateState(s, content, root, { group: entryGroup(s) });
        // Patch 8.1: the fee is the gate's own, fixed by the engine (one offer); nobody asks another or a second time
        const fee = !x.gate.fee_gold ? '' : g.pass ? 'his entry fee is paid; ' : g.waived ? `no fee for him: his Guild contract "${g.waived.title}" is work the gate lets in; ` : `entry fee ${x.gate.fee_gold} gold, the engine's one fixed price (only when he agrees; nobody asks it twice or sells entry); `;
        L.push(`GATE — ${titled(x.gate.text)}${x.gate.keeper ? `, kept by ${x.gate.keeper}` : ''}: ${x.gate.requires === 'guild' ? 'registered Guild members only; ' : ''}${fee}at most ${x.capacity} inside at once, ${g.occupancy.parties} inside now.`);
    }
    const here = companiesOn(s, x, mine).filter((p) => p.npc);
    if (here.length) L.push(`OTHER ADVENTURERS ${mine === 0 ? 'at the gate' : `on level ${mine}`} now (the engine's; if the story brings them in, they are these people): ${here.map((p) => `${p.name}, ${p.size} strong, led by ${p.leader} (${p.npc}; ${p.affiliation})`).join(' · ')}.`);
    const f = x.run.floors[Math.max(1, mine)];
    if (f) {
        // natural batch on .191 (Warrior T70, main: testrun_10b/npc-20261115-103140Z/GEGENREVIEW_OPUS.md): the card
        // offered any free slot of the level "even before an earlier encounter is resolved", in a fight too, which the
        // engine then refused (a fight takes no newcomer; B5 keeps every encounter in its own part of the level). A
        // creative appearance is the one the engine placed for this reply (DUNGEON AHEAD or PULSE), never in a fight
        const placed = !s.encounter && x.ahead?.turn === s.turn && x.ahead.cycle === x.cycle;
        // .281 Etappe 8 (F5a Teil B, GPT-DQ-07/ENT-352): the level's own instance (a deferred level keeps its cycle while
        // the calendar's is newer; until .280 the calendar's cycle was named for it)
        L.push(`LEVEL ${Math.max(1, mine)} (the engine's, cycle ${instanceOf(x, Math.max(1, mine)).cycle}): ${floorText(s, x, Math.max(1, mine), { all: true })}. ${placed ? `The engine's encounter of this reply (its ${x.ahead.wander ? 'PULSE' : 'DUNGEON AHEAD'} line) may take a creative appearance of the same body plan and count; its slot fixes Level, power and loot. ` : ''}Only the engine adds foes, guardian and boss: a foe is here only when the engine has put it here (${placed ? 'that encounter, or ' : ''}one he has already met); the level's other encounters wait in their own parts of it, and no sound or sign of them brings one here${s.encounter ? '; no newcomer joins the fight' : ''}. No extra key or delivery condition opens its seal; a foe it marks defeated stays so until the Dungeon renews; never bring a slain guardian or boss back.`);
        // .281 Etappe 8 (F5a Teil B; GPT-DQ-07, ENT-346, ENT-352): a met encounter that is not resolved whose individuals
        // stand in this part apart from him (he got away from them here, or a wandering minion met him here): its roster,
        // the same individuals with their HP and status, never expired ones (openEncountersAt). Until .280 only the
        // extractor's catalog named them here; the narrator read "none established here yet"
        const standing = mine > 0 ? openEncountersAt(s, root, s.scene.at) : [];
        if (standing.length) L.push(`ENCOUNTER STANDING HERE (the engine's) — ${standing.map((o) => encounterRoster(s, o.slot, o.ids)).join(' | ')}: met before and not dealt with; they stand in this part, apart from him (not in the scene now). If the story brings them in, they are exactly these individuals with this HP and status. Only remaining opponents can appear. Do not add replacements.`);
        // AP-11 (II-B Ivo I179–I258, CLARIFY I195): at the last part of a level the narrator learns that it is the level's
        // end and what of the level still stands, and in which part; until here a reply there told a way on, and the
        // engine had to ask (sections.js sectionStep: "this is the end of level n")
        const part = mine > 0 ? s.places[s.scene.at]?.section : null;
        if (Number.isInteger(part) && part >= trackLength(s, root, mine)) {
            const below = !!x.floors[mine + 1];
            const sealed = below && x.floors[mine].sealed && !f.cleared;
            const open = f.slots.map((sl, i) => [sl, i, slotSection(x, mine, i)]).filter(([sl]) => !resolved(s, sl) && !sl.taken)
                .map(([sl, i, k]) => `${slotName(sl)} (${roleText(sl)}${k ? `, part ${k}` : ''})`);
            L.push(`LEVEL ${mine} END (the engine's) — this part is the last of level ${mine}: nothing further on this level${below ? `; the way down to level ${mine + 1} is here${sealed ? `, sealed until the guardian of level ${mine} falls` : ''}` : '; it has no level below'}. ${open.length ? `Not dealt with on level ${mine}: ${open.join(', ')}.` : `Every threat of level ${mine} is dealt with.`} No way, passage or level beyond this is told.`);
        }
        if (f.cleared?.turn === s.turn && f.cleared.credit === 'pc') L.push(`LEVEL ${Math.max(1, mine)} CLEARED NOW — show it in the world: ${x.floors[Math.max(1, mine)].manifest}.`);
        const taken = f.slots.filter((sl) => sl.taken && !sl.told);
        if (taken.length) L.push(`SIGNS OF OTHERS — ${taken.map((sl) => `${sl.name ? titled(sl.name) : `the ${sl.species}s`} of this level ${sl.count > 1 ? 'were' : 'was'} already dealt with by ${(x.parties.find((p) => p.id === sl.taken.party) || {}).name || 'another company'} earlier`).join('; ')}: remains, scorch marks, tracks; nothing of it is his.`);
    }
    if ((x.deferred || []).length || s.clock.minute >= x.cycle_start + x.reset_min - 60) L.push(`The Dungeon renews itself on its own cycle; changes never happen before his eyes.`);
    return L;
}

/** The reserved group across an approached threshold, before Alaric enters. */
export function thresholdSlot(s) {
    const goal = approachingHere(s);
    if (!goal || trueDungeonOf(s, s.scene.at)) return null;
    const slot = livingOf(s, goal)?.run.floors[1]?.slots[0];
    return slot && !slotMet(slot) && !slot.taken && slot.role === 'minion' ? slot : null;
}

/** The catalog's lines (planner and extractor): the level's state; the extractor also the encounter the engine placed. */
export function catalogLines(s, { extractor = false } = {}) {
    const root = trueDungeonOf(s, s.scene.at);
    const x = livingOf(s, root);
    if (!x) {
        if (!extractor) return [];
        const slot = thresholdSlot(s);
        if (!slot) return [];
        if (slot.entities.length) return ['Previously seen across this threshold: '+encounterRoster(s,slot)+'. Reuse these identities.'];
        return [(slot.roster ? slotSay(slot)+'. One line for the entire formation. ' : '')+'If individually visible across the threshold: {"type":"creature","life":"alive","ref":"'+slot.ref+'","anchor":"'+slot.anchor+'","count":'+slot.count+',"here":true,"across":"<what shows them>","desc":[one short description per individual]}, then a position line for their distance. This reserved ref is never an independent remote group. Sounds alone are clues.'];
    }
    const mine = Math.max(1, floorAt(s, s.scene.at));
    const L = [floorText(s, x, mine)];
    if (extractor) {
        L.push('If he goes on into a new chamber the engine named no ID for, report {"type":"place","name":"<chamber>","kind":"interior","parent":"'+root+'","known":"here","alaric_here":true}. A glimpse alone is no arrival.');
    } else {
        L.push('Entering the first chamber from the threshold or walking onward on this level is go with to:{new:"on"}. Descending to a LOWER level requires the actual stairs.');
    }
    const listed = new Set();
    if (extractor && x.ahead?.turn === s.turn) {
        for (const a of [x.ahead, x.ahead.next].filter(Boolean)) {
            const sl = x.run.floors[a.floor]?.slots.find((y) => y.id === a.slot);
            // PULSE package B: a wandering minion comes to him where he is, it is not met where he arrives
            if (sl?.entities.length && encounterRoster(s, sl)) { listed.add(sl.ref); L.push('ENGINE ENCOUNTER '+sl.ref+': '+encounterRoster(s,sl)+'. Use existing IDs; no new group.'); }
            else if (sl && !slotMet(sl) && !resolved(s, sl)) L.push(`ENGINE ENCOUNTER (level ${a.floor}): when the reply shows ${sl.roster ? slotSay(sl)+' (one line for the whole formation)' : sl.name ? titled(sl.name) : `the ${sl.species}${sl.count > 1 ? 's' : ''}`} ${a.wander ? 'coming to him here' : 'where he arrives'}, report {"type":"creature","life":"alive","ref":"${sl.ref}","species":"${sl.species}","anchor":"${sl.anchor}","count":${sl.count}}`);
        }
    }
    // .281 (ENT-346, DQ-B1/V5): a met encounter that is not resolved, whose individuals stand here (apart from him: where
    // he left them) or where this turn's authorized walk goes, also without a placement of this turn: the same IDs
    if (extractor) {
        const goes = (s.last?.outcome?.auth?.gos || []).map((g) => g?.to).filter((to) => typeof to === 'string');
        for (const place of new Set([s.scene.at, ...goes])) {
            for (const o of openEncountersAt(s, root, place)) {
                if (listed.has(o.slot.ref)) continue;
                listed.add(o.slot.ref);
                L.push('ENGINE ENCOUNTER '+o.slot.ref+': '+encounterRoster(s,o.slot)+'. Use existing IDs; no new group.');
            }
        }
    }
    for (const p of companiesOn(s, x, mine).filter((y) => y.npc)) L.push(`${p.npc} leads ${p.name} (inside on this level)`);
    return L;
}
