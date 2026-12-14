// Runtime V4 .281 Etappe 12 Teil B – the terms of a Guild contract v2 (D1a; Fachplan D §3.1, §3.4, §5, §9.1, §3.6;
// ENT-117 O1-B, ENT-118 O2-B, ENT-120 O4-C, ENT-121 O5-C, ENT-123 O7-A, ENT-124 O8-A, ENT-125 O9-C; Fachplan E §D2).
//
// A contract v2 is the EXISTING contract object (kind 'guild_contract', s.quests) with `terms_v: 2`: no second stock. Its
// terms are fixed at publication (N2) and never change after: `family`, `anchors` (key -> the global id of an anchor in
// the one stock s.anchors, src/v4/anchors.js), `anchor_terms` (key -> {disclose, scope}: what the notice discloses and
// which of its sites bound a thing's search area), `objectives` ([{id, block, anchor, what, where, status}] of the closed
// list BLOCKS), `tiers` ({full: [[ids]], partial: null | {name, needs, share}}) and `settle` (the engine's amounts, fixed
// here: never written by the generator, never computed again). What happens later is the contract's lifecycle (status,
// history), its latched objectives (q.latched, src/v4/objectives.js) and the anchors' own bindings (s.anchors).
//
// D1a builds the families Aufsuchen (reach: one REACH of a named place) and Bergung (recover: one RECOVER of a client's
// thing in the search area of a named place, with an optional REACH of that place). No person anchors, no search for
// people, no delivery or escort, no deeds, no follow-up work, no item reward (Fachplan D §14 D1a "nicht enthalten").
import { normText, slug } from '../util.js';
import { lineage, realmOf, hallOfSettlement, umlandOf } from './domain.js';
import { isArea, populationsOf } from './population.js';
import { questXp } from '../progression.js';
import { SITE, findAnchor, anchorAt, questAnchorId, establishAnchorEvents, goneForGood } from './anchors.js';
import { placeLabel } from './place_book.js';
import { trueDungeonOf } from './dungeon.js';
import { O, S, I, E, A, N, validate } from './schema.js';
import { KNOWN } from './known.js';

export const TERMS_V = 2;
/** The board profile with the variable slot (Fachplan D §5.1): its hunts and clearance as count_hunt_clear, plus one. */
export const VARIABLE_BOARD_PROFILE = 'count_hunt_clear_v';
/** The closed list of objective blocks of this build: D1a's own two and the adapters of the existing hunt and clearance. */
export const BLOCKS = ['REACH', 'RECOVER', 'DEFEAT', 'CLEAR'];
/** The families of D1a and the blocks each may hold (N13: by the actual goal): reach only REACH; recover one RECOVER, optionally the REACH of its place. */
export const FAMILIES = { reach: { blocks: ['REACH'], needs: 'REACH' }, recover: { blocks: ['RECOVER', 'REACH'], needs: 'RECOVER' } };
/** T1 (E-B2, Fachplan D §3.4): the share of the partial tier, in percent, fixed. */
export const PARTIAL_SHARE = 50;
const VARIABLE_QTYPES = ['minor', 'standard', 'dangerous'];
/** The kind of anchor each block reads. */
// .282 K13: read when used, never at the module's first evaluation (anchors.js → domain.js → … → this module → anchors.js:
// a first import of anchors.js met SITE before its initialization); 'site' is anchors.js SITE
const BLOCK_ANCHOR = { REACH: 'site', RECOVER: 'object' };

export const isV2 = (q) => q?.terms_v === TERMS_V;
/** The global anchor id an objective of a contract refers to. */
export const objectiveAnchor = (q, o) => (o?.anchor ? q?.anchors?.[o.anchor] || null : null);

// ------------------------------------------------------------------------------------------------ the generator's slot
/**
 * The variable listing of board-5.6 (Fachplan D §5.2): no ids, no XP, no partial amount, no location of a thing. (Built on
 * call: schema.js and src/validate.js, which reads this module, import each other.)
 */
export function variableSchema(content) {
    const ANCHOR_SPEC = O({ key: S(), kind: E([SITE, 'object']), name: S(), parent: N(S()), desc: N(S()), scope: N(A(S(), 1)) });
    const V_OBJECTIVE = O({ id: S(), block: E(['REACH', 'RECOVER']), anchor: S() });
    return O({
        family: E(Object.keys(FAMILIES)), title: S(), client: S(), rank: E(content.rules.guild.ranks), level: I(1, 104), qtype: E(VARIABLE_QTYPES),
        payout_gold: I(0), task: N(S()), desired_end_state: S(), anchors: A(ANCHOR_SPEC, 1), objectives: A(V_OBJECTIVE, 1),
        partial: N(O({ name: S(), needs: A(S(), 1) })),
    });
}
/** A field the generator left out is null where null is allowed (as parseBoard does for task and habitat). */
export function normalizeVariable(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return v;
    if (v.task === undefined) v.task = null;
    if (v.partial === undefined) v.partial = null;
    for (const a of Array.isArray(v.anchors) ? v.anchors : []) {
        if (!a || typeof a !== 'object') continue;
        for (const k of ['parent', 'desc', 'scope']) if (a[k] === undefined) a[k] = null;
    }
    return v;
}

/** The place of the land a name stands for (the place book's comparison), one of several, or none. */
function placesNamed(s, realm, name) {
    return Object.values(s.places || {}).filter((p) => placeLabel(p.name) === placeLabel(name) && realmOf(s, p.id) === realm);
}

/**
 * Where a site of the notice lies: an existing place of the hall's land by its name (an existing identity first, N2:
 * never a second place of that name), or a new place under a known place of that land (or under the land itself). A
 * Dungeon is not a reach or recovery site on this board: work there is its clearance (its level span is the level's
 * reference, a site names no level). Returns {place} | {fresh: {name, parent}} | {why}.
 */
function siteOf(s, need, a) {
    const realm = realmOf(s, need.branch);
    if (!realm) return { why: 'the board has no land' };
    const name = String(a.name || '').trim();
    if (!name) return { why: `anchor ${a.key}: a site has a name` };
    // Arch-Paket 3 (§13.4.5, the Codex toll-house counter-probe): a parent the notice names explicitly bounds the search by
    // name to its own places (and a settlement's countryside); a place of that name elsewhere in the land is another one
    const given = a.parent != null && s.places[a.parent] ? a.parent : null;
    const countryside = given && s.places[given].kind === 'settlement' ? umlandOf(s, given) : null;
    const under = (p) => !given || lineage(s, p.id).includes(given) || (!!countryside && lineage(s, p.id).includes(countryside));
    const named = placesNamed(s, realm, name).filter(under);
    if (named.length > 1) return { why: `anchor ${a.key}: "${name}" names several places of this land` };
    const hall = hallOfSettlement(s, need.branch) || need.branch;
    if (named.length) {
        const p = named[0];
        if (p.kind === 'realm' || lineage(s, hall).includes(p.id)) return { why: `anchor ${a.key}: ${p.name} is where this board hangs, no place to set out for` };
        if (trueDungeonOf(s, p.id)) return { why: `anchor ${a.key}: ${p.name} is (in) a Dungeon; work there is its clearance` };
        if (p.known === KNOWN.false) return { why: `anchor ${a.key}: ${p.name} proved a false report` };
        return { place: p.id };
    }
    const parent = a.parent ?? realm;
    const up = s.places[parent];
    if (!up || realmOf(s, parent) !== realm) return { why: `anchor ${a.key}: parent ${a.parent} is no place of this land` };
    if (up.known === KNOWN.unknown || up.known === KNOWN.false) return { why: `anchor ${a.key}: parent ${a.parent} is not known` };
    if (trueDungeonOf(s, parent)) return { why: `anchor ${a.key}: a site in a Dungeon is its clearance's` };
    if (!['realm', 'region', 'wilderness', 'settlement', 'district', 'site'].includes(up.kind)) return { why: `anchor ${a.key}: no site lies in ${up.name}` };
    return { fresh: { name: name.slice(0, 80), parent } };
}

/**
 * The established danger of the place a notice sends him to (Fachplan D §5.4, E-W3): the levels of the populations of an
 * area at the place or above it, else the area's encounter levels; null where none is established.
 */
function dangerSpan(s, place) {
    for (const id of lineage(s, place)) {
        const p = s.places[id];
        // Arch-Paket 3 (§13.4.5): the populations of an area at the place or above it, their whole span
        const pops = isArea(s, id) ? populationsOf(s, id) : [];
        if (pops.length) return { levels: [Math.min(...pops.map((x) => x.levels[0])), Math.max(...pops.map((x) => x.levels[1]))], from: id, population: true };
        if (Array.isArray(p?.encounter_levels) && p.encounter_levels.length === 2) return { levels: p.encounter_levels, from: id, population: false };
    }
    return null;
}

/**
 * The check of the variable slot (Fachplan D §5.3 variableListingWhy, T03): the family is one of the profile's and its
 * objectives fit it (N13); every anchor resolves (a site by the place book, a thing by its name, description and the
 * site that bounds its search, no location or state of it: the schema has none); no creature, person or anything present
 * (the schema has no such anchor); a partial tier only as a part of its full goal (O9-C); no second active contract
 * on the same thing (exclusive key), and none on a thing the Guild already took or one gone for good (.281 Gegenreview
 * 2, §8.4); level and type by the established danger of its place (§5.4, E-W3: a level outside
 * the span is set to its nearest bound and noted; a dangerous type without an established danger is standard).
 * Returns {why} or {why: null, plan} (plan: the resolved sites, level, qtype and audit notes bookTerms books with).
 */
/**
 * .281 Gegenreview 2 / .282 K3 (GPT-281-E12-02): a thing the Guild already took at a turn-in, or one gone for good, cannot
 * be recovered again: the one reader for a notice (variableListingWhy) and for taking a listed contract (guild.js
 * acceptContract). A thing sold or lying somewhere can still be recovered. Returns why not, or null.
 */
export function recoverableWhy(s, anchor, name = anchor?.spec?.name) {
    const ref = anchor?.bound?.self?.ref;
    if (!ref) return null;
    const thing = s.objects?.[ref];
    if (thing && thing.holder?.consumed !== 'guild' && !goneForGood(thing)) return null;
    return `${name} ${thing?.holder?.consumed === 'guild' ? 'was handed to the Guild already' : 'is gone for good'}: it cannot be recovered again`;
}

export function variableListingWhy(s, content, need, v, profile = null) {
    const errors = validate(v, variableSchema(content));
    if (errors.length) return { why: `variable: ${errors.slice(0, 3).join('; ')}` };
    const families = profile?.families || Object.keys(FAMILIES);
    if (!families.includes(v.family)) return { why: `variable family ${v.family} is not on this board` };
    if (v.rank !== need.rank) return { why: `rank ${v.rank} is not ${need.rank}` };
    const [lo, hi] = content.rules.guild.rank_levels[need.rank];
    if (v.level < lo || v.level > hi) return { why: `level ${v.level} outside ${lo}–${hi}` };
    const keys = v.anchors.map((a) => a.key);
    if (v.anchors.length > 3 || keys.some((k) => !/^a[1-9]$/.test(k)) || new Set(keys).size !== keys.length) return { why: 'anchors: one to three, keys a1, a2, a3, each once' };
    const ids = v.objectives.map((o) => o.id);
    if (v.objectives.length > 3 || ids.some((x) => !/^o[1-9]$/.test(x)) || new Set(ids).size !== ids.length) return { why: 'objectives: one to three, ids o1, o2, o3, each once' };
    const fam = FAMILIES[v.family];
    if (v.objectives.some((o) => !fam.blocks.includes(o.block))) return { why: `a ${v.family} contract's objectives are ${fam.blocks.join(' or ')}` };
    const counts = (b) => v.objectives.filter((o) => o.block === b).length;
    if (counts(fam.needs) !== 1 || (v.family === 'recover' && counts('REACH') > 1)) return { why: v.family === 'reach' ? 'a reach contract has exactly one REACH' : 'a recover contract has exactly one RECOVER and at most one REACH' };
    const byKey = new Map(v.anchors.map((a) => [a.key, a]));
    for (const o of v.objectives) {
        const a = byKey.get(o.anchor);
        if (!a) return { why: `objective ${o.id}: no anchor ${o.anchor}` };
        if (a.kind !== BLOCK_ANCHOR[o.block]) return { why: `objective ${o.id}: ${o.block} reads a ${BLOCK_ANCHOR[o.block]} anchor` };
    }
    const used = new Set(v.objectives.map((o) => o.anchor));
    for (const a of v.anchors) if (a.kind === 'object') for (const k of a.scope || []) used.add(k);
    if (v.anchors.some((a) => !used.has(a.key))) return { why: 'every anchor is an objective\'s or bounds a thing\'s search' };
    const sites = {};
    for (const a of v.anchors.filter((x) => x.kind === SITE)) {
        if (a.scope !== null || a.desc !== null) return { why: `anchor ${a.key}: a site has no scope or description of its own` };
        const r = siteOf(s, need, a);
        if (r.why) return { why: r.why };
        sites[a.key] = r;
    }
    const placeKeys = Object.values(sites).map((r) => r.place || `new:${normText(r.fresh.name)}`);
    if (new Set(placeKeys).size !== placeKeys.length) return { why: 'two anchors of the notice name the same place' };
    for (const a of v.anchors.filter((x) => x.kind === 'object')) {
        if (!String(a.name || '').trim() || a.parent !== null) return { why: `anchor ${a.key}: a thing has a name and no place of its own (its scope bounds where it may be found)` };
        // D1a: the search area of a thing is the area of one site of the notice (Fachplan D §3.1 a2 scope ["a1"])
        if (!Array.isArray(a.scope) || a.scope.length !== 1 || byKey.get(a.scope[0])?.kind !== SITE) return { why: `anchor ${a.key}: scope names the one site of the notice whose area it may be found in` };
        // an existing anchor of the same thing at that place is that anchor (N2), and one active contract per thing (§9.1)
        const at = sites[a.scope[0]].place;
        // .282 K3 (GPT-281-E12-03): an explicit identity goes before the name: another thing of the name there (a thing of
        // the world, or another description) is no reference of this notice (the slot takes its fallback hunt)
        const found = at ? anchorAt(s, { kind: 'object', place: at, name: a.name, spec: { owner: { kind: 'quest' }, desc: a.desc } }) : {};
        if (found.conflict) return { why: `${a.name} at that place is another thing already (${found.conflict.id})` };
        const same = found.same || null;
        if (same && activeKeyHolder(s, `object:${same.id}`)) return { why: `${a.name} is the thing of an active contract of his already` };
        // .281 Gegenreview 2 (Fachplan D §8.4, §5.3 2./3.; ENT-174 GPT-FG-02, ENT-117): a new notice of the same thing refers
        // to its anchor and its one identity; a thing the Guild already took at a turn-in, or one gone for good, cannot be
        // recovered again: no valid offer (the slot takes its fallback hunt), never a contract that cannot be met
        const gone = recoverableWhy(s, same, a.name);
        if (gone) return { why: gone };
    }
    if (v.partial) {
        const full = new Set(ids);
        const needs = v.partial.needs;
        if (!String(v.partial.name).trim() || new Set(needs).size !== needs.length || needs.some((x) => !full.has(x)) || needs.length >= full.size)
            return { why: 'partial: a part of the full goal of its own (a strict part of its objectives), named' };
    }
    // §5.4: level and type by the established danger of the place he is sent to
    const audit = [];
    let level = v.level, qtype = v.qtype;
    const target = v.objectives.find((o) => o.block === fam.needs);
    const anchor = byKey.get(target.anchor);
    const siteKey = anchor.kind === SITE ? anchor.key : anchor.scope[0];
    const site = sites[siteKey];
    const span = dangerSpan(s, site.place || site.fresh.parent);
    if (span) {
        const [a, b] = [Math.max(span.levels[0], lo), Math.min(span.levels[1], hi)];
        if (a > b) return { why: `the established danger there (levels ${span.levels.join('–')}) is not ${need.rank} work` };
        if (level < a || level > b) {
            audit.push(`quest level ${level} set to ${level < a ? a : b}, the nearest bound of the established danger there (levels ${span.levels.join('–')})`);
            level = level < a ? a : b;
        }
    }
    if (qtype === 'dangerous' && !span?.population) {
        audit.push('qtype dangerous set to standard: no established danger there');
        qtype = 'standard';
    }
    return { why: null, plan: { sites, level, qtype, audit } };
}

// ------------------------------------------------------------------------------------------------ the terms
/** The amounts of a contract v2, fixed at its publication (Fachplan D §3.4, E-B2 T1): floor, never recomputed. */
export function settleOf(content, { payout_gold, level, qtype }, partial, state = null) {
    // User30 .289 AP6: Quest XP with the campaign's test factor (progression.js testXpFactor), fixed here like the rest
    const full = { pay_gold: payout_gold || 0, xp: level ? questXp(level, qtype || 'standard', content, state) : 0 };
    return {
        full,
        partial: partial ? { pay_gold: Math.floor((full.pay_gold * PARTIAL_SHARE) / 100), xp: Math.floor((full.xp * PARTIAL_SHARE) / 100) } : null,
        promotion: 'full_only',
    };
}

/**
 * Publish the terms (Fachplan D §4: the engine checks, establishes or reuses the shared anchors and books the contract):
 * place.created for a new site (the world's, unknown to him until he reads the notice: known.js boardPlaceEvents),
 * anchor.established for each anchor not in the stock yet (a site at its place, a thing with its reserved identity:
 * src/v4/anchors.js establishAnchorEvents; one of the same thing is that one, N2), emitted in this order before the
 * contract (emit applies each event, as every booking path does). `plan` is variableListingWhy's. Returns the fields of
 * the contract v2 (quest.created books them with the contract; bookBoard).
 */
export function bookTerms(s, content, need, v, plan, questId, emit) {
    const anchors = {}, anchor_terms = {}, names = {};
    const realm = realmOf(s, need.branch);
    const establish = (anchor) => {
        const r = establishAnchorEvents(s, anchor, { by: 'guild' });
        if (r.error) throw new Error(`contract ${questId} anchor ${anchor.id}: ${r.error}`);
        r.events.forEach(emit);
        return r.id;
    };
    // sites first: a thing's search area is the place of its site
    for (const a of v.anchors.filter((x) => x.kind === SITE)) {
        const r = plan.sites[a.key];
        let place = r.place;
        if (!place) {
            place = `${r.fresh.parent}.${slug(r.fresh.name) || 'site'}`;
            for (let i = 2; s.places[place]; i++) place = `${r.fresh.parent}.${slug(r.fresh.name) || 'site'}_${i}`;
            emit({ t: 'place.created', d: { place: { id: place, name: r.fresh.name, kind: 'site', parent: r.fresh.parent, realm, tags: [], known: KNOWN.unknown, reports: [], by: 'guild', created: { turn: s.turn, minute: s.clock.minute } } } });
        }
        anchors[a.key] = establish({ id: questAnchorId(questId, a.key), owner: { kind: 'quest', quest: questId, key: a.key }, kind: SITE, origin: 'guild', place });
        anchor_terms[a.key] = { disclose: 'name' };
        names[a.key] = { name: s.places[place]?.name || String(a.name).slice(0, 80), place };
    }
    for (const a of v.anchors.filter((x) => x.kind === 'object')) {
        const place = names[a.scope[0]].place;
        anchors[a.key] = establish({ id: questAnchorId(questId, a.key), owner: { kind: 'quest', quest: questId, key: a.key }, kind: 'object', origin: 'guild', place,
            spec: { name: String(a.name).slice(0, 80), ...(a.desc ? { desc: String(a.desc).slice(0, 200) } : {}), kind: 'item' } });
        anchor_terms[a.key] = { disclose: 'spec', scope: [...a.scope] };
        names[a.key] = { name: String(a.name).slice(0, 80), place };
    }
    const objectives = v.objectives.map((o) => {
        const a = v.anchors.find((x) => x.key === o.anchor);
        const where = a.kind === SITE ? null : names[a.scope[0]].name;
        return { id: o.id, block: o.block, anchor: o.anchor, what: names[o.anchor].name, ...(where ? { where } : {}), status: 'open' };
    });
    const partial = v.partial ? { name: String(v.partial.name).slice(0, 80), needs: [...v.partial.needs], share: PARTIAL_SHARE } : null;
    return {
        terms_v: TERMS_V, family: v.family, anchors, anchor_terms, objectives,
        tiers: { full: [objectives.map((o) => o.id)], partial },
        settle: settleOf(content, { payout_gold: v.payout_gold, level: plan.level, qtype: plan.qtype }, partial, s),
    };
}

// ------------------------------------------------------------------------------------------------ exclusive keys
/**
 * The exclusive keys of a contract v2 (Fachplan D §3.3, §9.1): one active contract of his per thing to recover
 * (object:<anchor>). REACH is no exclusive goal (N7: overlapping arrivals are allowed; the performance is paid once,
 * objectives.js perfBase).
 */
export function exclusiveKeys(q) {
    if (!isV2(q)) return [];
    return (q.objectives || []).filter((o) => o.block === 'RECOVER').map((o) => `object:${objectiveAnchor(q, o)}`);
}
/** The active contract of his that holds this exclusive key, or null. */
export function activeKeyHolder(s, key, except = null) {
    return Object.values(s.quests || {}).find((q) => q.id !== except && q.kind === 'guild_contract' && q.status === 'active'
        && (q.taker || 'pc') === 'pc' && exclusiveKeys(q).includes(key)) || null;
}
/** One active contract of his per exclusive key (Fachplan D §9.1 activeObjectiveConflict, beside the hunt and clearance checks). */
export function activeObjectiveConflict(s, q) {
    for (const key of exclusiveKeys(q)) { const other = activeKeyHolder(s, key, q.id); if (other) return other; }
    return null;
}

// ------------------------------------------------------------------------------------------------ validation
/**
 * What a whole fold must never hold of a contract v2 (Fachplan D §3.6 validateState; src/validate.js): objectives of
 * the closed list referring to existing anchors of the right kind; tiers of its own objectives, a partial tier a strict
 * part of the full goal; the amounts by the formula (T1 floor, fixed); a latched objective only of an objective that
 * latches, only once his contract was active; a partial result only where there is a partial tier. (content: unused,
 * the amounts are checked as they were fixed, never against a later build's content)
 */
export function termsProblems(state, content = null) {
    const p = [];
    for (const q of Object.values(state.quests || {})) {
        if (!isV2(q)) continue;
        const ids = new Set((q.objectives || []).map((o) => o.id));
        for (const o of q.objectives || []) {
            if (!BLOCKS.includes(o.block)) p.push(`quest ${q.id} objective ${o.id}: block ${o.block} is not in the list`);
            const id = objectiveAnchor(q, o);
            const a = id && state.anchors?.[id];
            if (!a) p.push(`quest ${q.id} objective ${o.id}: anchor ${o.anchor} (${id}) is in no stock`);
            else if (BLOCK_ANCHOR[o.block] && a.kind !== BLOCK_ANCHOR[o.block]) p.push(`quest ${q.id} objective ${o.id}: ${o.block} on a ${a.kind} anchor`);
        }
        for (const [key, id] of Object.entries(q.anchors || {})) if (!state.anchors?.[id]) p.push(`quest ${q.id} anchor ${key}: ${id} is in no stock`);
        const full = q.tiers?.full;
        if (!Array.isArray(full) || !full.length || full.length > 2 || full.some((alt) => !Array.isArray(alt) || !alt.length || alt.some((x) => !ids.has(x)))) p.push(`quest ${q.id}: full tiers of its own objectives (one or two)`);
        const part = q.tiers?.partial;
        if (part && (part.share !== PARTIAL_SHARE || !Array.isArray(part.needs) || !part.needs.length || part.needs.some((x) => !ids.has(x))
            || (full || []).some((alt) => alt.every((x) => part.needs.includes(x))))) p.push(`quest ${q.id}: partial tier no strict part of its goal`);
        // the amounts as fixed at publication: the full pay is the notice's payout, the Quest XP a whole number of its own
        // (never computed again from the content of a later build), the partial tier's exactly half of both, rounded down
        const st = q.settle;
        const half = (n) => Math.floor((n * PARTIAL_SHARE) / 100);
        if (!st || st.promotion !== 'full_only' || st.full?.pay_gold !== (q.payout_gold || 0) || !Number.isSafeInteger(st.full?.xp) || st.full.xp < 0
            || JSON.stringify(st.partial ?? null) !== JSON.stringify(part ? { pay_gold: half(st.full.pay_gold), xp: half(st.full.xp) } : null)) p.push(`quest ${q.id}: settle is not the formula's (T1, fixed at publication)`);
        const active = (q.history || []).find((h) => h.status === 'active');
        for (const [oid, l] of Object.entries(q.latched || {})) {
            const o = (q.objectives || []).find((x) => x.id === oid);
            if (!o || o.block !== 'REACH') p.push(`quest ${q.id}: latched ${oid}, which is no objective that latches`);
            if (!active || (l.turn ?? 0) < active.turn) p.push(`quest ${q.id}: ${oid} latched before he took the contract`);
        }
        if (q.result === 'partial' && !part) p.push(`quest ${q.id}: a partial result without a partial tier`);
        // .281 Etappe 12 Teil C (Fachplan D §3.5, §8.4): settled by a tier of its own; impossible only of its own
        // objectives; failed only for a goal found impossible (N12)
        if (q.status === 'completed' && q.result && q.tier !== (q.result === 'full' ? 'full' : part?.name)) p.push(`quest ${q.id}: settled ${q.result} by no tier of its own (${q.tier})`);
        for (const oid of Object.keys(q.impossible || {})) if (!ids.has(oid)) p.push(`quest ${q.id}: impossible ${oid}, which is no objective of it`);
        if (q.status === 'failed' && !Object.keys(q.impossible || {}).length) p.push(`quest ${q.id}: failed without an impossibility`);
    }
    return p;
}
