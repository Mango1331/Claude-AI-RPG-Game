// Kampfregie (experiment/hybrid-combat-architecture): the record states that make a turn something other than an
// ordinary resolved step, in one place. The runtime (runtime.js prepareGeneration), the host (host.js lastToldIndex) and
// the Kampfregie (combat_director.js combatCue) read them from here, so a new special state is added once and every
// reader knows it (GPT counter-review of the Kampfregie: no parallel lists of special cases).
//
// A special turn is never a local fight round: the runtime answers it with a System panel, refuses it, asks back, or the
// story must carry it (a call to his party, a refused own phase). A told reply is a reply that told the story; a System
// answer or an empty reply told nothing, so the rounds before it are still untold.

/** The record fields of a special turn, each with its kind (an array field counts when it is not empty). */
export const SPECIAL_TURN = Object.freeze([
    Object.freeze({ field: 'command', kind: 'panel', about: 'a System panel answers the input (no story turn)' }),
    Object.freeze({ field: 'action_error', kind: 'not_executed', about: 'the input was not executed' }),
    Object.freeze({ field: 'target_question', kind: 'question', about: 'the engine asks which target he means' }),
    Object.freeze({ field: 'own_phase_refused', kind: 'refused', about: 'his own phase was refused; the story tells why' }),
    Object.freeze({ field: 'party_call', kind: 'party', about: 'a call to his party the story answers' }),
    Object.freeze({ field: 'party_calls', kind: 'party', about: 'calls to his party the story answers' }),
]);

const set = (v) => (Array.isArray(v) ? v.length > 0 : !!v);

/** The first special state of a turn's record, {field, kind}, or null for an ordinary resolved step. */
export function specialTurn(r) {
    if (!r) return null;
    const x = SPECIAL_TURN.find((k) => set(r[k.field]));
    return x ? { field: x.field, kind: x.kind } : null;
}

/** A turn the runtime answers with its System panel alone (no narrator, no extractor). */
export const panelTurn = (r) => !!r?.command && !r.command.llm;

/** A reply that told the story: not a System answer, not an empty reply (host.js lastToldIndex). */
export const toldReply = (r) => !!r && !r.system_answer && !r.narration?.empty;

/**
 * A negotiation is going on or was answered in this turn: an offer, terms, a reaction to them or his party's answer.
 * Its course is the story's (surrender.js), never a local round.
 */
export function negotiating(before, after, outcome) {
    return !!(before?.encounter?.negotiation || after?.encounter?.negotiation || outcome?.negotiation_result || outcome?.party_answer);
}
