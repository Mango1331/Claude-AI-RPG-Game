import {rescueCourierEvents} from './rescue.js';
import {cargoStatus,fieldSites} from './battlefield.js';
import {placeWagon} from './field_cargo.js';
// Arch-Paket 3 (§13.4.5, §13.9; K0 quarry, simplified): a world hunt's search is rolled before the reply, and so is its
// result: one animal of the sought population with an id and values in the area (habitat = that area), a fresh trail of
// it, or nothing. The narrator tells where and how; the extractor is not needed for it. A contract alone finds nothing:
// the search roll owns the action (commands.js), an arrival the reply admitted resolves a search held for it (world.js).
import {trailAt,confirmTrail} from './trails.js';
import { materialise } from '../engine.js';
import { hash32, normText, slug } from '../util.js';
import { truth } from '../knowledge.js';
import { newThreadId, threadCurrent } from '../threads.js';
import { kindOf, STRONGER, lineage } from './domain.js';
import { trueDungeonOf } from './dungeon.js';
import { defeatTally } from './guild.js';
import { placeSide } from './movement.js';
import { habitatOf, lifeStageOf, populationByKey, populationOf, populationsOf } from './population.js';
import { focusNames, huntedBefore } from './pulse.js';

const outdoor = (s, content, at) => !!s.places[at] && !trueDungeonOf(s, at) && placeSide(s, content, at) === 'outside';
const member = (s, e, q) => e?.kind === 'creature' && (e.special || null)===(q.special || null) && populationOf(s, e)?.key === q.population && lifeStageOf(e) === q.age;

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
            && h.hunt && (h.hunt.area === area || h.hunt.at === area) && h.hunt.species === pop.species && h.hunt.anchor === pop.anchor);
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
        if (!more && !followOn && !focusNames(content, quote, pop.species, content.anchors.get(pop.anchor))) continue;
        const namesAnimal = individual(c.what || '', pop.species);
        const aimed = namesAnimal && (selection || more || (!!object && individual(object, pop.species)));
        if (namesAnimal && !aimed && !followOn) continue;
        const subject = kindOf(String(c.what || '').split(/\bof\b/i)[0]).head;
        matches.push({ population: pop.key, area, species: pop.species, anchor: pop.anchor, age: q.age, hunt: hunts[0].id,
            goal: aimed || goesOn ? 'individual' : 'evidence', ...(!aimed && !goesOn && subject ? { subject } : {}),
            // User30 .289 (C30-12/19): his search seeks stronger prey ("the biggest boar", "a stronger one")
            ...(STRONGER.test(`${quote} ${normText(c.what || '')}`) ? { stronger: true } : {}) });
    }
    return matches.length === 1 ? matches[0] : null;
}

/** Is he, now, outdoors in the quarry's area? */
export function localQuarry(s, content, q) {
    return outdoor(s, content, s.scene.at) && habitatOf(s, s.scene.at) === q.area;
}

/** A whole number in [lo, hi] from the campaign seed and a key, never from the dice (a find shifts no later roll). */
const keyed = (s, key, lo, hi) => lo + (parseInt(hash32(`${s.rng?.seed}|${key}`), 16) % (hi - lo + 1));
/** A share in [0, 1) from the campaign seed and a key. */
const share = (s, key) => parseInt(hash32(`${s.rng?.seed}|${key}`), 16) / 0x100000000;

/**
 * User30 .289 (B2, C30-05; user decision: a natural single and group hunt): how many of its population a hunt comes upon
 * together, as its kind lives (content monsters.json hunt_groups by body plan; one where none is given), rolled from the
 * campaign seed with smaller groups the commoner ([1, 4]: one about half the time, four about one time in eight). Never
 * the contract's remaining number, never his level.
 */
export function huntGroupSize(s, content, q, key) {
    const [lo, hi] = q.group || content.monsters?.hunt_groups?.[q.anchor] || [1, 1];
    if (!(hi > lo)) return Math.max(1, lo || 1);
    const r = share(s, `${key}|group`);
    return Math.min(hi, lo + Math.floor(r * r * (hi - lo + 1)));
}

/**
 * The animals his successful search came upon (User30 .289 B2: one, or the group it lives in): the live members of the
 * population present here; else those of it that got away from him before, found again as they were (the group last seen,
 * C30-05: never new ones while they live); else a new find of the contract's life stage, as many as its kind goes about
 * together (huntGroupSize), each with its own id (the first the id of a single find), habitat = the area, its values
 * materialised now – now and then a bigger individual of its kind (Content #7 variation, content variation.hunt_pct, more
 * often when he seeks stronger prey, sought_pct; one sought so also comes from the upper part of the window). Never by his
 * level. Returns {kind: 'contact', ref, ids, again?} or null.
 */
export function findIndividual(s, content, q, dice, emit) {
    if (q.goal !== 'individual' || !localQuarry(s, content, q) || s.encounter || s.scene.threats?.length
        || s.scene.approaching || s.pending_combat?.length) return null;
    const pop = populationByKey(s, q.population);
    if (!pop) return null;
    const t = q.special && trailAt(s,q.area);
    if (q.special && (!t?.confirmed || t.id!==q.special || !t.active || t.pop.key!==q.population)) return null;
    const live = Object.values(s.entities).filter((e) => member(s, e, q) && e.status !== 'dead' && !e.expired && !e.surrendered_to && !s.party?.members?.[e.id]);
    const here = live.filter((e) => s.scene.present.includes(e.id)).map((e) => e.id);
    if (here.length) return { kind: 'contact', ref: here[0], ids: here };
    if (live.length) {
        // the group he last saw of them (where it got away, else when it was met), all of its members that live
        const seen = (e) => e.left?.turn ?? e.fled?.turn ?? e.created?.turn ?? 0;
        const last = live.reduce((a, e) => (seen(e) > seen(a) ? e : a));
        const ids = live.filter((e) => (last.group ? e.group === last.group : e.id === last.id)).map((e) => e.id);
        for (const id of ids) {
            emit({ t: 'scene.entered', d: { id, band: 'MEDIUM' } });
            if (!s.entities[id].profile) materialise(s, content, dice, emit, id);
        }
        return { kind: 'contact', ref: ids[0], ids, again: true };
    }
    if (t?.ref) return null;
    const first = t ? 'mon.'+t.key : `mon.${slug(pop.species)}.hunt.${s.turn}`;
    if (s.entities[first]) return null;
    const size = t ? 1 : huntGroupSize(s, content, {...q,group:pop.group}, `${q.population}|${s.turn}`);
    const v = content.monsters?.variation || {};
    const pct = (q.stronger ? v.sought_pct : v.hunt_pct) ?? 0;
    const ids = Array.from({ length: size }, (_, k) => (k ? `${first}_${k + 1}` : first)).filter((id) => !s.entities[id]);
    const group = ids.length > 1 ? `hunt ${normText(pop.species)} ${s.turn}` : null;
    const window = Array.isArray(pop.levels) && pop.levels.length === 2 ? pop.levels : null;
    for (const id of ids) {
        const strong = !t && share(s, `${id}|strong`) * 100 < pct;
        // seeking stronger prey: the better of two draws of its window (never above it), fixed with it
        const level = t ? window[1] : q.stronger && window && q.age !== 'young'
            ? Math.max(keyed(s, `${id}|level|a`, window[0], window[1]), keyed(s, `${id}|level|b`, window[0], window[1])) : null;
        emit({ t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, species: pop.species, anchor: pop.anchor,
            descriptors: [], traits: '', status: 'alive', location: s.scene.location, at: s.scene.at, met_at: s.scene.at,
            habitat: q.area, life_stage: q.age, card: {}, created: { turn: s.turn, minute: s.clock.minute },
            ...(group ? { group, dangerBirth:first } : {}), ...(strong ? { variation: 'strong' } : {}), ...(level ? { level } : {}),
            ...(t ? {name:t.name,descriptors:[t.mark],type:'elite',special:t.id,threat:false,
                ...(t.tactic ? {tactic:t.tactic} : {})} : {}),
            source: { kind: 'engine', why: 'hunt' } } } });
        emit({ t: 'scene.entered', d: { id, band: 'MEDIUM' } });
        materialise(s, content, dice, emit, id);
        if (t) {
            emit({t:'anchor.bound',d:{id:t.id,key:'self',ref:id,at:q.area,turn:s.turn,how:'search'}});
            placeWagon(s,t.id,id,emit);
            const field=fieldSites[s.places[s.scene.at]?.atlas];
            const cargo=field?.guard===t.id && cargoStatus(s,field.anchorRef);
            if (cargo?.phase==='site' && cargo.guard===id && cargo.at===s.scene.at)
                rescueCourierEvents(s,content,cargo.cargoRef).forEach(emit);
        }
    }
    return { kind: 'contact', ref: ids[0], ids };
}

/** What the reply admitted at the visit (its scene.entered and thread.set events): the one animal, else a sign of it. */
export function reportedQuarry(s, content, q, events) {
    if (q.special) return null;
    if (!localQuarry(s, content, q)) return null;
    const animals = events.filter((e) => e.t === 'scene.entered').map((e) => s.entities[e.d.id])
        .filter((e) => e && member(s, e, q) && e.status !== 'dead' && s.scene.present.includes(e.id));
    // User30 .289 (B2): the animals it showed there, one or its group
    if (q.goal === 'individual' && animals.length) return { kind: 'contact', ref: animals[0].id, ids: animals.map((e) => e.id) };
    const sign = events.filter((e) => e.t === 'thread.set').map((e) => s.threads?.[e.d.thread.id]).find((t) =>
        t?.kind === 'sign' && t.status === 'open' && t.at === s.scene.at
        && focusNames(content, t.text, q.species, content.anchors.get(q.anchor))
        && (!q.subject || kindOf(t.text).words.has(q.subject) || kindOf(t.kind).head === q.subject));
    return sign ? { kind: 'trail', ref: sign.id } : null;
}

/** A fresh trail of the quarry from here (a sign thread he may follow), or the one he already has here. */
export function quarryTrail(s, q, emit) {
    if (q.special) return confirmTrail(s,q,emit);
    const known = Object.values(s.threads || {}).find((t) => t.quarry === q.population && t.at === s.scene.at && threadCurrent(s, t));
    if (known) return { kind: 'trail', ref: known.id };
    const id = newThreadId(s), at = { turn: s.turn, minute: s.clock.minute };
    emit({ t: 'thread.set', d: { thread: { id, kind: 'sign', status: 'open', at: s.scene.at, quarry: q.population,
        text: `A fresh trail of the ${q.species} leads on from here. Its signs can be followed from this spot.`,
        since: at, updated: at, source: { kind: 'engine', why: 'search' } } } });
    return { kind: 'trail', ref: id };
}

/** A shortcut describes a search. Only the normal activity handler can establish its result. */
export function huntSearchChoice(s,content,job) {
    if (!job?.hunt || job.status!=='active' || (job.taker || 'pc')!=='pc' || (job.family && job.family!=='hunt') ||
        s.encounter || s.pending_combat?.length || s.scene.approaching || s.scene.threats?.length ||
        !outdoor(s,content,s.scene.at)) return null;
    const h=job.hunt;
    if (!lineage(s,s.scene.at).includes(h.at || h.area)) return null;
    const count=defeatTally(s,content,job)[0];
    if (!count || count.done>=count.qty) return null;
    return {kind:'hunt.search',quest:job.id,species:h.species};
}

// Only a settled local contact with ordinary prey can close without a world report.
export function huntComment(state, outcome, content) {
    const checks=outcome?.search_checks;
    if (checks?.length!==1 || outcome.resolutions?.length!==1 || outcome.conditionals.length ||
        outcome.auth?.pulse?.open || state.encounter || state.pending_combat?.length) return null;
    const {quarry:q,result,stat,found}=checks[0];
    if (!q || q.stronger || stat || found || result?.kind!=='contact' || !result.ids?.length ||
        !huntSearchChoice(state,content,state.quests[q.hunt])) return null;
    const animals=result.ids.map(id=>state.entities[id]);
    if (animals.some(e=>!e || e.kind!=='creature' || e.profile?.type!=='normal' || e.slot || e.variation || e.name ||
        !state.scene.present.includes(e.id) || !state.scene.positions[e.id]?.band || state.scene.concealed?.includes(e.id))) return null;
    return '[SYSTEM // SEARCH]\nIn sight · '+animals.length+' × '+q.species+' · '+[...new Set(animals.map(e=>state.scene.positions[e.id].band))].join(' / ')+'. Choose your next move.';
}
