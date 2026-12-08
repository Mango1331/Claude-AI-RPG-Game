// Location architecture .190, stage 2 (docs/LOCATION_ARCHITECTURE_190.md; plan A2 on main, GPT counter-review §A-1/A-2):
// the movement proof. The GO handler decides once what a step is – its target, its kind, the Dungeon and level it goes
// into, the scope a new place of its target lies in – and stores it on the step (outcome.auth.gos, swipe-stable). The
// parser, the World and every check read this decision; none of them works the target, the Dungeon or the scope out
// again from the reply's words.
//
// The proof never says that Alaric arrives (canon §2: an arrival is a confirmed report). It says which arrivals this
// step would allow: its target, a stop on its known way, a place on the way there (the road, the town before its hall),
// and – for a step to a place not known yet – the one new place that becomes it, inside the step's scope. A scope is
// never a destination: another place of the same town or realm is not reached because it lies there.
import { lineage, sameSettlement, settlementOf, realmOf, approachingHere, placeName } from './domain.js';
import { dungeonOf, trueDungeonOf, isRoom, linksAt, goesFrom, otherEnd, blockerOf } from './dungeon.js';
import { aheadEvents, gateCheck, entryGroup } from './living.js';
import { following } from '../party.js';
import { sectionsOf, sectionId } from './sections.js';
import { placeIdentity, samePlace } from './place_refs.js';
import { townExposure, placeTrade } from './settlement.js';
import { normText } from '../util.js';
import { narratedEvent } from './narration_evidence.js';

/**
 * The fixed fields of a step, decided by the GO handler at authorization.
 * @returns {{mode: string, enter: {dungeon: string, root: string|null, gate: boolean}|null, scope: string|null}}
 *   mode   'within' (a new part of the habitat he is in), 'continue' (a stored journey or goal), 'dungeon' (into or
 *          inside a dungeon or a building of rooms), 'local' (another place of his settlement), 'travel'
 *   enter  the dungeon (or building of rooms) the step goes to or goes on in; gate: the step goes to a true Dungeon's
 *          gate from outside it (arriving there is not yet being inside)
 *   scope  where a new place told for this step lies: the habitat (within), the Dungeon he set out for from outside
 */
export const GATE_WORDS = /\b(?:mouth|entrance|entry|gate|gates|threshold|opening|cleft|portal|doorway)\b/i;

/**
 * Fachplan Reise/Ort/Szene §3.3 (E4a, replaces localReach/localRestricted of OR282-B03/C05): the settlement a step from `at`
 * stays in – the town of the building or the open ground he is in (scopeOf); none in a Dungeon, in a population's land or
 * out on the land. One reading for the planner's LOCAL REACH line of Ruleset 1 (byte for byte as before), the narrator's
 * LOCAL APPROACH line, the end of an approach of the form of before (localEnd) and his search for a trade (commands.js).
 * `content` may be null: only the split building/open ground depends on it, never the town.
 */
export function settlementArea(s, content, at = s.scene?.at) {
    const area = scopeOf(s, content, at);
    return (area.kind === 'settlement' || area.kind === 'building') && area.realm && !trueDungeonOf(s, at) ? settlementOf(s, at) : null;
}

/**
 * Fachplan Reise/Ort/Szene §3.1/§6.2 (E4a): the approach step of a turn, the one reading of it – the local step on the planner
 * path of Ruleset 2 (auth.local, since E4a its only carrier there), else the object a campaign of Ruleset 1 or Runtime V4-A
 * keeps (auth.approach, an approach without authority) and every record stored before E4a (where both carried it).
 */
export const approachOf = (auth) => (auth?.local || []).find((x) => x.relation === 'approach') || auth?.approach || null;

/**
 * E4a, a reader of stored records only (no engine path; nothing writes the field any more): a player turn stored before E4a
 * (.284 and the .285 builds up to E3) kept his way out of the building with his search in the settlement apart, as
 * auth.tradeWalk {seq, search, town, trades, open}; since E4a the step itself carries its search (§3.1). Such a record is read
 * as its step, so that a swipe or regenerate of its reply keeps the ends of that way (§3.2 P1, R1): the GO step of its seq
 * that has no relation and no search of its own (a GO to the settlement of before) as the way out with that search
 * (relation exit, §3.9), and its approach of the form of before (a go.to {scene} naming the settlement, auth.approach or its
 * local step) with that search (§3.9: approach + search = exit + search). Every other record, and every new one, as it is.
 */
export function storedAuth(auth) {
    const walk = auth?.tradeWalk;
    if (!walk || typeof walk !== 'object') return auth;
    const search = { seq: walk.search ?? walk.seq, ...(Array.isArray(walk.trades) ? { trades: walk.trades } : {}), ...(Array.isArray(walk.open) ? { open: walk.open } : {}) };
    const way = (g) => (g && g.seq === walk.seq && !g.relation && !g.search ? { ...g, relation: 'exit', search } : g);
    const approach = (x) => (x && x.seq === walk.seq && !x.search && (x.relation ?? 'approach') === 'approach' ? { ...x, search } : x);
    const { tradeWalk, ...read } = auth;
    return {
        ...read, gos: (auth.gos || []).map(way), ...(auth.go ? { go: way(auth.go) } : {}),
        ...(auth.approach ? { approach: approach(auth.approach) } : {}),
        ...(Array.isArray(auth.local) ? { local: auth.local.map((x) => (x?.relation === 'approach' ? approach(x) : x)) } : {}),
    };
}

export function stepFields(s, go) {
    const here = s.scene?.at;
    // a step to a place not known yet: the place its words already mean (an older plan's {new: "the Mossback Warrens"})
    const dest = go.to && s.places?.[go.to] ? go.to
        : !go.to && go.newName && !go.journey && !go.intent && !go.within ? placeIdentity(s, { new: { name: go.newName, kind: 'site' } }) : null;
    const dun = dest ? dungeonOf(s, dest) : !go.to && !go.journey && !go.intent ? dungeonOf(s, here) : null;
    const root = dest ? trueDungeonOf(s, dest) : dun ? trueDungeonOf(s, here) : null;
    const mode = go.within ? 'within' : go.journey || go.along || (go.intent && !go.to) ? 'continue' : dun ? 'dungeon'
        : dest && sameSettlement(s, dest, here) ? 'local' : 'travel';
    // gate: the step's words name a true Dungeon's way in (the Grotto mouth, its entrance) from outside: it ends at the
    // gate, arriving there is not yet being inside (GPT counter-review §A-2); a step to the Dungeon by its name goes in
    // through the gate check (world.js wayRefused)
    const enter = dun ? { dungeon: dun, root: root || null, gate: go.relation === 'approach' && !!root && dest === root && trueDungeonOf(s, here) !== root } : null;
    const scope = go.within ? go.within : root && root !== trueDungeonOf(s, here) ? root : null;
    return { mode, enter, scope, ...(dest && !go.to ? { meant: dest } : {}) };
}

/** The step as stored, or – for a record from before .190 – its fields worked out once now from the same rules. */
export function stepOf(s, go) {
    // a step whose target is still words ({new}) has no place id
    if (go.to != null && typeof go.to !== 'string') {
        const words = typeof go.to.new === 'string' ? go.to.new : go.to.new?.name;
        go = { ...go, to: null, newName: go.newName || words || null };
    }
    return go.mode ? go : { ...go, ...stepFields(s, go) };
}

/** The steps of this turn (outcome.auth.gos), each with its fields. */
export const stepsOf = (s, gos) => (gos || []).map((g) => stepOf(s, g));

/** Describe the authorized destination at request time, without changing the saved action. */
export function travelTargetLines(state, content, outcome, narrator = false) {
    const lines = [];
    for (const go of outcome?.auth?.gos || []) {
        const root = go.enter?.root;
        const gate = state.dungeons?.[root]?.gate;
        if (!go.to || (narrator && !gate)) continue;
        lines.push(`GO ${go.seq}: ${go.to}.` + (gate && root === go.to
            ? ` Its access (${gate.text || gate.names?.join(', ')}) is ${root}. Only a crossing reaches an interior section.` : ''));
        if (approachingHere(state) === go.to) lines.push('Continuation from the last stop: account only for the remaining walk.');
        if (!gate || go.section || go.to !== root || root === state.scene.at) continue;
        const group = entryGroup(state, { c: !!(outcome.auth?.c || outcome.c), extra: go.with || [], alone: !!go.solo });
        const terms = gateCheck(state,content,root,{group});
        if (terms) lines.push(terms.refuse || `Entry requires the keeper's fee of ${terms.fee} gold.`);
        else if (!narrator && journeySection(state,go)) {
            lines.push(`If the reply ends just inside, report ${firstSection(state,root)} for the first section.`);
        } else if (narrator && !go.enter.gate && !(outcome.auth.pulse?.halt ?? outcome.auth.pulse?.open)) {
            const preview = aheadEvents(state,content,{into:true,root,floor:1,section:1});
            if (preview) lines.push('Only if he actually crosses the gate:', ...preview.lines);
        }
    }
    return lines;
}

/** Identify the reported endpoint of each GO. This never authorizes an arrival.
 * An unnamed search among several stops needs its existing optional at reference.
 * Receipt matching and the actual place reached stay separate until World accepts the move.
 */
export function reportedEndpoints(answer, state, content, rejected = []) {
    const goals = stepsOf(state, state.last?.outcome?.auth?.gos);
    const arrivals = Array.isArray(answer?.deltas) ? answer.deltas.filter(d => d?.type === 'arrive' && !d.forced_by) : [];
    const ends = new Map();
    for (const g of goals) {
        const e = answer?.expected?.[g.seq];
        const root = g.enter?.root;
        // A step explicitly entering previews a particular section. Reaching only
        // its gate is a valid stop but does not complete that objective.
        const first = journeySection(state,g);
        const interior = first &&
            arrivals.some(d => sectionReport(state,root,first,d.at));
        const ref = g.section?.id || (interior ? first : g.to) || e?.at;
        if (ref) ends.set(String(g.seq), ref);
    }
    const unresolved = goals.filter(g => !ends.has(String(g.seq)) && answer?.expected?.[g.seq]?.arrived === true);
    const unassigned = arrivals.filter(d => ![...ends.values()].some(ref => samePlace(state,d.at,ref,content)));
    if (unresolved.length === 1 && unassigned.length === 1 && !rejected.some(r => r.delta?.type === 'arrive'))
        ends.set(String(unresolved[0].seq),unassigned[0].at);
    return ends;
}

/**
 * Fachplan Reise/Ort/Szene §4.2 (E2, R2/P2): the way (GO step) each arrival of the reply belongs to, from positive evidence
 * only, in this order: the step the report names (arrive.step), the one step whose receipt names this place
 * (expected[k].at), the one step whose goal this place is (its reported endpoint). An arrival without such evidence keeps
 * the steps story order leaves it: never an earlier step than an evidenced arrival before it, never a later one than an
 * evidenced arrival after it. No tie-break: what stays open is decided in World by the ends of these steps.
 * @returns {Map<object, {steps: string[], positive: boolean}>} per arrive delta (not forced)
 */
export function stepEvidence(state, content, answer, steps, endpoints) {
    const seqs = (steps || []).map((g) => String(g.seq));
    const arrivals = (answer?.deltas || []).filter((d) => d?.type === 'arrive' && !String(d.forced_by || '').trim())
        .sort((a, b) => (a.seq ?? 0) - (b.seq ?? 0));
    const out = new Map();
    for (const d of arrivals) {
        let k = Number.isInteger(d.step) && seqs.includes(String(d.step)) ? String(d.step) : null;
        if (k == null) {
            const told = seqs.filter((x) => answer.expected?.[x]?.at != null && samePlace(state, answer.expected[x].at, d.at, content));
            if (told.length === 1) k = told[0];
        }
        if (k == null) {
            // the step's own goal: its known place, section or meant place (a receipt's place is rule 2's, not a goal)
            const goal = (steps || []).filter((g) => {
                const first = journeySection(state, g);
                const own = g.section?.id || (first && sectionReport(state, g.enter.root, first, d.at) ? first : null) || g.to || g.meant;
                return own && samePlace(state, d.at, own, content);
            }).map((g) => String(g.seq));
            if (goal.length === 1) k = goal[0];
        }
        out.set(d, { steps: k == null ? seqs : [k], positive: k != null });
    }
    const at = (d) => (out.get(d).positive ? seqs.indexOf(out.get(d).steps[0]) : null);
    arrivals.forEach((d, i) => {
        if (out.get(d).positive) return;
        const lo = Math.max(-1, ...arrivals.slice(0, i).map(at).filter((x) => x != null));
        const hi = Math.min(seqs.length, ...arrivals.slice(i + 1).map(at).filter((x) => x != null));
        out.set(d, { steps: seqs.filter((_, j) => j >= Math.max(lo, 0) && j <= Math.min(hi, seqs.length - 1)), positive: false });
    });
    return out;
}

// Only place-typed fields participate. NPCs, item references, evidence and other
// uses of {new: "..."} belong to different namespaces.
function mapReportPlaces(answer, vocab, transform) {
    const types = new Map((vocab?.deltas || []).map(d => [d.type, d.fields]));
    const copy = {...answer};
    if (answer.scene != null) copy.scene = transform(answer.scene);
    copy.deltas = answer.deltas.map(d => {
        if (!d || typeof d !== 'object') return d;
        const next = {...d};
        for (const [key, field] of Object.entries(types.get(d.type) || {}))
            if (field.ref === 'place' && d[key] != null) next[key] = transform(d[key]);
        if (d.scene != null) next.scene = transform(d.scene);
        return next;
    });
    return copy;
}

function reportPlaceIdentity(answer, state, content, diag = null) {
    if (!content?.deltaVocab || !Array.isArray(answer?.deltas)) return answer;
    const byName = new Map();
    // A short reference can repeat a declaration but cannot supply its missing kind or parent.
    const key = ref => {
        const n = ref?.new;
        return n && typeof n === 'object' ? JSON.stringify([n.name,n.kind,n.parent ?? null]) : null;
    };
    function collect(ref) {
        const n = ref?.new;
        if (typeof n?.name !== 'string') return ref;
        const prior = byName.get(n.name);
        if (!byName.has(n.name)) byName.set(n.name,ref);
        else if (key(prior) !== key(ref)) byName.set(n.name,null);
        if (n.parent?.new?.name) collect(n.parent);
        return ref;
    }
    mapReportPlaces(answer,content.deltaVocab,collect);
    const declared = ref => typeof ref?.new === 'string' ? byName.get(ref.new) || ref : ref;
    const stops = answer.deltas.filter(d => d?.type === 'arrive' && !d.forced_by).map(d=>declared(d.at));
    const aliases = new Map();
    // .285 (Fachplan Reise/Ort/Szene §4.4 I3, E2): a Dungeon's access is the Dungeon's own id. The new place an arrival says it
    // realizes (realizes = a true Dungeon's id) is that Dungeon's gate under whatever name the reply gives it, in every
    // reference of the reply; a place the reply declares inside a Dungeon is no access (its parts are the topology's)
    const access = new Map();
    for (const d of answer.deltas) {
        const root = d?.type === 'arrive' && !d.forced_by && typeof d.realizes === 'string' ? d.realizes : null;
        const full = root ? declared(d.at) : null;
        const n = full?.new;
        if (!n?.name || !state.places?.[root]?.dungeon?.real || trueDungeonOf(state, root) !== root) continue;
        // the place he got to out on the land where the gate lies (a parent the reply leaves out or makes now, the gate's realm):
        // one declared inside the Dungeon is a part of it (the topology's), one in a settlement or elsewhere is another place (I5)
        if (typeof n.parent === 'string' && (n.parent === root || !lineage(state, root).includes(n.parent))) continue;
        access.set(d, root);
        if (key(byName.get(n.name)) === key(full)) aliases.set(n.name, root);
    }
    const goals = stepsOf(state, state.last?.outcome?.auth?.gos);
    const root = goals.length === 1 && goals[0].enter?.root;
    const gate = state.dungeons?.[root]?.gate;
    const nameOf = ref => typeof ref?.new === 'string' ? ref.new : ref?.new?.name;
    // An outside landing can have its own description. Bind it only when the report connects this very access to a room of the
    // chosen dungeon AND identifies the established gate. A different stop in the same realm is free.
    // The fallback (counted in moves.gate_alias): the established gate by its names where the reply bound none by its id.
    // E4a (§6.2 Rückbauregel, review parity-0): it stays – the A9 original (M18/M20 at the Dungeon's root, no chapel place)
    // does not run over I3, its archived report names no id, also with arrived:false; without the gate's names the structure
    // alone (a site, its room, a passage into the Dungeon) binds a foreign halt the reply narrates a side way from (§3.5)
    if (gate && goals[0].to === root && state.scene.at !== root && !access.size) {
        const candidates = stops.filter(ref => {
            const n = ref?.new;
            return n?.kind === 'site' && key(byName.get(n.name)) === key(ref) &&
                n.parent === state.places[root]?.realm &&
                gate.names?.some(alias => (' '+norm(n.name)+' ').includes(' '+norm(alias)+' '));
        });
        for (const ref of candidates) {
            const touches = stops.filter(child => child?.new?.kind === 'interior' &&
                nameOf(child.new.parent) === ref.new.name && key(byName.get(nameOf(child))) === key(child));
            const linked = touches.filter(child => answer.deltas.some(link => link?.type === 'passage' &&
                nameOf(link.from) === nameOf(child) && declared(link.to)?.new?.parent === root));
            if (linked.length === 1 && candidates.length === 1) {
                aliases.set(ref.new.name, root);
                aliases.set(nameOf(linked[0]), root);
                if (diag) diag.gate_alias = (diag.gate_alias || 0) + 1;
            }
        }
    }
    function resolve(ref, depth = 0) {
        if (!ref || typeof ref !== 'object' || Object.keys(ref).length !== 1 || depth > 2) return ref;
        const full = declared(ref);
        if (!full?.new?.name) return ref;
        const n = full.new;
        if (aliases.has(n.name) && byName.get(n.name) &&
            key(byName.get(n.name)) === key(full) &&
            Object.keys(n).every(k => ['name','kind','parent'].includes(k))) return aliases.get(n.name);
        if (typeof n.parent === 'object' && n.parent) return {new:{...n,parent:resolve(n.parent,depth+1)}};
        return full;
    }
    const out = mapReportPlaces(answer,content.deltaVocab,ref=>resolve(ref));
    // the arrival that says it is the access is at the gate, also where the reply declares its name twice
    if (access.size) out.deltas = out.deltas.map((x, i) => (access.has(answer.deltas[i]) ? { ...x, at: access.get(answer.deltas[i]) } : x));
    return out;
}

/** A journey to the dungeon may physically end in its first section. A trip only
 * to the gate, or a reserved section of an interior route, has its own endpoint. */
export function journeySection(state, go) {
    const root = go.enter?.root;
    return root && go.to === root && !go.enter.gate && !go.section &&
        trueDungeonOf(state,state.scene.at) !== root ? firstSection(state,root) : null;
}

export function firstSection(state, root) {
    return sectionsOf(state,root,1)[0] || sectionId(root,1,1);
}

/** A location claim for a specific engine section, before any node is made. */
export function sectionReport(state, root, id, ref) {
    if (!root || !id) return false;
    if (ref === id) return true;
    const n = ref?.new;
    const parent = n?.parent ?? state?.scene?.at;
    return !!state?.places?.[parent] && ['interior','site'].includes(n?.kind) &&
        trueDungeonOf(state,parent) === root;
}

/** Resolve an X receipt against the same destination/preview used by World. */
export function reportsEndpoint(state, go, endpoint, ref, content) {
    if (endpoint && samePlace(state, endpoint, ref, content)) return true;
    // Fachplan Reise/Ort/Szene §3.2 (E3): a way out (exit) reaches what it goes out into at any place of it (his search for a
    // trade on it keeps the ends of E2, §2.1)
    if (go?.relation === 'exit' && !go.search && typeof go.to === 'string') return typeof ref === 'string' ? lineage(state, ref).includes(go.to)
        : typeof ref?.new?.parent === 'string' && lineage(state, ref.new.parent).includes(go.to);
    // §3.2/§3.7 (E3, review round 2): an approach the planner chose to a building reaches what he chose at its planned end – its
    // front, or a new place within the front that is no room (World decides its side: stepsAllow)
    const end = approachEnd(state, content, go);
    if (end) return typeof ref === 'string' ? atApproachEnd(state, content, end, ref)
        : !!end.front && ref?.new?.kind !== 'interior' && typeof ref?.new?.parent === 'string' && lineage(state, ref.new.parent).includes(end.front);
    const root = go.section?.root || go.enter?.root;
    return !!root && !go.enter?.gate && (!!go.section || endpoint === firstSection(state,root)) &&
        sectionReport(state,root,endpoint,ref);
}

/**
 * Fachplan Reise/Ort/Szene §4.4 (E4a): the one normalisation of the report's places, in the parser and in World – the same
 * name is the same place (reportPlaceIdentity), a Dungeon's access is the Dungeon (I3; without its id the gate's names, the
 * fallback), and I5: a missing parent comes from the step's scope – for a way with a scope (a habitat way, a way into a Dungeon
 * from outside) the new place its confirmed end names; for his local step in a population's land the new place out there an
 * arrival of that step has him arrive at (§4.2, habitatParents). An
 * enclosing realm or region counts as missing; an explicitly other parent is never re-hung.
 */
export function reportPlaces(answer, s, rejected = [], content = null, diag = null) {
    answer = habitatParents(reportPlaceIdentity(answer, s, content, diag), s, content);
    const steps = stepsOf(s, s.last?.outcome?.auth?.gos).filter((g) => g.scope && (g.mode !== 'within' || (s.places[g.scope]?.population && lineage(s, s.scene.at).includes(g.scope))));
    if (!steps.length) return answer;
    const ends = reportedEndpoints(answer,s,null,rejected);
    const rewrite = (value) => {
        if (Array.isArray(value)) return value.map(rewrite);
        if (!value || typeof value !== 'object') return value;
        const fresh = value.new;
        if (fresh && typeof fresh === 'object' && ['site', 'wilderness', 'interior'].includes(fresh.kind)) {
            // the new place this step's confirmed arrival names (expected.<seq>.at), never another one of the reply
            const hits = steps.filter((g) => {
                const e = answer.expected?.[String(g.seq)];
                return e?.arrived === true && (norm((e.at || ends.get(String(g.seq)))?.new?.name) === norm(fresh.name) || (g.section && norm(g.section.name) === norm(fresh.name)));
            });
            if (hits.length === 1) {
                const { scope, mode } = hits[0];
                const habitat = mode === 'within';
                const parent = fresh.parent;
                const implied = parent == null || (habitat && typeof parent === 'string'
                    && ['realm', 'region'].includes(s.places[parent]?.kind) && lineage(s, scope).includes(parent));
                if ((habitat || fresh.kind === 'interior') && implied) return { ...value, new: { ...fresh, parent: scope } };
            }
        }
        return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, rewrite(v)]));
    };
    // A nested parent is still a place reference. Do not project scope into
    // arbitrary NPC, inventory or evidence fields.
    if (content?.deltaVocab && Array.isArray(answer?.deltas)) {
        const normalized = mapReportPlaces(answer,content.deltaVocab,rewrite);
        if (answer.expected) normalized.expected = Object.fromEntries(Object.entries(answer.expected).map(([seq,e]) =>
            [seq,e?.at ? {...e,at:rewrite(e.at)} : e]));
        return normalized;
    }
    return rewrite(answer);
}
/**
 * Fachplan Reise/Ort/Szene §4.2: the local step an arrival of the report belongs to – the step it names (arrive.step), the one
 * local step of the message, else its search; in a message that also has ways (gos) only his local reach or entry the report
 * gives it (arrive.step) or whose anchor it realizes (realizes = its mark): every other arrival keeps the ways' own proof.
 * One reading for World (world.js) and I5 (habitatParents). `auth`: the turn's outcome.auth; `d`: an arrive of the report.
 */
export function localStepFor(auth, d) {
    const steps = Array.isArray(auth?.local) ? auth.local : [];
    if (!steps.length) return null;
    if (!(auth.gos || []).length) {
        if (Number.isInteger(d?.step)) { const x = steps.find((g) => g.seq === d.step); if (x) return x; }
        return steps.length === 1 ? steps[0] : steps.find((g) => g.relation === 'search') || steps.at(-1);
    }
    const own = steps.filter((g) => ['reach', 'enter'].includes(g.relation));
    if (Number.isInteger(d?.step)) return own.find((g) => g.seq === d.step) || null;
    return typeof d?.realizes === 'string' ? own.find((g) => g.mark && g.mark === d.realizes) || null : null;
}

/**
 * I5 for his local step in a population's land (E4a): the new place out in the open the report has him arrive at, declared
 * without a parent or in the habitat's own realm or region (an enclosing place, not another one), lies in the habitat –
 * as for the archived habitat way (scope rule below). Only with one habitat area in the turn, and only for an arrival of
 * such a step (§4.2, localStepFor; review removal-1): the end of a way of the same message keeps its own parent.
 */
function habitatParents(answer, s, content) {
    const auth = s.last?.outcome?.auth;
    const local = (auth?.local || []).filter((x) => ['search', 'reach', 'enter', 'approach'].includes(x.relation));
    const areaOf = (x) => scopeOf(s, content, x.at || s.scene.at);
    const areas = [...new Set(local.map(areaOf).filter((a) => a.kind === 'habitat').map((a) => a.id))];
    if (areas.length !== 1 || !Array.isArray(answer?.deltas)) return answer;
    const habitat = areas[0];
    const steps = local.filter((x) => { const a = areaOf(x); return a.kind === 'habitat' && a.id === habitat; });
    const above = lineage(s, habitat).slice(1).filter((id) => ['realm', 'region'].includes(s.places[id]?.kind));
    const named = new Set(answer.deltas.filter((d) => d?.type === 'arrive' && !String(d.forced_by || '').trim() && d.at?.new && typeof d.at.new === 'object'
        && steps.includes(localStepFor(auth, d))).map((d) => norm(d.at.new.name)));
    const rewrite = (value) => {
        if (Array.isArray(value)) return value.map(rewrite);
        if (!value || typeof value !== 'object') return value;
        const n = value.new;
        if (n && typeof n === 'object' && ['site', 'wilderness'].includes(n.kind) && named.has(norm(n.name)) && (n.parent == null || above.includes(n.parent)))
            return { ...value, new: { ...n, parent: habitat } };
        return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, rewrite(v)]));
    };
    if (!content?.deltaVocab) return rewrite(answer);
    const out = mapReportPlaces(answer, content.deltaVocab, rewrite);
    if (answer.expected) out.expected = Object.fromEntries(Object.entries(answer.expected).map(([seq, e]) => [seq, e?.at ? { ...e, at: rewrite(e.at) } : e]));
    return out;
}

/**
 * Fachplan Reise/Ort/Szene §3.5, §4.4 I2/I3 (E4a, in place of the list of entrance words of User12): inside a true Dungeon, on
 * his one way to its root (the way back out to its gate), the new place the report declares as the Dungeon's (parent = the
 * root) and gives as that way's reached end is the gate – its receipt says the way arrived and names this place as where
 * (expected.<seq>.at), and it is the report's last arrival. A Dungeon's parts are the engine's sections; its way out ends at
 * its one access. `answer`: the report (normalized, reportPlaces). Null where this binds nothing.
 */
export function gateAlias(s, ref, answer = null) {
    const place = ref?.new;
    const root = typeof place?.parent === 'string' ? place.parent : null;
    if (!place?.name || !root || !s.places[root]?.dungeon?.real || trueDungeonOf(s, s.scene.at) !== root || s.scene.at === root) return null;
    const ways = (s.last?.outcome?.auth?.gos || []).filter((go) => go.to === root);
    const receipt = ways.length === 1 ? answer?.expected?.[String(ways[0].seq)] : null;
    const named = typeof receipt?.at?.new === 'string' ? receipt.at.new : receipt?.at?.new?.name;
    if (receipt?.arrived !== true || norm(named) !== norm(place.name)) return null;
    const last = (answer?.deltas || []).filter((d) => d?.type === 'arrive' && !String(d.forced_by || '').trim()).at(-1);
    return last && JSON.stringify(last.at) === JSON.stringify(ref) ? root : null;
}

const norm = (t) => String(t || '').toLowerCase().replace(/\s+/g, ' ').trim();

/**
 * May this step's report put him at `to`? One decision for every place (A2 allowedArrival): null when allowed, else
 * {why}. `fresh`: the place is new in this reply; `reached(seq)`: the reply's report says this step reached its target
 * (expected.<seq>.arrived). Dungeon ways (links, seals, gate fee, level) stay the topology's (world.js wayRefused).
 */
export function allowedArrival(s, steps, to, { fresh = false, forced = false, reached = () => false, shop = null, content = null, open = null, trade = null } = {}) {
    const no = stepsAllow(s, steps, to, { fresh, forced, reached, content, open, trade });
    if (no || forced || !shop) return no;
    // User24 (Fachplan §1, §6.2 E2: the otherShop rule, unchanged, as an end of a way): on his way to a place of the
    // settlement he set out in, another shop of it he goes into is no stop short of it (.181 P2-2 stays for a lane, a
    // square, the settlement): the narrower choice holds. `shop`: {start, open (arrive.open), content}
    const other = otherShop(s, steps, to, { fresh, ...shop });
    return other ? { why: other } : null;
}
function otherShop(s, steps, to, { fresh = false, start, open = null, content }) {
    const p = s.places[to], town = settlementOf(s, start);
    if (!p || !town || settlementOf(s, to) !== town || (p.kind === 'site' && (p.open === true || (fresh && open === true))) || !placeTrade(s, content, to)) return null;
    if (steps.some((g) => g.to && (g.to === to || lineage(s, to).includes(g.to)))) return null;
    const g = steps.find((x) => x.to && s.places[x.to] && s.places[x.to].kind !== 'settlement' && settlementOf(s, x.to) === town && !lineage(s, x.to).includes(to));
    return g ? `${placeName(s, to)} is another shop than ${placeName(s, g.to)}, where he set out for` : null;
}
function stepsAllow(s, steps, to, { fresh = false, forced = false, reached = () => false, content = null, open = null, trade = null } = {}) {
    if (forced || !steps.length || !s.places[to]) return null;
    const here = s.scene.at;
    const up = (id) => lineage(s, id);
    const p = s.places[to];
    // a room of a dungeon (or a building of rooms) he is not in: only by a step that sets out for it
    const roomElsewhere = isRoom(s, to) && dungeonOf(s, to) !== dungeonOf(s, here);
    // a site this arrival makes is on the side the reply's open mark gives it (arrive.open), else on its kind's
    const outside = (id) => (id === to && fresh && open === true && p.kind === 'site') || placeSide(s, content, id) === 'outside';
    // §3.3 (E4a): the area of its own a place lies in – a population's land (scopeOf: the habitat) or a true Dungeon – else null
    const areaApart = (id) => { const a = scopeOf(s, content, id); return a.kind === 'habitat' ? a.id : trueDungeonOf(s, id); };
    for (const g of steps) {
        if (g.mode === 'continue' && !g.to) return null; // a stored journey goes on along its own road (canon §2)
        const target = g.to || g.meant || null;
        // Fachplan Reise/Ort/Szene §3.2 (E3): an approach the planner chose to a place he knows (and is not inside of) goes up
        // to it, never into it: the place out in the open it opens onto is where it stops (§3.5/2, V6) – where his way passes
        // it: from inside the building the place belongs to he stays where he is; a true Dungeon's gate keeps its own step
        if (g.relation === 'approach' && !g.enter?.root && target === to && !outside(to) && !up(here).includes(to)) {
            const front = approachFront(s, content, to, here, outside);
            // .286: his own limit (the relation the planner chose for his words) stays binding under the open authority (world.js opensEnd)
            return { why: `he went up to ${p.name}; going in is not this step`, cls: 'limit', own: true, ...(front && front !== here ? { gate: front } : {}) };
        }
        // §3.2/§3.7 (review round 2): its planned end – the front, or a place out in the open within it (the street at its door) –
        // is where it ends as he chose, whatever its receipt says; a stop short of the front stays one (below)
        if (target && target !== to && atApproachEnd(s, content, approachEnd(s, content, g, here), to, { outside: outside(to) }) && to !== here) return null;
        if (target === to || (g.stop && g.stop === to)) return null;
        // §3.2 exit (E3): out into his surroundings – a place around him up to the one he goes out into, or a place out in the
        // open of that one; never into another building or room, except a business his search for a trade finds (below)
        if (g.relation === 'exit' && target) {
            // E4a (§3.3, in place of the trade walk's own check of before): a place in a true Dungeon or in a population's land is
            // another area than the one he goes out into – never an end of his way out with his search (no business, no find of it
            // there), nor an inside of it; within that place it is the cut out there, as for any other place he did not go out to
            // (below), beyond it no end at all. His plain way out ends out in the open of that place as in E3 (review parity-1:
            // the open yard of a population, a Dungeon's gate in the town – reaching a gate is not going in)
            const apart = (!!g.search || !outside(to)) && !up(here).includes(to) && !!areaApart(to) && areaApart(to) !== areaApart(target);
            if (!apart && ((up(here).includes(to) && up(to).includes(target)) || (up(to).includes(target) && outside(to)))) return null;
            // E4a (§3.2 exit with search, R1, N2, P1; replaces the trade walk's end of before, world.js tradeWalkEnd): a business
            // of the place he went out into is an end too where the report has him arrive in it (X rule §3.6/1: an arrive at a
            // building only when he is inside it) – any business, open now (`trade`, World: the report's P1 evidence and the
            // opening of its trade); any other place inside it, or one without that reading, is the cut out there (§3.5/2)
            if (!apart && g.search && up(to).includes(target)) {
                const no = trade ? trade(to, g) : { why: `${p.name} is no end of his way out`, cls: 'way' };
                return no ? { ...no, gate: target } : null;
            }
            // §3.5/2 ("bei exit die Siedlung", V6): another building or room of the place he went out into is no end of his way
            // out, the place itself is: World books the cut there, as at an approach's front (E4a: so too for another area in it)
            if (up(to).includes(target) && !up(here).includes(to)) return apart
                ? { why: `${p.name} lies in another area than ${s.places[target]?.name || 'the place around him'}, where he went out`, cls: 'area', gate: target }
                : { why: `he went out into ${s.places[target]?.name || 'the place around him'}; going into ${p.name} is not this step`, cls: 'way', gate: target };
            continue;
        }
        if (g.mode === 'within') {
            // a local hunt exploration: the habitat and its parts, never an independent place beside it
            if (g.scope && (to === g.scope || up(to).includes(g.scope))) return null;
            continue;
        }
        if (g.enter && dungeonOf(s, to) === g.enter.dungeon) {
            // gate arrival is not being inside: a step to the gate from outside ends at the gate
            if (g.enter.gate && to !== g.enter.root) return { why: `he set out for the gate of ${s.places[g.enter.root].name}; going in is his next step`, gate: g.enter.root };
            return null; // a part of the dungeon he goes on in or set out for: its way is the topology's
        }
        if (roomElsewhere) continue;
        if (target) {
            // on the way there: the road of the land, the town before its hall; a part of the place he set out for
            if (up(target).includes(to) && !isRoom(s, to)) return null;
            if (p.kind === 'realm' && (up(here).includes(to) || up(target).includes(to))) return null;
            if (s.places[target].kind === 'settlement' && up(to).includes(target) && p.kind !== 'interior') return null;
            if (fresh && up(to).includes(target)) return null;
            if (fresh && p.kind === 'settlement' && label(s.places[target].name).startsWith(`${label(p.name)} `)) return null;
            // a stop short of it the report gives as such (the target not reached: .181 P2-2), on the way there: in the
            // town he is in or the target's, or out in the land between (control review of .190, R5: never a stop in a
            // third town); a scope is no destination: "reached" at another place of the same town or realm is not
            if (!reached(g.seq) && onTheWay(s, here, target, to)) return null;
            continue;
        }
        // a step to a place not known yet: the one new place it establishes inside its scope, or the known place the
        // reply's confirmed report names for his words (the narrated arrival is the only evidence of which it was)
        if (!fresh || !g.scope || up(to).includes(g.scope)) return null;
    }
    if (roomElsewhere) return { why: `${p.name} lies in ${s.places[dungeonOf(s, to)].name}, where he did not set out for` };
    return { why: `${p.name} is not where his step goes (${steps.map((g) => (g.to ? s.places[g.to]?.name || g.to : g.newName || g.name || 'his way')).join(', ')})` };
}
const label = (t) => norm(t).replace(/^the /, '');
/** Is `to` on the way from here to the target: in either's town, or out in either's realm (never inside a third town)? */
function onTheWay(s, here, target, to) {
    const town = settlementOf(s, to);
    if (town) return town === settlementOf(s, here) || town === settlementOf(s, target);
    const realm = realmOf(s, to);
    return !!realm && (realm === realmOf(s, here) || realm === realmOf(s, target));
}


// ------------------------------------------------------------------------------------------------ local steps (E1)
// Fachplan Reise/Ort/Szene §3.1–3.5 (main 1a055b4e): a local step (outcome.auth.local) is his choice of something of
// the area he is in – a standpoint he walks up to (approach), the search of the area (search). Its area is an upper
// bound, never a permission. Which ends a step may take is decided here, once, from the step and the place book; the
// narrator's line, the world's take-over and the turn end read the same decision.

/**
 * §3.5 The side of a place: 'inside' (a room, a part of a Dungeon, a building) or 'outside' (open ground, a square, a
 * site out on the land, a settlement, a realm, a Dungeon's gate). In a settlement the existing reading of the place
 * (settlement.js townExposure: a street, an open place, a building); a site nothing marks is a building there (a shop,
 * a hall), out on the land a site in the open (a den's mouth, a ford, a ruin).
 */
export function placeSide(s, content, id) {
    const p = s.places?.[id];
    if (!p) return null;
    if (p.kind === 'interior' || isRoom(s, id)) return 'inside';
    if (p.kind !== 'site') return 'outside';
    if (settlementOf(s, id)) {
        const exposure = content ? townExposure(s, content, id) : null;
        if (exposure) return exposure === 'inside' ? 'inside' : 'outside';
        return p.open === true || (p.tags || []).includes('open') ? 'outside' : 'inside';
    }
    return p.open === false ? 'inside' : 'outside';
}

/**
 * .190 (G2): an open way he knows from one place to another, through known rooms – over the recorded ways (links) that can
 * be taken from their end and that no active obstacle bars (a bounded search). Moved here from world.js with .286
 * (GPT-286-01) to serve thresholdBar.
 */
export function openWay(s, from, to) {
    const seen = new Set([from]);
    const queue = [from];
    while (queue.length && seen.size < 64) {
        const cur = queue.shift();
        for (const l of linksAt(s, cur)) {
            if (!goesFrom(l, cur) || blockerOf(s, l)) continue;
            const next = otherEnd(l, cur);
            if (next === to) return true;
            if (!seen.has(next)) { seen.add(next); queue.push(next); }
        }
    }
    return false;
}

/**
 * Fachplan Reise/Ort/Szene §3.5/§4.6.2 (E2) – outside a Dungeon, the barred threshold on his way from `from` into `to`, the
 * rule of world.js wayRefused moved here unchanged with .286 (GPT-286-01) so that the planner path reads it too: a place
 * inside a building he is not in is reached through its threshold – a barred way into it, or into a part of it on the way in,
 * bars every place behind it (also a room a reply makes there); a threshold barred from outside (the slab at a den's mouth)
 * is a way out of that outside place into its inside, from its inside his way out. An open way round from where he can
 * start goes. Returns {bar: the obstacle, link: the barred way, id: the place it bars} or null.
 */
export function thresholdBar(s, content, from, to) {
    if (to === from) return null;
    const mine = new Set(lineage(s, from));
    const chain = lineage(s, to).filter((x) => x !== to && !mine.has(x) && placeSide(s, content, x) === 'inside').reverse();
    // the way in starts where the building opens onto open ground (the den's mouth below the road: no link, an open front)
    const entry = chain.length ? s.places[chain[0]]?.parent : null;
    const starts = [from, ...(entry && entry !== from && placeSide(s, content, entry) === 'outside' ? [entry] : [])];
    for (const id of chain) {
        // a way into it from outside it; a way from one of its own rooms is no way in (a blocked inner passage bars
        // only the room behind it)
        const ways = linksAt(s, id).filter((l) => goesFrom(l, otherEnd(l, id)) && !lineage(s, otherEnd(l, id)).includes(id));
        const blocked = ways.filter((l) => blockerOf(s, l));
        const bar = blocked.length && !starts.some((x) => openWay(s, x, id)) ? blockerOf(s, blocked[0]) : null;
        if (bar) return { bar, link: blocked[0], id };
    }
    // .190 (D1b): in a building no longer explored room by room, a way nobody showed is no refusal; a room a known way
    // into which is blocked is reached only by an open way from where he is (review of .190, G2)
    const inside = (x) => mine.has(x) || (placeSide(s, content, from) === 'inside' && openWay(s, from, x));
    const ways = linksAt(s, to).filter((l) => goesFrom(l, otherEnd(l, to))
        && !(placeSide(s, content, to) === 'outside' && placeSide(s, content, otherEnd(l, to)) === 'inside' && !inside(otherEnd(l, to))));
    const blocked = ways.filter((l) => blockerOf(s, l));
    const bar = blocked.length && !openWay(s, from, to) ? blockerOf(s, blocked[0]) : null;
    return bar ? { bar, link: blocked[0], id: to } : null;
}

/**
 * §3.3 The area of a local step from where he stands: a true Dungeon (only a standpoint), the land of a population
 * (the habitat with all its parts), a building of a settlement (its own standpoints), the settlement around open
 * ground, or free land (where he is and new places out in the open of the same realm).
 * @returns {{kind: 'dungeon'|'habitat'|'building'|'settlement'|'land', id: string, realm: string|null}}
 */
export function scopeOf(s, content, at = s.scene?.at) {
    const realm = realmOf(s, at);
    if (dungeonOf(s, at)) return { kind: 'dungeon', id: at, realm };
    const habitat = lineage(s, at).find((id) => s.places[id]?.population);
    if (habitat) return { kind: 'habitat', id: habitat, realm };
    const town = settlementOf(s, at);
    // a building is the whole building he is in (its rooms with it): the outermost place inside below the settlement
    const building = town && at !== town && placeSide(s, content, at) === 'inside'
        ? lineage(s, at).filter((id) => id !== town && settlementOf(s, id) === town && placeSide(s, content, id) === 'inside').at(-1) : null;
    if (town) return building ? { kind: 'building', id: building, realm } : { kind: 'settlement', id: town, realm };
    return { kind: 'land', id: at, realm };
}

/**
 * .287 (GPT-U26-05): how a place stands to where he is – one reading for the World's meeting someone again (world.js
 * nearHere) and for the scene a report gives a step (world.js inScene). null: unrelated, or a whole settlement, region or
 * realm (never a meeting point, never a scene); else {dir: 'same'|'above'|'below', scene}. `scene`: both lie in one
 * contiguous scene out in the open – the place itself, or an enclosing place out in the open he stands in with no threshold,
 * district, settlement or true Dungeon between (the verge around the culvert he stands at). Never a place below him (a spot
 * he has not reached), a room, a building, a Dungeon's part or a sibling. It moves no one: it says where the reply's scene
 * is, not where he goes or stands.
 */
export function sceneRelation(s, content, id, here = s.scene?.at) {
    const p = typeof id === 'string' ? s.places?.[id] : null;
    if (!p || !here || !s.places?.[here]) return null;
    if (id === here) return { dir: 'same', scene: true };
    if (['settlement', 'region', 'realm'].includes(p.kind)) return null;
    const chain = lineage(s, here);
    const up = chain.indexOf(id);
    if (up < 0) return lineage(s, id).includes(here) ? { dir: 'below', scene: false } : null;
    const open = chain.slice(0, up + 1).every((x) => placeSide(s, content, x) === 'outside'
        && !['settlement', 'district', 'region', 'realm'].includes(s.places[x]?.kind) && !trueDungeonOf(s, x));
    return { dir: 'above', scene: open };
}

/**
 * .287 (GPT-U26-07): his reach (no entry) to an anchor shown in the scene he is in – the drag marks at the culvert of the verge
 * he walks along – is reached where he is, as a reach to a focus no sign identifies (§3.2): a report that gives no place for
 * it leaves him at his place with the anchor as his standpoint, and the anchor stays one (a later step or report may still
 * make it a place). A way into it (enter), an anchor below him or elsewhere keeps its arrival.
 */
export function standsAtMark(s, content, step) {
    if (!step?.mark || step.relation !== 'reach') return false;
    const t = s.threads?.[step.mark];
    const at = t ? t.recall_at || t.at : null;
    return typeof at === 'string' && !!sceneRelation(s, content, at, step.at || s.scene?.at)?.scene;
}

/**
 * Is a place (an id) within a step's area? A known place elsewhere, another settlement, a Dungeon's part or a room
 * of another building is not. On free land (§3.3) the area is where he is (and what lies in it) and a place out in the
 * open of the same realm that this reply makes (`fresh`), never a known place elsewhere.
 */
export function inScope(s, scope, id, { fresh = false } = {}) {
    if (!scope || !id || !s.places?.[id]) return false;
    const line = lineage(s, id);
    switch (scope.kind) {
        case 'dungeon': return id === scope.id;
        case 'habitat': return line.includes(scope.id) && !trueDungeonOf(s, id);
        case 'building': return line.includes(scope.id);
        case 'settlement': return settlementOf(s, id) === scope.id && !trueDungeonOf(s, id);
        case 'land': return line.includes(scope.id) || (fresh && realmOf(s, id) === scope.realm && !settlementOf(s, id) && !dungeonOf(s, id)
            && (s.places[id].parent === scope.id || s.places[id].parent === scope.realm));
        default: return false;
    }
}

const SHORT = 4;
const FUNCTION_WORDS = new Set(['from', 'into', 'onto', 'over', 'under', 'with', 'toward', 'towards', 'near', 'past', 'along', 'there', 'their', 'this', 'that', 'where', 'some', 'what']);
const words = (t) => new Set(normText(String(t || '')).split(/[^a-z0-9]+/).map((w) => w.replace(/'s$/, '')).filter((w) => w.length >= SHORT && !FUNCTION_WORDS.has(w)));
const has = (x, w) => x.has(w) || x.has(w.replace(/s$/, '')) || x.has(`${w}s`);
/** Do two short texts speak of the same thing (a content word in common)? Never a reading of a meaning. */
export function relatesTo(a, b) {
    const x = words(a);
    for (const w of words(b)) if (has(x, w)) return true;
    return false;
}
/**
 * Does a text name nothing but what another shows (every content word of `focus` in `text`)? His words for a standpoint
 * bind the one sign of the area only so: "the den mouth upslope" is what the sign showed, "the dead wolf" beside it is
 * not (one shared word is no binding, GPT-Abschlussprüfung R3). Words without content ("it", "there") name nothing else.
 */
export function covers(focus, text) {
    const x = words(text);
    return [...words(focus)].every((w) => has(x, w));
}
/**
 * Do his words name this place (§3.2: the settlement end of an approach of the form of before in localEnd, never a
 * substitute, R3/T12)? Every content word of his focus in its name (covers); a focus without one ("the inn", "the bar",
 * "over there") names a place only where it stands in its name as it is, articles aside – the reading of the continuation
 * adapter until E4a (has(label, focus)) – never every place of the area, as covers would (review removal-2).
 */
export function namesPlace(focus, name) {
    if (words(focus).size) return covers(focus, name);
    const bare = (t) => normText(String(t || '')).replace(/[^\p{L}\p{N}']+/gu, ' ').trim().replace(/^(?:a|an|the|my) /, '');
    return !!bare(focus) && ` ${bare(name)} `.includes(` ${bare(focus)} `);
}

/** §3.4 The anchors of the area: open signs (threads of kind sign) found there that no place has realized yet. */
export function marksOf(s, content, at = s.scene?.at) {
    const scope = scopeOf(s, content, at);
    if (scope.kind === 'dungeon') return []; // a Dungeon's ways are its topology's: a sign there is no place to realize
    const realized = new Set(Object.values(s.places || {}).map((p) => p.realizes).filter(Boolean));
    return Object.values(s.threads || {}).filter((t) => t.kind === 'sign' && t.status === 'open' && !realized.has(t.id)
        && typeof (t.recall_at || t.at) === 'string' && s.places[t.recall_at || t.at]
        && (scope.kind === 'land' ? (t.recall_at || t.at) === scope.id : inScope(s, scope, t.recall_at || t.at)));
}

/** The place an anchor led to, once a place realized it. */
export const realizedBy = (s, mark) => Object.values(s.places || {}).find((p) => p.realizes === mark)?.id || null;

/**
 * The anchor a local step goes to: the planner's `mark` (an open anchor of the area), else the one open anchor of the
 * area – but never against a focus that names something else (GPT-Abschlussprüfung, R3 note): his words for the
 * standpoint and the anchor's text (or the place the reply names) speak of the same thing.
 */
export function boundMark(s, content, step, named = null) {
    const marks = marksOf(s, content, step.at);
    if (step.mark) return marks.find((t) => t.id === step.mark)?.id || null;
    if (marks.length !== 1) return null;
    const t = marks[0];
    // a search binds what it found to the one sign only when the place it names is what the sign showed
    if (step.relation === 'search') return named && relatesTo(named, t.text) ? t.id : null;
    // an approach binds it when his words name nothing but it; the name the reply gives a place never binds against them
    return !step.focus || covers(step.focus, t.text) ? t.id : null;
}

/**
 * §3.2/§3.3 exit (E3): the place he goes out into from `at` – a Dungeon's gate from its parts (the way back is its
 * topology's), else the nearest place around him out in the open (the street or settlement around a building, the mouth
 * before a den, the land around a hut); null where nothing but the land lies around him.
 */
export function exitOf(s, content, at = s.scene?.at) {
    const root = trueDungeonOf(s, at);
    if (root && root !== at) return root;
    return lineage(s, at).slice(1).find((id) => placeSide(s, content, id) === 'outside' && !['realm', 'region'].includes(s.places[id]?.kind)) || null;
}

/**
 * §3.5/2 (V6, E3): where an approach to a known place he is not inside of stops – the place out in the open it opens onto,
 * where his way passes it; null where the building he is in holds it (he stays where he is). One reading for the cut
 * (stepsAllow) and the line that names it (commands.js).
 */
export function approachFront(s, content, to, here = s.scene?.at, outside = (id) => placeSide(s, content, id) === 'outside') {
    const mine = lineage(s, here);
    const chain = lineage(s, to).slice(1);
    const edge = chain.findIndex((id) => outside(id) && !['realm', 'region'].includes(s.places[id]?.kind));
    return edge >= 0 && !chain.slice(0, edge).some((id) => mine.includes(id)) ? chain[edge] : null;
}

/**
 * §3.2/§3.7 (E3, review round 2): the planned end of an approach the planner chose to a place he knows that is no place out in
 * the open and that he is not inside of (a building) – {front, here}: its front (approachFront), where the line has him stand at
 * its door; with no front (the building he is in holds it) where he is. null for every other step. One reading for the cut, the
 * receipt (extract.js), the crediting and the turn end (world.js).
 */
export function approachEnd(s, content, g, here = s?.scene?.at) {
    if (g?.relation !== 'approach' || g.enter?.root || typeof g.to !== 'string' || !s?.places?.[g.to]
        || placeSide(s, content, g.to) === 'outside' || lineage(s, here).includes(g.to)) return null;
    return { front: approachFront(s, content, g.to, here), here };
}
/** Is `id` that planned end: its front, a place out in the open within the front (the street at its door), else where he is? */
export function atApproachEnd(s, content, end, id, { outside = placeSide(s, content, id) === 'outside' } = {}) {
    if (!end || !id) return false;
    if (!end.front) return id === end.here;
    // integration of the second review (L10: naming and granularity are never alone a reason): a street an earlier report made
    // is as much out in the front as one this report makes
    return id === end.front || (outside && lineage(s, id).includes(end.front));
}

/**
 * §3.2 May this local step end at `to` (a place id; `fresh`: made by this reply's report)? null when it may, else
 * {why, cls}. cls (L10): 'limit' (his own limit: a standpoint, not inside), 'chosen' (another than the chosen place),
 * 'area' (beyond the area of the step), 'identity' (a place not bound to anything he chose).
 * `realizes`: the anchor the reply says this new place is (X arrive.realizes), `named`: its name in the report.
 */
export function localEnd(s, content, step, to, { fresh = false, realizes = null, named = null, open = false, parentFresh = false, marked = false } = {}) {
    const p = s.places?.[to];
    if (!p) return { why: 'the place is unclear', cls: 'identity' };
    const here = step.at || s.scene.at;
    if (to === here) return null; // where he is: a standpoint
    // the place around him is no standpoint of it: within the area it is one of its places (below), beyond it another area
    const scope = scopeOf(s, content, here);
    // a site this arrival makes is on the side the reply's open mark gives it (§3.6, arrive.open; the caller says so)
    const side = open && fresh && p.kind === 'site' ? 'outside' : placeSide(s, content, to);
    // E4a (E1 deviation 3, until E4b; in place of the continuation adapter's limits for an approach): an approach of the form
    // of before (no relation the planner chose) in a building or on open ground of a settlement may end at a place of that
    // settlement his words name – the LOCAL APPROACH line's promise (commands.js, settlementArea) – never at the settlement
    // itself, an interior or a room, nor in a Dungeon or a population's land (settlementArea of the place, §3.3)
    const archivedTown = step.relation === 'approach' && !step.chosen ? settlementArea(s, content, here) : null;
    if (archivedTown && to !== archivedTown && p.kind !== 'interior' && settlementArea(s, content, to) === archivedTown
        && step.focus && namesPlace(step.focus, p.name)) return null;
    // E3 (§3.2, L9): a way he chose to something he names from inside a building (reach, enter) may also end out in the open of
    // the settlement around it, where his way out leads – as his approach could until E3 (.282 B03/C05); never inside another.
    // §3.3 (the area of a step in a building is the building): only at the place his own words name (the old well behind the
    // hall), never at another place out there instead (R3, T12: no substitute)
    const town = ['reach', 'enter'].includes(step.relation) && scope.kind === 'building' ? settlementOf(s, here) : null;
    const outward = !!town && side === 'outside' && inScope(s, { kind: 'settlement', id: town, realm: scope.realm }, to, { fresh })
        && !!step.focus && covers(step.focus, p.name);
    if (!outward && !inScope(s, scope, to, { fresh })) return { why: `${p.name} lies beyond ${scope.kind === 'land' ? 'the place he is at' : s.places[scope.id]?.name || 'this area'}, which ${step.relation === 'search' ? 'his search' : 'his way'} does not leave`, cls: 'area' };
    const mark = boundMark(s, content, step, named);
    // the anchor his step chose by its mark leads to the place it became, also where an earlier arrival of this report made
    // that place (§3.4: once realized it is no open anchor any more)
    const realizedHere = (step.mark && realizedBy(s, step.mark)) || (mark ? realizedBy(s, mark) : null);
    if (step.relation === 'approach') {
        if (side === 'inside') return { why: `he went up to ${step.focus || 'it'}; going inside is not this step`, cls: 'limit' };
        if (realizedHere && realizedHere === to) return null; // back to the place the anchor led to
        // back to a place a sign of the area became, by his words for it (the old den mouth among newer signs, §10.3 T5)
        if (!fresh && side === 'outside' && p.realizes && step.focus && (covers(step.focus, p.name) || covers(step.focus, s.threads?.[p.realizes]?.text))) return null;
        if (fresh && mark && !realizedHere && (!realizes || realizes === mark)) return null; // the anchor's place, found now
        return { why: `${p.name} is not the place he went up to`, cls: fresh ? 'identity' : 'chosen' };
    }
    if (step.relation === 'search') {
        if (side === 'inside') return { why: `${p.name} is inside a building; his search finds it, it does not take him in`, cls: 'chosen' };
        return null;
    }
    if (step.relation === 'reach' || step.relation === 'enter') {
        // §3.2 reach/enter (E3): the anchor his step goes to (the planner's mark, else the one open anchor his words name) is an
        // identified target: its place out in the open – found now or the place it became – and the inside directly behind
        // that place's threshold, the way in being World's (wayRefused); for enter its outside is the halt before it. A focus
        // nothing identifies is reached out in the open only, a new place of the area (R3, one per step: R4 in World): never an
        // inside it did not identify (the back room instead of the counter), never another place as a substitute
        const found = !realizedHere && !!mark && (!realizes || realizes === mark);
        // §3.4 (review round 2): the place the report says realizes his step's own anchor (`marked`: arrive.realizes = its mark) is
        // the anchor's place – new, or one that stands bound to nothing (made by an earlier report), out in the open or inside, the
        // way in being World's (wayRefused); bound once (§3.4), never against another anchor (T5)
        if (marked && step.mark && (p.realizes === step.mark || (found && !p.realizes))) return null;
        if (side === 'outside') {
            if (realizedHere === to || (fresh && found)) return null;
            if (!fresh && p.realizes && step.focus && (covers(step.focus, p.name) || covers(step.focus, s.threads?.[p.realizes]?.text))) return null;
            if (fresh && !mark) return null;
            return { why: `${p.name} is not the place he went to`, cls: fresh ? 'identity' : 'chosen' };
        }
        const front = p.parent;
        if (front && (front === realizedHere || (found && parentFresh && placeSide(s, content, front) === 'outside'))) return null;
        // an inside where his way went to an identified anchor is one past his limit (up to it, in through its own way), never
        // another place than he chose; the inside of a focus nothing identifies is (the back room instead of the counter)
        return { why: `${p.name} is inside, not where his way went${step.focus ? ` (${String(step.focus).slice(0, 80)})` : ''}`, cls: mark || realizedHere ? 'limit' : 'chosen' };
    }
    return { why: `${p.name} is not where his step goes`, cls: 'chosen' };
}

/**
 * Fachplan Reise/Ort/Szene §4.6/6 (E3): the evidence a step the planner bound to a prerequisite (after) or to a guide (guide)
 * needs for its arrival – the report quotes the prerequisite (arrive.after) as the reply tells it, not after the arrival's own
 * words (whether it is what he waited for is the extractor's reading, §3.6: the engine checks the quote and its order, never
 * shared words); the guide (an id, resolved when the step was authorized) is among those who arrive with him (`going`: the ids
 * of arrive.with who are with him). null when the arrival may stand, else {why, cls: 'condition'}. The step is met once one
 * arrival of it carried this evidence (World, the step's later arrivals of the same report).
 */
export function stepCondition(s, step, d, prose = '', going = [], label = (id) => s.entities?.[id]?.name || 'his guide') {
    if (step?.guide && !going.includes(step.guide))
        return { why: `he went only with ${label(step.guide)} leading him, who does not go with him in this reply`, cls: 'condition' };
    if (step?.after) {
        const proof = normText(d?.after || '');
        const story = normText(prose), first = proof ? story.indexOf(proof) : -1;
        const arrival = d?.evidence ? normText(d.evidence) : '', last = arrival ? story.indexOf(arrival) : -1;
        if (first < 0 || !narratedEvent(prose, d.after).ok || (last >= 0 && first > last + arrival.length))
            return { why: `he waited for ${String(step.after).slice(0, 80)} before going, which the reply does not show happen first`, cls: 'condition' };
    }
    return null;
}
