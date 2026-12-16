// Kampfregie (Forschung "Hybride Kampfarchitektur", Experimentierbranch experiment/hybrid-combat-architecture).
//
// The engine already resolves every fight round alone (combat.js runCombat, about 0.1 ms) and the stage plays it from the
// booked records alone. What a round still needs a narrator (N) and an extractor (X) for is the story: a person who
// speaks, a turning point, the end. This module decides, from the booked data of one HUD round and nothing else (no
// model, no word list), whether that round is told or stays local: a System panel and the stage, no N and no X. The
// narrator decides what happens at a told moment, exactly as today; the engine only decides when to ask.
//
//   settings.combatNarration  'narrated'  every round is told (the product path; the default when the key is missing)
//                             'hybrid'     a round of the HUD without own words stays local unless a beat calls for the story
//                             'mechanical' every such round stays local, the end of the fight too
//   Own words always open the story: a typed message (planner), HUD + own text, or the composer's "Erzählen" request.
//   Beats are a register (BEATS): each one reads before/after state and the outcome. A new mechanic that should be told
//   (boss phase, reinforcements, an environment feature) adds one entry here; the rest of the path does not change.
//
// Untold rounds reach the next told turn as one compact block (combatSinceBlock, registered source "combat_since").
import { negotiators } from './surrender.js';
import { turnPanel } from '../display.js';

export const COMBAT_NARRATION = Object.freeze(['narrated', 'hybrid', 'mechanical']);
export const DIRECTOR_VERSION = 1;
/** HP thresholds of the beats (a share of max HP); crossing one from above opens the story once. */
export const THRESHOLDS = Object.freeze({ peril: 0.25, wavering: 0.5 });

export const combatNarration = (settings = {}) => (COMBAT_NARRATION.includes(settings?.combatNarration) ? settings.combatNarration : 'narrated');

/** The player added nothing of his own to the HUD choice: the message is the composer's generated sentence or label. */
export function ownWords(input) {
    if (!input || input.narrate === true) return true;
    return !(input.mode === 'hud_roleplay' && (input.generated === true || input.text === input.label));
}

const outcomeOf = (events = []) => events.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome || null;
const share = (c) => (c?.fixed?.max_hp ? Math.max(0, c.current.hp) / c.fixed.max_hp : 1);
const out = (c) => !!(c?.current?.defeated || c?.current?.escaped || c?.current?.surrendered || c?.current?.hp <= 0);
const crossed = (b, a, limit) => !!b && !!a && share(b) > limit && share(a) <= limit;

/**
 * The beat register. Each test gets {before, after, outcome, enc0, enc1, name} and returns a list of {id, text}
 * (one entry per subject). Only booked facts are read: sides, HP, defeat/escape/surrender, type, sapience, joiners.
 */
export const BEATS = [
    // the fight's end: aftermath, loot, who is left, what the world does with it
    { id: 'closing', test: ({ outcome }) => (outcome?.ended ? [{ id: 'closing', text: outcome.ended.pc_dead ? 'the fight is over: Alaric has fallen' : 'the fight is over', ...(outcome.ended.pc_dead ? { always: true } : {}) }] : []) },
    // a fight that opens against people who can be talked to: their first reaction is story
    { id: 'opening', test: ({ enc0, enc1, after, name }) => {
        if (enc0 || !enc1) return [];
        const talkers = negotiators(after);
        return talkers.length ? [{ id: 'opening', text: `the fight opens against ${talkers.map((c) => name(c.id)).join(', ')}, who can be talked to` }] : [];
    } },
    // someone joined or left the fight (reinforcements, a foe who escaped or surrendered)
    { id: 'cast', test: ({ enc0, enc1, name }) => {
        if (!enc0 || !enc1) return [];
        const res = [];
        for (const [id, c] of Object.entries(enc1.combatants)) {
            const was = enc0.combatants[id];
            if (!was) res.push({ id: `joined:${id}`, text: `${name(id)} joined the fight (${c.side})` });
            else if (!was.current.escaped && c.current.escaped) res.push({ id: `escaped:${id}`, text: `${name(id)} escaped` });
            else if (!was.current.surrendered && c.current.surrendered) res.push({ id: `surrendered:${id}`, text: `${name(id)} surrendered` });
        }
        return res;
    } },
    // an ally or companion falls or is near the end
    { id: 'ally', test: ({ enc0, enc1, name }) => Object.values(enc1?.combatants || {}).filter((c) => c.side === 'ally').flatMap((c) => {
        const was = enc0?.combatants?.[c.id];
        if (was && !out(was) && out(c)) return [{ id: `ally_down:${c.id}`, text: `${name(c.id)} (his side) is down` }];
        return crossed(was, c, THRESHOLDS.peril) ? [{ id: `ally_peril:${c.id}`, text: `${name(c.id)} (his side) is near the end of their strength` }] : [];
    }) },
    // Alaric himself in peril
    { id: 'peril', test: ({ enc0, enc1 }) => (crossed(enc0?.combatants?.pc, enc1?.combatants?.pc, THRESHOLDS.peril) ? [{ id: 'peril', text: 'Alaric is near the end of his strength' }] : []) },
    // a foe who can be talked to wavers: badly hurt, or a comrade of theirs fell
    { id: 'wavering', test: ({ enc0, enc1, after, name }) => {
        if (!enc0 || !enc1) return [];
        const talkers = negotiators(after);
        const res = talkers.filter((c) => crossed(enc0.combatants[c.id], c, THRESHOLDS.wavering)).map((c) => ({ id: `wavering:${c.id}`, text: `${name(c.id)} is badly hurt and can be talked to` }));
        const fell = Object.values(enc1.combatants).filter((c) => c.side === 'hostile' && out(c) && enc0.combatants[c.id] && !out(enc0.combatants[c.id]));
        if (fell.length && talkers.length && !res.length) res.push({ id: `turning:${fell.map((c) => c.id).join('+')}`, text: `${fell.map((c) => name(c.id)).join(', ')} fell; ${talkers.map((c) => name(c.id)).join(', ')} can still be talked to` });
        return res;
    } },
    // an elite or boss crosses half its strength (the place for a boss mechanic to announce itself later)
    { id: 'champion', test: ({ enc0, enc1, name }) => Object.values(enc1?.combatants || {}).filter((c) => c.side === 'hostile' && ['elite', 'boss'].includes(c.fixed.type)).flatMap((c) => {
        const was = enc0?.combatants?.[c.id];
        if (was && !out(was) && out(c)) return [{ id: `champion_down:${c.id}`, text: `${name(c.id)} (${c.fixed.type}) is down` }];
        return crossed(was, c, THRESHOLDS.wavering) ? [{ id: `champion:${c.id}`, text: `${name(c.id)} (${c.fixed.type}) is badly hurt` }] : [];
    }) },
    // the last foe of a group that was larger: flight, a last stand or a plea are story
    { id: 'last', test: ({ enc0, enc1, name }) => {
        if (!enc0 || !enc1) return [];
        const was = Object.values(enc0.combatants).filter((c) => c.side === 'hostile' && !out(c));
        const now = Object.values(enc1.combatants).filter((c) => c.side === 'hostile' && !out(c));
        return was.length > 1 && now.length === 1 ? [{ id: `last:${now[0].id}`, text: `${name(now[0].id)} is the last foe standing` }] : [];
    } },
    // a development the engine booked or offers (a Skill taking hold is told, as today)
    { id: 'growth', test: ({ outcome }) => (['learned', 'passive_offers', 'skill_offers', 'class_offers', 'learn_failed'].some((k) => outcome?.[k]?.length)
        || ['skills', 'passives', 'classes'].some((k) => outcome?.booked?.[k]?.length) ? [{ id: 'growth', text: 'a development of his is booked or offered', always: true }] : []) },
];

/** Beats of one round (all modes compute them; the mode decides what they do). */
export function combatBeats(before, after, outcome) {
    const enc0 = before?.encounter || null, enc1 = after?.encounter || null;
    const labels = { ...(enc0 ? Object.fromEntries(Object.values(enc0.combatants).map((c) => [c.id, c.label])) : {}), ...(outcome?.board?.labels || {}) };
    const name = (id) => (id === 'pc' ? 'Alaric' : labels[id] || enc1?.combatants?.[id]?.label || after?.entities?.[id]?.name || id);
    return BEATS.flatMap((b) => b.test({ before, after, outcome, enc0, enc1, name }).map((x) => ({ ...x, beat: b.id })));
}

/**
 * The cue of one booked HUD round: {local, mode, beats, reason}. local: no story turn (no N, no X); the round is shown as
 * a System panel and on the stage, and its records reach the next told turn as "COMBAT SINCE THE LAST REPLY".
 * @param r the turn's record as executeMappedTurn returned it (before the panel path took it)
 */
export function combatCue({ before, after, record: r, input, mode = 'narrated' }) {
    const outcome = outcomeOf(r?.events);
    const no = (reason) => ({ local: false, mode, beats: [], reason });
    if (mode === 'narrated') return no('mode');
    if (!input || ownWords(input)) return no('own_words');
    if (!outcome || outcome.kind !== 'combat' || outcome.not_started || outcome.illegal) return no('no_round');
    if (!before?.encounter && !after?.encounter && !outcome.ended) return no('no_fight');
    if (r.command || r.action_error || r.target_question || r.own_phase_refused || r.party_call || r.party_calls?.length) return no('system');
    if (before?.encounter?.negotiation || after?.encounter?.negotiation || outcome.negotiation_result || outcome.party_answer) return no('negotiation');
    if (!outcome.records?.length && !outcome.ended) return no('empty');
    const beats = combatBeats(before, after, outcome);
    // a beat marked always is told in every mode: a development (a Skill taking hold, an offer he answers later), his death
    const always = beats.find((b) => b.always);
    if (always) return { local: false, mode, beats, reason: always.beat === 'growth' ? 'growth' : 'always' };
    if (mode === 'hybrid' && beats.length) return { local: false, mode, beats, reason: 'beat' };
    return { local: true, mode, beats, reason: 'local' };
}

/** The System panel of a local round: the turn panel's own lines (the ones a told round shows), without inline marks. */
export function localCombatPanel(state, content, cue) {
    const lines = turnPanel(state, content).split('\n').filter(Boolean).map((l) => l.replace(/^`|`$/g, ''));
    const head = `[SYSTEM // KAMPF — Runde ohne Erzählung${cue.mode === 'mechanical' ? ' (mechanisch)' : ''}]`;
    return [head, ...lines].join('\n');
}

// ------------------------------------------------------------------------------------------ the untold rounds

const L = (labels, id) => (id === 'pc' ? 'Alaric' : labels?.[id] || id);
function stepText(r, labels) {
    const who = L(labels, r.actor);
    const cost = r.actor === 'pc' && r.cost ? ` (${r.cost.resource.toUpperCase()} ${r.cost.before}->${r.cost.after})` : '';
    if (r.kind === 'attack') {
        const mv = r.move?.from != null && r.move?.to != null ? ` ${r.move.from}->${r.move.to},` : '';
        const hits = (r.strikes || []).map((s) => (s.hit && !s.hit.success ? `${L(labels, s.target)} miss` : `${L(labels, s.target)} ${s.final}${s.defeated ? ' †' : ''}`));
        return `${who}${mv} ${r.skill_name} -> ${hits.join(', ')}${cost}`;
    }
    if (r.kind === 'flee' || r.kind === 'move' || r.kind === 'sprint') return `${who} ${r.kind === 'flee' ? 'flees' : r.kind === 'sprint' ? 'sprints' : 'moves'} ${String(r.change || r.dir || '').trim()}${r.escaped ? ' ESCAPED' : ''}`.trim();
    if (r.kind === 'surrender') return `${who} SURRENDERS`;
    if (r.kind === 'hold') return null;
    if (r.kind === 'cover') return `${who} takes cover`;
    if (r.kind === 'sidestep') return `${who} sidesteps`;
    if (r.kind === 'skill') return `${who} ${r.skill_name}${cost}`;
    if (r.kind === 'item') return `${who} ${r.restore ? `drinks ${r.item_name} (${r.restore.resource.toUpperCase()} +${r.restore.amount})` : r.item_name || 'item'}`;
    return `${who} ${r.kind}`;
}
const COND = (hp, max) => { const x = hp / max; return hp <= 0 ? 'down' : x >= 0.99 ? 'unhurt' : x >= 0.7 ? 'lightly wounded' : x >= 0.4 ? 'wounded' : x >= 0.15 ? 'badly wounded' : 'near death'; };

/**
 * The local rounds between the last told reply and this input, oldest first: [{index, outcome, cue}] from the records.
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
 * COMBAT SINCE THE LAST REPLY: the untold rounds in one compact block for the next told turn (registered source
 * "combat_since"). The last four rounds step by step, earlier ones folded; the fight's end and its bookings if a local
 * round ended it; the beats that made this turn a told one.
 */
export function combatSinceBlock(rounds, { beats = [], skillName = (id) => id } = {}) {
    if (!rounds.length && !beats.length) return '';
    const lines = [];
    if (rounds.length) {
        const labels = Object.assign({}, ...rounds.map((x) => x.outcome.board?.labels || {}));
        const byRound = new Map();
        for (const x of rounds) for (const r of x.outcome.records || []) (byRound.get(r.round) || byRound.set(r.round, []).get(r.round)).push(r);
        const keys = [...byRound.keys()];
        const early = keys.slice(0, Math.max(0, keys.length - 4)), late = keys.slice(-4);
        if (early.length) {
            const dealt = new Map(), fallen = [];
            for (const k of early) for (const r of byRound.get(k)) for (const s of r.strikes || []) {
                const key = `${L(labels, r.actor)} -> ${L(labels, s.target)}`;
                dealt.set(key, (dealt.get(key) || 0) + (s.final || 0));
                if (s.defeated) fallen.push(L(labels, s.target));
            }
            lines.push(`- R${early[0]}–${early.at(-1)} in short: ${[...dealt].map(([k, v]) => `${k} ${v}`).join(', ')}${fallen.length ? `; fell: ${fallen.join(', ')}` : ''}`);
        }
        for (const k of late) {
            const steps = byRound.get(k).map((r) => stepText(r, labels)).filter(Boolean);
            if (steps.length) lines.push(`- R${k === 0 ? '0 (opening)' : k}: ${steps.join(' · ')}`);
        }
        const last = rounds.at(-1).outcome;
        if (last.ended) {
            const e = last.ended;
            const fates = [...(e.defeated || []).map((id) => `${L(labels, id)} defeated`), ...(e.escaped || []).filter((id) => id !== 'pc').map((id) => `${L(labels, id)} escaped`)];
            if (e.pc_escaped) fates.push('Alaric escaped');
            const pc = last.board?.hp?.find((h) => h.id === 'pc');
            lines.push(`- The fight ENDED in these rounds (no reply has told its end): ${fates.join(', ') || 'over'}${pc ? `; Alaric ${pc.hp}/${pc.max} HP (${COND(pc.hp, pc.max)})` : ''}${e.xp_awarded ? `; +${e.xp_awarded} XP` : ''}${last.levelups?.length ? `; LEVEL UP -> ${last.levelups.join(', ')}` : ''}${(e.pp || []).filter((p) => !p.id || p.id === 'pc').length ? `; Skill Proficiency ${(e.pp || []).filter((p) => !p.id || p.id === 'pc').map((p) => `${skillName(p.skill)} +${p.gained} PP`).join(', ')}` : ''}.`);
            if (last.rewardLines?.length) lines.push(`- SPECIAL REWARD (engine-booked, already in his pack): ${last.rewardLines.join('; ')}.`);
            if (last.loot?.length) lines.push(`- LOOT (automatic at the fight's end, already in his pack; it took no time): ${last.loot.join(', ')}.`);
        }
    }
    const span = [...new Set(rounds.flatMap((x) => (x.outcome.records || []).map((r) => r.round)))];
    const head = rounds.length
        ? `COMBAT SINCE THE LAST REPLY — ${rounds.length === 1 ? 'one turn of his' : `${rounds.length} turns of his`}${span.length ? ` (round${span.length > 1 ? `s ${span[0]}–${span.at(-1)}` : ` ${span[0]}`})` : ''}, resolved by the engine and already shown on the stage; no reply has told them (binding: these steps, this damage († defeated) and no others; fold them into one or two sentences as what has happened, never again blow by blow, then go on with this turn${rounds.at(-1).outcome.ended ? '; tell the end of the fight and its aftermath briefly' : ''}):`
        : '';
    const why = beats.length ? `COMBAT BEAT (why this round is told; no order): ${[...new Set(beats.map((b) => b.text))].join('; ')}. How those involved take it is the narrator's to show, within the resolved steps.` : '';
    return [head, ...lines, why].filter(Boolean).join('\n');
}
