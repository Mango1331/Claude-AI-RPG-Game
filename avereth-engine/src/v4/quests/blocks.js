// Questarchitektur (research 10_UMSETZUNG, 11_CODEX_ANLEITUNG): the objective blocks of a contract v2, each defined
// once. A block is the engine's judge of one kind of work. Families combine blocks into offers (./core.js builders,
// w.offer), the core books them (bookOffer), the desk reads them (objectives.js goalState, guild.js); nothing of the
// board, the acceptance, READY, the turn-in or the payout knows a block by name. A new block is one defineBlock call
// (here or in a file of its own that ./index.js imports): nothing else of the core changes.
//
// defineBlock({
//   id                       upper-case name, the objective's block
//   combat, dungeon, single  a fight · competes for the Dungeon slot · at most once per contract
//   field, anchor            the contract field it reads (hunt, clear, target) · the kind of its anchor (site, object)
//   label                    optional, its German name in the player's contract pane (default: the id)
//   book(b, part)            books one part of an offer: b.add(objective) → objective id; b.anchor(key, record) → anchor
//                            id; b.extra (contract fields); b.pl (places: area, site, get); b.s, b.content, b.id;
//                            returns {error} to refuse the offer
//   finish(b)                optional, after all parts of the contract are booked
//   keys(s, q, o)            the world identities the objective binds (one notice and one contract of his per identity)
//   why(w, part)             optional, why an offer with this part may not hang now (a level cleared, a thing gone), or null
//   acceptWhy(s, content, q, o) optional, why an existing listing must now be withdrawn
//   check(q, o)              optional, what a booked objective of it must never be (validate.js through termsProblems)
//   evaluate(s, content, q, o) → {met, impossible, why, evidence, perf}: read from the folded state only
//   latch(x)                 optional, a block judged at an event: x = {s, q, o, e, i, place, up(), company()} → {at, by,
//                            perf} or null (place: its anchor's place; up(): the lineage of the event's place e.d.at;
//                            company(): the ids of the members who went with him at that event)
//                            (booked once as quest.objective, in event order, never after a halt: objectives.js latchEvents)
//   handover(st)             optional, the objects the Guild takes at a settled turn-in ([object ids])
//   line(o, q)               the goal line (board, ACCEPTS, catalog, slip)
//   result(o)                the end state in a few words ("2 wolves killed"), the contract's desired end state
//   progress(s, content, q, o, st)  optional, its state in words for the narrator's short line (default: done / open)
//   desk(x)                  optional, its notice line with its state (board, HUD, desk): x = {s, content, q, o, base, st,
//                            danger}; st: its state while the contract is active, else null (default: base, ": done ✓ / open")
// })
import { placeName, sameSpecies } from '../domain.js';
import { clearDone, sinceTaken, livingOf, renewText } from '../living.js';
import { truth } from '../../knowledge.js';
import { countShort, tallyText, clearCreditKey, huntRuleText, huntDangerText, defeatTally } from '../guild.js';
import { objectiveAnchor, recoverableWhy } from '../contract_terms.js';
import { wornByPc, goneForGood, findAnchor } from '../anchors.js';
import { normText } from '../../util.js';
import { plural, placeOfAtlas } from './core.js';

/** The registered blocks by id. */
export const BLOCKS = new Map();
const REQUIRED = ['book', 'keys', 'evaluate', 'line', 'result'];

/** Why a block definition cannot be registered, or null. */
export function blockWhy(def) {
    if (!def || typeof def !== 'object') return 'a block is an object';
    if (typeof def.id !== 'string' || !/^[A-Z][A-Z_]*$/.test(def.id)) return 'a block needs an upper-case id';
    for (const k of REQUIRED) if (typeof def[k] !== 'function') return `block ${def.id} needs ${k}()`;
    for (const k of ['finish', 'latch', 'handover', 'progress', 'why', 'acceptWhy', 'check', 'desk']) if (def[k] !== undefined && typeof def[k] !== 'function') return `block ${def.id}: ${k} is a function`;
    if (def.anchor !== undefined && !['site', 'object'].includes(def.anchor)) return `block ${def.id}: anchor is site or object`;
    return null;
}
/** Registers a block (a second definition of an id replaces the first). */
export function defineBlock(def) {
    const why = blockWhy(def);
    if (why) throw new Error(why);
    BLOCKS.set(def.id, def);
    return def;
}
/** The block of an objective, or null. */
export const blockOf = (id) => BLOCKS.get(id) || null;

export const none = (why = null) => ({ met: false, impossible: false, why, evidence: null, perf: null });
const met = (evidence = null, perf = null) => ({ met: true, impossible: false, why: null, evidence, perf });
const levelKeys = (lv) => (lv ? [`clear:${lv.dungeon}:${lv.floor}`] : []); // a level's clearance and its head are one matter
const atlasOf = (s, place) => (place ? s.places?.[place]?.atlas || place : null);

/** An end of his fight: killed in the engine's combat, fled from it, surrendered (never a death the story only tells). */
function ownEnd(s, e) {
    const f = truth(s, e.id, 'status')[0];
    if (f?.o === 'dead') return f.source?.kind === 'engine' && !!f.source.encounter;
    return !!e.fled?.encounter || e.surrendered_to === 'pc';
}

// ------------------------------------------------------------------------------------------------ the five blocks
/** DEFEAT: a number of a population's animals, counted by the existing rule (guild.js huntWhyNot, countShort; ENT-420). */
defineBlock({
    id: 'DEFEAT', combat: true, single: true, field: 'hunt',
    book(b, p) {
        const area = b.pl.area(p.pop.area);
        const at = b.pl.site(p.pop.site, area);
        const place = b.pl.get(area);
        // the population hangs on its area once (the count reads it there: population.js, guild.js huntWhyNot)
        if (!(place.populations || []).some((x) => sameSpecies(x.species, p.pop.species))) {
            const populations = [...(place.populations || []), { anchor: p.pop.anchor, species: p.pop.species, levels: [...p.pop.levels] }];
            b.emit({ t: 'place.updated', d: { id: area, set: { populations } } });
            b.booked.set(area, { ...place, populations });
        }
        b.extra.hunt = { at, area, species: p.pop.species, anchor: p.pop.anchor, age: 'adult', levels: [...p.pop.levels] };
        b.add({ block: 'DEFEAT', verb: 'DEFEAT', what: p.qty === 1 ? p.pop.species : plural(p.pop.species), qty: p.qty, unit: null, where: b.pl.get(at)?.name || null });
    },
    keys: (s, q) => (q.hunt?.area ? [`population:${q.hunt.area}#${normText(q.hunt.species)}`] : []),
    check: (q, o) => (Number.isInteger(o.qty) && o.qty > 0 ? null : 'DEFEAT without a number'),
    evaluate(s, content, q) {
        const short = countShort(s, content, q);
        return short.length ? none(`the engine counts ${tallyText(short)}`) : met();
    },
    line: (o) => `DEFEAT ${o.qty} ${o.what}${o.where ? ` (seen at ${o.where})` : ''}`,
    result: (o) => `${o.qty} ${o.what} killed`,
    desk({ s, content, q, o, base, st, danger }) {
        const rule = huntRuleText(s, q) ? ` · ${huntRuleText(s, q)}` : '';
        if (!st) return `${base}${rule}${danger ? ` · ${huntDangerText(s, q)}` : ''}`;
        const tally = defeatTally(s, content, q);
        const not = tally.flatMap((x) => x.not || []).slice(0, 2);
        return `${base}: ${tally.map((x) => `${x.done}/${x.qty} defeated`).join(', ')}${st.met ? ' ✓' : ''}${rule}${not.length ? ` · not counted: ${not.join('; ')}` : ''}`;
    },
});

/** CLEAR: a level of a Dungeon the Guild knows, by his credited clear (living.js clearDone). */
defineBlock({
    id: 'CLEAR', combat: true, dungeon: true, single: true, field: 'clear',
    book(b, p) {
        const lv = { dungeon: p.lv.dungeon, floor: p.lv.floor };
        Object.assign(b.extra, lv, { clear: lv });
        b.add({ block: 'CLEAR', what: `${p.lv.name}, level ${p.lv.floor}` });
    },
    keys: (s, q) => levelKeys(q.clear),
    why: (w, p) => (p.lv.cleared ? `${p.lv.name}, level ${p.lv.floor} is cleared until it renews` : null),
    evaluate(s, content, q) {
        const r = clearDone(s, q);
        return r?.ok ? met(q.clear_credit || null, clearCreditKey(q)) : none(r?.text || 'not cleared');
    },
    line: (o) => `CLEAR ${o.what}`,
    result: (o) => `${o.what} cleared`,
    // a level cleared this cycle says so where the contract is offered (User30 .289 B6)
    desk({ s, q, base, st }) {
        if (!q.clear) return null;
        if (st) return `${base}: ${clearDone(s, q).text}`;
        const x = livingOf(s, q.clear.dungeon);
        const done = x && q.status === 'listed' ? x.run.floors[q.clear.floor]?.cleared : null;
        return `${base}${done ? ` · level ${q.clear.floor} already cleared this cycle (${done.credit === 'pc' ? 'by him' : 'by others'}); the Dungeon ${renewText(s, x)}: only his clear after the renewal fulfils it` : ''}`;
    },
});

const isHeadOf = (e, t) => e?.slot?.dungeon === t.dungeon && Number(e.slot.floor) === Number(t.floor)
    && e.slot.id === t.slot && e.slot.role === t.role;
const headCredit = (t, head) => `target:${t.dungeon}:${t.floor}:${head.slot.instance ?? head.slot.cycle}:${t.slot}`;

/**
 * TARGET (research 09 §3.4): the named head of a Dungeon level (q.target: dungeon, floor, slot), the individual of that
 * slot in any instance of the level, its end in his fight after he took the contract. A death the story only tells, a
 * head a company took and one ended before he took the contract never count.
 */
defineBlock({
    id: 'TARGET', label: 'Einzelziel', combat: true, dungeon: true, single: true, field: 'target',
    book(b, p) {
        const lv = { dungeon: p.lv.dungeon, floor: p.lv.floor };
        const h = p.lv.head;
        Object.assign(b.extra, lv, { target: { ...lv, slot: h.slot, role: h.role, name: h.name || null } });
        b.add({ block: 'TARGET', what: h.name || `the ${h.role} of ${p.lv.name}, level ${p.lv.floor}`, where: `${p.lv.name}, level ${p.lv.floor}` });
    },
    keys: (s, q) => (q.target ? [...levelKeys(q.target), `target:${q.target.dungeon}:${q.target.floor}:${q.target.slot}`] : []),
    why: (w, p) => (p.lv.cleared ? `${p.lv.name}, level ${p.lv.floor} is cleared until it renews`
        : !p.lv.head || p.lv.head.gone ? `the head of ${p.lv.name}, level ${p.lv.floor} is resolved until it renews` : null),
    latch({ s, q, e }) {
        if (!(e.t === 'entity.status' && e.d.status === 'dead')
            && !(e.t === 'entity.updated' && (e.d.set?.fled || e.d.set?.surrendered_to))) return null;
        const head = s.entities[e.d.id];
        const t = q.target;
        if (!t || !isHeadOf(head, t) || !ownEnd(s, head) || !sinceTaken(s)(q, head.id)) return null;
        return { at: head.at || t.dungeon, by: e.t, perf: headCredit(t, head) };
    },
    evaluate(s, content, q, o) {
        const credit = q.latched?.[o.id];
        if (credit) return met(credit, credit.perf);
        // The desk can read the outcome before the event pass runs.
        const t = q.target;
        const after = sinceTaken(s);
        const head = t && Object.values(s.entities || {}).find((e) => isHeadOf(e, t) && ownEnd(s, e) && after(q, e.id));
        if (head) return met({ ref: head.id, instance: head.slot.instance ?? null }, headCredit(t, head));
        return none(`${o.what || 'the target'} has not fallen in his fight since he took the contract`);
    },
    line: (o) => `TARGET ${o.what}${o.where ? ` (${o.where})` : ''} — this one individual, its end in his fight`,
    result: (o) => `${o.what} defeated`,
});

// The old two-part recovery contract had exactly one search site and no role flag. Never infer the
// role of an arbitrary journey from the presence of a recovery objective elsewhere in the contract.
export function searchSite(q, o) {
    if (o.block !== 'REACH') return false;
    if (o.searchOnly !== undefined) return o.searchOnly === true;
    return q?.family === 'recover' && q.objectives?.length === 2 && q.objectives.some((x) => x.block === 'RECOVER');
}

/** REACH: a site (anchor), latched at his first arrival there or under it after he took the contract. */
defineBlock({
    id: 'REACH', anchor: 'site', label: 'Aufsuchen',
    book(b, p) {
        const at = b.pl.site(p.site, b.pl.area(p.site.area));
        const k = b.key('site');
        const id = b.anchor(k, { kind: 'site', place: at }, { disclose: 'name' });
        if (id.error) return id;
        b.add({ block: 'REACH', anchor: k, what: b.pl.get(at).name, searchOnly: p.searchOnly === true });
        return null;
    },
    keys(s, q, o) {
        const a = s.anchors?.[objectiveAnchor(q, o)];
        const at = atlasOf(s, a?.place);
        return at ? [`site:${at}`] : [];
    },
    evaluate(s, content, q, o) {
        const l = q.latched?.[o.id];
        if (l) return met(l, l.perf || null);
        const a = s.anchors?.[objectiveAnchor(q, o)];
        if (a && s.places?.[a.place]?.known === 'false') return { ...none(`${s.places[a.place].name} proved a false report`), impossible: true, evidence: { place: a.place } };
        return none(`he has not arrived at ${o.what || 'the place'} since he took the contract`);
    },
    latch(x) {
        if (x.e.t !== 'scene.moved' || typeof x.e.d?.at !== 'string' || !x.place || !x.up().includes(x.place)) return null;
        return { at: x.e.d.at, by: 'scene.moved', perf: `reach:${x.place}:${x.s.turn}.${x.i}` };
    },
    // Nutzertest D4 (ENT-431): in a recover contract the REACH of the place it was lost at is no condition of the full goal
    line: (o, q) => `REACH ${o.what || 'the objective'}${searchSite(q, o) ? ' (not needed for the full goal)' : o.where ? ` (search: ${o.where})` : ''}`,
    result: (o) => `${o.what} reached`,
    progress: (s, content, q, o, st) => (st?.met ? 'reached' : st?.impossible ? `no longer possible (${st.why})` : 'not yet reached since he took the contract'),
});

/**
 * RECOVER: the thing bound to the anchor is in his hands or worn by him at the turn-in, never latched (a sale or a
 * hand-over is no impossibility, GPT-D-02); impossible once it is used up, destroyed or gone for good. The Guild takes
 * it at the turn-in (handover).
 */
defineBlock({
    id: 'RECOVER', anchor: 'object', label: 'Bergen',
    book(b, p) {
        const at = b.pl.site(p.site, b.pl.area(p.site.area));
        const name = p.thing.name.slice(0, 80);
        const k = b.key('thing');
        const id = b.anchor(k, { kind: 'object', place: at, spec: { name, ...(p.thing.desc ? { desc: String(p.thing.desc).slice(0, 200) } : {}), kind: 'item' } }, { disclose: 'spec' });
        if (id.error) return id;
        b.add({ block: 'RECOVER', anchor: k, what: name, where: b.pl.get(at).name });
        return null;
    },
    why(w, p) {
        if (!p.thing.name) return 'a thing to recover needs a name';
        const place = p.site.place || placeOfAtlas(w.s, p.site.atlas);
        const a = place ? findAnchor(w.s, { kind: 'object', place, name: p.thing.name }) : null;
        return a ? recoverableWhy(w.s, a) : null;
    },
    acceptWhy: (s, content, q, o) => recoverableWhy(s, s.anchors?.[objectiveAnchor(q, o)]),
    // each thing is searched for at the site of its own place (the REACH of that place), whatever the order of the parts
    finish(b) {
        const sites = Object.keys(b.anchors).filter((k) => /^site\d*$/.test(k));
        for (const k of Object.keys(b.anchors).filter((x) => /^thing\d*$/.test(x))) {
            const own = sites.find((x) => b.placeOf[x] === b.placeOf[k]);
            if (own) b.anchor_terms[k].scope = [own];
        }
    },
    keys(s, q, o) {
        const id = objectiveAnchor(q, o);
        const a = s.anchors?.[id];
        const at = atlasOf(s, a?.place);
        return at ? [`thing:${at}:${normText(a.spec?.name)}`, `object:${id}`] : [];
    },
    evaluate(s, content, q, o) {
        const a = s.anchors?.[objectiveAnchor(q, o)];
        const ref = a?.bound?.self?.ref || null;
        const x = ref ? s.objects?.[ref] : null;
        if (!x) return none(`${o.what || 'the thing'} has not been found`);
        // .281 Gegenreview 2: in his hands or worn by him: his, never gone; the turn-in takes it off before the Guild takes it
        if (x.holder?.entity === 'pc' || wornByPc(x)) return met({ ref }, `recover:${ref}`);
        // the Guild's own taking at a turn-in is the turn-in; any other end of the thing is its end for good (N12)
        if (x.holder?.consumed === 'guild') return { met: false, impossible: false, why: `${x.name} is with the Guild`, evidence: { ref }, perf: `recover:${ref}` };
        if (goneForGood(x)) return { ...none(`${x.name} is gone for good (${x.holder.consumed})`), impossible: true, evidence: { ref, consumed: x.holder.consumed } };
        return none(`${x.name} is not in his hands`);
    },
    handover: (st) => (st?.evidence?.ref ? [st.evidence.ref] : []),
    line: (o) => `RECOVER ${o.what || 'the objective'}${o.where ? ` (lost at: ${o.where}; found anywhere, it counts)` : ''}`,
    result: (o) => `${o.what} recovered`,
    progress(s, content, q, o) {
        const ref = s.anchors?.[q.anchors?.[o.anchor]]?.bound?.self?.ref;
        const x = ref ? s.objects?.[ref] : null;
        if (!x) return 'not yet found';
        if (wornByPc(x)) return 'found, he wears it';
        if (x.holder?.consumed) return x.holder.consumed === 'guild' ? 'with the Guild' : `gone for good (${x.holder.consumed})`;
        if (x.holder?.entity === 'pc') return 'found, in his pack';
        if (x.holder?.entity) return `found, now held by ${s.entities[x.holder.entity]?.name || x.holder.entity}`;
        return `found, lying at ${placeName(s, x.holder?.loc) || 'its place'}`;
    },
});
