// Patch 7.2B: identity resolution for the references of a world delta (hostile, intent, aware, position). Pure: it reads
// the state and the refs this answer introduced and returns who a reference means; it emits nothing. The World applier
// (src/v4/world.js) acts on the result.
//
// Who a group's reference means is a question of cardinality, not of naming. The group's name (entity.group) is who they
// are; it says nothing of how many of them do a thing. The extractor says that in a structured field (scope), and the
// engine checks it against the state; a group's ref alone no longer makes every member act (live Glimmerdeep: one
// scarred beetle lunged, the extractor wrote the swarm's ref, and eleven beetles joined the fight).
import { normText } from '../util.js';
import { numbersIn } from '../economy.js';
import { isGroup, GROUP_WORDS } from '../delta.js';
import { statusOf, knows, PC_LOOK_FACT } from '../knowledge.js';
import { namesKind } from './domain.js';

// words of a group reference that say how many or which, never who ("the", "all", "the rest of")
export const QUANT = new Set(['the', 'all', 'both', 'those', 'these', 'of', 'whole', 'entire', 'rest', 'remaining', 'other', 'others']);

const wordsOf = (k) => k.replace(/[_.]+/g, ' ').split(' ').filter((w) => w && !QUANT.has(w) && !numbersIn(w).size);

/**
 * The living creatures here a group reference names as a whole, or null when it names no one group: the group by its
 * ref (creature.new count > 1, this answer's `groups` or an earlier answer's entity.group), or a plural kind or a
 * collective ("the wolves", "the pack") by the creatures here it names, when they are one group. A number the reference
 * gives must be theirs ("two wolves" of four is no one in particular: null). A ref this answer or the state holds as one
 * entity is never a group.
 * @param {object} s state
 * @param {object} content
 * @param {string} ref
 * @param {{groups?: Map<string, string[]>, refs?: Map<string, string>}} known this answer's refs
 * @returns {string[]|null}
 */
export function groupMembers(s, content, ref, { groups = new Map(), refs = new Map() } = {}) {
    if (typeof ref !== 'string') return null;
    const k = normText(ref);
    if (groups.has(k)) return groups.get(k);
    if (refs.has(k) || s.entities[ref]) return null;
    const words = wordsOf(k);
    const bare = words.join(' ');
    // review of c.6.6.12: a group the story showed as no foe (threat false) is still that group; whether it may turn on
    // him is the World Envelope's to decide for each (hostile), never the reference's
    const here = s.scene.present.filter((id) => s.entities[id]?.kind === 'creature' && statusOf(s, id) !== 'dead');
    let ids = here.filter((id) => [k, bare].includes(s.entities[id].group));
    if (!ids.length && bare && isGroup(content, bare)) {
        const kind = words.filter((w) => !GROUP_WORDS.has(w)).join(' ');
        ids = kind ? here.filter((id) => namesKind(kind, s.entities[id].species || '', content.anchors.get(s.entities[id].anchor || s.entities[id].profile?.anchor)))
            : here.filter((id) => s.entities[id].group);
        // a kind or a collective over two groups ("the wolves" with the quarry pack and the eastern pair here) is no one
        // in particular: as an unknown name
        if (new Set(ids.map((id) => s.entities[id].group || id)).size > 1) ids = [];
    }
    const said = [...numbersIn(k)];
    if (!ids.length || (said.length && !said.includes(ids.length))) return null;
    return ids;
}

/** A plural kind or a collective that names no one group here ("the wolves" over two packs, "three of the beetles"). */
export function groupWords(s, content, ref, { refs = new Map() } = {}) {
    if (typeof ref !== 'string' || refs.has(normText(ref)) || s.entities[ref]) return false;
    const bare = wordsOf(normText(ref)).join(' ');
    return !!bare && isGroup(content, bare);
}

/**
 * Who a reference of a delta means, with the cardinality the extractor gave it:
 *   single   one entity (its own handle, a name, a ref of this answer): ids = [it]
 *   all      every living member of one group here, because the delta says the whole group does it (scope "all")
 *   unclear  a group, or a part of it, the engine cannot tell apart: no one ("three of the twelve", scope "part", a
 *            group's ref without a scope, a kind over two groups, an evidence quote the reply does not hold or that
 *            counts another number of them)
 * A list of handles (A, C and F) is a list of singles: the subset is the delta's own list.
 * The evidence quote is checked only for what can be checked: that the reply holds it, and that a number it states is
 * the group's. It is no proof that the whole group acts; that judgement is the extractor's (scope).
 * @param {{scope?: 'all'|'part'|null, evidence?: string|null, prose?: string, groups?: Map, refs?: Map, single: (ref: string) => any}} o
 * @returns {{kind: 'single'|'all'|'unclear', ids: any[], why?: string, group?: string[]}}
 */
export function resolveRef(s, content, ref, { scope = null, evidence = null, prose = '', groups, refs, single }) {
    const members = groupMembers(s, content, ref, { groups, refs });
    if (!members) {
        if (groupWords(s, content, ref, { refs })) return { kind: 'unclear', ids: [], why: `"${String(ref).slice(0, 60)}" names no one group here, or not which of them` };
        return { kind: 'single', ids: [single(ref)] };
    }
    if (members.length === 1) return { kind: 'single', ids: members };
    if (scope !== 'all') {
        return { kind: 'unclear', ids: [], group: members, why: scope === 'part' ? `only some of "${String(ref).slice(0, 60)}" (${members.length}), not which` : `"${String(ref).slice(0, 60)}" names a group of ${members.length}, not that all of it does this` };
    }
    if (typeof evidence === 'string' && evidence.trim()) {
        const flat = (x) => normText(x).replace(/[^a-z0-9]+/g, ' ').trim();
        const q = flat(evidence);
        // Patch 8.1 (§9, live 21.10.2026 10:17: "the nearer one's head came up at the sound of his boots; both watched him
        // now" joined two sentences of the reply): a quote of several clauses holds when each clause is in the reply;
        // the scope and the count are checked as before
        const clauses = String(evidence).split(/[;.!?…]+|\s[—–-]\s|—/).map(flat).filter((c) => c.split(' ').length >= 3);
        const quoted = (c) => flat(prose).includes(c);
        if (prose && !quoted(q) && !(clauses.length > 1 && clauses.every(quoted))) return { kind: 'unclear', ids: [], group: members, why: `the evidence "${evidence.slice(0, 60)}" is not in the reply` };
        // "the nearer one", "the second one's head": a pronoun, no count (Patch 8.1)
        const said = [...numbersIn(q.replace(/\b(?:the|this|that|each|every|any|which|another|other|first|second|third|last|next|\w+er|\w+est)\s+one(?:\s+s)?\b/g, ' '))];
        if (said.length && !said.includes(members.length)) return { kind: 'unclear', ids: [], group: members, why: `the evidence "${evidence.slice(0, 60)}" counts ${said.join(' or ')}, the group is ${members.length}` };
    }
    return { kind: 'all', ids: members };
}

// ------------------------------------------------------------------------------------------------ .281 Etappe 9 (F5b)
/**
 * .281 Etappe 9 (F5b Teil A; Fachplan F §3.4 1., F-P5/ENT-323, ENT-267, ENT-333): the one known person a person's name
 * means, by the place book's four outcomes (place_book.js resolvePlaceRef):
 *   {existing: id, short?: true} · {ambiguous: [ids]} · {new: name, distinct?: true} · {invalid: reason}
 * exact    the person whose whole name it is: the world's identity, as the engine binds references by name (as before);
 *          of several, the one here, else none (no person is picked by order).
 * short    a call name or surname: ONE word of the name of exactly one person Alaric has met (perspective before the
 *          match: one who saw him, knowledge f.pc.appearance, one here or of his party; never a person only told of);
 *          of several, the one here, else none. A name as written (a capital first letter), never a role word.
 * distinctFrom  the existing person the report says this one is not (person.new distinct_from): when it is the only
 *          candidate, the name is a new person of the same name (ENT-323: distinct_from and legitimate namesakes stay).
 * .281 Gegenreview 1 (ENT-323 "als Kandidaten einer belegten Rückkehr oder Referenz … nicht allein wegen
 * Namensgleichheit", ENT-333): a short name binds a met person only with a reference beyond the equal word, else it is a
 * new person of that name (a namesake: her father "Merrow", a second "Tam"):
 *   - she is here or of his party (the scene's and the party's people, listed to the models by id, as before);
 *   - returning: the report itself is a typed return of a known person (enter), by her call name or surname;
 *   - the name is the one Alaric knows her by: his known name of her, or its call name (its first word);
 *   - her call name (the first word of her name) while the world has her at this very place (entity.at): her return
 *     to where she is (Fachplan F §3.4 1.: a return is plausible there; elsewhere her person.new stays refused);
 *   a surname alone of a name he knows in full, or a word of a name he does not know of a person elsewhere, is no such
 *   reference.
 * Identity only (Kanon §2, ENT-323): nothing here writes a name, a known_name or any knowledge; which name Alaric knows
 * stays the source model's. Pure: reads the state, emits nothing.
 * @param {object} s state
 * @param {string} name the reported name
 * @param {{distinctFrom?: string|null, returning?: boolean}} [opts]
 */
export function resolvePersonRef(s, name, { distinctFrom = null, returning = false } = {}) {
    const q = normText(String(name ?? '').trim());
    if (!q) return { invalid: 'a person needs a name' };
    const people = Object.values(s.entities || {}).filter((e) => e.kind === 'npc' && e.name);
    const here = (e) => (s.scene?.present || []).includes(e.id);
    // .282 K5 (E1-B, ENT-378): distinct_from may name several known people. A new person of the name only where every
    // plausible bearer of it is excluded; one left, or several, is no new person (a question with all of them)
    const excluded = new Set((Array.isArray(distinctFrom) ? distinctFrom : [distinctFrom]).filter(Boolean));
    const pick = (hits, extra = {}) => {
        const open = hits.filter((e) => !excluded.has(e.id));
        if (!open.length) return { new: String(name).trim(), distinct: true };
        if (hits.length === 1) return { existing: hits[0].id, ...extra };
        const present = open.filter((e) => here(e));
        if (present.length === 1 && !excluded.size) return { existing: present[0].id, ...extra };
        if (present.length === 1 && open.length === 1) return { existing: present[0].id, ...extra };
        return { ambiguous: hits.map((e) => e.id), ...(excluded.size ? { remaining: open.map((e) => e.id) } : {}) };
    };
    const exact = people.filter((e) => normText(e.name) === q);
    if (exact.length) return pick(exact);
    if (!/^[a-z][a-z'’-]{2,}$/.test(q) || !/^\p{Lu}/u.test(String(name).trim())) return { new: String(name).trim() };
    const words = (n) => normText(n).split(/[^a-z'’-]+/).filter(Boolean);
    const party = (e) => !!s.party?.members?.[e.id];
    const met = (e) => here(e) || party(e) || knows(s, e.id, PC_LOOK_FACT);
    // the name Alaric knows her by (known_name: '' none yet, absent = all of it; knowledge.js playerLabel)
    const calledAs = (e) => { const k = e.known_name == null ? e.name : e.known_name; return !!k && (normText(k) === q || words(k)[0] === q); };
    const usual = (e) => !!e.at && e.at === s.scene?.at && words(e.name)[0] === q;
    const short = people.filter((e) => { const w = words(e.name); return w.length > 1 && w.includes(q) && met(e) && (here(e) || party(e) || returning || calledAs(e) || usual(e)); });
    return short.length ? pick(short, { short: true }) : { new: String(name).trim() };
}
