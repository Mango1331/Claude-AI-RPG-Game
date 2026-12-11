// Arch-Paket 3 (§13.4.5, §13.9; K0 quarry, simplified): a world hunt's search is rolled before the reply, and so is its
// result: one animal of the sought population with an id and values in the area (habitat = that area), a fresh trail of
// it, or nothing. The narrator tells where and how; the extractor is not needed for it. A contract alone finds nothing:
// the search roll owns the action (commands.js), an arrival the reply admitted resolves a search held for it (world.js).
import { materialise } from '../engine.js';
import { normText, slug } from '../util.js';
import { truth } from '../knowledge.js';
import { newThreadId, threadCurrent } from '../threads.js';
import { kindOf } from './domain.js';
import { trueDungeonOf } from './dungeon.js';
import { defeatTally } from './guild.js';
import { placeSide } from './movement.js';
import { habitatOf, lifeStageOf, populationByKey, populationOf, populationsOf } from './population.js';
import { focusNames, huntedBefore, TRAIL_WORDS } from './pulse.js';

const outdoor = (s, content, at) => !!s.places[at] && !trueDungeonOf(s, at) && placeSide(s, content, at) === 'outside';
const member = (s, e, q) => e?.kind === 'creature' && populationOf(s, e)?.key === q.population && lifeStageOf(e) === q.age;

// Read the named object with the species noun-phrase reader: the animal itself ("the grey wolves") is an individual to
// meet; a complement ("sign of the wolf", "wolf tracks") is evidence about it, a trail.
function individual(phrase, species) {
    const subject = kindOf(phrase);
    return subject.head === kindOf(species, { species: true }).head && !subject.phrase.has('of')
        && !subject.phrase.has('or') && !subject.phrase.has('and');
}

/**
 * The quarry of this search, or null (K3 selection, on the area model): outdoors in an area, out of any fight, in a
 * planner campaign's pulse; its words naming exactly one population of that area for which he holds one active world
 * hunt not yet filled, and that he has local evidence of (a credited kill, a live member here, an open sign of it here):
 * a contract alone finds nothing. The quoted action itself chooses an individual: a search for it, or of it as the
 * search's direct object ("I search out the next ditch serpent"), "more" right after a kill here, or the whole utterance
 * naming the next one after that kill; another activity, a negation or a planner's substring never does. Returns
 * {population: key, area, species, anchor, age: the contract's life stage, hunt: quest id, goal: 'individual' |
 * 'evidence', subject?}.
 */
export function chosenQuarry(s, content, c, ctx, at) {
    if (!ctx.pulse || !outdoor(s, content, at) || s.encounter || s.pending_combat?.length || s.scene.threats?.length) return null;
    const area = habitatOf(s, at);
    if (!area) return null;
    const quote = normText(c.quote || '').trim();
    const input = normText(ctx.env?.text || '');
    const start = input.indexOf(quote);
    if (!quote || start < 0) return null;
    const prefix = input.slice(0, start).replace(/^\*+/, '').trimEnd();
    const clause = !prefix || /[.,;:!?]$|\b(?:and|then)$/u.test(prefix);
    const whole = (x) => normText(x).replace(/^\*+|[.!*]+$/g, '').trim();
    const words = quote.replace(/^i\s+/, '').split(/\s+/);
    const kinds = content.commandVocab.commands.find((a) => a.type === 'activity').args.kind.enum;
    // another activity quoted (waiting, resting) is not this search, whatever the planner's what says
    if (words[0] !== c.kind && kinds.includes(words[0])) return null;
    const direct = clause && !/\bnot\b|n't\b/.test(quote) && /\S\s+for\s+([^,;.!?]+)/i.exec(quote)?.[1];
    const object = direct || (clause && words[0] === c.kind ? words.slice(1).join(' ') : null);
    const matches = [];
    for (const pop of populationsOf(s, area)) {
        const q = { population: pop.key, age: null };
        const hunts = Object.values(s.quests || {}).filter((h) => h.status === 'active' && (h.taker || 'pc') === 'pc'
            && h.hunt?.area === area && h.hunt.species === pop.species);
        if (hunts.length !== 1) continue;
        q.age = hunts[0].hunt.age || 'adult';
        const [progress] = defeatTally(s, content, hunts[0]);
        if (!progress || progress.done >= progress.qty) continue;
        const seen = at === s.scene.at && Object.values(s.entities).some((e) => member(s, e, q) && e.status !== 'dead' && s.scene.present.includes(e.id));
        const trail = Object.values(s.threads || {}).some((t) => t.kind === 'sign' && t.status === 'open' && t.at === at
            && threadCurrent(s, t) && focusNames(content, t.text, pop.species));
        // N10-01 (ENT-443): his earlier successful hunt of it in this habitat is local evidence too
        const hunted = huntedBefore(s, content, at, '', pop.key);
        if (!progress.killed && !seen && !trail && !hunted) continue;
        // an elliptical continuation has a referent only directly after the known kill here
        const recent = at === s.scene.at && Object.values(s.entities).some((e) => member(s, e, q) && e.status === 'dead'
            && s.scene.present.includes(e.id) && truth(s, e.id, 'status')[0]?.since?.turn === s.turn - 1);
        const more = direct === 'more' && recent;
        const selection = recent && whole(input) === whole(quote) && whole(quote).replace(/^(?:the\s+)?(?:next\s+)?/, '') === normText(pop.species);
        // N10-01 (ENT-443, "more video game"): a hunt that goes on – a trail of it open here, or his earlier hunt of it in this
        // habitat – reaches the animal itself, never one more interchangeable trail. Its elliptical words ("I keep looking for
        // more") refer to that hunt: his own clause, no negation, the search's kind that same population
        const goesOn = trail || hunted;
        const followOn = goesOn && clause && !/\bnot\b|n't\b/.test(quote) && focusNames(content, c.what || '', pop.species, content.anchors.get(pop.anchor));
        // N10-01: following the tracks of the one hunt here names it ("I follow the tracks")
        if (!more && !followOn && !focusNames(content, quote, pop.species, content.anchors.get(pop.anchor)) && !TRAIL_WORDS.test(quote)) continue;
        const namesAnimal = individual(c.what || '', pop.species);
        const aimed = namesAnimal && (selection || more || (!!object && individual(object, pop.species)));
        if (namesAnimal && !aimed && !followOn) continue;
        const subject = kindOf(String(c.what || '').split(/\bof\b/i)[0]).head;
        matches.push({ population: pop.key, area, species: pop.species, anchor: pop.anchor, age: q.age, hunt: hunts[0].id,
            goal: aimed || goesOn ? 'individual' : 'evidence', ...(!aimed && !goesOn && subject ? { subject } : {}) });
    }
    return matches.length === 1 ? matches[0] : null;
}

/** Is he, now, outdoors in the quarry's area? */
export function localQuarry(s, content, q) {
    return outdoor(s, content, s.scene.at) && habitatOf(s, s.scene.at) === q.area;
}

/**
 * The animal his successful search came upon: the one live member of the population present here, else a new one of the
 * contract's life stage (engine-made, habitat = the area, its values materialised now). Never an unseen twin of one met
 * elsewhere. Returns {kind: 'contact', ref} or null.
 */
export function findIndividual(s, content, q, dice, emit) {
    if (q.goal !== 'individual' || !localQuarry(s, content, q) || s.encounter || s.scene.threats?.length
        || s.scene.approaching || s.pending_combat?.length) return null;
    const pop = populationByKey(s, q.population);
    if (!pop) return null;
    const live = Object.values(s.entities).filter((e) => member(s, e, q) && e.status !== 'dead');
    if (live.length) return live.length === 1 && s.scene.present.includes(live[0].id) ? { kind: 'contact', ref: live[0].id } : null;
    const id = `mon.${slug(pop.species)}.hunt.${s.turn}`;
    if (s.entities[id]) return null;
    emit({ t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, species: pop.species, anchor: pop.anchor,
        descriptors: [], traits: '', status: 'alive', location: s.scene.location, at: s.scene.at, met_at: s.scene.at,
        habitat: q.area, life_stage: q.age, card: {}, created: { turn: s.turn, minute: s.clock.minute },
        source: { kind: 'engine', why: 'hunt' } } } });
    emit({ t: 'scene.entered', d: { id, band: 'MEDIUM' } });
    materialise(s, content, dice, emit, id);
    return { kind: 'contact', ref: id };
}

/** What the reply admitted at the visit (its scene.entered and thread.set events): the one animal, else a sign of it. */
export function reportedQuarry(s, content, q, events) {
    if (!localQuarry(s, content, q)) return null;
    const animals = events.filter((e) => e.t === 'scene.entered').map((e) => s.entities[e.d.id])
        .filter((e) => e && member(s, e, q) && e.status !== 'dead' && s.scene.present.includes(e.id));
    if (q.goal === 'individual' && animals.length === 1) return { kind: 'contact', ref: animals[0].id };
    const sign = events.filter((e) => e.t === 'thread.set').map((e) => s.threads?.[e.d.thread.id]).find((t) =>
        t?.kind === 'sign' && t.status === 'open' && t.at === s.scene.at
        && focusNames(content, t.text, q.species, content.anchors.get(q.anchor))
        && (!q.subject || kindOf(t.text).words.has(q.subject) || kindOf(t.kind).head === q.subject));
    return sign ? { kind: 'trail', ref: sign.id } : null;
}

/** A fresh trail of the quarry from here (a sign thread he may follow), or the one he already has here. */
export function quarryTrail(s, q, emit) {
    const known = Object.values(s.threads || {}).find((t) => t.quarry === q.population && t.at === s.scene.at && threadCurrent(s, t));
    if (known) return { kind: 'trail', ref: known.id };
    const id = newThreadId(s), at = { turn: s.turn, minute: s.clock.minute };
    emit({ t: 'thread.set', d: { thread: { id, kind: 'sign', status: 'open', at: s.scene.at, quarry: q.population,
        text: `A fresh trail of the ${q.species} leads on from here. Its signs can be followed from this spot.`,
        since: at, updated: at, source: { kind: 'engine', why: 'search' } } } });
    return { kind: 'trail', ref: id };
}
