// .281 Etappe 10 – Fachplan B Paket 2, 2F, 2A, 2C and 2D (§2.2, §2.4–§2.6, §4.1, §4.3, §4.4, §4.6, §10; ENT-60, ENT-68,
// ENT-134, ENT-135, ENT-142, ENT-324; Fachplan C §4.7/§8, C-F7-B): the ONE shared hint slot of B (world) and C (people),
// its B sources – the world evidence of a PULSE window (Weltbeleg, 2A), an open matter he knows of (Anschluss, 2D) and a
// person he knows who plausibly comes by (Wiederbegegnung, 2D) – and the motif memory line (2C).
//
//   anchorFor    the window's world evidence (2A): at most one per window, chosen with the window's own roll (no second
//                die), only booked state, atmosphere an equal option. pulse.js stores it in pulse.rolled/auth.pulse
//                (diagnosis, no authority)
//   hintSlot     at most ONE optional engine hint per turn (§2.4): a window with a halt or of the kind danger: none
//                (the event dominates); any other open window: a B candidate, else a C candidate, picked with the
//                window's roll; no open window: only a C candidate, by its deterministic rank. A candidate whose
//                unchanged occasion was offered before is never offered again (the lock below). A direct control that
//                ends as a system panel chooses none (commands.js, panelUnlessOpen)
//   hintFinish   after the turn's handlers (commands.js, after pulseFinish): the turn's hint into auth.hint (the record of
//                outcome.recorded), auth.pulse.hint (diagnosis) and its line into ctx.occasions, then the motif memory line
//   motifLine    2C: the last two actual incidents (s.pulse.recent[].motif) as one soft line, only with an open window
//                the story shapes, and none where this window's evidence or hint is the same thread or population
//   occasionLines the optional occasion lines of a recorded outcome for the narrator's block (context.js source
//                "occasions", class K, at most two per turn together with the settlement character line: ENT-324; the
//                hint first, then the settlement line, then the motif line)
//   hintUsed     the heuristic of pulse.outcome.hint_used (diagnosis only)
//
// The lock (ENT-142, C-F7-B, GPT-B-04): an occasion has an identity and a version of its evidence, its key
// "<identity>@<version>" (thread:<id>@<updated.turn>, person:<id>@<turn of the last shared memory>, agreement:<id>@<status>,
// intent:<id>@<turn>, anchor:<slot|population|place>:<id>[@<version>]). One matter has one key whichever source offers it:
// a person (B who may come by, C who is here again) and an agreement (a promise or debt: B's open matter, C's agreement of
// a person here; Gegenreview 2 Nr. 8). The fold keeps, per identity, the key last offered
// (state.js, outcome.recorded -> state.hint_recent): a projection of the recorded outcomes, no second database, gone with
// the turn a revision removes. An occasion is offered again only with a new version of its evidence; neither a change of
// room, scene.since, time passing nor eight other hints in between make one (the eight-key list of §2.2 is superseded).
//
// The switch (settings.hintSlot, on unless false; Auftrag §1 Rückfallschalter): off, no turn chooses a hint or a motif line
// and no block shows an optional occasion line. Nothing else changes: the window, its draw, its kind and line (the booked
// PULSE fact, class P) with its cue (2B play kind and place motif, 2E), its world evidence as diagnosis, presence and every
// booking stay as they are.
//
// A hint is never presence, never a booking, never a reason for anyone to act: it is a line the narrator may use or
// ignore. Natural reactions of the people present are not limited by it (ENT-135, GPT-B-04).
import { placeName } from './domain.js';
import { trueDungeonOf } from './dungeon.js';
import { habitatOf, populationsOf, populationOf } from './population.js';
import { livingOf, wanderSlot, instanceOf } from './living.js';
import { featuresAt } from './features.js';
import { areaOf, threadCurrent, LOCAL_KINDS } from '../threads.js';
import { memoriesOf, isMeaningful, statusOf, truth, sharedBefore, personalMoment, sharedHistory, historyText, regardOf, memoryText, mentioned, plansAt, planWhen, ownConcern, knownLabel, lookOf } from '../knowledge.js';
import { normText, hash32 } from '../util.js';
/**
 * .282 K12a (GPT-281-E10-01, E11-04 rest): the version of an occasion is its content, not the turn it was booked in: an
 * unchanged re-booking of a thread, an identical note or plan stays the occasion already offered (and locked); new words
 * or new typed terms are a new version. An agreement keeps its own key (its status, Gegenreview 2 Nr. 8).
 */
const contentVersion = (...parts) => hash32(JSON.stringify(parts.map((x) => (typeof x === 'string' ? normText(x) : x ?? null)))).toString(36);

/** The identity of an occasion key ("thread:t1@4" -> "thread:t1"; a key without a version is its own identity). */
export const hintIdentity = (key) => String(key).split('@')[0];
/** Was exactly this occasion (identity and version) the last one offered for its identity? */
export const hintLocked = (s, key) => !!key && s.hint_recent?.[hintIdentity(key)]?.key === key;

const roll100 = (w) => Math.round(Number(w?.roll || 0) * 100);
/**
 * Does this open window's event dominate the turn (Fachplan B §2.4 Nr. 1, Fachplan C §8.3 Nr. 1): a halt (a leg's danger
 * or blocking obstacle, a rest cut short), and any danger, a scene's too (Gegenreview 2 Nr. 10): no optional hint and no
 * motif line beside it. From the booked window alone (its kind and halt), never from words.
 */
export const dominates = (w) => !!w?.open && (w.halt === true || w.kind === 'danger');
const clip = (t, n = 80) => { const x = String(t || '').replace(/\s+/g, ' ').trim(); return x.length > n ? `${x.slice(0, n - 1)}…` : x; };
const speciesOf = (sl) => (Array.isArray(sl?.species) ? sl.species[0] : sl?.species) || null;

/**
 * The established populations a window may point to: out in the land only (travel, wild), of the areas of the window
 * (Arch-Paket 3, §13.4.5: populations hang on areas): where he stands, and for a leg its start and its target (the road
 * leaves the one and enters the other). A population is established state (an area's populations: its species, never a
 * new one; its levels are not named). Only of an area he knows (a world place he has not learned of is no hint, Fachplan
 * B §1.2 K3), or that he is in.
 */
function populationCandidates(s, d, exposure) {
    if (!['travel', 'wild'].includes(d.frame)) return [];
    const here = habitatOf(s, s.scene.at);
    // On a timed road trust only the visited habitat selected at the
    // window. Neither end of the journey is evidence of a species here.
    const ends = d.road ? [d.road.site.at] : d.exposure === 'travel'
        ? [d.at, typeof exposure?.leg?.go?.to === 'string' ? exposure.leg.go.to : null] : [d.at];
    const areas = [...new Set(ends.filter(Boolean).map((at) => habitatOf(s, at)).filter(Boolean))];
    const out = [];
    for (const area of areas) {
        if (['unknown', 'false'].includes(s.places[area]?.known) && area !== here) continue;
        for (const pop of populationsOf(s, area)) {
            // its members the record holds (met or killed): the version of its evidence and whether it is shown harmless
            const members = Object.values(s.entities || {}).filter((e) => e.kind === 'creature' && populationOf(s, e)?.key === pop.key);
            const dead = members.filter((e) => e.status === 'dead').length;
            // .282 K12 (GPT-281-E10-04, A-klein): "harmless" only from living ones the record shows harmless; dead or
            // historical individuals say nothing of how new ones behave: a neutral motif, no claim that they do not attack
            const living = members.filter((e) => e.status !== 'dead');
            const harmless = living.length > 0 && members.every((e) => e.threat === false);
            const historic = !harmless && members.length > 0 && !living.length && members.every((e) => e.threat === false);
            // meeting: only a population the record shows harmless (it does not attack: the firewall), or one known only
            // from such individuals (neutral); danger: never a harmless one
            if (d.kind === 'meeting' && !harmless && !historic) continue;
            if (d.kind === 'danger' && harmless) continue;
            if (!['trace', 'meeting', 'danger'].includes(d.kind)) continue;
            const where = placeName(s, area);
            out.push({ type: 'population', ref: pop.key, key: `anchor:population:${pop.key}@${members.length}.${dead}`,
                label: clip(harmless ? `the harmless ${pop.species} of ${where} (they do not attack)` : `the ${pop.species} known around ${where}`, 110),
                ...(harmless ? { harmless: true } : {}) });
        }
    }
    return out;
}

/**
 * The world evidence candidates of an open window (Fachplan B §4.1), in a fixed order (no ranking by words):
 *   trace in a Living Dungeon   the kind of the next free MINION slot of his level and its instance (living.js wanderSlot):
 *                               its species only, never a guard or boss, a count, levels or rooms
 *   trace, danger out there     an established population of the area (above)
 *   meeting out there           a population the record shows harmless
 *   trace where he stands       a feature of this place he can see (never a hidden trap or obstacle), not destroyed
 *   trace, strange where he     an earlier fight of his at this very place (his own memory of it: nothing secret,
 *   stands                      nobody else's private knowledge)
 * A leg's window happens on the road: nothing of the place he left. Threads of the place are the matter of 2D (Teil B),
 * with their own key thread:<id>@<updated.turn> (one identity for both sources).
 */
function anchorCandidates(s, d, exposure) {
    const out = [];
    if (d.frame === 'dungeon') {
        if (d.kind !== 'trace') return out;
        const root = trueDungeonOf(s, d.at);
        const x = root ? livingOf(s, root) : null;
        const sl = x ? wanderSlot(s, root, d.floor) : null;
        const species = speciesOf(sl);
        if (sl && species) {
            const ref = `${root}/${instanceOf(x, d.floor).instance}/${sl.id}`;
            out.push({ type: 'slot', ref, key: `anchor:slot:${ref}`, label: clip(`signs of the ${species} of this level (not how many, not where)`, 110) });
        }
    } else out.push(...populationCandidates(s, d, exposure));
    if (d.exposure === 'travel' || !d.at) return out;
    const where = placeName(s, d.at);
    if (d.kind === 'trace') {
        for (const f of featuresAt(s, d.at).filter((x) => x.at === d.at && x.status !== 'destroyed').sort((a, b) => String(a.id).localeCompare(String(b.id)))) {
            out.push({ type: 'place', ref: f.id, key: `anchor:place:${f.id}@${f.status || 'active'}`, label: clip(`${f.name} at ${where} (as he can see it)`, 110) });
        }
    }
    if (d.kind === 'trace' || d.kind === 'strange') {
        const fight = (s.memories || []).filter((m) => m.kind === 'combat' && (m.who || []).includes('pc') && (m.turn ?? 0) < s.turn
            && m.location === s.scene.location && (m.place ?? null) === (s.scene.place ?? null) && s.scene.at === d.at).at(-1);
        if (fight) out.push({ type: 'place', ref: fight.id, key: `anchor:place:${fight.id}`, label: clip(`what happened at ${where} before (${String(fight.text || '').replace(/\{pc\}/g, 'Alaric')})`, 140) });
    }
    return out;
}

/**
 * 2A: the world evidence of an open window that is no halt, or null (a closed window, a halt, or no free evidence at all:
 * today's text). Chosen among the candidates whose occasion is not locked and atmosphere as an equal option (U12: new
 * things are as welcome) with the window's own roll (roll × 100 mod n, the pattern of pulse.js eventCue): no second die,
 * nothing booked. Returns {type, ref, key, label} or {type: 'atmosphere', of: n} (n: the free candidates there were).
 */
export function anchorFor(s, d, exposure = null) {
    if (!d?.open || d.halt) return null;
    const free = anchorCandidates(s, d, exposure).filter((a) => !hintLocked(s, a.key));
    if (!free.length) return null;
    const i = roll100(d) % (free.length + 1);
    return i < free.length ? free[i] : { type: 'atmosphere', of: free.length };
}

/** B source (2A): the window's world evidence as the turn's hint. Teil B adds 2D (threads, persons) beside it. */
function anchorHints(s, content, { window }) {
    const a = window?.anchor;
    if (!a?.key || a.type === 'atmosphere') return [];
    return [{ src: 'B', type: 'anchor', key: a.key, id: a.ref ?? null,
        line: `IF IT FITS (optional engine hint for this PULSE window; ignoring it is fine): it may point to ${a.label}. Something new is as welcome; the hint brings nothing and nobody here.` }];
}

const IF_FITS = 'IF IT FITS (optional engine hint for this PULSE window; ignoring it is fine):';
// 2D (§4.4): which open matter a window's kind can carry on (the table of Forschung B §9.4, proto_seeds.mjs FITS); the
// social kinds, the only ones for an agreement (promise, debt) and for a person who comes by
const FITS = { meeting: ['request', 'rumor', 'mystery', 'threat', 'promise', 'debt'], life: ['rumor', 'request', 'mystery'], trouble: ['threat', 'debt', 'request'],
    trace: ['sign', 'mystery', 'threat'], strange: ['sign', 'mystery'], obstacle: ['threat', 'sign'] }; // .282 K13: no danger entry – a danger window dominates and has no hint (Gegenreview 2 Nr. 10)
const SOCIAL = new Set(['meeting', 'life', 'trouble']);
const AGREEMENT = new Set(['promise', 'debt']);
const byId = (a, b) => String(a.id).localeCompare(String(b.id));

/** The areas (threads.js areaOf: the settlement, else the outermost wild place) a window belongs to: its place, a leg's target. */
const windowAreas = (s, q) => new Set([q.place, q.to].filter((id) => id && s.places?.[id]).map((id) => areaOf(s, id)));
/**
 * Where the record last has a person: where Alaric left them (entity.at), else a residence fact naming a place exactly.
 * Gegenreview 2 (Nr. 12; Fachplan B §2.5, ENT-135, ENT-147): never a secret residence (only what Alaric may know).
 */
function whereabouts(s, e) {
    if (e.at && s.places?.[e.at]) return e.at;
    const home = truth(s, e.id, 'residence').find((f) => f.visibility !== 'secret')?.o;
    if (!home) return null;
    if (s.places?.[home]) return home;
    const t = String(home).trim().toLowerCase();
    const same = Object.values(s.places || {}).filter((p) => String(p.name || '').trim().toLowerCase() === t);
    return same.length === 1 ? same[0].id : null;
}

/**
 * B source (2D, Anschlusshinweis): an open matter he knows of, from his own record (threads), that fits the window: its
 * kind fits the window's kind (FITS); it lies in the same area (its place or the place it matters again: recall_at),
 * never merely in the same realm; a local kind (sign, threat) only while it is current (threads.js threadCurrent: it
 * fades); an agreement (promise, debt) only in a social window and with one of its parties here or living in this area.
 * Key thread:<id>@<updated.turn>: an update of the matter is a new occasion, nothing else is. An agreement's key is the
 * agreement's (agreement:<id>@<status>, as the C source has it: Fachplan B §2.4 "Absprache"), so B and C share its lock.
 */
function threadHints(s, content, q) {
    const w = q.window;
    const fits = FITS[w?.kind] || [];
    if (!w?.open || !fits.length) return [];
    const areas = windowAreas(s, q);
    const inArea = (id) => !!id && !!s.places?.[id] && areas.has(areaOf(s, id));
    const out = [];
    for (const t of Object.values(s.threads || {}).sort(byId)) {
        if (t.status !== 'open' || !fits.includes(t.kind)) continue;
        if (LOCAL_KINDS.has(t.kind) && !threadCurrent(s, t)) continue;
        if (!inArea(t.at) && !inArea(t.recall_at)) continue;
        if (AGREEMENT.has(t.kind)) {
            const parties = (t.who || []).filter((x) => x !== 'pc' && s.entities?.[x] && statusOf(s, x) !== 'dead');
            if (!SOCIAL.has(w.kind) || !parties.some((x) => q.presentIds.includes(x) || inArea(whereabouts(s, s.entities[x])))) continue;
        }
        // Gegenreview 2 (Nr. 8; ENT-142, C-F7-B): an agreement keeps the key of the agreement (C's), one lock for the matter
        out.push({ src: 'B', type: 'thread', key: AGREEMENT.has(t.kind) ? agreementKey(t) : `thread:${t.id}@${contentVersion(t.kind, t.status, t.text)}`, id: t.id,
            line: `${IF_FITS} this can grow from an open matter he knows of (${t.kind}): ${clip(t.text, 120)}; else something new. The hint brings nothing and nobody here.` });
    }
    return out;
}

/**
 * How Alaric knows a person: the name he knows (never one the story has not said), else their work or look; never a
 * secret occupation (Gegenreview 2 Nr. 12).
 */
function knownAs(s, content, e) {
    // .282 K5 (E10-03 Rest, GPT-GR2 C.1): the one player projection of a person (knowledge.js knownLabel, lookOf): the
    // name he knows, else work he may know or the look; never a descriptor that only spells the name he does not know
    // ("the maren black (whose name he does not know)"), never a private or secret occupation he has not learned
    const name = knownLabel(e) || null;
    const tpl = e.template && e.template !== 'commoner' ? content?.templates?.get?.(e.template)?.label?.toLowerCase() || e.template : null;
    const job = truth(s, e.id, 'occupation').find((f) => (f.visibility || 'public') === 'public' || s.knowledge?.pc?.[f.id])?.o;
    const own = new Set(normText(e.name || '').split(' ').filter(Boolean));
    const notName = (x) => (x && !normText(x).split(' ').every((w) => own.has(w)) ? x : null);
    const role = notName(job) || tpl || notName(e.role) || lookOf(e) || null;
    if (name) return role ? `${name}, ${role}` : name;
    return role ? `the ${role} (whose name he does not know)` : null;
}

/**
 * B source (2D, plausible Wiederbegegnung; ENT-60, U4): a person he knows who may come by, only in a social window
 * outside a Dungeon (a meeting there is one of the companies inside): alive, not here, not of his party (also not
 * waiting), not in anyone's custody; last known in this area (where Alaric left them, else a residence fact naming a
 * place of it); on a leg only at the place he goes to; with a meaningful moment shared with him. NOT YET SHOWN: never
 * presence; the story shows them, or it does not. Key person:<id>@<turn of the last shared moment>: a new shared moment is
 * a new occasion; a change of room or time is not. .281 Etappe 11 (C-2): a concrete plan for the place and the window
 * prefers one of its people (below), never places them.
 */
function personHints(s, content, q) {
    const w = q.window;
    if (!w?.open || !SOCIAL.has(w.kind) || w.frame === 'dungeon') return [];
    const at = q.exposure === 'travel' ? q.to : q.place;
    const area = at && s.places?.[at] ? areaOf(s, at) : null;
    if (!area) return [];
    const party = new Set(Object.values(s.party?.members || {}).filter((m) => m.mode !== 'left').map((m) => m.who));
    const out = [];
    for (const e of Object.values(s.entities || {}).filter((x) => x.kind === 'npc').sort(byId)) {
        if (e.status === 'dead' || statusOf(s, e.id) === 'dead' || e.surrendered_to || party.has(e.id)) continue;
        if ((s.scene.present || []).includes(e.id) || q.presentIds.includes(e.id)) continue;
        const where = whereabouts(s, e);
        if (!where || areaOf(s, where) !== area) continue;
        const as = lastShared(s, e.id) ? knownAs(s, content, e) : null;
        if (!as) continue;
        out.push({ src: 'B', type: 'person', key: personKey(s, e.id), id: e.id,
            line: `${IF_FITS} NOT YET SHOWN — if a person fits, it may be ${as}, last known at ${placeName(s, where)}; only if the story shows them here. Someone new is as welcome.` });
    }
    // .281 Etappe 11 (C-2, Fachplan C §4.6 (2), §8.3 Nr. 4, X-02; ENT-91): a concrete plan for this place and this window
    // prefers ONE of its people among the persons who may come by (the first of them who is one of these candidates): the
    // other persons give way to them, and their line says what they said. Never presence: NOT YET SHOWN stays, and the
    // window's roll still picks among all B candidates. .281 Gegenreview 2 (known limit): on a leg its window is read at
    // the minute he sets off (q.minute), the minute he arrives is the reply's (as the arrival card, context.js)
    // .282 K12a (GPT-281-E11-05): the plan prefers one of the free candidates only; one whose occasion is locked gives
    // the others their place (until .282 a locked planned person displaced a free one, and the slot stayed empty)
    const ids = new Set(out.filter((h) => !hintLocked(s, h.key)).map((h) => h.id));
    for (const p of plansAt(s, at, q.minute ?? s.clock?.minute ?? 0).filter((x) => x.mode === 'concrete' && x.window)) {
        const one = p.who.find((x) => ids.has(x));
        if (!one) continue;
        const h = out.find((x) => x.id === one);
        return [{ ...h, line: h.line.replace('; only if the story shows them here.', `; they said: ${clip(p.thread.text, 100)} (${planWhen(p.thread)}); only if the story shows them here.`) }];
    }
    return out;
}

/** The last meaningful moment this person shared with Alaric (the version of a person's occasion), or null. */
function lastShared(s, id) {
    return memoriesOf(s, id).filter((m) => isMeaningful(m) && ((m.who || []).includes('pc') || (m.witnesses || []).includes('pc'))).at(-1) || null;
}
/** person:<id>@<turn of the last shared moment>: one identity for B (who may come by) and C (who is here again). */
const personKey = (s, id) => `person:${id}@${lastShared(s, id)?.turn ?? 0}`;

// ------------------------------------------------------------------------------------------------ C sources (Etappe 11)
// .281 Etappe 11 (C-2; Fachplan C §4.7, §8.1, §8.3; ENT-92, ENT-135, ENT-142, ENT-147): what the people HERE bring with
// them, from booked state only (no reading of the story's words): an open agreement of theirs with Alaric, a plan they
// came by as they said, a later meeting with a moment of their own, a note of gratitude or obligation, their own concern.
// Each source gives its candidates newest evidence first, then by id; the slot's order of sources is the plan's rank
// (agreement → intent → person → regard → agenda). Only the people here who have noticed him; in a conversation
// (q.interlocutor: whom his message names or acts with) only theirs. A hint is never presence, a task, a reward or a
// reason to act; ignoring it is fine. A warning with a booked consequence ("warned") has no typed source in the record and
// is not offered.
const IF_FITS_C = 'IF IT FITS (optional engine hint; ignoring it is fine):';
const NOT_A_TASK = 'It is no task and changes nothing.';
/** The people here a C hint may be about: alive, a person, noticed him; in a conversation only its partners. */
function hereFor(s, q) {
    if (s.encounter) return [];
    const talk = Array.isArray(q.interlocutor) ? q.interlocutor : q.interlocutor ? [q.interlocutor] : null;
    return (q.presentIds || []).filter((id) => s.entities?.[id]?.kind === 'npc' && statusOf(s, id) !== 'dead' && s.scene?.awareness?.[id] !== 'unaware'
        && (!talk?.length || talk.includes(id))).sort();
}
const newestFirst = (a, b) => b.v - a.v || String(a.id).localeCompare(String(b.id));
const strip = (list) => list.sort(newestFirst).map(({ v, ...h }) => h);
const handle = (s, content, id) => `${knownAs(s, content, s.entities[id]) || 'someone here'} [${id}]`;

/** agreement: an open promise or debt between Alaric and a person here (key agreement:<thread>@<status>). */
const agreementKey = (t) => `agreement:${t.id}@${t.status}`;
function agreementHints(s, content, q) {
    const here = hereFor(s, q);
    const out = [];
    for (const t of Object.values(s.threads || {})) {
        if (!AGREEMENT.has(t.kind) || t.status !== 'open' || !(t.who || []).includes('pc')) continue;
        const party = (t.who || []).find((x) => here.includes(x));
        if (!party) continue;
        out.push({ src: 'C', type: 'agreement', key: agreementKey(t), id: t.id, v: t.updated?.turn ?? 0,
            line: `${IF_FITS_C} open between Alaric and ${handle(s, content, party)}: ${clip(t.text, 110)}. ${NOT_A_TASK}` });
    }
    return strip(out);
}

/** intent: a person here at the place of their plan within its window: they came as they said (key intent:<thread>@<turn>). */
function intentHints(s, content, q) {
    const here = hereFor(s, q);
    const out = [];
    for (const p of plansAt(s, s.scene?.at, q.minute ?? s.clock?.minute ?? 0).filter((x) => x.window)) {
        const one = p.who.find((x) => here.includes(x));
        if (!one) continue;
        out.push({ src: 'C', type: 'intent', key: `intent:${p.id}@${contentVersion(p.thread.text, p.thread.window, p.mode, p.who)}`, id: p.id, v: p.thread.updated?.turn ?? 0,
            line: `${IF_FITS_C} ${handle(s, content, one)} is here as they said (${planWhen(p.thread)}): ${clip(p.thread.text, 80)}. ${NOT_A_TASK}` });
    }
    return strip(out);
}

/**
 * person: a person here again in a later social span (knowledge.js sharedBefore: a moment shared before this span began;
 * a room change is none) who has a moment of their own with him (personalMoment). The key is B's: the last shared moment.
 */
function personHintsC(s, content, q) {
    const out = [];
    for (const id of hereFor(s, q)) {
        if (!sharedBefore(s, id) || !(s.memories || []).some((m) => personalMoment(m, id))) continue;
        const last = lastShared(s, id);
        const together = historyText(s, id, sharedHistory(s, id), { form: 'short' }) || (last ? memoryText(s, last, id) : '');
        if (!together) continue;
        out.push({ src: 'C', type: 'person', key: personKey(s, id), id, v: last?.turn ?? 0,
            line: `${IF_FITS_C} ${handle(s, content, id)} — last together: ${clip(together, 110)}. ${NOT_A_TASK}` });
    }
    return strip(out);
}

/** regard: a current note of gratitude or obligation of a person here (key regard:<holder>@<turn of its memory>). */
function regardHints(s, content, q) {
    const out = [];
    for (const id of hereFor(s, q)) {
        const n = regardOf(s, id).now.find((x) => ['gratitude', 'obligation'].includes(x.facet));
        if (!n) continue;
        out.push({ src: 'C', type: 'regard', key: `regard:${id}@${contentVersion(n.facet, n.note)}`, id, v: n.memory.turn ?? 0,
            line: `${IF_FITS_C} ${handle(s, content, id)} — ${n.facet}: ${clip(memoryText(s, { text: n.note, seen: n.memory.seen }, id), 90)}. ${NOT_A_TASK}` });
    }
    return strip(out);
}

/** agenda: the own concern of a person here (fact agenda, never a secret one; key agenda:<id>@<turn of the fact>). */
function agendaHints(s, content, q) {
    const out = [];
    for (const id of hereFor(s, q)) {
        // .281 Etappe 11 (C-3): the one reading of an own concern (knowledge.js ownConcern), as the cards have it
        const f = ownConcern(s, id);
        if (!f) continue;
        out.push({ src: 'C', type: 'agenda', key: `agenda:${id}@${contentVersion(f.o)}`, id, v: f.since?.turn ?? 0,
            line: `${IF_FITS_C} ${handle(s, content, id)} — own concern: ${clip(f.o, 90)}. It is no task, reward or errand for Alaric.` });
    }
    return strip(out);
}

/**
 * Whom Alaric is talking with in this turn (Fachplan B §4.5 as context.js interlocutorScores >= 50 has it, without the
 * last reply, which a turn does not keep): the people here his message names by name, and those his booked actions are
 * with. Null when nobody.
 */
export function talkingWith(s, ctx, presentIds) {
    const acting = new Set();
    const scan = (v, depth = 0) => {
        if (depth > 5 || v == null) return;
        if (typeof v === 'string') { if (presentIds.includes(v) && s.entities?.[v]?.kind === 'npc') acting.add(v); } else if (typeof v === 'object') Object.values(v).forEach((x) => scan(x, depth + 1));
    };
    scan(ctx?.auth);
    scan(ctx?.resolutions);
    const words = normText(s.last?.input || '');
    const named = presentIds.filter((id) => s.entities?.[id]?.kind === 'npc' && mentioned(s.entities[id].name || '', words));
    const ids = [...new Set([...named, ...acting])].sort();
    return ids.length ? ids : null;
}

/**
 * The sources of the slot. A source is (state, content, query) => [{src, type, key, id, line}], query
 * {window: auth.pulse of the turn or null, exposure, presentIds, place: where the window happened, to: a leg's target,
 * minute, interlocutor} (Fachplan C §8.1 cHints; interlocutor: the current conversation partner where the caller knows
 * one, else null); it reads only, books nothing and gives its candidates in its own deterministic rank (the rank decides
 * only without a window). B: world (2A evidence, 2D matters and persons; with a window the window's roll picks among all
 * of them). C: the people present (Etappe 11, Fachplan C §4.7 cHints: agreement → intent → person → regard → warned →
 * agenda, then the latest evidence, then the id) – attached here, never as a slot or lock of its own.
 */
export const HINT_SOURCES = Object.freeze({ B: Object.freeze([anchorHints, threadHints, personHints]), C: Object.freeze([agreementHints, intentHints, personHintsC, regardHints, agendaHints]) });

/**
 * The one hint of a turn (Fachplan B §2.4), or null.
 * @param {{window?: object|null, exposure?: string, presentIds?: string[], interlocutor?: string|null, on?: boolean}} q
 *   window: the turn's auth.pulse
 * @param {{B: Function[], C: Function[]}} sources the sources (tests may pass their own)
 */
export function hintSlot(s, content, { window = null, exposure = 'scene', presentIds = [], interlocutor = null, place = null, to = null, on = true } = {}, sources = HINT_SOURCES) {
    if (!on) return null;
    const open = !!window?.open;
    if (open && dominates(window)) return null; // a halt or a danger: the event itself dominates
    const q = { window: open ? window : null, exposure, presentIds, place: place ?? s.scene?.at ?? null, to, minute: s.clock?.minute ?? null, interlocutor };
    const of = (list) => list.flatMap((f) => f(s, content, q) || []).filter((h) => h?.key && h.line && !hintLocked(s, h.key));
    if (open) {
        const b = of(sources.B || []);
        const pool = b.length ? b : of(sources.C || []);
        return pool.length ? pool[roll100(window) % pool.length] : null;
    }
    return of(sources.C || [])[0] || null; // no window: only the people present, by their rank
}

/**
 * After the handlers (commands.js, after pulseFinish): the turn's hint. auth.hint is the record the lock folds
 * (outcome.recorded), auth.pulse.hint the window's diagnosis, ctx.occasions the line for the narrator's block; then the
 * motif memory line (2C) of the window. Both lines are recorded with the turn (outcome.occasions): a swipe or regenerate
 * shows the same, a revision that removes the turn removes them.
 */
export function hintFinish(s, content, ctx, { on = true } = {}) {
    const w = ctx.auth.pulse?.rolled ? ctx.auth.pulse : null;
    const presentIds = (s.scene.present || []).filter((id) => id !== 'pc' && s.entities[id]?.status !== 'dead');
    const at = ctx.pulse?.window || {};
    // .281 Etappe 11 (C-2): in a conversation the C sources give only its partners' occasions
    const h = hintSlot(s, content, { window: w, exposure: ctx.auth.pulse?.exposure || 'scene', presentIds, place: at.at ?? null, to: at.to ?? null, interlocutor: on ? talkingWith(s, ctx, presentIds) : null, on });
    if (h) {
        ctx.auth.hint = { src: h.src, type: h.type, key: h.key, id: h.id ?? null };
        if (w) w.hint = { src: h.src, type: h.type, key: h.key };
        (ctx.occasions ||= []).push({ kind: 'hint', line: h.line });
    }
    // 2C: the motif memory of this window (the switch takes it out with the hint: both are optional occasion lines)
    const m = on ? motifLine(s, w, h) : null;
    if (m) (ctx.occasions ||= []).push({ kind: 'motif', line: m });
    return h;
}

/**
 * 2C (Fachplan B §4.3; U12, ENT-68, WELT-20): one soft line with the last two actual incidents of earlier open windows
 * (s.pulse.recent[].motif: what their replies booked), or null. Only with an open window whose event the story shapes
 * (no halt, no danger: Gegenreview 2 Nr. 10, no weather a shelter keeps off), and none at all where this window's
 * evidence or hint is the same thread or population as one of them: a related repetition is welcome. No hard lock, no
 * reading of any text: what an incident was comes from its booking (motif_ref).
 */
export function motifLine(s, window, hint = null) {
    if (!window?.open || dominates(window) || window.sheltered) return null;
    const recent = (s.pulse?.recent || []).filter((x) => x.motif && x.turn < s.turn).slice(-2);
    if (!recent.length) return null;
    // .282 K12 (GPT-281-E10-06): what is offered this turn – the hint actually chosen, else the window's own anchor (a
    // diagnostic anchor beside another chosen hint is none of it); a recent incident of the same matter is its organic
    // continuation, never "unrelated"
    const refs = new Set();
    if (hint?.type === 'thread') refs.add(`thread:${hint.id}`);
    else if ((!hint || hint.type === 'anchor') && window.anchor?.type === 'population') refs.add(`population:${window.anchor.ref}`);
    if (recent.some((x) => x.motif_ref && refs.has(x.motif_ref))) return null;
    return `Recent incidents (do not repeat an unrelated motif): ${recent.map((x) => x.motif).join('; ')}.`;
}

// the optional occasion lines of the slot and the motif memory: the switch takes out exactly these
const OPTIONAL = new Set(['hint', 'motif']);
/**
 * The optional occasion lines of a recorded outcome for the narrator's block (ENT-324): at most two per turn, the hint
 * first, then the motif line. Switch off: none of these. Gegenreview 2 (Nr. 15; Fachplan F §3.7 "höchstens 2 Anlasszeilen
 * je Zug über B, C und G zusammen", Beleg 04 §3): room is what the turn's other occasion lines leave of the two (context.js:
 * the settlement character line takes one), so the motif line gives way first, then the hint.
 */
export function occasionLines(outcome, { on = true, room = 2 } = {}) {
    return (outcome?.occasions || []).filter((x) => x?.line && (on || !OPTIONAL.has(x.kind))).map((x) => x.line).slice(0, Math.max(0, room));
}

/**
 * pulse.outcome.hint_used (Fachplan B §2.2: heuristic, diagnosis only): did the reply book something of the hinted
 * occasion? true / false, null where no booking can show it (a memory of a place).
 */
export function hintUsed(hint, events, s = null) {
    if (!hint?.key) return null;
    const key = hintIdentity(hint.key);
    const ev = events || [];
    if (key.startsWith('anchor:slot:')) {
        const [root, instance, slot] = String(hint.id || '').split('/');
        return ev.some((e) => e.t === 'dungeon.slot' && e.d?.id === root && e.d.slot === slot && (e.d.instance == null || e.d.instance === instance) && e.d.set?.entities?.length);
    }
    // a creature of the reply that belongs to the population (its habitat is set right after its creation)
    if (key.startsWith('anchor:population:')) return ev.some((e) => e.t === 'entity.created' && !!s?.entities?.[e.d?.entity?.id] && populationOf(s, s.entities[e.d.entity.id])?.key === hint.id);
    if (key.startsWith('anchor:place:')) {
        if (String(hint.id || '').startsWith('m.')) return null;
        return ev.some((e) => (e.t === 'feature.set' && e.d?.feature?.id === hint.id) || (e.t === 'check.recorded' && e.d?.feature === hint.id));
    }
    // a matter or an agreement (B or C, Gegenreview 2 Nr. 8: one key): what the reply booked of its thread
    if (key.startsWith('thread:') || key.startsWith('agreement:')) return ev.some((e) => e.t === 'thread.set' && e.d?.thread?.id === hint.id);
    // .281 Etappe 11 (C-2): an occasion of the people here: what the reply booked of their agreement or plan; a meeting
    // again, a note or a concern no booking shows
    if (hint.src === 'C') return key.startsWith('intent:') && hint.id ? ev.some((e) => e.t === 'thread.set' && e.d?.thread?.id === hint.id) : null;
    if (key.startsWith('person:') || key.startsWith('intent:')) return hint.id ? ev.some((e) => e.t === 'scene.entered' && e.d?.id === hint.id) : null;
    return null;
}
