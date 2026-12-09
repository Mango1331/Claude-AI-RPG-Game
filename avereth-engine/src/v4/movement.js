// Location architecture .190, stage 2 (docs/LOCATION_ARCHITECTURE_190.md; plan A2 on main, GPT counter-review §A-1/A-2):
// the movement proof. The GO handler decides once what a step is – its target, its kind, the Dungeon and level it goes
// into, the scope a new place of its target lies in – and stores it on the step (outcome.auth.gos, swipe-stable). The
// parser, the World and every check read this decision; none of them works the target, the Dungeon or the scope out
// again from the reply's words.
//
// Arch-Paket 3 (§13.4.1): an authorized step arrives by default (world.js, or at command time when steps of his message
// depend on it, commands.js); its stored fields say where it goes and into what – no arrival evidence is read any more.
import { lineage, sameSettlement, settlementOf, realmOf, approachingHere } from './domain.js';
import { populationsOf } from './population.js';
import { dungeonOf, trueDungeonOf, isRoom, linksAt, goesFrom, otherEnd, blockerOf } from './dungeon.js';
import { aheadEvents, gateCheck, entryGroup } from './living.js';
import { sectionsOf, sectionId } from './sections.js';
import { placeIdentity } from './place_refs.js';
import { townExposure } from './settlement.js';
import { normText } from '../util.js';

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
    function resolve(ref, depth = 0) {
        if (!ref || typeof ref !== 'object' || Object.keys(ref).length !== 1 || depth > 2) return ref;
        const full = declared(ref);
        if (!full?.new?.name) return ref;
        const n = full.new;
        if (typeof n.parent === 'object' && n.parent) return {new:{...n,parent:resolve(n.parent,depth+1)}};
        return full;
    }
    return mapReportPlaces(answer,content.deltaVocab,ref=>resolve(ref));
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



/**
 * Fachplan Reise/Ort/Szene §4.4 (E4a): the one normalisation of the report's places, in the parser and in World – the same
 * name is the same place (reportPlaceIdentity), and I5: a missing parent of the new place the report has him be at
 * (place.reported alaric_here, Arch-Paket 3) comes from the scope of his one habitat way (go.within) – an enclosing realm or
 * region counts as missing; an explicitly other parent is never re-hung.
 */
export function reportPlaces(answer, s, rejected = [], content = null, diag = null) {
    // Arch-Paket 3: no habitat way (go.within) and no population place any more – a new place the report has him be at
    // (place.reported alaric_here) keeps the parent it gives; open land in a hunting area is placed by place_refs.js
    return reportPlaceIdentity(answer, s, content, diag);
}



const norm = (t) => String(t || '').toLowerCase().replace(/\s+/g, ' ').trim();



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
 * §3.3 The area of a local step from where he stands: a true Dungeon (only a standpoint), the land of a population
 * (the habitat with all its parts), a building of a settlement (its own standpoints), the settlement around open
 * ground, or free land (where he is and new places out in the open of the same realm).
 * @returns {{kind: 'dungeon'|'habitat'|'building'|'settlement'|'land', id: string, realm: string|null}}
 */
export function scopeOf(s, content, at = s.scene?.at) {
    const realm = realmOf(s, at);
    if (dungeonOf(s, at)) return { kind: 'dungeon', id: at, realm };
    // Arch-Paket 3 (§13.4.5): a hunting land is an area with populations (population.js)
    const habitat = lineage(s, at).find((id) => populationsOf(s, id).length);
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



