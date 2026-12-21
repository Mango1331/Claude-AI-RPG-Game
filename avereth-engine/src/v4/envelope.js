// Gen 3.5: the World/Reaction Envelope (docs/ARCHITECTURE_GEN35.md §2.3). Before the narrator writes, the engine
// computes from the state which causally relevant reactions of the people and creatures here are free, which need a
// cause the story gives first, which are impossible and which are already the engine's. The narrator sees only the
// limits (the engine block's WORLD ENVELOPE); inside them the story decides who helps, refuses, leaves, bluffs or
// hesitates. After the reply, the world applier asks the same functions about what the extractor reported, at the
// state of each step: one constraint, two uses. Nothing here is a new rule: the violence policy is the fight's own
// (src/policy.js, shared with npcDecide), who may take Alaric's coin or things is the world applier's coercion rule.
import {canReact} from './local_danger.js';
import { normText } from '../util.js';
import { opensViolence } from '../policy.js';
import { templateFor } from '../content.js';
import { deriveCharacter } from '../derived.js';
import { truth, statusOf } from '../knowledge.js';
import { sceneHandle } from './scene_handles.js';
import { populationByKey } from './population.js';

export const ENVELOPE_VERSION = 'envelope-2';

// who may fine or confiscate (an authority) and who may rob (a hostile robber), by role
const AUTHORITY_ROLE = /\b(?:guard|watch(?:man)?|sergeant|captain|constable|reeve|bailiff|magistrate|official|officer|toll ?keeper|tax|customs|steward|marshal|warden)\b/i;
const HOSTILE_ROLE = /\b(?:bandit|thief|robber|brigand|cutpurse|pickpocket|thug|highwayman)\b/i;

/** An NPC's template as the fight would build it (engine.js materialise): its own, by its words, else a commoner. */
function templateOf(content, e) {
    const words = [...(e.descriptors || []), e.traits || ''].join(' ');
    return content.templates.get(e.template) || templateFor(content, words) || content.templates.get('commoner') || null;
}

/** Is the actor hurt (its HP below its maximum)? */
function hurt(content, e) {
    if (e.profile) return (e.profile.hp ?? e.profile.max_hp) < e.profile.max_hp;
    if (e.sheet && Number.isFinite(e.sheet.hp)) return e.sheet.hp < deriveCharacter(e.sheet, content).maxHp;
    return false;
}

/** What the violence policy reads about an actor, from the state as it is now. */
export function actorTraits(state, content, id, { c = false } = {}) {
    const e = state.entities[id];
    const sapient = e.kind !== 'creature';
    // 4.3.0-c.6.6.24 (livetest 21.10.2026): on the planner path no personality category decides (skeletons fought as
    // skittish rats retreated turn after turn); what counts is harm, hostility and an outlaw's role
    const temperament = c ? null : sapient
        ? e.card?.temperament || e.sheet?.generated?.temperament || templateOf(content, e)?.temperament || null
        : e.profile?.temperament || content.anchors.get(e.anchor || e.profile?.anchor)?.temperament || null;
    return {
        sapient, temperament, ...(c && sapient ? { hostileRole: HOSTILE_ROLE.test(roleText(state, id)) } : {}),
        attitude: state.relations?.[`rel.${id}.attitude.pc`]?.value ?? 0,
        harmed: hurt(content, e),
        band: state.scene?.positions?.[id]?.band || null,
    };
}

/**
 * May this actor turn on Alaric now (a hostile commitment, an attack intent)? Someone the same reply introduces is
 * free (an ambush is the world's move); someone already fighting or committed is the engine's.
 * @returns {{ok: boolean, rule?: string, why: string}}
 */
export function mayOpenFight(state, content, id, { newInAnswer = false, c = false } = {}) {
    const e = state.entities[id];
    if (!e || e.kind === 'location') return { ok: true, why: 'not an actor the envelope knows (the world rules decide)' };
    if (newInAnswer) return { ok: true, why: 'introduced by this reply' };
    if (state.encounter?.combatants?.[id]) return { ok: true, why: 'already fighting' };
    if ((state.pending_combat || []).some((p) => p.by === id)) return { ok: true, why: 'already committed' };
    const traits = actorTraits(state, content, id, { c });
    const v = opensViolence(traits);
    // Prototype C (4.3.0-c.4): an animal's temperament is a strong tendency, not a law. The story may give it a cause
    // (cornered, its mate killed); the engine still resolves the attack on the animal's own turn, damage included.
    // People keep their rule (provoked_only)
    return c && !v.ok && !traits.sapient ? { ...v, ok: true, tendency: true } : v;
}

/** The words of an actor's role (occupation, descriptors, look, template). */
function roleText(state, id) {
    const e = state.entities[id];
    return [truth(state, id, 'occupation')[0]?.o, ...(e?.descriptors || []), e?.traits, e?.template].filter(Boolean).join(' ');
}

/**
 * May this actor take Alaric's coin or things? A fine or a confiscation needs an authority, a robbery a hostile robber
 * (or one committed to a fight with him, or fighting him now). The other side of a sale is decided before (the world
 * applier).
 * @returns {{ok: boolean, why?: string}}
 */
export function mayTake(state, by, kind) {
    // .185 (Monster A1 review R1): an authority or an outlaw is a person's role; a creature's words ("bred as a guard",
    // "kept by a thief") name no office and no robber (its full look is read since .184). A creature still takes what
    // a fight with him gives it (below), as before
    const role = state.entities[by]?.kind === 'npc' ? roleText(state, by) : '';
    if ((kind === 'confiscation' || kind === 'fine') && !AUTHORITY_ROLE.test(role)) return { ok: false, why: `${kind} needs an authority (a guard, an official)` };
    // in a fight: only one who fights against him there (review of 4.2.0: any running fight let the merchant rob him)
    const fighting = state.encounter?.combatants?.[by]?.side === 'hostile';
    if (kind === 'robbery' && !(HOSTILE_ROLE.test(role) || state.pending_combat?.some((p) => p.by === by) || fighting)) return { ok: false, why: 'a robbery needs a hostile robber' };
    return { ok: true };
}

/**
 * The envelope of the scene: every living actor here (outside a fight) with what the policy says about turning on
 * Alaric and about taking his coin or things.
 * @returns {{v: string, fight: null|'running', actors: {id: string, label: string, fight: object, fine: boolean, rob: boolean}[]}}
 */
export function reactionEnvelope(state, content, { c = false } = {}) {
    if (state.encounter) return { v: ENVELOPE_VERSION, fight: 'running', actors: [] };
    const here = (state.scene?.present || []).filter((id) => id !== 'pc' && state.entities[id] && ['npc', 'creature'].includes(state.entities[id].kind) && statusOf(state, id) !== 'dead');
    return {
        v: ENVELOPE_VERSION, fight: null,
        actors: here.map((id) => ({
            id, label: sceneHandle(state, content, id), fight: mayOpenFight(state, content, id, { c }),
            fine: mayTake(state, id, 'fine').ok, rob: state.entities[id].kind === 'npc' && mayTake(state, id, 'robbery').ok,
        })),
    };
}

const RULE_LINES = {
    // .281 Gegenreview 2 (ENT-143, S11): the cause is harm, or hostility shown in deed (theirs: a fight stance shown in
    // what they do; his: an attack), never in word alone (an insult or a threat gives offence, a regard note, no fight
    // stance: world.js stanceRefusal); until here the line named an insult and a threat as the cause. The line keeps its
    // length (no token more in the engine block)
    provoked_only: (names) => `Violent only once the story gives them cause first (harm or hostility in deed): ${names}.`,
    cornered_only: (names) => `Flee from threats; fight only when cornered (ENGAGED): ${names}.`,
    reach_only: (names) => `Fight only what comes within reach (ENGAGED): ${names}.`,
};
// Prototype C (4.3.0-c.4): the same animals, their temperament a tendency the story may overrule with a cause
const TENDENCY_LINES = {
    cornered_only: (names) => `Skittish by nature, a tendency and not a law: they flee from threats and fight when cornered or given cause: ${names}.`,
    reach_only: (names) => `Defensive by nature, a tendency and not a law: they fight what comes within reach, or when given cause: ${names}.`,
};

/**
 * The narrator's part of the envelope (the engine block's WORLD ENVELOPE): only the limits, grouped, nothing for a
 * scene without them. A V4 story outside a fight; the fight's own block rules it otherwise. On the planner path (c)
 * an animal's temperament is named as the tendency it is there.
 * @returns {string[]}
 */
export function envelopeLines(state, content, { c = false, pulse = null, auth = null } = {}) {
    if (state.mode === 'creation') return [];
    const env = reactionEnvelope(state, content, { c });
    if (env.fight) return [];
    const lines = [];
    for (const [rule, line] of Object.entries(RULE_LINES)) {
        const names = env.actors.filter((a) => (!a.fight.ok || a.fight.tendency) && a.fight.rule === rule).map((a) => a.label);
        if (names.length) lines.push(((c && TENDENCY_LINES[rule]) || line)(names.join(', ')));
    }
    const fine = env.actors.filter((a) => a.fine).map((a) => a.label);
    const rob = env.actors.filter((a) => a.rob).map((a) => a.label);
    if (fine.length || rob.length) {
        lines.push(`Only ${[fine.length ? `${fine.join(', ')} (a fine or confiscation)` : null, rob.length ? `${rob.join(', ')} (a robbery)` : null].filter(Boolean).join(' and ')} may take Alaric's coin or things.`);
    }
    // A visible resident needs an opportunity, not a random encounter.
    // Leaving, searching a bound group and concealing yourself retain their own rules.
    if (c && !auth?.gos?.length && !auth?.sneak && !auth?.rest && !state.scene.passage &&
        pulse?.exposure !== 'pause' && !['growth','learning','hard_stop','invalid','board','dungeon_ahead'].includes(pulse?.reason)) {
        const ready = env.actors.filter(({id,fight}) => {
            const e=state.entities[id];
            if (e.source?.why==='wild hunt' && e.created?.turn===state.turn) return false;
            return fight.ok && canReact(state,id) && (e.kind==='creature' ? e.threat!==false :
                state.scene.threats?.includes(id) || HOSTILE_ROLE.test(roleText(state,id)));
        });
        if (ready.length) lines.push('Already here ('+ready.slice(0,5).map(a=>a.label).join(', ')+
            (ready.length>5?' and their fellows':'')+'): act on their purpose now. With a clear opening they can attack Alaric first. For a real strike use the exact name above as subject and Alaric as direct object. A clash with others stays theirs.');
    }
    // PULSE package A (src/v4/pulse.js): the standing rule for everyone the reply brings in (no per-turn line when quiet)
    if (pulse?.governs) {
        const exception = soughtException(state, pulse);
        const local = auth?.localInitiative;
        if (local) {
            const where=local.at===state.scene.at ? 'Here' : 'Only on actual arrival at '+state.places[local.at].name+(local.groups?' (wilderness)':'')+', never en route';
            const actors=local.ids ? 'the visible survivors on the arrival roster' :
                'one local group ('+local.groups.map(g=>(g.count===1?'1':'1–'+g.count)+' × '+g.species).join(' OR ')+')';
            lines.push('LOCAL INITIATIVE — '+where+', '+actors+' may strike first. Let alert hunters or guards act on a clear opening. Show their purpose and approach. For a committed attack use a clear subject and direct object: “<attacker> attacks Alaric”. Use the exact name or species, plural for a group acting together. Describe the strike, stop before impact. A warning alone leaves him free. Nobody new takes his coin or things.');
        } else lines.push((pulse.open && pulse.kind === 'danger'
            ? 'Someone new in this reply attacks Alaric only as the ONE hostile group the PULSE line names; nobody new takes his coin or things in this reply (they may demand).'
            : 'Nobody new in this reply attacks Alaric or takes his coin or things (they may threaten or demand; his answer is his own).') + exception);
    }
    return lines;
}

/**
 * .163 (review of .162, R1): the contact he sought this turn, as the world applier allows it (src/v4/world.js,
 * pulse.js soughtMatch): only that population or contract target, only where he actually is (a leg's target only once
 * he has arrived), never anyone else; nothing of his taken by them either. '' when he sought nothing.
 */
function soughtException(state, pulse) {
    const travel = pulse.exposure === 'travel';
    const parts = [];
    const seeking = new Set((pulse.sought || []).map((x) => x.population).filter(Boolean));
    for (const x of [...(pulse.sought || []), ...(pulse.hunts || [])]) {
        if (x.hunt && seeking.has(x.population)) continue; // the same population: named once, as what he seeks now
        if (x.population) {
            // Arch-Paket 3 (§13.4.5): a population of an area, by its key (population.js)
            const pop = populationByKey(state, x.population);
            if (!pop) continue;
            const where = state.places[pop.area]?.name || pop.area;
            const text = x.hunt
                ? `the ${pop.species} of his hunt in ${where}, while he is in their habitat`
                : `the ${pop.species} of ${where} he is seeking${travel ? `, only once he has actually reached ${where} (never on the way there)` : ', where he actually is'}`;
            if (!parts.includes(text)) parts.push(text);
        } else if (x.contract) {
            const q = state.quests?.[x.contract];
            const what = (q?.objectives || []).find((o) => o.what)?.what;
            if (what) parts.push(`the ${what} of his contract "${q.title || q.id}" he is seeking, where he actually is`);
        }
    }
    return parts.length ? ` Exception he sought himself: ${parts.join('; ')} may meet him and turn on him; they take nothing of his either.` : '';
}

/** The engine block's section, or ''. */
export function envelopeBlock(state, content, { c = false, pulse = null, auth = null } = {}) {
    const lines = envelopeLines(state, content, { c, pulse, auth });
    return lines.length ? `WORLD ENVELOPE (causal limits for this reply; inside them the story is free):\n${lines.map((l) => `- ${l}`).join('\n')}` : '';
}

// The V4 commitment already means an attack on Alaric. A nonstandard
// explicit target may contradict that meaning, never silently change it.
export function conflictsWithPcTarget(d) {
    return ['target', 'targets', 'against'].some(key => {
        if (!Object.hasOwn(d, key)) return false;
        const names = [d[key]].flat();
        return names.length !== 1 || typeof names[0] !== 'string' || !['pc', 'alaric'].includes(normText(names[0]));
    });
}

// Evidence of an actual directed deed. Look for an actor, an action and
// its *object*, in order. A later witness in the same sentence is no target.
// This narrows an extractor commitment. It never supplies a missing one.
const ACTION = /\b(?:attacks?|attacked|lung(?:e[sd]?|ing)|pounc(?:e[sd]?|ing)|charg(?:e[sd]?|ing)|rush(?:es|ed|ing)?|surg(?:e[sd]?|ing)|ambush(?:es|ed)?|strik(?:es?|ing)|struck|stabs?|stabbed|slash(?:es)?|swings?|swung|shoots?|shot|looses?|fired|fires|launch(?:es|ed)?|leaps?|springs?|sprang|sprung|bites?|snaps?|opens? fire|hurls?|hurled|drives?|drove|brings?|throws?|threw|slams?|rams?|spews?|tears?)\b/g;
// A fight already in progress can disqualify an implicit reinforcement,
// but it never supplies a new commitment, intent or ally.
const CLASH = /\b(?:(?:is |are )?(?:fighting|battling|grappling)|fights?|battles?|grapples?)(?: with)?\b/g;
const UNCERTAIN = /\b(?:if|unless|would|could|might|will|yesterday|previously|ago|last (?:night|spring|year)|rumou?rs?|believes?|threaten\w*|ready to|prepar\w* to|about to|pretend\w* to|refus\w* to|not|never|almost|nearly)\b|n't\b/;
const DELIVERY = /^(?:(?:his|her|its|their|a|an|the) )?(?:(?:long|short|heavy|raised) )?(?:knife|blade|sword|axe|spear|stone|boulder|fist|claw|arrow|bolt|dagger|club|hammer|jaws?|teeth)s?\b\s*/;
const AIM = /^(?:(?:straight|directly|right|forward|down|out|up) )*(?:at|towards?|into|onto|on|for|against)\s+/;
const PC_TARGET = /^(?:alaric|pc|you)\b(?!'s)/;
const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function attackCommitted(prose, evidence = null, labels = [], others = [], { danger = false, soleOpponent = false, targets = [], againstOther = false, ongoing = false } = {}) {
    if (!prose?.trim() || (evidence && !normText(prose).includes(normText(evidence)))) return false;
    const mentions = (names, own) => [...new Set(names.filter(Boolean).map(normText))]
        .filter(name => name.length > 1 && !/^(?:a|an|the|it|he|she|they|him|alaric|you|pc)$/.test(name))
        .map(name => ({ re: new RegExp(`\\b${esc(name)}\\b`, 'g'), own, length: name.length }));
    const actors = [...mentions(labels, true), ...mentions(others, false)];
    const more = targets.filter(Boolean).map(x => new RegExp(`^${esc(normText(x))}\\b`));
    const clauses = prose.replace(/"[^"\n]*"|“[^”\n]*”/g, '').replace(/[*_]/g,' ').split(/[.!?;\n]+/).map(normText);
    let previous = null, pcNamed = false;
    for (const clause of clauses) {
        const found = actors.flatMap(a => [...clause.matchAll(a.re)].map(m => ({ index: m.index, ...a })));
        // A specific handle outranks a kind contained in it ('Wolf B' vs 'wolf').
        const named = found.filter(a => !found.some(b => b.length > a.length && b.index <= a.index && b.index + b.length >= a.index + a.length))
            .sort((a, b) => a.index - b.index);
        if (!UNCERTAIN.test(clause)) for (const m of (againstOther && ongoing ? [...clause.matchAll(ACTION), ...clause.matchAll(CLASH)] : clause.matchAll(ACTION))) {
            const prefix = clause.slice(0, m.index);
            const before = named.filter(a => a.index + a.length <= m.index);
            let subject = before.at(-1);
            // Do not attribute an intervening predicate or an unnamed third
            // actor's action to the last named person. Allow coordinated subjects.
            if (subject) {
                const gap = prefix.slice(subject.index + subject.length).trim();
                if (gap && !/^(?:[a-z]+ly|now|then|and|both|all)$/.test(gap) &&
                    !(/\band$/.test(gap) && !/\b(?:as|while|when|who|that|if|then|the other|he|she|they|it)\b/.test(gap))) continue;
                for (let i = before.length - 2; i >= 0; i--) {
                    const a = before[i], next = before[i + 1];
                    if (a.index + a.length > next.index || !/^[\s,]*(?:and|&)?[\s,]*$/.test(clause.slice(a.index + a.length, next.index))) break;
                    if (a.own) subject = a;
                }
            } else if (!others.length && /^(?:he|she|it|they)\s+$/.test(prefix)) subject = previous;
            if (!subject?.own) continue;
            const tail = clause.slice(m.index + m[0].length).trim();
            const aimed = tail.replace(DELIVERY, '').replace(AIM, '');
            // A weapon must have a direction. Its possessor is not its victim.
            if (DELIVERY.test(tail) && !AIM.test(tail.replace(DELIVERY, ''))) continue;
            const direct = PC_TARGET.test(aimed) ||
                (danger && soleOpponent && pcNamed && /^him\b/.test(aimed)) ||
                (!others.length && /^him\b/.test(aimed) && /\balaric\b/.test(prefix));
            if (againstOther) {
                const object = aimed.replace(/^(?:the|a|an) /, '');
                if (!direct && named.some(a => !a.own && a.index === clause.length - object.length)) return true;
            } else if (direct || more.some(re => re.test(aimed))) return true;
            // An already bound danger can rush his camp or launch an
            // unqualified assault together. No named third-party object.
            else if (danger && !named.some(a => !a.own && a.index > m.index) &&
                /^(?:(?:the|his|your) camp|(?:forward |in )?to (?:attack|strike))$/.test(tail)) return true;
        }
        pcNamed ||= /\balaric\b(?!'s)/.test(clause);
        previous = named.length === 1 ? named[0] : null;
    }
    return false;
}
