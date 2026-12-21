// Checks (Core #7, #8). Chance% = Actor / (Actor + Opposition) × 100; one d100; roll <= Chance succeeds.
// Situational modifiers (±10/20/35 %) on the same side add before multiplication (Core #8 example: 30 × 1.20 = 36).
// The engine resolves the checks it can recognise deterministically (declared stealth); for other checks it issues
// one pre-committed CHECK DIE per turn that the narrator must use (Core #9: one roll, never rerolled).
import { sheetSneakPct } from './derived.js';
import { num } from './util.js';
import { effectiveStats } from './passives.js';
import { companionsHere } from './knowledge.js';

export function checkChance(actor, opposition, actorMods = [], oppMods = []) {
    const a = num(actor * (1 + actorMods.reduce((s, x) => s + (Number(x) || 0), 0) / 100));
    const o = num(opposition * (1 + oppMods.reduce((s, x) => s + (Number(x) || 0), 0) / 100));
    const chance = num((a / (a + o)) * 100);
    return { actor: a, opposition: o, chance: Math.round(chance * 100) / 100 };
}

/** Resolve one check with a d100 from the campaign Dice. */
export function resolveCheck(dice, scores) {
    return checkWithRoll(dice.d100(scores.label), scores);
}

function checkWithRoll(roll, { label, actor, opposition, actorMods = [], oppMods = [], note = null }) {
    const c = checkChance(actor, opposition, actorMods, oppMods);
    return { label, actor_score: c.actor, opposition: c.opposition, chance: c.chance, roll, success: roll <= c.chance, note };
}

/** Detection Score of an observer (Core #8: PER + explicit Detection bonus). */
export function detectionScore(state, content, id) {
    const e = state.entities[id];
    if (e?.sheet) return effectiveStats(e.sheet, content).PER;
    // Direct-stat creatures have no PER. PROPOSED default (rules.checks.creature_detection): Human baseline PER.
    return content.rules.checks.creature_detection?.value ?? 5;
}

/** A companion hides with Alaric and is never an opposing observer. */
export function stealthObservers(state) {
    const own = new Set(companionsHere(state));
    return state.scene.present.filter(id => id !== 'pc' && !own.has(id) && state.entities[id] && state.entities[id].status !== 'dead');
}

/**
 * Declared stealth vs every present observer (one opposed check against the best Detection Score).
 * Success: Alaric is concealed; observers who were not already aware stay/become unaware, aware ones lose track
 * (suspicious). Failure: the best observer notices him (aware), the others become suspicious.
 * With nobody present the action is automatic (Core #7: uncontested -> no roll).
 */
export function stealthEvents(state, content, dice, { mods = [], roll = null } = {}) {
    const observers = stealthObservers(state);
    const concealedOthers = state.scene.concealed.filter((x) => x !== 'pc');
    if (!observers.length) {
        return {
            events: [{ t: 'scene.concealed', d: { ids: [...concealedOthers, 'pc'] } }],
            check: { label: 'Stealth', automatic: true, success: true, note: companionsHere(state).length ? 'only his own party here (automatic, no roll)' : 'nobody present to notice (automatic, no roll)' },
        };
    }
    const pc = effectiveStats(state.entities.pc.sheet, content);
    let best, opposition = -Infinity;
    for (const id of observers) {
        const score = detectionScore(state, content, id);
        if (score > opposition) { best = id; opposition = score; }
    }
    // The trigger is a visible creature within tactical range. A civilian,
    // a distant or hidden contact or an empty road cannot create this cue.
    // The opposed roll still uses the best observer and is drawn exactly once.
    const near=observers.some(id=>state.entities[id].kind==='creature' &&
        !concealedOthers.includes(id) && ['ENGAGED','SHORT','MEDIUM'].includes(state.scene.positions?.[id]?.band));
    const armor=near ? sheetSneakPct(state.entities.pc.sheet,content) : 0;
    const scores = {
        label: `Stealth (AGI ${pc.AGI}) vs Detection of ${state.entities[best].name || state.entities[best].descriptors?.[0] || best} (PER ${opposition})`,
        actor: pc.AGI, opposition,
        actorMods: armor ? [...mods,armor] : mods,
        note: armor ? 'Nearby creature · armor '+armor+'% to stealth AGI' : null,
    };
    const check = checkWithRoll(roll ?? dice.d100(scores.label), scores);
    check.observer = best;
    const events = [];
    if (check.success) {
        events.push({ t: 'scene.concealed', d: { ids: [...concealedOthers, 'pc'] } });
        for (const id of observers) events.push({ t: 'scene.awareness', d: { id, level: state.scene.awareness[id] === 'aware' ? 'suspicious' : 'unaware' } });
    } else {
        events.push({ t: 'scene.concealed', d: { ids: concealedOthers } });
        for (const id of observers) events.push({ t: 'scene.awareness', d: { id, level: id === best ? 'aware' : 'suspicious' } });
    }
    return { events, check };
}

/** The existing opposed check, recorded once at the action's actual place/step. */
export function bookStealth(state, content, dice, emit, detail, roll = null) {
    const r = stealthEvents(state, content, dice, { roll });
    r.events.forEach(emit);
    emit({ t: 'check.recorded', d: { ...r.check, by: 'engine', ...detail } });
    return r;
}
