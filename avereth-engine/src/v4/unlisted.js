import { mintGear } from '../gear.js';
// Arch-Paket 4 (Fachplan §13.6, P4-R): the restoration of a missing action possibility. When the target of his action
// (a person, creature, thing or place a command needs) has no catalog id, the planner – in its one ordinary call, no
// extra one – reads the end of the last reply and gives on that command unlisted {kind, name, here}: whether it is in the
// scene now is the model's reading. The engine checks state and identity only, BEFORE the command's own handler, and
// what it books here (a presence, a creation) are events of the player turn's command phase: swipe-, edit- and
// reload-safe like every command event. It never weakens a handler's own checks (presence for trade, custody, price,
// funds, consent): it only restores presence or existence before them.
//
//   one existing candidate (by name; by role when exactly one known candidate of it fits) and here:true -> present now
//   an existing candidate who is dead                                                                  -> "X is dead"
//   an existing candidate absent (reported away, a party member waiting elsewhere, his own way) and
//   here:false, or a party member waiting elsewhere at all                           -> "X is not here (last: …)"
//   an existing candidate reported away and here:true                    -> present now, the absence ends
//   several existing candidates of the role (present or not)                   -> a question with their names
//   no candidate, here:true and the head noun in the end of the last reply     -> created (a creature with the values of
//       its area, a person with the home of a place-bound role, an ordinary thing on the ground)
//   here:false, or the head noun not in it                                     -> "Not in the scene. Describe it more
//       precisely or swipe the last reply."
//
// Home alone never sets presence. A contract's thing (anchors.js, its reserved id) never comes from here: found, it is in
// the catalog by its id; not found, nothing is made and nothing stands in for it. In a true Dungeon a known creature is
// set present only as one he left standing there (living.js witnessedOccupants); nothing is created there (its contents
// are the engine's). A GO keeps its own destination handling (place_book.js resolvePlaceRef, the arrival): a place needs
// no presence, so an unlisted place is carried on the go and decided there.
import { normText, slug } from '../util.js';
import { statusOf, truth, entityLabel, playerLabel } from '../knowledge.js';
import { leftBehind } from './party_return.js';
import { resolvePersonRef } from './identity.js';
import { unresolvedSighting } from './rejection_visibility.js';
import { belongsAt, placeName, settlementOf, umlandOf, encounterArea, isLooseCoin, collectivePerson } from './domain.js';
import { holderOf as placeHolder, placeBoundHome } from './place_refs.js';
import { trueDungeonOf } from './dungeon.js';
import { witnessedOccupants } from './living.js';
import { anchorsOf, anchorsHere } from './anchors.js';
import { contractThings } from './recovery.js';
import { sameName, keyWords } from './trade.js';
import { itemTraits, freeObjectId } from './items.js';
import { LOOT_WORDS, lootedHere } from './loot.js';
import { looksDownOnCamp } from './camp.js';
import { RULESET, speciesAnchor, templateFor, skillOf } from '../content.js';

export const UNLISTED_KINDS = Object.freeze(['person', 'creature', 'object', 'place']);

/** The planner's field, checked: {kind, name, here}, or null (malformed is no field; never a reason for a repair). */
export function unlistedOf(v) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    if (!UNLISTED_KINDS.includes(v.kind) || typeof v.here !== 'boolean' || typeof v.name !== 'string' || !v.name.trim()) return null;
    return { kind: v.kind, name: v.name.trim().slice(0, 80), here: v.here };
}

// the field of a command the restoration fills: whom he acts on, or the thing he takes from the ground
const BEING_FIELD = Object.freeze({ give: 'to', pay: 'to', buy: 'from', sell: 'to', party: 'who', activity: 'teacher', use_skill: 'target' });
const THING_FIELD = Object.freeze({ take: 'object' });
/** The field of command type `type` an unlisted target of `kind` stands in, or null (a place: the go decides). */
export function unlistedField(type, kind) {
    if (kind === 'person' || kind === 'creature') return BEING_FIELD[type] || null;
    if (kind === 'object') return THING_FIELD[type] || null;
    return null;
}
/** The fields a known id of a person or creature may stand in (planner.js accepts one not present with unlisted). */
export const beingField = (type) => BEING_FIELD[type] || null;

// --------------------------------------------------------------------------------------------- words
const LEADING = new Set(['the', 'a', 'an', 'that', 'this', 'those', 'these', 'some', 'his', 'her', 'their', 'its', 'my', 'our', 'your', 'one', 'another', 'other', 'same']);
const RELATION = new Set(['of', 'at', 'in', 'on', 'with', 'by', 'from', 'near', 'behind', 'beside', 'under', 'over', 'to', 'for', 'who', 'that', 'which', 'wearing', 'holding', 'carrying', 'sitting', 'standing', 'lying']);
const words = (t) => normText(t).replace(/[^a-z0-9'\- ]+/g, ' ').split(/\s+/).filter(Boolean);
const bare = (name) => String(name || '').trim().replace(/^(?:(?:the|a|an|that|this|some|one|another)\s+)+/i, '').trim();
/** The head noun of a name ("the man in the grey cloak" -> "man", "Hal" -> "hal"). */
export function headNoun(name) {
    const w = words(name).map((x) => x.replace(/'s?$/, ''));
    const end = w.findIndex((x, i) => i > 0 && RELATION.has(x));
    return (end < 0 ? w : w.slice(0, end)).filter((x) => !LEADING.has(x)).at(-1) || null;
}
const singular = (w) => w.length > 4 && w.endsWith('ies') ? `${w.slice(0, -3)}y`
    : w.length > 4 && w.endsWith('ves') ? `${w.slice(0, -3)}f`
    : w.length > 3 && /(?:ches|shes|sses|xes)$/.test(w) ? w.slice(0, -2)
    : w.endsWith('men') && w.length > 3 ? `${w.slice(0, -3)}man`
    : w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w;
const sameWord = (a, b) => !!a && !!b && (a === b || singular(a) === singular(b) || singular(a) === b || a === singular(b)
    || (singular(a).endsWith('f') && `${singular(a)}e` === singular(b)) || (singular(b).endsWith('f') && `${singular(b)}e` === singular(a)));
/** Whether the head noun of `name` occurs in `text` (a guard against freely invented targets, no proof of presence). */
export function namedIn(name, text) {
    const head = headNoun(name);
    return !!head && words(text).some((w) => sameWord(w.replace(/'s?$/, ''), head));
}

// --------------------------------------------------------------------------------------------- state
const hereIds = (s) => [...new Set([s.scene.at, placeHolder(s, s.scene.at)])].filter(Boolean);
const alive = (s, id) => statusOf(s, id) !== 'dead';
const roleHeads = (s, e) => [truth(s, e.id, 'occupation')[0]?.o, ...(e.descriptors || [])].filter(Boolean).map(headNoun);
const groupPerson = (e) => collectivePerson(e.descriptors?.[0] || e.role || '', [e.traits, ...(e.descriptors || []).slice(1)].filter(Boolean), e.name || null);

// The same conflict must stop both a planner-supplied ID and restoration by kind.
// Only the latest world reading is in scope. A question books no turn, so it
// cannot clear the conflict. No ID or separate world record is made for a refusal.
export const TARGET_UNCLEAR = 'The last sighting has no separate confirmed target. Check the scene again or select a known target in the HUD.';
export function disputedTarget(s, id) {
    const e = s.entities?.[id];
    return (s.last?.rejected || []).some(r => {
        if (!unresolvedSighting(r)) return false;
        const d = r.item;
        if (d.type === 'creature.new') return e?.kind === 'creature' && sameName(e.species, d.species);
        if (e?.kind !== 'npc') return false;
        return (d.name && [e.name, e.known_name].some(n => sameName(n, d.name)))
            || (d.role && roleHeads(s, e).some(h => sameWord(h, headNoun(d.role))));
    });
}

/** The people his words may mean: by name (identity.js), else by role among the people of this place. */
function personCandidates(s, u) {
    const named = resolvePersonRef(s, u.name);
    const split = (ids) => ({ present: ids.filter((id) => s.scene.present.includes(id) && alive(s, id)),
        ids: ids.filter((id) => !s.scene.present.includes(id) && alive(s, id)), dead: ids.filter((id) => !alive(s, id)) });
    if (named.existing) return split([named.existing]);
    if (named.ambiguous) return split(named.ambiguous);
    const head = headNoun(u.name);
    if (!head) return { present: [], ids: [], dead: [] };
    // Arch-Paket 2 (§13.5): the people of this place – present, belonging here (home, else where he last saw them) or
    // last seen here – reported away or not; home serves the identity only, never the presence
    const here = hereIds(s);
    return split(Object.values(s.entities).filter((e) => e.kind === 'npc' && e.id !== 'pc' && !groupPerson(e)
        && (s.scene.present.includes(e.id) || here.includes(belongsAt(e)) || here.includes(e.at))
        && roleHeads(s, e).some((h) => sameWord(h, head))).map((e) => e.id));
}

/** The creatures his words may mean: here, or left standing here (in a true Dungeon only those, witnessedOccupants). */
function creatureCandidates(s, u) {
    const head = headNoun(u.name);
    const fits = (e) => e?.kind === 'creature' && !e.expired && !!head && [e.species, e.name, ...(e.descriptors || [])].filter(Boolean).some((x) => sameWord(headNoun(x), head));
    const here = hereIds(s);
    const present = s.scene.present.filter((id) => fits(s.entities[id]));
    const dead = Object.values(s.entities).filter((e) => fits(e) && !alive(s, e.id) && (s.scene.present.includes(e.id) || here.includes(e.left?.at))).map((e) => e.id);
    const root = trueDungeonOf(s, s.scene.at);
    const ids = root ? witnessedOccupants(s, root, s.scene.at).filter((id) => fits(s.entities[id]))
        : Object.values(s.entities).filter((e) => fits(e) && alive(s, e.id) && !s.scene.present.includes(e.id) && here.includes(e.left?.at)).map((e) => e.id);
    return { present: present.filter((id) => alive(s, id)), ids, dead, dungeon: root || null };
}

/** Why someone is elsewhere: a party member told to wait at another place, or a reported absence (away {where?}). */
function absenceOf(s, id) {
    const m = s.party?.members?.[id];
    if (m?.mode === 'wait' && m.at && (m.at !== s.scene.at || leftBehind(m))) return { why: 'party', at: m.at };
    const away = s.entities[id]?.away;
    return away ? { why: 'away', at: away.where || null } : null;
}
function lastSeen(s, id) {
    const a = absenceOf(s, id);
    if (a?.why === 'party') return `waits at ${placeName(s, a.at)}`;
    if (a?.at && s.places[a.at]) return `reported at ${placeName(s, a.at)}`;
    const e = s.entities[id];
    const at = e?.at || e?.left?.at;
    return at && s.places[at] ? `last seen at ${placeName(s, at)}` : 'not seen here';
}

// --------------------------------------------------------------------------------------------- results
const quoted = (c) => (c.quote ? `"${String(c.quote).slice(0, 80)}"` : c.type);
export const NOT_IN_SCENE = 'Not in the scene. Describe it more precisely or swipe the last reply.';
const notInScene = (c, u) => ({ status: 'clarify', reason: 'not in the scene', line: `CLARIFY — ${quoted(c)}: "${u.name}" — ${NOT_IN_SCENE}` });
const several = (s, c, ids) => ({ status: 'clarify', reason: 'which one', line: `CLARIFY — ${quoted(c)}: which one does he mean, ${ids.map((id) => playerLabel(s, id)).join(' or ')}? Nothing is chosen for him.` });
const dead = (s, c, id) => ({ status: 'refused', reason: 'dead', line: `NOT DONE — ${quoted(c)}: ${entityLabel(s, id)} is dead; no one else takes their place.` });
const notHere = (s, c, id) => ({ status: 'refused', reason: 'not here', line: `NOT DONE — ${quoted(c)}: ${entityLabel(s, id)} is not here (${lastSeen(s, id)}). Nothing of this step happens; he decides again.` });

// --------------------------------------------------------------------------------------------- creation
const created = (s) => ({ turn: s.turn, minute: s.clock.minute });
const SOURCE = Object.freeze({ kind: 'engine', why: 'unlisted' });
function freeEntityId(s, prefix, base) {
    let id = `${prefix}.${slug(base) || 'unnamed'}`;
    for (let n = 2; s.entities[id]; n++) id = `${prefix}.${slug(base) || 'unnamed'}_${n}`;
    return id;
}
/** A person the last reply shows: named as his words name them, else by their role; a place-bound role gets its home. */
function personEvents(s, content, u) {
    const words = bare(u.name);
    const proper = /^\p{Lu}/u.test(words) && !/^(?:the|a|an)\s/i.test(u.name.trim()) ? words.slice(0, 60) : null;
    const what = normText(words).slice(0, 40);
    const id = freeEntityId(s, 'npc', proper || what);
    const template = templateFor(content, what, RULESET)?.id || 'commoner';
    // Arch-Paket 2 (§13.5): the home of a place-bound role met here (place_refs.js placeBoundHome, as World's person.new)
    const home = proper ? null : placeBoundHome(s, what, s.scene.at);
    const entity = { id, kind: 'npc', name: proper, ...(proper ? { known_name: proper } : {}), descriptors: proper ? [] : [what], traits: '', status: 'alive',
        location: s.scene.location, at: s.scene.at, ...(home ? { home } : {}), created: created(s), source: SOURCE, card: {}, template };
    return { id, events: [{ t: 'entity.created', d: { entity } }, { t: 'scene.entered', d: { id, band: 'SHORT' } }] };
}
/** A creature the last reply shows, of its body plan; its level comes from its area when it is first fought (materialise). */
function creatureEvents(s, content, u) {
    const species = normText(bare(u.name)).slice(0, 40);
    const anchor = speciesAnchor(content, species);
    if (!anchor) return null;
    const id = freeEntityId(s, 'mon', species);
    // the area he is in (its encounter levels), else the Umland of the settlement (domain.js); the parallel change of the
    // hunt names the field habitat. P4-R: area helper = encounterArea / umlandOf
    const habitat = encounterArea(s, s.scene.at)?.id || umlandOf(s, settlementOf(s, s.scene.at)) || null;
    const entity = { id, kind: 'creature', name: null, descriptors: [species], traits: species, status: 'alive', location: s.scene.location, at: s.scene.at,
        species, anchor: anchor.id, ...(habitat ? { habitat } : {}), created: created(s), source: SOURCE, card: {} };
    return { id, events: [{ t: 'entity.created', d: { entity } }, { t: 'scene.entered', d: { id, band: 'MEDIUM' } }] };
}
/** An ordinary thing on the ground where he stands (the values World gives a thing of the story, world.js objectNew). */
function thingEvents(s, content, u) {
    const name = bare(u.name).slice(0, 80) || 'thing';
    const id = freeObjectId(s, `obj.t${s.turn}.${slug(name) || 'thing'}`);
    const traits = itemTraits(content, { name, balance: true }, s.clock.minute);
    const named = ` ${normText(name).replace(/[^a-z-]+/g, ' ').trim()}`;
    const gearHead = (content.gear?.instances?.gear_kinds || []).some((k) => (k.words || []).some((w) => named.endsWith(` ${w}`) || named.endsWith(` ${w}s`)));
    const toolOnly = !gearHead && traits.profile?.kind === 'gear';
    if (!toolOnly && traits.profile?.kind === 'gear')
        traits.profile = mintGear(content,s,traits.profile,{kind:'find',key:id,label:'Field find'});
    const object = { id, name, kind: 'item', stack: false, qty: 1, unit: null, ...(toolOnly ? { use: 'tool', profile: null } : traits),
        holder: { loc: s.scene.at }, marks: [], for_quests: [], source: { turn: s.turn, how: 'story', why: 'unlisted' } };
    return { id, events: [{ t: 'object.created', d: { object } }] };
}

// --------------------------------------------------------------------------------------------- decision
/** A contract's thing (anchors.js) his words name: by the head of its name, as World binds one (bindReported). */
function contractThing(s, name) {
    const said = keyWords(name);
    return anchorsOf(s).find((a) => {
        if (a.kind !== 'object' || !a.spec?.name) return false;
        const head = keyWords(a.spec.name).at(-1);
        return head ? said.includes(head) || sameName(name, a.spec.name) : false;
    }) || null;
}

function thingDecision(s, content, c, u, recent) {
    // the take's own ways with words stand: the loot credited at a fight's end, a camp, loose coin
    if (isLooseCoin(u.name) || (LOOT_WORDS.test(u.name) && lootedHere(s).length) || looksDownOnCamp(s) || s.places[s.scene.at]?.camp_stock) return null;
    const ground = Object.values(s.objects || {}).filter((o) => o.holder?.loc === s.scene.at && !o.holder?.consumed
        && (sameName(o.name, u.name) || sameWord(headNoun(o.name), headNoun(u.name))));
    // a thing lying here already: that thing, its custody, container and sale checked by the take itself
    if (ground.length === 1) return { command: { ...c, object: ground[0].id } };
    if (ground.length > 1) return { result: { status: 'clarify', reason: 'which one', line: `CLARIFY — ${quoted(c)}: which one does he mean, ${ground.map((o) => `${o.name} (${o.id})`).join(' or ')}? Nothing is taken.` } };
    // §13.6: a contract's thing never comes from here; its reserved id is in the catalog once its find condition is met
    const quest = contractThing(s, u.name);
    // Korrekturrunde 1 (K1-06, GPT-P5-05; E-questobjekt): where a thing of his active contract may be found and is not found
    // yet (anchors.js anchorsHere: its search area holds this place), a thing he takes that lies nowhere here yet is no
    // restoration either: neither the contract's thing nor an ordinary one is made by the engine. His TAKE of the new thing
    // goes to the story (take: "if it is there"); its reply binds the contract's thing by its reserved id (the extractor's
    // ANCHORS HERE, world.js bindReported) or tells another thing. Until K1 the story's own words for it ("a small engraved
    // tin cup", its description) made an ordinary "tin cup" here at once, his instead of the contract's thing (the
    // replacement of E-questobjekt), and its name ("Senna's tin coo") was refused as not found where it may be found. A
    // name of the last reply stays needed for any other thing (not in the scene otherwise); nothing is compared for likeness
    const findable = anchorsHere(s, s.scene.at, { audience: 'narrator' }).filter((a) => a.kind === 'object' && !a.bound);
    if (findable.length && (findable.some((a) => a.id === quest?.id) || (u.here && namedIn(u.name, recent)))) return null;
    if (quest) {
        const ref = quest.bound?.self?.ref;
        if (ref && s.objects[ref]?.holder?.loc === s.scene.at) return { command: { ...c, object: ref } };
        // Nutzertest D4 (ENT-431): found already and in the hands of someone here (the fisher who picked it up): that thing,
        // its hand-over the take's own check
        if (ref && s.objects[ref]?.holder?.entity && (s.scene.present || []).includes(s.objects[ref].holder.entity)) return { command: { ...c, object: ref } };
        // D4: the thing of his active contract, not found yet, and the last reply shows it here, away from the place its
        // notice names: the story's find (its reply binds it, world.js bindReported or recovery.js heldEvents); a mere
        // mention elsewhere stays none, an anchor of no active contract of his as before
        if (!ref && u.here && namedIn(u.name, recent) && contractThings(s).some((x) => x.id === quest.id)) return null;
        return { result: { status: 'refused', reason: 'not found', line: `NOT DONE — ${quoted(c)}: no ${bare(u.name)} lies within his reach here; nothing of it is found, taken or put in its place in this reply.` } };
    }
    if (!u.here || !namedIn(u.name, recent)) return { result: notInScene(c, u) };
    const made = thingEvents(s, content, u);
    return { command: { ...c, object: made.id }, events: made.events, line: `HERE — ${bare(u.name)} (${made.id}) lies where he stands, as the last reply shows.` };
}

/**
 * The decision for one command (pure: the events are returned, nothing is applied). null: nothing to restore, the handler
 * decides as before (no unlisted field, a target that is here, an id of something else); {result}: the step's
 * resolution instead of its handler (a question, a refusal); {command, events, line}: the events to book first, then the
 * handler with the command whose field now names the one he means.
 */
export function unlistedDecision(s, content, c, { recent = '' } = {}) {
    if (!c || s.encounter) return null;
    const u = unlistedOf(c.unlisted);
    if (!u) return null; // without the planner's reading of the last reply the handler's own checks stand, unchanged
    const field = unlistedField(c.type, u.kind);
    if (!field) return null;
    const value = c[field];
    if (u.kind === 'object') return typeof value === 'string' ? null : thingDecision(s, content, c, u, recent);
    const known = typeof value === 'string' && value !== 'pc' && ['npc', 'creature'].includes(s.entities[value]?.kind) ? value : null;
    if (typeof value === 'string' && !known) return null;
    if (known && s.scene.present.includes(known)) return null;
    const found = known ? { present: [], ids: alive(s, known) ? [known] : [], dead: alive(s, known) ? [] : [known],
        dungeon: s.entities[known].kind === 'creature' ? trueDungeonOf(s, s.scene.at) || null : null }
        : u.kind === 'creature' ? creatureCandidates(s, u) : personCandidates(s, u);
    if (c.type === 'use_skill' && [...found.present, ...found.ids].some(id => disputedTarget(s, id)))
        return { result: { status: 'clarify', reason: 'unclear identity', line: `CLARIFY — ${quoted(c)}: ${TARGET_UNCLEAR}` } };
    // a known creature in a true Dungeon is here only as one he left standing in this very room
    if (known && found.dungeon && found.ids.length && !witnessedOccupants(s, found.dungeon, s.scene.at).includes(known)) found.ids = [];
    const set = (id) => ({ ...c, [field]: id });
    // Arch-P5 fix (GPT-P34-07): by role the one present is meant only when no other known candidate fits (§13.6: by role
    // when exactly one known candidate fits); one present beside another of the role is a question with their names
    if (found.present.length === 1 && !found.ids.length) return { command: set(found.present[0]) };
    if (found.present.length + found.ids.length > 1) return { result: several(s, c, [...found.present, ...found.ids]) };
    if (found.ids.length === 1) {
        const id = found.ids[0];
        // Arch-P5 fix (GPT-P34-07): a party member told to wait elsewhere is not moved by a reading of the reply (§13.6,
        // §14: no waiting companion is moved; as world.js admitPresence keeps them, GPT-P2-06): the party's own way
        // brings them back (his return there, his order)
        if (!u.here || absenceOf(s, id)?.why === 'party') return { result: notHere(s, c, id) };
        const kind = s.entities[id].kind;
        return { command: set(id), events: [{ t: 'scene.entered', d: { id, band: kind === 'creature' ? 'MEDIUM' : 'SHORT' } }],
            line: `PRESENT — ${entityLabel(s, id)} (${id}) is here, as the last reply shows${s.entities[id].away ? '; the reported absence is over' : ''}.` };
    }
    if (found.dead.length) return { result: dead(s, c, found.dead[0]) };
    if (!u.here || !namedIn(u.name, recent)) return { result: notInScene(c, u) };
    // in a Dungeon only the engine adds who is there (its encounters); nothing is created from the story's words
    if (found.dungeon || trueDungeonOf(s, s.scene.at)) return { result: { status: 'refused', reason: 'dungeon', line: `NOT DONE — ${quoted(c)}: in ${placeName(s, trueDungeonOf(s, s.scene.at))} only the engine adds who is there; "${u.name}" is no one here.` } };
    const made = u.kind === 'creature' ? creatureEvents(s, content, u) : personEvents(s, content, u);
    if (!made) return { result: { status: 'clarify', reason: 'unknown kind', line: `CLARIFY — ${quoted(c)}: the engine knows no creature like "${u.name}". ${NOT_IN_SCENE}` } };
    return { command: set(made.id), events: made.events, line: `PRESENT — ${u.kind === 'creature' ? `the ${normText(bare(u.name))}` : bare(u.name)} (${made.id}), shown in the last reply, is here now.` };
}

/**
 * The command phase (commands.js commandSequence): a handler that first restores what an unlisted target needs. Only on
 * the planner path of Ruleset 2, outside a fight, before any way of the message (after a go his target is where he goes:
 * the handler's own conditional hand-over), never on the paths a step takes without its handler.
 */
export function withUnlisted(h, envx = {}) {
    if (!h || !envx.c) return h;
    return (s, content, c, ctx, emit, env) => {
        const d = !(ctx.auth?.gos || []).length ? unlistedDecision(s, content, c, { recent: env?.recent || '' }) : null;
        if (!d) return h(s, content, c, ctx, emit, env);
        if (d.result) return d.result;
        for (const e of d.events || []) emit(e);
        const r = h(s, content, d.command, ctx, emit, env);
        return d.line && r?.line ? { ...r, line: `${d.line} ${r.line}` } : r;
    };
}

/**
 * The V3 route (runtime.js executeMappedTurn): an attack or skill whose target the planner gave as unlisted (planner.js
 * mapPlan: no_target with unlisted). {panel}: the System's answer, nothing booked; {events, intent}: the events to book
 * before the turn and the intent on the one he means; null: as before.
 */
export function unlistedIntent(s, content, intent, { recent = '' } = {}) {
    if (intent?.kind !== 'no_target' || !intent.unlisted || s.encounter) return null;
    const { id = null, ...field } = intent.unlisted;
    const c = { type: 'use_skill', target: id || { new: field.name }, unlisted: field, quote: intent.quote || null };
    const d = unlistedDecision(s, content, c, { recent });
    if (!d) return null;
    if (d.result) {
        const line = String(d.result.line || '').replace(/^(?:CLARIFY|NOT DONE) — (?:"[^"]*"|use_skill): /, '');
        return { panel: `[SYSTEM // ${d.result.status === 'clarify' ? 'ATTACK — TARGET NEEDED' : 'ATTACK — NOT POSSIBLE'}]\n${line} Nothing was spent or rolled.` };
    }
    const { unlisted, ref, dead: _dead, quote, ...rest } = intent;
    const target = d.command.target;
    const def = skillOf(content, rest.skill, s);
    return { events: d.events || [], intent: def?.attack === false
        ? { ...rest, kind: 'skill', dir: 'away', target }
        : { ...rest, kind: 'attack', target, target_how: 'planner', move: null, move_target: null } };
}
