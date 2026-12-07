// Experiment: the next sighting on an already demonstrated, unfinished local hunt.
// A successful generic search, a posted contract and a population by themselves confer no contact.
import { materialise } from '../engine.js';
import { truth } from '../knowledge.js';
import { normText, slug } from '../util.js';
import { kindOf, sameSpecies } from './domain.js';
import { trueDungeonOf } from './dungeon.js';
import { defeatTally } from './guild.js';
import { placeSide, sceneRelation } from './movement.js';
import { keyOf } from './features.js';
import { searchSought } from './pulse.js';

// The existing species noun-phrase reader stops at a locative ("ditch serpents along the ditch").
// Require the literal kind as the object. Tracks, a nest, a person, or an alternative are not a request for the animal.
function namesIndividuals(focus, species) {
    const phrase = kindOf(focus).phrase;
    // "more" is the continuation in the archived Planner answer, not another species adjective.
    phrase.delete(kindOf('more').head);
    const kind = kindOf(species, { species: true }).words;
    if (phrase.size !== kind.size || ![...phrase].every(word => kind.has(word))) return false;
    // Leave qualified or distant searches free. Only a locative using the kind's own words
    // ("along the ditch") shares the same bound result; another place or purpose does not.
    return keyOf(focus).every(word => word === 'more' || !kindOf(word).head || kind.has(kindOf(word).head));
}

export function continuedHunt(s, content, cmd, ctx, focus) {
    if (!ctx.pulse || ctx.env.commands.length !== 1 || cmd.type !== 'activity' || cmd.after || cmd.until || cmd.minutes != null ||
        s.encounter || s.scene.approaching || s.scene.threats?.length || s.pending_combat?.length ||
        trueDungeonOf(s, s.scene.at) || placeSide(s, content, s.scene.at) !== 'outside') return null;
    const matches = searchSought(s, content, focus, s.scene.at);
    if (matches.length !== 1 || !matches[0].population) return null;
    const at = matches[0].population;
    const pop = s.places[at].population;
    if (!sceneRelation(s, content, at)?.scene || !namesIndividuals(focus, pop.species)) return null;
    // The chosen object also has to be in the player's own simple search, not just a
    // Planner paraphrase. A qualified, conditional or differently worded input keeps free narration.
    const action = normText(ctx.env.text).replace(/^\*+|[.!*]+$/g, '').trim();
    const asked = /^(?:i )?(?:(?:continue|keep) )?(?:look(?:ing)?|search(?:ing)?|hunt(?:ing)?) for (.+)$/.exec(action)?.[1];
    if (!asked || (asked !== 'more' && !namesIndividuals(asked, pop.species))) return null;
    const hunts = Object.values(s.quests).filter(q => q.status === 'active' && (q.taker || 'pc') === 'pc' &&
        q.hunt?.at === at && q.hunt.age === 'adult' && q.objectives?.length === 1 && sameSpecies(q.objectives[0].what, pop.species));
    if (hunts.length !== 1) return null;
    const [progress] = defeatTally(s, content, hunts[0]);
    if (!progress?.killed || progress.done >= progress.qty) return null;
    const members = Object.values(s.entities).filter(e => e.kind === 'creature' && e.population_at === at);
    // Never invent a twin for a living individual, or pull an absent individual back from another scene.
    // The full hunt must have just made concrete progress right here; having killed that species at some point is insufficient.
    if (members.some(e => e.status !== 'dead')) return null;
    const killedHere = members.some(e => s.scene.present.includes(e.id) &&
        truth(s, e.id, 'status')[0]?.since?.turn === s.turn - 1);
    const prior = s.searches?.at(-1);
    const stillSearching = prior?.turn === s.turn - 1 && prior.at === s.scene.at && !prior.success && prior.hunt_population === at;
    return killedHere || stillSearching ? at : null;
}

export function bookHuntContact(s, content, at, dice, emit) {
    const pop = s.places[at].population;
    const id = 'mon.' + slug(pop.species) + '.hunt.' + s.turn;
    if (s.entities[id]) return null;
    const entity = { id, kind: 'creature', name: null, species: pop.species, anchor: pop.anchor,
        descriptors: [], traits: '', status: 'alive', location: s.scene.location, at: s.scene.at,
        met_at: s.scene.at, population_at: at, life_stage: 'adult', card: {},
        created: { turn: s.turn, minute: s.clock.minute }, source: { kind: 'engine', why: 'hunt' } };
    emit({ t: 'entity.created', d: { entity } });
    emit({ t: 'scene.entered', d: { id, band: 'MEDIUM' } });
    materialise(s, content, dice, emit, id);
    return id;
}
