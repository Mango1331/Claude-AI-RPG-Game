// Gen 3.5: Decision Ownership (docs/ARCHITECTURE_GEN35.md §2.2). Every kind of canonical state has exactly one owner
// domain, and every writer is declared: the engine's domains decide coin, possessions, vitals, progress, a Guild
// contract's status and payout, the Guild's standing and board and the fight; the story decides the world inside
// them (people, places, facts, knowledge, memories), and reaches an engine-owned kind only through a declared gate
// (a gift to Alaric, a robbery, a hostile commitment, a turn-in the player's command made conditional).
//
// The same table serves three purposes: the authority comment that used to live in firewall.js is data here; a test
// replays every recorded live run and checks each delta's events against what its type may write; and free text (a
// quest note, a memory) never keeps the engine's state as a second truth: one clause rule for every such store.
export const OWNERSHIP_VERSION = 'ownership-2';

/** Kinds of canonical state and their one owner domain; engine: decided only by the engine (or through a gate). */
export const STATE_KINDS = {
    'pc.coin': { owner: 'economy', engine: true, about: "Alaric's purse" },
    'pc.inventory': { owner: 'inventory', engine: true, about: 'what Alaric holds and wears' },
    'pc.vitals': { owner: 'combat', engine: true, about: "Alaric's HP, MP, STA and life" },
    'pc.progress': { owner: 'progression', engine: true, about: "Alaric's XP, level, stats, Skills, his creation" },
    // Patch 9B-1: the campaign's dynamic Skill definitions (skill.defined), the engine's alone
    search: { owner: 'world', engine: true, about: 'authorized search checks and their resolved outcomes' },
    skills: { owner: 'progression', engine: true, about: 'dynamic Skill and Passive definitions of this campaign (src/skills.js, src/passives.js)' },
    party: { owner:'party', engine:true, about:'voluntary party agreements and membership' },
    'pc.location': { owner: 'movement', engine: false, about: 'where Alaric is (his go, or an arrival the story shows)' },
    'quest.delivery': { owner: 'guild', engine: true, about: 'authorised physical deliveries' },
    'quest.status': { owner: 'guild', engine: true, about: "a Guild contract's formal status (accepted, completed, failed)" },
    'guild.standing': { owner: 'guild', engine: true, about: 'membership, Guild rank, promotion' },
    'guild.board': { owner: 'guild', engine: true, about: 'official listings (the Board generator)' },
    combat: { owner: 'combat', engine: true, about: 'encounters, commitments and what combatants do' },
    trade: { owner: 'economy', engine: false, about: 'offers, open decisions, bookings' },
    quests: { owner: 'quests', engine: false, about: 'private work, quest notes, progress, readiness, journeys' },
    scene: { owner: 'world', engine: false, about: 'who is here, where they stand, who noticed him' },
    entities: { owner: 'world', engine: false, about: 'people and creatures, their names and looks' },
    places: { owner: 'world', engine: false, about: 'the place tree, and the ways between the rooms of a dungeon (Patch 7)' },
    // Patch 6: established by the story with how hard they are; got past, made harmless or sprung only by the engine
    features: { owner: 'world', engine: false, about: 'obstacles and hazards of a place (src/v4/features.js)' },
    objects: { owner: 'world', engine: false, about: 'things in the world (not in Alaric\'s hands)' },
    facts: { owner: 'facts', engine: false, about: 'world facts (scoped: docs/ARCHITECTURE_GEN35.md §2.4)' },
    knowledge: { owner: 'knowledge', engine: false, about: 'what someone knows or believes' },
    relations: { owner: 'relations', engine: false, about: 'how someone regards Alaric' },
    memory: { owner: 'memory', engine: false, about: 'moments people remember' },
    threads: { owner: 'threads', engine: false, about: 'story threads' },
    intents: { owner: 'player', engine: true, about: "Alaric's goals: only his own commands set them, an arrival reaches them" },
    time: { owner: 'clock', engine: false, about: 'story time' },
    // Patch 8: a Living Dungeon's levels, encounters, cycle and companies: the engine's alone (src/v4/living.js)
    dungeons: { owner: 'dungeon', engine: true, about: "a Living Dungeon's structure, its encounters' slots, cycle, companies and gate" },
    // .281 Etappe 12 (G-M0; Fachplan G §2.5, D §3.6): the one anchor stock of D and G, the engine's alone (src/v4/anchors.js):
    // no extractor delta writes it; a binding reaches it only through the engine's check (bindAnchorEvents)
    anchors: { owner: 'world.anchor', engine: true, about: 'anchors of the world and of Guild contracts: their records, bindings and finds' },
    audit: { owner: 'audit', engine: false, about: 'records of the turn (no game state)' },
};

const PC = (x) => x === 'pc';
const pcHolder = (h) => !!h && h.entity === 'pc';
/**
 * The kind of state an event changes. Data-dependent where one event type serves several kinds (an object in Alaric's
 * hands is his inventory; a status of a Guild contract is the Guild's).
 * @param {{t: string, d: object}} e
 * @param {object|null} [s] the state the event applies to (before it): whose object moves, which quest changes
 */
export function eventKind(e, s = null) {
    const d = e.d || {};
    const heldByPc = (id) => pcHolder(s?.objects?.[id]?.holder);
    switch (e.t) {
        case 'party.agreement': case 'party.member': case 'party.claim': return 'party';
        case 'coin.changed': return PC(d.id) ? 'pc.coin' : 'entities';
        case 'item.changed': case 'item.equipped': return PC(d.id ?? 'pc') ? 'pc.inventory' : 'entities';
        case 'resource.changed': return PC(d.id) ? 'pc.vitals' : 'entities';
        case 'entity.status': return PC(d.id) ? 'pc.vitals' : 'entities';
        case 'skill.defined': case 'passive.defined': return 'skills';
        case 'passive.gained': case 'passive.lost': return PC(d.id) ? 'pc.progress' : 'entities';
        case 'career.recorded': return 'pc.progress';
        case 'class.evolved':
        case 'skill.progress': case 'skill.evolved': return PC(d.id) ? 'pc.progress' : 'entities';
        // Patch 9C-1: his learning goals, sessions and their progress (src/v4/growth.js)
        // Patch 9C-2c: the evidence of a development toward a Passive, its offer and his decision on it
        case 'growth.opened': case 'growth.session': case 'growth.progress': case 'growth.closed': case 'growth.bound':
        case 'growth.evidence': case 'growth.offered': case 'growth.decided': case 'growth.noted':
            return 'pc.progress';
        case 'xp.changed': case 'level.up': case 'stat.assigned': case 'skill.learned':
        case 'creation.class_selected': case 'creation.completed':
            return 'pc.progress';
        case 'scene.moved': return 'pc.location';
        case 'scene.focus': case 'scene.entered': case 'scene.left': case 'scene.position': case 'scene.awareness': case 'scene.tactical': case 'scene.concealed': case 'journey.party':
            return 'scene';
        case 'entity.created': case 'entity.updated': case 'entity.sheet_set': return 'entities';
        case 'combat.negotiation': case 'encounter.started': case 'encounter.updated': case 'encounter.ended':
        case 'combat.pending': case 'combat.pending_cleared': case 'combat.intent':
            return 'combat';
        case 'fact.asserted': case 'fact.ended': return 'facts';
        case 'knowledge.gained': case 'claim.created': return 'knowledge';
        case 'relation.set': case 'relation.changed': return 'relations';
        case 'memory.recorded': return 'memory';
        case 'check.recorded': return d.search ? 'search' : 'audit';
        case 'search.quarry': return 'search';
        case 'thread.set': return 'threads';
        case 'time.advanced': return 'time';
        case 'place.created': case 'place.updated': case 'link.set': return 'places';
        case 'intent.set': return 'intents';
        case 'feature.set': return 'features';
        case 'object.created': return pcHolder(d.object?.holder) ? 'pc.inventory' : 'objects';
        case 'object.moved': return pcHolder(d.to) || heldByPc(d.id) ? 'pc.inventory' : 'objects';
        case 'object.consumed': case 'object.added': return heldByPc(d.id) || !s ? 'pc.inventory' : 'objects';
        case 'object.marked': return 'objects';
        case 'offer.created': case 'offer.closed': case 'transaction.completed': case 'service.granted': case 'service.fulfilled':
        case 'decision.opened': case 'decision.closed':
            return 'trade';
        case 'quest.delivered': return 'quest.delivery';
        // .281 Etappe 12 Teil B (D1a; Fachplan D §3.6): an objective of a contract v2 latched by the engine, the Guild's
        case 'quest.objective': return 'quest.status';
        // Teil C (§3.6): the engine's finding that a contract v2's goal is impossible, the Guild's as its status
        case 'quest.impossible': return 'quest.status';
        case 'quest.status': return s?.quests?.[d.id]?.kind === 'guild_contract' ? 'quest.status' : 'quests';
        case 'quest.party_work': case 'quest.created': return d.quest?.kind === 'guild_contract' ? 'guild.board' : 'quests';
        case 'quest.set': case 'quest.detailed': case 'quest.progressed': case 'quest.ready': case 'quest.journey': case 'proof.checked':
            return 'quests';
        case 'board.refreshed': case 'board.failed': case 'board.shown': return 'guild.board';
        case 'guild.registered': case 'guild.promoted': return 'guild.standing';
        // Patch 8: a Living Dungeon's structure, cycle and companies (src/v4/living.js)
        case 'dungeon.established': case 'dungeon.ahead': case 'dungeon.slot': case 'dungeon.part': case 'dungeon.cleared': case 'dungeon.reset':
        case 'dungeon.party': case 'dungeon.booked': case 'dungeon.pass': case 'dungeon.resource':
            return 'dungeons';
        case 'anchor.established': case 'anchor.bound': case 'anchor.found': return 'anchors';
        default:
            return AUDIT_EVENTS.has(e.t) ? 'audit' : null;
    }
}

/** Events that record a turn and change no game state. */
export const AUDIT_EVENTS = new Set([
    'campaign.started', 'turn.begun', 'outcome.recorded', 'delta.rejected', 'report.missing', 'report.requested', 'check.recorded', 'note',
    'cmd.interpreted', 'cmd.resolved', 'cmd.completed', 'cmd.expired', 'extract.applied', 'extract.failed', 'overreach.noted',
    'pulse.rolled', 'pulse.pause', 'pulse.outcome',
]);

/**
 * Why an event of a world step breaks the Decision Ownership, or null. step: {kind: 'delta', type} for an extractor
 * delta (its declared writes and gates), anything else for the engine's own steps (answers to its questions, the
 * conditionals of the player's commands, perception, a committed fight), which write by the player's commands.
 */
export function ownershipViolation(step, e, s) {
    const kind = eventKind(e, s);
    if (kind === null) return `${e.t}: an event of no declared kind`;
    return kindViolation(step, kind, e, 'wrote');
}

/**
 * May this step change this kind? Its own writes, the audit, or a gate whose check this very step passed: a gate is a
 * capability the world applier grants where the check succeeds (`step.granted`, e.g. 'envelope.take' once mayTake
 * said yes), not a declaration that suffices by itself.
 */
function kindViolation(step, kind, e, verb) {
    if (!step || step.kind !== 'delta') return null;
    const w = DELTA_WRITES[step.type];
    if (!w) return `${step.type}: a delta type without declared writes`;
    if (ALWAYS.has(kind) || (w.writes || []).includes(kind)) return null;
    const gate = w.gates?.[kind];
    if (!gate) return `${step.type} ${verb} ${kind} (${e.t}), which it does not own and has no gate for`;
    const needs = [].concat(gate);
    if (needs.some((g) => step.granted?.has(g))) return null;
    return `${step.type} ${verb} ${kind} (${e.t}) without passing its gate ${needs.join(' or ')}`;
}

/**
 * Every region of the state an event actually changed, by kind: a fingerprint of each region before and after the
 * reducer (assertion mode only). One event often changes several regions (an arrival moves Alaric, the people with
 * him and the scene); the check covers all of them, not only the event's primary kind.
 */
export function stateRegions(s) {
    const j = (x) => JSON.stringify(x ?? null);
    const pc = s.entities?.pc || {};
    const sh = pc.sheet || {};
    const { sheet, status, location, at, ...pcRest } = pc;
    const objects = Object.values(s.objects || {});
    const pcHeld = (o) => pcHolder(o.holder);
    // what he holds is the inventory (which thing, how many); marks and quest ties on it are the world's notes
    const held = objects.filter(pcHeld).map((o) => [o.id, o.name, o.kind, o.qty, o.unit, o.holder]);
    const worldObjects = objects.filter((o) => !pcHeld(o) || o.marks?.length || o.for_quests?.length)
        .map((o) => (pcHeld(o) ? [o.id, o.marks, o.for_quests] : o));
    const quests = Object.values(s.quests || {});
    const contracts = quests.filter((q) => q.kind === 'guild_contract');
    return {
        party: j(s.party && {...s.party,members:Object.values(s.party.members).map(({lastSeen,...member})=>member)}),
        'pc.coin': j(sh.coin_cp),
        'pc.inventory': j([sh.inventory, sh.equipment, held]),
        'pc.vitals': j([sh.hp, sh.mp, sh.sta, status]),
        'pc.progress': j([sh.level, sh.class, sh.stats, sh.skills, sh.skill_history ?? null, sh.evolution ?? null, sh.class_history ?? null, s.career ?? null, sh.passives, sh.passive_history ?? null, sh.xp, sh.free_points, s.creation, s.pp_keys, s.growth ?? null]),
        skills: j([s.skill_defs, s.passive_defs]),
        search: j(s.searches),
        'pc.location': j([s.scene?.location, s.scene?.place, s.scene?.at, location, at]),
        entities: j([Object.entries(s.entities || {}).filter(([id]) => id !== 'pc'), pcRest]),
        scene: j([s.scene?.present, s.scene?.positions, s.scene?.awareness, s.scene?.concealed, s.scene?.relevant, s.scene?.threats, s.scene?.since, s.social ?? null,Object.values(s.party?.members || {}).filter(m=>m.lastSeen).map(m=>[m.who,m.lastSeen])]),
        combat: j([s.encounter, s.pending_combat, s.pending_intents, s.mode]),
        'quest.delivery': j(contracts.map(q => [q.id, q.deliveries || []])),
        'quest.status': j(contracts.map((q) => [q.id, q.status, q.history])),
        'guild.board': j([s.guild?.boards, contracts.map((q) => q.id)]),
        'guild.standing': j(s.guild?.membership),
        quests: j(quests.map((q) => (q.kind === 'guild_contract' ? (({ status: st, history, deliveries, ...rest }) => rest)(q) : q))),
        trade: j([s.offers, s.decisions, s.services]),
        facts: j(s.facts),
        knowledge: j([s.knowledge, s.claims]),
        relations: j(s.relations),
        memory: j(s.memories),
        threads: j(s.threads),
        time: j(s.clock),
        places: j([s.places, s.links]),
        intents: j(s.intents),
        objects: j(worldObjects),
        dungeons: j(s.dungeons),
        anchors: j(s.anchors),
    };
}

/** Why the regions an event of this step changed break the Decision Ownership, or null. */
export function effectViolation(step, e, before, after) {
    for (const kind of Object.keys(after)) {
        if (before[kind] === after[kind]) continue;
        const why = kindViolation(step, kind, e, 'changed');
        if (why) return why;
    }
    return null;
}

/**
 * What each extractor delta may write. `writes`: the kinds of its own handler; `gates`: an engine-owned kind it may
 * reach only through the named check (docs/ARCHITECTURE_GEN35.md §2.2). A test replays every recorded run against it.
 */
export const DELTA_WRITES = {
    party: { writes:['entities','objects','trade'], gates:{party:'owner.party_decision',
        'pc.inventory':'owner.party_decision','pc.coin':'owner.party_decision'} },
    time: { writes: ['time'] },
    // an arrival moves him and the people with him, may create the place, starts a journey, carries or closes open
    // decisions, and fires the turn-in his own command made conditional on arriving at a Guild hall (with the engine's
    // own record of it: the fact "completed_contract" and what its witnesses remember; the trophies it consumes take
    // their quest ties with them); Prototype C (4.3.0-c.5): also the contract he takes and the board he reads at that
    // hall, which take a listing off its board and show the board
    // Patch 2: and reaches a goal of his there (player.goal: the place his own goal leads to)
    // Patch 8: and counts a new part of a Living Dungeon toward its level (dungeons)
    // .286 (OPT D2): and books the search of the place his way went to, held for his arrival there (its contract thing's binding:
    // anchors, through the conditional gate)
    arrive: { writes: ['features', 'pc.location', 'scene', 'entities', 'places', 'quests', 'trade', 'knowledge', 'facts', 'memory', 'objects'], gates: { search:'conditional', party:'conditional', 'pc.vitals': 'conditional', dungeons: 'dungeon.part', intents: 'player.goal', 'quest.status': 'conditional', 'pc.coin': 'conditional', 'pc.progress': 'conditional', 'pc.inventory': 'conditional', 'guild.standing': 'conditional', 'guild.board': 'conditional', anchors: 'conditional' } },
    'person.new': { writes: ['entities', 'scene', 'facts', 'places', 'knowledge'], gates: { skills: 'npc.signature' } },
    'person.named': { writes: ['entities'] },
    // Patch 8: a creature of the encounter the engine placed ahead is that slot's individual (dungeons)
    'creature.new': { writes: ['entities', 'scene', 'facts'], gates: { combat: 'envelope.fight', dungeons: 'dungeon.slot' } },
    enter: { writes: ['scene', 'entities', 'knowledge'] },
    leave: { writes: ['scene', 'entities', 'knowledge'] },
    position: { writes: ['scene', 'entities'] },
    aware: { writes: ['scene', 'entities'] },
    intent: { writes: [], gates: { combat: 'narrated_intent' } },
    hostile: { writes: ['entities', 'scene'], gates: { combat: 'envelope.fight' } },
    fact: { writes: ['facts', 'entities', 'knowledge'] },
    // a present witness who sees it happen: the narration establishes the fact (delta.js); hearsay only makes a claim
    learn: { writes: ['knowledge', 'facts', 'scene'] },
    attitude: { writes: ['relations'] },
    memory: { writes: ['memory'] },
    thread: { writes: ['threads'] },
    // Patch 2: a place known by report (src/v4/known.js): the place tree only, never a fact
    'place.reported': { writes: ['places'] },
    'guild.branch': { writes: ['places'] },
    // Patch 6: an obstacle or hazard of the place (src/v4/features.js): established, named again, or destroyed by the world
    feature: { writes: ['features'] },
    // Patch 7: a way between two rooms of a dungeon (src/v4/dungeon.js), and the room it leads to
    passage: { writes: ['places'] },
    // review of Patch 7: a true Dungeon's classification (theme, Rank, levels, control), as the world establishes it
    dungeon: { writes: ['places'] },
    area: { writes: ['places'] },
    recover: { writes: ['entities','trade'], gates: { 'pc.vitals': 'player.rest' } },
    // .281 Etappe 12 Teil B (D1a; Fachplan D §6.3, §7.3): a thing the reply brings into the story as an anchor's (its
    // field anchor) is bound only through the engine's binding check (anchors.js bindAnchorEvents: 'anchor.bind')
    'object.new': { writes: ['objects'], gates: { 'pc.inventory': 'player.take', anchors: 'anchor.bind' } },
    // a thing handed to him (a gift), or taken from where it lies by his own take
    'object.move': { writes: ['objects','quests'], gates: { 'pc.inventory': ['envelope.give', 'player.take', 'player.give'], 'quest.delivery': 'player.give',party:'player.give' } },
    'object.mark': { writes: ['objects'] },
    // Offers may describe NPC employment (an offered private quest), or a purchase within his agreed limit.
    // .281 Etappe 5 (ENT-355): bought from a companion, the companion's purse and sheet change with it (as a bid's buyer)
    offer: { writes: ['trade', 'quests', 'entities'], gates: { 'pc.coin': 'player.buy', 'pc.inventory': 'player.buy' } },
    // 4.3.0-c.6.6.5: a buyer's price for his things; nothing changes hands until his own acceptance
    bid: { writes: ['trade', 'objects', 'entities'], gates: { party:'player.sell', 'pc.coin': 'player.sell', 'pc.inventory': 'player.sell' } },
    'coin.gift': { writes: ['trade', 'quests'], gates: { 'pc.coin': 'envelope.give' } },
    coerce: { writes: [], gates: { 'pc.coin': 'envelope.take', 'pc.inventory': 'envelope.take' } },
    'quest.offer': { writes: ['quests'] },
    'quest.detail': { writes: ['quests'] },
    'quest.progress': { writes: ['quests'] },
    'quest.ready': { writes: ['quests'],gates:{party:'quest.earned'} },
    'quest.close': { writes: ['quests'], gates: { 'quest.status': 'world.failed' } },
    'listing.gone': { writes: [], gates: { 'guild.board': 'world.taken', 'quest.status': 'world.taken' } },
    overreach: { writes: [] },
};

/** Kinds every step may write without a gate: the audit records of the turn. */
export const ALWAYS = new Set(['audit']);

/** Is a kind engine-owned? */
export const engineOwned = (kind) => !!STATE_KINDS[kind]?.engine;

// ------------------------------------------------------------------------------------------------ free text
// What a free-text store (a quest note, a memory) may not keep: the engine's own state of a contract or of Alaric's
// standing (live run 30.09.2026 22:41: "Contract registered and active; payout 60 cp from the Alderwatch drawer" was
// stored while the contract was still on the board): its formal status (registered, logged, accepted, active,
// completed, turned in, failed), its payout, Quest XP, Guild rank and promotion. Routes, contacts, observations, local
// hints, times and plausible verification stay; so does a client's own bonus. One rule for every store; a memory keeps
// a payment for goods or a service as a moment (it is not a payout).
const ENGINE_STATUS = /\b(?:registered|logged|turned\s+in|handed\s+in|(?:contract|quest|job|slip)\b[^.;]{0,40}\b(?:active|accepted|listed|complete|completed|closed|failed|finished))\b|^\W*(?:active|accepted|completed|closed|failed)\b/i;
const ENGINE_MONEY = /\b(?:payouts?|rewards?|pays?\s+out|paid\s+out|xp|experience\s+points|guild\s+rank|promot\w*)\b/i;
const MONEY_AMOUNT = /\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|a\s+hundred)\s*(?:cp|coppers?|silvers?|golds?)\b/i;
const MONEY_TOPIC = /\b(?:pay\w*|reward\w*|fees?|contract|bount(?:y|ies)|drawer|posted)\b/i;
// in a memory "paid the ferryman 2 copper" is a moment; only the Guild's money is the engine's
const GUILD_MONEY_TOPIC = /\b(?:reward\w*|fees?|contract|bount(?:y|ies)|drawer|posted|payouts?)\b/i;
const CLIENT_OWN = /\b(?:bonus|own\s+purse|from\s+(?:his|her|their)\s+own)\b/i;

/**
 * The engine-owned kind a clause of free text states, or null.
 * @param {string} clause one sentence or clause
 * @param {{store?: 'note'|'memory'}} [opts] note: a quest note (any money with a payment word is the contract's);
 *   memory: a moment (a payment for goods stays)
 */
// A memory is everyday prose: "registered surprise", "the only reward was a smile", "promoted to head cook", "logged
// every boat", "the dice paid out" are moments (review of 4.2.0). There a status word or a soft money word is the
// engine's only beside the Guild's own words; Quest XP and a payout always are.
const GUILD_CONTEXT = /\b(?:guild|contracts?|quests?|jobs?|slips?|members?(?:hip)?|clerks?|desk|registry|bount(?:y|ies)|drawer|listings?|board)\b/i;
const HARD_MONEY = /\b(?:payouts?|xp|experience\s+points)\b/i;
const moneyKind = (x) => (/\b(?:xp|experience\s+points)\b/i.test(x) ? 'pc.progress' : /\b(?:guild\s+rank|promot\w*)\b/i.test(x) ? 'guild.standing' : 'pc.coin');
function ownedInMemory(x) {
    if (ENGINE_STATUS.test(x) && GUILD_CONTEXT.test(x)) return /\b(?:registered)\b/i.test(x) && !/\b(?:contract|quest|job|slip)\b/i.test(x) ? 'guild.standing' : 'quest.status';
    if (CLIENT_OWN.test(x)) return null;
    if (HARD_MONEY.test(x) || (ENGINE_MONEY.test(x) && GUILD_CONTEXT.test(x))) return moneyKind(x);
    if (MONEY_AMOUNT.test(x) && GUILD_MONEY_TOPIC.test(x)) return 'pc.coin';
    return null;
}

export function ownedClause(clause, { store = 'note' } = {}) {
    const x = String(clause || '');
    if (store === 'memory') return ownedInMemory(x);
    if (ENGINE_STATUS.test(x)) return /\b(?:registered)\b/i.test(x) && !/\b(?:contract|quest|job|slip)\b/i.test(x) ? 'guild.standing' : 'quest.status';
    if (CLIENT_OWN.test(x)) return null;
    if (ENGINE_MONEY.test(x)) return /\b(?:xp|experience\s+points)\b/i.test(x) ? 'pc.progress' : /\b(?:guild\s+rank|promot\w*)\b/i.test(x) ? 'guild.standing' : 'pc.coin';
    if (MONEY_AMOUNT.test(x) && MONEY_TOPIC.test(x)) return 'pc.coin';
    return null;
}

/** A clause of a quest note that states the engine's state of the contract (its status, payout, XP, rank). */
export const engineClause = (x) => ownedClause(x, { store: 'note' }) !== null;

/** The clauses of a free text, in order ("A. B; C" → ["A.", "B;", "C"]). */
export const clausesOf = (text) => String(text || '').split(/(?<=[.;])\s+/).filter((c) => c.trim());

/** The contract state a text claims ("registered and active", "turned in", "failed"), or null. */
export function claimedStatus(x) {
    if (/\b(?:complete|completed|turned\s+in|handed\s+in|closed|finished|paid\s+out)\b/i.test(x)) return 'completed';
    if (/\bfailed\b/i.test(x)) return 'failed';
    // Patch 8.1 (§12): someone else took the notice
    if (/\b(?:taken|claimed|snapped\s+up|gone)\b/i.test(x)) return 'taken_by_other';
    if (/\b(?:registered|logged|accepted|active|stamped)\b/i.test(x)) return 'active';
    return null;
}

/** A claimed state that is not the contract's (it keeps the engine's): "active" holds for an active or completed one. */
export const wrongClaim = (claim, q) => !!claim && !!q && !(claim === 'active' ? ['active', 'completed'] : [claim]).includes(q.status);

const NUMBER_WORDS = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twenty: 20 };
const COIN_CP = { copper: 1, coppers: 1, cp: 1, silver: 10, silvers: 10, gold: 100, golds: 100 };

/** Amounts in copper a text names ("2 silver (20 cp)" → [20, 20]; "a silver" → [10]). */
export function amountsCp(t) {
    const out = [];
    for (const m of String(t).toLowerCase().matchAll(/\b(\d+|an?|one|two|three|four|five|six|seven|eight|nine|ten|twenty)\s*(coppers?|cp|silvers?|golds?)\b/g)) {
        const n = /^\d+$/.test(m[1]) ? Number(m[1]) : NUMBER_WORDS[m[1]];
        out.push(n * COIN_CP[m[2]]);
    }
    return out;
}

const REWARD_WORD = /\b(?:payouts?|rewards?|bount(?:y|ies)|pay(?:s|ing|ment)?|paid)\b/;
const NEGATION = /\b(?:not|no|never|won't|wont|don't|doesn't|without|unpaid|forfeit\w*)\b/;
const REWARD_REVISION = /\b(?:chang\w*|rais\w*|lower\w*|increas\w*|decreas\w*|overrid\w*|replac\w*|doubl\w*|halv\w*|waiv\w*|prepa\w*|advance[sd]?|already paid)\b/;
const INSTITUTION_RULE = /\b(?:guild rank|promot\w*|xp|experience points|registration fee)\b/;
const CLIENT_BONUS = /\b(?:bonus|own purse|from (?:his|her|their) own)\b/;

/**
 * Does a Guild contract's quest.detail change what the engine owns (live 30.09.2026)? A detail keeps story memory
 * (contacts, routes, schedules, witnesses, a road toll). The payout is the Guild's, paid at turn-in: within a clause
 * about payment, an amount other than the posted payout (in any coin and wording: "payout eight silver" is the posted
 * 80 cp), a revision of it or a condition that withholds it is the engine's; so are Guild rank, promotion, XP and the
 * registration fee.
 */
export function detailRevisesMechanics(detail, q) {
    const lower = String(detail).toLowerCase();
    if (INSTITUTION_RULE.test(lower)) return true;
    const posted = Number(q.payout_cp);
    for (const clause of lower.split(/[.;]/)) {
        if (!REWARD_WORD.test(clause) || CLIENT_BONUS.test(clause)) continue;
        if (REWARD_REVISION.test(clause) || NEGATION.test(clause)) return true;
        const amounts = amountsCp(clause);
        if (amounts.length && !amounts.every((a) => a === posted) && amounts.reduce((sum, a) => sum + a, 0) !== posted) return true;
    }
    return false;
}

/**
 * A free text with what the engine owns taken out (docs/ARCHITECTURE_GEN35.md §2.2): the clauses it keeps, the ones it
 * drops (with the kind they state) and the contract states it claims.
 * @param {string} text
 * @param {{store?: 'note'|'memory', quest?: object|null, extra?: (clause: string) => boolean}} [opts] quest: the
 *   Guild contract the text is about (a clause that changes its mechanics goes too); extra: further clauses the
 *   caller's domain refuses (a hunt's local sign-off)
 * @returns {{kept: string[], owned: string[], altered: string[], other: string[], kinds: string[], claims: string[]}}
 */
export function stripOwned(text, { store = 'note', quest = null, extra = null } = {}) {
    const clauses = clausesOf(text);
    const ownedWhole = clauses.filter((c) => ownedClause(c, { store }) !== null);
    // NPC E2-B (R9): in a memory a clause the engine owns loses only its engine part ("Tam stamped the contract active
    // and wished Alaric luck: '…'" keeps the farewell); every part is checked again like any clause
    const parts = store === 'memory' ? ownedWhole.map((c) => socialParts(c, { store, extra })) : [];
    const owned = store === 'memory' ? parts.flatMap((p) => p.owned) : ownedWhole;
    const altered = quest ? clauses.filter((c) => detailRevisesMechanics(c, quest)) : [];
    const other = [...(extra ? clauses.filter((c) => !ownedWhole.includes(c) && !altered.includes(c) && extra(c)) : []), ...parts.flatMap((p) => p.other)];
    const kept = clauses.flatMap((c) => {
        if (altered.includes(c)) return [];
        const i = ownedWhole.indexOf(c);
        if (i >= 0) return store === 'memory' ? parts[i].kept : [];
        return extra && extra(c) ? [] : [c];
    });
    return {
        kept, owned, altered, other,
        // what the engine owns and claims is read from the whole clause (a part alone can miss it: "slip READY")
        kinds: [...new Set(ownedWhole.map((c) => ownedClause(c, { store })))],
        claims: ownedWhole.map(claimedStatus).filter(Boolean),
    };
}

// NPC E2-B (R9): the coordinated parts of one clause, split outside quoted speech before a second predicate only
// (", and wished …", " and then told …", ", and Bess laughed …"; never inside "the fisherwoman and the fishers"); a
// later part without its own subject takes the clause's ("Tam Ostler"). A part is kept only if it is a sentence of its
// own (not "to ask …", "noting …", nor "he …" cut off from whom it means), names nothing of the engine's domain
// (contract, slip, seal, READY, plate, rank, register, ledger, board, bounty, coin, pay, XP), is no engine claim
// and no refused act of his (extra: World's pc_decision check), and is a moment of its own: direct speech, or at least
// six words.
const VERB_LIKE = /^(?:[a-z]+ed|took|gave|said|told|paid|made|held|kept|put|set|sent|left|stood|sat|wrote|read|brought|bought|sold|met|led|won|lost|saw|found|shook|spoke|swore|rode|ran|came|went|got|let|threw|drew|knew|wished|thanked|laughed|smiled|nodded|grinned|promised|warned|asked|added)$/;
const PRONOUN = /^(?:he|she|they|it|we|i|you)$/i;
const ENGINE_WORDS = /\b(?:contracts?|quests?|bount(?:y|ies)|slips?|seal(?:s|ed)?|stamp(?:s|ed)?|ready|plates?|ranks?|novice|register(?:s|ed)?|ledgers?|board|deposits?|payouts?|rewards?|pay|pays|paid|coins?|coppers?|silvers?|golds?|cp|sp|gp|xp|experience)\b/i;
const bare = (w) => String(w || '').replace(/[^A-Za-z]/g, '');
/** The words after a split point open a second predicate: a verb (shared subject) or a name/pronoun with its verb. */
function predicateStart(rest) {
    const w = rest.split(/\s+/).slice(0, 4).map(bare);
    if (VERB_LIKE.test(w[0])) return 'verb';
    if (w[0] && (PRONOUN.test(w[0]) || /^[A-Z]/.test(w[0])) && w.slice(1).some((x) => VERB_LIKE.test(x))) return PRONOUN.test(w[0]) ? 'pronoun' : 'subject';
    return null;
}
function coordinated(clause) {
    const out = [];
    let cur = '', quote = null;
    const s = String(clause);
    for (let i = 0; i < s.length; i++) {
        const ch = s[i], prev = s[i - 1] ?? ' ';
        if (quote) {
            cur += ch;
            if ((quote === '"' && ch === '"') || (quote === '“' && ch === '”') || (quote === "'" && ch === "'" && !/[A-Za-z]/.test(s[i + 1] ?? ' '))) quote = null;
            continue;
        }
        if (ch === '"' || ch === '“' || (ch === "'" && /[\s(—–:,]/.test(prev))) { quote = ch; cur += ch; continue; }
        const m = /^(?:,\s*and\s+then\s+|,\s*and\s+|,\s*then\s+|\s+and\s+then\s+|\s+and\s+|\s+then\s+)/.exec(s.slice(i));
        if (m && cur.trim() && predicateStart(s.slice(i + m[0].length))) { out.push(cur.trim()); cur = ''; i += m[0].length - 1; continue; }
        cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
}
function socialParts(clause, { store, extra }) {
    const pieces = coordinated(clause);
    if (pieces.length < 2) return { kept: [], owned: [clause], other: [] };
    const words = pieces[0].split(/\s+/);
    const v = words.findIndex((w, k) => k > 0 && VERB_LIKE.test(bare(w)) && w === w.toLowerCase());
    const subject = v > 0 ? words.slice(0, v).join(' ') : null;
    const kept = [], owned = [], other = [];
    for (const [k, p] of pieces.entries()) {
        const start = k ? predicateStart(p) : 'subject';
        // a part cut off from its subject (no subject to lend, or a pronoun now meaning someone else) is not a moment
        if (start === 'pronoun' || (start === 'verb' && !subject)) { owned.push(p); continue; }
        const own = start === 'verb' ? `${subject} ${p}` : p;
        // a part is judged without the rest of its clause, so any engine word of its own keeps it out
        if (ownedClause(own, { store }) !== null || ENGINE_WORDS.test(own) || ENGINE_STATUS.test(own) || ENGINE_MONEY.test(own) || HARD_MONEY.test(own) || MONEY_AMOUNT.test(own)) { owned.push(own); continue; }
        if (extra && extra(own)) { other.push(own); continue; }
        const moment = /["“']/.test(p) || p.split(/\s+/).filter(Boolean).length >= 6;
        const text = own.replace(/[\s,;:—–-]+$/, '');
        if (moment) kept.push(/[.!?'"”]$/.test(text) ? text : `${text}.`);
    }
    return { kept, owned: owned.length ? owned : [clause], other };
}
