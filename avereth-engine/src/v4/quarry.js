// A world hunt names a population by its place. The DEFEAT description is player prose.
// The normal search roll and the accepted visit own the action; a contract alone finds nothing.
import { materialise } from '../engine.js';
import { normText, slug } from '../util.js';
import { truth } from '../knowledge.js';
import { newThreadId, threadCurrent } from '../threads.js';
import { kindOf } from './domain.js';
import { trueDungeonOf } from './dungeon.js';
import { defeatTally } from './guild.js';
import { placeSide, sceneRelation } from './movement.js';
import { populationsAt } from './population.js';
import { focusNames } from './pulse.js';

const outdoor = (s, content, at) => !trueDungeonOf(s, at) && placeSide(s, content, at) === 'outside';
const member = (e, pop) => e.kind === 'creature' && e.population_at === pop && e.life_stage === 'adult';

// Read the named object up to a location or modifier, using the existing species noun-phrase
// reader. A complement ("sign of the wolf") is evidence about that animal, not the animal.
function individual(phrase, species) {
    const subject = kindOf(phrase);
    return subject.head === kindOf(species, { species: true }).head && !subject.phrase.has('of')
        && !subject.phrase.has('or') && !subject.phrase.has('and');
}

export function chosenQuarry(s, content, c, ctx, at) {
    if (!ctx.pulse || !outdoor(s, content, at) || s.encounter || s.pending_combat?.length || s.scene.threats?.length) return null;
    const quote = normText(c.quote || '').trim();
    const input = normText(ctx.env.text);
    const start = input.indexOf(quote);
    if (!quote || start < 0) return null;
    const prefix = input.slice(0,start).replace(/^\*+/, '').trimEnd();
    const clause = !prefix || /[.,;:!?]$|\b(?:and|then)$/u.test(prefix);
    const whole = s => normText(s).replace(/^\*+|[.!*]+$/g,'').trim();
    const pops = populationsAt(s, at).filter(id => sceneRelation(s, content, id, at)?.scene);
    const matches = [];
    for (const id of pops) {
        const pop = s.places[id].population;
        if (!focusNames(content, c.what || quote, pop.species)) continue;
        const hunts = Object.values(s.quests || {}).filter(q => q.status === 'active' && (q.taker || 'pc') === 'pc'
            && q.hunt?.at === id && q.hunt.age === 'adult' && q.objectives?.length === 1);
        if (hunts.length !== 1) continue;
        const [progress] = defeatTally(s, content, hunts[0]);
        if (!progress || progress.done >= progress.qty) continue;
        const seen = Object.values(s.entities).some(e => member(e,id) && e.status !== 'dead' && at === s.scene.at && s.scene.present.includes(e.id));
        const trail = Object.values(s.threads || {}).some(t => t.kind === 'sign' && t.status === 'open' && t.at === at
            && threadCurrent(s,t) && focusNames(content,t.text,pop.species));
        if (!progress.killed && !seen && !trail) continue;
        const direct = clause && !/\bnot\b|n't\b/.test(quote) && /\S\s+for\s+([^,;.!?]+)/i.exec(quote)?.[1];
        // An explicitly quoted search with a direct object (“I search out the third
        // reedsnake”) names the activity itself. No dictionary of alternative hunt verbs.
        const words = quote.replace(/^i\s+/,'').split(/\s+/);
        const kinds = content.commandVocab.commands.find(a => a.type === 'activity').args.kind.enum;
        if (words[0] !== c.kind && kinds.includes(words[0])) continue;
        const object = direct || (clause && words[0] === c.kind ? words.slice(1).join(' ') : null);
        const localKill = Object.values(s.entities).some(e => member(e, id) && e.status === 'dead'
            && s.scene.present.includes(e.id) && truth(s, e.id, 'status')[0]?.since?.turn === s.turn - 1);
        // An elliptical continuation has a referent only directly after the known local kill.
        const recent = localKill && at === s.scene.at;
        const more = direct === 'more' && recent;
        const selection = recent && whole(input) === whole(quote)
            && whole(quote).replace(/^(?:the\s+)?(?:next\s+)?/,'') === normText(pop.species);
        if (!more && !focusNames(content, quote, pop.species, content.anchors.get(pop.anchor))) continue;
        const namesAnimal = individual(c.what || '', pop.species);
        const aimed = namesAnimal && (selection || more || (object && individual(object, pop.species)));
        if (namesAnimal && !aimed) continue;
        const subject = kindOf(String(c.what || '').split(/\bof\b/i)[0]).head;
        matches.push({ population:id, goal:aimed ? 'individual' : 'evidence', ...(!aimed && subject ? { subject } : {}) });
    }
    return matches.length === 1 ? matches[0] : null;
}

export function localQuarry(s, content, q) {
    return outdoor(s, content, s.scene.at) && sceneRelation(s, content, q.population)?.scene;
}

export function findIndividual(s, content, q, dice, emit) {
    if (q.goal !== 'individual' || !localQuarry(s, content, q) || s.encounter || s.scene.threats?.length
        || s.scene.approaching || s.pending_combat?.length) return null;
    const pop = s.places[q.population].population;
    // Do not move an existing animal back from another visit, or add an unseen twin.
    const live = Object.values(s.entities).filter(e => member(e, q.population) && e.status !== 'dead');
    if (live.length) return live.length === 1 && s.scene.present.includes(live[0].id) ? { kind: 'contact', ref: live[0].id } : null;
    const id = 'mon.' + slug(pop.species) + '.hunt.' + s.turn;
    if (s.entities[id]) return null;
    emit({ t:'entity.created', d:{entity:{ id, kind:'creature', name:null, species:pop.species, anchor:pop.anchor,
        descriptors:[], traits:'', status:'alive', location:s.scene.location, at:s.scene.at, met_at:s.scene.at,
        population_at:q.population, life_stage:'adult', card:{}, created:{turn:s.turn, minute:s.clock.minute},
        source:{kind:'engine', why:'hunt'} }} });
    emit({t:'scene.entered', d:{ id, band:'MEDIUM' }});
    materialise(s, content, dice, emit, id);
    return { kind:'contact', ref:id };
}

// For a turn with movement, first use what World actually admitted there. A local
// trail is a complete, actionable outcome even when the ultimate aim is the animal.
export function reportedQuarry(s, content, q, events) {
    if (!localQuarry(s, content, q)) return null;
    const animals = events.filter(e => e.t === 'scene.entered').map(e => s.entities[e.d.id])
        .filter(e => e && member(e, q.population) && e.status !== 'dead' && s.scene.present.includes(e.id));
    if (q.goal === 'individual' && animals.length === 1) return { kind:'contact', ref:animals[0].id };
    const pop = s.places[q.population].population;
    const sign = events.filter(e => e.t === 'thread.set').map(e => s.threads[e.d.thread.id]).find(t =>
        t?.kind === 'sign' && t.status === 'open' && sceneRelation(s, content, t.at)?.scene
        && focusNames(content, t.text, pop.species, content.anchors.get(pop.anchor))
        && (!q.subject || kindOf(t.text).words.has(q.subject) || kindOf(t.kind).head === q.subject));
    return sign ? { kind:'trail', ref:sign.id } : null;
}

// A successful approach to a sign can locate spoor without bringing an animal
// into reach. Preserve the resulting handle for the existing 'go to mark' action.
export function quarryTrail(s, q, emit) {
    const known = Object.values(s.threads || {}).find(t => t.quarry === q.population && t.at === s.scene.at && threadCurrent(s, t));
    if (known) return { kind:'trail', ref:known.id };
    const id = newThreadId(s), at = {turn:s.turn, minute:s.clock.minute};
    const species = s.places[q.population].population.species;
    emit({t:'thread.set', d:{thread:{id, kind:'sign', status:'open', at:s.scene.at, quarry:q.population,
        text:`A fresh trail of the ${species} leads on from here. Its signs can be followed from this spot.`,
        since:at, updated:at, source:{kind:'engine', why:'search'}}}});
    return { kind:'trail', ref:id };
}
