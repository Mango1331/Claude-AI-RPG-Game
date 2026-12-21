// User29 P26 (Fachplan §6 P26, GPT-FP09): where a refused reported change is shown. The table is the standard for each rule:
//   player – said in the panel's count and in plain words where the turn card has them (money, possessions, a bid, the
//            party, a failed action of his, a fight refused);
//   detail – in the count and in the turn card's details (the default, and the level of every rule not listed here);
//   audit  – only in #audit and the event export: the engine's own bookkeeping with no consequence for the player (what
//            it booked already, a possible retelling of its own grant, a stance that stays regard, scene colour).
// The level is overridden by the actual consequence: an audit rule whose booking did not in fact happen is at least detail.
// Nothing is deleted: #audit, the event export and the details of the record keep every refusal.

export const REJECTION_VISIBILITY = {
    // the engine's own bookkeeping: the change the reply retold is booked already (by the engine, with its own resolution);
    // a stance not shown by a deed or pledge stays regard on the memory (world.js attitude); a thread's changed flag; scene
    // colour the story brings back; the Guild board kept stable for him (a listing just shown, his same-day listing)
    ambient: 'audit', attitude_social: 'audit', board_first_display: 'audit', board_stable_player: 'audit',
    coin_already_received: 'audit', engine_booked: 'audit', engine_recovery: 'audit',
    possible_engine_duplicate: 'audit', thread_change: 'audit',
    // money, possessions, a bid, the party, his own action or decision, a fight refused: what he must know
    attack_commitment: 'player', camp_stock: 'player', coin: 'player', coin_evidence: 'player', coin_phase: 'player',
    coin_relation: 'player', currency_wallet: 'player', for_sale: 'player', guild_payout: 'player',
    handover_unconfirmed: 'player', object_quantity: 'player', offer: 'player', party_agreement: 'player',
    party_custody: 'player', party_decision: 'player', party_recovery: 'player', party_share: 'player',
    party_wait: 'player', pc_decision: 'player', pc_inventory: 'player',
    purchase_unbooked: 'player', quest_delivery: 'player', sale: 'player', search_failed: 'player',
    // Handel Stufe 0.3 (owned): what he sold belongs to its buyer; his take of it is refused, he must know
    gate_fee: 'player', gear_offer: 'player', owned: 'player', price_told: 'player', sale_evidence: 'player', trade_direction: 'player', training_offer: 'player',
    work_not_purchase: 'player',
    // the rest: the world reading's refusals, in the turn card's details (and the level of any rule not listed here)
    anchor_absent: 'detail', anchor_development: 'detail', anchor_first_contact: 'detail', anchor_mood: 'detail',
    anchor_scope: 'detail', anchor_value: 'detail', area: 'detail', board_availability: 'detail', coerce: 'detail',
    collective_person: 'detail', creature_continuity: 'detail', domain_fact: 'detail', dungeon_clear: 'detail',
    dungeon_foe: 'detail', dungeon_presence: 'detail', dungeon_sight: 'detail', dungeon_slot: 'detail',
    dungeon_way: 'detail', elsewhere: 'detail', engine_owned: 'detail', engine_owned_combat: 'detail',
    engine_owned_fact: 'detail', entity_fact: 'detail', envelope: 'detail', group_unclear: 'detail',
    guild_branch: 'detail', guild_canon: 'detail', guild_canon_price: 'detail', guild_completion: 'detail',
    guild_failure: 'detail', guild_listing: 'detail', guild_quest_detail: 'detail', identity_ambiguous: 'detail',
    identity_subject: 'detail', knowledge_source: 'detail', npc_continuity: 'detail', npc_presence: 'detail',
    object: 'detail', object_identity: 'detail', object_source: 'detail', open_p_identity: 'detail', passage: 'detail',
    place: 'detail', plan_evidence: 'detail', plan_people: 'detail', plan_place: 'detail', population: 'detail',
    private_quests_disabled: 'detail', promise_evidence: 'detail', pulse_take: 'detail',
    quest: 'detail', quest_count: 'detail', quest_dependency: 'detail', quest_escort: 'detail', quest_goal: 'detail',
    recover: 'detail', regard_evidence: 'detail', regard_holder: 'detail', regard_mood: 'detail',
    regard_player: 'detail', regard_scope: 'detail', regard_target: 'detail', regard_value: 'detail',
    rest_cut: 'detail', road: 'detail', scene_context: 'detail', schema: 'detail', shut_in: 'detail',
    thread_source: 'detail', time_authority: 'detail', time_cap: 'detail', unknown: 'detail', world_canon: 'detail',
    world_rule: 'detail', met_without_arrival: 'detail',
};

// A sighting with no separate identity affects the next target choice. A refused group
// action, an offstage report or a sound in hiding must not disclose a new actor.
export function unresolvedSighting(refusal) {
    const d = refusal?.item;
    return !!d && ['group_unclear', 'identity_ambiguous'].includes(refusal.rule)
        && ['creature.new', 'person.new', 'person'].includes(d.type)
        && d.present !== false && d.here !== false && !d.away && !d.unseen && !d.across
        && (!d.life || d.life === 'alive');
}

/** Did the engine book the recovery an engine_recovery refusal names? (its paid treatment, or his rest's recovery) */
function recoveryBooked(refusal, { state = null, after = null } = {}) {
    const who = refusal.item?.who || 'pc';
    const patient = who === 'pc' || who === 'Alaric' ? 'pc' : who;
    const s = after || state;
    const turn = s?.turn;
    const treated = (s?.services || []).some((x) => x.service === 'healing' && (x.patient === patient || x.patient === who) && (x.turn === turn || x.given_turn === turn));
    const rested = patient === 'pc' && !!(state?.last?.outcome?.auth?.recovered || after?.last?.outcome?.auth?.recovered);
    return treated || rested;
}

/**
 * The level at which a refusal is shown. refusal: {rule, item?|type?, ...}; ctx: {state (before the reply), after (the
 * state after it), threadFlagOnly (the changed flag of a thread that is no request or plan, whose update stands)}.
 */
export function rejectionLevel(refusal, ctx = {}) {
    if (unresolvedSighting(refusal)) return 'player';
    const rule = refusal?.rule;
    const base = REJECTION_VISIBILITY[rule] || 'detail';
    if (base !== 'audit') return base;
    // the consequence decides: what the engine was to have booked and did not stays visible
    if (rule === 'engine_recovery' && !recoveryBooked(refusal, ctx)) return 'detail';
    if (rule === 'thread_change' && !ctx.threadFlagOnly?.(refusal)) return 'detail';
    return 'audit';
}

/** The refusals the player is shown (panel count, turn card): player and detail; the audit level stays in #audit. */
export const shownRejections = (refusals, ctx = {}) => (refusals || []).filter((r) => rejectionLevel(r, ctx) !== 'audit');
