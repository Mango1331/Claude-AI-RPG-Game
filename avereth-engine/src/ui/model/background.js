// E5 (UI masterplan §6.7, D6, F7) with Fachplan IMM §5 (Build .283; O1-B, O2-B, GPT-IMM-01/02 = ENT-385/386/389/390):
// the scene background of the confirmed active state. Pure: nothing is written, nothing hidden is read, no model is
// asked. Each step of the chain gives a motif family (or the player's own file); the variant of the time of day is
// chosen inside the family (§5.6); the first step with a file the player has wins.
//   1 the player's own picture of exactly this place (unchanged: settings, per campaign for generated places)
//   2 a Dungeon: the fixed gate/inside family of a lore Dungeon; inside another true Dungeon a family stable per root
//   3 the player's own picture of a place this one lies in (never inside a room complex)
//   4 the function of the place: Guild hall, guest room, bookshop, trade, temple, library, cottage; a graveyard or moor
//   5 a fixed town (Ashbridge, Alderwatch, Glassmere) on its streets · 6 a known capital without an image: stable family
//   7 by the frame: inside, street (market), the narrated settlement (village ∪ town), city, road, wild (forest, hills,
//     else road ∪ forest) · 8 the player's old avereth_default · 9 nothing: SillyTavern's own background stays
// Generic pools rotate per confirmed arrival (atmosphere.js createSceneHistory): the k-th arrival of a pool shows the k-th
// family of a seeded order of its available motifs, so the same motif never follows itself in a pool that has another,
// whatever came between; fixed towns, known capitals, Dungeons and the player's own pictures never rotate.
import { lineage } from '../../v4/domain.js';
import { dungeonOf } from '../../v4/dungeon.js';
import { dayPart } from '../../v4/settlement.js';
import { mixedIndex } from '../../rng.js';
import { MEDIA_CATALOG as C } from './media_catalog.js';
import { placeClass } from './atmosphere.js';

export const BACKGROUND_EXT = ['jpg', 'png', 'webp'];
const stemOf = (file) => String(file).replace(/\.(jpg|jpeg|png|webp)$/i, '');
const NO_MANUAL = Object.freeze({}); // one object: the memos below compare the player's list by identity

/** Is this place id the same in every campaign (lore, a Dungeon's section), or one the story made for this campaign? */
export function fixedPlace(s, content, id) {
    const p = s.places?.[id];
    if (!p) return false;
    // lore (by content), the engine's own (a Guild hall of a town) and a Dungeon's sections keep their id in every campaign
    return p.by === 'content' || p.by === 'engine' || p.by === 'dungeon' || Number.isInteger(p.section) || /\.l\d+_s\d+$/.test(id);
}
/** The key a picture of this place is stored under (the player's own list): fixed ids plain, generated ones per campaign. */
export const placeKey = (s, content, id, campaign) => (fixedPlace(s, content, id) || !campaign ? id : `${campaign}:${id}`);
/** The player's own picture of this place, if any (a generated place's picture only within its own campaign). */
export function manualFor(s, content, id, { manual = {}, campaign = null } = {}) {
    return manual[placeKey(s, content, id, campaign)] || null;
}

// ------------------------------------------------------------------------------------------------ files and families
const INDEX = new WeakMap();
/** The player's image files by lower-case stem (jpg, png, webp in this order of preference; any case). */
export function fileIndex(files) {
    if (files instanceof Map) return files; // already an index
    if (files && typeof files === 'object' && INDEX.has(files)) return INDEX.get(files);
    const idx = new Map(), list = [...(files || [])].map(String);
    for (const ext of BACKGROUND_EXT) for (const f of list) {
        const m = f.match(/^(.*)\.([a-z0-9]+)$/i);
        if (m && m[2].toLowerCase() === ext && !idx.has(m[1].toLowerCase())) idx.set(m[1].toLowerCase(), f);
    }
    if (files && typeof files === 'object') INDEX.set(files, idx);
    return idx;
}
const ALIASES = (() => { const m = {}; for (const [a, [f, v]] of Object.entries(C.aliases)) (m[`${f}|${v}`] ||= []).push(a); return m; })();
const VARIANTS = ['day', 'evening', 'night'];
// §5.6: the variant inside the same family; under ground only the day image
const ORDER = { day: ['day', 'evening', 'night'], evening: ['evening', 'day', 'night'], night: ['night', 'day'], under: ['day'] };
const stemsOf = (fam, v) => [C.families[fam]?.[v], ...(ALIASES[`${fam}|${v}`] || [])].filter(Boolean);
function variantFile(fam, part, idx) {
    for (const v of ORDER[part] || ORDER.day) for (const st of stemsOf(fam, v)) if (idx.has(st)) return { file: idx.get(st), stem: st, variant: v };
    return null;
}
const familyAvailable = (fam, idx, under = false) => (under ? ['day'] : VARIANTS).some((v) => stemsOf(fam, v).some((st) => idx.has(st)));
const poolFamilies = (pool) => (C.mixed_pools[pool] ? C.mixed_pools[pool].flatMap((p) => C.pools[p] || []) : C.pools[pool] || []);
/** The available families of a pool, one per motif (an alias or a byte-equal twin gives no second chance), catalog order. */
export function poolAvailable(pool, idx, under = false) {
    const seen = new Set(), out = [];
    for (const f of poolFamilies(pool)) {
        if (!familyAvailable(f, idx, under) || seen.has(C.families[f].motif)) continue;
        seen.add(C.families[f].motif);
        out.push(f);
    }
    return out;
}
/** A seeded order of a pool's motifs (GPT-IMM-01): the k-th arrival of the pool shows order[k mod n]. */
export function poolOrder(list, key) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = mixedIndex(`${key}|${i}`, i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
}

// ------------------------------------------------------------------------------------------------ the chain
/**
 * The steps of the chain for a place (its class, atmosphere.js placeClass), most specific first. A step is the player's
 * own file {stem}, a fixed family {family}, or a pool {pool, pick: 'rotate' | 'stable', key}; under: no time of day.
 */
export function backgroundSteps(s, content, { manual = {}, campaign = null, cls = null } = {}) {
    const c = cls || (s?.scene?.at ? placeClass(s, content, s.scene.at) : null);
    if (!c || !s?.places?.[c.place]) return [{ why: 'default', stem: 'avereth_default' }];
    const at = c.place, out = [];
    const own = manualFor(s, content, at, { manual, campaign });
    if (own) out.push({ why: 'manual', stem: stemOf(own) });
    if (c.dungeon && (c.frame === 'gate' || c.frame === 'dungeon')) {
        const fd = C.fixed_dungeons[c.dungeon.root];
        if (fd) out.push({ why: 'dungeon', family: c.frame === 'gate' ? fd.gate : fd.inside, under: c.frame === 'dungeon' });
        if (c.frame === 'dungeon') out.push({ why: 'dungeon', pool: 'dungeon_inside', pick: 'stable', key: `${campaign}|${c.dungeon.root}`, under: true });
    }
    if (!dungeonOf(s, at)) for (const id of lineage(s, at).slice(1)) { const m = manualFor(s, content, id, { manual, campaign }); if (m) out.push({ why: 'manual parent', stem: stemOf(m) }); }
    if (c.frame !== 'dungeon') {
        if (c.fn || c.own) out.push({ why: 'function', pool: c.fn || c.own, pick: 'rotate' });
        if (c.frame === 'street' && c.fixed) out.push({ why: 'fixed town', family: C.fixed_places[c.fixed] });
        if (c.frame === 'street' && c.stable) out.push({ why: 'known town', pool: C.stable_places[c.stable], pick: 'stable', key: c.stable });
        if (c.frame === 'inside') out.push({ why: 'kind', pool: 'interior', pick: 'rotate' });
        else if (c.frame === 'street') {
            if (at !== c.town) {
                if (c.motif === 'market') out.push({ why: 'kind', pool: 'market', pick: 'rotate' });
                out.push({ why: 'kind', pool: 'street', pick: 'rotate' });
            } else if (c.story) out.push({ why: 'settlement', pool: 'story_settlement', pick: 'rotate' });
            else out.push({ why: 'settlement', pool: 'city', pick: 'stable', key: c.town });
        } else if (c.frame === 'road') out.push({ why: 'travel', pool: 'road', pick: 'rotate' });
        else {
            // the wilds, and the gate of a Dungeon without an image of its own: the land outside
            const p = C.motif_categories[c.motif];
            if (p && p !== 'market') out.push({ why: 'travel', pool: p, pick: 'rotate' });
            out.push({ why: 'travel', pool: 'outdoors', pick: 'rotate' });
        }
    }
    out.push({ why: 'default', stem: 'avereth_default' });
    return out;
}

/** Does a step have a file at all (whatever the time of day)? */
function stepAvailable(st, idx) {
    if (st.stem) { const b = st.stem.toLowerCase(); return idx.has(b) || idx.has(`${b}_evening`) || idx.has(`${b}_night`); }
    if (st.family) return familyAvailable(st.family, idx, st.under);
    return poolAvailable(st.pool, idx, st.under).length > 0;
}
/** The step that shows a picture for these files, or null. */
export function winningStep(steps, files) {
    const idx = fileIndex(files);
    return steps.find((st) => stepAvailable(st, idx)) || null;
}

/**
 * The file of the first step with a file the player has. part: day | evening | night; rotation(pool): how many earlier
 * arrivals showed this pool; campaign: the seed of the rotation order.
 */
export function pickBackground(steps, files, { part = 'day', rotation = null, campaign = null } = {}) {
    const idx = fileIndex(files);
    for (const st of steps) {
        if (st.stem) {
            const b = st.stem.toLowerCase();
            for (const x of part === 'night' ? [`${b}_night`, b] : part === 'evening' ? [`${b}_evening`, b] : [b]) if (idx.has(x)) return { file: idx.get(x), stem: x, why: st.why };
            continue;
        }
        const p = st.under ? 'under' : part;
        if (st.family) { const v = variantFile(st.family, p, idx); if (v) return { ...v, family: st.family, why: st.why }; continue; }
        const avail = poolAvailable(st.pool, idx, st.under);
        if (!avail.length) continue;
        let i = 0, order = avail;
        if (st.pick === 'stable') i = mixedIndex(String(st.key), avail.length);
        else { order = poolOrder(avail, `${campaign}|${st.pool}`); i = (rotation ? rotation(st.pool) : 0) % order.length; }
        for (const f of [...order.slice(i), ...order.slice(0, i)]) {
            const v = variantFile(f, p, idx);
            if (v) return { ...v, family: f, pool: st.pool, motif: C.families[f].motif, why: st.why };
        }
    }
    return null;
}

const COUNTS = new WeakMap(), WON = new WeakMap();
/**
 * GPT-IMM-01: per generic pool, how many confirmed arrivals before the current one showed it (the pool that won its chain
 * with these files and this list of own pictures; an own picture, a fixed town, a capital or a Dungeon counts for none).
 * Each arrival's pool is kept with the arrival (the same object while its message is unchanged).
 */
export function rotationCounts(s, content, history, files, { manual = NO_MANUAL, campaign = null } = {}) {
    if (!history?.arrivals?.length) return new Map();
    const idx = fileIndex(files);
    const memo = COUNTS.get(history);
    if (memo && memo.idx === idx && memo.manual === manual && memo.campaign === campaign) return memo.counts;
    const counts = new Map();
    for (const a of history.arrivals.slice(0, -1)) {
        let w = WON.get(a);
        if (!w || w.idx !== idx || w.manual !== manual || w.campaign !== campaign) {
            const step = s.places?.[a.cls.place] ? winningStep(backgroundSteps(s, content, { manual, campaign, cls: a.cls }), idx) : null;
            w = { idx, manual, campaign, pool: step?.pool && step.pick === 'rotate' ? step.pool : null };
            WON.set(a, w);
        }
        if (w.pool) counts.set(w.pool, (counts.get(w.pool) || 0) + 1);
    }
    COUNTS.set(history, { idx, manual, campaign, counts });
    return counts;
}

/** The background of the active state: the file, its family and pool and why (null: none of his files fits). */
export function chooseBackground(s, content, files, { manual = NO_MANUAL, campaign = null, history = null } = {}) {
    const at = s?.scene?.at;
    const cls = at && s.places?.[at] ? placeClass(s, content, at) : null;
    const steps = backgroundSteps(s, content, { manual, campaign, cls });
    const counts = rotationCounts(s, content, history, files, { manual, campaign });
    const pick = pickBackground(steps, files, { part: s ? dayPart(s) : 'day', rotation: (pool) => counts.get(pool) || 0, campaign });
    return pick && { ...pick, place: at || null, scene: history?.at?.key || null };
}
