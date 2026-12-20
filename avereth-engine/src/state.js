import {rememberField,foldField} from './v4/battlefield.js';
import { limitResources } from './gear.js';
import { lineBand,syncSpectator } from './party_line.js';
import { sharedFight } from './combat_roles.js';
import { reduceParty, rememberMember } from './party.js';
// Campaign state = fold(events). Event-sourced: the event log is the only persistent truth; this reducer derives
// the current state. The reducer is deterministic and never rolls dice (rolls are already inside the events).
//
// State layout (see docs/DATENMODELL.md):
//   entities  – PC, NPCs, creatures, locations, factions (World Truth about identities and status)
//   facts     – temporal world facts {s,p,o, since, until, visibility}; ended facts stay for history (never deleted)
//   claims    – propositions people may believe (true or false)
//   knowledge – per entity: what it knows/believes and from which source (Character Knowledge / Belief)
//   memories  – episodic memories with participants + witnesses (Character Memory is witness-scoped)
//   relations – graph edges (attitude, membership, ownership, ...) with history
//   quests, threads, scene, encounter, clock, rng
//   places, objects, offers, guild, decisions, services – Runtime V4 domains (src/v4/domain.js)
import { clone, uniq, hash32 } from './util.js';
import { bookRoadWindows, emptyDomains, applyDomainEvent, V4_EVENTS } from './v4/domain.js';
import { applyGrowthEvent } from './v4/growth.js';
import { applyCareerEvent } from './v4/feats.js';

// 9C completion: the core stats a check of his tests (src/passives.js CORE_STATS; a reducer reads no content)
const DEED_STATS = new Set(['STR', 'VIT', 'AGI', 'INT', 'PER', 'WIL']);

export const STATE_VERSION = 3;

export function emptyState() {
    return {
        v: STATE_VERSION,
        meta: { started: false },
        rng: { seed: 0, n: 0 },
        clock: { minute: 0 },
        turn: 0,
        seq: 0,
        mode: 'setup',
        creation: { step: 0, class: null, skills: [] },
        entities: {},
        scene: { location: null, place: '', at: null, present: [], positions: {}, awareness: {}, concealed: [] },
        encounter: null,
        facts: {},
        claims: {},
        knowledge: {},
        memories: [],
        relations: {},
        quests: {},
        threads: {},
        last: { outcome: null, rejected: [], check: null, input: null, situations: [] },
        inputs: [], // the player's recent messages {turn, input}: a decision whose reply missed it can still be recorded
        pending_combat: [], // NPC commitments reported by the narrator (Core #23 PENDING), resolved next turn
        pending_intents: {},
        skill_defs: {}, // Patch 9B-1: the campaign's dynamic Skill definitions (skill.defined), fixed once defined
        passive_defs: {}, // Patch 9B-2: the campaign's dynamic Passive definitions (passive.defined)
        ...emptyDomains(),
    };
}

// .281 Etappe 11 (C-1, Fachplan C §4.4; ENT-89, ENT-136, Kanon §3 NPC E3 D3/D13): the social encounter span of each
// person, a fold index (no event of its own, old chats fold it the same way): state.social.since[id] is the turn their
// current span with Alaric began. A presence (scene.since) begins anew with every room or place; a social span only
// with a real separation and meeting again, or for one who stays with him long, a later shared stretch. The minutes
// below are the plan's initial technical orientations, no rule of the game and never a trait's proof by themselves:
// apart for 120 minutes, or a rest or night apart; together for six hours with a rest or night shared. Going on
// together (a move with him, a room of a Dungeon), a short absence or time alone begins nothing.
// .281 Gegenreview 2 (Fachplan C §4.4 "kurze Abwesenheit setzt nichts neu"; ENT-136, ENT-89): a rest or night apart
// counts by its weight, its minutes with the rest of the time apart (a night apart is always more than the 120); until
// here any rest booked while apart made the meeting again a later encounter, a rest of five minutes as well.
export const SOCIAL_APART_MIN = 120;
export const SOCIAL_TOGETHER_MIN = 360;
const SOCIAL_REST = new Set(['rest', 'sleep']);
const social = (state) => (state.social ||= { since: {}, from: {}, apart: {} });
/** A person comes into his scene: the first meeting, or a meeting again after a real separation, begins a span. */
function socialMet(state, id) {
    const so = social(state);
    const gap = so.apart[id];
    if (so.since[id] == null || (gap && state.clock.minute - gap.minute >= SOCIAL_APART_MIN)) {
        so.since[id] = state.turn;
        so.from[id] = state.clock.minute;
    }
    delete so.apart[id];
}
/** A person leaves his scene (or he leaves theirs): apart from now on, until they meet again. */
function socialParted(state, id) {
    const so = state.social;
    if (!so || id === 'pc' || so.since[id] == null || so.apart[id]) return;
    so.apart[id] = { minute: state.clock.minute };
}
/**
 * He rests or sleeps (minutes: this rest): for those with him for six hours before it, a later shared stretch begins
 * with it. For those apart it is time apart like any other (socialMet).
 */
function socialRest(state, minutes) {
    const so = state.social;
    const before = state.clock.minute - (Number(minutes) || 0);
    for (const id of state.scene.present) {
        if (id === 'pc' || so.since[id] == null || so.apart[id] || before - (so.from[id] ?? before) < SOCIAL_TOGETHER_MIN) continue;
        so.since[id] = state.turn;
        so.from[id] = state.clock.minute;
    }
}

/** Fold events onto a base state (the base is cloned once; events are applied in place for speed). */
export function negotiationRevision(s) {
    const sheet=s.entities.pc.sheet;
    const parts=[s.encounter,s.scene.at,s.scene.present,sheet.gold,sheet.equipment,sheet.inventory,s.objects];
    if(sharedFight(s.encounter)) parts.push(s.party,Object.keys(s.encounter.participation).map(id=>s.entities[id]?.sheet));
    return hash32(JSON.stringify(parts));
}

export function fold(events, base = emptyState()) {
    const state = clone(base);
    for (const e of events) applyEvent(state, e);
    return state;
}

function ensureKnowledge(state, who) {
    if (!state.knowledge[who]) state.knowledge[who] = {};
    return state.knowledge[who];
}

/**
 * .282 K1 (GPT-281-E3-05/C.1): the order of the log for the events whose order a later right depends on: a contract
 * going active (domain.js quest.status) and an individual's end in a fight (death, flight, surrender). A fold index
 * (no event of its own, the same for every fold of the same history): one counter, its value stamped where it is read.
 */
export function orderMark(state) {
    state.marks = (state.marks || 0) + 1;
    return state.marks;
}
function endMark(state, id) {
    (state.end_marks ||= {})[id] = orderMark(state);
}

function nextId(state, prefix) {
    state.seq += 1;
    return `${prefix}${state.seq}`;
}

function pcOf(state) {
    return state.entities.pc;
}

function sheetOf(state, id) {
    const e = state.entities[id];
    if (!e || !e.sheet) throw new Error(`entity ${id} has no character sheet`);
    return e.sheet;
}

function addItem(sheet, item, qty) {
    sheet.inventory[item] = (sheet.inventory[item] || 0) + qty;
    if (sheet.inventory[item] <= 0) delete sheet.inventory[item];
}

/** Apply one event in place. Unknown event types throw (schema drift must be loud). */
export function applyEvent(state, e) {
    const d = e.d || {};
    switch (e.t) {
        // ------------------------------------------------------------------ campaign / creation
        case 'campaign.started': {
            // .305: every campaign records its protocol (runtime v4, path c, Ruleset 2, no private quests; src/engine.js
            // startCampaign); src/v4/runtime.js campaignSupport refuses any other
            state.meta = { started: true, campaign: d.campaign, content_version: d.content_version, runtime: d.runtime, ruleset: d.ruleset, ...(d.private_quests === false ? { private_quests: false } : {}),
                // User30 .289 AP6: the test XP factor this campaign was started with (src/progression.js testXpFactor)
                ...(d.xp_multiplier ? { xp_multiplier: d.xp_multiplier } : {}) };
            state.rng = { seed: d.seed >>> 0, n: 0 };
            state.clock.minute = d.minute;
            state.mode = 'creation';
            state.creation = { step: 1, class: null, skills: [] };
            for (const ent of d.entities) state.entities[ent.id] = clone(ent);
            state.scene = { location: d.location, place: d.place, at: d.at ?? null, present: ['pc'], positions: {}, awareness: {}, concealed: [] };
            for (const p of d.places || []) state.places[p.id] = clone(p);
            for (const f of d.facts || []) state.facts[f.id] = clone(f);
            for (const k of d.knowledge || []) ensureKnowledge(state, k.who)[k.about] = clone(k);
            break;
        }
        case 'creation.class_selected': {
            const s = sheetOf(state, 'pc');
            s.class = d.class;
            for (const stat of d.favored) s.stats[stat] += 1;
            s.skills[d.basic_attack] = { prof: 1, pp: 0 };
            state.creation.class = d.class;
            state.creation.step = 2;
            break;
        }
        case 'creation.completed': {
            const s = sheetOf(state, 'pc');
            for (const id of d.skills) s.skills[id] = { prof: 1, pp: 0 };
            for (const [slot, ref] of Object.entries(d.equip)) s.equipment[slot] = clone(ref);
            for (const [item, qty] of Object.entries(d.items || {})) addItem(s, item, qty);
            s.hp = d.hp; s.mp = d.mp; s.sta = d.sta;
            state.creation = { step: 3, class: s.class, skills: d.skills.slice(), turn: state.turn, ...(d.style ? { style: d.style } : {}) };
            state.mode = 'story';
            break;
        }
        // ------------------------------------------------------------------ entities / scene / time
        case 'entity.created':
            if (state.entities[d.entity.id]) throw new Error(`entity exists: ${d.entity.id}`);
            state.entities[d.entity.id] = clone(d.entity);
            break;
        case 'entity.updated': {
            const ent = state.entities[d.id];
            if (!ent) throw new Error(`unknown entity ${d.id}`);
            for (const [k, v] of Object.entries(d.set || {})) {
                if (k === 'descriptors') ent.descriptors = uniq([...(ent.descriptors || []), ...v]);
                else ent[k] = clone(v);
            }
            // .282 K1: a flight or a surrender ends an individual's part in a fight, in the order of the log (endMark)
            if (d.set?.fled || d.set?.surrendered_to) endMark(state, d.id);
            break;
        }
        case 'quest.party_work': {
            const q = state.quests[d.id];
            if (q?.status !== 'active') throw Error('Work requires an active quest.');
            (q.party_work ||= {})[d.source] ??= [...d.members];
            if(d.standard?.length) q.standard_workers=[...new Set([...(q.standard_workers || []),...d.standard])];
            break;
        }
        case 'party.member': case 'party.agreement': case 'party.claim':
            reduceParty(state,e.t,d);
            break;
        // User29 P06 (Fachplan §6 P06 item 7, §16.5): a present person's help in his next fight here, outside his party:
        // their own answer to his request (accepted, declined, conditional) or their stance shown against a foe of this
        // conflict (accepted); during the fight their stand-down or a hostile turn; spent when the fight ends ('ended')
        case 'rescue.agreed': case 'rescue.departed': case 'rescue.advanced':
        case 'rescue.arrived': case 'rescue.closed': case 'rescue.seen': {
            const prior=state.rescues?.[d.personRef];
            if (e.t==='rescue.agreed') {
                const help=state.helpers?.[d.personRef];
                if(help?.request!==d.consentRef || help?.phase!=='accepted' || help.at!==d.sourceRef ||
                    ['agreed','travelling'].includes(prior?.phase))throw Error('Missing or superseded travel agreement.');
            } else if(!prior || prior.id!==d.id || prior.goalRef!==d.goalRef ||
                (e.t==='rescue.departed' && prior.phase!=='agreed') ||
                (['rescue.advanced','rescue.arrived'].includes(e.t) && (prior.phase!=='travelling' ||
                    state.clock.minute<prior.nextDue || e.t==='rescue.arrived' && prior.due!==d.arrivedAt)))
                throw Error('Stale journey or premature arrival.');
            (state.rescues ||= {})[d.personRef]=clone(d);
            break;
        }
        case 'helper.agreement':
            if (d.phase === 'ended') { if (state.helpers) delete state.helpers[d.who]; break; }
            (state.helpers ||= {})[d.who] = clone(d);
            break;
        case 'entity.sheet_set': // full combat-profile materialisation for an NPC (npcgen)
            state.entities[d.id].sheet = clone(d.sheet);
            break;
        case 'scene.focus':
            state.scene.focus = d.text;
            break;
        case 'scene.moved': {
            const from = state.scene.at;
            if (d.at && d.at !== from && state.pulse?.pause) state.pulse.pause = null;
            if (d.reset_present || (d.at && d.at !== from)) {
                delete state.scene.focus;
                delete state.scene.passage;
                const go = state.last?.outcome?.auth?.go;
                const nearby = state.places?.[d.at]?.parent === from || state.places?.[from]?.parent === d.at;
                if (!nearby || go?.to || go?.enter?.root) { delete state.scene.approaching; delete state.scene.approaching_at; }
                const goal = state.last?.outcome?.auth?.go?.enter?.root;
                // .269: where the journey stopped short of its Dungeon (a nearby detour keeps the goal, not this place)
                if (goal && state.dungeons?.[goal] && d.at !== goal && !d.at?.startsWith(goal + '.')) { state.scene.approaching = goal; state.scene.approaching_at = d.at; }
            }
            if (d.reset_present && state.party) for (const id of state.scene.present) rememberMember(state,id,from);
            // .281 Etappe 11 (C-1): everyone here parts from him with the move; who goes with him is back in the same minute
            if (d.reset_present) for (const id of state.scene.present) socialParted(state, id);
            if (d.track_history && d.at !== undefined && d.at !== from && from) state.scene.history = [...(state.scene.history || []), from].slice(-16);
            if (d.reset_present || (d.at!==undefined && d.at!==from)) delete state.scene.fieldAccess;
            state.scene.location = d.location ?? state.scene.location;
            state.scene.place = d.place ?? state.scene.place;
            if (d.at !== undefined) state.scene.at = d.at; // V4: the place node
            // .318: arrows left on a battlefield are gone once he leaves the place (no ground objects, no later gathering)
            if (state.arrows_lying && state.scene.at !== state.arrows_lying.at) delete state.arrows_lying;
            // User29 P06: a help agreed for a fight here lasts at most until the scene changes
            if (state.helpers && (d.reset_present || (d.at !== undefined && d.at !== from)))
                for (const [who, h] of Object.entries(state.helpers)) if (h.at !== state.scene.at || d.reset_present) delete state.helpers[who];
            if (d.reset_present) {
                state.scene.present = ['pc'];
                state.scene.positions = {};
                state.scene.awareness = {};
                // A/V3 has no tactical-scene flags; do not add keys on the planner-off path.
                if (state.scene.relevant) state.scene.relevant = [];
                if (state.scene.threats) state.scene.threats = [];
                state.scene.concealed = [];
                // NPC E3 (R10): every presence span ends with the reset (companions begin a new one where they arrive)
                if (state.scene.since) state.scene.since = {};
            }
            for (const id of state.scene.present) if (state.entities[id]) state.entities[id].location = state.scene.location;
            break;
        }
        case 'scene.entered':
            if (state.scene.fieldAccess) delete state.scene.fieldAccess.positions[d.id];
            if (['npc','creature'].includes(state.entities[d.id]?.kind) && !['dead','expired'].includes(state.entities[d.id]?.status)) syncSpectator(state.encounter,d.id,d.band);
            if (!state.scene.present.includes(d.id)) {
                state.scene.present.push(d.id);
                // NPC E3 (R10): the turn this person's current presence began, derived from the events (no event of its
                // own; old saves get it by folding); Runtime V4 only, the V3 path keeps its keys
                if (d.id !== 'pc') { (state.scene.since ||= {})[d.id] = state.turn; socialMet(state, d.id); }
            }
            if (d.band) state.scene.positions[d.id] = { band: d.band, cover: d.cover || 'none' };
            if (state.entities[d.id]) state.entities[d.id].location = state.scene.location;
            // Arch-Paket 2 (§13.5): a reported absence lasts until the story shows the person again
            if (state.entities[d.id]?.away) delete state.entities[d.id].away;
            break;
        case 'scene.left':
            if (state.scene.fieldAccess) delete state.scene.fieldAccess.positions[d.id];
            if (state.encounter?.link?.target===d.id) delete state.encounter.link;
            if (state.encounter?.pp?.linkHit?.target===d.id) delete state.encounter.pp.linkHit;
            syncSpectator(state.encounter,d.id,null,true);
            rememberMember(state,d.id,state.scene.at);
            if (state.scene.present.includes(d.id)) socialParted(state, d.id);
            state.scene.present = state.scene.present.filter((x) => x !== d.id);
            if (state.scene.since) delete state.scene.since[d.id];
            if (state.scene.relevant) state.scene.relevant = state.scene.relevant.filter((x) => x !== d.id);
            if (state.scene.threats) state.scene.threats = state.scene.threats.filter((x) => x !== d.id);
            delete state.scene.positions[d.id];
            delete state.scene.awareness[d.id];
            break;
        // Prototype C: relevance and explicit threat are current-scene properties, not permanent
        // NPC identities/attitudes. A hostage may be relevant without being a hostile combatant.
        case 'scene.tactical': {
            for (const [key, enabled] of [['relevant', d.relevant], ['threats', d.threat]]) {
                const ids = new Set(state.scene[key] || []);
                if (enabled) ids.add(d.id);
                else ids.delete(d.id);
                state.scene[key] = [...ids];
            }
            break;
        }
        // the escort party bookmark of the 4.0.9 experiment: read and ignored, so its chats still fold (companions now
        // arrive with Alaric by arrive.with, src/v4/world.js)
        case 'journey.party':
            break;
        case 'scene.position':
            // PersistCombat writes the survivors' final bands after encounter.ended.
            // Preserve a matching signed position but discard it on a later reposition.
            if (state.scene.fieldAccess) {
                const f=state.scene.fieldAccess,x=f.positions[d.id];
                if (Number.isSafeInteger(x) && lineBand({x:{pc:f.origin,actor:x}},'pc','actor')!==d.band)
                    delete f.positions[d.id];
            }
            if (state.scene.present.includes(d.id) && ['npc','creature'].includes(state.entities[d.id]?.kind) && !['dead','expired'].includes(state.entities[d.id]?.status)) syncSpectator(state.encounter,d.id,d.band);
            // Patch 7.1: the knot someone stands in stays theirs until the story sets another (or "apart": null)
            state.scene.positions[d.id] = { band: d.band, cover: d.cover || 'none', ...(d.cluster !== undefined ? { cluster: d.cluster } : Object.hasOwn(state.scene.positions[d.id] || {}, 'cluster') ? { cluster: state.scene.positions[d.id].cluster } : {}) };
            break;
        case 'scene.awareness':
            state.scene.awareness[d.id] = d.level;
            break;
        case 'scene.concealed':
            state.scene.concealed = d.ids.slice();
            if (state.encounter?.link && d.ids.includes(state.encounter.link.target)) delete state.encounter.link;
            if (state.encounter?.pp?.linkHit && d.ids.includes(state.encounter.pp.linkHit.target)) delete state.encounter.pp.linkHit;
            break;
        case 'time.advanced':
            if(d.why==='travel')bookRoadWindows(state,d.minutes,d.travelSeq);
            if(d.why==='travel' && d.passage)state.scene.passage=clone(d.passage);
            state.clock.minute += d.minutes;
            if (state.scene.fieldAccess && (d.why==='travel' || SOCIAL_REST.has(d.why) || state.clock.minute-state.scene.fieldAccess.minute>=30))
                delete state.scene.fieldAccess;
            // GD5 B2: only while away, medical progress is independent of how elapsed time was split.
            if (state.anchors) for (const a of Object.values(state.anchors)) {
                if (a.spec?.kind !== 'population_special') continue;
                const e=state.entities[a.bound?.self?.ref];
                if (!e?.profile || e.woundedAt == null || e.status==='dead' || state.scene.present.includes(e.id) || state.encounter?.combatants?.[e.id]) continue;
                const elapsed=m=>Math.max(0,Math.floor((m-e.woundedAt-120)/60));
                const gain=m=>Math.floor(e.profile.max_hp*elapsed(m)/20);
                const now=state.clock.minute;
                e.profile.hp=Math.min(e.profile.max_hp,e.profile.hp+gain(now)-gain(now-d.minutes));
            }
            if (state.social && SOCIAL_REST.has(d.why)) socialRest(state, d.minutes);
            break;
        case 'turn.begun': {
            if(state.pulse?.road)delete state.pulse.road;
            const old = state.last || {};
            // Handel Stufe 1.9 (Fachplan Handel 11 §3.2 Z3): die Beträge, die die letzte Antwort für Engine-Ware anders nannte
            // (world.js offerLines, Regel price_told), gelten für die Zusage dieses Zugs; danach nicht mehr
            const told = (old.rejected || []).filter((r) => r.rule === 'price_told' && r.item?.seller).map((r) => clone(r.item));
            if (told.length) state.told = told;
            else delete state.told;
            state.turn = d.turn;
            state.last = { outcome: null, rejected: [], check: null, input: d.input ?? null, situations: [] };
            state.inputs = [...(state.inputs || []), { turn: d.turn, input: d.input ?? '' }].slice(-12);
            break;
        }
        // ------------------------------------------------------------------ character sheet deltas
        case 'resource.changed': {
            const s = sheetOf(state, d.id);
            s[d.resource] = d.value;
            // User29 P15: MP and STA each keep their own travel credit on the sheet (folded, so it survives a reload)
            const credit = { mp: 'travel_mp_fraction', sta: 'travel_sta_fraction' }[d.resource];
            if (credit && (d.fraction !== undefined || d.full)) {
                if (d.fraction) s[credit] = d.fraction;
                else delete s[credit];
            }
            // Patch 3 (review): a wound of Alaric's (fact scope.hurt, src/v4/world.js) is healed for good the moment his
            // HP reach the maximum it was told under; a later, unrelated hurt does not bring it back
            if (d.id === 'pc' && d.resource === 'hp') {
                for (const f of Object.values(state.facts)) {
                    if (f.scope?.hurt && !f.until && d.value >= f.scope.hurt) f.until = { turn: state.turn, minute: state.clock.minute };
                }
            }
            break;
        }
        case 'item.changed': {
            const s = sheetOf(state, d.id);
            addItem(s, d.item, d.qty);
            if (d.name) {
                if (!state.item_names) state.item_names = {};
                state.item_names[d.item] = d.name;
            }
            break;
        }
        case 'item.equipped': {
            const s = sheetOf(state, d.id);
            if (d.item === null) delete s.equipment[d.slot];
            else s.equipment[d.slot] = clone(d.item);
            if (d.limits) limitResources(s,d.limits);
            break;
        }
        case 'coin.changed':
            sheetOf(state, d.id).gold = d.value;
            break;
        // .318 Munition und Köcher (src/v4/ammo.js): the load of a quiver by sort and the sort he shoots by choice
        case 'ammo.loaded': {
            const sh = sheetOf(state, d.id);
            sh.quiver = { ...(sh.quiver || {}), load: clone(d.load || {}), active: d.active ?? null };
            break;
        }
        // the hours a conjuring quiver has counted (its piece and the minute up to which it made its arrows)
        case 'ammo.conjured': {
            const sh = sheetOf(state, d.id);
            sh.quiver = { ...(sh.quiver || {}), conjured: { piece: d.piece, at: d.at } };
            break;
        }
        // the arrows of an ended fight he can gather here, once; a second fight at the same place adds to them
        case 'ammo.recoverable': {
            const prior = state.arrows_lying?.at === d.at ? state.arrows_lying.arrows : [];
            const all = new Map(prior.map((a) => [a.key, clone(a)]));
            for (const a of d.arrows) {
                const have = all.get(a.key);
                if (have) have.qty += a.qty;
                else all.set(a.key, clone(a));
            }
            // U38-06 (.321): a fight none of whose arrows came back leaves nothing to gather (it only counts them)
            if (all.size) state.arrows_lying = { encounter: d.encounter, at: d.at, arrows: [...all.values()] };
            break;
        }
        case 'ammo.recovered':
            delete state.arrows_lying;
            break;
        case 'stat.assigned': {
            const s = sheetOf(state, d.id);
            s.stats[d.stat] += d.amount;
            if(d.id==='pc') {
                const invested=s.invested ||= {};
                invested[d.stat]=(invested[d.stat] || 0)+d.amount;
            }
            s.free_points -= d.amount;
            break;
        }
        case 'class.preferred':
            state.entities.pc.sheet.preference=d.direction;
            break;
        case 'career.recorded':
            applyCareerEvent(state, d);
            break;
        case 'class.evolved': {
            const sh = sheetOf(state, d.id);
            if (sh.evolution || (sh.class_history || []).some((h) => h.rank === d.profile.rank)) throw new Error('class evolution already taken or unavailable');
            sh.evolution = clone(d.profile);
            sh.class_history = [...(sh.class_history || []), { id: d.profile.id, name: d.profile.name, rank: d.profile.rank, quality: d.profile.quality, turn: state.turn, minute: state.clock.minute, evidence: clone(d.evidence) }];
            break;
        }
        case 'xp.changed': {
            const s = sheetOf(state, d.id);
            s.xp = d.xp;
            break;
        }
        case 'level.up': {
            const s = sheetOf(state, d.id);
            s.level = d.level;
            s.free_points += d.free_points;
            for (const stat of d.favored) s.stats[stat] += 1;
            s.xp = d.xp_after;
            break;
        }
        case 'skill.learned':
            sheetOf(state, d.id).skills[d.skill] = { prof: d.prof ?? 1, pp: 0 };
            break;
        // Patch 9B-1: a dynamic Skill definition of this campaign (src/skills.js defineSkill validated it); defining is
        // not learning, and a definition never changes once it is booked
        case 'skill.defined': {
            if (!state.skill_defs) state.skill_defs = {};
            if (state.skill_defs[d.skill.id]) throw new Error(`skill defined twice: ${d.skill.id}`);
            state.skill_defs[d.skill.id] = clone(d.skill);
            break;
        }
        // Patch 9B-2: a dynamic Passive definition of this campaign (src/passives.js definePassive validated it); fixed
        // once booked, gained by no one by it
        case 'passive.defined': {
            if (!state.passive_defs) state.passive_defs = {};
            if (state.passive_defs[d.passive.id]) throw new Error(`passive defined twice: ${d.passive.id}`);
            state.passive_defs[d.passive.id] = clone(d.passive);
            break;
        }
        // Patch 9B-2: a person gains a defined Passive; the sheet keeps the fixed definition (src/derived.js reads it)
        case 'passive.gained': {
            const s = sheetOf(state, d.id);
            const p = state.passive_defs?.[d.passive];
            if (!p) throw new Error(`gain of an unknown passive ${d.passive}`);
            if (!s.passives) s.passives = {};
            if (s.passives[d.passive]) throw new Error(`passive gained twice: ${d.passive}`);
            const { id, name, quality, scope, condition, effects } = clone(p);
            s.passives[d.passive] = { id, name, ...(quality ? { quality } : {}), scope, condition, effects };
            break;
        }
        // Patch 9C-2c: a Passive he gave up for good (the exchange for a new rare or legendary one): its effects end, its
        // record stays on the sheet's history (src/passives.js losePassive); the definition stays in passive_defs
        case 'passive.lost': {
            const s = sheetOf(state, d.id);
            const had = s.passives?.[d.passive];
            if (!had) throw new Error(`loss of a passive not held: ${d.passive}`);
            delete s.passives[d.passive];
            s.passive_history = [...(s.passive_history || []), { id: had.id, name: had.name, ...(had.quality ? { quality: had.quality } : {}), lost: { turn: state.turn, minute: state.clock.minute }, why: d.why ?? null, replaced_by: d.replaced_by ?? null }];
            break;
        }
        // 9C completion (src/v4/skill_growth.js): a Skill of his evolved: its successor (defined just before) takes its place
        // with the Proficiency it had, the Skill he evolved from leaves his Skills for good and stays on the sheet's history
        // (its definition stays in skill_defs or the content)
        case 'skill.evolved': {
            const s = sheetOf(state, d.id);
            const had = s.skills[d.from];
            if (!had) throw new Error(`evolution of a skill not held: ${d.from}`);
            if (s.skills[d.to]) throw new Error(`evolution into a skill held already: ${d.to}`);
            if (!state.skill_defs?.[d.to]) throw new Error(`evolution into an undefined skill: ${d.to}`);
            delete s.skills[d.from];
            s.skills[d.to] = { prof: d.prof ?? had.prof ?? 1, pp: d.pp ?? 0 };
            if (d.id==='pc' && state.growth?.activeLink?.key.split('+').some(k=>k.split('@')[0]===d.from))
                delete state.growth.activeLink;
            s.skill_history = [...(s.skill_history || []), { id: d.from, ...(d.link ? {link:clone(d.link)} : {}), name: d.from_name ?? null, prof: had.prof ?? 1, evolved_to: d.to, turn: state.turn, minute: state.clock.minute }];
            break;
        }
        // Patch 9B-1: Proficiency Progress of a known Skill (src/skills.js): the PP and Proficiency it stands at after it
        case 'skill.progress': {
            const s = sheetOf(state, d.id);
            if (!s.skills[d.skill]) throw new Error(`progress of an unknown skill ${d.skill}`);
            s.skills[d.skill] = { ...s.skills[d.skill], prof: d.to.prof, pp: d.to.pp };
            if (d.key) { if (!state.pp_keys) state.pp_keys = {}; state.pp_keys[d.key] = true; }
            break;
        }
        // Patch 9C-1: his learning goals and training (src/v4/growth.js): opened, a session, progress, closed
        // .281 Etappe 7 (ENT-356): bound to an equal source in place of the one it had
        case 'growth.opened': case 'growth.session': case 'growth.progress': case 'growth.closed': case 'growth.bound':
        case 'growth.evidence': case 'growth.offered': case 'growth.decided': case 'growth.noted': case 'growth.linked':
            applyGrowthEvent(state, e);
            break;
        case 'entity.status':
            state.entities[d.id].status = d.status;
            if (d.status==='dead' && state.orders) for(const o of Object.values(state.orders)) {
                if(!o.closed && o.party===d.id) o.failedAt ??= state.clock.minute;
            }
            if (d.status === 'dead') endMark(state, d.id);
            if (d.status === 'dead' && state.entities[d.id].sheet) state.entities[d.id].sheet.hp = 0;
            break;
        // ------------------------------------------------------------------ encounter
        case 'combat.negotiation':
            if (negotiationRevision(state)!==d.revision) throw Error('Surrender offer or custody changed since this decision.');
            break;
        case 'encounter.started':
            foldField(state,d.encounter);
            state.encounter = clone(d.encounter);
            state.mode = 'combat';
            if (state.pulse) state.pulse.pause = null; // PULSE: a fight ends the pause block
            state.pending_intents = {}; // folded into the encounter's intents by the engine
            break;
        case 'encounter.updated': // full replacement after a resolution step (records carry the rolls)
            foldField(state,d.encounter);
            state.encounter = clone(d.encounter);
            break;
        case 'encounter.ended':
            rememberField(state);
            state.encounter = null;
            state.mode = 'story';
            // User29 P06: a help agreed for the next fight here is spent with it (no lasting helper, no next fight)
            if (state.helpers) for (const [who, h] of Object.entries(state.helpers)) if (h.at === state.scene.at) delete state.helpers[who];
            break;
        // ------------------------------------------------------------------ knowledge / memory / relations
        case 'fact.asserted':
            state.facts[d.fact.id] = clone(d.fact);
            break;
        case 'fact.ended':
            if (state.facts[d.id]) state.facts[d.id].until = clone(d.until);
            break;
        case 'claim.created':
            state.claims[d.claim.id] = clone(d.claim);
            break;
        case 'knowledge.gained': {
            const k = ensureKnowledge(state, d.who);
            const prev = k[d.about];
            k[d.about] = { ...clone(d), previous: prev ? { stance: prev.stance, source: prev.source, turn: prev.turn } : null };
            break;
        }
        case 'memory.recorded':
            state.memories.push(clone(d.memory));
            break;
        case 'relation.set':
            state.relations[d.rel.id] = clone(d.rel);
            break;
        case 'relation.changed': {
            const r = state.relations[d.id];
            if (!r) throw new Error(`unknown relation ${d.id}`);
            r.value = d.value;
            // .281 Etappe 11 (C-1): a fight stance keeps its kind and the reply's words that showed it
            r.history.push({ turn: d.turn, minute: d.minute, delta: d.delta, why: d.why, ...(d.kind ? { kind: d.kind, evidence: d.evidence } : {}) });
            break;
        }
        case 'quest.set':
            state.quests[d.quest.id] = clone(d.quest);
            break;
        case 'thread.set':
            state.threads[d.thread.id] = clone(d.thread);
            break;
        case 'combat.pending':
            state.pending_combat = [...(state.pending_combat || []).filter((p) => p.by !== d.by), clone(d)];
            break;
        case 'combat.pending_cleared':
            state.pending_combat = d.by ? (state.pending_combat || []).filter((p) => p.by !== d.by) : [];
            break;
        case 'combat.intent':
            if (state.encounter) state.encounter.intents[d.who] = d.intent;
            else {
                state.pending_intents = state.pending_intents || {};
                state.pending_intents[d.who] = d.intent;
            }
            break;
        // ------------------------------------------------------------------ audit only
        case 'outcome.recorded': {
            state.last.outcome = clone(d.outcome);
            state.last.situations = (d.situations || []).slice();
            // .281 Etappe 10 (Fachplan B §2.2/§2.4, 2F; ENT-142, C-F7-B): the hint slot's lock, a projection of the recorded
            // outcomes (no second database): per occasion identity the key last offered (src/v4/hint_slot.js hintLocked).
            // A revision that removes the turn removes its entry with it; a campaign without a hint has none
            const h = d.outcome?.auth?.hint;
            if (h?.key) (state.hint_recent ||= {})[String(h.key).split('@')[0]] = { key: h.key, src: h.src ?? null, type: h.type ?? null, turn: state.turn, minute: state.clock.minute };
            break;
        }
        case 'delta.rejected':
            state.last.rejected.push(clone(d));
            break;
        // Arch-Paket 3 (K0 quarry, ported): what a hunt's search held for his arrival came to there (world.js)
        case 'search.quarry': {
            const row = (state.searches || []).find((x) => x.turn === d.turn && x.seq === d.seq && x.at === d.at && x.quarry);
            if (row && !row.result) row.result = clone(d.result);
            break;
        }
        case 'check.recorded':
            state.last.check = clone(d);
            // Patch 6: what he searched for where, so the same search is not rolled again (src/v4/features.js)
            if (d.search) state.searches = [...(state.searches || []), { at: d.at, focus: d.focus || [], tool: d.tool || null, success: d.success, turn: state.turn, minute: state.clock.minute, found: d.found || null, sig: d.sig ?? null, ...(d.stat === null ? { free: true } : {}), ...(d.hidden_success === false ? { missed: true } : {}), ...(d.quarry ? { seq: d.seq, quarry: clone(d.quarry), ...(d.result ? { result: clone(d.result) } : {}) } : {}) }].slice(-40);
            // 9C completion (src/v4/passive_growth.js deedEvidence): a check of his core stat the engine itself rolled and he
            // passed, on a feature (one made harmless, a hidden one found, a hazard avoided): the last few, ruleset 2 only
            if (d.by === 'engine' && d.success && DEED_STATS.has(d.stat) && (d.feature || d.found) && d.difficulty !== 'trivial') {
                state.deeds = [...(state.deeds || []), { stat: d.stat, thing: d.feature || d.found, turn: state.turn, minute: state.clock.minute }].slice(-30);
            }
            break;
        case 'note':
            break;
        default:
            if (V4_EVENTS.has(e.t)) {
                applyDomainEvent(state, e);
                break;
            }
            throw new Error(`unknown event type: ${e.t}`);
    }
    if (typeof e.rng_to === 'number') state.rng.n = e.rng_to;
    if (typeof e.seq_to === 'number') state.seq = Math.max(state.seq, e.seq_to);
    return state;
}

export { nextId, pcOf, sheetOf, ensureKnowledge };
