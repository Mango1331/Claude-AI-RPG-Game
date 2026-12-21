import {visibleToPc,observedRecord} from '../party_line.js';
import {visiblePatterns} from './monster_patterns.js';
import {fieldContactText} from './battlefield.js';
// Kampfregie (.303, Fachplan 12 of the research "Hybride Kampfarchitektur").
//
// The engine resolves every fight round alone (combat.js runCombat) and the stage plays it from the booked records alone.
// What a round still needs a narrator (N) and an extractor (X) for is the story: a person who speaks, a turning point, the
// end. This module decides, from the booked data of one HUD round and nothing else (no model, no word list), the voice of
// that round: C, the narrator tells it (N + X, the turn as ever); B, a local round with a short commentary; A, a local
// round, the receipt and the stage alone. The narrator decides what happens at a told moment; the engine only decides when
// to ask. Whatever the voice, the engine books the round alike (localTurnEnd: the turn end of a reply without a report).
//
//   settings.combatNarration, the player's modes (src/settings.js PLAYER_MODES):
//     'adaptive'    a social or story moment (a known face, a companion, a special opponent, someone
//                   who leaves or turns) is told; a turning point without that weight
//                   (his peril, a beast's last stand, an elite hurt) gets a commentary; a round with no beat is local
//     'narrated'    every round is told (the engine's value when the key is missing: tests, replay)
//     'mechanical'  every such round stays local, the end of the fight too, except what is always told
//   rows for tests and the replay only (VOICES): 'hybrid', 'hybrid_strict' (local only alone against creatures without a
//   mind of their own), 'commentary' (every local round commented)
//   Always told: own words (a typed message, HUD + own text, the composer's "Runde erzählen"), Alaric's death, a
//   development (a Skill, an offer), a world answer at the turn end (beat 'world'). Without the stage
//   (settings.combatStage false: the classic view has no film) every round is told, except in 'mechanical'.
//   Beats are a register (BEATS): each one reads before/after state and the outcome and has a weight; VOICES gives each
//   weight its voice per mode. A new mechanic that should be told (a boss phase) adds one entry here.
//
// What a local round books and hands on:
//   - It runs the turn end a reply would run (localTurnEnd: world.js applyWorld with an empty report): contract seals, a
//     Dungeon level cleared, perception, his introduction. A fight that turn end opens, or someone it brings into the
//     fight, is told (beat 'world'), and the reply runs the turn end as always.
//   - What a local fight end granted (loot, a special reward) is kept as booked (grantSnapshot: name, units, kind, use) and
//     named to the next told reply's extractor and turn end as the engine's grant (untoldGrants: runtime.js
//     extractionRequest, world.js applyWorld): its telling books nothing twice, also when it was spent or sold meanwhile.
//   - A fight's end books its duration (combatClock: ROUND_SECONDS a round) in every mode; the extractor books none for a
//     fight turn (world.js time_authority), and the told reply after a fight that ended untold counts its time against
//     the fight's booked minutes first (world.js untoldFightMin).
//   - The state keeps every booking of every untold round. The next told turn gets them as one compact block
//     (combatSinceBlock, registered source "combat_since") within its token cap: older fights folded, never re-booked.
//   - The special states of a turn come from one list (turn_kind.js), not from a list of this module's own.
//
// The commentary (voice B): one short model call (commentRequest: the round's booked facts, nothing of the world, no
// card, no history), shown above the receipt. It binds nothing: never extracted, never a game event, never in the
// narrator's context. It is fail-soft: an error, an empty answer or no answer within COMMENT_TIMEOUT_MS leaves the round
// a mechanical one (runtime.js commentRound).
import { linkReceipt } from './links.js';
import { negotiators } from './surrender.js';
import { turnPanel } from '../display.js';
import { estimateTokens } from '../util.js';
import { skillOf } from '../content.js';
import { applyWorld } from './world.js';
import { engineGrants } from './loot.js';
import { slipId } from './guild.js';
import { specialTurn, negotiating } from './turn_kind.js';
export { PLAYER_MODES } from '../settings.js';

export const COMBAT_NARRATION = Object.freeze(['narrated', 'hybrid', 'hybrid_strict', 'mechanical', 'commentary', 'adaptive']);
export const DIRECTOR_VERSION = 6;
/** HP thresholds of the beats (a share of max HP); crossing one from above opens the story once. */
export const THRESHOLDS = Object.freeze({ peril: 0.25, hurt: Object.freeze([0.5, 0.25]), champion: 0.5 });
/**
 * One director, three voices. Every Kampfregie mode is a row of this table: the voice each weight of
 * a beat gets, and the voice of a round without one ('none'). C: the narrator tells it (N + X, the turn as today);
 * B: a local round with a commentary (commentRequest: one short call, no X, binding nothing); A: a local round, the
 * receipt and the stage alone. The strongest voice of a round's beats wins (C over B over A). The weights: 'always' (his
 * death, a development, the world), 'beat' (a turning point), 'scope' (outside the narrow trial scope of hybrid_strict),
 * 'social' (a beat with people in it, socialBeat; only where a mode tells it apart from 'beat', else it keeps 'beat').
 */
export const VOICES = Object.freeze({
    hybrid: Object.freeze({ always: 'C', social: 'C', beat: 'C', scope: 'A', none: 'A' }),
    hybrid_strict: Object.freeze({ always: 'C', social: 'C', beat: 'C', scope: 'C', none: 'A' }),
    mechanical: Object.freeze({ always: 'C', social: 'A', beat: 'A', scope: 'A', none: 'A' }),
    commentary: Object.freeze({ always: 'C', social: 'B', beat: 'B', scope: 'B', none: 'B' }),
    adaptive: Object.freeze({ always: 'C', social: 'C', beat: 'B', scope: 'A', none: 'A' }),
});
const RANK = { A: 0, B: 1, C: 2 };
/** The commentary's length in words: the request's guide, and the display's hard cut (a cut ends at a sentence). */
export const COMMENT_WORDS = Object.freeze({ min: 30, max: 80, cut: 120 });
/**
 * The longest a commentary stays eligible for the current receipt, in ms (fail-soft: then it stands alone, the answer is dropped). The
 * request is not aborted: a local abort proves no remote end, and the provider lease (request_control.js) would then hold
 * the next told turn; the next call queues behind it instead.
 */
export const COMMENT_TIMEOUT_MS = 15000;
/** The registered cap of the source combat_since in tokens (context_sources.js); the block keeps itself within it. */
export const SINCE_CAP = 420;
/** The seconds one fight round stands for (combatClock): a fight of up to six rounds takes a minute. */
import { ROUND_SECONDS, combatMinutes } from './combat_time.js';
export { ROUND_SECONDS };
/** The length a told fight moment aims at in the Kampfregie modes, in words: a guide for the narrator, never a cut. */
export const TOLD_WORDS = Object.freeze([80, 120]);

export const combatNarration = (settings = {}) => (COMBAT_NARRATION.includes(settings?.combatNarration) ? settings.combatNarration : 'narrated');

/** The player added nothing of his own to the HUD choice: the message is the composer's generated sentence or label. */
export function ownWords(input) {
    if (!input || input.narrate === true) return true;
    return !(input.mode === 'hud_roleplay' && (input.generated === true || input.text === input.label));
}

const outcomeOf = (events = []) => events.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome || null;
const share = (c) => (c?.fixed?.max_hp ? Math.max(0, c.current.hp) / c.fixed.max_hp : 1);
const fallen = (c) => !!(c?.current?.defeated || c?.current?.hp <= 0);
/** Why a combatant is out of the fight, or null: dead (0 HP), escaped, surrendered, stood down by terms. */
const fate = (c) => (fallen(c) ? 'fell' : c?.current?.escaped ? 'escaped' : c?.current?.surrendered ? 'surrendered' : c?.current?.peace ? 'stood down' : null);
const crossed = (b, a, limit) => !!b && !!a && share(b) > limit && share(a) <= limit;
const crossedAny = (b, a, limits) => limits.some((x) => crossed(b, a, x));
/**
 * Before a fight's first round there is no encounter: everyone in it starts on the side they hold now, with the HP their
 * sheet had before the fight (Alaric, a companion: who enters it hurt crosses no threshold he was already below), or at
 * full strength (a creature without a sheet).
 */
const baseline = (enc, before) => ({ combatants: Object.fromEntries(Object.entries(enc.combatants).map(([id, c]) => {
    const hp = before?.entities?.[id]?.sheet?.hp;
    return [id, { ...c, current: { ...c.current, hp: Number.isFinite(hp) ? hp : c.fixed?.max_hp ?? c.current.hp, defeated: false, escaped: false, surrendered: false, peace: false } }];
})) });
/** A foe with a mind of its own (combat.js tactical): a person's sheet, a sapient creature, a humanoid body plan. */
const minded = (c, after, content) => c.model === 'character' || !!c.fixed?.sapient || !!content?.monsters?.loot?.anchors?.[after?.entities?.[c.id]?.profile?.anchor]?.humanoid;
/**
 * A face Alaric knows: in his party, or someone a booked memory has him share a moment with (knowledge.js sharedHistory).
 * Read on the state BEFORE a round: the memory a fight's end books names its foes, and would make every foe "known".
 */
const known = (state, id) => id !== 'pc' && (!!state?.party?.members?.[id] || (state?.memories || []).some((m) => (m.who || []).includes(id) && (m.who || []).includes('pc')));

/**
 * The beat register. Each test gets {before, after, outcome, enc0, enc1, opening, name, content} (enc0 is the full-strength
 * baseline in a fight's first round) and returns a list of {id, text, weight?}; weight defaults to the entry's.
 * Only booked facts are read: sides, HP, defeat/escape/surrender, type, sapience, joiners, records.
 */
export const BEATS = [
    {id:'pattern',weight:'beat',test:({before,after,outcome,name})=>[
        ...visiblePatterns(after).filter(p=>p.patternRef!=='rush' && !before?.encounter?.pending?.[p.actor])
            .map(p=>({id:p.id,text:name(p.actor)+' · '+p.cue})),
        ...(outcome?.records || []).filter(r=>r.pattern && r.branch!=='step' && visibleToPc(after,r.actor))
            .map(r=>({id:r.pattern+'/'+r.actor,text:name(r.actor)+' · '+r.why})),
    ]},
    {id:'rush',weight:'beat',test:({outcome,name,after})=>(outcome?.records || []).filter(r=>r.rush && visibleToPc(after,r.actor))
        .map(r=>({id:'rush:'+r.actor,text:name(r.actor)+' · '+r.why}))},
    // the fight's end: aftermath, loot, who is left, what the world does with it; his death is told in every mode
    { id: 'closing', weight: 'beat', test: ({ outcome }) => (outcome?.ended ? [{ id: 'closing', text: outcome.ended.pc_dead ? 'the fight is over: Alaric has fallen' : 'the fight is over', ...(outcome.ended.pc_dead ? { weight: 'always' } : {}) }] : []) },
    // a fight that opens against people who can be talked to: their first reaction is story
    { id: 'opening', weight: 'beat', test: ({ opening, after, name }) => {
        if (!opening) return [];
        const talkers = negotiators(after).filter(c=>visibleToPc(after,c.id));
        return talkers.length ? [{ id: 'opening', text: `the fight opens against ${talkers.map((c) => name(c.id)).join(', ')}, who can be talked to` }] : [];
    } },
    // someone joined, left (escaped, surrendered, stood down) or changed sides
    { id: 'cast', weight: 'beat', test: ({ enc0, enc1, opening, name }) => {
        if (!enc0 || !enc1) return [];
        const res = [];
        for (const [id, c] of Object.entries(enc1.combatants)) {
            const was = enc0.combatants[id];
            if (!was) { if (!opening) res.push({ id: `joined:${id}`, text: `${name(id)} joined the fight (${c.side})` }); continue; }
            const f = fate(c);
            if (f && f !== 'fell' && !fate(was)) res.push({ id: `${f.replace(' ', '_')}:${id}`, text: `${name(id)} ${f}` });
            if (was.side !== c.side) res.push({ id: `turned:${id}`, text: c.side === 'hostile' ? `${name(id)} turns on Alaric` : `${name(id)} is no longer his foe (${c.side})` });
        }
        return res;
    } },
    // an ally or companion falls or is near the end of their strength
    { id: 'ally', weight: 'beat', test: ({ enc0, enc1, name }) => Object.values(enc1?.combatants || {}).filter((c) => c.side === 'ally').flatMap((c) => {
        const was = enc0?.combatants?.[c.id];
        if (was && !fate(was) && fallen(c)) return [{ id: `ally_down:${c.id}`, text: `${name(c.id)} (his side) is down` }];
        return !fate(c) && crossed(was, c, THRESHOLDS.peril) ? [{ id: `ally_peril:${c.id}`, text: `${name(c.id)} (his side) is near the end of their strength` }] : [];
    }) },
    // Alaric himself in peril
    { id: 'peril', weight: 'beat', test: ({ enc0, enc1 }) => (crossed(enc0?.combatants?.pc, enc1?.combatants?.pc, THRESHOLDS.peril) ? [{ id: 'peril', text: 'Alaric is near the end of his strength' }] : []) },
    // a foe who can be talked to is badly hurt (half, a quarter), or a comrade of theirs left the fight: how they take
    // it is the narrator's (no morale rule: the beat books nothing and names no reaction)
    { id: 'talker', weight: 'beat', test: ({ enc0, enc1, after, name }) => {
        if (!enc0 || !enc1) return [];
        const talkers = negotiators(after).filter((c) => !fate(enc1.combatants[c.id]));
        const res = talkers.filter((c) => crossedAny(enc0.combatants[c.id], enc1.combatants[c.id] || c, THRESHOLDS.hurt)).map((c) => ({ id: `hurt:${c.id}`, text: `${name(c.id)} is badly hurt` }));
        const gone = Object.values(enc1.combatants).filter((c) => c.side === 'hostile' && fate(c) && enc0.combatants[c.id] && !fate(enc0.combatants[c.id]));
        if (gone.length && talkers.length && !res.length) res.push({ id: `turning:${gone.map((c) => c.id).join('+')}`, text: `${gone.map((c) => `${name(c.id)} ${fate(c)}`).join(', ')}; ${talkers.map((c) => name(c.id)).join(', ')} still stand${talkers.length > 1 ? '' : 's'}` });
        return res;
    } },
    // an elite or boss crosses half its strength (the place for a boss mechanic to announce itself later) or falls
    { id: 'champion', weight: 'beat', test: ({ enc0, enc1, name }) => Object.values(enc1?.combatants || {}).filter((c) => c.side === 'hostile' && ['elite', 'boss'].includes(c.fixed.type)).flatMap((c) => {
        const was = enc0?.combatants?.[c.id];
        if (was && !fate(was) && fallen(c)) return [{ id: `champion_down:${c.id}`, text: `${name(c.id)} (${c.fixed.type}) is down` }];
        return !fate(c) && crossed(was, c, THRESHOLDS.champion) ? [{ id: `champion:${c.id}`, text: `${name(c.id)} (${c.fixed.type}) is badly hurt` }] : [];
    }) },
    // the last foe of a group that was larger: flight, a last stand or a plea are story
    { id: 'last', weight: 'beat', test: ({ enc0, enc1, name }) => {
        if (!enc0 || !enc1) return [];
        const was = Object.values(enc0.combatants).filter((c) => c.side === 'hostile' && !fate(c));
        const now = Object.values(enc1.combatants).filter((c) => c.side === 'hostile' && !fate(c));
        return was.length > 1 && now.length === 1 ? [{ id: `last:${now[0].id}`, text: `${name(now[0].id)} is the last foe standing` }] : [];
    } },
    // a development the engine booked or offers (a Skill taking hold, an offer he answers later): told in every mode
    { id: 'growth', weight: 'always', test: ({ outcome }) => (['learned', 'passive_offers', 'skill_offers', 'class_offers', 'learn_failed'].some((k) => outcome?.[k]?.length)
        || ['skills', 'passives', 'classes'].some((k) => outcome?.booked?.[k]?.length) ? [{ id: 'growth', text: 'a development of his is booked or offered' }] : []) },
    // the N3 scope (hybrid_strict only): companions at his side, a foe with a mind of its own, a flight or a chase
    { id: 'company', weight: 'scope', test: ({ enc0, enc1 }) => ([enc0, enc1].some((e) => Object.values(e?.combatants || {}).some((c) => c.side === 'ally' && !fate(c))) ? [{ id: 'company', text: 'companions fight at his side' }] : []) },
    { id: 'minds', weight: 'scope', test: ({ enc0, enc1, after, content }) => ([enc0, enc1].some((e) => Object.values(e?.combatants || {}).some((c) => c.side === 'hostile' && minded(c, after, content))) ? [{ id: 'minds', text: 'a foe with a mind of its own' }] : []) },
    { id: 'flight', weight: 'scope', test: ({ outcome }) => ((outcome?.records || []).some((r) => r.kind === 'flee' || (r.kind === 'sprint' && r.actor === 'pc') || r.fleeing || r.escaped) || outcome?.ended?.pc_escaped ? [{ id: 'flight', text: 'a flight or a chase' }] : []) },
    // the turn end a local round would run itself (localTurnEnd) answers with the world: a fight it opens, someone it
    // brings into this one, a correction or a refusal for the story. That turn end is the reply's: the round is told (in
    // every mode) and its reply runs it as always
    { id: 'world', weight: 'always', test: ({ end, name }) => {
        if (!end) return [];
        const o = end.opened;
        if (o?.ids?.length) return [{ id: `world:${o.kind}`, text: o.kind === 'started' ? `a fight opens against ${o.ids.map(name).join(', ')}` : `${o.ids.map(name).join(', ')} ${o.ids.length > 1 ? 'join' : 'joins'} the fight` }];
        return end.corrections?.length || end.rejected?.length ? [{ id: 'world:story', text: 'the turn end has something for the story to carry' }] : [];
    } },
];

/** Beats of one round (all modes compute them; the mode decides what they do). */
export function combatBeats(before, after, outcome, { content = null, end = null } = {}) {
    const known=enc=>!enc || !after?.scene?.concealed?.length ? enc :
        {...enc,combatants:Object.fromEntries(Object.entries(enc.combatants).filter(([id])=>visibleToPc(after,id)))};
    const enc1 = known(after?.encounter || null);
    const opening = !before?.encounter && !!enc1;
    const enc0 = known(before?.encounter || (enc1 ? baseline(enc1, before) : null));
    const labels = { ...(before?.encounter ? Object.fromEntries(Object.values(before.encounter.combatants).map((c) => [c.id, c.label])) : {}), ...(outcome?.board?.labels || {}) };
    const name = (id) => (id === 'pc' ? 'Alaric' : labels[id] || enc1?.combatants?.[id]?.label || after?.entities?.[id]?.name || after?.entities?.[id]?.species || id);
    return BEATS.flatMap((b) => b.test({ before, after, outcome, enc0, enc1, opening, name, content, end }).map((x) => ({ weight: b.weight, ...x, beat: b.id })));
}

/**
 * The cue of one booked HUD round: {local, mode, beats, reason}. local: no story turn (no N, no X); the round is shown as
 * a System panel and on the stage, and its records reach the next told turn as "COMBAT SINCE THE LAST REPLY".
 * beats: the beats this mode tells (empty for a local round, whose computed beats are kept in `seen`).
 * @param r the turn's record as executeMappedTurn returned it (before the panel path took it)
 * @param stage false when the host shows no stage (the classic view): the hybrid modes then tell every round
 */
export function combatCue({ before, after, record: r, input, mode = 'narrated', stage = true, content = null, end = null }) {
    const outcome = outcomeOf(r?.events);
    const no = (reason, beats = []) => ({ local: false, mode, beats, reason });
    if (mode === 'narrated' || !VOICES[mode]) return no('mode');
    if (!input || ownWords(input)) return no('own_words');
    if (!outcome || outcome.kind !== 'combat' || outcome.not_started) return no('no_round');
    if (outcome.illegal) return no(outcome.records?.length ? 'refused' : 'no_round');
    if (!before?.encounter && !after?.encounter && !outcome.ended) return no('no_fight');
    if (stage === false && mode !== 'mechanical') return no('no_stage');
    // the special states of a turn (turn_kind.js, the runtime's own list): a panel, a refusal, a question, a party call
    if (specialTurn(r)) return no('system');
    if (negotiating(before, after, outcome)) return no('negotiation');
    if (!outcome.records?.length && !outcome.ended) return no('empty');
    const found = combatBeats(before, after, outcome, { content, end });
    const V = VOICES[mode];
    // a beat with people in it (socialBeat) is its own weight only where the mode gives it another voice than 'beat'
    // a fight that opens and ends in this one input has no encounter before or after it: its fighters are in the round's events
    const seen = before?.encounter || after?.encounter ? null : roundEncounter(r?.events);
    const all = V.social !== V.beat ? found.map((b) => (b.weight === 'beat' && socialBeat(b, { before, after, content, enc: seen }) ? { ...b, weight: 'social' } : b)) : found;
    const told = all.filter((b) => V[b.weight] === 'C');
    // the voice of a local round: 'comment' (B: a short commentary call) or 'none' (A: the receipt and the stage alone)
    // Routine openings, damage and victories need only the receipt in Adaptive.
    const voiced = mode === 'adaptive' ? all.filter(b => !['opening','talker','closing'].includes(b.beat)) : all;
    const strongest = voiced.reduce((x, b) => (RANK[V[b.weight] || 'A'] > RANK[x] ? V[b.weight] : x), V.none);
    if (!told.length) return { local: true, mode, beats: [], seen: all, reason: 'local', voice: strongest === 'B' ? 'comment' : 'none' };
    const always = told.find((b) => b.weight === 'always');
    return no(always ? (['growth', 'world'].includes(always.beat) ? always.beat : 'always') : told.some((b) => b.weight === 'beat') ? 'beat' : told.some((b) => b.weight === 'social') ? 'social' : 'scope', told);
}

/** The panel of a round shown with its commentary: the receipt's head says so (index.js postPanel). */
export const commentedPanel = (text) => String(text).replace('local round, no narration]', 'local round, short commentary]');

/** The encounter a round's own events last showed (encounter.started/updated), for a fight that began and ended in it. */
export const roundEncounter = (events) => (events || []).findLast((e) => e.t === 'encounter.updated' || e.t === 'encounter.started')?.d?.encounter || null;

/** The combatant a beat names (its id after the colon: 'hurt:npc.x'), or null (a beat of the round as a whole). */
const beatWho = (b) => (/^[a-z_]+:([^+]+)$/.exec(b.id || '')?.[1] || null);
/**
 * A speaking enemy is not necessarily a story character. Preserve established relationships,
 * significant opponents, interventions and negotiated changes. A beast crossing half HP is visual.
 */
export function socialBeat(b, { before, after, content, enc: round = null }) {
    const enc = after?.encounter || before?.encounter || round;
    const cast = { ...before?.encounter?.combatants, ...enc?.combatants };
    const important = x => x && (known(before, x.id) || ['boss','elite'].includes(x.fixed?.type));
    const foe = x => x.side === 'hostile' && important(x);
    switch (b.beat) {
        case 'ally': case 'cast': return true;
        case 'opening': case 'talker': return Object.values(cast).some(foe);
        case 'champion': {
            const x = cast[beatWho(b)];
            return !!x && (b.id.startsWith('champion_down:') || known(before, x.id) || minded(x, after, content));
        }
        case 'last': return important(cast[beatWho(b)]);
        case 'closing': return Object.values(cast).some(x => x.id !== 'pc' && (important(x) || x.side === 'ally'));
        default: return false;
    }
}

/**
 * The turn end a reply would run, for a local round that has no reply: world.js applyWorld with an empty report, the same
 * path a reply whose report has no usable line takes (runtime.js failedExtraction). It books what the engine decides at
 * a turn's end whatever the story says: a contract's seal (READY, its partial tier; guild.js slipMarks), a Dungeon level
 * cleared and its contracts (living.js syncEvents, objectives), perception and his introduction, a fight the story had
 * committed to (openCommitted), a share the Guild holds for a companion. A step that changes nothing emits nothing.
 * @returns {{events: object[], state: object, opened: object|null, system: string[], corrections: string[], rejected: object[], ms: number}}
 */
export function localTurnEnd(state, content, expected = {}) {
    const t0 = Date.now();
    const r = applyWorld(state, content, { expected, deltas: [] }, { msg: null, prose: '' });
    return { events: r.events, state: r.state, opened: r.opened || null, system: r.system || [], corrections: r.corrections || [], rejected: r.rejected || [], ms: Date.now() - t0 };
}

/**
 * The time a fight that ended in this round took, in every mode (the narrated path too):
 * ROUND_SECONDS a round of the whole fight, whole minutes, at least one (the clock counts minutes). The extractor of a
 * fight turn hears it (runtime.js extractionRequest) and books no time of its own (world.js: cap 0, time_authority).
 * @returns the time.advanced event, or null when this round ended no fight
 */
export function combatClock(outcome) {
    if (!outcome?.ended || outcome.not_started) return null;
    const rounds = Math.max(1, ...(outcome.records || []).map((r) => Number(r.round) || 0), Number(outcome.ended.rounds) || 0);
    return { t: 'time.advanced', d: { minutes: combatMinutes(rounds), why: 'combat', rounds } };
}

/** What a local round's turn end booked that the player should see: seals, contracts, a Dungeon level, System lines. */
export function worldLines(state, end) {
    const out = [];
    const quests = Object.values(state?.quests || {});
    for (const e of end?.events || []) {
        if (e.t === 'object.marked' && e.d?.by === 'guild') {
            const q = quests.find((x) => slipId(x) === e.d.id);
            out.push(`GUILD SEAL — ${q?.title || state?.objects?.[e.d.id]?.name || e.d.id}: ${e.d.mark}`);
        } else if (e.t === 'quest.status' && e.d?.to && e.d.to !== e.d.from) {
            out.push(`CONTRACT — ${state?.quests?.[e.d.id]?.title || e.d.id}: ${String(e.d.to).toUpperCase()}`);
        } else if (e.t === 'dungeon.cleared') {
            out.push(`LEVEL CLEARED — ${state?.places?.[e.d.id]?.name || e.d.id}, level ${e.d.floor}`);
        }
    }
    return [...new Set([...out, ...(end?.system || [])])];
}

/**
 * The System panel of a local round. With the stage (stage true) a compact receipt: per round what changed (who fell,
 * left or turned, Alaric's own step, the HP he lost), the state now, the fight's end with its bookings and what the turn
 * end booked (worldLines); every single step stays on the stage ("Zugbilanz"). Without the stage (the classic view, the
 * mechanical mode only) the turn panel's own lines, as a told round shows them, and the turn end's lines.
 * @param state the state after the round and its turn end
 * @param opts.world the turn end's lines (worldLines), opts.clock its time.advanced event (combatClock)
 */
export function localCombatPanel(state, content, cue, { stage = true, world = [], clock = null } = {}) {
    const head = `[SYSTEM // COMBAT — local round, no narration${cue.mode === 'mechanical' ? ' (mechanical)' : ''}]`;
    const full = turnPanel(state, content).split('\n').filter(Boolean).map((l) => l.replace(/^`|`$/g, ''));
    const o = state.last?.outcome;
    const took = clock ? [`Fight time: ${clock.d.minutes} min (${clock.d.rounds} round${clock.d.rounds > 1 ? 's' : ''})`] : [];
    if (!stage || o?.kind !== 'combat') return [head, ...full, ...took, ...world].join('\n');
    const labels = { ...(o.board?.labels || {}) };
    // a fight that starts or someone who joins it: its line as the full panel has it (who acts first is on the stage)
    const lines = [head, ...full.filter((l) => /^COMBAT (?:START|—)/.test(l))];
    const byRound = new Map();
    for (const r of (o.records || []).map(x=>observedRecord(state,x)).filter(Boolean)) (byRound.get(r.round) || byRound.set(r.round, []).get(r.round)).push(r);
    for (const [k, rs] of [...byRound].sort((a, b) => a[0] - b[0])) {
        const own = rs.filter((r) => r.actor === 'pc').map((r) => stepText(r, labels)).filter(Boolean);
        // (who fell to his own step is marked † in it already)
        const fell = [...new Set(rs.filter((r) => r.actor !== 'pc').flatMap((r) => (r.strikes || []).filter((x) => x.defeated).map((x) => L(labels, x.target))))];
        const notes = rs.filter((r) => r.actor !== 'pc').map((r) => foldNote(r, labels)).filter(Boolean);
        const hurt = rs.flatMap((r) => (r.strikes || []).filter((x) => x.target === 'pc' && !(x.hit && !x.hit.success))).reduce((n, x) => n + lost(x), 0);
        const parts = [...own, ...(fell.length ? [`down: ${fell.join(', ')}`] : []), ...notes, ...(hurt ? [`Alaric -${hurt} HP`] : [])];
        if (parts.length) lines.push(`${k === 0 ? 'Opening' : `R${k}`}: ${parts.join(' · ')}`);
    }
    // the state now: his pools, his side, the foes still standing (the board's own HP)
    const hp = (o.board?.hp || []).filter(h=>visibleToPc(state,h.id));
    const me = hp.find((h) => h.id === 'pc');
    const p = o.board?.pc;
    const pools = [me ? `Alaric ${me.hp}/${me.max} HP` : null, p?.max_mp ? `MP ${p.mp}/${p.max_mp}` : null, p?.max_sta ? `STA ${p.sta}/${p.max_sta}` : null].filter(Boolean).join(' · ');
    const sides = Object.fromEntries(Object.values(state.encounter?.combatants || {}).map((c) => [c.id, c.side]));
    const standing = (side) => hp.filter((h) => h.id !== 'pc' && !h.state && h.hp > 0 && sides[h.id] === side).map((h) => `${L(labels, h.id)} ${h.hp}/${h.max}`);
    const allies = standing('ally'), foes = standing('hostile');
    if (!o.ended) lines.push(pools + (allies.length ? ` — his side: ${allies.join(', ')}` : '') + (foes.length ? ` — foes: ${foes.join(', ')}` : ''));
    if (o.illegal) lines.push(...full.filter((l) => /not possible/.test(l)));
    if (o.note) lines.push(...full.filter((l) => l === (o.notice || o.note)));
    // the end with its bookings, as the full panel has them (LOOT in one line)
    const at = full.findIndex((l) => l.startsWith('COMBAT END'));
    if (at >= 0) {
        const rest = full.slice(at);
        const loot = rest.filter((l) => /^ {2}\S/.test(l)).map((l) => l.trim());
        lines.push(...rest.filter((l) => l !== 'LOOT ACQUIRED:' && !/^ {2}\S/.test(l)).flatMap((l) => (l.startsWith('COMBAT END') && loot.length ? [l, `LOOT: ${loot.join(', ')}`] : [l])));
        if (pools) lines.push(pools);
    }
    lines.push(...took, ...world);
    lines.push('See the turn summary for each action.');
    return lines.join('\n');
}

// ------------------------------------------------------------------------------------------ the untold rounds

const L = (labels, id) => (id === null ? 'Unseen source' : id === 'pc' ? 'Alaric' : labels?.[id] || id);
/** The HP a strike took: its damage less what a barrier absorbed (combat.js: hp_after = hp_before - (final - absorbed)). */
const lost = (s) => (Number.isFinite(s.hp_before) && Number.isFinite(s.hp_after) ? s.hp_before - s.hp_after : Math.max(0, (s.final || 0) - (s.absorbed || 0)));
function stepText(r, labels) {
    const who = `${L(labels, r.actor)}${r.turned ? ' (turns on Alaric)' : ''}`;
    const cost = r.actor === 'pc' && r.cost ? ` (${r.cost.resource.toUpperCase()} ${r.cost.before}->${r.cost.after})` : '';
    if (r.kind === 'attack') {
        const mv = r.move ? ` closes in${r.band ? ` to ${r.band}` : ''},` : '';
        const hits = (r.strikes || []).map((s) => (s.hit && !s.hit.success ? `${L(labels, s.target)} miss` : `${L(labels, s.target)} ${lost(s)}${s.absorbed ? ` (+${s.absorbed} absorbed)` : ''}${s.crit?.ambush || s.crit && s.crit_roll ? ' crit' : ''}${s.defeated ? ' †' : ''}${s.fieldImpact?' ('+fieldContactText(s.fieldImpact)+')':''}`));
        const gain = r.actor === 'pc' ? [r.siphon && ` +${r.siphon} HP`, r.refund && ` +${r.refund.amount} ${r.refund.resource.toUpperCase()}`].filter(Boolean).join('') : '';
        return `${who}${mv} ${r.skill_name}${r.opening ? ' (ambush)' : ''} -> ${hits.join(', ')}${cost}${gain}${linkReceipt(r)}`;
    }
    if (r.kind==='flee' && r.escaped===false) return who+' failed to escape';
    if (r.kind === 'flee' || r.kind === 'move' || r.kind === 'sprint') return `${who} ${r.kind === 'flee' || r.fleeing ? 'flees' : r.kind === 'sprint' ? 'sprints' : 'moves'}${r.dir ? ` ${r.dir}` : ''}${r.escaped ? ' and ESCAPES' : ''}`;
    if (r.kind === 'surrender') return `${who} SURRENDERS`;
    if (r.kind==='secure' || r.kind==='steal' || r.kind==='hold' && (r.pattern || r.departure)) return who+' · '+r.why;
    if (r.kind === 'hold') return null;
    if (r.kind === 'cover') return `${who} takes cover`;
    if (r.kind === 'switch_weapon') return who+' · '+r.skill_name;
    if (r.kind === 'sidestep') return `${who} sidesteps`;
    if (r.kind === 'skill') return `${who} ${r.skill_name}${r.protection && r.target!==r.actor?' → '+L(labels,r.target):''}${r.effects?.length ? ` (${r.effects.join('; ').slice(0, 90)})` : ''}${cost}`;
    if (r.kind === 'item') return `${who} ${r.restore ? `drinks ${r.item_name} (${r.restore.resource.toUpperCase()} +${r.restore.amount})` : r.item_name || 'item'}`;
    return `${who} ${r.text || r.kind}`;
}
/** What a folded round keeps besides the damage: who left the fight, who turned, an item spent. */
const foldNote = (r, labels) => (r.kind==='steal' || (r.pattern || r.departure) && r.kind==='hold' ? L(labels,r.actor)+' · '+r.why : r.escaped ? `${L(labels, r.actor)} escaped` : r.kind === 'surrender' ? `${L(labels, r.actor)} surrendered`
    : r.turned ? `${L(labels, r.actor)} turned on Alaric` : r.kind === 'item' ? `${L(labels, r.actor)} used ${r.item_name || 'an item'}` : null);
const COND = (hp, max) => { const x = hp / max; return hp <= 0 ? 'down' : x >= 0.99 ? 'unhurt' : x >= 0.7 ? 'lightly wounded' : x >= 0.4 ? 'wounded' : x >= 0.15 ? 'badly wounded' : 'near death'; };
const FATE_OF = { defeated: 'dead', fled: 'fled', surrendered: 'surrendered', agreed: 'stood down by terms' };

/**
 * The local rounds between the last told reply and this input, oldest first: [{index, outcome, local}] from the records.
 * @param p the last reply that told the story (host.js lastToldIndex: past System answers and empty replies)
 * @param recOf the record reader (host.js rec), eventsOf the event reader (host.js messageEvents)
 */
export function untoldRounds(chat, p, u, recOf, eventsOf) {
    const rounds = [];
    for (let i = Math.max(p, -1) + 1; i < u; i++) {
        const m = chat[i];
        const r = m?.is_user ? recOf(m) : null;
        if (!r?.combat_local) continue;
        const outcome = outcomeOf(eventsOf(m));
        if (outcome?.kind === 'combat') rounds.push({ index: i, outcome, local: r.combat_local });
    }
    return rounds;
}

/**
 * What a local fight end granted (its special reward, its loot: loot.js engineGrants), as it booked it: id, name, the
 * units this round added (object.created, object.added), kind, use and the holder it put it with. Kept in the record
 * (combat_local.grants), so the next told reply knows the grant even when it was spent, sold or handed on meanwhile.
 * @param state the state after the round and its turn end, events the round's events
 * @returns {{id: string, name: string, qty: number, kind: string, use: string|null, holder?: {entity: string}}[]}
 */
export function grantSnapshot(state, events) {
    const units = new Map();
    for (const e of events || []) {
        if (e.t === 'object.created' && e.d?.object?.id) units.set(e.d.object.id, (units.get(e.d.object.id) || 0) + (e.d.object.qty ?? 1));
        else if (e.t === 'object.added' && e.d?.id) units.set(e.d.id, (units.get(e.d.id) || 0) + (e.d.qty ?? 1));
    }
    return engineGrants(state).map((g) => ({ id: g.id, name: g.name, qty: units.get(g.id) || g.qty, kind: g.kind, use: g.use, ...(g.holder?.entity ? { holder: { entity: g.holder.entity } } : {}) }));
}

/**
 * What the untold local rounds' fight ends granted (loot, a special reward), as each record kept it (grantSnapshot), one
 * entry per object; two fight ends that added to one stack add their units. The next told reply's extractor and turn end
 * treat them as the engine's grants of that reply too: its telling of them is no new find (loot.js engineGrants, world.js
 * engineDuplicate, firewall.js).
 */
export function untoldGrants(rounds) {
    const by = new Map();
    for (const g of (rounds || []).flatMap((x) => x.local?.grants || [])) {
        if (!g?.id) continue;
        const had = by.get(g.id);
        by.set(g.id, had ? { ...had, qty: (had.qty || 0) + (g.qty || 0) } : { ...g });
    }
    return [...by.values()];
}

/** The untold rounds split into fights: a fight ends with the round whose outcome ended it. */
function fightsOf(rounds) {
    const fights = [];
    let cur = [];
    for (const x of rounds) { cur.push(x); if (x.outcome.ended) { fights.push(cur); cur = []; } }
    if (cur.length) fights.push(cur);
    return fights;
}

const FATE_SHORT = (fates) => {
    const by = new Map();
    for (const f of fates) { const [, who, what] = /^(.*) (dead|fled|surrendered|stood down by terms|out)$/.exec(f) || [null, f, '']; (by.get(what) || by.set(what, []).get(what)).push(who); }
    return [...by].map(([what, who]) => (what ? `${who.length > 2 ? `${who.length} ${what}` : `${who.join(', ')} ${what}`}` : who.join(', '))).join(', ');
};
/**
 * The end of one fight with its bookings, as the narrated path gives them (context.js outcomeLines). compact: one line,
 * the fates counted, the loot and rewards by number only (an earlier fight's end when the block is short of room).
 */
function endLines(last, labels, skillName, { compact = false, world = [] } = {}) {
    const e = last.ended;
    const hp = last.board?.hp || [];
    const fates = hp.filter((h) => h.id !== 'pc' && h.state).map((h) => `${L(labels, h.id)} ${FATE_OF[h.state] || h.state}`);
    if (!hp.length) fates.push(...(e.defeated || []).map((id) => `${L(labels, id)} out`), ...(e.escaped || []).filter((id) => id !== 'pc').map((id) => `${L(labels, id)} fled`));
    if (e.pc_dead) fates.unshift('Alaric has fallen');
    else if (e.pc_escaped) fates.unshift('Alaric escaped');
    const pc = hp.find((h) => h.id === 'pc');
    const pp = (e.pp || []).map((p) => `${p.id && p.id !== 'pc' ? `${L(labels, p.id)}: ` : ''}${skillName(p.skill)} +${p.gained} PP${p.to?.prof > p.from?.prof ? `, now P${p.to.prof}` : ''}`);
    const lp = (e.lp || []).map((l) => `${l.goal} +${l.lp} LP, ${l.total}/${l.need}`);
    const shares = e.xp_shares ? ` (encounter pool ${e.xp_pool} XP: ${Object.entries(e.xp_shares).map(([id, xp]) => `${L(labels, id)} ${xp}`).join(', ')})` : '';
    if (compact) {
        const things = (last.loot?.length || 0) + (last.rewardLines?.length || 0);
        return [`The fight ENDED (untold): ${FATE_SHORT(fates) || 'over'}${pc && !e.pc_dead ? `; Alaric ${pc.hp}/${pc.max} HP` : ''}${e.xp_awarded ? `; +${e.xp_awarded} XP` : ''}${last.levelups?.length ? `; LEVEL UP -> ${last.levelups.join(', ')}` : ''}${things ? `; ${things} loot or reward line${things > 1 ? 's' : ''}, already in his pack (no new find)` : ''}${world.length ? `; ${world.join('; ')}` : ''}.`];
    }
    const out = [`The fight ENDED in these rounds (no reply has told its end): ${fates.join(', ') || 'over'}${pc && !e.pc_dead ? `; Alaric ${pc.hp}/${pc.max} HP (${COND(pc.hp, pc.max)})` : ''}${e.xp_awarded ? `; +${e.xp_awarded} XP${shares}` : ''}${last.levelups?.length ? `; LEVEL UP -> ${last.levelups.join(', ')} (+5 free Stat Points each; resources are not refilled)` : ''}${pp.length ? `; Skill Proficiency ${pp.join(', ')}` : ''}${lp.length ? `; Learning Progress ${lp.join(', ')}` : ''}.`];
    if (e.helperOnly?.length) out.push('Defeated by helpers alone · '+e.helperOnly.map(id=>L(labels,id)).join(', ')+'. No personal defeat or XP for Alaric from these opponents.');
    if (last.rewardLines?.length) out.push(`SPECIAL REWARD (engine-booked, already in his pack; no new find): ${last.rewardLines.join('; ')}.`);
    if (last.loot?.length) out.push(`LOOT (automatic at the fight's end, already in his pack; it took no time; no new find): ${last.loot.join(', ')}.`);
    if (world.length) out.push(`BOOKED AT ITS END (the engine's; already in effect): ${world.join('; ')}.`);
    return out;
}

/** One fight's lines: older rounds folded, the last `late` rounds step by step, its end (compact: endLines). */
function fightLines(fight, labels, skillName, { late, pairs, compact = false }) {
    const byRound = new Map();
    for (const x of fight) {
        const view={scene:{concealed:x.local?.concealed}};
        for (const record of x.outcome.records || []) {
            const r=observedRecord(view,record);
            if (r) (byRound.get(r.round) || byRound.set(r.round, []).get(r.round)).push(r);
        }
    }
    const keys = [...byRound.keys()].sort((a, b) => a - b);
    const early = keys.slice(0, Math.max(0, keys.length - late)), shown = keys.slice(early.length);
    const lines = [];
    if (early.length) {
        const dealt = new Map(), fell = [], notes = [];
        for (const k of early) for (const r of byRound.get(k)) {
            for (const s of r.strikes || []) {
                if (s.hit && !s.hit.success) continue;
                const key = `${L(labels, r.actor)} -> ${L(labels, s.target)}`;
                dealt.set(key, (dealt.get(key) || 0) + lost(s));
                if (s.defeated) fell.push(L(labels, s.target));
            }
            const n = foldNote(r, labels);
            if (n) notes.push(n);
        }
        const list = [...dealt].sort((a, b) => b[1] - a[1]);
        const more = list.length - pairs;
        const dmg = list.slice(0, pairs).map(([k, v]) => `${k} ${v}`).join(', ') + (more > 0 ? `${pairs ? ', and' : ''} ${more} more exchange${more > 1 ? 's' : ''}` : '');
        lines.push(`- R${early.length > 1 ? `${early[0]}–${early.at(-1)}` : early[0]} in short: ${dmg.trim() || 'no damage'}${fell.length ? `; fell: ${fell.join(', ')}` : ''}${notes.length ? `; ${notes.join(', ')}` : ''}`);
    }
    for (const k of shown) {
        const steps = byRound.get(k).map((r) => stepText(r, labels)).filter(Boolean);
        if (steps.length) lines.push(`- R${k === 0 ? '0 (opening)' : k}: ${steps.join(' · ')}`);
    }
    const {outcome:last,local}=fight.at(-1);
    const publicEnd=last.board && local?.concealed?.length ? {...last,
        board:{...last.board,hp:last.board.hp?.filter(h=>!local.concealed.includes(h.id))}} : last;
    const world = [...new Set(fight.flatMap((x) => x.local?.world || []))];
    if (last.ended) lines.push(...endLines(publicEnd, labels, skillName, { compact, world }).map((l) => `- ${l}`));
    else if (world.length) lines.push(`- BOOKED IN THESE ROUNDS (the engine's; already in effect): ${world.join('; ')}.`);
    return { lines, rounds: keys };
}

/** Earlier fights that all ended untold, in one line (the block's last room: their ends by number). */
function foldedFights(fights) {
    const ends = fights.map((f) => f.at(-1).outcome.ended).filter(Boolean);
    const down = ends.reduce((n, e) => n + (e.defeated || []).filter((id) => id !== 'pc').length, 0);
    const xp = ends.reduce((n, e) => n + (e.xp_awarded || 0), 0);
    const things = fights.reduce((n, f) => n + (f.at(-1).outcome.loot?.length || 0) + (f.at(-1).outcome.rewardLines?.length || 0), 0);
    return `- ${fights.length} earlier fight${fights.length > 1 ? 's' : ''}, each ended untold: ${down} foe${down === 1 ? '' : 's'} out${xp ? `, +${xp} XP in all` : ''}${things ? `, ${things} loot or reward line${things > 1 ? 's' : ''} already in his pack (no new find)` : ''}.`;
}

/**
 * COMBAT SINCE THE LAST REPLY: the untold rounds in one compact block for the next told turn (registered source
 * "combat_since"). One section per fight; in each the last rounds step by step, earlier ones folded; each fight's end and
 * its bookings if a local round ended it; the beats that made this turn a told one. The block keeps itself within `cap`
 * tokens: fewer rounds step by step, then fewer listed exchanges, then earlier fights' ends in one line each, then every
 * end so, then the oldest fights folded into one line; whatever is left over the cap is cut (never more than the cap).
 * @param opts.brief a told fight moment of a Kampfregie mode: the narrator's length guide (TOLD_WORDS) is added
 */
export function combatSinceBlock(rounds, { beats = [], skillName = (id) => id, cap = SINCE_CAP, brief = false } = {}) {
    const turning = beats.filter((b) => b.weight !== 'scope');
    const why = turning.length ? `COMBAT BEAT (why this round is told; no order): ${[...new Set(turning.map((b) => b.text))].join('; ')}. How those involved take it is the narrator's to show, within the resolved steps.` : '';
    const length = brief ? `LENGTH (a told moment of the fight): about ${TOLD_WORDS[0]}–${TOLD_WORDS[1]} words is the guide, not a limit; take more only when the moment needs it. The stage has already shown the blows: tell what they mean, not each one again.` : '';
    if (!rounds.length) return clip([why, length].filter(Boolean).join('\n'), cap);
    const labels = Object.assign({}, ...rounds.map((x) => x.outcome.board?.labels || {}));
    const fights = fightsOf(rounds);
    // the commentaries of these rounds do not reach the narrator. It gets the booked
    // steps alone; a commentary binds nothing and founds no fact of the world (combat_local.comment stays in the record)

    const render = ({ late, pairs, ends = 'full', drop = 0 }) => {
        const kept = fights.slice(drop);
        const parts = kept.map((f, i) => fightLines(f, labels, skillName, { late, pairs, compact: ends === 'all' || (ends === 'earlier' && i < kept.length - 1) }));
        const span = fights.length === 1 && parts[0].rounds.length ? ` (round${parts[0].rounds.length > 1 ? `s ${parts[0].rounds[0]}–${parts[0].rounds.at(-1)}` : ` ${parts[0].rounds[0]}`})` : fights.length > 1 ? ` (${fights.length} fights)` : '';
        const head = `COMBAT SINCE THE LAST REPLY — ${rounds.length === 1 ? 'one turn of his' : `${rounds.length} turns of his`}${span}, already resolved and shown. Background only: continue from the current input. Do not replay these rounds, their rewards or their aftermath. HP lost and deaths (†) are binding):`;
        const body = parts.flatMap((p, i) => (fights.length > 1 ? [`- Fight ${drop + i + 1}:`, ...p.lines.map((l) => `  ${l}`)] : p.lines));
        return [head, ...(drop ? [foldedFights(fights.slice(0, drop))] : []), ...body, why, length].filter(Boolean).join('\n');
    };
    const steps = [{ late: 4, pairs: 12 }, { late: 2, pairs: 8 }, { late: 1, pairs: 6 }, { late: 0, pairs: 6 }, { late: 0, pairs: 3 }, { late: 0, pairs: 0 },
        { late: 0, pairs: 0, ends: 'earlier' }, { late: 0, pairs: 0, ends: 'all' },
        ...Array.from({ length: Math.max(0, fights.length - 1) }, (_, i) => ({ late: 0, pairs: 0, ends: 'all', drop: i + 1 }))];
    let text = '';
    for (const budget of steps) { text = render(budget); if (estimateTokens(text) <= cap) break; }
    return clip(text, cap);
}

/** The block within the cap whatever it holds: whole lines from the start, then a note of what was cut. */
function clip(text, cap) {
    if (estimateTokens(text) <= cap) return text;
    const lines = text.split('\n');
    const out = [];
    for (const l of lines) {
        const next = [...out, l, `- (${lines.length} more lines cut to the block's cap)`].join('\n');
        if (estimateTokens(next) > cap) break;
        out.push(l);
    }
    const more = lines.length - out.length;
    const res = [...out, `- (${more} more line${more > 1 ? 's' : ''} cut to the block's cap)`].join('\n');
    return estimateTokens(res) <= cap ? res : res.slice(0, Math.floor(cap * 4.3));
}

// ------------------------------------------------------------------------------------------ the commentary (III)
const COMMENT_SYSTEM = [
    'You write the short commentary of one fight round in a dark-fantasy roleplaying game. The game engine has already resolved the round: the facts you get are final and complete.',
    `Write ${COMMENT_WORDS.min}–${COMMENT_WORDS.max} words of vivid prose in English, past tense, third person, following the steps in their order. Alaric is the player's character.`,
    'Show only what the facts say. Invent no person, creature, wound, item, place, death, escape, spoken word, plan or decision, and nothing about what comes next.',
    'No numbers, no game terms (HP, MP, XP, round, skill, damage, level, rank), no dialogue, no question to the player, no heading, no list. Answer with the prose alone.',
].join('\n');
/** How hard a strike landed, in words: the share of the target's full strength it took (no number reaches the prose). */
const FORCE = (took, max) => { const x = max ? took / max : 0; return x <= 0 ? 'no harm' : x < 0.08 ? 'a graze' : x < 0.2 ? 'a solid hit' : x < 0.4 ? 'a heavy hit' : 'a crushing hit'; };
const plain = (t, n = 70) => { const s = String(t || '').replace(/[`<>]/g, '').replace(/\s+/g, ' ').trim(); return s.length > n ? `${s.slice(0, n).replace(/[ ,;]+\S*$/, '')}…` : s; };
const readable = (id) => String(id || '').replace(/^(?:obj\.[^.]+\.|starter_)/, '').replace(/_/g, ' ');
/** A thing's name: an object of the sheet, or a content id (items, gear), else the id made readable. */
const thingName = (x, content) => (x && typeof x === 'object' ? x.name : content?.items?.get?.(x)?.name || content?.gear?.get?.(x)?.name || readable(x).replace(/ r\d+$/, ''));
/** The last told reply's closing lines (canon already: the scene's light, sounds, mood), whole sentences, about n characters. */
export function proseTail(text, n = 360) {
    const t = String(text || '').replace(/```[\s\S]*?```/g, ' ').replace(/[*_#>`]/g, '').replace(/\s+/g, ' ').trim().replace(/\s*(?:His|Your) Turn[.!]?$/i, '');
    if (t.length <= n) return t;
    const tail = t.slice(-n);
    const at = tail.search(/[.!?]["”']?\s+[A-Z"“]/);
    return at >= 0 ? tail.slice(at + 1).trim().replace(/^["”']\s*/, '') : tail;
}

/**
 * The commentary's request for one local round: a system line and the round's facts, from booked data only. No world
 * context, no rule text, no card, no history, no quest, trade or memory block: who fights (a visible look, a weapon),
 * the steps in order (a hit in words, never a number), how each stands now, the fight's end, the place in a line.
 * @param before the state before the round, after the state after it (and its turn end), outcome the round's outcome
 * @param opts.previous the last commentary of this run of untold rounds (so it does not repeat its images), or null
 * @param opts.lastProse the closing lines of the last told reply (proseTail): the scene as the story left it, canon already
 * @returns {{messages: object[], facts: string}}
 */
export function commentRequest(before, after, outcome, content, { previous = null, lastProse = null } = {}) {
    const enc = { ...(before?.encounter?.combatants || {}), ...(after?.encounter?.combatants || {}) };
    const labels = { ...Object.fromEntries(Object.values(enc).map((c) => [c.id, c.label])), ...(outcome?.board?.labels || {}) };
    const name = (id) => (id === 'pc' ? 'Alaric' : labels[id] || after?.entities?.[id]?.name || after?.entities?.[id]?.species || readable(id));
    const side = (id) => enc[id]?.side || (id === 'pc' ? 'pc' : after?.party?.members?.[id] ? 'ally' : 'hostile');
    const seen=id=>visibleToPc(after,id);
    const hp = new Map((outcome?.board?.hp || []).filter(h=>seen(h.id)).map((h) => [h.id, h]));
    const records = (outcome?.records || []).map(r=>observedRecord(after,r)).filter(Boolean);
    const ids = [...new Set(['pc', ...hp.keys(), ...records.flatMap((r) => [r.actor, ...(r.strikes || []).map((s) => s.target)]).filter(Boolean)])];
    const skillLook = (r) => { const k = r.skill ? skillOf(content, r.skill, after) : null; const t = String(k?.type_text || '').replace(/\s*\([^)]*\)/g, '').trim(); return t ? ` (${plain(t, 40).toLowerCase().replace(/ \/ /g, ', ')})` : ''; };
    // a look in whole parts ("lean man in a patched jerkin, dice cup in hand"), as many as fit; no rank or level of the rules
    const parts = (list, n) => { const out = []; for (const x of list.map((y) => plain(y, n)).filter(Boolean)) { if ([...out, x].join(', ').length > n) break; out.push(x); } return out.join(', '); };
    const unranked = (t) => String(t || '').replace(/\b[FEDCBAS]-rank\s*/g, '').replace(/\s+r\d+\b/gi, '');
    const look = (id) => {
        const e = after?.entities?.[id] || {};
        const c = enc[id];
        if (id === 'pc') {
            const w = records.find((r) => r.actor === 'pc' && r.weapon)?.weapon || (e.sheet?.equipment?.weapon ? thingName(e.sheet.equipment.weapon, content) : null);
            const cls = content?.classes?.get?.(e.sheet?.class)?.name || e.sheet?.class;
            return [cls ? `a ${String(cls).toLowerCase()}` : null, w ? plain(unranked(w), 80) : null].filter(Boolean).join(', ');
        }
        // a person: the role and the first part of the look, up to a participle (the look was written where he was first
        // met: "wiry man lounging on a bench by the contract board" -> "wiry man"); what he did there is no look in a fight
        if ((c?.model || e.kind) === 'character' || e.kind === 'npc') {
            const role = (e.descriptors || [])[0];
            const first = String(e.traits || '').split(/,\s*/)[0].replace(/\s+[a-z]{3,}ing\s.*$/i, '').trim();
            return parts([role && role !== id && !/^[a-z]+\.[a-z_]+$/.test(role) && !String(first).toLowerCase().includes(role) ? role : null, first].filter(Boolean), 90);
        }
        return [e.species || null, c?.fixed?.body_plan || e.profile?.body_plan || null, c?.fixed?.attack?.name ? String(c.fixed.attack.name).toLowerCase() : null].filter(Boolean).map((x) => plain(x, 50)).join(', ');
    };
    const now = (id) => {
        const h = hp.get(id);
        const c = enc[id];
        const f = h?.state ? (FATE_OF[h.state] || h.state) : c?.current?.escaped ? 'escaped' : c?.current?.surrendered ? 'surrendered' : null;
        if (f) return f;
        const cur = h?.hp ?? c?.current?.hp, max = h?.max ?? c?.fixed?.max_hp;
        return Number.isFinite(cur) && max ? COND(cur, max).replace('down', 'dead') : null;
    };
    const role = (id) => (id === 'pc' ? "the player's character" : side(id) === 'ally' ? 'at his side' : side(id) === 'hostile' ? `foe${['elite', 'boss'].includes(enc[id]?.fixed?.type) ? `, ${enc[id].fixed.type}` : ''}` : side(id));
    const fighters = ids.map((id) => { const l = look(id), n = now(id); return `- ${name(id)} (${role(id)})${l ? `: ${l}` : ''}${n ? `; now ${n}` : ''}`; });
    const step = (r) => {
        const who = r.unseen ? 'Unseen source' : name(r.actor);
        if (r.kind === 'attack') {
            const hits = (r.strikes || []).map((s) => {
                const max = hp.get(s.target)?.max ?? enc[s.target]?.fixed?.max_hp;
                const res = s.hit && !s.hit.success ? 'missed' : `${FORCE(lost(s), max)}${s.absorbed ? ', partly caught by a ward' : ''}${s.crit ? ', a critical strike' : ''}${s.defeated ? ', and it killed' : ''}`;
                return `${name(s.target)}: ${res}${s.fieldImpact ? ", "+fieldContactText(s.fieldImpact) : ""}`;
            });
            return `${who}${r.move ? ' closed in and' : ''} used ${r.skill_name || 'an attack'}${skillLook(r)}${linkReceipt(r)}${r.opening ? ' from ambush' : ''} — ${hits.join('; ') || 'no target'}`;
        }
        if (r.kind === 'move') return `${who} ${r.dir === 'closer' ? 'closed in' : r.dir === 'away' ? 'fell back' : 'moved'}`;
        if (r.kind==='flee' && r.escaped===false) return who+' failed to escape';
        if (r.kind === 'flee' || r.kind === 'sprint') return `${who} ${r.kind === 'flee' || r.fleeing ? 'fled' : 'sprinted'}${r.escaped ? ' and escaped' : ''}`;
        if (r.kind === 'surrender') return `${who} surrendered`;
        if (r.kind === 'cover') return `${who} took cover`;
        if (r.kind === 'switch_weapon') return who+' · '+r.skill_name;
        if (r.kind === 'sidestep') return `${who} sidestepped`;
        if (r.kind === 'skill') return `${who} used ${r.skill_name || 'a skill'}${r.protection && r.target!==r.actor?' on '+name(r.target):''}${skillLook(r)}`;
        if (r.kind === 'item') return `${who} used ${r.item_name || 'an item'}`;
        if (r.kind==='secure' || r.kind==='steal' || r.kind==='hold' && (r.pattern || r.departure)) return who+' · '+r.why;
        if (r.kind === 'hold') return null;
        return `${who}: ${plain(r.text || r.kind, 60)}`;
    };
    // several who only close in or fall back one after another: one line ("A, B and C closed in")
    const lines = [];
    for (const r of records) {
        const t = step(r);
        if (!t) continue;
        const mv = r.kind === 'move' && / (closed in|fell back|moved)$/.exec(t)?.[1];
        const prev = lines.at(-1);
        if (mv && prev?.mv === mv) { if (!prev.who.includes(name(r.actor))) prev.who.push(name(r.actor)); continue; }
        lines.push(mv ? { mv, who: [name(r.actor)] } : { text: t });
    }
    const and = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : xs[0]);
    const steps = lines.map((l, i) => `${i + 1}. ${l.mv ? `${and(l.who)} ${l.mv}` : l.text}.`);
    const placeLine = (() => {
        // the place by name; a part of it that counts ("part 3 of level 2") is the rules', not the scene's
        const where = after?.scene?.place ? after.scene.place.split(' › ').filter((x, i) => i === 0 || !/\d/.test(x)).join(' › ') : null;
        const site = Object.values(after?.places || {}).find((p) => where && p.name && where.startsWith(p.name));
        const theme = site?.dungeon?.theme || site?.where || null;
        return where ? `PLACE: ${plain(where, 80)}${theme ? ` — ${plain(theme, 90)}` : ''}` : null;
    })();
    const e = outcome?.ended;
    const end = e ? `END: the fight is over${e.pc_dead ? ': Alaric has fallen' : e.pc_escaped ? ': Alaric got away' : ''}.` : null;
    const facts = [placeLine, lastProse ? `THE STORY LAST LEFT THE SCENE SO: "${plain(lastProse, 420)}"` : null, 'FIGHTERS:', ...fighters, `WHAT HAPPENED, IN ORDER:`, ...(steps.length ? steps : ['1. Nobody struck.']), end,
        previous ? `THE LAST COMMENTARY (do not repeat its images): "${plain(previous, 400)}"` : null].filter(Boolean).join('\n');
    return { messages: [{ role: 'system', content: COMMENT_SYSTEM }, { role: 'user', content: facts }], facts };
}

/**
 * The commentary as shown and kept: the model's prose without a fence, a heading or quotes, cut at a sentence within
 * COMMENT_WORDS.cut words. flags: what the request forbade and the text still has (numbers, game terms, a spoken line):
 * telemetry for the comparison, never a correction (the prose binds nothing).
 */
export function commentText(raw) {
    let t = String(raw || '').replace(/```[a-z]*\n?|```/g, '').replace(/^\s*(?:#+[^\n]*|\*\*[^*]+\*\*:?)\s*\n/, '').replace(/\s+/g, ' ').trim().replace(/^"(.*)"$/, '$1');
    const words = t ? t.split(' ') : [];
    if (words.length > COMMENT_WORDS.cut) {
        const cut = words.slice(0, COMMENT_WORDS.cut).join(' ');
        const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '), cut.endsWith('.') ? cut.length - 1 : -1);
        t = end > 40 ? cut.slice(0, end + 1) : `${cut}…`;
    }
    const flags = [/\d/.test(t) ? 'number' : null, /\b(?:HP|MP|XP|STA|hit points?|damage|round \d|skill|level)\b/i.test(t) ? 'term' : null, /["“”«»]/.test(t) ? 'speech' : null].filter(Boolean);
    return { text: t, words: t ? t.split(' ').length : 0, ...(flags.length ? { flags } : {}) };
}
