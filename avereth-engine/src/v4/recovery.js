// Nutzertest D4 (recovery contracts, variant C with the user's precision; ENT-431): the thing is central, not the place.
//
// A Guild contract v2 of the family recover names a client's thing and the place it was lost or left (its search area).
// Until D4 the contract's thing was found only in that area (anchors.js bindAnchorEvents: his place and the thing's in
// the search area), and its full goal asked for the REACH of the site as well. In play the story often finds the thing
// elsewhere (a hut the story set beside the board's place, the fisher who picked it up, a bandit who carries it), and the
// contract stayed blocked: "has not been found" at the turn-in, copies of the thing beside the reserved one.
//
// Now a credible find the extractor reports, wherever it happens, is the contract's thing:
//   - object.new with the anchor field (as before) or with for_quest of the contract and a name that is that thing
//     (world.js bindReported), lying where he is, with him or with someone here;
//   - a thing of the story that comes into his hands in this record by a take, a hand-over or the reply (heldEvents),
//     whose name is that thing (by the head of its name and a further word of it, or for_quest of the contract).
// What stays: his active contract, a world event of the step, no halt before it, no failed search of his in this turn
// (the engine told him he finds nothing), a shut container stays shut, one identity (a copy is refused, the thing bound
// once and taken by the Guild once at the turn-in). A mere mention (a report of it elsewhere, with someone away) is no
// find. The engine's own search still places it only in its area. Bought things are no find (a shop's "brass seal").
import { anchorOfObject, bindAnchorEvents, bindableNow } from './anchors.js';
import { isV2, objectiveAnchor } from './contract_terms.js';
import { keyWords, sameGoods } from './trade.js';

/** His active contracts v2 (his own, taken by him). */
const activeContracts = (s) => Object.values(s.quests || {}).filter((q) => isV2(q) && q.kind === 'guild_contract' && q.status === 'active' && (q.taker || 'pc') === 'pc');

/** The RECOVER things of his active contracts: [{id (anchor id), a (anchor), q (contract)}]; open: not found yet. */
export function contractThings(s, { open = true } = {}) {
    const out = [];
    for (const q of activeContracts(s)) {
        for (const o of (q.objectives || []).filter((x) => x.block === 'RECOVER')) {
            const id = objectiveAnchor(q, o);
            const a = s.anchors?.[id];
            if (a?.kind !== 'object' || !a.spec?.name || (open && a.bound?.self) || !bindableNow(s, a)) continue;
            if (!out.some((x) => x.id === id)) out.push({ id, a, q });
        }
    }
    return out;
}

/**
 * Is this name the contract's thing? By the head of its name (as world.js bindReported reads the anchor field: "seal" of
 * the brass survey seal) or as the same goods; a thing the story did not tie to the contract (for_quest) needs a further
 * word of the thing's name besides its head ("gutting knife" is Hessa's gutting knife, "a knife" or "a wax seal" is not).
 */
export function namesThing(name, a, tied = false) {
    const want = keyWords(a?.spec?.name || '');
    const head = want.at(-1);
    if (!head || !name) return false;
    if (sameGoods(name, a.spec.name)) return true;
    const said = keyWords(name);
    if (!said.includes(head)) return false;
    return tied || want.length < 2 || want.some((w) => w !== head && said.includes(w));
}

/**
 * A search of his this turn failed and none succeeded: the engine told the story he finds nothing new that way. N10.1
 * (ENT-446): an ordinary search is no roll and succeeds as a search; its roll for what is hidden there missed (.missed) is
 * the failure here – the contract's thing at stake stays unfound by the story too (Nutzertest D4, ENT-431).
 */
export function searchFailedNow(s) {
    const tried = (s.searches || []).filter((x) => x.turn === s.turn);
    return tried.length > 0 && !tried.some((x) => x.success && !x.missed);
}

/**
 * The anchor of his active contract whose thing an object.new names by for_quest (world.js objectNew): the contract's one
 * RECOVER thing the name is (bound or not: a bound one makes the report that thing, never a second); null otherwise.
 */
export function taggedThing(s, questId, name) {
    const hits = contractThings(s, { open: false }).filter((x) => x.q.id === questId && namesThing(name, x.a, true));
    return hits.length === 1 ? hits[0].id : null;
}

/**
 * The bindings of things that came into his hands in these ordered events (object.created with him as holder, object.moved
 * to him) and are a contract's thing not found yet: one candidate per thing, never a bought one, a slip, his plate or a
 * thing bound already. Returns the events (anchor.bound with the thing's own id: its identity, no copy is made).
 */
export function heldEvents(s, events, { halted = false } = {}) {
    if (halted || searchFailedNow(s)) return [];
    const open = contractThings(s);
    if (!open.length) return [];
    const got = [];
    for (const e of events || []) {
        const id = e?.t === 'object.created' && e.d?.object?.holder?.entity === 'pc' ? e.d.object.id
            : e?.t === 'object.moved' && e.d?.to?.entity === 'pc' ? e.d.id : null;
        if (id && !got.includes(id)) got.push(id);
    }
    const used = new Set();
    const out = [];
    for (const x of open) {
        const cands = got.map((id) => s.objects?.[id]).filter((o) => o && o.holder?.entity === 'pc' && !o.holder?.consumed && !used.has(o.id)
            && !o.id.startsWith('obj.slip.') && o.id !== 'obj.guild_plate' && o.source?.how !== 'bought' && !anchorOfObject(s, o.id)
            && namesThing(o.name, x.a, (o.for_quests || []).includes(x.q.id)));
        if (cands.length !== 1) continue;
        const r = bindAnchorEvents(s, x.id, { how: 'held', ref: cands[0].id, at: s.scene.at, turn: s.turn, evidence: cands[0].name, contract: x.q });
        if (r.error || !r.events.length) continue;
        used.add(cands[0].id);
        out.push(...r.events);
    }
    return out;
}
