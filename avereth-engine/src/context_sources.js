// .281 Etappe 8 – F5a (Fachplan F §3.3.1–§3.3.3, §3.5; ENT-261, ENT-322, ENT-324, ENT-331, ENT-332, ENT-341, ENT-343,
// ENT-352): the register of every source of the narrator's engine block and the budget order of "Kontextplan v2".
//
// Every section buildContext writes is a registered source: its role, class, perspective, cap, growth driver and the
// situations it matters in. The output order is the order of this register (no second list). A section that is not
// registered or has no cap fails tests/v4/r281_context_register.test.js.
//
// Classes (§3.3.2):
//   P  mandatory data of this turn: always delivered, never displaced; its own guide (900 tokens) is a diagnosis, never a
//      cut (ENT-331)
//   R  rule texts: once per turn in the rules allowance (the existing 800 tokens); within it by situation. A rule text a
//      situation requires (weight 3) is delivered even beyond the allowance, with a diagnosis
//   S  scene core: the flexible budget, with a minimum share per situation profile; a source of weight 3 in the profile
//      is the profile's guaranteed core (always delivered, counted in the flexible budget)
//   K  continuity and world: the rest of the flexible budget by relevance, with a quota against starvation
// A class may depend on the profile ({ guild: 'S', default: 'K' }): quest and population data are scene core where the
// situation pursues them, continuity elsewhere (ENT-261).
//
// Perspective (§3.5): 'spieler' = what Alaric knows (names, places he knows), 'erzaehler' = narrator knowledge the story
// must keep hidden (hidden features and ways, a person's own card), 'welt' = the world's and the engine's own (rules, the
// market, fixed world data: nobody's personal knowledge). Every builder
// filters by its perspective BEFORE this packer selects: the packer only chooses among already filtered sections, so
// relevance can never bring in what Alaric does not know.
//
// Budgets (F-P4 A+, ENT-322/343): the flexible budget is 2.400 tokens in v2 as the first implementation and measurement
// candidate; 1.400 stays the comparison base (the old packing, switch off); 3.200 only with shown additional relevant
// demand. Mandatory fields and the rules allowance are separate. The provider window is an assumption still to verify
// (no /v1/plan or model request is made by the engine).

export const BASE_FLEX_BUDGET = 1400; // comparison base: the old packing's budget (index.js DEFAULTS.budget)
export const DEFAULT_FLEX_BUDGET = 2400; // F-P4 A+: first v2 candidate
export const HIGH_FLEX_BUDGET = 3200; // F-P4 A+: only with shown additional relevant demand and enough total capacity
export const MANDATORY_GUIDE = 900; // §3.3.2: guide of class P (diagnosis, never a cut: ENT-331)
// GPT-FF-13 / ENT-343: conservative planning assumption, NOT verified against the account or the model (Fachplan F §11a)
export const PROVIDER = Object.freeze({ assumedWindow: 32768, narratorOutputCap: 4096, inputGuide: 24000, verified: false });

/**
 * Situation profiles (§3.3.3), derived deterministically from the booked result of the turn. minS: the scene core's
 * guaranteed share of the flexible budget; minK: the continuity quota against starvation; maxK: the most continuity may
 * take (a fight keeps continuity minimal). Starting values for the measurement of Teil C, not design decisions.
 */
export const PROFILES = Object.freeze({
    combat: { minS: 0.6, minK: 0, maxK: 0.15 },
    system: { minS: 0.3, minK: 0, maxK: 0.2 },
    trade: { minS: 0.5, minK: 0.15, maxK: 1 },
    travel: { minS: 0.45, minK: 0.25, maxK: 1 },
    guild: { minS: 0.5, minK: 0.2, maxK: 1 },
    talk: { minS: 0.4, minK: 0.35, maxK: 1 },
    explore: { minS: 0.5, minK: 0.2, maxK: 1 },
    rest: { minS: 0.25, minK: 0.45, maxK: 1 },
    scene: { minS: 0.4, minK: 0.3, maxK: 1 },
});

/**
 * The profile of a turn. Inputs are booked facts only (outcome, the engine's situations, the state, the interlocutor
 * score the engine computed); no model call and no reading of prose. Precedence: a #system question, a fight, trade,
 * travel, the Guild, a conversation, exploration, rest; otherwise an ordinary scene.
 * @param {object} f {systemQuery, combat, trading, travel, guild, talk, explore, rest}
 */
export function situationProfile(f) {
    if (f.systemQuery) return 'system';
    if (f.combat) return 'combat';
    if (f.trading) return 'trade';
    if (f.travel) return 'travel';
    if (f.guild) return 'guild';
    if (f.talk) return 'talk';
    if (f.explore) return 'explore';
    if (f.rest) return 'rest';
    return 'scene';
}

/**
 * Mandatory fields per situation profile (M-P checks these field ids against the delivered sections, Teil C). Each
 * field names the source that carries it; every such source is class P (never displaced).
 * .281 Etappe 8 Teil B: the protected situational fields (SITUATIONAL_FIELDS below) are added by the situation the
 * state is in, whatever the profile (a fight in a Dungeon is both).
 */
export const MANDATORY_FIELDS = Object.freeze({
    all: [
        { id: 'time_place', source: 'header' }, { id: 'where', source: 'where' }, { id: 'resources', source: 'pc' },
        { id: 'resolved', source: 'resolved' }, { id: 'output', source: 'report' }, { id: 'corrections', source: 'corrections' },
        { id: 'envelope', source: 'envelope' }, { id: 'hard_facts', source: 'facts' }, { id: 'companion_mechanics', source: 'companions' },
        { id: 'contract_status_payout', source: 'quests' }, { id: 'official_listings', source: 'guild_authority' },
        { id: 'recorded_handovers', source: 'help_gifts' }, { id: 'settled_reward', source: 'settled_reward' },
    ],
    combat: [{ id: 'combat', source: 'combat' }, { id: 'chronicle', source: 'chronicle' }],
    trade: [{ id: 'price_contract', source: 'price_contract' }, { id: 'paid_here', source: 'paid_here' }],
    explore: [{ id: 'dungeon_position', source: 'dungeon' }],
    travel: [], guild: [{ id: 'branch_register', source: 'branch_register' }], talk: [], rest: [], system: [], scene: [],
});
/**
 * .281 Etappe 8 Teil B (F5a; Fachplan F Ergänzungen 01.12.2026: Dungeon/Quest GPT-DQ-07, ENT-352; Wirtschaft B1, B15,
 * U4, U5, U6, ENT-354ff.): the protected situational fields: data a situation mechanically needs, never displaced, in
 * sources of class P. By situation of the state (not the profile):
 *   dungeon    in a Dungeon: the room and its ways (hidden ones the narrator's), the way out, the level's instance and
 *              its threats, the actors here, a met encounter standing here apart from him (its roster: the same
 *              individuals; never an expired one, never one he has not met)
 *   walk       a walk in a Dungeon this turn: the encounter ahead (its roster or the slot), where the walk stops (the
 *              first section with an encounter: the order of the way), the travel of this turn
 *   threshold  an approached Dungeon: the group across the threshold (its roster once seen)
 *   combat     the fight: each foe by its label, side, state and HP, the turn order, the chronicle
 *   trade      a trade here: each current position with what is left of it (lot, package) and its price, the
 *              counterparty, his limits (price limit, lowest price), the price contract; never a closed offer or a
 *              bought-up position
 *   possession always: what he carries (objects, the ammunition he holds, each unit once; what a manual or stone teaches)
 *   pulse      .281 Etappe 10 (ENT-324, F-P6 A): a turn whose PULSE window was drawn: the booked PULSE fact of this turn
 *              (its window line in PLAYER ACTIONS: the road, the pause, the scene; the engine's cue) is mandatory; every
 *              optional occasion line of the turn (the hint slot) is continuity (source 'occasions', class K)
 * `source` is the register source; `mark` a text the field shows when present (for M-P/M-Sem checks).
 */
export const SITUATIONAL_FIELDS = Object.freeze({
    dungeon: [{ id: 'room_ways', source: 'dungeon', mark: 'WAYS FROM HERE' }, { id: 'floor_instance', source: 'dungeon', mark: 'LEVEL ' },
        { id: 'actors_here', source: 'dungeon', mark: 'CURRENT DUNGEON ACTORS' }, { id: 'encounter_standing_here', source: 'dungeon', mark: 'ENCOUNTER STANDING HERE' }],
    walk: [{ id: 'encounter_ahead', source: 'resolved', mark: 'DUNGEON AHEAD' }, { id: 'travel_this_turn', source: 'where', mark: 'TRAVEL THIS TURN' }],
    threshold: [{ id: 'threshold_roster', source: 'where', mark: 'OBSERVED ACROSS THIS THRESHOLD' }],
    combat: [{ id: 'foe_refs', source: 'combat', mark: 'COMBAT ' }, { id: 'chronicle', source: 'chronicle' }],
    trade: [{ id: 'trade_position', source: 'trade_open', mark: 'TRADE HERE NOW' }, { id: 'rest_stock', source: 'trade_open' }, { id: 'counterparty', source: 'trade_open' },
        { id: 'price_limit', source: 'trade_open', mark: 'HIS OPEN TRADE DECISIONS HERE' }, { id: 'price_contract', source: 'price_contract', mark: 'PRICES —' }],
    possession: [{ id: 'carried', source: 'pc' }, { id: 'ammunition', source: 'pc', mark: 'Arrows ' }, { id: 'learning_source', source: 'pc' }],
    pulse: [{ id: 'pulse_fact', source: 'resolved' }],
});
/** The mandatory fields of a turn: every turn's, its profile's and those of the situations its state is in. */
export const mandatoryFields = (profile, situations = []) => [...MANDATORY_FIELDS.all, ...(MANDATORY_FIELDS[profile] || []),
    ...situations.flatMap((x) => SITUATIONAL_FIELDS[x] || [])];

// weights: 3 = required (R) / guaranteed core (S) / high (K); 2 normal; 1 low; 0 not in this profile
const w = (o) => Object.freeze(o);
const ALWAYS = w({ default: 3 });

/**
 * The register. `id` is the source; `name` the section name of the old packing when it differs (both shapes of
 * "dungeon"). Caps: tokens (or a share of the flexible budget) and entries where the source is a list. For P a cap is a
 * guide (diagnosis), for S/K the packer trims list sources to their room; an atomic source over its cap is diagnosed.
 * `kanal: 'person'` marks the sources the shared person selection (Teil B, §3.3.4; knowledge.js selectPeople) fills in
 * "Kontextplan v2": each person in exactly one of them, at one level (`stufe`, PERSON_LEVELS); NOT HERE is the name
 * level inside `where` (mandatory).
 * `v2: true`: only the v2 plan writes it (rule text and data the old packing wrote as one section).
 */
export const SOURCES = Object.freeze([
    { id: 'header', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 160 }, wachstum: 'fest (Zeit, Ort, Modus)', rolle: 'engine head: clock, place, realm, mode' },
    { id: 'where', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 260 }, wachstum: 'Reisezug, Schwelle, genannte Abwesende (≤ 3)', rolle: 'WHERE, travel this turn' },
    { id: 'pc', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 320 }, wachstum: 'Inventar, Fertigkeiten', rolle: "Alaric's resources" },
    { id: 'creation', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 200 }, wachstum: 'fest', rolle: 'character creation state' },
    // .281 Etappe 11 (C-1–C-3): a compact card keeps ≤ 5 rows; regard, a plan row (arrival) and own concern compete for its
    // three recall rows in the plan's order (own concern last, only where room is left)
    { id: 'npc_compact', klasse: 'S', kanal: 'person', stufe: 'compact', perspektive: 'erzaehler', kappe: { tokens: 450, entries: 2 }, wachstum: 'Karte je Angesprochenem (≤ 2)', situationen: ALWAYS, rolle: 'cards of the addressed and acting people' },
    // .281 Etappe 11 (C-1/C-3, Fachplan C §4.9, §4.8): a companion without a card of their own carries their own short
    // social part (anchor, their own note, their own concern, turning point, short history; ≤ 80 characters together):
    // the person's own record, the narrator's view; the mechanics stay the player's
    { id: 'companions', klasse: 'P', kanal: 'person', stufe: 'short', perspektive: 'spieler', kappe: { tokens: 320, entries: 6 }, wachstum: 'Begleiter', rolle: 'companion mechanics, their own short social part (≤ 80 characters), AWAY' },
    { id: 'roster', klasse: 'S', kanal: 'person', stufe: 'short', perspektive: 'spieler', kappe: { tokens: 250, entries: 12 }, wachstum: 'Szenengröße', situationen: ALWAYS, rolle: 'HERE NOW handles, bands, awareness' },
    // Arch-Paket 2 (§13.5): no arrival cards (npc_arrival) any more: the people of the place a GO goes to are the PEOPLE OF
    // lines of PLAYER ACTIONS (resolved; catalog.js peopleOf), the same lines the extractor reads
    { id: 'present', klasse: 'S', kanal: 'person', stufe: 'card', perspektive: 'erzaehler', kappe: { tokens: 1300, entries: 12 }, wachstum: 'Szenengröße', situationen: w({ default: 2 }), rolle: 'ACTIVE SCENE cards' },
    { id: 'settlement', klasse: 'K', perspektive: 'spieler', kappe: { tokens: 220 }, wachstum: 'Siedlungsgröße', situationen: w({ default: 1, scene: 2, travel: 2 }), rolle: 'settlement life' },
    // .281 Etappe 13 (G-K2 / I-P3; Fachplan G §7.1, §15; Fachplan I §5.4; Beleg 04 §3): the character of the settlement he
    // arrives in (src/v4/settlement.js characterOccasion): the full line on his first visit, the short form on a later
    // arrival from outside and for the start city in the first story turn; one line, only then. An occasion line, no
    // mandatory section: continuity that gives way before mechanical context (class K); fixed content: the world's.
    // Gegenreview 2 (Nr. 15; ENT-324, Fachplan F §3.7): one of the turn's at most two optional occasion lines with
    // 'occasions' (after the hint, before the motif line: the motif line gives way to it)
    { id: 'settlement_character', klasse: 'K', perspektive: 'welt', kappe: { tokens: 160 }, wachstum: 'eine Zeile je Ankunft in einer Siedlung mit Eigenart (Erstbesuch voll, sonst Kurzform); zählt zu den höchstens 2 Anlasszeilen je Zug (mit occasions)', situationen: w({ default: 2, travel: 3, combat: 0, system: 0 }), rolle: 'SETTLEMENT character line on arrival (G-K2)' },
    { id: 'world_area', klasse: w({ travel: 'S', explore: 'S', default: 'K' }), perspektive: 'welt', kappe: { tokens: 120 }, wachstum: 'fest', situationen: w({ default: 1, travel: 3, explore: 3 }), rolle: 'AREA LEVELS' },
    { id: 'world_populations', klasse: w({ travel: 'S', explore: 'S', guild: 'S', default: 'K' }), perspektive: 'welt', kappe: { tokens: 260, entries: 6 }, wachstum: 'Jagdverträge, Gebietspopulationen', situationen: w({ default: 1, travel: 3, explore: 3, guild: 3 }), rolle: 'ESTABLISHED WORLD POPULATIONS' },
    // written only where equipment is traded this turn (context.js K3): its own trigger is the situation that requires it
    { id: 'gear_market', klasse: 'R', perspektive: 'welt', kappe: { tokens: 900 }, wachstum: 'Inhalt je Build', situationen: ALWAYS, rolle: 'GEAR MARKET rules and retail' },
    // .281 Teil B: the trade here now (positions with what is left, counterparty, bids, his limits; ENT-354ff.): mandatory
    { id: 'trade_open', v2: true, klasse: 'P', perspektive: 'spieler', kappe: { tokens: 360 }, wachstum: 'offene Positionen und Entscheidungen hier', rolle: 'TRADE HERE NOW: current positions, rest, price, counterparty, limits' },
    { id: 'price_contract', klasse: 'P', perspektive: 'welt', kappe: { tokens: 150 }, wachstum: 'fest', rolle: 'price binds as one total (trade)' },
    { id: 'learning_sources', klasse: 'R', perspektive: 'welt', kappe: { tokens: 120 }, wachstum: 'fest', situationen: w({ default: 2 }), rolle: 'LEARNING SOURCES' },
    { id: 'paid_here', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 160 }, wachstum: 'gebuchte Unterkunft hier', rolle: 'PAID HERE' },
    { id: 'settled_reward', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 160 }, wachstum: 'Ansprüche je Auszahlung', rolle: 'RECENT GUILD SETTLEMENT' },
    { id: 'npc_continuity', klasse: 'K', kanal: 'person', stufe: 'short', perspektive: 'spieler', kappe: { tokens: 420, entries: 3 }, wachstum: 'bekannte Personen (≤ 3)', situationen: w({ default: 2, talk: 3, combat: 0, system: 0 }), rolle: 'KNOWN PEOPLE' },
    { id: 'named', klasse: 'K', kanal: 'person', stufe: 'card', perspektive: 'erzaehler', kappe: { tokens: 600, entries: 3 }, wachstum: 'genannte Abwesende (≤ 3)', situationen: w({ default: 2, talk: 3 }), rolle: 'NAMED, NOT PRESENT' },
    // User29 P18 (Fachplan §6 P18): a few unused ordinary names for a new person with the priority rule (src/v4/new_names.js);
    // a rule line of the new packing only (the old packing stays byte for byte)
    { id: 'new_names', v2: true, klasse: 'R', perspektive: 'welt', kappe: { tokens: 120 }, wachstum: 'fest (3 × 5 Namen)', situationen: w({ default: 2, talk: 3, combat: 0, system: 0 }), rolle: 'NEW NAMES (name pool, P18)' },
    { id: 'combat', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 520 }, wachstum: 'Kämpfer', rolle: 'COMBAT state' },
    { id: 'party', klasse: w({ talk: 'S', rest: 'S', default: 'K' }), kanal: 'person', perspektive: 'spieler', kappe: { tokens: 260 }, wachstum: 'Vereinbarungen, Ansprüche', situationen: w({ default: 1, talk: 2, rest: 2 }), rolle: 'PARTY AGREEMENTS' },
    { id: 'branch_register', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 40 }, wachstum: 'fest', rolle: 'local Guild register line' },
    { id: 'guild_rules', v2: true, klasse: 'R', perspektive: 'welt', kappe: { tokens: 260 }, wachstum: 'fest', situationen: w({ default: 2, guild: 3 }), rolle: 'rules of the official offers' },
    { id: 'guild_authority', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 360, entries: 12 }, wachstum: 'Aushänge heute, letzte 3 abgeschlossene', rolle: 'OFFICIAL GUILD OFFERS (listing)' },
    // AP-11 (II-B Ivo I221): only on his question about his Guild rank, the engine's condition of the next one (guild.js
    // promotionLine); mandatory there, one line
    { id: 'guild_rank', v2: true, klasse: 'P', perspektive: 'spieler', kappe: { tokens: 120 }, wachstum: 'eine Zeile, nur bei einer Rangfrage', rolle: 'GUILD RANK: the condition of his next rank' },
    { id: 'help', klasse: 'R', perspektive: 'welt', kappe: { tokens: 140 }, wachstum: 'fest', situationen: w({ default: 2, talk: 3, combat: 1 }), rolle: 'FREE HELP rules' },
    { id: 'help_gifts', v2: true, klasse: 'P', perspektive: 'spieler', kappe: { tokens: 120, entries: 4 }, wachstum: 'Übergaben (≤ 4)', rolle: 'recorded handovers' },
    { id: 'facts', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 260, entries: 6 }, wachstum: 'harte Fakten hier (≤ 6)', rolle: 'ESTABLISHED FACTS' },
    { id: 'features', klasse: 'S', perspektive: 'erzaehler', kappe: { tokens: 260 }, wachstum: 'Merkmale des Ortes', situationen: w({ default: 2, explore: 3 }), rolle: 'FEATURES HERE / HIDDEN HERE' },
    { id: 'dungeon', klasse: 'P', perspektive: 'erzaehler', kappe: { tokens: 700 }, wachstum: 'Raum, Wege, Etage', rolle: 'current Dungeon room, ways, floor (ENT-352)' },
    { id: 'dungeons_near', name: 'dungeon', klasse: 'K', perspektive: 'spieler', kappe: { tokens: 420 }, wachstum: 'Dungeons der Siedlung', situationen: w({ default: 1, guild: 2, explore: 2 }), rolle: 'KNOWN DUNGEONS NEAR' },
    { id: 'quests_aside', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 160 }, wachstum: 'aktive Verträge des Umwegs', rolle: 'ACTIVE QUEST, NOT PURSUED' },
    { id: 'quests', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 560, entries: 6 }, wachstum: 'aktive Verträge', rolle: 'ACTIVE QUEST MEMORY (status, payout, memory)' },
    // .281 Etappe 12 Teil C (D1a; Fachplan D §7.2): the data of the contract v2 this scene pursues (its client's outcome,
    // the objectives' progress, the partial tier, SEARCH AREA here for a thing not found yet) as scene core; every other
    // active contract keeps its short line in 'quests'; the rules of contracts v2 once in 'quest_rules'
    { id: 'contract_scene', klasse: 'S', perspektive: 'spieler', kappe: { tokens: 300, entries: 2 }, wachstum: 'verfolgte Verträge v2 (≤ 2)', situationen: w({ default: 2, guild: 3, explore: 3, travel: 3, combat: 0, system: 0 }), rolle: 'CONTRACT pursued in this scene (contract v2): goal progress, partial tier, search area here' },
    { id: 'quest_rules', v2: true, klasse: 'R', perspektive: 'welt', kappe: { tokens: 380 }, wachstum: 'fest', situationen: w({ default: 2, guild: 3, explore: 3, trade: 1, combat: 1 }), rolle: 'quest memory rules, QUEST PLAY' },
    { id: 'goals', klasse: 'K', perspektive: 'spieler', kappe: { tokens: 160 }, wachstum: 'Ziele (≤ Kappe intents)', situationen: w({ default: 1, rest: 3 }), rolle: "ALARIC'S GOALS" },
    { id: 'private_recall', klasse: 'K', perspektive: 'spieler', kappe: { tokens: 215 }, wachstum: 'Fäden mit Ortsbezug (≤ 3)', situationen: w({ default: 2, talk: 3, rest: 3, combat: 0, system: 0 }), rolle: 'private recall' },
    { id: 'relevant', klasse: 'K', perspektive: 'spieler', kappe: { share: 0.25, extra: 40, entries: 24 }, wachstum: 'Erinnerungen, Fakten, Fäden', situationen: w({ default: 2, talk: 3, rest: 3 }), rolle: 'RELEVANT retrieval' },
    { id: 'lore', klasse: 'K', perspektive: 'welt', kappe: { share: 0.2, extra: 30, entries: 6 }, wachstum: 'Loreeinträge je Build', situationen: w({ default: 1 }), rolle: 'LORE' },
    { id: 'rules', klasse: 'R', perspektive: 'welt', kappe: { tokens: 800 }, wachstum: 'fest', situationen: ALWAYS, rolle: 'situational rules / #system paragraphs' },
    { id: 'envelope', klasse: 'P', perspektive: 'erzaehler', kappe: { tokens: 260 }, wachstum: 'fest', rolle: 'World Envelope' },
    { id: 'corrections', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 520, entries: 4 }, wachstum: 'Korrekturen (≤ 4)', rolle: 'CORRECTIONS' },
    { id: 'chronicle', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 160 }, wachstum: 'fest', rolle: 'combat chronicle' },
    { id: 'combat_since', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 420 }, wachstum: 'je lokaler Runde, ältere gefaltet; der Block hält die Kappe selbst ein (combat_director.js SINCE_CAP)', rolle: 'combat rounds since the last reply (Kampfregie)' },
    { id: 'trade_since', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 300, entries: 6 }, wachstum: 'je lokal quittiertem Handel ein gebuchter Schritt, die letzten sechs (host.js TRADE_SINCE_CAP)', rolle: 'trades booked with a local receipt since the last reply (Handel Stufe 1.7)' },
    { id: 'resolved', klasse: 'P', perspektive: 'spieler', kappe: { tokens: 1000 }, wachstum: 'Befehle dieses Zugs', rolle: 'PLAYER ACTIONS / RESOLVED' },
    // .281 Etappe 10 (Fachplan B 2F, 2C, §2.4/§2.6; ENT-324): the optional occasion lines of the turn, right after the
    // booked PULSE fact of 'resolved' (class P there, with its cue: 2B play kind and place motif, 2E): continuity, never
    // mandatory, at most two per turn (the hint slot's one hint first, then the motif memory). Their perspective is the
    // narrator's: an optional prompt, never presence or Alaric's knowledge. Gegenreview 2 (Nr. 15): the two are shared with
    // 'settlement_character' (B, C and G together, Fachplan F §3.7): with its line one is left (the hint, else the motif)
    { id: 'occasions', klasse: 'K', perspektive: 'erzaehler', kappe: { tokens: 140, entries: 2 }, wachstum: 'Anlasszeilen dieses Zugs (Hinweisplatz ≤ 1, Motivzeile ≤ 1; höchstens 2 zusammen mit settlement_character, die Motivzeile weicht zuerst)', situationen: w({ default: 3, combat: 0, system: 0 }), rolle: 'optional occasion lines (the hint slot of B/C, the motif memory)' },
    { id: 'report', klasse: 'P', perspektive: 'welt', kappe: { tokens: 900 }, wachstum: 'fest', rolle: 'OUTPUT line (V4) / FACT REPORT (V3)' },
].map(Object.freeze));

export const REGISTER = new Map(SOURCES.map((s, i) => [s.id, { ...s, index: i, roles: s.roles || ['N'] }]));

/**
 * .281 Etappe 9 Teil B (F5b; Fachplan F §3.3.5, §3.7, §10.3 F5b; ENT-267, ENT-325, ENT-333, ENT-334): the directories of
 * the planner's (P) and the extractor's (X) CATALOG, class V. Each has a protected tier (always shown in full: what the
 * turn refers to or mechanically needs, and the known names of his message and of the last reply) and a ranked tier up
 * to its cap; the cap (`kappe.entries`) is the plan's starting value (Richtkappe) behind the switch "Verzeichniskappen"
 * (settings.catalogCaps, on unless false; off: the directories of .280). A cap only shortens what a prompt SHOWS: every
 * id stays a valid reference (schema, validator, agency guard read the whole lists), and the `rest` says how the rest
 * is reached. Perspective is filtered before the selection (only what Alaric knows can be named into a tier).
 * Kept apart from SOURCES: these are no sections of the narrator's block and take no part in its packing or order.
 */
export const DIRECTORIES = Object.freeze([
    { id: 'places', roles: ['P', 'X'], klasse: 'V', perspektive: 'spieler', kappe: { entries: 24 }, wachstum: 'bekannte Orte (Arch-Paket 3: ohne Geschwister- und Kinderlisten)',
        geschuetzt: 'aktueller Ort, Ausgänge, Dungeons der RECENT ROUTE, aktive Jagdorte, Ort vor dem Dungeon, Elternort, Dungeon des Raums, Siedlung und Halle, Ziele dieses Zuges, genannte bekannte Orte',
        gereiht: 'zuletzt besuchte zuerst; dann neue Orte der Siedlung, Realmstädte und Hallen, Dungeons, berichtete Orte',
        rest: 'über Namen auflösbar (Ortsbuch resolvePlaceRef); jede bekannte Orts-ID bleibt gültig (valid_places)' },
    { id: 'objects', roles: ['P', 'X'], klasse: 'V', perspektive: 'spieler', kappe: { entries: 16 }, wachstum: 'Inventar',
        geschuetzt: 'Ausgerüstetes, eben Erhaltenes oder Benutztes, Genanntes, Vertragsgegenstände, Dinge hier und bei Anwesenden',
        gereiht: 'übrige gehaltene Dinge, neueste zuerst', rest: 'Kurzzeile id (Name, Menge); jede ID bleibt gültig' },
    { id: 'quests', roles: ['P', 'X'], klasse: 'V', perspektive: 'spieler', kappe: { entries: 6 }, wachstum: 'aktive Verträge',
        geschuetzt: 'angebotene, Reise-, genannte Verträge, Ziel oder Geber hier, in einer Gildenhalle jeder Gildenvertrag', gereiht: 'übrige aktive in Bestandsreihenfolge',
        rest: 'Kurzzeile id (Titel · Status); jede ID bleibt gültig' },
    // the plan names no cap ("Szenengröße bleibt sichtbar"): the register's cap of the narrator's ACTIVE SCENE cards
    { id: 'present', roles: ['P', 'X'], klasse: 'V', perspektive: 'welt', kappe: { entries: 12 }, wachstum: 'Szenengröße',
        geschuetzt: 'Begleiter, Handelnde (Kampf, Angebot), Genannte', gereiht: 'übrige Anwesende in Szenenreihenfolge', rest: 'Kurzzeile id [Handle]; jede ID bleibt gültig' },
    // F-P7/ENT-325: in full in a trade or where equipment is actually traded this turn (the narrator's K3 rule), else compact
    { id: 'gear_market', roles: ['P', 'X'], klasse: 'V', perspektive: 'welt', kappe: { tokens: 460 }, wachstum: 'Inhalt je Build',
        geschuetzt: 'vollständig bei Handel hier (offenes Angebot, Gebot, eigene Kauf-/Verkaufsentscheidung) oder Ausrüstungshandel dieses Zuges (K3)',
        gereiht: '–', rest: 'P: eine Hinweiszeile; X: Hinweis mit BASES und QUALITY (Pflichtfelder einer Ausrüstungszeile)' },
].map(Object.freeze));
/**
 * .281 Gegenreview 1 (Fachplan F §3.3.1: the register holds "Erzählerabschnitte, P/X-Katalogköpfe und Zeilen künftiger
 * Fachpläne"; §3.7; ENT-334): every head line the planner's (P) and the extractor's (X) CATALOG write
 * (src/v4/interpret.js catalogText, src/v4/catalog.js extractorCatalog), by the head as written, with its roles, class,
 * perspective, cap and growth driver. A directory of DIRECTORIES above is named by `directory` and takes its entry from
 * there. kappe: entries (a cap the code holds), lines (a fixed line) or regel (the game rule that bounds the list today;
 * the catalog itself cuts nothing there, as before: no new cap). A head the catalogs write that is not registered here
 * fails tests/v4/r281_context_register.test.js. Kept apart from SOURCES: no section of the narrator's block, no packing.
 */
export const CATALOG_HEADS = Object.freeze([
    { head: 'CATALOG', roles: ['P', 'X'], klasse: 'R', perspektive: 'welt', kappe: { lines: 1 }, wachstum: 'fest' },
    { head: 'FREE HELP', roles: ['P', 'X'], klasse: 'R', perspektive: 'welt', kappe: { lines: 1 }, wachstum: 'fest' },
    { head: 'GEAR MARKET', directory: 'gear_market' },
    { head: 'HERE', roles: ['P', 'X'], klasse: 'P', perspektive: 'spieler', kappe: { lines: 1 }, wachstum: 'fest' },
    { head: 'PRESENT', directory: 'present' },
    { head: 'ALARIC', roles: ['P', 'X'], klasse: 'P', perspektive: 'spieler', kappe: { lines: 1 }, wachstum: 'fest' },
    { head: 'PLACES', directory: 'places' },
    { head: 'QUESTS', directory: 'quests' },
    { head: 'GOALS', roles: ['P', 'X'], klasse: 'V', perspektive: 'spieler', kappe: { entries: 3 }, wachstum: 'eigene Ziele (intents.js goalLines: höchstens 3)' },
    { head: 'JOURNEY READY', roles: ['P', 'X'], klasse: 'P', perspektive: 'spieler', kappe: { regel: 'Fortsetzungen: aktive eigene Ziele und eine Vertragsreise (continueOptions)' }, wachstum: 'eigene Ziele' },
    { head: 'COMPLETED TODAY', roles: ['P', 'X'], klasse: 'V', perspektive: 'spieler', kappe: { regel: 'heute abgeschlossene Verträge' }, wachstum: 'Verträge je Tag' },
    { head: 'BOARD', roles: ['P', 'X'], klasse: 'V', perspektive: 'spieler', kappe: { regel: 'Aushänge des Tages am Brett dieser Halle für seinen Rang' }, wachstum: 'Brett je Tag' },
    { head: 'KNOWN CONTRACTS', roles: ['P', 'X'], klasse: 'V', perspektive: 'spieler', kappe: { regel: 'heute gelistete Aushänge gelesener Bretter, dazu die von gestern abgenommenen' }, wachstum: 'gelesene Bretter je Tag' },
    { head: 'OFFERS', roles: ['P', 'X'], klasse: 'V', perspektive: 'spieler', kappe: { regel: 'offene Angebote Anwesender hier' }, wachstum: 'Handel der Szene' },
    { head: 'BIDS', roles: ['P', 'X'], klasse: 'V', perspektive: 'spieler', kappe: { regel: 'offene Gebote Anwesender hier' }, wachstum: 'Handel der Szene' },
    { head: 'OBJECTS', directory: 'objects' },
    { head: 'FEATURES', roles: ['P', 'X'], klasse: 'V', perspektive: { P: 'spieler', X: 'erzaehler' }, kappe: { regel: 'Hindernisse und Gefahren dieses Ortes' }, wachstum: 'Merkmale je Ort' },
    { head: 'EXITS', roles: ['P', 'X'], klasse: 'V', perspektive: { P: 'spieler', X: 'erzaehler' }, kappe: { regel: 'Wege von diesem Raum' }, wachstum: 'Wege je Raum' },
    // .285 (Fachplan Reise/Ort/Szene §3.4): die gezeigten Zeichen ohne Ort dieses Gebiets; die Anzeige ist gekappt, jedes offene bleibt per ID gültig
    { head: 'MARKS', roles: ['P', 'X'], klasse: 'V', perspektive: { P: 'spieler', X: 'erzaehler' }, kappe: { regel: 'höchstens 6 offene Zeichen (thread sign) des Gebiets ohne Ort; jedes offene bleibt per ID gültig' }, wachstum: 'offene Zeichen je Gebiet' },
    { head: 'DUNGEON', roles: ['P', 'X'], klasse: 'P', perspektive: { P: 'spieler', X: 'erzaehler' }, kappe: { regel: 'die Ebene des Living Dungeon hier; nie gekappt (GPT-DQ-07)' }, wachstum: 'Ebene, Roster, Etagen' },
    { head: 'OPEN DECISIONS', roles: ['P', 'X'], klasse: 'P', perspektive: 'spieler', kappe: { regel: 'offene Entscheidungen hier' }, wachstum: 'Entscheidungen der Szene' },
    { head: 'DUNGEON DESTINATION', roles: ['P', 'X'], klasse: 'P', perspektive: 'spieler', kappe: { lines: 1 }, wachstum: 'fest' },
    { head: 'LOCAL STANDPOINT', roles: ['P', 'X'], klasse: 'P', perspektive: 'spieler', kappe: { lines: 1 }, wachstum: 'fest' },
    { head: 'PAID HERE', roles: ['P', 'X'], klasse: 'P', perspektive: 'spieler', kappe: { regel: 'bezahlte Leistungen hier' }, wachstum: 'Leistungen der Szene' },
    { head: 'PASSIVES', roles: ['P'], klasse: 'V', perspektive: 'spieler', kappe: { regel: 'seine Passive-Slots' }, wachstum: 'Passive' },
    { head: 'POSSIBLE PASSIVE', roles: ['P'], klasse: 'V', perspektive: 'spieler', kappe: { regel: 'offene Angebote der Engine' }, wachstum: 'Entwicklung' },
    { head: 'POSSIBLE SKILL', roles: ['P'], klasse: 'V', perspektive: 'spieler', kappe: { regel: 'offene Angebote der Engine' }, wachstum: 'Entwicklung' },
    { head: 'CLASS CHOICE', roles: ['P'], klasse: 'V', perspektive: 'spieler', kappe: { regel: 'eine offene Klassenwahl' }, wachstum: 'Entwicklung' },
    { head: 'PARTY', roles: ['P', 'X'], klasse: 'P', perspektive: 'spieler', kappe: { regel: 'Mitglieder seiner Party und ihre offenen Forderungen' }, wachstum: 'Partygröße' },
    { head: 'LATER ENCOUNTER', roles: ['X'], klasse: 'V', perspektive: 'welt', kappe: { regel: 'Anwesende, die ihm vor diesem Besuch begegnet sind' }, wachstum: 'Szenengröße' },
    // .281 Etappe 11 (C-1): the form of a regard note, only in a turn with such people present
    { head: 'PEOPLE WITH HISTORY', roles: ['X'], klasse: 'V', perspektive: 'welt', kappe: { regel: 'Anwesende mit einer gemeinsamen Erinnerung mit ihm' }, wachstum: 'Szenengröße' },
    // .281 Etappe 12 Teil B (D1a; Fachplan D §6.4, §7.3): the things of his active contracts that may be found here (not
    // found yet), by their reserved id, for the extractor's typed field object.new anchor; only in their search area
    { head: 'ANCHORS HERE', roles: ['X'], klasse: 'V', perspektive: 'welt', kappe: { regel: 'ungebundene Gegenstandsanker aktiver Verträge v2 mit diesem Ort im Suchbereich' }, wachstum: 'aktive Verträge v2' },
    // Mechanik-Naturtest BAND-01: außerhalb eines Kampfes die Range Bands der Kreaturen und Bedrohungen der Szene (die der
    // Engine), damit der Extractor ein etabliertes Band bewahren kann
    { head: 'RANGE BANDS NOW', roles: ['X'], klasse: 'P', perspektive: 'welt', kappe: { regel: 'nur anwesende Kreaturen und Bedrohungen mit Band, nur außerhalb eines Kampfes, nur C-Pfad' }, wachstum: 'Szenengröße' },
    { head: 'RECENT DEAD', roles: ['X'], klasse: 'V', perspektive: 'welt', kappe: { regel: 'Tote hier aus den letzten drei Zügen' }, wachstum: 'Kämpfe hier' },
    // T9 (Mechanikrunde, Fachplan §6): lebende Tiere, die seine Szene in diesem Gebiet verlassen haben (Wiederkehr = dasselbe Tier)
    { head: 'KNOWN CREATURES OF THIS AREA', roles: ['X'], klasse: 'V', perspektive: 'welt', kappe: { n: 6, regel: 'lebend, im selben Umland/Gebiet verlassen, letzte 30 Züge' }, wachstum: 'Begegnungen im Gebiet' },
    { head: 'THREADS', roles: ['X'], klasse: 'V', perspektive: 'welt', kappe: { entries: 6 }, wachstum: 'offene Fäden' },
    { head: 'KNOWN PERSON CONTINUITY', roles: ['X'], klasse: 'V', perspektive: 'spieler', kappe: { entries: 3 }, wachstum: 'bekannte Personen (npcContinuity)' },
    { head: 'RECENT COIN HANDOVERS', roles: ['X'], klasse: 'V', perspektive: 'welt', kappe: { entries: 6 }, wachstum: 'Gutschriften (state.credits: die letzten 6)' },
].map(Object.freeze));
/** A catalog head's register entry (a directory's from DIRECTORIES), or null when the head is not registered. */
export const catalogHead = (head) => {
    const h = CATALOG_HEADS.find((x) => x.head === head);
    return !h ? null : h.directory ? { ...DIRECTORIES.find((d) => d.id === h.directory), head } : h;
};
/** The starting caps of the directories (entries), by directory id. */
export const DIRECTORY_CAPS = Object.freeze(Object.fromEntries(DIRECTORIES.filter((d) => d.kappe.entries).map((d) => [d.id, d.kappe.entries])));
/** The person sources (Fachplan F §3.2 K6) the shared person selection of Teil B (§3.3.4) fills, one level each. */
export const PERSON_SOURCES = Object.freeze(SOURCES.filter((s) => s.kanal === 'person').map((s) => s.id));
/**
 * .281 Teil B (§3.3.4): the levels of representation of the person selection and the sources that render them (the HERE
 * NOW line of a present person goes with their card; party agreements are no person's level). 'name': NOT HERE in where.
 */
export const PERSON_LEVELS = Object.freeze({ compact: ['npc_compact'], card: ['present', 'named'], short: ['companions', 'npc_continuity'], name: ['where'] });
/** The old packing's output order: the register's section names in register order (no second list). */
export const LEGACY_ORDER = Object.freeze([...new Set(SOURCES.filter((s) => !s.v2).map((s) => s.name || s.id))]);

export const klasseOf = (src, profile) => (typeof src.klasse === 'string' ? src.klasse : src.klasse[profile] ?? src.klasse.default);
export const weightOf = (src, profile) => src.situationen ? src.situationen[profile] ?? src.situationen.default ?? 1 : 1;
// a share of the flexible budget plus the source's own head (relevant: retrieveRelevant packs its items into 25 %)
export const capOf = (src, budget) => (src.kappe.tokens ?? Math.floor(budget * (src.kappe.share ?? 0)) + (src.kappe.extra || 0));

/** The text of a list source with its first k entries. */
export const listText = (sec, k) => (k <= 0 ? '' : sec.head ? `${sec.head}${sec.headSep ?? sec.sep}${sec.entries.slice(0, k).join(sec.sep)}` : sec.entries.slice(0, k).join(sec.sep));

/**
 * Kontextplan v2: pack the registered sections of one turn. Pure.
 * @param {Array<{name, source, text, tokens, priority, entries?, head?, sep?, entryIds?}>} sections
 * @param {{profile: string, budget: number, rulesBudget: number, estimate: (t: string) => number}} o
 * @returns {{kept: Map<object, {text: string, tokens: number, count?: number}>, dropped: Array<{section, reason: string, partial?: true, entries?: Array}>, classOf: Map<object, string>, diag: object}}
 *   reason: 'profile' (weight 0 in this situation), 'rules_allowance', 'flexible_budget', 'continuity_cap' (the most
 *   continuity the profile allows, a fight's 15 %), 'source_cap' (a list source at its own register cap)
 */
export function packPlan(sections, { profile, budget, rulesBudget, estimate }) {
    const prof = PROFILES[profile] || PROFILES.scene;
    const kept = new Map();
    const dropped = [];
    const classOf = new Map();
    const unregistered = [];
    for (const s of sections) {
        const src = REGISTER.get(s.source);
        if (!src) { unregistered.push(s.source); classOf.set(s, 'P'); continue; } // never silently lost: kept and diagnosed
        classOf.set(s, klasseOf(src, profile));
    }
    const wt = (s) => (REGISTER.has(s.source) ? weightOf(REGISTER.get(s.source), profile) : 3);
    const idx = (s) => REGISTER.get(s.source)?.index ?? 0;
    const rank = (a, b) => wt(b) - wt(a) || (a.priority ?? 0) - (b.priority ?? 0) || idx(a) - idx(b);
    const of = (k) => sections.filter((s) => classOf.get(s) === k);
    const keep = (s, text = s.text, tokens = s.tokens, count = s.entries?.length) => kept.set(s, { text, tokens, ...(count !== undefined ? { count } : {}) });
    const drop = (s, reason, extra = {}) => dropped.push({ section: s, reason, ...extra });

    // P: always (ENT-331: the guide is a diagnosis)
    let mandatory = 0;
    for (const s of of('P')) { keep(s); mandatory += s.tokens; }

    // R: once per turn in the rules allowance; a rule the situation requires is delivered beyond it, diagnosed
    let rules = 0;
    const R = of('R').sort(rank);
    for (const s of R.filter((x) => wt(x) >= 3)) { keep(s); rules += s.tokens; }
    for (const s of R.filter((x) => wt(x) < 3)) {
        if (wt(s) <= 0) drop(s, 'profile');
        else if (rules + s.tokens <= rulesBudget) { keep(s); rules += s.tokens; } else drop(s, 'rules_allowance');
    }

    // S and K share the flexible budget
    const S = of('S'), K = of('K');
    const core = S.filter((s) => wt(s) >= 3);
    let flex = 0, sUsed = 0, kUsed = 0;
    for (const s of core) { keep(s); flex += s.tokens; sUsed += s.tokens; }
    const grown = new Map(); // entries (atomic source: 1) kept so far
    const cost = (s, k) => (k <= 0 ? 0 : estimate(listText(s, k)));
    const isList = (s) => Array.isArray(s.entries) && s.entries.length > 0;
    for (const s of [...S, ...K]) if (wt(s) <= 0) drop(s, 'profile');
    const open = (list) => list.filter((s) => wt(s) > 0 && !core.includes(s)).sort(rank);
    const kMax = Math.floor(budget * prof.maxK);
    /** Grow each source of `list` (rank order) within `limit` (flexible tokens of this class) and the budget. */
    const fill = (list, cls, limit) => {
        for (const s of list) {
            const used = () => (cls === 'S' ? sUsed : kUsed);
            const room = Math.min(limit - used(), budget - flex, cls === 'K' ? kMax - kUsed : Infinity, capRoom(s));
            if (isList(s)) {
                const had = grown.get(s) || 0;
                const before = cost(s, had);
                let k = had;
                while (k < s.entries.length && cost(s, k + 1) - before <= room) k += 1;
                if (k > had) {
                    const t = cost(s, k);
                    grown.set(s, k);
                    flex += t - before;
                    if (cls === 'S') sUsed += t - before; else kUsed += t - before;
                }
            } else if (!grown.get(s) && s.tokens <= room) {
                grown.set(s, 1);
                flex += s.tokens;
                if (cls === 'S') sUsed += s.tokens; else kUsed += s.tokens;
            }
        }
    };
    // a list source grows only up to its cap (the cap is enforced here; an atomic source over its cap is diagnosed)
    const capRoom = (s) => (isList(s) && REGISTER.has(s.source) ? capOf(REGISTER.get(s.source), budget) - cost(s, grown.get(s) || 0) : Infinity);
    const openS = open(S), openK = open(K);
    fill(openS, 'S', Math.floor(budget * prof.minS)); // the scene core's guaranteed share
    fill(openK, 'K', Math.floor(budget * prof.minK)); // continuity quota against starvation
    fill(openS, 'S', budget); // the scene before continuity
    fill(openK, 'K', budget); // continuity takes the rest by relevance
    // .281 Teil C (the A/B of Fachplan F §3.6 named a fight's trimmed memories "flexible_budget"): the reason is the bound
    // the next entry (or the whole atomic source) did not fit: its own cap, the profile's continuity maximum, else the
    // flexible budget
    const whyOf = (s) => {
        const k = grown.get(s) || 0;
        const next = isList(s) ? cost(s, k + 1) - cost(s, k) : s.tokens;
        if (capRoom(s) < next) return 'source_cap';
        if (classOf.get(s) === 'K' && kMax - kUsed < next) return 'continuity_cap';
        return 'flexible_budget';
    };
    for (const s of [...openS, ...openK]) {
        const k = grown.get(s) || 0;
        const why = whyOf(s);
        if (!k) { drop(s, why); continue; }
        if (isList(s)) {
            const text = k === s.entries.length ? s.text : listText(s, k);
            keep(s, text, estimate(text), k);
            if (k < s.entries.length) drop(s, why, { partial: true, entries: (s.entryIds || s.entries.map((_, i) => i)).slice(k) });
        } else keep(s);
    }
    const over = [];
    for (const [s, v] of kept) {
        const src = REGISTER.get(s.source);
        if (src && v.tokens > capOf(src, budget)) over.push({ name: s.source, tokens: v.tokens, cap: capOf(src, budget) });
    }
    const classTokens = (k) => [...kept].filter(([s]) => classOf.get(s) === k).reduce((n, [, v]) => n + v.tokens, 0);
    return {
        kept, dropped, classOf,
        diag: {
            profile, unregistered,
            mandatory: { tokens: mandatory, guide: MANDATORY_GUIDE, over: mandatory > MANDATORY_GUIDE },
            rules: { tokens: rules, allowance: rulesBudget, over: rules > rulesBudget },
            scene: { tokens: classTokens('S'), minShare: Math.floor(budget * prof.minS) },
            continuity: { tokens: classTokens('K'), quota: Math.floor(budget * prof.minK), max: kMax },
            flexible: flex, overCap: over,
        },
    };
}
