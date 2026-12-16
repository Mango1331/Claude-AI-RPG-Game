// Runtime V4 .281 Etappe 12 – the anchor core (G-M0, the shared part of D1a; Fachplan G §2, Fachplan D §3.2, §6, §9.4;
// ENT-174 O-G1-A/W5a, ENT-118 O2-B, ENT-351 GPT-DQ-06, GPT-FG-01/02). ONE module and ONE folded stock s.anchors for D and G:
// a Guild contract's anchors and the world's anchors are the same records, the contract holds only key → anchor id. No
// second stock, no second binding function.
//
//   s.anchors  id -> {id, owner: {kind: 'world'} | {kind: 'quest', quest, key}, kind, origin, place, near?, spec?,
//                     reserved?, established: {turn, minute, by}, bound: {key -> {ref, at, turn, seq, how, evidence?}},
//                     found: {"<stage>[:<key>]" -> {stage, key?, how, at, turn, seq}}}
//
// A being binds to the individual met at its place. Names alone never merge two individuals. The one
// name of a place anchor, for D and G alike, is 'site' (Fachplan D §3.2 left it to D1a/G-M0; G §2.2's closed list of the
// shared record names it so): a site anchor IS a place of the place tree (its `place`), never bound, never materialised.
// An object anchor has a reserved identity ("obj.q.<quest>.<key>", "obj.w.…") that becomes a real object only through
// a binding (bindAnchorEvents: a legitimate world event of the step, in its search area, never behind a halt); its
// `place` is the root of that search area. A reserved identity is never a thing of the world before (O2-B): no sight, no
// find, no line ahead of the binding. A bound object stays bound, whoever holds it later, sold, used up or destroyed
// (GPT-FG-02): its identity is never made a second time.
//
// Events (owner world.anchor, engine only; src/v4/ownership.js): anchor.established (once per id; a repetition changes
// nothing), anchor.bound (once per (id, key)), anchor.found (once per (id, stage, key); a report is never a location of
// one's own, GPT-FG-01). They belong to the record of their message: a swipe, regenerate, edit or deletion takes them
// with it, the fold of what is left is the state.
import { clone, normText } from '../util.js';
import { lineage } from './domain.js';

export const SITE = 'site';
export const ANCHOR_KINDS = [SITE, 'object', 'being'];
export const ANCHOR_ORIGINS = ['content', 'plan', 'guild'];
export const FOUND_STAGES = ['located', 'content'];
/**
 * The world events a binding may come from: an object the story brings into the story as the thing, a successful search
 * in its search area, and (Nutzertest D4) a thing of the story that came into his hands in this record and is the
 * contract's thing (recovery.js heldEvents).
 */
export const BIND_HOW = ['object.new', 'search', 'held'];
export const ANCHOR_EVENTS = ['anchor.established', 'anchor.bound', 'anchor.found'];
/** Who may see what of the anchors (Fachplan D §6.4, G §9.4). */
export const AUDIENCES = ['player', 'planner', 'narrator', 'extractor', 'engine'];

const questSlug = (questId) => String(questId || '').replace(/^quest\./, '');
/** The global id of a contract's anchor: anchor.q.<quest>.<key>. */
export const questAnchorId = (questId, key) => `anchor.q.${questSlug(questId)}.${key}`;
/** The reserved identity of an object anchor: anchor.q.x.a2 → obj.q.x.a2, anchor.w.<realm>.<slug> → obj.w.<realm>.<slug>. */
export const reservedObjectId = (anchorId) => String(anchorId).replace(/^anchor\./, 'obj.');
const ID = /^anchor\.(q|w)\.[a-z0-9_]+(?:\.[a-z0-9_]+)+$/;
const foundKey = (d) => (d.key ? `${d.stage}:${d.key}` : d.stage);
export const anchorName = (s, a) => (a?.kind === SITE ? s.places?.[a.place]?.name || a.place : a?.spec?.name || a?.id);

/**
 * .281 Gegenreview 2 (Fachplan D §3.3 RECOVER "in Alarics Besitz", §8.4 N12; GPT-D-02): a thing Alaric wears is his. The
 * equip handler holds it as consumed 'equipped' (src/v4/commands.js), taking it off gives it back as it is (items.js
 * pieceReturn): neither used up nor gone, a state he reverses at will.
 */
export const wornByPc = (x) => x?.holder?.consumed === 'equipped';
/**
 * A thing gone for good (N12: used up, destroyed, burnt): consumed by anything but the Guild's taking at a turn-in (that is
 * the turn-in) and his wearing it. A sale, a hand-over or a thing lying somewhere is no such end (GPT-D-02).
 */
export const goneForGood = (x) => !!x?.holder?.consumed && x.holder.consumed !== 'guild' && !wornByPc(x);

// ------------------------------------------------------------------------------------------------ fold
/** Apply one anchor.* event in place (src/v4/domain.js applyDomainEvent). s.anchors is made with the first. */
export function applyAnchorEvent(state, e) {
    const d = e.d || {};
    const anchors = state.anchors || (state.anchors = {});
    switch (e.t) {
        case 'anchor.established': {
            const a = d.anchor;
            if (!a?.id) throw new Error('anchor.established without an anchor');
            if (anchors[a.id]) break; // once: the world's record stays as it was first written
            anchors[a.id] = { ...clone(a), established: { turn: state.turn, minute: state.clock?.minute ?? null, by: d.by ?? null }, bound: {}, found: {} };
            break;
        }
        case 'anchor.bound': {
            const a = anchors[d.id];
            if (!a) throw new Error(`unknown anchor ${d.id}`);
            const key = d.key || 'self';
            if (a.bound[key]) break; // once per (id, key): the same binding again changes nothing
            a.bound[key] = { ref: d.ref, at: d.at ?? null, turn: d.turn ?? state.turn, seq: d.seq ?? null, how: d.how ?? null, ...(d.evidence ? { evidence: String(d.evidence).slice(0, 200) } : {}) };
            break;
        }
        case 'anchor.found': {
            const a = anchors[d.id];
            if (!a) throw new Error(`unknown anchor ${d.id}`);
            const k = foundKey(d);
            if (a.found[k]) break; // once per stage (and content key)
            a.found[k] = { stage: d.stage, ...(d.key ? { key: d.key } : {}), how: d.how ?? null, at: d.at ?? null, turn: d.turn ?? state.turn, seq: d.seq ?? null };
            break;
        }
        default:
            throw new Error(`unknown anchor event ${e.t}`);
    }
}

// ------------------------------------------------------------------------------------------------ queries
export const anchorsOf = (s) => Object.values(s?.anchors || {});
/** The real ids anchors are bound to: ref -> anchor id (one each, src/validate.js STATE_REGIONS.anchors). */
export function boundRefs(s) {
    const out = new Map();
    for (const a of anchorsOf(s)) for (const b of Object.values(a.bound || {})) if (b?.ref && !out.has(b.ref)) out.set(b.ref, a.id);
    return out;
}
/** The anchor a real object is bound to, or null. */
export const anchorOfObject = (s, id) => boundRefs(s).get(id) || null;

/**
 * An anchor already in the stock for this kind of thing at this place: a site of the same place, an object of the same
 * name in the same search area. Existing identities come first (Fachplan D §3.2 N2, TG03): a new contract references
 * that anchor, never a second one of the same thing.
 */
export function findAnchor(s, { kind, place, name = null }) {
    return anchorsOf(s).find((a) => a.kind === kind && a.place === place
        && (kind === SITE || (!!name && normText(a.spec?.name) === normText(name)))) || null;
}
/**
 * .282 K3 (GPT-281-E12-03): whether an anchor of the same kind, place and name is the same thing as this one. An explicit
 * identity goes before the name: a thing of the world (owner world) and a contract's thing are not merged, nor two things
 * whose own descriptions differ. Notices of the same matter from contracts (N2, GR2 Nr. 5) stay one identity.
 */
export function sameAnchorThing(a, spec) {
    if (!a || !spec) return false;
    if ((a.owner?.kind === 'world') !== (spec.owner?.kind === 'world')) return false;
    const x = normText(a.spec?.desc || ''), y = normText(spec.spec?.desc ?? spec.desc ?? '');
    return !x || !y || x === y;
}
/** The anchor of a notice's thing at a place: the same thing (above), a different thing of the name (conflict), or none. */
export function anchorAt(s, { kind, place, name, spec }) {
    const same = findAnchor(s, { kind, place, name });
    if (!same || kind === SITE) return { same };
    return sameAnchorThing(same, spec) ? { same } : { conflict: same };
}

/**
 * Whether a quest's own anchor may be bound now: its contract is his active one, or (.281 Etappe 12 Teil B; Fachplan D
 * §8.4: a new posting of the same matter refers to the existing anchor) a contract of his that refers to it is. A world
 * anchor needs no contract.
 */
export function bindableNow(s, a) {
    if (a?.owner?.kind !== 'quest') return a?.owner?.kind === 'world';
    return Object.values(s.quests || {}).some((q) => q.status === 'active' && (q.taker || 'pc') === 'pc'
        && (q.id === a.owner.quest || Object.values(q.anchors || {}).includes(a.id)));
}

/**
 * Whether a place lies in an anchor's search area: the anchor's place and the places under it (Fachplan D §3.2, G §2.5
 * anchorScope). For a contract's step, also within what its terms allow (anchor_terms[key].scope: the keys of the
 * contract's anchors whose places bound the search; Fachplan D §3.1); a reference alone gives no right (no credit, no
 * knowledge). The organic widening by belegte hints (O3-B) comes with D1b.
 */
export function inScope(s, id, at, { contract = null } = {}) {
    const a = s.anchors?.[id];
    if (!a || !at) return false;
    const up = lineage(s, at);
    if (!up.includes(a.place)) return false;
    if (!contract) return true;
    const key = Object.entries(contract.anchors || {}).find(([, v]) => v === id)?.[0];
    if (!key) return false;
    const scope = contract.anchor_terms?.[key]?.scope;
    if (!Array.isArray(scope) || !scope.length) return true;
    return scope.some((k) => { const p = s.anchors?.[contract.anchors?.[k]]?.place; return !!p && up.includes(p); });
}

/** The places of an anchor's search area: its place and every place under it. */
export function anchorScope(s, id) {
    const a = s.anchors?.[id];
    if (!a) return [];
    return Object.keys(s.places || {}).filter((p) => lineage(s, p).includes(a.place));
}

/**
 * The anchors of this place for one audience (Fachplan D §6.4, G §9.4; ENT-351: the world's stock is no one's knowledge):
 * - player, planner: a site only where its place is known to him (reported or visited, .277); an object only once it is
 *   bound (then a thing of the world like any other); a reserved identity never;
 * - narrator: as the player, and an unbound object only in its search area, only while it may be bound now (a contract's
 *   own only while that contract is his active one): "may be found here (not yet)";
 * - extractor: as the narrator, with the reserved id;
 * - engine: every anchor whose search area holds the place.
 * Returns [{id, kind, name, place, bound: ref|null, reserved?}].
 */
export function anchorsHere(s, at, { audience = 'player' } = {}) {
    if (!AUDIENCES.includes(audience)) throw new Error(`unknown audience ${audience}`);
    const up = new Set(lineage(s, at));
    const out = [];
    for (const a of anchorsOf(s)) {
        if (!up.has(a.place)) continue;
        const ref = a.bound?.self?.ref || null;
        const row = { id: a.id, kind: a.kind, name: anchorName(s, a), place: a.place, bound: ref };
        if (audience === 'engine') { out.push({ ...row, ...(a.reserved ? { reserved: a.reserved } : {}) }); continue; }
        if (a.kind === SITE) {
            const known = s.places?.[a.place]?.known;
            if (known === 'unknown' || known === 'false') continue;
            out.push(row);
            continue;
        }
        if (ref) { out.push(row); continue; }
        if ((audience === 'narrator' || audience === 'extractor') && bindableNow(s, a))
            out.push(audience === 'extractor' ? { ...row, reserved: a.reserved } : row);
    }
    return out;
}

// ------------------------------------------------------------------------------------------------ establishment
/** Why this record cannot enter the stock, or null (the checks of Fachplan G §2.5 validation, D §3.6). */
export function anchorWhy(s, a) {
    if (!a || typeof a !== 'object' || typeof a.id !== 'string' || !ID.test(a.id)) return 'an anchor needs an id anchor.q.<quest>.<key> or anchor.w.<realm>.<name>';
    if (!ANCHOR_KINDS.includes(a.kind)) return `anchor kind ${a.kind} is not built (${ANCHOR_KINDS.join(', ')})`;
    if (!ANCHOR_ORIGINS.includes(a.origin)) return `anchor origin ${a.origin} unknown`;
    const o = a.owner;
    if (o?.kind === 'quest') {
        if (!o.quest || !o.key || a.id !== questAnchorId(o.quest, o.key)) return `a contract's anchor is ${questAnchorId(o?.quest, o?.key)}`;
        if (a.origin !== 'guild') return "a contract's anchor comes from the Guild";
    } else if (o?.kind === 'world') {
        if (!a.id.startsWith('anchor.w.')) return "a world anchor's id is anchor.w.…";
        if (a.origin === 'guild') return 'a world anchor is no contract';
    } else return 'an anchor is owned by the world or by its contract';
    const p = s.places?.[a.place];
    if (!p || p.kind === 'realm') return `anchor place ${a.place} is no place of the world`;
    if (a.kind === 'being' && !a.spec?.name?.trim()) return 'a being anchor needs a name';
    if (a.kind === 'object') {
        if (typeof a.spec?.name !== 'string' || !a.spec.name.trim()) return 'an object anchor has a name';
        if (a.reserved !== undefined && a.reserved !== reservedObjectId(a.id)) return `the reserved identity of ${a.id} is ${reservedObjectId(a.id)}`;
        if (a.reserved && s.objects?.[a.reserved]) return `${a.reserved} is already a thing of the world`;
    } else if (a.reserved !== undefined) return 'a site is its place: nothing reserved';
    return null;
}

/**
 * Establish an anchor once (anchor.established; Fachplan G §2.6: on first contact, a contract's at its publication).
 * Idempotent: an anchor already there, or one of the same thing (findAnchor), is that anchor: no event, its id returned
 * (reused: a contract then references it). existing: the id of a real object this new object anchor IS (a known thing
 * the Guild names): established and bound to it at once, never a second identity (D §3.2 N2). Builds no knowledge.
 * @returns {{events: object[], id: string|null, reused?: boolean, error?: string}}
 */
export function establishAnchorEvents(s, anchor, { by = 'engine', existing = null } = {}) {
    if (s.anchors?.[anchor?.id]) return { events: [], id: anchor.id, reused: true };
    const at = anchor?.kind && anchor.kind !== 'being' ? anchorAt(s, { kind: anchor.kind, place: anchor.place, name: anchor.spec?.name, spec: anchor }) : {};
    if (at.conflict) return { events: [], id: null, error: `${anchor.spec?.name} at this place is already another thing (${at.conflict.id}): one identity is never merged with another` };
    const same = at.same;
    if (same) return { events: [], id: same.id, reused: true };
    const record = { ...clone(anchor) };
    delete record.established; delete record.bound; delete record.found;
    if (record.kind === 'object' && !existing && record.reserved === undefined) record.reserved = reservedObjectId(record.id);
    const why = anchorWhy(s, record);
    if (why) return { events: [], id: null, error: why };
    if (existing) {
        if (record.kind !== 'object' || !s.objects?.[existing] || s.objects[existing].holder?.consumed) return { events: [], id: null, error: `${existing} is no thing of the world to anchor` };
        if (anchorOfObject(s, existing)) return { events: [], id: anchorOfObject(s, existing), reused: true };
    }
    const events = [{ t: 'anchor.established', d: { anchor: record, by } }];
    if (existing) events.push({ t: 'anchor.bound', d: { id: record.id, key: 'self', ref: existing, at: null, turn: s.turn, seq: null, how: 'existing' } });
    return { events, id: record.id };
}

// ------------------------------------------------------------------------------------------------ binding
/**
 * The shared binding check (Fachplan D §6.3; G §2.5 bindAnchor) for an object anchor, with its events: object.created
 * with the reserved id where it is found (for_quests: its contract; source how 'anchor'), then anchor.bound. All of:
 * 1. a contract's own anchor only while that contract is his active one (a known thing a contract names is bound at its
 *    publication: establishAnchorEvents existing); a world anchor needs no contract;
 * 2. not bound yet, and the real thing bound to no other anchor (one identity each, never made twice): its reserved
 *    identity made now, or a thing of the world the story showed before and now identifies as it (`ref`; the reserved
 *    identity then stays unused);
 * 3. Alaric's place at the event lies in its search area (and in what the contract allows: `contract`), and the thing is
 *    where he finds it (.281 Gegenreview 2; §6.3 "Halter dort, wo es gefunden wurde"): in his hands, with a person there
 *    with him, or lying in its search area where he is (his place, a place it lies in, or one within it); a report of
 *    it at another place or with someone elsewhere is no find (GPT-FG-01, ENT-118 O2-B);
 * 4. a legitimate world event of the step (how: object.new with the anchor, or a successful search);
 * 5. no halt (a PULSE or trap stop) before it in the same turn.
 * A binding again of what is bound is no error and books nothing (idempotent).
 * @returns {{events: object[], ref?: string, error?: string, already?: boolean}}
 */
export function bindAnchorEvents(s, id, { how, ref = null, at = s?.scene?.at, turn = s?.turn, seq = null, evidence = null, halted = false, holder = null, contract = null } = {}) {
    const a = s.anchors?.[id];
    if (!a) return { events: [], error: `no anchor ${id}` };
    if (a.kind !== 'object') return { events: [], error: `${anchorName(s, a)} is a place of the world: nothing to bind` };
    if (a.bound?.self) return { events: [], ref: a.bound.self.ref, already: true };
    if (!BIND_HOW.includes(how)) return { events: [], error: 'a binding needs a world event of the step (the thing brought into the story, or a successful search)' };
    if (halted) return { events: [], error: 'a halt came before it in this turn' };
    const known = ref && s.objects?.[ref] && !s.objects[ref].holder?.consumed ? ref : null;
    if (ref && !known) return { events: [], error: `${ref} is no thing of the world` };
    if (!bindableNow(s, a)) return { events: [], error: `${anchorName(s, a)} belongs to a contract that is not his active one` };
    // Nutzertest D4 (recovery contracts, variant C; ENT-431): a contract's thing is central, not the place. The search area
    // its notice names is a hint of the story: found by the story elsewhere (the amulet lost at the river turns up on a
    // bandit or in a hut), it is that thing. Only the engine's own search places it in its area (how 'search'); a world
    // anchor keeps its area. What stays: his active contract, a world event of the step, no halt, one identity, the thing
    // where he is (below). Until D4 every binding needed his place and the thing's in the search area
    const anywhere = a.owner?.kind === 'quest' && how !== 'search';
    if (!anywhere && !inScope(s, id, at, { contract })) return { events: [], error: `${anchorName(s, a)} is not to be found at ${s.places?.[at]?.name || at}` };
    // .281 Gegenreview 2 (3.): where the thing is (a thing of the world: where it is now; a new one: the holder the event names)
    const where = known ? s.objects[known].holder : holder || { loc: at };
    if (where?.loc) {
        const here = lineage(s, at);
        if ((!anywhere && !inScope(s, id, where.loc, { contract })) || !(here.includes(where.loc) || lineage(s, where.loc).includes(at)))
            return { events: [], error: `${anchorName(s, a)} is found where he ${anywhere ? 'is' : 'searches for it'}, not at ${s.places?.[where.loc]?.name || where.loc}` };
    } else if (where?.entity !== 'pc' && !(where?.entity && (s.scene?.present || []).includes(where.entity)))
        return { events: [], error: `${anchorName(s, a)} is found only with him or with someone here with him` };
    const other = known && anchorOfObject(s, known);
    if (other && other !== id) return { events: [], error: `${known} is already ${anchorName(s, s.anchors[other])}` };
    const target = known || a.reserved;
    if (!known && (!target || s.objects?.[target])) return { events: [], error: `the identity of ${anchorName(s, a)} is taken` };
    const events = [];
    if (!known) {
        const quest = a.owner?.kind === 'quest' ? a.owner.quest : null;
        events.push({ t: 'object.created', d: { object: {
            id: target, name: String(a.spec.name).slice(0, 80), kind: a.spec.kind || 'item', stack: false, qty: 1, unit: null,
            ...(a.spec.desc ? { appearance: String(a.spec.desc).slice(0, 200) } : {}),
            holder: holder || { loc: at }, marks: [], for_quests: quest ? [quest] : [],
            source: { turn, how: 'anchor', anchor: id, at },
        } } });
    }
    events.push({ t: 'anchor.bound', d: { id, key: 'self', ref: target, at, turn, seq, how, ...(evidence ? { evidence: String(evidence).slice(0, 200) } : {}) } });
    return { events, ref: target };
}

// ------------------------------------------------------------------------------------------------ finding
/**
 * The interface of a find (Fachplan G §2.5 anchor.found; GPT-FG-01): 'located' (he found where it lies by his own
 * search or tracking, never by a report: a report is place.reported), 'content' (a content of it discovered, its key).
 * Once per stage and key; a find of the content only in its search area. Materialisation and binding stay their own
 * steps (bindAnchorEvents; the contents of G-M1 later).
 * @returns {{events: object[], error?: string, already?: boolean}}
 */
export function foundEvents(s, id, { stage, key = null, how, at = s?.scene?.at, turn = s?.turn, seq = null } = {}) {
    const a = s.anchors?.[id];
    if (!a) return { events: [], error: `no anchor ${id}` };
    if (!FOUND_STAGES.includes(stage)) return { events: [], error: `a find is ${FOUND_STAGES.join(' or ')}` };
    if (!how || how === 'report') return { events: [], error: 'a report is no find of his own' };
    if (stage === 'content' && !key) return { events: [], error: 'a content find names its content' };
    if (a.found?.[foundKey({ stage, key })]) return { events: [], already: true };
    if (stage === 'content' && !inScope(s, id, at)) return { events: [], error: `${anchorName(s, a)} is not here` };
    return { events: [{ t: 'anchor.found', d: { id, stage, ...(key ? { key } : {}), how, at, turn, seq } }] };
}

// ------------------------------------------------------------------------------------------------ validation
/**
 * What a whole fold must never hold of the stock (src/validate.js STATE_REGIONS.anchors; Fachplan G §2.5, D §3.6): each
 * record is a valid one of its owner; a contract's anchor belongs to a contract there is; a real thing is bound to one
 * anchor only and exists (its reserved identity, or a thing of the world identified as it); a reserved identity is a
 * thing of the world only as its anchor's binding (never materialised beside it); a find is one of the stages.
 */
export function anchorProblems(state) {
    const p = [];
    const refs = new Map();
    for (const [id, a] of Object.entries(state.anchors || {})) {
        if (a.id !== id) { p.push(`anchor key ${id} != id ${a.id}`); continue; }
        const { established, bound, found, ...record } = a;
        // the record as it was established: its place may have been renamed or split since (an id stays its id)
        const why = anchorWhy({ ...state, objects: {}, anchors: {} }, record);
        if (why) p.push(`anchor ${id}: ${why}`);
        if (a.owner?.kind === 'quest' && !state.quests?.[a.owner.quest]) p.push(`anchor ${id} belongs to no contract (${a.owner.quest})`);
        for (const [key, b] of Object.entries(bound || {})) {
            if (a.kind === SITE) p.push(`anchor ${id} is a place and bound`);
            if (key !== 'self') p.push(`anchor ${id} bound under ${key}`);
            if (!b?.ref || !(a.kind === 'being' ? state.entities : state.objects)?.[b.ref]) { p.push(`anchor ${id} bound to ${b?.ref}, which does not exist`); continue; }
            if (refs.has(b.ref)) p.push(`${b.ref} is bound to two anchors: ${refs.get(b.ref)} and ${id}`);
            refs.set(b.ref, id);
        }
        if (a.reserved && state.objects?.[a.reserved] && bound?.self?.ref !== a.reserved) p.push(`${a.reserved} is a thing of the world without the binding of ${id}`);
        for (const f of Object.values(found || {})) if (!FOUND_STAGES.includes(f?.stage) || f.how === 'report') p.push(`anchor ${id} found as ${f?.stage} by ${f?.how}`);
    }
    return p;
}
